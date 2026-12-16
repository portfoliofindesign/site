/* v13-compact.js — compact presentation for the 5 case pages (variant A). Loaded after site.js, no modules, works on file://.
   .ctabs   decisions / steps / versions as tabs.
            Markup: div.ctabs[data-label="Решения"][data-next="Следующее решение"] > .ctabs-p[id][data-tab="Короткое имя"] × N
            (a panel is usually article.dec or a div with its own h3). JS builds the tablist (mono index + short name) and a
            prev/next row at the end of every panel. Without JS all panels stay visible in reading order.
            Keyboard: ←/→/Home/End move between tabs (roving tabindex), Enter/Space on prev/next.
            Deep links: #<panel id>, or any id inside a panel, opens that tab. Choosing a tab writes #<panel id> with
            replaceState (no jump, no history spam). Hidden panels use hidden="until-found" where the browser supports it,
            so Ctrl+F finds text in a closed tab and opens it (beforematch).
            On show: a resize event is dispatched, so inserts that started hidden (chatw, sigevo, cmpstory, optba) re-measure.
   #hash    A target inside a closed details.more or a hidden tab is revealed before scrolling: on load, on hashchange and
            on in-page link clicks (e.g. «Откуда знаю» → #rx-…, the hero step links → a step tab). */
(()=>{
const $$=(s,c=document)=>[...c.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const UF='onbeforematch' in document.documentElement;
const pad=k=>String(k+1).padStart(2,'0');
const bump=()=>requestAnimationFrame(()=>dispatchEvent(new Event('resize')));

$$('.ctabs').forEach((box,gi)=>{
  const panels=$$(':scope>.ctabs-p',box);if(panels.length<2)return;
  box.classList.add('on');if(UF)box.classList.add('uf');
  const n=panels.length,next=box.dataset.next||'Дальше';
  const list=document.createElement('div');list.className='ctabs-l';list.setAttribute('role','tablist');list.setAttribute('aria-label',box.dataset.label||'Разделы');
  const tabs=panels.map((p,k)=>{if(!p.id)p.id='ct'+gi+'-'+k;
    const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.id='tab-'+p.id;b.setAttribute('aria-controls',p.id);
    const i=document.createElement('span');i.className='n';i.textContent=pad(k);const t=document.createElement('span');t.className='t';t.textContent=p.dataset.tab||('Часть '+(k+1));
    b.append(i,t);list.appendChild(b);
    p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',b.id);p.tabIndex=0;
    return b;});
  box.insertBefore(list,panels[0]);
  const edge=()=>{const sc=list.scrollWidth>list.clientWidth+1;list.classList.toggle('sc',sc&&list.scrollLeft+list.clientWidth<list.scrollWidth-4);list.classList.toggle('sl',sc&&list.scrollLeft>4);};
  list.addEventListener('scroll',edge,{passive:true});addEventListener('resize',edge);requestAnimationFrame(edge);
  let cur=-1;
  const hash=k=>{try{history.replaceState(history.state,'','#'+panels[k].id)}catch(e){}};
  const sel=(k,o={})=>{if(k===cur&&!o.force){if(o.hash)hash(k);return;}cur=k;
    tabs.forEach((b,j)=>{const on=j===k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;
      const p=panels[j];if(on)p.removeAttribute('hidden');else if(UF)p.setAttribute('hidden','until-found');else p.hidden=true;});
    const b=tabs[k];const L=list.scrollLeft,W=list.clientWidth,x=b.offsetLeft-list.offsetLeft;   // keep the active tab in view in the scrolling strip (390), page untouched
    if(x<L||x+b.offsetWidth>L+W)list.scrollLeft=Math.max(0,x-24);
    if(o.hash)hash(k);
    bump();};
  panels.forEach((p,k)=>{p._sel=()=>sel(k);
    if(UF)p.addEventListener('beforematch',()=>sel(k));
    const nav=document.createElement('nav');nav.className='ctabs-n';nav.setAttribute('aria-label',(box.dataset.label||'Разделы')+': соседние');
    const mk=(j,cls,lbl)=>{const b=document.createElement('button');b.type='button';b.className=cls;
      const l=document.createElement('span');l.className='lbl';l.textContent=lbl;const t=document.createElement('span');t.className='t';t.textContent=panels[j].dataset.tab||'';
      b.append(l,t);b.addEventListener('click',()=>{sel(j,{hash:true});
        const top=list.getBoundingClientRect().top;if(top<0||top>innerHeight*.5)list.scrollIntoView({block:'start',behavior:RM.matches?'auto':'smooth'});
        tabs[j].focus({preventScroll:true});});return b;};
    nav.appendChild(document.createElement('span'));
    if(k<n-1)nav.appendChild(mk(k+1,'nx',next+' →'));
    /* r15: no prev/next footer under a panel — the tab bar is pinned while reading (owner) */});
  /* r15: when the tab bar is pinned, a switch brings the new panel's heading right under the bar (no jump to a random spot of a longer/shorter panel) */
  const toTop=k=>{const lb=list.getBoundingClientRect();if(getComputedStyle(list).position!=='sticky'||lb.top>Math.max(0,parseFloat(getComputedStyle(list).top)||0)+1)return;
    const pt=panels[k].getBoundingClientRect().top;scrollTo({top:scrollY+pt-lb.height-(lb.top>0?lb.top:0)-24,behavior:'auto'});};
  tabs.forEach((b,k)=>{b.addEventListener('click',()=>{sel(k,{hash:true});toTop(k);});
    b.addEventListener('keydown',e=>{let j=null;if(e.key==='ArrowRight')j=(k+1)%n;if(e.key==='ArrowLeft')j=(k-1+n)%n;if(e.key==='Home')j=0;if(e.key==='End')j=n-1;
      if(j!==null){e.preventDefault();sel(j,{hash:true});tabs[j].focus();}});});
  const h=decodeURIComponent(location.hash.slice(1));const t=h&&document.getElementById(h);
  const start=t?panels.findIndex(p=>p.contains(t)):-1;
  sel(start<0?Math.max(0,panels.findIndex(p=>p.hasAttribute('data-on'))):start,{force:true});
});

/* reveal a target hidden in a closed «подробнее» or a hidden tab; returns true if something had to open */
const reveal=el=>{let ch=false;for(let a=el;a&&a!==document.body;a=a.parentElement){
  if(a.tagName==='DETAILS'&&!a.open){a.open=true;ch=true;}
  if(a.classList.contains('ctabs-p')&&a.hasAttribute('hidden')&&a._sel){a._sel();ch=true;}}return ch;};
const jump=(id,smooth)=>{const el=id&&document.getElementById(id);if(!el)return false;reveal(el);
  const pt=()=>parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
  const fix=()=>{const d=el.getBoundingClientRect().top-pt();if(Math.abs(d)>8)el.scrollIntoView({block:'start'});};   // sections above may render their real height on the way (content-visibility)
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const sm=smooth&&!RM.matches;el.scrollIntoView({block:'start',behavior:sm?'smooth':'auto'});
    if(sm){let t=setTimeout(fix,1400);addEventListener('scrollend',()=>{clearTimeout(t);fix();},{once:true});}else setTimeout(fix,300);}));return true;};
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="#"]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;
  const u=new URL(a.href,location.href);if(u.pathname!==location.pathname||!u.hash||u.hash==='#top')return;
  const el=document.getElementById(decodeURIComponent(u.hash.slice(1)));if(!el)return;
  let hid=false;for(let x=el;x&&x!==document.body;x=x.parentElement)if((x.tagName==='DETAILS'&&!x.open)||(x.classList.contains('ctabs-p')&&x.hasAttribute('hidden'))){hid=true;break;}
  if(!hid)return;e.preventDefault();try{history.pushState(null,'',u.hash)}catch(_){}jump(el.id,true);});
addEventListener('hashchange',()=>jump(decodeURIComponent(location.hash.slice(1)),true));
if(location.hash.length>1&&location.hash!=='#top'){const id=decodeURIComponent(location.hash.slice(1));jump(id,false);addEventListener('load',()=>jump(id,false),{once:true});}
})();
