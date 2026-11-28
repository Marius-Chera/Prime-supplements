// 29.11.2026: la-ce-ajuta-creatina-mentiunea-autorizata are 301 → ce-este-creatina (28.11). Linkurile interne spre ea se mută direct la țintă,
// iar în ce-este-creatina (unde linkul ar fi trimis cititorul înapoi pe aceeași pagină) se înlocuiesc cu ghidul de doză cum-se-ia-creatina.
// Sursa: backups/blog-pozitii-5-10-lot3-2026-11-29/linkuri-la-ce-ajuta/<handle>.json. Ieșire: linkuri/<handle>.html + .meta.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const bk = h => JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-lot3-2026-11-29/linkuri-la-ce-ajuta/${h}.json`), 'utf8'));
const OLD = '/blogs/news/la-ce-ajuta-creatina-mentiunea-autorizata';
const CE = { h: '/blogs/news/ce-este-creatina', t: 'Ce este creatina: la ce ajută, beneficii, doză și mituri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ce-este-creatina.jpg?v=1794568247', s: 'Ce este creatina, mențiunea UE la 3 g pe zi, doza și miturile, pe scurt.' };
const CUM = { h: '/blogs/news/cum-se-ia-creatina', t: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', s: 'Câte grame pe zi, tabel pe kilogram și cum amesteci creatina.' };
// Înlocuiește cardul („related-post-card”) spre OLD cu un card spre T: href, imagine, alt, titlu și rezumat.
function card(body, T) {
  const i = body.indexOf(`<a href="${OLD}" class="related-post-card"`);
  if (i < 0) return body;
  const end = body.indexOf('</a>', i) + 4;
  let c = body.slice(i, end);
  c = c.replace(`href="${OLD}"`, `href="${T.h}"`)
    .replace(/<img src="[^"]*"/, `<img src="${T.img}&amp;width=800"`)
    .replace(/alt="[^"]*"/, `alt="${T.t}"`)
    .replace(/(<h4[^>]*>)[^<]*(<\/h4>)/, `$1${T.t}$2`)
    .replace(/(<p[^>]*>)[^<]*(<\/p>)/, `$1${T.s}$2`);
  return body.slice(0, i) + c + body.slice(end);
}
const JOBS = {
  'ce-este-creatina': b => card(b.replace(
    `Ce înseamnă fiecare cuvânt din mențiune și de ce contează condiția de 3 g am detaliat în articolul despre <a href="${OLD}">mențiunea autorizată a creatinei, explicată cuvânt cu cuvânt</a>.`,
    `Cum ajungi concret la cele 3 g pe zi, cu tabel pe kilogram, am explicat în ghidul <a href="${CUM.h}">câte grame de creatină pe zi</a>.`), CUM),
  'faza-de-incarcare-creatina-formula-eticheta': b => card(b.replace(`href="${OLD}">`, `href="${CE.h}">`), CE),
  'cum-citesti-eticheta-creatinei-ce-verifici': b => b.replace(`href="${OLD}">`, `href="${CE.h}">`),
  'creatina-contraindicatii-cine-nu-o-ia': b => card(b, CE),
  'creatina-vegetarieni-vegani-conteaza': b => b.replace(`href="${OLD}">`, `href="${CE.h}">`),
};
for (const [h, f] of Object.entries(JOBS)) {
  const a = bk(h); const body = f(a.body);
  const rest = (body.match(/la-ce-ajuta-creatina-mentiunea-autorizata/g) || []).length;
  if (rest) throw new Error(`${h}: au rămas ${rest} linkuri spre articolul vechi`);
  const dup = [...body.matchAll(/href="(\/blogs\/news\/[^"]+)" class="related-post-card"/g)].map(m => m[1]);
  if (new Set(dup).size !== dup.length) throw new Error(`${h}: card dublat ${dup}`);
  fs.writeFileSync(path.join(dir, 'linkuri', `${h}.html`), body);
  fs.writeFileSync(path.join(dir, 'linkuri', `${h}.meta.json`), JSON.stringify({ handle: h, id: a.id, seoTitle: a.t ? a.t.value : a.title, publishedAt: a.publishedAt }, null, 1));
  console.log(h, 'ok', body.length - a.body.length);
}
