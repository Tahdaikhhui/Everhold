import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read = path => readFile(new URL(path, import.meta.url), 'utf8');
test('Harbor logo uses a self-contained held-thread mark', async () => {
  for (const path of ['../assets/img/icon.svg','../assets/img/logo-mark.svg']) {
    const svg=await read(path);
    assert.match(svg, /<title id="title">Everhold<\/title>/);
    assert.match(svg, /interlocking open paths/);
    assert.match(svg, /stroke="#f4f7f4"/);
    assert.match(svg, /stroke="#93dfc4"/);
    assert.doesNotMatch(svg.replace('http://www.w3.org/2000/svg',''), /https?:\/\//);
  }
});
test('persistent navigation, honest completion language and offline revision', async () => {
  const [html,css,js,sw,manifest]=await Promise.all(['../index.html','../assets/css/styles.css','../assets/js/app.js','../service-worker.js','../manifest.webmanifest'].map(read));
  assert.match(html, /aria-current="location"/);
  assert.match(html, /plan complete/);
  assert.match(html, /Data is not encrypted/);
  assert.doesNotMatch(css, /\.topnav\s*\{\s*display:none/);
  assert.match(css, /--black:#101c25/);
  assert.match(css, /--accent:#93dfc4/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /@media print/);
  assert.match(js, /updateNavigationLocation/);
  assert.match(sw, /everhold-v8/);
  assert.equal(JSON.parse(manifest).theme_color,'#101c25');
});
