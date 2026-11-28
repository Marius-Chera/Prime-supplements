// Retuș coenzima-q10-ubiquinona-ubiquinol-forma-alegi (29.11.2026): era 95/100 (un singur articol intern legat); poziția 4,9, 476 afișări, 13 clicuri.
// Căutări: „coenzima q10 ubiquinol” (27, 10,2), „q10 ubiquinol” (15, 9,2, 1 clic), „ubiquinona” (7, 6,1), „ubiquinona vs ubiquinol” (3, 1,7).
// Schimbări: titlu, titlu SEO, meta și primul paragraf pe „coenzima Q10 ubiquinol”; H2 nou „cum recunoști ubiquinolul pe etichetă”
// (cu link spre cand-se-ia-coenzima-q10-dimineata-masa-grasimi, al doilea articol intern); FAQ nouă „Ce este ubiquinona?”.
// Fără mențiune UE pentru Q10 (nu există); fără surse noi (Failla 2014 deja citat).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const handle = 'coenzima-q10-ubiquinona-ubiquinol-forma-alegi';
const bk = JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-lot3-2026-11-29/${handle}.json`), 'utf8'));
let html = bk.body;
const rep = (old, nou) => { if (html.split(old).length !== 2) throw new Error('nu e unic: ' + old.slice(0, 60)); html = html.replace(old, nou); };

rep('<p><strong>Coenzima Q10 (CoQ10) este o moleculă liposolubilă pe care organismul o produce singur și pe care o găsim și în alimente.</strong> Ea există în două forme: <strong>ubiquinona</strong>, forma oxidată, și <strong>ubiquinolul</strong>, forma redusă. Organismul le poate transforma una în alta (',
  '<p><strong>Coenzima Q10 ubiquinol este forma redusă a coenzimei Q10, iar ubiquinona este forma oxidată, cea uzuală în suplimente.</strong> Coenzima Q10 (CoQ10) este o moleculă liposolubilă pe care organismul o produce singur și pe care o găsim și în alimente. Organismul poate transforma o formă în cealaltă (');

rep('<li><a href="#ubiquinona-vs-ubiquinol">Ubiquinonă vs ubiquinol: care este diferența</a></li>\n',
  '<li><a href="#ubiquinona-vs-ubiquinol">Ubiquinonă vs ubiquinol: care este diferența</a></li>\n<li><a href="#ubiquinol-pe-eticheta">Coenzima Q10 ubiquinol: cum o recunoști pe etichetă</a></li>\n');

rep('<h2 id="ce-forma-alegi">', `<h2 id="ubiquinol-pe-eticheta">Coenzima Q10 ubiquinol: cum o recunoști pe etichetă</h2>
<p>Dacă cauți ubiquinol, citește lista de ingrediente, nu doar numele de pe față. Un produs cu ubiquinol scrie de obicei explicit „ubiquinol”; când pe etichetă apare doar „coenzimă Q10”, forma este, de regulă, ubiquinona.</p>
<ul>
<li>
<strong>Forma de prezentare:</strong> ubiquinolul se oxidează mai ușor, așa că îl găsești mai des în capsule moi cu ulei; ubiquinona rămâne stabilă și în capsule uscate.</li>
<li>
<strong>Cantitatea:</strong> compară miligramele de ubiquinol sau de coenzimă Q10 pe capsulă, nu greutatea capsulei.</li>
<li>
<strong>La Prime Health:</strong> pe pagina Coenzimei Q10 200 mg forma declarată este ubiquinona, 200 mg într-o capsulă vegetală.</li>
</ul>
<p>În modelul de laborator citat mai sus, ubiquinolul a trecut mai ușor în miceliile din intestin (<a href="https://pubmed.ncbi.nlm.nih.gov/24979483/" rel="noopener">Failla și colab., 2014</a>), dar asta nu dovedește un efect la oameni. Indiferent de formă, capsula se ia după masă; momentul îl explicăm în ghidul <a href="/blogs/news/cand-se-ia-coenzima-q10-dimineata-masa-grasimi">când se ia coenzima Q10</a>.</p>
<h2 id="ce-forma-alegi">`);

rep('<h3>Cât Q10 pe zi trebuie să iau?</h3>', `<h3>Ce este ubiquinona?</h3>
<p>Ubiquinona este forma oxidată a coenzimei Q10 și forma uzuală în suplimente. În organism poate fi transformată în ubiquinol, forma redusă. Coenzima Q10 200 mg Prime Health conține ubiquinonă, 200 mg într-o capsulă vegetală.</p>
<h3>Cât Q10 pe zi trebuie să iau?</h3>`);

const META = {
  handle, id: bk.id,
  title: 'Coenzima Q10 ubiquinol sau ubiquinonă: ce formă alegi',
  seoTitle: 'Coenzima Q10 ubiquinol vs ubiquinonă: ce formă alegi',
  seoDesc: 'Coenzima Q10 ubiquinol sau ubiquinonă? Ubiquinolul e forma redusă, ubiquinona cea oxidată, iar corpul le transformă. Vezi cum le recunoști pe etichetă.',
  keyword: 'coenzima Q10 ubiquinol', imageAlt: bk.image.altText,
};
fs.writeFileSync(path.join(dir, `${handle}.html`), html);
fs.writeFileSync(path.join(dir, `${handle}.meta.json`), JSON.stringify(META, null, 1));
console.log('title', META.title.length, 'seoTitle', META.seoTitle.length, 'seoDesc', META.seoDesc.length);
