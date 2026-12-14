import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');

test('Everhold logo is a minimal monochrome continuity-E mark', async () => {
  const icon = await read('../assets/img/icon.svg');
  const mark = await read('../assets/img/logo-mark.svg');
  for (const svg of [icon, mark]) {
    assert.match(svg, /<title id="title">Everhold<\/title>/);
    assert.match(svg, /open continuity circle held by three horizontal lines/i);
    assert.match(svg, /stroke="#f2efe7"/);
    assert.match(svg, /fill="#c8a96a"/);
    assert.doesNotMatch(svg, /Gradient|filter|guardian ring|pearl|shield/i);
    assert.doesNotMatch(svg.replace('http://www.w3.org/2000/svg', ''), /https?:\/\//);
  }
  assert.match(icon, /fill="#050607"/);
});

test('hero uses faint continuity symbols and a watermark, not orbit 3D', async () => {
  const html = await read('../index.html');
  assert.match(html, /class="continuity-symbols hero-symbols"/);
  assert.match(html, /class="hero-mark" src="assets\/img\/logo-mark\.svg"/);
  assert.doesNotMatch(html, /orbit-|hero-aura|data-tilt|themeToggle/);
  assert.match(html, /<body class="dark">/);
});

test('visual language is matte black editorial, without generic AI styling', async () => {
  const css = await read('../assets/css/styles.css');
  const js = await read('../assets/js/app.js');
  assert.match(css, /--black:#050607/);
  assert.match(css, /color-scheme:dark/);
  assert.match(css, /body::before/);
  assert.match(css, /opacity:\.055/);
  assert.match(css, /@media\(hover:none\),\(pointer:coarse\)/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
  assert.doesNotMatch(css, /backdrop-filter|linear-gradient|radial-gradient|conic-gradient\(from|#14b8a6|#2dd4bf|orbit|glass/i);
  assert.doesNotMatch(css, /url\(https?:/);
  assert.match(js, /prefers-reduced-motion: reduce/);
  assert.match(js, /hover: hover.*pointer: fine/);
  assert.doesNotMatch(js, /data-tilt|orbit-scene|rotateX|rotateY/);
});

test('service worker cache is bumped for the new design', async () => {
  const sw = await read('../service-worker.js');
  assert.match(sw, /everhold-v6/);
  assert.match(sw, /logo-mark\.svg/);
});
