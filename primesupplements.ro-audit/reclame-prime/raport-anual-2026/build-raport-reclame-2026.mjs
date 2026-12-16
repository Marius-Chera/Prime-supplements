// Raportul „Reclame Meta + Google 2026: perioada Cleverly față de după, și estimări 2027” (16.12.2026).
// Rulare: node build-raport-reclame-2026.mjs
// Citește date/*.json (salvate pe 16.12.2026 din Reclame Prime, Shopify Analytics, Total Admin și SAGA)
// și scrie raport-reclame-2026.html + Prime_Supplements_Raport_Reclame_2026.pdf (Chrome headless) în acest folder.
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const J = (f) => JSON.parse(fs.readFileSync(path.join(here, 'date', f), 'utf8'));
const d = J('shopify-si-contabilitate-2026-12-16.json');
const app = J('reclame-prime-monthly-2026-12-16.json');
const camp = J('reclame-prime-campanii-pe-luni-2026-12-16.json');

// ---------- formatare ----------
const nf = (v, dd = 0) => v == null || !isFinite(v) ? '–' : Number(v).toLocaleString('ro-RO', { minimumFractionDigits: dd, maximumFractionDigits: dd });
const sg = (v, dd = 0) => (v < 0 ? '−' : v > 0 ? '+' : '') + nf(Math.abs(v), dd);
const pc = (v, dd = 0) => (v < 0 ? '−' : v > 0 ? '+' : '') + nf(Math.abs(v * 100), dd) + ' %';
const lei = (v) => nf(v) + ' lei';
const mii = (v) => nf(v / 1000) + ' mii lei';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const S = (a, i0 = 0, i1 = a.length) => a.slice(i0, i1).reduce((x, y) => x + y, 0);
const cls = (v) => v >= 0 ? 'pos' : 'neg';

const C_G = '#2f62b3', C_M = '#d97a1a', C_O = '#8e5bc9', C_FEE = '#9aa1ac', RED = '#ec1e24', POS = '#13875f', NEG = '#d6303a', INK = '#1d2433', MUTED = '#5b6474', GRID = '#e3e6ea';

// ---------- indicatori de bază ----------
const MARJA = app.margin / 100;                  // 17 % din comanda cu TVA (Reclame Prime, calculată pe 19.11)
const PRAG = app.breakeven;                       // 5,88
const MARJA_CONT = 0.282 * (1 - 0.155);           // 28,2 % după marfă și curier (SAGA, raportul din 15.12), raportat la vânzarea cu TVA
const PRAG_CONT = 1 / MARJA_CONT;                 // ≈ 4,2 (3,55 fără TVA)
const N = 12;
const idx = [...Array(N).keys()];
const spend = idx.map((i) => d.spend_meta[i] + d.spend_google[i] + d.spend_openai[i]);
const cost = idx.map((i) => spend[i] + d.onorariu_cleverly[i]);
const platV = idx.map((i) => d.platforma_valoare_meta[i] + d.platforma_valoare_google[i]);

// calibrarea UTM → ultimul clic real (octombrie: singura lună întreagă cu campaniile Cleverly și cu ambele măsurători)
const oct = d.ultimclic_app['oct.'];
const K_G = oct.google[1] / d.utm_google_vanzari[9];   // gclid fără UTM
const K_M = oct.meta[1] / d.utm_meta_vanzari[9];       // fbclid fără UTM
const realEst = idx.map((i) => {
  const a = d.ultimclic_app[d.luni[i]];
  if (a) return { g: a.google[1], m: a.meta[1], exact: true };
  return { g: d.utm_google_vanzari[i] * K_G, m: d.utm_meta_vanzari[i] * K_M, exact: false };
});
const realTot = realEst.map((r) => r.g + r.m);

function perioada(nume, i0, i1, extra = {}) {
  const z = S(d.zile, i0, i1), sp = S(spend, i0, i1), fee = S(d.onorariu_cleverly, i0, i1);
  const sg_ = S(d.spend_google, i0, i1), sm = S(d.spend_meta, i0, i1);
  const rev = S(d.online_vanzari, i0, i1), nw = S(d.comenzi_clienti_noi, i0, i1);
  const ug = S(d.utm_google_vanzari, i0, i1), um = S(d.utm_meta_vanzari, i0, i1);
  const rg = realEst.slice(i0, i1).reduce((a, r) => a + r.g, 0), rm = realEst.slice(i0, i1).reduce((a, r) => a + r.m, 0);
  const pv = S(platV, i0, i1), ses = S(d.sesiuni, i0, i1), sc = S(d.sesiuni_cu_comanda, i0, i1);
  return {
    nume, z, sp, fee, rev, nw, ug, um, rg, rm, pv, ses, sc, sg: sg_, sm, ...extra,
    spZi: sp / z, costZi: (sp + fee) / z, revZi: rev / z, nwZi: nw / z,
    mer: rev / sp, merFee: rev / (sp + fee), roasUtm: (ug + um) / sp, roasReal: (rg + rm) / sp,
    roasG: rg / sg_, roasM: rm / sm, roasPlat: pv / sp, cac: (sp + fee) / nw, conv: sc / ses,
    profit: (rg + rm) * MARJA - sp - fee, profitZi: ((rg + rm) * MARJA - sp - fee) / z,
  };
}
const P = [
  perioada('Cleverly, ian.–sept.', 0, 9, { tip: 'cl' }),
  perioada('Cleverly, iun.–sept.', 5, 9, { tip: 'cl' }),
  perioada('Octombrie (tranziție)', 9, 10, { tip: 'tr' }),
  perioada('Noiembrie', 10, 11, { tip: 'noi' }),
  perioada('Decembrie 1–15', 11, 12, { tip: 'noi' }),
];
const [PC, PC4, PO, PN, PD] = P;

// anul 2025 / creștere
const Y25 = d.online_2025_vanzari;
const yoy = idx.map((i) => i < 11 ? d.online_vanzari[i] / Y25[i] - 1 : d.online_vanzari[11] / d.dec_2025_1_15.vanzari - 1);
const ian_nov26 = S(d.online_vanzari, 0, 11), ian_nov25 = S(Y25, 0, 11);

// decembrie întreg, estimat
const decH2H1_25 = (Y25[11] - d.dec_2025_1_15.vanzari) / d.dec_2025_1_15.vanzari;
const DEC_EST = d.online_vanzari[11] * (1 + decH2H1_25);
const decApp = app.months.find((m) => m.month === '2026-12');
const DEC_SPEND_EST = decApp.projected.spend;
const DEC_REAL_EST = decApp.projected.realRevenue;
const AN26 = {
  rev: ian_nov26 + DEC_EST,
  sp: S(spend, 0, 11) + DEC_SPEND_EST,
  fee: S(d.onorariu_cleverly),
  real: S(realTot, 0, 11) + DEC_REAL_EST,
};
AN26.cost = AN26.sp + AN26.fee;
AN26.adProfit = AN26.real * MARJA - AN26.cost;
AN26.contribDupaReclame = AN26.rev * MARJA - AN26.cost;
AN26.nonAd = AN26.rev - AN26.real;

// ---------- 2027 ----------
const BUGET27 = 48000;
const SC = [
  { nume: 'Prudent', g: 0.03, roas: 2.5, note: 'vânzările fără reclame cresc doar 3 %; reclamele rămân la ROAS 2,5' },
  { nume: 'De bază', g: 0.10, roas: 3.5, note: 'vânzările fără reclame cresc 10 % (în 2026 magazinul a crescut 14,8 % pe ian.–nov.); ROAS real 3,5 (decembrie: 3,02; campaniile Search: 5–6)' },
  { nume: 'Optimist', g: 0.18, roas: 5.0, note: 'SEO, AI și afiliații continuă ritmul din toamnă (+18 %); bugetul merge doar la campaniile de lângă prag (ROAS 5)' },
].map((s) => {
  const nonAd = AN26.nonAd * (1 + s.g), ad = BUGET27 * s.roas, rev = nonAd + ad;
  return { ...s, nonAd, ad, rev, cresc: rev / AN26.rev - 1, adProfit: ad * MARJA - BUGET27, contrib: rev * MARJA - BUGET27 };
});
const SCAD_MAX = 1 - (AN26.contribDupaReclame + BUGET27) / MARJA / AN26.rev;
const seas = idx.map((i) => (i < 11 ? d.online_vanzari[i] : DEC_EST) / AN26.rev);
const LUNI27 = ['ian.', 'feb.', 'mar.', 'apr.', 'mai', 'iun.', 'iul.', 'aug.', 'sept.', 'oct.', 'nov.', 'dec.'];

// ---------- campanii ----------
function agregat(luni) {
  const m = new Map();
  for (const l of luni) for (const c of camp[l].campaigns || []) {
    if (!(c.spend > 0.5)) continue;
    const k = c.platform + '|' + c.name;
    const o = m.get(k) || { platform: c.platform, name: c.name, spend: 0, clicks: 0, impr: 0, conv: 0, val: 0, luni: 0 };
    o.spend += c.spend; o.clicks += c.clicks; o.impr += c.impressions; o.conv += c.conv; o.val += c.val; o.luni++;
    m.set(k, o);
  }
  return [...m.values()].sort((a, b) => b.spend - a.spend);
}
const L_CL = ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09', '2026-10'];
const campCL = agregat(L_CL);
const fara = (re) => campCL.filter((c) => re.test(c.name)).reduce((a, c) => a + c.spend, 0);
const TRAFIC = fara(/Trafic|Awareness/i), BRAND = fara(/Brand Protect/), PMAX = fara(/PMax/i);
const SUPP = fara(/Supplements General/);
const decCamp = decApp.campaigns;

// ---------- grafice SVG (statice, pentru tipar) ----------
function stack(rows, { W = 720, H = 250, series, fmt, total } = {}) {
  const m = { t: 22, b: 28, l: 6, r: 6 }, n = rows.length, bw = (W - m.l - m.r) / n;
  const max = Math.max(...rows.map((r) => series.reduce((a, s) => a + s.val(r), 0)));
  const y = (v) => (H - m.b) - v / max * (H - m.t - m.b);
  let out = '';
  rows.forEach((r, i) => {
    const x = m.l + i * bw + bw * 0.18, w = bw * 0.64; let acc = 0;
    series.forEach((s) => {
      const v = s.val(r); if (v <= 0) return;
      const y0 = y(acc), y1 = y(acc + v); acc += v;
      const h = Math.max(0.5, y0 - y1 - 2);
      out += `<rect x="${x}" y="${y1}" width="${w}" height="${h}" fill="${s.color}" ${s.hatch ? 'fill-opacity=".45"' : ''}/>`;
      if (s.hatch) out += `<rect x="${x}" y="${y1}" width="${w}" height="${h}" fill="url(#hatch)"/>`;
    });
    out += `<text x="${x + w / 2}" y="${y(acc) - 5}" text-anchor="middle" class="val">${fmt(total(r))}</text>`;
    out += `<text x="${x + w / 2}" y="${H - 9}" text-anchor="middle" class="lab">${esc(r.lab)}</text>`;
  });
  const leg = series.map((s) => `<span class="lg"><i style="background:${s.color}${s.hatch ? ';opacity:.6' : ''}"></i>${esc(s.name)}</span>`).join('');
  return `<div class="legend">${leg}</div><svg viewBox="0 0 ${W} ${H}" class="chart"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#5b6474" stroke-width="1.2"/></pattern></defs>${out}<line x1="0" x2="${W}" y1="${H - m.b}" y2="${H - m.b}" stroke="#9aa1ac"/></svg>`;
}
function vbars(rows, { W = 720, H = 220, val, label, fmt, color, ref, refLab } = {}) {
  const vals = rows.map(val), max = Math.max(0, ...vals, ref || 0), min = Math.min(0, ...vals);
  const neg = max <= 0;   // toate valorile negative: etichetele de categorie merg sus, deasupra liniei de zero
  const m = { t: neg ? 26 : 20, b: neg ? 22 : min < 0 ? 40 : 26, l: 6, r: 6 }, n = rows.length, bw = (W - m.l - m.r) / n;
  const y = (v) => m.t + (max - v) / (max - min || 1) * (H - m.t - m.b);
  const z = y(0);
  const labY = neg ? 14 : H - 8;
  const refL = ref ? `<line x1="0" x2="${W}" y1="${y(ref)}" y2="${y(ref)}" stroke="${RED}" stroke-dasharray="5 4" stroke-width="1.5"/><text x="${W - 4}" y="${y(ref) - 5}" text-anchor="end" class="ref">${esc(refLab)}</text>` : '';
  return `<svg viewBox="0 0 ${W} ${H}" class="chart">${rows.map((r, i) => {
    const v = vals[i], x = m.l + i * bw + bw * 0.2, w = bw * 0.6, top = Math.min(y(v), z), h = Math.max(1, Math.abs(y(v) - z));
    const ly = v >= 0 ? top - 5 : top + h + 12;
    return `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="3" fill="${color(r, v)}"/>
      <text x="${x + w / 2}" y="${ly}" text-anchor="middle" class="val">${fmt(v, r)}</text>
      <text x="${x + w / 2}" y="${labY}" text-anchor="middle" class="lab">${esc(label(r))}</text>`;
  }).join('')}<line x1="0" x2="${W}" y1="${z}" y2="${z}" stroke="#9aa1ac"/>${refL}</svg>`;
}
function pair(rows, { W = 720, H = 230, a, b, fmt } = {}) {
  const m = { t: 20, b: 26, l: 6, r: 6 }, n = rows.length, bw = (W - m.l - m.r) / n;
  const max = Math.max(...rows.map((r) => Math.max(a.val(r) || 0, b.val(r) || 0)));
  const y = (v) => (H - m.b) - v / max * (H - m.t - m.b);
  const leg = [a, b].map((s) => `<span class="lg"><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('');
  return `<div class="legend">${leg}</div><svg viewBox="0 0 ${W} ${H}" class="chart">${rows.map((r, i) => {
    const x0 = m.l + i * bw + bw * 0.12, w = bw * 0.36;
    return [a, b].map((s, k) => {
      const v = s.val(r); if (v == null) return '';
      const x = x0 + k * (w + 2);
      return `<rect x="${x}" y="${y(v)}" width="${w}" height="${(H - m.b) - y(v)}" rx="2" fill="${s.color}"/>` + (s.show ? `<text x="${x + w / 2}" y="${y(v) - 4}" text-anchor="middle" class="val sm">${fmt(v)}</text>` : '');
    }).join('') + `<text x="${x0 + w + 1}" y="${H - 8}" text-anchor="middle" class="lab">${esc(r.lab)}</text>`;
  }).join('')}<line x1="0" x2="${W}" y1="${H - m.b}" y2="${H - m.b}" stroke="#9aa1ac"/></svg>`;
}

const rowsM = idx.map((i) => ({ i, lab: d.luni[i].replace(' 1–15', '*') }));
const colP = (r) => r.tip === 'cl' ? '#7d8593' : r.tip === 'tr' ? '#b8a46a' : POS;
const colM = (r) => r.i < 9 ? '#7d8593' : r.i === 9 ? '#b8a46a' : POS;
const scurt = (p) => p.nume.replace('Cleverly, ', 'Cl. ').replace(' (tranziție)', '').replace('Decembrie', 'Dec.');

// ---------- HTML ----------
const tdN = (v, dd = 0) => `<td class="n">${nf(v, dd)}</td>`;
const tabelLunar = `<table class="t">
<thead><tr><th>Luna 2026</th><th>Meta</th><th>Google</th><th>ChatGPT</th><th>Onorariu agenție</th><th>Cost total</th><th>Vânzări online</th><th>MER</th><th>Comenzi clienți noi</th><th>Cost / client nou</th><th>ROAS real*</th><th>ROAS raportat de platforme</th></tr></thead><tbody>
${idx.map((i) => `<tr class="${i < 9 ? 'cl' : i === 9 ? 'tr' : 'nou'}"><td>${d.luni[i]}</td>${tdN(d.spend_meta[i])}${tdN(d.spend_google[i])}${tdN(d.spend_openai[i])}${tdN(d.onorariu_cleverly[i])}${tdN(cost[i])}${tdN(d.online_vanzari[i])}${tdN(d.online_vanzari[i] / spend[i], 1)}${tdN(d.comenzi_clienti_noi[i])}${tdN(cost[i] / d.comenzi_clienti_noi[i])}<td class="n">${nf(realTot[i] / spend[i], 2)}${realEst[i].exact ? '' : '<sup>e</sup>'}</td>${tdN(platV[i] / spend[i], 1)}</tr>`).join('')}
<tr class="tot"><td>Total 1.01–15.12</td>${tdN(S(d.spend_meta))}${tdN(S(d.spend_google))}${tdN(S(d.spend_openai))}${tdN(S(d.onorariu_cleverly))}${tdN(S(cost))}${tdN(S(d.online_vanzari))}${tdN(S(d.online_vanzari) / S(spend), 1)}${tdN(S(d.comenzi_clienti_noi))}${tdN(S(cost) / S(d.comenzi_clienti_noi))}${tdN(S(realTot) / S(spend), 2)}${tdN(S(platV) / S(spend), 1)}</tr>
</tbody></table>
<p class="note">Gri = perioada Cleverly; galben = octombrie, luna de tranziție (Cleverly plătită toată luna, agenția scoasă din Meta pe 18.10); verde = după Cleverly. <b>MER</b> = toate vânzările magazinului online ÷ cheltuiala pe reclame (fără onorariu). <b>Cost / client nou</b> = cost total (reclame + onorariu) ÷ comenzile clienților noi din toate sursele. *<b>ROAS real</b> = vânzările din comenzile Shopify venite după ultimul clic pe o reclamă ÷ cheltuială. Din octombrie e măsurat exact de Reclame Prime (UTM + gclid + fbclid); înainte (<sup>e</sup>) e estimat din comenzile cu UTM plătit, corectat cu raportul din octombrie (Google ×${nf(K_G, 2)}, Meta ×${nf(K_M, 2)}). Decembrie: 1–15.</p>`;

const tabelPerioade = `<table class="t big">
<thead><tr><th>Pe zi, în medie</th>${P.map((p) => `<th class="${p.tip}">${esc(p.nume)}</th>`).join('')}</tr></thead><tbody>
<tr><td>Cheltuială reclame / zi</td>${P.map((p) => tdN(p.spZi)).join('')}</tr>
<tr><td>+ onorariu agenție / zi</td>${P.map((p) => tdN(p.fee / p.z)).join('')}</tr>
<tr class="b"><td>Cost total / zi</td>${P.map((p) => tdN(p.costZi)).join('')}</tr>
<tr><td>Vânzări din reclame / zi (ultimul clic)</td>${P.map((p) => tdN((p.rg + p.rm) / p.z)).join('')}</tr>
<tr class="b"><td>ROAS real (prag: ${nf(PRAG, 2)})</td>${P.map((p) => tdN(p.roasReal, 2)).join('')}</tr>
<tr><td>&nbsp;&nbsp;Google</td>${P.map((p) => tdN(p.roasG, 2)).join('')}</tr>
<tr><td>&nbsp;&nbsp;Meta</td>${P.map((p) => tdN(p.roasM, 2)).join('')}</tr>
<tr><td>ROAS raportat de platforme</td>${P.map((p) => tdN(p.roasPlat, 1)).join('')}</tr>
<tr class="b"><td>Rezultatul reclamelor / zi (marjă 17 %)</td>${P.map((p) => `<td class="n ${cls(p.profitZi)}">${sg(p.profitZi)}</td>`).join('')}</tr>
<tr><td>Vânzări online / zi (toate sursele)</td>${P.map((p) => tdN(p.revZi)).join('')}</tr>
<tr class="b"><td>MER (vânzări ÷ reclame)</td>${P.map((p) => tdN(p.mer, 1)).join('')}</tr>
<tr><td>Comenzi clienți noi / zi</td>${P.map((p) => tdN(p.nwZi, 1)).join('')}</tr>
<tr class="b"><td>Cost total / client nou</td>${P.map((p) => tdN(p.cac)).join('')}</tr>
<tr><td>Rata de conversie a site-ului</td>${P.map((p) => `<td class="n">${nf(p.conv * 100, 2)} %</td>`).join('')}</tr>
</tbody></table>`;

const platNume = (p) => p === 'google' ? 'Google' : p === 'meta' ? 'Meta' : 'ChatGPT';
const platCul = (p) => p === 'google' ? C_G : p === 'meta' ? C_M : C_O;
const tabelCampCL = `<table class="t"><thead><tr><th>Campanie (ian.–oct. 2026)</th><th>Platformă</th><th>Luni</th><th>Cheltuit</th><th>Clicuri</th><th>Conversii raportate</th><th>Valoare raportată</th><th>ROAS raportat</th></tr></thead><tbody>${campCL.map((c) => `<tr><td><span class="dot" style="background:${platCul(c.platform)}"></span>${esc(c.name)}</td><td>${platNume(c.platform)}</td>${tdN(c.luni)}${tdN(c.spend)}${tdN(c.clicks)}${tdN(c.conv)}${tdN(c.val)}${tdN(c.val / c.spend, 1)}</tr>`).join('')}</tbody></table>`;
const tabelDec = `<table class="t"><thead><tr><th>Campanie (1–15.12.2026)</th><th>Platformă</th><th>Cheltuit</th><th>Vânzări reale</th><th>ROAS real</th><th>ROAS raportat</th><th>Rezultat (marjă 17 %)</th></tr></thead><tbody>${decCamp.map((c) => `<tr><td><span class="dot" style="background:${platCul(c.platform)}"></span>${esc(c.name)}</td><td>${platNume(c.platform)}</td>${tdN(c.spend)}${tdN(c.realRevenue)}<td class="n ${c.roasReal >= PRAG - 0.3 ? 'pos' : c.roasReal >= 3 ? '' : 'neg'}">${nf(c.roasReal, 2)}${c.estimated ? '<sup>e</sup>' : ''}</td>${tdN(c.roasPlatform, 2)}<td class="n ${cls(c.profit)}">${sg(c.profit)}</td></tr>`).join('')}</tbody></table>`;

const tabelScen = `<table class="t big"><thead><tr><th></th><th>2026 (estimat întreg)</th>${SC.map((s) => `<th>${s.nume} 2027</th>`).join('')}</tr></thead><tbody>
<tr><td>Vânzări online fără reclame</td>${tdN(AN26.nonAd)}${SC.map((s) => tdN(s.nonAd)).join('')}</tr>
<tr><td>Vânzări din reclame (ultimul clic)</td>${tdN(AN26.real)}${SC.map((s) => tdN(s.ad)).join('')}</tr>
<tr class="b"><td>Vânzări online totale</td>${tdN(AN26.rev)}${SC.map((s) => tdN(s.rev)).join('')}</tr>
<tr><td>&nbsp;&nbsp;față de 2026</td><td class="n">–</td>${SC.map((s) => `<td class="n ${cls(s.cresc)}">${pc(s.cresc, 1)}</td>`).join('')}</tr>
<tr><td>Cost reclame</td>${tdN(AN26.sp)}${SC.map(() => tdN(BUGET27)).join('')}</tr>
<tr><td>Onorariu agenție</td>${tdN(AN26.fee)}${SC.map(() => tdN(0)).join('')}</tr>
<tr><td>ROAS real</td>${tdN(AN26.real / AN26.sp, 2)}${SC.map((s) => tdN(s.roas, 1)).join('')}</tr>
<tr class="b"><td>Rezultatul reclamelor (marjă 17 %)</td><td class="n neg">${sg(AN26.adProfit)}</td>${SC.map((s) => `<td class="n ${cls(s.adProfit)}">${sg(s.adProfit)}</td>`).join('')}</tr>
<tr class="b"><td>Contribuție după reclame (17 % din vânzări − reclame − agenție)</td>${tdN(AN26.contribDupaReclame)}${SC.map((s) => tdN(s.contrib)).join('')}</tr>
<tr><td>&nbsp;&nbsp;față de 2026</td><td class="n">–</td>${SC.map((s) => `<td class="n ${cls(s.contrib - AN26.contribDupaReclame)}">${sg(s.contrib - AN26.contribDupaReclame)}</td>`).join('')}</tr>
</tbody></table>`;

const baza = SC[1];
const tabel27 = `<table class="t"><thead><tr><th>2027, scenariul de bază</th>${LUNI27.map((l) => `<th>${l}</th>`).join('')}<th>Total</th></tr></thead><tbody>
<tr class="b"><td>Vânzări online</td>${seas.map((s) => tdN(baza.rev * s / 1000)).join('')}${tdN(baza.rev / 1000)}</tr>
<tr><td>Vânzări 2026 (comparație)</td>${idx.map((i) => tdN((i < 11 ? d.online_vanzari[i] : DEC_EST) / 1000)).join('')}${tdN(AN26.rev / 1000)}</tr>
<tr><td>Reclame (plafon)</td>${LUNI27.map(() => tdN(4)).join('')}${tdN(48)}</tr>
<tr><td>Vânzări din reclame (ROAS 3,5)</td>${LUNI27.map(() => tdN(14)).join('')}${tdN(168)}</tr>
</tbody></table><p class="note">Mii de lei. Împărțirea pe luni urmează sezonalitatea din 2026 (decembrie 2026 estimat). Plafonul de 4.000 lei pe lună: Google 2.300, Meta 1.400, ChatGPT 300 (setate în Reclame Prime). Bugetul se folosește întreg doar dacă există campanii care trec de prag.</p>`;

const css = `
@page { size: A4; margin: 14mm 13mm 16mm; }
* { box-sizing: border-box; }
body { font-family: Poppins, 'Segoe UI', Arial, sans-serif; color: ${INK}; font-size: 10.2pt; line-height: 1.5; margin: 0; }
.cover { background: #000; color: #fff; padding: 26px 28px 22px; border-bottom: 5px solid ${RED}; }
.cover .k { color: ${RED}; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; font-size: 9pt; }
.cover h1 { font-size: 21pt; line-height: 1.2; margin: 6px 0 8px; }
.cover p { margin: 0; color: #d7dae0; font-size: 9.5pt; }
h2 { font-size: 14pt; margin: 22px 0 6px; padding-bottom: 4px; border-bottom: 2px solid ${INK}; page-break-after: avoid; }
h2 .nr { color: ${RED}; margin-right: 6px; }
h3 { font-size: 11pt; margin: 14px 0 4px; page-break-after: avoid; }
p { margin: 5px 0 7px; }
.verdict { border: 2px solid ${POS}; background: #eef8f3; padding: 12px 16px; margin: 14px 0; border-radius: 6px; page-break-inside: avoid; }
.verdict h3 { margin-top: 0; color: ${POS}; font-size: 12.5pt; }
.info { border-left: 4px solid ${C_G}; background: #eef3fb; padding: 8px 12px; margin: 10px 0; }
.kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 10px 0; }
.kpi { border: 1px solid ${GRID}; border-radius: 6px; padding: 8px 10px; page-break-inside: avoid; }
.kpi .l { font-size: 8pt; color: ${MUTED}; text-transform: uppercase; letter-spacing: .04em; }
.kpi .v { font-size: 15pt; font-weight: 700; }
.kpi .s { font-size: 8.2pt; color: ${MUTED}; }
table.t { width: 100%; border-collapse: collapse; font-size: 8.1pt; margin: 6px 0 4px; }
table.t.big { font-size: 8.8pt; }
table.t th { background: ${INK}; color: #fff; padding: 4px 5px; text-align: left; font-weight: 600; vertical-align: bottom; }
table.t th.cl { background: #5b6474; } table.t th.tr { background: #8a7a3f; } table.t th.noi { background: ${POS}; }
table.t td { padding: 3px 5px; border-bottom: 1px solid ${GRID}; vertical-align: top; }
table.t td.n { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
table.t tr.cl td:first-child { border-left: 4px solid #9aa1ac; } table.t tr.tr td:first-child { border-left: 4px solid #c9b46a; } table.t tr.nou td:first-child { border-left: 4px solid ${POS}; }
table.t tr.tot td, table.t tr.b td { font-weight: 700; }
table.t tr { page-break-inside: avoid; }
.pos { color: ${POS}; } .neg { color: ${NEG}; }
.note { font-size: 8pt; color: ${MUTED}; margin-top: 2px; }
.cap { font-weight: 600; font-size: 9.2pt; margin: 12px 0 2px; }
svg.chart { width: 100%; height: auto; display: block; }
svg .val { font-size: 10px; fill: ${INK}; font-weight: 600; } svg .val.sm { font-size: 8.5px; }
svg .lab { font-size: 10px; fill: ${MUTED}; } svg .ref { font-size: 10px; fill: ${RED}; font-weight: 600; }
.legend { font-size: 8.5pt; color: ${MUTED}; margin: 2px 0; } .lg { margin-right: 14px; white-space: nowrap; }
.lg i { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 5px; vertical-align: -1px; }
.dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 5px; }
ul, ol { margin: 4px 0 8px 18px; padding: 0; } li { margin: 2px 0; }
.pb { page-break-before: always; }
.box2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.small { font-size: 8.6pt; }
.foot { margin-top: 20px; font-size: 8pt; color: ${MUTED}; border-top: 1px solid ${GRID}; padding-top: 6px; }
`;

const imbunatatire = PD.roasReal / PC.roasReal - 1;
const html = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>Prime Supplements – Reclame 2026 și estimări 2027</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet"><style>${css}</style></head><body>
<div class="cover"><div class="k">Prime Supplements · raport intern</div>
<h1>Reclamele Meta și Google în 2026: perioada Cleverly față de după, și estimări pentru 2027</h1>
<p>Întocmit pe 16.12.2026 pentru Marius Chera. Date citite (doar citire) din Reclame Prime (Meta, Google, ChatGPT), Shopify Analytics, Total Admin (extrase bancare) și SAGA. Pentru acest raport nu s-a modificat nicio campanie și niciun buget.</p></div>

<div class="verdict"><h3>Răspunsul scurt: da, suntem în direcția bună. Nu suntem încă pe profit din reclame.</h3>
<ol>
<li><b>Pierdem mult mai puțini bani pe reclame.</b> Cu Cleverly (ian.–sept.), reclamele + onorariul au costat în medie <b>${lei(PC.costZi)} pe zi</b> și au avut un rezultat de <b>${sg(PC.profitZi)} lei pe zi</b> (vânzările din reclame × marja de 17 %, minus costul). În decembrie costă <b>${lei(PD.costZi)} pe zi</b>, cu un rezultat de <b>${sg(PD.profitZi)} lei pe zi</b>: pierderea zilnică e de ${nf(PC.profitZi / PD.profitZi, 1)} ori mai mică.</li>
<li><b>Fiecare leu de reclamă aduce mai mult.</b> ROAS-ul real (comenzi Shopify, nu ce spun platformele) a crescut de la ~${nf(PC.roasReal, 2)} cu Cleverly la <b>${nf(PD.roasReal, 2)}</b> în decembrie (${pc(imbunatatire)}). Google: ~${nf(PC.roasG, 2)} → ${nf(PD.roasG, 2)}. Meta: ~${nf(PC.roasM, 2)} → ${nf(PD.roasM, 2)}. Noiembrie a fost încă la nivelul Cleverly (${nf(PN.roasReal, 2)}): rulau tot campaniile vechi până pe 19.11, plus Black Friday și testul ChatGPT.</li>
<li><b>Magazinul nu a pierdut vânzări.</b> Noiembrie: ${lei(d.online_vanzari[10])} online, ${pc(yoy[10])} față de noiembrie 2025, cu ${pc(PN.spZi / PC4.spZi - 1)} cheltuială pe zi față de vara cu Cleverly. Decembrie 1–15: ${lei(d.online_vanzari[11])}, ${pc(yoy[11])} față de 1–15 decembrie 2025, cu ${pc(PD.spZi / PC4.spZi - 1)} cheltuială pe zi.</li>
<li><b>Un client nou ne costă mai puțin:</b> ${lei(PC.cac)} cu Cleverly (reclame + onorariu ÷ comenzile clienților noi), ${lei(PN.cac)} în noiembrie, ${lei(PD.cac)} în decembrie.</li>
<li><b>Ce nu merge încă:</b> ROAS-ul real (${nf(PD.roasReal, 2)}) e sub pragul de rentabilitate (${nf(PRAG, 2)}, sau ~${nf(PRAG_CONT, 1)} după contabilitate), deci reclamele tot nu se plătesc din prima comandă. Meta pe Prime Whey și creatină nu vinde. În decembrie vin mai puțini clienți noi pe zi decât în toamnă (${nf(PD.nwZi, 1)} față de ${nf(PC.nwZi, 1)} cu Cleverly), parțial din cauza sezonului: de urmărit în ianuarie.</li>
</ol>
<p class="small"><b>2027, pe scurt:</b> cu plafonul de 4.000 lei pe lună, reclamele și agenția scad de la ~${mii(AN26.cost)} (2026) la 48 mii lei. Chiar dacă vânzările online ar scădea cu până la <b>${nf(SCAD_MAX * 100)} %</b>, banii rămași după reclame ar fi aceiași ca în 2026. În scenariul de bază (vânzări ${pc(baza.cresc, 1)}), rămân în plus ~${mii(baza.contrib - AN26.contribDupaReclame)} pe an față de 2026.</p></div>

<div class="kpis">
<div class="kpi"><div class="l">Cost reclame + agenție / zi</div><div class="v">${nf(PC.costZi)} → ${nf(PD.costZi)}</div><div class="s">lei, Cleverly → decembrie</div></div>
<div class="kpi"><div class="l">ROAS real</div><div class="v">${nf(PC.roasReal, 2)} → ${nf(PD.roasReal, 2)}</div><div class="s">prag ${nf(PRAG, 2)}</div></div>
<div class="kpi"><div class="l">Cost / client nou</div><div class="v">${nf(PC.cac)} → ${nf(PD.cac)}</div><div class="s">lei, toate sursele</div></div>
<div class="kpi"><div class="l">Vânzări online vs. 2025</div><div class="v">${pc(yoy[10])} / ${pc(yoy[11])}</div><div class="s">noiembrie / 1–15 decembrie</div></div>
</div>

<h2><span class="nr">1</span>Ce comparăm și cum am numărat</h2>
<p><b>Perioadele.</b> Cleverly Digital Media a administrat campaniile Google Ads și Meta Ads (și campaniile de e-mail) până la sfârșitul lui octombrie 2026. Le comparăm astfel:</p>
<ul>
<li><b>Cleverly: ianuarie–septembrie 2026</b> (273 de zile). Separat și <b>iunie–septembrie</b>, ca să comparăm cu luni apropiate ca sezon.</li>
<li><b>Octombrie: tranziție.</b> Onorariul Cleverly s-a plătit pe toată luna, dar din 18.10 agenția a fost scoasă din Meta și s-au oprit campaniile de trafic și awareness. Pe Google au rulat tot campaniile lor.</li>
<li><b>După Cleverly: noiembrie și 1–15 decembrie.</b> Din 19.11 rulează campaniile noi, făcute și controlate din aplicația Reclame Prime. Pe 30.11 bugetele s-au tăiat la plafonul de 4.000 lei pe lună.</li>
</ul>
<p><b>Trei feluri de a număra vânzările „din reclame”</b>, foarte diferite între ele:</p>
<ol>
<li><b>Ce raportează platformele</b> (Meta, Google). Numără și oamenii care doar au văzut reclama, pe cei care au dat clic acum 7 zile și pe cei care ar fi cumpărat oricum; la Meta, cumpărarea a fost trimisă dublat până pe 26.11. De aceea, <b>pe tot anul platformele raportează de ${nf(S(platV) / S(realTot), 1)} ori mai multe vânzări decât vede Shopify</b>. Un raport care se uită doar aici arată mereu bine.</li>
<li><b>Comenzile Shopify cu UTM de reclamă plătită</b> (google/cpc, facebook/paid…). Există pe tot anul, deci sunt singura măsură identică pentru ambele perioade. Pierd însă comenzile venite doar cu gclid/fbclid.</li>
<li><b>Ultimul clic, măsurat de Reclame Prime</b> (UTM + gclid + fbclid, comandă cu comandă): cel mai corect, dar există doar din 20.09.2026. În octombrie, cu campaniile Cleverly și ambele măsuri, ultimul clic a găsit pe Google de <b>${nf(K_G, 2)}</b> ori și pe Meta de <b>${nf(K_M, 2)}</b> ori vânzările cu UTM. Cu aceste rapoarte am estimat ROAS-ul real din ianuarie–septembrie.</li>
</ol>
<p><b>Când se plătește o reclamă.</b> Din 100 de lei încasați (cu TVA) ne rămân ~17 lei după marfă, TVA, curier, ambalaj, comisioane și refuzuri (calculul din 19.11, setat în Reclame Prime). Deci 1 leu de reclamă trebuie să aducă <b>${nf(PRAG, 2)} lei</b> vânzări ca să se plătească din prima comandă. Cu marja din contabilitate (28,2 % după marfă și curier, raportul economic din 15.12), pragul e mai blând: ~${nf(PRAG_CONT, 1)} lei pe vânzarea cu TVA (3,55 fără TVA). Peste tot în raport calculez cu pragul strict, de 17 %.</p>
<p><b>Vânzări online</b> = canalul Online Store din Shopify. Comenzile B2B introduse din Total Admin (${lei(d.b2b_total_admin_vanzari[11])} în decembrie) sunt scoase, ca să nu umfle comparația.</p>

<h2 class="pb"><span class="nr">2</span>Anul 2026, lună cu lună</h2>
<div class="cap">Cât am plătit pe reclame în fiecare lună (lei; decembrie = 1–15)</div>
${stack(rowsM, {
  series: [
    { name: 'Google Ads', color: C_G, val: (r) => d.spend_google[r.i] },
    { name: 'Meta Ads', color: C_M, val: (r) => d.spend_meta[r.i] },
    { name: 'ChatGPT Ads', color: C_O, val: (r) => d.spend_openai[r.i] },
    { name: 'Onorariu Cleverly', color: C_FEE, hatch: true, val: (r) => d.onorariu_cleverly[r.i] },
  ], fmt: (v) => nf(v / 1000, 1) + 'k', total: (r) => cost[r.i],
})}
<p class="note">Cu Cleverly, costul lunar aproape s-a dublat între ianuarie (${lei(cost[0])}) și august (${lei(cost[7])}, maximul anului). Din noiembrie scade, iar din 30.11 e plafonat la 4.000 lei pe lună.</p>
${tabelLunar}

<div class="cap">ROAS real pe luni (vânzări din reclame ÷ cheltuială). Linia roșie = pragul de rentabilitate</div>
${vbars(rowsM, { val: (r) => realTot[r.i] / spend[r.i], label: (r) => r.lab, fmt: (v) => nf(v, 2), color: colM, ref: PRAG, refLab: 'prag ' + nf(PRAG, 2) })}
<p class="note">Gri = Cleverly (estimat din UTM), galben = octombrie, verde = după. Cele mai bune luni ale agenției (februarie, martie) au fost iarna, cu bugete mici. Când bugetul a crescut vara, ROAS-ul a scăzut sub 2. Decembrie e prima lună din an cu ROAS peste 3.</p>

<div class="cap">Vânzările magazinului online, 2026 față de 2025 (mii lei; decembrie = 1–15 în ambii ani)</div>
${pair(rowsM, {
  a: { name: '2025', color: '#b9bfca', val: (r) => (r.i < 11 ? Y25[r.i] : d.dec_2025_1_15.vanzari) / 1000 },
  b: { name: '2026', color: INK, show: true, val: (r) => d.online_vanzari[r.i] / 1000 },
  fmt: (v) => nf(v),
})}
<p class="note">Ianuarie–noiembrie 2026: ${lei(ian_nov26)}, adică ${pc(ian_nov26 / ian_nov25 - 1, 1)} față de 2025. Mai 2025 a fost o lună atipică (doar 55 de comenzi), deci creșterea din mai nu înseamnă nimic. Lunile de după Cleverly (${pc(yoy[10])} în noiembrie, ${pc(yoy[11])} în prima jumătate a lui decembrie) cresc mai repede decât vara cu Cleverly (iunie–septembrie: ${pc(S(d.online_vanzari, 5, 9) / S(Y25, 5, 9) - 1)}).</p>

<h2 class="pb"><span class="nr">3</span>Comparația directă: Cleverly față de după</h2>
<p>Lunile au lungimi diferite, iar decembrie e doar pe jumătate, așa că toate cifrele de mai jos sunt <b>pe zi</b>.</p>
${tabelPerioade}
<div class="box2"><div>
<div class="cap">Rezultatul reclamelor pe zi (lei, marjă 17 %)</div>
${vbars(P, { W: 360, H: 210, val: (p) => p.profitZi, label: scurt, fmt: (v) => sg(v), color: colP })}
</div><div>
<div class="cap">Cost total pentru un client nou (lei)</div>
${vbars(P, { W: 360, H: 210, val: (p) => p.cac, label: scurt, fmt: (v) => nf(v), color: colP })}
</div></div>
<h3>Cum se citește tabelul</h3>
<ul>
<li><b>Costul a scăzut mult mai repede decât vânzările.</b> Cost total pe zi: ${nf(PC4.costZi)} lei (vara cu Cleverly) → ${nf(PN.costZi)} (noiembrie) → ${nf(PD.costZi)} (decembrie). Vânzări online pe zi: ${nf(PC4.revZi)} → ${nf(PN.revZi)} → ${nf(PD.revZi)} lei.</li>
<li><b>Scăderea vânzărilor pe zi din decembrie e sezonieră, nu de la reclame.</b> Decembrie e cea mai slabă lună a anului: în 2025, decembrie a avut ${pc(Y25[11] / Y25[10] - 1)} față de noiembrie. În 2026, 1–15 decembrie are ${pc(PD.revZi / PN.revZi - 1)} pe zi față de noiembrie, deci o scădere mai mică decât anul trecut, și ${pc(yoy[11])} față de aceleași zile din 2025.</li>
<li><b>MER-ul</b> (toate vânzările ÷ reclame) a urcat de la ${nf(PC.mer, 1)} la ${nf(PN.mer, 1)} în noiembrie și ${nf(PD.mer, 1)} în decembrie. La fiecare leu de reclamă, magazinul vinde acum de peste două ori mai mult.</li>
<li><b>Atenție la clienții noi:</b> ${nf(PD.nwZi, 1)} comenzi noi pe zi în decembrie, față de ${nf(PC.nwZi, 1)} cu Cleverly. E mai mult decât în decembrie 2025 (${nf(66 / 31, 1)} pe zi), dar e semnalul pe care îl urmărim lunar în 2027. Dacă în ianuarie–februarie (luni bune) scade sub ~5 pe zi, mutăm bani spre campaniile Search care trec de prag, în plafon.</li>
<li><b>Rata de conversie</b> a scăzut în decembrie (${nf(PD.conv * 100, 2)} %). E obișnuit înainte de Crăciun: oamenii se uită și așteaptă reducerile. Christmas Sale începe pe 21.12.</li>
</ul>

<h2 class="pb"><span class="nr">4</span>Ce spuneau platformele, față de ce a văzut magazinul</h2>
<div class="cap">De câte ori au raportat platformele mai multe vânzări decât comenzile reale din Shopify</div>
${vbars(rowsM, { val: (r) => platV[r.i] / realTot[r.i], label: (r) => r.lab, fmt: (v) => nf(v, 1) + '×', color: colM })}
<ul>
<li>Pe tot anul, Meta și Google au raportat <b>${mii(S(platV))}</b> vânzări din reclame. Shopify vede ~<b>${mii(S(realTot))}</b> după ultimul clic. <b>ROAS-ul raportat de platforme a fost în medie ${nf(PC.roasPlat, 1)} în perioada Cleverly</b>, iar cel real ~${nf(PC.roasReal, 2)}.</li>
<li>Cu cifrele din platforme, orice campanie părea profitabilă (ROAS 10+, peste pragul de ${nf(PRAG, 2)}). Cu comenzile reale, aproape niciuna nu era.</li>
<li>Diferența a fost cea mai mare la <b>Google PMax și Brand Protect</b> (Google își atribuie vânzări pe care le-ar fi făcut oricum alte canale: căutarea numelui nostru, clienții care revin) și la <b>Meta „[CL] Supplements General”</b> (public cald + cumpărarea trimisă de două ori, reparată pe 26.11).</li>
<li>În decembrie raportul a scăzut la ${nf(platV[11] / realTot[11], 1)}×. La Meta, cifrele platformei sunt acum chiar <b>sub</b> cele reale (atribuire curată, doar public nou).</li>
<li>De aceea, din noiembrie deciziile (oprire, creștere, buget) se iau doar pe comenzile reale din Shopify, în Reclame Prime.</li>
</ul>

<h2 class="pb"><span class="nr">5</span>Ce a rulat Cleverly (ianuarie–octombrie 2026)</h2>
${tabelCampCL}
<p class="note">Cifre raportate de platforme (conversii și valoare), adică varianta optimistă. Shopify nu are numele campaniei pe majoritatea comenzilor din această perioadă.</p>
<h3>Unde s-au dus banii fără rezultat</h3>
<ul>
<li><b>Campanii de trafic și awareness pe Meta: ${lei(TRAFIC)}</b> în 10 luni („[CL] Trafic, Clicks, Img” și „New Awareness campaign – video”), cu <b>0 vânzări</b> raportate chiar și de Meta. Oprite pe 18.10.</li>
<li><b>Brand Protect (Google): ${lei(BRAND)}.</b> Plătim clicuri de la oameni care caută deja „Prime Supplements” și care ne găseau oricum pe primul loc organic. Google raporta ROAS 30+, Shopify vede ~1,5–3,5. Bugetul a scăzut de la 50 la 14 lei pe zi; testul cu jumătate de buget e programat în februarie 2027.</li>
<li><b>Performance Max (Google): ${lei(PMAX)}</b> pe toate variantele. Google raporta ~74 de conversii pe lună, Shopify vedea câteva. PMax Marjă mare s-a oprit pe 19.11, iar PMax Volum a scăzut de la 90 la 6 lei pe zi.</li>
<li><b>Meta „[CL] Supplements General”</b> (catalog, public cald, ${lei(SUPP)}): cea mai mare campanie Meta. A vândut mai ales clienților care ne cunoșteau deja. Comenzile Shopify cu UTM-ul ei („suplimente”) însumează ${lei(22430.99 + 405)} pe tot anul. Oprită pe 19.11 (regula „doar public nou”).</li>
<li><b>Onorariul agenției: ${lei(PC.fee + PO.fee)}</b> în ianuarie–octombrie (3.000 lei pe lună; confirmat în bancă pentru septembrie și octombrie). Factura acoperea și administrarea campaniilor de e-mail.</li>
</ul>
<div class="info"><b>Ce a fost bun la Cleverly:</b> campania „crema de orez” pe Meta, cu comenzi ieftine (${lei(7430.75 + 563.5 + 382.5)} cu UTM-urile ei), și cumpărarea numelui pe Google la începutul anului, când magazinul era mai puțin cunoscut. Crema de orez pe public nou a rămas în strategie.</div>

<h2 class="pb"><span class="nr">6</span>Ce rulează acum (1–15 decembrie 2026)</h2>
${tabelDec}
<p class="note">Sursa: Reclame Prime, comenzi Shopify după ultimul clic. <sup>e</sup> = o parte din comenzi vin fără numele campaniei și sunt împărțite după valoarea raportată de platformă (totalul pe platformă e exact).</p>
<ul>
<li><b>Google Search Prime Whey</b> (ROAS ~6,3) și <b>Search Cremă de orez</b> (~5,6) sunt la prag sau peste. Sunt căutări cu intenție de cumpărare, exact unde merită banii.</li>
<li><b>Brand Protect</b> (3,6) și <b>PMax Volum</b> (2,0) au bugete mici. Dacă PMax rămâne sub 1 pe decembrie, se oprește la 31.12 (strategia Q1).</li>
<li><b>Meta Cremă de orez</b> (2,7) aduce comenzi, dar sub prag. <b>Meta Prime Whey</b>: 0 comenzi; <b>Meta Creatină</b>: aproape 0. Pe Meta, publicul rece nu cumpără proteină și creatină de la o marcă pe care nu o cunoaște (analiza din 30.11).</li>
</ul>

<h2><span class="nr">7</span>Ce s-a corectat, concret</h2>
<table class="t"><thead><tr><th>Data</th><th>Ce s-a schimbat</th><th>Efect</th></tr></thead><tbody>
<tr><td>18.10</td><td>Agenția scoasă din Meta; oprite campaniile de trafic și awareness; UTM pe toate reclamele; datele trimise și prin Conversions API</td><td>−~730 lei/lună fără vânzări; vânzările din Meta se pot măsura</td></tr>
<tr><td>~30.10</td><td>Bugetele Meta înjumătățite; reclamele cu prețuri oprite</td><td>cheltuiala Meta din noiembrie: ${pc(d.spend_meta[10] / d.spend_meta[9] - 1)} față de octombrie</td></tr>
<tr><td>19.11</td><td>Aplicația Reclame Prime (citire directă, decizii pe comenzile reale); 3 campanii Google Search și 3 campanii Meta pe public nou; PMax Marjă mare și vechea campanie ChatGPT oprite; PMax Volum 90 → 63, Brand Protect 50 → 35 lei/zi</td><td>bugetul se mută de la PMax și brand la căutări cu intenție</td></tr>
<tr><td>26.11</td><td>Cumpărarea dublată în Meta, reparată</td><td>Meta nu mai raportează de două ori aceeași comandă</td></tr>
<tr><td>30.11</td><td>Plafon 4.000 lei/lună (decembrie și tot 2027), verificat pe server; Meta pe cremă de orez 40 lei/zi; Whey și creatină reduse</td><td>cheltuiala din decembrie: ~${nf(PD.spZi)} lei/zi</td></tr>
<tr><td>30.11</td><td>Strategia Q1 2027: Google Search pe proteină, creatină, cremă de orez; reguli de oprire și de creștere</td><td>bani doar unde ROAS-ul real se apropie de prag</td></tr>
</tbody></table>

<h2 class="pb"><span class="nr">8</span>Estimări pentru 2027</h2>
<h3>Ipotezele, spuse explicit</h3>
<ul>
<li><b>Baza 2026:</b> vânzări online ${mii(AN26.rev)}: ianuarie–noiembrie reale, decembrie estimat la ${mii(DEC_EST)} (după raportul dintre a doua și prima jumătate a lui decembrie 2025, fără un efect separat al Christmas Sale). Din ele, ~${mii(AN26.real)} au venit după un clic pe reclamă, iar ~${mii(AN26.nonAd)} din toate celelalte surse (direct, Google organic, Instagram, e-mail, afiliați, AI).</li>
<li><b>Reclame 2027:</b> 48.000 lei (4.000 lei pe lună: Google 2.300, Meta 1.400, ChatGPT 300), fără agenție. Plafonul e regula ta din 30.11 și e verificat pe server.</li>
<li><b>Marja:</b> 17 % din vânzările cu TVA (pragul strict). Costurile fixe (oameni, chirie, aplicații) nu intră aici: sunt aceleași în ambii ani, iar raportul economic din 15.12 le acoperă.</li>
<li><b>Riscul principal:</b> o parte din vânzările „fără reclame” vin, de fapt, de la oameni care au văzut întâi o reclamă. Scenariul prudent presupune că o parte din ele se pierd.</li>
</ul>
${tabelScen}
<p class="note">Scenarii: ${SC.map((s) => `<b>${s.nume}</b>: ${esc(s.note)}`).join('; ')}.</p>
<div class="verdict"><h3>Ce înseamnă</h3>
<ul>
<li>În 2026, reclamele și agenția au costat ~${mii(AN26.cost)} și au adus un rezultat de ~${sg(AN26.adProfit / 1000)} mii lei (vânzări din reclame × 17 % − cost).</li>
<li>În 2027, chiar și în scenariul prudent, rezultatul reclamelor e ~${sg(SC[0].adProfit / 1000)} mii lei, adică cu ~${mii(SC[0].adProfit - AN26.adProfit)} mai bun.</li>
<li><b>Pragul de siguranță:</b> cu 48.000 lei pe reclame, vânzările online pot scădea cu până la ${nf(SCAD_MAX * 100)} % (până la ~${mii(AN26.rev * (1 - SCAD_MAX))}) și tot rămân aceiași bani după reclame ca în 2026. Datele din noiembrie–decembrie (cheltuială tăiată, vânzări în creștere față de 2025) arată că o asemenea scădere e foarte puțin probabilă.</li>
<li>Reclamele trec pe profit doar la ROAS ≥ ${nf(PRAG, 2)}. Campaniile Search pe proteină și cremă de orez sunt deja acolo; restul bugetului trebuie mutat treptat spre ele (regulile din strategia Q1).</li>
</ul></div>
${tabel27}

<h2 class="pb"><span class="nr">9</span>Cum știm, lunar, în 2027, că suntem tot pe drumul bun</h2>
<table class="t big"><thead><tr><th>Indicator (lunar, în Reclame Prime → „Lunar” și în Shopify)</th><th>Cu Cleverly</th><th>Acum</th><th>Ținta T1 2027</th><th>Ținta din T3 2027</th><th>Semnal de alarmă</th></tr></thead><tbody>
<tr><td>ROAS real (toate reclamele)</td>${tdN(PC.roasReal, 2)}${tdN(PD.roasReal, 2)}<td class="n">≥ 3,5</td><td class="n">≥ 4,5</td><td>sub 2,5 două luni la rând</td></tr>
<tr><td>Rezultatul reclamelor pe lună (marjă 17 %)</td><td class="n neg">${sg(PC.profitZi * 30)}</td><td class="n neg">${sg(PD.profitZi * 30)}</td><td class="n">≥ −1.500</td><td class="n">≥ 0</td><td>sub −2.500 lei</td></tr>
<tr><td>MER (vânzări online ÷ reclame)</td>${tdN(PC.mer, 1)}${tdN(PD.mer, 1)}<td class="n">≥ 35</td><td class="n">≥ 40</td><td>sub 25</td></tr>
<tr><td>Cost total / client nou</td>${tdN(PC.cac)}${tdN(PD.cac)}<td class="n">≤ 30 lei</td><td class="n">≤ 25 lei</td><td>peste 45 lei</td></tr>
<tr><td>Comenzi clienți noi pe zi</td>${tdN(PC.nwZi, 1)}${tdN(PD.nwZi, 1)}<td class="n">≥ 5</td><td class="n">≥ 6</td><td>sub 4 o lună întreagă (în afară de decembrie)</td></tr>
<tr><td>Vânzări online față de aceeași lună din anul trecut</td><td class="n">${pc(S(d.online_vanzari, 0, 9) / S(Y25, 0, 9) - 1)}</td><td class="n">${pc(yoy[11])}</td><td class="n">≥ 0 %</td><td class="n">≥ +10 %</td><td>sub −10 % două luni la rând</td></tr>
</tbody></table>
<ul>
<li><b>Verificări programate</b> (din strategia Q1): <b>15.01, 15.02, 15.03</b>. Campaniile sub ROAS 1 după învățare se opresc; cele peste ${nf(PRAG, 2)} primesc +20 % din rezervă, în plafon. Fiecare schimbare cere „da”-ul tău.</li>
<li><b>Februarie:</b> testul Brand Protect (jumătate de buget, 2 săptămâni). <b>Martie:</b> testul pe public cald aprobat de tine pe 1.12 (max. 5 lei/zi).</li>
<li><b>Dacă apare un semnal de alarmă</b>, nu revenim automat la bugetele mari. Întâi verificăm cauza (sezon, stoc, prețuri, site), apoi mutăm bani între campanii, în plafonul de 4.000 lei. Plafonul îl schimbi doar tu.</li>
</ul>

<h2><span class="nr">10</span>Limitele raportului (ce nu știm sigur)</h2>
<ul class="small">
<li><b>ROAS-ul din ianuarie–septembrie e estimat</b> (UTM × raportul din octombrie). Doar cu comenzile cu UTM, fără corecție, Cleverly are ROAS ${nf(PC.roasUtm, 2)} pe ian.–sept., iar concluziile rămân aceleași.</li>
<li><b>Google „Google Shopping”:</b> o parte din comenzile etichetate așa pot veni din listările gratuite din Merchant Center (feedul Simprosys pune același UTM). Deci ROAS-ul real Google poate fi chiar mai mic, în ambele perioade.</li>
<li><b>Onorariul Cleverly</b> e confirmat în bancă pentru septembrie și octombrie (3.000 lei fiecare); pentru ianuarie–august am presupus aceeași sumă. Contabilitatea (contul 6232) are ${mii(S(d.saga_6232))} pe reclame în ianuarie–octombrie, mai mult decât platformele + onorariul (${mii(S(cost, 0, 10))}). Costul real al reclamelor din 2026 e deci cel puțin cât arată raportul.</li>
<li><b>Creșterea magazinului are mai multe cauze</b> (SEO, vizibilitate AI, afiliați, Prime Puncte, e-mail, pachete). Nu putem spune cât din creșterea din noiembrie–decembrie vine din schimbarea reclamelor. Putem spune sigur doar că tăierea bugetului nu a oprit-o.</li>
<li><b>Decembrie e doar 1–15</b>, iar estimările 2027 sunt scenarii, nu promisiuni. Le recalculăm la verificările din 15.01, 15.02 și 15.03.</li>
</ul>
<div class="foot">Surse: Reclame Prime (/claude/monthly și /claude/campaigns, 16.12.2026), Shopify Analytics (ShopifyQL: vânzări pe lună, UTM, clienți noi, sesiuni), Total Admin (extrase bancare, plăți Cleverly), SAGA (balanțe ian.–oct. 2026, contul 6232). Analize anterioare: RAPORT-VIZIBILITATE-SI-RECLAME-2026-12-10.md, DE-CE-NU-VAND-RECLAMELE-2026-11-30.md, STRATEGIE-2027-Q1.md, MARJA-MEDIE-2026-11-19.md, raportul economic din 15.12.2026. Datele brute și scriptul: reclame-prime/raport-anual-2026/.</div>
</body></html>`;

const outHtml = path.join(here, 'raport-reclame-2026.html');
const outPdf = path.join(here, 'Prime_Supplements_Raport_Reclame_2026.pdf');
fs.writeFileSync(outHtml, html);
execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--no-sandbox', '--run-all-compositor-stages-before-draw', '--virtual-time-budget=20000', '--no-pdf-header-footer', `--print-to-pdf=${outPdf}`, 'file:///' + outHtml.replace(/\\/g, '/')], { stdio: 'ignore' });
console.log('scris:', outHtml, outPdf);
console.log(JSON.stringify({ K_G, K_M, PC: { costZi: PC.costZi, profitZi: PC.profitZi, roasReal: PC.roasReal, cac: PC.cac, roasPlat: PC.roasPlat, roasG: PC.roasG, roasM: PC.roasM, roasUtm: PC.roasUtm }, PN: { roasReal: PN.roasReal, cac: PN.cac, profitZi: PN.profitZi }, PD: { costZi: PD.costZi, profitZi: PD.profitZi, roasReal: PD.roasReal, cac: PD.cac, roasM: PD.roasM, roasG: PD.roasG }, AN26, SC: SC.map((s) => ({ n: s.nume, rev: Math.round(s.rev), cresc: s.cresc, adProfit: Math.round(s.adProfit), contrib: Math.round(s.contrib) })), SCAD_MAX, DEC_EST, TRAFIC, BRAND, PMAX, SUPP }, null, 1));
