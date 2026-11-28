// Retuș shake-proteic-apa-lapte-diferente-alegi (29.11.2026): deja 100/100; poziția 6,9, 606 afișări, 2 clicuri.
// Căutări: „lapte proteic” (114, 12,9), „pahar shake proteic” (6, 11,3). „Lapte proteic” = shake făcut cu lapte; nu promitem nimic.
// Schimbări: titlu, titlu SEO, meta și primul paragraf încep cu „lapte proteic”; H2 nou „Lapte proteic: shake făcut acasă sau băutură
// gata făcută” (cifrele vin din tabelul existent, calcul aproximativ; paharul = 250–300 ml, deja în articol). Fără FAQ nouă.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const handle = 'shake-proteic-apa-lapte-diferente-alegi';
const bk = JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-lot3-2026-11-29/${handle}.json`), 'utf8'));
let html = bk.body;
const rep = (old, nou) => { if (html.split(old).length !== 2) throw new Error('nu e unic: ' + old.slice(0, 60)); html = html.replace(old, nou); };

rep('<p><strong>Shake proteic cu apă sau cu lapte: diferența este mai ales de calorii și de textură.</strong>',
  '<p><strong>Lapte proteic este, de obicei, numele pentru un shake proteic făcut cu lapte în loc de apă; față de shake-ul cu apă, diferența este mai ales de calorii și de textură.</strong>');

rep('<li><a href="#cand-apa">Când alegi apa și când laptele</a></li>\n',
  '<li><a href="#cand-apa">Când alegi apa și când laptele</a></li>\n<li><a href="#lapte-proteic">Lapte proteic: shake făcut acasă sau băutură gata făcută</a></li>\n');

rep('<h2 id="cum-folosesti">', `<h2 id="lapte-proteic">Lapte proteic: shake făcut acasă sau băutură gata făcută</h2>
<p>„Lapte proteic” poate însemna două lucruri: shake-ul pe care îl faci în shaker, din lapte și pudră, sau o băutură lactată gata făcută, cu proteine adăugate. Le compari la fel, după etichetă.</p>
<ul>
<li>
<strong>Shake făcut acasă:</strong> 27 g de Pure Isolate în 250 ml de lapte dau aprox. 32 g de proteine și 190–250 kcal, după tipul de lapte (calcul aproximativ, din tabelul de mai sus).</li>
<li>
<strong>Băutură gata făcută:</strong> citește gramele de proteine și caloriile pe toată sticla, nu doar pe 100 ml, și verifică dacă are zahăr adăugat.</li>
<li>
<strong>Un pahar de shake proteic:</strong> eticheta Pure Isolate nu fixează volumul; noi pornim de la 250–300 ml de lichid la o porție de 27 g.</li>
</ul>
<p>Avantajul variantei făcute acasă este că alegi singur laptele, cantitatea și aroma, iar valorile le aduni simplu: eticheta pudrei plus eticheta laptelui.</p>
<h2 id="cum-folosesti">`);

const META = {
  handle, id: bk.id,
  title: 'Lapte proteic sau shake cu apă: diferențe și ce alegi',
  seoTitle: 'Lapte proteic sau shake cu apă? Calorii, proteine, gust',
  seoDesc: 'Lapte proteic sau shake cu apă? Cu 250 ml de lapte, o porție de Pure Isolate urcă de la 97 kcal la aprox. 190–250 kcal. Vezi ce alegi după ținta ta.',
  keyword: 'lapte proteic', imageAlt: bk.image.altText,
};
fs.writeFileSync(path.join(dir, `${handle}.html`), html);
fs.writeFileSync(path.join(dir, `${handle}.meta.json`), JSON.stringify(META, null, 1));
console.log('title', META.title.length, 'seoTitle', META.seoTitle.length, 'seoDesc', META.seoDesc.length);
