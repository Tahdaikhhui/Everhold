import test from 'node:test';
import assert from 'node:assert/strict';
import {upsertRecord,resolveWorkspace,guardianVisibility,responsibilityStatus,createEmptyState} from '../assets/js/core.js';
import {readFile} from 'node:fs/promises';
test('blank form IDs never overwrite existing records or generated IDs',()=>{
 let records=upsertRecord([], {id:'',name:'One'},()=> 'one');
 records=upsertRecord(records,{id:'',name:'Two'},()=> 'two');
 assert.deepEqual(records.map(x=>x.id),['one','two']);
 records=upsertRecord(records,{id:'one',name:'Updated'});
 assert.equal(records.length,2);assert.equal(records[0].name,'Updated');
});
test('workspace hash allowlist and skip link',()=>{
 for(const id of ['dashboard','guide','prepare','protect','practice','emergency','data']) assert.equal(resolveWorkspace('#'+id),id);
 assert.equal(resolveWorkspace('#app','practice'),'practice');assert.equal(resolveWorkspace('#unknown'),'dashboard');
});
test('guardian maximum disclosure is enforced at every activation stage',()=>{
 for(let cap=0;cap<=4;cap++) for(let stage=0;stage<=4;stage++){
  const v=guardianVisibility({status:'Accepted',disclosureStage:cap},stage);
  assert.equal(v.canSeeContact,cap>=1&&stage>=1);
  assert.equal(v.canSeeAssignedInstructions,cap>=2&&stage>=2);
  assert.equal(v.canSeeSensitivePacket,cap>=3&&stage>=3);
  assert.equal(v.canSeeFinalPacket,cap>=4&&stage>=4);
 }
});
test('responsibilities require distinct accepted owner and backup',()=>{
 const state=createEmptyState(),r={owner:'A',backup:'B'};
 assert.equal(responsibilityStatus(r,state),'missing-owner');
 state.guardians=[{name:'A',status:'Accepted'},{name:'B',status:'Invited'}];
 assert.equal(responsibilityStatus(r,state),'missing-backup');
 state.guardians[1].status='Accepted';
 assert.equal(responsibilityStatus(r,state),'ready');
});
test('workspace sections and offline cache are explicitly scoped',async()=>{
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
 const sw=await readFile(new URL('../service-worker.js',import.meta.url),'utf8');
 for(const id of ['dashboard','guide','prepare','protect','practice','emergency','data'])assert.ok(html.includes('data-workspace="'+id+'"'));
 assert.match(html,/<progress[^>]+id="readinessBar"/);
 assert.match(sw,/shellUrls\.has/);assert.doesNotMatch(sw,/cache\.put/);
});
