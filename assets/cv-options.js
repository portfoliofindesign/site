/* cv-options — home cover of the «Опционы» case (owner 2026-12-08).
   The timeline is CSS (v13-home.css, section «home covers: options (.cvo) …» + «options cover v2»). This file
   1) adds .cv-run while the card is on screen, so the loop starts from its first frame and stops off-screen;
   2) while it runs, reads where the CSS cursor is and puts the dot on the payoff line, counts the P/L badge
      and marks the zone under the cursor (z-dn loss / z-up profit) so its fill brightens.
   Payoff at expiry = default strategy of hp-options (buy 140C, sell 2×150C, buy 145C), same geometry as the inline SVG.
   No JS / prefers-reduced-motion → no .cv-run → the static final frame (chart + summary chips, no cursor). */
(()=>{const cv=document.querySelector('.co .cv-options');
 if(!cv||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const pl=cv.querySelector('.cvo'),svg=pl&&pl.querySelector('.cvo-svg'),cur=pl&&pl.querySelector('.cvo-cur'),
  dot=pl&&pl.querySelector('.cvo-dot'),bd=pl&&pl.querySelector('.cvo-bd');if(!bd)return;
 const P0=129.5,P1=154.5,K=[[128.5,-429],[140,-429],[145,71],[150,1071],[155.5,1071]];
 const pr=x=>P0+x/600*(P1-P0),vy=v=>372+(v+650)/1900*(30-372);
 const pay=p=>{for(let i=1;i<K.length;i++)if(p<=K[i][0]){const[a,u]=K[i-1],[b,w]=K[i];return u+(w-u)*(p-a)/(b-a)}return 1071};
 const fmt=v=>(v<-.005?'−':v>.005?'+':'')+Math.abs(v).toFixed(2);
 let raf=0,last='';
 const tick=()=>{raf=requestAnimationFrame(tick);
  const x=new DOMMatrixReadOnly(getComputedStyle(cur).transform).e,v=pay(pr(x)),y=vy(v);
  dot.setAttribute('cy',y.toFixed(2));const up=v>=0;dot.setAttribute('fill',up?'#1d9169':'#e84144');
  const on=+getComputedStyle(cur).opacity>.01;pl.classList.toggle('z-dn',on&&!up);pl.classList.toggle('z-up',on&&up);
  const t=fmt(v);if(t!==last){bd.textContent=t;last=t}bd.classList.toggle('up',up);
  const m=svg.getScreenCTM(),r=pl.getBoundingClientRect();if(!m)return;
  const sx=m.a*x+m.e-r.left,sy=m.d*y+m.f-r.top,w=bd.offsetWidth,h=bd.offsetHeight;
  const top=sy-h-12<8?sy+12:sy-h-12;
  bd.style.transform=`translate(${Math.max(6,Math.min(r.width-w-6,sx-w/2)).toFixed(1)}px,${top.toFixed(1)}px)`};
 new IntersectionObserver(es=>es.forEach(e=>{cv.classList.toggle('cv-run',e.isIntersecting);
  cancelAnimationFrame(raf);if(e.isIntersecting)raf=requestAnimationFrame(tick);else pl.classList.remove('z-dn','z-up')}),{threshold:.35}).observe(cv)})();
