(()=>{
const pictures = {
  "city": "city.jpg",
  "tower": "tower.jpg",
  "room": "room.jpg",
  "terrace": "terrace.jpg"
};
const viewport=document.getElementById("viewport");
document.querySelectorAll("[data-picture]").forEach(img=>img.src=pictures[img.dataset.picture]);
// A perspective scene in architectural coordinates. One unit equals one
// pixel of the front elevation at the camera's reference position.
const clamp = n => Math.max(0,Math.min(1,n));
const ease = (a,b,t) => { const u=clamp((t-a)/(b-a)); return u*u*(3-2*u) };
const mix = (a,b,u) => a+(b-a)*u;
function buildTour(){
  const parent = document.getElementById('camera');
  const wall = 'url("'+pictures.tower+'")';
  const skyline = 'url("'+pictures.city+'")';
  const home = 'url("'+pictures.room+'")';
  const elem = (mount,style) => {
    const div=document.createElement('div');
    div.style.cssText='position:absolute;pointer-events:none;'+style;
    mount.appendChild(div);
    return div;
  };
  const sky=elem(parent,'inset:0;will-change:transform;background:'+skyline+' 50% 50%/cover');
  const air=elem(parent,'inset:0;background:linear-gradient(#9dabbe 0%,#f7d4b1 48%,#6d5652 72%);opacity:0');
  elem(air,'inset:0 50% 0 0;background:'+wall+' left center/350% 100%');
  elem(air,'inset:0 0 0 50%;background:'+wall+' right center/350% 100%');

  const lens=elem(parent,'inset:0;overflow:hidden;perspective-origin:50% 50%');
  const world=elem(lens,'left:50%;top:50%;width:0;height:0;transform-style:preserve-3d;will-change:transform');
  const face=(x,y,w,h,pose,finish) => elem(world,
    'transform-origin:0 0;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;transform:'+pose+';background:'+finish);
  const crop=(x,y)=>wall+' '+(-x)+'px '+(-y)+'px/1672px 941px';
  // Fluted side elevation and the alternating strips of glass below the three sky homes.
  const flutes='repeating-linear-gradient(90deg,#23191188 0 3px,#ffc58042 4px,#2c1a1499 6px 11px,transparent 13px 20px)';
  for(let i=0;i<4;i++){
    let y=i===0?0:940+(i-1)*316, h=i===0?941:317;
    face(481,y,490,h,'rotateY(90deg)','linear-gradient(105deg,#1c1824b0,#432f27b0),'+flutes+','+wall+' 34% 0/4500px 100%');
    if(i) face(481,y,708,h,'translateZ(0px)','linear-gradient(#2a20274d,#23182385),'+flutes+','+wall+' -481px -620px/1672px 941px');
  }
  face(481,0,708,490,'rotateX(-90deg)','linear-gradient(#625652,#a68973)');
  // Cut the central loggia through the actual façade. The stone diagonal stays
  // in front of the opening, even when the angle of view changes.
  const facade=face(481,0,708,941,'translateZ(0px)',crop(481,0));
  facade.style.clipPath='polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,23px 354px,684px 354px,684px 591px,23px 591px,23px 354px)';
  face(481,0,708,5,'translateZ(1px)','linear-gradient(#f8c490,#4b3630)');
  const finish='linear-gradient(90deg,#40231876,#fbc18715 40%,#381e1555),'+wall+' -4000px -5000px/8350px 13000px';
  const ceiling=face(503,353,664,162,'rotateX(-90deg)',finish);
  ceiling.style.boxShadow='inset 0 -15px 35px #301b15ae';
  for(let i=0;i<4;i++){
    elem(ceiling,'width:5px;height:5px;top:73px;left:'+(153+i*120)+'px;background:#fff5d1;border-radius:50%;box-shadow:0 0 10px 3px #ffb760');
  }
  const stone='linear-gradient(180deg,#24141288,#c2864d33 30%,#f5d4ad44),'+wall+' -3580px -7535px/7000px 12000px';
  face(1165,353,163,239,'rotateY(90deg)',stone);
  face(504,353,163,239,'rotateY(90deg)',stone);
  const floor=face(503,591,664,164,'rotateX(-90deg)','repeating-linear-gradient(90deg,#6f554676 0 1px,transparent 1px 104px),linear-gradient(#eed3af99,#c7865a55),'+wall+' -3500px -9060px/7500px 14400px');
  floor.style.boxShadow='inset 0 -12px 24px #3323199c';
  // Add a frameless guardrail and two pairs of operable glass panels.
  const rail=face(507,530,655,61,'translateZ(1px)','linear-gradient(120deg,#afced722,#f6e4c51a,#71687222)');
  rail.style.cssText+=';border-top:1px solid #e0d7ca9c;border-bottom:3px solid #37261990';
  // The rear plane remains behind the sliding glass and is viewed through the aperture.
  const room=face(248,141,1174,660,'translateZ(-520px)',home+' center center/cover');
  const reveal=face(503,352,664,241,'translateZ(-161px)',crop(503,352));
  const panes=[];
  for(let i=0;i<4;i++){
    const glass=face(503+166*i,353,167,239,'translateZ(-159px)','linear-gradient(125deg,#8eb5c438,#ffeacf08 58%,#67453442)');
    glass.style.cssText+=';border:2px solid #2f211d;box-shadow:inset 0 0 0 1px #ffd7a479,0 0 3px #0005;overflow:hidden';
    const reflection=elem(glass,'width:830px;height:100%;top:0;left:'+(-166*i-75)+'px;opacity:.21;background:'+skyline+' center/cover;transform:scaleX(-1)');
    panes.push({glass,reflection});
  }
  const trees=elem(parent,'inset:0;background:'+skyline+' center/cover;mask-image:linear-gradient(transparent 65%,black 77%);-webkit-mask-image:linear-gradient(transparent 65%,black 77%)');
  const haze=elem(parent,'inset:0;background:radial-gradient(ellipse at 65% 54%,#ffcb829c,transparent 58%);mix-blend-mode:screen;opacity:0');
  parent.appendChild(document.getElementById('shade'));
  let width,height,focal,aspect;
  function resize(){
    width=lens.clientWidth;height=lens.clientHeight;
    aspect=width/height;
    focal=Math.max(width*.58,height);
    lens.style.perspective=focal+'px';
    // Keep the sunset and one of the tall palms in portrait crops.
    const pos=aspect<.95?'75%':'50%';
    sky.style.backgroundPositionX=trees.style.backgroundPositionX=pos;
  }
  resize();
  function draw(t){
    const rise=ease(.08,1.62,t), approach=ease(.68,2.22,t), entry=ease(1.85,3.24,t);
    const through=ease(2.94,4.25,t), drift=ease(4,5.22,t);
    const portrait=clamp((1.4-aspect)/.9);
    const scale=(1.01+.23*ease(0,1.9,t)),pan=5*ease(0,1.8,t);
    const view='translate3d('+pan+'%,'+pan*.7+'%,0) scale('+scale+')';
    sky.style.transform=trees.style.transform=view;
    trees.style.opacity=1-ease(.71,1.4,t);
    air.style.opacity=ease(1.11,1.9,t);
    air.style.transform='scale('+(1+entry*.18)+')';
    lens.style.visibility=t<.055?'hidden':'visible';
    const turn=(1-approach)*42;
    // Use reciprocal distance for the dolly to avoid a sudden rush just
    // before reaching the glass. Keep the stone and doors independently moving.
    const far=mix(3220,4270,portrait),near=mix(930,1610,portrait);
    const base=1/mix(1/far,1/near,approach);
    const threshold=mix(299,430,portrait);
    let distance=1/mix(1/base,1/threshold,entry);
    distance=mix(distance,mix(65,42,portrait),through)-drift*49;
    let targetX=mix(695,836,approach)-1*entry-24*through+49*drift;
    let targetY=mix(-far*.27,470,rise)+2*entry-6*through+8*drift;
    world.style.transform='translate3d('+(836-targetX)+'px,'+(470-targetY)+'px,'+(focal-distance)+'px) rotateY('+turn+'deg) translate3d(-836px,-470px,0)';
    const opening=ease(2.68,3.8,t);
    reveal.style.opacity=1-ease(2.19,2.86,t);
    panes.forEach(({glass,reflection},i)=>{
      glass.style.transform='translate3d('+((i<2?-1:1)*opening*((i===1||i===2)?246:80))+'px,0,'+(-158+i*.7)+'px)';
      reflection.style.transform='translateX('+(entry*97-108*opening)+'px) scaleX(-1)';
    });
    rail.style.opacity=1-ease(2.84,3.52,t);
    haze.style.opacity=.48*Math.sin(Math.PI*ease(2.05,3.36,t));
    // Narrow the rear projection until the elevation fills the frame.
    room.style.visibility=t<2.09?'hidden':'visible';
    const span=mix(.677,1,ease(2.3,2.97,t));
    room.style.transform='translate3d('+(587*(1-span))+'px,'+(330*(1-span))+'px,-520px) scale('+span+')';
  }
  return {draw,resize};
}
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const tour=buildTour();
const plans=[
  ['Loggia Residence','1 bed · 1.5 baths','1,450–1,850 sq ft','terrace','The living room and bedroom share a sheltered terrace. A walnut kitchen runs along the inner wall, leaving an uninterrupted view from the entrance to the skyline.'],
  ['Corner Residence','2 beds · 2.5 baths','2,100–2,950 sq ft','room','Light enters from two sides of the open kitchen and dining space. Two bedroom suites sit on opposite sides of the plan, each with a private bath.'],
  ['Penthouse','3 beds · 3.5 baths','3,600–4,800 sq ft','city','The top floors open onto a deep terrace above the boulevard. A separate bedroom wing leaves the long west-facing living space open for gatherings at sunset.']
];
plans.forEach(([name,rooms,area,pic,copy],i)=>{
  const card=document.createElement('details');
  const imageUrl={terrace:pictures.terrace,room:pictures.room,city:pictures.city}[pic];
  card.innerHTML='<summary class="plan"><span>/ 0'+(i+1)+'</span><strong>'+name+'</strong><small>'+rooms+'<br>'+area+'</small></summary><div class="description"><img loading="lazy" src="'+imageUrl+'" alt="'+name+'"><div><p>'+copy+'</p><a class="pill" href="#viewing">View this home</a></div></div>';
  card.querySelector('a').addEventListener('click',()=>{$('select').selectedIndex=i+1});
  $('.plans').appendChild(card);
});
const beats=$$('.beat'),hero=$('.hero'),head=$('header'),orb=$('#orb'),steps=$('.steps'),film=$('#top'),strip=$('.strip'),architecture=$('#architecture');
const chapterNames=['The city','The rise','The seam','The loggia','The interior','The invitation'];
const times=[0,1.24,2.03,2.98,4.02,5.01];
steps.innerHTML=chapterNames.slice(1).map((label,i)=>'<button data-go="'+(i+1)+'" aria-label="Go to '+label+'">0'+(i+1)+'</button>').join('');
const words=[];
for(const node of [...$('.manifesto').childNodes]){
  const italic=node.nodeType===1;
  const frag=document.createDocumentFragment();
  for(const word of node.textContent.split(/(\s+)/)){
    if(!word.trim()){frag.append(word);continue}
    const span=document.createElement('span');
    const wrap=italic?document.createElement('em'):span;
    if(italic)span.appendChild(wrap);
    wrap.textContent=word;frag.appendChild(span);words.push(span)
  }
  node.replaceWith(frag)
}
const end=5.43;
let range,travel,height,offset,span,last=0,current=0,desired=0,chapter=-1,raf=0,lastY=0;
const label=$('#sceneName'),clock=$('#time'),track=$('.track'),shade=$('#shade'),stage=$('#camera');
const pad=n=>String(n).padStart(2,'0');
function display(node,amount,dy){
  node.style.visibility=amount>.001?'visible':'hidden';
  node.style.opacity=amount;
  node.style.transform='translate3d(0,'+dy+'px,0)';
  node.inert=amount<.5;
}
function paint(t){
  tour.draw(t);
  const leaving=ease(5.04,end,t);
  stage.style.transform='scale('+(1-leaving*.094)+')';
  shade.style.setProperty('--fade',(16+55*ease(.2,.87,t))+'%');
  const fade=ease(0,.53,t);
  display(hero,1-fade,-90*fade);
  for(let i=0;i<beats.length;i++){
    const edge=[.53,1.58,2.48,3.44,4.49,5.26];
    const enter=ease(edge[i],edge[i]+.32,t),exit=ease(edge[i+1]-.14,edge[i+1]+.11,t);
    display(beats[i],enter*(1-exit),64*(1-enter)-45*exit);
  }
  const index=times.reduce((a,b,i)=>t>=(times[i-1]+b)/2?i:a,0);
  if(index!==chapter){
    chapter=index;
    label.textContent=pad(index)+'  '+chapterNames[index];
    $$('.steps button').forEach((btn,i)=>btn.classList.toggle('active',index===i+1));
    orb.dataset.go=index+1;
    orb.setAttribute('aria-label',index===5?'Continue to project':'Next scene');
  }
  const ticks=Math.floor(t*144);
  clock.textContent='TC 00:00:'+pad(Math.floor(ticks/30))+':'+pad(ticks%30);
  track.style.transform='scaleX('+t/end+')';
  steps.style.visibility=t>.6&&t<5.23?'visible':'hidden';
  steps.style.opacity=ease(.6,1,t)*(1-leaving);
  orb.style.opacity=1-ease(.1,.67,t);
  orb.style.visibility=t>.68?'hidden':'visible';
  $('.overlay').style.opacity=1-leaving;
}
// The same terrace at two times of day. Keep the lights registered to
// the image, independent of the responsive crop and the camera motion.
const finale=$('#sunset'),terrace=$('.terrace-view'),night=$('#night'),glints=$('.sparkles');
const duskTitle=$('.last-light'),sign=$('.signature'),letters=$('.signature svg');
const hand=$('.sun-dial i'),hour=$('#hour'),play=$('#sunset-play');
const fins=Array.from({length:19},()=>{
  const slat=document.createElement('i');
  $('.fins').appendChild(slat);
  return slat;
});
let seed=29;
const random=()=>((seed=seed*16807%2147483647)/2147483647);
function glint(x,y,size){
  const dot=document.createElement('i');
  dot.style.cssText='left:'+100*x/1672+'%;top:'+100*y/941+'%;--size:'+size+'px;--delay:-'+random()*6+'s;--duration:'+(1.4+random()*3.2)+'s';
  glints.appendChild(dot);
}
for(let i=0;i<125;i++)glint(830+840*random(),478+104*random(),.8+1.35*random());
for(let i=0;i<45;i++)glint(1070+570*random(),135+215*random(),.7+1.1*random());

let eveningStart,eveningLength,crop,eveningAt=0,eveningTarget=0;
let galleryAt=0,galleryTarget=0;
let ride=0,playing=false;

function measureEvening(){
  eveningStart=finale.offsetTop;
  eveningLength=Math.max(1,finale.offsetHeight-height);
  crop=Math.max(0,terrace.offsetWidth-viewport.clientWidth);
}
function showEvening(p){
  const dusk=ease(.29,.80,p),reveal=ease(.72,.94,p);
  const glide=ease(0,1,p);
  // The right side of the terrace contains the skyline. Pan into it on phones.
  const x=crop*mix(.08,-.22,glide);
  terrace.style.transform='translate3d(calc(-50% + '+x+'px),-50%,0) scale('+mix(1.14,1,glide)+')';
  night.style.opacity=dusk;
  glints.style.opacity=ease(.52,.84,p);
  glints.style.visibility=p<.5?'hidden':'visible';
  const open=ease(0,.35,p);
  for(let i=0;i<fins.length;i++){
    const wave=(fins.length-1-i)/(fins.length-1);
    const u=ease(wave*.14,wave*.14+.21,p);
    fins[i].style.transform='perspective(950px) rotateY('+mix(44,90,u)+'deg)';
    fins[i].style.opacity=1-ease(.7,1,u);
  }
  duskTitle.style.opacity=1-ease(.06,.27,p);
  duskTitle.style.transform='translateY('+(-open*52)+'px)';
  sign.style.opacity=ease(.71,.79,p);
  sign.style.transform='translateY('+((1-reveal)*42)+'px)';
  letters.style.strokeDasharray='850';
  letters.style.strokeDashoffset=850*(1-reveal);
  letters.style.fillOpacity=ease(.84,.98,p);
  sign.lastElementChild.style.opacity=ease(.88,.98,p);
  const time=Math.round(365+175*dusk);
  hour.textContent=Math.floor(time/60)+':'+pad(time%60)+' PM';
  hand.style.width=100*p+'%';
  const caption=playing?'Pause':p>.985?'Replay sunset':'Play sunset';
  if(play.textContent!==caption)play.textContent=caption;
}

// Use elapsed time for chapter jumps and playback so a touch or wheel
// movement always gives scroll control straight back to the visitor.
function stopRide(){
  if(ride)cancelAnimationFrame(ride);
  ride=0;
  if(playing){playing=false;showEvening(eveningAt)}
}
function moveTo(y,ms,autoplay=false){
  stopRide();
  const from=viewport.scrollTop;
  if(reduced.matches||Math.abs(y-from)<2){viewport.scrollTop=y;return}
  playing=autoplay;
  const start=performance.now();
  function move(now){
    const progress=clamp((now-start)/ms);
    viewport.scrollTop=mix(from,y,autoplay?progress:ease(0,1,progress));
    if(progress<1)ride=requestAnimationFrame(move);
    else stopRide();
  }
  ride=requestAnimationFrame(move);
}
for(const event of ['wheel','touchstart','pointerdown']){
  viewport.addEventListener(event,e=>{
    if(!play.contains(e.target)||event==='wheel')stopRide();
  },{passive:true});
}
document.addEventListener('keydown',e=>{
  if(['ArrowUp','ArrowDown','PageDown','PageUp','Home','End',' ','Escape'].includes(e.key)&&e.target!==play)stopRide();
});
play.onclick=()=>{
  if(playing){stopRide();return}
  if(eveningAt>.985){
    viewport.scrollTop=eveningStart;
    eveningAt=eveningTarget=0;
    showEvening(0);
  }
  const endY=eveningStart+eveningLength;
  const fraction=(endY-viewport.scrollTop)/eveningLength;
  moveTo(endY,Math.max(600,12500*fraction),true);
};

function frame(now){
  const dt=Math.min(64,now-last||16);
  last=now;
  const follow=(value,target,delay)=>{
    const delta=target-value;
    return Math.abs(delta)<.00015?target:value+delta*(1-Math.exp(-dt/delay));
  };
  if(current!==desired){
    current=follow(current,desired,145);
    paint(current);
  }
  if(galleryAt!==galleryTarget){
    galleryAt=follow(galleryAt,galleryTarget,105);
    strip.style.transform='translate3d('+(-travel*galleryAt)+'px,0,0)';
  }
  if(eveningAt!==eveningTarget){
    eveningAt=follow(eveningAt,eveningTarget,135);
    showEvening(eveningAt);
  }
  const moving=current!==desired||galleryAt!==galleryTarget||eveningAt!==eveningTarget;
  raf=moving?requestAnimationFrame(frame):0;
}
const statement=$('.manifesto'),ribbon=$('.ribbon div'),wide=$('.panorama img');
function update(force=false){
  const y=Math.max(0,viewport.scrollTop);
  const down=y>lastY||(y===lastY&&head.classList.contains('away'));
  head.classList.toggle('away',!head.classList.contains('open')&&y>range+height*.09&&down&&!head.matches(':focus-within'));
  head.classList.toggle('solid',y>range+height*.09);
  lastY=y;
  desired=reduced.matches?0:clamp(y/Math.max(1,range))*end;
  galleryTarget=reduced.matches?0:clamp((y-offset)/span);
  eveningTarget=reduced.matches?1:clamp((y-eveningStart)/eveningLength);
  if(force){
    current=desired;paint(current);
    galleryAt=galleryTarget;
    strip.style.transform='translate3d('+(-travel*galleryAt)+'px,0,0)';
    eveningAt=eveningTarget;showEvening(eveningAt);
  }else if(!raf&&(desired!==current||galleryAt!==galleryTarget||eveningAt!==eveningTarget)){
    last=performance.now();
    raf=requestAnimationFrame(frame);
  }
  if(reduced.matches)return;
  const box=statement.getBoundingClientRect();
  if(box.top<height*1.2&&box.bottom>-height*.2){
    const fraction=clamp((height*.86-box.top)/(box.height+height*.35));
    words.forEach((word,i)=>word.classList.toggle('lit',i/words.length<fraction));
  }
  ribbon.style.transform='translate3d('+(-38*clamp((height-ribbon.getBoundingClientRect().top)/height))+'%,0,0)';
  const dy=wide.parentElement.getBoundingClientRect().top;
  wide.style.transform='translate3d(0,'+(-16*clamp(1-dy/(height*1.65)-.39))+'%,0)';
}
function resize(){
  height=$('#stage').clientHeight;
  range=Math.max(0,film.offsetHeight-height);
  travel=Math.max(0,strip.scrollWidth-viewport.clientWidth);
  offset=architecture.offsetTop;
  span=Math.max(1,architecture.offsetHeight-height);
  stopRide();measureEvening();tour.resize();update(true);
  $('.enter').textContent=reduced.matches?'Explore the project':'Scroll to enter';
  $('#skip').hidden=reduced.matches;
}
function jump(n){
  if(n>=times.length||reduced.matches){
    stopRide();
    $('#project').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
    return;
  }
  const dest=range*times[n]/end;
  const screens=Math.abs(dest-viewport.scrollTop)/height;
  moveTo(dest,Math.min(3250,1150+screens*355));
}
$$('[data-go]').forEach(btn=>btn.onclick=()=>jump(+btn.dataset.go));
$('#skip').onclick=()=>jump(6);
function menu(open){
  head.classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',String(open));
}
$('#menu').onclick=()=>menu(!head.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.addEventListener('click',e=>{
  if(!head.contains(e.target))menu(false);
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
  menu(false);a.blur();e.preventDefault();
  stopRide();
  const dest=$(a.hash);
  dest.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
});
head.addEventListener('focusin',()=>head.classList.remove('away'));
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduced.matches){
  let dx=0,dy=0;
  addEventListener('pointermove',e=>{
    if(current>.7||orb.matches(":hover"))return;
    dx=clamp(e.clientX/viewport.clientWidth);dy=clamp(e.clientY/innerHeight);
    orb.style.left=(77+9*(dx-.5))+'%';orb.style.top=(51+6*(dy-.5))+'%';
  });
}
const form=$('form'),dialog=$('dialog'),summary=$('#summary');
const today=new Date();
form.elements.date.min=[today.getFullYear(),pad(today.getMonth()+1),pad(today.getDate())].join('-');
form.onsubmit=e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(form));
  summary.textContent='I’d like to arrange a private viewing at Auvren.\n\n'+data.home+'\nPreferred date — '+data.date+'\n\n'+(data.message.trim()?data.message.trim()+'\n\n':'')+data.name.trim()+'\n'+data.email;
  $('#mail').href='mailto:?subject=Auvren%20viewing%20request&body='+encodeURIComponent(summary.textContent);
  $('#copy').textContent='Copy request';
  dialog.showModal()
};
$('#close').onclick=()=>dialog.close();
$('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(summary.textContent);
    $('#copy').textContent='Copied';
  }catch{
    const selection=getSelection();selection.selectAllChildren(summary);
    $('#copy').textContent=document.execCommand('copy')?'Copied':'Select and copy';
  }
};
viewport.addEventListener('scroll',()=>update(),{passive:true});
addEventListener('resize',resize);
reduced.addEventListener('change',resize);
addEventListener('load',resize);
// Opening a residence changes the page height without resizing the window.
new ResizeObserver(measureEvening).observe($('main'));
resize();
})();
