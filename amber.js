// Amber uses the public roadmap only. No messages are posted or saved.
(()=>{
 const pause=$('#motion');
 pause.onclick=()=>{
   const stopped=document.body.classList.toggle('paused');
   pause.title=stopped?'Resume all motion':'Pause all motion';
   schedulePose();
   pause.setAttribute('aria-label',pause.title);
 };
 // Keep the button in one place even when the silhouette changes.
 const mascot=document.createElement('div');
 mascot.className='amberFloat';
 mascot.innerHTML='<button type="button" id="askAmber" data-ask aria-label="Ask Amber, virtual roadmap guide" aria-haspopup="dialog"><span class="poses" aria-hidden="true"></span><span class="askLabel">'+icon('chat')+'Ask Amber</span></button>'+
 '<button type="button" id="sizeAmber" aria-label="Minimize Amber" title="Minimize Amber" aria-expanded="true" aria-controls="askAmber"></button>';
 $('main').before(mascot);
 // The order here matches the cells of the 3 × 2 pose sheet.
 const stances=['stride','listen','balance','turn','lean','present'];
 const poses=['wave','point','welcome','armscrossed','book','thumbsup',...stances].map(name=>{
   const img=new Image();
   img.alt='';
   img.dataset.pose=name;
   const frame=stances.indexOf(name);
   if(frame<0)img.src=base+'amber-pose-'+name+'.png';
   else{
     img.src=base+'amber-stances.png';
     img.className='stance';
     img.style.left=-(frame%3)*100+'%';
     img.style.top=-Math.floor(frame/3)*100+'%';
   }
   $('.poses').append(img);
   return img;
 });
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let currentPose,poseTimer;
 const seen=new Set();
 function changePose(){
   // Pick without replacement, including a different first pose across cycles.
   const ready=currentPose?poses.filter(img=>img!==currentPose&&img.complete&&img.naturalWidth):poses;
   if(!ready.length)return;
   let choices=ready.filter(img=>!seen.has(img));
   if(!choices.length){seen.clear();choices=ready}
   currentPose?.classList.remove('show');
   currentPose=choices[Math.floor(Math.random()*choices.length)];
   seen.add(currentPose);
   currentPose.classList.add('show');
 }
 // Show a random pose from the first visit, with a fallback for a failed image.
 changePose();
 const recover=()=>{if(currentPose.complete&&!currentPose.naturalWidth)changePose()};
 for(const img of poses){
   img.addEventListener('error',recover,{once:true});
   img.addEventListener('load',recover,{once:true});
 }
 function idle(){
   return document.hidden||reduce.matches||document.body.classList.contains('paused')||
      mascot.classList.contains('small')||(matchMedia('(hover:hover)').matches&&mascot.matches(':hover'))||mascot.matches(':focus-visible')||!!mascot.querySelector(':focus-visible')||!!$('dialog[open]');
 }
 function schedulePose(){
   clearTimeout(poseTimer);
   if(idle())return;
   poseTimer=setTimeout(()=>{
     if(idle())return;
     changePose();
     schedulePose();
   },6800);
 }
 const mobile=matchMedia('(max-width:880px)');
 let manual=false;
 function adjust(){
  // Leave the sign-in controls clear while Amber is at full height on phones.
  const bar=$('#myProgress');
  const phone=mobile.matches;
  const bounds=bar.getBoundingClientRect();
  const dock=phone&&bounds.top<innerHeight-122&&bounds.top>=innerHeight*.34;
  if(!manual){
    const small=phone&&!dock;
    if(mascot.classList.contains('small')!==small)resize.click();
  }
  mascot.classList.toggle('docked',dock&&!mascot.classList.contains('small'));
  // Keep the compact helper away from the video cards and jump menu.
  const logo=phone&&mascot.classList.contains('small')&&$('.logo').getBoundingClientRect();
  const besideLogo=!!logo&&logo.top>=8&&logo.left>=74;
  mascot.classList.toggle('besideLogo',besideLogo);
  if(besideLogo)mascot.style.setProperty('--logoTop',Math.round(logo.top+(logo.height-42)/2)+'px');
  if(dock){
    mascot.style.setProperty('--amberBottom',Math.round(innerHeight-bounds.bottom+4)+'px');
    mascot.style.setProperty('--poseSpace',Math.floor(innerHeight-bounds.top-58)+'px');
  }
 }
 const resize=$('#sizeAmber');
 resize.onclick=e=>{
   if(e.isTrusted)manual=true;
   const small=mascot.classList.toggle('small');
   resize.title=small?'Show full Amber':'Minimize Amber';
   resize.setAttribute('aria-label',resize.title);
   resize.setAttribute('aria-expanded',String(!small));
   if(e.isTrusted)adjust();
   schedulePose();
 };
 window.addEventListener('scroll',adjust,{passive:true});
 window.addEventListener('resize',adjust);
 new ResizeObserver(adjust).observe($('#myProgress'));
 adjust();
 mascot.addEventListener('pointerenter',schedulePose);
 mascot.addEventListener('pointerleave',schedulePose);
 mascot.addEventListener('focusin',schedulePose);
 mascot.addEventListener('focusout',()=>queueMicrotask(schedulePose));
 reduce.addEventListener('change',schedulePose);
 document.addEventListener('visibilitychange',schedulePose);
 new MutationObserver(schedulePose).observe(document.body,{attributes:true,subtree:true,attributeFilter:['open']});
 schedulePose();
 const A='ambassador', C='accounts', role=document.body.dataset.guide;
 const title=r=>r===A?'Ambassador':'Accounts';
 const path=r=>base+(r===A?'':'accounts.html');
 const dialog=document.createElement('dialog');
 dialog.id='amber';
 dialog.setAttribute('aria-labelledby','amberTitle');
 dialog.innerHTML='<div class="dialogBody"><div class="askHead"><img src="'+base+'amber-pose-point.png" alt=""><div><h2 id="amberTitle">Ask Amber</h2><span>Virtual roadmap guide</span></div><button class="close" data-act="close" aria-label="Close Ask Amber">'+icon('close')+'</button></div>'+
 '<div class="askMain"><div id="reply" role="status" aria-atomic="true"></div><div id="suggestions"></div></div>'+
 '<div class="askFoot"><div class="askField"><input id="question" type="text" maxlength="240" aria-label="Ask about a roadmap" placeholder="Ask a question…" autocomplete="off" spellcheck="false"><button id="askNow" aria-label="Ask question">'+icon('arrow')+'</button></div><p>Answers come from the two guides. Keep client details private.</p><a href="'+external.contact[1]+'" target="_blank" rel="noopener noreferrer">Contact the Root &amp; Bloom team '+icon('up')+'</a></div></div>';
 document.body.append(dialog);
 const input=$('#question'), reply=$('#reply'), options=$('#suggestions');
 const examples={
  start:'What does an ambassador do?', pay:'How do I earn commissions?', referral:'How do I refer a salon?',
  bag:'What’s in the Bloom Bag?', brands:'Which brands do we offer?', prospect:'What should I say to a stylist?',
  team:'Who is my Account Manager?', setup:'How do I get CRM access?', calls:'When are the team calls?',
  systems:'How do I practice in the CRM?', teach:'Can I shadow an educator?', events:'Where can I find classes?',
  apply:'How do I become an ambassador?', video:'Where are the welcome videos?', order:'How do I order products?'
 };
 const defaults=r=>r===A?['start','pay','referral']:['team','setup','calls'];
 const related={
   start:['apply','pay','prospect'], pay:['referral','bag'], referral:['prospect','pay'],
   bag:['order','brands'], brands:['order','events'], prospect:['referral','brands'],
   setup:['systems','team'], team:['calls','setup'], calls:['events','teach'], systems:['setup','calls']
 };
 function resolve(text,context){
   const q=text.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9%]+/g,' ').trim();
   const r=/\b(ambassadors?|bloom bag)\b/.test(q)?A:/\b(accounts guide|accounts roadmap|accounts step|in accounts|for accounts|accounts program|account coordinators?|coordinators?|lead account managers?|team lead)\b/.test(q)?C:context;
   const at=(n,answer,key,route=r)=>({n,answer,key,r:route});
   const overview=(n)=>{
    const step=guides[r].steps[n-1];
    return step?at(n,step[2]+' '+(n===1?'Start with Amber’s Welcome, then play “What’s possible?” Both are in the banner and Step 1.':'Start here — '+step[4][0]+'.')):at(0,'The '+title(r)+' roadmap has '+guides[r].steps.length+' steps. Choose a number from 1 to '+guides[r].steps.length+'.');
   };
   if(/\b(who are you|are you (real|amber)|real amber|human|bot)\b/.test(q))return at(0,'I’m a virtual guide based on Amber. I can explain the roadmaps and point you to a step. For a personal reply, contact the Root & Bloom team.');
   if(/\b(password|verification code|passcode|private details)\b/.test(q)||/@|\d{3}[- .]\d{3}/.test(text))return at(0,'Keep private details out of this guide. Use the approved team channel for referrals and ask your Account Manager privately about access.');
   if(/\b(team progress|team report|progress report|admin(istrator)?( page| report)?|manager dashboard|who (has )?(logged|signed) in|team dashboard|track (my |the )?team)\b/.test(q))return at(0,'Use “View team progress” at the bottom of either roadmap. Choose a display name to see completed items and the next step. This public report only includes people who agree to share.','teamReport');
   // Resolve official titles and clear business intents before matching broad words like pay, lead or save.
   for(const target of [r,r===A?C:A]){
     const idx=guides[target].steps.findIndex(step=>step[0].toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()===q);
     if(idx!==-1)return at(idx+1,guides[target].steps[idx][2],null,target);
   }
   if(/\b(pay|cost\w*|price\w*|fees?|free|how much|purchase)\b/.test(q)&&/\b(bag|kit|products?|order|samples?)\b/.test(q)&&!/\b(earn\w*|commissions?)\b/.test(q))return at(4,'This guide doesn’t specify costs or whether a kit is included. Ask for the latest flyer and confirm eligibility and pricing with your Account Manager before ordering.','bag');
   const payQuestion=/\b(commission\w*|compensation|paid|payout\w*|payments?|pay|earn\w*|income|salary|money|percentage|bonuses|bonus|qualifying referrals|how much (can|do|will) i make|rates?)\b|%/.test(q);
   if(payQuestion&&/\b(account (manager|coordinator)s?|coordinators?|managers? salary|accounts (team|role))\b/.test(q)&&!/\b(ambassadors?|my account manager)\b/.test(q))return at(0,'The Accounts guide doesn’t list compensation terms. Ask your Account Manager for the current written terms for your role.',null,C);
   if(payQuestion)return at(3,'Your Account Manager can explain which introductions qualify, when initial and ongoing commissions apply, and how returns affect them. Check the current written agreement for rates and payment dates.','pay',A);

   if(/\b(apply|application|sign up|signup|join|enroll|become|register)\b/.test(q)&&(/\b(ambassador\w*|program|root (and )?bloom)\b/.test(q)||/^(how (can|do) i )?(sign up|apply|join)$/.test(q))&&!/\b(team|calls?|events?|webinar|classes?|course|coordinator|meeting|account manager)\b/.test(q))return at(1,'Contact Root & Bloom to ask about joining and the current requirements. This preview explains the role and does not enroll you.','apply',A);
   if(/\b(welcome video\w*|video\w*|8 27|whats possible|aveda|clip|recording|vision)\b/.test(q)&&!/\b(barberian|cliove)\b/.test(q))return at(1,'Play Amber’s Welcome from the banner or Step 1, then choose “What’s possible?” for the 8:27 retreat excerpt. Both videos have English captions.','video');
   if(/\b(progress|checkbox\w*|check off|mark complete|save my place|track\w* (my )?(steps|completion)|is this saved)\b/.test(q)&&!/\b(crm|orders?|referrals?|leads?|activity)\b/.test(q))return at(0,'Sign in above the first step to save your checklist. Join the pilot with a display name. Anyone with the report link can see your display name and progress. Use Manage to leave the report.');
   const number=q.match(/\b(?:step|section|part)\s*(\d+)\b|^(\d+)$/);
   if(number)return overview(Number(number[1]||number[2]));
   if(/\b(what does|role of|responsibilities of) (an? |the |a bloom )?(bloom )?ambassador\b/.test(q))return at(1,'Bloom Ambassadors share what they’ve tried and introduce interested professionals to their Account Manager. Ask permission before making the introduction.','start',A);
   if(/\b(bloom bag|starter bag|starter kit|sample\w*)\b/.test(q))return at(4,'Ask your Account Manager for the latest Bloom Bag flyer. Compare it with the products you already use and share your list before ordering. Kit contents and pricing aren’t listed here.','bag',A);
   if(/\b(account managers?|coordinators?|my role|my responsibilities|my duties)\b/.test(q)&&(/\b(duties|roles?|responsibilit\w*|managers? do|coordinators? do|expected of me)\b/.test(q)||q==='what do i do')&&(!/\b(my role|my responsibilities|my duties)\b/.test(q)||r===C||q.includes('account manager')))return at(1,'Coordinators confirm introductions, schedules and record keeping. Managers review account needs, education and next steps. Confirm your assignments with your Account Manager.',null,C);
   if(/\b(track\w*|check|status|save)\b/.test(q)&&/\b(referrals?|leads?)\b/.test(q))return at(7,'Check for an existing record in the approved referral system. Your Account Manager can confirm receipt and explain where to check the referral record.','referral',A);
   if(/\b(enter|submit|add|send|pass|log|record)\b/.test(q)&&/\b(lead|leads|referral|referrals)\b/.test(q)&&!q.includes('team lead'))return at(7,'Confirm permission first. Ask your Account Manager which referral form or system to use. Check for an existing record and confirm receipt through the approved channel.','referral',A);
   if(/\b(team calls?|weekly|team meetings?|calendar|zoom|meeting schedule)\b/.test(q))return at(11,'Ask your Account Manager for the private calendar and invitations to the Root & Bloom and NATULIQUE calls. Check the time zone before reserving your weekly spot.','calls',C);
   if(/\b(crm|monday|brandox|shared (drive|files|library)|email access|workspace|permissions|systems?)\b/.test(q)){
     const practice=/\b(practi\w*|tutorial\w*|track\w*|training|master|update|activity|log a|record|tasks?|brandox|check orders?|find an account|use|using|follow up)\b/.test(q)&&!/\b(access|login|sign in|invite|invitation|missing|cant|locked)\b/.test(q);
     return practice?at(6,'Ask your Account Manager for the current tutorials. With a training account, find an order, record a practice conversation and schedule a follow-up.','systems',C):at(3,'Check the invitations for your assigned email, shared files and CRM. Ask your Account Manager privately for anything missing. Keep passwords and codes out of chat.','setup',C);
   }
   if(/\b(my lead|team lead|lead account manager|assigned lead|meet my lead)\b/.test(q)&&!/\b(submit|enter|refer|send|log)\b/.test(q))return at(2,'Your onboarding invitation is the place to look for your Account Manager. If you didn’t get an introduction, contact the team. Agree on your first accounts and a check-in time.','team',C);
   if(/\b(generate|find|attract) (more |new )?(leads|accounts|clients|salons)\b/.test(q))return at(r===A?6:7,'Start with a warm introduction. Ask about the salon’s needs, then agree on the next step before following up.','prospect');
   if(/\b(leads?|referr\w*|refer|hand off|handoff|pass along|submit a salon|introduce a salon)\b/.test(q)&&!/\b(generate|find new|prospect)\b/.test(q))return at(7,'Get permission for the introduction and confirm how the person wants to be contacted. Ask your Account Manager which approved system to use, check for duplicates and confirm receipt. Don’t enter lead details here.','referral',A);
   if(/\b(shadow\w*|educator|salon education)\b/.test(q))return at(10,'Ask your Account Manager to coordinate a visit with an educator. Confirm the time and location, watch the demonstration and discuss who will follow up.','teach',C);
   if(/\b(role ?play|rehearse|practice conversation|delayed order)\b/.test(q))return at(9,'Pair up and take turns as manager and salon owner. Try a product question or a delayed order, then agree on the next action and practice recording it.',null,C);
   if(/\b(observe|observation|listen in|watch a call)\b/.test(q))return at(8,'Arrange a call observation with your Account Manager. Notice how the Account Manager identifies the salon’s goal and write down one technique to try.',null,C);
   if(/\b(education|class\w*|course\w*|workshop\w*|events?|gala|retreat|training dates|academy)\b/.test(q))return at(12,'Open Courses & workshops to explore learning options. Confirm event dates and registration with your Account Manager before making plans. The NATULIQUE gala and Root & Bloom retreat are separate events.','events',C);
   if(/\b(what|which) (products|product lines) (do|does|are)\b/.test(q))return at(5,'Explore NATULIQUE, Barberian, Curated and Cliove in the brand guide. For current product availability, ask your Account Manager.','brands');
   if(/\b(shop\w*|orders?|ordering|purchase|buy|catalog\w*|pricing|price\w*|cost\w*|discount\w*|products?|east shop)\b/.test(q)&&!/\b(brand\w*|cliove|barberian|curated|which lines)\b/.test(q))return at(4,'Step 4 links to the Root & Bloom catalog and the NATULIQUE East shop. A separate login may be needed. Confirm pricing and eligibility with your Account Manager before ordering.','order');
   if(/\b(brand\w*|natulique|cliove|barberian|curated|product lines?)\b/.test(q)){
    const b=brands.find(x=>q.includes(x[0].toLowerCase()));
    return at(5,b?b[0]+' — '+b[1]:'The four lines in this guide are NATULIQUE, Barberian, Curated and Cliove. Pick one product from each and consider which salon could use it.','brands');
   }
   if(/\b(prospect\w*|conversation|say|approach|reach out|network\w*|generate|new salons?|find clients|find leads|introduce|pitch|talk to)\b/.test(q))return at(r===A?6:7,'Start with a stylist you know. Try “What are clients asking for that’s hard to offer right now?” Listen for one need and ask permission before making an introduction.','prospect');
   if(/\b(coordinators?|manager duties|managers do|responsibilit\w*|role of an account manager|account managers? role)\b/.test(q))return at(1,'Coordinators confirm introductions, schedules and record keeping. Managers review account needs, education and next steps. Confirm your assignments with your Account Manager.',null,C);
   if(/\b(manager\w*|meeting|manager introduction|contact|connect|help me|support)\b/.test(q))return r===A?at(2,'Use your introduction email to meet your Account Manager. Bring questions about referrals and agree on your next check-in. If you need an introduction, contact the team below.'):at(2,'Use your onboarding invitation to find your Account Manager. Ask the team for an introduction if needed.','team');
   if(/\b(ambassadors?|ambassador program|program|my role|my job|my duties|my responsibilities)\b/.test(q)&&r===A)return at(1,'Bloom Ambassadors share their experience with products and introduce interested salon professionals to their Account Manager. The Account Manager handles the account conversation.','start');
   if(/\b(root (and )?bloom|mission|project|program|what is this|roadmap\w*|guide|start|begin|how many steps|about this|first step)\b/.test(q))return at(1,'Root & Bloom supports salon professionals with products, education and introductions. '+(r===A?'The 7-step Ambassador guide takes you from learning your role to handing off a referral.':'The 12-step Accounts guide covers team setup, product training, account conversations and continuing education.'));
   return at(0,'I couldn’t match that to a roadmap topic. Try a step number, pick a question below or contact the team for help.');
 }
 let current=role;
 function draw(result){
   reply.replaceChildren();
   const msg=document.createElement('p');
   msg.textContent=result.answer;
   reply.append(msg);
   current=result.r;
   if(result.key==='teamReport'){
    const link=document.createElement('a');
    link.href='./admin.html';
    link.className='answerLink';
    link.textContent='View team progress →';
    reply.append(link);
   }
   if(result.n){
    const same=current===role;
    const action=document.createElement(same?'button':'a');
    action.className='answerLink';
    action.textContent=title(current)+' · Step '+result.n+' — '+guides[current].steps[result.n-1][0];
    if(same)action.onclick=()=>{dialog.close();jump(result.n)};
    else action.href=path(current)+'#step-'+result.n;
    reply.append(action);
   }
   options.replaceChildren();
   for(const k of related[result.key]||defaults(current)){
     const button=document.createElement('button');
     button.textContent=examples[k];
     button.onclick=()=>ask(examples[k]);
     options.append(button);
   }
   $('.askMain').scrollTop=0;
   dialog.scrollTop=0;
 }
 function ask(value){
   if(!value.trim()){input.focus();return}
   draw(resolve(value,current));
   input.value='';
   reply.tabIndex=-1;
   reply.focus({preventScroll:true});
 }
 $('#askNow').onclick=()=>ask(input.value);
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();ask(input.value)}};
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 dialog.onclose=()=>{input.value='';reply.replaceChildren();current=role};
 all('[data-ask]').forEach(btn=>btn.onclick=()=>{
   current=role;
   const n=Number(btn.dataset.ask);
   draw(n?resolve('step '+n,role):{r:role,answer:'I’m the virtual version of Amber. I can explain the '+title(role)+' roadmap or help you find a step. What would you like to know?'});
   dialog.showModal();
   dialog.scrollTop=0;
   if(matchMedia('(pointer:fine)').matches) input.focus();
 });
})();
