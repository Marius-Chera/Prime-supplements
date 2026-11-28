import fs from 'node:fs';
const idx=await (await fetch('https://primesupplements.ro/sitemap.xml')).text();
const maps=[...idx.matchAll(/<loc>([^<]*(blogs|articles)[^<]*)<\/loc>/g)].map(m=>m[1].replace(/&amp;/g,'&'));
let urls=[];
for(const s of maps){const x=await (await fetch(s)).text(); urls.push(...[...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).filter(u=>/\/blogs\/[^/]+\/[^/]+$/.test(u)));}
urls=[...new Set(urls)];
console.log('sitemaps',maps.length,'articole',urls.length);
const out=[];
for(const u of urls){
  let h='';for(let t=0;t<3;t++){const r=await fetch(u);if(r.status===429){await new Promise(r=>setTimeout(r,4000));continue;}h=await r.text();break;}
  const title=(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)||[])[1]?.replace(/<[^>]+>/g,'').trim();
  const m=h.match(/<div[^>]*class="[^"]*(rte|article__content|prose)[^"]*"[^>]*>([\s\S]*?)<\/article>/);
  const body=(m?m[2]:h);
  const metaD=(h.match(/<meta name="description" content="([^"]*)"/)||[])[1]||'';
  out.push({url:u,title,metaD,html:body});
  await new Promise(r=>setTimeout(r,250));
}
fs.writeFileSync('site.json',JSON.stringify(out));
console.log('gata',out.length);
