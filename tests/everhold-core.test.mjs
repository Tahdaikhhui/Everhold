import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import {
  SCHEMA_VERSION,
  createEmptyState,
  migrateState,
  validateState,
  computeReadiness,
  guardianVisibility,
  responsibilityStatus,
  activationTransition,
  scenarioTemplates,
  buildScenarioPlan,
  playbookTemplates,
  exportPlan,
  parseImport,
} from '../assets/js/core.js';

const NOW = new Date('2026-12-14T12:00:00.000Z');
const DAY = 24 * 60 * 60 * 1000;

const clone = (value) => structuredClone(value);

function assertEmptyV2(state) {
  assert.equal(state.schemaVersion, 2);
  assert.deepEqual(state.dependents, []);
  assert.deepEqual(state.guardians, []);
  assert.deepEqual(state.responsibilities, []);
  assert.deepEqual(state.audit, []);
  assert.equal(typeof state.passport, 'object');
  assert.notEqual(state.passport, null);
  assert.equal(Array.isArray(state.passport), false);
}

function v1Sample() {
  return {
    dependents: [{ id: 'dep-1', name: 'Amina', relation: 'daughter', needs: 'School pickup' }],
    guardians: [
      { id: 'guard-1', name: 'Sara Rahman', role: 'Emergency Coordinator', contact: 'sara@example.com', status: 'Accepted' },
      { id: 'guard-2', name: 'Imran Chowdhury', role: 'Child Guardian', contact: 'imran@example.com', status: 'Invited' },
    ],
    responsibilities: [
      {
        id: 'resp-1',
        title: 'Collect Amina from school',
        dependent: 'Amina',
        owner: 'Imran Chowdhury',
        backup: 'Sara Rahman',
        trigger: 'Unreachable',
        deadline: 'By 4 p.m.',
        instructions: 'Show the school authorization card.',
      },
    ],
    passport: {
      name: 'Demo User',
      blood: 'O+',
      allergies: 'Penicillin',
      medicine: 'Asthma inhaler as needed',
      contact: 'Sara Rahman',
      language: 'English',
    },
    audit: [{ at: '2026-12-01T00:00:00.000Z', action: 'Plan created' }],
  };
}

/** The scenario plan with the most guardians + responsibilities, passport filled in. */
function richestPlan() {
  let best = null;
  let bestScore = -1;
  for (const template of scenarioTemplates) {
    const plan = buildScenarioPlan(template.id);
    const score = (plan.guardians?.length ?? 0) + (plan.responsibilities?.length ?? 0);
    if (score > bestScore) {
      best = plan;
      bestScore = score;
    }
  }
  const plan = clone(best);
  plan.passport = {
    ...(plan.passport ?? {}),
    name: 'Demo User',
    blood: 'O+',
    allergies: 'Penicillin',
    medicine: 'Asthma inhaler as needed',
    contact: plan.guardians[0]?.name ?? 'Sara Rahman',
    language: 'English',
  };
  plan.audit = [{ at: NOW.toISOString(), action: 'Plan exported and reviewed' }];
  return plan;
}

/** Mark every guardian accepted, matching the casing style the templates already use. */
function acceptAllGuardians(state) {
  for (const guardian of state.guardians) {
    const capitalized = typeof guardian.status === 'string' && /^[A-Z]/.test(guardian.status);
    guardian.status = capitalized ? 'Accepted' : 'accepted';
  }
  return state;
}

function assertNonEmptyValue(value, message) {
  if (typeof value === 'string') {
    assert.ok(value.trim().length > 0, message);
  } else if (Array.isArray(value)) {
    assert.ok(value.length > 0, message);
    for (const entry of value) assertNonEmptyValue(entry, message);
  } else {
    assert.fail(`${message} (got ${typeof value})`);
  }
}

test('exports have the expected shapes', () => {
  assert.equal(SCHEMA_VERSION, 2);
  for (const fn of [
    createEmptyState, migrateState, validateState, computeReadiness,
    guardianVisibility, responsibilityStatus, activationTransition,
    buildScenarioPlan, exportPlan, parseImport,
  ]) {
    assert.equal(typeof fn, 'function');
  }
  assert.ok(Array.isArray(scenarioTemplates));
  assert.ok(Array.isArray(playbookTemplates));
});

test('createEmptyState returns a valid, independent empty v2 state', () => {
  const a = createEmptyState();
  const b = createEmptyState();
  assertEmptyV2(a);
  assert.deepEqual(validateState(a), { ok: true, errors: [] });

  a.dependents.push({ id: 'x', name: 'Someone' });
  a.passport.name = 'Changed';
  assert.deepEqual(b.dependents, []);
  assert.notEqual(b.passport.name, 'Changed');
});

test('migrateState upgrades a v1 plan and preserves its content', () => {
  const input = v1Sample();
  const before = clone(input);
  const migrated = migrateState(input);

  assert.equal(migrated.schemaVersion, 2);
  assert.equal(migrated.dependents[0].name, 'Amina');
  assert.deepEqual(migrated.guardians.map((g) => g.name), ['Sara Rahman', 'Imran Chowdhury']);
  assert.equal(migrated.responsibilities[0].title, 'Collect Amina from school');
  assert.equal(migrated.passport.name, 'Demo User');
  assert.equal(migrated.audit.length, 1);
  assert.equal(validateState(migrated).ok, true);
  assert.deepEqual(input, before, 'migrateState must not mutate its input');
});

test('migrateState fills defaults for a partial v1 plan and assigns ids', () => {
  const migrated = migrateState({
    dependents: [{ name: 'Amina' }],
    guardians: [{ name: 'Sara Rahman', role: 'Emergency Coordinator' }],
    responsibilities: [{ title: 'Collect Amina from school' }],
  });
  assert.equal(migrated.schemaVersion, 2);
  assert.equal(typeof migrated.passport, 'object');
  assert.deepEqual(migrated.audit, []);
  for (const item of [...migrated.dependents, ...migrated.guardians, ...migrated.responsibilities]) {
    assert.equal(typeof item.id, 'string');
    assert.ok(item.id.length > 0);
  }
});

test('migrateState accepts a v2 state and export wrappers', () => {
  const v2 = migrateState(v1Sample());
  const again = migrateState(clone(v2));
  assert.equal(again.schemaVersion, 2);
  assert.equal(again.dependents[0].name, 'Amina');
  assert.equal(again.responsibilities[0].title, 'Collect Amina from school');

  const fromWrapper = migrateState({ state: v1Sample() });
  assert.equal(fromWrapper.schemaVersion, 2);
  assert.equal(fromWrapper.guardians.length, 2);

  const exported = exportPlan(v2, NOW.toISOString());
  const fromExport = migrateState(clone(exported));
  assert.equal(fromExport.schemaVersion, 2);
  assert.equal(fromExport.dependents[0].name, 'Amina');
});

test('migrateState falls back to an empty v2 state for invalid input', () => {
  for (const bad of [null, undefined, 42, 'not a plan', [], { unrelated: true }]) {
    const migrated = migrateState(bad);
    assertEmptyV2(migrated);
    assert.equal(validateState(migrated).ok, true);
  }
});

test('validateState accepts empty and populated valid states', () => {
  assert.equal(validateState(createEmptyState()).ok, true);
  assert.equal(validateState(richestPlan()).ok, true);
  assert.equal(validateState(migrateState(v1Sample())).ok, true);
});

test('validateState rejects non-objects and wrong collection types', () => {
  for (const bad of [null, undefined, 42, 'plan', []]) {
    const result = validateState(bad);
    assert.equal(result.ok, false);
    assert.ok(result.errors.length > 0);
    assert.ok(result.errors.every((e) => typeof e === 'string' && e.length > 0));
  }

  const mutations = [
    (s) => { s.dependents = {}; },
    (s) => { s.guardians = 'Sara'; },
    (s) => { s.responsibilities = 3; },
    (s) => { s.passport = []; },
    (s) => { s.audit = {}; },
    (s) => { s.schemaVersion = '2'; },
    (s) => { s.schemaVersion = 99; },
  ];
  mutations.forEach((mutate, index) => {
    const state = createEmptyState();
    mutate(state);
    const result = validateState(state);
    assert.equal(result.ok, false, `wrong-type mutation #${index} must be rejected`);
    assert.ok(result.errors.length > 0);
  });
});

test('validateState rejects missing required names and titles', () => {
  const cases = [
    (s) => { s.dependents = [{ id: 'd1', name: '' }]; },
    (s) => { s.dependents = [{ id: 'd1', name: '   ' }]; },
    (s) => { s.dependents = [{ id: 'd1' }]; },
    (s) => { s.dependents = [{ id: 'd1', name: 42 }]; },
    (s) => { s.guardians = [{ id: 'g1', name: '', role: 'Coordinator' }]; },
    (s) => { s.guardians = [{ id: 'g1', role: 'Coordinator' }]; },
    (s) => { s.responsibilities = [{ id: 'r1', title: '' }]; },
    (s) => { s.responsibilities = [{ id: 'r1' }]; },
    (s) => { s.responsibilities = [{ id: 'r1', title: null }]; },
  ];
  cases.forEach((mutate, index) => {
    const state = createEmptyState();
    mutate(state);
    assert.equal(validateState(state).ok, false, `missing name/title case #${index} must be rejected`);
  });
});

test('validateState rejects invalid guardian status and stage', () => {
  for (const patch of [
    { status: 'bogus-status' },
    { status: 42 },
    { disclosureStage: 99 },
    { disclosureStage: -1 },
    { disclosureStage: 'high' },
  ]) {
    const state = richestPlan();
    Object.assign(state.guardians[0], patch);
    const result = validateState(state);
    assert.equal(result.ok, false, `expected rejection for ${JSON.stringify(patch)}`);
    assert.ok(result.errors.length > 0);
  }
});

test('validateState rejects duplicate ids within a collection', () => {
  for (const collection of ['dependents', 'guardians', 'responsibilities']) {
    const state = richestPlan();
    assert.ok(state[collection].length > 0, `${collection} should be populated in a scenario plan`);
    state[collection].push(clone(state[collection][0]));
    assert.equal(validateState(state).ok, false, `duplicate id in ${collection} must be rejected`);
  }
});

test('computeReadiness reports an empty plan as 0 with actionable gaps', () => {
  const readiness = computeReadiness(createEmptyState(), NOW);
  assert.equal(readiness.score, 0);
  assert.ok(Array.isArray(readiness.checks) && readiness.checks.length > 0);
  for (const check of readiness.checks) {
    assert.equal(typeof check.id, 'string');
    assert.ok(check.id.length > 0);
    assert.equal(typeof check.label, 'string');
    assert.ok(check.label.length > 0);
    assert.equal(typeof check.done, 'boolean');
    assert.equal(typeof check.weight, 'number');
    assert.ok(check.weight > 0);
  }
  assert.equal(new Set(readiness.checks.map((c) => c.id)).size, readiness.checks.length, 'check ids are unique');

  const undone = readiness.checks.filter((c) => !c.done);
  assert.ok(undone.length > 0);
  assert.equal(readiness.gaps.length, undone.length);
  if (readiness.gaps.every((g) => g && typeof g === 'object')) {
    assert.deepEqual(
      new Set(readiness.gaps.map((g) => g.id)),
      new Set(undone.map((c) => c.id)),
    );
  }

  assert.notEqual(readiness.nextAction, null);
  assert.ok(undone.some((c) => c.id === readiness.nextAction.id));
  assert.equal(typeof readiness.nextAction.label, 'string');
  assert.ok(readiness.nextAction.label.length > 0);
  assert.equal(typeof readiness.nextAction.href, 'string');
  assert.ok(readiness.nextAction.href.length > 0);
});

test('computeReadiness score matches the weighted checks and improves with a full plan', () => {
  const empty = computeReadiness(createEmptyState(), NOW);

  const state = acceptAllGuardians(richestPlan());
  state.lastReviewedAt = NOW.toISOString();
  state.reviewedAt = NOW.toISOString();
  state.exportedAt = NOW.toISOString();
  const full = computeReadiness(state, NOW);

  assert.ok(full.score > empty.score);
  assert.ok(full.score >= 70, `a filled scenario plan should be mostly ready, got ${full.score}`);
  assert.ok(full.score <= 100);

  const totalWeight = full.checks.reduce((sum, c) => sum + c.weight, 0);
  const doneWeight = full.checks.filter((c) => c.done).reduce((sum, c) => sum + c.weight, 0);
  assert.ok(Math.abs(full.score - (100 * doneWeight) / totalWeight) <= 1);

  if (full.score === 100) {
    assert.deepEqual(full.gaps, []);
    assert.equal(full.nextAction, null);
  } else {
    assert.ok(full.gaps.length > 0);
    assert.notEqual(full.nextAction, null);
  }

  // Deterministic for the same inputs, and usable without an explicit clock.
  assert.deepEqual(computeReadiness(state, NOW), full);
  const defaulted = computeReadiness(state);
  assert.ok(defaulted.score >= 0 && defaulted.score <= 100);
});

test('guardianVisibility releases information stage by stage', () => {
  // disclosureStage: 4 = cleared for every stage, so only the activation stage gates visibility.
  const guardian = { id: 'g1', name: 'Sara Rahman', role: 'Emergency Coordinator', status: 'Accepted', disclosureStage: 4 };
  const expected = [
    { canSeeRole: true, canSeeContact: false, canSeeAssignedInstructions: false, canSeeSensitivePacket: false, canSeeFinalPacket: false },
    { canSeeRole: true, canSeeContact: true, canSeeAssignedInstructions: false, canSeeSensitivePacket: false, canSeeFinalPacket: false },
    { canSeeRole: true, canSeeContact: true, canSeeAssignedInstructions: true, canSeeSensitivePacket: false, canSeeFinalPacket: false },
    { canSeeRole: true, canSeeContact: true, canSeeAssignedInstructions: true, canSeeSensitivePacket: true, canSeeFinalPacket: false },
    { canSeeRole: true, canSeeContact: true, canSeeAssignedInstructions: true, canSeeSensitivePacket: true, canSeeFinalPacket: true },
  ];
  expected.forEach((want, stage) => {
    assert.deepEqual(guardianVisibility(guardian, stage), want, `stage ${stage}`);
  });
});

test('guardianVisibility gives revoked and declined guardians nothing, at any stage', () => {
  const nothing = {
    canSeeRole: false,
    canSeeContact: false,
    canSeeAssignedInstructions: false,
    canSeeSensitivePacket: false,
    canSeeFinalPacket: false,
  };
  for (const status of ['Revoked', 'Declined']) {
    for (let stage = 0; stage <= 4; stage += 1) {
      assert.deepEqual(
        guardianVisibility({ id: 'g1', name: 'Former Guardian', status, disclosureStage: 4 }, stage),
        nothing,
        `${status} at stage ${stage}`,
      );
    }
  }
});

/** A responsibility from a scenario plan, with owner/backup guaranteed to resolve. */
function responsibilityFixture() {
  const state = acceptAllGuardians(richestPlan());
  const responsibility = clone(
    state.responsibilities.find((r) => (r.owner || r.ownerId) && (r.backup || r.backupId))
      ?? state.responsibilities[0],
  );
  if (!responsibility.owner && !responsibility.ownerId) {
    responsibility.owner = state.guardians[0].name;
    responsibility.ownerId = state.guardians[0].id;
  }
  if (!responsibility.backup && !responsibility.backupId) {
    const backup = state.guardians[1] ?? state.guardians[0];
    responsibility.backup = backup.name;
    responsibility.backupId = backup.id;
  }
  delete responsibility.status;
  responsibility.completed = false;
  responsibility.blocked = false;
  const recent = NOW.toISOString();
  for (const field of ['lastReviewedAt', 'reviewedAt', 'lastVerifiedAt', 'updatedAt']) {
    responsibility[field] = recent;
  }
  responsibility.deadlineAt = new Date(NOW.getTime() + 7 * DAY).toISOString();
  responsibility.dueAt = responsibility.deadlineAt;
  responsibility.reviewDate = responsibility.deadlineAt.slice(0, 10);
  state.lastReviewedAt = recent;
  state.reviewedAt = recent;
  return { state, responsibility };
}

function blankFieldsMatching(item, pattern) {
  for (const key of Object.keys(item)) {
    if (pattern.test(key)) item[key] = '';
  }
}

test('responsibilityStatus covers ready, missing owner/backup, stale, blocked, completed', () => {
  {
    const { state, responsibility } = responsibilityFixture();
    assert.equal(responsibilityStatus(responsibility, state, NOW), 'ready');
  }
  {
    const { state, responsibility } = responsibilityFixture();
    blankFieldsMatching(responsibility, /owner/i);
    responsibility.owner = '';
    responsibility.ownerId = null;
    assert.equal(responsibilityStatus(responsibility, state, NOW), 'missing-owner');
  }
  {
    const { state, responsibility } = responsibilityFixture();
    blankFieldsMatching(responsibility, /backup/i);
    responsibility.backup = '';
    responsibility.backupId = null;
    assert.equal(responsibilityStatus(responsibility, state, NOW), 'missing-backup');
  }
  {
    const { state, responsibility } = responsibilityFixture();
    const longAgo = new Date(NOW.getTime() - 2 * 365 * DAY).toISOString();
    for (const field of ['lastReviewedAt', 'reviewedAt', 'lastVerifiedAt', 'updatedAt', 'createdAt']) {
      responsibility[field] = longAgo;
    }
    responsibility.reviewDate = new Date(Date.parse(longAgo) + DAY).toISOString().slice(0, 10);
    state.lastReviewedAt = longAgo;
    state.reviewedAt = longAgo;
    state.audit = [{ at: longAgo, action: 'Plan reviewed' }];
    assert.equal(responsibilityStatus(responsibility, state, NOW), 'stale');
  }
  {
    const { state, responsibility } = responsibilityFixture();
    responsibility.status = 'blocked';
    responsibility.blocked = true;
    responsibility.blockedReason = 'Waiting on the school office';
    assert.equal(responsibilityStatus(responsibility, state, NOW), 'blocked');
  }
  {
    const { state, responsibility } = responsibilityFixture();
    responsibility.status = 'completed';
    responsibility.completed = true;
    responsibility.completedAt = NOW.toISOString();
    assert.equal(responsibilityStatus(responsibility, state, NOW), 'completed');
  }
});

test('activationTransition follows the happy path', () => {
  assert.equal(activationTransition('idle', 'report-concern'), 'concern');
  assert.equal(activationTransition('concern', 'begin-verification'), 'verification');
  assert.equal(activationTransition('verification', 'verify'), 'stage-1');
  assert.equal(activationTransition('stage-1', 'advance'), 'stage-2');
  assert.equal(activationTransition('stage-2', 'advance'), 'stage-3');
  assert.equal(activationTransition('stage-3', 'advance'), 'stage-4');
  assert.equal(activationTransition('stage-4', 'complete'), 'completed');
});

test('activationTransition cancels an active activation as a false alarm', () => {
  for (const current of ['concern', 'verification', 'stage-1', 'stage-2', 'stage-3', 'stage-4']) {
    assert.equal(activationTransition(current, 'cancel-false-alarm'), 'cancelled', current);
  }
});

test('activationTransition resets from any state to idle', () => {
  for (const current of ['idle', 'concern', 'verification', 'stage-1', 'stage-2', 'stage-3', 'stage-4', 'completed', 'cancelled']) {
    assert.equal(activationTransition(current, 'reset'), 'idle', current);
  }
});

test('activationTransition rejects invalid transitions', () => {
  const invalid = [
    ['idle', 'begin-verification'],
    ['idle', 'verify'],
    ['idle', 'advance'],
    ['idle', 'complete'],
    ['idle', 'cancel-false-alarm'],
    ['concern', 'verify'],
    ['concern', 'advance'],
    ['concern', 'complete'],
    ['verification', 'advance'],
    ['verification', 'complete'],
    ['stage-1', 'complete'],
    ['stage-2', 'complete'],
    ['stage-3', 'complete'],
    ['stage-4', 'advance'],
    ['completed', 'advance'],
    ['completed', 'complete'],
    ['completed', 'cancel-false-alarm'],
    ['cancelled', 'advance'],
    ['cancelled', 'complete'],
    ['nonsense', 'advance'],
    ['idle', 'nonsense'],
    [null, 'advance'],
    ['idle', null],
  ];
  for (const [current, action] of invalid) {
    assert.equal(activationTransition(current, action), null, `${current} + ${action}`);
  }
});

test('scenarioTemplates provides 8 well-formed templates linked to real playbooks', () => {
  assert.equal(scenarioTemplates.length, 8);
  const playbookIds = new Set(playbookTemplates.map((p) => p.id));
  const ids = new Set();
  for (const template of scenarioTemplates) {
    assert.equal(typeof template.id, 'string');
    assert.ok(template.id.length > 0);
    assert.equal(ids.has(template.id), false, `duplicate scenario id ${template.id}`);
    ids.add(template.id);
    assertNonEmptyValue(template.title, `scenario ${template.id} needs a title`);
    for (const field of ['dependents', 'guardians', 'responsibilities', 'playbookIds']) {
      assert.ok(Array.isArray(template[field]), `scenario ${template.id}.${field} must be an array`);
    }
    assert.ok(template.guardians.length > 0, `scenario ${template.id} needs guardians`);
    assert.ok(template.responsibilities.length > 0, `scenario ${template.id} needs responsibilities`);
    assert.ok(template.playbookIds.length > 0, `scenario ${template.id} needs playbooks`);
    for (const playbookId of template.playbookIds) {
      assert.ok(playbookIds.has(playbookId), `scenario ${template.id} references unknown playbook ${playbookId}`);
    }
  }
});

test('buildScenarioPlan builds a valid plan with fresh unique ids for every template', () => {
  for (const template of scenarioTemplates) {
    const plan = buildScenarioPlan(template.id);
    assert.notEqual(plan, null, template.id);
    assert.equal(plan.dependents.length, template.dependents.length, template.id);
    assert.equal(plan.guardians.length, template.guardians.length, template.id);
    assert.equal(plan.responsibilities.length, template.responsibilities.length, template.id);
    assert.equal(typeof plan.passport, 'object');
    assert.ok(Array.isArray(plan.audit));

    const ids = [...plan.dependents, ...plan.guardians, ...plan.responsibilities].map((item) => item.id);
    assert.ok(ids.every((id) => typeof id === 'string' && id.length > 0), template.id);
    assert.equal(new Set(ids).size, ids.length, `ids unique in ${template.id}`);
    assert.equal(validateState(plan).ok, true, `plan for ${template.id} validates: ${validateState(plan).errors}`);
  }
});

test('buildScenarioPlan returns null for unknown templates and never shares state', () => {
  assert.equal(buildScenarioPlan('no-such-scenario'), null);
  assert.equal(buildScenarioPlan(''), null);
  assert.equal(buildScenarioPlan(null), null);
  assert.equal(buildScenarioPlan(undefined), null);

  const id = scenarioTemplates[0].id;
  const first = buildScenarioPlan(id);
  const second = buildScenarioPlan(id);
  assert.notEqual(first.guardians[0].id, second.guardians[0].id, 'each build gets fresh ids');

  const originalTitle = second.responsibilities[0].title;
  first.responsibilities[0].title = 'Mutated';
  assert.equal(buildScenarioPlan(id).responsibilities[0].title, originalTitle);
});

test('playbookTemplates provides 9 complete playbooks', () => {
  assert.equal(playbookTemplates.length, 9);
  const ids = new Set();
  const fields = [
    'title', 'trigger', 'verification', 'notified', 'releases',
    'immediate', 'first24', 'first7', 'escalation', 'completion', 'stages',
  ];
  for (const playbook of playbookTemplates) {
    assert.equal(typeof playbook.id, 'string');
    assert.ok(playbook.id.length > 0);
    assert.equal(ids.has(playbook.id), false, `duplicate playbook id ${playbook.id}`);
    ids.add(playbook.id);
    for (const field of fields) {
      assertNonEmptyValue(playbook[field], `playbook ${playbook.id} needs ${field}`);
    }
    assert.ok(Array.isArray(playbook.stages), `playbook ${playbook.id}.stages must be an array`);
    assert.ok(playbook.stages.length >= 2, `playbook ${playbook.id} needs multiple stages`);
  }
});

test('exportPlan wraps a state with product, protocol, version, and timestamp', () => {
  const state = migrateState(v1Sample());
  const exported = exportPlan(state, NOW.toISOString());
  assert.equal(exported.product, 'Everhold');
  assert.equal(exported.protocol, 'Continuum Protocol');
  assert.equal(exported.schemaVersion, 2);
  assert.equal(exported.exportedAt, NOW.toISOString());
  assert.deepEqual(exported.state, state);

  exported.state.dependents[0].name = 'Mutated';
  assert.equal(state.dependents[0].name, 'Amina', 'export must not alias the live state');

  const defaulted = exportPlan(state);
  assert.equal(typeof defaulted.exportedAt, 'string');
  assert.equal(Number.isNaN(Date.parse(defaulted.exportedAt)), false);
});

test('parseImport round-trips an exported plan', () => {
  const state = migrateState(v1Sample());
  const text = JSON.stringify(exportPlan(state, NOW.toISOString()));
  const result = parseImport(text);
  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, []);
  assert.equal(result.state.schemaVersion, 2);
  assert.equal(result.state.dependents[0].name, 'Amina');
  assert.equal(result.state.guardians.length, 2);
  assert.equal(validateState(result.state).ok, true);
});

test('parseImport accepts a raw v1 plan and upgrades it', () => {
  const result = parseImport(JSON.stringify(v1Sample()));
  assert.equal(result.ok, true);
  assert.equal(result.state.schemaVersion, 2);
  assert.equal(result.state.responsibilities[0].title, 'Collect Amina from school');
});

test('parseImport rejects malformed and invalid input with errors', () => {
  const badTexts = [
    '',
    'not json at all',
    '{broken',
    '42',
    '"just a string"',
    'null',
    JSON.stringify({ dependents: 'not-an-array' }),
    JSON.stringify({ state: { guardians: [{ id: 'g1', name: '' }] } }),
    JSON.stringify({ product: 'Everhold', state: { responsibilities: [{ id: 'r1', title: '' }] } }),
  ];
  for (const text of badTexts) {
    const result = parseImport(text);
    assert.equal(result.ok, false, `should reject: ${text}`);
    assert.ok(Array.isArray(result.errors) && result.errors.length > 0, `errors for: ${text}`);
    assert.ok(result.errors.every((e) => typeof e === 'string' && e.length > 0));
  }
});

test('public files contain no references to private working files', async () => {
  // Built dynamically so this test file itself does not contain the names.
  const forbidden = ['SKI' + 'LLS.md', 'PROM' + 'PTS.md'];
  const files = ['../index.html', '../README.md', '../assets/js/app.js', '../assets/js/core.js'];
  for (const file of files) {
    let content;
    try {
      content = await readFile(new URL(file, import.meta.url), 'utf8');
    } catch (error) {
      if (error.code === 'ENOENT') continue;
      throw error;
    }
    for (const name of forbidden) {
      assert.equal(content.includes(name), false, `${file} must not reference ${name}`);
    }
  }
});

test('every local reference in index.html exists on disk', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const refs = [...html.matchAll(/(?:src|href)\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
  const local = refs.filter((ref) => !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref));
  assert.ok(local.length > 0, 'index.html should reference local assets');
  for (const ref of local) {
    const path = decodeURIComponent(ref.split(/[?#]/)[0]).replace(/^\.\//, '').replace(/^\//, '');
    if (!path) continue;
    await assert.doesNotReject(
      access(new URL(`../${path}`, import.meta.url)),
      `index.html references missing file: ${ref}`,
    );
  }
});
