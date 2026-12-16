const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const icons={
 case:'M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M2 11l10 3 10-3M12 12v4',
 report:'M3 3v18h18M8 16v-4m5 4V6m5 10V9',
 earn:'M12 2v20M17 6h-7a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6H6',
 people:'M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 4a4 4 0 0 1 0 7m1 4q4 0 4 5',
 box:'M12 2 2 7v10l10 5 10-5V7L12 2M2 7l10 5 10-5M12 12v10M7 4.5l10 5',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 link:'M10 13a5 5 0 0 0 7 .5l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7-.5l-4 4a5 5 0 0 0 7 7l2-2',
 up:'M6 18 18 6M7 6h11v11',right:'m9 5 7 7-7 7',down:'m5 9 7 7 7-7',
 switch:'M3 7h17l-4-4m5 14H4l4 4',close:'M6 6l12 12M6 18 18 6',arrow:'M4 12h16m-6-6 6 6-6 6',
 leaf:'M4 19C-1 4 15 7 21 2c0 15-6 19-15 16M2 22 15 10',
 chat:'M21 11a9 9 0 0 1-13 8l-6 2 2-6a9 9 0 1 1 17-4ZM8 10h8m-8 4h5',
 book:'M12 6C9 4 6 3 2 4v15q4-1 10 2 6-3 10-2V4q-6-1-10 2v15',
 file:'M5 2h9l5 5v15H5ZM14 2v6h5M8 12h8m-8 4h6',user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0Z',
 calendar:'M3 5h18v16H3ZM7 3v5m10-5v5M3 11h18M7 15h3m4 0h3',bag:'M4 7h16l1 14H3ZM8 10V6a4 4 0 0 1 8 0v4',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.5',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 expand:'m7 8 5-5 5 5m-10 8 5 5 5-5',collapse:'m7 4 5 5 5-5M7 20l5-5 5 5',check:'m4 12 5 5L20 6'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
all('[data-icon]').forEach(e=>e.outerHTML=icon(e.dataset.icon));
all('a[data-site]').forEach(a=>a.href=external[a.dataset.site][1]);
const base='./';
const guide=guides[document.body.dataset.guide];
function resource(key,label,ico){
 const ext=external[key], data=ext||lessons[key];
 const inside=icon(ico||(ext?ext[2]:data[1]))+'<span>'+(label||data[0])+'</span>'+icon(ext?'up':'right');
 return ext?'<a class="resource" target="_blank" rel="noopener noreferrer" href="'+ext[1]+'">'+inside+'</a>':'<button class="resource" data-lesson="'+key+'">'+inside+'</button>';
}
const list=keys=>keys.map(k=>resource(k)).join('');
const topics=document.body.dataset.guide==='accounts'?
 ['sun','people','file','bag','leaf','book','chat','user','people','book','calendar','sun']:
 ['sun','people','earn','bag','leaf','chat','file'];
function stepHTML([title,sub,copy,keys,checks,img],i){
 const isBrand=img==='brands', n=i+1, image=img&&!isBrand;
 const welcome=n===1?(typeof welcomeFilms==='function'?welcomeFilms():
   '<section class="filmList"><strong>Watch in order</strong><p><a href="./amber-welcome.mp4">Amber’s Welcome</a></p><p><a href="./whats-possible.mp4">What’s possible?</a></p></section>'):'';
 const cards=isBrand?'<div class="brands">'+brands.map(([b,t,k])=>'<div><h4>'+b+'</h4><p>'+t+'</p>'+list(k)+'</div>').join('')+'</div>':list(keys);
 return '<div class="step" data-topic="'+topics[i]+'" id="s'+n+'"><h3><button class="trigger" aria-controls="panel'+n+'" aria-expanded="'+(n===1)+'"><span class="num">'+n+'</span><span class="topic">'+icon(topics[i])+'</span><span class="stepName">'+title+'<small>'+sub+'</small></span>'+icon('down')+'</button></h3>'+
 '<div class="panel" id="panel'+n+'" '+(n===1?'':'hidden')+'><div class="inside '+(image?'photo':'')+'">'+(image?'<img alt="" src="'+base+''+img+'.webp'+'">':'')+'<div><p>'+copy+'</p>'+welcome+cards+
 '<div class="checks">'+checks.map((c,j)=>'<label><input type="checkbox" data-key="'+itemKeys[document.body.dataset.guide][i][j]+'" disabled aria-describedby="tracking'+n+'">'+c+'</label>').join('')+'</div></div></div>'+
 '<div class="stepShare"><button data-copy="'+n+'" aria-label="Copy step link for step '+n+'">'+icon('link')+'<span>Copy step link</span></button><span class="feedback" role="status"></span><button class="askStep" data-ask="'+n+'" aria-haspopup="dialog" aria-label="Ask Amber about step '+n+'">'+icon('chat')+' Ask Amber</button></div><div class="next"><span class="tracking" id="tracking'+n+'">'+icon('info')+' Sign in to save progress.</span>'+(n>1?'<button data-jump="'+(n-1)+'">Previous</button>':'')+'<button data-jump="'+(n<guide.steps.length?n+1:1)+'">'+(n<guide.steps.length?'Next step':'Back to step 1')+icon('arrow')+'</button></div></div></div>';
}
function render(){
 guide.steps.forEach(([title],i)=>$('#pick').add(new Option((i+1)+' · '+title,String(i+1))));
 document.title=guide.name+' Roadmap | Root & Bloom';
 $('.kicker').textContent=guide.name;$('h1').textContent=guide.title;$('.heroText p').textContent=guide.subtitle;
 $('#count').textContent=guide.steps.length+' steps';
 $('#support').textContent='Your '+guide.manager;
 $('#steps').innerHTML=guide.steps.map(stepHTML).join('');
 $('#quick').innerHTML=guide.quick.map(([label,id,ic])=>typeof id==='number'?'<button class="resource" data-jump="'+id+'">'+icon(ic)+'<span>'+label+'</span>'+icon('right')+'</button>':resource(id,label,ic)).join(''); sync();
}
function sync(){const full=all('.trigger').every(t=>t.getAttribute('aria-expanded')==='true');$('#expand').innerHTML=full?'Collapse all'+icon('collapse'):'Expand all'+icon('expand');$('#expand').dataset.full=String(full)}
function setOpen(t,on){t.setAttribute('aria-expanded',String(on));document.getElementById(t.getAttribute('aria-controls')).hidden=!on}
function jump(n,update=true){
 if(!Number.isInteger(n)||n<1||n>guide.steps.length)return;
 if(update)history.replaceState(null,'','#step-'+n);
 const target=$('#s'+n+' .trigger');
 all('.trigger').forEach(t=>setOpen(t,t===target));sync();
 target.focus({preventScroll:true});target.closest('.step').scrollIntoView({block:'start'});
}
function search(){
 const q=$('#query').value.trim().toLowerCase().replaceAll("'",'’');
 const video=$('#steps .filmList');
 const rows=guide.steps.map(([title,sub,copy,keys],i)=>{
 const name='Step '+(i+1)+' · '+title;
 if(/^step [0-9]+$/i.test(q)&&q!=='step '+(i+1))return '';
 if(i===4 && q){
  const found=brands.filter(([brand,desc])=>(brand+' '+desc).toLowerCase().includes(q));
  if(found.length)return '<section><button class="result" data-jump="5">'+name+icon('right')+'</button>'+found.map(([brand,desc,refs])=>'<h4>'+brand+'</h4><p>'+desc+'</p>'+list(refs)).join('')+'</section>';
 }
 const videoMatch=i===0&&(!q||q==='step 1'||(video.textContent+' Amber welcome videos training video vision retreat Aveda').toLowerCase().replace(/[’']/g,'').includes(q.replace(/[’']/g,'')));
 const matches=keys.filter(k=>[name,sub,copy,...(external[k]||lessons[k]),i===0&&k==='intro'?video.textContent+' Amber welcome video vision retreat':''].join(' ').toLowerCase().includes(q));
 return (matches.length||videoMatch)?'<section><button class="result" data-jump="'+(i+1)+'">'+name+icon('right')+'</button>'+(videoMatch?video.outerHTML:'')+list(matches)+'</section>':''
 }).join('');
 $('#results').innerHTML=rows||'<p>No matching resources. Try a brand or a step number.</p>';
}
$('#query').oninput=search;
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');
 if(!el)return;
 const d=el.dataset;
 if(el.hash==='#top'||el.hash==='#roadmap'){
  e.preventDefault();
  const section=el.hash==='#top'?document.body:$('#roadmap');
  section.scrollIntoView({block:'start'});
  (el.hash==='#top'?($('.tabs [aria-current]')||$('.logo')):section).focus({preventScroll:true});
 }
 if(el.classList.contains('trigger')){
  const opening=el.getAttribute('aria-expanded')!=='true';
  setOpen(el,opening);
  const selected=opening?el:$('.trigger[aria-expanded=true]');
  history.replaceState(null,'',selected?'#step-'+selected.parentElement.parentElement.id.slice(1):location.pathname);
  sync();
 }
 if(d.copy)copyStep(el);
 if(el.id==='expand'){all('.trigger').forEach(t=>setOpen(t,el.dataset.full!=='true'));sync();if(el.dataset.full==='false')history.replaceState(null,'',location.pathname)}
 if(d.act==='library'){$('#query').value='';$('#librole').textContent=guide.name;search();$('#library').showModal();$('#query').focus()}
 if(d.act==='close')el.closest('dialog').close();
 if(d.jump){if($('#library').open)$('#library').close();jump(Number(d.jump))}
 if(d.lesson){
 const [title,ic,intro,points,links=[]]=lessons[d.lesson];
 $('#content').innerHTML=icon(ic)+'<h2 id="lessonTitle">'+title+'</h2><p>'+intro+'</p><ol>'+points.map(p=>'<li>'+p+'</li>').join('')+'</ol>'+list(links)+'<button class="done" data-act="close">Back to '+($('#library').open?'library':'roadmap')+'</button>';
 $('#reader').showModal();$('#reader').scrollTop=0;
 }
});
all('dialog').forEach(dialog=>dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()}));

function openFragment(){
 const m=/^#step-([1-9][0-9]?)$/.exec(location.hash);
 if(m)jump(Number(m[1]),false);
}
async function copyStep(el){
 const url=new URL(location.pathname,location.origin);
 url.hash='step-'+el.dataset.copy;
 const status=el.nextElementSibling;
 status.replaceChildren();
 try{
  await navigator.clipboard.writeText(url.href);
  status.textContent='Copied';
  setTimeout(()=>{if(status.textContent==='Copied')status.textContent=''},2400);
 }catch{
  const field=document.createElement('input');
  field.readOnly=true;
  field.setAttribute('aria-label','Step address to copy');
  field.value=url.href;
  status.append(field);
  field.select();
 }
}
$('#pick').onchange=e=>$('#go').disabled=!e.target.value;
$('#go').onclick=()=>{
 const step=Number($('#pick').value);
 $('#pick').selectedIndex=0;
 $('#go').disabled=true;
 if(step)jump(step);
};
render();
window.addEventListener('hashchange',openFragment);
openFragment();

