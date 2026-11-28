// Retuș epa-dha-explicate-cat-omega-3-trebuie-zi (28.11.2026): deja 100/100; poziția 6,4, 1.937 afișări, 51 clicuri.
// Căutări: „cat epa si dha se ia pe zi” (37, 5,7), „cate pastile de omega 3 se ia pe zi” (27, 33,3), „ce inseamna epa” (13, 9,6).
// Schimbări: titlu, titlu SEO, meta, primul paragraf (răspunde direct „cât EPA și DHA pe zi”) și un H2 nou „Câte capsule de Omega-3 pe zi”.
// Faptele despre produs: doar din corpul vechi și din /products/omega-3.js (o porție = 1 capsulă, 300 mg EPA+DHA, 80 de capsule).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const handle = 'epa-dha-explicate-cat-omega-3-trebuie-zi';
const bk = JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-lot2-2026-11-28/${handle}.json`), 'utf8'));
let html = bk.body;
const rep = (old, nou) => { if (html.split(old).length !== 2) throw new Error('nu e unic: ' + old.slice(0, 60)); html = html.replace(old, nou); };

// 1. Primul paragraf
rep('<p><strong>EPA (acid eicosapentaenoic) și DHA (acid docosahexaenoic) sunt acizii grași omega-3 din pește și din uleiul de pește.</strong> Pentru adulți, mențiunea autorizată în UE spune că EPA și DHA contribuie la funcția normală a inimii, în condițiile unui consum zilnic de 250 mg. O capsulă Omega-3 Prime conține împreună 300 mg de EPA și DHA, deci depășește acest prag.</p>',
  '<p><strong>EPA și DHA pe zi: 250 mg, adunate, este cantitatea din mențiunea autorizată în UE potrivit căreia EPA și DHA contribuie la funcția normală a inimii, la adulți.</strong> EPA (acid eicosapentaenoic) și DHA (acid docosahexaenoic) sunt acizii grași omega-3 din pește și din uleiul de pește. O capsulă Omega-3 Prime conține împreună 300 mg de EPA și DHA, deci depășește acest prag.</p>');

// 2. Cuprins
rep('<li><a href="#cum-citesti-eticheta">Cum citești eticheta unui supliment cu Omega-3</a></li>\n',
  '<li><a href="#cum-citesti-eticheta">Cum citești eticheta unui supliment cu Omega-3</a></li>\n<li><a href="#cate-capsule-pe-zi">Câte capsule de Omega-3 pe zi</a></li>\n');

// 3. H2 nou, înainte de „Pește gras sau capsule”
rep('<h2 id="peste-sau-capsule">', `<h2 id="cate-capsule-pe-zi">Câte capsule de Omega-3 pe zi</h2>
<p>Câte capsule iei nu se decide după cifra mare de pe flacon, ci după miligramele de EPA și DHA dintr-o capsulă. Împarți pragul de 250 mg la suma EPA + DHA per capsulă și afli câte capsule îl acoperă; apoi verifici că nu depășești doza zilnică de pe etichetă.</p>
<ul>
<li>
<strong>Omega-3 Prime:</strong> o porție este o capsulă, cu 300 mg EPA și DHA, deci o capsulă trece deja de pragul de 250 mg.</li>
<li>
<strong>O capsulă cu 150 mg EPA și DHA:</strong> ar fi nevoie de două capsule ca să ajungi la 250 mg (exemplu, calcul aproximativ: 2 × 150 mg = 300 mg).</li>
<li>
<strong>O capsulă cu „1000 mg ulei de pește”:</strong> cifra nu îți spune câte capsule iei; caută pe etichetă rândul cu EPA și DHA.</li>
</ul>
<p>Mențiunea UE se referă la 250 mg pe zi, așa că nu are rost să iei mai multe capsule decât doza de pe etichetă. Dacă medicul îți recomandă altă cantitate, urmezi indicația lui. Dacă te antrenezi, vezi și ghidul <a href="/blogs/news/omega-3-sportivi-epa-dha-doza">Omega-3 pentru sportivi: EPA, DHA și doza de pe etichetă</a>.</p>
<h2 id="peste-sau-capsule">`);

const META = {
  handle, id: bk.id,
  title: 'EPA și DHA pe zi: cât Omega-3 îți trebuie și câte capsule iei',
  seoTitle: 'EPA și DHA pe zi: 250 mg și câte capsule de Omega-3 iei',
  seoDesc: 'Cât EPA și DHA pe zi: 250 mg adunate, spune mențiunea UE. Vezi câte capsule de Omega-3 îți trebuie și cum citești eticheta: 300 mg pe capsulă.',
  keyword: 'EPA și DHA', imageAlt: bk.image.altText,
};
fs.writeFileSync(path.join(dir, `${handle}.html`), html);
fs.writeFileSync(path.join(dir, `${handle}.meta.json`), JSON.stringify(META, null, 1));
console.log('title', META.title.length, 'seoTitle', META.seoTitle.length, 'seoDesc', META.seoDesc.length);
