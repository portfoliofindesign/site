(function(){
const D=window.AB_DATA,S=D.sym,A=D.acc,IMG='img/hp/armbrok/';
const root=document.querySelector('.ab');
const $=(s,r=root)=>r.querySelector(s),$$=(s,r=root)=>[...r.querySelectorAll(s)];
const f2=n=>Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const f0=n=>Number(n).toLocaleString('en-US');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const chev=`<img src="${IMG}chev-w.svg" alt="">`;
const CHECK='<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.25" fill="#fff"/><path d="M6.6 10.2l2.3 2.3 4.5-4.6" fill="none" stroke="#1E1D1D" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TICK='<svg viewBox="0 0 20 20"><path d="M4.5 10.4l3.6 3.6 7.4-7.6" fill="none" stroke="#121111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CHG=(cls)=>{const d=S.last-S.prev,p=d/S.prev*100;return `<span class="chg ${d<0?'dn':''} ${cls||''}"><span>${d<0?'−':'+'}${f2(Math.abs(d))}</span><span>(${f2(Math.abs(p))}%)</span></span>`};
const nav=(extra)=>`<div class="nb"><img class="stat" src="${IMG}status.svg" alt=""><button class="bk" data-a="back" aria-label="Назад"><img src="${IMG}back.svg" width="32" height="32" alt=""></button>
 <div class="nm"><img class="logo" style="left:56px;top:50px" src="${IMG}nvda.png" alt=""><p class="tt t15 nw">${S.name}</p><p class="st t10 nw">${S.tick} · ${S.ex}</p></div>${extra||''}</div>`;
const st={scr:'card',per:'5m',mode:'c',side:'buy',type:'mkt',qty:'1',price:'',tif:'Day',sheet:null};

/* ---------- build ---------- */
const s=document.createElement('div');s.className='ab-s';root.appendChild(s);
s.innerHTML=`
<section class="scr cd" data-s="card">
 <div class="sc">
  <div class="ph"><p class="pr"><span>${f2(S.last)}</span><span>$</span></p>
   <span class="ib" style="left:235px"><img src="${IMG}i-star.svg" alt=""></span><span class="ib" style="left:279px"><img src="${IMG}i-bell.svg" alt=""></span><span class="ib" style="left:323px"><img src="${IMG}i-share.svg" alt=""></span>
   ${CHG()}<p class="cls t10 nw">${D.close}</p></div>
  <div class="cm"><div class="ca"><svg class="ch" viewBox="0 0 375 362"></svg><div class="cl"></div></div>
   <div class="rs">${['5m','1h','1D','1W'].map(p=>`<button class="tab" data-per="${p}">${p}</button>`).join('')}</div>
   <button class="tg" aria-label="Свечи или линия"><img src="${IMG}candle.svg" alt=""></button></div>
  <div class="bd">
   <div class="ic"><div><span class="k">In Portfolio</span><b class="v" data-v="pos"></b><img src="${IMG}chev-g.svg" alt=""></div>
    <div><span class="k">Active orders</span><b class="v" data-v="ord"></b><img data-v="ordc" src="${IMG}chev-g.svg" alt=""></div>
    <div><span class="k">Trades</span><b class="v" data-v="trd"></b><img src="${IMG}chev-g.svg" alt=""></div>
    <div><span class="k">Price Alerts</span><b class="v">${A.alerts}</b><img src="${IMG}chev-g.svg" alt=""></div></div>
   <p class="sh h16">Price Performance</p>
   <div class="crd q4" data-q="p"></div><div class="crd q4" data-q="r"></div>
   ${sect('Key Metrics',[['Market Capitalization','$4.542T',1],['EPS (TTM)','$4.04',1],['P/E Ratio (TTM)','45.57',1],['P/S Ratio (TTM)','24.28',1],['Price/Book','38.50',1],['Beta (3Y Monthly)','2.31',1]])}
   ${sect('Earnings and Dividends',[['Next Earnings Date','25 Feb 2026'],['Ex-Dividend Date','4 Dec 2025'],['Dividend Yield','0.04 (0.02%)']])}
   ${sect('Company Profile',[['Sector','Technology'],['Industry','Semiconductors']])}
   <div class="crd dsc"><p class="t14 c2" style="margin:0;font-size:14px;line-height:20px;font-weight:400;letter-spacing:-.056px;max-height:none">Description</p><p>NVIDIA Corporation, a computing infrastructure company, provides graphics and compute and networking solutions in the United States, Singapore, Taiwan, China, Hong Kong, and internationally. The Compute &amp; Networking segment includes its Data Centre accelerated computing platforms and artificial intelligence solutions and software; networking; automotive platforms and autonomous and electric vehicle solutions; Jetson for robotics and other embedded platforms; and DGX Cloud computing services. The Graphics segment offers GeForce GPUs for gaming and PCs, the GeForce NOW game streaming service and related infrastructure, and solutions for gaming platforms.</p><button class="more">More</button></div>
   ${sect('Instrument Profile',[['Type',S.type],['ISIN',S.isin,0,1]])}
   <div class="bdpad"></div><div style="height:94px"></div>
  </div>
 </div>
 ${nav(`<div class="fx"><img class="logo" style="left:56px;top:50px" src="${IMG}nvda.png" alt=""><p class="tt t15 nw" style="top:56px">${S.tick} · ${S.ex}</p><p class="pr"><span>${f2(S.last)}</span><span>$</span></p>${CHG('s')}</div>`)}
 <div class="sbz"></div><div class="sbt"></div>
 <div class="bar"></div>
</section>
<section class="scr or" data-s="order" hidden>
 <div class="hd">${nav()}<p class="pr"><span>${f2(S.last)}</span><span>$</span></p>${CHG()}
  <span class="ba c2" style="left:16px;color:#717070">Bid</span><span class="ba" style="left:60.8px">${S.bidV}</span><span class="ba sb" style="left:131.5px;color:#007D32">${f2(S.bid)}</span>
  <span class="ba sb" style="left:199.5px;color:#9E1F1D">${f2(S.ask)}</span><span class="ba" style="right:56.7px">${S.askV}</span><span class="ba" style="right:16px;color:#717070">Ask</span></div>
 <div class="seg"><button data-side="buy">Buy</button><button data-side="sell" class="s">Sell</button></div>
 <div class="tb"><button data-type="mkt">Market</button><button data-type="lmt">Limit</button><button data-type="sl">Stop Loss</button><button data-type="tp">Take Profit</button></div>
 <label class="fld" data-f="price" style="top:296px"><span class="l">Price</span><span class="iv"><input inputmode="decimal" data-i="price" aria-label="Цена"><span>$</span></span></label>
 <label class="fld" data-f="qty" style="top:368px"><span class="l">Quantity</span><span class="iv"><input inputmode="numeric" data-i="qty" aria-label="Количество"></span></label>
 <p class="avl"></p>
 <button class="stp" style="left:16px" data-st="-10">- 10</button><button class="stp" style="left:104.8px" data-st="-1">- 1</button><button class="stp" style="left:193.5px" data-st="1">+ 1</button><button class="stp" style="left:282.3px" data-st="10">+ 10</button>
 <div class="ban" hidden><img src="${IMG}warn.svg" alt=""><span></span></div>
 <div class="oa"><span class="k1">Order amount</span><button class="inf" data-a="info" aria-label="Что входит в сумму"><img src="${IMG}info.svg" alt=""></button><span class="k2 t10">Including a $${A.fee} commission</span><span class="v1"></span><i></i><div class="tif">Time in Force<span></span></div></div>
 <div class="bar"><button class="btn dk" data-a="review" style="left:16px;top:4px;width:343px"><span style="padding:0 4px">Review Order</span>${chev}</button><div class="home" style="top:81px"></div></div>
</section>
<div class="scrim"></div>
<div class="sht pv" style="height:550px"></div>
<div class="sht tf" style="height:258px"></div>
<div class="sht nf" style="height:250px"></div>
<div class="snk">${CHECK}<span>Order Placed</span></div>`;

function sect(h,rows){return `<p class="sh h16">${h}</p><div class="crd rows">${rows.map(r=>`<div class="row${r[3]?' cpr':''}"><span class="k">${r[0]}${r[2]?`<img src="${IMG}info-k.svg" alt="" style="margin-left:6px">`:''}</span><span class="v">${r[1]}</span>${r[3]?`<button class="cp" aria-label="Скопировать ISIN"><img src="${IMG}copy.svg" alt=""></button>`:''}</div>`).join('')}</div>`}

/* q4 cards */
const SP=D.stats;
const q4=(el,cols,xs,dv)=>{el.innerHTML=cols.map((c,i)=>`<div class="c" style="left:${xs[i]}px"><span class="c2">${c[0]}</span><span style="color:${c[2]||'#121111'}">${c[1]}</span></div>`).join('')+dv.map(x=>`<i style="left:${x}px"></i>`).join('')};
q4($('[data-q=p]'),[['Open',f2(SP.open)],['High',f2(SP.high)],['Low',f2(SP.low)],['Volume',SP.vol]],[16,103.3,190.7,278],[84.2,171.5,258.8]);
const col=v=>v[0]==='-'?'#CB2825':'#049A40';
q4($('[data-q=r]'),[['Last 1W',SP.w1,col(SP.w1)],['Last 1M',SP.m1,col(SP.m1)],['Last 3M',SP.m3,col(SP.m3)],['Last 1Y',SP.y1,col(SP.y1)]],[16,102,187,275],[85,170,258]);

/* ---------- chart ---------- */
function rnd(seed){let x=seed;return()=>((x=Math.imul(x^x>>>15,1|x)+0x6D2B79F5|0,((x^x>>>14)>>>0)/4294967296))}
function gen(seed,n,vol,end){const r=rnd(seed);let c=[],p=end;for(let i=n-1;i>=0;i--){const cl=p,o=cl+(r()-.5)*vol*1.6,h=Math.max(o,cl)+r()*vol*.7,l=Math.min(o,cl)-r()*vol*.7;c.unshift([+o.toFixed(2),+h.toFixed(2),+l.toFixed(2),+cl.toFixed(2),4+r()*26]);p=o+(r()-.5)*vol*.4}return c}
const PER={
 '5m':{c:D.c5,lab:i=>{const m=12*60+25+i*5;return `${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`},tick:i=>(i+1)%6===0,full:i=>`26 Nov ${PER['5m'].lab(i)}`},
 '1h':{c:gen(7,43,1.6,S.last),lab:i=>{const d=new Date(Date.UTC(2025,10,26,15,0)-(42-i)*3600e3);const hh=d.getUTCHours();return hh+':00'},tick:i=>(42-i)%7===0,full:i=>{const d=new Date(Date.UTC(2025,10,26,15,0)-(42-i)*3600e3);return d.getUTCDate()+' Nov '+d.getUTCHours()+':00'}},
 '1D':{c:gen(21,43,3.6,S.last),lab:i=>dl(42-i,1),tick:i=>(42-i)%8===0,full:i=>dl(42-i,2)},
 '1W':{c:gen(5,43,9,S.last),lab:i=>wl(42-i,1),tick:i=>(42-i)%8===0,full:i=>wl(42-i,2)}};
function dl(back,f){const d=new Date(Date.UTC(2025,10,26));let k=0;while(k<back){d.setUTCDate(d.getUTCDate()-1);const w=d.getUTCDay();if(w&&w<6)k++}const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getUTCMonth()];return f===1?d.getUTCDate()+' '+M:d.getUTCDate()+' '+M+' 2025'}
function wl(back,f){const d=new Date(Date.UTC(2025,10,24)-back*7*864e5);const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getUTCMonth()];return f===1?d.getUTCDate()+' '+M:d.getUTCDate()+' '+M+' '+d.getUTCFullYear()}
function scale(per){
 if(per==='5m')return{k:68,y0:162,step:1};
 const c=PER[per].c,hi=Math.max(...c.map(x=>x[1])),lo=Math.min(...c.map(x=>x[2]));
 const steps=[1,2,5,10,20,50];const rng=hi-lo;let step=steps.find(s=>rng/s<=4.5)||50;const k=Math.min(68*(1/step)*step,250/rng);
 const kk=Math.min(250/rng,68*5);const mid=(hi+lo)/2;return{k:kk,y0:150+(mid-S.last)*kk,step}}
const ca=$('.ca'),svg=$('svg.ch'),cl=$('.cl');
function drawChart(){
 const P=PER[st.per],c=P.c,sc=scale(st.per),Y=p=>sc.y0+(S.last-p)*sc.k;
 let g='',lab='';
 const top=Math.ceil((S.last+(sc.y0+8)/sc.k)/sc.step)*sc.step;
 for(let p=top;Y(p)<=322;p-=sc.step){const y=Y(p);if(y<8)continue;g+=`<line x1="0" x2="375" y1="${y}" y2="${y}" stroke="#FAFAFA"/>`;lab+=`<span class="pbv" style="top:${(y-8).toFixed(1)}px">${f2(p)}</span>`}
 let body='',vol='';
 c.forEach((d,i)=>{const x=1+7*i,[o,h,l,cc,v]=d,up=cc>=o,colr=up?'#049A40':'#E55654';
  vol+=`<rect x="${x}" y="${330-v}" width="5" height="${v}" fill="#ECECEC"/>`;
  if(st.mode==='c'){const yt=Y(Math.max(o,cc)),yb=Y(Math.min(o,cc));body+=`<rect x="${x+2}" y="${Y(h)}" width="1" height="${Y(l)-Y(h)}" fill="${colr}"/><rect x="${x}" y="${yt}" width="5" height="${Math.max(yb-yt,1)}" fill="${colr}"/>`}});
 if(st.mode==='l'){const up=S.last>=S.prev,cc=up?'#049A40':'#CB2825',pts=c.map((d,i)=>[3.5+7*i,Y(d[3])]);const ln=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');
  body=`<defs><linearGradient id="abg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${cc}" stop-opacity=".24"/><stop offset="1" stop-color="${cc}" stop-opacity="0"/></linearGradient></defs><path d="${ln}L${pts[pts.length-1][0]} 330L${pts[0][0]} 330Z" fill="url(#abg)"/><path d="${ln}" fill="none" stroke="${cc}" stroke-width="2" stroke-linejoin="round"/><circle cx="${pts[pts.length-1][0]}" cy="${pts[pts.length-1][1]}" r="3" fill="${cc}"/>`}
 const yl=Y(S.last);
 svg.innerHTML=`${g}<g>${vol}</g><g>${body}</g><rect x="316" y="0" width="59" height="330" fill="#fff"/><line x1="0" x2="320" y1="${yl}" y2="${yl}" stroke="#717070" stroke-dasharray="2 2"/><line x1="0" x2="375" y1="330.5" y2="330.5" stroke="#F6F5F5"/><g class="xh"></g>`;
 let tl='';c.forEach((d,i)=>{if(P.tick(i))tl+=`<span class="tl" style="left:${3.5+7*i-28}px">${P.lab(i)}</span>`});
 cl.innerHTML=lab+`<span class="pn" style="top:${(yl-10).toFixed(1)}px">${f2(S.last)}</span>`+tl;
 $$('.rs .tab').forEach(b=>b.classList.toggle('on',b.dataset.per===st.per));
 $('.tg img').src=IMG+(st.mode==='c'?'candle.svg':'line.svg');
 chart._Y=Y;}
const chart={};
/* crosshair: press and drag on the chart */
let xh=false;
function cross(e){const r=ca.getBoundingClientRect(),k=r.width/375,x=(e.clientX-r.left)/k;const c=PER[st.per].c;let i=Math.round((x-3.5)/7);i=Math.max(0,Math.min(c.length-1,i));const d=c[i],cx=3.5+7*i,Y=chart._Y,y=Y(d[3]);
 $('.xh',svg).innerHTML=`<line x1="${cx}" x2="${cx}" y1="0" y2="330" stroke="#121111" stroke-dasharray="2 2" stroke-opacity=".6"/><line x1="0" x2="320" y1="${y}" y2="${y}" stroke="#121111" stroke-dasharray="2 2" stroke-opacity=".6"/><circle cx="${cx}" cy="${y}" r="3" fill="#121111"/>`;
 let o=$('.ohlc',cl);if(!o){cl.insertAdjacentHTML('beforeend','<p class="ohlc"></p><span class="pn x"></span><span class="xl"></span>');o=$('.ohlc',cl)}
 o.innerHTML=`O <b>${f2(d[0])}</b> H <b>${f2(d[1])}</b> L <b>${f2(d[2])}</b> C <b>${f2(d[3])}</b>`;
 const pn=$('.pn.x',cl);pn.style.top=(y-10)+'px';pn.textContent=f2(d[3]);
 const xl=$('.xl',cl);xl.textContent=PER[st.per].full(i);xl.style.top='336px';xl.style.left=Math.max(0,Math.min(375-xl.offsetWidth,cx-xl.offsetWidth/2))+'px';}
function crossOff(){xh=false;$('.xh',svg).innerHTML='';$$('.ohlc,.pn.x,.xl',cl).forEach(n=>n.remove())}
let pressT=0;
ca.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){xh=true;ca.setPointerCapture(e.pointerId);cross(e)}else{pressT=setTimeout(()=>{xh=true;ca.setPointerCapture(e.pointerId);cross(e)},250)}});
ca.addEventListener('pointermove',e=>{if(xh){e.preventDefault();cross(e)}else clearTimeout(pressT)});
['pointerup','pointercancel'].forEach(t=>ca.addEventListener(t,()=>{clearTimeout(pressT);crossOff()}));
$$('.rs .tab').forEach(b=>b.onclick=()=>{st.per=b.dataset.per;drawChart()});
$('.tg').onclick=()=>{st.mode=st.mode==='c'?'l':'c';drawChart()};

/* ---------- card state ---------- */
const sc=$('.cd .sc'),cd=$('.cd');
function renderCard(){
 const pv=$('[data-v=pos]');pv.textContent=A.pos?f0(A.pos):'None';pv.classList.toggle('no',!A.pos);pv.nextElementSibling.style.display=A.pos?'':'none';
 const ov=$('[data-v=ord]');ov.textContent=A.orders?A.orders:'None';ov.classList.toggle('no',!A.orders);$('[data-v=ordc]').style.display=A.orders?'':'none';
 $('[data-v=trd]').textContent=f0(A.trades);
 $('.cd .bar').innerHTML=(A.pos?`<button class="btn dk" data-a="buy" style="left:16px;top:4px;width:167.5px"><span style="padding:0 4px">Buy</span>${chev}</button><button class="btn rd" data-a="sell" style="left:191.5px;top:4px;width:167.5px"><span style="padding:0 4px">Sell</span>${chev}</button>`
  :`<button class="btn dk" data-a="buy" style="left:16px;top:4px;width:343px"><span style="padding:0 4px">Buy</span>${chev}</button>`)+'<div class="home" style="top:81px"></div>';}
sc.addEventListener('scroll',()=>{cd.classList.toggle('cmp',sc.scrollTop>=76);thumb(true)},{passive:true});
/* overlay scrollbar */
const sbt=$('.cd .sbt'),sbz=$('.cd .sbz');let sbT=0;
function thumb(show){const H=sc.clientHeight,SH=sc.scrollHeight,h=Math.max(30,H*H/SH),t=88+(H-94-h)*(sc.scrollTop/(SH-H||1));sbt.style.height=h+'px';sbt.style.top=t+'px';sbz.style.top='88px';sbz.style.height=(H-94)+'px';if(show){sbt.classList.add('on');clearTimeout(sbT);sbT=setTimeout(()=>sbt.classList.remove('on'),900)}}
sbz.addEventListener('pointerenter',()=>{thumb(true)});
sbt.addEventListener('pointerdown',e=>{e.preventDefault();sbt.setPointerCapture(e.pointerId);sbt.classList.add('drag');const k=root.getBoundingClientRect().width/375,y0=e.clientY,s0=sc.scrollTop,H=sc.clientHeight,SH=sc.scrollHeight,h=parseFloat(sbt.style.height);
 const mv=ev=>{sc.scrollTop=s0+(ev.clientY-y0)/k*(SH-H)/(H-94-h)};const up=()=>{sbt.classList.remove('drag');sbt.removeEventListener('pointermove',mv);sbt.removeEventListener('pointerup',up)};sbt.addEventListener('pointermove',mv);sbt.addEventListener('pointerup',up)});
$('.dsc .more').onclick=()=>{$('.dsc').classList.add('open');thumb(true)};
$('.cp').onclick=e=>{const b=e.currentTarget;try{navigator.clipboard&&navigator.clipboard.writeText(S.isin).catch(()=>{})}catch(_){}b.innerHTML=TICK.replace('<svg','<svg style="position:absolute;left:10px;top:10px;width:20px;height:20px"');setTimeout(()=>{b.innerHTML=`<img src="${IMG}copy.svg" alt="">`},1500)};

/* ---------- order ---------- */
const TN={mkt:'Market',lmt:'Limit',sl:'Stop Loss',tp:'Take Profit'};
const num=v=>{const n=parseFloat(String(v).replace(/,/g,''));return isFinite(n)?n:0};
function est(){return st.type==='mkt'?(st.side==='buy'?S.ask:S.bid):num(st.price)}
function calc(){const q=Math.floor(num(st.qty)),p=est(),fee=A.fee;const amt=st.side==='buy'?q*p+fee:Math.max(0,q*p-fee);
 const max=st.side==='buy'?(p>0?Math.max(0,Math.floor((A.cash-fee)/p)):0):A.pos;return{q,p,amt,max,err:q>max,need:amt-A.cash}}
function defPrice(){const L=S.last;if(st.type==='lmt')return f2(L).replace(/,/g,'');const lo=(L*.95).toFixed(2),hi=(L*1.05).toFixed(2);if(st.type==='sl')return st.side==='sell'?lo:hi;return st.side==='sell'?hi:lo}
function renderOrder(){
 $$('.seg button').forEach(b=>b.classList.toggle('on',b.dataset.side===st.side));
 $$('.tb button').forEach(b=>b.classList.toggle('on',b.dataset.type===st.type));
 const pf=$('[data-f=price]'),pi=$('[data-i=price]'),qi=$('[data-i=qty]');
 pf.classList.toggle('dis',st.type==='mkt');pi.disabled=st.type==='mkt';
 $('.l',pf).textContent=st.type==='mkt'||st.type==='lmt'?'Price':'Trigger Price';
 if(document.activeElement!==pi)pi.value=st.type==='mkt'?f2(S.last):st.price;
 if(document.activeElement!==qi)qi.value=st.qty;
 const c=calc();
 $('[data-f=qty]').classList.toggle('er',c.err);
 $('.avl').innerHTML=`Available:<b>${f0(c.max)}</b>shares / $${f2(st.side==='buy'?A.cash:A.pos*S.bid)}`;
 $$('.stp').forEach(b=>{const d=+b.dataset.st,n=c.q+d;b.classList.toggle('off',d<0?n<1:n>Math.max(c.max,c.q)&&false)});
 const ban=$('.ban');ban.hidden=!c.err;
 if(c.err)$('span',ban).textContent=st.side==='buy'?`You'll need more funds to place this order: $${f2(c.need)}`:`You can sell up to ${A.pos} ${A.pos===1?'share':'shares'} of ${S.tick}`;
 $('.oa').style.top=(c.err?578:525)+'px';
 $('.oa .v1').textContent=(st.type==='mkt'?'~ ':'')+f2(c.amt)+' $';
 const tf=$('.oa .tif');const can=st.type!=='mkt';if(!can)st.tif='Day';
 tf.outerHTML=can?`<button class="tif">Time in Force<span>${st.tif==='Day'?'Day':'Good Till Canceled'}<img src="${IMG}chev-g.svg" alt=""></span></button>`:`<div class="tif">Time in Force<span>Day</span></div>`;
 const rv=$('[data-a=review]');rv.classList.toggle('off',c.q<1||c.p<=0);rv.dataset.err=c.err?1:'';}
$$('.seg button').forEach(b=>b.onclick=()=>{if(st.side===b.dataset.side)return;st.side=b.dataset.side;if(st.type!=='mkt')st.price=defPrice();if(st.side==='sell'&&num(st.qty)>A.pos)st.qty=String(Math.max(1,A.pos));renderOrder()});
$$('.tb button').forEach(b=>b.onclick=()=>{st.type=b.dataset.type;st.price=st.type==='mkt'?'':defPrice();renderOrder()});
$$('.stp').forEach(b=>b.onclick=()=>{if(b.classList.contains('off'))return;st.qty=String(Math.max(1,Math.floor(num(st.qty))+ +b.dataset.st));renderOrder()});
const qi=$('[data-i=qty]'),pi=$('[data-i=price]');
qi.addEventListener('input',()=>{qi.value=qi.value.replace(/\D/g,'').replace(/^0+(?=\d)/,'').slice(0,6);st.qty=qi.value;renderOrder()});
qi.addEventListener('blur',()=>{if(!st.qty){st.qty='1';renderOrder()}});
pi.addEventListener('input',()=>{let v=pi.value.replace(/[^\d.]/g,'');const p=v.split('.');if(p.length>2)v=p[0]+'.'+p.slice(1).join('');if(p[1]&&p[1].length>2)v=p[0]+'.'+p[1].slice(0,2);pi.value=v;st.price=v;renderOrder()});
pi.addEventListener('blur',()=>{if(st.type!=='mkt'){st.price=num(st.price)>0?num(st.price).toFixed(2):defPrice();renderOrder()}});
root.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')e.target.blur()});

/* ---------- sheets ---------- */
const scrim=$('.scrim');
function openSheet(n){st.sheet=n;$$('.sht').forEach(x=>x.classList.toggle('on',x.classList.contains(n)));scrim.classList.add('on')}
function closeSheet(){st.sheet=null;$$('.sht').forEach(x=>x.classList.remove('on'));scrim.classList.remove('on')}
scrim.onclick=closeSheet;
const ds=`<button class="ds" data-a="close" aria-label="Закрыть"><img src="${IMG}dismiss.svg" alt=""></button>`;
function renderPreview(){const c=calc(),m=st.type==='mkt',sell=st.side==='sell';
 const cell=(top,k,v,k2)=>`<div class="cl" style="top:${top}px"><span class="k">${k}</span>${k2?`<span class="k2 t10">${k2}</span>`:''}<span class="v">${v}</span></div>`;
 $('.pv').innerHTML=`${ds}<div class="who"><img class="logo" style="position:absolute;left:12px;top:20px" src="${IMG}nvda.png" alt=""><p class="n">${S.name}</p><p class="u t14">${S.tick} · ${S.ex}</p></div>
 <div class="cl" style="top:128px"><span class="tag ${sell?'s':''}">${sell?'SELL':'BUY'} ${TN[st.type]}</span><span class="td t12">${st.tif==='Day'?'Day':'Good till Cancel'}</span></div>
 ${cell(192,st.type==='mkt'||st.type==='lmt'?'Price':'Trigger Price',(m?'~':'')+'$'+f2(c.p))}${cell(256,'Quantity',f0(c.q))}
 <div class="cl" style="top:320px"><span class="k" style="top:9px">Amount</span><span class="k2 t10">Including a $${A.fee} commission</span><span class="v">${(m?'~':'')+'$'+f2(c.amt)}</span></div>
 <button class="btn dk" data-a="place" style="left:16px;top:400px;width:343px"><span style="padding:0 4px">Place Order</span></button>
 <button class="btn gr" data-a="close" style="left:16px;top:460px;width:343px"><span style="padding:0 4px">Cancel</span></button><div class="home" style="top:537px"></div>`;}
function renderTif(){const o=(v,t,sub,top)=>`<button class="opt${sub?' two':''}" data-tif="${v}" style="top:${top}px;${top===100?'border-radius:16px 16px 0 0':'border-radius:0 0 16px 16px;border-top:.5px solid #E0E0E0'};background-color:#fff"><span>${t}</span>${sub?`<small>${sub}</small>`:''}${st.tif===v?TICK:''}</button>`;
 $('.tf').innerHTML=`${ds}<p class="t17 sb" style="position:absolute;left:16px;top:56px">Time in Force</p>${o('Day','Day','Expires at the end of the trading session',100)}${o('GTC','Good Till Canceled','Stays active until filled or canceled',152)}<div class="home" style="top:245px"></div>`;}
function renderInfo(){$('.nf').innerHTML=`${ds}<p class="t17 sb" style="position:absolute;left:16px;top:56px">Order amount</p><p class="t14" style="position:absolute;left:16px;right:16px;top:92px;color:#121111">Price × quantity plus the broker commission of $${A.fee}. For a market order the price is estimated by the best ${st.side==='buy'?'ask':'bid'} (${f2(st.side==='buy'?S.ask:S.bid)} $) and the final amount may differ.</p><div class="home" style="top:237px"></div>`}
root.addEventListener('click',e=>{
 const t=e.target.closest('[data-a],[data-tif],button.tif');if(!t)return;
 if(t.matches('button.tif')){renderTif();openSheet('tf');return}
 if(t.dataset.tif){st.tif=t.dataset.tif;closeSheet();renderOrder();return}
 const a=t.dataset.a;
 if(a==='buy'||a==='sell'){st.side=a;st.type='mkt';st.qty='1';st.price='';st.tif='Day';go('order')}
 else if(a==='back'){if(st.scr==='order')go('card')}
 else if(a==='review'){if(t.classList.contains('off')||t.dataset.err)return;renderPreview();openSheet('pv')}
 else if(a==='close')closeSheet();
 else if(a==='info'){renderInfo();openSheet('nf')}
 else if(a==='place')place();});
function place(){const c=calc();
 if(st.type==='mkt'){if(st.side==='buy'){A.pos+=c.q;A.cash-=c.amt}else{A.pos-=c.q;A.cash+=c.amt}A.trades++}else A.orders++;
 closeSheet();go('card');sc.scrollTop=0;cd.classList.remove('cmp');snack()}
let snT=0;function snack(){const n=$('.snk');n.classList.add('on');clearTimeout(snT);snT=setTimeout(()=>n.classList.remove('on'),2500)}
function go(n){st.scr=n;$$('.scr').forEach(x=>x.hidden=x.dataset.s!==n);if(n==='card'){renderCard();thumb(false)}if(n==='order')renderOrder()}

/* ---------- scale + test states ---------- */
const fit=()=>root.style.setProperty('--k',root.getBoundingClientRect().width/375);
new ResizeObserver(fit).observe(root);fit();
addEventListener('keydown',e=>{if(e.key==='Escape'){if(st.sheet)closeSheet();else parent!==window&&parent.postMessage('hp-esc','*')}});
drawChart();go('card');
const q=new URLSearchParams(location.search).get('s');
const T={card:()=>{},nav:()=>{sc.scrollTop=400;cd.classList.add('cmp')},end:()=>{sc.scrollTop=1e5},line:()=>{st.mode='l';drawChart()},
 order:()=>{st.side='buy';st.type='mkt';st.qty='1';go('order')},err:()=>{st.side='buy';st.type='mkt';st.qty='156';go('order')},
 sell:()=>{st.side='sell';st.type='mkt';st.qty='1';go('order')},lmt:()=>{st.side='buy';st.type='lmt';st.qty='3';st.price='180.00';go('order')},
 mm:()=>{st.side='buy';st.type='mkt';st.qty='3';go('order');renderPreview();openSheet('pv')},
 ml:()=>{st.side='buy';st.type='lmt';st.qty='3';st.price='180.00';go('order');renderPreview();openSheet('pv')},
 tif:()=>{st.type='lmt';st.price='180.00';go('order');renderTif();openSheet('tf')},
 placed:()=>{st.side='buy';st.type='mkt';st.qty='3';go('order');place()}};
if(q&&T[q]){root.classList.add('test');$$('.sht,.scrim,.snk').forEach(x=>x.style.transition='none');T[q]()}
window.hpState=st;
})();
