// Câte pachete apar pe fiecare produs component și dacă, cu maximum N pe pagină, fiecare pachet primește cel puțin un link.
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync(new URL('./pachete-live-2026-12-19.json', import.meta.url)));
const N = Number(process.argv[2] || 3);
const comp = {};
for (const [h, t, p, c, img, cs] of d.pachete) for (const x of cs) (comp[x] ||= []).push({ h, t, p, eco: c - p });
// ordine pe pagină: economia cea mai mare întâi
for (const x in comp) comp[x].sort((a, b) => b.eco - a.eco);
const linkuri = {};
for (const x in comp) comp[x].slice(0, N).forEach(b => (linkuri[b.h] ||= []).push(x));
const fara = d.pachete.filter(b => !linkuri[b[0]]).map(b => b[0]);
console.log(`pachete active: ${d.pachete.length}; produse componente: ${Object.keys(comp).length}; max ${N}/pagină`);
console.log('fără niciun link cu max', N, ':', fara.length ? fara.join(', ') : 'niciunul');
const top = Object.entries(comp).sort((a, b) => b[1].length - a[1].length).slice(0, 8).map(([k, v]) => `${k}=${v.length}`);
console.log('cele mai multe pachete:', top.join(' · '));
fs.writeFileSync(new URL(`./componente-pachete-max${N}.json`, import.meta.url), JSON.stringify(comp, null, 1));
