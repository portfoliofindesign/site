/* v13-r7.js — case menu in the header of every case page (markup: .cnav > button.cnav-b + nav.cnav-p#cnav-l[hidden] > .cnav-sc).
   r9: links sit in company groups (.cnav-g); the keys walk all of them in DOM order (Финам 01–08, then the startups 09–12).
   The list scrolls inside .cnav-sc when the viewport is short; span.cnav-sb is the overlay thumb (shown while scrolling).
   Disclosure: click / Enter / Space toggles; ↓ on the button opens and focuses the first link; inside: ↑ ↓ Home End move,
   Esc closes and returns focus to the button; a click outside, Tab out of the menu or the header sliding away closes it. */
(()=>{
  const box=document.querySelector('.cnav');if(!box)return;
  const btn=box.querySelector('.cnav-b'),pan=box.querySelector('.cnav-p'),hdr=document.querySelector('header.hdr');
  if(!btn||!pan)return;
  const links=()=>[...pan.querySelectorAll('a')];
  const isOpen=()=>btn.getAttribute('aria-expanded')==='true';
  const open=focus=>{if(!isOpen()){btn.setAttribute('aria-expanded','true');pan.hidden=false;pan.classList.remove('on');void pan.offsetWidth;pan.classList.add('on');}
    if(focus){const l=links();(focus==='last'?l[l.length-1]:(pan.querySelector('[aria-current]')||l[0])).focus();}};
  const close=back=>{if(!isOpen())return;btn.setAttribute('aria-expanded','false');pan.hidden=true;pan.classList.remove('on');if(back)btn.focus();};
  btn.addEventListener('click',()=>isOpen()?close():open());
  btn.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();open('first');}
    else if(e.key==='ArrowUp'){e.preventDefault();open('last');}
    else if(e.key==='Escape'&&isOpen()){e.preventDefault();close(true);}});
  pan.addEventListener('keydown',e=>{
    const l=links(),i=l.indexOf(document.activeElement);
    if(e.key==='Escape'){e.preventDefault();close(true);}
    else if(e.key==='ArrowDown'){e.preventDefault();l[(i+1)%l.length].focus();}
    else if(e.key==='ArrowUp'){e.preventDefault();l[(i-1+l.length)%l.length].focus();}
    else if(e.key==='Home'){e.preventDefault();l[0].focus();}
    else if(e.key==='End'){e.preventDefault();l[l.length-1].focus();}});
  /* overlay scrollbar thumb: native bar hidden in CSS; thumb shows while the list scrolls, fades after 700 ms */
  const sc=pan.querySelector('.cnav-sc');
  if(sc){const sb=document.createElement('span');sb.className='cnav-sb';sb.setAttribute('aria-hidden','true');pan.appendChild(sb);let t=0;
    const place=show=>{const h=sc.clientHeight,H=sc.scrollHeight;if(H<=h+1){sb.classList.remove('on');sb.style.display='none';return}
      sb.style.display='';const th=Math.max(24,h*h/H);sb.style.height=th+'px';sb.style.transform=`translateY(${sc.offsetTop+(h-th)*sc.scrollTop/(H-h)}px)`;
      if(show){sb.classList.add('on');clearTimeout(t);t=setTimeout(()=>sb.classList.remove('on'),700)}};
    sc.addEventListener('scroll',()=>place(true),{passive:true});
    btn.addEventListener('click',()=>{if(isOpen())requestAnimationFrame(()=>place(true))});
    addEventListener('resize',()=>{if(isOpen())place(false)});}
  document.addEventListener('pointerdown',e=>{if(isOpen()&&!box.contains(e.target))close();});
  box.addEventListener('focusout',e=>{if(e.relatedTarget&&!box.contains(e.relatedTarget))close();});
  if(hdr)new MutationObserver(()=>{if(hdr.classList.contains('hide'))close();}).observe(hdr,{attributes:true,attributeFilter:['class']});
})();
