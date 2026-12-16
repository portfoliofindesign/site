(()=>{
// Frame-2 lines: vector paths of set 1:96807 (Line 1/2/3/Line), [path, x, y in Default, stroke join]
const LINES={GAZP:["M926 44.39L909.55 59.85L898.66 68.24L887.78 66.47L876.89 54.1L855.12 71.77L833.35 85.02L811.57 89.44L800.69 111.08L789.8 123L778.91 113.73L768.03 97.38L757.14 82.37L746.26 43.5L735.37 47.48L724.48 44.39L702.71 44.39L680.94 48.8L659.17 51.45L637.4 41.74L615.62 39.09L593.85 34.67L572.08 28.05L550.31 26.72L528.53 32.9L517.65 54.1L506.76 64.7L495.88 40.41L484.99 46.15L463.22 51.45L441.45 55.87L419.67 50.57L397.9 68.24L376.13 70L354.36 77.07L332.58 95.62L310.81 71.77L289.04 42.62L267.27 38.2L245.5 45.27L223.72 61.17L201.95 62.05L180.18 54.99L158.41 62.94L136.63 30.3L114.86 30.3L93.09 55.04L71.32 34.77L49.54 25.94L27.77 23.29L0 0",-425.00,199.00,"round"],AFLT:["M926.5 23.55L910.05 44.15L899.17 55.33L888.28 52.98L877.4 36.5L855.62 60.04L833.85 77.7L812.08 83.59L801.2 112.43L790.31 128.32L779.43 115.96L768.54 94.18L757.66 74.17L746.77 22.37L735.89 27.67L725 23.55L703.23 23.55L681.46 29.43L659.69 32.96L637.92 20.01L616.15 16.48L594.38 10.6L572.61 1.77L550.84 0L529.07 8.24L518.18 36.5L507.3 50.62L496.41 18.25L485.53 25.9L463.76 32.96L441.99 38.85L420.22 31.79L398.45 55.33L376.68 57.69L354.91 67.1L333.14 91.83L311.37 60.04L289.6 21.19L267.83 15.3L246.06 24.72L224.29 45.91L202.51 47.09L180.74 37.67L158.97 48.27L137.2 40.03L115.43 40.03L93.66 72.99L71.89 81.23L50.12 69.46L28.35 115.93L0 201.5",-425.50,18.00,"round"],SBER:["M926.06 23.85L901.3 44.72L884.91 56.06L868.52 53.67L852.13 36.97L819.36 60.83L786.59 78.72L753.81 84.68L737.42 113.9L721.04 130L704.65 117.48L688.26 95.41L671.88 75.14L655.49 22.66L639.1 28.03L622.71 23.85L589.94 23.85L557.16 29.82L524.39 33.39L491.62 20.28L458.84 16.7L426.07 10.73L393.29 1.79L360.52 0L327.74 8.35L311.36 36.97L294.97 51.28L278.58 18.49L262.2 26.24L229.42 33.39L196.65 39.36L163.87 32.2L131.1 56.06L98.32 58.44L65.55 27.98L32.77 103.03L0 153.83",-425.06,66.00,"round"],ROSN:["M924 140.5L912 196L900 157L888 157L876 188L864 215L852 204L840 212L828 186L816 177L804 146L792 154L780 185L768 194.5L756 193L744 177L732 220L720 166L708 166L696 164L684 174L672 125L660 102.5L648 82L636 57L624 40L612 47L600 78L588 69L576 44L564 0L552 7L540 30L528 37L516 34L504 25L492 41L480 23L468 56L456 64L444 64L432 59L420 70.5L408 42.5L396 37L384 55L372 61L360 71.5L348 79L336 46L324 21L312 30L300 52L288 57L276 32L264 53L252 32L240 39L228 50L216 76L204 125L192 189L180 143L168 162L156 128L144 141.5L132 150L120 181L108 181L96 165L84 169L72 159L60 150L48 172L36 182L24 191L12 165L0 174",-424.00,35.00,"miter"]};
const BADGE=[{AFLT:[28.12,"+ 24,50%"],SBER:[141.22,"+ 11,44%"],ROSN:[183.4,"+ 2,53%"],GAZP:[209.43,"−5,14%"]},
 {AFLT:[60.44,"+ 22,50%"],SBER:[126.86,"+ 12,32%"],ROSN:[191.48,"+ 2,10%"],GAZP:[232.77,"−6,86%"]},
 {AFLT:[119.68,"+ 12,32%"],SBER:[121.47,"+ 12,44%"],ROSN:[172.63,"+ 3,12%"],GAZP:[277.65,"−8,14%"]},
 {AFLT:[119.68,"+ 14,50%"],SBER:[121.47,"+ 11,44%"],ROSN:[161.86,"+ 4,53%"],GAZP:[277.65,"−5,14%"]},
 {AFLT:[101.72,"+ 15,80%"],SBER:[113.39,"+ 12,11%"],ROSN:[154.68,"+ 5,89%"],GAZP:[264.18,"−4,32%"]},
 {AFLT:[83.77,"+ 16,32%"],SBER:[108.9,"+ 11,78%"],ROSN:[169.04,"+ 4,24%"],GAZP:[250.72,"−3,89%"]},
 {AFLT:[81.08,"+ 16,32%"],SBER:[107.11,"+ 11,78%"],ROSN:[180.71,"+ 2,11%"],GAZP:[249.82,"−5,01%"]},
 {AFLT:[78.39,"+ 15,23%"],SBER:[99.03,"+ 12,66%"],ROSN:[189.69,"+ 1,78%"],GAZP:[247.13,"−5,01%"]},
 {AFLT:[73.0,"+ 16,53%"],SBER:[91.85,"+ 13,66%"],ROSN:[212.13,"+ 1,24%"],GAZP:[242.64,"−4,22%"]},
 {AFLT:[63.13,"+ 16,93%"],SBER:[84.67,"+ 13,98%"],ROSN:[206.74,"+ 1,78%"],GAZP:[235.46,"−2,12%"]},
 {AFLT:[53.26,"+ 17,93%"],SBER:[94.54,"+ 11,44%"],ROSN:[214.82,"+ 1,24%"],GAZP:[228.28,"−1,12%"]},
 {AFLT:[41.59,"+ 18,01%"],SBER:[99.03,"+ 10,23%"],ROSN:[191.48,"+ 2,53%"],GAZP:[219.31,"−0,87%"]},
 {AFLT:[54.15,"+ 13,65%"],SBER:[99.93,"+ 10,89%"],ROSN:[166.35,"+ 4,24%"],GAZP:[229.18,"−1,76%"]},
 {AFLT:[56.85,"+ 14,50%"],SBER:[92.75,"+ 11,44%"],ROSN:[163.66,"+ 4,67%"],GAZP:[230.97,"−2,35%"]},
 {AFLT:[44.28,"+ 15,60%"],SBER:[82.87,"+ 12,78%"],ROSN:[195.97,"+ 2,53%"],GAZP:[222.0,"−1,76%"]},
 {AFLT:[29.02,"+ 16,75%"],SBER:[72.1,"+ 13,56%"],ROSN:[149.3,"+ 4,11%"],GAZP:[209.43,"−0,84%"]}];
const IMG='img/hp/cmpstory/';
const DUR=8000;                      // .Stories / Track: Start → Filled, SMART_ANIMATE 8000 ms LINEAR
const S=245.51/375;                  // phone screen units → story px
const bez=(x1,y1,x2,y2)=>{const cx=3*x1,bx=3*(x2-x1)-cx,ax=1-cx-bx,cy=3*y1,by=3*(y2-y1)-cy,ay=1-cy-by;
  const X=t=>((ax*t+bx)*t+cx)*t,Y=t=>((ay*t+by)*t+cy)*t,dX=t=>(3*ax*t+2*bx)*t+cx;
  return p=>{if(p<=0)return 0;if(p>=1)return 1;let t=p;for(let i=0;i<8;i++){const e=X(t)-p,d=dX(t);if(Math.abs(e)<1e-6||!d)break;t-=e/d}return Y(Math.min(1,Math.max(0,t)))}};
const OUT=bez(0,0,.58,1),LIN=p=>Math.min(1,Math.max(0,p));
const lerp=(a,b,p)=>a+(b-a)*p;
// keyframed track: segs = [[t0,dur,toState,ease]], instant when dur=0
const track=(t,init,segs)=>{let s=init;for(const [t0,d,to,e] of segs){if(t<t0)break;const p=d?(e||OUT)((t-t0)/d):1;
  if(p>=1){s=Object.assign({},s,to);continue}const n={};for(const k in s)n[k]=k in to?lerp(s[k],to[k],p):s[k];return n}return s};

const RING=11.24*S;                  // pressed state: OUTSIDE stroke 11.24 @ .16
const TT=[
 ['Сравнивайте<br>инструменты<br>на одном графике','Добавляйте на график сразу<br>несколько инструментов — это<br>удобно для анализа и поиска<br>лучших возможностей'],
 ['Кто растёт<br>быстрее','Сравните бумаги в процентах<br>на одном графике и посмотрите,<br>какие растут быстрее,<br>а какие отстают'],
 ['Добавляйте<br>инструменты<br>в пару кликов','Нажмите «+», найдите нужный<br>актив и добавьте его на график'],
 ['Простая настройка<br>и контроль визуала','Скрывайте ненужные линии, меняйте<br>цвета и стили графиков. Настройте всё<br>так, как вам удобно для анализа']];
const copy=i=>`<p class="cst-tt">${TT[i][0]}</p><p class="cst-tx">${TT[i][1]}</p>`;
const img=(src,cls,extra='')=>`<img src="${IMG}${src}" class="${cls}" alt="" decoding="async" draggable="false"${extra}>`;
const SER=[['AFLT','#7e57fe','#7e57fe','#fff'],['SBER','#26c69a','#26c69a','#1a1a1f'],['ROSN','#ff6b6e','#ff6b6e','#1a1a1f'],['GAZP','#4946fb','#4441fc','#fff']];
const X='M 10.6908 21.3816 C 16.5951 21.3816 21.3816 16.5951 21.3816 10.6908 C 21.3816 4.7864 16.5951 0 10.6908 0 C 4.7864 0 0 4.7864 0 10.6908 C 0 16.5951 4.7864 21.3816 10.6908 21.3816 Z M 7.6311 6.6234 C 7.3528 6.3451 6.9015 6.3451 6.6232 6.6234 C 6.3448 6.9017 6.3448 7.353 6.6232 7.6313 L 9.6828 10.691 L 6.6232 13.7506 C 6.3448 14.0289 6.3448 14.4802 6.6232 14.7585 C 6.9015 15.0369 7.3528 15.0369 7.6311 14.7585 L 10.6907 11.6989 L 13.7504 14.7585 C 14.0287 15.0369 14.48 15.0369 14.7583 14.7585 C 15.0366 14.4802 15.0366 14.0289 14.7583 13.7506 L 11.6987 10.691 L 14.7583 7.6313 C 15.0366 7.353 15.0366 6.9017 14.7583 6.6234 C 14.48 6.3451 14.0287 6.3451 13.7504 6.6234 L 10.6907 9.683 L 7.6311 6.6234 Z';
const XC='M 7.6333 6.6296 C 7.355 6.3512 6.9037 6.3512 6.6254 6.6296 C 6.3471 6.9079 6.3471 7.3592 6.6254 7.6375 L 9.6851 10.6971 L 6.6254 13.7568 C 6.3471 14.0351 6.3471 14.4864 6.6254 14.7647 C 6.9037 15.043 7.355 15.043 7.6333 14.7647 L 10.693 11.705 L 13.7526 14.7647 C 14.0309 15.043 14.4822 15.043 14.7605 14.7647 C 15.0389 14.4864 15.0389 14.0351 14.7605 13.7568 L 11.7009 10.6971 L 14.7605 7.6375 C 15.0389 7.3592 15.0389 6.9079 14.7605 6.6296 C 14.4822 6.3512 14.0309 6.3512 13.7526 6.6296 L 10.693 9.6892 L 7.6333 6.6296 Z';

function build(root){
 const paths=SER.map(([k,c])=>{const [d,x,y,j]=LINES[k];return `<path d="${d}" transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="${j}" stroke-linecap="round"/>`}).join('');
 const tag='<svg viewBox="0 0 52.96 18.18"><path d="M3.14 0H49.37A3.59 3.59 0 0 1 52.96 3.59V14.59A3.59 3.59 0 0 1 49.37 18.18H3.14L0 9.09Z" fill="currentColor"/></svg>';
 const badges=SER.map(([k,,b,f])=>`<div class="cst-pl" data-k="${k}"><i class="ln" style="position:absolute;left:0;top:8.64px;height:.9px;background:repeating-linear-gradient(90deg,${b} 0 .8976px,transparent .8976px 2.6927px)"></i><span class="cst-tk" style="background:${b};color:${f}">${k}</span><span class="cst-pc" style="color:${b}">${tag}<span class="o" style="color:${f}"></span><span class="n" style="color:${f}"></span></span></div>`).join('');
 root.innerHTML=`<div class="cst-ph"><div class="cst-sc"><div class="cst-st" role="group" aria-roledescription="сторис" aria-label="Онбординг ребазированных графиков: 4 сторис">
 <div class="cst-f cst-f1">${img('f1-glow.webp','cst-full cst-scr g')}${copy(0)}${img('f1-l1341.webp','cst-full cst-scr l')}${img('f1-l1342.webp','cst-full cst-scr l')}${img('f1-l1345.webp','cst-full cst-scr l')}</div>
 <div class="cst-f cst-f2">${copy(1)}<div class="cst-ch"><svg width="496" height="340" viewBox="0 0 496 340"><defs><clipPath id="cstclip"><rect width="320" height="347"/></clipPath></defs><g clip-path="url(#cstclip)"><g class="mv">${paths}</g></g></svg></div><div class="cst-bd">${badges}</div>${img('f2-glow.webp','cst-full cst-scr')}</div>
 <div class="cst-f cst-f3">${img('f3-bg.webp','cst-full')}${copy(2)}<div class="cst-scn">${img('s3-a.webp','b')}${img('s3-b.webp','b nb')}<i class="cst-ov"></i>${img('s3-rct.webp','rc')}<i class="cst-ov b"></i>${img('s3-search.webp','sh gs')}${img('s3-search-p.webp','sh gsp')}<i class="cst-tp"></i></div>${img('bezel.webp','cst-bz')}</div>
 <div class="cst-f cst-f4">${img('f4-glow.webp','cst-full cst-scr g')}${copy(3)}<div class="cst-scn">${img('s4-a.webp','b')}<i class="cst-ov"></i>${img('s4-cmp.webp','sh cm')}${img('s4-cmp-p.webp','sh cmp')}${img('s4-set1.webp','sh s1')}${img('s4-set2.webp','sh s2')}<i class="cst-tp"></i></div>${img('bezel.webp','cst-bz')}</div>
 <div class="cst-nav">${[0,1,2,3].map(i=>`<span class="cst-tr${i===0?' a':i===3?' z':''}" style="left:${(12.22+i*83.235).toFixed(2)}px"><i></i></span>`).join('')}</div>
 <button class="cst-x" type="button" aria-label="Закрыть сторис"><svg viewBox="0 0 21.38 21.38"><path class="o" fill-rule="evenodd" d="${X}"/><path class="c" fill-rule="evenodd" d="${XC}"/></svg></button>
 <div class="cst-end"><p>Сторис закрыты</p><button class="cst-re" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>Смотреть снова</button></div>
 </div></div></div>`;
 const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
 const F=qa('.cst-f'),bars=qa('.cst-tr i'),nav=q('.cst-nav'),xb=q('.cst-x');
 const set=(el,tx,ty,o)=>{el.style.transform=`translate(${tx}px,${ty}px)`;if(o!=null)el.style.opacity=o};
 // ----- frame renderers (t = ms since the story frame was shown) -----
 const f1g=q('.cst-f1 .g'),f1l=qa('.cst-f1 .l');
 const r1=t=>{const p=root._gp!=null?root._gp:OUT((t-10)/4500);set(f1g,-65.56*(1-p),2.76*(1-p),.5+.5*p);           // Group 1343 Default → Variant2, SA 4500 ease-out, rotated instance
  [200,700,1200].forEach((t0,i)=>{const p=OUT((t-t0)/400);set(f1l[i],0,30.55*(1-p),p)})};   // Component 2 (1:96772): A200/A100/A100 → SA 400 ease-out
 const XK=[-425,-434,-468,-473,-484,-492,-497,-509,-521,-533,-544,-557,-568,-579,-593,-607],DK=[400,700,200,250,150,150,200,250,150,250,250,250,250,250,250];
 const mv=q('.cst-f2 .mv'),pls=qa('.cst-pl');const tk=qa('.cst-pl .ln');
 // Set 1:96807: 16 variants, A1 ms → SMART_ANIMATE LINEAR (DK); lines translate (XK), badges move, texts cross-fade
 const r2=t=>{let i=0,p=0,tt=t-1;if(tt>0)for(i=0;i<DK.length;i++){p=Math.min(1,Math.max(0,tt/DK[i]));if(p<1)break;tt-=DK[i]+1}   // each variant waits 1 ms
  if(i>=DK.length){i=DK.length-1;p=1}
  mv.setAttribute('transform',`translate(${(lerp(XK[i],XK[i+1],p)-XK[0]).toFixed(2)} 0)`);
  SER.forEach(([k],n)=>{const A=BADGE[i][k],Z=BADGE[i+1][k];pls[n].style.top=(273.36+lerp(A[0],Z[0],p)).toFixed(2)+'px';
   const so=pls[n].querySelector('.o'),sn=pls[n].querySelector('.n');if(so.textContent!==A[1])so.textContent=A[1];if(sn.textContent!==Z[1])sn.textContent=Z[1];
   const same=A[1]===Z[1];so.style.opacity=same?0:(1-p).toFixed(3);sn.style.opacity=same?1:p.toFixed(3)})};
 const tp3=q('.cst-f3 .cst-tp'),ov3=q('.cst-f3 .cst-ov'),ov3b=q('.cst-f3 .cst-ov.b'),rc3=q('.cst-f3 .rc'),gs=q('.cst-f3 .gs'),gsp=q('.cst-f3 .gsp'),nb=q('.cst-f3 .nb');
 const tap=(el,s)=>{el.style.transform=`translate(${(s.x*S).toFixed(2)}px,${(s.y*S).toFixed(2)}px)`;el.style.opacity=s.o;el.style.setProperty('--ring',s.r.toFixed(2)+'px')};
 const H=760*S;                                                                           // sheet: y 818 → 58 screen units
 // Chart set 1:133902: V9 →SA400→ 2 →inst→ 3 →SA250→ 4 →inst→ 5 →SA400→ 6 →inst→ 7 →SA200→ 8 (all ease-out, A1 ms)
 // exact chain with the 1 ms timers: SA 1–401, inst 402, SA 403–653, inst 654, SA 655–1055, inst 1056, SA 1057–1257
 const T3=[[1,400,{x:260,y:216,o:1}],[402,0,{r:RING}],[403,250,{x:220,y:378,o:0,r:0}],[655,400,{x:140,y:278,o:1}],[1056,0,{r:RING}],[1057,200,{o:0}]];
 const r3=t=>{tap(tp3,track(t,{x:220,y:338,o:0,r:0},T3));
  // variant 4 adds RebasedChartTool (y 332) between two .48 overlays under the search sheet; all fade in with the sheet rise
  const o=track(t,{v:0},[[403,250,{v:1}],[1057,200,{v:0}]]).v;ov3.style.opacity=o;ov3b.style.opacity=o;
  set(rc3,0,track(t,{v:0},[[1057,200,{v:500*S}]]).v,track(t,{v:0},[[403,250,{v:1}]]).v);
  const y=track(t,{v:H},[[403,250,{v:0}],[1057,200,{v:H}]]).v;const pr=t>=1056;
  set(gs,0,y,pr?0:1);set(gsp,0,y,pr?1:0);nb.style.opacity=track(t,{v:0},[[1057,200,{v:1}]]).v};
 const ov4=q('.cst-f4 .cst-ov'),f4g=q('.cst-f4 .g'),tp4=q('.cst-f4 .cst-tp'),cm=q('.cst-f4 .cm'),cmp=q('.cst-f4 .cmp'),s1=q('.cst-f4 .s1'),s2=q('.cst-f4 .s2');
 // Chart set 1:134200: 1 →SA400→ 2 →inst→ 3 →SA250→ 4 →inst→ V8 →SA400→ 5 →inst→ 6 →SA300→ 7 →SA300→ 8 →inst→ 9 →SA50→ 10
 // SA 1–401, inst 402, SA 403–653, inst 654, SA 655–1055, inst 1056, SA 1057–1357, SA 1358–1658, inst 1659, SA 1660–1710
 const T4=[[1,400,{x:259,y:215,o:1}],[402,0,{r:RING}],[403,250,{o:0,r:0}],[654,0,{x:175,y:403}],[655,400,{x:165,y:253,o:1}],[1056,0,{r:RING}],[1057,300,{o:0,r:0}],[1358,300,{x:254,y:114,o:1}],[1659,0,{r:RING}],[1660,50,{o:0,r:0}]];
 const r4=t=>{const p=root._gp!=null?root._gp:OUT((t-10)/4500);set(f4g,30.56*(1-p),-58.06*(1-p),.5+.5*p);
  tap(tp4,track(t,{x:220,y:338,o:0,r:0},T4));
  ov4.style.opacity=track(t,{v:0},[[403,250,{v:1}]]).v;                                // sheets in set 1:134200 dim the screen (black .48), as in Figma
  const cy=track(t,{v:774*S},[[403,250,{v:0}],[1057,300,{v:274*S}]]).v;set(cm,0,cy);
  set(cmp,0,cy,t<1056?0:track(t,{v:1},[[1057,300,{v:0}]]).v);                     // variant 6: Роснефть row pressed (Cell state)
  const y=track(t,{v:H},[[1057,300,{v:0}]]).v;const st=t>=1659;set(s1,0,y,st?0:1);set(s2,0,y,st?1:0)};
 const R=[r1,r2,r3,r4];
 // ----- player -----
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let idx=0,t=0,closed=false,last=0,raf=0,started=false;/* before the first play a frame shows its final state (no empty stage) */const pause={hold:0,view:1,doc:0,key:0,test:0};
 const paused=()=>Object.values(pause).some(Boolean)||closed;
 const render=()=>{const tt=reduce.matches||!started?DUR:t;nav.classList.toggle('w',idx===3);xb.classList.toggle('w',idx===3);F.forEach((f,i)=>f.classList.toggle('on',i===idx));R[idx](tt);
  bars.forEach((b,i)=>b.style.width=(i<idx?77.13:i>idx?0:77.13*Math.min(1,tt/DUR)).toFixed(2)+'px');root.classList.toggle('closed',closed)};
 const go=i=>{started=true;if(i<0){t=0}else if(i>3){closed=true}else{idx=i;t=0}render()};
 const loop=now=>{raf=0;const dt=Math.min(100,now-last);last=now;if(!paused()&&!reduce.matches){started=true;t+=dt;if(t>=DUR){go(idx+1)}else render()}
  if(!paused()&&!reduce.matches)raf=requestAnimationFrame(loop)};
 const kick=()=>{if(!raf&&!paused()&&!reduce.matches){last=performance.now();raf=requestAnimationFrame(loop)}};
 const st=q('.cst-st');let dx=0,pid=null,ht=0;
 // Instagram-like: press and hold > 200 ms pauses until release; a short tap goes next (right 2/3) / back (left 1/3). Hover never pauses.
 st.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button'))return;dx=e.clientX;pid=e.pointerId;try{st.setPointerCapture(pid)}catch(_){}
  clearTimeout(ht);ht=setTimeout(()=>{if(pid!==null)pause.hold=1},200)});
 const up=e=>{if(pid===null||e.pointerId!==pid)return;pid=null;clearTimeout(ht);const held=pause.hold;pause.hold=0;
  if(e.type==='pointerup'&&!held&&!closed){const r=st.getBoundingClientRect();go(dx-r.left<r.width/3?idx-1:idx+1)}kick()};
 st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);st.addEventListener('lostpointercapture',up);
 st.addEventListener('contextmenu',e=>e.preventDefault());
 q('.cst-x').addEventListener('click',()=>{closed=true;render()});
 q('.cst-re').addEventListener('click',()=>{closed=false;idx=0;t=0;render();kick()});
 root.tabIndex=0;root.setAttribute('aria-label','Сторис: ← назад, → дальше, пробел — пауза');
 root.addEventListener('keydown',e=>{if(e.target!==root)return;if(e.key==='ArrowRight'){go(idx+1);kick()}else if(e.key==='ArrowLeft'){go(idx-1);kick()}else if(e.key===' '){e.preventDefault();pause.key^=1;kick()}});
 const sc=q('.cst-sc');new ResizeObserver(()=>root.style.setProperty('--k',(Math.round(sc.getBoundingClientRect().width/378.76*1e4)/1e4).toFixed(4))).observe(sc);
 if('IntersectionObserver' in window){pause.view=1;new IntersectionObserver(es=>{pause.view=es[0].isIntersecting?0:1;kick()},{threshold:.5}).observe(root)}else pause.view=0;
 document.addEventListener('visibilitychange',()=>{pause.doc=document.hidden?1:0;kick()});
 reduce.addEventListener&&reduce.addEventListener('change',()=>{render();kick()});
 const fit=()=>pls.forEach(p=>{const k=p.querySelector('.cst-tk');p.querySelector('.ln').style.width=(269.95-k.offsetWidth).toFixed(2)+'px'});
 (document.fonts?document.fonts.ready:Promise.resolve()).then(fit);fit();
 render();
 // test hooks (headless checks): seek to story i at ms, freezes playback
 root._seek=(i,ms,c)=>{pause.test=1;started=true;closed=!!c;idx=i;t=ms;render()};
 window.cstSeek=window.cstSeek||root._seek;
 window.cstState=()=>({idx,t:Math.round(t),closed,paused:paused(),pause:{...pause}});
}
const init=()=>document.querySelectorAll('[data-cst]').forEach(r=>{if(!r._cst){r._cst=1;build(r)}});
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
