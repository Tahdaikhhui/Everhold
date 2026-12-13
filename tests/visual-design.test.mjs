import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');

test('premium Everhold logo is a self-contained guardian-ring SVG', async () => {
  const icon = await read('../assets/img/icon.svg');
  const mark = await read('../assets/img/logo-mark.svg');
  for (const svg of [icon, mark]) {
    assert.match(svg, /<title id="title">Everhold<\/title>/);
    assert.match(svg, /guardian ring holding a protected light/i);
    assert.match(svg, /linearGradient id="gold"/);
    assert.match(svg, /linearGradient id="teal"/);
    assert.match(svg, /radialGradient id="pearl"/);
    assert.doesNotMatch(svg.replace('http://www.w3.org/2000/svg', ''), /https?:\/\//);
  }
});

test('hero contains the 3D orbit visual and tactile cards', async () => {
  const html = await read('../index.html');
  assert.match(html, /class="hero-stage"/);
  assert.match(html, /class="orbit-scene" aria-hidden="true"/);
  assert.match(html, /assets\/img\/logo-mark\.svg/);
  assert.ok((html.match(/data-tilt/g) || []).length >= 8);
});

test('visual layer supports depth, dark mode, touch, and reduced motion', async () => {
  const css = await read('../assets/css/styles.css');
  const js = await read('../assets/js/app.js');
  assert.match(css, /premium 3D visual layer/i);
  assert.match(css, /backdrop-filter:blur\(24px\)/);
  assert.match(css, /@media\(hover:none\),\(pointer:coarse\)/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(js, /prefers-reduced-motion: reduce/);
  assert.match(js, /hover: hover.*pointer: fine/);
  assert.doesNotMatch(css, /url\(https?:/);
});

test('service worker cache is bumped for the new design', async () => {
  const sw = await read('../service-worker.js');
  assert.match(sw, /everhold-v5/);
  assert.match(sw, /logo-mark\.svg/);
});
