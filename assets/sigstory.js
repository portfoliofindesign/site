(()=>{
const box=document.querySelector('.sgo');if(!box)return;
const $=(s,c=box)=>c.querySelector(s),$$=(s,c=box)=>[...c.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const v=$('.onb-v'),st=$('.onb-st'),F=$$('.onb-f',st),bars=$$('.onb-tr i',st),cnt=$('.onb-n');
const end=$('.onb-end'),pp=$('.onb-pp'),items=$$('.story-o li');
const N=F.length,DUR=8000;
let idx=0,t=0,raf=0,last=0,closed=false,started=false;
const bez=(x1,y1,x2,y2)=>{const cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
  const X=t=>((ax*t+bx)*t+cx)*t,Y=t=>((ay*t+by)*t+cy)*t,dX=t=>(3*ax*t+2*bx)*t+cx;
  return p=>{if(p<=0)return 0;if(p>=1)return 1;let t=p;for(let i=0;i<8;i++){const e=X(t)-p,d=dX(t);if(Math.abs(e)<1e-6||!d)break;t-=e/d}return Y(Math.min(1,Math.max(0,t)))}};
const OUT=bez(.23,1,.32,1),IO=bez(.65,0,.35,1),IN=bez(.4,0,1,1);
const seg=(t,t0,d,e=OUT)=>e(Math.min(1,Math.max(0,(t-t0)/d)));
const lerp=(a,b,p)=>a+(b-a)*p;
const tf=(el,x,y,s,o)=>{if(!el)return;el.style.transform='translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px)'+(s!=null&&s!==1?' scale('+s.toFixed(4)+')':'');if(o!=null)el.style.opacity=o.toFixed(3)};
const tap=(el,u,t,from,to,t0,tp)=>{const m=seg(t,t0,400,IO),f=seg(t,tp+150,200);
  const x=lerp(from[0],to[0],m)*u,y=lerp(from[1],to[1],m)*u,o=Math.min(seg(t,t0,200),1-f);
  const r=t>=tp&&t<tp+350?seg(t,tp,120)*9:0;el.style.setProperty('--ring',(r*u).toFixed(2)+'px');tf(el,x,y,t>=tp&&t<tp+150?.92:1,o)};
const W=F.map(f=>({gl:$('.gl',f),ch:$('.ch',f),m1:$('.m1',f),m1s:$('.m1s',f),wg:$('.wg',f),hv:$('.hv',f),rg:$('.rg',f),tip:$('.tip',f),tp:$('.tp',f),
  pq:$('.pq',f),pn:$('.pq b',f),pb:$('.pq .br i',f),kl:$('.kd.l',f),ks:$('.kd.s',f),bt:$('.bt',f),sh:$('.sh',f)}));
const rise=(el,t,u,d=1100,dy=90)=>{const p=seg(t,0,d);tf(el,0,(1-p)*dy*u,1,seg(t,0,d*.6))};
const WR=[
 (w,t,u)=>{rise(w.gl,t,u,1200,60);
   const p=seg(t,250,1000),fl=Math.sin(Math.max(0,t-1250)/1300)*7*seg(t,1250,700);
   tf(w.ch,0,((1-p)*150+fl)*u,lerp(.92,1,p),seg(t,250,450));
   const l=seg(t,900,1100),bob=Math.sin(Math.max(0,t-2000)/900)*9*seg(t,2000,600);
   tf(w.m1,0,((1-p)*150+fl+(1-l)*105+bob)*u,lerp(.9,1,l),seg(t,900,350));
   tf(w.m1s,0,((1-p)*150+fl)*u,lerp(.8,1,l)*(1+bob*.006),l*(1-bob*.012))},
 (w,t,u)=>{rise(w.gl,t,u,1300,120);
   const p=seg(t,200,900);tf(w.wg,0,(1-p)*160*u,1,seg(t,200,400));
   w.rg.style.opacity=(seg(t,700,400)*(t>=2000&&t<2350?1.6:1)).toFixed(3);w.rg.style.setProperty('--a',((t-700)/1700*360).toFixed(1)+'deg');
   const h=seg(t,1880,160);w.hv.style.opacity=(h*(t>=2000&&t<2160?1.6:1)).toFixed(3);
   const a=seg(t,1900,260);tf(w.tip,(1-a)*14*u,0,lerp(.96,1,a),a);
   tap(w.tp,u,t,[700,1200],[626,858],1450,2000)},
 (w,t,u)=>{rise(w.gl,t,u,1200,80);
   const a=seg(t,0,380),z=seg(t,2750,260,IN);tf(w.pq,0,(1-a)*16*u,lerp(.94,1,a)*lerp(1,.96,z),a*(1-z));
   const pc=seg(t,400,2200,IO);w.pn.textContent=Math.round(pc*100)+'%';w.pb.style.transform='scaleX('+pc.toFixed(4)+')';
   const l=seg(t,2950,650),s=seg(t,3120,650);tf(w.kl,0,(1-l)*60*u,lerp(.96,1,l),seg(t,2950,350));tf(w.ks,0,(1-s)*60*u,lerp(.96,1,s),seg(t,3120,350));
   tap(w.tp,u,t,[640,1180],[524,839],4300,4800)},
 (w,t,u)=>{rise(w.gl,t,u,1500,170);
   const a=seg(t,450,600),pr=t>=3300&&t<3450;tf(w.bt,0,(1-a)*24*u,lerp(.9,1,a)*(pr?.97:1),seg(t,450,300));
   const s1=seg(t,1300,900,IO),s2=seg(t,4700,900,IO),s=t<4000?s1:s2;w.sh.style.transform='translateX('+lerp(-140,330,s).toFixed(1)+'%) skewX(-18deg)';
   tap(w.tp,u,t,[560,1160],[410,784],2800,3300)}];
const anim=(i,tt)=>{const u=st.clientWidth/820;if(u)WR[i](W[i],tt,u)};
const P={view:1,doc:0,hold:0,user:RM.matches?1:0};
const paused=()=>closed||Object.values(P).some(Boolean);
const mark=k=>items.forEach((li,j)=>li.classList.toggle('on',j===k));
function render(){
  F.forEach((f,i)=>{const on=i===idx;f.classList.toggle('on',on);f.setAttribute('aria-hidden',on?'false':'true')});
  bars.forEach((b,i)=>{b.style.transform='scaleX('+(i!==idx?0:RM.matches?1:Math.min(1,t/DUR).toFixed(4))+')'});
  anim(idx,RM.matches||!started?DUR:t);
  if(cnt)cnt.textContent=(idx+1)+' / '+N;
  end.hidden=!closed;
  pp.setAttribute('aria-pressed',P.user?'false':'true');pp.setAttribute('aria-label',P.user?'Смотреть':'Пауза');
  mark(closed?-1:idx);
}
function go(i){started=true;if(i>=N){closed=true}else{idx=Math.max(0,i)}t=0;render()}
function loop(now){raf=0;const dt=Math.min(100,now-last);last=now;
  if(paused())return;started=true;t+=dt;if(t>=DUR)go(idx+1);else render();if(!paused())raf=requestAnimationFrame(loop)}
function kick(){if(!raf&&!paused()){last=performance.now();raf=requestAnimationFrame(loop)}}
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
$('.onb-pv').addEventListener('click',()=>{if(closed){closed=false;go(N-1)}else go(idx-1);kick()});
$('.onb-nx').addEventListener('click',()=>{go(idx+1);kick()});
pp.addEventListener('click',()=>{P.user^=1;if(closed){closed=false;idx=0;t=0}render();kick()});
$('.onb-x').addEventListener('click',()=>{closed=true;render()});
$('.onb-re').addEventListener('click',()=>{closed=false;idx=0;t=0;render();kick()});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{P.view=es[0].isIntersecting?0:1;kick()},{threshold:.5}).observe(st);else P.view=0;
document.addEventListener('visibilitychange',()=>{P.doc=document.hidden?1:0;kick()});
RM.addEventListener&&RM.addEventListener('change',()=>{P.user=RM.matches?1:P.user;render();kick()});
items.forEach((li,j)=>li.addEventListener('click',()=>{closed=false;go(j);kick()}));
addEventListener('resize',render);
// test hook for headless checks: seek story i to ms (pauses autoplay)
window.sgoSeek=(i,ms)=>{P.user=1;started=true;closed=false;idx=i;t=ms;render()};
render();
})();
