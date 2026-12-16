(function(){
const I='img/hp/geos/';
const root=document.querySelector('.gs');
root.innerHTML='<div class="st"></div>';
const st=root.querySelector('.st');
const fit=()=>root.style.setProperty('--k',root.clientWidth/375);
new ResizeObserver(fit).observe(root);fit();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&parent!==window)parent.postMessage('hp-esc','*')});

/* ---------- test data (one consistent set) ---------- */
// battery: d = default (green 15/24), l = low (orange 7/24), m = minimum (red 3/24)
const SC=[
 {id:'321-443',x:235,y:255,pct:41,b:'d',time:'≈ 1 ч 2 мин',km:16},
 {id:'318-205',x:195,y:294,pct:18,b:'l',time:'≈ 27 мин',km:7},
 {id:'207-916',x:65,y:78,pct:15,b:'l',time:'≈ 23 мин',km:6},
 {id:'233-221',x:73,y:421,pct:64,b:'d',time:'≈ 1 ч 37 мин',km:25},
 {id:'145-870',x:30,y:472,pct:6,b:'m',time:'≈ 8 мин',km:2},
 {id:'402-317',x:289,y:514,pct:57,b:'d',time:'≈ 1 ч 26 мин',km:22}];
const PK=[{x:175,y:219},{x:97,y:484}];
const CARDS=[{t:'MasterCard',n:'4822'},{t:'VISA',n:'2233'},{t:'MasterCard',n:'6822'}];
const BAT={d:['#A3F267',15],l:['#FF7E36',7],m:['#FF365A',3]};
const PIN='M22.3946 41.547L20 45.2632L17.6054 41.547C16.5008 39.8328 14.6011 38.797 12.5618 38.797H9C4.02944 38.797 0 34.7676 0 29.797V9C0 4.02944 4.02944 0 9 0H31C35.9706 0 40 4.02944 40 9V29.797C40 34.7676 35.9706 38.797 31 38.797H27.4382C25.3989 38.797 23.4992 39.8328 22.3946 41.547Z';
const TARIFF={start:5,min:.5};

/* ---------- app state ---------- */
const S={v:'map',ov:null,sel:0,card:0,
  ride:null,        // {t0, paused, pausedAt, pausedMs, km, sc}
  atPark:false,     // the rider is at one of our parkings
  book:null,        // {sc, until}
  code:'',stars:3,flashOn:false,busy:false};
let timers=[],tick=null,qrAuto=null,prevKeys=new Set();
const later=(ms,f)=>{const t=setTimeout(f,ms);timers.push(t);return t};
const clearTimers=()=>{timers.forEach(clearTimeout);timers=[]};

/* ---------- helpers ---------- */
const img=(src,x,y,w,h,cls='')=>`<img class="a ${cls}" src="${I}${src}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px" alt="" draggable="false">`;
const t=(cls,x,y,w,txt,extra='')=>`<div class="a ${cls}" style="left:${x}px;top:${y}px;width:${w}px;${extra}">${txt}</div>`;
const fmtMoney=v=>(Math.round(v*10)/10).toString().replace('.',',')+' $';
const fmtKm=v=>v<0.05?'0 км':(Math.round(v*10)/10).toString().replace('.',',')+' км';
const two=n=>String(n).padStart(2,'0');
const sb=(light)=>img(light?'sb_light.png':'sb_dark.png',0,0,375,44,'sb ns');
const hi=(w)=>`<div class="a hi${w?' w':''} ns"></div>`;
const scrim=(k)=>`<div class="a scrim" data-k="${k}"></div>`;
const cardLogo=(c,x,y)=>c.t==='VISA'?`<div class="a chip" style="left:${x}px;top:${y}px">${img('visa_logo.png',3.7,6,20.6,6.8)}</div>`:`<div class="a chip" style="left:${x}px;top:${y}px">${img('ic_mc20.svg',4,0,20,20)}</div>`;

function marker(s,i,red){
  const [col,w]=BAT[s.b];
  return `<button class="a mk${red?' sel':''}" data-act="mk" data-i="${i}" style="left:${s.x}px;top:${s.y}px" aria-label="Самокат ${s.id}">
   <svg width="40" height="46" viewBox="0 0 40 46"><path class="pin" d="${PIN}" fill="${red?'#D9141B':'#354764'}"/></svg>
   <img class="sc" src="${I}mk_scooter.svg" alt=""><span class="bt"><i style="width:${w}px;background:${col}"></i></span></button>`;
}
function mapLayer(o={}){
  let h=`<img class="a map" src="${I}map.webp" alt="" draggable="false">`;
  SC.forEach((s,i)=>{if(o.hide===i)return;h+=marker(s,i,o.red===i)});
  PK.forEach((p,i)=>h+=`<button class="a pk" data-act="pk" data-i="${i}" style="left:${p.x}px;top:${p.y}px" aria-label="Парковка">${img('mk_park.png',0,0,40,40)}</button>`);
  return h;
}
const bi=(icon,x,y,act,label)=>`<button class="a bi" style="left:${x}px;top:${y}px" data-act="${act}" aria-label="${label}">${img(icon,12,12,28,28,'ns')}</button>`;
const bq=(x,y)=>`<button class="a bq" style="left:${x}px;top:${y}px" data-act="qr" aria-label="Сканировать QR">${img('ic_qr.svg',28,28,40,40,'ns')}</button>`;

function infoRow(s,y,mode){ // mode: rent | ride | off
  const pctW=Math.round(72*s.pct/90);
  const off=mode==='off';
  return `<div class="a bat${off?' off':''}" style="left:36px;top:${y}px"><i style="width:${Math.min(72,pctW)}px"></i><span class="v">${img('ic_spark.svg',0,5,10,10,'ns').replace('class="a ','class="')}<span class="t14">${s.pct}%</span></span></div>`+
   t('t15',118,y,120,mode==='rent'?s.time:(off?'Выключен':'Включен'),'color:#1D242D')+
   t('t11',118,y+22,120,`до ${s.km} км в пути`,off?'color:#98A1B0':'color:#1D242D')+
   `<div class="a idp" style="left:241px;top:${y}px">${img('ic_qrs.svg',0,0,12,12,'ns').replace('class="a ','class="')}<span class="t14m">${s.id}</span></div>`;
}
function payRow(y){
  const c=CARDS[S.card];
  return `<button class="a pay" data-act="pay" style="top:${y}px" aria-label="Способ оплаты">`+t('t16m',0,11,140,'Способ оплаты','color:#090B0E;text-align:left')+
   t('t16m',153,11,80,c.n,'color:#090B0E;text-align:right')+cardLogo(c,239,13)+img('ic_chev.svg',279,11,24,24,'ns')+`</button>`;
}

/* ---------- screens ---------- */
function vMap(){
  return mapLayer()+bi('ic_menu.svg',20,688,'menu','Меню')+bq(139.5,666)+bi('ic_loc.svg',303,688,'loc','Где я');
}
function rentCard(booked){
  const s=SC[S.sel];
  let h=bi('ic_back.svg',20,425,'back','Назад')+bi('ic_bell.svg',239,425,'bell','Позвонить самокатом')+bi('ic_loc.svg',303,425,'loc','Где я');
  h+=`<div class="a card" style="left:20px;top:485px;width:335px;height:291px">`;
  h+=`</div>`;
  if(booked){
    const left=Math.max(0,S.book.until-Date.now()),m=Math.floor(left/60000),sec=Math.floor(left/1000)%60;
    h+=t('t24 c',36,510,303,`Забронирован <span data-bk>${two(m)}:${two(sec)}</span>`);
  }else{
    h+=t('t24',36,510.5,238,'Ninebot Max Plus')+img('scooter.png',296.25,501,43,50,'ns');
  }
  h+=infoRow(s,574,'rent')+payRow(635);
  h+=`<button class="a b b2 br" data-act="start" style="left:36px;top:706px;width:148px;height:54px"><span class="t17">Начать</span><span class="t11">${TARIFF.start}$ + ${TARIFF.min}$ / min</span></button>`;
  h+=booked?`<button class="a b b2 bd" data-act="unbook" style="left:191px;top:706px;width:148px;height:54px"><span class="t17">Отменить</span><span class="t11">Бесплатно</span></button>`
           :`<button class="a b b2 bg" data-act="book" style="left:191px;top:706px;width:148px;height:54px"><span class="t17">Бронь</span><span class="t11">до 20 минут</span></button>`;
  return h;
}
function vCard(){return mapLayer({red:S.sel})+rentCard(false)}
function vBooked(){return mapLayer({red:S.sel})+rentCard(true)}
function rideStats(){
  const r=S.ride;if(!r)return{c:0,tm:'00:00',km:'0 км'};
  const ms=(r.fixed??Date.now())-r.t0, sec=Math.floor(ms/1000);
  const mins=Math.floor(sec/60);
  return {c:mins*TARIFF.min,tm:`${two(mins)}:${two(sec%60)}`,km:fmtKm(r.km+(r.paused?0:0)),mins};
}
function vRide(){
  const s=SC[S.ride.sc],r=S.ride,x=rideStats();
  let h=mapLayer({hide:S.ride.sc})+bi('ic_menu.svg',20,497,'menu','Меню')+bi('ic_loc.svg',303,497,'loc','Где я');
  h+=`<div class="a card" style="left:20px;top:557px;width:335px;height:220px"></div>`;
  h+=t('t24 c',36,582,88.3,`<span data-rc>${fmtMoney(x.c)}</span>`)+t('t24 c',143.3,582,88.3,`<span data-rt>${x.tm}</span>`)+t('t24 c',250.7,582,88.3,`<span data-rk>${x.km}</span>`);
  const off=r.paused||r.pending==='pause';
  h+=infoRow(s,646,off&&r.pending!=='pause'||r.paused?'off':'ride');
  if(r.pending==='pause') h+=`<div class="a b bl" style="left:36px;top:707px;width:148px;height:54px">${img('loader_d.svg',62,15,24,24,'spin ns')}</div>`;
  else if(r.pending==='resume') h+=`<div class="a b br" style="left:36px;top:707px;width:148px;height:54px">${img('loader_w.svg',62,15,24,24,'spin ns')}</div>`;
  else if(r.paused) h+=`<button class="a b br" data-act="resume" style="left:36px;top:707px;width:148px;height:54px">${img('ic_playw.svg',0,0,24,24,'ns').replace('class="a ','class="')}<span class="t17">Включить</span></button>`;
  else h+=`<button class="a b bg" data-act="pause" style="left:36px;top:707px;width:148px;height:54px">${img('ic_pause.svg',0,0,24,24,'ns').replace('class="a ','class="')}<span class="t17">Пауза</span></button>`;
  h+=`<button class="a b bd" data-act="finish" style="left:191px;top:707px;width:148px;height:54px"><span class="t17">Завершить</span></button>`;
  return h;
}
function vQr(){
  let h=`<img class="a cam" src="${I}qrcam.webp" alt="" draggable="false">`;
  h+=`<svg class="a ns" style="left:0;top:0" width="375" height="812"><path fill="rgba(0,0,0,.563)" fill-rule="evenodd" d="M0 0H375V812H0Z M135 241H241A32 32 0 0 1 273 273V379A32 32 0 0 1 241 411H135A32 32 0 0 1 103 379V273A32 32 0 0 1 135 241Z"/></svg>`;
  h+=img('qrframe.svg',59.5,213.5,257,257,'ns');
  h+=sb(true)+`<button class="a ic32" data-act="qrclose" style="left:20px;top:68px" aria-label="Закрыть">${img('ic_dismiss32.svg',0,0,32,32,'ns')}</button>`;
  h+=`<div class="a ic32 ns" style="left:323px;top:68px">${img('ic_flash32.svg',0,0,32,32)}</div>`;
  h+=`<div class="a snk ns t17m">Найдите QR код на руле</div>`;
  h+=`<button class="a b bw" data-act="manual" style="left:20px;top:700px;width:335px;height:56px"><span class="t17">Ввести код вручную</span></button>`;
  return h+hi(true);
}
function vCode(){
  let h=vQr();
  const d=S.code, ready=d.length===6;
  let typed=d.slice(0,3)+(d.length>3?'-'+d.slice(3):'');
  const mask='000-000'.slice(typed.length);
  h+=`<div class="a scrim ns" style="background:none"></div>`;
  h+=`<div class="a sheet${prevKeys.has('code')?'':' inS'}" data-k="code" style="top:60px;height:752px">`+
    `<div class="a" style="left:170px;top:6px;width:36px;height:4px;border-radius:4px;background:#C9C7D1"></div>`+
    t('t17 c',0,18,375,'Введите код','color:#1D242D')+
    img('qrdata.svg',154.5,72,66,72,'ns')+
    t('t16 c gr',71,166,233,'На руле под QR находится код из 6&nbsp;цифр')+
    `<div class="a cin${S.shake?' shake':''}" style="top:279px">${typed?`<span>${typed}</span>`:''}${ready?'':'<i class="cur"></i>'}${mask?`<span class="ph">${mask}</span>`:''}</div>`+
    `<button class="a b ${ready?'br':'bx'}" data-act="codeok" ${ready?'':'disabled'} style="left:20px;top:378px;width:335px;height:52px"><span class="t17">Готово</span></button>`+
    `</div>`;
  h+=`<div class="a kb" style="top:521px">${img('kbd.png',0,0,375,291,'ns')}`;
  const K=[[6,6,117,46,'1'],[129,6,117,46,'2'],[252,6,117,46,'3'],[6,59,117,47,'4'],[129,59,117,47,'5'],[252,59,117,47,'6'],[6,113,117,47,'7'],[129,113,117,47,'8'],[252,113,117,47,'9'],[129,167,117,46,'0'],[252,167,117,46,'del']];
  K.forEach(k=>h+=`<button data-act="key" data-v="${k[4]}" style="left:${k[0]}px;top:${k[1]}px;width:${k[2]}px;height:${k[3]}px" aria-label="${k[4]}"></button>`);
  h+=`</div>`;
  return sbFix(h)+hi(false);
}
function sbFix(h){return h} // status bar stays light over the camera
function vPhoto(ok){
  let h=`<img class="a cam" src="${I}photo.webp" alt="" draggable="false">`+sb(true);
  h+=`<button class="a sq48" data-act="photox" style="left:20px;top:68px" aria-label="Закрыть">${img('btn_x48.png',0,0,48,48,'ns')}</button>`;
  if(!ok){
    h+=`<div class="a sq48 ns" style="left:307px;top:68px">${img('btn_flash48.png',0,0,48,48)}</div>`;
    h+=`<button class="a shot" data-act="shot" aria-label="Сделать фото"><i></i></button>`;
  }else{
    h+=`<button class="a b bw" data-act="retake" style="left:20px;top:694px;width:164px;height:52px"><span class="t17">Переснять</span></button>`;
    h+=`<button class="a b br" data-act="photook" style="left:191px;top:694px;width:164px;height:52px"><span class="t17">Готово</span></button>`;
  }
  return h+hi(true);
}
function vRed(done){
  return `<div class="a" style="left:0;top:0;width:375px;height:812px;background:#D9141B"></div>`+sb(true)+
   (done?img('good40.svg',167.5,364,40,40,'ns'):img('loader_w.svg',167.5,364,40,40,'spin ns'))+
   t('t20 c',41.5,420,292,done?'Поездка завершена!':'Поездка завершается','color:#fff')+hi(true);
}

/* ---------- overlays ---------- */
function dlg(k,top,h,inner){return scrim(k)+`<div class="a card${prevKeys.has(k)?'':' inD'}" data-k="${k}" style="left:26px;top:${top}px;width:324px;height:${h}px">${inner}</div>`}
const OV={
 tariff:()=>dlg('tariff',284,244,
   t('t20 c',16,24,292,'Тариф «Поминутный»')+t('t16 c gr',0,60,324,`${TARIFF.start}$ за старт, далее ${String(TARIFF.min).replace('.',',')}$ / мин`)+
   `<button class="a b bg" data-act="tcancel" style="left:16px;top:116px;width:292px;height:52px;padding-left:4px">${img('ic_x24.svg',0,0,24,24,'ns').replace('class="a ','class="')}<span class="t17">Отмена</span></button>`+
   `<button class="a b br" data-act="tgo" style="left:16px;top:176px;width:292px;height:52px">${img('ic_play.svg',0,0,24,24,'ns').replace('class="a ','class="')}<span class="t17">Старт</span></button>`),
 unlock:()=>dlg('unlock',316,180,img('loader40.svg',142,32,40,40,'spin ns')+t('t20 c',16,88,292,'Самокат включается')+t('t16 c gr',0,124,324,'Это не займет дольше минуты')),
 booking:()=>`<div class="a ns" style="left:280px;top:0;width:95px;height:44px;overflow:hidden;z-index:3">${img('sb_light.png',-280,0,375,44,'ns')}</div>`+dlg('booking',316,180,img('loader40.svg',142,32,40,40,'spin ns')+t('t20 c',16,88,292,'Бронируем самокат')+t('t16 c gr',0,124,324,'Это не займет дольше минуты')),
 noparking:()=>dlg('noparking',278,256,img('mk_park.png',142,24,40,40,'ns')+t('t20 c',16,72,292,'Здесь нет нашей парковки')+t('t16 c gr',16,108,292,'Найдите парковку на карте в нашем приложении, отмеченную знаком P')+
   `<button class="a b br" data-act="findpark" style="left:16px;top:188px;width:292px;height:52px"><span class="t17">Сейчас найдем</span></button>`),
 bookend:()=>dlg('bookend',288,236,t('t20 c',16,24,292,`Бронирование для самоката ${SC[S.sel].id} закончилось`)+t('t16 c gr',0,88,324,'Теперь самокат доступен <br>для аренды другим пользователям')+
   `<button class="a b br" data-act="bookok" style="left:16px;top:168px;width:292px;height:52px"><span class="t17">Понял</span></button>`),
 pay:()=>{
   let h=scrim('pay')+`<div class="a sheet${prevKeys.has('pay')?'':' inS'}" data-k="pay" style="top:486px;height:326px">`+t('t17 c',0,18,375,'Выберите способ оплаты','color:#1D242D')+
     `<button class="a x28" data-act="close" style="left:335px;top:16px" aria-label="Закрыть">${img('ic_dismiss.svg',2.3,2.3,23.33,23.33,'ns')}</button>`;
   CARDS.forEach((c,i)=>{h+=`<button class="a ri" data-act="pick" data-i="${i}" style="top:${56+i*60}px"><span class="a cic" style="left:0;top:18px">${c.t==='VISA'?img('card_visa.png',0,0,34,24,'ns'):img('ic_mc24.svg',5,0,24,24,'ns')}</span>`+
     t('t16',46,18,200,`${c.t} · ${c.n}`,'color:#090B0E;text-align:left')+img(i===S.card?'ic_radio_on.svg':'ic_radio_off.svg',307,16,28,28,'ns')+`</button>`});
   h+=`<div class="a" style="left:20px;top:236px;width:335px;height:56px"><span class="a cic" style="left:0;top:16px"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 1v12M1 7h12" stroke="#C2C7D0" stroke-width="2" stroke-linecap="round"/></svg></span>`+
     t('t16',46,16,220,'Привязать новую карту','color:#090B0E;text-align:left')+`<svg class="a" style="left:311px;top:16px" width="24" height="24" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" fill="none" stroke="#151A20" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
   return h+`</div>`;
 },
 endask:()=>scrim('endask')+`<div class="a sheet${prevKeys.has('endask')?'':' inS'}" data-k="endask" style="top:506px;height:306px">`+
   `<button class="a x28" data-act="close" style="left:335px;top:16px" aria-label="Закрыть">${img('ic_dismiss.svg',2.3,2.3,23.33,23.33,'ns')}</button>`+
   t('t24',20,52,335,'Завершаем поездку?')+`<div class="a" style="left:17.5px;top:112px;width:40px;height:40px;border-radius:100px;background:#EBEDF0">${img('mk_park.png',0,0,40,40,'ns')}</div>`+
   t('t16 gr',73.5,108,284,'Припаркуйте самокат и убедитесь, что он никому не мешает')+
   `<button class="a b br" data-act="tophoto" style="left:20px;top:188px;width:335px;height:52px"><span class="t17">Да, сделать фото самоката</span></button></div>`,
 menu:()=>{
   const c=CARDS[S.card];
   const last=S.lastRide?`Последняя ${S.lastRide.d}, на ${String(S.lastRide.sum).replace('.',',')}$`:'Последняя 20 ноября, на 113,5$';
   return scrim('menu')+`<div class="a sheet${prevKeys.has('menu')?'':' inS'}" data-k="menu" style="top:296px;height:516px;background:#F5F6F7;border-radius:20px 20px 0 0">`+
   `<div class="a" style="left:170px;top:6px;width:36px;height:4px;border-radius:4px;background:#DFE2E6"></div>`+t('c',0,16,375,'Меню','font-weight:600;font-size:18px;line-height:28px;letter-spacing:-.012em;color:#1D242D')+
   `<button class="a x28" data-act="close" style="left:335px;top:16px" aria-label="Закрыть">${img('ic_dismiss.svg',2.3,2.3,23.33,23.33,'ns')}</button>`+
   `<div class="a mi" style="left:21px;top:64px;width:160px;height:154px">${t('t18',20,16,124,'Профиль','color:#1D242D')+t('t14r gr',20,44,130,'+39 632 •• •• 11')+img('m_user.svg',104,106,40,32,'ns')}</div>`+
   `<div class="a mi" style="left:196px;top:64px;width:160px;height:154px">${t('t18',20,16,124,'Карты','color:#1D242D')+t('t14r gr',20,44,130,`${c.t} · ${c.n}`)+img('m_card.svg',104,110,40,28,'ns')}</div>`+
   `<div class="a mi" style="left:21px;top:233px;width:335px;height:90px">${t('t18',20,21,271,'Поддержка','color:#1D242D')+t('t14r gr',20,49,271,'На связи 24/7')+img('m_q.svg',283,29,32,32,'ns')}</div>`+
   `<div class="a mi" style="left:21px;top:338px;width:335px;height:90px">${t('t18',20,21,271,'История поездок','color:#1D242D')+t('t14r gr',20,49,271,last)+img('m_clock.svg',283,29,32,32,'ns')}</div>`+
   t('t14r',21,452,274,'Юридическая информация','color:#B3B9C4')+t('t14r',295,452,61,'v 1.19.1','color:#B3B9C4;text-align:right')+`</div>`;
 },
 rate:()=>{
   let h=scrim('rate')+`<div class="a sheet${prevKeys.has('rate')?'':' inS'}" data-k="rate" style="top:456px;height:356px">`+
     t('t24 c',0,21,375,'Поездка завершена','color:#1D242D')+`<button class="a x28" data-act="rateclose" style="left:335px;top:23px" aria-label="Закрыть">${img('ic_dismiss.svg',2.3,2.3,23.33,23.33,'ns')}</button>`+
     t('t16 c gr',47.5,86,280,'Как вам поездка?');
   for(let i=0;i<5;i++)h+=`<button class="a star" data-act="star" data-i="${i+1}" style="left:${47.5+i*56}px;top:118px" aria-label="${i+1}">${img(i<S.stars?'star_on.svg':'star_off.svg',0,0,56,56,'ns')}</button>`;
   h+=`</div><input class="a inp" placeholder="Ваш комментарий" value="${S.comment||''}" data-in="comment">`;
   h+=`<button class="a b br" data-act="rateok" style="left:20px;top:718px;width:335px;height:52px"><span class="t17">Готово</span></button>`;
   return h;
 }};

/* ---------- render ---------- */
const VIEWS={map:vMap,card:vCard,booked:vBooked,ride:vRide,qr:vQr,code:vCode,photo:()=>vPhoto(false),photook:()=>vPhoto(true),ending:()=>vRed(false),ended:()=>vRed(true),
  rated:()=>mapLayer({hide:-1})};
const LIGHT_SB=new Set(['qr','code','photo','photook','ending','ended']);
const DARK_HI=v=>!LIGHT_SB.has(v);
function render(){
  const v=S.v;
  let h=(VIEWS[v]||vMap)();
  if(!LIGHT_SB.has(v)) h+=sb(false);
  if(S.ov&&OV[S.ov]) h+=OV[S.ov]();
  if(DARK_HI(v)) h+=hi(false);
  st.innerHTML=h;
  // fade scrims only when they appear
  st.querySelectorAll('.scrim[data-k]').forEach(e=>{if(!prevKeys.has(e.dataset.k))e.classList.add('inF')});
  prevKeys=new Set([...st.querySelectorAll('[data-k]')].map(e=>e.dataset.k));
  if(S.ov==='rate'){const inp=st.querySelector('[data-in]');inp.addEventListener('input',()=>S.comment=inp.value)}
  S.shake=false;
}
function go(v,ov=null){S.v=v;S.ov=ov;render()}
function overlay(ov){S.ov=ov;render()}

/* live numbers without re-render */
setInterval(()=>{
  if(S.freeze)return;
  if(S.ride&&S.v==='ride'){const x=rideStats();const q=s=>st.querySelector(s);
    if(!S.ride.paused&&S.ride.fixed==null){S.ride.km=Math.max(S.ride.km,((Date.now()-S.ride.t0-S.ride.pausedMs)/3600000)*15)}
    if(q('[data-rt]')){q('[data-rt]').textContent=x.tm;q('[data-rc]').textContent=fmtMoney(x.c);q('[data-rk]').textContent=fmtKm(S.ride.km)}}
  if(S.book&&S.v==='booked'){const left=S.book.until-Date.now();
    if(left<=0){S.book=null;go('card','bookend');return}
    const e=st.querySelector('[data-bk]');if(e){const m=Math.floor(left/60000),s=Math.floor(left/1000)%60;e.textContent=`${two(m)}:${two(s)}`}}
},250);

/* ---------- actions ---------- */
const A={
 mk:(e,i)=>{if(S.v==='ride'||S.v==='booked')return;S.sel=+i;go('card')},
 pk:(e,i)=>{ if(S.v==='ride'&&S.findPark){S.atPark=true;S.ride.km+=0.4;S.findPark=false;
     const s=SC[S.ride.sc];const p=PK[+i];s.x=p.x+(p.x>150?-34:42);s.y=p.y-6;render()} },
 back:()=>go('map'),
 menu:()=>overlay('menu'),
 close:()=>overlay(null),
 bell:(e)=>{const b=e.closest('button');b.animate([{transform:'rotate(0)'},{transform:'rotate(-12deg)'},{transform:'rotate(10deg)'},{transform:'rotate(0)'}],{duration:360})},
 pay:()=>overlay('pay'),
 pick:(e,i)=>{S.card=+i;render();later(160,()=>overlay(null))},
 start:()=>overlay('tariff'),
 tcancel:()=>overlay(null),
 tgo:()=>{overlay('unlock');later(1600,()=>{S.ride={t0:Date.now(),sc:S.sel,paused:false,pausedMs:0,km:0};S.book=null;S.atPark=false;go('ride')})},
 book:()=>{overlay('booking');later(1300,()=>{S.book={sc:S.sel,until:Date.now()+1200000};go('booked')})},
 unbook:()=>{S.book=null;go('card')},
 bookok:()=>go('map'),
 pause:()=>{S.ride.pending='pause';render();later(1200,()=>{S.ride.pending=null;S.ride.paused=true;S.ride.pauseT=Date.now();render()})},
 resume:()=>{S.ride.pending='resume';render();later(1200,()=>{S.ride.pending=null;S.ride.paused=false;S.ride.pausedMs+=Date.now()-(S.ride.pauseT||Date.now());render()})},
 finish:()=>overlay(S.atPark?'endask':'noparking'),
 findpark:()=>{S.findPark=true;overlay(null);
   st.querySelectorAll('.pk').forEach(p=>p.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:400,iterations:2}))},
 tophoto:()=>go('photo'),
 photox:()=>go('ride'),
 shot:()=>go('photook'),
 retake:()=>go('photo'),
 photook:()=>{const x=rideStats();S.ride.fixed=Date.now();
   const sum=TARIFF.start+Math.max(1,Math.ceil(((S.ride.fixed-S.ride.t0)/60000)))*TARIFF.min;
   const d=new Date();S.lastRide={tm:x.tm,sum,d:d.getDate()+' '+['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'][d.getMonth()]};
   go('ending');later(1500,()=>{go('ended');later(1100,()=>{S.ride=null;S.stars=3;S.comment='';go('rated','rate')})})},
 star:(e,i)=>{S.stars=+i;render()},
 rateok:()=>{go('map')},
 rateclose:()=>{go('map')},
 qr:()=>{go('qr');clearTimeout(qrAuto);qrAuto=later(3200,()=>{if(S.v==='qr'){S.sel=0;go('card')}})},
 qrclose:()=>go('map'),
 manual:()=>{S.code='';go('code')},
 key:(e,v)=>{if(v==='del')S.code=S.code.slice(0,-1);else if(S.code.length<6)S.code+=v;render()},
 codeok:()=>{const c=S.code.slice(0,3)+'-'+S.code.slice(3);const i=SC.findIndex(s=>s.id===c);
   if(i<0){S.shake=true;render();return}S.sel=i;go('card')},
 loc:()=>{}
};
st.addEventListener('click',e=>{S.freeze=false;const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const f=A[b.dataset.act];if(f)f(e.target,b.dataset.i??b.dataset.v)});
document.addEventListener('keydown',e=>{if(S.v==='code'){if(/^\d$/.test(e.key))A.key(null,e.key);else if(e.key==='Backspace')A.key(null,'del');else if(e.key==='Enter'&&S.code.length===6)A.codeok()}});

/* ---------- test states ---------- */
const now=Date.now();
const STATES={
 map:()=>go('map'),
 scooter:()=>{S.sel=0;go('card')},
 pay:()=>{S.sel=0;S.book={sc:0,until:now+590500};go('booked','pay')},
 tariff:()=>{S.sel=0;go('card','tariff')},
 unlock:()=>{S.sel=0;go('card','unlock')},
 booking:()=>{S.sel=0;go('card','booking')},
 booked:()=>{S.sel=0;S.book={sc:0,until:now+590500};go('booked')},
 ride:()=>{S.ride={t0:now-20400,sc:0,paused:false,pausedMs:0,km:0,fixed:now};go('ride')},
 pausing:()=>{S.ride={t0:now-20400,sc:0,pausedMs:0,km:0,fixed:now,pending:'pause'};go('ride')},
 paused:()=>{S.ride={t0:now-20400,sc:0,paused:true,pausedMs:0,km:0,fixed:now};go('ride')},
 resuming:()=>{S.ride={t0:now-20400,sc:0,paused:true,pausedMs:0,km:0,fixed:now,pending:'resume'};go('ride')},
 endask:()=>{S.ride={t0:now-20400,sc:0,pausedMs:0,km:0,fixed:now};S.atPark=true;go('ride','endask')},
 noparking:()=>{S.ride={t0:now-20400,sc:0,pausedMs:0,km:0,fixed:now};go('ride','noparking')},
 photo:()=>go('photo'),photook:()=>go('photook'),ending:()=>go('ending'),ended:()=>go('ended'),
 rate:()=>go('rated','rate'),
 qr:()=>go('qr'),code:()=>{S.code='';go('code')},codeok:()=>{S.code='233221';go('code')},
 menu:()=>go('map','menu'),
 bookend:()=>{S.sel=0;go('card','bookend')}
};
const q=new URLSearchParams(location.search).get('s');
if(q)S.freeze=true;
(STATES[q]||STATES.map)();
window.hpState=k=>{clearTimers();(STATES[k]||STATES.map)()};
})();
