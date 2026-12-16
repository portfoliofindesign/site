(()=>{
const box=document.querySelector('.onb');if(!box)return;
const $=(s,c=box)=>c.querySelector(s),$$=(s,c=box)=>[...c.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const v=$('.onb-v'),st=$('.onb-st'),F=$$('.onb-f',st),bars=$$('.onb-tr i',st),cnt=$('.onb-n');
const end=$('.onb-end'),pp=$('.onb-pp'),items=$$('.story-o li'),slots=$$('.onb-slot'),sw=$$('.onb-sw button');
const N=F.length,DUR=8000;
let idx=0,t=0,raf=0,last=0,closed=false,mode='web',started=false;
// ---- motion: ease-out for entrances, ease-in-out for drawing and on-screen moves, ease-in for exits
const bez=(x1,y1,x2,y2)=>{const cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
  const X=t=>((ax*t+bx)*t+cx)*t,Y=t=>((ay*t+by)*t+cy)*t,dX=t=>(3*ax*t+2*bx)*t+cx;
  return p=>{if(p<=0)return 0;if(p>=1)return 1;let t=p;for(let i=0;i<8;i++){const e=X(t)-p,d=dX(t);if(Math.abs(e)<1e-6||!d)break;t-=e/d}return Y(Math.min(1,Math.max(0,t)))}};
const OUT=bez(.23,1,.32,1),IO=bez(.65,0,.35,1),IN=bez(.4,0,1,1);
const seg=(t,t0,d,e=OUT)=>e(Math.min(1,Math.max(0,(t-t0)/d)));
const lerp=(a,b,p)=>a+(b-a)*p;
const tf=(el,x,y,s,o)=>{el.style.transform='translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px)'+(s!=null&&s!==1?' scale('+s.toFixed(4)+')':'');if(o!=null)el.style.opacity=o.toFixed(3)};
// tap indicator (look and rhythm of the app stories): moves in, ring on press, fades out
const tap=(el,u,t,from,to,t0,tp)=>{const m=seg(t,t0,400,IO),f=seg(t,tp+150,200);
  const x=lerp(from[0],to[0],m)*u,y=lerp(from[1],to[1],m)*u,o=Math.min(seg(t,t0,200),1-f);
  const r=t>=tp&&t<tp+350?seg(t,tp,120)*9:0;el.style.setProperty('--ring',(r*u).toFixed(2)+'px');tf(el,x,y,t>=tp&&t<tp+150?.92:1,o)};
const W=F.map(f=>({f,l:$$('.l',f),b:$$('.b',f),pn:$('.pn',f),grp:$('.grp',f),sr:$('.sr',f),hl:$('.hl',f),tp:$('.tp',f),lb:$('.lb',f),og:$('.og',f)}));
// drawn lines: clip every line layer at the same x of the frame (frame units 0..800)
const wipe=(els,X)=>els.forEach(el=>{const x=parseFloat(el.style.left)*8,w=parseFloat(el.style.width)*8;const r=Math.min(100,Math.max(0,(x+w-X)/w*100));el.style.clipPath=r<=0?'none':'inset(-4% '+r.toFixed(2)+'% -4% 0)'});
const WR=[
 (w,t,u)=>{w.l.forEach((el,i)=>{const p=seg(t,[200,700,1200][i],500);tf(el,0,(1-p)*64*u,1,p)})},
 (w,t,u)=>{const p=seg(t,150,1500,IO);wipe(w.l,lerp(0,506,p));
   w.b.forEach((el,i)=>{const q=seg(t,1250+i*90,450);tf(el,(1-q)*28*u,0,1,q)})},
 (w,t,u)=>{const p=seg(t,0,700),o=seg(t,0,420);tf(w.pn,0,(1-p)*80*u,lerp(.96,1,p),o);
   if(t<2400)tap(w.tp,u,t,[690,800],[617,687],950,1450);else tap(w.tp,u,t,[360,960],[290,858],2450,2950);
   const a=seg(t,1600,380),z=seg(t,3250,220,IN);tf(w.sr,0,(1-a)*14*u,lerp(.94,1,a)*lerp(1,.97,z),a*(1-z));
   w.hl.style.opacity=(t>=2950&&t<3400?1:0)},
 (w,t,u)=>{const p=seg(t,0,700),o=seg(t,0,420);tf(w.grp,0,(1-p)*80*u,lerp(.96,1,p),o);
   wipe(w.l,lerp(141,504,seg(t,450,1500,IO)));
   const h=seg(t,2950,300)*(1-seg(t,5450,300));w.lb.style.opacity=(1-.82*h).toFixed(3);w.og.style.opacity=h.toFixed(3);
   if(t<4700)tap(w.tp,u,t,[620,1100],[533,952],2400,2900);else tap(w.tp,u,t,[620,1100],[533,952],4900,5400)}];
const anim=(i,tt)=>{const u=st.clientWidth/800;if(u)WR[i](W[i],tt,u)};
const P={view:1,doc:0,hold:0,user:RM.matches?1:0,mode:0};
const paused=()=>closed||Object.values(P).some(Boolean);
const mark=k=>items.forEach((li,j)=>li.classList.toggle('on',j===k));
function render(){
  F.forEach((f,i)=>{const on=i===idx;f.classList.toggle('on',on);f.setAttribute('aria-hidden',on?'false':'true')});
  bars.forEach((b,i)=>{b.style.transform='scaleX('+(i!==idx?0:RM.matches?1:Math.min(1,t/DUR).toFixed(4))+')'});
  anim(idx,RM.matches||!started?DUR:t);
  if(cnt)cnt.textContent=(idx+1)+' / '+N;
  end.hidden=!closed;
  pp.setAttribute('aria-pressed',P.user?'false':'true');pp.setAttribute('aria-label',P.user?'Смотреть':'Пауза');
  if(mode==='web')mark(closed?-1:idx);
}
function go(i){started=true;if(i>=N){closed=true}else{idx=Math.max(0,i)}t=0;render()}
function loop(now){raf=0;const dt=Math.min(100,now-last);last=now;
  if(paused())return;started=true;t+=dt;if(t>=DUR)go(idx+1);else render();if(!paused())raf=requestAnimationFrame(loop)}
function kick(){if(!raf&&!paused()){last=performance.now();raf=requestAnimationFrame(loop)}}

// tap / hold
let pid=null,ht=0,x0=0;
st.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button'))return;pid=e.pointerId;x0=e.clientX;try{st.setPointerCapture(pid)}catch(_){}
  clearTimeout(ht);ht=setTimeout(()=>{if(pid!==null)P.hold=1},200)});
const up=e=>{if(pid===null||e.pointerId!==pid)return;pid=null;clearTimeout(ht);const held=P.hold;P.hold=0;
  if(!held&&e.type==='pointerup'){const r=st.getBoundingClientRect();go(x0-r.left<r.width/3?idx-1:idx+1)}kick()};
st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);st.addEventListener('lostpointercapture',up);
st.addEventListener('contextmenu',e=>e.preventDefault());
v.addEventListener('keydown',e=>{if(e.target!==v)return;
  if(e.key==='ArrowRight'){e.preventDefault();go(idx+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(idx-1)}
  else if(e.key===' '){e.preventDefault();P.user^=1;render()}else return;kick()});
// the controls under the story drive whichever player is shown (the app player listens to ← → and space on its root)
const appKey=k=>{const r=$('[data-cst]');if(r)r.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}))};
let appPaused=0;
$('.onb-pv').addEventListener('click',()=>{if(mode==='app'){appKey('ArrowLeft');return}if(closed){closed=false;go(N-1)}else go(idx-1);kick()});
$('.onb-nx').addEventListener('click',()=>{if(mode==='app'){appKey('ArrowRight');return}go(idx+1);kick()});
pp.addEventListener('click',()=>{if(mode==='app'){appKey(' ');appPaused^=1;pp.setAttribute('aria-pressed',appPaused?'false':'true');pp.setAttribute('aria-label',appPaused?'Смотреть':'Пауза');return}
  P.user^=1;if(closed){closed=false;idx=0;t=0}render();kick()});
$('.onb-x').addEventListener('click',()=>{closed=true;render()});
$('.onb-re').addEventListener('click',()=>{closed=false;idx=0;t=0;render();kick()});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{P.view=es[0].isIntersecting?0:1;kick()},{threshold:.5}).observe(st);else P.view=0;
document.addEventListener('visibilitychange',()=>{P.doc=document.hidden?1:0;kick()});
RM.addEventListener&&RM.addEventListener('change',()=>{P.user=RM.matches?1:P.user;render();kick()});

// outline: jump to a story (web) — in app mode it only follows cmpstory
items.forEach((li,j)=>li.addEventListener('click',()=>{if(mode!=='web')return;closed=false;go(j);kick()}));

// Веб | Приложение
const app=$('[data-cst]');let mo=null;
const syncApp=()=>{const f=$('.cst-f.on');const m=f&&/cst-f(\d)/.exec(f.className);mark(m?+m[1]-1:-1);if(cnt&&m)cnt.textContent=m[1]+' / 4';
  pp.setAttribute('aria-pressed',appPaused?'false':'true');pp.setAttribute('aria-label',appPaused?'Смотреть':'Пауза')};
sw.forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;sw.forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
  slots.forEach(s=>s.hidden=s.dataset.mode!==mode);P.mode=mode==='web'?0:1;
  if(mode==='app'){if(!mo&&app){let q=0;mo=new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;if(mode==='app')syncApp()})});mo.observe(app,{subtree:true,attributes:true,attributeFilter:['class']})}
    requestAnimationFrame(()=>{dispatchEvent(new Event('resize'));syncApp()})}
  else render();kick()}));
addEventListener('resize',()=>{if(mode==='web')render()});
// test hook for headless checks: seek the web story to frame i at ms
window.onbSeek=(i,ms)=>{P.user=1;started=true;closed=false;idx=i;t=ms;render()};
render();
})();
