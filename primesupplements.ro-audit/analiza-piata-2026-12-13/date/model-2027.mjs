// Modelul 2027 Prime Supplements. Rulare: node model-2027.mjs <folder cu balanta-sint-2026-MM.json>
// Citește balanțele SAGA ianuarie–noiembrie 2026, scrie prime-ani.json și scenarii-2027.json.
import fs from 'fs';
const dir = process.argv[2];
const rows = m => JSON.parse(fs.readFileSync(`${dir}/balanta-sint-2026-${String(m).padStart(2, '0')}.json`)).rows;
const C = (r, p) => r.filter(x => x.cont.startsWith(p)).reduce((a, x) => a + x.rlC, 0);
const D = (r, p) => r.filter(x => x.cont.startsWith(p)).reduce((a, x) => a + x.rlD, 0);
let t = { ca: 0, cogs: 0, ads: 0, var: 0, ven: 0, ch: 0, tax: 0 };
for (let m = 1; m <= 10; m++) { // luni închise în SAGA
  const r = rows(m);
  t.ca += C(r, '70'); t.cogs += D(r, '607'); t.ads += D(r, '623');
  t.var += D(r, '624') + D(r, '608') + D(r, '627'); // curier, ambalaje, comisioane bancare
  t.ven += C(r, '7'); t.ch += D(r, '6'); t.tax += D(r, '691');
}
const caNov = C(rows(11), '70'); // noiembrie: doar facturile de vânzare
const DEC_ESTIMAT = 205000;       // ipoteză: decembrie ≈ media lunară ian–nov
const ca26 = t.ca + caNov + DEC_ESTIMAT;
const cogsR = t.cogs / t.ca, varR = t.var / t.ca;
const other = (t.ven - t.ca) * 1.2;                                 // alte venituri, pe 12 luni
const fixed = (t.ch - t.cogs - t.ads - t.var - t.tax) * 1.2;        // restul cheltuielilor, pe 12 luni
const ads26 = t.ads * 1.2;
const RECLAME_2027 = 4000 * 12;  // plafon decis de Marius pe 30.11.2026
const IMPOZIT = 0.16, PIERDERE_RECUPERABILA = 0.70; // impozit pe profit 16 %, pierderile din 2024–2026 acoperă max. 70 % din profit
function scen(nume, ca, ads, marja) {
  const marjaBruta = ca * (marja ?? 1 - cogsR), v = ca * varR;
  const rez = marjaBruta + other - ads - v - fixed;
  const imp = rez > 0 ? rez * (1 - PIERDERE_RECUPERABILA) * IMPOZIT : 0;
  const r = x => Math.round(x);
  return { scenariu: nume, cifra_afaceri: r(ca), marja_bruta: r(marjaBruta), costuri_variabile: r(v), costuri_fixe: r(fixed), reclame: r(ads), alte_venituri: r(other), rezultat_brut: r(rez), impozit_profit: r(imp), rezultat_net: r(rez - imp), rezultat_net_luna: r((rez - imp) / 12) };
}
const sc = [
  scen('2026 estimat', ca26, ads26),
  scen('2027: reclame 4.000/lună, vânzări +10 %', ca26 * 1.10, RECLAME_2027),
  scen('2027: reclame 4.000/lună, vânzări la fel', ca26, RECLAME_2027),
  scen('2027: reclame 4.000/lună, vânzări −5 %', ca26 * 0.95, RECLAME_2027),
  scen('2027: +10 % și marjă brută 35 %', ca26 * 1.10, RECLAME_2027, 0.35),
];
const pragCA = Math.round((fixed + RECLAME_2027 - other) / (1 - cogsR - varR));
const self = fs.readFileSync(new URL(import.meta.url), 'utf8');
const meta = [
  { label: 'model-2027.mjs', value: self, type: 'code', lang: 'javascript' },
  { label: 'Intrare', value: 'balanțele SAGA ianuarie–noiembrie 2026 (Eurotax, baza din 01.12.2026)' },
  { label: 'Cost marfă / cifră de afaceri', value: (cogsR * 100).toFixed(1) + ' %' },
  { label: 'Costuri variabile / cifră de afaceri', value: (varR * 100).toFixed(1) + ' %' },
  { label: 'Prag de rentabilitate 2027 (cifră de afaceri)', value: String(pragCA) },
];
fs.writeFileSync('scenarii-2027.json', JSON.stringify({ rows: sc, meta }, null, 1));
const ani = [
  { an: '2022', cifra_afaceri: 0, profit_net: -7367, tip: 'bilanț ANAF' },
  { an: '2023', cifra_afaceri: 458778, profit_net: 70434, tip: 'bilanț ANAF' },
  { an: '2024', cifra_afaceri: 1536286, profit_net: -96995, tip: 'bilanț ANAF' },
  { an: '2025', cifra_afaceri: 2215591, profit_net: -153597, tip: 'bilanț ANAF' },
  { an: '2026E', cifra_afaceri: Math.round(ca26), profit_net: sc[0].rezultat_net, tip: 'estimare din SAGA' },
  { an: '2027E', cifra_afaceri: sc[1].cifra_afaceri, profit_net: sc[1].rezultat_net, tip: 'estimare: reclame 4.000/lună, +10 %' },
];
ani.forEach((a, i) => { const p = ani[i - 1]; a.crestere_pct = p && p.cifra_afaceri > 0 ? Math.round((a.cifra_afaceri / p.cifra_afaceri - 1) * 1000) / 10 : null; });
fs.writeFileSync('prime-ani.json', JSON.stringify({ rows: ani, meta: [{ label: 'model-2027.mjs', value: self, type: 'code', lang: 'javascript' }, { label: 'Surse', value: '2022–2025: webservicesp.anaf.ro/bilant (CUI 46260823); 2026–2027: model din SAGA' }] }, null, 1));
console.log(JSON.stringify(sc.map(s => [s.scenariu, s.cifra_afaceri, s.rezultat_net])), pragCA);
