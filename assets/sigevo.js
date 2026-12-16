(function(){
'use strict';
var IMG='img/hp/sigevo/';/* data-base on the mount overrides the site root (test harness) */
var STACK='<svg viewBox="0 -20 20 20" fill="none" aria-hidden="true"><path d="M9.99959 -18.541L10.5918 -17.3242C11.1944 -16.086 11.9652 -14.937 12.8823 -13.9098L14.6758 -11.9011C18.2824 -7.86176 15.4152 -1.45801 10 -1.45801C4.58482 -1.45801 1.71763 -7.86175 5.32422 -11.9011L7.11673 -13.9088C8.0345 -14.9366 8.80572 -16.0865 9.40846 -17.3257L9.99959 -18.541Z" fill="currentColor"/><path d="M5 -6.46C5 -3.69857 7.23858 -1.46 10 -1.46C12.7614 -1.46 15 -3.69858 15 -6.46V-9C15 -11.7614 12.7614 -14 10 -14C7.23858 -14 5 -11.7614 5 -9V-6.46Z" fill="currentColor"/><path d="M9.9996 -4.64051C9.53937 -4.64051 9.13028 -4.71934 8.77233 -4.87701C8.4165 -5.03468 8.13525 -5.25414 7.92858 -5.53539C7.7219 -5.81664 7.61217 -6.14157 7.59939 -6.51018H8.80109C8.81175 -6.33333 8.87034 -6.17886 8.97687 -6.04676C9.08341 -5.91679 9.2251 -5.81558 9.40194 -5.74313C9.57879 -5.67069 9.77694 -5.63447 9.9964 -5.63447C10.2308 -5.63447 10.4385 -5.67495 10.6196 -5.75592C10.8007 -5.83902 10.9424 -5.95407 11.0447 -6.10109C11.147 -6.24811 11.197 -6.4175 11.1949 -6.60926C11.197 -6.80741 11.1459 -6.98213 11.0415 -7.1334C10.9371 -7.28468 10.7858 -7.40294 10.5877 -7.48816C10.3916 -7.57339 10.1551 -7.616 9.87815 -7.616H9.29967V-8.53007H9.87815C10.1061 -8.53007 10.3054 -8.56948 10.4758 -8.64832C10.6484 -8.72715 10.7837 -8.83795 10.8817 -8.98071C10.9797 -9.12559 11.0277 -9.29285 11.0255 -9.48248C11.0277 -9.66785 10.9861 -9.82872 10.9009 -9.96508C10.8178 -10.1036 10.6995 -10.2112 10.5461 -10.2879C10.3948 -10.3646 10.2169 -10.4029 10.0124 -10.4029C9.8121 -10.4029 9.62673 -10.3667 9.45628 -10.2943C9.28582 -10.2218 9.14839 -10.1185 9.04399 -9.98426C8.93959 -9.85215 8.88419 -9.69448 8.8778 -9.51125H7.73682C7.74534 -9.87772 7.85081 -10.1995 8.05322 -10.4764C8.25777 -10.7556 8.5305 -10.9729 8.8714 -11.1284C9.21231 -11.2861 9.59477 -11.3649 10.0188 -11.3649C10.4556 -11.3649 10.8348 -11.2829 11.1566 -11.1188C11.4804 -10.9569 11.7308 -10.7385 11.9076 -10.4637C12.0845 -10.1888 12.1729 -9.88518 12.1729 -9.55279C12.175 -9.18419 12.0664 -8.87524 11.8469 -8.62595C11.6296 -8.37666 11.3441 -8.21366 10.9904 -8.13696V-8.08582C11.4506 -8.0219 11.8032 -7.85144 12.0483 -7.57446C12.2954 -7.2996 12.4179 -6.95762 12.4158 -6.54853C12.4158 -6.18206 12.3114 -5.85393 12.1026 -5.56416C11.8959 -5.27652 11.6104 -5.05066 11.246 -4.8866C10.8838 -4.72254 10.4684 -4.64051 9.9996 -4.64051Z" fill="#fff"/></svg>';

var EZ={a1:[.13,1.07,.29,1.12],a2:[.09,1.19,.29,1.22],b2:[.22,1.19,.3,1.25],b4:[.11,1.17,.26,1.23]};
function bez(e,x){var x1=e[0],y1=e[1],x2=e[2],y2=e[3];
 function cx(t){return((1-3*x2+3*x1)*t+(3*x2-6*x1))*t*t+3*x1*t}
 function cy(t){return((1-3*y2+3*y1)*t+(3*y2-6*y1))*t*t+3*y1*t}
 var lo=0,hi=1,t=x;for(var i=0;i<30;i++){var v=cx(t);if(Math.abs(v-x)<1e-6)break;if(v<x)lo=t;else hi=t;t=(lo+hi)/2}
 return cy(t)}
function tw(t,t0,d,e){if(t<=t0)return 0;if(t>=t0+d)return 1;var p=(t-t0)/d;return e?bez(EZ[e],p):p}
function cl(v){return v<0?0:v>1?1:v}
function mix(a,b,p){var A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),r=[16,8,0].map(function(s){var x=(A>>s)&255,y=(B>>s)&255;return Math.round(x+(y-x)*cl(p))});return 'rgb('+r.join(',')+')'}

var SIG=[['first-dn','Начало падающего тренда'],['confirm-dn','Подтверждение падающего тренда'],['fading-dn','Ослабление падающего тренда'],['recovery-dn','Восстановление падающего тренда'],['osenter-dn','Зона перепроданности, вход'],['osexit-dn','Зона перепроданности, выход'],
 ['osexit-up','Зона перекупленности, выход'],['osenter-up','Зона перекупленности, вход'],['recovery-up','Восстановление растущего тренда'],['fading-up','Ослабление растущего тренда'],['confirm-up','Подтверждение растущего тренда'],['first-up','Начало растущего тренда']];

var DUR={a:6000,b:7600,c:9800},ORDER=['a','b','c'];
var LBL={a:'Сигнал от двух индикаторов',b:'Группировка при отдалении',c:'Двенадцать новых сигналов'};
/* crop window on narrow pages (stage px) */
var CROP={a:[740,170],b:[410,215],c:[410,185]};

function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function img(n,alt){return '<img src="'+IMG+n+'.svg" alt="'+(alt||'')+'" draggable="false">'}

function build(root){
 IMG=(root.getAttribute('data-base')||'')+'img/hp/sigevo/';
 var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 root.setAttribute('role','region');root.setAttribute('aria-label','Как менялись сигналы: анимация из трёх сцен');
 var v=el('div','sgv-v'),s=el('div','sgv-s');v.appendChild(s);root.appendChild(v);
 s.appendChild(el('div','sgv-bg','<i></i><i></i><i></i>'));
 var S={};
 /* --- scene A --- */
 var a=el('div','sgv-sc');a.dataset.s='a';S.a=a;
 a.innerHTML='<div class="sgv-t">Один и тот же сигнал от разных индикаторов</div>'+
  '<div class="sgv-bds"><div class="sgv-bd"><span class="i"><b style="width:59px">SMA</b><s style="width:164px">(9, 0, CLOSE)</s></span><span class="n"><u style="color:#4b8ceb">4892,53</u></span></div>'+
  '<div class="sgv-bd"><span class="i"><b style="width:35px">BB</b><s style="width:113px">(20, 2, 0)</s></span><span class="n"><u style="color:#9062e3">4876,14</u><u style="color:#c9ad63">4969,56</u><u style="color:#259ea0">4782,71</u></span></div></div>'+
  '<div class="sgv-cdl">'+img('candles')+'</div>'+
  '<div class="sgv-sg">'+img('s-confirm-up-2','Сигнал: стрелка вверх и две точки индикаторов')+'</div>'+
  '<div class="sgv-tip" role="tooltip"><div class="m"><span>Подтверждающий сигнал начала растущего тренда</span><br><span>Пересечение сигнальной линией нулевого уровня снизу вверх</span><br><span>Очередность индикаторов:</span><span style="color:#4b8ceb"><i>1.</i> Simple Moving Average</span><span style="color:#c9ad63"><i>2.</i> Bollinger Bands</span></div>'+img('tip-corner')+'</div>'+
  '<div class="sgv-hit" tabindex="-1" aria-label="Сигнал подтверждения растущего тренда"></div>'+
  '<div class="sgv-cur">'+img('cursor')+'</div>';
 s.appendChild(a);
 /* --- scene B --- */
 var b=el('div','sgv-sc');b.dataset.s='b';S.b=b;
 var cells=[['osenter-up','Зона перекупленности, вход','SMA','18:00'],['recovery-up','Восстановление растущего тренда','SMA','17:00'],['fading-up','Ослабление растущего тренда','BB','17:00']];
 b.innerHTML='<div class="sgv-t">Группировка сигналов&nbsp;<br>при изменении масштаба графика</div>'+
  '<div class="sgv-sb" style="left:485px;top:541px">'+img('s-osenter-up')+'</div>'+
  '<div class="sgv-sb" style="left:668px;top:438px">'+img('s-recovery-up')+'</div>'+
  '<div class="sgv-sb" style="left:851px;top:337px">'+img('s-fading-up')+'</div>'+
  '<div class="sgv-pop">'+img('pop-corner')+'<div class="sgv-pl">'+cells.map(function(c){return '<div class="sgv-c"><div class="b">'+img('s-'+c[0])+'</div><div class="x"><b style="height:'+(c[1].length>28?73:37)+'px">'+c[1]+'</b><span><i>'+c[2]+'</i><i>·</i><i>'+c[3]+'</i></span></div></div>'}).join('')+'</div></div>'+
  '<button class="sgv-st" type="button" tabindex="-1" aria-label="Группа из трёх сигналов" aria-expanded="false">'+STACK+'</button>';
 s.appendChild(b);
 /* --- scene C --- */
 var c=el('div','sgv-sc');c.dataset.s='c';S.c=c;
 c.innerHTML='<div class="sgv-t">Новый дизайн сигналов индикаторов</div>'+SIG.map(function(g,i){return '<div class="sgv-ic" role="img" aria-label="'+g[1]+'">'+img('s-'+g[0])+'</div>'}).join('')+'<div class="sgv-lb" aria-live="off"></div>';
 s.appendChild(c);
 var ics=[].slice.call(c.querySelectorAll('.sgv-ic')),lb=c.querySelector('.sgv-lb');
 /* tabs */
 var tb=el('div','sgv-tb');tb.setAttribute('role','tablist');tb.setAttribute('aria-label','Сцены');
 var tabs={};ORDER.forEach(function(k){var t=el('button','',LBL[k]+'<i></i>');t.type='button';t.setAttribute('role','tab');t.dataset.k=k;tabs[k]=t;tb.appendChild(t)});
 root.appendChild(tb);

 var A={sb:[].slice.call(b.querySelectorAll('.sgv-sb')),st:b.querySelector('.sgv-st'),pop:b.querySelector('.sgv-pop'),
  tip:a.querySelector('.sgv-tip'),cur:a.querySelector('.sgv-cur'),hit:a.querySelector('.sgv-hit')};

 var st={k:'a',t:0,play:!reduce,hover:false,focus:false,vis:true,last:0,live:{},user:{}},mob=false;

 function layoutGrid(){ics.forEach(function(e,i){var x,y;if(mob){x=517+(i%3)*150;y=210+Math.floor(i/3)*125}else{x=142+(i%6)*210;y=342+Math.floor(i/6)*210}e.style.left=x+'px';e.style.top=y+'px'});
  lb.style.top=(mob?710:712)+'px'}
 function resize(){var w=v.clientWidth;if(!w)return;var m=w<600;if(m!==mob){mob=m;root.classList.toggle('m',m);layoutGrid()}
  var k=w/(mob?620:1440);s.style.setProperty('--k',k);var cr=mob?CROP[st.k]:[0,0];s.style.setProperty('--cx',cr[0]+'px');s.style.setProperty('--cy',cr[1]+'px')}

 function liveGo(key,to,dur,e){var cur=liveVal(key);if(reduce)dur=0;st.live[key]={f:cur,to:to,t0:performance.now(),d:dur,e:e}}
 function liveVal(key){var L=st.live[key];if(!L)return null;var p=L.d?cl((performance.now()-L.t0)/L.d):1;var q=L.e&&L.to>L.f?bez(EZ[L.e],p):p;return L.f+(L.to-L.f)*q}

 function setTip(p,shown){A.tip.style.opacity=cl(p);A.tip.style.transform='scale('+(.9+.1*p)+')';if(shown!=null)A.tip.style.visibility=shown?'':'hidden'}
 function setPop(p,shown){A.pop.style.opacity=cl(p);A.pop.style.transform='scale('+(.9+.1*p)+')';A.pop.style.visibility=shown?'':'hidden';A.pop.classList.toggle('live',p>.5)}

 /* render scene k at time t (ms); timeline values, then user overrides */
 function render(){var k=st.k,t=st.t,L;
  ORDER.forEach(function(x){S[x].classList.toggle('on',x===k)});
  ORDER.forEach(function(x){tabs[x].setAttribute('aria-selected',x===k?'true':'false');tabs[x].tabIndex=x===k?0:-1;tabs[x].querySelector('i').style.width=(x===k?Math.min(100,t/DUR[k]*100):0)+'%'});
  if(k==='a'){
   var p1=tw(t,900,200,'a1'),p2=tw(t,1600,400);
   var cs=.2+.8*p1;A.cur.style.opacity=st.user.inside?0:cl(p1);A.cur.style.transform='translate('+(-272*p2)+'px,'+(104*p2)+'px) scale('+cs+')';
   var tp=t<2000?0:tw(t,2101,250,'a2');
   if((L=liveVal('tip'))!=null)tp=L;
   setTip(tp,t>=2000||st.live.tip?true:false);
  }else if(k==='b'){
   var q1=tw(t,1000,700),q2=tw(t,1800,200,'b2'),q3=tw(t,2800,300),q4=tw(t,3700,250,'b4');
   A.sb[0].style.transform='translate('+111*q1+'px,'+(-53*q1)+'px)';A.sb[2].style.transform='translate('+(-112*q1)+'px,'+56*q1+'px)';
   A.sb.forEach(function(e){e.style.opacity=1-q1});
   var so=t<1700?0:q2;A.st.style.opacity=cl(so);A.st.style.transform='translateY('+(-180*q3)+'px) scale('+(.2+.8*q2)+')';
   A.st.style.pointerEvents=so>.5?'auto':'none';A.st.tabIndex=so>.5?0:-1;
   var pp=t<3100?0:q4,pc=q4;if((L=liveVal('pop'))!=null){pp=L;pc=L}
   setPop(pp,t>=3100||st.live.pop);
   A.st.classList.remove('pr');A.st.style.color=pc>0&&pc<1?mix('#1d9169','#22614e',pc):'';if(pc>=1)A.st.classList.add('pr');
   A.st.setAttribute('aria-expanded',pp>.5?'true':'false');
  }else{
   var hi=st.user.ic!=null?st.user.ic:(t<800||t>=800+12*700?-1:Math.floor((t-800)/700));
   ics.forEach(function(e,i){e.classList.toggle('on',i===hi&&st.user.ic==null)});
   var g=SIG[hi];lb.innerHTML=g?g[1]+'<span>'+(i2s(hi))+'</span>':'';
  }
 }
 function i2s(i){return i<6?'Сигнал на продажу':'Сигнал на покупку'}

 function go(k,t){st.k=k;st.t=t||0;st.live={};st.user={inside:st.user.inside};resize();render()}
 function playing(){return st.play&&!st.hover&&!st.focus&&st.vis}
 function frame(now){var dt=now-(st.last||now);st.last=now;if(dt>100)dt=16;
  if(playing()){st.t+=dt;if(st.t>=DUR[st.k]){var i=(ORDER.indexOf(st.k)+1)%3;go(ORDER[i],0)}}
  render();raf=requestAnimationFrame(frame)}
 var raf=0;

 /* reduced motion: final frames, no autoplay */
 function finalT(k){return k==='c'?0:DUR[k]}
 if(reduce){st.t=finalT('a')}

 /* interactions */
 ORDER.forEach(function(k){tabs[k].addEventListener('click',function(){go(k,reduce?finalT(k):0)})});
 tb.addEventListener('keydown',function(e){var i=ORDER.indexOf(st.k);if(e.key==='ArrowRight'||e.key==='ArrowLeft'){i=(i+(e.key==='ArrowRight'?1:2))%3;go(ORDER[i],reduce?finalT(ORDER[i]):0);tabs[ORDER[i]].focus();e.preventDefault()}});
 root.addEventListener('pointerenter',function(){st.hover=true});
 root.addEventListener('pointerleave',function(){st.hover=false;st.live={};st.user={}});
 v.addEventListener('pointerenter',function(e){if(e.pointerType!=='touch')st.user.inside=true});
 v.addEventListener('pointerleave',function(){st.user.inside=false});
 root.addEventListener('focusin',function(){st.focus=true});
 root.addEventListener('focusout',function(e){if(!root.contains(e.relatedTarget))st.focus=false});
 function tipOn(){if(st.k!=='a')return;liveGo('tip',1,250,'a2')}
 function tipOff(){if(st.k!=='a'||!st.live.tip)return;liveGo('tip',0,reduce?0:120)}
 A.hit.addEventListener('pointerenter',tipOn);A.hit.addEventListener('pointerleave',tipOff);
 A.hit.addEventListener('focus',tipOn);A.hit.addEventListener('blur',tipOff);
 A.hit.addEventListener('click',tipOn);
 A.st.addEventListener('click',function(){var open=A.st.getAttribute('aria-expanded')==='true';liveGo('pop',open?0:1,open?150:250,'b4')});
 /* scene C: hover names the signal */
 ics.forEach(function(e,i){e.addEventListener('pointerenter',function(){st.user.ic=i});e.addEventListener('pointerleave',function(){if(st.user.ic===i)st.user.ic=null})});

 if('ResizeObserver' in window)new ResizeObserver(resize).observe(v);else addEventListener('resize',resize);
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){st.vis=es[0].isIntersecting}).observe(v);
 layoutGrid();resize();render();raf=requestAnimationFrame(frame);
 A.hit.tabIndex=0;
 root.sgv={seek:function(k,t){st.play=false;go(k,t)},state:st,render:render,tipOn:tipOn,stackClick:function(){A.st.click()}};
}
function init(){[].forEach.call(document.querySelectorAll('[data-sgv]'),function(r){if(!r.sgv)build(r)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
