(()=>{
const role=document.body.dataset.guide, boxes=all('.checks input'),state=$('#saveState'),modal=$('#profile'),panel=$('#profileBody');
const prefix='rootBloom.v1.',key=prefix+'session', verifier=prefix+'proof';
let user=null,saving=false;
const reminder=document.createElement('dialog');
reminder.id='signInReminder';
reminder.setAttribute('aria-labelledby','reminderTitle');
reminder.setAttribute('aria-describedby','reminderText');
reminder.innerHTML=`<div class="modal">
 <button class="close" data-act="close" aria-label="Close reminder">${icon('close')}</button>
 <div class="reminderIcon" aria-hidden="true">${icon('user')}</div>
 <h2 id="reminderTitle">Sign in to save progress</h2>
 <p id="reminderText">We’ll email you a code and bring you back to this step. You can also keep browsing without saving.</p>
 <div class="reminderActions"><button class="primary" autofocus>Sign in ${icon('arrow')}</button><button data-act="close">Keep browsing</button></div>
 <div role="alert"></div>
</div>`;
document.body.append(reminder);
reminder.onclick=e=>{if(e.target===reminder)reminder.close()};
function promptForSignIn(box){
 if(reminder.open)return;
 const step='#step-'+box.closest('.step').id.slice(1);
 const action=reminder.querySelector('.primary'),error=reminder.querySelector('[role=alert]');
 error.textContent='';
 action.disabled=false;
 action.onclick=async()=>{
  action.disabled=true;
  try{await signin(step)}
  catch{action.disabled=false;error.textContent='Allow session storage in this tab to sign in.'}
 };
 box.focus({preventScroll:true});
 reminder.showModal();
}
function draw(message){
 const active=user?.visible,done=user?.items||[];
 $('#personal').textContent=active?user.nickname+' · '+done.length+' of '+boxes.length+' complete':user?'Join this roadmap':'Keep your place';
 state.textContent=message||(active?(done.length===boxes.length?'All done! ':'Saved · ')+'Visible on the public report.':user?'Choose to share progress to start checking items.':'Save progress with an email code. No GitHub account needed.');
 $('#meter').hidden=!active;$('#meter').max=boxes.length;$('#meter').value=done.length;$('#meter').setAttribute('aria-label','Items complete');
 $('#join').hidden=!!active;$('#join').textContent=user?'Join pilot':'Sign in';
 $('#manage').hidden=!user;
 for(const b of boxes){
  b.checked=!!active&&done.includes(b.dataset.key);
  b.disabled=saving;
  if(active)b.removeAttribute('aria-haspopup');else b.setAttribute('aria-haspopup','dialog');
 }
 all('.step').forEach((s,i)=>{
   const keys=itemKeys[role][i], count=keys.filter(k=>done.includes(k)).length;
   const complete=active&&count===keys.length;
   s.classList.toggle('completed',!!complete);
   s.querySelector('.num').textContent=complete?'✓':i+1;
   s.querySelector('.tracking').textContent=active?count+' of '+keys.length+' complete':user?'Join the pilot to save progress.':'Sign in to save progress.';
 });
}
async function call(path,data={}){
 const token=sessionStorage.getItem(key);
 const r=await fetch(pilotAPI+'/'+path,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify({role,...data}),signal:AbortSignal.timeout(12000)});
 const result=await r.json();
 if(r.status===401){sessionStorage.removeItem(key);user=null}
 if(!r.ok)throw Error(result.error||'Try again.');
 return result;
}
function explain(e){return e.name==='Error'?e.message:'Connection lost. Refresh to check your saved progress.'}
async function signin(step){
 const value=Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('');
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));
 const challenge=Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
 sessionStorage.setItem(verifier,value);
 sessionStorage.setItem(prefix+'step',step||location.hash.match(/^#step-\d+$/)?.[0]||'#myProgress');
 location.assign(pilotAPI+'/login?role='+role+'&challenge='+challenge);
}
function profile(){
 $('#accountMessage').textContent='';
 $('#profileTitle').textContent=user?.visible?'Your account':'Join the pilot';
 panel.innerHTML=user?.visible?
 '<p>Anyone with the admin link can see your display name, checklist and update times. Leaving hides this roadmap and keeps your saved checks. Signing out alone leaves your report visible.</p><button class="primary" id="leave">Leave this report</button>':
 '<p>Anyone with the admin link can see your display name, this roadmap, your checklist and update times. Your email stays private. You can leave the report under Manage.</p><label>Public display name<input id="nickname" maxlength="30" placeholder="e.g. Sunny Rose" autocomplete="off"></label><label class="consent"><input id="consent" type="checkbox">I agree to share this progress publicly.</label><button class="primary" id="enroll">Join and share progress</button>';
 panel.insertAdjacentHTML('beforeend','<button id="logout">Sign out</button>');
 if($('#nickname')){$('#nickname').value=user?.nickname||'';$('#nickname').readOnly=!!user?.nickname}
 if(!modal.open)modal.showModal();
}
panel.onclick=async e=>{
 if(!e.target.matches('button')||saving)return;
 const id=e.target.id;
 if(id==='enroll'&&!$('#consent').checked){$('#accountMessage').textContent='Please confirm sharing first.';return}
 saving=true;e.target.disabled=true;
 try{
  if(id==='logout'){
   await call('logout');sessionStorage.removeItem(key);user=null;
   location.replace(pilotAPI+'/cdn-cgi/access/logout');return;
  }
  user=id==='leave'?await call('leave'):await call('join',{nickname:$('#nickname').value,consent:true});
  modal.close();draw();
  if(id==='enroll'&&/^#step-\d+$/.test(location.hash))openFragment();
  else $('#myProgress').scrollIntoView({block:'center'});
 }catch(e){if(!user)modal.close();$('#accountMessage').textContent=explain(e);draw(explain(e))}
 finally{saving=false;e.target.disabled=false;boxes.forEach(b=>b.disabled=false)}
};
$('#join').onclick=()=>user?profile():signin().catch(()=>draw('Allow session storage in this tab to sign in.'));
$('#manage').onclick=profile;
// A label tap and keyboard activation both trigger the checkbox's native click.
// Cancel it before change so a guest never records or displays a completion.
for(const b of boxes)b.onclick=e=>{
 if(user?.visible&&!saving)return;
 e.preventDefault();
 if(saving)return;
 if(user)profile();else promptForSignIn(b);
};
for(const b of boxes)b.onchange=async()=>{
 if(saving||!user?.visible)return;
 saving=true;boxes.forEach(x=>x.disabled=true);
 const note=b.closest('.step').querySelector('.tracking');note.textContent='Saving…';
 let failure='';
 try{user=await call('check',{item:b.dataset.key,checked:b.checked})}catch(e){failure=explain(e)}
 saving=false;draw(failure);if(failure){note.textContent=failure;note.setAttribute('role','alert')}
 if(!user)promptForSignIn(b);
 else if(!b.disabled)b.focus({preventScroll:true});
};
async function start(){
 try{
  const grant=location.hash.match(/^#grant=([a-f0-9]{64})$/);
  if(grant){
   history.replaceState(null,'',location.pathname);
   const proof=sessionStorage.getItem(verifier);sessionStorage.removeItem(verifier);
   const result=await call('exchange',{code:grant[1],verifier:proof});sessionStorage.setItem(key,result.key);
  }
  if(sessionStorage.getItem(key))user=await call('me');
  draw();
  if(grant){location.hash=sessionStorage.getItem(prefix+'step')||'#myProgress';if(!user.visible)profile()}
 }catch(e){draw(explain(e))}
}
window.addEventListener('pageshow',e=>{if(e.persisted){user=null;draw();start()}});
start();
})();
