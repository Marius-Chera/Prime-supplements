// Pune titlurile noi (din *.meta.json ale lotului) în cardurile „Articole Similare” și în alt-ul imaginilor lor, în toate .html din folder.
import fs from 'node:fs';
const metas = fs.readdirSync('.').filter(f => f.endsWith('.meta.json')).map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
const T = Object.fromEntries(metas.map(m => [m.handle, m.title]));
for (const m of metas) {
  const f = `${m.handle}.html`; let h = fs.readFileSync(f, 'utf8'); let n = 0;
  h = h.replace(/(<a href="\/blogs\/news\/([^"]+)" class="related-post-card"[\s\S]*?alt=")([^"]*)("[\s\S]*?<h4[^>]*>)([^<]*)(<\/h4>)/g, (all, a, handle, alt, b, t, c) => {
    if (!T[handle] || T[handle] === t) return all; n++; return a + T[handle] + b + T[handle] + c; });
  if (n) { fs.writeFileSync(f, h); console.log(f, n, 'carduri actualizate'); }
}
