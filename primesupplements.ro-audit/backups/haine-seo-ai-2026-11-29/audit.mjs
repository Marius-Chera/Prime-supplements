import fs from 'node:fs';
import { auditPagina, verificari, NUME_VERIFICARI } from './onpage.ts';
const d=JSON.parse(fs.readFileSync('p1.json','utf8')).data.collectionByIdentifier.products.nodes;
const extra=['mnx-hoodie-motion-burgundy','mnx-hoodie-motion-black','mnx-hoodie-maniax-limited','mnx-hoodie-industrial-dusty-rose','mnx-hoodie-industrial-bronze','mnx-hoodie-edge-violet','mnx-hoodie-edge-black','mnx-hoodie-edge-melange-grey-1'];
const w=h=>h.replace(/<[^>]+>/g,' ').split(/\s+/).filter(x=>/[a-zăâîșțA-Z0-9]/.test(x)).length;
const corp={},tip={};for(const p of d){corp[p.handle]=w(p.descriptionHtml);tip[p.handle]=p.productType}
for(const h of extra){corp[h]=200;tip[h]='Hanorace'}
const urls=process.argv.slice(2).length?process.argv.slice(2):[...d.map(p=>'/products/'+p.handle),...extra.map(h=>'/products/'+h),'/collections/echipament-sala','/collections/haine-mnx'];
const ctx={titluDublu:new Set(),metaDublu:new Set(),corpProdus:corp,tipProdus:tip};
const res=[];const sleep=ms=>new Promise(r=>setTimeout(r,ms));
for(let i=0;i<urls.length;i+=1){
  const r=await Promise.all(urls.slice(i,i+1).map(async u=>{const url='https://primesupplements.ro'+u;const x=await fetch(url,{headers:{'user-agent':'Mozilla/5.0 PrimeAudit'}});const html=await x.text();const a=auditPagina(url,x.status,html);const v=verificari(a,ctx);return {u,status:x.status,pica:v.filter(z=>!z.ok).map(z=>z.id),cuv:a.cuvinte,linkuri:a.linkuri,faq:a.sectiuni.faq,pentruCine:a.sectiuni.pentruCine,imagini:a.imagini,faraAlt:a.faraAlt}}));
  res.push(...r); await sleep(2500);
}
fs.writeFileSync(process.env.OUT||'audit.json',JSON.stringify(res,null,1));
const c={};for(const r of res)for(const p of r.pica)c[p]=(c[p]||0)+1;
console.log('pagini',res.length,'cu probleme',res.filter(r=>r.pica.length).length,c);
for(const r of res.filter(r=>r.pica.length||r.status!==200).slice(0,40))console.log(r.u,r.status,r.pica.join(','),'alt',r.faraAlt+'/'+r.imagini,'linkuri',r.linkuri);
