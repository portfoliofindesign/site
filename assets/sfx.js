(()=>{
  const KEY='sfx',SEL='a[href],button,[role="button"],summary,label[for],select,input[type="checkbox"],input[type="radio"],input[type="range"],[data-sfx]';
  const AC=window.AudioContext||window.webkitAudioContext;
  const RM=matchMedia('(prefers-reduced-motion: reduce)');
  let on;try{const v=localStorage.getItem(KEY);on=v===null?!RM.matches:v==='1'}catch(e){on=!RM.matches}
  let ctx=null,noise=null,out=null,lastHover=0,lastPress=0;

  /* toggle look: injected here so site.css stays untouched; header buttons already get their pill from .hdr-r button */
  const st=document.createElement('style');
  st.textContent='.sfx svg{display:block}.sfx[aria-pressed="false"] .sfx-on{display:none}.sfx[aria-pressed="false"] .sfx-off{display:inline}.sfx[aria-pressed="false"]{color:var(--ink-3)}';
  document.head.appendChild(st);

  const target=el=>{const t=el instanceof Element?el.closest(SEL):null;
    return t&&!t.closest('[data-sfx-off],.sfx')&&!t.matches(':disabled,[aria-disabled="true"]')?t:null};

  const ensure=()=>{ // call only from a gesture handler
    if(!on||!AC)return null;
    try{if(!ctx){ctx=new AC();const n=Math.floor(ctx.sampleRate*.12);noise=ctx.createBuffer(1,n,ctx.sampleRate);
        const d=noise.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
        const lim=ctx.createDynamicsCompressor();lim.threshold.value=-8;lim.knee.value=6;lim.ratio.value=12;lim.attack.value=.001;lim.release.value=.06;lim.connect(ctx.destination);out=ctx.createGain();out.gain.value=VOL;out.connect(lim);}
      if(ctx.state==='suspended')ctx.resume().catch(()=>{});}catch(e){ctx=null}
    return ctx};

  /* r20 — mechanical keyboard voice. A lubed, foam-dampened linear switch: the «thock».
     press  = bottom-out: tiny bright tick (stem hits housing) + short plastic ring (plate/case ~1.1 kHz) + low body (keycap cavity, falling 190→120 Hz)
     release= upstroke: the stem returns to the top housing — quieter, higher, shorter
     every keystroke varies a little in pitch and level, like real keys do */
  const P={
    thock:{tick:[3600,.9,.004,.022],ring:[1150,7,.022,.018],body:[190,118,.055,.11,900],rel:[2300,.003,.012,300,250,.02,.022]},
    creamy:{tick:[2600,.8,.003,.012],ring:[900,6,.03,.016],body:[160,104,.07,.12,700],rel:[1800,.003,.008,260,210,.025,.016]},
    clacky:{tick:[4800,1,.005,.03],ring:[1700,9,.018,.024],body:[240,170,.04,.08,1400],rel:[3200,.004,.016,420,340,.016,.03]},
    /* tactile (Holy Panda-like): a soft bump in the middle of travel, then the thock */
    tactile:{pre:[2200,1.6,.006,.014,.016],tick:[3400,.9,.004,.02],ring:[1050,7,.024,.016],body:[180,112,.06,.11,850],rel:[2100,.003,.011,290,240,.02,.02]},
    /* Topre / rubber dome «thonk»: muted, round, soft attack, almost no tick */
    topre:{tick:[1800,.7,.003,.006],ring:[700,4,.03,.01],body:[140,95,.085,.13,600,.006],rel:[1400,.003,.005,220,180,.03,.014]},
    /* clicky (Box Jade-like): crisp click jacket, two quick clicks */
    clicky:{pre:[5200,2.2,.004,.05,.0],tick:[4300,1.4,.005,.045],ring:[2100,10,.016,.02],body:[230,160,.04,.07,1500],rel:[4600,.004,.03,450,360,.014,.02]},
    /* ceramic keycaps «marble clack»: glassy high ring, short body */
    ceramic:{tick:[5600,1.2,.004,.03],ring:[2600,22,.05,.02],body:[300,230,.03,.06,2200],rel:[3800,.003,.014,520,430,.014,.02]},
    /* stabilized spacebar: deep, longer, a touch of stabilizer rattle */
    space:{tick:[2600,.8,.004,.018],ring:[620,6,.04,.016],body:[120,80,.1,.14,700],rattle:[3000,3,.008,.008,.012],rel:[1600,.004,.01,200,160,.035,.025]},
    /* typewriter: wooden thud plus a small metal ping of the typebar */
    typewriter:{tick:[3900,1,.006,.035],ring:[1300,5,.03,.02],body:[170,120,.07,.1,900],ping:[2950,.18,.012],rel:[2600,.004,.012,300,260,.02,.015]}};
  /* r20b: master volume (owner: too quiet) — ~+10 dB, a limiter after it keeps fast clicking from clipping */
  let VOL=3.2;
  let preset=P[window.SFX_PRESET]?window.SFX_PRESET:'ceramic'; /* owner picked 7 · ceramic */
  const burst=(t,f,q,dur,gain,type)=>{const s=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),g=ctx.createGain();
    s.buffer=noise;s.playbackRate.value=vary(.08);bp.type=type||'bandpass';bp.frequency.value=f;bp.Q.value=q;
    g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(1e-4,t+dur);
    s.connect(bp).connect(g).connect(out);s.onended=()=>{s.disconnect();bp.disconnect();g.disconnect()};
    s.start(t,Math.random()*.05);s.stop(t+dur+.01)};
  const body=(t,f0,f1,dur,gain,cut,atk)=>{const o=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();
    o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur*.7);
    lp.type='lowpass';lp.frequency.value=cut;
    g.gain.setValueAtTime(1e-4,t);g.gain.exponentialRampToValueAtTime(gain,t+(atk||.0025));g.gain.exponentialRampToValueAtTime(1e-4,t+dur);
    o.connect(lp).connect(g).connect(out);o.onended=()=>{o.disconnect();lp.disconnect();g.disconnect()};
    o.start(t);o.stop(t+dur+.01)};
  const ready=()=>on&&ctx&&ctx.state==='running'&&document.visibilityState==='visible';
  const vary=k=>1+(Math.random()*2-1)*k;

  const down=(lvl=1,pt=1)=>{const c=P[preset],k=vary(.04)*pt,v=vary(.12)*lvl;let t=ctx.currentTime+.003;
    if(c.pre){burst(t,c.pre[0]*k,c.pre[1],c.pre[2],c.pre[3]*v);t+=c.pre[4]||.012;}
    burst(t,c.tick[0]*k,c.tick[1],c.tick[2],c.tick[3]*v);
    burst(t+.001,c.ring[0]*k,c.ring[1],c.ring[2],c.ring[3]*v);
    body(t,c.body[0]*k,c.body[1]*k,c.body[2],c.body[3]*v,c.body[4],c.body[5]);
    if(c.rattle)burst(t+c.rattle[4],c.rattle[0]*k,c.rattle[1],c.rattle[2],c.rattle[3]*v);
    if(c.ping){const o=ctx.createOscillator(),g=ctx.createGain(),tp=t+.004;o.type='sine';o.frequency.value=c.ping[0]*vary(.01);
      g.gain.setValueAtTime(c.ping[2]*v,tp);g.gain.exponentialRampToValueAtTime(1e-4,tp+c.ping[1]);o.connect(g).connect(out);
      o.onended=()=>{o.disconnect();g.disconnect()};o.start(tp);o.stop(tp+c.ping[1]+.01);}};
  const up=(lvl=1)=>{const c=P[preset].rel,t=ctx.currentTime+.003,k=vary(.05),v=vary(.15)*lvl;
    burst(t,c[0]*k,1,c[1],c[2]*v);body(t,c[3]*k,c[4]*k,c[5],c[6]*v,1600);};
  /* hover: just the faint pre-travel brush of a keycap, very quiet */
  /* r20g: hover = ONE soft round «tock» (just the keycap body, no tick/ring layers — those read as a double hit);
     the same element can't re-trigger for 400 ms (layout shifts / animations under a still cursor) */
  let lastEl=null,lastElT=0;
  const hover=el=>{const now=performance.now();if(!ready()||now-lastHover<90)return;if(el===lastEl&&now-lastElT<400)return;lastHover=now;lastEl=el;lastElT=now;
    const c=P[preset],k=vary(.04);body(ctx.currentTime+.003,c.body[0]*1.7*k,c.body[1]*1.7*k,.035,c.body[3]*.75*vary(.1),2600,.002)};
  let held=null;
  const press=()=>{const now=performance.now();if(!ready()||now-lastPress<30)return;lastPress=now;down()};
  const release=()=>{if(ready())up()};

  /* gestures unlock audio (silently); a press on a target = downstroke, lifting the finger = upstroke */
  const unlock=()=>{ensure()};
  document.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;ensure();if(target(e.target)){held=e.pointerId;
    if(ctx&&ctx.state!=='running')ctx.resume().then(press).catch(()=>{});else press();}},true);
  const lift=e=>{if(held===null||e.pointerId!==held)return;held=null;release()};
  document.addEventListener('pointerup',lift,true);document.addEventListener('pointercancel',e=>{if(e.pointerId===held)held=null},true);
  document.addEventListener('keydown',unlock,true);
  document.addEventListener('touchend',unlock,{capture:true,passive:true});
  document.addEventListener('click',e=>{if(e.detail===0&&e.isTrusted&&target(e.target)){press();setTimeout(release,70)}},true); // keyboard Enter/Space
  document.addEventListener('pointerover',e=>{
    if(e.pointerType!=='mouse'||e.buttons!==0)return;
    const t=target(e.target);if(!t||t===target(e.relatedTarget))return;hover(t)},{passive:true});

  /* header toggle(s) */
  const sync=()=>document.querySelectorAll('.sfx').forEach(b=>{b.setAttribute('aria-pressed',String(on));
    const en=document.documentElement.lang==='en';b.title=on?(en?'Sound on':'Звук вкл'):(en?'Sound off':'Звук выкл')});
  const bind=()=>{sync();document.querySelectorAll('.sfx').forEach(b=>b.addEventListener('click',()=>{
    on=!on;try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}sync();
    if(on){ensure();if(ctx)(ctx.state==='running'?Promise.resolve():ctx.resume()).then(()=>{lastPress=0;press();setTimeout(release,80)}).catch(()=>{});}
    else if(ctx&&ctx.state==='running')ctx.suspend().catch(()=>{});}));
    document.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',()=>setTimeout(sync,0)));};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind();

  /* debug/QA hook (read-only) */
  window.__sfx={get on(){return on},get state(){return ctx?ctx.state:'none'},get preset(){return preset},get vol(){return VOL},set vol(v){VOL=+v;if(out)out.gain.value=VOL},set preset(v){if(P[v])preset=v},test(){ensure();if(ctx)ctx.resume().then(()=>{lastPress=0;press();setTimeout(release,80)})}};
})();
