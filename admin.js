(()=>{
const el=id=>document.getElementById(id),date=t=>new Date(t).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'});
const rowId=r=>r.ref+r.role;
const stats=r=>{
 const keys=itemKeys[r.role],done=keys.flat().filter(k=>r.items[k]).length,total=keys.flat().length;
 return {done,total,percent:Math.round(done*100/total),next:keys.findIndex(group=>group.some(k=>!r.items[k]))};
};
let data=[],current='',signature='',loading=false;
function detail(r){
 const panel=el('detail');
 if(!r){
  panel.innerHTML=data.length?'<h2>No matches</h2><p>Try a different name or roadmap.</p>':'<div class="empty"><img src="sculpted-gold-icon.png" alt=""><h2>Ready for your first participant</h2><p>Sign in on a roadmap and choose to share progress. The checklist will appear here as soon as you join.</p><a href="./#myProgress" class="primary">Open Ambassador roadmap →</a><a href="accounts.html#myProgress">Open Accounts roadmap →</a></div>';return
 }
 const {done,total,percent,next}=stats(r),guide=guides[r.role];
 panel.innerHTML='<button class="backlist">↑ Participants</button><div class="eyebrow">'+guide.name+'</div><div class="headline"><h2></h2><strong>'+percent+'%</strong></div><progress aria-label="Items complete" max="'+total+'" value="'+done+'"></progress><div class="caption">'+done+' of '+total+' items complete · Updated '+date(r.updated)+'</div><div class="nextUp">'+(next<0?'✓ Roadmap complete':'Next up · Step '+(next+1)+'<strong>'+guide.steps[next][0]+'</strong>')+'</div>'+
 guide.steps.map(([title,,,refs,checks],i)=>{
  const group=itemKeys[r.role][i],n=group.filter(k=>r.items[k]).length;
  return '<div class="record"><h3><span>'+(i+1)+'. '+title+'</span><small>'+n+' / '+group.length+'</small></h3>'+checks.map((text,j)=>{
   const t=r.items[group[j]];
   return '<div class="item '+(t?'done':'')+'"><b aria-label="'+(t?'Complete':'Pending')+'">'+(t?'✓':'○')+'</b><span>'+text+'</span>'+(t?'<time>'+date(t)+'</time>':'')+'</div>';
  }).join('')+'</div>';
 }).join('');
 panel.querySelector('h2').textContent=r.nickname;
 panel.querySelector('button').onclick=()=>{el('find').focus();el('find').scrollIntoView({block:'center'})};
}
function render(){
 const search=el('find').value.trim().toLowerCase(),role=el('filter').value;
 const rows=data.filter(r=>(!role||role===r.role)&&r.nickname.toLowerCase().includes(search));
 const chosen=rows.find(r=>rowId(r)===current)||rows[0];current=chosen?rowId(chosen):'';
 const list=el('rows'),before=document.activeElement?.dataset?.id;
 list.replaceChildren();
 if(!rows.length)list.textContent=data.length?'No matching participants.':'No participants yet.';
 for(const r of rows){
  const b=document.createElement('button'),{percent,done,total}=stats(r);
  b.dataset.id=rowId(r);b.setAttribute('aria-pressed',String(r===chosen));
  b.innerHTML='<strong></strong><span>'+percent+'%</span><small>'+guides[r.role].name+'</small><progress aria-hidden="true" max="'+total+'" value="'+done+'"></progress>';
  b.querySelector('strong').textContent=r.nickname;
  b.onclick=()=>{current=rowId(r);render();el('detail').focus({preventScroll:true});el('detail').scrollIntoView({block:'start'})};
  list.append(b);if(before===rowId(r))b.focus({preventScroll:true});
 }
 detail(chosen);
}
async function sync(){
 if(loading)return;
 loading=true;el('refresh').disabled=true;
 try{
  const response=await fetch(pilotAPI+'/report',{cache:'no-store',signal:AbortSignal.timeout(10000)});
  if(!response.ok)throw Error();
  const {rows}=await response.json();
  if(JSON.stringify(rows)!==signature){
   data=rows;el('people').textContent=new Set(rows.map(r=>r.ref)).size;
   el('started').textContent=rows.filter(r=>stats(r).done>0).length;
   el('finished').textContent=rows.filter(r=>stats(r).next<0).length;
   render();signature=JSON.stringify(rows);
  }
  el('fresh').textContent='Checked '+new Date().toLocaleTimeString()+' · Updates every 15 seconds';
 }catch{
   data=[];signature='';current='';
   for(const id of ['people','started','finished'])el(id).textContent='–';
   el('rows').replaceChildren();el('detail').textContent='Refresh to load the current report.';
   el('fresh').textContent='Report unavailable. Please retry.';
 }
 finally{loading=false;el('refresh').disabled=false}
}
el('filter').onchange=el('find').oninput=render;
el('refresh').onclick=sync;
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
setInterval(()=>{if(!document.hidden)sync()},15000);sync();
})();
