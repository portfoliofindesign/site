(()=>{
const D=window.HODATA,Q=new URLSearchParams(location.search);
const I={
 chev22:'<svg class="chev" width="22" height="22" viewBox="0 0 22 22" fill="none"><path transform="translate(6.13 8.93) scale(1.1)" fill-rule="evenodd" d="M.168.224A.667.667 0 0 1 1.11.168L4.417 3.108 7.724.168a.667.667 0 0 1 .886.997L4.86 4.498a.667.667 0 0 1-.886 0L.224 1.165A.667.667 0 0 1 .168.224Z" fill="currentColor"/></svg>',
 chev18:'<svg class="chev" width="18" height="18" viewBox="0 0 18 18" fill="none"><path transform="translate(5.02 7.27)" fill-rule="evenodd" d="M.152.201A.6.6 0 0 1 .999.152L3.975 2.797 6.951.152a.6.6 0 0 1 .797.896L4.374 4.048a.6.6 0 0 1-.798 0L.201 1.048A.6.6 0 0 1 .152.201Z" fill="currentColor"/></svg>',
 chev20:'<svg class="chev" width="20" height="20" viewBox="0 0 20 20" fill="none"><path transform="translate(5.58 8.08)" fill-rule="evenodd" d="M.168.224A.667.667 0 0 1 1.11.168L4.417 3.108 7.724.168a.667.667 0 0 1 .886.997L4.86 4.498a.667.667 0 0 1-.886 0L.224 1.165A.667.667 0 0 1 .168.224Z" fill="currentColor"/></svg>',
 up:'<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M4.558 2.891a.625.625 0 0 1 .884 0l2.5 2.5a.625.625 0 0 1-.884.884L5 4.217 2.942 6.275a.625.625 0 0 1-.884-.884l2.5-2.5Z" fill="currentColor"/></svg>',
 dn:'<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2.058 3.558a.625.625 0 0 1 .884 0L5 5.616l2.058-2.058a.625.625 0 0 1 .884.884l-2.5 2.5a.625.625 0 0 1-.884 0l-2.5-2.5a.625.625 0 0 1 0-.884Z" fill="currentColor"/></svg>',
 trash:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8.348 6.297a.533.533 0 0 0-1.067 0v5.546a.533.533 0 0 0 1.067 0V6.297ZM5.497 5.764a.533.533 0 0 1 .562.503l.309 5.547a.533.533 0 1 1-1.065.059L4.994 6.326a.533.533 0 0 1 .503-.562ZM10.634 6.326a.533.533 0 0 0-1.065-.059l-.308 5.547a.533.533 0 1 0 1.065.059l.308-5.547Z" fill="currentColor"/><path fill-rule="evenodd" d="M10.533 2.926v.524H14a.533.533 0 0 1 0 1.067h-.797l-.52 8.522a1.733 1.733 0 0 1-1.73 1.628H5.047a1.733 1.733 0 0 1-1.73-1.628L2.8 4.517H2a.533.533 0 0 1 0-1.067h3.467v-.524c0-.957.776-1.733 1.733-1.733h1.6c.957 0 1.733.776 1.733 1.733Zm-4 0c0-.368.299-.667.667-.667h1.6c.368 0 .667.299.667.667v.524H6.533v-.524ZM3.868 4.517h8.266l-.516 8.457a.667.667 0 0 1-.665.626H5.047a.667.667 0 0 1-.665-.626l-.514-8.457Z" fill="currentColor"/></svg>',
 slider:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path fill-rule="evenodd" d="M10 7.333a2 2 0 0 0 1.928-1.466h1.405a.533.533 0 0 0 0-1.067h-1.405a2 2 0 0 0-3.856 0H2.667a.533.533 0 0 0 0 1.067h5.405A2 2 0 0 0 10 7.333Zm0-1.066a.933.933 0 1 0 0-1.867.933.933 0 0 0 0 1.867ZM2.133 10.667c0-.295.239-.534.534-.534h1.405a2 2 0 0 1 3.856 0h5.405a.533.533 0 0 1 0 1.067H7.928a2 2 0 0 1-3.856 0H2.667a.533.533 0 0 1-.534-.533Zm4.8 0a.933.933 0 1 1-1.866 0 .933.933 0 0 1 1.866 0Z" fill="currentColor"/></svg>',
 info:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path fill-rule="evenodd" d="M8 13.6A5.6 5.6 0 1 0 8 2.4a5.6 5.6 0 0 0 0 11.2Zm0 1.067A6.667 6.667 0 1 0 8 1.333a6.667 6.667 0 0 0 0 13.334Z" fill="currentColor"/><path d="M8.8 4.88a.84.84 0 0 1-.855.855.855.855 0 0 1 0-1.716c.485 0 .855.376.855.861ZM9.49 11.546H6.858a.48.48 0 0 1-.485-.479c0-.26.219-.465.485-.465h.793V7.731h-.677a.473.473 0 0 1-.485-.478c0-.26.212-.465.485-.465h1.224c.335 0 .52.239.52.601v3.213h.772c.274 0 .492.205.492.465 0 .28-.218.479-.492.479Z" fill="currentColor"/></svg>',
 plus:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path fill-rule="evenodd" d="M8 13.6A5.6 5.6 0 1 0 8 2.4a5.6 5.6 0 0 0 0 11.2Zm0 1.067A6.667 6.667 0 1 0 8 1.333a6.667 6.667 0 0 0 0 13.334Z" fill="currentColor"/><path d="M8 4.8c.295 0 .533.239.533.533v2.134h2.134a.533.533 0 0 1 0 1.066H8.533v2.134a.533.533 0 0 1-1.066 0V8.533H5.333a.533.533 0 0 1 0-1.066h2.134V5.333c0-.294.238-.533.533-.533Z" fill="currentColor"/></svg>',
 x:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path transform="translate(3.47 3.47)" d="M.156.156a.533.533 0 0 1 .754 0l3.623 3.623L8.156.156a.533.533 0 0 1 .755.754L5.288 4.533l3.623 3.623a.533.533 0 0 1-.755.755L4.533 5.288.91 8.911a.533.533 0 0 1-.754-.755l3.623-3.623L.156.91a.533.533 0 0 1 0-.754Z" fill="currentColor"/></svg>',
 calc:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4.824 2.174c.295 0 .534.239.534.533v1.584h1.583a.533.533 0 0 1 0 1.067H5.358v1.583a.533.533 0 0 1-1.067 0V5.358H2.707a.533.533 0 0 1 0-1.067h1.584V2.707c0-.294.239-.533.533-.533ZM9.898 12.446a.533.533 0 0 0 0 1.067h3.387a.533.533 0 0 0 0-1.067H9.898ZM9.365 10.623c0-.294.238-.533.533-.533h3.387a.533.533 0 0 1 0 1.067H9.898a.533.533 0 0 1-.533-.534ZM12.377 4.377a.533.533 0 0 0-.754-.754l-8 8a.533.533 0 0 0 .754.754l8-8Z" fill="currentColor"/></svg>',
 al:'<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path fill-rule="evenodd" d="M7.925 4.826a.6.6 0 0 1 0 .848L5.199 8.4h9.051a.6.6 0 0 1 0 1.2H5.199l2.726 2.726a.6.6 0 0 1-.849.848l-3.75-3.75a.6.6 0 0 1 0-.848l3.75-3.75a.6.6 0 0 1 .849 0Z" fill="#fff"/></svg>',
 mag:'<svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path fill-rule="evenodd" d="M10.2 9.316a5 5 0 1 0-.884.884l2.742 2.742a.625.625 0 0 0 .884-.884L10.2 9.316ZM9.078 3.422a4 4 0 1 1-5.656 5.656 4 4 0 0 1 5.656-5.656Z" fill="currentColor"/><path fill-rule="evenodd" d="M4.008 4.073c-.192.198-.135.513.092.671.226.159.535.098.741-.085a2.12 2.12 0 0 1 2.761-.035c.213.176.524.226.744.06.22-.167.267-.484.068-.675a3.12 3.12 0 0 0-4.406.064Z" fill="currentColor"/></svg>',
 logo:'<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="10" fill="#fff"/><g transform="translate(5.2 5.2) scale(.2)"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></g></svg>',
 ck:'<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5.2l2 2 4-4.4" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
I.ar=I.al.replace('<svg','<svg style="transform:scaleX(-1)"');
const GREEKS=['Delta','Gamma','Theta','Vega','Po'],GMENU=['Delta','Gamma','Po','Theta','Vega'],GRU={Delta:'Дельта',Gamma:'Гамма',Theta:'Тета',Vega:'Вега',Po:'Вероятность'},GL=g=>g==='Po'?'PoP':g;
const MS=n=>n<0?'−':'';
const fc=(v,d=2)=>MS(v)+Math.abs(v).toFixed(d).replace('.',',');           /* prices: comma */
const fd=(v,d=2)=>(Math.abs(v)<5e-13?0:v)<0?'−'+Math.abs(v).toFixed(d):Math.abs(v).toFixed(d); /* greeks/summary: dot */
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
/* ---------- pricing ---------- */
const N=x=>{const t=1/(1+.2316419*Math.abs(x)),d=.3989423*Math.exp(-x*x/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return x>0?1-p:p};
const phi=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
const day=s=>{const [d,m,y]=s.split('.').map(Number);return Date.UTC(y,m-1,d)};const T0=Date.UTC(D.today[0],D.today[1]-1,D.today[2]);
const TE=D.exps.map(e=>(day(e)-T0)/864e5/365);
const iv=(K,T)=>{const l=Math.log(K/D.S);return D.iv.base+D.iv.skew*l+D.iv.smile*l*l+D.iv.term/Math.sqrt(Math.max(T,1/365)*12)};
function bs(S,K,T,s,c){if(T<=1e-9){const v=c?Math.max(S-K,0):Math.max(K-S,0);return {v,d:c?(S>K?1:0):(S<K?-1:0),g:0,t:0,ve:0,po:c?(S>K?1:0):(S<K?1:0)}}
 const r=D.r,sq=Math.sqrt(T),d1=(Math.log(S/K)+(r+s*s/2)*T)/(s*sq),d2=d1-s*sq,df=Math.exp(-r*T),p1=phi(d1);
 const v=c?S*N(d1)-K*df*N(d2):K*df*N(-d2)-S*N(-d1);
 return {v,d:c?N(d1):N(d1)-1,g:p1/(S*s*sq),t:(-S*p1*s/(2*sq)+(c?-r*K*df*N(d2):r*K*df*N(-d2)))/365,ve:S*p1*sq/100,po:c?N(d2):N(-d2)}}
const r2=v=>Math.round(v*100)/100;
function quote(l){const T=TE[l.e],s=iv(l.k,T),b=bs(D.S,l.k,T,s,l.type==='C');const sp=Math.max(.02,b.v*.05);
 const bid=Math.max(.01,r2(b.v-sp/2)),ask=Math.max(bid+.01,r2(b.v+sp/2));return {bid,ask,mid:r2((bid+ask)/2),b}}
const done=l=>l.side&&l.type&&l.e!=null&&l.k!=null;

const BGL=[[72, 256, 32], [468, 771, 20], [496, 803, 20], [496, 835, 20]];
const BGP=[[482,50,190,20,"l","Alphabet Inc.",14,500,-0.056,20,"#c9d3df","#1a202b"],[482,70,190,16,"l","NSDQ<s class=\"d\"></s>GOOGL",11,400,0.055,16,"#8596af","#1a202b"],[676,50,100,20,"r","138,93 $",14,600,-0.224,20,"#c9d3df","#1a202b"],[676,70,100,16,"r","+2,21 $ (1,63%)",11,500,-0.055,16,"#1ea977","#1a202b"],[1069,51,180,16,"l","Москва 18.10.2023, 22:47:00",12,400,0,16,"#8596af","#0e131b"],[1308,901,180,14,"l","Местное время 18.10.2023, 22:47:03",10,400,0.1,14,"#8596af","#0e131b"],[455,164,132,16,"l","GOOGL · NSDQ<b class=\"g\">+ 1,63%</b>",11,500,0.1,16,"#bcc6d2","#242c3b"],[726,114,40,16,"l","136,04",11,500,-0.055,16,"#1d9169","#1a202e"],[782,114,40,16,"l","139,42",11,500,-0.055,16,"#1d9169","#1a202e"],[838,114,40,16,"l","135,87",11,500,-0.055,16,"#1d9169","#1a202e"],[894,114,40,16,"l","138,93",11,500,-0.055,16,"#1d9169","#1a202e"],[950,114,34,16,"l","1,63%",11,500,-0.055,16,"#1d9169","#1a202e"],[556,192,47,16,"l","138,40",11,500,-0.055,16,"#2a79e3","#1a212e"],[524,220,47,16,"l","138,40",11,500,-0.055,16,"#2a79e3","#1a212e"],[577,220,47,16,"l","134,95",11,500,-0.055,16,"#9d3392","#1a212e"],[630,220,47,16,"l","141,85",11,500,-0.055,16,"#22d4a3","#1a212e"],[1090,139,38,12,"l","140,25",9,400,0.054,12,"#8596af","#1a212e"],[1090,203,38,12,"l","139,75",9,400,0.054,12,"#8596af","#1a212e"],[1090,267,38,12,"l","139,25",9,400,0.054,12,"#8596af","#1a212e"],[1090,331,38,12,"l","138,75",9,400,0.054,12,"#8596af","#1a212e"],[1090,395,38,12,"l","138,25",9,400,0.054,12,"#8596af","#1a212e"],[1090,459,38,12,"l","137,75",9,400,0.054,12,"#8596af","#1a212e"],[1090,300,38,12,"c","138,93",9,400,0.054,12,"#ffffff","#1d9169"],[1148,148,40,16,"l","Bid, $",12,500,0,16,"#8596af","#1a212e"],[1440,148,44,16,"r","Ask, $",12,500,0,16,"#8596af","#1a212e"],[1148,181,37,14,"l","139.02",10,600,0,14,"#1ea977","#1a212e"],[1191,183,26,12,"l","ARCX",9,400,0.144,12,"#8596af","#1a212e"],[1415,183,26,12,"r","XNAS",9,400,0.144,12,"#8596af","#1a212e"],[1447,181,37,14,"r","139.03",10,600,0,14,"#fa5255","#1a212e"],[1148,205,37,14,"l","139.01",10,600,0,14,"#bcc6d2","#1a212e"],[1191,207,26,12,"l","XNAS",9,400,0.144,12,"#8596af","#1a212e"],[1415,207,26,12,"r","ARCX",9,400,0.144,12,"#8596af","#1a212e"],[1447,205,37,14,"r","139.04",10,600,0,14,"#bcc6d2","#1a212e"],[1148,229,37,14,"l","139.00",10,600,0,14,"#bcc6d2","#1a212e"],[1191,231,26,12,"l","BATS",9,400,0.144,12,"#8596af","#1a212e"],[1415,231,26,12,"r","XNAS",9,400,0.144,12,"#8596af","#1a212e"],[1447,229,37,14,"r","139.05",10,600,0,14,"#bcc6d2","#1a212e"],[1148,253,37,14,"l","138.99",10,600,0,14,"#bcc6d2","#1a212e"],[1191,255,26,12,"l","EDGX",9,400,0.144,12,"#8596af","#1a212e"],[1415,255,26,12,"r","BATS",9,400,0.144,12,"#8596af","#1a212e"],[1447,253,37,14,"r","139.06",10,600,0,14,"#bcc6d2","#1a212e"],[1148,277,37,14,"l","138.98",10,600,0,14,"#bcc6d2","#1a212e"],[1191,279,26,12,"l","XNAS",9,400,0.144,12,"#8596af","#1a212e"],[1415,279,26,12,"r","EDGX",9,400,0.144,12,"#8596af","#1a212e"],[1447,277,37,14,"r","139.07",10,600,0,14,"#bcc6d2","#1a212e"],[1148,301,37,14,"l","138.97",10,600,0,14,"#bcc6d2","#1a212e"],[1191,303,26,12,"l","IEXG",9,400,0.144,12,"#8596af","#1a212e"],[1415,303,26,12,"r","ARCX",9,400,0.144,12,"#8596af","#1a212e"],[1447,301,37,14,"r","139.08",10,600,0,14,"#bcc6d2","#1a212e"],[1148,325,37,14,"l","138.96",10,600,0,14,"#bcc6d2","#1a212e"],[1191,327,26,12,"l","ARCX",9,400,0.144,12,"#8596af","#1a212e"],[1415,327,26,12,"r","XNAS",9,400,0.144,12,"#8596af","#1a212e"],[1447,325,37,14,"r","139.09",10,600,0,14,"#bcc6d2","#1a212e"],[1148,349,37,14,"l","138.95",10,600,0,14,"#bcc6d2","#1a212e"],[1191,351,26,12,"l","XNAS",9,400,0.144,12,"#8596af","#1a212e"],[1415,351,26,12,"r","IEXG",9,400,0.144,12,"#8596af","#1a212e"],[1447,349,37,14,"r","139.10",10,600,0,14,"#bcc6d2","#1a212e"],[1148,373,37,14,"l","138.94",10,600,0,14,"#bcc6d2","#1a212e"],[1191,375,26,12,"l","BATS",9,400,0.144,12,"#8596af","#1a212e"],[1415,375,26,12,"r","BATS",9,400,0.144,12,"#8596af","#442c31"],[1447,373,37,14,"r","139.11",10,600,0,14,"#bcc6d2","#1a212e"],[1148,397,37,14,"l","138.93",10,600,0,14,"#bcc6d2","#1a212e"],[1191,399,26,12,"l","EDGA",9,400,0.144,12,"#8596af","#1a212e"],[1415,399,26,12,"r","XNAS",9,400,0.144,12,"#8596af","#53313d"],[1447,397,37,14,"r","139.12",10,600,0,14,"#bcc6d2","#242c3b"],[1148,421,37,14,"l","138.92",10,600,0,14,"#bcc6d2","#1a212e"],[1191,423,26,12,"l","XNAS",9,400,0.144,12,"#8596af","#1a212e"],[1415,423,26,12,"r","ARCX",9,400,0.144,12,"#8596af","#442c31"],[1447,421,37,14,"r","139.13",10,600,0,14,"#bcc6d2","#1a212e"],[1148,445,37,14,"l","138.91",10,600,0,14,"#bcc6d2","#242c3b"],[1191,447,26,12,"l","ARCX",9,400,0.144,12,"#8596af","#242c3b"],[1415,447,26,12,"r","EDGX",9,400,0.144,12,"#8596af","#442c31"],[1447,445,37,14,"r","139.14",10,600,0,14,"#bcc6d2","#1a212e"],[1148,469,37,14,"l","138.90",10,600,0,14,"#bcc6d2","#1a212e"],[1191,471,26,12,"l","EDGX",9,400,0.144,12,"#8596af","#263737"],[1415,471,26,12,"r","XNAS",9,400,0.144,12,"#8596af","#442c31"],[1447,469,37,14,"r","139.15",10,600,0,14,"#bcc6d2","#442c31"],[1148,493,37,14,"l","138.89",10,600,0,14,"#bcc6d2","#1a212e"],[1191,495,26,12,"l","XNAS",9,400,0.144,12,"#8596af","#263737"],[1415,495,26,12,"r","BATS",9,400,0.144,12,"#8596af","#442c31"],[1447,493,37,14,"r","139.16",10,600,0,14,"#bcc6d2","#442c31"],[116,252,120,20,"l","Alphabet Inc.",14,500,-0.056,20,"#c9d3df","#273244"],[132,276,104,16,"l","NSDQ<s class=\"d\"></s>GOOGL",11,400,0.055,16,"#8596af","#273244"],[300,252,100,20,"r","138,93 $",14,600,-0.224,20,"#c9d3df","#273244"],[300,276,100,16,"r","+2,21 $ (1,63%)",11,500,-0.055,16,"#1ea977","#273244"],[496,773,60,16,"l","GOOGL",11,400,-0.055,16,"#bcc6d2","#1a212e"],[524,805,52,16,"l","GOOGL",11,400,-0.055,16,"#bcc6d2","#1a212e"],[524,837,52,16,"l","GOOGL",11,400,-0.055,16,"#bcc6d2","#1a212e"],[580,773,110,16,"l","Alphabet Inc.",11,400,0.1,16,"#bcc6d2","#1a212e"],[580,805,110,16,"l","Alphabet Inc.",11,400,0.1,16,"#bcc6d2","#1a212e"],[700,773,40,16,"l","NSDQ",11,400,0.1,16,"#bcc6d2","#1a212e"],[700,805,40,16,"l","NSDQ",11,400,0.1,16,"#bcc6d2","#1a212e"],[700,837,40,16,"l","NSDQ",11,400,0.1,16,"#bcc6d2","#1a212e"],[850,773,65.60000000000002,16,"r","138,93 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[920,773,72.79999999999995,16,"r","4 878,60 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[997,773,73,16,"r","4 878,60 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[1075,773,72.20000000000005,16,"r","4 878,60 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[1230,773,71.59999999999991,16,"r","+84,20 $",11,400,-0.055,16,"#1ea977","#1a212e"],[1305,773,73.79999999999995,16,"r","+148,60 $",11,400,-0.055,16,"#1ea977","#1a212e"],[1400,773,56,16,"r","+3,14%",11,400,-0.055,16,"#1ea977","#1a212e"],[850,805,65.60000000000002,16,"r","138,93 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[920,805,72.79999999999995,16,"r","2 778,60 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[997,805,73,16,"r","2 778,60 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[1075,805,72.20000000000005,16,"r","2 778,60 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[1230,805,71.59999999999991,16,"r","+44,20 $",11,400,-0.055,16,"#1ea977","#1a212e"],[1305,805,73.79999999999995,16,"r","+48,60 $",11,400,-0.055,16,"#1ea977","#1a212e"],[1400,805,56,16,"r","+1,78%",11,400,-0.055,16,"#1ea977","#1a212e"],[850,837,65.60000000000002,16,"r","2,10 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[920,837,72.79999999999995,16,"r","2 100,00 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[997,837,73,16,"r","0,00 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[1075,837,72.20000000000005,16,"r","2 100,00 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[1230,837,71.59999999999991,16,"r","+40,00 $",11,400,-0.055,16,"#1ea977","#1a212e"],[1305,837,73.79999999999995,16,"r","+100,00 $",11,400,-0.055,16,"#1ea977","#1a212e"],[1400,837,56,16,"r","+5,00%",11,400,-0.055,16,"#1ea977","#1a212e"],[1170,805,55,16,"r","136,50 $",11,400,-0.055,16,"#bcc6d2","#1a212e"],[1180,837,45,16,"r","2,00 $",11,400,-0.055,16,"#bcc6d2","#1a212e"]];
function mount(root){
 root.innerHTML='<div class="hop-s"></div>';const S=root.firstChild;
 const kf=()=>root.clientWidth/1512;const fit=()=>root.style.setProperty('--k',kf());fit();new ResizeObserver(fit).observe(root);
 const st={legs:D.legs.map(([side,qty,type,e,k])=>({side,qty,type,e,k,px:null})),strat:'Custom',cols:{Delta:1,Gamma:1,Theta:1,Vega:1,Po:1},
  greek:'Vega',lw:null,sx:0,ot:0,otMan:false,price:null,tif:0,acc:0,open:true,calc:false,xr:D.chart.xr,xs:D.chart.xs,hov:null,pin:false};

 S.innerHTML=`<img class="bgi" src="img/hp/options/bg.png" alt="" draggable="false"><div class="bgp" aria-hidden="true">${BGP.map(([x,y,w,h,al,t,fs,fw,ls,lh,c,bg])=>`<span style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;text-align:${al==="r"?"right":al==="c"?"center":"left"};font-size:${fs}px;font-weight:${fw};letter-spacing:${ls}px;line-height:${lh}px;color:${c};background:${bg}">${t.replace(/ ([₽$])$/,"<i>$1</i>").replace(/%$/,"<i class=\"pp\">%</i>")}</span>`).join("")}${BGL.map(([x,y,z])=>`<img class="lg" src="img/hp/options/googl.svg" alt="" style="left:${x}px;top:${y}px;width:${z}px;height:${z}px">`).join("")}</div>
  <div class="closed" data-closed data-a="reopen"><div class="cl-tip">Заявка закрыта. Откройте её снова кнопкой «Опционы» или кликом по экрану<svg width="16" height="8" viewBox="0 0 16 8"><path d="M8 0C9 0 10 1 11 2.2L16 8H0L5 2.2C6 1 7 0 8 0Z" fill="currentColor"/></svg></div></div>
  <button class="tb z" data-a="reopen">Заявка</button><button class="tb o" data-a="reopen">Опционы</button>
  <div class="md" data-md><div class="in">
   <div class="hd"><button class="sym" data-a="sym" aria-label="Инструмент"><span class="lg"><span class="lo">${I.logo}</span><span class="mg">${I.mag}</span></span><span class="tx"><span>${D.sym}</span><i></i><span>${D.ex}</span></span></button>
    <button class="tgl" data-a="calc" aria-label="Калькулятор стратегии">${I.calc}</button>
    <button class="ibs x" data-a="close" aria-label="Закрыть">${I.x}</button></div>
   <div class="cc" data-cc>
    <div class="lf" data-lf><div class="lfi" data-lfi></div></div>
    <div class="rg" data-rg><div class="icol" data-icol></div><div class="dh" data-dh><i></i><b></b></div>
     <div class="chc" data-chc>
      <button class="sel m gsel" data-a="greek"><span class="lg"><span class="lb">Greek</span><span class="v" data-gv></span></span><span class="ra">${I.chev22}</span></button>
      <div class="ocv" data-ocv></div>
     </div></div>
   </div>
   <div class="db" data-db>
    <div class="sum" data-sum></div>
    <button class="sel s acc" data-a="acc"><span class="lg"><span class="v" data-accv></span></span><span class="ra">${I.chev20}</span></button>
    <button class="btn" data-a="order">New order</button>
   </div>
   <div class="snack" data-snack></div>
  </div></div>
  <div class="menu" data-menu><div class="ml" data-ml></div></div>
  <div class="hint" data-hint></div>`;
 const $=q=>S.querySelector(q);
 const E={md:$('[data-md]'),cc:$('[data-cc]'),lf:$('[data-lf]'),lfi:$('[data-lfi]'),rg:$('[data-rg]'),icol:$('[data-icol]'),dh:$('[data-dh]'),chc:$('[data-chc]'),ocv:$('[data-ocv]'),
  db:$('[data-db]'),sum:$('[data-sum]'),gv:$('[data-gv]'),accv:$('[data-accv]'),menu:$('[data-menu]'),ml:$('[data-ml]'),snack:$('[data-snack]'),hint:$('[data-hint]')};

 /* ---------- model ---------- */
 const act=()=>st.legs.filter(done);
 const lp=l=>l.px!=null?l.px:quote(l).mid;
 const netMid=()=>act().reduce((s,l)=>s+l.side*l.qty*lp(l),0);
 const nat=()=>{let dr=0,cr=0;for(const l of act()){const q=quote(l);dr+=l.side*l.qty*(l.side>0?q.ask:q.bid);cr+=l.side*l.qty*(l.side>0?q.bid:q.ask)}return {dr,cr}};
 const otName=()=>D.orderTypes[st.ot];
 const autoOt=()=>{if(!st.otMan)st.ot=netMid()>=0?0:1};
 const priceVal=()=>st.price!=null?st.price:r2(Math.abs(netMid()));
 const entry=()=>{const t=otName();if(t==='Market')return nat().dr;return t==='Limit credit'?-priceVal():priceVal()};
 const Tx=()=>{const a=act();return a.length?Math.min(...a.map(l=>TE[l.e])):0};
 function valAt(p,dt){let v=0;for(const l of act()){const T=Math.max(0,TE[l.e]-dt);v+=l.side*l.qty*bs(p,l.k,T,iv(l.k,TE[l.e]),l.type==='C').v}return v}
 const plExp=p=>(valAt(p,Tx())-entry())*D.mult;
 const plNow=p=>(valAt(p,0)-entry())*D.mult;
 const sigX=()=>iv(D.S,Tx()||TE[2]);
 /* probability that the expiry P/L is positive when the underlying is p now (lognormal to the nearest expiration) */
 function pop(p){const T=Tx();if(!act().length||T<=0)return 0;const s=sigX()*Math.sqrt(T),m=Math.log(p)+(D.r-sigX()*sigX()/2)*T;let acc=0;const n=160;
  for(let i=0;i<n;i++){const z=-4+8*(i+.5)/n;if(plExp(Math.exp(m+s*z))>0)acc+=phi(z)*8/n}return Math.min(1,acc)}
 function greekPos(p,g){if(g==='Po')return pop(p)*100;let v=0;for(const l of act()){const b=bs(p,l.k,TE[l.e],iv(l.k,TE[l.e]),l.type==='C');v+=l.side*l.qty*({Delta:b.d,Gamma:b.g,Theta:b.t,Vega:b.ve})[g]}return v*D.mult}
 function legG(l){const q=quote(l),b=q.b,s=l.side*l.qty;return {Delta:s*b.d,Gamma:s*b.g,Theta:s*b.t,Vega:s*b.ve,Po:b.po}}
 function summary(){const a=act();if(!a.length)return null;const lo=D.S*1e-7,hi=D.S*3,n=1500;let mx=-1e18,mn=1e18;const be=[];let prev=null,pp=null;
  for(let i=0;i<=n;i++){const p=lo+(hi-lo)*i/n,v=plExp(p);mx=Math.max(mx,v);mn=Math.min(mn,v);if(prev!=null&&((prev<0&&v>=0)||(prev>0&&v<=0))){let a1=pp,b1=p;for(let j=0;j<40;j++){const m=(a1+b1)/2;(plExp(m)<0)===(prev<0)?a1=m:b1=m}be.push((a1+b1)/2)}prev=v;pp=p}
  for(const l of a){const v=plExp(l.k);mx=Math.max(mx,v);mn=Math.min(mn,v)}
  const sR=plExp(hi)-plExp(hi*.98),sL=plExp(lo*1.02)-plExp(lo);
  return {mx,mn,unbHi:sR>1e-6,unbLo:sR<-1e-6,be,pop:pop(D.S)}}

 /* ---------- layout ---------- */
 const ncols=()=>GREEKS.filter(g=>st.cols[g]).length;
 const NW=()=>Math.max(612+68*ncols(),552);
 const lwDef=()=>Math.min(NW(),674);
 const lwMax=()=>Math.min(NW(),1360-12-59-436);
 const LW=()=>st.lw==null?lwDef():Math.max(200,Math.min(lwMax(),st.lw));
 const geo=()=>{const n=st.legs.length,add=n<4||!!st.forceAdd,legsH=8+40*n,chain=32+legsH+(add?40:0)+100,H=144+chain,MH=32+H+64;
  return {n,add,legsH,H,MH,top:Math.max(190,Math.round(460-MH/2)),addY:176+legsH,ordY:176+legsH+(add?40:0)}};

 /* ---------- left part ---------- */
 const selH=(cls,a,v,extra='',ic=I.chev18)=>`<button class="sel xs ${cls}" data-a="${a}" ${extra}><span class="lg"><span class="v">${v}</span></span><span class="ra">${ic}</span></button>`;
 const stp=(a,i)=>`<span class="stp"><button data-a="${a}" data-d="1" data-i="${i}" aria-label="Больше" tabindex="-1">${I.up}</button><button data-a="${a}" data-d="-1" data-i="${i}" aria-label="Меньше" tabindex="-1">${I.dn}</button></span>`;
 function buildLeft(){const g=geo(),cols=GREEKS.filter(x=>st.cols[x]);
  const info=D.info.map((c,i)=>`${i?'<i class="dv"></i>':''}<div class="c"><div class="t9">${c[0]}</div><b class="${c[3]||''}">${c[1]}</b>${c[2]?`<div class="t9"${c[0]==='Bid'?' style="letter-spacing:.054px"':''}>${c[2]}</div>`:''}</div>`).join('');
  let h=`<button class="sel m dis" style="position:absolute;left:0;top:12px;width:200px" disabled><span class="lg"><span class="lb">Root</span><span class="v">${D.sym}</span></span><span class="ra">${I.chev22}</span></button>
   <button class="sel m" data-a="strat" style="position:absolute;left:208px;top:12px;width:200px"><span class="lg"><span class="lb">Strategy</span><span class="v">${esc(st.strat)}</span></span><span class="ra">${I.chev22}</span></button>
   <div class="info">${info.replace(/<i class="dv"><\/i>/g,'<span class="dv"></span>')}</div>`;
  h+=`<div class="tbl" style="top:144px"><div class="row">${['Action','Quantity','Type','Expiration','Strike','Bid','Mid','Ask'].map((t,i)=>`<div class="th ${['w64','w72','w64','w112','w80','w64','w64','w64'][i]}">${t}</div>`).join('')}${cols.map(c=>`<div class="th w64">${GL(c)}</div>`).join('')}</div></div>`;
  st.legs.forEach((l,i)=>{const y=180+40*i,tn=l.side>0?'pos':l.side<0?'neg':'';const q=done(l)?quote(l):null,G=q?legG(l):null;const dash='—';
   const pcCol=l.side<0?5:6;const cells=[];
   for(let c=5;c<8;c++){if(c===pcCol){cells.push(`<div class="td w64 pc${q?'':' nd'}" data-i="${i}"><input data-a="lpx" data-i="${i}" value="${q?fc(lp(l)):dash}" ${q?'':'disabled'} aria-label="Цена ноги"></div>`)}
    else cells.push(`<div class="td w64">${q?fc(c===5?q.bid:c===6?q.mid:q.ask):dash}</div>`)}
   h+=`<div class="tbl row" style="top:${y}px">
    ${selH(tn+' w64','side',l.side?(l.side>0?'Buy':'Sell'):dash,`data-i="${i}"`)}
    <label class="inp ${tn} w72"><span class="lg"><input data-a="qty" data-i="${i}" value="${l.qty}" inputmode="numeric" aria-label="Количество"></span>${stp('qtys',i)}</label>
    ${selH(tn+' w64','type',l.type?(l.type==='C'?'Call':'Put'):dash,`data-i="${i}"`)}
    <label class="inp ${tn} w112"><span class="lg"><span class="v">${l.e!=null?D.exps[l.e]:dash}</span></span>${stp('exps',i)}</label>
    ${selH(tn+' w80','strike',l.k!=null?l.k:dash,`data-i="${i}"`)}
    ${cells.join('')}${cols.map(c=>`<div class="td w64">${G?(c==='Po'?fd(G.Po):fd(G[c])):dash}</div>`).join('')}</div>`});
  if(g.add)h+=`<button class="add${st.legs.length>=4?' dis':''}" data-a="add" style="position:absolute;left:0;top:${g.addY+4}px"><span>Add a leg</span>${I.plus}</button>`;
  const ord=g.ordY,nt=nat(),sm=summary();const oc=act().reduce((a,l)=>{const G=legG(l);for(const c of GREEKS)a[c]=(a[c]||0)+(c==='Po'?0:G[c]);return a},{});
  if(sm)oc.Po=sm.pop;const has=act().length>0;
  h+=`<div class="tbl" style="top:${ord+8}px"><div class="row">${['Order type','Price','Time-in-force','Bid Cr','Mid','Ask Dr'].map((t,i)=>`<div class="th ${['w134','w132','w134','w64','w64','w64'][i]}">${t}</div>`).join('')}${cols.map(c=>`<div class="th w64">${GL(c)}</div>`).join('')}</div></div>
   <div class="tbl row" style="top:${ord+44}px">
    <button class="sel xs w134" data-a="ot"><span class="lg"><span class="v">${otName()}</span></span><span class="ra">${I.chev18}</span></button>
    <label class="inp w132"${otName()==='Market'?' style="opacity:.4;pointer-events:none"':''}><span class="lg"><input data-a="price" value="${otName()==='Market'?'MKT':fc(priceVal())}" aria-label="Цена заявки"></span>${stp('prices',0)}</label>
    <button class="sel xs w134" data-a="tif"><span class="lg"><span class="v">${D.tifs[st.tif]}</span></span><span class="ra">${I.chev18}</span></button>
    <div class="td w64">${has?fc(nt.cr):'—'}</div><div class="td w64">${has?fc(netMid()):'—'}</div><div class="td w64 pc red"><span>${has?fc(nt.dr):'—'}</span></div>
    ${cols.map(c=>`<div class="td w64">${has?fd(oc[c]):'—'}</div>`).join('')}</div>`;
  E.lfi.style.width=NW()+'px';E.lfi.innerHTML=h;
  /* icons column */
  let ic=`<button class="ibs ibp${E.menu.dataset.k==='cols'&&E.menu.classList.contains('on')?' on':''}" data-a="cols" aria-label="Колонки" style="top:148px">${I.slider}</button>`;
  st.legs.forEach((l,i)=>{ic+=`<button class="ibs" data-a="del" data-i="${i}" aria-label="Удалить ногу" style="top:${184+40*i}px"${st.legs.length<2?' disabled':''}>${I.trash}</button>`});
  ic+=`<div class="net" style="top:${ord+8}px">Net</div><button class="ibs" data-a="net" aria-label="Что такое Net" style="top:${ord+48}px">${I.info}</button><div class="fade" data-fade></div>`;
  E.icol.innerHTML=ic;}

 function layout(){const g=geo(),lw=LW();E.md.style.top=g.top+'px';E.md.style.height=g.MH+'px';E.cc.style.height=g.H+'px';E.db.style.top=(32+g.H)+'px';
  E.lf.style.width=lw+'px';E.rg.style.left=(12+lw)+'px';E.rg.style.width=(1360-12-lw)+'px';
  st.sx=Math.max(0,Math.min(st.sx,NW()-lw));E.lfi.style.transform=`translateX(${-st.sx}px)`;
  const f=E.icol.querySelector('[data-fade]');if(f)f.classList.toggle('on',NW()>lw);hbar()}
 function render(){autoOt();if(!S.contains(document.activeElement)||!document.activeElement.matches('input'))buildLeft();else fillLive();
  E.gv.textContent=GL(st.greek);E.accv.textContent=D.accounts[st.acc];renderSum();layout();chart()}
 /* while typing: refresh computed cells without rebuilding inputs */
 function fillLive(){const a=document.activeElement;const keep=a.dataset.a+'|'+a.dataset.i,val=a.value,ss=a.selectionStart;buildLeft();const n=E.lfi.querySelector(`input[data-a="${keep.split('|')[0]}"]${keep.split('|')[1]!=='undefined'?`[data-i="${keep.split('|')[1]}"]`:''}`);if(n){n.value=val;n.focus();try{n.setSelectionRange(ss,ss)}catch{}n.closest('.inp,.pc')?.classList.add('foc')}}
 function renderSum(){const s=summary();const c=(t,v,cl='')=>`<div class="c"><div class="t9">${t}</div><b class="${cl}">${v}</b></div>`;
  if(!s){E.sum.innerHTML=c('Макс. прибыль','—')+c('Макс. убытки','—')+c('Успешность','—')+c('Точка безубыточности','—');return}
  E.sum.innerHTML=c('Макс. прибыль',s.unbHi||s.unbLo&&s.mx>0&&plExp(D.S*1e-7)>=s.mx-1?'Без огр.':fd(s.mx)+(D.sumCur?' '+D.sumCur:''),'up')+c('Макс. убытки',(s.mn<0&&(plExp(D.S*3)<=s.mn+1&&!s.unbHi&&plExp(D.S*3)<plExp(D.S*2.9)))?'Без огр.':fd(Math.min(0,s.mn))+(D.sumCur?' '+D.sumCur:''),'dn')
   +c('Успешность',(s.pop*100).toFixed(1).replace('.',',')+'%')+c('Точка безубыточности',s.be.length?s.be.slice(0,2).map(v=>v.toFixed(2)).join(' / '):'—')}

 /* ---------- chart ---------- */
 const NS='http://www.w3.org/2000/svg';
 const nice=(arr,need)=>arr.find(s=>s>=need)||arr[arr.length-1];
 const PLS=[1,2,2.5,5,10,20,25,50,100,200,250,500,1000,2000,2500,5000,10000,20000,50000];
 const GS=[.0005,.001,.002,.0025,.005,.01,.02,.025,.05,.1,.2,.25,.5,1,2,2.5,5,10,20,25,50,100,200,250,500,1000];
 let CH=null;
 function chart(){const g=geo(),lw=LW(),W=1360-12-lw-59,PH=g.H-80-32,K=Math.floor((PH-12)/32),pl=48,pr=W-48;
  const px2p=x=>st.xr-(W-97-x)/64*st.xs,p2x=p=>W-97-(st.xr-p)/st.xs*64;
  const pL=px2p(pl),pR=px2p(pr);const n=Math.max(60,Math.round((pr-pl)/2));const xs=[],ex=[],nw=[],gk=[];
  for(let i=0;i<=n;i++){const x=pl+(pr-pl)*i/n,p=px2p(x);xs.push(x);if(act().length){ex.push(plExp(p));nw.push(plNow(p));gk.push(greekPos(p,st.greek))}}
  /* y scale: slots at 32px, nice step, zero included */
  const fitAxis=(vals,steps,incl0)=>{let lo=Math.min(...vals,incl0?0:Infinity),hi=Math.max(...vals,incl0?0:-Infinity);if(!isFinite(lo)){lo=-1;hi=1}if(hi-lo<1e-9){hi+=1;lo-=1}
   const pad=(hi-lo)*.08;for(const s of steps){if((hi-lo+2*pad)/s>K-1.2)continue;const top=Math.ceil((hi+pad)/s)*s;if(top-(K-1)*s<=lo-pad+1e-9)return {s,top}}const s=steps[steps.length-1];return {s,top:Math.ceil(hi/s)*s}};
  const A=act().length?fitAxis(ex.concat(nw),PLS,true):{s:100,top:500},B=act().length?fitAxis(gk,GS,false):{s:1,top:14};
  const yA=v=>32+(A.top-v)/A.s*32,yB=v=>32+(B.top-v)/B.s*32;
  const dec=s=>s>=.01?2:s>=.001?3:4;
  let svg=`<svg class="pl" width="${W}" height="${PH+32}" viewBox="0 0 ${W} ${PH+32}"><defs><clipPath id="hopc"><rect x="${pl}" y="0" width="${pr-pl}" height="${PH}"/></clipPath>
   <linearGradient id="hopf1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1a212e"/><stop offset="1" stop-color="#1a212e" stop-opacity="0"/></linearGradient>
   <linearGradient id="hopf2" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#1a212e"/><stop offset="1" stop-color="#1a212e" stop-opacity="0"/></linearGradient>
   <linearGradient id="hopf3" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#1a212e"/><stop offset="1" stop-color="#1a212e" stop-opacity="0"/></linearGradient>
   <linearGradient id="hopf4" x1="1" y1="0" x2="0" y2="0"><stop stop-color="#1a212e"/><stop offset="1" stop-color="#1a212e" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#hopc)" fill="none">`;
  for(let y=0;y<=PH;y+=20)svg+=`<line x1="${pl}" x2="${pr}" y1="${y}" y2="${y}" stroke="rgba(85,101,124,.16)"/>`;
  for(let i=0;;i++){const x=W-97-64*i+1;if(x<pl)break;if(x<=pr)svg+=`<line x1="${x}" x2="${x}" y1="0" y2="${PH}" stroke="rgba(85,101,124,.16)"/>`}
  if(act().length){const sm=summary();const y0=yA(0);
   /* expiry P/L split into loss (red) and profit (green) with 8% fills */
   const pts=xs.map((x,i)=>[x,yA(ex[i])]);const path=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(2)+' '+p[1].toFixed(2)).join('');
   const area=`M${pts[0][0]} ${y0}`+pts.map(p=>'L'+p[0].toFixed(2)+' '+p[1].toFixed(2)).join('')+`L${pts[pts.length-1][0]} ${y0}Z`;
   svg+=`<clipPath id="hopup"><rect x="0" y="-2000" width="${W}" height="${2000+y0}"/></clipPath><clipPath id="hopdn"><rect x="0" y="${y0}" width="${W}" height="4000"/></clipPath>`;
   svg+=`<path d="${area}" fill="rgba(30,140,102,.08)" clip-path="url(#hopup)"/><path d="${area}" fill="rgba(232,65,68,.08)" clip-path="url(#hopdn)"/>`;
   const sx=p2x(D.S);svg+=`<line x1="${sx}" x2="${sx}" y1="0" y2="${PH}" stroke="#c9d6e6" stroke-dasharray="2 2"/>`;
   for(const b of sm.be){const bx=p2x(b);svg+=`<line x1="${bx}" x2="${bx}" y1="0" y2="${PH}" stroke="#3e4b60" stroke-dasharray="2 2"/>`}
   svg+=`<line x1="${pl}" x2="${pr}" y1="${y0}" y2="${y0}" stroke="#c9d6e6"/>`;
   svg+=`<path d="${'M'+xs.map((x,i)=>x.toFixed(2)+' '+yB(gk[i]).toFixed(2)).join('L')}" stroke="#3f9126" stroke-width="2" stroke-dasharray="10 10"/>`;
   svg+=`<path d="${'M'+xs.map((x,i)=>x.toFixed(2)+' '+yA(nw[i]).toFixed(2)).join('L')}" stroke="#2a79e3" stroke-width="2" stroke-dasharray="3 3"/>`;
   svg+=`<path d="${path}" stroke="#1d9169" stroke-width="2" clip-path="url(#hopup)" stroke-linejoin="round"/><path d="${path}" stroke="#e84144" stroke-width="2" clip-path="url(#hopdn)" stroke-linejoin="round"/>`;
   for(const b of sm.be)svg+=`<circle cx="${p2x(b)}" cy="${y0}" r="3" fill="#dbe5f0" stroke="#1a212e" stroke-width="2" paint-order="stroke"/>`;
   svg+=`<g data-xh></g>`}
  svg+=`</g><rect x="0" y="0" width="48" height="12" fill="url(#hopf1)"/><rect x="0" y="${PH-12}" width="48" height="12" fill="url(#hopf2)"/><rect x="${pr}" y="0" width="48" height="12" fill="url(#hopf1)"/><rect x="${pr}" y="${PH-12}" width="48" height="12" fill="url(#hopf2)"/></svg>`;
  let lab='';for(let k=0;k<K;k++){const yc=32*(k+1);lab+=`<div class="ax l" style="right:${W-40}px;top:${yc-6}px">${fd(A.top-k*A.s)}</div><div class="ax" style="left:${W-40}px;top:${yc-6}px">${fd(B.top-k*B.s,dec(B.s))}</div>`}
  /* timeline: centres anchored to the right edge, 64px apart; clipped to [53, W-53] with 12px fades */
  let tl='';for(let i=0;;i++){const xc=W-97-64*i;if(xc<20)break;tl+=`<div class="ax" style="left:${xc}px;top:${PH+10}px;transform:translateX(-50%)">${fd(st.xr-i*st.xs)}</div>`}
  E.ocv.style.height=(PH+32)+'px';
  E.ocv.innerHTML=svg+lab+`<div style="position:absolute;left:53px;top:${PH}px;width:${W-106}px;height:32px;overflow:hidden"><div style="position:absolute;left:-53px;top:-${PH}px">${tl}</div><div class="afade" style="left:0;top:0;width:12px;height:32px;background:linear-gradient(90deg,#1a212e,rgba(26,33,46,0))"></div><div class="afade" style="right:0;top:0;width:12px;height:32px;background:linear-gradient(270deg,#1a212e,rgba(26,33,46,0))"></div></div>`
   +`<div class="hit" data-hit style="left:${pl}px;width:${pr-pl}px;height:${PH}px"></div><div class="tip" data-tip></div>`;
  CH={W,PH,pl,pr,px2p,p2x,yA,yB,A,B};
  if(st.hov!=null)hover(st.hov)}
 function hover(p){const X=E.ocv.querySelector('[data-xh]'),T=E.ocv.querySelector('[data-tip]');if(!X||!CH||!act().length){if(T)T.classList.remove('on');return}
  st.hov=p;const x=CH.p2x(p);if(x<CH.pl||x>CH.pr){X.innerHTML='';T.classList.remove('on');return}
  const e=plExp(p),n=plNow(p),gv=greekPos(p,st.greek),y0=CH.yA(0);
  X.innerHTML=`<line x1="${x}" x2="${x}" y1="0" y2="${CH.PH}" stroke="#55657c"/>`+[[CH.yB(gv),'#3f9126'],[CH.yA(n),'#2a79e3'],[CH.yA(e),e<0?'#e84144':'#1d9169']].map(([y,c])=>`<circle cx="${x}" cy="${y}" r="3" fill="${c}" stroke="#1a212e" stroke-width="2" paint-order="stroke"/>`).join('');
  const T0=Tx(),s=sigX()*Math.sqrt(Math.max(T0,1e-6)),z=(Math.log(p/D.S)-(D.r-sigX()*sigX()/2)*T0)/s,below=N(z);
  const pct=v=>(v*100).toFixed(1).replace('.',',')+'%';
  T.innerHTML=`<div class="r"><span><i style="background:#2a79e3"></i>Текущие ПР/УБ</span><span class="p">${fd(n)}<small>${D.cur}</small></span></div>
   <div class="r"><span><i style="background:#e84144"></i>ПР/УБ по истечении</span><span class="p">${fd(e)}<small>${D.cur}</small></span></div>
   <div class="r"><span><i style="background:#3f9126"></i>${GRU[st.greek]}</span><span class="p" style="font-weight:400">${fd(gv,Math.abs(gv)<.1?3:2)}</span></div>
   <div class="hc"><div class="t9">Цена баз. актива</div><div class="p">${p.toFixed(2)}<small>${D.cur}</small></div></div><hr>
   <div class="it"><button data-a="kp" data-d="-1" aria-label="Предыдущая точка">${I.al}</button><div class="hc"><div class="t9">Вероятность</div><div class="pr"><span>${pct(below)}</span><em>·</em><span>${pct(1-below)}</span></div></div><button data-a="kp" data-d="1" aria-label="Следующая точка">${I.ar}</button></div>`;
  T.style.left=Math.max(CH.pl,Math.min(CH.pr-241,x-120.5))+'px';T.style.top='11px';T.classList.add('on');T.classList.toggle('pin',st.pin)}
 const keyPts=()=>{const s=summary();return [...new Set([D.S,...act().map(l=>l.k),...(s?s.be:[])].map(v=>r2(v)))].sort((a,b)=>a-b)};

 /* ---------- menus ---------- */
 let menuCb=null,menuAnchor=null;
 function closeMenu(){E.menu.classList.remove('on');E.menu.dataset.k='';if(menuAnchor)menuAnchor.classList.remove('open','on');menuAnchor=null;menuCb=null;const t=E.menu.querySelector('.thumb');if(t)t.remove()}
 function openMenu(anchor,key,items,sel,cb,o={}){if(menuAnchor===anchor){closeMenu();return}closeMenu();const k=kf(),sb=S.getBoundingClientRect(),ab=anchor.getBoundingClientRect();
  const x=(ab.left-sb.left)/k,y=(ab.top-sb.top)/k,w=ab.width/k,h=ab.height/k;
  E.menu.className='menu on'+(o.sm?' sm':'');E.menu.dataset.k=key;
  E.ml.innerHTML=(o.head?`<div class="mh">${o.head}</div>`:'')+items.map((t,i)=>`<button class="mi${o.multi?(sel.includes(i)?' ckd':''):(i===sel?' on':'')}" data-mi="${i}">${o.multi?`<span class="ck">${sel.includes(i)?I.ck:''}</span>`:''}${esc(t)}</button>`).join('');
  E.ml.style.maxHeight=(o.mh||328)+'px';const mw=Math.max(o.w||w,o.minw||0);E.menu.style.width=mw+'px';
  let left=o.alignRight?x+w-mw:x-(o.sm?0:1);const mh=Math.min(E.ml.scrollHeight,o.mh||328)+8;let top=y+h+8;if(top+mh>912)top=y-8-mh;
  E.menu.style.left=Math.max(8,Math.min(1504-mw,left))+'px';E.menu.style.top=top+'px';
  menuCb=cb;menuAnchor=anchor;anchor.classList.add(anchor.classList.contains('sel')?'open':'on');
  if(!o.multi&&sel>=0){const it=E.ml.children[sel+(o.head?1:0)];if(it&&E.ml.scrollHeight>E.ml.clientHeight)E.ml.scrollTop=Math.max(0,it.offsetTop-E.ml.clientHeight/2+16)}
  if(E.ml.scrollHeight>E.ml.clientHeight+1)thumb(E.ml)}
 /* overlay scrollbar (as in the chat prototype): hidden at rest, shows on hover/scroll, draggable */
 function thumb(list){const box=list.parentNode;const t=document.createElement('div');t.className='thumb';box.appendChild(t);
  let hide=0,drag=null;const show=()=>{t.classList.add('vis');clearTimeout(hide);if(!drag&&!box.matches(':hover'))hide=setTimeout(()=>t.classList.remove('vis'),900)};
  box.onmouseenter=()=>{clearTimeout(hide);t.classList.add('vis')};box.onmouseleave=()=>{if(!drag)hide=setTimeout(()=>t.classList.remove('vis'),500)};
  t.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();drag={y:e.clientY,s:list.scrollTop};t.setPointerCapture(e.pointerId);t.classList.add('drag')});
  t.addEventListener('pointermove',e=>{if(!drag)return;const h=list.clientHeight,H=list.scrollHeight,th=t.offsetHeight;list.scrollTop=drag.s+(e.clientY-drag.y)/kf()*(H-h)/Math.max(1,h-8-th)});
  const end=()=>{drag=null;t.classList.remove('drag');show()};t.addEventListener('pointerup',end);t.addEventListener('pointercancel',end);
  const upd=()=>{const h=list.clientHeight,H=list.scrollHeight;if(H<=h+1){t.style.display='none';return}t.style.display='';const th=Math.max(32,h*h/H);t.style.height=th+'px';t.style.top=(4+4+(h-8-th)*list.scrollTop/(H-h))+'px'};
  list.onscroll=()=>{upd();show()};upd();if(box.matches(':hover'))t.classList.add('vis')}
 /* horizontal overlay scrollbar of the legs table (Handoff: «таблица скроллится по горизонтали») */
 const HB=document.createElement('div');HB.className='hthumb';E.cc.appendChild(HB);let hbHide=0,hbDrag=null;
 function hbar(){const lw=LW(),nw=NW(),g=geo();if(nw<=lw+1){HB.style.display='none';return}HB.style.display='';const tw=Math.max(40,lw*lw/nw);HB.style.width=tw+'px';HB.style.left=(12+(lw-tw)*st.sx/(nw-lw))+'px';HB.style.top=(g.H-8)+'px'}
 const hbShow=()=>{HB.classList.add('vis');clearTimeout(hbHide);if(!hbDrag&&!E.lf.matches(':hover')&&!HB.matches(':hover'))hbHide=setTimeout(()=>HB.classList.remove('vis'),900)};
 E.lf.addEventListener('mouseenter',()=>{clearTimeout(hbHide);HB.classList.add('vis')});E.lf.addEventListener('mouseleave',()=>{if(!hbDrag)hbHide=setTimeout(()=>HB.classList.remove('vis'),500)});
 HB.addEventListener('pointerdown',e=>{e.preventDefault();hbDrag={x:e.clientX,s:st.sx};HB.setPointerCapture(e.pointerId);HB.classList.add('drag')});
 HB.addEventListener('pointermove',e=>{if(!hbDrag)return;const lw=LW(),nw=NW(),tw=HB.offsetWidth;st.sx=hbDrag.s+(e.clientX-hbDrag.x)/kf()*(nw-lw)/Math.max(1,lw-tw);layout()});
 const hbEnd=()=>{hbDrag=null;HB.classList.remove('drag');hbShow()};HB.addEventListener('pointerup',hbEnd);HB.addEventListener('pointercancel',hbEnd);
 E.lf.addEventListener('wheel',e=>{const lw=LW(),nw=NW();if(nw<=lw)return;e.preventDefault();st.sx+=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)/kf()*.6;layout();hbShow()},{passive:false});

 /* ---------- actions ---------- */
 const custom=()=>{st.strat='Custom'};
 const legOf=el=>st.legs[+el.dataset.i];
 function setStrategy(name){const t=D.strategies[name];st.strat=name;if(!t){render();return}
  st.legs=t.map(([side,qty,type,e,o])=>({side,qty,type,e,k:D.atm+o,px:null}));st.price=null;st.otMan=false;
  /* fit strikes, spot and breakevens into the plot: smallest zoom step that leaves ~25% margin, right tick on the step grid */
  const sm=summary(),ks=st.legs.map(l=>l.k).concat(D.S,...(sm?sm.be:[])),lo=Math.min(...ks),hi=Math.max(...ks),c=(lo+hi)/2;const W=1360-12-LW()-59;
  st.xs=D.chart.steps.find(v=>(W-96)/64*v>=(hi-lo)*1.25&&v>=D.chart.xs)||D.chart.steps[D.chart.steps.length-1];
  st.xr=Math.round((c+((W-97)-(48+(W-96)/2))*st.xs/64)/st.xs)*st.xs;render()}
 const snack=t=>{E.snack.textContent=t;E.snack.classList.add('on');clearTimeout(snack.t);snack.t=setTimeout(()=>E.snack.classList.remove('on'),2600)};
 function click(e){const b=e.target.closest('[data-a],[data-mi]');
  const ae=document.activeElement;if(ae&&ae.matches('input')&&S.contains(ae)&&b&&!b.matches('input,label'))ae.blur();
  if(!e.target.closest('[data-menu]')&&!(b&&b===menuAnchor)&&!(b&&b.dataset.a==='cols'&&E.menu.dataset.k==='cols'))closeMenu();
  if(!e.target.closest('[data-hint],[data-a="net"]'))E.hint.classList.remove('on');
  if(!b)return;
  if(b.dataset.mi!=null){const i=+b.dataset.mi;if(menuCb)menuCb(i,b);return}
  const a=b.dataset.a,i=+b.dataset.i,l=st.legs[i];
  switch(a){
   case 'close':st.open=false;E.md.classList.add('off');$('[data-closed]').classList.add('on');closeMenu();break;
   case 'reopen':if(!st.open){st.open=true;E.md.classList.remove('off');$('[data-closed]').classList.remove('on')}break;
   case 'calc':st.calc=!st.calc;b.classList.toggle('on',st.calc);snack(st.calc?'Калькулятор включён: цены ног можно править вручную':'Калькулятор выключен');break;
   case 'sym':snack('Поиск инструмента доступен в терминале — в прототипе только '+D.sym);break;
   case 'greek':openMenu(b,'greek',GMENU.map(GL),GMENU.indexOf(st.greek),j=>{st.greek=GMENU[j];closeMenu();render()});break;
   case 'strat':{const names=Object.keys(D.strategies);openMenu(b,'strat',names,names.indexOf(st.strat),j=>{closeMenu();setStrategy(names[j])},{mh:328});break}
   case 'acc':openMenu(b,'acc',D.accounts,st.acc,j=>{st.acc=j;closeMenu();render()});break;
   case 'side':openMenu(b,'side',['Buy','Sell'],l.side>0?0:l.side<0?1:-1,j=>{l.side=j?-1:1;l.px=null;custom();closeMenu();render()},{sm:1,minw:96});break;
   case 'type':openMenu(b,'type',['Call','Put'],l.type==='C'?0:l.type==='P'?1:-1,j=>{l.type=j?'P':'C';l.px=null;custom();closeMenu();render()},{sm:1,minw:96});break;
   case 'strike':{const ks=D.strikes;openMenu(b,'strike',ks.map(String),l.k!=null?ks.indexOf(l.k):ks.indexOf(D.atm),j=>{l.k=ks[j];if(l.e==null)l.e=D.defExp;l.px=null;custom();closeMenu();render()},{sm:1,mh:256,minw:96});break}
   case 'ot':openMenu(b,'ot',D.orderTypes,st.ot,j=>{st.ot=j;st.otMan=true;closeMenu();render()},{sm:1});break;
   case 'tif':openMenu(b,'tif',D.tifs,st.tif,j=>{st.tif=j;closeMenu();render()},{sm:1});break;
   case 'cols':{const sel=()=>GREEKS.map((g,j)=>st.cols[g]?j:-1).filter(j=>j>=0);
    const cb=(j)=>{st.cols[GREEKS[j]]^=1;st.lw=null;render();const mi=E.ml.querySelector(`[data-mi="${j}"]`);mi.classList.toggle('ckd',!!st.cols[GREEKS[j]]);mi.querySelector('.ck').innerHTML=st.cols[GREEKS[j]]?I.ck:''};
    if(E.menu.dataset.k==='cols'){closeMenu();buildLeft();layout();break}
    openMenu(b,'cols',GREEKS.map(GL),sel(),cb,{multi:1,w:180,head:'Колонки греков в ногах',sm:1});
    menuAnchor=E.icol.querySelector('[data-a="cols"]');menuAnchor.classList.add('on');break}
   case 'add':if(st.legs.length<4){st.legs.push({side:0,qty:1,type:null,e:null,k:null,px:null});custom();render()}break;
   case 'del':if(st.legs.length>0){st.legs.splice(i,1);custom();st.price=null;render()}break;
   case 'qtys':l.qty=Math.max(1,Math.min(99,l.qty+ +b.dataset.d));custom();st.price=null;render();break;
   case 'exps':l.e=l.e==null?D.defExp:Math.max(0,Math.min(D.exps.length-1,l.e+(+b.dataset.d>0?1:-1)));l.px=null;custom();st.price=null;render();break;
   case 'prices':st.price=Math.max(D.tick,r2(priceVal()+D.tick*b.dataset.d));render();break;
   case 'order':{const a2=act();if(!a2.length){snack('Заполните хотя бы одну ногу');break}snack(`Заявка отправлена: ${st.strat}, ${a2.length} ${a2.length===1?'нога':'ноги'}, ${otName()}${otName()==='Market'?'':' '+fc(priceVal())+' '+D.cur}, ${D.tifs[st.tif]}`);break}
   case 'net':{const r=b.getBoundingClientRect(),sb=S.getBoundingClientRect(),k=kf();E.hint.innerHTML='<span class="t9">Net</span>Итог по стратегии: Bid Cr — кредит при продаже по лучшим ценам, Ask Dr — дебет при покупке, греки — сумма по ногам, PoP — вероятность прибыли.';
    E.hint.style.left=((r.left-sb.left)/k-100)+'px';E.hint.style.top=((r.top-sb.top)/k-104)+'px';E.hint.classList.toggle('on');break}
   case 'kp':{const ks=keyPts(),d=+b.dataset.d,cur=st.hov??D.S;let n=d>0?ks.find(v=>v>cur+.005):[...ks].reverse().find(v=>v<cur-.005);if(n!=null){st.pin=true;hover(n)}break}
  }}
 S.addEventListener('click',click);
 /* inputs */
 S.addEventListener('focusin',e=>{const w=e.target.closest('.inp,.pc');if(w)w.classList.add('foc');if(e.target.matches('input'))e.target.select()});
 S.addEventListener('focusout',e=>{const w=e.target.closest('.inp,.pc');if(w)w.classList.remove('foc');if(e.target.matches('input'))setTimeout(()=>{if(!S.contains(document.activeElement)||!document.activeElement.matches('input'))render()},0)});
 const num=v=>{const n=parseFloat(String(v).replace(/\s/g,'').replace('−','-').replace(',','.'));return isFinite(n)?n:null};
 S.addEventListener('input',e=>{const t=e.target,a=t.dataset.a,l=st.legs[+t.dataset.i];const v=num(t.value);
  if(a==='qty'&&v!=null&&v>=1){l.qty=Math.min(99,Math.round(v));custom();st.price=null}
  else if(a==='lpx'&&v!=null&&v>0){l.px=r2(v);st.price=null}
  else if(a==='price'&&v!=null&&v>0){st.price=r2(v)}
  else return;render()});
 S.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input'))e.target.blur();
  if(e.key==='Escape'){if(E.menu.classList.contains('on')||st.pin||E.hint.classList.contains('on')){closeMenu();E.hint.classList.remove('on');if(st.pin){st.pin=false;st.hov=null;chart()}}else if(window.parent!==window)window.parent.postMessage('hp-esc','*')}
  if(e.target.matches('input')&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();const d=e.key==='ArrowUp'?1:-1,t=e.target,l=st.legs[+t.dataset.i];
   if(t.dataset.a==='qty'){l.qty=Math.max(1,Math.min(99,l.qty+d));st.price=null}else if(t.dataset.a==='price')st.price=Math.max(D.tick,r2(priceVal()+D.tick*d));else if(t.dataset.a==='lpx')l.px=Math.max(.01,r2(lp(l)+.01*d));render();const n=E.lfi.querySelector(`input[data-a="${t.dataset.a}"]${t.dataset.i!=null?`[data-i="${t.dataset.i}"]`:''}`);if(n){n.focus()}}});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!S.contains(e.target)&&window.parent!==window&&!E.menu.classList.contains('on'))window.parent.postMessage('hp-esc','*')});
 E.ml.addEventListener('scroll',()=>{},{passive:true});

 /* chart: hover crosshair + tooltip, click pins it (arrows step through key points), drag pans, wheel zooms */
 const STEPS=D.chart.steps;let pan=null;
 E.ocv.addEventListener('pointermove',e=>{if(!e.target.closest('[data-hit]')&&!pan)return;const k=kf(),r=E.ocv.getBoundingClientRect(),x=(e.clientX-r.left)/k;
  if(pan){const dx=x-pan.x;if(Math.abs(dx)>3)pan.m=1;if(pan.m){st.xr=r2(pan.xr-dx/64*st.xs);st.pin=false;chart();hover(CH.px2p(x))}return}
  if(!st.pin)hover(CH.px2p(x))});
 E.ocv.addEventListener('pointerleave',()=>{if(!st.pin&&!pan){st.hov=null;const X=E.ocv.querySelector('[data-xh]');if(X)X.innerHTML='';const T=E.ocv.querySelector('[data-tip]');if(T)T.classList.remove('on')}});
 E.ocv.addEventListener('pointerdown',e=>{if(!e.target.closest('[data-hit]'))return;const r=E.ocv.getBoundingClientRect();pan={x:(e.clientX-r.left)/kf(),xr:st.xr,m:0};e.target.setPointerCapture(e.pointerId)});
 E.ocv.addEventListener('pointerup',e=>{if(!pan)return;const r=E.ocv.getBoundingClientRect(),x=(e.clientX-r.left)/kf();if(!pan.m){st.pin=!st.pin;hover(CH.px2p(x))}pan=null});
 E.ocv.addEventListener('wheel',e=>{if(!e.target.closest('[data-hit]'))return;e.preventDefault();const r=E.ocv.getBoundingClientRect(),x=(e.clientX-r.left)/kf(),p=CH.px2p(x);
  const i=STEPS.indexOf(st.xs),j=Math.max(0,Math.min(STEPS.length-1,(i<0?STEPS.indexOf(D.chart.xs):i)+(e.deltaY>0?1:-1)));if(STEPS[j]===st.xs)return;st.xs=STEPS[j];st.xr=r2(p+(CH.W-97-x)/64*st.xs);chart();if(!st.pin)hover(CH.px2p(x))},{passive:false});
 E.ocv.addEventListener('dblclick',e=>{if(!e.target.closest('[data-hit]'))return;const n=st.strat;st.pin=false;if(D.strategies[n]){setStrategy(n)}else{st.xs=D.chart.xs;st.xr=D.chart.xr;chart()}});

 let dh=null;
 E.dh.addEventListener('pointerdown',e=>{e.preventDefault();dh={x:e.clientX,w:LW()};E.dh.setPointerCapture(e.pointerId);E.dh.classList.add('on');root.classList.add('drag')});
 E.dh.addEventListener('pointermove',e=>{if(!dh)return;st.lw=Math.max(200,Math.min(lwMax(),dh.w+(e.clientX-dh.x)/kf()));layout();chart()});
 const dhEnd=()=>{dh=null;E.dh.classList.remove('on');root.classList.remove('drag')};E.dh.addEventListener('pointerup',dhEnd);E.dh.addEventListener('pointercancel',dhEnd);
 const EO=t=>{let a=0,b=1,u=t;for(let i=0;i<24;i++){u=(a+b)/2;const x=3*(1-u)*u*u*.58+u*u*u;if(x<t)a=u;else b=u}return 3*(1-u)*u*u+u*u*u};
 function animLw(to,ms=300){const from=LW(),t0=performance.now();const f=now=>{const t=Math.min(1,(now-t0)/ms);st.lw=from+(to-from)*EO(t);layout();chart();if(t<1)requestAnimationFrame(f);else{st.lw=null;layout();chart()}};requestAnimationFrame(f)}
 E.dh.addEventListener('dblclick',()=>animLw(lwDef()));

 render();
 root._t={get CH(){return CH},st,render,layout,chart,hover,setStrategy,summary,plExp,plNow,greekPos,quote,openMenu,animLw,LW,NW,geo,E,keyPts,closeMenu};
}
document.querySelectorAll('.hop').forEach(mount);

const s=Q.get('s');
if(s){document.documentElement.classList.add('hp-test');const R=document.querySelector('.hop'),t=R._t,st=t.st;
 const tipAt=X=>{const k=R.clientWidth/1512,r=t.E.ocv.getBoundingClientRect(),sb=R.firstChild.getBoundingClientRect();t.hover(t.CH.px2p(X-(r.left-sb.left)/k))};
 if(s==='p2'){st.lw=200;t.render()}
 if(s==='p3'){st.lw=784;t.render()}
 if(s==='h3'){for(const g of ['Delta','Gamma','Theta','Vega','Po'])st.cols[g]=0;st.legs.push({side:1,qty:1,type:'C',e:D.defExp,k:140,px:null});t.render();tipAt(1018.5)}
 if(s==='h5'||s==='t1'){t.render();if(s==='h5')t.E.dh.classList.add('on','hv');tipAt(1050)}
 if(s==='h6'){st.forceAdd=true;st.legs.push({side:1,qty:1,type:'C',e:D.defExp,k:140,px:null});t.render();tipAt(1052);const b=t.E.chc.querySelector('[data-a="greek"]');b.click()}
 if(s==='e0'){st.legs.length=0;t.render()}
 if(s==='e1'){st.legs.splice(1);t.render()}
 if(s==='n1'){st.legs.push({side:0,qty:1,type:null,e:null,k:null,px:null});t.render()}
 if(s==='m1'){t.render();R.querySelector('[data-a="strike"][data-i="0"]').click()}
 if(s==='c1'){t.render();R.querySelector('[data-a="cols"]').click()}
 if(s==='x1'){R.querySelector('[data-a="close"]').click()}
}
window.hpDump=()=>{const S=document.querySelector('.hop-s'),SB=S.getBoundingClientRect(),k=SB.width/1512,out=[];
 const w=document.createTreeWalker(S,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const t=n.nodeValue.replace(/\s+/g,' ').trim();if(!t)continue;const el=n.parentElement;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0||el.closest('.menu:not(.on),.tip:not(.on)'))continue;
  const r=document.createRange();r.selectNodeContents(n);const rs=[...r.getClientRects()].filter(a=>a.width>0);if(!rs.length)continue;
  out.push([t.slice(0,40),Math.round((rs[0].left-SB.left)/k*10)/10,Math.round((rs[0].top-SB.top)/k*10)/10,Math.round(rs[0].width/k*10)/10].join('|'))}
 document.querySelectorAll('.hop-s input').forEach(i=>{const r=i.getBoundingClientRect();out.push(['[in]'+i.value,Math.round((r.left-SB.left)/k*10)/10,Math.round((r.top-SB.top)/k*10)/10].join('|'))});
 return out.join('\n')};
})();
