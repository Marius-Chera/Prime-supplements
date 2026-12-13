import fs from 'fs';
const OUT='D:/Proiecte Claude/Prime Supplements/Prime-supplements/primesupplements.ro-audit/christmas-sale-2026/';
fs.mkdirSync(OUT,{recursive:true});
const csv=fs.readFileSync('D:/Proiecte Claude/Prime Supplements/Prime-supplements/primesupplements.ro-audit/black-friday-2026-referinta/preturi-black-friday-2026.csv','utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/);
const h=csv[0].split(';');const rows=csv.slice(1).map(l=>Object.fromEntries(l.split(';').map((x,i)=>[h[i],x])));
const J=f=>JSON.parse(fs.readFileSync(f,'utf8'))[0].results;
const cm=new Map(J('costs.json').map(c=>[c.key,c.cost]));
const vp=new Map(J('vp.json').map(r=>[r.variant_id,r.product_id]));
const tp=new Map(J('pt.json').map(r=>[r.title.trim(),r.product_id]));
const vat=new Map(),vn=new Map();for(const r of J('vat.json')){const k=r.variant_id;if(!vn.has(k)||r.n>vn.get(k)){vn.set(k,r.n);vat.set(k,r.vat_rate);}}
const prog=JSON.parse(J('prog.json')[0].value);const elig=new Set(prog.eligibleProductIds);
const num=s=>parseFloat(String(s).replace(',','.'));
const TARGET=+(process.env.T||0.15), FEE=0.02, PACK=1, CODE=0.10, COMM=0.10;
function profit(Pn,cost,v,eligible){ // Pn = sale price incl VAT
  const paid= eligible? Pn*(1-CODE):Pn;
  const net=paid/(1+v); const comm= eligible? COMM*paid:0;
  const p=net-cost-PACK-FEE*paid-comm; return {p,m:p/net};
}
const byProd=new Map();
for(const r of rows){
  if(/^Pachet /.test(r.product_title)) continue;
  const vg='gid://shopify/ProductVariant/'+r.variant_id;
  const pid=vp.get(vg)||tp.get(r.product_title.trim());
  const vcost=cm.get('v:'+vg);const cost=vcost??(pid?cm.get('p:'+pid):undefined);
  const P=num(r.pret_acum); const v=vat.get(vg)||0.21;
  const eligible= pid? elig.has(pid):true;
  const e={...r,pid,cost,P,v,eligible,vcost:vcost!=null};
  if(!byProd.has(r.product_title)) byProd.set(r.product_title,[]);
  byProd.get(r.product_title).push(e);
}
for(const [t,vs] of byProd){const mx=Math.max(...vs.map(x=>x.P));for(const x of vs){if(x.cost!=null&&!x.vcost&&x.P<mx-0.01&&vs.length>1){x.cost=x.cost*x.P/mx;x.estim=true;}}}
const res=[];
for(const [title,vs] of byProd){
  const withCost=vs.filter(x=>x.cost!=null&&x.P>0);
  if(!withCost.length){res.push({title,status:'fara cost',vs});continue;}
  let best=0;
  for(let r=20;r>=10;r--){ if(withCost.every(x=>profit(Math.round(x.P*(1-r/100)),x.cost,x.v,x.eligible).m>=TARGET)){best=r;break;} }
  // marja la pret normal, cu cod
  res.push({title,status:best?'redus':'nu suporta 10%',r:best,vs:withCost});
}
const lines=['produs;varianta;sku;variant_id;eligibil_cod;tva;cost_fara_tva;pret_acum;compare_at_acum;pret_craciun;reducere_%;pret_bf;marja_pret_normal_cu_cod_%;marja_craciun_cu_cod_si_comision_%;profit_lei_comanda_cu_cod'];
const sum={redus:0,nu:0,fara:0},dist={};
for(const x of res){
  if(x.status==='fara cost'){sum.fara++;continue;}
  if(x.status!=='redus'){sum.nu++;}else{sum.redus++;dist[x.r]=(dist[x.r]||0)+1;}
  for(const v of x.vs){
    const Pn= x.r? Math.round(v.P*(1-x.r/100)):v.P;
    const a=profit(v.P,v.cost,v.v,v.eligible), b=profit(Pn,v.cost,v.v,v.eligible);
    lines.push([x.title,v.variant_title,v.sku,v.variant_id,v.eligible?'da':'nu',v.v,v.cost.toFixed(2),v.P,v.compare_at_acum,Pn,(x.r? ((1-Pn/v.P)*100).toFixed(1):'0'),v.pret_black_friday,(a.m*100).toFixed(1),(b.m*100).toFixed(1),b.p.toFixed(2)].join(';').replace(/\./g,(m,o,s)=>m));
  }
}
fs.writeFileSync(OUT+'preturi-craciun-propuse-marja-'+Math.round(TARGET*100)+'.csv','\uFEFF'+lines.join('\n'));
console.log(sum,dist);
for(const x of res.filter(x=>x.status!=='fara cost').sort((a,b)=>b.r-a.r)){const v=x.vs[0];const Pn=x.r?Math.round(v.P*(1-x.r/100)):v.P;console.log(`${x.r||'--'}% | ${x.title.slice(0,60)} | ${v.P}→${Pn} | BF ${v.pret_black_friday||'-'} | cost ${v.cost} | elig ${v.eligible?'da':'nu'} | marja normal ${ (profit(v.P,v.cost,v.v,v.eligible).m*100).toFixed(0)}% → ${(profit(Pn,v.cost,v.v,v.eligible).m*100).toFixed(0)}%`);}
console.log('FARA COST:',res.filter(x=>x.status==='fara cost').map(x=>x.title).filter(t=>!/MNX/.test(t)).join(' | '));
