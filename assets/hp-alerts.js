(()=>{
const D=window.HADATA,B=D.bars,LAST=D.last,Q=new URLSearchParams(location.search),IMG='img/hp/alerts/';
const NB=B.length,BW=7.93,BS=11.9,CT=32,CB=600,PX=1018,TICK=.05;
const fmt=(v,d=2)=>v.toFixed(d).replace('.',',');
const fmtS=v=>{const [i,f]=v.toFixed(2).split('.');return i.replace(/\B(?=(\d{3})+(?!\d))/g,' ')+','+f};
const snap=p=>Math.round(p/TICK)*TICK;
const h2=v=>Math.round(v*2)/2;
/* icons (exported from the hand-off frames) */
const BELL='<svg class="b12" width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M6 1C6.27614 1 6.5 1.22386 6.5 1.5V2.06568C6.90694 2.13123 7.31288 2.27622 7.71534 2.50003C8.92586 3.17321 9.05817 4.4924 9.18454 5.75238C9.24733 6.37838 9.30865 6.98975 9.5 7.50003C9.627 7.83869 9.8432 8.02443 10.0421 8.19535C10.2838 8.40295 10.5 8.58869 10.5 9.00003C10.5 9.50003 10 9.50003 10 9.50003H2C2 9.50003 1.50001 9.50003 1.5 9.00003C1.49999 8.5424 1.80695 8.25907 2.08615 8.00136C2.26452 7.83672 2.43156 7.68253 2.5 7.50003C2.69143 6.98955 2.75573 6.37704 2.82156 5.74994C2.95399 4.4885 3.09262 3.168 4.28466 2.50003C4.68706 2.27454 5.093 2.12964 5.5 2.06472V1.5C5.5 1.22386 5.72386 1 6 1Z"/><path d="M5.99997 11C5.34686 11 4.79125 10.5826 4.58533 10H7.41462C7.2087 10.5826 6.65308 11 5.99997 11Z"/></svg>';
const BELLP='<svg class="bp" width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M12.4997 5.67065C12.7388 5.80873 12.8207 6.11452 12.6827 6.35367L12.3998 6.84356C12.7195 7.1038 12.9985 7.43233 13.2352 7.82739C13.9469 9.01564 13.4019 10.2243 12.8814 11.3786C12.6227 11.9521 12.3701 12.5123 12.2807 13.0498C12.2214 13.4066 12.3157 13.6756 12.4026 13.9231C12.5081 14.2237 12.6024 14.4927 12.3968 14.8489C12.1468 15.2819 11.7137 15.0319 11.7137 15.0319L4.78554 11.0319C4.78554 11.0319 4.35253 10.7819 4.60252 10.3489C4.83134 9.95256 5.23883 9.86067 5.60948 9.77708C5.84627 9.72368 6.06803 9.67368 6.21855 9.54984C6.63958 9.20347 7.00151 8.70517 7.37208 8.195C8.11748 7.16878 8.89779 6.0945 10.2641 6.11205C10.7253 6.11797 11.1493 6.19545 11.5343 6.34273L11.8166 5.85367C11.9547 5.61452 12.2605 5.53258 12.4997 5.67065Z"/><path d="M7.49963 14.3309C6.93402 14.0043 6.66154 13.365 6.77451 12.7575L9.22475 14.1722C8.75512 14.5738 8.06524 14.6575 7.49963 14.3309Z"/></svg>';
const CHECK='<svg class="ck" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.117 4.00861C13.3884 4.2574 13.4067 4.67912 13.1579 4.95053L6.74127 11.9505C6.6184 12.0846 6.44611 12.1626 6.26432 12.1666C6.08253 12.1705 5.90701 12.1 5.77843 11.9714L2.86177 9.05478C2.60142 8.79443 2.60142 8.37232 2.86177 8.11197C3.12212 7.85162 3.54423 7.85162 3.80458 8.11197L6.2289 10.5363L12.1751 4.04956C12.4239 3.77815 12.8456 3.75981 13.117 4.00861Z"/></svg>';
const TRASH='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M10.2608 8.72251C10.2608 8.5016 10.0817 8.32251 9.86075 8.32251C9.63984 8.32251 9.46075 8.5016 9.46075 8.72251V12.8823C9.46075 13.1033 9.63984 13.2823 9.86075 13.2823C10.0817 13.2823 10.2608 13.1033 10.2608 12.8823V8.72251Z"/><path d="M8.123 8.32314C8.34358 8.31088 8.53232 8.47976 8.54457 8.70033L8.77568 12.8602C8.78793 13.0807 8.61905 13.2695 8.39848 13.2817C8.17791 13.294 7.98916 13.1251 7.97691 12.9045L7.74581 8.74471C7.73355 8.52414 7.90243 8.33539 8.123 8.32314Z"/><path d="M11.9758 8.74471C11.9881 8.52413 11.8192 8.33539 11.5986 8.32314C11.378 8.31088 11.1893 8.47976 11.177 8.70033L10.9459 12.8602C10.9337 13.0807 11.1026 13.2695 11.3231 13.2817C11.5437 13.294 11.7325 13.1251 11.7447 12.9045L11.9758 8.74471Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M11.9 6.19453V6.58754H14.5C14.7209 6.58754 14.9 6.76662 14.9 6.98754C14.9 7.20845 14.7209 7.38754 14.5 7.38754H13.9023L13.5122 13.7793C13.4704 14.4652 12.9019 15.0001 12.2146 15.0001H7.78525C7.09788 15.0001 6.5293 14.465 6.48764 13.7789L6.0996 7.38754H5.49998C5.27906 7.38754 5.09998 7.20845 5.09998 6.98754C5.09998 6.76662 5.27906 6.58754 5.49998 6.58754H8.09998V6.19453C8.09998 5.47656 8.68201 4.89453 9.39998 4.89453H10.6C11.3179 4.89453 11.9 5.47656 11.9 6.19453ZM8.89998 6.19453C8.89998 5.91839 9.12383 5.69453 9.39998 5.69453H10.6C10.8761 5.69453 11.1 5.91839 11.1 6.19453V6.58754H8.89998V6.19453ZM6.90108 7.38754H13.1008L12.7137 13.7305C12.6976 13.9944 12.4789 14.2001 12.2146 14.2001H7.78525C7.52088 14.2001 7.3022 13.9943 7.28617 13.7304L6.90108 7.38754Z"/></svg>';
const PAUSE='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M8.5 8.3C8.5 8.13431 8.63431 8 8.8 8H9.2C9.36569 8 9.5 8.13431 9.5 8.3V11.7C9.5 11.8657 9.36569 12 9.2 12H8.8C8.63431 12 8.5 11.8657 8.5 11.7V8.3Z"/><path d="M10.8 8C10.6343 8 10.5 8.13431 10.5 8.3V11.7C10.5 11.8657 10.6343 12 10.8 12H11.2C11.3657 12 11.5 11.8657 11.5 11.7V8.3C11.5 8.13431 11.3657 8 11.2 8H10.8Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M10 15C12.7614 15 15 12.7614 15 10C15 7.23858 12.7614 5 10 5C7.23858 5 5 7.23858 5 10C5 12.7614 7.23858 15 10 15ZM10 14.2C12.3196 14.2 14.2 12.3196 14.2 10C14.2 7.6804 12.3196 5.8 10 5.8C7.6804 5.8 5.8 7.6804 5.8 10C5.8 12.3196 7.6804 14.2 10 14.2Z"/></svg>';
const PLAY='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M8.75 11.3107V8.68924C8.75 8.46289 8.75 8.34972 8.79755 8.28409C8.83903 8.22684 8.90281 8.18983 8.97309 8.18222C9.05367 8.1735 9.15193 8.22965 9.34846 8.34195L11.6422 9.65267C11.8414 9.76649 11.941 9.82339 11.9743 9.89788C12.0034 9.96284 12.0034 10.0371 11.9743 10.1021C11.941 10.1765 11.8414 10.2335 11.6422 10.3473L9.34846 11.658C9.15193 11.7703 9.05367 11.8264 8.97309 11.8177C8.90281 11.8101 8.83903 11.7731 8.79755 11.7159C8.75 11.6502 8.75 11.537 8.75 11.3107Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M15 10C15 12.7614 12.7614 15 10 15C7.23858 15 5 12.7614 5 10C5 7.23858 7.23858 5 10 5C12.7614 5 15 7.23858 15 10ZM14.2 10C14.2 12.3196 12.3196 14.2 10 14.2C7.6804 14.2 5.8 12.3196 5.8 10C5.8 7.6804 7.6804 5.8 10 5.8C12.3196 5.8 14.2 7.6804 14.2 10Z"/></svg>';
/* outlined price badge (hover): left/right caps r6, 1px stroke */
const BADGE='<svg width="50" height="20" viewBox="0 0 50 20"><path fill="currentColor" d="M6 20V0C4.13623 0 3.20435 0 2.46927 0.304482C1.48915 0.710458 0.710458 1.48915 0.304482 2.46927C0 3.20435 0 4.13623 0 6V14C0 15.8638 0 16.7956 0.304482 17.5307C0.710458 18.5108 1.48915 19.2895 2.46927 19.6955C3.20435 20 4.13623 20 6 20ZM50 14V6C50 4.13623 50 3.20435 49.6955 2.46927C49.2895 1.48915 48.5108 0.710458 47.5307 0.304482C46.7956 0 45.8638 0 44 0V20C45.8638 20 46.7956 20 47.5307 19.6955C48.5108 19.2895 49.2895 18.5108 49.6955 17.5307C50 16.7956 50 15.8638 50 14ZM6 0H44V20H6Z"/><path fill="#fff" d="M6 1H4C2.34315 1 1 2.34315 1 4V16C1 17.6569 2.34315 19 4 19H6V1ZM44.2 1H44V19H44.2C45.8802 19 46.7202 19 47.362 18.673C47.9265 18.3854 48.3854 17.9265 48.673 17.362C49 16.7202 49 15.8802 49 14.2V5.8C49 4.11984 49 3.27976 48.673 2.63803C48.3854 2.07354 47.9265 1.6146 47.362 1.32698C46.7202 1 45.8802 1 44.2 1ZM6 1H44V19H6Z"/></svg>';
const CURB='<svg width="51" height="20" viewBox="0 0 51 20" fill="#1EA977"><path d="M0.554988 8.41432L2.34377 3.3035C2.5531 2.70542 2.65777 2.40638 2.79111 2.15064C3.38553 1.01062 4.4917 0.225821 5.76408 0.0413761C6.04951 0 6.36634 0 7 0V20C6.36634 20 6.04951 20 5.76408 19.9586C4.4917 19.7742 3.38553 18.9894 2.79111 17.8494C2.65777 17.5936 2.55311 17.2946 2.34378 16.6965L2.34377 16.6965L0.554989 11.5857C0.349281 10.9979 0.246428 10.7041 0.205606 10.4028C0.169389 10.1355 0.169389 9.86452 0.205606 9.59721C0.246428 9.29592 0.349281 9.00205 0.554988 8.41432Z"/><rect x="7" width="38" height="20"/><path d="M51 14V6C51 4.13623 51 3.20435 50.6955 2.46927C50.2895 1.48915 49.5108 0.710458 48.5307 0.304482C47.7956 0 46.8638 0 45 0V20C46.8638 20 47.7956 20 48.5307 19.6955C49.5108 19.2895 50.2895 18.5108 50.6955 17.5307C51 16.7956 51 15.8638 51 14Z"/></svg>';
const P_ICON='<svg width="100" height="100" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="50" fill="#C0C0CC" fill-opacity=".24"/><path fill-rule="evenodd" d="M22.7778 51H18.8889V49H22.7778V51ZM28.6111 51H24.7222V49H28.6111V51ZM34.4445 51H30.5556V49H34.4445V51ZM40.2778 51H36.3889V49H40.2778V51ZM46.1111 51H42.2222V49H46.1111V51ZM51.9445 51H48.0556V49H51.9445V51ZM57.7778 51H53.8889V49H57.7778V51ZM63.6111 51H59.7222V49H63.6111V51ZM69.4445 51H65.5556V49H69.4445V51ZM75.2778 51H71.3889V49H75.2778V51ZM81.1111 51H77.2222V49H81.1111V51Z" fill="#F9A605"/><path d="M41.0002 48.5L29.6868 37.1865L31.1008 35.7725L40.0002 44.6719L40.0002 15H42.0002L42.0002 44.6719L50.8997 35.7725L52.3137 37.1865L41.0002 48.5Z" fill="#E84144"/><path d="M59.3135 51L70.627 62.3135L69.2129 63.7275L60.3135 54.8281L60.3135 84.5L58.3135 84.5L58.3135 54.8281L49.4141 63.7275L48 62.3135L59.3135 51Z" fill="#1D9169"/></svg>';
const P_X='<svg width="32" height="32" viewBox="0 0 32 32"><path fill-rule="evenodd" fill="#6F6F7C" d="M10.5285 10.5286C10.7889 10.2682 11.211 10.2682 11.4713 10.5286L15.9999 15.0572L20.5285 10.5286C20.7889 10.2682 21.211 10.2682 21.4713 10.5286C21.7317 10.7889 21.7317 11.211 21.4713 11.4714L16.9427 16L21.4713 20.5286C21.7317 20.7889 21.7317 21.2111 21.4713 21.4714C21.211 21.7317 20.7889 21.7317 20.5285 21.4714L15.9999 16.9428L11.4713 21.4714C11.211 21.7317 10.7889 21.7317 10.5285 21.4714C10.2682 21.2111 10.2682 20.7889 10.5285 20.5286L15.0571 16L10.5285 11.4714C10.2682 11.211 10.2682 10.7889 10.5285 10.5286Z"/></svg>';
const P_DD='<svg class="dd" width="26" height="24" viewBox="0 0 26 24"><path fill-rule="evenodd" fill="#6F6F7C" d="M10.3268 10.1378C10.5959 9.8351 11.0594 9.80783 11.3621 10.0769L14.9999 13.3105L18.6377 10.0769C18.9404 9.80783 19.404 9.8351 19.673 10.1378C19.9421 10.4405 19.9149 10.904 19.6121 11.1731L15.4871 14.8398C15.2093 15.0867 14.7906 15.0867 14.5127 14.8398L10.3877 11.1731C10.085 10.904 10.0578 10.4405 10.3268 10.1378Z"/></svg>';
const P_CRS='<svg class="crs" width="22" height="22" viewBox="0 0 22 22"><path fill-rule="evenodd" fill="#6F6F7C" d="M20.1666 11C20.1666 16.0626 16.0625 20.1667 10.9999 20.1667C5.93731 20.1667 1.83325 16.0626 1.83325 11C1.83325 5.9374 5.93731 1.83334 10.9999 1.83334C16.0625 1.83334 20.1666 5.9374 20.1666 11ZM10.9999 4.95193C11.4049 4.95193 11.7332 5.28026 11.7332 5.68527V7.5186C11.7332 7.92361 11.4049 8.25194 10.9999 8.25194C10.5949 8.25194 10.2666 7.92361 10.2666 7.5186V5.68527C10.2666 5.28026 10.5949 4.95193 10.9999 4.95193ZM5.68755 10.2666C5.28255 10.2666 4.95422 10.595 4.95422 11C4.95422 11.405 5.28255 11.7333 5.68755 11.7333H7.52089C7.9259 11.7333 8.25422 11.405 8.25422 11C8.25422 10.595 7.9259 10.2666 7.52089 10.2666H5.68755ZM13.7535 11C13.7535 10.595 14.0818 10.2666 14.4868 10.2666H16.3202C16.7252 10.2666 17.0535 10.595 17.0535 11C17.0535 11.405 16.7252 11.7333 16.3202 11.7333H14.4868C14.0818 11.7333 13.7535 11.405 13.7535 11ZM11.7332 14.4813C11.7332 14.0763 11.4049 13.748 10.9999 13.748C10.5949 13.748 10.2666 14.0763 10.2666 14.4813V16.3147C10.2666 16.7197 10.5949 17.048 10.9999 17.048C11.4049 17.048 11.7332 16.7197 11.7332 16.3147V14.4813ZM10.9999 11.9167C11.5062 11.9167 11.9166 11.5063 11.9166 11C11.9166 10.4937 11.5062 10.0833 10.9999 10.0833C10.4937 10.0833 10.0833 10.4937 10.0833 11C10.0833 11.5063 10.4937 11.9167 10.9999 11.9167Z"/></svg>';
const P_UP='<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path fill-rule="evenodd" d="M5.46967 3.46967C5.76256 3.17678 6.23744 3.17678 6.53033 3.46967L9.53033 6.46967C9.82322 6.76256 9.82322 7.23744 9.53033 7.53033C9.23744 7.82322 8.76256 7.82322 8.46967 7.53033L6 5.06066L3.53033 7.53033C3.23744 7.82322 2.76256 7.82322 2.46967 7.53033C2.17678 7.23744 2.17678 6.76256 2.46967 6.46967L5.46967 3.46967Z"/></svg>';
const P_DN='<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path fill-rule="evenodd" d="M2.46967 4.26966C2.76256 3.97676 3.23744 3.97676 3.53033 4.26966L6 6.73933L8.46967 4.26966C8.76256 3.97676 9.23744 3.97676 9.53033 4.26966C9.82322 4.56255 9.82322 5.03742 9.53033 5.33032L6.53033 8.33032C6.23744 8.62321 5.76256 8.62321 5.46967 8.33032L2.46967 5.33032C2.17678 5.03742 2.17678 4.56255 2.46967 4.26966Z"/></svg>';

function mount(root){
 root.innerHTML='<div class="hal-s"></div>';const S=root.firstChild;
 let K=1;const fit=()=>{K=root.clientWidth/1072;root.style.setProperty('--k',K);sizeCanvas()};
 S.innerHTML=`<canvas class="cv" aria-hidden="true"></canvas>
  <img class="im-hd" src="${IMG}header.png" alt=""><img class="im-tb" src="${IMG}btns.png" alt=""><img class="im-mg" src="${IMG}magic.png" alt=""><img class="im-lg" src="${IMG}legend.png" alt="">
  <div class="ohlc" data-ohlc></div><div data-pl></div><img class="im-tl" src="${IMG}timeline.png" alt="">
  <div class="ord" data-ord><img src="${IMG}order.svg" alt=""><div class="dl"></div></div>
  <div data-rows></div>
  <div class="cur" data-cur>${CURB}<span data-curv></span></div>
  <div class="snk" role="status" aria-live="polite" data-snk><div class="m" data-snkm>Алерт удален</div><button type="button" data-undo>Вернуть</button></div>
  <div class="mdl" data-mdl></div>`;
 const $=q=>S.querySelector(q),cv=$('canvas'),cx=cv.getContext('2d');
 const rowsEl=$('[data-rows]'),plEl=$('[data-pl]'),ohlcEl=$('[data-ohlc]'),ordEl=$('[data-ord]'),curEl=$('[data-cur]'),snk=$('[data-snk]'),mdl=$('[data-mdl]');
 /* ---------- state ---------- */
 const DEF={yc:268.5,pc:5000,ppr:3.2};
 const st={v:{...DEF},alerts:[{id:1,p:5020.80,paused:false},{id:2,p:5011.40,paused:false},{id:3,p:5001.70,paused:false}],
  hov:null,hovBtn:null,drag:null,ok:{},okPress:0,bar:-1,undo:null,snkT:0,anim:0,nid:10,open:null};
 const ORDER=4972.65;
 const yOf=p=>st.v.yc+(st.v.pc-p)*st.v.ppr, pOf=y=>st.v.pc-(y-st.v.yc)/st.v.ppr;
 const dirOf=a=>a.p>=LAST?'buy':'sell';
 /* ---------- canvas ---------- */
 function sizeCanvas(){const r=Math.min(4,Math.max(1,K*(devicePixelRatio||1)));cv.width=Math.round(1072*r);cv.height=Math.round(632*r);cx.setTransform(r,0,0,r,0,0);draw()}
 function gridStep(){const st0=[.5,1,2,5,10,20,50,100];for(const s of st0)if(s*st.v.ppr>=56)return s;return 100}
 function draw(){
  cx.clearRect(0,0,1072,632);cx.fillStyle='#fff';cx.fillRect(0,CT,1072,CB-CT);
  cx.save();cx.beginPath();cx.rect(0,CT,PX,CB-CT);cx.clip();
  for(let n=0;n<21;n++){const x=20+48*n;if(x>=PX)break;cx.fillStyle=n%5===3?'#EAEAEE':'#F5F5F7';cx.fillRect(x,CT,1,CB-CT)}
  const gs=gridStep(),pTop=pOf(CT),pBot=pOf(CB);const ticks=[];
  for(let p=Math.ceil(pBot/gs)*gs;p<=pTop+1e-9;p+=gs){const y=yOf(p);ticks.push([p,y]);cx.fillStyle='#F5F5F7';cx.fillRect(0,Math.floor(y),PX,1)}
  for(let i=0;i<NB;i++){const h=B[i][4];if(!h)continue;cx.fillStyle='rgba(97,122,255,.24)';cx.fillRect(BS*i,CB-h,BW,h)}
  for(let i=0;i<NB;i++){const [o,hi,lo,c,,k]=B[i];const x=BS*i;cx.fillStyle=k==='g'?'#1EA977':k==='r'?'#FA5255':'#888896';
   const yh=yOf(hi),yl=yOf(lo),yt=yOf(Math.max(o,c)),yb=yOf(Math.min(o,c));
   cx.fillRect(x+3.465,yh,1,yl-yh);cx.fillRect(x,yt,BW,Math.max(1,yb-yt))}
  cx.restore();
  /* current price line (Line.Price, dotted 1/2) */
  const yl=h2(yOf(LAST));if(yl>CT&&yl<CB){cx.strokeStyle='#1EA977';cx.lineWidth=1;cx.setLineDash([1,2]);cx.beginPath();cx.moveTo(0.5,yl);cx.lineTo(1019,yl);cx.stroke();cx.setLineDash([])}
  /* price bar */
  cx.fillStyle='#fff';cx.fillRect(PX,CT,54,CB-CT);cx.fillStyle='rgba(192,192,204,.32)';cx.fillRect(PX,CT,1,CB-CT);
  plEl.innerHTML=ticks.filter(t=>t[1]-6>=CT&&t[1]+6<=CB).map(t=>`<div class="pl" style="top:${t[1]-6}px">${fmt(t[0])}</div>`).join('');
  curEl.style.display=yl>CT+10&&yl<CB-10?'':'none';curEl.style.top=(yl-10)+'px';$('[data-curv]').textContent=fmt(LAST);
  const yo=h2(yOf(ORDER));ordEl.style.top=(yo-12)+'px';ordEl.style.display=!st.noOrd&&yo>CT+10&&yo<CB-10?'':'none';
  ohlc();rows();
 }
 function ohlc(){const i=st.bar>=0?st.bar:NB-1,b=B[i],pc=i?B[i-1][3]:b[0],ch=(b[3]-pc)/pc*100,cl=b[3]>=b[0]?'':' dn';
  ohlcEl.innerHTML=`<span><b>O</b><i class="${cl}">${fmt(snap(b[0]))}</i></span><span><b>H</b><i class="${cl}">${fmt(snap(b[1]))}</i></span><span><b>L</b><i class="${cl}">${fmt(snap(b[2]))}</i></span><span><b>C</b><i class="${cl}">${fmt(snap(b[3]))}</i></span><span><b>${ch>=0?'↑':'↓'}</b><i class="${ch>=0?'':'dn'}">${fmt(Math.abs(ch))}%</i></span><span><b>V</b><i class="v">${Math.round(b[4]*226.6)}K</i></span>`}
 /* ---------- rows: single alerts and groups (touching by ≥1 px → group) ---------- */
 function groups(){const list=st.alerts.filter(a=>!st.drag||a.id!==st.drag.id).sort((a,b)=>b.p-a.p),g=[];
  for(const a of list){const y=yOf(a.p),G=g[g.length-1];if(G&&y-G.yb<20){G.m.push(a);G.yb=y}else g.push({m:[a],y,yb:y})}
  if(st.drag){const a=st.alerts.find(x=>x.id===st.drag.id);g.push({m:[a],y:yOf(a.p),yb:yOf(a.p),drag:1})}
  g.forEach(G=>{G.key=G.m.map(a=>a.id).join('-');G.paused=G.m.every(a=>a.paused)});return g}
 const rowEls=new Map();let G=[];
 function rows(){G=groups();const now=performance.now(),seen=new Set();
  for(const g of G){let el=rowEls.get(g.key);if(!el){el=document.createElement('div');el.className='ln';
    el.innerHTML=`<div class="hit"></div><div class="band"></div><div class="dl"></div><div class="lb"><button type="button" class="rm" data-b="rm" aria-label="Удалить алерт">${TRASH}</button><button type="button" class="pa" data-b="pa" aria-label="Поставить на паузу">${PAUSE}</button><button type="button" class="pl2" data-b="pl" aria-label="Возобновить">${PLAY}</button></div><div class="res"><span data-a></span><span>%</span></div><div class="cnt"><i data-n></i></div><div class="bel">${BELL}${BELLP}${CHECK}</div><div class="bdg">${BADGE}<span data-v></span></div>`;
    rowsEl.appendChild(el);rowEls.set(g.key,el)}
   seen.add(g.key);el._g=g;const a=g.m[0],y=h2(g.y),single=g.m.length===1;
   const hv=!st.drag&&st.hov===g.key,pr=!!g.drag,inact=!!st.drag&&!pr,mut=g.paused;
   const ok=single&&((pr&&st.okPress>now)||(!pr&&st.ok[a.id]>now));
   el.className='ln '+(mut?'mut':dirOf(a))+(hv?' hv':'')+(pr?' pr':'')+(inact?' in':'')+(single?'':' grp')+(ok?' ok':'');
   el.style.top=(y-12)+'px';
   /* line extents per variant */
   const dl=el.querySelector('.dl'),band=el.querySelector('.band');let x0=0,x1=996;
   if(pr){x1=946}else if(hv&&!mut){x0=46}else if(mut){x0=24}
   if(single&&!pr&&!hv&&!mut){x0=0}
   dl.style.left=x0+'px';dl.style.width=(x1-x0)+'px';if(!pr){band.style.left=x0+'px';band.style.width=(996-x0)+'px'}else{band.style.left='0';band.style.width='1070px'}
   el.querySelector('[data-n]').textContent=g.m.length;
   el.querySelector('[data-v]').textContent=fmt(a.p);
   const pc=(a.p-LAST)/LAST*100;el.querySelector('[data-a]').textContent=(pc>=0?'+ ':'− ')+fmt(Math.abs(pc));
   el.querySelectorAll('.lb button').forEach(b=>b.classList.toggle('h',st.hovBtn===b.dataset.b&&hv));
  }
  for(const [k,el] of rowEls)if(!seen.has(k)){el.remove();rowEls.delete(k)}
  ordEl.classList.toggle('in',!!st.drag);ordEl.querySelector('img').src=IMG+(st.drag?'order_in.svg':'order.svg');
  if(Object.values(st.ok).some(t=>t>now)||st.okPress>now)tick()}
 let tk=0;const tick=()=>{if(!tk)tk=setTimeout(()=>{tk=0;rows()},120)};
 /* ---------- zoom (opening a group) ---------- */
 function zoomTo(v,ms=320){cancelAnimationFrame(st.anim);const a={...st.v},t0=performance.now(),ease=t=>1-Math.pow(1-t,3);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)ms=0;
  const step=t=>{const k=ms?Math.min(1,(t-t0)/ms):1,e=ease(k);st.v={yc:a.yc+(v.yc-a.yc)*e,pc:a.pc+(v.pc-a.pc)*e,ppr:a.ppr+(v.ppr-a.ppr)*e};draw();if(k<1)st.anim=requestAnimationFrame(step)};
  st.anim=requestAnimationFrame(step)}
 function openGroup(g,v){const ps=g.m.map(a=>a.p).sort((a,b)=>b-a);let gap=1e9;for(let i=1;i<ps.length;i++)gap=Math.min(gap,ps[i-1]-ps[i]);
  if(!v){const ppr=Math.min(st.v.ppr*12,Math.max(st.v.ppr*1.5,36/Math.max(gap,TICK)));let pc=LAST,yc=yOf(LAST);
   const top=yc+(pc-ps[0])*ppr,bot=yc+(pc-ps[ps.length-1])*ppr;if(top<CT+60)yc+=CT+60-top;else if(bot>CB-90)yc-=bot-(CB-90);v={yc,pc,ppr}}
  st.hov=null;zoomTo(v)}
 const zoomed=()=>Math.abs(st.v.ppr-DEF.ppr)>1e-6||Math.abs(yOf(5000)-268.5)>1e-6;
 /* ---------- pointer ---------- */
 const pt=e=>{const r=S.getBoundingClientRect();return{x:(e.clientX-r.left)/K,y:(e.clientY-r.top)/K}};
 const hitRow=q=>{if(q.x<0||q.x>1072||q.y<CT||q.y>CB)return null;let best=null,bd=11;for(const g of G){const d=Math.abs(q.y-h2(g.y));if(d<bd){bd=d;best=g}}return best};
 let downAt=null;
 S.addEventListener('pointermove',e=>{if(mdl.classList.contains('on'))return;const q=pt(e);
  if(st.drag){const d=st.drag;const y=Math.max(CT+12,Math.min(CB-12,q.y-d.off));const np=Math.round(snap(pOf(y))*100)/100;
   if(Math.abs(q.y-d.lastY)>.01){d.lastY=q.y}
   if(np!==d.a.p){d.a.p=np;d.moved=true;d.dirty=true;st.okPress=0;clearTimeout(d.t);d.t=setTimeout(()=>{if(st.drag===d&&d.dirty){d.dirty=false;st.okPress=performance.now()+1000;rows()}},200);draw()}
   return}
  const g=hitRow(q),k=g?g.key:null,b=e.target.closest&&e.target.closest('.lb button');const hb=b&&g?b.dataset.b:null;
  const bar=q.x>=0&&q.x<PX&&q.y>CT&&q.y<CB?Math.max(0,Math.min(NB-1,Math.floor(q.x/BS))):-1;
  if(k!==st.hov||hb!==st.hovBtn||bar!==st.bar){st.hov=k;st.hovBtn=hb;const bc=bar!==st.bar;st.bar=bar;if(bc)ohlc();rows()}});
 S.addEventListener('pointerleave',()=>{if(st.drag)return;st.hov=null;st.hovBtn=null;st.bar=-1;ohlc();rows()});
 S.addEventListener('pointerdown',e=>{if(e.button!==0||mdl.classList.contains('on'))return;const q=pt(e);
  if(e.target.closest('.lb button,.snk'))return;
  const g=hitRow(q);downAt=q;
  if(!g){return}
  if(g.m.length>1)return;
  const a=g.m[0];st.drag={id:a.id,a,off:q.y-h2(g.y),p0:a.p,moved:false,dirty:false,t:0,lastY:q.y};st.hov=null;st.okPress=0;S.classList.add('drag');
  try{S.setPointerCapture(e.pointerId)}catch{}draw()});
 const end=e=>{const d=st.drag;if(!d)return;clearTimeout(d.t);st.drag=null;S.classList.remove('drag');
  if(d.moved&&d.a.p!==d.p0)st.ok[d.id]=performance.now()+1000;st.okPress=0;
  const q=pt(e);draw();const g=hitRow(q);st.hov=g?g.key:null;rows()};
 S.addEventListener('pointerup',e=>{if(st.drag){end(e);return}
  if(mdl.classList.contains('on'))return;const q=pt(e);if(!downAt||Math.hypot(q.x-downAt.x,q.y-downAt.y)>4||e.target.closest('.lb button,.snk'))return;
  const g=hitRow(q);if(g&&g.m.length>1){openGroup(g);return}
  if(!g&&zoomed()&&q.y>CT+72&&q.y<CB&&q.x<PX)zoomTo(DEF)});
 S.addEventListener('pointercancel',end);
 S.addEventListener('dblclick',e=>{const q=pt(e);if(e.target.closest('.lb button,.snk,.mdl'))return;const g=hitRow(q);if(g&&g.m.length===1)openPop(g.m[0])});
 /* buttons on the line */
 S.addEventListener('click',e=>{const b=e.target.closest('.lb button');if(!b)return;const el=b.closest('.ln'),g=el&&el._g;if(!g)return;
  if(b.dataset.b==='rm')del(g.m);else{const v=b.dataset.b==='pa';g.m.forEach(a=>a.paused=v);st.hovBtn=null;rows()}});
 /* ---------- delete + undo ---------- */
 function del(ms){st.undo=ms.map(a=>({...a}));const ids=new Set(ms.map(a=>a.id));st.alerts=st.alerts.filter(a=>!ids.has(a.id));st.hov=null;st.hovBtn=null;
  $('[data-snkm]').textContent=ms.length>1?'Алерты удалены':'Алерт удален';snk.classList.add('on');clearTimeout(st.snkT);st.snkT=setTimeout(()=>snk.classList.remove('on'),5000);rows()}
 $('[data-undo]').addEventListener('click',()=>{if(st.undo){st.alerts.push(...st.undo);st.undo=null}clearTimeout(st.snkT);snk.classList.remove('on');rows()});
 /* ---------- alert settings (double click) ---------- */
 function openPop(a){st.open=a;const ch=LAST-LAST/1.0395;let lvl=a.p,cond=0,conf=0;const C=['Цена достигнет','Цена выше','Цена ниже'],F=['Немедленно','После периода'];
  mdl.innerHTML=`<div class="pop" role="dialog" aria-modal="true" aria-label="Изменить алерт">
   <div class="hd"><div class="ai">${P_ICON}</div><div class="t">Роснефть</div><div class="ex"><span>MOEX</span><i></i><span>ROSN</span></div>
    <div class="pr">${fmtS(LAST)} <b>₽</b></div><div class="ch"><span>+${fmt(ch)} ₽</span><span>(${fmt(3.95)} %)</span></div>
    <button type="button" class="x" data-x aria-label="Закрыть">${P_X}</button></div>
   <div class="f sel" style="left:32px;top:180px" data-cond><div class="l">Условие</div><div class="v" data-condv>${C[0]}</div>${P_DD}</div>
   <div class="f inp" style="left:252px;top:180px"><div class="l">Уровень цены</div><input data-lvl inputmode="decimal" aria-label="Уровень цены">${P_CRS}<button type="button" class="stp" data-st="1" aria-label="Выше">${P_UP}</button><button type="button" class="stp dn" data-st="-1" aria-label="Ниже">${P_DN}</button></div>
   <div class="f w inp" style="left:32px;top:244px"><input class="cm" data-cm maxlength="100" placeholder="Мой комментарий" aria-label="Комментарий"><div class="cap" data-cap>0/100</div></div>
   <div class="f" style="left:32px;top:308px"><div class="l">Начало</div><div class="v d">05.12.2025</div><div class="tm">10:00:00</div></div>
   <div class="f" style="left:252px;top:308px"><div class="l">Конец</div><div class="v d">05.01.2026</div><div class="tm">10:00:00</div></div>
   <div class="f sel" style="left:32px;top:372px" data-conf><div class="l">Подтверждение</div><div class="v" data-confv>${F[0]}</div>${P_DD}</div>
   <div class="f dis" style="left:252px;top:372px" data-per><div class="l">Период времени</div><div class="v">0 часов 5 минут</div></div>
   <div class="hp" data-hp>Оповещение будет отправлено без подтверждения условия активации времени</div>
   <button type="button" class="go" data-go>Изменить алерт</button></div>`;
  mdl.classList.add('on');const lv=mdl.querySelector('[data-lvl]');const show=()=>lv.value=fmtS(lvl)+' ₽';show();
  mdl.querySelectorAll('.stp').forEach(b=>b.addEventListener('click',()=>{lvl=Math.round((lvl+ +b.dataset.st*TICK)*100)/100;show()}));
  lv.addEventListener('change',()=>{const v=parseFloat(lv.value.replace(/[^\d,.-]/g,'').replace(',','.'));if(isFinite(v)&&v>0)lvl=Math.round(snap(v)*100)/100;show()});
  mdl.querySelector('[data-cm]').addEventListener('input',e=>mdl.querySelector('[data-cap]').textContent=e.target.value.length+'/100');
  mdl.querySelector('[data-cond]').addEventListener('click',()=>{cond=(cond+1)%3;mdl.querySelector('[data-condv]').textContent=C[cond]});
  mdl.querySelector('[data-conf]').addEventListener('click',()=>{conf^=1;mdl.querySelector('[data-confv]').textContent=F[conf];mdl.querySelector('[data-per]').classList.toggle('dis',!conf);
   mdl.querySelector('[data-hp]').textContent=conf?'Оповещение придёт, если условие выполняется 5 минут подряд':'Оповещение будет отправлено без подтверждения условия активации времени'});
  mdl.querySelector('[data-x]').addEventListener('click',closePop);
  mdl.querySelector('[data-go]').addEventListener('click',()=>{const v=parseFloat(lv.value.replace(/[^\d,.-]/g,'').replace(',','.'));if(isFinite(v)&&v>0)lvl=Math.round(snap(v)*100)/100;
   if(a.p!==lvl){a.p=lvl;st.ok[a.id]=performance.now()+1000}closePop();draw()});
 }
 function closePop(){mdl.classList.remove('on');mdl.innerHTML='';st.open=null;rows()}
 mdl.addEventListener('pointerdown',e=>{if(e.target===mdl)closePop()});
 addEventListener('keydown',e=>{if(e.key==='Escape'){if(mdl.classList.contains('on'))closePop();else if(parent!==window)parent.postMessage('hp-esc','*')}});
 /* ---------- test states (?s=) ---------- */
 window.hpState=st;
 const T={
  default:()=>{},
  hover:()=>{st.hov='1'},
  pressed:()=>{const a=st.alerts[0];st.drag={id:1,a,off:0,p0:a.p,moved:false,dirty:false,lastY:0}},
  percent:()=>{const a=st.alerts[0];a.p=5039.55;st.drag={id:1,a,off:0,p0:5020.8,moved:true,dirty:false,lastY:0}},
  saved:()=>{T.percent();st.okPress=performance.now()+1e7},
  g_default:()=>{st.alerts[1].p=5015.00},
  g_hover:()=>{T.g_default();st.hov='1-2'},
  g_open:()=>{T.g_default();draw();st.v={yc:1.94465*268.5-304.388,pc:5000,ppr:3.2*1.94465}},
  del_hover:()=>{st.hov='1';st.hovBtn='rm'},
  snack:()=>{del([st.alerts[0]]);clearTimeout(st.snkT)},
  pause_hover:()=>{st.hov='1';st.hovBtn='pa'},
  paused_hover:()=>{st.alerts[0].paused=true;st.hov='1'},
  paused:()=>{st.alerts[0].paused=true},
  gp_hover:()=>{T.g_default();st.hov='1-2';st.hovBtn='pa'},
  gp_paused_hover:()=>{T.g_default();st.alerts[0].paused=st.alerts[1].paused=true;st.hov='1-2'},
  gp_paused:()=>{T.g_default();st.alerts[0].paused=st.alerts[1].paused=true},
  colors:()=>{st.noOrd=1;st.alerts=[{id:1,p:4998.90,paused:false},{id:2,p:4964.20,paused:false}]},
  popup:()=>{openPop(st.alerts[0])}};
 const s=Q.get('s');
 fit();new ResizeObserver(fit).observe(root);
 if(s&&T[s]){document.fonts.ready.then(()=>{T[s]();draw();if(s==='snack')snk.style.transition='none'})}
 window.hpDump=()=>{const SB=S.getBoundingClientRect(),k=SB.width/1072,out=[];const w=document.createTreeWalker(S,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){const t=n.nodeValue.replace(/\s+/g,' ').trim();if(!t)continue;const el=n.parentElement,cs=getComputedStyle(el);if(cs.visibility==='hidden')continue;
   const r=document.createRange();r.selectNodeContents(n);const rs=[...r.getClientRects()].filter(a=>a.width>0);if(!rs.length)continue;
   const x0=Math.min(...rs.map(a=>a.left)),x1=Math.max(...rs.map(a=>a.right)),y0=Math.min(...rs.map(a=>a.top)),y1=Math.max(...rs.map(a=>a.bottom));const f=v=>+(v/k).toFixed(1);
   out.push([t.slice(0,44),f(x0-SB.left),f(y0-SB.top),f(x1-x0),f(y1-y0),cs.fontSize,cs.fontWeight,cs.lineHeight,cs.letterSpacing,cs.color].join('|'))}
  return out.join('\n')};
}
document.querySelectorAll('.hal').forEach(mount);
})();
