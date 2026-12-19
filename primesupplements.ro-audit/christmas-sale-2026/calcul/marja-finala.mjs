// Christmas Sale 2026 – reducerile finale și marja la comanda cu cod de afiliat (19.12.2026)
// Rulare: node calcul/marja-finala.mjs   (din christmas-sale-2026/)
// Prețurile: modificari-preturi-21-12.json (ce se pune pe site pe 21.12).
// Costul și TVA-ul: preturi-craciun-propuse-marja-15.csv (Prime Afiliați, NIR-uri Oblio din octombrie).
// Formula e cea din calc2.mjs: cod 10 %, comision 10 % din suma plătită cu TVA, 2 % taxă de plată, 1 leu ambalaj.
import fs from 'fs';
const FEE = 0.02, PACK = 1, CODE = 0.10, COMM = 0.10;
const csv = fs.readFileSync('preturi-craciun-propuse-marja-15.csv', 'utf8').replace(/^﻿/, '').trim().split(/\r?\n/);
const h = csv[0].split(';');
const cost = new Map(csv.slice(1).map(l => { const o = Object.fromEntries(l.split(';').map((x, i) => [h[i], x])); return [o.variant_id, o]; }));
const J = JSON.parse(fs.readFileSync('modificari-preturi-21-12.json', 'utf8')).variante;
const lei = n => n.toFixed(2).replace('.', ',').replace(/,00$/, '');
const pct = n => (n * 100).toFixed(0) + ' %';
// profit pe o bucată: plătit = prețul cu TVA după cod; comisionul se plătește doar la codul de afiliat
function calc(P, c, v, code, comm) {
  const paid = P * (1 - code), net = paid / (1 + v);
  const p = net - c - PACK - FEE * paid - comm * paid;
  return { paid, p, m: p / net };
}
const rows = [], pachete = [], faraCost = [];
for (const x of J) {
  const id = x.variantId.split('/').pop(), k = cost.get(id);
  const acum = +x.pretAcum, cr = +x.pretCraciun;
  if (/^Pachet /.test(x.produs)) { pachete.push(x); continue; }
  if (!k) { faraCost.push(x); continue; }
  // creatina micronizată nu e în colecția „Eligibile coduri reducere (intern)” (scoasă pe 29.11; verificat live pe 19.12)
  const FARA_CODURI = new Set(['56825168396663']);
  const c = +k.cost_fara_tva, v = +k.tva, elig = k.eligibil_cod === 'da' && !FARA_CODURI.has(id);
  const af = elig ? calc(cr, c, v, CODE, COMM) : null;      // cod de afiliat 10 % + comision 10 %
  const ch = elig ? calc(cr, c, v, CODE, 0) : null;         // CHRISTMAS10, fără comision
  const fara = calc(cr, c, v, 0, 0);                        // fără niciun cod
  rows.push({ produs: x.produs, varianta: x.varianta, acum, cr, red: 1 - cr / acum, elig, af, ch, fara, tot: af ? 1 - af.paid / acum : null });
}
// o linie pe produs când toate variantele au același preț și aceeași marjă
const grup = new Map();
for (const r of rows) {
  const key = [r.produs, r.acum, r.cr, r.af ? r.af.p.toFixed(2) : 'x'].join('|');
  if (!grup.has(key)) grup.set(key, { ...r, variante: [] });
  grup.get(key).variante.push(r.varianta);
}
const nVar = new Map(); for (const r of rows) nVar.set(r.produs, (nVar.get(r.produs) || 0) + 1);
const lista = [...grup.values()].sort((a, b) => (a.af ? a.af.m : 9) - (b.af ? b.af.m : 9));
const nume = g => {
  const toate = g.variante.length === nVar.get(g.produs);
  if (toate) return g.produs + (g.variante.length > 1 ? ` (${g.variante.length} arome)` : '');
  return `${g.produs} – ${g.variante.join(', ')}`;
};
const out = [];
out.push('| Produs | Preț acum | Preț de Crăciun | Reducere pe site | Preț cu cod de afiliat | Reducere totală | Profit pe bucată | Marjă cu cod de afiliat | Marjă cu CHRISTMAS10 |');
out.push('|---|---|---|---|---|---|---|---|---|');
for (const g of lista) {
  out.push(g.elig
    ? `| ${nume(g)} | ${lei(g.acum)} | ${lei(g.cr)} | ${pct(g.red)} | ${lei(g.af.paid)} | ${pct(g.tot)} | ${lei(g.af.p)} lei | ${pct(g.af.m)} | ${pct(g.ch.m)} |`
    : `| ${nume(g)} | ${lei(g.acum)} | ${lei(g.cr)} | ${pct(g.red)} | codurile nu se aplică | ${pct(g.red)} | ${lei(g.fara.p)} lei | ${pct(g.fara.m)} (fără cod) | – |`);
}
const el = lista.filter(g => g.elig);
const sum = {
  linii: lista.length, variante: rows.length,
  min: el.reduce((a, b) => a.af.m < b.af.m ? a : b), max: el.reduce((a, b) => a.af.m > b.af.m ? a : b),
  sub17: el.filter(g => g.af.m < 0.17).length, peste30: el.filter(g => g.af.m >= 0.30).length,
};
console.log(out.join('\n'));
console.log('\nPACHETE:'); for (const p of pachete) console.log(p.produs, '|', p.varianta, '|', p.pretAcum, '->', p.pretCraciun, '| tăiat', p.compareAtCraciun);
console.log('\nFĂRĂ COST ÎN TABEL:', faraCost.map(x => x.produs + ' / ' + x.varianta).join(' ; ') || 'niciuna');
console.log('\nREZUMAT:', sum.linii, 'linii,', sum.variante, 'variante; marja minimă', pct(sum.min.af.m), '(' + sum.min.produs + '); maximă', pct(sum.max.af.m), '(' + sum.max.produs + '); sub 17 %:', sum.sub17, '; de la 30 % în sus:', sum.peste30);
fs.writeFileSync('calcul/marja-finala-tabel.md', out.join('\n') + '\n');
