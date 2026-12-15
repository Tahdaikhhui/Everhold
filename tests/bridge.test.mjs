
import test from 'node:test';import assert from 'node:assert/strict';
import {BridgeClient,BridgeError,connectBridge,SyncReview} from '../assets/js/bridge.js';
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

test('session bootstrap binds authenticated account and validates scopes',async()=>{
 const session={accountRef:account,vaultRead:true,vaultWrite:true,consentRead:false,consentWrite:false,grantsVaultAccess:false};
 const fetcher=async(url,options)=>{assert.equal(url,origin+'/v1/session');assert.equal(options.headers.Authorization,'Bearer test-credential');return new Response(JSON.stringify(session),{headers});};
 const connected=await connectBridge(origin,token,fetcher);assert.deepEqual(connected.session,session);
 await assert.rejects(connectBridge(origin,token,async()=>new Response(JSON.stringify({...session,accountRef:'b'.repeat(64)}),{headers})));
 await assert.rejects(connectBridge(origin,token,async()=>new Response(JSON.stringify({...session,grantsVaultAccess:true}),{headers})));
});
test('review requires confirmation, authenticated download and backup; detects changes',async()=>{
 const salt=newSalt(),key=await deriveVaultKey('test-only sync passphrase',salt);
 const local=await sealVault(key,salt,{label:'local'}),remote=await sealVault(key,salt,{label:'remote'});
 let writes=0,current={raw:remote,revision:tag};
 const client={readVault:async()=>current,writeVault:async(raw,revision)=>{writes++;assert.equal(raw,local);assert.equal(revision,tag);return tag;}};
 const prep=()=>SyncReview.prepare(client,local),read=async()=>local,yes=async()=>true,no=async()=>false;
 let review=await prep();assert.equal(review.comparison,'different');assert.equal(await review.upload(read,no),null);assert.equal(writes,0);await assert.rejects(review.upload(read,yes));
 review=await prep();await assert.rejects(review.upload(async()=>remote,yes),/Local vault changed/);assert.equal(writes,0);
 review=await prep();assert.equal(await review.upload(read,yes),tag);assert.equal(writes,1);
 review=await prep();await assert.rejects(review.download(read,no,yes,yes),/authentication/);
 review=await prep();await assert.rejects(review.download(read,yes,no,yes),/backup/);
 review=await prep();assert.deepEqual(await review.download(read,yes,yes,yes),{raw:remote,expectedLocal:local});
 review=await prep();current={raw:remote,revision:'"'+'b'.repeat(32)+'"'};await assert.rejects(review.download(read,yes,yes,yes),e=>e.status===412);
});

test('handover transport validates participants, expected state and response identity',async()=>{
 const consentId='c'.repeat(32),other='b'.repeat(64),taskRef='d'.repeat(32);
 const record={consentId,owner:account,recipient:other,taskRef,state:'requested',expiresAt:'2026-12-22T00:00:00Z',changedAt:'2026-12-15T00:00:00Z'};
 const list={accountRef:account,handovers:[record],limit:100,grantsVaultAccess:false};
 const client=body=>new BridgeClient(origin,account,token,async(url,opts)=>{if(opts.method==='POST'){assert.equal(url,origin+'/v1/handovers/action');assert.equal(JSON.parse(opts.body).consentId,consentId);}return new Response(JSON.stringify(body),{headers});});
 assert.deepEqual(await client(list).listHandovers(),list);
 assert.deepEqual(await client(record).changeHandover(consentId,'request'),record);
 await assert.rejects(client({...record,state:'acknowledged'}).changeHandover(consentId,'acknowledge'),/mismatch/);
 await assert.rejects(client({...record,consentId:'e'.repeat(32)}).changeHandover(consentId,'request'),/mismatch/);
 await assert.rejects(client({...list,grantsVaultAccess:true}).listHandovers());
 await assert.rejects(client({...list,handovers:[record,record]}).listHandovers());
 await assert.rejects(client({...list,handovers:[{...record,owner:'e'.repeat(64)}]}).listHandovers());
});
