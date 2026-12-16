(()=>{
const C=window.HPW,Q=new URLSearchParams(location.search),framed=window.parent!==window;
const root=document.querySelector('.wf');
if(Q.get('debug')==='1')root.classList.add('dbg');
root.innerHTML=`<div class="bar"><button class="nav" type="button" data-back aria-label="Назад">${'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>'}</button><span class="url"><i aria-hidden="true"></i>${C.url}</span><button class="nav" type="button" data-restart aria-label="Начать сначала">${'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4"/></svg>'}</button></div>
<div class="vp" tabindex="-1"><div class="scr"></div></div>
<div class="toast" role="status" aria-live="polite"></div>
<div class="done" hidden><div class="done-c"><p class="done-t">Оплата прошла</p><p class="done-s">Дальше письмо со ссылкой и первый разговор с гуру уже в приложении.</p><button type="button" class="done-b" data-restart>Начать сначала</button></div></div>
<p class="hint" aria-hidden="true">${C.hint||'Нажмите на ответ'}</p>`;
const vp=root.querySelector('.vp'),scr=root.querySelector('.scr'),toastEl=root.querySelector('.toast'),doneEl=root.querySelector('.done'),hintEl=root.querySelector('.hint');
const st={cur:null,stack:[],vars:{},consent:true,timer:0};
/* preload every screen once so taps never wait for the network */
Object.values(C.screens).forEach(s=>{const i=new Image();i.src=s.src});

function render(id,push=true){
  const s=C.screens[id];if(!s)return;
  clearTimeout(st.timer);hideToast();hintEl.classList.remove('on');
  if(push&&st.cur)st.stack.push(st.cur);
  st.cur=id;doneEl.hidden=true;
  vp.style.background=s.bg||'#F9F9F9';
  const pc=v=>(v*100).toFixed(4)+'%';
  scr.innerHTML=`<img src="${s.src}" width="${s.w}" height="${s.h}" alt="${s.alt||''}" draggable="false">`+
    (s.hs||[]).map((h,i)=>{const[x0,y0,x1,y1]=h.r;return `<button type="button" class="hs${h.round?' rd':''}" data-i="${i}" aria-label="${h.label}" style="left:${pc(x0/s.w)};top:${pc(y0/s.h)};width:${pc((x1-x0)/s.w)};height:${pc((y1-y0)/s.h)}"></button>`}).join('');
  scr.style.aspectRatio=s.w+'/'+s.h;
  if(C.bar&&s.pg!=null){const[x0,y0,x1,y1]=C.bar.r,b=C.bar,from=st.pg||0;
    const pg=document.createElement('div');pg.className='pg';pg.setAttribute('aria-hidden','true');
    pg.style.cssText=`left:${pc(x0/s.w)};top:${pc(y0/s.h)};width:${pc((x1-x0)/s.w)};height:${pc((y1-y0)/s.h)};--pgbg:${b.bg};--pgt:${b.track};--pgf:${b.fill}`;
    pg.innerHTML=`<i style="width:${(from*100).toFixed(2)}%"></i>`;scr.appendChild(pg);
    const fi=pg.firstChild;requestAnimationFrame(()=>requestAnimationFrame(()=>{fi.style.width=(s.pg*100).toFixed(2)+'%'}));st.pg=s.pg}
  else if(!s.pg&&id===C.start)st.pg=0;
  vp.scrollTop=0;
  if(s.scratch)scratch(s);
  if(s.auto)st.timer=setTimeout(()=>go(s.auto.go),s.auto.ms);
  root.dataset.screen=id;
  root.querySelector('[data-back]').disabled=!st.stack.length;
}
function go(target,set){
  if(set)Object.assign(st.vars,set);
  if(target&&target[0]==='@')target=st.vars[target.slice(1)]||C.screens[C.start].fallback;
  render(target);
}
function back(){if(!doneEl.hidden){doneEl.hidden=true;return}if(st.stack.length)render(st.stack.pop(),false);}
function restart(){st.stack=[];st.vars={};render(C.start,false);vp.focus({preventScroll:true});}
function toast(m){toastEl.textContent=m;toastEl.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(hideToast,3200)}
function hideToast(){toastEl.classList.remove('on')}
function done(){doneEl.hidden=false;doneEl.querySelector('.done-b').focus({preventScroll:true})}

scr.addEventListener('click',e=>{const b=e.target.closest('.hs');if(!b)return;
  const h=C.screens[st.cur].hs[+b.dataset.i];
  if(h.act==='back')back();else if(h.act==='toast')toast(h.msg);else if(h.act==='done')done();
  else if(h.act==='shake'){scr.classList.remove('shake');void scr.offsetWidth;scr.classList.add('shake');if(h.msg)toast(h.msg)}
  else go(h.go,h.set);});
root.querySelectorAll('[data-restart]').forEach(b=>b.addEventListener('click',restart));
root.querySelector('[data-back]').addEventListener('click',back);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(framed){parent.postMessage('hp-esc','*')}else back();return}
  if((e.key==='Backspace'&&!/input|textarea/i.test(e.target.tagName))||(e.altKey&&e.key==='ArrowLeft')){e.preventDefault();back()}
});

/* scratch card: the real «scratch» frame sits on a canvas over the «revealed» frame; drag to erase, or tap / Enter to reveal */
function scratch(s){
  const [x0,y0,x1,y1]=s.scratch.r,next=C.screens[s.scratch.go];
  const under=document.createElement('img');under.src=next.src;under.className='under';under.alt='';
  scr.prepend(under);
  const top=scr.querySelector('img:not(.under)');top.classList.add('over');
  const cv=document.createElement('canvas');cv.className='sc';cv.width=x1-x0;cv.height=y1-y0;
  const pc=v=>(v*100).toFixed(4)+'%';
  Object.assign(cv.style,{left:pc(x0/s.w),top:pc(y0/s.h),width:pc((x1-x0)/s.w),height:pc((y1-y0)/s.h)});
  const g=cv.getContext('2d');
  const draw=()=>{g.drawImage(top,x0,y0,x1-x0,y1-y0,0,0,x1-x0,y1-y0);top.style.clipPath=`polygon(0 0,100% 0,100% ${pc(y0/s.h)},0 ${pc(y0/s.h)},0 ${pc(y1/s.h)},100% ${pc(y1/s.h)},100% 100%,0 100%)`;};
  top.complete?draw():top.addEventListener('load',draw,{once:true});
  scr.appendChild(cv);
  let down=false,moved=0,revealed=false;
  const reveal=()=>{if(revealed)return;revealed=true;cv.classList.add('gone');setTimeout(()=>render(s.scratch.go,true),380)};
  const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  const erase=e=>{const[x,y]=pt(e);g.globalCompositeOperation='destination-out';g.beginPath();g.arc(x,y,46,0,7);g.fill();moved++;if(moved>28)reveal()};
  cv.addEventListener('pointerdown',e=>{down=true;cv.setPointerCapture(e.pointerId);erase(e)});
  cv.addEventListener('pointermove',e=>{if(down)erase(e)});
  cv.addEventListener('pointerup',()=>{down=false;if(moved<4)reveal()});
  const b=scr.querySelector('.hs');if(b)b.addEventListener('click',e=>{e.stopPropagation();reveal()},{capture:true});
}

render(C.start,false);
if(Q.get('onb')==='1')setTimeout(()=>{if(st.cur===C.start&&!st.stack.length){hintEl.classList.add('on');setTimeout(()=>hintEl.classList.remove('on'),4000)}},900);
root._t={go:id=>render(id),back,restart,state:()=>({cur:st.cur,stack:[...st.stack],done:!doneEl.hidden,vars:{...st.vars}}),
  click:i=>scr.querySelectorAll('.hs')[i].click(),hs:()=>[...scr.querySelectorAll('.hs')].map(b=>b.getAttribute('aria-label'))};
})();
