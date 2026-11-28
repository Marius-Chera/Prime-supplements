// Retuș articol creapure-vs-creatina-monohidrata-obisnuita (28.11.2026): deja 100/100 din 17.10; poziția 9,7, 1.751 afișări.
// Căutări: „creatina creapure” (439, 12,1), „creapure” (258, 10,7), „creatina monohidrata creapure” (159, 11,3).
// Canibalizare cu produsul creatina-creapure (OPORTUNITATI-POZITII-8-20 §B): titlul NU se mută spre „creatina creapure”;
// în primul paragraf intră linkul spre produs cu ancora „creatina Creapure®”, ca Google să lege căutarea de cumpărare de pagina de produs.
// Sursa: corpul din backup (backups/blog-pozitii-5-10-2026-11-28/), modificat doar în primul paragraf; meta descrierea rescrisă pentru clic.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const bk = JSON.parse(fs.readFileSync(path.join(dir, '../../backups/blog-pozitii-5-10-2026-11-28/creapure-vs-creatina-monohidrata-obisnuita.json'), 'utf8'));
const old = 'Ce diferă se citește pe etichetă.</p>';
const nou = 'Ce diferă se citește pe etichetă: mai jos comparăm <a href="/products/creatina-creapure">creatina Creapure®</a> Prime cu <a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">creatina monohidrată micronizată</a> Prime, porție cu porție.</p>';
if (bk.body.split(old).length !== 2) throw new Error('paragraful nu e unic');
const html = bk.body.replace(old, nou);
const META = {
  handle: 'creapure-vs-creatina-monohidrata-obisnuita', id: bk.id, title: bk.title,
  seoTitle: 'Creapure® vs creatină monohidrat: ce diferă',
  seoDesc: 'Creatina Creapure® sau monohidrat obișnuit? Aceeași moleculă: compară eticheta, puritatea, doza zilnică de 3 g și cum alegi între două produse Prime.',
  keyword: 'creapure', imageAlt: bk.image.altText,
};
fs.writeFileSync(path.join(dir, `${META.handle}.html`), html);
fs.writeFileSync(path.join(dir, `${META.handle}.meta.json`), JSON.stringify(META, null, 1));
console.log('seoDesc', META.seoDesc.length);
