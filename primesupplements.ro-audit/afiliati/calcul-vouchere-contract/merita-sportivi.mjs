import fs from 'fs';
const J=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const {out}=J('vouchere-rezultat.json');
const refL=J('ref-luni.json')[0].results, items=J('ref-items.json')[0].results;
const cm=new Map(J('costs.json')[0].results.map(c=>[c.key,c.cost]));
const vmap=J('vmap.json');
const M={PANEK:[35],BORZA:[42],BERCIOIU:[],HOJDEA:[66],SUCI:['suci10'],BOSTAN:[52],TRIP:[4],FAUR:[22],BRATILESCU:[58],MARIA:[58],STUPARU:[],STANCIU:[23],EDUARD:[82],ROMILA:[],DRAGOI:[1],NICULAE:[53],DRAGU:[90],BRATU:[98],DUMITRESCU:[18],MAINEAVASILE:[50],FARCASC:[94],OANCEA:[34],MARCO:['marco10'],MADALIN:[113],CERNICA:[99],SIMINA:[6],ERNITEANU:[95],BUGAN:[5],ROBERTICE:[49],BABA:[84],MARCUS:['Marcus10'],SACALEAN:[9],DIONYSIOIS:[64],ROBERTA:['Roberta10'],SERETAN:[12],PAIS:[109],ADINA:[120],SILAGHI:[7],VLAD:[56],STINGU:[86],STANESCU:[63],BIANCA:[25],LAPZAN:[25]};
const ALIAS={MARIA:'BRATILESCU',LAPZAN:'BIANCA'};
const nameOf=code=>{let n=code.replace(/^Voucher(Septembrie|Noiembrie|Decembrie)/i,'').replace(/^MAINEAVASILE0/,'MAINEAVASILE').match(/^[A-Za-z]+?(?=\d|Proba)/i);n=(n?n[0]:code).toUpperCase().replace(/ALEXANDRU$/,'');return ALIAS[n]||n;};
// cost ratio din items (cost / pret fara TVA dupa reducere)
const cr={};let tc=0,tn=0;
for(const it of items){ if(it.refunded>=it.qty) continue; const v=String(it.variant_id||''); const cost=cm.get('v:'+v)??cm.get('p:'+it.product_id)??(vmap[v.split('/').pop()]?.uc); if(cost==null) continue;
  const q=it.qty-it.refunded, net=it.net*(q/it.qty)/(1+(it.vat_rate??0.21)); const a=cr[it.affiliate_id]??={c:0,n:0}; a.c+=cost*q; a.n+=net; tc+=cost*q; tn+=net; }
const avg=tc/tn;
const P1='2026-06', P2='2026-11';
const inP=m=>m>=P1&&m<=P2;
const LOG=1+20/1.21, FEE=0.015, COMREAL=0.5;
const ath={};
for(const o of out){ const n=nameOf(o.code); const a=ath[n]??={n,vMinus:0,vVal:0,vLuni:new Set(),last:'',tier:0};
  const per=o.minus_real/o.luni.length, perV=o.valoare_cu_tva/o.luni.length;
  for(const l of o.luni){const m=l.slice(0,7); if(inP(m)){a.vMinus+=per;a.vVal+=perV;a.vLuni.add(m);} if(m>a.last){a.last=m;a.tier=+(o.code.match(/\d{3,4}/)||[0])[0];}}}
// vanzari Shopify pentru codurile fara afiliat in aplicatie: nu avem pe luni -> marcam
const res=[];
for(const a of Object.values(ath)){
  if(a.vLuni.size===0) continue; // fara voucher in 2026
  const ids=M[a.n]; let sales=0,com=0,ord=0,link=0,note='';
  if(!ids){note='fără cod de afiliat găsit';}
  else if(!ids.length){note='nu are cod de afiliat';}
  else for(const id of ids){ if(typeof id==='string'){note='cod '+id+' (doar total Shopify, nu pe luni)';continue;}
    for(const r of refL) if(r.affiliate_id===id && inP(r.luna)){sales+=r.base;com+=r.com;ord+=r.n; if(r.via==='link')link+=r.base;} }
  const ratio=(ids&&ids.length&&typeof ids[0]==='number'&&cr[ids[0]]?.n>800)?cr[ids[0]].c/cr[ids[0]].n:avg;
  const net=sales/1.21; const profit=net*(1-ratio)-sales*FEE-ord*LOG-com*COMREAL;
  const luni=6;
  const realRatio=0.485; const fwd=Math.round(a.tier*realRatio); res.push({fwd,fwdBilant:Math.round(profit/luni-fwd),n:a.n,tier:a.tier,last:a.last,luniV:a.vLuni.size,vMinusL:Math.round(a.vMinus/luni),vanzL:Math.round(sales/luni),comL:Math.round(com/luni),ordL:+(ord/luni).toFixed(1),linkPct:sales?Math.round(link/sales*100):0,marja:Math.round((1-ratio)*100),profitL:Math.round(profit/luni),bilantL:Math.round((profit-a.vMinus)/luni),acoperire:a.vMinus?+(profit/a.vMinus).toFixed(2):null,note});
}
res.sort((x,y)=>y.bilantL-x.bilantL);
fs.writeFileSync('merita-rezultat.json',JSON.stringify({avg,res},null,1));
console.log('marja medie',(1-avg).toFixed(3));
console.log('nume tier ultima luniV | vanz/luna ord/luna link% marja | profit/luna voucher/luna BILANT/luna acoperire');
for(const r of res) console.log(r.n.padEnd(13),String(r.tier).padStart(4),r.last,r.luniV,'|',String(r.vanzL).padStart(6),String(r.ordL).padStart(4),r.marja+'% |',String(r.profitL).padStart(6),String(r.vMinusL).padStart(6),String(r.bilantL).padStart(6),'| fwd',String(r.fwd).padStart(5),String(r.fwdBilant).padStart(6),r.note);
