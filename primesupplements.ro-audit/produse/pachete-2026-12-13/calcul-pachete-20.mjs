// P=preț azi, X=preț Crăciun, c=cost model (product_costs), cmax=cel mai scump lot Oblio (dacă e cunoscut), v=TVA
const D={
 W2:{n:'Prime Whey 2 kg',P:390,X:390,c:196.94,cmax:217.85,v:.21},
 W1:{n:'Prime Whey 1 kg',P:215,X:215,c:106.14,cmax:116.13,v:.21},
 ISO:{n:'Pure Isolate 2 kg',P:510,X:510,c:292.48,v:.11,v2:.21},
 CRM:{n:'Creatină micronizată 300 g',P:69,X:55,c:24.17,cmax:25.48,v:.21},
 CRP:{n:'Creatină Creapure 300 g',P:115,X:92,c:46.49,v:.21},
 RTG:{n:'Creatină Ready To Go cutie 25',P:110,X:88,c:26.74,v:.21},
 EAA:{n:'EAA 500 g',P:175,X:140,c:42.78,v:.21},
 GLU:{n:'L-glutamină Kyowa 500 g',P:165,X:132,c:61.22,v:.21},
 NOS:{n:'Nitrox No-Stim',P:205,X:170,c:87.56,cmax:94.80,v:.21},
 GLY:{n:'Glycerol Max Pump',P:85,X:68,c:28.87,v:.21},
 CLB:{n:'Cluster Bomb 1 kg',P:220,X:176,c:89.39,v:.21},
 EPS:{n:'Energy Pump Shot 20 fiole',P:170,X:136,c:50.33,v:.21},
 POT:{n:'Potassium Complex',P:67,X:54,c:21.99,v:.21},
 EMP:{n:'Emperor Mass 3 kg',P:390,X:390,c:214.41,v:.11},
 CR65:{n:'Cremă de orez (65)',P:65,X:65,c:35.36,v:.11},
 CRAF:{n:'Cremă de orez brioșă cu afine',P:70,X:63,c:35.36,cmax:41.16,v:.11},
 CRCOC:{n:'Cremă de orez plăcintă cu cocos',P:70,X:63,c:35.36,v:.11},
 OAT:{n:'Instant Oat Cream',P:65,X:55,c:30.42,v:.11},
 FIB:{n:'Fiber',P:130,X:104,c:36.09,v:.11},
 D3K2:{n:'D3+K2',P:55,X:44,c:14.88,v:.21},
 MG:{n:'Magneziu bisglicinat',P:55,X:44,c:21.44,v:.21},
 OM3:{n:'Omega-3',P:55,X:49,c:24.43,v:.21},
 VC:{n:'Vitamina C',P:59,X:47,c:19.78,v:.21},
 ZN:{n:'Zinc',P:55,X:44,c:16.49,v:.21},
 DVF:{n:'Daily Vitamin Formula',P:160,X:128,c:49.46,v:.21},
 CROM:{n:'Picolinat de crom',P:60,X:48,c:15.29,v:.21},
 LCAR:{n:'L-carnitină',P:100,X:80,c:36.36,v:.21},
 WGO:{n:'Prime Whey Go cutie 15',P:150,X:150,c:15*3.362,v:.21},
 NAC:{n:'NAC',P:59,X:50,c:24.90,v:.21},
 ASH:{n:'Ashwagandha',P:59,X:47,c:21.88,v:.21},
 SPI:{n:'Spirulină',P:60,X:48,c:20.34,v:.21},
};
export const B=[
 ['duo-w2',[['W2',2]]],
 ['duo-w1',[['W1',2]]],
 ['iso-crp',[['ISO',1],['CRP',1]]],
 ['duo-crm',[['CRM',2]]],
 ['emp-2cr',[['EMP',1],['CR65',2]]],
 ['w1-oat',[['W1',1],['OAT',1]]],
 ['trio-cr',[['CR65',2],['CRAF',1]]],
 ['glu-mg',[['GLU',1],['MG',1]]],
 ['clb-pot',[['CLB',1],['POT',1]]],
 ['eps-eaa',[['EPS',1],['EAA',1]]],
 ['fib-crom-lcar',[['FIB',1],['CROM',1],['LCAR',1]]],
 ['iso-lcar',[['ISO',1],['LCAR',1]]],
 ['dvf-om3',[['DVF',1],['OM3',1]]],
 ['3om3',[['OM3',3]]],
 ['vc-zn-d3',[['VC',1],['ZN',1],['D3K2',1]]],
 ['w1-zn-vc',[['W1',1],['ZN',1],['VC',1]]],
 ['w1-rtg',[['W1',1],['RTG',1]]],
 ['wgo-cr',[['WGO',1],['CR65',1]]],
 ['nos-gly',[['NOS',1],['GLY',1]]],
 ['6cr',[['CR65',4],['CRAF',1],['CRCOC',1]]],
];
function calc(items,price,useMax,isoV){
  const L=items.reduce((s,[k,q])=>s+D[k].P*q,0);
  let net=0,cost=0;
  for(const [k,q] of items){const d=D[k];const share=d.P*q/L;const v=(k==='ISO'&&isoV)?isoV:d.v;net+=price*share/(1+v);cost+=q*((useMax&&d.cmax)?d.cmax:d.c);}
  const fee=0.02*price, pack=1, ship=price>300?20:0;
  const p=net-cost-fee-pack-ship; return {net,cost,p,m:p/net};
}
const r2=x=>Math.round(x*100)/100;
export function evaluate(key,items,forcePrice){
  const L=items.reduce((s,[k,q])=>s+D[k].P*q,0);
  const X=items.reduce((s,[k,q])=>s+D[k].X*q,0);
  let best=null;
  if(forcePrice){best=forcePrice}else{
  for(let d=20;d>=12;d-=0.5){ // caută cea mai mare reducere cu marjă >=15%
    let price=Math.floor(L*(1-d/100)); // rotunjit în jos la leu, apoi ...9
    // preț "normal": terminat în 9 dacă se poate fără să iasă din interval
    const p9=Math.floor((price+1)/10)*10-1; if(p9>=L*0.80-0.01 && p9<=L*0.88) price=p9;
    const disc=1-price/L; if(disc>0.2001||disc<0.12) continue;
    const a=calc(items,price,false,0.21), b=calc(items,price,true,0.21);
    if(a.m>=0.15&&b.m>=0.15){best=price;break;}
    if(d<=12.0001&&a.m>=0.15){best=price;break;}
  }}
  if(!best) return {key,L,X,fail:true};
  const a=calc(items,best,false,0.21), b=calc(items,best,true,0.21), c=calc(items,best,false,0.11);
  return {key,L,X,price:best,disc:r2((1-best/L)*100),net:r2(a.net),cost:r2(a.cost),profit:r2(a.p),m:r2(a.m*100),mMaxLot:r2(b.m*100),mIso11:r2(c.m*100),xmasOK:best<=X};
}
export {D,calc};
if((process.argv[1]||'').endsWith('calc.mjs')) for(const [k,it] of B) console.log(JSON.stringify(evaluate(k,it)));
