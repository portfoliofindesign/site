/* 3D case covers: pick the loop for the current theme, load it only near the viewport, play only while visible.
   Reduced motion or Save-Data → the still poster stays. */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)'),save=navigator.connection&&navigator.connection.saveData;
const boxes=[...document.querySelectorAll('.cv.c3d:not(.sgl)')];if(!boxes.length||!('IntersectionObserver'in window))return;
const theme=()=>document.documentElement.getAttribute('data-theme')==='light'?'l':'d';
const vis=new Map();
const load=b=>{const v=b.querySelector('.c3d-v'),k=b.dataset.c3d+'-'+theme();if(v.dataset.k===k)return v;
  v.classList.remove('on');v.dataset.k=k;v.innerHTML='<source src="img/c3d/'+k+'.webm?v=12" type="video/webm"><source src="img/c3d/'+k+'.mp4?v=12" type="video/mp4">';v.load();
  v.addEventListener('playing',()=>v.classList.add('on'),{once:true});return v};
// load only once the card is near the viewport; start on whichever comes first (metadata/canplay), retry play once data is there
const run=b=>{if(RM.matches||save)return;if(!vis.get(b)){const v=b.querySelector('.c3d-v');if(v.dataset.k)v.pause();return}
  const v=load(b);const go=()=>{if(!vis.get(b)||!v.paused&&v.classList.contains('on'))return;if(v.duration&&isFinite(v.duration))try{v.currentTime=(performance.now()/1000)%v.duration}catch(e){}const p=v.play();p&&p.catch(()=>{})};
  if(v.readyState>=1)go();else{v.addEventListener('loadedmetadata',go,{once:true});v.addEventListener('canplay',go,{once:true})}};
const io=new IntersectionObserver(es=>es.forEach(e=>{vis.set(e.target,e.isIntersecting);run(e.target)}),{rootMargin:'120px 0px',threshold:.15});
boxes.forEach(b=>io.observe(b));
new MutationObserver(()=>boxes.forEach(b=>{if(vis.get(b))run(b);else{const v=b.querySelector('.c3d-v');v.pause();v.removeAttribute('data-k');v.innerHTML='';v.classList.remove('on')}})).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
RM.addEventListener&&RM.addEventListener('change',()=>boxes.forEach(b=>{const v=b.querySelector('.c3d-v');if(RM.matches)v.pause();else run(b)}));
})();
/* signals cover: canvas replay of the magic-button flow from the handoff (both themes):
   chart → hover tooltip → progress → LONG / SHORT cards drop in → applied: SMA + signal arrows sweep onto the chart → reset.
   The window tilts after the pointer; without a mouse it sways by itself. */
(()=>{
const box=document.querySelector('.cv.sgl');if(!box)return;
const w=box.querySelector('.sgl-w'),cv=w.querySelector('canvas'),x=cv.getContext('2d');
const RM=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer: fine)');
const B='img/c3d/sg/',T=13;
// seconds: tooltip 1.0 → progress 2.2 → cards 3.4 / 3.47 (240 ms, ease-out, from the magic button corner) →
// indicator + arrows sweep 4.0–5.4 → hold ≥ 6 s → all fade back together at 11.9
const S={f1:1.0,f2:2.2,c:3.4,st:.07,cd:.24,s0:4.0,s1:5.4,back:11.9};
const ld=u=>new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>ok(i);i.onerror=no;i.src=B+u});
const cl=v=>Math.min(1,Math.max(0,v)),sm=v=>(v=cl(v),v*v*(3-2*v)),oq=v=>1-Math.pow(1-cl(v),5);
const theme=()=>document.documentElement.getAttribute('data-theme')==='light'?'l':'d';
const WW=2152,WH=1272;let A={},CJ=null,th=null,ready=false,vis=false,raf=0,t0=performance.now(),sc=1;const tmp=document.createElement('canvas');
async function prep(){const k=theme();if(th===k&&ready)return;th=k;ready=false;w.classList.remove('on');
  if(!CJ)CJ=await (await fetch(B+'cards.json')).json();
  if(!A[k]){const f=Object.fromEntries(await Promise.all(['0','1','2','5'].map(async n=>['f'+n,await ld(k+n+'.webp')])));
    f.c=await Promise.all(CJ[k].map(async([u,x,y,w,h])=>({im:await ld(u),x,y,w,h})));A[k]=f}
  if(th!==k)return;size();if(!prep.once){prep.once=1;t0=performance.now()}ready=true;frame(performance.now());w.classList.add('on')}
function size(){const r=w.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);sc=Math.min(1,r.width*Math.max(2,d)*1.1/WW);
  cv.width=Math.round(WW*sc);cv.height=Math.round(WH*sc);tmp.width=cv.width;tmp.height=cv.height}
function draw(t){const I=A[th],s=t*T;
  x.setTransform(sc,0,0,sc,0,0);x.globalAlpha=1;x.imageSmoothingQuality='high';
  const shot=(im,a=1)=>{if(a<=0)return;x.globalAlpha=cl(a);x.drawImage(im,0,0,WW,WH);x.globalAlpha=1};
  shot(I.f0);
  if(s<S.c+.15){shot(I.f1,sm((s-S.f1)/.15)*(1-sm((s-S.c)/.15)));shot(I.f2,sm((s-S.f2)/.15)*(1-sm((s-S.c)/.15)))}
  // result cards: in place, opacity + scale .96→1 + 6 px drop, origin = top-right (where the magic button is)
  I.c.forEach((c,j)=>{const k=oq((s-S.c-j*S.st)/S.cd);if(k<=0)return;const z=.96+.04*k,ox=c.x+c.w-100,oy=c.y+50;
    x.save();x.globalAlpha=k;x.translate(ox,oy-(1-k)*6);x.scale(z,z);x.drawImage(c.im,c.x-ox,c.y-oy,c.w,c.h);x.restore()});
  const k=sm((s-S.s0)/(S.s1-S.s0));
  if(k>0){const e=260,xe=-e+k*(WW+2*e),y=tmp.getContext('2d');
    y.setTransform(sc,0,0,sc,0,0);y.globalCompositeOperation='copy';y.drawImage(I.f5,0,0,WW,WH);
    const g=y.createLinearGradient(xe-e,0,xe,0);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');
    y.globalCompositeOperation='destination-in';y.fillStyle=g;y.fillRect(0,0,WW,WH);x.setTransform(1,0,0,1,0,0);x.drawImage(tmp,0,0);x.setTransform(sc,0,0,sc,0,0)}
  if(s>S.back)shot(I.f0,sm((s-S.back)/.35))}
let tx=0,ty=0,cx=0,cy=0;
addEventListener('pointermove',e=>{if(!fine.matches||RM.matches)return;const r=box.getBoundingClientRect();
  tx=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(innerWidth*.6)));ty=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/(innerHeight*.7)));kick()},{passive:true});
function frame(now){const t=RM.matches?.7:((now-t0)/1000/T)%1;
  cx+=(tx-cx)*.05;cy+=(ty-cy)*.05;const au=fine.matches||RM.matches?0:Math.sin(now/2600);
  w.style.setProperty('--ry',(7+cx*9+au*3).toFixed(2)+'deg');w.style.setProperty('--rx',(2.5-cy*6).toFixed(2)+'deg');
  if(ready)draw(t)}
function loop(now){raf=0;frame(now);if(vis&&(!RM.matches||Math.abs(tx-cx)+Math.abs(ty-cy)>.002))raf=requestAnimationFrame(loop)}
function kick(){if(vis&&!raf)raf=requestAnimationFrame(loop)}
const fit=()=>{box.style.setProperty('--h',box.clientHeight+'px');if(ready)size()};new ResizeObserver(fit).observe(box);fit();
new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){prep().then(kick,()=>{});kick()}},{rootMargin:'200px 0px'}).observe(box);
new MutationObserver(()=>{if(vis)prep().then(kick,()=>{});else{ready=false;th=null;w.classList.remove('on')}}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();
