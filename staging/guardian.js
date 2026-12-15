
/** Host-only UI. Mount with a verified connectBridge session on a dedicated staging origin.
 * No token inputs, storage, notifications, task descriptions or vault permissions.
 */
const idPattern=/^[a-f0-9]{32}$/;
const ownerPattern=/^[a-f0-9]{64}$/;
const el=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node;};
const actionLabels={accept:'Accept request',decline:'Decline request',revoke:'Revoke request'};
export function mountGuardian(root,session,client,confirmAction=async text=>window.confirm(text)){
 if(!(root instanceof HTMLElement)||!ownerPattern.test(session?.accountRef)||session.grantsVaultAccess!==false||typeof session.consentRead!=='boolean'||typeof session.consentWrite!=='boolean')throw Error('Verified session required');
 let active=true,busy=false,loaded=false,records=[];
 const account=session.accountRef,write=session.consentRead&&session.consentWrite;
 root.replaceChildren();root.classList.add('guardian-staging');
 const heading=el('h1','Guardian Circle');
 const boundary=el('p','Staging coordination requests only. No invitation delivery, private task information, emergency activation or vault access. Discuss each responsibility directly before responding.');
 const own=el('p','Your account reference: ');own.append(el('code',account));
 const message=el('p','Not loaded');message.setAttribute('role','status');message.setAttribute('aria-live','polite');
 const refresh=el('button','Refresh requests');refresh.type='button';
 const form=el('form'),title=el('h2','Request consent');
 function field(label,type,name){const wrapper=el('label',label);const input=el('input');input.type=type;input.name=name;input.required=true;input.autocomplete='off';wrapper.append(input);form.append(wrapper);return input;}
 const recipient=field('Recipient account reference','text','recipient');recipient.maxLength=64;recipient.pattern='[a-f0-9]{64}';
 const task=field('Opaque responsibility reference','text','taskRef');task.maxLength=32;task.pattern='[a-f0-9]{32}';
 const days=field('Expiry in days (1–30)','number','days');days.min='1';days.max='30';days.step='1';days.value='7';
 const submit=el('button','Request consent');submit.type='submit';form.append(submit);
 const list=el('section');list.setAttribute('aria-label','Consent requests');
 root.append(heading,boundary,own,refresh,message,title,form,list);
 function setStatus(text){if(active)message.textContent=text;}
 function draw(){
  if(!active)return;
  refresh.disabled=busy||!session.consentRead;
  for(const input of [recipient,task,days,submit])input.disabled=busy||!loaded||!write;
  list.replaceChildren();
  if(!loaded){list.append(el('p','Refresh authenticated requests before taking action.'));return;}
  if(!records.length){list.append(el('p','No consent requests returned.'));return;}
  const summary=el('p',records.length+' requests returned (up to 100).');list.append(summary);
  for(const record of records){
   const card=el('article'),incoming=record.recipient===account,expired=Date.parse(record.expiresAt)<=Date.now();
   const status=expired&&['pending','accepted'].includes(record.status)?'expired':record.status;
   card.append(el('h3',(incoming?'Incoming':'Outgoing')+' · '+status),el('p','Request: '+record.id),el('p','Responsibility reference: '+record.taskRef),el('p',(incoming?'From: ':'To: ')+(incoming?record.owner:record.recipient)),el('p','Expires: '+new Date(record.expiresAt).toLocaleString()));
   const actions=[];
   if(write&&status==='pending'&&incoming)actions.push('accept','decline');
   if(write&&['pending','accepted'].includes(status))actions.push('revoke');
   for(const action of actions){const button=el('button',actionLabels[action]);button.type='button';button.disabled=busy;button.addEventListener('click',()=>respond(record,action));card.append(button);}
   list.append(card);
  }
 }
 async function load(){
  const result=await client.listConsent();
  if(!active)return;
  if(result.accountRef!==account||result.grantsVaultAccess!==false)throw Error('Invalid session response');
  records=result.requests;loaded=true;
 }
 async function run(operation,success){
  if(!active||busy)return;
  busy=true;draw();setStatus('Working…');
  try{await operation();if(active)setStatus(success);}
  catch{loaded=false;records=[];setStatus('Operation could not be confirmed. Refresh before taking further action. Do not retry blindly.');}
  finally{busy=false;draw();}
 }
 async function respond(record,action){
  if(!active||busy||!loaded||!write)return;
  await run(async()=>{
   if(!await confirmAction(actionLabels[action]+' '+record.id+'? No vault access is granted.'))return;
   if(!active)return;
   if(Date.parse(record.expiresAt)<=Date.now())throw Error('Expired');
   await client.respondConsent(record.id,action);
   if(active)await load();
  },'Review complete. Refresh if needed.');
 }
 refresh.addEventListener('click',()=>{if(session.consentRead)void run(load,'Requests refreshed.');});
 form.addEventListener('submit',event=>{
  event.preventDefault();if(!active||busy||!loaded||!write)return;
  const target=recipient.value.trim(),ref=task.value.trim(),duration=Number(days.value);
  if(!ownerPattern.test(target)||target===account||!idPattern.test(ref)||!Number.isInteger(duration)||duration<1||duration>30){setStatus('Use a different account, a valid opaque reference and an expiry of 1–30 days.');return;}
  void run(async()=>{
   if(!await confirmAction('Create a consent request for this exact account and responsibility reference? This does not send a notification or grant access.'))return;
   if(!active)return;
   await client.requestConsent(target,ref,duration);
   if(active){form.reset();await load();}
  },'Review complete. Refresh if needed.');
 });
 if(!session.consentRead)setStatus('Consent reading is not permitted for this session.');
 else if(!write)setStatus('Read-only consent session. Refresh to view requests.');
 draw();
 return ()=>{active=false;records=[];root.replaceChildren();root.classList.remove('guardian-staging');};
}
