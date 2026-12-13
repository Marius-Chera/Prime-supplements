// Raportul „Piața suplimentelor și estimarea 2027” ca PDF, din fișierele JSON din acest folder.
// Rulare: node build-raport-pdf.mjs [--cu-plan]   → ../raport-piata-2027[-cu-plan].html și .pdf (Chrome headless)
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const cuPlan = process.argv.includes('--cu-plan');
const rd = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).rows;
const firme = rd('firme.json'), ani = rd('prime-ani.json'), sc = rd('scenarii-2027.json');
const plan = cuPlan ? rd('plan-4mil.json') : [], planRez = cuPlan ? rd('plan-4mil-rezultat.json')[0] : null, trim = cuPlan ? rd('plan-4mil-trimestre.json') : [];

const nf = (v, d = 0) => v == null ? '–' : Number(v).toLocaleString('ro-RO', { minimumFractionDigits: d, maximumFractionDigits: d });
const lei = (v) => nf(v) + ' lei';
const sgn = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v));
const pct = (v) => v == null ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v), 1) + ' %';
const scurt = (v) => Math.abs(v) >= 1e6 ? nf(v / 1e6, Math.abs(v) >= 1e7 ? 1 : 2) + ' mil.' : Math.abs(v) >= 1e3 ? nf(v / 1e3) + ' mii' : nf(v);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const PRIME = '46260823', ROSU = '#ec1e24', GRI = '#c9c9c9';

const sport = firme.filter((r) => r.segment === 'sport').sort((a, b) => b.ca2025 - a.ca2025);
const totalSport = sport.reduce((a, r) => a + r.ca2025, 0);
const locPrime = sport.findIndex((r) => r.cui === PRIME) + 1;
const cu24 = sport.filter((r) => r.ca2024 > 0);
const crNisa = (cu24.reduce((a, r) => a + r.ca2025, 0) / cu24.reduce((a, r) => a + r.ca2024, 0) - 1) * 100;
const prime25 = ani.find((a) => a.an === '2025');

function hbars(rows, val, label, fmt, W = 760) {
  const bh = 22, lw = 190, vw = 70, H = rows.length * bh + 6;
  const min = Math.min(0, ...rows.map(val)), max = Math.max(0, ...rows.map(val));
  const x0 = lw + (min < 0 ? vw : 0), x1 = W - vw;
  const x = (v) => x0 + (v - min) / (max - min) * (x1 - x0);
  const z = x(0);
  return `<svg viewBox="0 0 ${W} ${H}" width="100%">${rows.map((r, i) => {
    const v = val(r), me = r.cui === PRIME, y = 3 + i * bh;
    const bx = Math.min(z, x(v)), bw = Math.max(1, Math.abs(x(v) - z));
    return `<text x="${lw - 8}" y="${y + 15}" text-anchor="end" font-weight="${me ? 700 : 400}">${esc(label(r))}</text>
      <rect x="${bx}" y="${y + 3}" width="${bw}" height="${bh - 6}" rx="2" fill="${me ? ROSU : GRI}"/>
      <text x="${v >= 0 ? x(v) + 4 : x(v) - 4}" y="${y + 15}" text-anchor="${v >= 0 ? 'start' : 'end'}" class="v">${fmt(v)}</text>`;
  }).join('')}<line x1="${z}" x2="${z}" y1="0" y2="${H}" stroke="#888"/></svg>`;
}

function vbars(rows, W = 760, H = 240) {
  const m = { t: 34, b: 24 }, max = Math.max(...rows.map((r) => r.cifra_afaceri)) * 1.05;
  const bw = W / rows.length;
  return `<svg viewBox="0 0 ${W} ${H}" width="100%">${rows.map((r, i) => {
    const h = (H - m.t - m.b) * r.cifra_afaceri / max, x = i * bw + bw * 0.18, w = bw * 0.64, y = H - m.b - h, est = r.an.endsWith('E');
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${ROSU}" opacity="${est ? 0.45 : 1}"/>
      <text x="${x + w / 2}" y="${y - 18}" text-anchor="middle" class="v">${scurt(r.cifra_afaceri)}</text>
      <text x="${x + w / 2}" y="${y - 5}" text-anchor="middle" fill="#1a7f37">${r.crestere_pct == null ? '' : pct(r.crestere_pct)}</text>
      <text x="${x + w / 2}" y="${H - 6}" text-anchor="middle">${r.an}</text>`;
  }).join('')}<line x1="0" x2="${W}" y1="${H - m.b}" y2="${H - m.b}" stroke="#888"/></svg>`;
}

const tabelFirme = firme.map((r) => `<tr class="${r.cui === PRIME ? 'me' : ''}"><td class="r">${r.loc_total}</td><td>${esc(r.marca)}</td><td>${esc(r.firma)}</td><td>${r.segment}</td><td class="r">${nf(r.ca2024)}</td><td class="r">${nf(r.ca2025)}</td><td class="r">${pct(r.crestere2025)}</td><td class="r">${sgn(r.profit2025)}</td><td class="r">${nf(r.angajati2025)}</td></tr>`).join('');
const tabelSc = sc.map((r) => `<tr><td>${esc(r.scenariu)}</td><td class="r">${nf(r.cifra_afaceri)}</td><td class="r">${nf(r.reclame)}</td><td class="r ${r.rezultat_net >= 0 ? 'ok' : 'bad'}">${sgn(r.rezultat_net)}</td><td class="r ${r.rezultat_net_luna >= 0 ? 'ok' : 'bad'}">${sgn(r.rezultat_net_luna)}</td></tr>`).join('');
const sc27 = sc[1], prag = Math.round(sc[2].cifra_afaceri - sc[2].rezultat_brut / ((sc[2].marja_bruta - sc[2].costuri_variabile) / sc[2].cifra_afaceri));

const sectiunePlan = !cuPlan ? '' : `
<section class="pb">
  <h2>4. Planul „4 milioane lei în 2027”</h2>
  <p>Diferența până la 4 mil. (+${nf(planRez.crestere_pct, 1)} % față de 2026) trebuie să vină din canale noi, nu din reclame (care rămân la 4.000 lei pe lună).</p>
  <table><thead><tr><th>#</th><th>Ce facem</th><th>Canal</th><th class="r">Vânzări în plus</th><th class="r">Marjă brută</th><th>Din</th></tr></thead>
  <tbody>${plan.map((p) => `<tr><td>${p.cod}</td><td>${esc(p.parghie)}</td><td>${p.canal}</td><td class="r">${nf(p.plus)}</td><td class="r">${nf(p.marja_pct, 1)} %</td><td>${p.de_la}</td></tr>`).join('')}</tbody></table>
  <h3>Ținte pe trimestru</h3>
  <table><thead><tr><th>Trimestru</th><th class="r">Medie pe lună</th><th class="r">Total trimestru</th></tr></thead>
  <tbody>${trim.map((t) => `<tr><td>${t.trimestru}</td><td class="r">${nf(t.tinta_luna)}</td><td class="r">${nf(t.tinta_trimestru)}</td></tr>`).join('')}</tbody></table>
  <div class="kpi"><div><b>${lei(planRez.cifra_afaceri)}</b><span>cifra de afaceri 2027</span></div><div><b>${nf(planRez.marja_bruta_pct, 1)} %</b><span>marjă brută medie</span></div><div><b class="ok">${sgn(planRez.rezultat_net)} lei</b><span>profit net (~${nf(planRez.rezultat_net_luna)} lei/lună)</span></div></div>
  <p class="mic">Riscul principal: stocul ar trebui să crească cu ~300.000–400.000 lei. Costurile fixe includ un om în plus la depozit.</p>
</section>`;

const html = `<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8"><title>Prime Supplements – piața și estimarea 2027</title>
<style>
  @page { size: A4; margin: 12mm; }
  body { font-family: Arial, Helvetica, sans-serif; color: #111; font-size: 10.5pt; line-height: 1.45; margin: 0; }
  header { background: #000; color: #fff; padding: 14px 18px; margin-bottom: 14px; }
  header h1 { margin: 0; font-size: 18pt; } header p { margin: 4px 0 0; color: #ccc; font-size: 9.5pt; }
  h2 { font-size: 13pt; border-bottom: 2px solid ${ROSU}; padding-bottom: 3px; margin: 18px 0 8px; }
  h3 { font-size: 11pt; margin: 12px 0 6px; }
  .lead { font-size: 11pt; background: #f5f5f5; padding: 10px 12px; border-left: 4px solid ${ROSU}; }
  .kpi { display: flex; gap: 10px; margin: 10px 0; } .kpi div { flex: 1; border: 1px solid #ddd; border-radius: 6px; padding: 8px 10px; }
  .kpi b { display: block; font-size: 14pt; } .kpi span { color: #666; font-size: 8.5pt; }
  table { width: 100%; border-collapse: collapse; font-size: 8.5pt; margin: 6px 0; }
  th, td { padding: 4px 6px; border-bottom: 1px solid #e3e3e3; text-align: left; } th { background: #f0f0f0; }
  .r { text-align: right; white-space: nowrap; } tr.me td { background: #fdeaea; font-weight: 700; }
  .ok { color: #1a7f37; } .bad { color: #c62828; }
  svg text { font-size: 10px; fill: #444; font-family: Arial, sans-serif; } svg text.v { fill: #111; font-weight: 700; }
  .mic { color: #666; font-size: 8.5pt; } .pb { break-before: page; }
  ul { margin: 4px 0; padding-left: 18px; }
</style></head><body>
<header><h1>Prime Supplements: unde suntem pe piață și ce iese în 2027</h1><p>Raport din 13.12.2026 · bilanțuri ANAF 2022–2025 · evidența contabilă 2026</p></header>
<p class="lead">Din ${sport.length} firme românești de nutriție sportivă cu bilanț pe 2025, Prime Supplements e pe locul ${locPrime}, cu ${nf(prime25.cifra_afaceri / totalSport * 100, 2)} % din vânzările lor. În 2025 am crescut cu ${pct(prime25.crestere_pct)}, față de ${pct(crNisa)} cât a crescut nișa. Cu reclamele plafonate la 4.000 lei pe lună și vânzări cu 10 % mai mari, 2027 iese pe profit, dar la limită: ${sgn(sc27.rezultat_net)} lei pe an.</p>
<div class="kpi">
  <div><b>${lei(prime25.cifra_afaceri)}</b><span>cifra de afaceri 2025 (ANAF)</span></div>
  <div><b>${lei(ani.find((a) => a.an === '2026E').cifra_afaceri)}</b><span>2026 estimat (${pct(ani.find((a) => a.an === '2026E').crestere_pct)})</span></div>
  <div><b class="ok">${sgn(sc27.rezultat_net)} lei</b><span>profit net 2027 (reclame 4.000/lună, +10 %)</span></div>
  <div><b>${lei(prag)}</b><span>pragul de rentabilitate 2027</span></div>
</div>

<h2>1. Cum au crescut vânzările Prime, an de an</h2>
${vbars(ani)}
<p class="mic">2022 e anul înființării (fără vânzări). 2026: ianuarie–noiembrie din evidența contabilă + decembrie estimat. Barele deschise sunt estimări.</p>

<section class="pb"><h2>2. Prime față de firmele de nutriție sportivă (2025)</h2>
<h3>Cifra de afaceri 2025</h3>
${hbars(sport, (r) => r.ca2025, (r) => r.marca, scurt)}
<h3>Creșterea în 2025 față de 2024</h3>
${hbars(sport.filter((r) => r.crestere2025 != null).sort((a, b) => b.crestere2025 - a.crestere2025), (r) => r.crestere2025, (r) => r.marca, pct)}
</section>

<section class="pb">
<h2>3. Estimarea 2027: reclame de 4.000 lei pe lună</h2>
<p>Model pe costurile din ianuarie–octombrie 2026: costul mărfii 66,5 % din vânzări, curier și ambalaje 5,4 %, costuri fixe ~718.000 lei pe an. În 2026, reclama a costat în medie ~15.400 lei pe lună. Impozit pe profit 16 %, cu pierderile din anii trecuți deduse.</p>
<table><thead><tr><th>Scenariu</th><th class="r">Cifra de afaceri</th><th class="r">Reclame</th><th class="r">Rezultat net</th><th class="r">Pe lună</th></tr></thead><tbody>${tabelSc}</tbody></table>
<ul>
  <li>Doar tăierea reclamelor aduce ~136.000 lei pe an. Fără creșterea de 10 %, rămânem totuși pe minus.</li>
  <li>Din octombrie în noiembrie, reclama a scăzut cu 36 %, iar vânzările doar cu 5 %.</li>
  <li>Pentru 20.000–25.000 lei profit pe lună, avem nevoie și de celelalte măsuri din planul de profit: marjă, B2B, costuri.</li>
</ul>
</section>
${sectiunePlan}
<section class="pb">
<h2>${cuPlan ? 5 : 4}. Toate firmele verificate (${firme.length})</h2>
<table><thead><tr><th class="r">Loc</th><th>Marca</th><th>Firma</th><th>Segment</th><th class="r">2024</th><th class="r">2025</th><th class="r">Creștere</th><th class="r">Profit net 2025</th><th class="r">Angajați</th></tr></thead><tbody>${tabelFirme}</tbody></table>
<p class="mic">Sursa: bilanțurile depuse la ANAF (webservicesp.anaf.ro/bilant), citite pe 13.12.2026. Nu sunt incluse farmaciile, eMAG, firmele străine fără firmă în România și magazinele foarte mici. La firmele mari de suplimente generale, cifra include și medicamente sau alte activități. Estimările pe 2026–2027 sunt calculate din evidența contabilă și nu sunt o opinie contabilă.</p>
</section>
</body></html>`;

const out = path.join(dir, '..', 'raport-piata-2027' + (cuPlan ? '-cu-plan' : ''));
fs.writeFileSync(out + '.html', html);
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${out}.pdf`, 'file:///' + (out + '.html').replace(/\\/g, '/')], { stdio: 'ignore' });
console.log(out + '.pdf', fs.statSync(out + '.pdf').size);
