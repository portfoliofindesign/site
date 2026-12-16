/* v13-home.js — home only, loaded after site.js.
   1. Card reveal: site.js M2 treats the whole company group as one unit; here each group head and card fades in on its own.
   2. Live covers .lc[data-lc]: real frames crossfade with a slow push-in. Runs only while the cover is on screen and the tab
      is visible; frames 2+ load (data-src) when the card is within ~1 screen. Under prefers-reduced-motion: first frame, static. */
(()=>{
const $$=(s,c=document)=>[...c.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const IO='IntersectionObserver' in window;

/* 1. reveal per card */
$$('.co').forEach(co=>co.classList.remove('m2','in'));
if(IO&&!RM.matches){
  const units=$$('.co-h,.co-cases>.case').filter(u=>u.getBoundingClientRect().top>innerHeight*.95);
  units.forEach(u=>{u.classList.add('m2');const r=u.parentElement.classList.contains('co-cases')?[...u.parentElement.children].indexOf(u):0;
    u.style.setProperty('--d',(r>0&&r%2===0?80:0)+'ms');});   // the right card of a pair comes a beat later
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -6% 0px'});
  units.forEach(u=>io.observe(u));
  const safe=()=>units.forEach(u=>{if(!u.classList.contains('in')&&u.getBoundingClientRect().top<innerHeight)u.classList.add('in')});
  setTimeout(safe,3000);addEventListener('scroll',()=>{clearTimeout(safe.t);safe.t=setTimeout(safe,400)},{passive:true});
}

/* 2. live covers */
const lcs=$$('.lc[data-lc]');
const load=lc=>$$('img[data-src]',lc).forEach(im=>{im.src=im.dataset.src;im.removeAttribute('data-src')});
if(!lcs.length)return;
if(RM.matches||!IO){lcs.forEach(lc=>lc.classList.add('still'));return;}
lcs.forEach(lc=>{
  const fr=$$('.lc-f',lc);if(fr.length<2)return;
  const ms=+lc.dataset.lc||3600;let k=0,timer=0,vis=false;
  lc.style.setProperty('--lc-z',(ms+900)/1000+'s');
  const show=n=>{fr[k].classList.remove('on');k=n;fr[k].classList.add('on');};
  const ready=im=>im.complete&&im.naturalWidth>0&&!im.dataset.src;
  const tick=()=>{timer=0;if(!run())return;const n=(k+1)%fr.length;
    if(ready(fr[n]))show(n);timer=setTimeout(tick,ms);};   // a frame that has not loaded yet is skipped this round
  const run=()=>vis&&document.visibilityState==='visible'&&!RM.matches;
  const sync=()=>{if(run()){if(!timer)timer=setTimeout(tick,ms);}else if(timer){clearTimeout(timer);timer=0;}
    lc.classList.toggle('paused',!run());};
  lc.classList.add('run');fr[0].classList.add('on');
  new IntersectionObserver(es=>{if(es[0].isIntersecting)load(lc)},{rootMargin:'100% 0px'}).observe(lc);
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;sync();},{threshold:.15}).observe(lc);
  document.addEventListener('visibilitychange',sync);
  RM.addEventListener&&RM.addEventListener('change',()=>{if(RM.matches){lc.classList.add('still');}sync();});
});
})();

/* 3. v13a header clock: Krasnodar = Moscow time (UTC+3). HH:MM only, refreshed every 15 s, no blinking. */
(()=>{
  const els=[...document.querySelectorAll('.h-time')];if(!els.length)return;
  let f;try{f=new Intl.DateTimeFormat('ru-RU',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Europe/Moscow'})}catch(e){return}
  const tick=()=>{const t=f.format(new Date());els.forEach(el=>{if(el.textContent!==t)el.textContent=t})};
  tick();setInterval(tick,15000);
})();

/* 4. nav thumb: follows the hovered/focused link inside the header pill; no slide under reduced motion (CSS) */
(()=>{
  const nav=document.querySelector('.hdr-links');if(!nav)return;
  const th=document.createElement('span');th.className='h-thumb';th.setAttribute('aria-hidden','true');nav.prepend(th);
  const to=a=>{th.style.width=a.offsetWidth+'px';th.style.transform=`translateX(${a.offsetLeft}px)`;};
  let first=true;
  nav.querySelectorAll('a').forEach(a=>{const on=()=>{if(first){th.style.transition='none';to(a);th.offsetWidth;th.style.transition='';first=false}else to(a);th.classList.add('on')};
    a.addEventListener('pointerenter',on);a.addEventListener('focus',on)});
  const off=()=>{th.classList.remove('on');first=true};
  nav.addEventListener('pointerleave',off);nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget))off()});
})();

/* 5. email: click copies the address and shows a toast (aria-live); the ↗ next to it is a plain mailto link.
      Ctrl/Cmd/Shift-click opens the mail client instead. */
(()=>{
  const toast=document.querySelector('.h-toast');
  document.querySelectorAll('.h-copy[data-copy],.h-copy-i[data-copy]').forEach(b=>b.addEventListener('click',async e=>{
    const v=b.dataset.copy;
    if(e.ctrlKey||e.metaKey||e.shiftKey){location.href='mailto:'+v;return}
    let ok=false;
    try{await navigator.clipboard.writeText(v);ok=true}catch(err){
      const t=document.createElement('textarea');t.value=v;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();
      try{ok=document.execCommand('copy')}catch(x){}t.remove();}
    const ic=b.closest('.h-mail')?.querySelector('.h-copy-i');
    if(ok&&ic){ic.classList.remove('done');void ic.offsetWidth;ic.classList.add('done');clearTimeout(ic.t);ic.t=setTimeout(()=>ic.classList.remove('done'),1800);}
    if(!toast)return;
    const en=document.documentElement.lang==='en';
    toast.textContent=ok?(en?'Email copied':'Почта скопирована'):(en?'Could not copy: '+v:'Не удалось скопировать: '+v);
    toast.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>toast.classList.remove('on'),1600);
  }));
})();

/* 6. round 2 load sequence: header → corners → avatar → H1 lines → lead → buttons → case list head.
      CSS holds the start states (html.js .r2 …); here we split the H1 into lines, set per-item delays and start.
      Under reduced motion CSS shows everything at once. */
(()=>{
  const root=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)');
  const h1=document.querySelector('.r2-lines');
  const split=()=>{ // wrap words, then group by offsetTop into .ln spans (keeps .g greeting colour)
    if(!h1||h1.dataset.split)return;h1.dataset.split='1';
    const words=[];
    const walk=(node,cls)=>{[...node.childNodes].forEach(n=>{
      if(n.nodeType===3){n.textContent.split(/( +)/).forEach(w=>{if(!w)return;if(/^ +$/.test(w)){words.push({sp:true});return}
        // keep nbsp-glued groups together: split only on normal spaces
        words.push({t:w,cls})})}
      else if(n.nodeType===1)walk(n,n.className||cls);})};
    walk(h1,'');
    h1.textContent='';
    const spans=words.map(w=>{if(w.sp){const t=document.createTextNode(' ');h1.appendChild(t);return null}
      const s=document.createElement('span');s.textContent=w.t;if(w.cls)s.className=w.cls;h1.appendChild(s);return s}).filter(Boolean);
    const lines=[];let top=null,cur=null;
    spans.forEach(s=>{const t=s.offsetTop;if(t!==top){top=t;cur=[];lines.push(cur)}cur.push(s)});
    const base=parseInt(getComputedStyle(h1).getPropertyValue('--d'))||220;
    lines.forEach((ws,i)=>{const ln=document.createElement('span');ln.className='ln';ln.style.setProperty('--d',(base+i*70)+'ms');
      ws[0].before(ln);ws.forEach((w,j)=>{if(j>0)ln.appendChild(document.createTextNode(' '));ln.appendChild(w)})});
  };
  const cn=[...document.querySelectorAll('.h-cn')];cn.forEach(c=>c.style.setProperty('--d','60ms'));
  let started=false;
  const go=()=>{if(started)return;started=true;if(!RM.matches)split();requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.add('r2-go')));setTimeout(()=>root.classList.add('r2-done'),1600)};
  (document.fonts&&document.fonts.ready||Promise.resolve()).then(go);setTimeout(go,1000);
  // language switch rewrites the H1 innerHTML: the new text is shown as is
  document.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',()=>{if(h1)delete h1.dataset.split}));
})();

/* 7. full-page price axis + cursor crosshair (decorative, aria-hidden). Axis spans the whole <main>; crosshair works
      across the entire viewport on a fine pointer, not under reduced motion. The tag shows the price at cursor height. */
(()=>{
  const main=document.querySelector('main'),axis=document.querySelector('.h-axis'),xh=document.querySelector('.h-xh');
  if(!main||!axis)return;
  const TOP=312.40,STEP=2.40,PITCH=64;  // labels every 64 px, 2.40 apart, like a chart's right scale
  let lastN=0;
  const buildAxis=()=>{
    const n=Math.max(9,Math.ceil(axis.clientHeight/PITCH));
    if(n===lastN)return;
    if(n>lastN){
      const frag=document.createDocumentFragment();
      for(let i=lastN;i<n;i++){const s=document.createElement('span');s.style.top=(i*PITCH+16)+'px';s.textContent=(TOP-i*STEP).toFixed(2);frag.appendChild(s)}
      axis.appendChild(frag);
    }else{
      while(axis.children.length>n)axis.lastElementChild.remove();
    }
    lastN=n;
  };
  // audit 2026-12-13: the axis lives in the hero only — it ends 24px above the sphere tabs (mask fades the last 160px)
  const sph=document.querySelector('.sph');
  // 2026-12-14 owner: the axis runs the whole page again; full strength in the hero, then it fades to a muted level
  // (mask stop --hh = sphere tabs, set here; the axis height comes from CSS top/bottom)
  const fit=()=>{if(sph){const mt=main.getBoundingClientRect().top,at=axis.offsetTop;
    axis.style.setProperty('--hh',Math.max(120,Math.round(sph.getBoundingClientRect().top-mt-at-24))+'px')}buildAxis();};
  fit();
  if('ResizeObserver' in window)new ResizeObserver(fit).observe(main);
  else addEventListener('resize',fit,{passive:true});
  if(!xh||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const RM=matchMedia('(prefers-reduced-motion: reduce)');
  const v=xh.querySelector('.h-xh-v'),h=xh.querySelector('.h-xh-h'),tag=xh.querySelector('.h-xh-tag');
  let raf=0,tx=0,ty=0,cx=0,cy=0,last=0,on=false,lastSy=scrollY;
  const draw=now=>{
    raf=0;if(!on)return;
    const dt=last?Math.min((now-last)/1000,.05):.016;last=now;
    const k=1-Math.exp(-12*dt);   // softer follow (was 22)
    cx+=(tx-cx)*k;cy+=(ty-cy)*k;
    const dx=Math.abs(tx-cx),dy=Math.abs(ty-cy);
    if(dx<=.15&&dy<=.15){cx=tx;cy=ty;}
    v.style.transform=`translateX(${cx.toFixed(2)}px)`;
    h.style.transform=`translateY(${cy.toFixed(2)}px)`;
    tag.style.top=cy.toFixed(2)+'px';
    const at=axis.getBoundingClientRect().top+16;
    tag.textContent=(TOP-(cy-at)/PITCH*STEP).toFixed(2);
    // below the hero the crosshair stays, muted (see --xo)
    if(sph){const st=sph.getBoundingClientRect().top-16,k=Math.max(0,Math.min(1,(st-cy)/240)),e=k*k*(3-2*k);xh.style.setProperty('--xo',(.6+.4*e).toFixed(3));}   // 2026-12-14 owner: whole page again; below the hero it eases (240px) to a muted 60 %, like the axis
    if(dx>.15||dy>.15)raf=requestAnimationFrame(draw);else last=0;
  };
  const sched=()=>{if(!raf)raf=requestAnimationFrame(draw)};
  document.addEventListener('pointermove',e=>{
    if(RM.matches)return;
    tx=e.clientX;ty=e.clientY;
    if(!on){cx=tx;cy=ty;lastSy=scrollY;on=true;xh.classList.add('on');}
    sched();
  },{passive:true});
  addEventListener('scroll',()=>{
    const sy=scrollY,ds=sy-lastSy;lastSy=sy;
    if(!on||RM.matches)return;
    cy=Math.max(0,Math.min(innerHeight,cy-ds*.7));
    sched();
  },{passive:true});
  const off=()=>{on=false;last=0;xh.classList.remove('on')};
  document.documentElement.addEventListener('pointerleave',off);
  addEventListener('blur',off);
})();

/* 8. audit 2026-12-13 ds cover (.acd): one order form steps through real UIKit.Base modes — Finam, Premium, Lime, J2T,
      each dark then light, every 1.8 s. Only while on screen and the tab is visible; static under reduced motion / no JS.
      Static frame = Finam in the site theme. */
(()=>{
  const el=document.querySelector('.co .cv-ds .acd');if(!el)return;
  const root=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)');
  const V=['finD','finL','premD','premL','limeD','limeL','j2tD','j2tL'];
  let vis=false,t=0,k=0;
  const still=()=>{el.dataset.v=root.dataset.theme==='light'?'finL':'finD';k=V.indexOf(el.dataset.v)};
  still();new MutationObserver(()=>{if(!t)still()}).observe(root,{attributes:true,attributeFilter:['data-theme']});
  if(!('IntersectionObserver' in window))return;
  const run=()=>vis&&document.visibilityState==='visible'&&!RM.matches;
  const sync=()=>{if(run()){if(!t)t=setInterval(()=>{k=(k+1)%V.length;el.dataset.v=V[k]},1800);}else if(t){clearInterval(t);t=0;if(RM.matches)still();}};
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;sync();},{threshold:.3}).observe(el);
  document.addEventListener('visibilitychange',sync);
  RM.addEventListener&&RM.addEventListener('change',sync);
})();

/* [temporarily disabled: custom cursor]
(()=>{
  const root=document.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)'),still=()=>RM.matches;
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  const cur=document.createElement('div');
  cur.className='fg-cur';cur.setAttribute('aria-hidden','true');
  cur.innerHTML='<svg class="fg-arr" viewBox="0 0 28 28" width="28" height="28"><path d="M4 3 22.5 12.5l-7.8 2.5-3.1 7.9z"/></svg><svg class="fg-hand" viewBox="0 0 28 28" width="28" height="28"><path d="M10 3a1.5 1.5 0 0 0-1.5 1.5V14l-2-1.8a1.4 1.4 0 0 0-2 2l4.2 5c.8 1 2 1.6 3.3 1.6h4.2a4.3 4.3 0 0 0 4.3-4.3v-4a1.5 1.5 0 0 0-3 0v-1a1.5 1.5 0 0 0-3 0v-1a1.5 1.5 0 0 0-3 0V4.5A1.5 1.5 0 0 0 10 3z"/></svg>';
  document.body.appendChild(cur);
  const HIT='a,button,.btn,.hdr-r button,.hdr-back,summary,[role=tab],[data-proto-open],.h-copy';
  let x=0,y=0,px=0,py=0,rot=0,ox=4,last=0,raf=0,on=false,hi=false;
  const sync=()=>{
    const active=!still();
    root.classList.toggle('fg-cur-on',active);
    if(!active){on=false;hi=false;cur.classList.remove('on','hi');}
  };
  sync();
  RM.addEventListener&&RM.addEventListener('change',sync);
  const pos=(r)=>`translate3d(${(x-ox).toFixed(1)}px,${(y-3).toFixed(1)}px,0)`+(r?` rotate(${r.toFixed(2)}deg)`:'');
  const draw=now=>{
    raf=0;if(!on||still())return;
    const dt=last?Math.min(Math.max((now-last)/1000,.004),.05):.016;last=now;
    const vx=(x-px)/(dt*60),vy=(y-py)/(dt*60);px=x;py=y;
    const goal=Math.max(-18,Math.min(18,vx*.95-vy*.25));
    rot+=(goal-rot)*(1-Math.exp(-14*dt));
    const tOx=hi?10:4;ox+=(tOx-ox)*(1-Math.exp(-18*dt));
    cur.style.transform=pos(rot);
    if(Math.abs(rot)>.08||Math.abs(goal)>.08||Math.abs(tOx-ox)>.08)raf=requestAnimationFrame(draw);
    else{rot=0;ox=tOx;last=0;cur.style.transform=pos(0);}
  };
  const sched=()=>{if(!raf)raf=requestAnimationFrame(draw)};
  document.addEventListener('pointermove',e=>{
    if(still())return;
    if(e.target&&e.target.tagName==='IFRAME'){cur.classList.remove('on');return;}
    x=e.clientX;y=e.clientY;
    if(!on){px=x;py=y;ox=hi?10:4;on=true;cur.classList.add('on');}
    hi=!!(e.target&&e.target.closest&&e.target.closest(HIT));
    cur.classList.toggle('hi',hi);
    sched();
  },{passive:true});
  const off=()=>{on=false;hi=false;rot=0;ox=4;last=0;cur.classList.remove('on','hi');};
  document.documentElement.addEventListener('pointerleave',off);
  addEventListener('blur',off);
}
})();
*/

/* 9. audit 2026-12-13: phones — the selected sphere tab is always fully visible in the scrolling row (clear of the 40px edge fade).
      Runs on load (sphere restored from hash/sessionStorage) and whenever aria-selected changes. */
(()=>{
  const row=document.querySelector('.sph');if(!row)return;
  const RM=matchMedia('(prefers-reduced-motion: reduce)');
  const show=(smooth)=>{const t=row.querySelector('[aria-selected="true"]');if(!t||row.scrollWidth<=row.clientWidth+1)return;
    const pad=48,l=t.offsetParent===row?t.offsetLeft:t.offsetLeft-row.offsetLeft,r=l+t.offsetWidth,sl=row.scrollLeft,w=row.clientWidth;let to=sl;
    if(r>sl+w-pad)to=r-w+pad;else if(l<sl+pad)to=l-pad;to=Math.max(0,Math.min(to,row.scrollWidth-w));
    if(Math.abs(to-sl)>1)row.scrollTo({left:to,behavior:smooth&&!RM.matches?'smooth':'auto'});};
  requestAnimationFrame(()=>show(false));
  (document.fonts&&document.fonts.ready||Promise.resolve()).then(()=>requestAnimationFrame(()=>show(false)));
  addEventListener('pageshow',()=>show(false));
  new MutationObserver(()=>show(true)).observe(row,{subtree:true,attributes:true,attributeFilter:['aria-selected']});
  addEventListener('resize',()=>show(false),{passive:true});
})();
