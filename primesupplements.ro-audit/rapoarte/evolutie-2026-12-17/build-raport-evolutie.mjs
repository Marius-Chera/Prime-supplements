// Raportul „Evoluția magazinului online după modificări (oct.–dec. 2026) și estimări pentru 2027” (17.12.2026).
// Rulare: node build-raport-evolutie.mjs
// Citește date/*.json și date/*.txt (Shopify ShopifyQL, Search Console, Clarity, cronologia din JURNAL)
// și scrie raport-evolutie.html + Prime_Supplements_Evolutie_oct-dec_2026_si_2027.pdf (Chrome headless).
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const D = (f) => path.join(here, 'date', f);
const sh = JSON.parse(fs.readFileSync(D('shopify-lunar.json'), 'utf8'));
const cron = JSON.parse(fs.readFileSync(D('cronologie.json'), 'utf8'));
const cl = JSON.parse(fs.readFileSync(D('clarity-2026-12-17.json'), 'utf8'));
const sug = JSON.parse(fs.readFileSync(D('sugestii.json'), 'utf8'));
const gscTxt = (f) => fs.readFileSync(D(f), 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).join(' ').trim().split(/\s+/).map((x) => x.split(':').map((v, i) => (i ? +v : v)));
const G = gscTxt('gsc-zilnic.txt');            // [zi, clicuri, afișări, poziție]
const GN = gscTxt('gsc-zilnic-fara-marca.txt'); // [zi, clicuri, afișări]

// ---------- formatare ----------
const nf = (v, dd = 0) => v == null || !isFinite(v) ? '–' : Number(v).toLocaleString('ro-RO', { minimumFractionDigits: dd, maximumFractionDigits: dd });
const sg = (v, dd = 0) => (v < 0 ? '−' : v > 0 ? '+' : '') + nf(Math.abs(v), dd);
const pc = (v, dd = 0) => (v < 0 ? '−' : v > 0 ? '+' : '') + nf(Math.abs(v * 100), dd) + ' %';
const lei = (v) => nf(v) + ' lei';
const mii = (v) => nf(v / 1000) + ' mii lei';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const S = (a) => a.reduce((x, y) => x + y, 0);
const cls = (v) => v >= 0 ? 'pos' : 'neg';

// paletă (validată cu dataviz/validate_palette.js: #2f62b3 + #d97a1a trec toate verificările pe alb)
const BLUE = '#2f62b3', ORANGE = '#d97a1a', MUTEDBAR = '#aeb6c2', RED = '#ec1e24', POS = '#13875f', NEG = '#d6303a', INK = '#1d2433', MUTED = '#5b6474', GRID = '#e3e6ea';

// ---------- vânzări ----------
const on = Object.fromEntries(sh.online.map(([m, v, o]) => [m, { v, o }]));
const LUNI_RO = { '01': 'ian.', '02': 'feb.', '03': 'mar.', '04': 'apr.', '05': 'mai', '06': 'iun.', '07': 'iul.', '08': 'aug.', '09': 'sept.', '10': 'oct.', '11': 'nov.', '12': 'dec.' };
const LUNI_ORD = ['ian.', 'feb.', 'mar.', 'apr.', 'mai', 'iun.', 'iul.', 'aug.', 'sept.', 'oct.', 'nov.', 'dec.']; // ordine explicită (cheile '10'–'12' s-ar sorta primele într-un obiect)
const DEC25 = { v: sh.dec_1_16_2025[0], o: sh.dec_1_16_2025[1] };
const DEC26 = on['2026-12_1-16'];
const AOV = (m) => sh.aov_shopify[m];
const yoyRows = ['06', '07', '08', '09', '10', '11', '12'].map((mm) => {
  const a = mm === '12' ? DEC25 : on['2025-' + mm], b = mm === '12' ? DEC26 : on['2026-' + mm];
  return { mm, lab: LUNI_RO[mm] + (mm === '12' ? ' 1–16' : ''), a, b, g: b.v / a.v - 1, go: b.o / a.o - 1, aov25: AOV('2025-' + mm), aov26: AOV(mm === '12' ? '2026-12_1-16' : '2026-' + mm), dupa: +mm >= 10 };
});
const sumP = (rows, k) => rows.reduce((s, r) => s + r[k].v, 0);
const sumO = (rows, k) => rows.reduce((s, r) => s + r[k].o, 0);
const inainte = yoyRows.filter((r) => ['07', '08', '09'].includes(r.mm));
const dupa = yoyRows.filter((r) => r.dupa);
const gInainte = sumP(inainte, 'b') / sumP(inainte, 'a') - 1;
const gDupa = sumP(dupa, 'b') / sumP(dupa, 'a') - 1;
const goDupa = sumO(dupa, 'b') / sumO(dupa, 'a') - 1;
const goInainte = sumO(inainte, 'b') / sumO(inainte, 'a') - 1;
const V_DUPA_26 = sumP(dupa, 'b'), V_DUPA_25 = sumP(dupa, 'a');
const aovW = (rows, k) => rows.reduce((s, r) => s + r[k === 'a' ? 'aov25' : 'aov26'] * r[k].o, 0) / sumO(rows, k);
const AOV_D25 = aovW(dupa, 'a'), AOV_D26 = aovW(dupa, 'b'), AOV_I25 = aovW(inainte, 'a'), AOV_I26 = aovW(inainte, 'b');

const cn = Object.fromEntries(sh.comenzi_noi_vechi.map(([m, n, r]) => [m, { n, r }]));
const NOI_OCTNOV_26 = cn['2026-10'].n + cn['2026-11'].n, NOI_OCTNOV_25 = cn['2025-10'].n + cn['2025-11'].n;

const W = sh.saptamanal_2026.map(([w, v, o]) => ({ w, v, o }));
const wAvg = (a, b) => { const s = W.filter((x) => x.w >= a && x.w <= b); return S(s.map((x) => x.v)) / s.length; };
const W_INAINTE = wAvg('08-03', '10-05'), W_OCT = wAvg('10-12', '11-09'), W_DEC = wAvg('11-16', '12-07');

const DEC25_FULL = on['2025-12'].v;
const DEC_EST = DEC26.v * (DEC25_FULL / DEC25.v);
const L26 = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'].map((mm) => on['2026-' + mm].v);
const AN26 = S(L26) + DEC_EST;
const lunar26 = [...L26, DEC_EST];

// ---------- Search Console ----------
const sumG = (a, i0, i1, k) => a.slice(i0, i1).reduce((s, r) => s + r[k], 0);
const N = G.length;
const g1 = { c: sumG(G, 0, 21, 1), i: sumG(G, 0, 21, 2), nc: sumG(GN, 0, 21, 1), ni: sumG(GN, 0, 21, 2) };
const g2 = { c: sumG(G, N - 21, N, 1), i: sumG(G, N - 21, N, 2), nc: sumG(GN, N - 21, N, 1), ni: sumG(GN, N - 21, N, 2) };
const weeks = [];
for (let s = 0; s < N; s += 7) {
  const e = Math.min(N, s + 7), z = e - s;
  weeks.push({ lab: G[s][0].replace(/^(\d+)\/(\d+)$/, '$2.$1'), z, c: sumG(G, s, e, 1) / z, i: sumG(G, s, e, 2) / z, nc: sumG(GN, s, e, 1) / z, ni: sumG(GN, s, e, 2) / z });
}

// ---------- 2027 ----------
const SC = [
  { nume: 'Prudent', g: 0.06, de: 'aceeași cifră ca scenariul de bază din raportul de reclame (16.12): creșterea fără reclame continuă încet, iar vânzările aduse de reclame scad odată cu bugetul (~138 → 48 mii lei)' },
  { nume: 'De bază', g: 0.15, de: 'ritmul de creștere de dinainte de modificări (iulie–septembrie 2026 față de 2025: ' + pc(gInainte) + '), cu reclame mai puține, dar cu SEO, e-mail și clienții care revin' },
  { nume: 'Optimist', g: 0.25, de: 'ținem o parte din accelerarea din octombrie–decembrie (' + pc(gDupa) + ' an la an) și coșul mediu revine la ~300 lei; corespunde pârghiilor P1 + P2 din planul de 4 milioane (+400 mii lei pe site)' },
].map((s) => ({ ...s, rev: AN26 * (1 + s.g), lun: lunar26.map((v) => v * (1 + s.g)) }));
const BAZA = SC[1];

// ---------- grafice SVG (statice, pentru tipar) ----------
function pair(rows, { W = 720, H = 230, a, b, fmt } = {}) {
  const m = { t: 22, b: 26, l: 6, r: 6 }, n = rows.length, bw = (W - m.l - m.r) / n;
  const max = Math.max(...rows.map((r) => Math.max(a.val(r) || 0, b.val(r) || 0)));
  const y = (v) => (H - m.b) - v / max * (H - m.t - m.b);
  const leg = [a, b].map((s) => `<span class="lg"><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('');
  return `<div class="legend">${leg}</div><svg viewBox="0 0 ${W} ${H}" class="chart">${rows.map((r, i) => {
    const x0 = m.l + i * bw + bw * 0.14, w = bw * 0.34;
    return [a, b].map((s, k) => {
      const v = s.val(r); if (v == null) return '';
      const x = x0 + k * (w + 2);
      return `<rect x="${x}" y="${y(v)}" width="${w}" height="${(H - m.b) - y(v)}" rx="3" fill="${s.color}"/><text x="${x + w / 2}" y="${y(v) - 4}" text-anchor="middle" class="val sm">${fmt(v)}</text>`;
    }).join('') + `<text x="${x0 + w + 1}" y="${H - 8}" text-anchor="middle" class="lab">${esc(r.lab)}</text>`;
  }).join('')}<line x1="0" x2="${W}" y1="${H - m.b}" y2="${H - m.b}" stroke="#9aa1ac"/></svg>`;
}
function vbars(rows, { W = 720, H = 210, val, label, fmt, color, mark, markLab } = {}) {
  const vals = rows.map(val), max = Math.max(...vals);
  const m = { t: 22, b: 26, l: 6, r: 6 }, n = rows.length, bw = (W - m.l - m.r) / n;
  const y = (v) => (H - m.b) - Math.max(0, v) / max * (H - m.t - m.b);
  let mk = '';
  if (mark != null) { const x = m.l + mark * bw; mk = `<line x1="${x}" x2="${x}" y1="6" y2="${H - m.b}" stroke="${RED}" stroke-dasharray="4 3" stroke-width="1.5"/><text x="${x + 4}" y="14" class="ref">${esc(markLab)}</text>`; }
  return `<svg viewBox="0 0 ${W} ${H}" class="chart">${rows.map((r, i) => {
    const v = vals[i], x = m.l + i * bw + bw * 0.18, w = bw * 0.64;
    return `<rect x="${x}" y="${y(v)}" width="${w}" height="${Math.max(1, (H - m.b) - y(v))}" rx="3" fill="${color(r, i)}"/>
      <text x="${x + w / 2}" y="${y(v) - 4}" text-anchor="middle" class="val sm">${fmt(v, r)}</text>
      <text x="${x + w / 2}" y="${H - 8}" text-anchor="middle" class="lab">${esc(label(r))}</text>`;
  }).join('')}${mk}<line x1="0" x2="${W}" y1="${H - m.b}" y2="${H - m.b}" stroke="#9aa1ac"/></svg>`;
}
function line(rows, { W = 720, H = 190, series, fmt } = {}) {
  const m = { t: 18, b: 24, l: 10, r: 150 }, n = rows.length;
  const max = Math.max(...series.flatMap((s) => rows.map(s.val))) * 1.1;
  const x = (i) => m.l + i * (W - m.l - m.r) / (n - 1);
  const y = (v) => (H - m.b) - v / max * (H - m.t - m.b);
  let out = '';
  for (const t of [0.25, 0.5, 0.75]) out += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(max * t)}" y2="${y(max * t)}" stroke="${GRID}"/>`;
  series.forEach((s) => {
    out += `<polyline points="${rows.map((r, i) => `${x(i)},${y(s.val(r))}`).join(' ')}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round"/>`;
    rows.forEach((r, i) => { out += `<circle cx="${x(i)}" cy="${y(s.val(r))}" r="4" fill="${s.color}" stroke="#fff" stroke-width="2"/>`; });
    const L = rows.length - 1;
    out += `<text x="${x(0)}" y="${y(s.val(rows[0])) - 9}" text-anchor="start" class="val sm">${fmt(s.val(rows[0]))}</text>`;
    out += `<text x="${x(L) + 9}" y="${y(s.val(rows[L])) + 4}" class="val">${fmt(s.val(rows[L]))} · ${esc(s.name)}</text>`;
  });
  rows.forEach((r, i) => { out += `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" class="lab">${esc(r.lab)}</text>`; });
  return `<svg viewBox="0 0 ${W} ${H}" class="chart">${out}<line x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}" stroke="#9aa1ac"/></svg>`;
}

// ---------- tabele ----------
const tdN = (v, dd = 0) => `<td class="n">${nf(v, dd)}</td>`;
const tabelYoy = `<table class="t big"><thead><tr><th>Luna</th><th>Vânzări 2025</th><th>Vânzări 2026</th><th>Creștere</th><th>Comenzi 2025</th><th>Comenzi 2026</th><th>Creștere</th><th>Coș mediu 2025</th><th>Coș mediu 2026</th></tr></thead><tbody>
${yoyRows.map((r) => `<tr class="${r.dupa ? 'nou' : 'cl'}"><td>${r.lab}</td>${tdN(r.a.v)}${tdN(r.b.v)}<td class="n ${cls(r.g)}">${pc(r.g)}</td>${tdN(r.a.o)}${tdN(r.b.o)}<td class="n ${cls(r.go)}">${pc(r.go)}</td>${tdN(r.aov25)}${tdN(r.aov26)}</tr>`).join('')}
<tr class="b"><td>Iulie–septembrie (înainte)</td>${tdN(sumP(inainte, 'a'))}${tdN(sumP(inainte, 'b'))}<td class="n pos">${pc(gInainte)}</td>${tdN(sumO(inainte, 'a'))}${tdN(sumO(inainte, 'b'))}<td class="n pos">${pc(goInainte)}</td>${tdN(AOV_I25)}${tdN(AOV_I26)}</tr>
<tr class="b"><td>1.10–16.12 (după)</td>${tdN(V_DUPA_25)}${tdN(V_DUPA_26)}<td class="n pos">${pc(gDupa)}</td>${tdN(sumO(dupa, 'a'))}${tdN(sumO(dupa, 'b'))}<td class="n pos">${pc(goDupa)}</td>${tdN(AOV_D25)}${tdN(AOV_D26)}</tr>
</tbody></table>
<p class="note">Canalul Online Store din Shopify (ShopifyQL, „total sales”: după reduceri și retururi, cu TVA și transport). Comenzile B2B introduse din Total Admin (${lei(sh.total_admin_b2b_2026[0])} în 2026) sunt scoase. Coșul mediu = „average order value” din Shopify (fără TVA și transport); la decembrie 2025 e luna întreagă. Decembrie: 1–16 în ambii ani. Gri = înainte de modificări, verde = după.</p>`;

const tabelCron = cron.luni.map((l) => `<h3>${esc(l.titlu)}</h3><table class="t"><thead><tr><th style="width:13%">Data</th><th>Ce s-a schimbat</th></tr></thead><tbody>${l.randuri.map(([d, t]) => `<tr><td>${esc(d)}</td><td>${t}</td></tr>`).join('')}</tbody></table>`).join('');

const tabelScen = `<table class="t big"><thead><tr><th></th><th>2026 (dec. estimat)</th>${SC.map((s) => `<th>${s.nume} 2027</th>`).join('')}</tr></thead><tbody>
<tr class="b"><td>Vânzări magazin online</td>${tdN(AN26)}${SC.map((s) => tdN(s.rev)).join('')}</tr>
<tr><td>Față de 2026</td><td class="n">–</td>${SC.map((s) => `<td class="n pos">${pc(s.g)}</td>`).join('')}</tr>
<tr><td>În plus față de 2026</td><td class="n">–</td>${SC.map((s) => tdN(s.rev - AN26)).join('')}</tr>
<tr><td>Media pe lună</td>${tdN(AN26 / 12)}${SC.map((s) => tdN(s.rev / 12)).join('')}</tr>
<tr><td>Comenzi pe lună (~312 lei încasați pe comandă, ca în oct.–dec. 2026; optimist ~340)</td>${tdN(AN26 / 12 / 312)}${SC.map((s, k) => tdN(s.rev / 12 / (k === 2 ? 340 : 312))).join('')}</tr>
</tbody></table><p class="note">Ipoteze: ${SC.map((s) => `<b>${s.nume}</b> (${pc(s.g)}): ${esc(s.de)}`).join('; ')}. Doar magazinul online; B2B, eMAG, revânzătorii, farmaciile și PrimeStore sunt în planul de 4 milioane.</p>`;

const tabel27 = `<table class="t"><thead><tr><th>Mii lei</th>${LUNI_ORD.map((l) => `<th>${l}</th>`).join('')}<th>Total</th></tr></thead><tbody>
<tr><td>2026 (real; dec. estimat)</td>${lunar26.map((v) => tdN(v / 1000)).join('')}${tdN(AN26 / 1000)}</tr>
<tr><td>2027 prudent</td>${SC[0].lun.map((v) => tdN(v / 1000)).join('')}${tdN(SC[0].rev / 1000)}</tr>
<tr class="b"><td>2027 de bază (ținta lunară)</td>${BAZA.lun.map((v) => tdN(v / 1000)).join('')}${tdN(BAZA.rev / 1000)}</tr>
<tr><td>2027 optimist</td>${SC[2].lun.map((v) => tdN(v / 1000)).join('')}${tdN(SC[2].rev / 1000)}</tr>
</tbody></table><p class="note">Împărțirea pe luni păstrează sezonul din 2026 (februarie și decembrie slabe, octombrie–noiembrie puternice). Ținta lunară de verificat în raportul din ziua 2 a fiecărei luni = rândul „de bază”.</p>`;

const tabelSug = `<table class="t big"><thead><tr><th style="width:3%">#</th><th style="width:28%">Ce facem</th><th>De ce (ce arată datele) și ce aduce</th><th style="width:15%">Când / cine</th></tr></thead><tbody>${sug.map((s, i) => `<tr><td>${i + 1}</td><td><span class="tag ${s.nou ? 'nou' : 'plan'}">${s.nou ? 'NOU' : 'ÎN PLAN'}</span><b>${esc(s.ce)}</b></td><td>${s.dece}</td><td>${esc(s.cand)}</td></tr>`).join('')}</tbody></table>
<p class="note"><b>NOU</b> = propunere care iese din acest raport. <b>ÎN PLAN</b> = există deja într-un plan aprobat sau propus (fișierul e numit în rând); aici doar o pun în ordinea dată de date. Nimic din tabel nu se face fără „da”-ul tău.</p>`;

// ---------- CSS (același stil ca rapoartele din 15–17.12) ----------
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
.warn { border: 2px solid ${ORANGE}; background: #fdf4ea; padding: 10px 14px; margin: 12px 0; border-radius: 6px; page-break-inside: avoid; }
.warn h3 { margin-top: 0; color: #9a5310; }
.info { border-left: 4px solid ${BLUE}; background: #eef3fb; padding: 8px 12px; margin: 10px 0; page-break-inside: avoid; }
.kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 10px 0; }
.kpi { border: 1px solid ${GRID}; border-radius: 6px; padding: 8px 10px; page-break-inside: avoid; }
.kpi .l { font-size: 8pt; color: ${MUTED}; text-transform: uppercase; letter-spacing: .04em; }
.kpi .v { font-size: 15pt; font-weight: 700; }
.kpi .s { font-size: 8.2pt; color: ${MUTED}; }
table.t { width: 100%; border-collapse: collapse; font-size: 8.1pt; margin: 6px 0 4px; }
table.t.big { font-size: 8.8pt; }
table.t th { background: ${INK}; color: #fff; padding: 4px 5px; text-align: left; font-weight: 600; vertical-align: bottom; }
table.t td { padding: 3px 5px; border-bottom: 1px solid ${GRID}; vertical-align: top; }
table.t td.n { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
table.t tr.cl td:first-child { border-left: 4px solid #9aa1ac; } table.t tr.nou td:first-child { border-left: 4px solid ${POS}; }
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
ul, ol { margin: 4px 0 8px 18px; padding: 0; } li { margin: 2px 0; }
.pb { page-break-before: always; }
.small { font-size: 8.6pt; }
.tag { display: inline-block; font-size: 7.5pt; font-weight: 700; padding: 0 5px; border-radius: 3px; margin-right: 4px; vertical-align: 1px; }
.tag.nou { background: ${RED}; color: #fff; } .tag.plan { background: ${GRID}; color: ${INK}; }
.foot { margin-top: 20px; font-size: 8pt; color: ${MUTED}; border-top: 1px solid ${GRID}; padding-top: 6px; }
`;

const html = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>Prime Supplements – Evoluția magazinului online oct.–dec. 2026 și estimări 2027</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet"><style>${css}</style></head><body>
<div class="cover"><div class="k">Prime Supplements · raport intern</div>
<h1>Evoluția magazinului online după ce am început modificările (octombrie – decembrie 2026) și estimări pentru 2027</h1>
<p>Întocmit pe 17.12.2026 pentru Marius Chera. Date citite (doar citire) din Shopify (vânzări, comenzi, clienți), Google Search Console, Microsoft Clarity și din jurnalul lucrărilor (JURNAL.md). Pentru acest raport nu s-a modificat nimic pe site, în reclame sau în setări.</p></div>

<div class="verdict"><h3>Răspunsul scurt: da, suntem în creștere, nu doar „în progres”.</h3>
<ol>
<li><b>Vânzările online cresc de 3 ori mai repede decât înainte.</b> În iulie–septembrie 2026, magazinul online creștea cu <b>${pc(gInainte)}</b> față de 2025. De la 1.10 până pe 16.12 crește cu <b>${pc(gDupa)}</b>: ${lei(V_DUPA_26)} față de ${lei(V_DUPA_25)} în aceeași perioadă din 2025.</li>
<li><b>Comenzile cresc și mai mult: ${pc(goDupa)}</b> (${nf(sumO(dupa, 'b'))} față de ${nf(sumO(dupa, 'a'))}). <b>Clienții noi s-au dublat:</b> ${nf(NOI_OCTNOV_26)} de comenzi de la clienți noi în octombrie–noiembrie, față de ${nf(NOI_OCTNOV_25)} anul trecut.</li>
<li><b>Google ne arată mult mai des.</b> Afișările pe zi au crescut cu ${pc(g2.i / g1.i - 1)} (${nf(g1.i / 21)} → ${nf(g2.i / 21)} pe zi), clicurile cu ${pc(g2.c / g1.c - 1)} (${nf(g1.c / 21)} → ${nf(g2.c / 21)} pe zi), comparând primele și ultimele 3 săptămâni. Paginile indexate au crescut de la 605 (23.11) la 673 (14.12).</li>
<li><b>Am crescut cheltuind mai puțin pe reclame.</b> Reclamele + agenția costau ~405 lei pe zi până în septembrie; în decembrie costă ~115 lei pe zi, iar vânzările au crescut tot (detaliile: raportul de reclame din 16.12).</li>
<li><b>Ce nu merge încă:</b> coșul mediu e mai mic decât anul trecut (${lei(AOV_D26)} față de ${lei(AOV_D25)}, fără TVA și transport); după 15.11 vânzările pe săptămână au coborât sub nivelul din octombrie (sezon, Black Friday terminat, reclame tăiate); din căutările fără numele „Prime” vin încă puține clicuri, deși afișările au crescut; în Clarity, 19 % dintre vizitatori se întorc imediat înapoi.</li>
</ol>
<p class="small"><b>2027, pe scurt (doar magazinul online):</b> 2026 se închide la ~${mii(AN26)}. Scenariul de bază pentru 2027: <b>~${mii(BAZA.rev)}</b> (${pc(BAZA.g)}, ~${mii(BAZA.rev / 12)} pe lună). Prudent ${mii(SC[0].rev)}, optimist ${mii(SC[2].rev)}.</p></div>

<div class="kpis">
<div class="kpi"><div class="l">Vânzări online vs. 2025</div><div class="v">${pc(gInainte)} → ${pc(gDupa)}</div><div class="s">iul.–sept. → 1.10–16.12</div></div>
<div class="kpi"><div class="l">Comenzi vs. 2025</div><div class="v">${pc(goDupa)}</div><div class="s">1.10–16.12: ${nf(sumO(dupa, 'b'))} comenzi</div></div>
<div class="kpi"><div class="l">Afișări Google / zi</div><div class="v">${nf(g1.i / 21)} → ${nf(g2.i / 21)}</div><div class="s">primele vs. ultimele 3 săptămâni</div></div>
<div class="kpi"><div class="l">Coș mediu</div><div class="v">${nf(AOV_D25)} → ${nf(AOV_D26)}</div><div class="s">lei fără TVA, 1.10–16.12, 2025 → 2026</div></div>
</div>

<h2><span class="nr">1</span>Cum am măsurat (citește înainte de cifre)</h2>
<ul>
<li><b>„Înainte” și „după”.</b> Modificările au început pe ${esc(cron.start)} (${cron.startCe}). Ca „înainte” folosesc iulie–septembrie 2026; ca „după”, 1 octombrie – 16 decembrie 2026.</li>
<li><b>Comparăm cu aceeași perioadă din 2025, nu cu luna trecută.</b> Suplimentele au un sezon puternic: decembrie și februarie sunt slabe, octombrie–noiembrie puternice. O comparație „noiembrie față de octombrie” arată scădere chiar și într-un an bun. Comparația an la an scoate sezonul din calcul.</li>
<li><b>Vânzări = magazinul online (Shopify, canalul Online Store).</b> Comenzile B2B introduse din Total Admin sunt scoase, ca să nu umfle creșterea.</li>
<li><b>Search Console are date doar din 11.10.2026</b> (proprietatea a fost creată atunci). Nu există o comparație cu 2025 pentru Google; compar primele 3 săptămâni (11–31.10) cu ultimele 3 (26.11–16.12).</li>
<li><b>Sesiunile din Shopify și Clarity nu se mai pot compara cu perioada dinainte de 23.10.</b> De atunci, bannerul de cookie-uri cere acordul, iar vizitatorii care refuză nu mai sunt numărați. De aceea mă bazez pe comenzi și vânzări (pe care Shopify le vede oricum), nu pe sesiuni și pe rata de conversie.</li>
<li><b>Creșterea are mai multe cauze</b> (SEO, articole, e-mail, Prime Puncte, afiliați, reclame mutate, campanii). Nu se poate spune exact câți lei vin din fiecare modificare. Se poate spune sigur că ritmul de creștere s-a accelerat după ce au început modificările și că nu a scăzut când am tăiat reclamele.</li>
</ul>

<h2 class="pb"><span class="nr">2</span>Ce am schimbat, pe scurt</h2>
<p>${cron.intro}</p>
<table class="t big"><thead><tr><th style="width:20%">Domeniu</th><th>Ce s-a făcut (cifre totalizate din jurnal)</th></tr></thead><tbody>${cron.totaluri.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${b}</td></tr>`).join('')}</tbody></table>
${tabelCron}

<h2 class="pb"><span class="nr">3</span>Vânzările online: 2026 față de 2025</h2>
<div class="cap">Vânzări pe lună, magazinul online (mii lei; decembrie = 1–16 în ambii ani)</div>
${pair(yoyRows, { a: { name: '2025', color: ORANGE, val: (r) => r.a.v / 1000 }, b: { name: '2026', color: BLUE, val: (r) => r.b.v / 1000 }, fmt: (v) => nf(v) })}
<div class="cap">Creșterea față de aceeași lună din 2025</div>
${vbars(yoyRows, { H: 170, val: (r) => r.g * 100, label: (r) => r.lab, fmt: (v) => sg(v) + ' %', color: (r) => r.dupa ? BLUE : MUTEDBAR, mark: 4, markLab: 'încep modificările' })}
${tabelYoy}
<div class="info"><b>Cum se citește:</b> înainte de modificări magazinul creștea deja (iulie ${pc(yoyRows[1].g, 1)}, august ${pc(yoyRows[2].g)}, septembrie ${pc(yoyRows[3].g)}). După: octombrie <b>${pc(yoyRows[4].g)}</b>, noiembrie <b>${pc(yoyRows[5].g)}</b>, decembrie 1–16 <b>${pc(yoyRows[6].g)}</b>. Octombrie a avut și cele mai multe reclame din an (~509 lei pe zi), deci o parte din salt e cumpărată. Noiembrie și decembrie au avut reclame mult mai puține (~275 și ~115 lei pe zi) și au crescut tot.</div>

<h3>Pe săptămâni, în 2026</h3>
${vbars(W, { H: 190, val: (r) => r.v / 1000, label: (r) => r.w.replace(/^(\d+)-(\d+).*$/, '$2.$1'), fmt: (v) => nf(v), color: (r) => r.w >= '10-12' ? BLUE : MUTEDBAR, mark: 10, markLab: 'modificări' })}
<p class="note">Vânzări online pe săptămână (mii lei), începând de luni. Ultima bară = doar 14–16.12 (3 zile).</p>
<div class="warn"><h3>De urmărit: scăderea de după 15 noiembrie</h3>
<p>Media pe săptămână: <b>${mii(W_INAINTE)}</b> în august – începutul lui octombrie, <b>${mii(W_OCT)}</b> între 12.10 și 15.11, apoi <b>${mii(W_DEC)}</b> între 16.11 și 13.12. Cauzele, în ordinea mărimii: (1) sezonul: în 2025, decembrie a avut doar ${mii(DEC25_FULL)}, cea mai slabă lună de după mutarea pe Shopify; (2) pachetele Black Friday (până la 15.11) au adus cumpărăturile mai devreme; (3) reclamele au scăzut de la ~509 la ~115 lei pe zi. <b>Față de anul trecut, decembrie e totuși ${pc(yoyRows[6].g)}</b>, deci nu e o scădere a magazinului, ci a sezonului. Primele 3 zile din săptămâna 14.12 (${mii(W[W.length - 1].v)}) arată revenirea dinainte de Crăciun; Christmas Sale (21–27.12) vine peste ea.</p></div>

<h3>Clienți noi și clienți care revin</h3>
<table class="t big"><thead><tr><th>Comenzi</th><th>Oct. 2025</th><th>Oct. 2026</th><th>Nov. 2025</th><th>Nov. 2026</th><th>Dec. 1–16, 2026</th></tr></thead><tbody>
<tr><td>de la clienți noi</td>${tdN(cn['2025-10'].n)}<td class="n pos"><b>${nf(cn['2026-10'].n)}</b></td>${tdN(cn['2025-11'].n)}<td class="n pos"><b>${nf(cn['2026-11'].n)}</b></td>${tdN(cn['2026-12_1-16'].n)}</tr>
<tr><td>de la clienți care revin</td>${tdN(cn['2025-10'].r)}${tdN(cn['2026-10'].r)}${tdN(cn['2025-11'].r)}${tdN(cn['2026-11'].r)}${tdN(cn['2026-12_1-16'].r)}</tr>
</tbody></table>
<p class="note">Toate canalele Shopify. Clienții noi din octombrie–noiembrie (${nf(NOI_OCTNOV_26)}) sunt baza pentru recumpărările din 2027: clienții care revin aduc ~65 % din vânzările online (analiza ROAS din 17.12).</p>

<h3>Coșul mediu scade de un an</h3>
${vbars(sh.online.filter(([m]) => m >= '2025-09').map(([m, v, o]) => ({ m, v, o })), { H: 160, val: (r) => sh.aov_shopify[r.m], label: (r) => LUNI_RO[r.m.slice(5, 7)] + (r.m.startsWith('2025') ? ' ’25' : ''), fmt: (v) => nf(v), color: (r) => r.m >= '2026-10' ? BLUE : MUTEDBAR })}
<p class="note">Coș mediu pe lună (lei, „average order value” din Shopify, fără TVA și transport), magazinul online, septembrie 2025 – decembrie 2026 (decembrie: 1–16). Minimul a fost în iulie 2026 (246 lei); din octombrie urcă încet (256 → 276 → 273). Mai multe comenzi mici înseamnă mai mult curier și ambalaj pe leu vândut: e pârghia P2 din planul de 4 milioane.</p>

<h2 class="pb"><span class="nr">4</span>Google: Search Console</h2>
<div class="cap">Afișări pe zi în Google (medie pe săptămână)</div>
${line(weeks, { H: 180, series: [{ name: 'toate căutările', color: BLUE, val: (r) => r.i }, { name: 'fără „prime”', color: ORANGE, val: (r) => r.ni }], fmt: (v) => nf(v) })}
<div class="cap">Clicuri pe zi din Google (medie pe săptămână)</div>
${line(weeks, { H: 180, series: [{ name: 'toate căutările', color: BLUE, val: (r) => r.c }, { name: 'fără „prime”', color: ORANGE, val: (r) => r.nc }], fmt: (v) => nf(v) })}
<p class="note">Săptămâni de 7 zile de la 11.10 (ultima: 13–16.12, 4 zile). „Fără prime” = căutările care nu conțin cuvântul „prime”; Google scoate din acest filtru căutările anonimizate, deci linia portocalie e mai jos decât realitatea, dar tendința e corectă. Vârful din 1–7.11 = campania Black Friday (căutări de marcă).</p>
<table class="t big"><thead><tr><th></th><th>11–31.10 (21 de zile)</th><th>26.11–16.12 (21 de zile)</th><th>Schimbare</th></tr></thead><tbody>
<tr><td>Afișări / zi, toate</td>${tdN(g1.i / 21)}${tdN(g2.i / 21)}<td class="n pos">${pc(g2.i / g1.i - 1)}</td></tr>
<tr><td>Clicuri / zi, toate</td>${tdN(g1.c / 21, 1)}${tdN(g2.c / 21, 1)}<td class="n pos">${pc(g2.c / g1.c - 1)}</td></tr>
<tr><td>Afișări / zi, fără „prime”</td>${tdN(g1.ni / 21)}${tdN(g2.ni / 21)}<td class="n pos">${pc(g2.ni / g1.ni - 1)}</td></tr>
<tr><td>Clicuri / zi, fără „prime”</td>${tdN(g1.nc / 21, 1)}${tdN(g2.nc / 21, 1)}<td class="n ${cls(g2.nc - g1.nc)}">${pc(g2.nc / g1.nc - 1)}</td></tr>
<tr><td>CTR, toate</td><td class="n">${nf(g1.c / g1.i * 100, 2)} %</td><td class="n">${nf(g2.c / g2.i * 100, 2)} %</td><td class="n">–</td></tr>
<tr><td>Pagini indexate</td><td class="n">605 (23.11)</td><td class="n">673 (14.12)</td><td class="n pos">+68</td></tr>
<tr><td>Pagini 404 în Google</td><td class="n">86 (9.11)</td><td class="n">70 (14.12)</td><td class="n pos">−16</td></tr>
<tr><td>Clicuri din AI Overviews / AI Mode</td><td class="n">–</td><td class="n">261 în 28 de zile (6.11–3.12)</td><td class="n">12 % din Google</td></tr>
<tr><td>Viteza reală (toate URL-urile)</td><td class="n" colspan="2">„bună” pe mobil și desktop, 0 probleme (Search Console, 17.11); Clarity: 88/100</td><td class="n">–</td></tr>
</tbody></table>
<div class="warn"><h3>Ce spune Google: suntem văzuți, dar încă nu suntem aleși</h3>
<p>Afișările fără „prime” au crescut cu ${pc(g2.ni / g1.ni - 1)}, dar clicurile din aceste căutări au rămas pe loc (~${nf(g2.nc / 21)} pe zi). Paginile noastre apar acum pe pozițiile 4–10 la căutări mari (vitamina D3+K2: 4.770 de afișări în 28 de zile, poziția 5; ceai diuretic: 4.470, poziția 7,7; colecția Cremă de orez: 3.463, poziția 5; taurină: 2.743, poziția 7,6; Thermo Core: 2.665, poziția 3,6; Pudră proteică: 2.500, poziția 6,9). Acolo, diferența dintre locul 6 și locul 2 înseamnă de 3–5 ori mai multe clicuri. <b>Asta e cea mai mare rezervă de trafic gratuit pentru 2027.</b></p></div>
<h3>Paginile care cresc (clicuri în ultimele 28 de zile față de cele 28 de dinainte)</h3>
<table class="t"><thead><tr><th>Pagina</th><th>Clicuri acum</th><th>Înainte</th><th>Afișări</th><th>Poziție</th></tr></thead><tbody>
<tr><td>articol B12 + D3/K2</td>${tdN(32)}${tdN(6)}${tdN(854)}${tdN(4.6, 1)}</tr>
<tr><td>articol câtă vitamina D pe zi</td>${tdN(27)}${tdN(12)}${tdN(1546)}${tdN(5.4, 1)}</tr>
<tr><td>articol Q10 + omega-3</td>${tdN(27)}${tdN(11)}${tdN(942)}${tdN(6.0, 1)}</tr>
<tr><td>articol ceai diuretic</td>${tdN(35)}${tdN(21)}${tdN(4470)}${tdN(7.7, 1)}</tr>
<tr><td>articol scorțișoară Ceylon</td>${tdN(38)}${tdN(23)}${tdN(2332)}${tdN(5.1, 1)}</tr>
<tr><td>articol ovăz și balonare</td>${tdN(28)}${tdN(22)}${tdN(1026)}${tdN(3.5, 1)}</tr>
<tr><td>produs Thermo Core 120 caps</td>${tdN(29)}${tdN(24)}${tdN(2665)}${tdN(3.6, 1)}</tr>
</tbody></table>
<p class="note">Scad, în aceeași comparație: pagina principală (742 → 518 clicuri) și căutările cu numele magazinului („prime supplements” 327 → 205), pentru că luna de dinainte a avut campania Black Friday. Detaliile: google/GSC-SI-CLARITY-2026-12-17.md.</p>

<h2 class="pb"><span class="nr">5</span>Ce fac vizitatorii pe site (Clarity, ultimele 30 de zile)</h2>
<p>Clarity rulează pe proiectul firmei din 23.10 și vede doar vizitatorii care acceptă cookie-urile de analiză, deci nu există un „înainte” cu care să comparăm. Cifrele de mai jos sunt punctul de plecare pentru 2027.</p>
<div class="kpis">
<div class="kpi"><div class="l">Sesiuni (30 de zile)</div><div class="v">${nf(cl.sesiuni)}</div><div class="s">${nf(cl.utilizatori)} oameni, ${nf(cl.revin * 100)} % revin</div></div>
<div class="kpi"><div class="l">Se întorc imediat înapoi</div><div class="v">${nf(cl.quickBacks * 100, 1)} %</div><div class="s">${nf(cl.quickBacksN)} sesiuni</div></div>
<div class="kpi"><div class="l">Cât derulează pagina</div><div class="v">${nf(cl.scroll * 100)} %</div><div class="s">timp activ ${cl.timpActiv} s</div></div>
<div class="kpi"><div class="l">Viteză (Clarity)</div><div class="v">${cl.scor}/100</div><div class="s">LCP 1,4 s · INP 180 ms · CLS 0</div></div>
</div>
<table class="t big"><thead><tr><th style="width:22%">Ce am văzut</th><th style="width:22%">Cifra</th><th>Ce înseamnă</th></tr></thead><tbody>
<tr><td>Căutarea de pe site</td><td class="n">1.086 de vizualizări (locul 2)</td><td>Oamenii caută mult pe site. Dacă nu găsesc din prima (nume scrise diferit, „whey”, „proteina”, „creatina”), pleacă. Merită văzut în înregistrări ce caută și ce primesc.</td></tr>
<tr><td>Se întorc imediat înapoi</td><td class="n">19,4 %</td><td>Aproape 1 din 5 vizitatori pleacă după câteva secunde. Mulți vin din Google pe articole și nu văd repede produsul potrivit.</td></tr>
<tr><td>Derulare medie</td><td class="n">26 %</td><td>Majoritatea nu trec de primul ecran pe telefon. Ce e important (preț, „Adaugă în coș”, beneficiul principal, produsul din articol) trebuie să fie sus.</td></tr>
<tr><td>Click pe ceva care nu reacționează</td><td class="n">4,8 %</td><td>De verificat în înregistrări pe ce elemente (poze, iconițe, texte care arată ca butoane).</td></tr>
<tr><td>Click-uri date de nervi</td><td class="n">0,07 %</td><td>Foarte puține: site-ul nu are blocaje grave.</td></tr>
<tr><td>Erori JavaScript</td><td class="n">0,97 % din sesiuni</td><td>23 % din ele vin de la un script din temă sau dintr-o aplicație care caută un element ce nu există; de găsit pagina și de reparat.</td></tr>
<tr><td>Surse</td><td class="n">Google 1.980 · Instagram 389 · Facebook 293</td><td>Google rămâne sursa principală de vizitatori noi.</td></tr>
<tr><td>Coș și checkout</td><td class="n">546 adăugări · 943 checkout</td><td>Evenimentele Clarity confirmă drumul spre comandă; rata de conversie exactă nu se poate măsura cu acordul la cookie-uri.</td></tr>
</tbody></table>

<h3>Alți indicatori urmăriți în aceste săptămâni (din jurnal)</h3>
<table class="t big"><thead><tr><th style="width:28%">Indicator</th><th>La început</th><th>Acum</th><th>Ce măsoară / de ce</th></tr></thead><tbody>${cron.alti.map(([a, b, c, d]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td><td>${esc(c)}</td><td>${d}</td></tr>`).join('')}</tbody></table>

<h2><span class="nr">6</span>Concluzia: creștere sau progres?</h2>
<div class="verdict"><h3>Amândouă: creștere în bani acum, progres în fundație pentru 2027.</h3>
<ul>
<li><b>Creștere măsurabilă:</b> ${pc(gDupa)} vânzări și ${pc(goDupa)} comenzi față de 2025 în perioada modificărilor, față de ${pc(gInainte)} înainte. Clienții noi s-au dublat. Google ne arată cu ~${nf((g2.i / g1.i - 1) * 100)} % mai des decât în octombrie. Toate acestea cu reclame mai puține.</li>
<li><b>Progres care încă nu se vede în bani:</b> articolele și paginile corectate care abia intră în Google, schemele și recenziile pe produse, vizibilitatea în AI, aplicațiile proprii (puncte, afiliați, reclame, WhatsApp), măsurarea corectă a reclamelor. Efectul lor se adună în lunile următoare: un articol nou are nevoie de 2–6 luni ca să urce în Google.</li>
<li><b>Riscurile reale:</b> coșul mediu mai mic, dependența de căutările cu numele magazinului și de sezon, și faptul că afișările nu s-au transformat încă în clicuri pe căutările generale.</li>
</ul></div>

<h2 class="pb"><span class="nr">7</span>Estimări pentru 2027 (magazinul online)</h2>
<ul>
<li><b>Baza 2026:</b> ${mii(AN26)}: ianuarie–noiembrie reale (Shopify), decembrie estimat la ${mii(DEC_EST)} (1–16 decembrie înmulțit cu raportul din 2025 dintre luna întreagă și 1–16), fără un efect separat al Christmas Sale.</li>
<li><b>Legătura cu rapoartele de până acum:</b> raportul de reclame din 16.12 are scenariul de bază la +6 %, pentru că acolo scade din creștere vânzările aduse de reclame care se pierd odată cu bugetul (~138 → 48 mii lei). Planul de 4 milioane (13.12) pune pe site +400 mii lei (pârghiile P1 + P2). Aici le leg: prudent = cifra din raportul de reclame, optimist = planul de 4 milioane, iar baza = ritmul de dinainte de modificări (iulie–septembrie).</li>
</ul>
${tabelScen}
<div class="cap">2026 față de 2027 (scenariul de bază), pe luni, mii lei</div>
${pair(LUNI_ORD.map((l, i) => ({ lab: l, a: lunar26[i], b: BAZA.lun[i] })), { H: 200, a: { name: '2026 (dec. estimat)', color: ORANGE, val: (r) => r.a / 1000 }, b: { name: '2027, scenariul de bază', color: BLUE, val: (r) => r.b / 1000 }, fmt: (v) => nf(v) })}
${tabel27}

<h3>Cum verificăm lunar că suntem pe drum (raportul din ziua 2)</h3>
<table class="t big"><thead><tr><th>Indicator</th><th>Acum (oct.–dec. 2026)</th><th>Ținta T1 2027</th><th>Ținta T3–T4 2027</th><th>Semnal de alarmă</th></tr></thead><tbody>
<tr><td>Vânzări online față de aceeași lună din anul trecut</td><td class="n">${pc(yoyRows[5].g)} … ${pc(yoyRows[6].g)}</td><td class="n">≥ +10 %</td><td class="n">≥ +15 %</td><td>sub 0 % două luni la rând</td></tr>
<tr><td>Comenzi de la clienți noi pe lună</td><td class="n">244–305</td><td class="n">≥ 220</td><td class="n">≥ 280</td><td>sub 180</td></tr>
<tr><td>Coș mediu</td><td class="n">256–276 lei</td><td class="n">≥ 280 lei</td><td class="n">≥ 300 lei</td><td>sub 250 lei</td></tr>
<tr><td>Clicuri Google pe zi (Search Console)</td><td class="n">~${nf(g2.c / 21)}</td><td class="n">≥ 85</td><td class="n">≥ 120</td><td>sub 60 o lună întreagă</td></tr>
<tr><td>Clicuri Google pe zi, fără „prime”</td><td class="n">~${nf(g2.nc / 21)}</td><td class="n">≥ 18</td><td class="n">≥ 30</td><td>sub 10</td></tr>
<tr><td>Se întorc imediat înapoi (Clarity)</td><td class="n">19,4 %</td><td class="n">≤ 17 %</td><td class="n">≤ 15 %</td><td>peste 22 %</td></tr>
<tr><td>Reclame: ROAS real (raportul din 16.12)</td><td class="n">3,02</td><td class="n">≥ 3,5</td><td class="n">≥ 4,5</td><td>sub 2,5 două luni la rând</td></tr>
</tbody></table>

<h2 class="pb"><span class="nr">8</span>Sugestii pentru 2027, în ordinea dată de date</h2>
${tabelSug}

<h2><span class="nr">9</span>Limitele raportului</h2>
<ul class="small">
<li>Search Console are date doar din 11.10.2026: nu există comparație cu 2025 pentru Google, iar 9 săptămâni sunt puține pentru concluzii sigure despre poziții. Core update-ul Google din decembrie poate muta pozițiile în aceste zile.</li>
<li>Sesiunile Shopify și Clarity numără doar vizitatorii care acceptă cookie-urile (din 23.10). Rata de conversie din Shopify nu se poate compara cu perioada de dinainte.</li>
<li>Creșterea din octombrie include cele mai mari cheltuieli cu reclamele din an și pregătirea Black Friday; cea din noiembrie–decembrie are reclame mult mai mici. Nu putem împărți exact creșterea pe cauze.</li>
<li>Decembrie 2026 e până pe 16.12; anul 2026 are decembrie estimat. Estimările pentru 2027 sunt scenarii, nu promisiuni: le recalculăm la raportul din 2 februarie și la verificările din 15.01, 15.02 și 15.03.</li>
</ul>
<div class="foot">Surse: Shopify Analytics (ShopifyQL, 17.12.2026: vânzări și comenzi pe lună și pe săptămână, clienți noi și care revin), Google Search Console (sc-domain:primesupplements.ro, zilnic 11.10–16.12.2026, total și fără „prime”; indexare actualizată pe 14.12), Microsoft Clarity (proiectul z268w804fi, ultimele 30 de zile, 17.12), JURNAL.md (cronologia), raportul de reclame din 16.12, analiza ROAS din 17.12, planul de 4 milioane din 13.12. Datele brute și scriptul: rapoarte/evolutie-2026-12-17/.</div>
</body></html>`;

const outHtml = path.join(here, 'raport-evolutie.html');
const outPdf = path.join(here, 'Prime_Supplements_Evolutie_oct-dec_2026_si_2027.pdf');
fs.writeFileSync(outHtml, html);
execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--no-sandbox', '--run-all-compositor-stages-before-draw', '--virtual-time-budget=20000', '--no-pdf-header-footer', `--print-to-pdf=${outPdf}`, 'file:///' + outHtml.replace(/\\/g, '/')], { stdio: 'ignore' });
console.log('scris:', outPdf);
console.log(JSON.stringify({ gInainte, gDupa, goDupa, goInainte, V_DUPA_26, V_DUPA_25, NOI_OCTNOV_26, NOI_OCTNOV_25, W_INAINTE, W_OCT, W_DEC, DEC_EST, AN26, SC: SC.map((s) => [s.nume, Math.round(s.rev)]), g1, g2 }, null, 1));
