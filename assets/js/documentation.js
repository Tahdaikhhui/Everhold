// Shared appearance preference; documentation never reads or edits plan data.
const key='everhold-theme';
const media=matchMedia('(prefers-color-scheme: dark)');
let preference='system';
try{const stored=localStorage.getItem(key);if(['light','dark','system'].includes(stored))preference=stored;}catch{}
const button=document.getElementById('docTheme');
function apply(){const dark=preference==='dark'||(preference==='system'&&media.matches);document.documentElement.dataset.theme=dark?'dark':'light';button.setAttribute('aria-pressed',String(dark));button.setAttribute('aria-label',dark?'Switch to light appearance':'Switch to dark appearance');document.getElementById('themeGlyph').textContent=dark?'☀':'☾';document.querySelector('meta[name="theme-color"]').content=dark?'#101e2b':'#f5f5ef';}
button.addEventListener('click',()=>{preference=document.documentElement.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(key,preference);}catch{}apply();});
media.addEventListener?.('change',()=>{if(preference==='system')apply();});
window.addEventListener('pageshow',()=>{try{const stored=localStorage.getItem(key);if(['light','dark','system'].includes(stored))preference=stored;}catch{}apply();});
apply();
