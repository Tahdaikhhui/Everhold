
import test from 'node:test';import assert from 'node:assert/strict';
import {BridgeClient,BridgeError} from '../assets/js/bridge.js';
import {newSalt,deriveVaultKey,sealVault,openVault} from '../assets/js/vault.js';
const origin='https://staging.example.invalid',token=async()=> 'test-credential',tag='"'+'a'.repeat(32)+'"',account='a'.repeat(64),headers={ETag:tag,'X-Everhold-Account':account};
test('encrypted transport uses conditional writes, refuses plaintext and never retries conflicts',async()=>{
 const salt=newSalt(),key=await deriveVaultKey('non-sensitive test phrase',salt),raw=await sealVault(key,salt,{label:'test record'});
 let requests=0;const client=new BridgeClient(origin,account,token,async(url,options)=>{
  requests++;assert.equal(url,origin+'/v1/vault');assert.equal(options.headers.get('Authorization'),'Bearer test-credential');assert.equal(options.headers.get('X-Everhold-Expected-Account'),account);assert.equal(options.redirect,'error');assert.equal(options.cache,'no-store');assert.equal(options.credentials,'omit');
  if(options.method==='GET')return new Response(raw,{headers});
  assert.ok(!options.body.includes('test record'));if(requests===2){assert.equal(options.headers.get('If-None-Match'),'*');return new Response('{}',{headers});}
  assert.equal(options.headers.get('If-Match'),tag);return new Response(null,{status:412,headers});
 });
 const remote=await client.readVault();assert.equal(remote.revision,tag);assert.deepEqual((await openVault(remote.raw,'non-sensitive test phrase')).payload,{label:'test record'});
 assert.equal(await client.writeVault(raw,null),tag);await assert.rejects(client.writeVault(raw,tag),e=>e instanceof BridgeError&&e.status===412);
 await assert.rejects(client.writeVault('{"label":"plaintext"}',null));assert.equal(requests,3);
});
test('transport rejects unsafe configuration, bad revision and malformed remote content',async()=>{
 assert.throws(()=>new BridgeClient('http://staging.example.invalid',account,token));assert.throws(()=>new BridgeClient(origin+'/api',account,token));assert.throws(()=>new BridgeClient('https://name:pass@example.invalid',account,token));
 const absent=new BridgeClient(origin,account,token,async()=>new Response(null,{status:404,headers}));assert.equal(await absent.readVault(),null);
 const malformed=new BridgeClient(origin,account,token,async()=>new Response('{}',{headers}));await assert.rejects(malformed.readVault());
 const noTag=new BridgeClient(origin,account,token,async()=>new Response('{}',{headers:{'X-Everhold-Account':account}}));await assert.rejects(noTag.readVault(),/revision/);
 const unauthorized=new BridgeClient(origin,account,async()=>'',async()=>{throw Error('must not fetch')});await assert.rejects(unauthorized.readVault(),e=>e.status===401);
});
test('consent transport sends only opaque references and explicit actions',async()=>{
 const recipient='b'.repeat(64),id='c'.repeat(32);let calls=0;
 const client=new BridgeClient(origin,account,token,async(url,options)=>{
  calls++;const body=JSON.parse(options.body);
  if(calls===1){assert.equal(url,origin+'/v1/consents');assert.deepEqual(body,{recipient,taskRef:id,days:7});}
  else {assert.equal(url,origin+'/v1/consents/action');assert.deepEqual(body,{id,action:'accept'});}
  return new Response(JSON.stringify({id,owner:calls===1?account:recipient,recipient:calls===1?recipient:account,taskRef:id,status:calls===1?'pending':'accepted',createdAt:'2026-12-15T00:00:00Z',updatedAt:'2026-12-15T00:00:00Z',expiresAt:'2026-12-22T00:00:00Z'}),{headers});
 });
 await assert.rejects(client.requestConsent(recipient,id,31));await client.requestConsent(recipient,id,7);await client.respondConsent(id,'accept');assert.equal(calls,2);
});
test('account mismatch and untrusted consent responses fail closed',async()=>{
 const id='c'.repeat(32),other='b'.repeat(64),outsider='d'.repeat(64);
 const record={id,owner:account,recipient:other,taskRef:id,status:'pending',createdAt:'2026-12-15T00:00:00Z',updatedAt:'2026-12-15T00:00:00Z',expiresAt:'2026-12-22T00:00:00Z'};
 const list={accountRef:account,requests:[record],limit:100,grantsVaultAccess:false};
 const client=(body,accountHeader=account)=>new BridgeClient(origin,account,token,async()=>new Response(JSON.stringify(body),{headers:{'X-Everhold-Account':accountHeader}}));
 assert.deepEqual(await client(list).listConsent(),list);
 await assert.rejects(client(list,other).listConsent(),/Account response mismatch/);
 await assert.rejects(client({...list,grantsVaultAccess:true}).listConsent());
 await assert.rejects(client({...list,requests:[{...record,owner:outsider}]}).listConsent());
 await assert.rejects(client({...list,requests:[record,record]}).listConsent());
 await assert.rejects(client({...record,status:'accepted'}).requestConsent(other,id,7));
 await assert.rejects(client({...record,status:'accepted'}).respondConsent(id,'accept'));
 await assert.rejects(client({...record,id:'e'.repeat(32),status:'revoked'}).respondConsent(id,'revoke'));
});
