(()=>{
const root=document.querySelector('.hfl');
const I='img/hp/floya/';
const ic=(n,c='')=>`<i class="ic ${c}">${(window.FLI||{})[n]||''}</i>`;
const seti=(el,n)=>{el.innerHTML=(window.FLI||{})[n]||''};
const T=' ';
const money=v=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,T)+T+'₽';
const plural=n=>{const a=n%10,b=n%100;return n+' '+(a===1&&b!==11?'товар':a>=2&&a<=4&&(b<12||b>14)?'товара':'товаров')};

// products (test data). Shops: Floya, CvetiKruti, MozaikaShop = three different stores
const P={
 p1:{t:'Букет из 101 розы сорта Джумилия в упаковке из фольги',p:100500,o:200500,b:'3'+T+'120',shop:'Floya',st:1,img:'thumb.webp'},
 p1b:{t:'Букет из 101 розы сорта Джумилия в упаковке из фольги',p:100500,o:200500,b:'3'+T+'120',shop:'Floya',st:4,img:'thumb.webp'},
 p2:{t:'Коробка из пион станет не только отличным дополнением любого подарка, но и самостоятельным презентом',p:10500,o:12500,b:'3'+T+'120',shop:'CvetiKruti',st:2,img:'thumb-p2.webp'},
 p3:{t:'Букет пионов станет не только отличным дополнением любого подарка, но и самостоятельным презентом',p:20990,o:0,b:'4'+T+'120',shop:'MozaikaShop',st:3,img:'thumb-p3.webp'},
};
const S={scr:'card',fav:true,cart:[],favs:{}};
const qs=new URLSearchParams(location.search).get('s');
if(qs==='card-a'){S.cart=[]}
if(qs==='card-b'){S.fav=false;S.cart=[{id:'p1',q:1,s:true}]}
if(qs==='cart-split'){S.scr='cart';S.cart=[{id:'p1',q:1,s:true},{id:'p1b',q:2,s:true}]}
if(qs==='cart-0'){S.scr='cart';S.cart=[{id:'p1',q:1,s:false},{id:'p1b',q:2,s:false}];P.p1b.st=1}
if(qs==='empty'){S.scr='cart';S.cart=[]}
const sheetMulti=qs==='sheet-multi';if(sheetMulti){S.scr='cart';S.cart=[{id:'p1',q:1,s:true},{id:'p2',q:1,s:true}]}
const qh=new URLSearchParams(location.search).get('h');if(qh)root.style.setProperty('--h',qh+'px');

root.innerHTML=`<div class="stage">
<img class="sb" src="${I}st-bar.svg" alt="">
<section class="scr" id="card">
  <div class="sc cd-sc" data-sc><div class="cd-in">
    <img class="cd-img" src="${I}card-content.webp" alt="" draggable="false">
    <button class="bs l56 cd-one" data-a="one">Купить в${' '}1${' '}клик</button>
  </div></div>
  <div class="cd-nav"><button class="cd-back" data-a="back" aria-label="Назад">${ic('nav-back')}</button><button class="cd-share" data-a="share" aria-label="Поделиться">${ic('nav-share')}</button><button class="cd-fav" data-a="fav" aria-label="В избранное">${ic('nav-heart')}</button></div>
  <div class="bar pin" id="cpin"></div>
</section>
<section class="scr" id="cart" hidden>
  <div class="sc ct-sc" data-sc><div class="ct-in" id="ctin"></div></div>
  <div class="ct-nav"><button class="ct-addr" data-a="addr">${ic('pin','pinx')}<span>Героев-Разведчиков 26/4</span>${ic('chev-down','chev')}</button></div>
  <div class="bar cpin" id="tpin"></div>
</section>
<section class="scr" id="empty" hidden>
  <div class="em-nav"></div>
  <div class="em-ic">${ic('empty-basket')}</div>
  <p class="em-t">В корзине пусто</p>
  <p class="em-s">Выбирайте товары из каталога<br>и${' '}они${' '}будут ждать вас здесь</p>
  <button class="bs l56 em-b" data-a="tocard">В каталог</button>
</section>
<div class="bar tb" id="tb">
  <button data-a="tab-home" aria-label="Главная">${ic('t-home')}</button>
  <button data-a="tab-search" aria-label="Поиск" style="left:75px">${ic('t-search')}</button>
  <button data-a="tab-cart" aria-label="Корзина" style="left:150px">${ic('t-basket')}<span class="dot" hidden></span></button>
  <button data-a="tab-fav" aria-label="Избранное" style="left:225px">${ic('t-heart')}</button>
  <button data-a="tab-user" aria-label="Профиль" style="left:300px">${ic('t-user')}<span class="dot"></span></button>
  <span class="hi"></span>
</div>
<div class="sh-bg" data-a="shclose"></div>
<div class="sh" id="sh"></div>
</div>`;
const $=s=>root.querySelector(s);
const stage=$('.stage');
const fit=()=>root.style.setProperty('--k',root.clientWidth/375);fit();new ResizeObserver(fit).observe(root);

const line=id=>S.cart.find(l=>l.id===id);
const add=(id,n=1)=>{const l=line(id);if(l){l.q+=n;l.s=true}else S.cart.push({id,q:n,s:true})};

function renderCardBar(){
  const l=line('p1');const el=$('#cpin');
  el.innerHTML=l?`<button class="bs l56 go" data-a="tocart">В корзину</button>
    <div class="stp"><button class="m" data-a="p1-">${ic('st-minus')}</button><b>${l.q}</b><button class="p" data-a="p1+">${ic('st-plus')}</button></div>`
   :`<p class="pr">${money(P.p1.p)}</p><p class="po">${money(P.p1.o)}</p><button class="bp l56 add" data-a="p1add">В корзину</button>`;
  const f=$('.cd-fav');f.classList.toggle('on',S.fav);seti(f.querySelector('.ic'),S.fav?'nav-heart-on':'nav-heart');
  f.setAttribute('aria-pressed',S.fav);
}
function qw(q){return String(q)==='1'?58:String(q).length===1?62:62+(String(q).length-1)*10}
function renderCart(){
  const sel=S.cart.filter(l=>l.s),all=S.cart.length&&sel.length===S.cart.length;
  const stores=new Set(S.cart.map(l=>P[l.id].st));
  const rows=S.cart.map((l,i)=>{const p=P[l.id],w=qw(l.q),buyX=343-(40+4+w+4+40)-8-81;
    return `<div class="ct-row${i<S.cart.length-1?' dv':''}" data-id="${l.id}">
      <div class="ct-img"><img src="${I}${p.img}" alt="" draggable="false"></div><span class="bb"><i></i><b>${p.b}</b></span>
      <div class="ct-lb"><p class="ct-pr"><b class="${p.o?'d':''}">${money(p.p)}</b>${p.o?`<s>${money(p.o)}</s>`:''}</p><p class="ct-shop">${p.shop}</p><p class="ct-t">${p.t}</p></div>
      <button class="selb" data-a="sel" aria-label="Выбрать"><span class="sel${l.s?' on':''}"></span></button>
      <button class="ct-fv" data-a="rfav" aria-label="В избранное"><img class="n" src="${I}${S.favs[l.id]?'fav-on':'fav-off'}.svg" alt=""><img class="h" src="${I}${S.favs[l.id]?'fav-on-h':'fav-off-h'}.svg" alt=""></button>
      <button class="ct-tr bg" data-a="del" aria-label="Удалить">${ic('trash')}</button>
      <button class="bo l40 ct-buy" style="left:${buyX}px" data-a="buy">Купить</button>
      <div class="ct-st"><button data-a="q-" ${l.q<=1?'disabled':''} aria-label="Меньше">${ic(l.q<=1?'minus-off':'minus')}</button><span class="q" style="width:${w}px">${l.q}</span><button data-a="q+" aria-label="Больше">${ic('plus')}</button></div>
    </div>`}).join('');
  const inCart=id=>!!line(id);
  $('#ctin').innerHTML=`<div class="ct-card">
     <h2 class="ct-h">Доставка от${' '}120 минут</h2>
     <div class="ct-act"><button class="ct-del" data-a="delsel" ${sel.length?'':'disabled'}>${ic(sel.length?'x-on':'x-off')}Удалить выбранные</button>
       <button class="ct-all" data-a="all">Выбрать все<span class="sel${all?' on':''}"></span></button></div>
     <div class="ct-rows">${rows}</div></div>
   <div class="ct-recs"><img src="${I}cart-recs.webp" alt="" draggable="false">
     <button class="l40 rb ${inCart('p3')?'in':'bp'}" style="left:16px" data-a="rec-p3">${inCart('p3')?'В корзине':'В корзину'}</button>
     <button class="l40 rb ${inCart('p2')?'in':'bp'}" style="left:197.5px" data-a="rec-p2">${inCart('p2')?'В корзине':'В корзину'}</button></div>`;
  const sum=sel.reduce((a,l)=>a+P[l.id].p*l.q,0),n=sel.reduce((a,l)=>a+l.q,0);
  $('#tpin').innerHTML=`<p class="sum">${money(sum)}</p><p class="cnt">${n?plural(n):'Выберите товары'}</p><button class="bp l56 go" data-a="order" ${n?'':'disabled'}>К${' '}оформлению</button>`;
}
function renderTabs(){
  const onCart=S.scr!=='card';const b=[...root.querySelectorAll('#tb button')];
  b[0].classList.toggle('a',!onCart);seti(b[0].querySelector('.ic'),onCart?'t-home':'t-home-a');
  b[2].classList.toggle('a',onCart);seti(b[2].querySelector('.ic'),onCart?'t-basket-a':'t-basket');
  b[2].querySelector('.dot').hidden=!S.cart.length;
}
function render(){
  const empty=S.scr==='cart'&&!S.cart.length;
  $('#card').hidden=S.scr!=='card';$('#cart').hidden=S.scr!=='cart'||empty;$('#empty').hidden=!empty;
  renderCardBar();renderCart();renderTabs();bars.forEach(b=>b.upd());
}
function sheet(kind){
  const sel=S.cart.filter(l=>l.s);const one=kind==='one';
  const items=one?[{id:'p1',q:1}]:sel;
  const sum=items.reduce((a,l)=>a+P[l.id].p*l.q,0),n=items.reduce((a,l)=>a+l.q,0);
  const stores=new Set(items.map(l=>P[l.id].st)).size,multi=stores>1;
  if(multi)S.dl='time';else if(!S.dl)S.dl='now';
  const now=S.dl==='now';
  $('#sh').innerHTML=`<div class="sh-g"></div><h3>Доставка ${now?'<em>через 35–55 мин</em>':'<em>сегодня 10:00–10:30</em>'}</h3>
   <div class="dlv">
     <button class="dl${now?' on':''}" data-a="dl-now" ${multi?'disabled':''}><b>Сейчас</b><span>${multi?'Только при заказе из'+T+'одного магазина':'35–55 мин'}</span><i class="rd"></i></button>
     <button class="dl${now?'':' on'}" data-a="dl-time"><b>Ко времени</b><span>Сегодня <i class="nw">10:00–10:30</i></span><i class="rd"></i></button>
   </div>
   ${multi?`<p>Букеты из${T}${stores} магазинов привезут ${stores} курьера, поэтому только ко${T}времени.</p>`:''}
   <div class="rw"><span>${plural(n)}</span><b>${money(sum)}</b></div>
   <button class="bp l56" data-a="shclose">Перейти к${T}оплате</button><button class="bs l56" data-a="shclose">${one?'Вернуться к букету':'Вернуться в корзину'}</button>`;
  S.sk=kind;root.classList.add('sheet');
}

root.addEventListener('click',e=>{
  if(moved)return;
  const b=e.target.closest('[data-a]');if(!b||b.disabled)return;
  const a=b.dataset.a,row=b.closest('.ct-row'),id=row&&row.dataset.id,l=id&&line(id);
  switch(a){
    case 'fav':S.fav=!S.fav;break;
    case 'p1add':add('p1');break;
    case 'p1+':line('p1').q++;break;
    case 'p1-':{const x=line('p1');if(x.q>1)x.q--;else S.cart=S.cart.filter(y=>y!==x);break}
    case 'tocart':case 'tab-cart':S.scr='cart';$('.ct-sc').scrollTop=0;break;
    case 'tab-home':case 'tocard':case 'back':S.scr='card';break;
    case 'sel':l.s=!l.s;break;
    case 'all':{const on=!(S.cart.length&&S.cart.every(x=>x.s));S.cart.forEach(x=>x.s=on);break}
    case 'delsel':S.cart=S.cart.filter(x=>!x.s);break;
    case 'del':S.cart=S.cart.filter(x=>x!==l);break;
    case 'q+':l.q++;break;
    case 'q-':if(l.q>1)l.q--;break;
    case 'rfav':S.favs[id]=!S.favs[id];break;
    case 'buy':S.cart.forEach(x=>x.s=x===l);render();sheet('cart');return;
    case 'rec-p2':case 'rec-p3':{const pid=a.slice(4);if(line(pid)){S.scr='cart'}else add(pid);break}
    case 'order':sheet('cart');return;
    case 'one':sheet('one');return;
    case 'shclose':root.classList.remove('sheet');return;
    case 'dl-now':case 'dl-time':S.dl=a.slice(3);sheet(S.sk);return;
    default:return; // share, address, search, favourites, profile: outside this flow
  }
  render();
});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(root.classList.contains('sheet'))root.classList.remove('sheet');else parent!==window&&parent.postMessage('hp-esc','*')}});

// mouse drag-to-scroll (phone feel) + overlay scrollbars
let moved=false;
const bars=[...root.querySelectorAll('[data-sc]')].map(sc=>{
  const t=document.createElement('div');t.className='sbar';sc.parentNode.appendChild(t);let hide;
  const upd=()=>{const h=sc.clientHeight,H=sc.scrollHeight;if(H<=h+1){t.style.display='none';return}t.style.display='';
    const th=Math.max(32,h*h/H);t.style.height=th+'px';t.style.top=(sc.offsetTop+(h-th)*sc.scrollTop/(H-h))+'px'};
  const show=()=>{upd();t.classList.add('on');clearTimeout(hide);hide=setTimeout(()=>t.classList.remove('on'),700)};
  sc.addEventListener('scroll',show,{passive:true});
  t.addEventListener('pointerenter',()=>{t.classList.add('on');clearTimeout(hide)});
  t.addEventListener('pointerleave',()=>{if(!t.classList.contains('drag'))show()});
  t.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();t.setPointerCapture(e.pointerId);t.classList.add('drag');
    const y0=e.clientY,s0=sc.scrollTop,k=+getComputedStyle(root).getPropertyValue('--k')||1,r=(sc.scrollHeight-sc.clientHeight)/(sc.clientHeight-t.offsetHeight);
    const mv=ev=>{sc.scrollTop=s0+(ev.clientY-y0)/k*r};const up=()=>{t.classList.remove('drag');t.removeEventListener('pointermove',mv);t.removeEventListener('pointerup',up);show()};
    t.addEventListener('pointermove',mv);t.addEventListener('pointerup',up)});
  let y0=null,s0=0;
  sc.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;y0=e.clientY;s0=sc.scrollTop;moved=false});
  addEventListener('pointermove',e=>{if(y0===null)return;const k=+getComputedStyle(root).getPropertyValue('--k')||1,d=(e.clientY-y0)/k;if(Math.abs(d)>5)moved=true;if(moved)sc.scrollTop=s0-d});
  addEventListener('pointerup',()=>{y0=null;setTimeout(()=>moved=false,0)});
  return {upd};
});
render();if(sheetMulti)sheet('cart');
// test hook for the diff toolchain
window.hpDump=()=>[...stage.querySelectorAll('p,b,s,span,h2,button')].filter(e=>e.childNodes.length&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&e.offsetParent).map(e=>{const r=e.getBoundingClientRect(),k=+getComputedStyle(root).getPropertyValue('--k')||1,c=getComputedStyle(e);
  return [e.textContent.trim().replace(/\s+/g,' '),(r.x/k).toFixed(1),(r.y/k).toFixed(1),(r.width/k).toFixed(1),(r.height/k).toFixed(1),c.fontSize,c.fontWeight,c.lineHeight,c.letterSpacing,c.color].join('|')}).join('\n');
})();
