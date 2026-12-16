// One player serves both guides, the library and the hero. Media is attached only on request.
const films = [
  {title:'Amber’s Welcome', duration:'1:03', file:'amber-welcome'},
  {title:'What’s possible?', duration:'8:27', file:'whats-possible'}
];

function welcomeFilms(){
  return '<section class="filmList" aria-label="Step 1 videos"><strong>Watch in order</strong>' +
    films.map(({title,duration},i)=>`<button type="button" data-film="${i}" aria-haspopup="dialog">
      <i class="filmPlay" aria-hidden="true"></i><span>${title}</span><small>${duration}</small>
    </button>`).join('') + '</section>';
}

(() => {
  const hero = document.querySelector('.heroText');
  hero.insertAdjacentHTML('beforeend', `<div class="heroFilms" role="group" aria-label="Step 1 videos">
    ${films.map(({title,duration},i)=>`<button type="button" class="heroFilm" data-film="${i}" aria-haspopup="dialog" aria-label="Play ${title}, ${duration}">
      <span class="filmStill"><small>${duration}</small></span>
      <span class="filmLabel"><i class="filmPlay" aria-hidden="true"></i>${title}</span>
    </button>`).join('')}
  </div>`);
  const dialog = document.createElement('dialog');
  dialog.id = 'cinema';
  dialog.setAttribute('aria-labelledby','filmTitle');
  dialog.innerHTML = `<div class="filmInner">
    <div class="filmHead"><h2 id="filmTitle"></h2>
      <button data-act="close" aria-label="Close video" autofocus>×</button></div>
    <div class="screen"></div>
    <div class="filmFoot">
      <p class="filmError" role="alert" hidden>Video unavailable. <a>Open the video directly</a></p>
      <p class="filmNote" hidden>These examples illustrate potential growth. Individual earnings vary.<span> Turn your phone sideways or use full screen to read the slides.</span></p>
      <button class="filmSwitch"></button>
    </div></div>`;
  document.body.append(dialog);
  const screen = dialog.querySelector('.screen');
  const error = dialog.querySelector('.filmError');
  const change = dialog.querySelector('.filmSwitch');
  let captionMode;
  function stop(){
    const player=screen.querySelector('video');
    if(!player)return;
    const track=player.textTracks[0];
    if(track)captionMode=track.mode;
    player.pause();
    screen.replaceChildren();
    player.removeAttribute('src');
    player.load();
  }
  function show(index){
    const film=films[index];
    if(!film)return;
    stop();
    const other=1-index;
    dialog.classList.toggle('vertical',index===0);
    dialog.querySelector('#filmTitle').textContent=film.title;
    dialog.querySelector('.filmNote').hidden=index===0;
    change.dataset.film=other;
    change.textContent=(other?'Next · ':'Back to ')+films[other].title+' · '+films[other].duration;
    error.hidden=true;
    const player=document.createElement('video');
    player.controls=true;
    player.playsInline=true;
    player.setAttribute('aria-label',film.title);
    const captions=document.createElement('track');
    captions.kind='captions';
    captions.srclang='en';
    captions.label='English';
    captions.src='./'+film.file+'.vtt';
    captions.default=captionMode==='showing';
    player.append(captions);
    player.addEventListener('error',()=>{
      if(player.isConnected)error.hidden=false;
    });
    player.src='./'+film.file+'.mp4';
    error.querySelector('a').href=player.src;
    screen.append(player);
    if(captionMode)captions.track.mode=captionMode;
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
    player.play().catch(()=>{ /* User can press Play if the browser blocks playback. */ });
  }
  dialog.addEventListener('close',stop);
  document.addEventListener('click',event=>{
    const button=event.target.closest('button[data-film]');
    if(button)show(Number(button.dataset.film));
  });
})();
