// Raportul „Prime Supplements – analiză economică și comercială 2026 și scenarii 2027” (varianta completă, 15.12.2026).
// Rulare: node build-raport-economic.mjs [folder cu balanta-sint-2026-MM.json]
//   implicit: D:\Prime Supplements\contabilitate-saga\comparatii
// Scrie raport-economic-2026.html și Prime_Supplements_Analiza_economica_2026.pdf (Chrome headless) în acest folder.
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = process.argv[2] || 'D:/Prime Supplements/contabilitate-saga/comparatii';
const audit = path.join(here, '..');
const firme = JSON.parse(fs.readFileSync(path.join(audit, 'analiza-piata-2026-12-13/date/firme.json'), 'utf8')).rows;

// ---------- date din balanțe ----------
const LUNI = ['ian.', 'feb.', 'mar.', 'apr.', 'mai', 'iun.', 'iul.', 'aug.', 'sept.', 'oct.', 'nov.'];
const bal = (m) => JSON.parse(fs.readFileSync(`${dir}/balanta-sint-2026-${String(m).padStart(2, '0')}.json`, 'utf8')).rows;
const B = Array.from({ length: 11 }, (_, i) => bal(i + 1));
const rl = (r, p, side) => r.filter((x) => x.cont.startsWith(p)).reduce((a, x) => a + (side === 'C' ? x.rlC : x.rlD), 0);
const sf = (r, p) => r.filter((x) => x.cont.startsWith(p)).reduce((a, x) => a + x.sfD - x.sfC, 0);
const si = (r, p) => r.filter((x) => x.cont.startsWith(p)).reduce((a, x) => a + x.siD - x.siC, 0);
const ch = (r, ...ps) => ps.reduce((a, p) => a + rl(r, p, 'D'), 0);
const ven = (r, ...ps) => ps.reduce((a, p) => a + rl(r, p, 'C'), 0);

const lunar = B.slice(0, 10).map((r, i) => {
  const ca = ven(r, '70'), cogs = ch(r, '607');
  return {
    luna: LUNI[i], ca, cogs, marja: 1 - cogs / ca,
    log: ch(r, '624', '608', '627'), ads: ch(r, '6232'), gratis: ch(r, '6588'), serv: ch(r, '628'),
    pers: ch(r, '641', '646'), amort: ch(r, '6811'), rez: ven(r, '7') - ch(r, '6'),
  };
});
const nov = { ca: ven(B[10], '70') };
const S = (k) => lunar.reduce((a, x) => a + x[k], 0);
const T = (...ps) => B.slice(0, 10).reduce((a, r) => a + ch(r, ...ps), 0);
const TV = (...ps) => B.slice(0, 10).reduce((a, r) => a + ven(r, ...ps), 0);

const CA = S('ca'), COGS = S('cogs');
const REZ_OFICIAL = -144820.76; // contul 121 la 31.10 (diferența de ~147 lei față de suma rulajelor vine din închiderile SAGA)
const g = {
  marfa: COGS,
  logistica: T('624', '608', '627'),
  reclama: T('6232'),
  gratis: T('6588'),
  protocol: T('6231', '6582'),
  personal: T('641', '646'),
  servicii: T('628'),
  spatiu: T('612', '605'),
  amort: T('6811'),
  combustibil: T('6022'),
  asigurari: T('613'),
  dobanzi: T('666'),
  impozit: T('691'),
};
const TOT6 = T('6');
g.alte = TOT6 - Object.values(g).reduce((a, v) => a + v, 0);
const ALTE_VEN = TV('7') - CA;
const masini = g.amort + g.combustibil + g.asigurari + g.dobanzi;

// bilanț
const r1 = B[0], r9 = B[8], r10 = B[9];
const bil = [
  ['Mărfuri (371)', si(r1, '371'), sf(r9, '371'), sf(r10, '371')],
  ['Clienți (411)', si(r1, '411'), sf(r9, '411'), sf(r10, '411')],
  ['Furnizori (401)', -si(r1, '401'), -sf(r9, '401'), -sf(r10, '401')],
  ['Bănci (512)', si(r1, '512'), sf(r9, '512'), sf(r10, '512')],
  ['Casă (531)', si(r1, '531'), sf(r9, '531'), sf(r10, '531')],
  ['Avansuri de trezorerie (542)', si(r1, '542'), sf(r9, '542'), sf(r10, '542')],
  ['Împrumuturi de la asociați (4551)', -si(r1, '4551'), -sf(r9, '4551'), -sf(r10, '4551')],
  ['Alte împrumuturi (167)', -si(r1, '167'), -sf(r9, '167'), -sf(r10, '167')],
  ['Mașini – valoare de intrare (2133)', si(r1, '2133'), sf(r9, '2133'), sf(r10, '2133')],
  ['Amortizare cumulată mașini (2813)', -si(r1, '2813'), -sf(r9, '2813'), -sf(r10, '2813')],
];
const stoc = sf(r10, '371'), clienti = sf(r10, '411'), furn = -sf(r10, '401');
const zile = 304, cogsZi = COGS / zile;
const C401 = B.slice(0, 10).reduce((a, r) => a + rl(r, '401', 'C'), 0);
const D411 = B.slice(0, 10).reduce((a, r) => a + rl(r, '411', 'D'), 0);
const DSI = stoc / cogsZi, DSO = clienti / (D411 / zile), DPO = furn / (C401 / zile);
const out371 = B.slice(0, 10).reduce((a, r) => a + rl(r, '371', 'C'), 0);
const finantare = -sf(r10, '4551') - sf(r10, '167');
const capPropriu = 5000 + 40 - 187564.75 + REZ_OFICIAL;
const masiniNet = sf(r10, '2133') + sf(r10, '2813');

// ---------- model 2027 ----------
const VAR = g.logistica / CA;                          // curier, ambalaje, comisioane bancare
const FIX26 = (TOT6 - COGS - T('623') - g.logistica - g.impozit) * 1.2;   // ca în model-2027.mjs
const RECLAME27 = 48000;                                // plafon 4.000 lei/lună (Marius, 30.11.2026)
const PIERDERI = 7367 + 96995 + 153597 + 175581;        // pierderi contabile 2022–2026E (aproximare a pierderii fiscale)
function scen(nume, ca, marja, fix, varR = VAR, alte = 0) {
  const contrib = ca * (marja - varR), brut = contrib - fix - RECLAME27 + alte;
  const deductibil = brut > 0 ? Math.min(0.7 * brut, PIERDERI) : 0;
  const imp = brut > 0 ? 0.16 * (brut - deductibil) : 0;
  return { nume, ca, marja, fix, brut, imp, net: brut - imp, luna: (brut - imp) / 12 };
}
const MASURI_FIX = (5000 + 4000 + 5000) * 12;           // 628 −5.000, 6588 −4.000, flotă −5.000 pe lună (PLAN-PROFIT-2027)
const sc = [
  scen('Stagnare (vânzări ca în 2026)', 2458780, 0.335, FIX26),
  scen('Ritmul actual (+10 %)', 2704658, 0.335, FIX26),
  scen('+10 % cu măsurile din planul de profit', 2704658, 0.35, FIX26 - MASURI_FIX, VAR - 24000 / 2704658),
  scen('Planul 4 milioane (canale noi)', 4000000, 0.316, FIX26 + 72000),
  scen('4 milioane + măsurile de profit', 4000000, 0.346, FIX26 + 72000 - MASURI_FIX),
];
const prag = (marja, fix) => (fix + RECLAME27) / (marja - VAR);

// ---------- formatare ----------
const nf = (v, d = 0) => v == null ? '–' : Number(v).toLocaleString('ro-RO', { minimumFractionDigits: d, maximumFractionDigits: d });
const sg = (v, d = 0) => (v < 0 ? '−' : v > 0 ? '+' : '') + nf(Math.abs(v), d);
const pc = (v, d = 1) => nf(v * 100, d) + ' %';
const mii = (v) => nf(v / 1000) + ' mii';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const BLUE = '#2f62b3', BLUE_L = '#a9bfe3', RED = '#ec1e24', POS = '#13875f', NEG = '#d6303a', GRID = '#e3e6ea', INK = '#1d2433', MUTED = '#5b6474';
const cls = (v) => v >= 0 ? 'pos' : 'neg';

// ---------- grafice SVG (statice, pentru tipar) ----------
function vbars(rows, { W = 700, H = 220, val, label, fmt, color, note } = {}) {
  const vals = rows.map(val), max = Math.max(0, ...vals), min = Math.min(0, ...vals);
  const m = { t: 18, b: min < 0 ? 44 : 26, l: 6, r: 6 }, n = rows.length, bw = (W - m.l - m.r) / n;
  const y = (v) => m.t + (max - v) / (max - min || 1) * (H - m.t - m.b);
  const z = y(0);
  return `${note ? `<div class="cap">${esc(note)}</div>` : ''}<svg viewBox="0 0 ${W} ${H}" class="chart">${rows.map((r, i) => {
    const v = vals[i], x = m.l + i * bw + bw * 0.2, w = bw * 0.6, top = Math.min(y(v), z), h = Math.max(1, Math.abs(y(v) - z));
    const ly = v >= 0 ? top - 5 : top + h + 12;
    return `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="3" fill="${color(r, v)}"/>
      <text x="${x + w / 2}" y="${ly}" text-anchor="middle" class="val">${fmt(v, r)}</text>
      <text x="${x + w / 2}" y="${H - 8}" text-anchor="middle" class="lab">${esc(label(r))}</text>`;
  }).join('')}<line x1="0" x2="${W}" y1="${z}" y2="${z}" stroke="#9aa1ac"/></svg>`;
}
function hbars(rows, { W = 700, val, label, fmt, color, lw = 200 } = {}) {
  const bh = 21, H = rows.length * bh + 4, vw = 150;
  const max = Math.max(...rows.map(val));
  return `<svg viewBox="0 0 ${W} ${H}" class="chart">${rows.map((r, i) => {
    const v = val(r), y = 2 + i * bh, w = Math.max(1, v / max * (W - lw - vw));
    return `<text x="${lw - 8}" y="${y + 14}" text-anchor="end" class="lab2 ${r.me ? 'b' : ''}">${esc(label(r))}</text>
      <rect x="${lw}" y="${y + 3}" width="${w}" height="${bh - 7}" rx="3" fill="${color(r)}"/>
      <text x="${lw + w + 5}" y="${y + 14}" class="val">${fmt(v, r)}</text>`;
  }).join('')}</svg>`;
}
function linePct(rows, { W = 700, H = 200, ref } = {}) {
  const m = { t: 20, b: 26, l: 34, r: 10 }, n = rows.length;
  const lo = 0.10, hi = 0.50, x = (i) => m.l + (i + 0.5) * (W - m.l - m.r) / n, y = (v) => m.t + (hi - v) / (hi - lo) * (H - m.t - m.b);
  const grid = [0.1, 0.2, 0.3, 0.4, 0.5].map((v) => `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}" stroke="${GRID}"/><text x="${m.l - 6}" y="${y(v) + 4}" text-anchor="end" class="lab">${v * 100}%</text>`).join('');
  const pts = rows.map((r, i) => `${x(i)},${y(r.marja)}`).join(' ');
  const refl = ref ? `<line x1="${m.l}" x2="${W - m.r}" y1="${y(ref.v)}" y2="${y(ref.v)}" stroke="${MUTED}" stroke-dasharray="4 4"/><text x="${m.l + 4}" y="${y(ref.v) + 14}" text-anchor="start" class="lab">${esc(ref.t)}</text>` : '';
  return `<svg viewBox="0 0 ${W} ${H}" class="chart">${grid}${refl}<polyline points="${pts}" fill="none" stroke="${BLUE}" stroke-width="2"/>${rows.map((r, i) => `<circle cx="${x(i)}" cy="${y(r.marja)}" r="4.5" fill="${r.marja < 0.2 || r.marja > 0.42 ? RED : BLUE}" stroke="#fff" stroke-width="2"/><text x="${x(i)}" y="${y(r.marja) - 9}" text-anchor="middle" class="val">${nf(r.marja * 100, 1)}</text><text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="lab">${r.luna}</text>`).join('')}</svg>`;
}
function waterfall(steps, { W = 700, H = 260 } = {}) {
  const m = { t: 22, b: 44, l: 8, r: 8 }, n = steps.length, bw = (W - m.l - m.r) / n;
  let run = 0; const bars = steps.map((s) => { const a = s.total ? 0 : run, b = s.total ? s.v : run + s.v; if (!s.total) run += s.v; else run = s.v; return { ...s, a, b }; });
  const max = Math.max(...bars.map((s) => Math.max(s.a, s.b))), min = Math.min(0, ...bars.map((s) => Math.min(s.a, s.b)));
  const y = (v) => m.t + (max - v) / (max - min) * (H - m.t - m.b);
  return `<svg viewBox="0 0 ${W} ${H}" class="chart"><line x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}" stroke="#9aa1ac"/>${bars.map((s, i) => {
    const x = m.l + i * bw + bw * 0.14, w = bw * 0.72, top = y(Math.max(s.a, s.b)), h = Math.max(1, Math.abs(y(s.a) - y(s.b)));
    const fill = s.total ? (s.v >= 0 ? BLUE : NEG) : s.v >= 0 ? POS : '#c7ccd4';
    const lines = s.t.split('|');
    const vy = top - 5;
    return `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="2" fill="${fill}"/>
      <text x="${x + w / 2}" y="${vy}" text-anchor="middle" class="val">${s.total ? sg(s.v / 1000) + ' mii' : sg(s.v / 1000)}</text>
      ${lines.map((t, k) => `<text x="${x + w / 2}" y="${H - 28 + k * 11}" text-anchor="middle" class="lab">${esc(t)}</text>`).join('')}`;
  }).join('')}</svg>`;
}

// ---------- tabele ----------
const tbl = (head, rows, cls2 = '') => `<table class="${cls2}"><thead><tr>${head.map((h, i) => `<th class="${i ? 'r' : ''}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr class="${r.cls || ''}">${r.c.map((c, i) => `<td class="${i ? 'r' : ''} ${r.cc?.[i] || ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const tblL = (head, rows, cls2 = '') => `<table class="${cls2}"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr class="${r.cls || ''}">${r.c.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const ani = [
  { an: '2022', ca: 0, rez: -7367 }, { an: '2023', ca: 458778, rez: 70434 }, { an: '2024', ca: 1536286, rez: -96995 },
  { an: '2025', ca: 2215591, rez: -153597 }, { an: '2026E', ca: 2458780, rez: -175581, est: true },
];
const sport = firme.filter((r) => r.segment === 'sport').sort((a, b) => b.ca2025 - a.ca2025).map((r) => ({ ...r, me: r.cui === '46260823' }));
const totSport = sport.reduce((a, r) => a + r.ca2025, 0), tot24 = sport.reduce((a, r) => a + r.ca2024, 0);

const sepOct = { ca: lunar[8].ca + lunar[9].ca, cogs: lunar[8].cogs + lunar[9].cogs };
const ianAug = { ca: lunar.slice(0, 8).reduce((a, x) => a + x.ca, 0), cogs: lunar.slice(0, 8).reduce((a, x) => a + x.cogs, 0) };
const contrib = 1 - COGS / CA - VAR;
const ebitda = REZ_OFICIAL + g.amort + g.dobanzi + g.impozit - TV('766');

const P = []; // pagini
const page = (titlu, kicker, body) => P.push(`<section class="page"><div class="kicker">${kicker}</div><h1>${titlu}</h1>${body}</section>`);

// 0. Copertă
P.push(`<section class="page cover">
  <div class="brand">PRIME SUPPLEMENTS</div>
  <h1 class="big">Analiză economică și comercială</h1>
  <div class="sub">Situația la 31 octombrie 2026, ce s-a schimbat în noiembrie și scenariile pentru 2027</div>
  <div class="meta">PRIME SPORT SUPPLEMENTS SRL · CUI 46260823 · Cisnădie, jud. Sibiu<br>Versiunea completă și corectată · 15 decembrie 2026 · Confidențial</div>
  <div class="toc"><h3>Cuprins</h3><ol>
    <li>Sinteza executivă</li><li>Surse, metodă și limite</li><li>Evoluția 2022–2026</li><li>2026 lună de lună</li>
    <li>Contul de profit și pierdere complet</li><li>De la vânzări la rezultat</li><li>Rezultatul normalizat, transparent</li>
    <li>Reclame și costul clienților</li><li>Canale de vânzare și B2B</li><li>Capital de lucru, stocuri și finanțare</li>
    <li>Piața și poziția Prime Supplements</li><li>Scenarii 2027 corectate</li><li>Sensibilitate: vânzări × marjă</li>
    <li>Planul de acțiune</li><li>Riscuri și semnale de urmărit</li><li>Anexa A – erorile raportului din 15.12</li><li>Anexa B – balanța lunară pe conturi</li><li>Anexa C – surse</li>
  </ol></div>
</section>`);

// 1. Sinteză
page('Sinteza executivă', '01 · Sinteză', `
<div class="tiles">
  <div class="tile"><span>Cifră de afaceri ian.–oct.</span><b>${nf(CA / 1e6, 2)} mil. lei</b><em>ritm anual +${nf((CA / 10 * 12 / 2215591 - 1) * 100, 0)} % față de 2025</em></div>
  <div class="tile"><span>Rezultat contabil</span><b class="neg">${sg(REZ_OFICIAL)} lei</b><em>${pc(REZ_OFICIAL / CA)} din vânzări</em></div>
  <div class="tile"><span>Înainte de amortizare și dobânzi</span><b class="pos">${sg(ebitda)} lei</b><em>EBITDA, 10 luni</em></div>
  <div class="tile"><span>Marjă după costul mărfii</span><b>${pc(1 - COGS / CA)}</b><em>pe 10 luni; lunar 29–42 %</em></div>
  <div class="tile"><span>Costul mașinilor în contabilitate</span><b>${nf(masini)} lei</b><em>amortizare, combustibil, asigurări, dobânzi</em></div>
  <div class="tile"><span>Finanțare de la asociați și împrumuturi</span><b>${nf(finantare / 1e6, 2)} mil. lei</b><em>capitaluri proprii ${sg(capPropriu)} lei</em></div>
</div>
<h2>Ce arată cifrele</h2>
<ul class="big">
  <li><b>Comerțul în sine e aproape pe zero, nu pe pierdere mare.</b> Din fiecare 100 de lei vânduți rămân ${nf((1 - COGS / CA) * 100, 1)} lei după marfă și ${nf(contrib * 100, 1)} lei după curier și ambalaje. Aceștia acoperă reclamele, oamenii, chiria și serviciile, iar înainte de amortizare și dobânzi rezultatul pe 10 luni e ${sg(ebitda)} lei.</li>
  <li><b>Pierderea contabilă vine în cea mai mare parte din mașini.</b> Amortizarea (${nf(g.amort)} lei), combustibilul, asigurările și dobânzile însumează ${nf(masini)} lei, mai mult decât toată pierderea (${nf(masini / -REZ_OFICIAL * 100, 0)} % din ea). Amortizarea rămâne de ~${mii(g.amort * 1.2)} lei pe an cât timp mașinile nu sunt complet amortizate (valoarea rămasă: ${nf(masiniNet)} lei).</li>
  <li><b>Octombrie nu e o schimbare de trend.</b> Marja de ${pc(lunar[9].marja)} din octombrie vine din factura ARBOS, trecută în SAGA pe 30.09 și recepționată pe 1.10. Septembrie și octombrie la un loc au ${pc(1 - sepOct.cogs / sepOct.ca)} marjă, ca în restul anului.</li>
  <li><b>Reclama plătită s-a dovedit scumpă.</b> ROAS-ul real a fost 1,96 în octombrie și 1,89 în noiembrie, sub pragul de ${nf(1 / contrib, 2)} la care reclama se plătește din marjă. Cu 36 % mai puține reclame în noiembrie, magazinul online a vândut doar 5 % mai puțin. Plafonul de 4.000 lei pe lună în 2027 (decis pe 30.11) e susținut de date.</li>
  <li><b>Banii sunt blocați în stoc.</b> Stocul a crescut cu ${nf((stoc / si(r1, '371') - 1) * 100, 1)} %, la ${nf(stoc)} lei (~${nf(DSI)} de zile de vânzări), iar firma e finanțată de asociați și împrumuturi cu ${nf(finantare)} lei.</li>
  <li><b>2027 poate aduce profit fără creștere mare de vânzări</b>, dacă se aplică măsurile deja scrise în planul de profit. La +10 % vânzări, cu marja de 35 % și costurile reduse, rezultatul net estimat e ~${mii(sc[2].net)} lei pe an (${nf(sc[2].luna)} lei pe lună). Fără măsuri, rezultatul rămâne pe pierdere.</li>
</ul>
<h2>Ce trebuie decis</h2>
<ol class="big">
  <li><b>Flota de mașini:</b> ce mașini aduc vânzări și care pot fi vândute sau scoase din leasing (~${mii(masini * 1.2)} lei pe an în contabilitate).</li>
  <li><b>Închiderea lunară până pe 15</b>, cu descărcarea gestiunii pe lună din Oblio. Fără ea, rezultatul lunar e distorsionat (cazul ARBOS) și deciziile se iau pe cifre greșite.</li>
  <li><b>Bugetul de marfă:</b> comenzile la furnizori doar pe vânzările din ultimele 60 de zile, până când stocul coboară sub ~110 zile.</li>
</ol>`);

// 2. Surse și metodă
page('Surse, metodă și limite', '02 · Metodă', `
<h2>De unde vin cifrele</h2>
<ul>
  <li><b>Balanțele SAGA ianuarie–octombrie 2026</b> (Eurotax Partners, baza din 01.12.2026), citite lună de lună din copia locală a bazei de date. Noiembrie nu e închis în SAGA: are doar facturile de vânzare, deci e folosit numai pentru cifra de afaceri.</li>
  <li><b>Bilanțurile ANAF 2022–2025</b> pentru Prime Supplements și pentru 38 de firme de suplimente (webservicesp.anaf.ro).</li>
  <li><b>Oblio</b> (închiderea din octombrie, facturile B2B din septembrie), <b>Shopify</b> (prețuri, vânzările magazinului online), <b>Reclame Prime</b> (ROAS real pe campanii, octombrie–noiembrie).</li>
  <li>Analizele interne deja făcute: planul de profit 2027 (1.12), planul „4 milioane” (13.12), analiza reclamelor (30.11), strategia de reclame pentru Q1 2027.</li>
  <li>Raportul extern „Analiză economică și comercială” din 15.12.2026. Erorile lui sunt în Anexa A.</li>
</ul>
<h2>Patru niveluri de rezultat</h2>
${tblL(['Nivel', 'Ce înseamnă', 'Ian.–oct. 2026'], [
  { c: ['Rezultat contabil', 'cum apare în balanță (contul 121)', `<b class="neg">${sg(REZ_OFICIAL)}</b>`] },
  { c: ['EBITDA', 'fără amortizare, dobânzi și impozit; arată ce produce activitatea înainte de investiții și finanțare', `<b class="pos">${sg(ebitda)}</b>`] },
  { c: ['Rezultat fără costurile mașinilor', 'ca și cum mașinile ar fi complet în afara firmei (simulare, nu recomandare)', `<b class="pos">${sg(REZ_OFICIAL + masini)}</b>`] },
  { c: ['Rezultat recurent prudent', 'fără mașini, fără impozit și fără alte venituri care s-ar putea să nu se repete (sconturi, despăgubiri)', `<b class="${cls(REZ_OFICIAL + masini + g.impozit - ALTE_VEN)}">${sg(REZ_OFICIAL + masini + g.impozit - ALTE_VEN)}</b>`] },
])}
<p class="note">Toate sumele sunt în lei, fără TVA. Rotunjirile pot produce diferențe de 1 leu. Diferența de ~147 lei dintre suma rulajelor lunare și contul 121 vine din închiderile SAGA și nu schimbă concluziile.</p>
<h2>Limite</h2>
<ul>
  <li>Documentul nu e audit financiar și nici opinie contabilă. Estimările trebuie confirmate cu contabila.</li>
  <li>Reclama din octombrie trecută în SAGA (${nf(lunar[9].ads)} lei) e mult sub septembrie (${nf(lunar[8].ads)} lei). Probabil lipsesc facturi Meta/Google, deci rezultatul din octombrie poate fi ușor supraestimat.</li>
  <li>Împărțirea vânzărilor pe canale (site, B2B, magazin) e aproximativă: balanța nu separă canalele.</li>
  <li>Pierderea fiscală reportată e aproximată cu pierderile contabile; valoarea exactă o dă contabila.</li>
  <li>Dobânzile (666) includ toate creditele, nu doar pe cele pentru mașini. Combustibilul servește și livrările și vizitele B2B.</li>
</ul>`);

// 3. Istoric
page('Evoluția 2022–2026', '03 · Istoric', `
${vbars(ani, { val: (r) => r.ca, label: (r) => r.an, fmt: (v) => v ? nf(v / 1e6, 2) + ' mil.' : '0', color: (r) => r.est ? BLUE_L : BLUE, note: 'Cifra de afaceri, lei (2026E = estimare internă)' })}
${tbl(['An', 'Cifra de afaceri', 'Creștere', 'Rezultat net', 'Marjă netă'], ani.map((r, i) => ({ c: [r.an, nf(r.ca), i > 1 ? pc(r.ca / ani[i - 1].ca - 1) : '–', `<span class="${cls(r.rez)}">${sg(r.rez)}</span>`, r.ca ? pc(r.rez / r.ca) : '–'] })))}
<h2>Ce s-a întâmplat</h2>
<ul>
  <li><b>2023 → 2024:</b> vânzările s-au triplat (+${nf((1536286 / 458778 - 1) * 100, 0)} %), dar firma a trecut pe pierdere. Au crescut deodată costurile fixe: mașini, magazinul fizic, servicii, oameni.</li>
  <li><b>2025:</b> +44,2 %, mult peste piața de nutriție sportivă (+${nf((totSport / tot24 - 1) * 100, 1)} %). Pierderea a crescut la ${nf(-153597)} lei.</li>
  <li><b>2026:</b> creșterea încetinește la ~+11 % (estimare: ${nf(2458780)} lei). Pierderea estimată pe an e ~${nf(175581)} lei, iar cea mai mare parte vine din costurile fixe, nu din marja comercială.</li>
</ul>
<div class="callout">Vânzările au crescut de ~5 ori în trei ani, dar costurile fixe au crescut mai repede. Problema din 2026 nu e lipsa clienților, ci <b>costurile fixe și banii blocați</b> (stoc, mașini).</div>`);

// 4. Lunar
const lunarRows = lunar.map((x) => ({ c: [x.luna, nf(x.ca), nf(x.cogs), pc(x.marja), nf(x.ads), nf(x.serv + x.gratis), nf(x.pers), nf(x.amort), `<span class="${cls(x.rez)}">${sg(x.rez)}</span>`], cls: x.luna === 'sept.' || x.luna === 'oct.' ? 'hl' : '' }));
lunarRows.push({ c: ['<b>Total</b>', `<b>${nf(CA)}</b>`, `<b>${nf(COGS)}</b>`, `<b>${pc(1 - COGS / CA)}</b>`, `<b>${nf(S('ads'))}</b>`, `<b>${nf(S('serv') + S('gratis'))}</b>`, `<b>${nf(S('pers'))}</b>`, `<b>${nf(S('amort'))}</b>`, `<b class="neg">${sg(REZ_OFICIAL)}</b>`], cls: 'tot' });
page('2026 lună de lună', '04 · Lunar', `
${vbars([...lunar, { luna: 'nov.*', ca: nov.ca, est: true }], { H: 180, val: (r) => r.ca, label: (r) => r.luna, fmt: (v) => mii(v), color: (r) => r.est ? BLUE_L : BLUE, note: 'Cifra de afaceri pe lună, lei (* noiembrie: doar facturile din SAGA)' })}
${tbl(['Luna', 'Vânzări', 'Cost marfă', 'Marjă', 'Reclamă', 'Servicii + gratuit', 'Personal', 'Amortizare', 'Rezultat'], lunarRows, 'small')}
<p class="note">Vânzări = conturile 70x; cost marfă = 607; reclamă = 6232; servicii = 628; marfă gratuită = 6588; personal = 641 + 646; amortizare = 6811. Rezultatul lunar = venituri − cheltuieli din rulajul lunii.</p>
<h2>Marja după costul mărfii, pe lună (%)</h2>
${linePct(lunar, { H: 175, ref: { v: 1 - sepOct.cogs / sepOct.ca, t: `septembrie + octombrie împreună: ${pc(1 - sepOct.cogs / sepOct.ca)}` } })}
<div class="callout"><b>Septembrie (${pc(lunar[8].marja)}) și octombrie (${pc(lunar[9].marja)}) se compensează.</b> Factura ARBOS e trecută în SAGA pe 30.09, dar marfa e recepționată în Oblio pe 1.10. Ianuarie–august au avut împreună ${pc(1 - ianAug.cogs / ianAug.ca)}. Raportul extern vede aici „o schimbare de tendință”. Nu este una: e momentul înregistrării.</div>`);

// 5. CPP complet
const cpp = [['Vânzări de mărfuri (707)', TV('707')], ['Activități diverse (708)', TV('708')], ['Servicii (704)', TV('704')]];
const grup = [
  ['Costul mărfii (607)', g.marfa, 'variabil'],
  ['Curier, ambalaje, comisioane bancare (624, 608, 627)', g.logistica, 'variabil'],
  ['Reclamă și publicitate (6232)', g.reclama, 'marketing'],
  ['Marfă dată gratuit: sportivi, afiliați, mostre (6588)', g.gratis, 'marketing'],
  ['Protocol și donații (6231, 6582)', g.protocol, 'marketing'],
  ['Servicii de la terți (628)', g.servicii, 'fix'],
  ['Personal (641, 646)', g.personal, 'fix'],
  ['Chirie și utilități (612, 605)', g.spatiu, 'fix'],
  ['Amortizarea mașinilor (6811)', g.amort, 'mașini'],
  ['Combustibil (6022)', g.combustibil, 'mașini'],
  ['Asigurări (613)', g.asigurari, 'mașini'],
  ['Dobânzi (666)', g.dobanzi, 'finanțare'],
  ['Alte cheltuieli (604, 611, 635, 626, 625, 603 etc.)', g.alte, 'fix'],
  ['Impozit pe profit (691)', g.impozit, 'impozit'],
];
page('Contul de profit și pierdere complet', '05 · Ian.–oct. 2026', `
${tbl(['Poziție', 'Lei', '% din vânzări', 'Pe lună', 'Tip'], [
  ...cpp.map(([n, v]) => ({ c: [n, nf(v), pc(v / CA), nf(v / 10), 'venit'] })),
  { c: ['<b>Cifra de afaceri</b>', `<b>${nf(CA)}</b>`, '<b>100 %</b>', `<b>${nf(CA / 10)}</b>`, ''], cls: 'tot' },
  ...grup.map(([n, v, t]) => ({ c: [n, sg(-v), pc(v / CA), nf(v / 10), t], cls: t === 'mașini' || t === 'finanțare' ? 'hl' : '' })),
  { c: ['Alte venituri (sconturi, despăgubiri, alte venituri)', sg(ALTE_VEN), pc(ALTE_VEN / CA), nf(ALTE_VEN / 10), 'neregulat'] },
  { c: ['<b>Rezultat contabil</b>', `<b class="neg">${sg(REZ_OFICIAL)}</b>`, `<b>${pc(REZ_OFICIAL / CA)}</b>`, `<b>${sg(REZ_OFICIAL / 10)}</b>`, ''], cls: 'tot' },
], 'small')}
<h2>Costurile, fără marfă (lei și % din vânzări)</h2>
${hbars(grup.slice(1, 13).map(([n, v, t]) => ({ n: n.replace(/ \(.*\)/, '').replace(/:.*/, ''), v, t })).sort((a, b) => b.v - a.v), { val: (r) => r.v, label: (r) => r.n, fmt: (v) => `${nf(v)} lei · ${pc(v / CA)}`, color: (r) => r.t === 'mașini' || r.t === 'finanțare' ? RED : BLUE, lw: 220 })}
<p class="note">Cu roșu: mașinile și finanțarea. Raportul extern nu arată amortizarea în lista de costuri, deși e al treilea cost ca mărime, după marfă și reclamă.</p>`);

// 6. Cascada
const steps = [
  { t: 'Marja după|marfă', v: CA - g.marfa, total: true },
  { t: 'Curier|ambalaje', v: -g.logistica }, { t: 'Reclamă|+ gratuit', v: -(g.reclama + g.gratis + g.protocol) },
  { t: 'Servicii|628', v: -g.servicii }, { t: 'Personal', v: -g.personal }, { t: 'Chirie|utilități', v: -g.spatiu }, { t: 'Alte|cheltuieli', v: -g.alte },
  { t: 'Alte|venituri', v: ALTE_VEN - TV('766') }, { t: 'EBITDA', v: ebitda, total: true },
  { t: 'Amortizare|mașini', v: -g.amort }, { t: 'Dobânzi|+ impozit', v: -(g.dobanzi + g.impozit) + TV('766') }, { t: 'Rezultat', v: REZ_OFICIAL, total: true },
];
let rest100 = 100;
const sute = [['Costul mărfii', g.marfa], ['Curier, ambalaje, comisioane', g.logistica], ['Reclamă, marfă gratuită, protocol', g.reclama + g.gratis + g.protocol], ['Servicii de la terți', g.servicii], ['Personal', g.personal], ['Chirie și utilități', g.spatiu], ['Alte cheltuieli', g.alte], ['Mașini: amortizare, combustibil, asigurări', g.amort + g.combustibil + g.asigurari], ['Dobânzi și impozit', g.dobanzi + g.impozit]]
  .map(([n, v]) => { const p = v / CA * 100; rest100 -= p; return { c: [n, sg(-p, 2), nf(rest100, 2)] }; });
sute.push({ c: ['+ alte venituri', sg(ALTE_VEN / CA * 100, 2), `<b class="neg">${nf(rest100 + ALTE_VEN / CA * 100, 2)}</b>`], cls: 'tot' });
page('De la vânzări la rezultat', '06 · Cascadă', `
${waterfall(steps)}
<p class="note">Mii de lei, ian.–oct. 2026. Graficul pornește de la marja după marfă (${nf(CA - g.marfa)} lei), ca diferențele să se vadă. Gri = scăderi, verde = adaosuri, albastru și roșu = subtotaluri.</p>
<h2>Ce rămâne din 100 de lei vânduți (fără TVA)</h2>
${tbl(['Pas', 'Lei din 100', 'Rămân'], sute, 'small')}
<div class="callout">Până la costurile fixe, fiecare 100 de lei vânduți aduc <b>${nf(contrib * 100, 1)} lei</b> contribuție. Cu costurile fixe de acum și reclama din 2026 (~${mii(S('ads') * 1.2)} lei pe an), pragul de rentabilitate e ~${mii((FIX26 + S('ads') * 1.2) / contrib)} lei vânzări pe an. Cu reclama plafonată la 48.000 lei pe an, pragul coboară la ~${mii((FIX26 + RECLAME27) / contrib)} lei.</div>`);

// 7. Normalizare
let cum = REZ_OFICIAL;
const norm = [['Rezultat contabil', 0, 'balanța la 31.10'], ['+ amortizarea mașinilor (6811)', g.amort, 'cost real, dar fără plată în bani în anul curent'], ['+ dobânzi (666)', g.dobanzi, 'costul finanțării, nu al comerțului'], ['+ impozit pe profit (691)', g.impozit, ''], ['− dobânzi încasate (766)', -TV('766'), '= EBITDA'], ['+ combustibil (6022)', g.combustibil, 'mașini; parțial servește și livrările și B2B'], ['+ asigurări (613)', g.asigurari, 'în mare parte, mașinile'], ['− alte venituri neregulate', -(ALTE_VEN - TV('766')), 'sconturi, despăgubiri: s-ar putea să nu se repete']]
  .map(([n, a, c], i) => { cum += a; return { c: [n, i ? sg(a) : '–', `<b class="${cls(cum)}">${sg(cum)}</b>`, c] }; });
page('Rezultatul normalizat, transparent', '07 · Ajustări', `
<p>Raportul extern ajunge la „+47.927 lei” printr-o ajustare de 192.748 lei pe care nu o explică. Aici ajustările sunt arătate pas cu pas, ca fiecare cititor să aleagă nivelul pe care îl consideră corect.</p>
${tblL(['Pas', 'Ajustare', 'Rezultat cumulat', 'Comentariu'], norm)}
<h2>Concluzia</h2>
<ul>
  <li>Fără mașini și finanțare, activitatea comercială pe 10 luni e <b>aproape de zero (${sg(cum)} lei în varianta prudentă)</b>. „Ușor profitabilă” e o descriere prea optimistă.</li>
  <li>Ajustarea de 192.748 lei din raportul extern corespunde aproape exact cu amortizarea + combustibilul + asigurările + dobânzile (${nf(masini)} lei). <b>E corectă doar dacă mașinile nu țin de activitate.</b> Dacă sunt folosite pentru livrări, B2B și evenimente, o parte din cost trebuie păstrată.</li>
  <li>Amortizarea nu dispare în 2027: mașinile au o valoare rămasă de ${nf(masiniNet)} lei, care se amortizează în continuare (~${mii(g.amort * 1.2)} lei pe an), cu excepția cazului în care sunt vândute.</li>
  <li>Totuși, <b>în bani, firma nu pierde ${nf(-REZ_OFICIAL)} lei.</b> Amortizarea nu e o plată în anul curent; plățile reale pentru mașini sunt ratele, care apar în bilanț (împrumuturi), nu în contul de profit.</li>
</ul>`);

// 8. Reclame
page('Reclame și costul clienților', '08 · Marketing', `
${vbars(lunar, { H: 165, val: (r) => r.ads, label: (r) => r.luna, fmt: (v) => mii(v), color: () => BLUE, note: 'Reclamă trecută în contabilitate (6232), lei pe lună' })}
${tbl(['Lună', 'Cheltuit pe reclame', 'Comenzi din reclame', 'Vânzări din reclame', 'ROAS real', 'Vânzări magazin online'], [
  { c: ['Octombrie 2026', '12.787', '125', '25.040', '1,96', '193.878'] },
  { c: ['Noiembrie 2026', '8.206', '62', '15.512', '1,89', '183.487'] },
  { c: ['Diferență', '−36 %', '−50 %', '−38 %', '', '<b>−5 %</b>'], cls: 'tot' },
], 'small')}
<p class="note">Sursa: Reclame Prime, cu ROAS real calculat din comenzile Shopify, nu din ce raportează platformele. Google PMax raporta ~74 de conversii, iar Shopify vedea ~2.</p>
<h2>Pragul la care reclama se plătește</h2>
<ul>
  <li><b>Pe contribuție (${nf(contrib * 100, 1)} %):</b> 1 leu de reclamă trebuie să aducă ${nf(1 / contrib, 2)} lei vânzări noi, fără TVA, ca să se plătească pe sine. Acesta e pragul din raportul extern (3,53).</li>
  <li><b>Pe marja reală a comenzii (după reduceri, comisioanele de afiliat și puncte, ~17 %):</b> pragul e <b>ROAS 5,88</b>. Aplicația Reclame Prime îl folosește pentru deciziile de oprire și de creștere.</li>
  <li><b>Campaniile peste prag:</b> Google Search Prime Whey (ROAS 8,14 în noiembrie) și Search Cremă de orez (6,16). <b>Sub 1:</b> PMax Volum (0,8), PMax Marjă mare (0,53), Search Creapure (0,1).</li>
  <li>Pe Meta, singurul produs care se vinde unui public nou e <b>crema de orez</b>: 58 % dintre clicuri ajung pe pagină, față de 27 % la Prime Whey și 15 % la creatină.</li>
</ul>
<h2>Regulile pentru 2027 (deja decise)</h2>
<ul>
  <li>Maximum <b>4.000 lei pe lună pe toate reclamele</b>: Meta 1.400, Google 2.300, ChatGPT 300. Plafoanele sunt setate în aplicație. Față de media din 2026 (${nf(S('ads') / 10)} lei pe lună), economia e ~${mii(S('ads') * 1.2 - RECLAME27)} lei pe an.</li>
  <li>Bugetul merge pe căutările cu intenție de cumpărare și pe crema de orez. Ce rămâne sub ROAS 1 după 4 săptămâni se oprește.</li>
  <li><b>Marfa dată gratuit (6588: ${nf(g.gratis)} lei în 10 luni)</b> e tot cost de marketing. Planul de profit o limitează la 2.000 lei pe lună, cu document pentru fiecare ieșire.</li>
</ul>`);

// 9. Canale
page('Canale de vânzare și B2B', '09 · Canale', `
${tblL(['Canal', 'Vânzări 2026 (aprox.)', 'Marjă după marfă', 'Observații'], [
  { c: ['<b>Magazinul online</b> (Shopify)', '~1,45 mil.', '~33–35 %', 'net Shopify ian.–nov. ~1,32 mil. (+9 % față de 2025); coșul mediu a scăzut de la ~320 la ~280 lei'] },
  { c: ['<b>B2B</b> (săli, cluburi, revânzători)', '~0,6–0,8 mil.', '~32 % (sept.)', '106 facturi către 46 de firme în septembrie; agent de vânzări din 26.10'] },
  { c: ['<b>PrimeStore Sibiu</b> (magazin fizic)', '~0,5 mil.', '~40 %', '~59.000 lei în octombrie; profitul se urmărește în aplicația Prime Store din 27.11'] },
  { c: ['<b>eMAG</b>', '~0', '~20 % după comision', '78 de fișe încărcate pe 16.11'] },
], 'small')}
<p class="note">Sumele pe canale sunt aproximative și se suprapun parțial: balanța nu separă canalele.</p>
<h2>B2B în septembrie 2026 (din Oblio)</h2>
${tblL(['Indicator', 'Valoare'], [
  { c: ['Vânzări B2B după discount', '67.600 lei'] }, { c: ['Discounturi pe factură', '−4.421 lei'] }, { c: ['Marjă brută (la ultimul preț de achiziție)', '~32 %'] },
  { c: ['Clienți cu marjă negativă', 'Clubul Sportiv Universitar −43 %, Carpalat −16 %'] }, { c: ['Clienți sub 20 %', 'AS Club Sportiv Eduard 10 %, Comay 14 %, Extrem-Nicola-Sport 16 %, Gym Two 17 %, AS Club Sportiv 18 %, Respect Club 19 %'] },
], 'small')}
<h2>Ce rezultă</h2>
<ul>
  <li><b>B2B nu strică marja medie</b> (~32 %, aproape cât site-ul), dar are clienți vânduți sub cost. E nevoie de o listă de prețuri B2B cu un minim sub care aplicația Prime B2B să nu permită facturarea.</li>
  <li><b>GymStack (Muscle Shop SRL) e client B2B și concurent în același timp.</b> Produsele Prime Supplements apar la ei la 360 lei (Prime Whey 2 kg, față de 390 pe site), dar cu stoc 0, deci sunt prețuri vechi. Trebuie cerută actualizarea, ca să nu strice prețul în comparatoare și în răspunsurile AI.</li>
  <li><b>Coșul mediu online</b> e pârghia cea mai ieftină: +10 lei pe coș la ~6.500 de comenzi pe an înseamnă ~65.000 lei vânzări în plus, fără reclamă. Pachetele pe obiectiv sunt LIVE din 13.12.</li>
  <li><b>PrimeStore</b> are marja cea mai mare, dar și chirie și personal. Decizia (păstrare, program redus sau închidere) se ia după 2 luni de profit măsurat în aplicație.</li>
</ul>`);

// 10. Capital de lucru
page('Capital de lucru, stocuri și finanțare', '10 · Bilanț', `
${tbl(['Poziție', '01.01.2026', '30.09.2026', '31.10.2026'], bil.map(([n, a, b, c]) => ({ c: [n, nf(a), nf(b), nf(c)] })), 'small')}
<div class="tiles">
  <div class="tile"><span>Zile de stoc</span><b>${nf(DSI)}</b><em>stoc / costul mărfii pe zi</em></div>
  <div class="tile"><span>Zile de încasare (clienți)</span><b>${nf(DSO)}</b><em>cu TVA la numărător și la numitor</em></div>
  <div class="tile"><span>Zile de plată (furnizori)</span><b>${nf(DPO)}</b><em>cu TVA la numărător și la numitor</em></div>
</div>
<h2>Ce înseamnă</h2>
<ul>
  <li><b>Ciclul banilor e de ~${nf(DSI + DSO - DPO)} de zile</b> (stoc + încasare − plată). Furnizorii finanțează doar ~${nf(DPO)} de zile, iar restul vine de la asociați.</li>
  <li><b>Stocul:</b> la 90 de zile ar fi ~${nf(cogsZi * 90)} lei (<b>${nf(stoc - cogsZi * 90)} lei eliberați</b>), iar la 110 zile ar fi ~${nf(cogsZi * 110)} lei (${nf(stoc - cogsZi * 110)} lei eliberați). Banii eliberați merg la împrumuturile din 167, ca să scadă dobânzile. Stocul se reduce prin comenzi mai mici și lichidarea produselor care nu se vând, nu prin reduceri generale.</li>
  <li><b>Încasările:</b> ${nf(DSO)} de zile e un ritm normal pentru un mix cu B2B. Raportul extern ajunge la 45 de zile pentru că împarte soldul cu TVA la vânzări fără TVA. Rămân de recuperat facturile persoanelor fizice fără plată găsită (verificarea din 1.12) și decontul Cargus din 20.11.2024 (2.442,99 lei).</li>
  <li><b>Finanțarea:</b> asociații au dat ${nf(-sf(r10, '4551'))} lei (4551), iar alte împrumuturi sunt ${nf(-sf(r10, '167'))} lei (167), în total ${nf(finantare)} lei. Capitalurile proprii sunt ${sg(capPropriu)} lei. De discutat cu contabila: transformarea unei părți din împrumuturile asociaților în capital, ca bilanțul să nu mai arate capitaluri proprii negative.</li>
  <li><b>Ieșirile din stoc depășesc costul mărfii cu ${nf(out371 - COGS)} lei, iar diferența se explică în mare parte:</b> ${nf(g.gratis)} lei sunt marfă dată gratuit (6588), care iese tot din 371, iar restul sunt transferuri între gestiuni trecute ca 371 = 371 (în septembrie, un transfer de 15.413 lei a fost înregistrat de două ori). Nu e o lipsă în gestiune.</li>
  <li><b>Avansul de trezorerie de 33.000 lei (542)</b> e deschis din septembrie și trebuie justificat sau restituit.</li>
</ul>`);

// 11. Piață
page('Piața și poziția Prime Supplements', '11 · Piață', `
${hbars(sport.map((r) => ({ ...r, n: r.marca.replace(/ \(.*\)/, '') })), { val: (r) => r.ca2025, label: (r) => r.n, fmt: (v, r) => `${nf(v / 1e6, 2)} mil. · ${r.crestere2025 > 0 ? '+' : ''}${nf(r.crestere2025, 1)} %`, color: (r) => r.me ? RED : BLUE, lw: 170 })}
<p class="note">Cele 14 firme de nutriție sportivă din eșantion, după cifra de afaceri din 2025 (bilanțuri ANAF), cu creșterea față de 2024. Eșantionul amestecă producători, importatori și comercianți.</p>
${tblL(['Indicator', 'Valoare'], [
  { c: ['Piața eșantionului 2025', `${nf(totSport / 1e6, 2)} mil. lei (+${nf((totSport / tot24 - 1) * 100, 2)} % față de 2024)`] },
  { c: ['Cota Prime Supplements în eșantion', pc(2215591 / totSport, 2)] },
  { c: ['Locul după vânzări / după creștere', `${sport.findIndex((r) => r.me) + 1} din 14 / 2 din 14 (după Balkan, +114,9 %)`] },
  { c: ['Marja netă la cei mai profitabili', 'GymStack 19,9 %, Vitabolic 17,6 %, Suplimax 15,2 %, Balkan 10,0 %'] },
], 'small')}
<h2>Ce învățăm de la concurenți</h2>
<ul>
  <li><b>Profitul vine din costuri fixe mici, nu din vânzări mari.</b> GymStack face 17,5 mil. cu 8 angajați, iar Vitabolic 20,7 mil. cu 10. Pro Nutrition și DY Nutrition, deși mult mai mari, au marjă mică sau negativă.</li>
  <li><b>Prețurile Prime Supplements sunt la nivelul pieței:</b> Prime Whey 215 lei (1 kg) și 390 lei (2 kg), locul 2 din 23 de mărci românești la prețul pe gramul de proteină. Crema de orez costă 60–70 lei. Problema nu e prețul, ci notorietatea la clienții noi.</li>
  <li><b>Programul de fidelitate</b> Prime Puncte (3 %, valabil 24 de luni) e competitiv față de Pro Nutrition (2,5 %, 150 de zile) și GymBeam (90 de zile). Lipsesc recomandarea unui prieten și nivelurile de client.</li>
</ul>`);

// 12. Scenarii
page('Scenarii 2027 corectate', '12 · Buget 2027', `
<p><b>Ipoteze comune tuturor scenariilor:</b></p>
<ul class="tight">
  <li><b>Costuri fixe 2026:</b> ${nf(FIX26)} lei pe an (tot ce nu e marfă, reclamă, logistică sau impozit, adus la 12 luni), inclusiv amortizarea mașinilor.</li>
  <li><b>Logistică:</b> ${pc(VAR, 2)} din vânzări.</li>
  <li><b>Reclame:</b> 48.000 lei pe an (plafonul decis).</li>
  <li><b>Alte venituri:</b> 0, pentru prudență.</li>
  <li><b>Impozit:</b> 16 %, cu pierderea reportată deductibilă până la 70 % din profit.</li>
</ul>
${tbl(['Scenariu', 'Vânzări', 'Marjă', 'Costuri fixe', 'Rezultat brut', 'Impozit', 'Rezultat net', 'Pe lună'], sc.map((s) => ({ c: [s.nume, nf(s.ca), pc(s.marja), nf(s.fix), `<span class="${cls(s.brut)}">${sg(s.brut)}</span>`, nf(s.imp), `<b class="${cls(s.net)}">${sg(s.net)}</b>`, `<span class="${cls(s.luna)}">${sg(s.luna)}</span>`] })), 'small')}
${vbars(sc.map((s, i) => ({ ...s, k: ['Stagnare', '+10 %', '+10 % cu măsuri', '4 mil.', '4 mil. cu măsuri'][i] })), { H: 175, val: (r) => r.net, label: (r) => r.k, fmt: (v) => sg(v / 1000) + ' mii', color: (r, v) => v >= 0 ? POS : NEG, note: 'Rezultat net 2027, lei' })}
<h2>Cum se citesc</h2>
<ul>
  <li><b>„Măsurile” din planul de profit:</b> marjă de 35 % (prețuri și mix), 628 cu −5.000 lei pe lună, marfă gratuită cu −4.000 lei pe lună, flota cu −5.000 lei pe lună, curier cu −2.000 lei pe lună. La +10 % vânzări, ele aduc ~${mii(sc[2].net - sc[1].net)} lei pe an în plus. Contează mai mult decât creșterea vânzărilor.</li>
  <li><b>Planul 4 milioane</b> are marja mai mică (31,6 %: B2B, eMAG, farmacii) și un om în plus la depozit. Fără măsurile de profit, câștigul e modest pentru cât stoc și câtă finanțare cere (+300.000–400.000 lei stoc).</li>
  <li><b>Pragul de rentabilitate 2027:</b> ~${mii(prag(0.335, FIX26))} lei vânzări la marja actuală, ~${mii(prag(0.35, FIX26 - MASURI_FIX))} lei cu măsurile de profit.</li>
  <li><b>Scenariile raportului extern</b> (+246.564 lei la 3 mil.) presupun reclame de 180.000 lei pe an, costuri fixe de 450.000 lei (adică fără mașini) și impozit fără pierderea reportată. Nu se pot compara direct cu cele de aici.</li>
</ul>`);

// 13. Sensibilitate
const caAx = [2200000, 2500000, 2800000, 3200000, 3600000, 4000000], mAx = [0.32, 0.335, 0.35, 0.365, 0.38];
const cell = (v) => { const a = Math.min(1, Math.abs(v) / 400000); return `<td class="r" style="background:${v >= 0 ? `rgba(19,135,95,${0.12 + a * 0.55})` : `rgba(214,48,58,${0.12 + a * 0.55})`};color:${a > 0.6 ? '#fff' : INK}">${sg(v / 1000)}</td>`; };
const sens = (fix) => `<table class="heat"><thead><tr><th>Marjă \\ Vânzări</th>${caAx.map((c) => `<th class="r">${nf(c / 1e6, 1)} mil.</th>`).join('')}</tr></thead><tbody>${mAx.map((m) => `<tr><td><b>${pc(m)}</b></td>${caAx.map((c) => cell(c * (m - VAR) - fix - RECLAME27)).join('')}</tr>`).join('')}</tbody></table>`;
page('Sensibilitate: vânzări × marjă', '13 · Sensibilitate', `
<h2>Cu costurile fixe de acum (${nf(FIX26)} lei pe an)</h2>
${sens(FIX26)}
<h2>Cu măsurile de cost din planul de profit (${nf(FIX26 - MASURI_FIX)} lei pe an)</h2>
${sens(FIX26 - MASURI_FIX)}
<p class="note">Rezultat înainte de impozit, în mii de lei, cu reclame de 48.000 lei pe an și logistică de ${pc(VAR, 2)}. Verde = profit, roșu = pierdere; nuanța mai închisă arată o sumă mai mare, iar semnul e scris în fiecare celulă.</p>
<ul>
  <li><b>1 punct de marjă</b> valorează ~25 mii lei pe an la 2,5 mil. vânzări și ~40 mii lei la 4 mil.</li>
  <li><b>1 leu economisit din costurile fixe</b> valorează cât ~${nf(1 / (0.335 - VAR), 1)} lei de vânzări în plus la marja actuală.</li>
  <li>Cu costurile de acum, profitul apare abia de la ~${nf(prag(0.335, FIX26) / 1e6, 1)} mil. lei vânzări la marja actuală. Cu măsurile de cost, apare de la ~${nf(prag(0.335, FIX26 - MASURI_FIX) / 1e6, 1)} mil.</li>
</ul>`);

// 14. Plan
page('Planul de acțiune', '14 · Ce facem', `
${tblL(['#', 'Măsura', 'Efect estimat pe lună', 'Stare'], [
  { c: ['1', 'Reclame plafonate la 4.000 lei pe lună, doar pe campaniile peste ROAS 5,88', '+9.000', 'decis 30.11, setat în aplicație'] },
  { c: ['2', 'B2B cu agentul: 10 săli noi pe lună, +40.000 lei vânzări', '+10.000', 'contract și aplicație existente; ținta lunară de urmărit'] },
  { c: ['3', 'Marjă după marfă de la 32–33 % la 35 % (prețuri, mix Prime, transport gratuit de la 350 lei)', '+6.000', 'parțial'] },
  { c: ['4', 'Servicii de la terți (628) de la 14.700 la 9.000 lei pe lună', '+5.000', 'de făcut: lista abonamentelor'] },
  { c: ['5', 'Marfă gratuită (6588) de la 6.400 la maximum 2.000 lei pe lună, cu document', '+4.000', 'de făcut'] },
  { c: ['6', 'Flota de mașini: vânzarea sau ieșirea din leasing a celor care nu aduc vânzări', '+4.000–6.000', 'decizia lui Marius'] },
  { c: ['7', 'Curierat de la 8.000 la 6.000 lei pe lună (renegociere Cargus, colete mai mici)', '+2.000', 'de făcut'] },
  { c: ['8', 'PrimeStore: profitul real măsurat 2 luni, apoi decizia', '0–3.000', 'aplicația e LIVE'] },
  { c: ['9', 'Stoc sub 110 zile; banii merg la împrumuturile din 167', '+1.000–2.000', 'parțial'] },
  { c: ['10', 'Închiderea lunară până pe 15, cu descărcarea gestiunii pe lună', 'fără ea nu se vede profitul', 'de cerut la Eurotax'] },
], 'small')}
<h2>Primele 90 de zile</h2>
${tblL(['Perioada', 'Ce se face'], [
  { c: ['<b>Ianuarie</b>', 'Închiderea lunii până pe 15, cu noiembrie și decembrie închise corect; lista abonamentelor (628); bugetul de marfă gratuită; prima verificare a reclamelor pe 14 zile (15.01).'] },
  { c: ['<b>Februarie</b>', 'Prețurile pentru marja de 35 % (fiecare preț cu „da”); pragul de transport gratuit; renegocierea Cargus; prețul minim B2B în aplicație.'] },
  { c: ['<b>Martie</b>', 'Decizia pentru flotă și pentru PrimeStore, pe 2 luni de date; testul pe public cald (5 lei pe zi); bugetul de numerar pe 13 săptămâni.'] },
], 'small')}
<h2>Indicatori lunari (în raportul din ziua 2 a lunii)</h2>
${tbl(['Indicator', 'Acum', 'Ținta 2027'], [
  { c: ['Rezultat lunar înainte de impozit', `${sg(REZ_OFICIAL / 10)} lei (media 2026)`, '≥ +20.000 lei'] },
  { c: ['Marjă după costul mărfii', pc(1 - COGS / CA), '≥ 35 %'] },
  { c: ['Costuri fixe pe lună (fără reclame)', nf(FIX26 / 12), `≤ ${nf((FIX26 - MASURI_FIX) / 12)}`] },
  { c: ['Reclame / ROAS real', `${nf(S('ads') / 10)} lei / ~1,9`, '≤ 4.000 lei / ≥ 5,88 pe ce rămâne'] },
  { c: ['Zile de stoc', nf(DSI), '≤ 110'] },
  { c: ['Vânzări B2B pe lună', '~67.600 (sept.)', '≥ 100.000'] },
  { c: ['Coșul mediu online', '~280 lei', '≥ 300 lei'] },
], 'small')}`);

// 15. Riscuri
page('Riscuri și semnale de urmărit', '15 · Riscuri', `
${tblL(['Risc', 'Ce se poate întâmpla', 'Cum se urmărește'], [
  { c: ['<b>Contabilitate închisă târziu</b>', 'Rezultatele lunare sunt distorsionate (ARBOS: septembrie −69.171, octombrie +29.533), iar deciziile se iau pe cifre greșite. Noiembrie încă nu e închis.', 'închiderea până pe 15; descărcarea gestiunii din Oblio pe lună'] },
  { c: ['<b>TVA pe marfa dată gratuit</b>', 'Marfa dată pentru promovare (6588, vouchere pentru sportivi) poate fi tratată ca livrare cu plată în natură. Riscul e de până la ~24.000 lei TVA pe toată perioada.', 'întrebare deschisă la contabilă'] },
  { c: ['<b>Stoc mare, cu expirare</b>', 'Pierderi la produsele expirate și bani blocați (~140 de zile de stoc).', 'alertele de expirare din Prime Store; comenzi pe vânzările din ultimele 60 de zile'] },
  { c: ['<b>Creștere finanțată din datorii</b>', 'Planul 4 milioane cere +300.000–400.000 lei în stoc. Fără finanțare, B2B-ul și farmaciile (plată la 30–90 de zile) nu pot crește.', 'bugetul de numerar pe 13 săptămâni'] },
  { c: ['<b>Vânzări sub cost în B2B</b>', 'Clienți cu marjă negativă: −43 %, −16 %.', 'prețul minim B2B blocat în aplicație'] },
  { c: ['<b>Puțini clienți noi</b>', 'Reclama aduce puțini clienți noi pe profit. Vânzările vin mai ales din direct, organic, e-mail și Instagram.', 'clienți noi pe lună; recumpărarea la 30/60/90 de zile'] },
  { c: ['<b>Prețuri vechi la revânzători</b>', 'GymStack afișează Prime Whey 2 kg la 360 lei, sub prețul de pe site, și strică percepția prețului.', 'verificare lunară a revânzătorilor'] },
  { c: ['<b>Facturi neîncasate</b>', 'Persoane fizice cu facturi fără plată găsită; decontul Cargus din 2024 (2.442,99 lei) neîncasat.', 'lista din verificarea din 1.12'] },
], 'small')}
<div class="callout">Semnalul cel mai important pentru 2027: <b>3 luni la rând cu rezultat pozitiv în balanța închisă la timp</b>, cu numerar pozitiv după plata obligațiilor. Abia după aceea se justifică extinderea (farmacii, eMAG, revânzători) și mai mult stoc.</div>`);

// Anexa A
page('Anexa A – erorile raportului din 15.12.2026', 'Anexa A', `
<p>Raportul extern („Analiză economică și comercială”, 8 pagini) are calculele aproape toate corecte. Mai jos sunt doar punctele care trebuie corectate. Verificarea completă e în <i>VERIFICARE-RAPORT-ANALIZA-EXTERN-2026-12-15.md</i>.</p>
${tblL(['#', 'Ce scrie raportul', 'Ce arată datele', 'Impact'], [
  { c: ['1', 'Octombrie e o „schimbare de tendință” (marjă 43,64 %); 98 % din rezultatul ajustat vine din octombrie', `Efectul facturii ARBOS (30.09 în SAGA, 1.10 în Oblio); septembrie + octombrie: ${pc(1 - sepOct.cogs / sepOct.ca)}`, 'mare'] },
  { c: ['2', 'Rezultat ajustat +47.927 lei, după „normalizări convenite” de 192.748 lei', `Ajustarea nu e explicată. E aproape egală cu costul mașinilor (${nf(masini)} lei), care sunt costuri reale`, 'mare'] },
  { c: ['3', 'Prognoza internă dă −5.991 lei; diferența până la +28.678 e „neexplicată”', 'E explicată: alte venituri 34.367 lei (28.639 × 1,2), procentele nerotunjite și impozitul cu pierderea reportată', 'mediu'] },
  { c: ['4', 'Scenariile 2027 cu reclame de 180.000 lei pe an; plafonul de 4.000 lei e numit „propunere”', 'Plafonul e decis pe 30.11 și setat în aplicație', 'mare'] },
  { c: ['5', 'Lista costurilor principale nu conține amortizarea', `Amortizarea (${nf(g.amort)} lei) e al treilea cost ca mărime`, 'mediu'] },
  { c: ['6', '6588 = „alte cheltuieli de exploatare”, cu o economie posibilă de 10–20 %', 'E marfă dată gratuit; planul existent o reduce cu ~70 %', 'mediu'] },
  { c: ['7', 'Ieșirile din 371 depășesc 607 cu 176.571 lei, de reconciliat', 'Marfa gratuită (6588) + transferurile între gestiuni (371 = 371)', 'mic'] },
  { c: ['8', 'Finanțări de la asociați: 1.279.789 lei', `Plus împrumuturile din 167 (243.080) = ${nf(finantare)} lei`, 'mic'] },
  { c: ['9', 'Clienții = 45 de zile de vânzări', `Soldul cu TVA e împărțit la vânzări fără TVA; comparabil: ~${nf(DSO)} de zile`, 'mic'] },
  { c: ['10', 'Impozit 16 % pe tot profitul', 'Pierderea reportată acoperă până la 70 % din profit, deci profitul net e subestimat', 'mic'] },
  { c: ['11', 'Prime Whey la GymStack: 179 / 360 lei, deci posibilă migrare a clienților', 'GymStack e client B2B; produsele aveau stoc 0 (prețuri vechi); 179 lei nu apare în datele noastre', 'mic'] },
  { c: ['12', 'Bănci și casă: 66.407 / 102.230', 'SAGA (512 + 531): 65.086 / 103.939', 'neglijabil'] },
], 'small')}`);

// Anexa B
const conturi = [['70', 'Vânzări (70x)', 'C'], ['607', 'Cost marfă', 'D'], ['624', 'Transport', 'D'], ['608', 'Ambalaje', 'D'], ['6232', 'Reclamă', 'D'], ['6588', 'Marfă gratuită', 'D'], ['628', 'Servicii terți', 'D'], ['641', 'Salarii', 'D'], ['612', 'Chirie', 'D'], ['6811', 'Amortizare', 'D'], ['6022', 'Combustibil', 'D'], ['613', 'Asigurări', 'D'], ['666', 'Dobânzi', 'D'], ['604', 'Mat. nestocate', 'D'], ['611', 'Reparații', 'D'], ['635', 'Taxe', 'D']];
page('Anexa B – balanța lunară pe conturi', 'Anexa B · rulaje, lei', `
<table class="tiny"><thead><tr><th>Cont</th>${LUNI.slice(0, 10).map((l) => `<th class="r">${l}</th>`).join('')}<th class="r">Total</th></tr></thead><tbody>
${conturi.map(([p, n, s]) => { const v = B.slice(0, 10).map((r) => rl(r, p, s)); return `<tr><td>${p} ${n}</td>${v.map((x) => `<td class="r">${nf(x)}</td>`).join('')}<td class="r"><b>${nf(v.reduce((a, b) => a + b, 0))}</b></td></tr>`; }).join('')}
<tr class="tot"><td>Rezultat</td>${lunar.map((x) => `<td class="r ${cls(x.rez)}">${sg(x.rez)}</td>`).join('')}<td class="r"><b class="neg">${sg(REZ_OFICIAL)}</b></td></tr>
</tbody></table>
<p class="note">Rulaje lunare din balanțele sintetice SAGA. Noiembrie (neînchis): vânzări ${nf(nov.ca)} lei, fără costuri înregistrate.</p>
<h2>Anexa C – surse</h2>
<ol class="small-list">
  <li>Balanțele de verificare sintetice PRIME SPORT SUPPLEMENTS SRL, ianuarie–noiembrie 2026 (Eurotax Partners; SAGA C, baza din 01.12.2026).</li>
  <li>Bilanțurile ANAF 2022–2025: Prime Supplements și 38 de firme de suplimente (14 din nutriție sportivă).</li>
  <li>Planul de profit 2027 (01.12.2026), planul „4 milioane lei în 2027” (13.12.2026), piața suplimentelor și estimarea 2027 (13.12.2026).</li>
  <li>Analiza „De ce nu aduc reclamele comenzi” (30.11.2026) și strategia de reclame pentru Q1 2027 (Reclame Prime, ROAS real din Shopify).</li>
  <li>Închiderea din octombrie 2026 (Oblio, 09.11), ieșirile fără vânzare din septembrie, marja B2B din septembrie (Oblio, 20.11).</li>
  <li>Prețurile din Shopify (citite pe 15.12.2026) și analizele concurenților (25.11 și 13.12.2026).</li>
  <li>Raportul extern „Analiză economică și comercială” (15.12.2026) și verificarea lui.</li>
</ol>
<p class="note">Document de lucru pentru decizii manageriale. Cifrele din balanță sunt exacte; ajustările și scenariile sunt estimări, cu ipotezele scrise lângă fiecare tabel. Generat cu <i>build-raport-economic.mjs</i>, care recalculează totul din balanțe.</p>`);

// ---------- HTML ----------
const css = `
@page { size: A4; margin: 15mm 14mm 16mm 14mm;
  @bottom-left { content: "Prime Supplements · Analiză economică 2026 · Confidențial"; font: 7.5pt 'Segoe UI', Arial; color: ${MUTED}; }
  @bottom-right { content: counter(page) " / " counter(pages); font: 7.5pt 'Segoe UI', Arial; color: ${MUTED}; } }
@page :first { @bottom-left { content: none; } @bottom-right { content: none; } }
* { box-sizing: border-box; }
body { font-family: 'Segoe UI', Arial, sans-serif; color: ${INK}; font-size: 9.3pt; line-height: 1.42; margin: 0; }
section.page { break-after: page; }
section.page:last-child { break-after: auto; }
.kicker { font-size: 7.8pt; letter-spacing: .12em; text-transform: uppercase; color: ${RED}; font-weight: 700; border-top: 3px solid #111; padding-top: 6px; }
h1 { font-size: 19pt; margin: 4px 0 8px; line-height: 1.15; }
h2 { font-size: 11pt; margin: 12px 0 5px; color: #111; break-after: avoid; }
p { margin: 4px 0 7px; }
ul, ol { margin: 3px 0 7px 18px; padding: 0; } li { margin: 2px 0; }
ul.big li, ol.big li { margin: 5px 0; } ul.tight li { margin: 0; }
table { width: 100%; border-collapse: collapse; margin: 6px 0 8px; font-size: 8.6pt; }
th { background: #111; color: #fff; font-weight: 600; text-align: left; padding: 4px 6px; }
td { padding: 3.3px 6px; border-bottom: 1px solid ${GRID}; vertical-align: top; }
tr { break-inside: avoid; }
table.small { font-size: 8pt; } table.tiny { font-size: 6.9pt; } table.tiny td, table.tiny th { padding: 2.5px 3px; }
.r { text-align: right; white-space: nowrap; }
tr.tot td { border-top: 1.5px solid #111; font-weight: 600; background: #f6f7f9; }
tr.hl td { background: #fff3f3; }
.pos { color: ${POS}; } .neg { color: ${NEG}; } b.pos, b.neg { font-weight: 700; }
.cap { font-size: 7.8pt; color: ${MUTED}; text-align: right; margin-top: 6px; }
.note { font-size: 7.6pt; color: ${MUTED}; }
.callout { border-left: 4px solid ${RED}; background: #f6f7f9; padding: 8px 12px; margin: 10px 0; break-inside: avoid; }
.tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 8px 0 10px; }
.tile { background: #f6f7f9; border-radius: 6px; padding: 8px 10px; break-inside: avoid; }
.tile span { display: block; font-size: 7.6pt; color: ${MUTED}; } .tile b { display: block; font-size: 14.5pt; margin: 2px 0; } .tile em { font-style: normal; font-size: 7.4pt; color: ${MUTED}; }
svg.chart { width: 100%; height: auto; display: block; margin: 4px 0 6px; break-inside: avoid; }
svg text { font-family: 'Segoe UI', Arial, sans-serif; fill: ${INK}; } svg .val { font-size: 10px; font-weight: 600; } svg .lab { font-size: 10px; fill: ${MUTED}; } svg .lab2 { font-size: 10.5px; } svg .b { font-weight: 700; }
.heat td { font-weight: 600; } .heat td:first-child { text-align: left; }
.cover { padding-top: 38mm; } .cover .brand { font-weight: 800; letter-spacing: .2em; color: ${RED}; border-top: 4px solid #111; padding-top: 10px; }
.cover .big { font-size: 31pt; margin: 18px 0 8px; } .cover .sub { font-size: 13pt; color: #333; max-width: 150mm; }
.cover .meta { margin-top: 22px; color: ${MUTED}; font-size: 9pt; } .cover .toc { margin-top: 26mm; columns: 2; font-size: 9pt; } .cover .toc h3 { column-span: all; margin: 0 0 6px; }
.small-list li { margin: 3px 0; font-size: 8.4pt; }
`;
const html = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>Prime Supplements – Analiză economică și comercială 2026</title><style>${css}</style></head><body>${P.join('\n')}</body></html>`;
const outHtml = path.join(here, 'raport-economic-2026.html'), outPdf = path.join(here, 'Prime_Supplements_Analiza_economica_2026.pdf');
fs.writeFileSync(outHtml, html);
execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--no-sandbox', '--run-all-compositor-stages-before-draw', '--virtual-time-budget=20000', '--no-pdf-header-footer', `--print-to-pdf=${outPdf}`, 'file:///' + outHtml.replace(/\\/g, '/')], { stdio: 'ignore' });
console.log(JSON.stringify({ CA, COGS, ebitda, masini, FIX26, VAR, DSI, DSO, DPO, finantare, capPropriu, alte: g.alte, sc: sc.map((s) => [s.nume, Math.round(s.brut), Math.round(s.net)]), pragActual: Math.round(prag(0.335, FIX26)), pragMasuri: Math.round(prag(0.35, FIX26 - MASURI_FIX)) }, null, 1));
