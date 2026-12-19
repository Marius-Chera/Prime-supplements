// Construiește metafieldsSet: prime.pachete pe fiecare produs component (lista pachetelor active care îl conțin, ordonată după economia de catalog).
// Pe pachete nu se scrie nimic (fixul „Ia pachetul” din coș e separat, cu întrebare).
// Verifică transcrierea: componentele (handle) trebuie să fie identice cu pachete-live-2026-12-19.json (citit separat).
import fs from 'node:fs';
const u = f => new URL(f, import.meta.url);
const live = JSON.parse(fs.readFileSync(u('./pachete-live-2026-12-19.json')));
const ids = JSON.parse(fs.readFileSync(u('./componente-id-2026-12-19.json')));
let err = 0;
const eco = {};
for (const [h, , p, c, , comps] of live.pachete) {
  eco[h] = c - p;
  const b = ids.pachete[h];
  if (!b) { console.log('LIPSĂ id pachet', h); err++; continue; }
  const a = [...new Set(b[1].map(x => x[0]))].sort().join(','), e = [...comps].sort().join(',');
  if (a !== e) { console.log('DIFERĂ', h, a, '≠', e); err++; }
  for (const [ch] of b[1]) if (!ids.produse[ch]) { console.log('LIPSĂ id produs', ch); err++; }
}
if (Object.keys(ids.pachete).length !== live.pachete.length) { console.log('număr diferit'); err++; }
if (err) { console.log('ERORI', err); process.exit(1); }
const comp = {};
for (const [h, [bid, cs]] of Object.entries(ids.pachete)) for (const [ch] of cs) (comp[ch] ||= new Set()).add(h);
const mf = [];
for (const [ch, set] of Object.entries(comp)) {
  const lista = [...set].sort((a, b) => eco[b] - eco[a]).map(h => `gid://shopify/Product/${ids.pachete[h][0]}`);
  mf.push({ ownerId: `gid://shopify/Product/${ids.produse[ch]}`, namespace: 'prime', key: 'pachete', type: 'list.product_reference', value: JSON.stringify(lista) });
}
const loturi = [];
for (let i = 0; i < mf.length; i += 25) loturi.push(mf.slice(i, i + 25));
fs.writeFileSync(u('./metafielduri-loturi.json'), JSON.stringify(loturi));
console.log(`OK: ${mf.length} metafield-uri prime.pachete în ${loturi.length} loturi`);
