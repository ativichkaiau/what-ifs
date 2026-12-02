const encounterShotSeconds = 3.2;
const encounterDuration = Number((3 * encounterShotSeconds).toFixed(1));
const cap = value => Math.max(0, Math.min(1, value));
const ease = value => { const t=cap(value); return t*t*(3-2*t); };
const clock = value => '0:' + String(Math.floor(value)).padStart(2,'0');
let playingEncounter = null;
let mountedEncounters = [];
let encounterObserver = null;
let motionQuery = null;

function sceneSvg(fight,chapter,uid) {
  const [,title,left,right,,,,element]=fight;
  const place=encounterScenery(chapter,title);
  const [top,horizon]=sceneLight[place];
  const stars=Array.from({length:22},(_,i)=>{
    const x=(i*83+17)%637, y=(i*29+13)%96;
    return '<circle cx="'+x+'" cy="'+y+'" r="'+(i%3===0?1.4:.8)+'"/>';
  }).join('');
  const ground=place==='orbit'?'': '<path d="M-20 190 Q132 173 237 184 T438 179 T669 181 V244 H-20Z" fill="#152435"/><path d="M-20 197 Q165 177 295 191 T663 187 M113 207 Q189 196 262 201 M389 198 Q440 192 511 193" fill="none" stroke="'+horizon+'" stroke-opacity=".35" stroke-width="1.2"/>';
  function cast(name,side) {
    const x=side==='left'?161:480, direction=side==='left'?1:-1;
    return '<g data-actor="'+side+'" transform="translate('+x+' 187)"><g transform="scale('+direction+' 1)">'+encounterActor(name)+'</g></g>';
  }
  return '<svg class="encounter-screen" viewBox="0 0 640 220" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">'+
    '<defs><linearGradient id="'+uid+'-sky" x2=".22" y2="1"><stop stop-color="'+top+'"/><stop offset="1" stop-color="'+horizon+'"/></linearGradient>'+
    '<linearGradient id="'+uid+'-shade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#17243a" stop-opacity=".06"/><stop offset="1" stop-color="#10182d" stop-opacity=".68"/></linearGradient></defs>'+
    '<rect width="640" height="220" fill="url(#'+uid+'-sky)"/><g data-camera><g fill="'+horizon+'" opacity=".75">'+stars+'</g>'+
    '<g fill="#26394b">'+filmBackdrop(place)+'</g><rect width="640" height="220" fill="url(#'+uid+'-shade)"/>'+ground+
    '<g fill="#0e1725" opacity=".54"><ellipse cx="161" cy="189" rx="50" ry="4"/><ellipse cx="480" cy="189" rx="50" ry="4"/></g>'+
    cast(left,'left')+cast(right,'right')+'<g data-echo></g><g data-effect></g><g data-sparks fill="none" stroke="'+(encounterPalette[element]||'#efcf98')+'" stroke-width="2.2">'+
    Array.from({length:8},(_,i)=>'<path transform="rotate('+i*45+')" d="M10 0 L'+(i%2?16:23)+' -2"/>').join('')+'</g></g></svg>';
}
function encounterPlayer(fight,chapter,index,inline) {
  const title=fight[1], uid='enc-'+chapter+'-'+index+(inline?'-story':'-record');
  const beats=ENCOUNTER_BEATS[title];
  if(!beats)return '';
  return '<div class="encounter-player" data-encounter-title="'+esc(title)+'" data-chapter="'+chapter+'" data-encounter-index="'+index+'">'+sceneSvg(fight,chapter,uid)+
    '<div class="encounter-subtitle"><span data-beat-number>1 / '+beats.length+'</span><span data-caption>'+esc(beats[0][2])+'</span></div>'+
    '<div class="encounter-controls"><button type="button" class="encounter-toggle" data-play aria-label="Play scene"><span aria-hidden="true" data-play-icon>▶</span><span data-play-text>Play</span></button>'+
    '<input type="range" min="0" max="'+encounterDuration.toFixed(1)+'" step=".05" value="0" aria-label="'+esc('Scene timeline for '+title)+'"><span class="encounter-clock" aria-hidden="true" data-clock>0:00 / '+clock(Math.ceil(encounterDuration))+'</span></div></div>';
}
// Chapter-specific changes to the cast remain visible at the end of the shot.
const encounterCues={
  'The duel in Stephen’s memory':{2:'absorbRight'},
  'Eye of the Storm':{2:'absorbRight'}, 'Falcon temple':{2:'absorbRight'},
  'Wolf temple':{2:'absorbRight'}, 'Lion temple':{2:'absorbRight'},
  'Geovishap encounter':{2:'absorbRight'}, 'Strange Supreme versus Osial':{2:'absorbRight'},
  'The Herald on the falling platform':{2:'departRight'}, 'First encounter with Dvalin':{2:'takeFlight'},
  'The Holy Lyre theft':{2:'departRight'}, 'Collei under Strange’s protection':{2:'departRight'},
  'The Black Order withdraws':{2:'departRight'}, 'Two shadows in the cavern':{1:'departRight',2:'rightAbsent'},
  'A hand through the breach':{2:'fadeRight'}, 'The Narwhal at the Opera':{1:'turnWhale',2:'throughRift'},
  'The fall of the Jade Chamber':{1:'dropPalace',2:'leftAbsent'},
  'The tank falls at the Opera Epiclese':{0:'dropTank',1:'tankDown',2:'tankDown'},
  'Strange Supreme against the Gauntlet':{1:'reverseBolt'},
  'Thunder at Windrise':{0:'meetHammer'}, 'Floating the Wingalet':{2:'floatShip'}
};
function poseActor(actor,hand,side,forward,lift,tilt,arm) {
  const sign=side==='left'?1:-1;
  actor.setAttribute('transform','translate('+((side==='left'?161:480)+forward*sign).toFixed(2)+' '+(187+lift).toFixed(2)+') rotate('+(tilt*sign).toFixed(2)+')');
  if(hand)hand.setAttribute('transform','rotate('+arm.toFixed(2)+' 8 -72)');
}
function renderEncounterFrame(player,time,poster=false) {
  const shot=Math.min(player.beats.length-1,Math.floor(time/encounterShotSeconds));
  // The cover is an action pose. Starting or seeking uses exact timeline time.
  const t=poster ? .48 : cap((time-shot*encounterShotSeconds)/encounterShotSeconds);
  const [origin,name,caption]=player.beats[shot];
  const [mode,color,art]=tracks[name];
  if(player.shot!==shot) {
    player.fx.innerHTML=art;
    player.traces=Array.from(player.fx.querySelectorAll('[data-trace]'));
    player.spin=player.fx.querySelector('[data-spin]');
    player.fx.style.color=color;
    player.caption.textContent=caption;
    player.beat.textContent=(shot+1)+' / '+player.beats.length;
    player.shot=shot;
  }
  const pulse=Math.sin(Math.PI*t), release=ease((t-.18)/.54);
  const lunge=Math.sin(Math.PI*ease((t-.15)/.72));
  const impact=Math.sin(Math.PI*cap((t-.49)/.41));
  const dir=origin==='right'?-1:1;
  const vigorous=mode==='approach', retreats=mode==='retreat', fall=mode==='fall', rises=mode==='ground'&&name==='rise';
  const cue=encounterCues[player.title]?.[shot];
  const casterX=vigorous?112*lunge:retreats?-60*ease(t):mode==='travel'?16*pulse:4*pulse;
  const targetX=vigorous?-21*impact:mode==='beam'&&['bolt','flare','wave'].includes(name)?-9*impact:0;
  for(const side of ['left','right']) {
    const active=side===origin, still=origin==='center';
    const lift=active&&fall?-34*(1-ease((t-.12)/.62)):active&&vigorous?-8*lunge:active&&retreats?-4*pulse:still&&rises&&side==='right'?-12*ease(t):0;
    const tilt=still?0:active?(vigorous?12*lunge:retreats?-6*pulse:2*pulse):-4*impact;
    let dx=still?0:active?casterX:targetX, dy=lift, angle=tilt, alpha=1;
    if(side==='right') {
      if(cue==='absorbRight'){dx+=145*release;dy-=20*release;alpha=1-release;}
      if(cue==='departRight'||cue==='takeFlight'){dx-=98*release;dy-=cue==='takeFlight'?49*release:0;alpha=1-release;}
      if(cue==='fadeRight'||cue==='throughRift'){alpha=1-release;}
      if(cue==='rightAbsent')alpha=0;
      if(cue==='dropTank')dy=-56+76*release;
      if(cue==='tankDown'){dy=20;angle=10;}
      if(cue==='meetHammer')angle-=8*impact;
      if(cue==='turnWhale'){dx-=22*release;angle-=18*release;dy-=8*release;}
      if(cue==='throughRift'){dx-=20+90*release;dy-=9+38*release;angle-=18+8*release;}
      if(cue==='floatShip'){dy=-19*release;angle=5*(1-release);}
    }else if(cue==='dropPalace'){dy=-40+130*release;dx+=113*release;alpha=1-ease((t-.55)/.35);}
    else if(cue==='leftAbsent')alpha=0;
    poseActor(player.actors[side],player.hands[side],side,dx,dy,angle,active?-24*pulse:0);
    player.actors[side].setAttribute('opacity',String(alpha));
  }
  if(player.echo) {
    const rewind=cue==='reverseBolt', shield=cue==='meetHammer', rift=cue==='throughRift';
    const echo=rewind?'echo-time':shield?'echo-blade':rift?'echo-rift':'';
    if(player.echoType!==echo){
      player.echo.innerHTML=rewind?strokeArt('M-21 0 H8',4)+solidArt('M8 -4 L16 0 L8 4Z'):shield?tracks.slash[2]:rift?tracks.rift[2]:'';
      player.echoType=echo;
    }
    if(echo){
      const cycle=t<.5?t*2:(1-t)*2;
      const transform=rewind?'translate('+(436-118*ease(cycle))+' 116) scale(-1 1)':shield?'translate(437 118) scale(-.72 .72)':'translate(522 105) scale(.8)';
      player.echo.setAttribute('transform',transform);
      player.echo.style.color=rewind?'#e9a0c2':shield?'#d6b6ff':'#c9b7f5';
      player.echo.setAttribute('opacity',rewind ? .9 : shield ? String(impact):String(.5+.45*pulse));
    }
  }
  let x=origin==='center'?320:dir===1?205:435, y=117,scale=1, sy=1, opacity=Math.min(1,t*5,(1-t)*6);
  switch(mode) {
    case 'approach': x+=dir*(56+78*lunge); y-=8*lunge;scale=.8+.25*lunge;break;
    case 'travel': x+=dir*(248*release); y-=Math.sin(Math.PI*release)*(name==='hammer'?29:13);break;
    case 'beam': scale=.24+.76*release;break;
    case 'inward': x+=dir*(112*(1-release));scale=1.55-release*1.15;break;
    case 'gate': x+=dir*68;sy=.35+.7*pulse;scale=.4+.62*pulse;break;
    case 'sigil': x+=dir*36;scale=.46+.68*ease(t/.56);break;
    case 'ground': x=origin==='center'?457:x+dir*(35+100*release);y=170;sy=.2+.9*pulse;break;
    case 'field': x=320+(origin==='center'?0:dir*20);scale=.67+.47*release;break;
    case 'retreat': x=origin==='center'?320:x+dir*(-35-45*ease(t));break;
    case 'fall': y=68+102*release;break;
  }
  player.fx.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+') scale('+(dir*scale).toFixed(3)+' '+(scale*sy).toFixed(3)+')');
  player.fx.setAttribute('opacity',Math.max(.08,opacity).toFixed(3));
  for(const path of player.traces){path.style.strokeDasharray='1';path.style.strokeDashoffset=String(1-ease(t/.62));}
  if(player.spin)player.spin.setAttribute('transform','rotate('+(release*530).toFixed(2)+')');
  const burst=['approach','travel','beam','fall'].includes(mode)&&!['guide','wind','flight'].includes(name);
  player.sparks.setAttribute('opacity',burst?String(impact*.78):'0');
  const sparkX=fall?x:vigorous?320:dir===1?444:196;
  player.sparks.setAttribute('transform','translate('+sparkX+' '+(fall?163:118)+') scale('+(0.2+impact*.9).toFixed(3)+')');
  const zoom=1+(vigorous ? .045 : .018)*pulse;
  player.camera.setAttribute('transform','translate(320 130) scale('+zoom.toFixed(4)+') translate(-320 -130)');
  player.time=time;
  player.slider.value=String(time);
  player.slider.style.setProperty('--elapsed',(100*time/encounterDuration).toFixed(2)+'%');
  const second=time>=encounterDuration?Math.ceil(encounterDuration):Math.floor(time);
  if(second!==player.displaySecond||player.displayShot!==shot){
    player.clock.textContent=clock(second)+' / '+clock(Math.ceil(encounterDuration));
    player.slider.setAttribute('aria-valuetext',clock(second)+', '+caption);
    player.displaySecond=second; player.displayShot=shot;
  }
}
function playbackLabel(player) {
  const label=playingEncounter===player?'Pause':player.time>=encounterDuration?'Replay':player.time>0?'Resume':'Play';
  player.button.querySelector('[data-play-text]').textContent=label;
  player.button.querySelector('[data-play-icon]').textContent=({Pause:'Ⅱ',Replay:'↻',Resume:'▶',Play:'▶'})[label];
  player.button.setAttribute('aria-label',label+' scene');
}
function stopEncounter() {
  const previous=playingEncounter;
  if(!previous)return;
  cancelAnimationFrame(previous.frame);
  playingEncounter=null;
  playbackLabel(previous);
}
function playEncounter(player) {
  stopEncounter();
  if(player.time>=encounterDuration)player.time=0;
  player.started=true;
  playingEncounter=player;
  const from=performance.now()-player.time*1000;
  playbackLabel(player);
  const tick=now=>{
    if(playingEncounter!==player)return;
    const time=Math.max(0,Math.min(encounterDuration,(now-from)/1000));
    renderEncounterFrame(player,time);
    if(time>=encounterDuration){stopEncounter();return;}
    player.frame=requestAnimationFrame(tick);
  };
  player.frame=requestAnimationFrame(tick);
}
function resetEncounterPlayers() {
  stopEncounter();
  if(encounterObserver){encounterObserver.disconnect();encounterObserver=null;}
  if(motionQuery){motionQuery.removeEventListener?.('change',stopEncounter);motionQuery=null;}
  if(mountedEncounters.length)document.removeEventListener('visibilitychange',onReaderVisibility);
  mountedEncounters=[];
}
function onReaderVisibility(){if(document.hidden)stopEncounter();}
function bindEncounterPlayers() {
  const elements=Array.from(document.querySelectorAll('.encounter-player'));
  if(!elements.length)return;
  motionQuery=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  motionQuery?.addEventListener?.('change',stopEncounter);
  const byElement=new Map();
  for(const element of elements){
    const q=selector=>element.querySelector(selector);
    const actors={left:q('[data-actor="left"]'),right:q('[data-actor="right"]')};
    const player={element,actors,hands:{left:actors.left.querySelector('[data-hand]'),right:actors.right.querySelector('[data-hand]')},
      title:element.dataset.encounterTitle,beats:ENCOUNTER_BEATS[element.dataset.encounterTitle],echo:q('[data-echo]'),camera:q('[data-camera]'),fx:q('[data-effect]'),sparks:q('[data-sparks]'),
      beat:q('[data-beat-number]'),caption:q('[data-caption]'),button:q('[data-play]'),slider:q('input'),clock:q('[data-clock]'),
      shot:-1,time:0,frame:0,started:false};
    renderEncounterFrame(player,0,true);
    player.button.onclick=()=>playingEncounter===player?stopEncounter():playEncounter(player);
    player.slider.oninput=()=>{stopEncounter();player.started=true;renderEncounterFrame(player,Number(player.slider.value));playbackLabel(player);};
    byElement.set(element,player);
    mountedEncounters.push(player);
  }
  document.addEventListener('visibilitychange',onReaderVisibility);
  if(!('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver(entries=>{
    if(encounterObserver!==observer)return;
    for(const entry of entries){
      if(playingEncounter?.element===entry.target&&!entry.isIntersecting)stopEncounter();
    }
    if(playingEncounter||document.hidden||motionQuery?.matches||document.querySelector('dialog[open]'))return;
    const eligible=entries.filter(entry=>entry.intersectionRatio>=.62 && !byElement.get(entry.target)?.started)
      .sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
    if(eligible.length)playEncounter(byElement.get(eligible[0].target));
  },{threshold:[0,.62,.9]});
  encounterObserver=observer;
  for(const el of elements)observer.observe(el);
}
function openEncounterLink() {
  const match=location.hash.match(/^#chapter-(\d+)\/encounter-([1-9]\d*)$/);
  if(!match)return false;
  const card=document.getElementById('encounter-'+match[1]+'-'+match[2]);
  if(!card)return false;
  selectJournalView('combat');
  card.scrollIntoView({block:'start',behavior:'instant'});
  return true;
}
