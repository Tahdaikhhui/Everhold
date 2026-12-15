
import test from 'node:test';import assert from 'node:assert/strict';
import {BridgeClient,BridgeError} from '../assets/js/bridge.js';
import {newSalt,deriveVaultKey,sealVault,openVault} from '../assets/js/vault.js';
const origin='https://staging.example.invalid',token=async()=> 'test-credential',tag='"'+'a'.repeat(32)+'"';
test('encrypted transport uses conditional writes, refuses plaintext and never retries conflicts',async()=>{
 const salt=newSalt(),key=await deriveVaultKey('non-sensitive test phrase',salt),raw=await sealVault(key,salt,{label:'test record'});
 let requests=0;const client=new BridgeClient(origin,token,async(url,options)=>{
  requests++;assert.equal(url,origin+'/v1/vault');assert.equal(options.headers.get('Authorization'),'Bearer test-credential');assert.equal(options.redirect,'error');assert.equal(options.cache,'no-store');assert.equal(options.credentials,'omit');
  if(options.method==='GET')return new Response(raw,{headers:{ETag:tag}});
  assert.ok(!options.body.includes('test record'));if(requests===2){assert.equal(options.headers.get('If-None-Match'),'*');return new Response('{}',{headers:{ETag:tag}});}
  assert.equal(options.headers.get('If-Match'),tag);return new Response(null,{status:412});
 });
 const remote=await client.readVault();assert.equal(remote.revision,tag);assert.deepEqual((await openVault(remote.raw,'non-sensitive test phrase')).payload,{label:'test record'});
 assert.equal(await client.writeVault(raw,null),tag);await assert.rejects(client.writeVault(raw,tag),e=>e instanceof BridgeError&&e.status===412);
 await assert.rejects(client.writeVault('{"label":"plaintext"}',null));assert.equal(requests,3);
});
test('transport rejects unsafe configuration, bad revision and malformed remote content',async()=>{
 assert.throws(()=>new BridgeClient('http://staging.example.invalid',token));assert.throws(()=>new BridgeClient(origin+'/api',token));assert.throws(()=>new BridgeClient('https://name:pass@example.invalid',token));
 const absent=new BridgeClient(origin,token,async()=>new Response(null,{status:404}));assert.equal(await absent.readVault(),null);
 const malformed=new BridgeClient(origin,token,async()=>new Response('{}',{headers:{ETag:tag}}));await assert.rejects(malformed.readVault());
 const noTag=new BridgeClient(origin,token,async()=>new Response('{}'));await assert.rejects(noTag.readVault(),/revision/);
 const unauthorized=new BridgeClient(origin,async()=>'',async()=>{throw Error('must not fetch')});await assert.rejects(unauthorized.readVault(),e=>e.status===401);
});
test('consent transport sends only opaque references and explicit actions',async()=>{
 const recipient='b'.repeat(64),id='c'.repeat(32);let calls=0;
 const client=new BridgeClient(origin,token,async(url,options)=>{
  calls++;const body=JSON.parse(options.body);
  if(calls===1){assert.equal(url,origin+'/v1/consents');assert.deepEqual(body,{recipient,taskRef:id,days:7});}
  else {assert.equal(url,origin+'/v1/consents/action');assert.deepEqual(body,{id,action:'accept'});}
  return new Response('{"status":"accepted"}');
 });
 await assert.rejects(client.requestConsent(recipient,id,31));await client.requestConsent(recipient,id,7);await client.respondConsent(id,'accept');assert.equal(calls,2);
});
