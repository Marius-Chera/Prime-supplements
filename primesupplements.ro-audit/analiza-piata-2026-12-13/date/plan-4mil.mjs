// Planul „4 milioane în 2027”. Rulare: node plan-4mil.mjs (după model-2027.mjs, citește scenarii-2027.json)
import fs from 'fs';
const sc = JSON.parse(fs.readFileSync('scenarii-2027.json', 'utf8')).rows[0]; // 2026 estimat
const BAZA = sc.cifra_afaceri, MARJA_BAZA = sc.marja_bruta / sc.cifra_afaceri;
const VAR = sc.costuri_variabile / sc.cifra_afaceri, FIXE = sc.costuri_fixe, ALTE = sc.alte_venituri;
const RECLAME = 4000 * 12, OM_DEPOZIT = 72000; // un angajat în plus la depozit/ambalare (cost total ~6.000 lei/lună)
// Pârghii: cifra de afaceri în plus în 2027 față de 2026 și marja brută pe canal (după comisioane)
const parghii = [
  { cod: 'P1', parghie: 'Site: ritmul de acum (SEO, e-mail, recenzii)', canal: 'online', plus: 150000, marja: MARJA_BAZA, de_la: 'ianuarie' },
  { cod: 'P2', parghie: 'Site: coș mediu înapoi la ~320 lei și recumpărare (pachete, formate mari, Prime Puncte, abonamente)', canal: 'online', plus: 250000, marja: MARJA_BAZA, de_la: 'februarie' },
  { cod: 'P3', parghie: 'B2B cu agentul: 10 săli noi pe lună, +40.000 lei/lună', canal: 'B2B', plus: 480000, marja: 0.29, de_la: 'ianuarie' },
  { cod: 'P4', parghie: 'Revânzători: 25 de magazine de suplimente care ne revând', canal: 'revânzători', plus: 300000, marja: 0.25, de_la: 'martie' },
  { cod: 'P5', parghie: 'eMAG: tot catalogul + Fulfilled by eMAG pe produsele de bază', canal: 'eMAG', plus: 150000, marja: 0.20, de_la: 'februarie' },
  { cod: 'P6', parghie: 'Farmacii: 2 rețele (crema de orez, Prime Whey, Creapure, apoi Prime Health)', canal: 'farmacii', plus: 150000, marja: 0.25, de_la: 'iulie' },
  { cod: 'P7', parghie: 'PrimeStore Sibiu + standuri la concursuri', canal: 'magazin', plus: 60000, marja: 0.40, de_la: 'aprilie' },
];
parghii.forEach(p => { p.marja_pct = Math.round(p.marja * 1000) / 10; p.marja_lei = Math.round(p.plus * p.marja); delete p.marja; });
const plus = parghii.reduce((a, p) => a + p.plus, 0);
const ca = BAZA + plus;
const marja = BAZA * MARJA_BAZA + parghii.reduce((a, p) => a + p.marja_lei, 0);
const v = ca * VAR, fixe = FIXE + OM_DEPOZIT;
const rez = marja + ALTE - RECLAME - v - fixe;
const imp = rez > 0 ? rez * 0.3 * 0.16 : 0;
const r = Math.round;
const rezultat = [{ cifra_afaceri: r(ca), crestere_pct: r((ca / BAZA - 1) * 1000) / 10, marja_bruta: r(marja), marja_bruta_pct: r(marja / ca * 1000) / 10, costuri_variabile: r(v), costuri_fixe: r(fixe), reclame: RECLAME, alte_venituri: r(ALTE), rezultat_brut: r(rez), impozit_profit: r(imp), rezultat_net: r(rez - imp), rezultat_net_luna: r((rez - imp) / 12) }];
// Ținte pe trimestru (rampă): media lunară crește de la ~250.000 la ~433.000
const trim = [{ trimestru: 'T1 2027', tinta_luna: 250000 }, { trimestru: 'T2 2027', tinta_luna: 300000 }, { trimestru: 'T3 2027', tinta_luna: 350000 }, { trimestru: 'T4 2027', tinta_luna: 433000 }];
trim.forEach(t => t.tinta_trimestru = t.tinta_luna * 3);
const self = fs.readFileSync(new URL(import.meta.url), 'utf8');
const meta = [{ label: 'plan-4mil.mjs', value: self, type: 'code', lang: 'javascript' }, { label: 'Baza', value: 'scenarii-2027.json, rândul „2026 estimat” (din SAGA)' }];
fs.writeFileSync('plan-4mil.json', JSON.stringify({ rows: parghii, meta }, null, 1));
fs.writeFileSync('plan-4mil-rezultat.json', JSON.stringify({ rows: rezultat, meta }, null, 1));
fs.writeFileSync('plan-4mil-trimestre.json', JSON.stringify({ rows: trim, meta }, null, 1));
console.log(plus, JSON.stringify(rezultat[0]), trim.reduce((a, t) => a + t.tinta_trimestru, 0));
