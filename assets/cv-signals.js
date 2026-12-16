(()=>{
const B=29000,D={
o:[937,972,949,1348,1300,1402,1410,1469,1425,1317,1548,1584,1531,1478,1450,1207,1182,959,1080,930,924,594,627,680,560,531,389,451,566,645,656,840,851,1163,1030,977,841,1029,1080,1065,780,652,436,511,477,523,586,520,609,567,654,732,662,734,678,688,588,533,366,254,194,374,538,555],
h:[1002,1146,1333,1397,1442,1480,1560,1506,1452,1536,1625,1685,1545,1589,1473,1214,1201,1169,1134,1022,967,765,749,687,606,558,487,632,639,682,862,942,1276,1179,1098,1077,1084,1164,1099,1205,793,725,576,522,528,710,602,610,728,696,779,773,769,774,705,786,753,579,387,276,384,569,624,605],
l:[926,938,882,1271,1196,1273,1279,1311,1281,1306,1533,1448,1414,1428,1188,1147,938,836,905,871,572,507,614,544,502,332,352,391,477,615,618,769,799,1010,933,842,797,960,1025,762,589,319,402,454,455,479,461,510,505,517,614,474,622,629,640,564,514,317,209,202,113,320,483,431],
c:[968,955,1332,1284,1404,1418,1484,1421,1309,1533,1582,1527,1484,1445,1205,1178,970,1100,936,916,592,634,680,560,546,390,457,586,631,666,827,857,1177,1029,978,854,1029,1086,1068,771,642,429,512,478,519,575,490,595,568,669,727,656,727,682,685,594,523,373,223,210,362,547,573,456],
v:[12144,8219,7596,4851,9680,2993,8639,5688,19456,14297,8384,5814,18562,13334,3529,3081,12310,3855,10246,9062,8587,16361,2681,10499,8768,24017,20477,6440,12078,5429,4144,20281,5137,7651,8874,7488,9827,3935,2960,14190,19705,5822,6895,5254,4160,6637,8436,7655,9756,5130,6286,8501,7684,9095,14404,12806,7059,14206,13165,3841,10598,8339,5915,3028]
};
const n=D.c.length,P=9,px=v=>(v+B)/100;
const sma=D.c.map((_,i)=>i<P-1?null:D.c.slice(i-P+1,i+1).reduce((a,b)=>a+b,0)/P);
const sig=[];for(let i=1;i<n;i++){if(sma[i-1]==null)continue;
 if(D.c[i-1]<=sma[i-1]&&D.c[i]>sma[i])sig.push([i,1]);else if(D.c[i-1]>=sma[i-1]&&D.c[i]<sma[i])sig.push([i,-1])}
const RM=matchMedia('(prefers-reduced-motion: reduce)'),END=/[?&]cvs=end/.test(location.search);
const DRAW=4600,LEAD=350,HOLD=2600,OUT=450,GAP=650;
const NS='http://www.w3.org/2000/svg',f=v=>+v.toFixed(2);

function draw(el){
 const W=el.clientWidth;if(!W)return null;
 const cv=el.closest('.cv'),r=el.getBoundingClientRect();
 const Hv=cv?Math.min(el.clientHeight,cv.getBoundingClientRect().bottom-r.top):el.clientHeight*(+el.dataset.cvsVis||1); /* part of the peek that is not cut by the card */
 const step=Math.max(12,Math.min(20,W/34)),bw=Math.max(5,Math.round(step*.6)),k=Math.max(1.15,Math.min(1.9,step/10.5));
 const right=step*1.6,cnt=Math.min(n-P,Math.floor((W-right)/step)+1),i0=n-cnt; /* newest bar on the right, SMA warm-up stays off-screen */
 const X=i=>W-right-(n-1-i)*step; /* bar centre */
 let hi=-1e9,lo=1e9,vm=1;for(let i=i0;i<n;i++){hi=Math.max(hi,D.h[i]);lo=Math.min(lo,D.l[i]);vm=Math.max(vm,D.v[i])}
 const volH=Math.round(Hv*.11),y0=20*k+8,y1=Hv-volH-8; /* candles+SMA fill the box; a signal under the lowest low may overlap the faint volume strip */
 const Y=v=>y0+(hi-v)/(hi-lo)*(y1-y0);
 let s=`<svg xmlns="${NS}" width="${W}" height="${el.clientHeight}" viewBox="0 0 ${W} ${el.clientHeight}" aria-hidden="true" focusable="false"><g class="cvs-grid">`;
 const gs=[50,100,200,250,500].find(g=>(hi-lo)/g<=5)||1000;
 for(let p=Math.ceil(lo/gs)*gs;p<=hi;p+=gs)s+=`<rect x="0" y="${f(Y(p)-.5)}" width="${W}" height="1"/>`;
 for(let i=n-4;i>=i0;i-=7)s+=`<rect x="${f(X(i)-.5)}" y="0" width="1" height="${el.clientHeight}"/>`;
 s+='</g><g class="cvs-vol">';
 for(let i=i0;i<n;i++){const h=D.v[i]/vm*volH;s+=`<rect x="${f(X(i)-bw/2)}" y="${f(Hv-h)}" width="${bw}" height="${f(h)}"/>`}
 s+='</g><g class="cvs-bars">';
 for(let i=i0;i<n;i++){const o=D.o[i],c=D.c[i],cl=c>o?'u':c<o?'d':'z',yt=Y(Math.max(o,c)),bh=Math.max(1,Y(Math.min(o,c))-yt),x=X(i);
  s+=`<g class="${cl}"><rect x="${f(x-.5)}" y="${f(Y(D.h[i]))}" width="1" height="${f(Y(D.l[i])-Y(D.h[i]))}"/><rect x="${f(x-bw/2)}" y="${f(yt)}" width="${bw}" height="${f(bh)}" rx="${bw>7?1:0}"/></g>`}
 /* SMA as a path; arc length per point so every arrow pops exactly when the line reaches its bar */
 const pts=[];for(let i=i0-1;i<n;i++)if(sma[i]!=null)pts.push([i<i0?X(i0)-step:X(i),Y(sma[i]),i]);
 const len=[0];for(let j=1;j<pts.length;j++)len.push(len[j-1]+Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]));const L=len[len.length-1];
 s+=`</g><g class="cvs-ln"><path class="cvs-sma" pathLength="1" d="M${pts.map(p=>f(p[0])+' '+f(p[1])).join('L')}"/></g><g class="cvs-sg">`;
 const A='M5.5 0L11 7.3H7V8.5A1.5 1.5 0 0 1 4 8.5V7.3H0Z'; /* up arrow, 11×10, from cv-sig / Indicator Signal */
 for(const [i,t] of sig){if(i<i0+3||X(i)<14*k)continue;const x=X(i),j=pts.findIndex(p=>p[2]===i),d=LEAD+DRAW*(len[j]/L);
  const gap=4*k,ah=10*k,dy=t>0?Y(D.l[i])+gap:Y(D.h[i])-gap-ah,dot=t>0?dy+ah+2.2*k+1.75*k:dy-2.2*k-1.75*k;
  const tf=t>0?`translate(${f(x-5.5*k)} ${f(dy)}) scale(${f(k)})`:`translate(${f(x+5.5*k)} ${f(dy+ah)}) scale(${f(k)}) rotate(180)`;
  const cy=dy+ah/2;
  s+=`<g class="cvs-s ${t>0?'u':'d'}" style="--d:${Math.round(d)}ms"><circle class="cvs-r" cx="${f(x)}" cy="${f(cy)}" r="${f(9*k)}"/><g class="cvs-a"><path transform="${tf}" d="${A}"/></g><circle class="cvs-dt" cx="${f(x)}" cy="${f(dot)}" r="${f(1.75*k)}"/></g>`}
 el.innerHTML=s+'</g></svg>';return el.firstChild}

function mount(el){
 let svg=null,tm=0,vis=false,w=0;
 const still=()=>END||RM.matches;
 const stop=()=>{clearTimeout(tm);tm=0;if(svg)svg.classList.remove('run','out')};
 const cycle=()=>{if(!svg)return;svg.classList.remove('run','out');void svg.getBoundingClientRect();svg.classList.add('run');
  tm=setTimeout(()=>{svg.classList.add('out');tm=setTimeout(cycle,OUT+GAP)},LEAD+DRAW+HOLD)};
 const set=()=>{stop();if(!svg)return;svg.classList.toggle('pre',!still());if(vis&&!still())cycle()};
 const render=()=>{w=el.clientWidth;svg=draw(el);set()};
 render();
 new ResizeObserver(()=>{if(el.clientWidth!==w)render()}).observe(el);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{for(const e of es){vis=e.isIntersecting;set()}}).observe(el);else{vis=true;set()}
 RM.addEventListener?.('change',set);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else set()})}

document.querySelectorAll('[data-cvs]').forEach(mount);
})();
