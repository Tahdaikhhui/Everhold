import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { locales } from '../assets/js/locales.js';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');

test('English and Bangla locale dictionaries have identical keys', () => {
  assert.deepEqual(Object.keys(locales.bn).sort(), Object.keys(locales.en).sort());
  assert.ok(Object.keys(locales.en).length >= 100);
  assert.match(locales.bn.headline, /[\u0980-\u09FF]/);
});

test('every data-i18n key in index.html exists in both locales', async () => {
  const html = await read('index.html');
  const keys = [...html.matchAll(/data-i18n(?:-placeholder)?="([^"]+)"/g)].map(match => match[1]);
  assert.ok(keys.length >= 80);
  for (const key of new Set(keys)) {
    assert.ok(locales.en[key], `missing English key ${key}`);
    assert.ok(locales.bn[key], `missing Bangla key ${key}`);
  }
});

test('index exposes accessible landmarks, dialogs, live regions, and labels', async () => {
  const html = await read('index.html');
  for (const phrase of [
    'class="skip-link"','<main id="app"','aria-label="Primary"','aria-live="polite"',
    'id="vaultDialog"','id="vaultPassphrase"','id="dependentDialog"','id="guardianDialog"',
    'id="responsibilityDialog"','aria-pressed="false"'
  ]) assert.match(html, new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  const inputs = [...html.matchAll(/<(?:input|select|textarea)\b[^>]*>/g)].map(match => match[0]);
  assert.ok(inputs.length > 25);
  for (const input of inputs) {
    if (/type="hidden"/.test(input)) continue;
    assert.ok(/name=|id=|aria-label=/.test(input), `unlabelled control: ${input}`);
  }
});

test('service worker caches the complete offline shell and no private files', async () => {
  const worker = await read('service-worker.js');
  for (const asset of ['index.html','styles.css','app.js','core.js','locales.js','icon.svg','manifest.webmanifest']) {
    assert.match(worker, new RegExp(asset.replace('.', '\\.')));
  }
  assert.doesNotMatch(worker, new RegExp('SKI' + 'LLS|PROM' + 'PTS'));
});

test('repository root contains no private planning files', async () => {
  const entries = await readdir(root);
  assert.ok(!entries.includes('SKI' + 'LLS.md'));
  assert.ok(!entries.includes('PROM' + 'PTS.md'));
  assert.ok(!entries.includes('prompts'));
});
