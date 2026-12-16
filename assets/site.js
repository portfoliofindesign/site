/* site.js — v13. One script for home + 5 cases (loaded at the end of <body>, no modules, works on file://).
   Blocks: theme + RU/EN · lightbox · pins↔legend · header hide/show · TOC + reading progress · M1 entry ·
   M2 section build · M3 cursor pill · M4 cover zoom · poster→webp · .cv-code typing · .cv-live (options) ·
   .tabs · prototype popup (+ iframe[data-src], 390 poster) · WebGL sky (home).
   Contract kept: .hps/.hpx/.hpbg, Esc, postMessage('hp-esc'), html.hp-lock, data-r, rotate landscape stages (data-r < 1) on portrait < 700; portrait stages never rotate. */
(()=>{
const root=document.documentElement, $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const still=()=>RM.matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const onScreen=(el,m=0)=>{const r=el.getBoundingClientRect();return r.bottom>-m&&r.top<innerHeight+m};

/* ---------- theme + language (RU/EN switch on home only; any element with data-en is translated) ---------- */
const setLang=l=>{root.lang=l;$$('[data-en]').forEach(el=>{if(el.dataset.ru===undefined)el.dataset.ru=el.innerHTML;el.innerHTML=l==='en'?el.dataset.en:el.dataset.ru;});
  $$('[data-en-aria]').forEach(el=>{if(el.dataset.ruAria===undefined)el.dataset.ruAria=el.getAttribute('aria-label')||'';el.setAttribute('aria-label',l==='en'?el.dataset.enAria:el.dataset.ruAria)});
  if(document.body.dataset.titleEn){if(!document.body.dataset.titleRu)document.body.dataset.titleRu=document.title;document.title=l==='en'?document.body.dataset.titleEn:document.body.dataset.titleRu}
  $$('[data-href-en]').forEach(el=>{if(el.dataset.hrefRu===undefined)el.dataset.hrefRu=el.getAttribute('href');el.setAttribute('href',l==='en'?el.dataset.hrefEn:el.dataset.hrefRu)}); // r20j: resume PDF per language
  $$('.lang').forEach(b=>b.dataset.on=l);try{localStorage.setItem('lang',l)}catch(e){}
  /* r20h: the address carries the language (?lang=en), so a copied link opens in the same language */
  try{const u=new URL(location.href);if(l==='en')u.searchParams.set('lang','en');else u.searchParams.delete('lang');if(u.href!==location.href)history.replaceState(history.state,'',u.href)}catch(e){}};
$$('.lang').forEach(b=>b.addEventListener('click',()=>setLang(root.lang==='en'?'ru':'en')));
// EN exists only where the switch is (home). Case pages are RU only: no switch, the stored choice is neither applied nor overwritten,
// so a visitor who picked EN on home gets EN back on home after a case.
if(root.lang==='en'&&$('.lang'))setLang('en');else{root.lang='ru';$$('.lang').forEach(b=>b.dataset.on='ru');}
$$('.theme').forEach(b=>{b.setAttribute('aria-pressed',String(root.dataset.theme==='light'));b.addEventListener('click',()=>{const t=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=t;$$('.theme').forEach(x=>x.setAttribute('aria-pressed',String(t==='light')));try{localStorage.setItem('theme',t)}catch(e){}})});

/* ---------- lightbox: real screens only; ← → inside one group ---------- */
{
  const lb=document.createElement('dialog');lb.className='lb';lb.setAttribute('aria-label','Просмотр кадра');
  lb.innerHTML='<button type="button" class="x" aria-label="Закрыть">×</button><button type="button" class="nv p" aria-label="Предыдущий кадр">←</button><button type="button" class="nv n" aria-label="Следующий кадр">→</button><p></p>';
  document.body.appendChild(lb);
  let img=null;const cap=$('p',lb),prev=$('.nv.p',lb),next=$('.nv.n',lb);
  const SEL='main figure img,.plate img,.anno img';
  const ok=im=>im&&!im.closest('.cv,.live,.hp,.oba,a,.meme,.hpw,.cw,.sgv,.cst')&&!im.classList.contains('hp-poster');
  let group=[],i=0;
  const capOf=im=>{const f=im.closest('figure');const fc=f&&f.querySelector(':scope>figcaption');return (fc&&fc.textContent.trim())||im.alt||''};
  const show=k=>{i=(k+group.length)%group.length;const im=group[i];
    if(!img){img=document.createElement('img');lb.insertBefore(img,cap);}   // no <img> in the DOM until the first open: nothing to request
    img.src=im.dataset.full||im.currentSrc||im.src;img.alt=im.alt;cap.textContent=capOf(im);
    prev.hidden=next.hidden=group.length<2;};
  document.addEventListener('click',e=>{const im=e.target.closest('img');if(!im||!im.matches(SEL)||!ok(im))return;
    const g=im.closest('.gallery,.pair,.row,.cmp,.cmp-m');group=g?$$('img',g).filter(x=>x.matches(SEL)&&ok(x)):[im];if(!group.length)group=[im];
    show(group.indexOf(im));lb.showModal();});
  $('.x',lb).addEventListener('click',()=>lb.close());prev.addEventListener('click',()=>show(i-1));next.addEventListener('click',()=>show(i+1));
  lb.addEventListener('click',e=>{if(e.target===lb)lb.close();});
  lb.addEventListener('keydown',e=>{if(group.length<2)return;if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);});
}

/* ---------- legend item ↔ pin (the .legend follows the figure that holds the pins) ---------- */
$$('.legend').forEach(lg=>{const host=lg.previousElementSibling;const pins=host?$$('.pin',host):[];
  [...lg.children].forEach((li,k)=>{const p=pins[k];if(!p)return;const on=v=>{p.classList.toggle('hot',v);li.classList.toggle('hot',v);};
    li.addEventListener('mouseenter',()=>on(true));li.addEventListener('mouseleave',()=>on(false));
    p.addEventListener('mouseenter',()=>on(true));p.addEventListener('mouseleave',()=>on(false));});});

/* home: header «Написать» shows once the hero Telegram button has left the viewport */
{const tg=document.querySelector('.hdr-tg'),src=document.querySelector('.h-tg-pri'),h=document.querySelector('header.hdr');
 if(tg&&src&&h&&'IntersectionObserver' in window){new IntersectionObserver(([e])=>{const on=!e.isIntersecting&&e.boundingClientRect.top<0;
   h.classList.toggle('tg',on);tg.toggleAttribute('aria-hidden',!on);on?tg.removeAttribute('tabindex'):tg.setAttribute('tabindex','-1');}).observe(src);}}
/* ---------- header hide/show (M5) + reading progress (< 600) ---------- */
const hdr=$('header.hdr'),prog=$('.progress');
if(hdr){let tick=false;
  /* all pages: header stays in flow until 100 px, then fixes with a slide-in and never hides on scroll (handoff 2026-12) */
  const syncHdr=(anim)=>{const y=scrollY,top=y<100;
    if(!document.documentElement.classList.contains('hp-lock')){
      /* header hidden for the whole time a tab strip can be pinned (box top above the viewport → box bottom one header height past it, so the header never slides over a strip being pushed out); was bottom>35vh, so the header came back over a strip still pinned / being pushed out */
      const inTabs=[...document.querySelectorAll('.ctabs')].some(c=>{const r=c.getBoundingClientRect();return r.top<=0&&r.bottom>-hdr.offsetHeight;});
      hdr.classList.toggle('hide',inTabs);}
    hdr.classList.toggle('top',top);
    hdr.classList.toggle('fix',!top&&anim);
    if(prog&&getComputedStyle(prog).display!=='none'){const h=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${h>0?Math.min(1,y/h):0})`;}};
  const upd=()=>{tick=false;syncHdr(true);};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
  hdr.addEventListener('focusin',()=>hdr.classList.remove('hide'));syncHdr(false);}

/* ---------- .live.ins.story: outline item of the playing story frame gets .on (reads cmpstory classes, never writes into the insert) ---------- */
$$('.live.story').forEach(box=>{const items=$$('.story-o li',box);if(!items.length)return;let t=0;
  const sync=()=>{t=0;const f=$('.cst-f.on',box);const m=f&&/cst-f(\d)/.exec(f.className);const k=m?+m[1]-1:-1;items.forEach((li,j)=>li.classList.toggle('on',j===k));};
  new MutationObserver(()=>{if(!t)t=requestAnimationFrame(sync)}).observe(box,{subtree:true,attributes:true,attributeFilter:['class']});});

/* ---------- TOC from section[data-toc]; hides while a .bleed block crosses its band ---------- */
const toc=$('nav.toc');
if(toc){const secs=$$('section[data-toc]');const ol=document.createElement('ol');
  secs.forEach((s,k)=>{if(!s.id)s.id='s'+(k+1);const li=document.createElement('li');const a=document.createElement('a');a.href='#'+s.id;a.textContent=s.dataset.toc;li.appendChild(a);ol.appendChild(li);});
  toc.appendChild(ol);const links=$$('a',ol);
  const setOn=id=>links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id));
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)setOn(e.target.id)})},{rootMargin:'-26% 0px -66% 0px'});
  secs.forEach(s=>io.observe(s));
  const bleeds=$$('.bleed');const hit=new Set();
  if(bleeds.length){const bo=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?hit.add(e.target):hit.delete(e.target));toc.classList.toggle('off',hit.size>0)},{rootMargin:'-100px 0px -40% 0px'});bleeds.forEach(b=>bo.observe(b));}
  /* end of the case: the sticky TOC would ride up under the header together with the end of .case-body — fade it out before that */
  const body=toc.parentElement;let tk=0;
  const endChk=()=>{tk=0;const top=parseFloat(getComputedStyle(toc).top)||120;toc.classList.toggle('end',body.getBoundingClientRect().bottom<top+toc.offsetHeight+48);};
  addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(endChk)},{passive:true});addEventListener('resize',endChk);endChk();
}

/* ---------- M1 entry (after fonts, ≤300 ms wait) ---------- */
const m1=$$('.m1');
if(m1.length){let done=false;const go=()=>{if(done)return;done=true;let d=0;m1.forEach(el=>{const cv=el.classList.contains('cvx');el.style.setProperty('--d',(cv?Math.max(d,240):d)+'ms');if(!cv)d+=80;});
  requestAnimationFrame(()=>requestAnimationFrame(()=>m1.forEach(el=>el.classList.add('in'))));};
  if(still())m1.forEach(el=>el.classList.add('in'));else{(document.fonts&&document.fonts.ready||Promise.resolve()).then(go);setTimeout(go,300);}}

/* ---------- M2 section build: direct children of sections, only those below the fold at load ---------- */
if('IntersectionObserver' in window&&!still()){
  const units=[];
  $$('main section').forEach(sec=>{if(sec.closest('.intro'))return;const kids=[...sec.children].flatMap(k=>k.id==='co-set'?[...k.children]:[k]).filter(k=>!k.classList.contains('m1')&&k.getClientRects().length);
    kids.slice(0,6).forEach((k,j)=>{if(k.getBoundingClientRect().top<innerHeight*.95)return;k.classList.add('m2');if(k.matches('.live,.live *,iframe')||k.querySelector('iframe,.cw,.sgv,.cst,.oba'))k.classList.add('lv');k.style.setProperty('--d',(j*60)+'ms');units.push(k);});
    if(kids.length>6)kids.slice(6).forEach(k=>{if(k.getBoundingClientRect().top<innerHeight*.95)return;k.classList.add('m2');units.push(k);k.style.setProperty('--d','300ms')});});
  $$('.cases>.case,.next').forEach(k=>{if(k.getBoundingClientRect().top<innerHeight*.95||k.classList.contains('m1'))return;k.classList.add('m2');units.push(k);});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -8% 0px'});
  units.forEach(u=>io.observe(u));
  // safety: anything already scrolled past is shown
  const safe=()=>units.forEach(u=>{if(!u.classList.contains('in')&&u.getBoundingClientRect().top<innerHeight)u.classList.add('in')});
  setTimeout(safe,3000);addEventListener('scroll',()=>{clearTimeout(safe.t);safe.t=setTimeout(safe,400)},{passive:true});
  addEventListener('hashchange',()=>setTimeout(safe,50));
}

/* ---------- M3 cursor pill on covers (fine pointers) / static chip (touch, reduced motion) ---------- */
$$('a.case .cv, a.next .cv').forEach(cv=>{const pill=document.createElement('span');pill.className='cv-pill';pill.setAttribute('aria-hidden','true');
  const en=root.lang==='en';const t=cv.closest('.next')?(cv.closest('.next').dataset.pill||'Следующий кейс →'):'Открыть кейс →';
  if(!cv.closest('.next')&&document.body.classList.contains('p-index')){pill.classList.add('cv-pill-i');const lbl=document.createElement('span');lbl.textContent='Открыть кейс';lbl.dataset.en='Open case';if(en){lbl.dataset.ru=lbl.textContent;lbl.textContent=lbl.dataset.en;}
    pill.appendChild(lbl);pill.insertAdjacentHTML('beforeend','<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');cv.appendChild(pill);}
  else{pill.textContent=t;if(!cv.closest('.next'))pill.dataset.en='Open case →';cv.appendChild(pill);if(en&&pill.dataset.en){pill.dataset.ru=t;pill.textContent=pill.dataset.en}}
  if(!fine||still()){pill.classList.add('static');return;}
  let x=0,y=0,tx=0,ty=0,raf=0,inside=false;
  const loop=()=>{x+=(tx-x)*.22;y+=(ty-y)*.22;pill.style.transform=`translate(${x}px,${y}px)`;raf=(inside||Math.abs(tx-x)+Math.abs(ty-y)>.5)?requestAnimationFrame(loop):0;};
  const pos=e=>{const r=cv.getBoundingClientRect();const w=pill.offsetWidth,h=pill.offsetHeight;tx=Math.min(e.clientX-r.left+18,r.width-w-8);ty=Math.min(e.clientY-r.top+18,r.height-h-8);};
  cv.addEventListener('pointerenter',e=>{inside=true;pos(e);x=tx;y=ty;pill.style.transform=`translate(${x}px,${y}px)`;pill.classList.add('on');if(!raf)raf=requestAnimationFrame(loop);});
  cv.addEventListener('pointermove',e=>{pos(e);if(!raf)raf=requestAnimationFrame(loop);});
  cv.addEventListener('pointerleave',()=>{inside=false;pill.classList.remove('on');});
});

/* ---------- M4 cover zoom on scroll (rAF, only while the cover is on screen) ---------- */
{const covers=$$('.cv');const vis=new Set();let raf=0;
  const frame=()=>{raf=0;if(still())return;vis.forEach(cv=>{const r=cv.getBoundingClientRect();const p=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));
    const sc=$('.cv-scene',cv);if(sc)sc.style.transform=`translateY(${(-2*p).toFixed(3)}%) scale(${(1+.05*p).toFixed(4)})`;
    $$('.cv-sat,.cv-code',cv).forEach(s=>s.style.transform=`translateY(${(-12*p).toFixed(1)}px)`);});};
  const req=()=>{if(!raf&&vis.size)raf=requestAnimationFrame(frame)};
  if(covers.length&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){vis.add(e.target);e.target.classList.add('zm')}else{vis.delete(e.target);e.target.classList.remove('zm')}req();}));
    covers.forEach(c=>io.observe(c));addEventListener('scroll',req,{passive:true});addEventListener('resize',req);}
}

/* ---------- animated webp: poster first, webp near the viewport, poster again when far ---------- */
{const anims=$$('img[data-anim]');
  if(anims.length&&!still()&&'IntersectionObserver' in window){
    anims.forEach(im=>{im.dataset.poster=im.getAttribute('src');});
    const near=new IntersectionObserver(es=>es.forEach(e=>{const im=e.target;if(e.isIntersecting&&im.getAttribute('src')!==im.dataset.anim)im.src=im.dataset.anim;}),{rootMargin:'200px',threshold:.25});
    const far=new IntersectionObserver(es=>es.forEach(e=>{const im=e.target;if(!e.isIntersecting&&im.getAttribute('src')!==im.dataset.poster)im.src=im.dataset.poster;}),{rootMargin:'200% 0px'});
    anims.forEach(im=>{near.observe(im);far.observe(im);});
  }}

/* ---------- .cv-code (scripts cover): type 3 lines once at ≥50% visibility ---------- */
$$('.cv-code').forEach(box=>{const lines=$$('.ln',box);const txt=lines.map(l=>l.dataset.t||l.textContent);
  const car=document.createElement('span');car.className='car';
  if(still()||!('IntersectionObserver' in window)){lines.forEach((l,k)=>l.textContent=txt[k]);lines[lines.length-1].appendChild(car);return;}
  lines.forEach(l=>l.textContent='');lines[0].appendChild(car);
  const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();let li=0,ci=0;
    const step=()=>{if(li>=lines.length)return;ci++;lines[li].textContent=txt[li].slice(0,ci);lines[li].appendChild(car);
      if(ci>=txt[li].length){li++;ci=0;if(li<lines.length){setTimeout(step,220);return;}lines[lines.length-1].appendChild(car);return;}
      setTimeout(step,28);};step();},{threshold:.5});io.observe(box);});

/* ---------- .cv-live (options cover): crosshair sweep only while in view and tab visible ---------- */
{const lives=$$('.cv-live');
  if(lives.length&&!still()&&'IntersectionObserver' in window){lives.forEach(l=>{let t0=performance.now(),raf=0,on=false;const A=+(l.dataset.amp||(innerWidth<600?4:7));
    const f=now=>{const T=8000,ph=((now-t0)%(2*T))/T;let u=ph<1?ph:2-ph;u=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;l.style.transform=`translateX(${(-A+2*A*u).toFixed(2)}%)`;raf=on?requestAnimationFrame(f):0;};
    const set=v=>{on=v&&document.visibilityState==='visible';if(on&&!raf)raf=requestAnimationFrame(f);};
    new IntersectionObserver(es=>set(es[0].isIntersecting)).observe(l);document.addEventListener('visibilitychange',()=>set(onScreen(l)));});}
}

/* ---------- tabs ---------- */
$$('.tabs').forEach(tb=>{const tabs=$$('[role=tab]',tb);const sel=k=>{tabs.forEach((t,j)=>{const on=j===k;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;const p=document.getElementById(t.getAttribute('aria-controls'));if(p)p.hidden=!on;});};
  tabs.forEach((t,k)=>{t.addEventListener('click',()=>sel(k));t.addEventListener('keydown',e=>{let n=null;if(e.key==='ArrowRight')n=(k+1)%tabs.length;if(e.key==='ArrowLeft')n=(k-1+tabs.length)%tabs.length;if(e.key==='Home')n=0;if(e.key==='End')n=tabs.length-1;if(n!==null){e.preventDefault();sel(n);tabs[n].focus();}});});
  const cur=tabs.findIndex(t=>t.getAttribute('aria-selected')==='true');sel(cur<0?0:cur);});

/* ---------- prototype popup (every .hps on the page) ---------- */
const wide=matchMedia('(min-width:600px)');
const loadFrame=box=>{const f=$('iframe',box);if(f&&!f.getAttribute('src')&&f.dataset.src)f.src=f.dataset.src;};
$$('.hps').forEach(box=>{const btn=$('.hpx',box),bg=$('.hpbg',box);if(!btn||!bg)return;
  const auto=box.dataset.r==='auto';let ah=0; /* data-r=auto: the iframe posts {hpds:h}; inline height follows it, the popup takes up to 90% of the screen */
  const fit=()=>{const W=innerWidth,H=innerHeight;if(auto){const w=Math.round(Math.min(W*.94,1440));box.style.setProperty('--pw',w+'px');box.style.setProperty('--ph',Math.round(Math.min(H*.9,ah||H*.9))+'px');box.style.setProperty('--pr','0deg');return}
    const r=+(box.dataset.r||816/1440),turn=r<1&&W<700&&H>W&&!box.hasAttribute('data-norot'); /* audit 2026-12-13: never rotate the stage; on a narrow portrait screen a landscape stage stays upright and asks to turn the phone, the resize listener refits it full-screen in landscape */
    const ph=H<520&&W>H; /* phone landscape: use almost the whole screen, the close button sits in the free corner */
    const w=ph?Math.min(W-112,(H*.96)/r):r>1&&W<700?Math.min(W*.94,(H-152)/r):Math.min(W*.94,(H*.86)/r); /* phone stages on phones: keep 76px top/bottom so the close button never sits on the frame */box.classList.toggle('hp-turn',turn);box.classList.toggle('hp-ph',ph);
    box.style.setProperty('--pw',Math.round(w)+'px');box.style.setProperty('--ph',Math.round(w*r)+'px');box.style.setProperty('--pr','0deg')};
  const open=()=>{loadFrame(box);let a=box;while(a=a.parentElement)if(a.classList.contains('m2'))a.classList.add('in');fit();box.classList.add('open');root.classList.add('hp-lock');btn.setAttribute('aria-label','Закрыть прототип');addEventListener('resize',fit)};
  const close=()=>{box.classList.remove('open','hp-turn','hp-ph');root.classList.remove('hp-lock');btn.setAttribute('aria-label','Открыть прототип на весь экран');removeEventListener('resize',fit);btn.focus({preventScroll:true})};
  btn.addEventListener('click',()=>box.classList.contains('open')?close():open());
  bg.addEventListener('click',close);
  const ob=$('.hp-open',box);if(ob)ob.addEventListener('click',open);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open'))close()});
  addEventListener('message',e=>{if(e.data==='hp-esc'&&box.classList.contains('open'))close()});
  if(auto){const fr=$('iframe',box);addEventListener('message',e=>{const h=e.data&&+e.data.hpds;if(!fr||e.source!==fr.contentWindow||!(h>0))return;ah=Math.ceil(h);if(box.classList.contains('open'))fit();else if(wide.matches){box.style.aspectRatio='auto';box.style.height=ah+'px'}else{box.style.aspectRatio='16/9';box.style.height=''}})}
  const lazy=()=>{if(wide.matches)loadFrame(box)};lazy();wide.addEventListener('change',lazy);
});

/* ---------- open a page prototype from elsewhere (e.g. the case cover): [data-proto-open="#section"] ---------- */
$$('[data-proto-open]').forEach(el=>el.addEventListener('click',e=>{const box=$(el.dataset.protoOpen+' .hps');if(!box||box.classList.contains('open'))return;
  e.stopPropagation();const b=$('.hpx',box);if(b)b.click();}));

const cv=$('.sky canvas.gl');
if(cv){
  const g=cv.getContext('webgl',{antialias:false,alpha:false,premultipliedAlpha:false});
  if(g){
    const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
    const fs=`precision highp float;
uniform vec2 r;uniform float t;uniform vec2 mu;uniform float lt;uniform vec3 lbg;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float wave(float x,float T){return .14+.036*sin(x*2.2+T)+.024*sin(x*3.9-T*1.25+1.7)+.012*sin(x*6.3-T*.7+.4);}
float box(vec2 q,vec2 c,vec2 hs){vec2 d=abs(q-c)-hs;return length(max(d,0.))+min(max(d.x,d.y),0.);}
void main(){
 vec2 p=(gl_FragCoord.xy-vec2(.5*r.x,r.y))/r.y;p.y=-p.y;
 vec2 m=mu*(1.-.5*lt);
 float nar=smoothstep(1.,.45,r.x/r.y);
 float T=t*.45;
 vec2 s=vec2(p.x*mix(1.,2.3,nar),p.y+.03*nar);
 float x=s.x;
 float cw=mix(.046,.06,nar),sh=t*.02,px=1.2/r.y*mix(1.,2.3,nar);
 float xs=x+sh,id0=floor(xs/cw),d=1e3;
 vec3 upc=vec3(.36,.64,.98),dnc=vec3(.12,.28,.82),ec=vec3(0.),G=vec3(0.);float ei=0.;
 for(int k=-4;k<=4;k++){
  float id=id0+float(k),cx=(id+.5)*cw-sh;
  float v0=.010+.034*pow(h(vec2(id-1.,11.)),2.),v1=.010+.034*pow(h(vec2(id,11.)),2.);
  float o=wave(cx-cw,T)+(h(vec2(id-1.,7.))-.5)*2.*v0,c=wave(cx,T)+(h(vec2(id,7.))-.5)*2.*v1;
  float mid=(o+c)*.5,hb=max(abs(c-o)*.5,.0018);float top=mid-hb,bot=mid+hb;
  float hi=top-.002-pow(h(vec2(id,3.)),2.)*.030,lo=bot+.002+pow(h(vec2(id,5.)),2.)*.030;
  float dB=box(s,vec2(cx,mid),vec2(cw*.27,hb));
  float dW=box(s,vec2(cx,(hi+lo)*.5),vec2(max(cw*.032,px*.6),(lo-hi)*.5));
  float up=step(c,o);
  float I=mix(.50,.92,up)*(.65+.55*smoothstep(.002,.03,hb))*(.88+mix(.12,.035,lt)*sin(t*.85+id*1.7));
  vec3 C=mix(dnc,upc,up);
  float dm=min(dB,dW),dk=max(dm,0.),db=max(dB,0.);
  float g1=1./(1.+pow(dk/.0055,2.));
  float g2=pow(1./(1.+pow(db/.036,2.)),1.6);
  G+=C*I*(g1*.22+g2*.065*mix(1.,.4,lt)*(hb/.012+.35));
  if(dm<d){d=dm;ec=C;ei=I;}
 }
 float shape=1.-smoothstep(-px*1.0,px*2.2,d);
 float rim=shape*exp(-abs(d)/(px*3.2));
 float fadeY=exp(-pow(max(s.y-.04,0.)/.28,2.))*smoothstep(.56,.09,s.y);
 float fadeX=smoothstep(1.1,.28,abs(x));
 float vis=smoothstep(-.01,.06,s.y)*fadeY*fadeX;
 float yb=.26+.045*sin(x*1.8+T*.6)+.025*sin(x*3.4-T*.8+1.4);
 float lobe=.55+mix(.45,.28,lt)*sin(x*2.2-T*.3+1.1+m.x*.35);
 float band=exp(-pow(max(s.y+.01,0.)/yb,2.)*2.2)*lobe;
 vec2 ap=vec2((x-m.x*.12)*.75,(s.y-.14)*1.9);
 float aura=exp(-dot(ap,ap)*1.8)*(.85+mix(.15,.04,lt)*sin(T*.5));
 vec2 or=vec2(.34+m.x*.04,-.11);
 float aim=atan(m.x*.65-or.x,max(m.y*.5+.18-or.y,.2));
 float ang=mix(-.46,aim,mix(.35,.15,lt))+mix(.04,.015,lt)*sin(T*.6);
 vec2 dir=vec2(sin(ang),cos(ang)),nrm=vec2(dir.y,-dir.x);
 vec2 q=s-or;float al=dot(q,dir),ac=dot(q,nrm);
 float wd=(.05+max(al,0.)*mix(.30,.22,nar))*(1.+mix(.14,.035,lt)*sin(al*8.-T*2.)+mix(.06,.015,lt)*sin(al*15.+T));
 float beam=exp(-pow(ac/wd,2.))*smoothstep(-.06,.08,al)*exp(-max(al,0.)*1.25);
 vec2 cq=q-dir*.09;float core=exp(-dot(cq,cq)*30.);
 vec3 base=vec3(.039,.039,.043),mid=vec3(.05,.11,.36),cob=vec3(.10,.26,.78),ind=vec3(.22,.16,.72),ice=vec3(.66,.84,1.),cy=vec3(.10,.42,.82);
 float hue=.5+mix(.5,.2,lt)*sin(x*1.2+T*.5-m.x*.4);
 vec3 bc=mix(mix(ind,cob,hue),cy,.22+mix(.18,.06,lt)*sin(T*.35-x));
 float lit=clamp(.25+.65*band+.45*beam+.25*aura,0.,1.)*mix(.55,1.,smoothstep(-.45,.35,x));
 vec3 L=(ec*ei*(shape*.48+rim*.22)+G)*vis*lit*mix(.80,.48,nar);
 L+=mix(mid,bc,.65)*band*.42*fadeY;
 L+=mix(cob,cy,.35)*aura*mix(.20,.12,lt)*exp(-pow(max(s.y-.02,0.)/.36,2.));
 L+=(mix(cob,ice,.5)*beam*mix(.52,.22,lt)+ice*core*mix(.38,.04,lt))*exp(-pow(max(s.y-.02,0.)/.42,2.));
 L*=(1.-.38*exp(-pow(max(s.y+.02,0.)/.06,2.)));
 vec3 tm=clamp((L*(2.51*L+.03))/(L*(2.43*L+.59)+.14),0.,1.);
 vec3 col=base+tm*(1.-base);
 col*=mix(1.,.88,nar);
 vec3 lb=lbg;vec3 lw=vec3(.2126,.7152,.0722);
 float wy=clamp(dot(tm,lw)*1.7,0.,1.);
 vec3 lcol=mix(lb,vec3(.78,.875,.98),smoothstep(0.,1.,wy)*.9);
 lcol=mix(lcol,vec3(.985,.99,1.),clamp(core*.5,0.,1.)*(1.-nar));
 float u=smoothstep(.12,.36,ec.r);vec3 cc=mix(vec3(.18,.47,.84),vec3(.03,.35,.76),u);
 float ck=clamp(ei*(shape*.95+rim*.25)*vis*lit*mix(1.6,1.1,nar),0.,1.);
 float gk=clamp(dot(G,lw)*vis*lit*2.,0.,1.);
 lcol=mix(lcol,mix(lb,cc,.45),gk*.35);
 lcol=mix(lcol,cc,ck*.9);col=mix(col,lcol,lt);
 col+=(h(gl_FragCoord.xy+fract(t))-.5)*(3./255.);
 gl_FragColor=vec4(col,1.);
}`;
    const sh=(ty,src)=>{const o=g.createShader(ty);g.shaderSource(o,src);g.compileShader(o);return o;};
    const pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,vs));g.attachShader(pr,sh(g.FRAGMENT_SHADER,fs));g.linkProgram(pr);
    if(g.getProgramParameter(pr,g.LINK_STATUS)){
      g.useProgram(pr);
      const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
      const la=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(la);g.vertexAttribPointer(la,2,g.FLOAT,false,0,0);
      const ub=g.getUniformLocation(pr,'lbg'),ul=g.getUniformLocation(pr,'lt'),ur=g.getUniformLocation(pr,'r'),ut=g.getUniformLocation(pr,'t'),um=g.getUniformLocation(pr,'mu');
      let mx=0,my=.35,tx=0,ty=.35,vis=true,raf=0,tt=40,tp=performance.now();
      const isL=()=>root.dataset.theme==='light'?1:0;let lv=isL(),lto=lv,lfr=lv,ls=-1;// lt: 0 dark .. 1 light, eased 420ms on toggle
      const size=()=>{const s=Math.min(devicePixelRatio||1,1.5)*.9;cv.width=Math.max(2,cv.clientWidth*s|0);cv.height=Math.max(2,cv.clientHeight*s|0);g.viewport(0,0,cv.width,cv.height);};
      const draw=now=>{const live=vis&&document.visibilityState==='visible',dt=Math.min(Math.max(now-tp,0),100)/1000;tp=now;
        const to=isL();if(to!==lto){lto=to;lfr=lv;ls=(still()||!live)?-1:now;if(ls<0)lv=to;}
        if(ls>=0){const k=Math.min((now-ls)/420,1);lv=lfr+(lto-lfr)*(1-Math.pow(1-k,3));if(k>=1)ls=-1;}
        tt+=dt*(1-.25*lv);const f=.06-.03*lv;mx+=(tx-mx)*f;my+=(ty-my)*f;
        g.uniform2f(ur,cv.width,cv.height);g.uniform1f(ut,tt);g.uniform2f(um,mx,my);g.uniform1f(ul,lv);g.drawArrays(g.TRIANGLES,0,3);
        raf=(live&&(!still()||ls>=0))?requestAnimationFrame(draw):0;};
      size();addEventListener('resize',()=>{size();if(!raf)draw(performance.now());});
      addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight;},{passive:true});
      new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(draw);}).observe(cv);
      document.addEventListener('visibilitychange',()=>{if(!raf)raf=requestAnimationFrame(draw)});
      const bgc=()=>{const c=getComputedStyle(root).getPropertyValue('--bg').trim().match(/^#([0-9a-f]{6})$/i);const n=c?parseInt(c[1],16):0xF4F4F5;g.uniform3f(ub,(n>>16&255)/255,(n>>8&255)/255,(n&255)/255);};
      new MutationObserver(()=>{bgc();if(!raf)raf=requestAnimationFrame(draw)}).observe(root,{attributes:true,attributeFilter:['data-theme']});
      RM.addEventListener&&RM.addEventListener('change',()=>{if(!raf)raf=requestAnimationFrame(draw)});
      cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);raf=0;cv.classList.remove('on');});
      bgc();cv.classList.add('on');draw(performance.now());
    }
  }
}

/* r19 sphere tabs (home): filter #co-set>.co by html[data-sph]; underline slides (transform only); content fades out 120 / in 220,
   tab bar stays put on screen; arrows/Home/End roving focus, activation on focus; #fintech… hash via replaceState; sessionStorage */
{const bar=$('.sph');if(bar){
  const tabs=$$('.sph-t',bar),ind=$('.sph-bar',bar),set=$('#co-set'),K=tabs.map(t=>t.dataset.sph);
  const G={'co-finam':'fintech','co-armbrok':'fintech','co-mymental':'ai','co-floya':'market','co-samolet':'realty'};
  let timer=0;
  const place=()=>{const t=tabs.find(x=>x.getAttribute('aria-selected')==='true');if(!t)return;ind.style.setProperty('--bx',t.offsetLeft+'px');ind.style.setProperty('--bwp',t.offsetWidth+'px')};
  const mark=k=>tabs.forEach(t=>{const on=t.dataset.sph===k;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;if(on)set.setAttribute('aria-labelledby',t.id)});
  const reveal=()=>$$('.m2:not(.in)',set).forEach(u=>{if(u.getBoundingClientRect().top<innerHeight)u.classList.add('in')});
  const apply=k=>{const y0=bar.getBoundingClientRect().top;root.dataset.sph=k;const d=bar.getBoundingClientRect().top-y0;if(Math.abs(d)>1)scrollBy({top:d,behavior:'instant'});reveal()};
  const go=(k,{instant=false,user=true}={})=>{if(!K.includes(k))return;const same=root.dataset.sph===k;mark(k);place();
    if(user){try{sessionStorage.setItem('sph',k)}catch(e){}history.replaceState(null,'','#'+k)}
    if(same)return;clearTimeout(timer);set.getAnimations().forEach(a=>a.cancel());
    if(instant||!set.animate){apply(k);return}
    if(still()){apply(k);set.animate([{opacity:0},{opacity:1}],{duration:160,easing:'cubic-bezier(.22,1,.36,1)'});return}
    set.animate([{opacity:1},{opacity:0}],{duration:120,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
    timer=setTimeout(()=>{set.getAnimations().forEach(a=>a.cancel());apply(k);set.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:220,easing:'cubic-bezier(.22,1,.36,1)'})},120)};
  mark(root.dataset.sph||'fintech');
  tabs.forEach((t,i)=>{
    t.addEventListener('click',e=>go(t.dataset.sph,{instant:e.detail===0}));
    t.addEventListener('keydown',e=>{let j=null;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;
      if(j===null)return;e.preventDefault();const n=tabs[j];n.focus();bar.scrollTo({left:Math.max(0,n.offsetLeft-20),behavior:still()?'auto':'smooth'});go(n.dataset.sph,{instant:true})});
  });
  addEventListener('hashchange',()=>{const h=location.hash.slice(1),k=K.includes(h)?h:G[h];if(k)go(k,{instant:true,user:false})});
  if('ResizeObserver' in window){const ro=new ResizeObserver(place);tabs.forEach(t=>ro.observe(t))}
  addEventListener('resize',place);place();
  (document.fonts&&document.fonts.ready||Promise.resolve()).then(()=>{place();requestAnimationFrame(()=>bar.classList.add('ready'))});
  const sel=tabs.find(t=>t.tabIndex===0);if(sel&&sel.offsetLeft+sel.offsetWidth>bar.clientWidth)bar.scrollLeft=sel.offsetLeft-20;
  /* r19b floating pill: shown while the bar is above the viewport and the cases are still on screen */
  const fl=document.createElement('div');fl.className='sph-fl';fl.setAttribute('role','group');fl.setAttribute('aria-label',bar.getAttribute('aria-label'));if(bar.dataset.enAria)fl.dataset.enAria=bar.dataset.enAria;fl.inert=true;
  tabs.forEach(t=>{const b=document.createElement('button');b.type='button';b.className='sph-fb';b.dataset.sph=t.dataset.sph;b.innerHTML=t.innerHTML;b.setAttribute('aria-pressed',t.getAttribute('aria-selected'));fl.appendChild(b);
    b.addEventListener('click',()=>{go(b.dataset.sph,{instant:true});const top=bar.getBoundingClientRect().top+scrollY-88;scrollTo({top,behavior:still()?'auto':'smooth'})})});
  document.body.appendChild(fl);
  const fbs=[...fl.children];const sync=()=>fbs.forEach(b=>{const on=b.dataset.sph===root.dataset.sph;b.setAttribute('aria-pressed',on);if(on&&fl.classList.contains('on')){const l=b.offsetLeft-12;if(l<fl.scrollLeft||b.offsetLeft+b.offsetWidth>fl.scrollLeft+fl.clientWidth)fl.scrollLeft=Math.max(0,l)}});
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-sph','lang']});
  const cases=$('#cases');let shown=false,raf2=0,ly=scrollY,up=false;
  /* r19u: the pill hides while reading downwards (it covered card text) and comes back on any upward scroll, as browser bars do */
  const check=()=>{raf2=0;const y=scrollY,dy=y-ly;if(Math.abs(dy)>8){up=dy<0;ly=y;}const b=bar.getBoundingClientRect(),c=cases.getBoundingClientRect();const want=(b.bottom<0||b.top>innerHeight)&&c.top<innerHeight&&c.bottom>innerHeight*.6&&(up||fl.contains(document.activeElement));
    if(want!==shown){shown=want;fl.classList.toggle('on',want);fl.inert=!want;if(want)sync()}};
  addEventListener('scroll',()=>{if(!raf2)raf2=requestAnimationFrame(check)},{passive:true});addEventListener('resize',check);check();
  /* audit 2026-12-13: «Дальше — AI» at the end of the active sphere, so the next sphere is one tap away after a long section */
  const nx=document.createElement('div');nx.className='sph-next';const nb=document.createElement('button');nb.type='button';nb.className='sph-nb';nx.appendChild(nb);set.after(nx);
  const nxt=()=>{const i=K.indexOf(root.dataset.sph||'fintech'),j=(i+1)%K.length,sp=$('span',tabs[j]),en=root.lang==='en';
    const ru=sp.dataset.ru!==undefined?sp.dataset.ru:sp.innerHTML,enl=sp.dataset.en;
    const tx=j===0?(en?'Back to '+enl:'Вернуться к\u00a0финтеху'):(en?'Next: '+enl:'Дальше\u00a0— '+ru);
    nb.dataset.sph=K[j];nb.innerHTML='<svg class="sph-i" aria-hidden="true"><use href="#i-sph-'+K[j]+'"/></svg><span>'+tx+'</span><svg class="sph-ar" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
  nb.addEventListener('click',()=>{go(nb.dataset.sph,{instant:true});const top=bar.getBoundingClientRect().top+scrollY-88;scrollTo({top,behavior:still()?'auto':'smooth'});tabs[K.indexOf(nb.dataset.sph)].focus({preventScroll:true})});
  new MutationObserver(nxt).observe(root,{attributes:true,attributeFilter:['data-sph','lang']});nxt();
  const edge=()=>bar.classList.toggle('at-end',bar.scrollLeft+bar.clientWidth>=bar.scrollWidth-4);bar.addEventListener('scroll',edge,{passive:true});addEventListener('resize',edge);edge();
}}

})();
