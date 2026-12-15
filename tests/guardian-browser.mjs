
import {chromium} from 'playwright';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import assert from 'node:assert/strict';
const server=createServer(async(req,res)=>{
 if(req.url==='/'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><html><head><link rel="stylesheet" href="/guardian.css"></head><body><main id="root"></main></body></html>');return;}
 const file={'/guardian.js':'staging/guardian.js','/handover.js':'staging/handover.js','/guardian.css':'staging/guardian.css','/bridge.js':'assets/js/bridge.js','/vault.js':'assets/js/vault.js'}[req.url];if(!file){res.statusCode=404;res.end();return;}res.setHeader('Content-Type',file.endsWith('.css')?'text/css':'text/javascript');res.end(await readFile(file));
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});await page.goto('http://127.0.0.1:'+server.address().port);
 await page.evaluate(async()=>{
  const {mountGuardian}=await import('/guardian.js');const {BridgeClient}=await import('/bridge.js');
  const account='a'.repeat(64),other='b'.repeat(64),id='c'.repeat(32),task='d'.repeat(32);
  const now=new Date(),expires=new Date(now.getTime()+86400000).toISOString();
  let rows=[{id,owner:other,recipient:account,taskRef:task,status:'pending',createdAt:now.toISOString(),updatedAt:now.toISOString(),expiresAt:expires}];
  const session={accountRef:account,vaultRead:false,vaultWrite:false,consentRead:true,consentWrite:true,grantsVaultAccess:false};
  window.calls=[];window.allow=true;window.fail=false;
  const client=new BridgeClient('https://staging.example.invalid',account,async()=>'test-token',async(url,opts)=>{
   const headers={'X-Everhold-Account':account};const body=opts.body?JSON.parse(opts.body):null;
   window.calls.push({method:opts.method,body});if(window.fail)return new Response(null,{status:503});
   if(opts.method==='GET')return new Response(JSON.stringify({accountRef:account,requests:rows,limit:100,grantsVaultAccess:false}),{headers});
   if(url.endsWith('/action')){const row=rows.find(r=>r.id===body.id);row.status={accept:'accepted',decline:'declined',revoke:'revoked'}[body.action];return new Response(JSON.stringify(row),{headers});}
   const row={id:'e'.repeat(32),owner:account,recipient:body.recipient,taskRef:body.taskRef,status:'pending',createdAt:now.toISOString(),updatedAt:now.toISOString(),expiresAt:expires};rows.push(row);return new Response(JSON.stringify(row),{headers});
  });
  window.dispose=mountGuardian(document.querySelector('#root'),session,client,async()=>window.allow);
  window.readOnly=()=>{window.dispose();window.dispose=mountGuardian(document.querySelector('#root'),{...session,consentWrite:false},client,async()=>true);};
 });
 const refresh=page.getByRole('button',{name:'Refresh requests'});await refresh.click();await page.getByRole('heading',{name:'Incoming · pending'}).waitFor();
 await page.evaluate(()=>window.allow=false);await page.getByRole('button',{name:'Accept request'}).click();await page.waitForFunction(()=>!document.querySelector('article button').disabled);
 assert.equal(await page.evaluate(()=>window.calls.filter(x=>x.method==='POST').length),0);
 await page.evaluate(()=>window.allow=true);await page.getByRole('button',{name:'Accept request'}).click();await page.getByRole('heading',{name:'Incoming · accepted'}).waitFor();
 await page.getByLabel('Recipient account reference').fill('b'.repeat(64));await page.getByLabel('Opaque responsibility reference').fill('d'.repeat(32));await page.getByRole('button',{name:'Request consent',exact:true}).click();await page.getByRole('heading',{name:'Outgoing · pending'}).waitFor();
 await page.locator('article').filter({hasText:'Outgoing · pending'}).getByRole('button',{name:'Revoke request'}).click();await page.getByRole('heading',{name:'Outgoing · revoked'}).waitFor();
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 await page.evaluate(()=>window.readOnly());await refresh.click();await page.getByRole('heading',{name:'Incoming · accepted'}).waitFor();assert.equal(await page.getByRole('button',{name:'Revoke request'}).count(),0);assert.ok(await page.getByRole('button',{name:'Request consent',exact:true}).isDisabled());
 await page.evaluate(()=>window.fail=true);await refresh.click();await page.getByRole('status').filter({hasText:'Operation could not be confirmed'}).waitFor();assert.equal(await page.locator('article').count(),0);
 await page.evaluate(()=>window.dispose());assert.equal(await page.locator('#root').textContent(),'');
 console.log('Guardian staging browser checks passed');
 await page.evaluate(async()=>{
  const {mountHandover}=await import('/handover.js');const {BridgeClient}=await import('/bridge.js');
  const account='a'.repeat(64),other='b'.repeat(64),consentId='c'.repeat(32),taskRef='d'.repeat(32);
  const row={consentId,owner:other,recipient:account,taskRef,state:'requested',expiresAt:new Date(Date.now()+86400000).toISOString(),changedAt:new Date().toISOString()};
  const session={accountRef:account,consentRead:true,consentWrite:true,grantsVaultAccess:false};
  window.handoverCalls=0;window.allow=false;
  const client=new BridgeClient('https://staging.example.invalid',account,async()=>'test-token',async(url,opts)=>{
   const headers={'X-Everhold-Account':account};
   if(opts.method==='GET')return new Response(JSON.stringify({accountRef:account,handovers:[row],limit:100,grantsVaultAccess:false}),{headers});
   window.handoverCalls++;row.state={acknowledge:'acknowledged',return:'returned',cancel:'cancelled'}[JSON.parse(opts.body).action];return new Response(JSON.stringify(row),{headers});
  });
  window.dispose=mountHandover(document.querySelector('#root'),session,client,async()=>window.allow);
 });
 await page.getByRole('button',{name:'Refresh handovers'}).click();await page.getByRole('heading',{name:'Recipient · requested'}).waitFor();
 assert.equal(await page.getByRole('button',{name:'Request handover'}).count(),0);
 await page.getByRole('button',{name:'Acknowledge handover'}).click();await page.getByRole('status').filter({hasText:'Cancelled by you'}).waitFor();assert.equal(await page.evaluate(()=>window.handoverCalls),0);
 await page.evaluate(()=>window.allow=true);await page.getByRole('button',{name:'Acknowledge handover'}).click();await page.getByRole('heading',{name:'Recipient · acknowledged'}).waitFor();
 await page.getByRole('button',{name:'Record return'}).click();await page.getByRole('heading',{name:'Recipient · returned'}).waitFor();assert.equal(await page.getByRole('button',{name:'Record return'}).count(),0);assert.equal(await page.evaluate(()=>window.handoverCalls),2);
 await page.evaluate(()=>window.dispose());
 console.log('Handover staging browser checks passed');
}finally{await browser.close();await new Promise(r=>server.close(r));}
