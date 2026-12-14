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
 await page.setViewportSize({width:390,height:844});await page.locator('.topnav a[href="#guide"]').click();await page.waitForFunction(()=>document.body.dataset.workspace==='guide');assert.equal(await page.locator('#guide').isVisible(),true);assert.ok(await page.locator('.topnav a[href="#guide"]').evaluate(el=>el.getBoundingClientRect().height)<=48);
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});await page.waitForFunction(()=>!!navigator.serviceWorker.controller);const cacheStatus=await page.evaluate(async()=>({controller:navigator.serviceWorker.controller.scriptURL,keys:await caches.keys(),entry:!!(await caches.match(new URL('index.html',location.href).href))}));console.log('Offline shell:',cacheStatus);assert.ok(cacheStatus.entry);await context.setOffline(true);await page.reload();await page.waitForFunction(()=>document.body.dataset.workspace==='guide');assert.equal(await page.locator('#guide').isVisible(),true);
 assert.deepEqual(errors,[]);console.log('Browser smoke passed: themes, 32 choices, Japanese switch, persistence, compact mobile nav, offline reload.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
