/* cv-ds — animated cover of the «Дизайн-система» case (owner 2026-12-08, v4: labelled isometric token layers).
   Styles: v13-home.css, section «home cover: ds (.cvd)». On every entry into view: .in → the three plates rise
   bottom→top and the labels fade in (CSS, 0–1.4 s); then the 11 products of the case step every 0.8 s (data-i on .cvd →
   accent chip, product band, button and switch), and the plates flip Light/Dark (.is-dk) on some of them.
   Finam holds 2.4 s → 10.4 s loop; Take Profit (one dark mode) sits in a dark run.
   No JS / reduced motion → static frame (Finam accent, Light). */
(()=>{if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const DK=[3,4,5,8,9,10];
 document.querySelectorAll('.cvd').forEach(el=>{const cv=el.closest('.cv');if(!cv)return;el.classList.add('pre');let i=0,t=0;
  const set=k=>{i=k;if(k)el.dataset.i=k;else delete el.dataset.i;el.classList.toggle('is-dk',DK.includes(k))};
  const step=()=>{set((i+1)%11);t=setTimeout(step,i?800:2400)};
  new IntersectionObserver(es=>es.forEach(e=>{clearTimeout(t);cv.classList.toggle('cv-run',e.isIntersecting);
   if(e.isIntersecting){el.classList.add('in');t=setTimeout(step,1400+2400)}else{el.classList.remove('in');set(0)}}),{threshold:.35}).observe(cv)})})();
