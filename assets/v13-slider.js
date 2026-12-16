/* r15 slider: div.sld[data-sld] > div.sld-t > figure.sld-s(img + figcaption).
   Native horizontal scroll with snap (swipe / trackpad), arrow buttons and an "n / N" counter are added here.
   Without JS the track still scrolls. */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('[data-sld]').forEach(box=>{
  const t=box.querySelector('.sld-t'),sl=[...t.children],n=sl.length;if(n<2)return;
  const bar=document.createElement('div');bar.className='sld-c';
  const cnt=document.createElement('span');cnt.className='sld-n';cnt.setAttribute('aria-live','polite');
  const mk=(cls,lbl,d)=>{const b=document.createElement('button');b.type='button';b.className='sld-b '+cls;b.setAttribute('aria-label',lbl);
    b.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+(d<0?'M12.5 4.5 7 10l5.5 5.5':'M7.5 4.5 13 10l-5.5 5.5')+'"/></svg>';
    b.addEventListener('click',()=>step(d));return b;};
  const pv=mk('pv','Предыдущий экран',-1),nx=mk('nx','Следующий экран',1);
  bar.append(cnt,pv,nx);box.appendChild(bar);
  let cur=0;
  /* positions are measured from the live scroll position: when several screens fit, the last ones can't reach the left edge,
     so "back" goes to the nearest screen left of where the track actually is, not to index-1 */
  const off=i=>sl[i].offsetLeft-sl[0].offsetLeft,max=()=>t.scrollWidth-t.clientWidth;
  const to=x=>t.scrollTo({left:Math.max(0,Math.min(max(),x)),behavior:RM.matches?'auto':'smooth'});
  const go=i=>{i=Math.max(0,Math.min(n-1,i));to(off(i))};
  const step=d=>{const x=t.scrollLeft;let i;
    if(d<0){i=-1;for(let j=n-1;j>=0;j--)if(off(j)<x-2){i=j;break}to(i<0?0:off(i))}
    else{i=n-1;for(let j=0;j<n;j++)if(off(j)>x+2){i=j;break}to(off(i))}};
  const upd=()=>{const fits=max()<=4;bar.hidden=fits;bar.style.display=fits?'none':'';if(fits){sl.forEach(s=>s.classList.remove('on'));return}
    const x=t.scrollLeft,end=x>=max()-2;let i=0,best=1e9;
    for(let j=0;j<n;j++){const dd=Math.abs(off(j)-x);if(dd<best){best=dd;i=j}}
    if(end&&max()>2)i=n-1;cur=i;
    cnt.textContent=(cur+1)+' / '+n;pv.disabled=x<=2;nx.disabled=end;
    sl.forEach((s,j)=>s.classList.toggle('on',j===cur));};
  let raf=0;t.addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(upd)},{passive:true});
  t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}else if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});
  addEventListener('resize',upd);upd();
});
})();

/* prototype panel: put the full-screen button in the panel's corner — its offset above the stage = height of the heading block (.pr-h) */
(()=>{const h=document.querySelector('.live.proto>.pr-h'),box=document.querySelector('.live.proto .hps');if(!h||!box)return;
  const set=()=>box.style.setProperty('--prh',h.offsetHeight+'px');set();
  if('ResizeObserver'in window)new ResizeObserver(set).observe(h);else addEventListener('resize',set);})();

/* web-funnel prototype panels (MyMental .mm-fun): the stage sits in a side column, so lift the full-screen button by the stage's own offset — it lands in the panel corner, level with the heading */
(()=>{document.querySelectorAll('.live.proto.mm-fun').forEach(l=>{const box=l.querySelector('.hps');if(!box)return;
  const set=()=>{if(box.classList.contains('open'))return;box.style.setProperty('--prh',(box.getBoundingClientRect().top-l.getBoundingClientRect().top)+'px')};set();
  if('ResizeObserver'in window)new ResizeObserver(set).observe(l);else addEventListener('resize',set);});})();
