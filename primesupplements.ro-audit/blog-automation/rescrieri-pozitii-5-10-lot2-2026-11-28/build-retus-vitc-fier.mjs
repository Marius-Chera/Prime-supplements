// Retuș vitamina-c-fierul-iei-impreuna (28.11.2026): deja 100/100; poziția 6,9, 1.373 afișări, 10 clicuri.
// Căutări: „fierul se ia cu vitamina c” (86, 7,8), „fier si vitamina c” (30, 13,1), „fier cu vitamina c” (13, 18,4).
// Schimbări: titlu, titlu SEO, meta și primul paragraf pe forma căutării principale; o întrebare frecventă nouă despre fierul
// din capsule/tablete (rămâne la medic). Fără H2 nou: căutările au aceeași intenție, deja acoperită.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const handle = 'vitamina-c-fierul-iei-impreuna';
const bk = JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-lot2-2026-11-28/${handle}.json`), 'utf8'));
let html = bk.body;
const rep = (old, nou) => { if (html.split(old).length !== 2) throw new Error('nu e unic: ' + old.slice(0, 60)); html = html.replace(old, nou); };

rep('<p><strong>Vitamina C și fierul se iau împreună pentru că vitamina C crește absorbția fierului din alimente.</strong>',
  '<p><strong>Fierul se ia cu vitamina C în aceeași masă, pentru că vitamina C crește absorbția fierului din alimente.</strong>');

rep('<h3>Cafeaua scade absorbția fierului?</h3>', `<h3>Pastila de fier se ia cu vitamina C?</h3>
<p>Fierul în capsule sau tablete se ia doar la recomandarea medicului, care îți spune și cum să îl iei. Vitamina C crește absorbția fierului, deci întreabă-l dacă e potrivit să le iei la aceeași masă. Vitamina C 1000 mg Prime nu conține fier.</p>
<h3>Cafeaua scade absorbția fierului?</h3>`);

const META = {
  handle, id: bk.id,
  title: 'Fierul se ia cu vitamina C? Da, în aceeași masă: de ce și cum',
  seoTitle: 'Fierul se ia cu vitamina C? Cum le combini la masă',
  seoDesc: 'Fierul se ia cu vitamina C, în aceeași masă: vitamina C crește absorbția fierului (mențiune UE). Vezi ce pui în farfurie și ce scade absorbția.',
  keyword: 'fierul se ia cu vitamina C', imageAlt: bk.image.altText,
};
fs.writeFileSync(path.join(dir, `${handle}.html`), html);
fs.writeFileSync(path.join(dir, `${handle}.meta.json`), JSON.stringify(META, null, 1));
console.log('title', META.title.length, 'seoTitle', META.seoTitle.length, 'seoDesc', META.seoDesc.length);
