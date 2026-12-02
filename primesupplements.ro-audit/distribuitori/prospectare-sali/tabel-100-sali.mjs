// Tabel cu 100 de săli la care nu am facturat niciodată (telefon + e-mail).
// Surse: SALI-JUDETE-FARA-PARTENERI.csv (Google Maps), BAZA-SALI.csv (OpenStreetMap).
// Exclude clienții din Oblio (data/clienti-b2b.json, după CUI și denumire) și adresele întoarse.
// Rulare: node tabel-100-sali.mjs  →  TABEL-100-SALI-NEFACTURATE.csv
import fs from 'node:fs';

const rd = (f) => {
  const L = fs.readFileSync(f, 'utf8').replace(/^﻿/, '').split(/\r?\n/).filter(Boolean).map((l) => l.split(';'));
  const H = L.shift();
  return L.map((r) => Object.fromEntries(H.map((h, i) => [h, (r[i] || '').replace(/^"|"$/g, '')])));
};
const norm = (s) => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/\b(s\.?r\.?l\.?|srl|sa|pfa|ii|club|clubul|sportiv|sala|fitness|gym|centrul|centru|asociatia|persoana fizica autorizata|scs|cs)\b/g, ' ')
  .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

const clienti = JSON.parse(fs.readFileSync('data/clienti-b2b.json', 'utf8')).clienti;
const clN = clienti.map((c) => norm(c.denumire)).filter((n) => n.length >= 4);
const clCui = new Set(clienti.map((c) => String(c.cui)));
// potriviri false verificate de mână (3.12.2026): „expert” / „studio” sunt alte firme
const NU_SUNT_CLIENTI = new Set(['Expert Fitness Gym', 'Fitness Studio']);
const esteClient = (nume, cui) => {
  if (NU_SUNT_CLIENTI.has(nume)) return false;
  if (cui && clCui.has(String(cui))) return true;
  const n = norm(nume);
  if (n.length < 4) return false;
  return clN.some((c) => c === n || (n.length >= 6 && (c.includes(n) || (n.includes(c) && c.length >= 6))));
};

const intoarse = new Set(['contact@dojogym.ro', 'office@primgym.ro']);
const trimise = new Map(rd('LOTURI-JUDETE-FARA-PARTENERI.csv').filter((r) => r.stare_trimitere).map((r) => [r.email, r.stare_trimitere]));
const tel = (t) => (t || '').split(/[,;/]/)[0].replace(/[^\d+]/g, '').replace(/^\+40/, '0').replace(/^0040/, '0');

const toate = [];
for (const r of rd('SALI-JUDETE-FARA-PARTENERI.csv')) {
  toate.push({ judet: r.judet, oras: r.oras, sala: r.nume, telefon: tel(r.telefon), email: intoarse.has(r.email) ? '' : r.email, web: r.web, sursa: 'Google Maps', cui: '', stare: trimise.get(r.email) || '' });
}
for (const r of rd('BAZA-SALI.csv')) {
  if (r.relatie !== 'nou') continue;
  let e = (r.email || '').split(/[ ,]+/)[0];
  if (/^(dpo|gdpr|privacy|dataprotection)@/i.test(e)) e = ''; // adresa responsabilului GDPR, nu a sălii
  toate.push({ judet: r.judet, oras: r.oras, sala: r.nume, telefon: tel(r.telefon), email: intoarse.has(e) ? '' : e, web: r.site || r.facebook, sursa: 'OpenStreetMap', cui: r.cui, stare: trimise.get(e) || '' });
}

const vazut = new Set();
const bune = toate.filter((o) => o.telefon && !esteClient(o.sala, o.cui)).filter((o) => {
  if (vazut.has(o.telefon) || (o.email && vazut.has(o.email))) return false;
  vazut.add(o.telefon); if (o.email) vazut.add(o.email);
  return true;
});

const FARA_PARTENERI = new Set(['BT', 'CL', 'CS', 'CV', 'HR', 'HD', 'NT', 'SV', 'TR', 'TL', 'VS']);
const pr = (o) => (FARA_PARTENERI.has(o.judet) ? 0 : 1);
const ambele = bune.filter((o) => o.email).sort((a, b) => pr(a) - pr(b));
const doarTel = bune.filter((o) => !o.email).sort((a, b) => pr(a) - pr(b));
const sel = ambele.concat(doarTel).slice(0, 100);

const cap = 'nr;judet;oras;sala;telefon;email;site_facebook;sursa;email_trimis;sunat;raspuns';
const rows = sel.map((o, i) => [i + 1, o.judet, o.oras, o.sala, o.telefon, o.email, o.web, o.sursa, o.stare ? `da, 1.12 (${o.stare})` : '', '', ''].join(';'));
fs.writeFileSync('TABEL-100-SALI-NEFACTURATE.csv', '﻿' + cap + '\n' + rows.join('\n') + '\n');
console.log(`candidați cu telefon (neclienți): ${bune.length}; cu telefon + e-mail: ${ambele.length}`);
console.log(`tabel: ${sel.length} săli, ${sel.filter((o) => o.email).length} cu e-mail, ${sel.filter((o) => FARA_PARTENERI.has(o.judet)).length} în județele fără parteneri, ${sel.filter((o) => o.stare).length} deja contactate pe e-mail`);
