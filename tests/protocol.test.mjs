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

test('prompt system contains master and department prompts', async () => {
  const prompts = await readFile(new URL('../PROMPTS.md', import.meta.url), 'utf8');
  const headings = prompts.match(/^## Prompt \d+/gm) || [];
  assert.equal(headings.length, 31);
  assert.match(prompts, /If you cannot act, your life still can/);
});

test('demo contains core Everhold flows', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  for (const phrase of ['Guardian Circle','Continuity playbooks','Emergency Passport','Export JSON backup','Activation simulation']) {
    assert.match(html, new RegExp(phrase));
  }
});
