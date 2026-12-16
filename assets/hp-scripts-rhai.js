window.Rhai=(()=>{
class RErr extends Error{constructor(msg,line,col,len,kind){super(msg);this.line=line;this.col=col;this.len=len||1;this.kind=kind||'syntax'}}
const KW=new Set(['let','const','fn','if','else','while','loop','for','in','return','break','continue','true','false','do','until','switch','import','export','private','this']);
const OPS=['..=','==','!=','<=','>=','&&','||','+=','-=','*=','/=','%=','..','=>','::','+','-','*','/','%','<','>','=','!','(',')','{','}','[',']',',',';','.',':','#','?','&','|','^'];
/* ---------- lexer ---------- */
function lex(src){const T=[];let i=0,line=1,col=1;const n=src.length;
 const adv=k=>{for(let j=0;j<k;j++){if(src[i]==='\n'){line++;col=1}else col++;i++}};
 while(i<n){const c=src[i];
  if(c===' '||c==='\t'||c==='\r'||c==='\n'){adv(1);continue}
  if(c==='/'&&src[i+1]==='/'){while(i<n&&src[i]!=='\n')adv(1);continue}
  if(c==='/'&&src[i+1]==='*'){const l0=line,c0=col;adv(2);while(i<n&&!(src[i]==='*'&&src[i+1]==='/'))adv(1);if(i>=n)throw new RErr('Незакрытый комментарий',l0,c0,2);adv(2);continue}
  const l0=line,c0=col;
  if(/[0-9]/.test(c)){let j=i;while(j<n&&/[0-9_]/.test(src[j]))j++;let isF=false;
   if(src[j]==='.'&&/[0-9]/.test(src[j+1]||'')){isF=true;j++;while(j<n&&/[0-9_]/.test(src[j]))j++}
   if((src[j]==='e'||src[j]==='E')&&/[0-9+-]/.test(src[j+1]||'')){isF=true;j++;if(src[j]==='+'||src[j]==='-')j++;while(j<n&&/[0-9]/.test(src[j]))j++}
   const s=src.slice(i,j);T.push({t:'num',v:parseFloat(s.replace(/_/g,'')),f:isF,line:l0,col:c0,len:j-i});adv(j-i);continue}
  if(/[A-Za-z_]/.test(c)){let j=i;while(j<n&&/[A-Za-z0-9_]/.test(src[j]))j++;const s=src.slice(i,j);T.push({t:KW.has(s)?'kw':'id',v:s,line:l0,col:c0,len:j-i});adv(j-i);continue}
  if(c==='"'||c==='`'){const q=c;let j=i+1,s='';while(j<n&&src[j]!==q){if(src[j]==='\n'&&q==='"')break;if(src[j]==='\\'&&j+1<n){const e=src[j+1];s+=e==='n'?'\n':e==='t'?'\t':e;j+=2;continue}s+=src[j];j++}
   if(j>=n||src[j]!==q)throw new RErr('Незакрытая строка',l0,c0,Math.max(1,j-i));T.push({t:'str',v:s,line:l0,col:c0,len:j-i+1});adv(j-i+1);continue}
  if(c==="'"){let j=i+1;while(j<n&&src[j]!=="'"&&src[j]!=='\n')j++;if(src[j]!=="'")throw new RErr('Незакрытый символьный литерал',l0,c0,1);T.push({t:'str',v:src.slice(i+1,j),line:l0,col:c0,len:j-i+1});adv(j-i+1);continue}
  const op=OPS.find(o=>src.startsWith(o,i));if(op){T.push({t:'op',v:op,line:l0,col:c0,len:op.length});adv(op.length);continue}
  throw new RErr(`Недопустимый символ «${c}»`,l0,c0,1)}
 T.push({t:'eof',v:'',line,col,len:1});return T}
/* ---------- parser ---------- */
function parse(src){const T=lex(src);let p=0;
 const pk=(o=0)=>T[p+o],nx=()=>T[p++];
 const is=(t,v)=>{const k=T[p];return k.t===t&&(v===undefined||k.v===v)};
 const isOp=v=>is('op',v);
 const desc=k=>k.t==='eof'?'конец скрипта':k.t==='str'?'строка':k.t==='num'?'число':`«${k.v}»`;
 const fail=(msg,k=T[p])=>{throw new RErr(msg,k.line,k.col,k.len)};
 const prevEnd=()=>{const k=T[p-1]||T[p];return {line:k.line,col:k.col+k.len,len:1}};
 const expOp=v=>{if(!isOp(v))fail(`Ожидается «${v}», найдено ${desc(T[p])}`);return nx()};
 const pos=k=>({line:k.line,col:k.col,len:k.len});
 function block(){const o=expOp('{');const body=[];
  while(!isOp('}')){if(is('eof'))fail('Ожидается «}» — блок не закрыт',o);body.push(stmtSep(true))}nx();return {k:'block',body,...pos(o)}}
 function endsWithBlock(s){return ['if','while','loop','for','fn','block'].includes(s.k)||(s.k==='expr'&&['if','block'].includes(s.e.k))}
 function stmtSep(inBlock){const s=stmt();
  if(isOp(';')){while(isOp(';'))nx();return s}
  if(endsWithBlock(s))return s;
  if(inBlock?isOp('}'):is('eof'))return s;
  const e=prevEnd();throw new RErr(`Ожидается «;» в конце инструкции, найдено ${desc(T[p])}`,e.line,e.col,1)}
 function stmt(){const k=pk();
  if(k.t==='kw'){
   if(k.v==='let'||k.v==='const'){nx();const id=nx();if(id.t!=='id')fail('Ожидается имя переменной',id);let init=null;if(isOp('=')){nx();init=expr()}return {k:'let',name:id.v,init,cst:k.v==='const',...pos(id)}}
   if(k.v==='fn'){nx();const id=nx();if(id.t!=='id')fail('Ожидается имя функции',id);expOp('(');const ps=[];while(!isOp(')')){const a=nx();if(a.t!=='id')fail('Ожидается имя параметра',a);ps.push(a.v);if(!isOp(')'))expOp(',')}nx();return {k:'fn',name:id.v,ps,body:block(),...pos(id)}}
   if(k.v==='while'){nx();const c=expr();return {k:'while',c,body:block(),...pos(k)}}
   if(k.v==='loop'){nx();return {k:'loop',body:block(),...pos(k)}}
   if(k.v==='for'){nx();const id=nx();if(id.t!=='id')fail('Ожидается имя переменной цикла',id);let id2=null;if(isOp(',')){nx();id2=nx()}if(!is('kw','in'))fail('Ожидается «in»');nx();const it=expr();return {k:'for',name:id.v,name2:id2&&id2.v,it,body:block(),...pos(k)}}
   if(k.v==='return'){nx();const e=(isOp(';')||isOp('}')||is('eof'))?null:expr();return {k:'ret',e,...pos(k)}}
   if(k.v==='break'){nx();return {k:'brk',...pos(k)}}
   if(k.v==='continue'){nx();return {k:'cnt',...pos(k)}}
   if(['import','export','switch','do','until','private','this'].includes(k.v))fail(`Конструкция «${k.v}» не поддерживается в индикаторах`,k)}
  const e=expr();
  if(isOp('=')||isOp('+=')||isOp('-=')||isOp('*=')||isOp('/=')||isOp('%=')){const o=nx();if(!['var','idx','prop'].includes(e.k))fail('Слева от «'+o.v+'» должна быть переменная',o);const v=expr();return {k:'asg',t:e,op:o.v,v,...pos(o)}}
  return {k:'expr',e,...pos(k)}}
 const BIN=[['||'],['&&'],['|'],['^'],['&'],['==','!='],['<','>','<=','>='],['..','..='],['+','-'],['*','/','%']];
 function expr(){return bin(0)}
 function bin(l){if(l>=BIN.length)return unary();let a=bin(l+1);while(is('op')&&BIN[l].includes(pk().v)){const o=nx();const b=bin(l+1);a={k:'bin',op:o.v,a,b,...pos(o)}}return a}
 function unary(){if(isOp('-')||isOp('!')||isOp('+')){const o=nx();return {k:'un',op:o.v,a:unary(),...pos(o)}}return post()}
 function post(){let e=prim();
  for(;;){if(isOp('(')&&e.k==='var'){nx();const args=argl(')');e={k:'call',name:e.name,args,line:e.line,col:e.col,len:e.len};continue}
   if(isOp('[')){const o=nx();const i=expr();expOp(']');e={k:'idx',a:e,i,...pos(o)};continue}
   if(isOp('.')){nx();const id=nx();if(id.t!=='id')fail('Ожидается имя метода',id);if(isOp('(')){nx();const args=argl(')');e={k:'call',name:id.v,args:[e,...args],method:true,...pos(id)}}else e={k:'prop',a:e,name:id.v,...pos(id)};continue}
   break}return e}
 function argl(end){const a=[];while(!isOp(end)){if(is('eof'))fail(`Ожидается «${end}»`);a.push(expr());if(!isOp(end)){if(!isOp(','))fail(`Ожидается «,» или «${end}», найдено ${desc(T[p])}`);nx()}}nx();return a}
 function prim(){const k=pk();
  if(k.t==='num'){nx();return {k:'lit',v:k.v,...pos(k)}}
  if(k.t==='str'){nx();return {k:'lit',v:k.v,...pos(k)}}
  if(k.t==='kw'&&(k.v==='true'||k.v==='false')){nx();return {k:'lit',v:k.v==='true',...pos(k)}}
  if(k.t==='kw'&&k.v==='if'){nx();const c=expr();const th=block();let el=null;if(is('kw','else')){nx();el=is('kw','if')?{k:'block',body:[{k:'expr',e:prim()}]}:block()}return {k:'if',c,th,el,...pos(k)}}
  if(k.t==='id'){nx();return {k:'var',name:k.v,...pos(k)}}
  if(isOp('(')){nx();const e=expr();expOp(')');return e}
  if(isOp('[')){const o=nx();return {k:'arr',items:argl(']'),...pos(o)}}
  if(isOp('#')){const o=nx();expOp('{');const props=[];while(!isOp('}')){const key=nx();if(key.t!=='id'&&key.t!=='str')fail('Ожидается имя свойства',key);expOp(':');props.push([key.v,expr()]);if(!isOp('}'))expOp(',')}nx();return {k:'map',props,...pos(o)}}
  if(isOp('{'))return block();
  if(k.t==='eof')fail('Неожиданный конец скрипта — ожидается выражение');
  fail(`Ожидается выражение, найдено ${desc(k)}`)}
 const body=[];while(!is('eof'))body.push(stmtSep(false));return {k:'prog',body}}

/* ---------- runtime ---------- */
class Ser{constructor(a){this.a=a}}                       /* series = Float64Array, NaN = no value */
const isS=v=>v instanceof Ser;
const tname=v=>v===undefined||v===null?'()':isS(v)?'series':Array.isArray(v)?'array':typeof v==='number'?(Number.isInteger(v)?'i64':'f64'):typeof v==='boolean'?'bool':typeof v==='string'?'string':typeof v==='object'?'map':typeof v;
const BRK={},CNT={};class Ret{constructor(v){this.v=v}}
function run(src,data,params,opt={}){
 const ast=parse(src);const N=data.close.length;
 const out={name:null,overlay:false,inputs:[],plots:[],hlines:[],signals:[],error:null};
 let ops=0;const LIM=opt.limit||3e6;let node=null;
 const rerr=(msg,nd=node)=>{throw new RErr(msg,nd?nd.line:1,nd?nd.col:1,nd?nd.len:1,'runtime')};
 const num=(v,what)=>{if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;rerr(`${what||'Аргумент'}: ожидается число, получено ${tname(v)}`)};
 const ser=v=>{if(isS(v))return v.a;if(typeof v==='number'||typeof v==='boolean'){const a=new Float64Array(N);a.fill(+v);return a}if(Array.isArray(v)&&v.every(x=>typeof x==='number')){const a=new Float64Array(N).fill(NaN);for(let i=0;i<Math.min(N,v.length);i++)a[N-v.length+i]=v[i];return a}rerr(`Ожидается series или число, получено ${tname(v)}`)};
 const S=a=>new Ser(a);
 const ew=(x,y,f)=>{const a=ser(x),b=ser(y),r=new Float64Array(N);for(let i=0;i<N;i++)r[i]=f(a[i],b[i]);return S(r)};
 const per=(v,nm)=>{const n=Math.round(num(v,nm));if(n<1)rerr(`${nm}: период должен быть не меньше 1`);if(n>N)rerr(`${nm}: период ${n} больше числа свечей (${N})`);return n};
 const env0=new Map();
 const sv=k=>S(Float64Array.from(data[k]));
 for(const k of ['open','high','low','close','volume'])env0.set(k,{v:sv(k),c:true});
 env0.set('hl2',{v:S(Float64Array.from(data.high,(h,i)=>(h+data.low[i])/2)),c:true});
 env0.set('hlc3',{v:S(Float64Array.from(data.high,(h,i)=>(h+data.low[i]+data.close[i])/3)),c:true});
 env0.set('bar_count',{v:N,c:true});env0.set('PI',{v:Math.PI,c:true});
 const fns=new Map();let inIdx=0;
 /* rolling helpers */
 const roll=(src,n,f)=>{const a=ser(src),r=new Float64Array(N).fill(NaN);for(let i=n-1;i<N;i++){let ok=true;for(let j=i-n+1;j<=i;j++)if(isNaN(a[j])){ok=false;break}if(ok)r[i]=f(a,i-n+1,i)}return S(r)};
 const smaA=(a,n)=>{const r=new Float64Array(N).fill(NaN);let s=0,c=0;for(let i=0;i<N;i++){if(isNaN(a[i])){s=0;c=0;continue}s+=a[i];c++;if(c>n){s-=a[i-n];c=n}if(c===n)r[i]=s/n}return r};
 const emaA=(a,n,al)=>{const r=new Float64Array(N).fill(NaN);const k=al||2/(n+1);let prev=NaN,cnt=0,acc=0;for(let i=0;i<N;i++){const x=a[i];if(isNaN(x)){continue}if(isNaN(prev)){acc+=x;cnt++;if(cnt===n){prev=acc/n;r[i]=prev}}else{prev=prev+k*(x-prev);r[i]=prev}}return r};
 const B={
  indicator:(nm,ov)=>{if(typeof nm!=='string')rerr('indicator(): первый аргумент — название в кавычках');out.name=nm;out.overlay=ov===undefined?false:!!ov},
  input:(def,label,mn,mx)=>{const d=num(def,'input()');const i=inIdx++;const isInt=Number.isInteger(d)&&!(node&&node.args&&node.args[0].k==='lit'&&String(src.split('\n')[node.args[0].line-1]||'').slice(node.args[0].col-1,node.args[0].col-1+node.args[0].len).includes('.'));
   const v=params&&params[i]!=null?params[i]:d;out.inputs.push({label:label==null?'Параметр '+(i+1):String(label),def:d,val:v,int:isInt,min:mn==null?null:num(mn),max:mx==null?null:num(mx)});return v},
  plot:(s,t,c)=>{out.plots.push({type:'line',data:ser(s),title:t==null?null:String(t),color:c||null})},
  histogram:(s,t,c)=>{out.plots.push({type:'hist',data:ser(s),title:t==null?null:String(t),color:c||null})},
  hline:(v,t,c)=>{out.hlines.push({v:num(v,'hline()'),title:t==null?null:String(t),color:c||null})},
  signal:(cond,kind,t)=>{const a=ser(cond);const k=String(kind||'buy');if(k!=='buy'&&k!=='sell')rerr('signal(): тип должен быть "buy" или "sell"');out.signals.push({data:a,kind:k,title:t||null})},
  print:()=>{},
  sma:(s,n)=>S(smaA(ser(s),per(n,'sma()'))),
  ema:(s,n)=>S(emaA(ser(s),per(n,'ema()'))),
  rma:(s,n)=>{const p=per(n,'rma()');return S(emaA(ser(s),p,1/p))},
  wma:(s,n)=>{const p=per(n,'wma()'),d=p*(p+1)/2;return roll(s,p,(a,i0,i1)=>{let x=0;for(let j=i0;j<=i1;j++)x+=a[j]*(j-i0+1);return x/d})},
  stdev:(s,n)=>{const p=per(n,'stdev()');return roll(s,p,(a,i0,i1)=>{let m=0;for(let j=i0;j<=i1;j++)m+=a[j];m/=p;let v=0;for(let j=i0;j<=i1;j++)v+=(a[j]-m)**2;return Math.sqrt(v/p)})},
  highest:(s,n)=>{const p=per(n,'highest()');return roll(s,p,(a,i0,i1)=>{let m=-Infinity;for(let j=i0;j<=i1;j++)m=Math.max(m,a[j]);return m})},
  lowest:(s,n)=>{const p=per(n,'lowest()');return roll(s,p,(a,i0,i1)=>{let m=Infinity;for(let j=i0;j<=i1;j++)m=Math.min(m,a[j]);return m})},
  sum:(s,n)=>{const p=per(n,'sum()');return roll(s,p,(a,i0,i1)=>{let m=0;for(let j=i0;j<=i1;j++)m+=a[j];return m})},
  lag:(s,n)=>{const k=n==null?1:Math.round(num(n)),a=ser(s),r=new Float64Array(N).fill(NaN);for(let i=Math.max(0,k);i<N;i++)r[i]=a[i-k];return S(r)},
  change:(s,n)=>{const k=n==null?1:per(n,'change()'),a=ser(s),r=new Float64Array(N).fill(NaN);for(let i=k;i<N;i++)r[i]=a[i]-a[i-k];return S(r)},
  roc:(s,n)=>{const k=per(n,'roc()'),a=ser(s),r=new Float64Array(N).fill(NaN);for(let i=k;i<N;i++)r[i]=(a[i]/a[i-k]-1)*100;return S(r)},
  rsi:(s,n)=>{const p=per(n,'rsi()'),a=ser(s),up=new Float64Array(N).fill(NaN),dn=new Float64Array(N).fill(NaN);for(let i=1;i<N;i++){const d=a[i]-a[i-1];up[i]=Math.max(d,0);dn[i]=Math.max(-d,0)}const u=emaA(up,p,1/p),d=emaA(dn,p,1/p),r=new Float64Array(N);for(let i=0;i<N;i++)r[i]=d[i]===0?100:100-100/(1+u[i]/d[i]);return S(r)},
  tr:()=>{const r=new Float64Array(N);for(let i=0;i<N;i++)r[i]=i?Math.max(data.high[i]-data.low[i],Math.abs(data.high[i]-data.close[i-1]),Math.abs(data.low[i]-data.close[i-1])):data.high[i]-data.low[i];return S(r)},
  atr:n=>{const p=per(n,'atr()');return S(emaA(B.tr().a,p,1/p))},
  crossover:(x,y)=>{const a=ser(x),b=ser(y),r=new Float64Array(N);for(let i=1;i<N;i++)r[i]=a[i]>b[i]&&a[i-1]<=b[i-1]?1:0;return S(r)},
  crossunder:(x,y)=>{const a=ser(x),b=ser(y),r=new Float64Array(N);for(let i=1;i<N;i++)r[i]=a[i]<b[i]&&a[i-1]>=b[i-1]?1:0;return S(r)},
  nz:(s,v)=>{const d=v==null?0:num(v);if(!isS(s))return typeof s==='number'&&isNaN(s)?d:s;return S(s.a.map(x=>isNaN(x)?d:x))},
  na:x=>isS(x)?S(x.a.map(v=>isNaN(v)?1:0)):typeof x==='number'&&isNaN(x),
  series:v=>{const a=new Float64Array(N);a.fill(v==null?NaN:num(v));return S(a)},
  len:x=>isS(x)?N:Array.isArray(x)||typeof x==='string'?x.length:rerr(`len(): ожидается массив, строка или series, получено ${tname(x)}`),
  push:(arr,v)=>{if(!Array.isArray(arr))rerr('push(): ожидается массив');arr.push(v)},
  pop:arr=>{if(!Array.isArray(arr))rerr('pop(): ожидается массив');return arr.pop()},
  to_float:x=>num(x),to_int:x=>Math.trunc(num(x)),to_string:x=>String(x),
 };
 const M1=f=>v=>isS(v)?S(v.a.map(f)):f(num(v));
 Object.assign(B,{abs:M1(Math.abs),sqrt:M1(Math.sqrt),log:M1(Math.log),ln:M1(Math.log),exp:M1(Math.exp),round:M1(Math.round),floor:M1(Math.floor),ceil:M1(Math.ceil),sign:M1(Math.sign),
  pow:(x,y)=>isS(x)||isS(y)?ew(x,y,Math.pow):Math.pow(num(x),num(y)),
  max:(x,y)=>isS(x)||isS(y)?ew(x,y,(a,b)=>isNaN(a)||isNaN(b)?NaN:Math.max(a,b)):Math.max(num(x),num(y)),
  min:(x,y)=>isS(x)||isS(y)?ew(x,y,(a,b)=>isNaN(a)||isNaN(b)?NaN:Math.min(a,b)):Math.min(num(x),num(y))});
 const ARITY={indicator:[1,2],input:[2,4],plot:[1,3],histogram:[1,3],hline:[1,3],signal:[2,3],sma:[2,2],ema:[2,2],rma:[2,2],wma:[2,2],stdev:[2,2],highest:[2,2],lowest:[2,2],sum:[2,2],lag:[1,2],change:[1,2],roc:[2,2],rsi:[2,2],tr:[0,0],atr:[1,1],crossover:[2,2],crossunder:[2,2],nz:[1,2],na:[1,1],series:[0,1],len:[1,1],push:[2,2],pop:[1,1],abs:[1,1],sqrt:[1,1],log:[1,1],ln:[1,1],exp:[1,1],round:[1,1],floor:[1,1],ceil:[1,1],sign:[1,1],pow:[2,2],max:[2,2],min:[2,2],print:[0,9],to_float:[1,1],to_int:[1,1],to_string:[1,1]};
 /* scopes */
 const look=(sc,nm)=>{for(let s=sc;s;s=s.up)if(s.m.has(nm))return s.m.get(nm);if(env0.has(nm))return env0.get(nm);return null};
 const scope=up=>({m:new Map(),up});
 const truth=v=>{if(typeof v==='boolean')return v;if(typeof v==='number')return v!==0;if(isS(v))rerr('Условие должно быть bool, а не series — используйте индекс, например cond[i]');rerr(`Условие должно быть bool, получено ${tname(v)}`)};
 function bin(op,a,b){
  if(op==='&&'||op==='||')return null;
  if(op==='..'||op==='..='){const x=Math.round(num(a)),y=Math.round(num(b))+(op==='..='?1:0);return {range:[x,y]}}
  if(isS(a)||isS(b)){const F={'+':(x,y)=>x+y,'-':(x,y)=>x-y,'*':(x,y)=>x*y,'/':(x,y)=>y===0?NaN:x/y,'%':(x,y)=>x%y,'<':(x,y)=>isNaN(x)||isNaN(y)?NaN:+(x<y),'>':(x,y)=>isNaN(x)||isNaN(y)?NaN:+(x>y),'<=':(x,y)=>+(x<=y),'>=':(x,y)=>+(x>=y),'==':(x,y)=>+(x===y),'!=':(x,y)=>+(x!==y),'&':(x,y)=>+(!!x&&!!y),'|':(x,y)=>+(!!x||!!y)}[op];
   if(!F)rerr(`Оператор «${op}» не применим к series`);if(typeof a==='string'||typeof b==='string')rerr(`Нельзя применить «${op}» к string и series`);return ew(a,b,F)}
  if(op==='+'&&(typeof a==='string'||typeof b==='string'))return String(a)+String(b);
  if(op==='+'&&Array.isArray(a)&&Array.isArray(b))return a.concat(b);
  if(op==='=='||op==='!='){const e=a===b||(typeof a==='number'&&typeof b==='number'&&a===b);return op==='=='?e:!e}
  if(typeof a!=='number'||typeof b!=='number'){if(typeof a==='boolean'&&typeof b==='boolean'&&(op==='&'||op==='|'||op==='^'))return op==='&'?a&&b:op==='|'?a||b:a!==b;rerr(`Оператор «${op}» не определён для ${tname(a)} и ${tname(b)}`)}
  switch(op){case '+':return a+b;case '-':return a-b;case '*':return a*b;case '/':if(b===0&&Number.isInteger(a)&&Number.isInteger(b))rerr('Деление на ноль');return Number.isInteger(a)&&Number.isInteger(b)?Math.trunc(a/b):a/b;case '%':return a%b;
   case '<':return a<b;case '>':return a>b;case '<=':return a<=b;case '>=':return a>=b;case '&':return a&b;case '|':return a|b;case '^':return a^b}
  rerr(`Неизвестный оператор «${op}»`)}
 function idxGet(a,i){if(isS(a)){let k=Math.round(num(i,'Индекс'));if(k<0)k+=N;if(k<0||k>=N)rerr(`Индекс ${num(i)} вне диапазона 0..${N-1}`);return a.a[k]}
  if(Array.isArray(a)||typeof a==='string'){let k=Math.round(num(i,'Индекс'));if(k<0)k+=a.length;if(k<0||k>=a.length)rerr(`Индекс ${num(i)} вне диапазона 0..${a.length-1}`);return a[k]}
  if(a&&typeof a==='object'&&typeof i==='string')return a[i];rerr(`Индексирование не поддерживается для ${tname(a)}`)}
 function ev(e,sc){ops++;if(ops>LIM){node=e;rerr('Превышен лимит операций — проверьте условие выхода из цикла')}
  switch(e.k){
   case 'lit':return e.v;
   case 'var':{const r=look(sc,e.name);if(!r){node=e;rerr(`Переменная «${e.name}» не найдена`)}return r.v}
   case 'arr':return e.items.map(x=>ev(x,sc));
   case 'map':{const o={};for(const [k,v] of e.props)o[k]=ev(v,sc);return o}
   case 'un':{const v=ev(e.a,sc);node=e;if(e.op==='-')return isS(v)?S(v.a.map(x=>-x)):-num(v);if(e.op==='+')return v;if(isS(v))return S(v.a.map(x=>isNaN(x)?NaN:+!x));if(typeof v!=='boolean')rerr(`Оператор «!» ожидает bool, получено ${tname(v)}`);return !v}
   case 'bin':{if(e.op==='&&'||e.op==='||'){const a=ev(e.a,sc);if(isS(a)){const b=ev(e.b,sc);node=e;return ew(a,b,e.op==='&&'?(x,y)=>+(!!x&&!!y):(x,y)=>+(!!x||!!y))}node=e;const t=truth(a);if(e.op==='&&'?!t:t)return t;const b=ev(e.b,sc);node=e;return truth(b)}
    const a=ev(e.a,sc),b=ev(e.b,sc);node=e;return bin(e.op,a,b)}
   case 'idx':{const a=ev(e.a,sc),i=ev(e.i,sc);node=e;return idxGet(a,i)}
   case 'prop':{const a=ev(e.a,sc);node=e;if(e.name==='len'&&(Array.isArray(a)||isS(a)))return isS(a)?N:a.length;if(a&&typeof a==='object'&&!isS(a)&&!Array.isArray(a)&&e.name in a)return a[e.name];rerr(`Свойство «${e.name}» не найдено у ${tname(a)}`)}
   case 'if':{if(truth(ev(e.c,sc)))return ev(e.th,sc);return e.el?ev(e.el,sc):undefined}
   case 'block':{const s=scope(sc);let v;for(const st of e.body)v=exec(st,s);return v}
   case 'call':return call(e,sc)}
  node=e;rerr('Неподдерживаемое выражение')}
 function call(e,sc){const nm=e.name;
  if(fns.has(nm)){const f=fns.get(nm);const args=e.args.map(a=>ev(a,sc));node=e;if(args.length!==f.ps.length)rerr(`Функция «${nm}» ожидает ${f.ps.length} арг., передано ${args.length}`);
   const s={m:new Map(),up:null};f.ps.forEach((p,i)=>s.m.set(p,{v:args[i]}));try{let v;for(const st of f.body.body)v=exec(st,s);return v}catch(x){if(x instanceof Ret)return x.v;throw x}}
  const f=B[nm];if(!f){node=e;const near=Object.keys(B).find(k=>k.toLowerCase()===nm.toLowerCase());rerr(`Функция «${nm}» не найдена`+(near?` — возможно, «${near}»?`:''))}
  const args=e.args.map(a=>ev(a,sc));node=e;const ar=ARITY[nm];
  if(ar&&(args.length<ar[0]||args.length>ar[1]))rerr(`Функция «${nm}» ожидает ${ar[0]===ar[1]?ar[0]:ar[0]+'–'+ar[1]} арг., передано ${args.length}`);
  return f(...args)}
 function assign(t,v,sc){if(t.k==='var'){const r=look(sc,t.name);if(!r){node=t;rerr(`Переменная «${t.name}» не найдена — объявите её через let`)}if(r.c){node=t;rerr(`Нельзя изменить константу «${t.name}»`)}r.v=v;return}
  if(t.k==='idx'){const a=ev(t.a,sc),i=ev(t.i,sc);node=t;if(isS(a)){let k=Math.round(num(i));if(k<0)k+=N;if(k<0||k>=N)rerr(`Индекс ${k} вне диапазона 0..${N-1}`);a.a[k]=num(v,'Значение');return}
   if(Array.isArray(a)){let k=Math.round(num(i));if(k<0)k+=a.length;if(k<0||k>=a.length)rerr(`Индекс ${k} вне диапазона`);a[k]=v;return}if(a&&typeof a==='object'){a[i]=v;return}rerr('Присваивание по индексу не поддерживается')}
  if(t.k==='prop'){const a=ev(t.a,sc);a[t.name]=v}}
 function exec(s,sc){node=s;switch(s.k){
  case 'let':{if(sc.m.has(s.name)&&sc.m.get(s.name).c)rerr(`Константа «${s.name}» уже объявлена`);let v=s.init?ev(s.init,sc):undefined;if(isS(v))v=S(Float64Array.from(v.a));sc.m.set(s.name,{v,c:s.cst});return}
  case 'fn':fns.set(s.name,s);return;
  case 'asg':{let v=ev(s.v,sc);if(s.op!=='='){const cur=ev(s.t,sc);node=s;v=bin(s.op[0],cur,v)}node=s;assign(s.t,v,sc);return}
  case 'expr':return ev(s.e,sc);
  case 'while':while(truth(ev(s.c,sc))){try{ev(s.body,sc)}catch(x){if(x===BRK)break;if(x===CNT)continue;throw x}}return;
  case 'loop':for(;;){try{ev(s.body,sc)}catch(x){if(x===BRK)break;if(x===CNT)continue;throw x}}return;
  case 'for':{const it=ev(s.it,sc);node=s;let seq;if(it&&it.range){const [a,b]=it.range;seq={len:Math.max(0,b-a),get:i=>a+i}}else if(Array.isArray(it))seq={len:it.length,get:i=>it[i]};else if(isS(it))seq={len:N,get:i=>it.a[i]};else if(typeof it==='string')seq={len:it.length,get:i=>it[i]};else rerr(`Нельзя перебрать ${tname(it)} в цикле for`);
   for(let i=0;i<seq.len;i++){const s2=scope(sc);s2.m.set(s.name,{v:seq.get(i)});if(s.name2)s2.m.set(s.name2,{v:i});try{for(const st of s.body.body)exec(st,s2)}catch(x){if(x===BRK)break;if(x===CNT)continue;throw x}}return}
  case 'ret':throw new Ret(s.e?ev(s.e,sc):undefined);
  case 'brk':throw BRK;case 'cnt':throw CNT}}
 const top=scope(null);
 for(const st of ast.body)if(st.k==='fn')fns.set(st.name,st);
 try{for(const st of ast.body)exec(st,top)}
 catch(x){if(x instanceof Ret)return out;if(x===BRK||x===CNT){throw new RErr('break/continue вне цикла',node.line,node.col,node.len,'runtime')}if(x instanceof RErr)throw x;throw new RErr('Внутренняя ошибка: '+x.message,node?node.line:1,node?node.col:1,1,'runtime')}
 if(!out.plots.length&&!out.hlines.length&&!out.signals.length)throw new RErr('Скрипт ничего не выводит на график — добавьте plot()',ast.body.length?ast.body[ast.body.length-1].line:1,1,1,'runtime');
 return out}
/* syntax-only check (for live diagnostics while typing) */
function check(src){try{parse(src);return null}catch(e){if(e instanceof RErr)return e;return new RErr(e.message,1,1,1)}}
/* tokeniser for syntax highlighting: never throws; returns [{s,c}] per line */
const FN=new Set(['indicator','input','plot','histogram','hline','signal','sma','ema','rma','wma','stdev','highest','lowest','sum','lag','change','roc','rsi','tr','atr','crossover','crossunder','nz','na','series','len','push','pop','abs','sqrt','log','ln','exp','round','floor','ceil','sign','pow','max','min','print','to_float','to_int','to_string']);
function highlight(src){const out=[];let i=0;const n=src.length;let cur=[];const push=(s,c)=>{const parts=s.split('\n');parts.forEach((p,k)=>{if(k){out.push(cur);cur=[]}if(p)cur.push({s:p,c})})};
 while(i<n){const c=src[i];
  if(c==='/'&&src[i+1]==='/'){let j=i;while(j<n&&src[j]!=='\n')j++;push(src.slice(i,j),'cm');i=j;continue}
  if(c==='/'&&src[i+1]==='*'){let j=src.indexOf('*/',i+2);j=j<0?n:j+2;push(src.slice(i,j),'cm');i=j;continue}
  if(c==='"'||c==='`'||c==="'"){let j=i+1;while(j<n&&src[j]!==c&&!(src[j]==='\n'&&c!=='`')){if(src[j]==='\\')j++;j++}if(src[j]===c)j++;push(src.slice(i,j),'st');i=j;continue}
  if(/[0-9]/.test(c)){let j=i;while(j<n&&/[0-9_.eE]/.test(src[j])){if(src[j]==='.'&&src[j+1]==='.')break;j++}push(src.slice(i,j),'nu');i=j;continue}
  if(/[A-Za-z_]/.test(c)){let j=i;while(j<n&&/[A-Za-z0-9_]/.test(src[j]))j++;const w=src.slice(i,j);let k=j;while(src[k]===' ')k++;
   push(w,KW.has(w)&&w!=='true'&&w!=='false'?'kw':(w==='true'||w==='false')?'nu':(src[k]==='('?'fn':'va'));i=j;continue}
  if(c===' '){let j=i;while(src[j]===' ')j++;push(src.slice(i,j),'kw');i=j;continue}   /* Figma colours spaces like the keyword run */
  push(c,'pu');i++}
 out.push(cur);return out}
return {run,check,highlight,parse,RErr,FN}})();
