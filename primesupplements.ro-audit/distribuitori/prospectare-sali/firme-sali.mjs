#!/usr/bin/env node
// Ce firmă (denumire SRL + CUI) operează fiecare sală (cerut de Marius, 1.12.2026: „si ce sala reprezinta fiecare firma”).
// 1. Citește site-ul sălii: prima pagină + paginile de contact / termeni / confidențialitate / ANPC (max. 8 pagini);
//    caută denumiri de firmă („… S.R.L.”, „… SRL”, „… S.A.”, asociații / cluburi sportive) și CUI.
// 2. Verifică CUI-ul la ANAF (serviciul public gratuit PlatitorTvaRest v9): denumirea oficială, adresa, starea.
// Rezultat: data/firme-sali.json (după id-ul din baza-sali.json). Rulare: node firme-sali.mjs [id1,id2,...]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const baza = JSON.parse(fs.readFileSync(path.join(DIR, 'data/baza-sali.json'), 'utf8')).sali;
const OUT = path.join(DIR, 'data/firme-sali.json');
const rez = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
const ids = process.argv[2] ? process.argv[2].split(',').map(Number) : baza.filter(s => s.email && !s.duplicat_email).map(s => s.id);
const UA = 'Mozilla/5.0 (compatible; prime-prospectare-sali/1.0)';
const dom = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

async function ia(url) {
  const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 12000);
  try { const r = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: ac.signal }); return r.ok ? { html: await r.text(), url: r.url } : null; }
  catch { return null; } finally { clearTimeout(t); }
}
const text = h => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const RE_FIRMA = /((?:S\.?C\.?\s+)?[A-ZĂÂÎȘŞȚŢ0-9][A-Za-zĂÂÎȘŞȚŢăâîșşțţ0-9&.\- ]{1,45}?\s(?:S\.?\s?R\.?\s?L\.?(?:-D)?|S\.?\s?A\.?)(?=[\s,.;:)]|$))|((?:Asocia[țt]ia|Clubul Sportiv|Club Sportiv|A\.?S\.?|C\.?S\.?)\s[A-Z][\w ăâîșțĂÂÎȘȚ&.-]{2,40})/g;
const RE_CUI = /(?:C\.?U\.?I\.?|C\.?I\.?F\.?|CIF\/CUI|cod (?:unic de [îi]nregistrare|fiscal|de identificare fiscal[aă]))\s*[:.\-]?\s*(?:RO\s?)?(\d{6,10})/gi;

async function anaf(cuis) {
  if (!cuis.length) return {};
  const azi = new Date().toISOString().slice(0, 10);
  const r = await fetch('https://webservicesp.anaf.ro/api/PlatitorTvaRest/v9/tva', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuis.map(c => ({ cui: Number(c), data: azi }))) });
  const j = await r.json().catch(() => ({}));
  const o = {};
  for (const f of j.found || []) { const g = f.date_generale || {}; o[g.cui] = { denumire: g.denumire, adresa: g.adresa, stare: g.stare_inregistrare, caen: g.cod_CAEN, inactiv: !!f.stare_inactiv?.statusInactivi }; }
  return o;
}

for (const id of ids) {
  const s = baza.find(x => x.id === id); if (!s) continue;
  const r = { id, sala: s.nume, oras: s.oras, site: s.site, firme: [], cui: [] };
  if (s.site && !/facebook|instagram/.test(s.site)) {
    const acasa = await ia(/^https?:/.test(s.site) ? s.site : 'https://' + s.site);
    const pagini = acasa ? [acasa.html] : [];
    if (acasa) {
      const linkuri = [...new Set([...acasa.html.matchAll(/href="([^"#]+)"/gi)].map(m => m[1]).filter(h => /contact|termen|conditi|confiden|gdpr|anpc|politic|despre|about|cookie/i.test(h)))];
      let n = 0;
      for (const h of linkuri) { if (n >= 8) break; let u; try { u = new URL(h, acasa.url).href; } catch { continue; } if (dom(u) !== dom(acasa.url)) continue; const p = await ia(u); n++; if (p) pagini.push(p.html); }
    }
    const firme = new Map(), cui = new Set();
    for (const p of pagini) {
      const t = text(p);
      for (const m of t.matchAll(RE_FIRMA)) { const f = (m[1] || m[2]).trim().replace(/^(de |la |si |și |catre |către |of |by )/i, ''); if (f.length > 5 && !/copyright|toate drepturile|powered|theme/i.test(f)) firme.set(f, (firme.get(f) || 0) + 1); }
      for (const m of t.matchAll(RE_CUI)) cui.add(m[1]);
    }
    r.firme = [...firme.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([f]) => f);
    r.cui = [...cui].slice(0, 3);
  }
  rez[id] = r;
  process.stdout.write(`${id} ${s.nume}: ${r.firme.join(' / ') || '–'} | CUI ${r.cui.join(',') || '–'}\n`);
}

const toate = [...new Set(Object.values(rez).flatMap(r => r.cui))];
const a = await anaf(toate);
for (const r of Object.values(rez)) r.anaf = r.cui.map(c => a[c] ? { cui: c, ...a[c] } : { cui: c, negasit: true });
fs.writeFileSync(OUT, JSON.stringify(rez, null, 1));
console.log('ANAF:', Object.keys(a).length, 'din', toate.length, 'CUI');
