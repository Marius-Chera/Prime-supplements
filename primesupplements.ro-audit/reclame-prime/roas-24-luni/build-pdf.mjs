// Face PDF-urile din analiza ROAS (17.12.2026) și din strategia 2027–2028, cu același stil ca raportul anual din 16.12.
// Rulare: node build-pdf.mjs   (Chrome headless, ca în raport-anual-2026/build-raport-reclame-2026.mjs)
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const RED = '#ec1e24', POS = '#13875f', INK = '#1d2433', MUTED = '#5b6474', GRID = '#e3e6ea', C_G = '#2f62b3';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s)
  .replace(/\\\*/g, '&#42;')
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/`([^`]+)`/g, '<code>$1</code>');

// Graficul cu traseul ROAS-ului (strategia): ținta pe perioade, cu pragurile ca linii de referință.
function graficTraseu() {
  const rows = [['dec. 2026', '3,02', 3.02, true], ['T1 2027', '3,9', 3.9], ['T2 2027', '4,3', 4.3], ['T3 2027', '4,7', 4.7], ['T4 2027', '5,0', 5.0], ['S1 2028', '5,5', 5.5], ['S2 2028', '5,9', 5.9]];
  const W = 720, H = 240, m = { t: 20, b: 30, l: 8, r: 190 }, max = 7, n = rows.length, bw = (W - m.l - m.r) / n;
  const y = (v) => (H - m.b) - v / max * (H - m.t - m.b);
  let o = '';
  rows.forEach(([lab, txt, v, azi], i) => {
    const x = m.l + i * bw + bw * 0.2, w = bw * 0.6, y0 = y(v);
    o += `<path d="M${x},${H - m.b} V${y0 + 4} Q${x},${y0} ${x + 4},${y0} H${x + w - 4} Q${x + w},${y0} ${x + w},${y0 + 4} V${H - m.b} Z" fill="${azi ? '#9aa1ac' : C_G}"/>`;
    o += `<text class="val" x="${x + w / 2}" y="${y0 + 16}" text-anchor="middle" style="fill:#fff">${txt}</text>`;
    o += `<text class="lab" x="${x + w / 2}" y="${H - 10}" text-anchor="middle">${lab}</text>`;
  });
  for (const [v, t, c] of [[4.1, 'rentabil în 24 de luni (4,1)', POS], [5.88, 'se plătește din prima comandă (5,88)', RED]]) {
    o += `<line x1="${m.l}" x2="${W - m.r + 4}" y1="${y(v)}" y2="${y(v)}" stroke="${c}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    o += `<text class="ref" x="${W - m.r + 8}" y="${y(v) + 4}" style="fill:${c}">${t}</text>`;
  }
  o += `<line x1="${m.l}" x2="${W - m.r + 4}" y1="${H - m.b}" y2="${H - m.b}" stroke="${GRID}"/>`;
  return `<div class="cap">ROAS real pe tot contul: azi și ținta pe fiecare perioadă</div><svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Traseul ROAS: 3,02 în decembrie 2026, apoi 3,9, 4,3, 4,7, 5,0 în 2027 și 5,5, 5,9 în 2028">${o}</svg>
<p class="note">Bara gri = ROAS-ul real din 1–15.12.2026. Barele albastre = ținta pe perioadă. Peste linia verde reclamele sunt rentabile socotit cu clienții care revin; peste linia roșie se plătesc din prima comandă.</p>`;
}

// Graficul planului lunar 2027: ținta pe lună (bare) și estimarea din calcul-plan-lunar-rezultat.json (puncte).
function graficLunar() {
  const tinta = [3.5, 3.8, 4.1, 4.2, 4.3, 4.4, 4.6, 4.7, 4.8, 4.9, 4.8, 5.0];
  const est = JSON.parse(fs.readFileSync(path.join(here, 'calcul-plan-lunar-rezultat.json'), 'utf8')).luni.map((l) => l.roas);
  const lab = ['ian.', 'feb.', 'mar.', 'apr.', 'mai', 'iun.', 'iul.', 'aug.', 'sep.', 'oct.', 'nov.', 'dec.'];
  const W = 720, H = 240, m = { t: 20, b: 30, l: 8, r: 190 }, max = 7, n = 13, bw = (W - m.l - m.r) / n;
  const y = (v) => (H - m.b) - v / max * (H - m.t - m.b);
  const fmt = (v) => String(v.toFixed(1)).replace('.', ',');
  let o = '';
  [['dec. 26', 3.02, '#9aa1ac'], ...tinta.map((v, i) => [lab[i], v, C_G])].forEach(([l, v, col], i) => {
    const x = m.l + i * bw + bw * 0.18, w = bw * 0.64, y0 = y(v);
    o += `<path d="M${x},${H - m.b} V${y0 + 3} Q${x},${y0} ${x + 3},${y0} H${x + w - 3} Q${x + w},${y0} ${x + w},${y0 + 3} V${H - m.b} Z" fill="${col}"/>`;
    o += `<text class="val" x="${x + w / 2}" y="${y0 + 14}" text-anchor="middle" style="fill:#fff;font-size:9.5px">${i ? fmt(v) : '3,02'}</text>`;
    o += `<text class="lab" x="${x + w / 2}" y="${H - 10}" text-anchor="middle">${l}</text>`;
    if (i > 0) o += `<circle cx="${x + w / 2}" cy="${y(est[i - 1])}" r="3.2" fill="${INK}"/>`;
  });
  for (const [v, t, c] of [[4.5, 'ținta anului 2027 (4,5)', POS], [5.88, 'se plătește din prima comandă (5,88)', RED]]) {
    o += `<line x1="${m.l}" x2="${W - m.r + 4}" y1="${y(v)}" y2="${y(v)}" stroke="${c}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    o += `<text class="ref" x="${W - m.r + 8}" y="${y(v) + 4}" style="fill:${c}">${t}</text>`;
  }
  o += `<line x1="${m.l}" x2="${W - m.r + 4}" y1="${H - m.b}" y2="${H - m.b}" stroke="${GRID}"/>`;
  return `<div class="cap">ROAS real pe tot contul: decembrie 2026 și ținta pe fiecare lună din 2027</div><svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ținta lunară de ROAS real în 2027: de la 3,5 în ianuarie la 5,0 în decembrie, față de 3,02 în decembrie 2026">${o}</svg>
<p class="note">Bara gri = ROAS-ul real din 1–15.12.2026. Barele albastre = ținta pe lună. Punctele negre = estimarea din calcul (buget × ROAS estimat pe campanie). Linia verde = ținta anului; linia roșie = pragul la care reclamele se plătesc din prima comandă.</p>`;
}

function md2html(md) {
  const L = md.replace(/\r/g, '').split('\n');
  let out = '', i = 0;
  const para = [], sub = [];
  const flush = () => { if (para.length) { out += `<p>${inline(para.join(' '))}</p>`; para.length = 0; } };
  // titlul și textul de sub el merg pe copertă
  while (i < L.length && !L[i].startsWith('# ')) i++;
  const title = L[i].slice(2); i++;
  while (i < L.length && !/^---+$/.test(L[i].trim()) && !L[i].startsWith('## ')) { if (L[i].trim()) sub.push(L[i].replace(/^- /, '')); i++; }
  for (; i < L.length; i++) {
    const s = L[i];
    if (!s.trim()) { flush(); continue; }
    if (s.startsWith('[[GRAFIC:traseu]]')) { flush(); out += graficTraseu(); continue; }
    if (s.startsWith('[[GRAFIC:lunar]]')) { flush(); out += graficLunar(); continue; }
    if (/^---+$/.test(s.trim())) { flush(); continue; }
    const h = s.match(/^(#{2,3}) (.*)$/);
    if (h) {
      flush();
      if (h[1] === '##') { const nr = h[2].match(/^(\d+)\. (.*)$/); out += `<h2>${nr ? `<span class="nr">${nr[1]}</span>${inline(nr[2])}` : inline(h[2])}</h2>`; }
      else out += `<h3>${inline(h[2])}</h3>`;
      continue;
    }
    if (s.startsWith('|')) {
      flush();
      const rows = [];
      while (i < L.length && L[i].startsWith('|')) { rows.push(L[i]); i++; }
      i--;
      const cells = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const al = cells(rows[1]).map((c) => /:$/.test(c));
      out += `<table class="t"><thead><tr>${cells(rows[0]).map((c, k) => `<th${al[k] ? ' class="r"' : ''}>${inline(c)}</th>`).join('')}</tr></thead><tbody>`;
      for (const r of rows.slice(2)) out += `<tr>${cells(r).map((c, k) => `<td${al[k] ? ' class="n"' : ''}>${inline(c)}</td>`).join('')}</tr>`;
      out += '</tbody></table>';
      continue;
    }
    if (/^\s*([-*]|\d+\.) /.test(s)) {
      flush();
      const stack = []; // listă cu niveluri (2 spații pe nivel)
      while (i < L.length) {
        const line = L[i];
        const mm = line.match(/^(\s*)([-*]|\d+\.) (.*)$/);
        if (!mm) {
          if (/^\s{2,}\S/.test(line) && stack.length) { out += `<br>${inline(line.trim())}`; i++; continue; }
          if (!line.trim() && i + 1 < L.length && /^\s{2,}\S/.test(L[i + 1]) && stack.length) { i++; continue; }
          break;
        }
        const lvl = Math.floor(mm[1].length / 2), tag = /\d/.test(mm[2]) ? 'ol' : 'ul';
        while (stack.length > lvl + 1) out += `</li></${stack.pop()}>`;
        if (stack.length === lvl + 1) out += '</li>';
        else { out += `<${tag}>`; stack.push(tag); }
        out += `<li>${inline(mm[3])}`;
        i++;
      }
      while (stack.length) out += `</li></${stack.pop()}>`;
      i--;
      continue;
    }
    para.push(s.trim());
  }
  flush();
  return { title, sub, body: out };
}

const css = `
@page { size: A4; margin: 14mm 13mm 16mm; }
* { box-sizing: border-box; }
body { font-family: Poppins, 'Segoe UI', Arial, sans-serif; color: ${INK}; font-size: 10pt; line-height: 1.5; margin: 0; }
.cover { background: #000; color: #fff; padding: 24px 28px 20px; border-bottom: 5px solid ${RED}; margin-bottom: 6px; }
.cover .k { color: ${RED}; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; font-size: 9pt; }
.cover h1 { font-size: 19pt; line-height: 1.22; margin: 6px 0 8px; }
.cover p { margin: 2px 0; color: #d7dae0; font-size: 9pt; }
.cover code { color: #fff; background: #222; }
h2 { font-size: 13.5pt; margin: 20px 0 6px; padding-bottom: 4px; border-bottom: 2px solid ${INK}; page-break-after: avoid; }
h2 .nr { color: ${RED}; margin-right: 8px; }
h3 { font-size: 10.8pt; margin: 13px 0 4px; page-break-after: avoid; }
p { margin: 5px 0 7px; }
code { font-family: Consolas, monospace; font-size: 8.4pt; background: #f1f2f4; padding: 0 3px; border-radius: 3px; }
table.t { width: 100%; border-collapse: collapse; font-size: 8.3pt; margin: 6px 0 8px; }
table.t th { background: ${INK}; color: #fff; padding: 4px 5px; text-align: left; font-weight: 600; vertical-align: bottom; }
table.t th.r { text-align: right; }
table.t td { padding: 3px 5px; border-bottom: 1px solid ${GRID}; vertical-align: top; }
table.t td.n { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
table.t tr { page-break-inside: avoid; }
ul, ol { margin: 3px 0 7px 18px; padding: 0; } li { margin: 2px 0; } li > ul, li > ol { margin-top: 2px; margin-bottom: 2px; }
.cap { font-weight: 600; font-size: 9.2pt; margin: 12px 0 2px; }
svg.chart { width: 100%; height: auto; display: block; }
svg .val { font-size: 11px; fill: ${INK}; font-weight: 700; } svg .lab { font-size: 10px; fill: ${MUTED}; } svg .ref { font-size: 9.5px; font-weight: 600; }
.note { font-size: 8pt; color: ${MUTED}; }
.foot { margin-top: 18px; font-size: 8pt; color: ${MUTED}; border-top: 1px solid ${GRID}; padding-top: 6px; }
`;

const docs = [
  { md: 'ANALIZA-ROAS-RENTABIL-24-LUNI-2026-12-17.md', out: 'Prime_Supplements_Analiza_ROAS_rentabil_24_luni', k: 'Prime Supplements · analiză internă · 17.12.2026' },
  { md: 'STRATEGIE-RECLAME-2027-2028.md', out: 'Prime_Supplements_Strategie_reclame_2027_2028', k: 'Prime Supplements · strategie internă · 17.12.2026' },
  { md: 'PLAN-LUNAR-RECLAME-2027.md', out: 'Prime_Supplements_Plan_lunar_reclame_2027', k: 'Prime Supplements · plan intern · 17.12.2026' },
  { md: 'PASI-RECLAME-2027.md', out: 'Prime_Supplements_Pasi_reclame_2027', k: 'Prime Supplements · pașii pe 2027 · 17.12.2026' },
];
// node build-pdf.mjs PLAN-LUNAR  → face doar documentele al căror nume conține textul dat
const doar = process.argv[2];
for (const d of docs.filter((x) => !doar || x.md.includes(doar))) {
  const { title, sub, body } = md2html(fs.readFileSync(path.join(here, d.md), 'utf8'));
  const html = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>${esc(title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet"><style>${css}</style></head><body>
<div class="cover"><div class="k">${d.k}</div><h1>${inline(title)}</h1>${sub.map((s) => `<p>${inline(s)}</p>`).join('')}</div>
${body}
<div class="foot">Întocmit de Claude pentru Marius Chera, pe datele citite din Reclame Prime, Shopify Analytics și contabilitate. Nu s-a modificat nicio campanie și niciun buget. Fișierul sursă: reclame-prime/roas-24-luni/${d.md}.</div>
</body></html>`;
  const outHtml = path.join(here, d.out + '.html'), outPdf = path.join(here, d.out + '.pdf');
  fs.writeFileSync(outHtml, html);
  execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--no-sandbox', '--run-all-compositor-stages-before-draw', '--virtual-time-budget=20000', '--no-pdf-header-footer', `--print-to-pdf=${outPdf}`, 'file:///' + outHtml.replace(/\\/g, '/')], { stdio: 'ignore' });
  console.log(d.out + '.pdf', Math.round(fs.statSync(outPdf).size / 1024) + ' KB');
}
