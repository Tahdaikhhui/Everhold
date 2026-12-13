const STORAGE_KEY = 'everhold-demo-v1';
const playbookTemplates = [
  { id:'unreachable', title:'If I am unreachable', scenario:'Unreachable', wait:'24 hours', approvals:'1 guardian', stages:['Notify emergency coordinator','Check last known plans and contacts','Release dependent-care instructions','Escalate to backup guardian and local help'] },
  { id:'hospital', title:'If I am in hospital', scenario:'Hospital', wait:'Verified admission', approvals:'Medical guardian', stages:['Confirm hospital and condition','Release medicine and allergy packet','Notify family coordinator','Activate dependent and home responsibilities'] },
  { id:'travel', title:'If I lose phone and wallet abroad', scenario:'Travel emergency', wait:'Immediate concern stage', approvals:'Emergency coordinator', stages:['Contact hotel, airline, or embassy','Release travel document locations','Arrange emergency funds through trusted person','Notify family and employer'] },
  { id:'disaster', title:'If disaster displaces my family', scenario:'Disaster', wait:'Safety check first', approvals:'2 guardians for sensitive packets', stages:['Confirm safe location','Share shelter and medical needs','Coordinate dependents and pets','Release document and insurance instructions'] },
  { id:'death', title:'If I die', scenario:'Death', wait:'Legal verification required', approvals:'Threshold guardians', stages:['Confirm through lawful process','Notify coordinator and legal contact','Release final instructions in stages','Coordinate dependents, accounts, property, and memorial wishes'] }
];

const demoState = {
  dependents:[
    {id:crypto.randomUUID(),name:'Amina — daughter',type:'Child',note:'School pickup by 4 p.m.; asthma inhaler in blue bag.'},
    {id:crypto.randomUUID(),name:'Father — elderly parent',type:'Parent',note:'Evening medicine at 8 p.m.; neighbour has spare key.'},
    {id:crypto.randomUUID(),name:'Milo — cat',type:'Pet',note:'Food twice daily; vet card in kitchen drawer.'}
  ],
  guardians:[
    {id:crypto.randomUUID(),name:'Sara Rahman',role:'Emergency Coordinator',contact:'sara@example.com',status:'Accepted'},
    {id:crypto.randomUUID(),name:'Imran Chowdhury',role:'Child Guardian',contact:'imran@example.com',status:'Accepted'},
    {id:crypto.randomUUID(),name:'Dr. Laila Noor',role:'Medical Guardian',contact:'laila@example.com',status:'Invited'}
  ],
  responsibilities:[
    {id:crypto.randomUUID(),title:'Collect Amina from school',dependent:'Amina — daughter',owner:'Imran Chowdhury',backup:'Sara Rahman',trigger:'Unreachable',deadline:'By 4 p.m.',instructions:'Show school authorization card. Take blue bag with inhaler. Message Sara when home.'},
    {id:crypto.randomUUID(),title:'Give father evening medicine',dependent:'Father — elderly parent',owner:'Sara Rahman',backup:'Imran Chowdhury',trigger:'Hospital',deadline:'8 p.m. daily',instructions:'Medicine box is beside bed. Confirm dose taken and record time.'},
    {id:crypto.randomUUID(),title:'Feed Milo and check water',dependent:'Milo — cat',owner:'Sara Rahman',backup:'Imran Chowdhury',trigger:'Travel emergency',deadline:'Morning and evening',instructions:'Food in kitchen cabinet. Vet card in drawer if ill.'},
    {id:crypto.randomUUID(),title:'Notify employer and pause client work',dependent:'Business',owner:'Sara Rahman',backup:'Imran Chowdhury',trigger:'Hospital',deadline:'Within 24 hours',instructions:'Send prepared status message. Do not share medical details.'}
  ],
  passport:{name:'Demo User',blood:'O+',allergies:'Penicillin',medicine:'Asthma inhaler as needed',contact:'Sara Rahman — +880 1XXX-XXXXXX',language:'English / বাংলা'},
  audit:[]
};

let state = loadState();
let simulation = { playbook:null, stage:-1, active:false };
let language = localStorage.getItem('everhold-language') || 'en';

const translations = {
  en:{eyebrow:'Open-source Human Continuity',headline:'If you cannot act, your life still can.',lede:'Everhold helps you pre-authorize trusted guardians, responsibilities, playbooks, and staged instructions so the people who depend on you are protected during hospital, travel, disaster, disappearance, or death.',buildPlan:'Build my plan',loadDemo:'Load demo family',viewPrompts:'View total prompts'},
  bn:{eyebrow:'ওপেন-সোর্স মানবিক ধারাবাহিকতা',headline:'আপনি কাজ করতে না পারলেও, আপনার জীবন থেমে থাকবে না।',lede:'হাসপাতাল, ভ্রমণ, দুর্যোগ, নিখোঁজ হওয়া বা মৃত্যুর মতো পরিস্থিতিতে আপনার ওপর নির্ভরশীল মানুষদের সুরক্ষায় Everhold বিশ্বস্ত অভিভাবক, দায়িত্ব, প্লেবুক ও ধাপে ধাপে নির্দেশনা আগে থেকে অনুমোদন করতে সাহায্য করে।',buildPlan:'আমার পরিকল্পনা তৈরি করুন',loadDemo:'ডেমো পরিবার দেখুন',viewPrompts:'সব প্রম্পট দেখুন'}
};

function emptyState(){ return {dependents:[],guardians:[],responsibilities:[],passport:{name:'',blood:'',allergies:'',medicine:'',contact:'',language:''},audit:[]}; }
function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? {...emptyState(), ...JSON.parse(raw)} : emptyState();
  }catch{ return emptyState(); }
}
function saveState(action){
  if(action) state.audit.unshift({at:new Date().toISOString(),action});
  state.audit = state.audit.slice(0,50);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  render();
}
function esc(value){ return String(value ?? '').replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch])); }
function toast(message){
  const el=document.getElementById('toast'); el.textContent=message; el.classList.add('show');
  setTimeout(()=>el.classList.remove('show'),3200);
}
function readiness(){
  const checks=[
    {label:'At least one dependent recorded',done:state.dependents.length>0},
    {label:'Emergency coordinator accepted',done:state.guardians.some(g=>g.role==='Emergency Coordinator'&&g.status==='Accepted')},
    {label:'At least two accepted guardians',done:state.guardians.filter(g=>g.status==='Accepted').length>=2},
    {label:'At least three responsibilities assigned',done:state.responsibilities.length>=3},
    {label:'Every responsibility has a backup',done:state.responsibilities.length>0&&state.responsibilities.every(r=>r.backup)},
    {label:'Emergency Passport completed',done:Boolean(state.passport.name&&state.passport.contact)},
    {label:'Plan exported or reviewed',done:state.audit.some(a=>/export|review/i.test(a.action))}
  ];
  const score=Math.round(checks.filter(c=>c.done).length/checks.length*100);
  return {checks,score};
}
function render(){
  const r=readiness();
  document.getElementById('readinessScore').textContent=r.score;
  document.getElementById('readinessRingText').textContent=`${r.score}%`;
  document.getElementById('readinessRing').style.setProperty('--score',r.score);
  document.getElementById('readinessBar').style.width=`${r.score}%`;
  document.getElementById('readinessChecklist').innerHTML=r.checks.map(c=>`<li class="${c.done?'done':''}"><span class="check">${c.done?'✓':'○'}</span><span>${esc(c.label)}</span></li>`).join('');
  document.getElementById('statDependents').textContent=state.dependents.length;
  document.getElementById('statGuardians').textContent=state.guardians.filter(g=>g.status==='Accepted').length;
  document.getElementById('statResponsibilities').textContent=state.responsibilities.length;
  document.getElementById('statPlaybooks').textContent=playbookTemplates.length;
  renderDependents(); renderGuardians(); renderResponsibilities(); renderPlaybooks(); renderPassport(); renderAudit(); applyLanguage();
}
function renderDependents(){
  const el=document.getElementById('dependentList');
  el.innerHTML=state.dependents.length?state.dependents.map(d=>`
    <article class="item-card"><h4>${esc(d.name)}</h4><p>${esc(d.note||'No note yet.')}</p>
    <div class="meta"><span class="badge">${esc(d.type)}</span></div>
    <div class="card-actions"><button class="ghost" data-delete="dependents" data-id="${d.id}">Remove</button></div></article>`).join('')
    :'<div class="empty">No dependents yet. Add a child, parent, partner, pet, business, or property.</div>';
}
function renderGuardians(){
  const el=document.getElementById('guardianList');
  el.innerHTML=state.guardians.length?state.guardians.map(g=>`
    <article class="item-card"><h4>${esc(g.name)}</h4><p>${esc(g.contact||'No contact recorded')}</p>
    <div class="meta"><span class="badge">${esc(g.role)}</span><span class="badge ${g.status==='Accepted'?'good':'warn'}">${esc(g.status)}</span></div>
    <div class="card-actions">${g.status!=='Accepted'?`<button class="secondary" data-accept-guardian="${g.id}">Mark accepted</button>`:''}<button class="ghost" data-delete="guardians" data-id="${g.id}">Remove</button></div></article>`).join('')
    :'<div class="empty">No guardians yet. Invite one emergency coordinator first.</div>';
}
function renderResponsibilities(){
  const q=(document.getElementById('responsibilitySearch')?.value||'').toLowerCase();
  const items=state.responsibilities.filter(r=>JSON.stringify(r).toLowerCase().includes(q));
  const el=document.getElementById('responsibilityList');
  el.innerHTML=items.length?items.map(r=>`
    <article class="item-card"><h4>${esc(r.title)}</h4><p>${esc(r.instructions||'No instructions yet.')}</p>
    <div class="meta"><span class="badge">${esc(r.dependent||'General')}</span><span class="badge good">Owner: ${esc(r.owner)}</span><span class="badge">Backup: ${esc(r.backup||'Missing')}</span><span class="badge">${esc(r.trigger)}</span><span class="badge">${esc(r.deadline||'No deadline')}</span></div>
    <div class="card-actions"><button class="ghost" data-delete="responsibilities" data-id="${r.id}">Remove</button></div></article>`).join('')
    :'<div class="empty">No matching responsibilities. Add the first concrete task someone must complete for you.</div>';
}
function renderPlaybooks(){
  document.getElementById('playbookList').innerHTML=playbookTemplates.map(p=>`
    <article class="item-card"><h4>${esc(p.title)}</h4><p>Waiting rule: ${esc(p.wait)}. Approval: ${esc(p.approvals)}.</p>
    <div class="meta"><span class="badge">${esc(p.scenario)}</span><span class="badge">${p.stages.length} stages</span></div>
    <div class="card-actions"><button class="secondary" data-simulate="${p.id}">Run simulation</button></div></article>`).join('');
}
function renderPassport(){
  const labels={name:'Name',blood:'Blood group',allergies:'Allergies',medicine:'Medicine',contact:'Emergency contact',language:'Language'};
  document.getElementById('passportPreview').innerHTML=Object.entries(labels).map(([key,label])=>`<dt>${label}</dt><dd>${esc(state.passport[key]||'—')}</dd>`).join('');
  const form=document.getElementById('passportForm');
  Object.entries(state.passport).forEach(([key,value])=>{ if(form.elements[key]) form.elements[key].value=value||''; });
}
function renderAudit(){
  const el=document.getElementById('auditList');
  el.innerHTML=state.audit.length?state.audit.map(a=>`<li><time>${new Date(a.at).toLocaleString()}</time> — ${esc(a.action)}</li>`).join(''):'<li>No audit events yet.</li>';
}
function applyLanguage(){
  document.documentElement.lang=language==='bn'?'bn':'en';
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const key=el.dataset.i18n; if(translations[language][key]) el.textContent=translations[language][key]; });
}
function startSimulation(id){
  simulation={playbook:playbookTemplates.find(p=>p.id===id),stage:0,active:true};
  updateSimulation('Concern reported. User notification and waiting rules begin.');
  saveState(`Simulation started: ${simulation.playbook.title}`);
}
function updateSimulation(status){
  const p=simulation.playbook;
  document.getElementById('simulationTitle').textContent=p?p.title:'Choose a playbook';
  document.getElementById('simulationStatus').textContent=status;
  document.getElementById('simulationSteps').innerHTML=p?p.stages.map((s,i)=>`<li class="${i<simulation.stage?'done':i===simulation.stage?'active':''}">${esc(s)}</li>`).join(''):'';
  document.getElementById('advanceSimulation').disabled=!simulation.active||simulation.stage>=p.stages.length;
  document.getElementById('cancelSimulation').disabled=!simulation.active;
}

document.addEventListener('click',event=>{
  const open=event.target.closest('[data-open-dialog]');
  if(open) document.getElementById(open.dataset.openDialog).showModal();
  const del=event.target.closest('[data-delete]');
  if(del){ state[del.dataset.delete]=state[del.dataset.delete].filter(x=>x.id!==del.dataset.id); saveState(`Removed item from ${del.dataset.delete}`); toast('Removed.'); }
  const accept=event.target.closest('[data-accept-guardian]');
  if(accept){ const g=state.guardians.find(x=>x.id===accept.dataset.acceptGuardian); if(g){g.status='Accepted'; saveState(`Guardian accepted: ${g.name}`); toast('Guardian marked accepted.');} }
  const sim=event.target.closest('[data-simulate]');
  if(sim) startSimulation(sim.dataset.simulate);
});

function bindForm(id,handler){
  document.getElementById(id).addEventListener('submit',event=>{
    const submitter=event.submitter;
    if(submitter?.value==='cancel') return;
    event.preventDefault();
    handler(Object.fromEntries(new FormData(event.currentTarget).entries()));
    event.currentTarget.closest('dialog')?.close();
    event.currentTarget.reset();
  });
}
bindForm('dependentForm',data=>{state.dependents.push({id:crypto.randomUUID(),...data});saveState(`Dependent added: ${data.name}`);toast('Dependent saved.');});
bindForm('guardianForm',data=>{state.guardians.push({id:crypto.randomUUID(),...data});saveState(`Guardian added: ${data.name} (${data.role})`);toast('Guardian saved.');});
bindForm('responsibilityForm',data=>{state.responsibilities.push({id:crypto.randomUUID(),...data});saveState(`Responsibility added: ${data.title}`);toast('Responsibility saved.');});

document.getElementById('passportForm').addEventListener('submit',event=>{
  event.preventDefault();
  state.passport=Object.fromEntries(new FormData(event.currentTarget).entries());
  saveState('Emergency Passport updated'); toast('Emergency Passport saved in this browser.');
});
document.getElementById('responsibilitySearch').addEventListener('input',renderResponsibilities);
document.getElementById('loadDemo').addEventListener('click',()=>{
  state=JSON.parse(JSON.stringify(demoState));
  state.audit=[{at:new Date().toISOString(),action:'Demo family loaded'}];
  saveState(); toast('Demo family loaded. No real people were contacted.');
  document.getElementById('plan').scrollIntoView({behavior:'smooth'});
});
document.getElementById('advanceSimulation').addEventListener('click',()=>{
  if(!simulation.active) return;
  simulation.stage++;
  if(simulation.stage>=simulation.playbook.stages.length){
    simulation.active=false;
    updateSimulation('Simulation complete. In production, every release and task would be audited.');
    saveState(`Simulation completed: ${simulation.playbook.title}`);
  }else{
    updateSimulation(`Stage ${simulation.stage+1} ready. Scoped instructions only; no extra information released.`);
  }
});
document.getElementById('cancelSimulation').addEventListener('click',()=>{
  if(!simulation.playbook) return;
  const title=simulation.playbook.title;
  simulation.active=false;
  updateSimulation('False alarm cancelled before further release. Guardians would be notified and the case reviewed.');
  saveState(`Simulation cancelled as false alarm: ${title}`);
});
document.getElementById('resetSimulation').addEventListener('click',()=>{
  simulation={playbook:null,stage:-1,active:false};
  updateSimulation('No case is active. This demo never contacts real people.');
});
document.getElementById('exportData').addEventListener('click',()=>{
  state.audit.unshift({at:new Date().toISOString(),action:'Plan exported'});
  localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
  const blob=new Blob([JSON.stringify({product:'Everhold',protocol:'Continuum Protocol',version:1,exportedAt:new Date().toISOString(),state},null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='everhold-plan-backup.json'; a.click(); URL.revokeObjectURL(a.href);
  render(); toast('Backup exported.');
});
document.getElementById('importData').addEventListener('change',async event=>{
  const file=event.target.files[0]; if(!file) return;
  try{
    const parsed=JSON.parse(await file.text());
    state={...emptyState(),...(parsed.state||parsed)};
    saveState('Plan imported'); toast('Plan imported.');
  }catch{ toast('Import failed. Choose a valid Everhold JSON backup.'); }
  event.target.value='';
});
document.getElementById('deleteData').addEventListener('click',()=>{
  if(!confirm('Delete all Everhold demo data from this browser?')) return;
  state=emptyState(); localStorage.removeItem(STORAGE_KEY); render(); toast('Demo data deleted.');
});
document.getElementById('printPassport').addEventListener('click',()=>window.print());
document.getElementById('themeToggle').addEventListener('click',()=>{
  document.body.classList.toggle('dark');
  localStorage.setItem('everhold-theme',document.body.classList.contains('dark')?'dark':'light');
});
document.getElementById('languageToggle').addEventListener('click',()=>{
  language=language==='en'?'bn':'en'; localStorage.setItem('everhold-language',language); applyLanguage();
  toast(language==='bn'?'বাংলা চালু হয়েছে।':'English enabled.');
});
if(localStorage.getItem('everhold-theme')==='dark') document.body.classList.add('dark');
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  navigator.serviceWorker.register('service-worker.js').catch(()=>{});
}
render();
updateSimulation('No case is active. This demo never contacts real people.');
