(()=>{
  const $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const RM=matchMedia('(prefers-reduced-motion: reduce)');
  const root=document.documentElement;
  if(!document.getElementById('top'))return;

  /* chapter number: «04 · Решения» → span.chn «04» + label «Решения» */
  $$('.case-main>.sec>.sh').forEach(sh=>{
    const lb=sh.querySelector(':scope>.lbl');if(!lb)return;
    const tn=[...lb.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(!tn)return;
    const m=tn.textContent.match(/^\s*(\d{2})\s*·\s*/);if(!m)return;
    tn.textContent=tn.textContent.slice(m[0].length);
    const n=document.createElement('span');n.className='chn';n.setAttribute('aria-hidden','true');n.textContent=m[1];
    sh.prepend(n);sh.classList.add('has-n');
  });

  /* sticky order index for the stagger */
  $$('.stk-g').forEach(g=>$$(':scope>.stk',g).forEach((s,i)=>s.style.setProperty('--i',Math.min(i,3))));

  const cur=document.querySelector('.stk[data-cur]');
  if(cur&&matchMedia('(min-width:1024px) and (pointer:fine)').matches){
    const c=document.createElement('span');c.className='fcur';c.setAttribute('aria-hidden','true');
    c.innerHTML='<svg viewBox="0 0 16 16"><path d="M1.5 1.5l12 5-5 1.8-1.8 5z" fill="#4C9BFF" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg><span>Дизайнер</span>';
    cur.appendChild(c);
  }

  /* TOC fades while a band (s1 surface) crosses its row */
  const toc=document.querySelector('nav.toc'),bands=$$('.case-main>.sec.band');
  if(toc&&bands.length&&'IntersectionObserver' in window){
    const hit=new Set();
    const bo=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?hit.add(e.target):hit.delete(e.target));toc.classList.toggle('r4off',hit.size>0)},{rootMargin:'-100px 0px -40% 0px'});
    bands.forEach(b=>bo.observe(b));
  }

  /* reveal once on enter */
  const items=$$('.stk-g,.chart,.effc,.case-main .sh.has-n');
  if(RM.matches||!('IntersectionObserver' in window)){items.forEach(e=>e.classList.add('in','nofx'));return;}
  // already on screen at start: show at once, no animation (avoids a blink)
  items.forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight*.9&&r.height)e.classList.add('in','nofx')});
  root.classList.add('r4m');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2,rootMargin:'0px 0px -10% 0px'});
  items.forEach(e=>{if(!e.classList.contains('in'))io.observe(e)});
  // safety: anything scrolled past (fast jumps, hash links) is shown in its final state
  const safe=()=>items.forEach(e=>{if(e.classList.contains('in'))return;const r=e.getBoundingClientRect();if(r.height&&r.bottom<0){e.classList.add('in','nofx');io.unobserve(e)}});
  addEventListener('scroll',()=>{clearTimeout(safe.t);safe.t=setTimeout(safe,300)},{passive:true});
  addEventListener('hashchange',()=>setTimeout(safe,60));
  RM.addEventListener&&RM.addEventListener('change',()=>{if(RM.matches){root.classList.remove('r4m');items.forEach(e=>e.classList.add('in','nofx'))}});
})();
