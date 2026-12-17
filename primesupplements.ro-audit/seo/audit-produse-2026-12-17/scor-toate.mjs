// Rulează scorul oficial SEO + AI (scripts/scor-produs/scor-produs.mjs) pe toate produsele publice, unul câte unul.
// Shopify limitează cererile (429): un rezultat atins de 429 se reia după o pauză, ca să nu scadă scorul fals.
// Păstrează rezultatele curate deja existente în date/scor-curat.ndjson. Rulare: node scor-toate.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const AICI = path.dirname(fileURLToPath(import.meta.url));
const SCOR = path.join(AICI, '../../scripts/scor-produs/scor-produs.mjs');
const OUT = path.join(AICI, 'date/scor-curat.ndjson');
const pauza = ms => new Promise(r => setTimeout(r, ms));
const atins = o => [...(o.lipsuriSeo || []), ...(o.problemeAi || [])].some(l => /429|Pagina răspunde 200/.test(l));

const produse = [];
for (let pg = 1; pg < 5; pg++) {
  const l = (await (await fetch(`https://primesupplements.ro/products.json?limit=250&page=${pg}`)).json()).products;
  produse.push(...l.map(p => p.handle));
  if (l.length < 250) break;
}
const curate = new Map();
for (const f of ['scor-curat.ndjson', 'scor-ok.ndjson']) {
  const fp = path.join(AICI, 'date', f);
  if (!fs.existsSync(fp)) continue;
  for (const l of fs.readFileSync(fp, 'utf8').split('\n').filter(Boolean)) { const o = JSON.parse(l); if (!atins(o)) curate.set(o.handle, o); }
}
for (const h of produse) {
  if (curate.has(h)) continue;
  let o = null;
  for (let i = 0; i < 5; i++) {
    try { o = JSON.parse(execFileSync('node', [SCOR, h], { encoding: 'utf8', timeout: 120000 })); } catch { o = null; }
    if (o && !atins(o)) break;
    await pauza(30000);
  }
  if (o) curate.set(h, o);
  fs.writeFileSync(OUT, produse.filter(x => curate.has(x)).map(x => JSON.stringify(curate.get(x))).join('\n') + '\n');
  process.stderr.write(`${curate.size}/${produse.length} ${h} seo=${o?.seo} ai=${o?.ai}${o && atins(o) ? ' (încă 429)' : ''}\n`);
  await pauza(3000);
}
fs.writeFileSync(OUT, produse.filter(x => curate.has(x)).map(x => JSON.stringify(curate.get(x))).join('\n') + '\n');
console.log(`gata: ${curate.size}/${produse.length}`);
