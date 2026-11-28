// Retuș leucina-aminoacidul-cheie-muschi (28.11.2026): deja 100/100; poziția 7,0, 1.870 afișări, 29 clicuri.
// Căutări: „leucina” (555, 7,7), „unde se găsește” (109, 5,3), „leucina alimente” (48, 3,4), „leucina formula” (34, 6,2), „l-leucina” (31, 13,2).
// Tabelul cu alimente există deja (#unde-se-gaseste) → fără H2 nou. Schimbări: titlu, titlu SEO (vechiul avea „| Prime” singur), meta,
// primul paragraf (răspunde și „unde se găsește”) și o întrebare frecventă nouă despre L-leucină și formula chimică (C6H13NO2).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const handle = 'leucina-aminoacidul-cheie-muschi';
const bk = JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-lot2-2026-11-28/${handle}.json`), 'utf8'));
let html = bk.body;
const rep = (old, nou) => { if (html.split(old).length !== 2) throw new Error('nu e unic: ' + old.slice(0, 60)); html = html.replace(old, nou); };

rep('<p><strong>Leucina este un aminoacid esențial, adică unul pe care corpul nu îl poate fabrica singur și trebuie să îl primească din alimentație.</strong> Face parte din proteinele organismului, inclusiv din cele musculare, și se găsește mai ales în carne, ouă, lactate și proteina din zer. Mai jos vezi unde o găsești, cât aduce o masă și cât aduce o porție de EAA.</p>',
  '<p><strong>Leucina este un aminoacid esențial pe care corpul nu îl poate fabrica singur, așa că o iei din alimente: se găsește mai ales în carne, ouă, lactate și proteina din zer (whey).</strong> Face parte din proteinele organismului, inclusiv din cele musculare. Mai jos vezi tabelul cu alimente bogate în leucină, cât aduce o masă și cât aduce o porție de EAA.</p>');

rep('<h3>Cine nu ar trebui să ia EAA?</h3>', `<h3>Ce înseamnă L-leucină și care este formula leucinei?</h3>
<p>L-leucina este forma de leucină din proteinele alimentelor și cea trecută pe etichetele suplimentelor; litera „L” arată forma naturală a moleculei. Formula chimică a leucinei este C<sub>6</sub>H<sub>13</sub>NO<sub>2</sub>.</p>
<h3>Cine nu ar trebui să ia EAA?</h3>`);

const META = {
  handle, id: bk.id,
  title: 'Leucina: ce este, în ce alimente se găsește și cum o iei',
  seoTitle: 'Leucina: ce este și în ce alimente se găsește (tabel)',
  seoDesc: 'Leucina este un aminoacid esențial din carne, ouă, lactate și whey. Vezi tabelul cu alimente bogate în leucină și cât are o porție de 6 g de Prime EAA.',
  keyword: 'leucina', imageAlt: bk.image.altText,
};
fs.writeFileSync(path.join(dir, `${handle}.html`), html);
fs.writeFileSync(path.join(dir, `${handle}.meta.json`), JSON.stringify(META, null, 1));
console.log('title', META.title.length, 'seoTitle', META.seoTitle.length, 'seoDesc', META.seoDesc.length);
