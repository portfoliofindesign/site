/* cv-scripts — home cover of the «Скрипты и формулы» case (owner 2026-12-08).
   The animation itself is CSS (v13-home.css, section «home covers: options (.cvo) and scripts (.cvk)»); this only adds .cv-run
   while the card is on screen, so the loop starts from its first frame when the card comes into view and stops off-screen.
   No JS / prefers-reduced-motion → no .cv-run → the static final frame. */
(()=>{const cv=document.querySelector('.co .cv-scripts');
 if(!cv||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 new IntersectionObserver(es=>es.forEach(e=>cv.classList.toggle('cv-run',e.isIntersecting)),{threshold:.35}).observe(cv)})();
