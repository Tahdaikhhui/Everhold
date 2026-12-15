// Host-only coordination interface. No automatic execution or transfer of authority.
const el=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node;};
const labels={request:'Request handover',acknowledge:'Acknowledge handover',return:'Record return',cancel:'Cancel handover'};
export function mountHandover(root,session,client,confirmAction=async text=>window.confirm(text)){
 if(!(root instanceof HTMLElement)||!/^[a-f0-9]{64}$/.test(session?.accountRef)||session.grantsVaultAccess!==false||typeof session.consentRead!=='boolean'||typeof session.consentWrite!=='boolean')throw Error('Verified session required');
 const account=session.accountRef,write=session.consentRead&&session.consentWrite;
 let active=true,busy=false,loaded=false,rows=[];
 const title=el('h1','Continuity handovers');
 const notice=el('p','Coordination records only. Acknowledgment does not transfer legal authority, grant access or confirm that any task was completed. Discuss the responsibility directly.');
 const refresh=el('button','Refresh handovers');refresh.type='button';
 const status=el('p','Not loaded');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const list=el('section');list.setAttribute('aria-label','Handover records');
 root.classList.add('guardian-staging');root.replaceChildren(title,notice,refresh,status,list);
 function draw(){
  if(!active)return;
  refresh.disabled=busy||!session.consentRead;
  list.replaceChildren();
  if(!loaded){list.append(el('p','Refresh before acting.'));return;}
  if(!rows.length){list.append(el('p','No handovers returned. Accepted consent is required.'));return;}
  for(const row of rows){
   const owner=row.owner===account,expired=Date.parse(row.expiresAt)<=Date.now();
   const state=expired&&['none','requested','acknowledged'].includes(row.state)?'expired':row.state;
   const card=el('article');card.append(el('h3',(owner?'Owner':'Recipient')+' · '+state),el('p','Responsibility reference: '+row.taskRef),el('p','Consent reference: '+row.consentId),el('p','Expires: '+new Date(row.expiresAt).toLocaleString()));
   const actions=[];
   if(write&&owner&&state==='none')actions.push('request');
   if(write&&!owner&&state==='requested')actions.push('acknowledge');
   if(write&&!owner&&state==='acknowledged')actions.push('return');
   if(write&&['requested','acknowledged'].includes(state))actions.push('cancel');
   for(const action of actions){const button=el('button',labels[action]);button.type='button';button.disabled=busy;button.addEventListener('click',()=>void run(row,action));card.append(button);}
   list.append(card);
  }
 }
 async function load(){const result=await client.listHandovers();if(!active)return;if(result.accountRef!==account||result.grantsVaultAccess!==false)throw Error('Account mismatch');rows=result.handovers;loaded=true;}
 async function run(row,action){
  if(!active||busy||!session.consentRead||(row&&(!loaded||!write)))return;
  busy=true;draw();status.textContent='Working…';
  try{
   if(row){
    if(!await confirmAction(labels[action]+' for '+row.taskRef+'? No vault access or legal transfer is granted.')){if(active)status.textContent='Cancelled by you.';return;}
    if(!active)return;
    if(Date.parse(row.expiresAt)<=Date.now())throw Error('Expired');
    await client.changeHandover(row.consentId,action);
   }
   if(active){await load();if(active)status.textContent='Handovers refreshed.';}
  }catch{if(active){rows=[];loaded=false;status.textContent='Outcome could not be confirmed. Refresh before retrying.';}}
  finally{busy=false;draw();}
 }
 refresh.addEventListener('click',()=>void run());
 if(!session.consentRead)status.textContent='Handover reading is not permitted.';
 else if(!write)status.textContent='Read-only session.';
 draw();return ()=>{active=false;rows=[];root.replaceChildren();root.classList.remove('guardian-staging');};
}
