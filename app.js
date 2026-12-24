'use strict';
const one = s => document.querySelector(s);
const menu = one('.menu');
function toggleNav(open) {
  one('#nav').classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.onclick = () => toggleNav(menu.getAttribute('aria-expanded') !== 'true');
one('#nav').onclick = () => toggleNav(false);
document.addEventListener('keydown',e => {
  if(e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true'){
    toggleNav(false);
    menu.focus();
  }
});

if (one('#snow')) {
  const snow=one('#snow'), motion=one('#motion'), film=one('#teaser'), theater=one('#theater');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let animate = !reduce.matches && !navigator.connection?.saveData;
  let visible=false;
  // A1 plays once when the hero is visible. Clicking the mark replays just the logo.
  const mark=one('#threshold'), poster=mark.querySelector('img'), surface=mark.querySelector('canvas');
  let paint=null,seconds=0,prior=null,request=0,manual=false;
  function frame(now){
    request=0;
    if(prior!==null)seconds+=Math.min(100,now-prior)/1000;
    prior=now;
    if(seconds>=6){
      seconds=6;
      mark.dataset.phase='complete';
      surface.hidden=true;
      poster.hidden=false;
      return;
    }
    paint(seconds);
    poster.hidden=true;
    surface.hidden=false;
    mark.dataset.phase='playing';
    request=requestAnimationFrame(frame);
  }
  function syncMark(){
    if(!paint)return;
    if((animate||manual) && visible && !document.hidden && !one('dialog[open]') && seconds<6){
      if(!request)request=requestAnimationFrame(frame);
    }else if(request){
      cancelAnimationFrame(request);
      prior=null;request=0;
      mark.dataset.phase='paused';
    }
  }
  function enableMark(){
    if(!surface.getContext('2d')||typeof goldenThreshold!=='function')return;
    paint=goldenThreshold(surface,poster);
    mark.disabled=false;
    mark.onclick=()=>{manual=true;seconds=0;prior=null;syncMark()};
    syncMark();
  }
  if(poster.complete && poster.naturalWidth)enableMark();
  else poster.addEventListener('load',enableMark,{once:true});
  function labelMotion(){
    motion.setAttribute('aria-label',snow.paused ? 'Play background video' : 'Pause background video');
    motion.firstElementChild.textContent=snow.paused ? '▶' : 'Ⅱ';
  }
  function refresh() {
    syncMark();
    if(animate && visible && !document.hidden && !one('dialog[open]')) {
      if(!snow.src) snow.src=matchMedia('(max-width: 500px)').matches
        ? 'media/station-phone.mp4' : matchMedia('(max-width: 1024px)').matches
        ? 'media/station-mobile.mp4' : snow.dataset.src;
      snow.play().catch(labelMotion);
    } else snow.pause();
  }
  snow.onpause=snow.onplay=labelMotion;
  snow.onerror=()=>{motion.hidden=true;};
  motion.hidden=false;
  motion.onclick=()=>{manual=false;animate=snow.paused; refresh();};
  reduce.onchange=()=>{manual=false;animate=!reduce.matches; refresh();};
  document.addEventListener('visibilitychange',refresh);
  new IntersectionObserver(([section])=>{visible=section.isIntersecting;refresh();}).observe(snow);
  labelMotion();
  one('#watch').onclick=()=>{theater.showModal();refresh();film.play().catch(()=>{});};
  theater.onclose=()=>{film.pause();film.currentTime=0;refresh();};
  for(const tab of document.querySelectorAll('[data-mode]'))tab.onclick=()=>{
    const art=one('.couch img');
    art.src=tab.dataset.mode==='solo'?'media/solo-city.webp':'media/game-night.webp';
    art.alt=tab.dataset.mode==='solo'?'A player in a high-rise apartment at dusk explores the warm bedroom of Summer 1988 on a phone.':'Friends sharing Blackpine station on a phone and TV.';
    art.style.objectPosition=tab.dataset.mode==='solo'?'76% center':'49% center';
    for(const item of document.querySelectorAll('[data-mode]')){
      item.setAttribute('aria-pressed',tab===item);
      one('#'+item.dataset.mode).hidden=tab!==item;
    }
  };
  function openSoloLink() {
    if(location.hash!=='#play-solo')return;
    one('[data-mode=solo]').click();
    one('#play').scrollIntoView({behavior:'instant',block:'center'});
  }
  window.addEventListener('hashchange',openSoloLink);
  openSoloLink();
  const preview=one('#storyview'), scene=one('#scene'), glint=one('#glint');
  const roomMotion=one('#roomMotion'), stamps=escapes.filter(s=>s.stamp);
  const found=new Set();
  const titleArt=s=>s.key==='soon'
    ? '<span class="invite"><span class="envelope"><svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M2 5h20v14H2ZM2 6l10 7 10-7M2 19l7-8m13 8-7-8"/></svg></span>More Escapes<em>Coming Soon</em></span>'
    : '<img class="art" alt="'+s.title+'" src="media/titles/'+s.key+'.webp" loading="lazy">';

  // The gallery stays still until a visitor requests a particular motion scene.
  let index=0, roomPaused=reduce.matches || Boolean(navigator.connection?.saveData);
  const cards=escapes.map((story,i)=>{
    const card=document.createElement('button');
    const image=story.key==='soon'?'media/soon.webp':'media/panels/'+story.key+'.webp';
    card.className='story';
    card.dataset.story=story.key;
    card.setAttribute('aria-label','Preview '+story.title);
    card.setAttribute('aria-haspopup','dialog');
    card.innerHTML='<img loading="lazy" class="plate" src="'+image+'" alt="" style="object-position:'+story.focus+'% center">'+
      '<span class="tag">'+story.tone+'</span>'+titleArt(story).replace('media/titles/','media/marks/')+'<span class="circle" aria-hidden="true">↗</span>';
    one('.gallery').append(card);
    card.onclick=()=>show(i);
    return card;
  });
  function labelScene(){
    roomMotion.textContent=scene.paused?'▶':'Ⅱ';
    roomMotion.setAttribute('aria-label',scene.paused?'Play scene':'Pause scene');
  }
  function playScene(){
    if(!preview.open || one('#crew').open || roomPaused || document.hidden){scene.pause();labelScene();return;}
    if(!scene.src)scene.src='media/'+escapes[index].key+'.mp4';
    scene.play().catch(labelScene);
  }
  one('#crew').addEventListener('crewchange',()=>{refresh();playScene()});
  scene.onpause=scene.onplay=labelScene;
  roomMotion.onclick=()=>{roomPaused=!scene.paused;playScene()};
  reduce.addEventListener('change',()=>{roomPaused=reduce.matches;playScene()});
  document.addEventListener('visibilitychange',playScene);

  function show(i){
    index=(i+escapes.length)%escapes.length;
    const s=escapes[index];
    preview.dataset.room=s.key;
    preview.querySelector('[data-crew]').hidden=s.key==='soon';
    scene.pause();
    scene.removeAttribute('src');
    scene.poster='media/'+s.key+'.webp';
    scene.setAttribute('aria-label',s.alt);
    scene.load();
    one('#wordmark').innerHTML=titleArt(s);
    one('#flavor').textContent=s.tone;
    one('#storyTitle').textContent=s.title;
    one('#hook').textContent=s.mystery;
    one('#goal').textContent=s.key==='soon' && solved ? 'Your window seat is reserved. Keep your ticket handy. More escape rooms are on the way.' : s.goal;
    one('#mission').textContent=s.key==='soon'?'Until the next escape':'Your objective';
    one('#next').innerHTML=index===escapes.length-1?'First escape →':'Next escape →';
    if(!preview.open)preview.showModal();
    preview.scrollTop=0;
    refresh(); updateStamp(); playScene();
  }
  function updateStamp(){
    const {key,stamp}=escapes[index], taken=found.has(key);
    glint.hidden=!stamp||taken;
    one('.discovery').textContent=taken?stamp.name+' stamp · '+stamp.digit+' added to your locker notes.':'';
    if(stamp){
      glint.style.left=stamp.x+'%';glint.style.top=stamp.y+'%';
      glint.setAttribute('aria-label','Inspect a glint near the '+stamp.name.toLowerCase());
    }
  }
  glint.onclick=()=>{
    found.add(escapes[index].key);
    updateStamp(); updateBook();
    one('#toLock').focus({preventScroll:true});
  };
  one('#next').onclick=()=>show(index+1);
  one('#previous').onclick=()=>show(index-1);
  preview.addEventListener('keydown',e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1));}
  });
  one('#toLock').onclick=()=>{
    preview.close();
    location.hash='try';
    one('#try').scrollIntoView();
    one('#try summary').focus({preventScroll:true});
  };
  preview.onclose=()=>{scene.pause();scene.removeAttribute('src');scene.load();refresh();};
  const letter=one('#letter');
  letter.onclose=refresh;
  one('.library').ontoggle=event=>{
    if(event.target.open && letter.open)event.target.scrollIntoView({block:'nearest'});
  };
  for(const dialog of [theater,preview,letter])dialog.onclick=e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  };

  // Website-only puzzle. Deliberately session-only, with no analytics or writes to game saves.
  const status=one('#answer'), unlock=one('#unlock'), book=one('.book');
  let solved=false, hint=0;
  const dials=Array.from({length:4},(_,i)=>{
    const wheel=document.createElement('div');
    wheel.className='wheel';
    const label='Digit '+(i+1);
    wheel.innerHTML='<button aria-label="Increase '+label+'">⌃</button>'+
      '<input type="text" inputmode="numeric" autocomplete="off" aria-label="'+label+'" value="0">'+
      '<button aria-label="Decrease '+label+'">⌄</button>';
    const [up,field,down]=wheel.children;
    const change=n=>{field.value=(Number(field.value)+n+10)%10; status.textContent='';};
    up.onclick=()=>change(1);down.onclick=()=>change(-1);
    field.onfocus=()=>field.select();
    field.onclick=()=>field.select();
    field.oninput=()=>{
      const n=field.value.replace(/\D/g,'');
      if(n.length===4){dials.forEach((d,i)=>d.value=n[i]);return;}
      field.value=n.slice(-1);
      if(field.value && i<3)dials[i+1].focus();
    };
    field.onblur=()=>{if(!field.value)field.value='0'};
    field.onkeydown=e=>{
      if(e.key==='Enter')unlock.click();
      if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();change(e.key==='ArrowUp'?1:-1);}
    };
    one('.dials').append(wheel);
    return field;
  });
  function ordered(labels){
    const at=key=>labels.indexOf(key);
    return at('house')===at('hotel')+2 && Math.abs(at('hotel')-at('tide'))!==1 && at('summer')<at('tide');
  }
  function hints(){
    const missing=stamps.filter(s=>!found.has(s.key));
    const tips=missing.length?['Open the escape previews and tap the small gold stars. The stamps stay in your notes until you leave or reload this page.',...missing.map(s=>s.stamp.hint)]:
      ['Two places after means one stamp sits between them.','If the bell is second, the portrait is fourth. Is there anywhere left for the ship?', 'Try the bell first. Put the portrait in the third position.'];
    one('#nudge').textContent=tips[hint%tips.length];
    one('#hint-more').textContent=(hint%tips.length===tips.length-1)?'Start hints over ↻':'Another hint →';
  }
  one('#hint-more').onclick=()=>{hint++;hints()};
  function updateBook(){
    hint=0;hints();
    const ready=found.size===stamps.length;
    book.replaceChildren();
    for(const {key,stamp} of stamps){
      const label=document.createElement('span');
      label.className=found.has(key)?'imprint':'missing';
      label.textContent=found.has(key)?stamp.name+' · '+stamp.digit:stamp.clue;
      book.append(label);
    }
    cards.forEach(c=>c.classList.toggle('collected',found.has(c.dataset.story)));
    document.querySelectorAll('.count span').forEach(e=>e.textContent=found.size+' / 4');
    one('.find').hidden=ready;
    status.textContent=ready?'All four stamps found. What’s the order?':found.size+' of 4 stamps found';
    unlock.disabled=!ready;
    one('.dials').hidden=!ready;
    unlock.hidden=!ready;
  }
  one('#reward').onclick=()=>{
    if(!solved)return;
    one('.library').open=false;
    letter.showModal();
    letter.scrollTop=0;
    refresh();
  };
  unlock.onclick=()=>{
    if(solved){
      solved=false;
      one('#ticket').hidden=true;
      book.hidden=false;
      found.clear();dials.forEach(d=>d.value='0');
      unlock.textContent='Try the lock →';
      one('.hint').open=false;
      updateBook();
      one('.find').focus({preventScroll:true});
      return;
    }
    if(found.size!==4)return;
    const labels=dials.map(d=>stamps.find(s=>s.stamp.digit===Number(d.value))?.key);
    if(labels.includes(undefined)||new Set(labels).size!==4){
      status.textContent='Use each stamp number exactly once.';
    }else if(!ordered(labels)){
      status.textContent='Still locked. The right numbers, but in the wrong order.';
    }else{
      solved=true;book.hidden=true;
      one('.dials').hidden=true;
      one('#ticket').hidden=false;
      status.textContent='Click! There’s a note tucked inside.';
      unlock.textContent='Reset for a friend';
      one('#reward').focus({preventScroll:true});
    }
  };
  updateBook();
  function openLinkedRoom(){
    const i=escapes.findIndex(room=>location.hash==='#room-'+room.key);
    if(i<0 || preview.open)return;
    cards[i].scrollIntoView({behavior:'instant',block:'center'});
    cards[i].focus({preventScroll:true});
    show(i);
  }
  window.addEventListener('hashchange',openLinkedRoom);
  openLinkedRoom();
}
