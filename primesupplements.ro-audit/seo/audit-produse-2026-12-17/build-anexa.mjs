// Construiește anexa pe produs (ANEXA-PE-PRODUS.md + .csv) din:
//   date/audit.json (audit-produse.mjs), date/scor-curat.ndjson (scor-toate.mjs), date/admin-shopify-2026-12-17.json
// Rulare: node build-anexa.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AICI = path.dirname(fileURLToPath(import.meta.url));
const D = f => path.join(AICI, 'date', f);
const audit = JSON.parse(fs.readFileSync(D('audit.json'), 'utf8')).rezultate;
const scor = new Map(fs.existsSync(D('scor-curat.ndjson')) ? fs.readFileSync(D('scor-curat.ndjson'), 'utf8').split('\n').filter(Boolean).map(l => { const o = JSON.parse(l); return [o.handle, o]; }) : []);
const admin = JSON.parse(fs.readFileSync(D('admin-shopify-2026-12-17.json'), 'utf8'));
const faraCat = new Set([...admin.faraCategorieShopify, ...admin.categorieUncategorized]);
const neindexate = new Set([...(admin.indexareGSC?.neindexateLista || [])]);

const FEL = { supliment: 'Supliment', aliment: 'Aliment', pachet: 'Pachet', altul: 'Haine/accesorii' };
const ordine = { supliment: 0, aliment: 1, pachet: 2, altul: 3 };
const randuri = audit.map(r => {
  const s = scor.get(r.handle);
  const pr = r.probleme.filter(p => p.nivel !== 'info').map(p => `${p.zona}: ${p.txt}`);
  if (faraCat.has(r.handle)) pr.push('shopify: fără categorie Shopify (Google product category)');
  if (neindexate.has(r.handle)) pr.push('google: neindexată în Google (GSC, 14.12)');
  for (const l of s?.lipsuriSeo || []) pr.push(`scor SEO: ${l}`);
  for (const l of s?.problemeAi || []) pr.push(`scor AI: ${l}`);
  return { ...r, seo: s?.seo ?? '–', ai: s?.ai ?? '–', pr, info: r.probleme.filter(p => p.nivel === 'info').map(p => p.txt) };
}).sort((a, b) => ordine[a.fel] - ordine[b.fel] || a.handle.localeCompare(b.handle));

const esc = s => String(s).replace(/\|/g, '/');
let md = `# Anexă – fiecare produs (17.12.2026)\n\nGenerat de \`build-anexa.mjs\`. SEO/AI = scorul oficial Prime Vizibilitate (\`scripts/scor-produs\`). „Probleme” = tot ce nu e informativ; „Info” = îmbunătățiri mici.\n\n`;
for (const fel of ['supliment', 'aliment', 'pachet', 'altul']) {
  const g = randuri.filter(r => r.fel === fel);
  md += `## ${FEL[fel]} (${g.length})\n\n| Produs | SEO | AI | Recenzii | Poze | Cuvinte descriere | Probleme | Info |\n|---|---|---|---|---|---|---|---|\n`;
  for (const r of g) md += `| [${esc(r.titluProdus)}](https://primesupplements.ro/products/${r.handle}) | ${r.seo} | ${r.ai} | ${r.recenzii} | ${r.imagini} | ${r.cuvinteDescriere} | ${esc(r.pr.join('; ') || '—')} | ${esc(r.info.join('; ') || '—')} |\n`;
  md += '\n';
}
fs.writeFileSync(path.join(AICI, 'ANEXA-PE-PRODUS.md'), md);
const c = s => `"${String(s).replace(/"/g, '""')}"`;
fs.writeFileSync(path.join(AICI, 'ANEXA-PE-PRODUS.csv'), '﻿handle,fel,seo,ai,recenzii,poze,cuvinte_descriere,probleme,info\n' + randuri.map(r => [r.handle, FEL[r.fel], r.seo, r.ai, r.recenzii, r.imagini, r.cuvinteDescriere, r.pr.join(' | '), r.info.join(' | ')].map(c).join(',')).join('\n'));
const cuScor = randuri.filter(r => typeof r.seo === 'number');
console.log(JSON.stringify({ produse: randuri.length, cuScor: cuScor.length, seo100: cuScor.filter(r => r.seo === 100).length, ai100: cuScor.filter(r => r.ai === 100).length, ambele100: cuScor.filter(r => r.seo === 100 && r.ai === 100).length, faraProbleme: randuri.filter(r => !r.pr.length).length }));
