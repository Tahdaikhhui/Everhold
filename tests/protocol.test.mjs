import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('protocol schema and example are valid JSON with required objects', async () => {
  const schema = JSON.parse(await readFile(new URL('../protocol/continuum.schema.json', import.meta.url), 'utf8'));
  const example = JSON.parse(await readFile(new URL('../protocol/examples/family-plan.json', import.meta.url), 'utf8'));
  assert.equal(schema.title, 'Continuum Protocol Plan');
  assert.equal(example.protocol, 'continuum');
  assert.ok(example.guardians.length >= 2);
  assert.ok(example.responsibilities.every(item => item.owner && item.backup && item.trigger));
});

test('public workspace contains genuine planning flows', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /id="startGuided"[^>]*data-i18n="startGuided"/);assert.doesNotMatch(html,/id="loadDemo"|id="reportConcern"|id="advanceSimulation"/);
  for (const phrase of ['Guardian Circle','Prepare real actions','Emergency Passport','Export encrypted backup','Open your private workspace','Next best action']) {
    assert.match(html, new RegExp(phrase));
  }
});
