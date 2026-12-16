(function(){
const root=document.querySelector('.hsp'),st=root.querySelector('.hsp-st');
const fit=()=>root.style.setProperty('--k',Math.min(root.clientWidth/375,root.clientHeight/812));fit();new ResizeObserver(fit).observe(root);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const P=new URLSearchParams(location.search),REF=P.get('s')&&P.get('ref')==='1',STATIC=P.get('s')==='wait';
const S={agree:false,info:false,code:'',card:{n:'',m:'',y:'',c:''},method:'card',step:1};
let cur=null,stack=[];

const byId=(scr,id)=>scr.querySelector('[data-id="'+id+'"]');
const byN=(scr,n)=>[...scr.querySelectorAll('[data-n="'+n+'"]')];
const byT=(scr,t)=>[...scr.querySelectorAll('.t')].filter(e=>e.textContent.trim()===t);
const k=()=>parseFloat(getComputedStyle(root).getPropertyValue('--k'))||1;
function hot(el,act,kind){if(!el)return el;el.classList.add('hot',kind||(el.tagName==='IMG'?'op':'ov'));el.addEventListener('click',e=>{e.stopPropagation();act(e)});return el}
function spot(scr,x,y,w,h,act,r,parent){const d=document.createElement('div');d.className='hot ov sp';d.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r||0}px`;d.addEventListener('click',e=>{e.stopPropagation();act(e)});(parent||scr).appendChild(d);return d}
/* absolute position of a node inside the screen */
function abs(el,scr){let x=0,y=0;for(let e=el;e&&e!==scr;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}return [x,y]}
function tpl(n){const d=document.createElement('div');d.innerHTML=HSP_SCREENS[n];return d}
function graft(el,src){if(!el||!src)return el;const c=src.cloneNode(true);c.style.left=el.style.left;c.style.top=el.style.top;el.replaceWith(c);return c}
function fix(scr,pairs){if(REF)return;pairs.forEach(([a,b])=>byT(scr,a).forEach(e=>e.textContent=b))}

function scroller(scr,el,top,h,bottomPad){
  if(!el)return;
  const sv=document.createElement('div');sv.className='sv';sv.style.cssText=`left:0;top:${top}px;width:375px;height:${h}px`;
  const inner=document.createElement('div');inner.style.cssText=`position:relative;height:${el.offsetHeight+(bottomPad||0)}px`;
  el.parentNode.insertBefore(sv,el);inner.appendChild(el);sv.appendChild(inner);
  el.style.top=(parseFloat(el.style.top)-top)+'px';
  const bar=document.createElement('div');bar.className='sb';bar.style.cssText=`top:${top}px;height:${h}px`;const th=document.createElement('i');bar.appendChild(th);scr.appendChild(bar);
  let t;const upd=()=>{const H=inner.offsetHeight,r=h/H;if(r>=1){bar.style.display='none';return}bar.style.display='';th.style.height=Math.max(24,h*r)+'px';th.style.transform=`translateY(${(h-Math.max(24,h*r))*sv.scrollTop/(H-h)}px)`};
  const wake=()=>{upd();bar.classList.add('on');clearTimeout(t);t=setTimeout(()=>bar.classList.remove('on'),900)};
  sv.addEventListener('scroll',wake);sv.addEventListener('mouseenter',wake);bar.addEventListener('mouseenter',wake);
  let drag=null;th.addEventListener('pointerdown',e=>{drag={y:e.clientY,s:sv.scrollTop};th.setPointerCapture(e.pointerId);e.preventDefault()});
  th.addEventListener('pointermove',e=>{if(!drag)return;const H=inner.offsetHeight;sv.scrollTop=drag.s+(e.clientY-drag.y)/k()*(H/h);wake()});
  th.addEventListener('pointerup',()=>drag=null);
  let pd=null;sv.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.target.closest('input'))return;pd={y:e.clientY,s:sv.scrollTop,m:false}});
  window.addEventListener('pointermove',e=>{if(!pd)return;const dy=(e.clientY-pd.y)/k();if(Math.abs(dy)>4)pd.m=true;if(pd.m){sv.scrollTop=pd.s-dy;wake()}});
  window.addEventListener('pointerup',()=>{if(pd&&pd.m){const stop=e=>{e.stopPropagation();e.preventDefault()};sv.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>sv.removeEventListener('click',stop,{capture:true}),0)}pd=null});
  sv.refresh=upd;upd();return sv;
}

const back=()=>{if(stack.length)go(stack.pop(),-1,true);else go('start',-1,true)};
function backBtn(scr){const c=byN(scr,'chevron_left')[0]||byN(scr,'Content').find(e=>e.tagName==='IMG'&&parseFloat(e.style.top)>=6&&parseFloat(e.style.top)<=12);if(c){const [x,y]=abs(c,scr);spot(scr,8,y-8,40,c.offsetHeight+16,back,10)}}

/* contract: sums and the agree checkbox, the same on the collapsed and expanded variants */
const SIGN_FIX=[['45 000 ₽','40 000 ₽'],['51 000 ₽','46 000 ₽']];
function contract(scr,name){
  const sv=scroller(scr,scr.firstElementChild.children[1],88,724,0);
  fix(scr,SIGN_FIX);
  const okT=tpl('signok'),offT=tpl('sign');
  const box28=t=>byN(t,'Check box').find(e=>(e.getAttribute('style')||'').includes('width:28px'));
  const okBox=box28(okT),offBox=box28(offT),okBtn=byN(okT,'Button').pop(),offBtn=byN(offT,'Button').pop();
  let cb=box28(scr),b=byN(scr,'Button').pop();
  hot(cb.parentElement,()=>{S.agree=!S.agree;paint()});
  function paint(){
    cb=graft(cb,S.agree?okBox:offBox);b=graft(b,S.agree?okBtn:offBtn);
    if(S.agree)hot(b,()=>go('sms'));else b.style.cursor='default';
  }
  paint();
  /* «Информация о квартире» expands / collapses */
  const ttl=byT(scr,'Информация о квартире')[0];
  if(ttl){const row=ttl.parentElement;hot(row,()=>{S.info=!S.info;const y=sv.scrollTop;go(S.info?'info':'sign',0,false,true);const n=cur.querySelector('.sv');if(n)n.scrollTop=y})}
  /* inventory rows open the item card */
  byN(scr,'Cell').forEach((c,i)=>{if(c.offsetHeight!==56)return;hot(c,()=>{const sp=[...c.querySelectorAll('.t')].map(e=>e.textContent.trim());S.item={name:sp[0],brand:sp[1],qty:sp[2],state:sp[3],note:!!c.querySelector('[data-n="TagChevron"]')};go('item')})});
}

const SETUP={
 start(scr){
  hot(byN(scr,'Button').find(e=>e.offsetWidth===343),()=>{go(S.signed?'rent':'sign')});
 },
 sign(scr){backBtn(scr);contract(scr,'sign')},
 signok(scr){S.agree=true;backBtn(scr);contract(scr,'signok')},
 info(scr){S.info=true;backBtn(scr);contract(scr,'info')},
 item(scr){
  backBtn(scr);
  const it=S.item;if(!it||REF)return;
  const cells=byN(scr,'CellInvers');
  const val=(i,v)=>{const sp=cells[i]&&[...cells[i].querySelectorAll('.t')];if(sp&&sp.length)sp[sp.length-1].textContent=v};
  const once=v=>{const w=v.split(' '),h=w.length/2;return (w.length%2===0&&w.slice(0,h).join(' ')===w.slice(h).join(' '))?w.slice(0,h).join(' '):v.replace(/^(\S+)( \1)+.*$/,'$1')};
  val(0,once(it.name));val(1,once(it.brand.replace(/\s*·.*$/,'')));val(2,it.qty.replace(/^·\s*/,'').replace(/\s*·$/,''));val(3,it.state.replace(/^·\s*/,''));
  if(it.note)val(4,'Небольшая потёртость на правом подлокотнике, на фото в описи видно');else if(cells[4])cells[4].style.display='none';
 },
 sms(scr){
  backBtn(scr);
  const boxes=byN(scr,'Input / Simple').filter(e=>e.offsetWidth<60);
  const two=tpl('sms2'),filled=byN(two,'Input / Simple').filter(e=>e.getAttribute('style').includes('width:55.8px'));
  const focus=boxes[0].firstElementChild.cloneNode(true),plain=boxes[1].firstElementChild.cloneNode(true);
  const draw=()=>{
    boxes.forEach((b,i)=>{
      const d=S.code[i];
      let inner=d?filled[i].firstElementChild.cloneNode(true):(i===S.code.length?focus:plain).cloneNode(true);
      if(d)inner.querySelector('.t').textContent=d;
      b.firstElementChild.replaceWith(inner);
    });
  };
  const type=d=>{if(S.code.length>=5)return;S.code+=d;draw();if(S.code.length===5)setTimeout(()=>{if(cur===scr){S.code='';go('wait')}},350)};
  const del=()=>{S.code=S.code.slice(0,-1);draw()};
  /* numpad: 1 2 3 / 4 5 6 / 7 8 9 / – 0 ⌫ */
  const kb=byN(scr,'Keyboards / iPhone XS / Numpad')[0];
  const rows=[527,580,634,688],cols=[6,129,252];
  [['1','2','3'],['4','5','6'],['7','8','9'],[null,'0','del']].forEach((r,ri)=>r.forEach((key,ci)=>{
    if(!key)return;
    const d=spot(scr,cols[ci],rows[ri],117,ri===3||ri===0?46:47,()=>key==='del'?del():type(key),5);
    if(key==='del')d.style.borderRadius='5px';
  }));
  /* the SMS suggestion over the keyboard fills the whole code */
  spot(scr,132,477,111,42,()=>{S.code='';'12345'.split('').forEach((d,i)=>setTimeout(()=>type(d),i*40))},6);
  /* physical keyboard works too */
  const kh=e=>{if(cur!==scr){removeEventListener('keydown',kh);return}if(/^\d$/.test(e.key))type(e.key);else if(e.key==='Backspace')del()};
  addEventListener('keydown',kh);
  draw();
 },
 sms2(scr){backBtn(scr)},
 wait(scr){
  const l=byN(scr,'loader')[0];if(l&&!STATIC)l.classList.add('spin');
  if(!STATIC)setTimeout(()=>{if(cur===scr){S.signed=true;go('signed',0,false,true)}},1700);
 },
 signed(scr){
  S.signed=true;
  hot(byN(scr,'Button').find(e=>e.offsetWidth===343),()=>go(S.method==='split'?'split':'pay'));
 },
 pay(scr){payment(scr,'card')},
 split(scr){payment(scr,'split')},
 card0(scr){cardForm(scr)},
 card(scr){backBtn(scr)},
 pay2(scr){
  backBtn(scr);
  hot(byN(scr,'Button').find(e=>e.offsetWidth===343),()=>go('paid'));
 },
 paid(scr){
  S.paid=true;
  const x=byN(scr,'close')[0]||byN(scr,'Cross')[0];
  hot(byN(scr,'Button').find(e=>e.offsetWidth===343),()=>{stack=[];go('rent')});
 },
 rent(scr){
  stack=[];
  const docs=byT(scr,'Документы')[0];if(docs)hot(docs.closest('[data-n="Button"]')||docs.parentElement,()=>sheet(scr));
 },
 docs(scr){
  const c=byT(scr,'Закрыть')[0];if(c)hot(c.closest('[data-n="Button"]')||c,()=>go('rent',0,false,true));
  const ov=byN(scr,'Overlay')[0];if(ov){ov.style.pointerEvents='auto';ov.addEventListener('click',()=>go('rent',0,false,true))}
 },
};

/* payment: step 1 is the commission and insurance; «Новой картой» opens the card form, «Яндекс сплит» goes to the partner */
const PAY_FIX=[['20 000 ₽','5 000 ₽'],['6 000 ₽','1 000 ₽'],['26 000 ₽','6 000 ₽']];
function payment(scr,m){
  backBtn(scr);fix(scr,PAY_FIX);S.method=m;
  const rowCard=byT(scr,'Новой картой')[0],rowSplit=byT(scr,'Яндекс сплит')[0];
  const r1=rowCard&&rowCard.closest('[data-n="Selection items"]'),r2=rowSplit&&rowSplit.closest('[data-n="Selection items"]');
  if(m==='split'&&r1)hot(r1,()=>go('pay',0,false,true));
  if(m==='card'&&r2)hot(r2,()=>go('split',0,false,true));
  const btn=byN(scr,'Button').find(e=>e.offsetWidth===343);
  hot(btn,()=>{if(m==='card')go('card0');else{S.step=2;go('pay2')}});
}

function cardForm(scr){
  backBtn(scr);
  const full=tpl('card');
  const fields=[['I550:18291;550:17517','n','XXXX XXXX XXXX XXXX',19],['I550:18299;550:17517','m','ММ',2],['I550:18304;550:17517','y','ГГ',2],['I854:19985;550:17517','c','CVV/CVC',3]];
  const btn0=byN(scr,'Button').find(e=>e.offsetWidth===343),btnOn=byN(full,'Button').find(e=>e.getAttribute('style').includes('width:343px'));
  const btnOff=btn0.cloneNode(true);let btn=btn0;
  const logos0=byN(scr,'Logos')[0],mc=byN(full,'System pay')[0];let mcEl=null;
  if(logos0&&mc){mcEl=mc.cloneNode(true);mcEl.style.left=(parseFloat(logos0.style.left)+parseFloat(logos0.style.width)-parseFloat(mc.style.width))+'px';mcEl.style.top='0px';mcEl.style.display='none';logos0.after(mcEl)}
  const ok=()=>S.card.n.replace(/\D/g,'').length===16&&+S.card.m>=1&&+S.card.m<=12&&S.card.y.length===2&&S.card.c.length===3;
  const refresh=()=>{
    const want=ok()?btnOn:btnOff;btn=graft(btn,want);
    if(ok())hot(btn,()=>{S.step=2;stack=stack.filter(s=>s!=='card0');go('pay2')});else btn.style.cursor='default';
    if(mcEl){const m=S.card.n.startsWith('5');mcEl.style.display=m?'':'none';logos0.style.display=m?'none':''}
  };
  const inputs=[];
  fields.forEach(([id,key,ph,max],i)=>{
    const fr=byId(scr,id);if(!fr)return;
    const [x,y]=abs(fr,scr);const sp=fr.querySelector('.t');if(sp)sp.style.visibility='hidden';
    const bx=document.createElement('div');bx.className='fbox';bx.style.cssText=`left:${x}px;top:${y}px;width:${fr.offsetWidth}px;height:${fr.offsetHeight}px`;
    const inp=document.createElement('input');inp.className='inp';inp.placeholder=ph;inp.inputMode='numeric';inp.autocomplete='off';inp.maxLength=max;
    inp.setAttribute('aria-label',['Номер карты','Месяц','Год','CVV/CVC'][i]);
    inp.style.cssText=`left:${x+16}px;top:${y+16}px;width:${fr.offsetWidth-32}px`;
    inp.value=S.card[key];
    inp.addEventListener('focus',()=>bx.classList.add('f'));inp.addEventListener('blur',()=>{bx.classList.remove('f');bx.classList.toggle('e',key==='m'&&inp.value.length===2&&!(+inp.value>=1&&+inp.value<=12))});
    inp.addEventListener('input',()=>{
      let v=inp.value.replace(/\D/g,'');
      if(key==='n')v=v.slice(0,16).replace(/(\d{4})(?=\d)/g,'$1 ');
      inp.value=v;S.card[key]=v;bx.classList.remove('e');refresh();
      if(v.length>=max&&inputs[i+1])inputs[i+1].focus();
    });
    bx.addEventListener('pointerdown',e=>{e.preventDefault();inp.focus()});
    scr.appendChild(bx);scr.appendChild(inp);inputs.push(inp);
  });
  refresh();
}

function sheet(scr){go('docs',0,false,true)}

/* ---------- navigation ---------- */
function render(n){const scr=document.createElement('div');scr.className='scr';scr.dataset.s=n;scr.innerHTML=HSP_SCREENS[n];return scr}
function go(n,dir,isBack,replace){
  if(cur&&!isBack&&!replace)stack.push(cur.dataset.s);
  const scr=render(n);st.appendChild(scr);(SETUP[n]||(()=>{}))(scr,n);
  const old=cur;cur=scr;
  if(old){
    if(RM||dir===0){old.remove()}
    else{
      const d=dir===undefined?1:dir;
      scr.style.transform=`translateX(${d*100}%)`;scr.style.zIndex=d>0?2:1;old.style.zIndex=d>0?1:2;
      requestAnimationFrame(()=>requestAnimationFrame(()=>{scr.classList.add('mv');old.classList.add('mv');scr.style.transform='';old.style.transform=`translateX(${-d*30}%)`}));
      setTimeout(()=>old.remove(),320);
    }
  }
}
const s0=P.get('s')||'start';
if(P.get('agree'))S.agree=true;
go(HSP_SCREENS[s0]?s0:'start',0);
window.hspGo=go;window.hspS=S;
})();
