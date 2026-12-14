import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import assert from 'node:assert/strict';
const root=process.cwd();const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=createServer(async(req,res)=>{try{let path=new URL(req.url,'http://localhost').pathname;if(path==='/')path='/index.html';const file=resolve(root,'.'+path);if(!file.startsWith(root+'/'))throw Error('path');res.setHeader('Content-Type',types[extname(file)]||'application/octet-stream');res.end(await readFile(file));}catch{res.statusCode=404;res.end('Not found');}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true});try{
 const context=await browser.newContext({viewport:{width:1280,height:800}});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url);await page.waitForFunction(()=>document.body.dataset.workspace==='dashboard');
 const accents=await page.locator('.topnav a').evaluateAll(els=>els.map(e=>getComputedStyle(e).getPropertyValue('--tone').trim()));assert.equal(new Set(accents).size,7);assert.notEqual(await page.locator('.brand strong').evaluate(el=>getComputedStyle(el).textShadow),'none');
 await page.locator('#themeToggle').click();await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');assert.equal(await page.locator('#themeToggle').getAttribute('aria-pressed'),'true');assert.equal(new Set(await page.locator('.topnav a').evaluateAll(els=>els.map(e=>getComputedStyle(e).getPropertyValue('--tone').trim()))).size,7);
 await page.locator('#languageToggle').click();assert.equal(await page.locator('#languageList [data-language]').count(),32);
 await page.locator('#languageSearch').fill('日本語');await page.locator('[data-language="ja"]').click();assert.equal(await page.locator('.topnav [data-i18n="navDashboard"]').textContent(),'概要');assert.equal(await page.locator('#heroTitle').textContent(),'大切なことを、未来へ。');
 await page.reload();await page.waitForFunction(()=>document.body.dataset.workspace==='dashboard');assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');assert.equal(await page.locator('#languageCurrent').textContent(),'JA');
 await page.locator('#languageToggle').click();await page.locator('#languageSearch').fill('English');await page.locator('[data-language="en"]').click();await page.locator('#themeToggle').click();assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
 // Follow each actual project button, verify rendered HTML and return navigation.
 for(const [key,route] of [['projectOverview','overview'],['roadmap','roadmap'],['protocol','continuum-protocol']]){
   await page.locator('a[data-i18n="'+key+'"]').click();
   await page.waitForURL('**/docs/'+route+'.html');
   assert.equal(await page.locator('h1').count(),1);
   assert.equal(await page.locator('.doc-section').count()>=4,true);
   assert.equal(await page.locator('nav[aria-label="Documentation"] a[aria-current="page"]').count(),1);
   assert.equal(await page.locator('.doc-hero').evaluate(el=>getComputedStyle(el).display),'grid');
   assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
   if(route==='overview'){await page.locator('#docTheme').click();assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');await page.locator('#docTheme').click();}
   await page.locator('.doc-breadcrumb a').click();
   await page.waitForFunction(()=>document.body.dataset.workspace==='dashboard');
 }
 // Genuine blank encrypted workspace: save user-authored data, inspect storage, lock and reopen.
 await page.locator('#startGuided').click();await page.locator('#vaultPassphrase').fill('a long test-only passphrase');await page.locator('#vaultConfirm').fill('a long test-only passphrase');await page.locator('#vaultSubmit').click();await page.waitForFunction(()=>document.body.dataset.workspace==='prepare');
 await page.locator('[data-open-dialog="dependentDialog"]').first().click();await page.locator('#dependentForm [name="name"]').fill('Fictional testing role');await page.locator('#dependentForm button[value="default"]').click();await page.waitForFunction(()=>document.getElementById('vaultSaveStatus').textContent==='Encrypted changes saved');assert.ok((await page.locator('#dependentList').textContent()).includes('Fictional testing role'));
 const stored=await page.evaluate(()=>({cipher:localStorage.getItem('everhold-encrypted-v1'),plain:localStorage.getItem('everhold-plan-v2')}));assert.ok(stored.cipher&&!stored.cipher.includes('Fictional testing role'));assert.equal(stored.plain,null);
 await page.locator('.topnav a[href="#data"]').click();await page.waitForFunction(()=>document.body.dataset.workspace==='data');const downloadEvent=page.waitForEvent('download');await page.locator('#exportData').click();const downloaded=await downloadEvent;const backup=await readFile(await downloaded.path(),'utf8');assert.equal(JSON.parse(backup).format,'everhold-local-vault-v1');assert.ok(!backup.includes('Fictional testing role'));
 await page.locator('#vaultAccess').click();await page.waitForFunction(()=>document.body.dataset.workspace==='dashboard'&&document.body.dataset.vault==='locked');await page.locator('#startGuided').click();await page.locator('#vaultPassphrase').fill('wrong long test passphrase');await page.locator('#vaultSubmit').click();await page.waitForFunction(()=>document.getElementById('vaultMessage').textContent.includes('Unable to unlock'));await page.locator('#vaultPassphrase').fill('a long test-only passphrase');await page.locator('#vaultSubmit').click();await page.waitForFunction(()=>document.body.dataset.workspace==='prepare');assert.ok((await page.locator('#dependentList').textContent()).includes('Fictional testing role'));
 await page.locator('.topnav a[href="#data"]').click();await page.waitForFunction(()=>document.body.dataset.workspace==='data');await page.locator('#restoreVault').click();await page.locator('#vaultRestoreFile').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:Buffer.from(backup)});await page.locator('#vaultPassphrase').fill('a long test-only passphrase');page.once('dialog',d=>d.accept());await page.locator('#vaultSubmit').click();await page.waitForFunction(()=>!document.getElementById('vaultDialog').open);assert.equal(await page.locator('body').getAttribute('data-vault'),'unlocked');
 await page.setViewportSize({width:390,height:844});await page.locator('.topnav a[href="#guide"]').click();await page.waitForFunction(()=>document.body.dataset.workspace==='guide');assert.equal(await page.locator('#guide').isVisible(),true);assert.ok(await page.locator('.topnav a[href="#guide"]').evaluate(el=>el.getBoundingClientRect().height)<=48);
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});await page.waitForFunction(()=>!!navigator.serviceWorker.controller);const cacheStatus=await page.evaluate(async()=>({controller:navigator.serviceWorker.controller.scriptURL,keys:await caches.keys(),entry:!!(await caches.match(new URL('index.html',location.href).href))}));console.log('Offline shell:',cacheStatus);assert.ok(cacheStatus.entry);await context.setOffline(true);await page.reload();await page.waitForFunction(()=>document.body.dataset.workspace==='guide');assert.equal(await page.locator('#guide').isVisible(),true);assert.equal(await page.locator('body').getAttribute('data-vault'),'locked');
 assert.deepEqual(errors,[]);console.log('Browser smoke passed: themes, 32 choices, Japanese switch, persistence, compact mobile nav, offline reload.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
