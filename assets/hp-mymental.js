(()=>{
const root=document.querySelector('.hmm');
const I='img/mymental/hp/';
const Q=new URLSearchParams(location.search);
const RM=matchMedia('(prefers-reduced-motion: reduce)');

const P={
 plus:['24 20 24 24','<path d="M35 38V33H30C29.4477 33 29 32.5523 29 32C29 31.4477 29.4477 31 30 31H35V26C35 25.4477 35.4477 25 36 25C36.5523 25 37 25.4477 37 26V31H42C42.5523 31 43 31.4477 43 32C43 32.5523 42.5523 33 42 33H37V38C37 38.5523 36.5523 39 36 39C35.4477 39 35 38.5523 35 38Z"/>'],
 mic:['327 20 24 24','<path d="M334.939 22.3334C335.961 21.3187 337.376 20.751 339 20.751C340.624 20.751 342.039 21.3187 343.061 22.3334C344.081 23.3466 344.664 24.76 344.713 26.3732C344.736 27.1305 344.75 28.0014 344.75 29.001C344.75 30.0006 344.736 30.8715 344.713 31.6288C344.664 33.2419 344.081 34.6554 343.061 35.6685C342.039 36.6833 340.624 37.251 339 37.251C337.376 37.251 335.961 36.6833 334.939 35.6685C333.919 34.6554 333.336 33.2419 333.287 31.6288C333.264 30.8715 333.25 30.0006 333.25 29.001C333.25 28.0014 333.264 27.1305 333.287 26.3732C333.336 24.76 333.919 23.3466 334.939 22.3334ZM331.778 29.751C331.854 29.751 331.929 29.7554 332.003 29.7639C332.008 30.4639 332.02 31.0963 332.038 31.6669C332.095 33.5621 332.786 35.2917 334.059 36.5554C335.335 37.8235 337.076 38.501 339 38.501C340.924 38.501 342.665 37.8235 343.941 36.5554C345.214 35.2917 345.905 33.5621 345.962 31.6669C345.98 31.0943 345.992 30.4595 345.997 29.7565C346.046 29.7529 346.095 29.751 346.144 29.751H346.686C347.807 29.751 348.7 30.6845 348.671 31.7944C348.548 36.6278 345.568 40.1877 341.11 41.05C341.081 41.3309 341.048 41.6113 341.008 41.8917C340.914 42.5661 340.392 43.1783 339.61 43.2316C339.439 43.2433 339.236 43.251 339 43.251C338.764 43.251 338.562 43.2433 338.39 43.2316C337.608 43.1783 337.086 42.5661 336.993 41.8901C336.955 41.6167 336.922 41.3412 336.894 41.0656C332.392 40.2317 329.375 36.6585 329.251 31.7944C329.222 30.6845 330.115 29.751 331.236 29.751H331.778Z" fill-rule="evenodd" clip-rule="evenodd"/>'],
 mic32:['315 20 32 32','<path d="M325.586 23.1109C326.948 21.7579 328.834 21.001 331 21.001C333.166 21.001 335.052 21.7579 336.414 23.1109C337.774 24.4618 338.552 26.3464 338.617 28.4972C338.648 29.5069 338.667 30.6682 338.667 32.001C338.667 33.3337 338.648 34.495 338.617 35.5047C338.552 37.6555 337.774 39.5402 336.414 40.891C335.052 42.2441 333.166 43.001 331 43.001C328.834 43.001 326.948 42.2441 325.586 40.891C324.226 39.5402 323.448 37.6555 323.383 35.5047C323.352 34.495 323.333 33.3337 323.333 32.001C323.333 30.6682 323.352 29.5069 323.383 28.4972C323.448 26.3464 324.226 24.4618 325.586 23.1109ZM321.37 33.001C321.472 33.001 321.572 33.0068 321.67 33.0182C321.677 33.9515 321.694 34.7947 321.717 35.5555C321.794 38.0825 322.715 40.3886 324.411 42.0735C326.114 43.7643 328.435 44.6677 331 44.6677C333.565 44.6677 335.886 43.7643 337.589 42.0735C339.285 40.3886 340.206 38.0825 340.283 35.5555C340.306 34.792 340.323 33.9456 340.33 33.0083C340.394 33.0035 340.46 33.001 340.526 33.001H341.248C342.743 33.001 343.933 34.2456 343.895 35.7255C343.731 42.17 339.757 46.9166 333.814 48.0663C333.775 48.4408 333.73 48.8147 333.678 49.1885C333.552 50.0878 332.857 50.904 331.814 50.9751C331.585 50.9907 331.315 51.001 331 51.001C330.685 51.001 330.415 50.9907 330.187 50.9751C329.144 50.904 328.448 50.0877 328.324 49.1864C328.273 48.8219 328.23 48.4546 328.192 48.0871C322.19 46.9752 318.166 42.211 318.001 35.7255C317.963 34.2456 319.153 33.001 320.648 33.001H321.37Z" fill-rule="evenodd" clip-rule="evenodd"/>'],
 send:['327 128 24 24','<path d="M332.193 130.833C331.236 130.5 330.356 131.401 330.721 132.35C331.6 134.628 332.668 136.888 333.172 137.923C333.38 138.35 333.745 138.679 334.191 138.842L337.317 140L334.191 141.158C333.745 141.322 333.38 141.651 333.172 142.077C332.668 143.113 331.6 145.372 330.721 147.65C330.356 148.599 331.236 149.5 332.193 149.168C335.409 148.053 342.194 145.418 348.034 141.286C348.241 141.141 348.41 140.949 348.527 140.725C348.643 140.501 348.704 140.252 348.704 140C348.704 139.748 348.643 139.499 348.527 139.275C348.41 139.052 348.241 138.859 348.034 138.715C342.194 134.582 335.409 131.948 332.193 130.833Z"/>'],
 back:['8 10 24 24','<path d="M23.707 15.2929C23.3164 14.9024 22.6834 14.9024 22.2929 15.2929L16.2929 21.2929C15.9024 21.6834 15.9024 22.3164 16.2929 22.707L22.2929 28.707C22.6834 29.0975 23.3164 29.0975 23.707 28.707C24.0975 28.3164 24.0975 27.6834 23.707 27.2929L18.414 21.9999L23.707 16.707C24.0975 16.3164 24.0975 15.6834 23.707 15.2929Z"/>'],
 plan:['243 10 24 24','<path d="M246 13C244.895 13 244 13.8954 244 15V19C244 20.1046 244.895 21 246 21H250C251.105 21 252 20.1046 252 19V15C252 13.8954 251.105 13 250 13H246ZM250.38 16.2652C250.681 15.9424 250.664 15.4362 250.342 15.1345C250.019 14.8327 249.513 14.8497 249.211 15.1725L247.929 16.5436C247.614 16.88 247.087 16.8986 246.749 16.5852C246.426 16.2845 245.92 16.3031 245.619 16.6268C245.318 16.9506 245.337 17.4568 245.661 17.7574L246.855 18.8671C247.178 19.1671 247.683 19.1493 247.984 18.8273L250.38 16.2652Z" fill-rule="evenodd" clip-rule="evenodd"/><path d="M246 23C244.895 23 244 23.8954 244 25V29C244 30.1046 244.895 31 246 31H250C251.105 31 252 30.1046 252 29V25C252 23.8954 251.105 23 250 23H246ZM250 24.6H246C245.779 24.6 245.6 24.7791 245.6 25V29C245.6 29.2209 245.779 29.4 246 29.4H250C250.221 29.4 250.4 29.2209 250.4 29V25C250.4 24.7791 250.221 24.6 250 24.6Z" fill-rule="evenodd" clip-rule="evenodd"/><path d="M255.141 16.2C254.699 16.2 254.341 16.5581 254.341 17C254.341 17.4418 254.699 17.8 255.141 17.8H263.158C263.6 17.8 263.958 17.4418 263.958 17C263.958 16.5581 263.6 16.2 263.158 16.2H255.141Z"/><path d="M255.141 21.2C254.699 21.2 254.341 21.5581 254.341 22C254.341 22.4418 254.699 22.8 255.141 22.8H263.158C263.6 22.8 263.958 22.4418 263.958 22C263.958 21.5581 263.6 21.2 263.158 21.2H255.141Z"/><path d="M255.141 26.2C254.699 26.2 254.341 26.5581 254.341 27C254.341 27.4418 254.699 27.8 255.141 27.8H263.158C263.6 27.8 263.958 27.4418 263.958 27C263.958 26.5581 263.6 26.2 263.158 26.2H255.141Z"/>'],
 dots:['335 304 24 24','<path d="M341 314C342.105 314 343 314.895 343 316C343 317.105 342.105 318 341 318C339.895 318 339 317.105 339 316C339 314.895 339.895 314 341 314ZM347 314C348.105 314 349 314.895 349 316C349 317.105 348.105 318 347 318C345.895 318 345 317.105 345 316C345 314.895 345.895 314 347 314ZM353 314C354.105 314 355 314.895 355 316C355 317.105 354.105 318 353 318C351.895 318 351 317.105 351 316C351 314.895 351.895 314 353 314Z"/>'],
 up:['326 52 24 24','<path d="M338 60C338.265 60 338.52 60.1054 338.707 60.2929L344.707 66.2929C345.098 66.6834 345.098 67.3166 344.707 67.7071C344.317 68.0976 343.683 68.0976 343.293 67.7071L338 62.4142L332.707 67.7071C332.317 68.0976 331.683 68.0976 331.293 67.7071C330.902 67.3166 330.902 66.6834 331.293 66.2929L337.293 60.2929C337.48 60.1054 337.735 60 338 60Z" fill-rule="evenodd" clip-rule="evenodd"/>'],
 check:['40 145 12 12','<path d="M41.5 151.599L44.3014 154.099L50.5 147.9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'],
 chev:['310 205 24 24','<path d="M318.293 210.293C318.683 209.902 319.316 209.902 319.707 210.293L325.707 216.293C326.097 216.683 326.097 217.316 325.707 217.707L319.707 223.707C319.316 224.097 318.683 224.097 318.293 223.707C317.902 223.316 317.902 222.683 318.293 222.293L323.586 217L318.293 211.707C317.902 211.316 317.902 210.683 318.293 210.293Z"/>'],
 pause:['106 431.5 24 24','<path d="M111.5 449.5V437.5C111.5 436.119 112.619 435 114 435C115.381 435 116.5 436.119 116.5 437.5V449.5C116.5 450.881 115.381 452 114 452C112.619 452 111.5 450.881 111.5 449.5ZM119.5 449.5V437.5C119.5 436.119 120.619 435 122 435C123.381 435 124.5 436.119 124.5 437.5V449.5C124.5 450.881 123.381 452 122 452C120.619 452 119.5 450.881 119.5 449.5Z"/>'],
 play:['106 431.5 24 24','<path d="M111 436.4v14.2c0 1.2 1.3 1.9 2.3 1.3l11.4-7.1c.9-.6.9-2 0-2.6l-11.4-7.1c-1-.6-2.3.1-2.3 1.3z"/>']
};
const ic=(n,w=24,cls='')=>`<svg viewBox="${P[n][0]}" width="${w}" height="${w}" fill="currentColor" aria-hidden="true"${cls?` class="${cls}"`:''}>${P[n][1]}</svg>`;
const icCheck='<svg viewBox="40 145 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M41.5 151.599L44.3014 154.099L50.5 147.9"/></svg>';
const icLoader='<svg viewBox="0 0 32 32" width="32" height="32" fill="#8B8D9D" aria-hidden="true"><circle cx="5" cy="16" r="3"/><circle cx="16" cy="16" r="2.5" opacity=".7"/><circle cx="27" cy="16" r="2.5" opacity=".7"/></svg>';
const icTail='<svg class="tail" viewBox="301.6 20 33.8 12" aria-hidden="true"><path fill="#1C1D23" d="M322.89 22.8836C321.213 21.1027 320.175 20 318.5 20C316.825 20 315.787 21.1027 314.11 22.8836C314.074 22.9221 314.037 22.9609 314 23C312.999 24.0632 312.13 25.0962 311.32 26.0605C308.85 29 306.33 32 301.599 32H335.401C330.67 32 327.991 28.8109 325.68 26.0605C324.87 25.0962 324.001 24.0632 323 23C322.963 22.9609 322.926 22.9221 322.89 22.8836Z"/></svg>';
const icUp='<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10 8 5.5l4.5 4.5"/></svg>';

const G={
 sageo:{name:'Sageo',img:'sageo',tag:'RELATIONSHIP · FOR MEN',
  desc:'An AI Guru for building relationships on your terms whether you want to find the right woman, win back an ex, or restore intimacy',
  rate:'94%',cnt:'15,532 men started',
  sub:'Your personal AI guide for plan how&nbsp;<br>to Reconnect Emotionally and Physically',
  welcome:'<p>You\'ve taken the first step to understand what\'s really behind the distance and reconnect, and I\'ll guide you through the process.</p><p>I\'ve reviewed your quiz answers — now I need to understand your story through a short voice message.</p><p>Your voice answers will help me to master your personal strategy and tell you most accurate plan.</p>',
  story:'<p>Just speak from the heart</p><ul><li><b>Your exact age</b>, and your partner age.</li><li><b>How did it start</b> and when <br>did the problems begin?</li><li><b>How did it end? </b><br>(what happened + key moments)</li><li><b>What have you tried</b> to rebuild emotional disconnection and how did she react?</li><li><b>What do you want most <br>right now</b> and what are <br>you afraid you might do <br>when emotions spike?</li></ul>',
  ask:'<p>Just speak from the heart</p><ul><li>Your exact age and your partner\'s age</li><li>How did it start and when did the problems begin?</li><li>How did it end?<br>(what happened + key moments)</li><li>What have you tried since the breakup and how did she react?</li><li>What do you want most right<br>now and what are you afraid you might do when emotions spike?</li></ul>',
  voice:'Thank you for telling me this. It sounds like you’ve been carrying the distance on your own for a while.\nLet’s start small: for the next three days, notice one moment you felt close to her and write it down.',
  text:['I hear you. When did you last feel really close to her? A few words are enough.','That makes sense. What usually happens right before you two drift apart?','Thanks for being honest. One small step a day is enough for now.'],
  weeks:[['Diagnosis','Find our pattern'],['Talking again','Speak without blame'],['Closer','Bring back small rituals'],['The result','Review what changed']]},
 mary:{name:'Mary',img:'mary',tag:'RELATIONSHIP · FOR WOMEN',
  desc:'A warm AI Guru to help you find the right man, win your ex back, rekindle passion, or decide whether to stay <br>or move on',
  rate:'92%',cnt:'18,712 women started',
  sub:'Your personal AI guide for <b>Win Him Back Plan</b>',
  welcome:'<p>You’ve taken the first step toward winning back your loved one, and I’ll guide you through the process.<br><br>I’ve reviewed your quiz answers — <br>now I need to understand your story through a short voice message.<br><br>Your voice answers will help me to master your personal strategy and tell you most accurate plan.</p>',
  story:'<p>Just speak from the heart</p><ul><li><b>Your exact age</b>, and your ex’s age.</li><li><b>How did it start</b> and when did the problems begin?</li><li><b>How did it end? </b><br>(what happened + key moments)</li><li><b>What have you tried </b>since the breakup and how did he react?</li><li><b>What do you want most </b><br>right now and what <br>are you afraid you <br>might do when <br>emotions spike?</li></ul>',
  ask:'<p>Just speak from the heart</p><ul><li>Your exact age and your partner\'s age</li><li>How did it start and when did the problems begin?</li><li>How did it end?<br>(what happened + key moments)</li><li>What have you tried since the breakup and how did he react?</li><li>What do you want most right<br>now and what are you afraid you might do when emotions spike?</li></ul>',
  voice:'Thank you for sharing this. I can hear how much it still matters to you.\nFirst step: for the next three days, pause before you text him and write down what you want to say instead.',
  text:['I’m here. What do you miss most about the two of you?','That’s a lot to hold. What was the last thing he said to you?','Noticing that is already progress. Let’s take it one day at a time.'],
  weeks:[['Diagnosis','Find my pattern'],['Your ideal partner','Build his portrait'],['The turning point','Test if he\'s serious'],['The result','Debrief my date']]},
};
const WAVE=[11,13,7,27,11,17,7,17,11,13,19,9,11,13,7,15,5,13,7,11,11,19,7,25,11,13,7,17,11,13,29,9,11,13,7,15,5,13,7,11,11,13,7,27,11,17,7,17,11];

const st={scr:'list',g:'sageo',rec:false,t0:0,done:0,talk:false,busy:false,ti:0,plan:false};
const timers=new Set();
const later=(fn,ms)=>{const t=setTimeout(()=>{timers.delete(t);fn()},ms);timers.add(t);return t};
const clearAll=()=>{timers.forEach(clearTimeout);timers.clear();cancelAnimationFrame(recRaf);cancelAnimationFrame(playRaf);playing=null};
const now=()=>{const d=new Date();return d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')};
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const fmt2=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ava=(k,cls)=>`<span class="av ${cls}"><img src="${I}ava-${G[k].img}.webp" alt="" draggable="false"><i></i></span>`;
const tabs=(img,labels,a)=>`<nav class="tabs" aria-hidden="true"><img src="${I}${img}" alt=""><div class="lb">${labels.map((l,i)=>`<span${i===a?' class="a"':''}>${l}</span>`).join('')}</div></nav>`;
const chrome=`<img class="sb" src="${I}status.svg" alt="" aria-hidden="true"><div class="home" aria-hidden="true"></div>`;

const card=k=>{const g=G[k];return `<button class="card${k==='mary'?' m':''}" data-a="pick" data-g="${k}" aria-label="${g.name} AI — ${g.tag.toLowerCase()}. ${g.rate} positive, ${g.cnt}">
 <span class="nm gb">${g.name} AI</span><span class="tg">${g.tag}</span><span class="ds">${g.desc}</span>
 <span class="st"><b>${g.rate}</b><i>·</i><span>${g.cnt}</span></span></button>`};

root.innerHTML=`<div class="stage" data-g="sageo">
<section class="scr on" data-s="list" aria-label="AI Gurus">
 <h1 class="gl-h gb">AI Gurus</h1>
 <div class="gl-list">${card('sageo')}${card('mary')}</div>
 <div class="hint" role="status">${icUp}Tap a guru to start</div>
 ${tabs('tabs-gurus.svg',['Gurus','Chats','My Mental','Diary','Library'],0)}
</section>
<section class="scr wl" data-s="welcome" aria-label="Welcome">
 <img class="stars" src="${I}stars.svg" alt="" style="left:6px;top:-34px">
 <div class="ttl"><h1 class="gb"><em>Welcome!</em> I'm <span data-f="name"></span></h1><p data-f="sub"></p></div>
 <div class="bub" data-f="welcome"></div>
 <img class="fig" data-f="welcome-fig" alt="">
 <div class="grad"></div>
 <button class="cta" data-a="start">Let's Get Started</button>
</section>
<section class="scr chat" data-s="chat" aria-label="Chat">
 <img class="stars" src="${I}stars.svg" alt="" style="left:5px;top:99px">
 <div class="hd-blur" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
 <div class="hdr" data-hdr>
  <div class="l"><button class="bk" data-a="home" aria-label="Back to AI Gurus">${ic('back')}</button><div class="who"><span data-f="ava37"></span><span data-f="name"></span></div></div>
  <button class="pl-btn" data-a="plan" aria-haspopup="dialog" aria-expanded="false">${ic('plan')}<i class="dot"></i><span>My plan</span></button>
 </div>
 <div class="log" data-log aria-live="polite"></div>
 <div class="tabs-c">${tabs('tabs-chat.svg',['Guru','Chats','Diary','Library'],1)}</div>
 <div class="ov" aria-hidden="true"></div>
 <div class="intro" data-intro>
  <div class="home" aria-hidden="true"></div>
  <div class="ttl"><h1 class="gb"><em>Tell Me</em> Your Story</h1><p data-f="tap"></p></div>
  <div class="bub" data-f="story"></div>
  <img class="fig" data-f="story-fig" alt="">
  <div class="grad"></div>
  <div class="glass"></div>
 </div>
 <form class="cmp" data-cmp>
  <span class="plus" aria-hidden="true">${ic('plus')}</span>
  <div class="fld"><input class="inp" data-inp type="text" placeholder="Or text me" aria-label="Message" autocomplete="off" enterkeyhint="send"></div>
  <div class="rf" aria-live="off"><button type="button" class="x" data-a="cancel">Cancel</button><span class="tmr"><i aria-hidden="true"></i><span class="t" data-rt>0:00</span></span></div>
  <button type="submit" class="mic" data-mic aria-label="Record a voice message">${ic('mic',24,'i-mic')}${ic('send',24,'i-send')}${ic('mic32',32,'i-big')}</button>
 </form>
 <div class="scrim" data-a="planx"></div>
 <div class="plan" role="dialog" aria-modal="true" aria-labelledby="hm-plan-h" data-plan>${icTail}
  <div class="sh"><div class="hd"><h3 class="gb" id="hm-plan-h">Your plan</h3><span class="of" data-of>0 of 4</span><button class="cl" data-a="planx" aria-label="Close plan">${ic('up')}</button></div>
  <div class="pg"><i></i></div>
  <ol data-weeks></ol></div>
 </div>
</section>
${chrome}</div>`;

const S=root.querySelector('.stage'),$=s=>S.querySelector(s),$$=s=>[...S.querySelectorAll(s)];
const E={log:$('[data-log]'),cmp:$('[data-cmp]'),inp:$('[data-inp]'),mic:$('[data-mic]'),rt:$('[data-rt]'),plan:$('[data-plan]'),pb:$('.pl-btn'),hint:$('.hint'),chat:$('[data-s="chat"]'),hdr:$('[data-hdr]'),tabs:$('.tabs-c'),ov:$('.ov')};

/* fit: scale the 375-wide phone to the iframe; height follows the iframe. The story overlay keeps its hole around the composer. */
const fit=()=>{const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;const k=Math.min(w/375,h/640),H=h/k;
 root.style.setProperty('--k',k);root.style.setProperty('--h',H+'px');root.style.setProperty('--x',Math.max(0,(w-375*k)/2)+'px');
 const y=H-149,f=n=>+n.toFixed(3);
 E.ov.style.clipPath=`path(evenodd,"M0 0H375V${f(H)}H0Z M36 ${f(y)}C21.088 ${f(y)} 9 ${f(y+12.088)} 9 ${f(y+27)}C9 ${f(y+41.912)} 21.088 ${f(y+54)} 36 ${f(y+54)}H339C353.912 ${f(y+54)} 366 ${f(y+41.912)} 366 ${f(y+27)}C366 ${f(y+12.088)} 353.912 ${f(y)} 339 ${f(y)}Z")`};
fit();new ResizeObserver(fit).observe(root);

/* ---------- navigation ---------- */
function show(s){st.scr=s;$$('.scr').forEach(x=>{const on=x.dataset.s===s;x.classList.toggle('on',on);x.inert=!on});S.classList.toggle('story',s==='chat'&&!st.talk)}
function fill(){const g=G[st.g];S.dataset.g=st.g;
 $$('[data-f="name"]').forEach(e=>e.textContent=g.name);
 $('[data-f="sub"]').innerHTML=g.sub;
 $('[data-f="welcome"]').innerHTML=g.welcome;
 $('[data-f="story"]').innerHTML=g.story;
 $('[data-f="tap"]').innerHTML=st.g==='mary'?'Tap to voice record &nbsp;(up to 15 minutes)':'Tap to voice record (up to 15 minutes)';
 $('[data-f="welcome-fig"]').src=I+'welcome-'+g.img+'.webp';
 $('[data-f="story-fig"]').src=I+'story-'+g.img+'.webp';
 $('[data-f="ava37"]').innerHTML=ava(st.g,'a37');}
function pick(k){hintOff();st.g=k;fill();show('welcome');later(()=>$('[data-s="welcome"] .cta').focus({preventScroll:true}),30)}
function chrome2(talk){st.talk=talk;E.chat.classList.toggle('talk',talk);E.hdr.inert=!talk;E.tabs.inert=true;
 E.inp.placeholder=talk?'Ask me something...':'Or text me';S.classList.toggle('story',!talk&&st.scr==='chat')}
function reset(){clearAll();Object.assign(st,{rec:false,done:0,busy:false,ti:0,plan:false});
 E.cmp.classList.remove('rec','typed');E.inp.value='';E.chat.classList.remove('plan-open');E.pb.classList.remove('new');E.pb.setAttribute('aria-expanded','false');
 E.mic.setAttribute('aria-label','Record a voice message');E.log.innerHTML='';E.log.inert=false;E.cmp.inert=false;chrome2(false)}
function home(){reset();show('list');later(()=>$(`.card[data-g="${st.g}"]`).focus({preventScroll:true}),30)}
function start(){reset();planRender();show('chat');later(()=>E.mic.focus({preventScroll:true}),30)}

/* ---------- chat ---------- */
const toBottom=()=>{E.log.scrollTo({top:E.log.scrollHeight,behavior:RM.matches?'auto':'smooth'})};
function add(html,cls){const d=document.createElement('div');d.className=cls;d.innerHTML=html;E.log.appendChild(d);toBottom();return d}
const meta=()=>`<div class="meta">${ava(st.g,'a28')}<span>${G[st.g].name} · ${now()}</span>${ic('dots',24)}</div>`;
function talkMode(){if(st.talk)return;chrome2(true);add(`<div class="tx" style="white-space:normal">${G[st.g].ask}</div>${meta()}`,'msg ai');E.log.scrollTop=E.log.scrollHeight}
function reply(text,after){st.busy=true;const g=G[st.g];
 const th=add(`<div class="think">${g.name} thinking ${icLoader}</div>`,'msg');
 later(()=>{th.remove();const m=add(`<div class="tx"></div>${meta()}`,'msg ai');
  const tx=m.querySelector('.tx');
  const end=()=>{tx.textContent=text;st.busy=false;toBottom();after&&after()};
  if(RM.matches){end();return}
  let i=0;tx.setAttribute('aria-busy','true');
  const step=()=>{i=Math.min(text.length,i+2);tx.innerHTML=esc(text.slice(0,i))+'<span class="cur"></span>';
   if(i%24<2)E.log.scrollTop=E.log.scrollHeight;
   if(i<text.length)later(step,22);else{tx.removeAttribute('aria-busy');end()}};
  step()},RM.matches?600:1500)}

function sendText(){const v=E.inp.value.trim();if(!v||st.busy)return;
 talkMode();add(esc(v),'msg me');E.inp.value='';syncMic();
 const g=G[st.g];reply(g.text[st.ti++%g.text.length])}

let recRaf=0;
function recStart(){if(st.busy||st.rec)return;hintOff();talkMode();st.rec=true;st.t0=performance.now();E.cmp.classList.add('rec');E.rt.textContent='0:00';
 E.mic.setAttribute('aria-label','Stop and send voice message');
 const tick=t=>{const s=(t-st.t0)/1000;E.rt.textContent=fmt(s);if(s>=900){recStop(true);return}recRaf=requestAnimationFrame(tick)};
 recRaf=requestAnimationFrame(tick)}
function recStop(send){cancelAnimationFrame(recRaf);if(!st.rec)return;st.rec=false;E.cmp.classList.remove('rec');syncMic();
 if(!send){E.mic.focus({preventScroll:true});return}
 const dur=Math.max(1,Math.round((performance.now()-st.t0)/1000));
 const m=add(`<button class="pp" type="button" data-a="play" aria-label="Play voice message">${ic('play')}</button><div class="wv"><div class="bars">${WAVE.map(h=>`<i style="height:${h}px"></i>`).join('')}</div><small>${fmt2(dur)}</small></div>`,'msg vb');
 m.dataset.dur=dur;
 const g=G[st.g];reply(g.voice,()=>{if(st.done<1){st.done=1;planRender();E.pb.classList.add('new');
   add(`<button type="button" class="chip" data-a="plan">${icCheck}Week 1 · ${g.weeks[0][0]} done — see your plan</button>`,'msg chipw').style.alignSelf='center'}})}
function syncMic(){const typed=!!E.inp.value.trim();E.cmp.classList.toggle('typed',typed);
 if(!st.rec)E.mic.setAttribute('aria-label',typed?'Send message':'Record a voice message')}

/* voice bubble playback (visual only) */
let playRaf=0,playing=null;
function play(btn){const vb=btn.closest('.vb'),bs=[...vb.querySelectorAll('.bars i')],sm=vb.querySelector('small'),dur=+vb.dataset.dur;
 const stop=()=>{cancelAnimationFrame(playRaf);if(playing){playing.btn.innerHTML=ic('play');playing.btn.setAttribute('aria-label','Play voice message');playing.bs.forEach(b=>b.classList.remove('p'));playing.sm.textContent=fmt2(playing.dur)}playing=null};
 if(playing&&playing.btn===btn){stop();return}stop();
 playing={btn,bs,sm,dur};btn.innerHTML=ic('pause');btn.setAttribute('aria-label','Pause voice message');
 const t0=performance.now(),len=Math.min(dur,8)*1000;
 const tick=t=>{const p=Math.min(1,(t-t0)/len);const n=Math.round(p*bs.length);bs.forEach((b,i)=>b.classList.toggle('p',i<n));sm.textContent=fmt2(p*dur);
  if(p<1)playRaf=requestAnimationFrame(tick);else stop()};
 playRaf=requestAnimationFrame(tick)}

function planRender(){const g=G[st.g],d=st.done;
 $('[data-weeks]').innerHTML=g.weeks.map(([t,s],i)=>`<li class="${i<d?'dn':i===d?'cur':''}"><span class="ck">${icCheck}</span><span class="wr"><span class="wt"><b>Week ${i+1} · ${t}</b><small>${s}</small></span><span class="go">${ic('chev')}</span></span></li>`).join('');
 $('[data-of]').textContent=d+' of 4';$('.plan .pg').style.setProperty('--p',d?(92+(d-1)*(328-92)/3)+'px':'0px')}
let lastFocus=null;
function planOpen(){if(st.plan)return;st.plan=true;lastFocus=document.activeElement;E.pb.classList.remove('new');E.chat.classList.add('plan-open');E.pb.setAttribute('aria-expanded','true');
 E.hdr.inert=true;E.log.inert=true;E.cmp.inert=true;later(()=>$('.plan .cl').focus({preventScroll:true}),30)}
function planClose(){if(!st.plan)return;st.plan=false;E.chat.classList.remove('plan-open');E.pb.setAttribute('aria-expanded','false');
 E.hdr.inert=!st.talk;E.log.inert=false;E.cmp.inert=false;(lastFocus&&lastFocus.isConnected&&!lastFocus.closest('[inert]')?lastFocus:E.pb).focus({preventScroll:true})}

/* ---------- hint (?onb=1) ---------- */
function hintOff(){E.hint.classList.remove('on')}
if(Q.get('onb')==='1')later(()=>{if(st.scr==='list')E.hint.classList.add('on')},800);

/* ---------- events ---------- */
S.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 ({pick:()=>pick(b.dataset.g),home,start,plan:()=>st.plan?planClose():planOpen(),planx:planClose,cancel:()=>recStop(false),play:()=>play(b)}[a]||(()=>{}))()});
E.cmp.addEventListener('submit',e=>{e.preventDefault();if(st.rec){recStop(true);return}if(E.inp.value.trim())sendText();else if(e.submitter===E.mic)recStart()});
E.inp.addEventListener('input',syncMic);
E.inp.addEventListener('focus',hintOff);
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;
 if(st.plan)planClose();else if(st.rec)recStop(false);else if(st.scr==='welcome'||(st.scr==='chat'&&!st.talk))home()});
S.addEventListener('pointerdown',hintOff);
$$('.scr').forEach(x=>x.inert=!x.classList.contains('on'));
chrome2(false);

/* test API */
root._t={st,pick,start,home,recStart,recStop,sendText,planOpen,planClose,planRender,E};
})();
