import fs from 'node:fs';
const dir='D:/Proiecte Claude/Prime Supplements/Prime-supplements/primesupplements.ro-audit/blog-automation/curatare-mentiuni-2026-11-28/';
const all=JSON.parse(fs.readFileSync(dir+'SCHIMBARI-TOATE.json'));
const res=[];
for(const a of all){
  let h='';for(let t=0;t<5;t++){const r=await fetch('https://primesupplements.ro/blogs/news/'+a.slug+'?v='+Date.now(),{headers:{'user-agent':'Mozilla/5.0'}});if(r.status!==200){await new Promise(r=>setTimeout(r,6000));continue;}h=await r.text();break;}
  const s=h.indexOf('<div class="prose"');let e=h.indexOf('author-box',s);const body=s>=0?h.slice(s,e>0?e:undefined):'';
  const txt=body.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ');
  const h1=(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)||[])[1]?.replace(/<[^>]+>/g,'').trim();
  const cyr=(txt.match(/[\u0400-\u04FF]/g)||[]).length, sed=(txt.match(/[şţŞŢ]/g)||[]).length, odd=(txt.match(/[ïëüöÿ]/g)||[]).length;
  const norm=s=>s.replace(/\s+/g,' ').trim();
  let ramase=0,noiLipsa=0;
  for(const c of a.schimbari){ if(txt.includes(norm(c.original))||h1===c.original) ramase++; if(c.verdict==='reformuleaza'&&c.nou&&!(txt.includes(norm(c.nou))||h1===c.nou|| (h.includes(c.nou)))) noiLipsa++; }
  const emptyH=(body.match(/<h[2-4][^>]*>[^<]*<\/h[2-4]>\s*<h[2-4]/g)||[]).length;
  res.push({slug:a.slug,ok:!!body,cyr,sed,odd,ramase,noiLipsa,emptyH,n:a.schimbari.length});
  await new Promise(r=>setTimeout(r,1200));
}
fs.writeFileSync('verif.json',JSON.stringify(res,null,1));
console.log(res.filter(r=>!r.ok||r.cyr||r.sed||r.odd||r.ramase||r.noiLipsa||r.emptyH).map(r=>JSON.stringify(r)).join('\n'));
console.log('total',res.length,'curate',res.filter(r=>r.ok&&!r.cyr&&!r.odd&&!r.ramase&&!r.noiLipsa).length);
