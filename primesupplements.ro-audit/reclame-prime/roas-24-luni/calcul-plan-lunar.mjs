// Calculul din spatele planului lunar de reclame 2027 (PLAN-LUNAR-RECLAME-2027.md, 17.12.2026).
// Pentru fiecare lună: bugetul pe campanie (lei/zi × zile), ROAS-ul real estimat al campaniei
// și vânzările estimate. Rezultatul pe prima comandă = vânzări × 17 % − cheltuială;
// cu clienții care revin (24 de luni, 70 % clienți noi) = vânzări × 0,245 − cheltuială
// (factorul reproduce tabelul §1.5 din ANALIZA-ROAS-RENTABIL-24-LUNI-2026-12-17.md).
// Rulare: node calcul-plan-lunar.mjs   → scrie calcul-plan-lunar-rezultat.json și tipărește tabelele.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const MARJA = 0.17, F24 = 0.245;
const PLAFON = { meta: 1400, openai: 300 };
const plafonGoogle = (m) => (m >= 7 ? 2600 : 2300); // din iulie: +300 de la ChatGPT, doar cu „da” (strategia §5 T2)

const C = {
  GW: ['google', 'Search Prime Whey (1 kg + 2 kg)'],
  GC: ['google', 'Search cremă de orez'],
  GK: ['google', 'Search creatină (spre micronizată)'],
  GB: ['google', 'Brand Protect'],
  GS: ['google', 'Shopping standard, marjă mare (nou)'],
  GR: ['google', 'Rezervă (doar campaniilor peste prag)'],
  MC: ['meta', 'Cremă de orez, public nou (+ postări IG)'],
  MW: ['meta', 'Public cald (test aprobat, max 5 lei/zi)'],
  OC: ['openai', 'ChatGPT cremă de orez'],
};

// [cheie, segmente [[lei/zi, zile]...] sau {max, folosit}, ROAS real estimat]
const L = {
  1: { zile: 31, r: [['GW', [[25, 31]], 5.2], ['GC', [[12, 31]], 5.0], ['GK', [[8, 31]], 2.5], ['GB', [[15, 31]], 3.4], ['GR', { folosit: 200 }, 4.8], ['MC', [[45, 31]], 2.6], ['OC', { max: 150, folosit: 150 }, 0]] },
  2: { zile: 28, r: [['GW', [[25, 28]], 5.2], ['GC', [[12, 28]], 5.0], ['GK', [[8, 28]], 3.0], ['GB', [[7, 28]], 4.0], ['GR', { folosit: 400 }, 4.8], ['MC', [[45, 28]], 2.9], ['OC', { max: 150, folosit: 150 }, 0]] },
  3: { zile: 31, r: [['GW', [[30, 31]], 5.0], ['GC', [[15, 31]], 4.9], ['GK', [[8, 31]], 3.5], ['GB', [[7, 31]], 4.2], ['GR', { folosit: 300 }, 4.8], ['MC', [[40, 31]], 3.3], ['MW', [[5, 31]], 7.0], ['OC', { max: 150, folosit: 150 }, 0]] },
  4: { zile: 30, r: [['GW', [[32, 30]], 5.2], ['GC', [[16, 30]], 5.1], ['GK', [[8, 30]], 4.5], ['GB', [[7, 30]], 4.2], ['GR', { folosit: 300 }, 5.0], ['MC', [[40, 30]], 3.4], ['MW', [[5, 30]], 7.5], ['OC', { max: 150, folosit: 150 }, 0]] },
  5: { zile: 31, r: [['GW', [[32, 31]], 5.3], ['GC', [[16, 31]], 5.2], ['GK', [[8, 31]], 4.5], ['GB', [[7, 31]], 4.2], ['GR', { folosit: 300 }, 5.0], ['MC', [[40, 31]], 3.5], ['MW', [[5, 31]], 7.5], ['OC', { max: 150, folosit: 150 }, 0]] },
  6: { zile: 30, r: [['GW', [[34, 30]], 5.4], ['GC', [[17, 30]], 5.3], ['GK', [[8, 30]], 4.6], ['GB', [[7, 30]], 4.2], ['GR', { folosit: 300 }, 5.0], ['MC', [[40, 30]], 3.6], ['MW', [[5, 30]], 7.5], ['OC', { max: 150, folosit: 150 }, 0]] },
  7: { zile: 31, r: [['GW', [[38, 31]], 5.5], ['GC', [[18, 31]], 5.4], ['GK', [[8, 31]], 4.6], ['GB', [[7, 31]], 4.2], ['GR', { folosit: 300 }, 5.0], ['MC', [[40, 31]], 3.6], ['MW', [[5, 31]], 7.5]] },
  8: { zile: 31, r: [['GW', [[38, 31]], 5.6], ['GC', [[18, 31]], 5.5], ['GK', [[8, 31]], 4.6], ['GB', [[7, 31]], 4.2], ['GR', { folosit: 100 }, 5.0], ['MC', [[40, 17]], 3.6], ['MW', [[5, 17]], 7.5]] },
  9: { zile: 30, r: [['GW', [[38, 30]], 5.8], ['GC', [[18, 30]], 5.6], ['GK', [[8, 30]], 4.7], ['GB', [[7, 30]], 4.2], ['GS', [[10, 30]], 3.5], ['GR', { folosit: 100 }, 5.2], ['MC', [[40, 30]], 3.7], ['MW', [[5, 30]], 7.5]] },
  10: { zile: 31, r: [['GW', [[38, 31]], 5.9], ['GC', [[18, 31]], 5.7], ['GK', [[8, 31]], 4.8], ['GB', [[7, 31]], 4.2], ['GS', [[10, 31]], 4.3], ['GR', { folosit: 50 }, 5.2], ['MC', [[40, 31]], 3.8], ['MW', [[5, 31]], 7.5]] },
  11: { zile: 30, r: [['GW', [[38, 30]], 5.6], ['GC', [[18, 30]], 5.5], ['GK', [[8, 30]], 4.6], ['GB', [[7, 30]], 4.0], ['GS', [[12, 30]], 4.5], ['GR', { folosit: 0 }, 5.2], ['MC', [[40, 30]], 3.6], ['MW', [[5, 30]], 7.5]] },
  12: { zile: 31, r: [['GW', [[38, 20], [25, 11]], 6.0], ['GC', [[18, 20], [12, 11]], 5.8], ['GK', [[8, 31]], 4.7], ['GB', [[7, 31]], 4.2], ['GS', [[12, 20], [8, 11]], 4.8], ['GR', { folosit: 0 }, 5.2], ['MC', [[40, 20], [20, 11]], 3.8], ['MW', [[5, 31]], 7.5]] },
};

const LUNI = ['', 'Ianuarie', 'Februarie', 'Martie', 'Aprilie', 'Mai', 'Iunie', 'Iulie', 'August', 'Septembrie', 'Octombrie', 'Noiembrie', 'Decembrie'];
const nf = (v, d = 0) => v.toLocaleString('ro-RO', { minimumFractionDigits: d, maximumFractionDigits: d });
const rez = { _sursa: 'calcul-plan-lunar.mjs, 17.12.2026: ipoteze de ROAS real pe campanie (vezi PLAN-LUNAR-RECLAME-2027.md §3); marja 17 %, factor 24 de luni 0,245', luni: [] };

for (let m = 1; m <= 12; m++) {
  const { zile, r } = L[m];
  const pePlat = { meta: 0, google: 0, openai: 0 };
  const randuri = [];
  for (const [k, seg, roas] of r) {
    if (k === 'GR') continue;
    const [plat, nume] = C[k];
    const max = Array.isArray(seg) ? seg.reduce((s, [lei, z]) => s + lei * z, 0) : seg.max;
    const folosit = Array.isArray(seg) ? max : seg.folosit;
    const leiZi = Array.isArray(seg) ? seg.map(([lei, z]) => (seg.length > 1 ? `${lei} (${z} z)` : `${lei}`)).join(' / ') : '–';
    pePlat[plat] += max;
    randuri.push({ k, plat, nume, leiZi, max, folosit, roas, vanzari: folosit * roas });
  }
  const gr = r.find(([k]) => k === 'GR');
  if (gr) {
    const max = Math.max(0, plafonGoogle(m) - pePlat.google);
    const folosit = Math.min(max, gr[1].folosit);
    randuri.push({ k: 'GR', plat: 'google', nume: C.GR[1], leiZi: '–', max, folosit, roas: gr[2], vanzari: folosit * gr[2] });
    pePlat.google += max;
  }
  const ordine = Object.keys(C);
  randuri.sort((a, b) => ordine.indexOf(a.k) - ordine.indexOf(b.k));
  if (pePlat.meta > PLAFON.meta || pePlat.google > plafonGoogle(m) || pePlat.openai > PLAFON.openai) throw new Error(`plafon depășit în luna ${m}`);
  const chelt = randuri.reduce((s, x) => s + x.folosit, 0), vanz = randuri.reduce((s, x) => s + x.vanzari, 0);
  const pf = (p) => randuri.filter((x) => x.plat === p).reduce((s, x) => s + x.folosit, 0);
  const lun = { luna: m, nume: LUNI[m], zile, plafon: { meta: PLAFON.meta, google: plafonGoogle(m), openai: m >= 7 ? 0 : PLAFON.openai }, bugetMax: pePlat, cheltuitEstimat: { meta: pf('meta'), google: pf('google'), openai: pf('openai'), total: chelt }, vanzariEstimate: Math.round(vanz), roas: +(vanz / chelt).toFixed(2), rezultatPrimaComanda: Math.round(vanz * MARJA - chelt), rezultat24Luni: Math.round(vanz * F24 - chelt), campanii: randuri };
  rez.luni.push(lun);
}
const T = [[1, 3], [4, 6], [7, 9], [10, 12], [1, 12]].map(([a, b]) => {
  const ls = rez.luni.filter((l) => l.luna >= a && l.luna <= b);
  const ch = ls.reduce((s, l) => s + l.cheltuitEstimat.total, 0), v = ls.reduce((s, l) => s + l.vanzariEstimate, 0);
  return { de: a, pana: b, cheltuit: Math.round(ch), vanzari: v, roas: +(v / ch).toFixed(2), rezultatPrimaComanda: Math.round(v * MARJA - ch), rezultat24Luni: Math.round(v * F24 - ch) };
});
rez.perioade = T;
fs.writeFileSync(path.join(here, 'calcul-plan-lunar-rezultat.json'), JSON.stringify(rez, null, 1));

// Tabelele markdown (lipite în plan)
for (const l of rez.luni) {
  console.log(`\n### TABEL ${l.luna}`);
  console.log('| Platformă | Campanie | Lei/zi | Buget în lună | ROAS real estimat | Vânzări estimate |');
  console.log('|---|---|---:|---:|---:|---:|');
  for (const x of l.campanii) {
    const plat = { google: 'Google', meta: 'Meta', openai: 'ChatGPT' }[x.plat];
    const buget = x.k === 'GR' ? `până la ${nf(x.max)} (estimat ${nf(x.folosit)})` : x.k === 'OC' ? `≤ ${nf(x.max)}` : nf(x.max);
    console.log(`| ${plat} | ${x.nume} | ${x.leiZi} | ${buget} | ${x.roas ? nf(x.roas, 1) : '0'} | ${nf(Math.round(x.vanzari))} |`);
  }
  console.log(`| | **Total (plafon ${nf(l.plafon.meta)} / ${nf(l.plafon.google)} / ${nf(l.plafon.openai)})** | | **${nf(Math.round(l.cheltuitEstimat.total))}** | **${nf(l.roas, 2)}** | **${nf(l.vanzariEstimate)}** |`);
}
console.log('\n### AN');
for (const l of rez.luni) console.log(`| ${l.nume} | ${l.zile} | ${nf(l.cheltuitEstimat.meta)} | ${nf(l.cheltuitEstimat.google)} | ${nf(l.cheltuitEstimat.openai)} | ${nf(Math.round(l.cheltuitEstimat.total))} | ${nf(l.vanzariEstimate)} | ${nf(l.roas, 2)} | ${nf(l.rezultatPrimaComanda)} | ${nf(l.rezultat24Luni)} |`);
console.log('\n### PERIOADE');
for (const t of T) console.log(JSON.stringify(t));
