window.HODATA={
 sym:'GOOGL',ex:'NSDQ',cur:'USD',
 S:138.93,               /* last price of the underlying, $ */
 today:[2023,10,18],     /* valuation date = terminal clock */
 r:0.053,                /* US T-bill rate, Oct 2023 */
 mult:100,               /* contract multiplier */
 iv:{base:0.27,skew:-0.15,smile:0.9,term:0.012}, /* σ(K,T)=base+skew·ln(K/S)+smile·ln²(K/S)+term/√(T·12) */
 exps:['27.10.2023','03.11.2023','17.11.2023','15.12.2023','19.01.2024'], /* weekly Fridays + monthly third Fridays */
 defExp:2,               /* 17.11.2023, 30 days */
 atm:139,
 strikes:(()=>{const a=[];for(let k=120;k<=160;k++)a.push(k);return a})(), /* $1 strikes near the money */
 tick:0.05,              /* price stepper */
 chart:{xr:152,xs:3,steps:[0.5,1,2,3,5,10,20]}, /* x axis: right tick value and step ($ per 64px), as in Figma */
 info:[['Last','138,93','101 XNAS'],['Change','2,21 (1,63%)',null,'up'],['Bid','139,02','123 ARCX','up'],['Ask','139,03','1 XNAS','dn'],['Volume','22 398 986'],['Open','136,04']],
 accounts:['Мой основной счёт','ИИС · 2002-1234','Брокерский US · LT-55871'],
 orderTypes:['Limit debit','Limit credit','Market'],
 tifs:['Day','GTC','IOC','FOK'],
 /* strategy presets: [side(+1 buy/-1 sell), qty, type C/P, expiration index, strike offset from ATM 139] */
 strategies:{
  'Custom':null,
  'Long Call':[[1,1,'C',2,1]],
  'Long Put':[[1,1,'P',2,-1]],
  'Bull Call Spread':[[1,1,'C',2,1],[-1,1,'C',2,6]],
  'Bear Put Spread':[[1,1,'P',2,1],[-1,1,'P',2,-4]],
  'Straddle':[[1,1,'C',2,0],[1,1,'P',2,0]],
  'Strangle':[[1,1,'C',2,6],[1,1,'P',2,-4]],
  'Butterfly':[[1,1,'C',2,-4],[-1,2,'C',2,1],[1,1,'C',2,6]],
  'Iron Condor':[[1,1,'P',2,-9],[-1,1,'P',2,-4],[-1,1,'C',2,6],[1,1,'C',2,11]],
  'Calendar Spread':[[-1,1,'C',2,1],[1,1,'C',3,1]]
 },
 /* default «Custom» position: buy 140 call, sell 2×150 calls, buy 145 call (all 17.11.2023) */
 legs:[[1,1,'C',2,140],[-1,2,'C',2,150],[1,1,'C',2,145]]
};
