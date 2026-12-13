import fs from 'fs';
let s=fs.readFileSync('calc.mjs','utf8');
// TVA: cota cea mai frecventă pe variantă
s=s.replace("const vat=new Map();for(const r of J('vat.json')){const k=r.variant_id;vat.set(k,Math.max(vat.get(k)||0,r.vat_rate));}",
"const vat=new Map(),vn=new Map();for(const r of J('vat.json')){const k=r.variant_id;if(!vn.has(k)||r.n>vn.get(k)){vn.set(k,r.n);vat.set(k,r.vat_rate);}}");
// cost proporțional pentru variantele mai mici ale aceluiași produs (cost pe produs = varianta cea mai scumpă)
s=s.replace("const res=[];","for(const [t,vs] of byProd){const mx=Math.max(...vs.map(x=>x.P));for(const x of vs){if(x.cost!=null&&!x.vcost&&x.P<mx-0.01&&vs.length>1){x.cost=x.cost*x.P/mx;x.estim=true;}}}\nconst res=[];");
s=s.replace("const cost=cm.get('v:'+vg)??","const vcost=cm.get('v:'+vg);const cost=vcost??");
s=s.replace("const e={...r,pid,cost,P,v,eligible};","const e={...r,pid,cost,P,v,eligible,vcost:vcost!=null};");
s=s.replace("const TARGET=0.15","const TARGET=+(process.env.T||0.15)");
s=s.replace("OUT+'preturi-craciun-propuse.csv'","OUT+'preturi-craciun-propuse-marja-'+Math.round(TARGET*100)+'.csv'");
fs.writeFileSync('calc2.mjs',s);
