/* options · before/after slider (.oba). Drag anywhere on the picture, or focus the divider and use
   ←/→ (Shift — by 10), PageUp/PageDown, Home/End. The labels jump to the full screen of their side. */
(()=>{for(const root of document.querySelectorAll('[data-oba]')){
 const v=root.querySelector('.oba-v'),h=root.querySelector('.oba-h');let x=50,drag=null;
 const set=n=>{x=Math.max(0,Math.min(100,n));const s=Math.round(x*10)/10;v.style.setProperty('--x',s+'%');
  h.setAttribute('aria-valuenow',String(Math.round(x)));
  h.setAttribute('aria-valuetext',Math.round(x)+'% — слева итерация 1, справа итерация 2')};
 const fromX=cx=>{const r=v.getBoundingClientRect();return (cx-r.left)/r.width*100};
 v.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('.oba-l'))return;
  drag=e.pointerId;v.setPointerCapture(e.pointerId);v.classList.add('drag');set(fromX(e.clientX));
  if(e.pointerType==='mouse'){e.preventDefault();h.focus({preventScroll:true})}});
 v.addEventListener('pointermove',e=>{if(drag===e.pointerId)set(fromX(e.clientX))});
 const end=e=>{if(drag!==e.pointerId)return;drag=null;v.classList.remove('drag')};
 v.addEventListener('pointerup',end);v.addEventListener('pointercancel',end);v.addEventListener('lostpointercapture',end);
 h.addEventListener('keydown',e=>{const k=e.key,st=e.shiftKey?10:2;let n=null;
  if(k==='ArrowLeft'||k==='ArrowDown')n=x-st;else if(k==='ArrowRight'||k==='ArrowUp')n=x+st;
  else if(k==='PageDown')n=x-10;else if(k==='PageUp')n=x+10;else if(k==='Home')n=0;else if(k==='End')n=100;
  if(n!=null){e.preventDefault();set(n)}});
 for(const b of root.querySelectorAll('.oba-l'))b.addEventListener('click',()=>set(+b.dataset.to));
 set(50)}})();
