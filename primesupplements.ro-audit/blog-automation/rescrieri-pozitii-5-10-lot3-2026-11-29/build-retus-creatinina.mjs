// Retuș creatina-sau-creatinina-diferenta (29.11.2026): deja 100/100 (metafield); poziția 5,9, 879 afișări, 7 clicuri.
// Căutări: „creatina vs creatinina” (88, 3,0, 2 clicuri), „creatina sau creatinina” (70, 4,2), „creatinina vs creatina” (20, 2,8), „diferenta dintre creatina si creatinina” (12, 5,4).
// Schimbări: titlu, titlu SEO, meta, primul paragraf (începe cu „Creatină vs creatinină” și dă ambele definiții în bold), o întrebare nouă (diferența),
// linkul spre la-ce-ajuta-creatina-mentiunea-autorizata (ascuns) înlocuit cu ghidul ce-este-creatina (publicat, verificat cu Admin GraphQL 29.11),
// inclusiv cardul din „Articole Similare” (titlul și imaginea reale ale ghidului). Fără H2 nou.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const handle = 'creatina-sau-creatinina-diferenta';
const bk = JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-lot3-2026-11-29/${handle}.json`), 'utf8'));
let html = bk.body;
const rep = (old, nou) => { if (html.split(old).length !== 2) throw new Error('nu e unic: ' + old.slice(0, 60)); html = html.replace(old, nou); };

rep('<p><strong>Creatină sau creatinină: creatina este un compus din mușchi, pe care îl găsești și ca supliment sub forma creatinei monohidrat.</strong> Creatinina este produsul de degradare al creatinei, eliminat prin rinichi și măsurat în analizele de sânge.',
  '<p><strong>Creatină vs creatinină: creatina este un compus din mușchi, pe care îl găsești și ca supliment (creatina monohidrat), iar creatinina este produsul ei de degradare, măsurat în analizele de sânge.</strong> Creatinina este eliminată prin rinichi, de aceea medicii o urmăresc în analize.');

rep('Dacă vrei detaliile mențiunii, le-am explicat în <a href="/blogs/news/la-ce-ajuta-creatina-mentiunea-autorizata">La ce ajută creatina: mențiunea autorizată în UE, explicată</a>.',
  'Ghidul complet, cu ce este creatina, la ce ajută și ce doză iei, îl găsești în <a href="/blogs/news/ce-este-creatina">Ce este creatina: la ce ajută, beneficii, doză și mituri</a>.');

// cardul din „Articole Similare”
rep('href="/blogs/news/la-ce-ajuta-creatina-mentiunea-autorizata"', 'href="/blogs/news/ce-este-creatina"');
rep('articles/blog-la-ce-ajuta-creatina-mentiunea-autorizata.jpg?v=1792210169&amp;width=800" alt="La ce ajută creatina: mențiunea autorizată în UE, explicată"',
  'articles/blog-ce-este-creatina.jpg?v=1794568247&amp;width=800" alt="Ce este creatina: la ce ajută, beneficii, doză și mituri"');
rep('line-height: 1.4;">La ce ajută creatina: mențiunea autorizată în UE, explicată</h4>', 'line-height: 1.4;">Ce este creatina: la ce ajută, beneficii, doză și mituri</h4>');
rep('Mențiunea UE: performanță fizică în eforturi scurte și intense, la un consum zilnic de 3 g de creatină.</p>', 'Ce este creatina, la ce ajută după mențiunea UE (3 g pe zi), doza și miturile.</p>');

rep('<h3>Creatina mărește creatinina din analize?</h3>', `<h3>Care este diferența dintre creatină și creatinină?</h3>
<p>Creatina este ce iei: substanța din mușchi și din suplimente, cu o porție de 5 g pe eticheta creatinei Prime. Creatinina este ce se măsoară: produsul de degradare al creatinei, trecut în buletinul de analize și interpretat de medic.</p>
<h3>Creatina mărește creatinina din analize?</h3>`);

if (html.includes('la-ce-ajuta-creatina-mentiunea-autorizata')) throw new Error('a rămas un link spre la-ce-ajuta-creatina');

const META = {
  handle, id: bk.id,
  title: 'Creatină vs creatinină: care este diferența și ce arată analizele',
  seoTitle: 'Creatină vs creatinină: diferența și ce arată analizele',
  seoDesc: 'Creatină vs creatinină: creatina e suplimentul, creatinina e ce apare în analize. Vezi diferența, de ce poate crește valoarea și ce îi spui medicului.',
  keyword: 'creatină vs creatinină', imageAlt: bk.image.altText,
};
fs.writeFileSync(path.join(dir, `${handle}.html`), html);
fs.writeFileSync(path.join(dir, `${handle}.meta.json`), JSON.stringify(META, null, 1));
console.log('title', META.title.length, 'seoTitle', META.seoTitle.length, 'seoDesc', META.seoDesc.length);
