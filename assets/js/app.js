import {
  DISCLOSURE_STAGES, GUARDIAN_ROLES, activationTransition, buildScenarioPlan,
  computeReadiness, createEmptyState, duplicateResponsibilities, exportPlan,
  guardianVisibility, guardianWarnings, migrateState, parseImport, playbookTemplates,
  responsibilityStatus, scenarioTemplates, upsertRecord, resolveWorkspace
} from './core.js?v=071';
import { locales, translate } from './locales.js?v=071';
import {languages,normalizeLanguage} from './languages.js?v=071';

const STORAGE_KEY = 'everhold-plan-v2';
const LEGACY_KEY = 'everhold-demo-v1';
const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]));
const clone = value => JSON.parse(JSON.stringify(value));
const uid = () => crypto.randomUUID();

let storageFailed = false;
function readStorage(key) { try { return localStorage.getItem(key); } catch { storageFailed=true; return null; } }
function writeStorage(key,value) { try { localStorage.setItem(key,value); return true; } catch { storageFailed=true; return false; } }
function removeStorage(key) { try { localStorage.removeItem(key); return true; } catch { storageFailed=true; showStorageNotice(); return false; } }
function showStorageNotice() { const notice=$('storageNotice'); if (!notice) return; notice.hidden=!storageFailed; notice.textContent=language === 'bn' ? 'ব্রাউজারে তথ্য সংরক্ষণ বা মুছতে সমস্যা হয়েছে। পৃষ্ঠা বন্ধ করার আগে ব্যাকআপ নিন।' : 'Browser storage is unavailable or an operation failed. Export a backup before closing this page.'; }
let state = loadState();
let language = normalizeLanguage(readStorage('everhold-language') || state.settings.language);
let undoSnapshot = null;
let pendingUndoSnapshot = null;
function beginUndo() { pendingUndoSnapshot = clone(state); }
let simulation = {playbook:null, state:'idle', receipts:[]};
let guided = {step:0, scenario:state.onboarding.scenario || '', preview:null};
let toastTimer;

function loadState() {
  try {
    const current = readStorage(STORAGE_KEY);
    if (current) return migrateState(JSON.parse(current));
    const legacy = readStorage(LEGACY_KEY);
    if (legacy) {
      const migrated = migrateState(JSON.parse(legacy));
      migrated.audit.unshift({at:new Date().toISOString(), action:'Plan migrated to schema version 2'});
      writeStorage(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }
  } catch { /* fall through to empty */ }
  return createEmptyState();
}
function persist(action, {undo=false} = {}) {
  if (undo) { undoSnapshot = pendingUndoSnapshot || clone(state); pendingUndoSnapshot = null; }
  if (action) state.audit.unshift({at:new Date().toISOString(), action});
  state.audit = state.audit.slice(0,100);
  state.settings.language = language;
  writeStorage(STORAGE_KEY, JSON.stringify(state));
  $('undoAction').disabled = !undoSnapshot;
  render();
}
function toast(message) {
  const el = $('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>el.classList.remove('show'), 3600);
}
function t(key) { return translate(language, key); }
function applyLanguage() {
  document.documentElement.lang = language === 'bn' ? 'bn' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => { const key=el.dataset.i18n; el.textContent=t(key); const actual=locales[language]?.[key] ? language : 'en'; el.lang=actual; el.dir=languages.find(item=>item.code===actual)?.dir || 'ltr'; });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  $('languageCurrent').textContent = language.toUpperCase();
  $('languageToggle').title = languages.find(item=>item.code===language)?.name || 'English';
  $('languageToggle').setAttribute('aria-label', t('languageTitle')+' — '+(languages.find(item=>item.code===language)?.name || 'English'));
  $('languageCurrent').lang=language;
  $('languageCurrent').dir=languages.find(item=>item.code===language)?.dir || 'ltr';
  writeStorage('everhold-language', language);
}
function statusLabel(status) {
  return {
    ready:t('statusReady'),'missing-owner':t('statusOwner'),'missing-backup':t('statusBackup'),
    stale:t('statusStale'),blocked:t('statusBlocked'),completed:t('statusCompleted')
  }[status] || status;
}
function statusClass(status) {
  return status === 'ready' || status === 'completed' ? 'good' : status === 'blocked' ? 'danger-badge' : 'warn';
}

function render() {
  applyLanguage();
  showStorageNotice();
  const readiness = computeReadiness(state);
  $('readinessScore').textContent = readiness.score;
  $('readinessRingText').textContent = `${readiness.score}%`;
  $('readinessRing').dataset.score = String(readiness.score);
  $('dialProgress').setAttribute('stroke-dasharray', `${readiness.score} ${100-readiness.score}`);
  $('milestoneCount').textContent = `${readiness.checks.filter(c=>c.done).length} / ${readiness.checks.length}`;
  $('readinessRing').setAttribute('aria-label', `${t('planCompletion')} ${readiness.score}%`);
  $('readinessBar').value = readiness.score;
  $('readinessBar').setAttribute('aria-label', t('planCompletion'));
  $('nextActionText').textContent = readiness.nextAction ? t('check_'+readiness.nextAction.id) : t('planReadyNext');
  $('nextActionLink').href = readiness.nextAction?.href || '#practice';
  $('nextActionLink').textContent = readiness.nextAction ? t('continue') : t('modePractice');
  $('readinessChecklist').innerHTML = readiness.checks.map(check =>
    `<li class="${check.done?'done':''}"><span class="check" aria-hidden="true">${check.done?'✓':'○'}</span><span>${esc(t('check_'+check.id))}</span><span class="sr-only">${esc(t(check.done?'readinessComplete':'readinessRemaining'))}</span></li>`
  ).join('');
  $('statDependents').textContent = state.dependents.length;
  $('statGuardians').textContent = state.guardians.filter(g=>g.status==='Accepted').length;
  $('statResponsibilities').textContent = state.responsibilities.length;
  $('statPlaybooks').textContent = playbookTemplates.length;
  $('guidedButton').textContent = state.onboarding.started && !state.onboarding.completed ? t('resumePlan') : t('guidedButton');
  renderGraph(); renderDependents(); renderGuardians(); renderResponsibilities();
  renderPlaybooks(); renderStages(); renderPassport(); renderAudit(); renderOptions();
}

function renderGraph() {
  const accepted = state.guardians.filter(g=>g.status==='Accepted').length;
  const ready = state.responsibilities.filter(r=>responsibilityStatus(r,state)==='ready').length;
  $('continuityGraph').innerHTML = `
    <div class="graph-node">${state.dependents.length}<small>${esc(t('dependents'))}</small></div><span class="graph-link" aria-hidden="true">→</span>
    <div class="graph-node">${ready}/${state.responsibilities.length}<small>Ready responsibilities</small></div><span class="graph-link" aria-hidden="true">→</span>
    <div class="graph-node">${accepted}<small>${esc(t('statGuardians'))}</small></div><span class="graph-link" aria-hidden="true">→</span>
    <div class="graph-node">${state.passport.name ? '✓' : '○'}<small>Emergency Passport</small></div>`;
  $('continuityGraph').setAttribute('aria-label', `${state.dependents.length} dependents, ${ready} of ${state.responsibilities.length} responsibilities ready, ${accepted} accepted guardians`);
  $('continuityList').innerHTML = state.responsibilities.length
    ? state.responsibilities.slice(0,8).map(r=>`<li>${esc(r.dependent || 'General')} → ${esc(r.title)} → ${esc(r.owner || 'missing owner')} / backup ${esc(r.backup || 'missing')}</li>`).join('')
    : '<li>No continuity links yet. Start with a guided scenario or add one responsibility.</li>';
}
function empty(message) { return `<div class="empty">${esc(message)}</div>`; }
function renderDependents() {
  $('dependentList').innerHTML = state.dependents.length ? state.dependents.map(d=>`
    <article class="item-card">
      <h4>${esc(d.name)}</h4><p>${esc(d.note || 'No note yet.')}</p>
      ${d.routine?`<p><strong>Routine:</strong> ${esc(d.routine)}</p>`:''}
      ${d.importantNeeds?`<p><strong>Needs:</strong> ${esc(d.importantNeeds)}</p>`:''}
      <div class="meta"><span class="badge">${esc(d.type)}</span>${d.relationship?`<span class="badge">${esc(d.relationship)}</span>`:''}${d.reviewDate?`<span class="badge">Review ${esc(d.reviewDate)}</span>`:''}</div>
      <div class="card-actions"><button class="secondary" data-edit="dependents" data-id="${esc(d.id)}">${esc(t('edit'))}</button><button class="ghost" data-delete="dependents" data-id="${esc(d.id)}">${esc(t('remove'))}</button></div>
    </article>`).join('') : empty('No dependents yet. Add a child, parent, partner, pet, business, property, or travel plan.');
}
function visibilitySummary(guardian) {
  const v = guardianVisibility(guardian, guardian.disclosureStage);
  const visible = [
    v.canSeeRole && 'role', v.canSeeContact && 'contact',
    v.canSeeAssignedInstructions && 'assigned instructions',
    v.canSeeSensitivePacket && 'sensitive packet', v.canSeeFinalPacket && 'final packet'
  ].filter(Boolean);
  return visible.length ? visible.join(', ') : 'nothing while revoked, declined, or expired';
}
function renderGuardians() {
  const warnings = guardianWarnings(state);
  $('guardianWarnings').innerHTML = warnings.map(w=>`<p>⚠ ${esc(w)}</p>`).join('');
  $('guardianList').innerHTML = state.guardians.length ? state.guardians.map(g=>`
    <article class="item-card">
      <h4>${esc(g.name)}</h4>
      <p>${esc(g.scope || 'Scope not recorded yet.')}</p>
      <p>${esc(g.contact || 'No contact recorded')} · ${esc(g.contactMethod)}</p>
      <div class="meta">
        <span class="badge">${esc(g.role)}</span>
        <span class="badge ${g.status==='Accepted'?'good':['Revoked','Declined','Expired'].includes(g.status)?'danger-badge':'warn'}">${esc(g.status)}</span>
        <span class="badge">Up to stage ${g.disclosureStage}</span>
        ${g.reviewDate?`<span class="badge">Review ${esc(g.reviewDate)}</span>`:''}
      </div>
      <details><summary>What this guardian can see</summary>
        <p>At their highest approved stage: ${esc(visibilitySummary(g))}.</p>
        <p>Assigned: ${esc(g.assignedDependents.join(', ') || 'No dependents assigned')}.</p>
        ${g.invitationNote?`<p>Invitation draft: ${esc(g.invitationNote)}</p>`:''}
      </details>
      <div class="card-actions">
        ${g.status!=='Accepted' && !['Revoked','Declined'].includes(g.status)?`<button class="secondary" data-guardian-status="Accepted" data-id="${esc(g.id)}">Mark accepted</button>`:''}
        ${g.status==='Accepted'?`<button class="ghost" data-guardian-status="Revoked" data-id="${esc(g.id)}">Revoke</button>`:''}
        <button class="secondary" data-edit="guardians" data-id="${esc(g.id)}">${esc(t('edit'))}</button>
        <button class="ghost" data-delete="guardians" data-id="${esc(g.id)}">${esc(t('remove'))}</button>
      </div>
    </article>`).join('') : empty('No guardians yet. Invite one emergency coordinator first, then add scoped backup roles.');
}
function renderResponsibilities() {
  const query = ($('responsibilitySearch').value || '').trim().toLowerCase();
  const statusFilter = $('responsibilityStatusFilter').value;
  const groupBy = $('responsibilityGroup').value;
  const duplicates = new Set(duplicateResponsibilities(state.responsibilities));
  let items = state.responsibilities.map(r=>({...r,_status:responsibilityStatus(r,state)}))
    .filter(r=>JSON.stringify(r).toLowerCase().includes(query))
    .filter(r=>!statusFilter || r._status===statusFilter);
  const warnings = [];
  if (duplicates.size) warnings.push(`${duplicates.size} possible duplicate responsibility found. Review before relying on it.`);
  const stale = items.filter(r=>r._status==='stale').length;
  if (stale) warnings.push(`${stale} responsibility review date has passed.`);
  $('responsibilityWarnings').innerHTML = warnings.map(w=>`<p>⚠ ${esc(w)}</p>`).join('');
  const card = r => `
    <article class="item-card">
      <h4>${esc(r.title)}</h4><p>${esc(r.instructions || 'No instructions yet.')}</p>
      <div class="meta">
        <span class="badge ${statusClass(r._status)}">${esc(statusLabel(r._status))}</span>
        <span class="badge">${esc(r.category)}</span><span class="badge">${esc(r.dependent || 'General')}</span>
        <span class="badge">Owner: ${esc(r.owner || 'Missing')}</span><span class="badge">Backup: ${esc(r.backup || 'Missing')}</span>
        <span class="badge">${esc(r.trigger)} · Stage ${r.disclosureStage}</span>
        ${r.deadline?`<span class="badge">${esc(r.deadline)}</span>`:''}
        ${duplicates.has(r.id)?'<span class="badge warn">Possible duplicate</span>':''}
      </div>
      <details><summary>Full instructions and safeguards</summary>
        ${r.documentLocation?`<p><strong>Documents:</strong> ${esc(r.documentLocation)}</p>`:''}
        ${r.contacts?`<p><strong>Contacts:</strong> ${esc(r.contacts)}</p>`:''}
        ${r.costResponsibility?`<p><strong>Cost:</strong> ${esc(r.costResponsibility)}</p>`:''}
        ${r.reviewDate?`<p><strong>Review:</strong> ${esc(r.reviewDate)}</p>`:''}
        ${r.checklist.length?`<ul>${r.checklist.map(item=>`<li>${item.done?'✓':'○'} ${esc(item.label)}</li>`).join('')}</ul>`:''}
      </details>
      <div class="card-actions">
        ${!r.completedAt?`<button class="secondary" data-complete-responsibility="${esc(r.id)}">Mark completed</button>`:''}
        <button class="secondary" data-edit="responsibilities" data-id="${esc(r.id)}">${esc(t('edit'))}</button>
        <button class="ghost" data-delete="responsibilities" data-id="${esc(r.id)}">${esc(t('remove'))}</button>
      </div>
    </article>`;
  if (!items.length) { $('responsibilityList').innerHTML = empty('No matching responsibilities. Add the first concrete task someone must complete for you.'); return; }
  if (!groupBy) { $('responsibilityList').innerHTML = items.map(card).join(''); return; }
  const groups = new Map();
  items.forEach(item=>{
    const key = item[groupBy] || 'Unassigned';
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(item);
  });
  $('responsibilityList').innerHTML = [...groups.entries()].map(([name,group]) =>
    `<section aria-label="${esc(name)}"><h4>${esc(name)} (${group.length})</h4><div class="card-list">${group.map(card).join('')}</div></section>`
  ).join('');
}
function renderPlaybooks() {
  $('playbookList').innerHTML = playbookTemplates.map(p=>`
    <article class="item-card">
      <h4>${esc(p.title)}</h4><p><strong>Trigger:</strong> ${esc(p.trigger)}</p>
      <div class="meta"><span class="badge">${p.stages.length} stages</span><span class="badge">Safe simulation</span></div>
      <details><summary>Verification, release, and first actions</summary>
        <p><strong>Verification:</strong> ${esc(p.verification)}</p>
        <p><strong>Notified:</strong> ${esc(p.notified)}</p>
        <p><strong>Released:</strong> ${esc(p.releases)}</p>
        <p><strong>Immediate:</strong> ${esc(p.immediate)}</p>
        <p><strong>First 24 hours:</strong> ${esc(p.first24)}</p>
        <p><strong>First 7 days:</strong> ${esc(p.first7)}</p>
        <p><strong>Escalation:</strong> ${esc(p.escalation)}</p>
      </details>
      <div class="card-actions"><button class="secondary" data-simulate="${p.id}">Run simulation</button></div>
    </article>`).join('');
}
function renderStages() {
  $('stageList').innerHTML = DISCLOSURE_STAGES.map(stage =>
    `<li><strong>${esc(stage.label)}</strong><span>${esc(stage.summary)}</span></li>`
  ).join('');
}
function renderPassport() {
  const labels = [
    ['name',t('passportName')],['blood',t('blood')],['allergies',t('allergies')],['medicine',t('medicine')],
    ['conditions',t('conditions')],['communicationNeeds',t('communicationNeeds')],['mobilityNeeds',t('mobilityNeeds')],
    ['contact',t('emergencyContact')],['coordinator',t('coordinator')],['language',t('preferredLanguage')],
    ['instructions',t('passportInstructions')],['reviewDate',t('reviewDate')]
  ];
  $('passportPreview').innerHTML = labels.map(([key,label])=>`<dt>${esc(label)}</dt><dd>${esc(state.passport[key] || '—')}</dd>`).join('');
  $('passportVersion').textContent = `v${state.passport.version || 1}`;
  const form = $('passportForm');
  labels.forEach(([key])=>{ if (form.elements[key]) form.elements[key].value = state.passport[key] || ''; });
}
function renderAudit() {
  $('auditList').innerHTML = state.audit.length
    ? state.audit.map(item=>`<li><time datetime="${esc(item.at)}">${esc(new Date(item.at).toLocaleString(language==='bn'?'bn-BD':'en-GB'))}</time> — ${esc(item.action)}</li>`).join('')
    : '<li>No audit events yet.</li>';
}
function renderOptions() {
  $('guardianRole').innerHTML = GUARDIAN_ROLES.map(role=>`<option>${esc(role)}</option>`).join('');
  $('dependentOptions').innerHTML = state.dependents.map(d=>`<option value="${esc(d.name)}"></option>`).join('');
  $('guardianOptions').innerHTML = state.guardians.map(g=>`<option value="${esc(g.name)}"></option>`).join('');
}

function openDialog(id) {
  const dialog = $(id);
  if (!dialog.open) dialog.showModal();
}
function fillForm(formId, item, titleKey, addKey) {
  const form = $(formId);
  form.reset();
  Object.entries(item || {}).forEach(([key,value])=>{
    if (!form.elements[key]) return;
    form.elements[key].value = key === 'assignedDependents' ? (value || []).join(', ')
      : key === 'checklist' ? (value || []).map(entry=>entry.label).join('\n') : value ?? '';
  });
  const title = form.querySelector('h2');
  title.textContent = t(item?.id ? titleKey : addKey);
}
function openEditor(collection, item=null) {
  const map = {
    dependents:['dependentDialog','dependentForm','editDependentTitle','addDependentTitle'],
    guardians:['guardianDialog','guardianForm','editGuardianTitle','addGuardianTitle'],
    responsibilities:['responsibilityDialog','responsibilityForm','editResponsibilityTitle','addResponsibilityTitle']
  };
  const [dialogId,formId,editKey,addKey] = map[collection];
  fillForm(formId,item,editKey,addKey);
  openDialog(dialogId);
}
function upsert(collection, data, label) {
  beginUndo();
  const index = data.id ? state[collection].findIndex(item=>item.id===data.id) : -1;
  state[collection] = upsertRecord(state[collection],data,uid);
  persist(`${label} ${index>=0?'updated':'added'}: ${data.name || data.title}`, {undo:true});
  toast(`${label} saved.`);
}

document.addEventListener('click', event => {
  const open = event.target.closest('[data-open-dialog]');
  if (open) {
    const collection = open.dataset.openDialog.replace('Dialog','s');
    openEditor(collection === 'responsibilitys' ? 'responsibilities' : collection);
  }
  const edit = event.target.closest('[data-edit]');
  if (edit) openEditor(edit.dataset.edit, state[edit.dataset.edit].find(item=>item.id===edit.dataset.id));
  const del = event.target.closest('[data-delete]');
  if (del) {
    if (!confirm(t('confirmRemove'))) return;
    beginUndo();
    const item = state[del.dataset.delete].find(entry=>entry.id===del.dataset.id);
    state[del.dataset.delete] = state[del.dataset.delete].filter(entry=>entry.id!==del.dataset.id);
    persist(`Removed ${item?.name || item?.title || 'item'}`, {undo:true});
    toast('Removed. Undo is available in Your data.');
  }
  const guardianStatus = event.target.closest('[data-guardian-status]');
  if (guardianStatus) {
    const guardian = state.guardians.find(g=>g.id===guardianStatus.dataset.id);
    if (guardian) {
      if (!confirm(t(guardianStatus.dataset.guardianStatus === 'Accepted' ? 'confirmConsent' : 'confirmRevoke'))) return;
      beginUndo();
      guardian.status = guardianStatus.dataset.guardianStatus;
      guardian.revokedAt = guardian.status === 'Revoked' ? new Date().toISOString() : '';
      persist(`Guardian ${guardian.status.toLowerCase()}: ${guardian.name}`, {undo:true});
      toast(`Guardian marked ${guardian.status.toLowerCase()}.`);
    }
  }
  const complete = event.target.closest('[data-complete-responsibility]');
  if (complete) {
    const item = state.responsibilities.find(r=>r.id===complete.dataset.completeResponsibility);
    if (item) {
      beginUndo();
      item.completedAt = new Date().toISOString();
      item.checklist = item.checklist.map(entry=>({...entry,done:true}));
      persist(`Responsibility completed: ${item.title}`, {undo:true});
      toast('Responsibility marked completed.');
    }
  }
  const sim = event.target.closest('[data-simulate]');
  if (sim) startSimulation(sim.dataset.simulate);
});

function bindForm(id, handler) {
  $(id).addEventListener('submit', event => {
    if (event.submitter?.value === 'cancel') return;
    event.preventDefault();
    const data=Object.fromEntries(new FormData(event.currentTarget).entries());
    if (('name' in data && !data.name.trim()) || ('title' in data && !data.title.trim())) { toast(t('nameRequired')); return; }
    handler(data);
    event.currentTarget.closest('dialog')?.close();
    event.currentTarget.reset();
  });
}
bindForm('dependentForm', data => upsert('dependents', data, 'Dependent'));
bindForm('guardianForm', data => upsert('guardians', {
  ...data, disclosureStage:Number(data.disclosureStage),
  assignedDependents:data.assignedDependents.split(',').map(x=>x.trim()).filter(Boolean)
}, 'Guardian'));
bindForm('responsibilityForm', data => upsert('responsibilities', {
  ...data, disclosureStage:Number(data.disclosureStage),
  checklist:data.checklist.split('\n').map(label=>label.trim()).filter(Boolean).map(label=>({label,done:false}))
}, 'Responsibility'));

$('passportForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  beginUndo();
  state.passport = {...state.passport,...data,version:(state.passport.version||1)+1};
  persist('Emergency Passport updated', {undo:true});
  toast('Emergency Passport saved in this browser.');
});
['responsibilitySearch','responsibilityStatusFilter','responsibilityGroup'].forEach(id =>
  $(id).addEventListener('input', renderResponsibilities));
$('markReviewed').addEventListener('click', () => {
  beginUndo();
  const today = new Date().toISOString();
  state.responsibilities.forEach(r=>{ r.lastReviewedAt = today; });
  state.settings.lastReviewedAt = today;
  persist('All responsibilities reviewed', {undo:true});
  toast('Responsibilities marked reviewed.');
});

/* Guided onboarding */
function renderGuided() {
  document.querySelectorAll('[data-guided-step]').forEach(section =>
    section.hidden = Number(section.dataset.guidedStep) !== guided.step);
  document.querySelectorAll('[data-step-indicator]').forEach(item => {
    const step = Number(item.dataset.stepIndicator);
    item.classList.toggle('active', step === guided.step);
    if (step === guided.step) item.setAttribute('aria-current','step'); else item.removeAttribute('aria-current');
    item.classList.toggle('done', step < guided.step);
  });
  $('scenarioList').innerHTML = scenarioTemplates.map(template => `
    <button class="scenario-card" type="button" role="radio" aria-checked="${guided.scenario===template.id}" data-scenario="${template.id}">
      <span><strong>${esc(template.title)}</strong><span>${esc(template.description)}</span></span>
    </button>`).join('');
  $('guidedBack').disabled = guided.step === 0;
  $('guidedNext').hidden = guided.step === 2;
  $('guidedConfirm').hidden = guided.step !== 2;
  if (guided.step === 2) renderScenarioPreview();
}
function renderScenarioPreview() {
  guided.preview = buildScenarioPlan(guided.scenario);
  if (!guided.preview) { $('scenarioPreview').innerHTML = empty('Choose a scenario first.'); return; }
  const list = items => `<ul>${items.map(item=>`<li>${esc(item.name || item.title)}</li>`).join('')}</ul>`;
  $('scenarioPreview').innerHTML = `
    <section><h4>${esc(t('dependents'))}</h4>${list(guided.preview.dependents)}</section>
    <section><h4>Guardians to invite</h4>${list(guided.preview.guardians)}<p class="microcopy">They start as Invited, not Accepted. Confirm consent with each person.</p></section>
    <section><h4>${esc(t('responsibilities'))}</h4>${list(guided.preview.responsibilities)}</section>
    <p class="microcopy">Starter items merge with your current plan and remain fully editable. Use Undo in Your data if needed.</p>`;
}
function openGuided() {
  guided.step = state.onboarding.completed ? 0 : Math.min(2, state.onboarding.step || 0);
  guided.scenario = state.onboarding.scenario || guided.scenario || scenarioTemplates[0].id;
  $('guidedName').value = state.onboarding.draftName || state.profile.displayName || '';
  renderGuided(); openDialog('guidedDialog');
}
$('startGuided').addEventListener('click', openGuided);
$('guidedButton').addEventListener('click', openGuided);
$('scenarioList').addEventListener('click', event => {
  const card = event.target.closest('[data-scenario]');
  if (!card) return;
  guided.scenario = card.dataset.scenario;
  renderGuided();
  [...$('scenarioList').querySelectorAll('[data-scenario]')].find(el=>el.dataset.scenario===guided.scenario)?.focus();
});
$('guidedBack').addEventListener('click', () => { guided.step = Math.max(0,guided.step-1); renderGuided(); });
$('guidedNext').addEventListener('click', () => {
  if (guided.step === 0 && !guided.scenario) { toast('Choose a scenario first.'); return; }
  guided.step = Math.min(2,guided.step+1);
  state.onboarding = {...state.onboarding,started:true,completed:false,skipped:false,step:guided.step,scenario:guided.scenario,draftName:$('guidedName').value.trim()};
  persist();
  renderGuided();
});
function skipGuided() {
  state.onboarding = {...state.onboarding,started:true,skipped:true,step:guided.step,scenario:guided.scenario,draftName:$('guidedName').value.trim()};
  persist('Guided plan skipped for now');
  if ($('guidedDialog').open) $('guidedDialog').close();
  toast('Saved your place. Resume the guided plan anytime.');
}
$('guidedSkip').addEventListener('click', skipGuided);
$('skipGuided').addEventListener('click', skipGuided);
$('guidedConfirm').addEventListener('click', () => {
  const preview = guided.preview || buildScenarioPlan(guided.scenario);
  if (!preview) return;
  const name = $('guidedName').value.trim();
  beginUndo();
  state.dependents.push(...preview.dependents);
  state.guardians.push(...preview.guardians);
  state.responsibilities.push(...preview.responsibilities);
  state.profile = {...state.profile,displayName:name || state.profile.displayName,scenario:guided.scenario};
  if (name && !state.passport.name) state.passport.name = name;
  state.onboarding = {started:true,completed:true,skipped:false,step:2,scenario:guided.scenario,draftName:name};
  persist(`Guided starter plan added: ${scenarioTemplates.find(s=>s.id===guided.scenario)?.title || guided.scenario}`, {undo:true});
  $('guidedDialog').close();
  toast('Starter plan added. Invite guardians and edit every item.');
  navigateWorkspace('prepare');
});

function demoPlan() {
  const plan = buildScenarioPlan('parent');
  const names = {'Emergency coordinator':'Sara Rahman','Child guardian':'Imran Chowdhury'};
  plan.guardians.forEach(g=>{ g.name = names[g.name] || g.name; g.status='Accepted'; g.contact='demo@example.com'; });
  plan.responsibilities.forEach(r=>{ r.owner = names[r.owner] || r.owner; r.backup = names[r.backup] || r.backup; });
  plan.dependents[0].name = 'Amina — daughter';
  plan.responsibilities.forEach(r=>r.dependent='Amina — daughter');
  plan.guardians.push({id:uid(),name:'Dr. Laila Noor',role:'Medical Guardian',contact:'demo@example.com',contactMethod:'Email',status:'Invited',scope:'Medicine and hospital communication.',assignedDependents:['Amina — daughter'],disclosureStage:3,reviewDate:'',expiresAt:'',invitationNote:'',revokedAt:''});
  return plan;
}
$('loadDemo').addEventListener('click', () => {
  if ((state.dependents.length || state.guardians.length || state.responsibilities.length || state.passport.name) && !confirm(t('confirmDemoReplace'))) return;
  beginUndo();
  const demo = demoPlan();
  state = {...createEmptyState(),...demo,
    profile:{displayName:'Example household',country:'Bangladesh',preferredLanguage:language,scenario:'parent'},
    onboarding:{started:true,completed:true,skipped:false,step:2,scenario:'parent',draftName:'Example household'},
    passport:{...createEmptyState().passport,name:'Example household',blood:'O+',allergies:'Penicillin',medicine:'Asthma inhaler as needed',contact:'Sara Rahman — demo contact',coordinator:'Sara Rahman',language:'English / বাংলা',reviewDate:'',version:1},
    settings:{language,theme:state.settings.theme,demoMode:true,lastReviewedAt:''},
    audit:[{at:new Date().toISOString(),action:'Example family loaded'}]
  };
  persist(null,{undo:true});
  toast('Example family loaded. No real people were contacted.');
  navigateWorkspace('prepare');
});

/* Simulation */
const simulationLabels = {
  idle:'No case is active.',concern:'Concern reported. Notify the user and start the waiting rule.',
  verification:'Verification in progress. A trigger is not proof.',
  'stage-1':'Stage 1: coordinator notified; no sensitive packet released.',
  'stage-2':'Stage 2: assigned operational instructions released.',
  'stage-3':'Stage 3: extended assigned instructions may be released.',
  'stage-4':'Stage 4: final instructions follow the plan and applicable law.',
  completed:'Simulation complete. Every release and task would be audited.',
  cancelled:'False alarm cancelled before further release. Guardians would be notified and the case reviewed.'
};
function complicationText() {
  return {
    disagree:'Complication: guardians disagree. Pause sensitive release, use the coordinator and threshold rule, and record dissent.',
    missing:'Complication: assigned guardian is unavailable. Escalate to backup and coordinator.',
    stale:'Complication: contact information is stale. Use alternate channels and mark the plan for urgent review.',
    incomplete:'Complication: plan is incomplete. Release only verified assigned instructions and record every gap.'
  }[$('simulationComplication').value] || '';
}
function updateSimulation(message) {
  const playbook = simulation.playbook;
  $('simulationTitle').textContent = playbook?.title || t('choosePlaybook');
  $('simulationStatus').textContent = [message || simulationLabels[simulation.state], complicationText()].filter(Boolean).join(' ');
  const activeIndex = {idle:-1,concern:0,verification:1,'stage-1':2,'stage-2':3,'stage-3':4,'stage-4':5,completed:6,cancelled:-1}[simulation.state];
  $('simulationSteps').innerHTML = playbook ? playbook.stages.map((stage,index)=>
    `<li class="${index<activeIndex?'done':index===activeIndex?'active':''}">${esc(stage)}</li>`).join('') : '';
  $('reportConcern').disabled = !playbook || simulation.state !== 'idle';
  $('beginVerification').disabled = simulation.state !== 'concern';
  $('verifyEmergency').disabled = simulation.state !== 'verification';
  $('advanceSimulation').disabled = !['stage-1','stage-2','stage-3'].includes(simulation.state);
  $('completeSimulation').disabled = simulation.state !== 'stage-4';
  $('cancelSimulation').disabled = !['concern','verification','stage-1','stage-2','stage-3','stage-4'].includes(simulation.state);
}
function transition(action) {
  const next = activationTransition(simulation.state, action);
  if (!next) { toast('That simulation step is not available yet.'); return; }
  simulation.state = next;
  simulation.receipts.push({at:new Date().toISOString(),action,state:next});
  updateSimulation();
  if (next === 'completed' || next === 'cancelled') {
    persist(`Simulation ${next}: ${simulation.playbook.title}`);
  }
}
function startSimulation(id) {
  simulation = {playbook:playbookTemplates.find(p=>p.id===id),state:'idle',receipts:[]};
  updateSimulation('Playbook selected. Report a concern to begin the safe simulation.');
  persist(`Simulation prepared: ${simulation.playbook.title}`);
  navigateWorkspace('practice');
}
$('reportConcern').addEventListener('click',()=>transition('report-concern'));
$('beginVerification').addEventListener('click',()=>transition('begin-verification'));
$('verifyEmergency').addEventListener('click',()=>transition('verify'));
$('advanceSimulation').addEventListener('click',()=>transition('advance'));
$('completeSimulation').addEventListener('click',()=>transition('complete'));
$('cancelSimulation').addEventListener('click',()=>transition('cancel-false-alarm'));
$('resetSimulation').addEventListener('click',()=>{
  simulation={playbook:null,state:'idle',receipts:[]}; updateSimulation(t('noCase'));
});
$('simulationComplication').addEventListener('change',()=>updateSimulation());

/* Data */
function download(filename, content, type='application/json') {
  const blob = new Blob([content],{type});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = filename; link.click();
  setTimeout(()=>URL.revokeObjectURL(url),0);
}
$('exportData').addEventListener('click', () => {
  state.audit.unshift({at:new Date().toISOString(),action:'Plan exported'});
  state.settings.lastReviewedAt = new Date().toISOString();
  writeStorage(STORAGE_KEY,JSON.stringify(state));
  download('everhold-plan-backup.json', JSON.stringify(exportPlan(state),null,2));
  render(); toast('Backup exported.');
});
$('exportSummary').addEventListener('click', () => {
  const readiness = computeReadiness(state);
  const lines = [
    'Everhold continuity plan summary','If you cannot act, your life still can.','',
    `Readiness: ${readiness.score}%`,`Next action: ${readiness.nextAction?.label || 'Practice and review'}`, '',
    'Dependents',...state.dependents.map(d=>`- ${d.name} (${d.type}): ${d.note || ''}`),'',
    'Guardians',...state.guardians.map(g=>`- ${g.name} — ${g.role}, ${g.status}, up to stage ${g.disclosureStage}`),'',
    'Responsibilities',...state.responsibilities.map(r=>`- ${r.title}: owner ${r.owner || 'missing'}, backup ${r.backup || 'missing'}, trigger ${r.trigger}`),'',
    'Emergency Passport',`- Name: ${state.passport.name || '—'}`,`- Contact: ${state.passport.contact || '—'}`,
    `- Allergies: ${state.passport.allergies || '—'}`,`- Medicine: ${state.passport.medicine || '—'}`,'',
    'Local planning preview: stored in the browser; not legal, medical, financial, or emergency advice.'
  ];
  download('everhold-plan-summary.txt',lines.join('\n'),'text/plain;charset=utf-8');
  persist('Readable plan summary exported');
  toast('Readable summary downloaded.');
});
$('importData').addEventListener('change', async event => {
  const file = event.target.files[0];
  if (!file) return;
  const result = parseImport(await file.text());
  if (!result.ok) {
    toast(`Import failed: ${result.errors[0] || 'Invalid Everhold backup.'}`);
  } else if (confirm('Replace the current browser plan with this validated import? Undo will be available.')) {
    undoSnapshot = clone(state);
    state = result.state;
    language = state.settings.language || language;
    persist('Plan imported');
    $('undoAction').disabled = false;
    toast('Plan imported and migrated if needed.');
  }
  event.target.value = '';
});
$('undoAction').addEventListener('click', () => {
  if (!undoSnapshot) return;
  const current = clone(state);
  state = undoSnapshot;
  undoSnapshot = current;
  persist('Undo applied');
  toast('Undo applied. Press Undo again to redo.');
});
$('deleteData').addEventListener('click', async () => {
  if (!confirm('Delete all Everhold data from this browser? Export first if you need a backup.')) return;
  undoSnapshot = clone(state);
  state = createEmptyState();
  state.settings.language = language;
  const removedCurrent=removeStorage(STORAGE_KEY);
  const removedLegacy=removeStorage(LEGACY_KEY);
  // The service worker caches public shell assets, not plan data. Preserve offline access.
  $('undoAction').disabled = false;
  render();
  toast(t(removedCurrent && removedLegacy ? 'deletedNotice' : 'storageDeleteFailed'));
});
$('printPassport').addEventListener('click',()=>window.print());
$('passportViewToggle').addEventListener('click', event => {
  const wallet = $('passportCard').classList.toggle('wallet');
  event.currentTarget.textContent = wallet ? t('fullView') : t('walletView');
  event.currentTarget.setAttribute('aria-pressed',String(wallet));
});

/* Appearance is a persistent preference; system follows the OS. */
const mediaTheme=matchMedia('(prefers-color-scheme: dark)');
let theme=['light','dark','system'].includes(readStorage('everhold-theme')) ? readStorage('everhold-theme') : state.settings.theme;
function applyTheme() {
  if(!['light','dark','system'].includes(theme)) theme='system';
  const dark=theme==='dark'||(theme==='system'&&mediaTheme.matches);
  document.body.classList.toggle('dark',dark);
  document.body.classList.toggle('light',!dark);
  document.documentElement.dataset.theme=dark?'dark':'light';
  document.querySelector('meta[name="theme-color"]').content=dark?'#101e2b':'#f5f5ef';
  $('themeToggle').setAttribute('aria-pressed',String(dark));
  $('themeToggle').setAttribute('aria-label',dark?t('themeLight'):t('themeDark'));
  $('themeToggle').title=dark?t('themeLight'):t('themeDark');
  $('themeState').textContent=dark?t('themeDark'):t('themeLight');
  $('systemTheme').checked=theme==='system';
  state.settings.theme=theme;
}
$('themeToggle').addEventListener('click',()=>{theme=document.documentElement.dataset.theme==='dark'?'light':'dark';writeStorage('everhold-theme',theme);applyTheme();persist();});
$('systemTheme').addEventListener('change',()=>{theme=$('systemTheme').checked?'system':document.documentElement.dataset.theme;writeStorage('everhold-theme',theme);applyTheme();persist();});
mediaTheme.addEventListener?.('change',()=>{if(theme==='system')applyTheme();});
function renderLanguagePicker(){
  const query=$('languageSearch').value.trim().toLocaleLowerCase();
  const filtered=languages.filter(item=>[item.name,item.english,item.code].some(s=>s.toLocaleLowerCase().includes(query)));
  $('languageList').innerHTML=filtered.map(item=>`<button class="language-card" type="button" data-language="${esc(item.code)}" aria-pressed="${item.code===language}"><span class="language-code" aria-hidden="true">${esc(item.code.toUpperCase())}</span><span><strong lang="${esc(item.code)}" dir="${item.dir}">${esc(item.name)}</strong><small>${esc(item.english)} · ${item.coverage==='existing'?'Broader interface':'Core interface'}</small></span><span aria-hidden="true">${item.code===language?'✓':'→'}</span></button>`).join('');
  $('languageEmpty').hidden=filtered.length>0;
}
$('languageToggle').addEventListener('click',()=>{$('languageSearch').value='';renderLanguagePicker();openDialog('languageDialog');$('languageSearch').focus();});
$('languageSearch').addEventListener('input',renderLanguagePicker);
$('languageList').addEventListener('click',event=>{
  const button=event.target.closest('[data-language]');if(!button)return;
  language=normalizeLanguage(button.dataset.language);
  state.settings.language=language;state.profile.preferredLanguage=language;
  persist();applyTheme();updateSimulation();$('languageDialog').close();$('languageToggle').focus();
});

applyTheme();
render();
updateSimulation(t('noCase'));
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('service-worker.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{});
}

/* Quiet editorial motion: section reveals and a barely perceptible
   drift of the background continuity symbols. Disabled for
   reduced-motion and coarse/touch pointers. */
(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const revealTargets = document.querySelectorAll('.section, .stats article, .mode-card, .panel, .passport, .guided-banner');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  } else {
    revealTargets.forEach(el => el.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.06, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach(el => observer.observe(el));
  }

  if (reducedMotion || !finePointer) return;
  const hero = document.querySelector('.hero');
  const symbols = document.querySelector('.hero-symbols');
  const mark = document.querySelector('.hero-mark');
  if (!hero || !symbols) return;
  hero.addEventListener('pointermove', event => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    symbols.style.transform = `translate3d(${x * -10}px, ${y * -7}px, 0)`;
    if (mark) mark.style.transform = `translate3d(${x * 8}px, ${y * 6}px, 0)`;
  });
  hero.addEventListener('pointerleave', () => {
    symbols.style.transform = '';
    if (mark) mark.style.transform = '';
  });
})();

/* Keep navigation available and location explicit on every viewport. */
function updateNavigationLocation() {
  const workspace = resolveWorkspace(location.hash, document.body.dataset.workspace);
  document.body.dataset.workspace = workspace;
  document.querySelectorAll('[data-workspace]').forEach(section => { section.hidden = section.dataset.workspace !== workspace; });
  $('workspaceBack').hidden = workspace === 'dashboard';
  $('workspaceDemo').hidden = workspace === 'dashboard';
  const links = [...document.querySelectorAll('.topnav a')];
  const active = links.find(link => link.getAttribute('href') === '#'+workspace) || links[0];
  links.forEach(link => {
    if (link === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
function navigateWorkspace(workspace) { if (location.hash !== '#'+workspace) location.hash=workspace; else updateNavigationLocation(); }
window.addEventListener('hashchange', () => { updateNavigationLocation(); if (location.hash !== '#app') { const heading=document.querySelector('[data-workspace="'+document.body.dataset.workspace+'"] h1, [data-workspace="'+document.body.dataset.workspace+'"] h2'); if (heading) { heading.tabIndex=-1; heading.focus({preventScroll:true}); } window.scrollTo({top:0,behavior:'instant'}); } });
updateNavigationLocation();
