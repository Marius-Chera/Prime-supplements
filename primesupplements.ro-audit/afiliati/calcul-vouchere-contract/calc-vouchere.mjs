import fs from 'fs';
const rows=JSON.parse(fs.readFileSync('voucher-linii.json')).data.shopifyqlQuery.tableData.rows;
const vmap=JSON.parse(fs.readFileSync('vmap.json'));
const cm=new Map(JSON.parse(fs.readFileSync('costs.json'))[0].results.map(c=>[c.key,c.cost]));
const PACK=1, CURIER=20/1.21;
let cov={net:0,cost:0}, miss=[];
const line=rows.map(r=>{
  const v=r.product_variant_id, m=vmap[v]||{};
  let cost=cm.get('v:gid://shopify/ProductVariant/'+v) ?? (m.pid?cm.get('p:'+m.pid):undefined);
  let src='oblio';
  if(cost==null && m.uc) {cost=m.uc; src='shopify';}
  const q=+r.net_items_sold, gross=+r.gross_sales;
  if(cost!=null && gross>0){cov.net+=gross;cov.cost+=cost*q;}
  return {...r,q,gross,disc:-r.discounts,paid:+r.total_sales,title:m.title||'(variantă ștearsă)',cost,src};
});
const ratio=cov.cost/cov.net; // cost / pret de lista fara TVA
for(const l of line){ if(l.cost==null){ l.costTot=l.gross*ratio; l.src='estimat'; miss.push(l);} else l.costTot=l.cost*l.q; }
// per cod
const codes={};
for(const l of line){ const c=codes[l.discount_code]??={code:l.discount_code,months:new Set(),gross:0,disc:0,paid:0,cost:0,est:0};
  c.months.add(l.month); c.gross+=l.gross; c.disc+=l.disc; c.paid+=l.paid; c.cost+=l.costTot; if(l.src==='estimat') c.est+=l.costTot; }
const out=Object.values(codes).map(c=>{ const orders=c.months.size; const ship=orders*(CURIER+PACK);
  // paid = total_sales (cu TVA, include transport?) -> venit fara TVA
  const venit=c.paid/1.21; const minus=c.cost+ship-venit;
  return {code:c.code,orders,valoare_cu_tva:Math.round(c.disc*1.21),pret_lista_fara_tva:Math.round(c.gross),cost_marfa:Math.round(c.cost),cost_estimat:Math.round(c.est),transport_ambalaj:Math.round(ship),platit_de_sportiv_fara_tva:Math.round(venit),minus_real:Math.round(minus),luni:[...c.months].sort()};});
fs.writeFileSync('vouchere-rezultat.json',JSON.stringify({ratio,out},null,1));
const T=k=>out.reduce((a,o)=>a+o[k],0);
console.log('ratio cost/pret lista',ratio.toFixed(3),'linii fara cost',miss.length,'valoare',Math.round(miss.reduce((a,l)=>a+l.gross,0)));
console.log('TOTAL', ['orders','valoare_cu_tva','pret_lista_fara_tva','cost_marfa','cost_estimat','transport_ambalaj','platit_de_sportiv_fara_tva','minus_real'].map(k=>k+'='+T(k)).join(' '));
// pe luni
const byM={}; for(const l of line){const m=byM[l.month]??={v:0,cost:0,paid:0,codes:new Set()}; m.v+=l.disc*1.21; m.cost+=l.costTot; m.paid+=l.paid/1.21; m.codes.add(l.discount_code);}
for(const [m,x] of Object.entries(byM).sort()) console.log(m, x.codes.size, Math.round(x.v), Math.round(x.cost), Math.round(x.paid), Math.round(x.cost+x.codes.size*(CURIER+PACK)-x.paid));
const fara=[...new Set(miss.map(l=>l.title))]; console.log('fara cost:',fara.join(' | '));
