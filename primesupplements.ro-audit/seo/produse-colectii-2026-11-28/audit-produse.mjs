// Audit local al paginilor de produs, aceleași regexuri ca prime-indexare/src/m/onpage.ts
import fs from 'node:fs';
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const decode = s => s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ');
const textHtml = h => decode(h.replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ')).replace(/&[a-z#0-9]+;/gi,' ').replace(/\s+/g,' ').trim();
const base='https://primesupplements.ro';
const only = process.argv.slice(2);
let handles = only;
if (!handles.length) {
  const idx = await (await fetch(base+'/sitemap.xml')).text();
  const sms = [...idx.matchAll(/<loc>([^<]*sitemap_products[^<]*)<\/loc>/g)].map(m=>decode(m[1]));
  handles=[];
  for (const s of sms) { const x = await (await fetch(s)).text(); for (const m of x.matchAll(/<loc>https:\/\/primesupplements\.ro\/products\/([^<]+)<\/loc>/g)) handles.push(m[1]); }
}
const out=[];
async function one(h){
  const r = await fetch(`${base}/products/${h}`,{headers:{'user-agent':'Mozilla/5.0 PrimeAudit'}});
  const html = await r.text();
  const main = (html.match(/<main[\s\S]*<\/main>/i)||html.match(/<body[\s\S]*<\/body>/i)||[''])[0];
  const n = norm(textHtml(main));
  const art = new Set(); for (const m of main.matchAll(/<a\s[^>]*href="([^"#]+)"/gi)) { const u=decode(m[1]); if(u.includes('?'))continue; try{const x=new URL(u,base); if(x.host==='primesupplements.ro'&&/^\/blogs\/[^/]+\/[^/]+/.test(x.pathname)) art.add(x.pathname);}catch{} }
  const h1 = (main.match(/<h1[\s>]/gi)||[]).length;
  return { h, status:r.status, h1,
    compozitie:/\b(ingrediente|compozitie|valori nutritionale|declaratie nutritionala|informatii nutritionale)\b/.test(n),
    administrare:/\b(mod de administrare|mod de utilizare|mod de folosire|mod de preparare|doza zilnica|cum se (ia|administreaza|foloseste|prepara))\b/.test(n),
    pentruCine:/\b(pentru cine|recomandat (pentru|sportivilor|persoanelor|celor)|potrivit pentru|se adreseaza)\b/.test(n),
    avertismente:/\b(nu depasiti|avertisment|precautii|a nu se lasa la indemana|contraindicat)\b/.test(n),
    faq:/\bintrebari frecvente\b/.test(n), faqSchema: html.includes('FAQPage'), ghid: art.size };
}
for (let i=0;i<handles.length;i+=8){ const res = await Promise.all(handles.slice(i,i+8).map(h=>one(h).catch(e=>({h,err:String(e)})))); out.push(...res); }
fs.writeFileSync(process.env.OUT||'audit.json', JSON.stringify(out,null,1));
const c = k => out.filter(o=>!o[k]).length;
console.log('total',out.length,'faraFAQ',c('faq'),'faraGhid',c('ghid'),'faraAdm',c('administrare'),'faraPtCine',c('pentruCine'),'faraAvert',c('avertismente'),'h1!=1',out.filter(o=>o.h1!==1).length);
