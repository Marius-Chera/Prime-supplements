#!/usr/bin/env node
// Toate firmele de fitness din România, din datele publice ONRC (data.gov.ro, „firme-04-11-2026”).
// Cerut de Marius (1.12.2026): „nu poti cauta in liste firme sa gasesti o baza de date cu sali ?” → „Da, descarcă”.
// 1. data/onrc/od_caen_autorizat.csv → firmele autorizate pe CAEN 9313 (centre de fitness).
// 2. data/onrc/od_firme.csv → denumire, CUI, adresă, site (coloana WEB).
// 3. ANAF (PlatitorTvaRest v9, gratuit, 100 CUI/cerere) → activitatea PRINCIPALĂ, starea, inactiv.
// 4. Exclude firmele facturate în ultimele 90 de zile (data/clienti-b2b.json) și potrivește cu sălile din baza-sali.json.
// Fișierele ONRC (~1,2 GB) stau doar local (data/onrc/, în .gitignore). În repo intră doar firmele (SRL/SA etc.),
// fără PFA / II / IF (sunt nume de persoane fizice).
// Rulare: node onrc-sali.mjs   (cache ANAF în data/onrc/anaf-cache.json)
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const ONRC = path.join(DIR, 'data/onrc');
const CAEN = new Set(['9313']);

async function citeste(fis, cb) {
  const rl = readline.createInterface({ input: fs.createReadStream(path.join(ONRC, fis), 'utf8'), crlfDelay: Infinity });
  let cap = null;
  for await (const linie of rl) {
    const c = linie.replace(/^﻿/, '').split('^');
    if (!cap) { cap = c; continue; }
    cb(c, cap);
  }
}

// 1. CAEN autorizat
const reg = new Set();
await citeste('od_caen_autorizat.csv', c => { if (CAEN.has(c[1])) reg.add(c[0]); });
console.log('Autorizate CAEN 9313:', reg.size);

// 2. Stare ONRC (doar informativ; starea reală o dă ANAF)
const stare = {};
await citeste('od_stare_firma.csv', c => { if (reg.has(c[0])) (stare[c[0]] ||= []).push(c[1]); });

// 3. Firmele
const firme = [];
await citeste('od_firme.csv', (c, cap) => {
  if (!reg.has(c[2])) return;
  const o = Object.fromEntries(cap.map((k, i) => [k, (c[i] || '').trim()]));
  firme.push({
    denumire: o.DENUMIRE, cui: o.CUI, reg: o.COD_INMATRICULARE, inmatriculare: o.DATA_INMATRICULARE, forma: o.FORMA_JURIDICA,
    judet: o.ADR_JUDET, localitate: o.ADR_LOCALITATE,
    adresa: [o.ADR_DEN_STRADA, o.ADR_NR_STRADA && 'nr. ' + o.ADR_NR_STRADA, o.ADR_BLOC && 'bl. ' + o.ADR_BLOC, o.ADR_COMPLETARE].filter(Boolean).join(', '),
    web: o.WEB, stare_onrc: (stare[o.COD_INMATRICULARE] || []).join(','),
  });
});
console.log('Găsite în od_firme:', firme.length);

// 4. ANAF
const CACHE = path.join(ONRC, 'anaf-cache.json');
const anaf = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};
const pfForma = f => /^(PF|II|IF|PFA)$/i.test(f);
const deCerut = [...new Set(firme.filter(f => !pfForma(f.forma)).map(f => f.cui).filter(c => /^\d{2,10}$/.test(c) && c !== '0' && !anaf[c]))];
const azi = new Date().toISOString().slice(0, 10);
for (let i = 0; i < deCerut.length; i += 100) {
  const lot = deCerut.slice(i, i + 100);
  for (let incercare = 0; incercare < 4; incercare++) {
    try {
      const r = await fetch('https://webservicesp.anaf.ro/api/PlatitorTvaRest/v9/tva', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lot.map(c => ({ cui: Number(c), data: azi }))) });
      const j = await r.json();
      for (const f of j.found || []) { const g = f.date_generale || {}; anaf[g.cui] = { denumire: g.denumire, caen: g.cod_CAEN, stare: g.stare_inregistrare, adresa: g.adresa, telefon: g.telefon, inactiv: !!f.stare_inactiv?.statusInactivi, radiat: !!f.stare_inactiv?.dataRadiere }; }
      for (const c of j.notFound || []) anaf[c] = { negasit: true };
      break;
    } catch { await new Promise(r => setTimeout(r, 3000)); }
  }
  if ((i / 100) % 10 === 0) { fs.writeFileSync(CACHE, JSON.stringify(anaf)); console.log('  ANAF', i + lot.length, '/', deCerut.length); }
  await new Promise(r => setTimeout(r, 1100));
}
fs.writeFileSync(CACHE, JSON.stringify(anaf));

// 5. Clasificare
const clienti = JSON.parse(fs.readFileSync(path.join(DIR, 'data/clienti-b2b.json'), 'utf8')).clienti;
const prag = new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10);
const cuiClient = new Map(clienti.map(c => [String(c.cui), c]));
const sali = JSON.parse(fs.readFileSync(path.join(DIR, 'data/baza-sali.json'), 'utf8')).sali;
const firmeSali = fs.existsSync(path.join(DIR, 'data/firme-sali.json')) ? JSON.parse(fs.readFileSync(path.join(DIR, 'data/firme-sali.json'), 'utf8')) : {};
const cuiSala = new Map();
for (const s of sali) if (s.cui) cuiSala.set(s.cui, s);
for (const x of Object.values(firmeSali)) for (const c of x.cui || []) { const s = sali.find(y => y.id === x.id); if (s) cuiSala.set(c, s); }
const fara = s => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const norm = s => fara(s).replace(/\b(s\.?c\.?|s\.?r\.?l\.?|s\.?a\.?|srl|sa|club|sport(iv)?|fitness|gym|sala|center|centre|studio|the)\b/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const JUD = { alba: 'AB', arad: 'AR', arges: 'AG', bacau: 'BC', bihor: 'BH', 'bistrita-nasaud': 'BN', botosani: 'BT', braila: 'BR', brasov: 'BV', bucuresti: 'B', buzau: 'BZ', calarasi: 'CL', 'caras-severin': 'CS', cluj: 'CJ', constanta: 'CT', covasna: 'CV', dambovita: 'DB', dolj: 'DJ', galati: 'GL', giurgiu: 'GR', gorj: 'GJ', harghita: 'HR', hunedoara: 'HD', ialomita: 'IL', iasi: 'IS', ilfov: 'IF', maramures: 'MM', mehedinti: 'MH', mures: 'MS', neamt: 'NT', olt: 'OT', prahova: 'PH', salaj: 'SJ', 'satu mare': 'SM', sibiu: 'SB', suceava: 'SV', teleorman: 'TR', timis: 'TM', tulcea: 'TL', valcea: 'VL', vaslui: 'VS', vrancea: 'VN' };
const judCod = j => JUD[fara(j).trim()] || '';
const FARA_PARTENERI = new Set(['BT', 'CL', 'CS', 'CV', 'HR', 'HD', 'NT', 'SV', 'TR', 'TL', 'VS']);
const oras = l => fara(l).replace(/^(mun\.?|municipiul|oras|ors\.?|com\.?|comuna|sat)\s+/, '').replace(/bucuresti sectorul \d/, 'bucuresti').replace(/[^a-z]+/g, ' ').trim();

const rez = [];
for (const f of firme) {
  const a = anaf[f.cui] || {};
  const pf = pfForma(f.forma);
  const activ = pf ? null : a.stare ? /INREGISTRAT/i.test(a.stare) && !/RADIER|DIZOLV|LICHID|INCHIS/i.test(a.stare) && !a.inactiv && !a.radiat : false;
  const cl = cuiClient.get(f.cui);
  const relatie = cl ? (cl.ultima_factura >= prag ? 'facturat <90 zile (exclus)' : 'client mai vechi') : 'nou';
  const jud = judCod(f.judet);
  const nf = norm(f.denumire), of = oras(f.localitate);
  const sala = cuiSala.get(f.cui) || sali.find(s => nf.length >= 4 && norm(s.nume) === nf && oras(s.oras) === of);
  rez.push({ ...f, judet_cod: jud, pf, activ, caen_principal: a.caen || '', principal_fitness: String(a.caen || '') === '9313', stare_anaf: a.stare || (a.negasit ? 'negăsit la ANAF' : ''),
    relatie, prioritate: FARA_PARTENERI.has(jud) ? 1 : 2, sala_id: sala?.id || '', sala_nume: sala?.nume || '', sala_email: sala?.email || '', telefon: a.telefon || '' });
}

// Lista de contactat: activă, persoană juridică, fără factură în ultimele 90 de zile
const bune = rez.filter(r => r.activ && !r.pf && r.relatie !== 'facturat <90 zile (exclus)')
  .sort((a, b) => a.prioritate - b.prioritate || (b.principal_fitness - a.principal_fitness) || a.judet_cod.localeCompare(b.judet_cod) || a.denumire.localeCompare(b.denumire));
fs.writeFileSync(path.join(DIR, 'data/firme-fitness-onrc.json'), JSON.stringify({ _sursa: 'ONRC data.gov.ro firme-04-11-2026 + ANAF ' + azi, firme: bune }, null, 1));
const COL = ['prioritate', 'denumire', 'cui', 'forma', 'judet_cod', 'localitate', 'adresa', 'web', 'telefon', 'caen_principal', 'principal_fitness', 'relatie', 'sala_nume', 'sala_email', 'email', 'de_trimis', 'stare_trimitere', 'data_trimiterii', 'raspuns'];
const esc = v => { const s = v == null ? '' : String(v); return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
fs.writeFileSync(path.join(DIR, 'FIRME-FITNESS-ONRC.csv'), '﻿' + [COL.join(';'), ...bune.map(r => COL.map(k => esc(k === 'principal_fitness' ? (r[k] ? 'da' : 'nu') : r[k])).join(';'))].join('\n'));

const nr = fn => rez.filter(fn).length;
const peJud = {}; for (const r of bune.filter(r => r.principal_fitness)) peJud[r.judet_cod || '?'] = (peJud[r.judet_cod || '?'] || 0) + 1;
const st = `# Firmele de fitness din ONRC – statistici (${azi})

Generat de \`onrc-sali.mjs\` din datele publice ONRC (data.gov.ro, setul „firme-04-11-2026”) și ANAF.

| | Număr |
|---|---|
| Firme autorizate pe CAEN 9313 (centre de fitness) | ${rez.length} |
| din care PFA / II / IF (nu intră în listă) | ${nr(r => r.pf)} |
| Persoane juridice active la ANAF | ${nr(r => r.activ)} |
| din care cu activitatea **principală** 9313 | ${nr(r => r.activ && r.principal_fitness)} |
| Excluse: facturate în ultimele 90 de zile | ${nr(r => r.activ && r.relatie.startsWith('facturat'))} |
| Clienți mai vechi (text de reluare) | ${bune.filter(r => r.relatie === 'client mai vechi').length} |
| Cu site trecut la ONRC | ${bune.filter(r => r.web).length} |
| Cu telefon la ANAF | ${bune.filter(r => r.telefon).length} |
| Potrivite cu o sală din baza OpenStreetMap | ${bune.filter(r => r.sala_id).length} |
| **În listă (active, persoane juridice, neexcluse)** | **${bune.length}** |

Cu activitatea principală 9313, pe județe (îngroșat = județele fără parteneri, prioritatea 1):
${Object.entries(peJud).sort((a, b) => b[1] - a[1]).map(([j, n]) => `${FARA_PARTENERI.has(j) ? '**' + j + '**' : j} ${n}`).join(' · ')}
`;
fs.writeFileSync(path.join(DIR, 'STATISTICI-ONRC.md'), st);
console.log(st);
