// Lot 4, rândul 2 din seo/CAUTARI-FARA-CONTINUT-2026-11-25.md (28.11.2026):
// ce-este-creatina devine pagina principală pentru „creatina ce este”, „la ce ajuta creatina”, „beneficii creatina”;
// celelalte două articole primesc doar o propoziție cu link spre ea.
// Pornește de la corpurile citite din API (backups/blog-lot4-2026-11-28/<handle>.inainte.html).
// Folosire: node build.mjs  (scrie ./<handle>.html și ./ce-este-creatina.meta.json)
import fs from 'node:fs';
const dir = new URL('./', import.meta.url);
const bk = h => fs.readFileSync(new URL(`../../../backups/blog-lot4-2026-11-28/${h}.inainte.html`, import.meta.url), 'utf8');
function rep(s, a, b) {
  const n = s.split(a).length - 1;
  if (n !== 1) throw new Error(`găsit de ${n} ori: ${a.slice(0, 80)}`);
  return s.replace(a, () => b);
}

// ---------- ce-este-creatina ----------
let c = bk('ce-este-creatina');
c = rep(c, '<li style="margin-bottom: 8px;">Mențiunea autorizată în UE: crește performanța fizică în eforturi succesive, scurte și intense, la 3 g pe zi.</li>',
  '<li style="margin-bottom: 8px;">La ce ajută creatina, conform mențiunii autorizate în UE: crește performanța fizică în eforturi succesive, scurte și intense, la 3 g pe zi.</li>');
c = rep(c, '<li><a href="#mentiunea-ue">Ce spune mențiunea autorizată în UE</a></li>',
  '<li><a href="#mentiunea-ue">La ce ajută creatina: beneficiile autorizate în UE</a></li>');
c = rep(c, '<li><a href="#cum-o-folosesti">Cum folosești creatina: doza de pe etichetă</a></li>',
  '<li><a href="#cum-o-folosesti">Cum se ia creatina: doza de pe etichetă</a></li>');
c = rep(c, '<h2 id="mentiunea-ue">Ce spune mențiunea autorizată în UE</h2>',
  '<h2 id="mentiunea-ue">La ce ajută creatina: beneficiile autorizate în UE</h2>');
c = rep(c, 'Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină (<a href="https://eur-lex.europa.eu/eli/reg/2012/432/oj" rel="noopener">Regulamentul (UE) nr. 432/2012</a>).</p>',
  'Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină, iar mențiunea se adresează adulților care fac exerciții fizice de mare intensitate (<a href="https://eur-lex.europa.eu/eli/reg/2012/432/oj" rel="noopener">Regulamentul (UE) nr. 432/2012</a>).</p>\n<p>Acesta este singurul beneficiu al creatinei pe care legislația UE îl permite pe un supliment alimentar. Când cauți „beneficii creatină” vei găsi și alte promisiuni, dar ele nu fac parte din mențiunea autorizată și nu le folosim.</p>');
c = rep(c, 'am detaliat în articolul <a href="/blogs/news/la-ce-ajuta-creatina-mentiunea-autorizata">la ce ajută creatina</a>.</p>',
  'am detaliat în articolul despre <a href="/blogs/news/la-ce-ajuta-creatina-mentiunea-autorizata">mențiunea autorizată a creatinei, explicată cuvânt cu cuvânt</a>.</p>');
c = rep(c, '<h2 id="cum-o-folosesti">Cum folosești creatina: doza de pe etichetă</h2>',
  '<h2 id="cum-o-folosesti">Cum se ia creatina: doza de pe etichetă</h2>');
c = rep(c, 'Doza zilnică de pe etichetele Prime este', 'Doza zilnică de pe etichetele Prime Supplements este');
c = rep(c, '<p>Etichetele Prime recomandă creatina', '<p>Etichetele Prime Supplements recomandă creatina');
c = rep(c, '<h2 id="intrebari-frecvente">Întrebări frecvente</h2>\n',
  '<h2 id="intrebari-frecvente">Întrebări frecvente</h2>\n' +
  '<h3>La ce ajută creatina?</h3>\n' +
  '<p>Conform mențiunii autorizate în UE, creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate. Efectul benefic se obține la un consum zilnic de 3 g, la adulții care fac exerciții de mare intensitate, de exemplu seturi repetate la sală sau sprinturi.</p>\n' +
  '<h3>Care sunt beneficiile creatinei?</h3>\n' +
  '<p>Legislația UE autorizează pentru creatină un singur beneficiu: creșterea performanței fizice în eforturi succesive, scurte și intense, la 3 g pe zi, pentru adulții care fac exerciții de mare intensitate. Alte efecte nu sunt acoperite de mențiune, de aceea nu le promitem.</p>\n');
// sursa (Antonio și colab., 2021, deja citată în secțiune) pusă și pe punctele care vorbesc despre studii
const ant = ' (<a href="https://pubmed.ncbi.nlm.nih.gov/33557850/" rel="noopener">Antonio și colab., 2021</a>)';
c = rep(c, 'au fost analizate într-o recenzie din 2021 – rezumatul e mai jos.', 'au fost analizate într-o recenzie din 2021' + ant + ' – rezumatul e mai jos.');
c = rep(c, 'nu au arătat o retenție de apă care să persiste.', 'nu au arătat o retenție de apă care să persiste' + ant + '.');
c = rep(c, 'nu au găsit afectarea funcției renale la dozele recomandate.', 'nu au găsit afectarea funcției renale la dozele recomandate' + ant + '.');
c = rep(c, 'datele actuale nu susțin această legătură.', 'datele actuale nu susțin această legătură' + ant + '.');
c = rep(c, 'Nu; femeile au fost incluse în multe studii.', 'Nu; femeile au fost incluse în multe studii' + ant + '.');
fs.writeFileSync(new URL('ce-este-creatina.html', dir), c);
fs.writeFileSync(new URL('ce-este-creatina.meta.json', dir), JSON.stringify({
  handle: 'ce-este-creatina',
  id: 'gid://shopify/Article/1023897895287',
  title: 'Ce este creatina: la ce ajută, beneficii, doză și mituri',
  seoTitle: 'Ce este creatina: la ce ajută, beneficii și doză',
  seoDesc: 'Ce este creatina, la ce ajută conform mențiunii autorizate în UE (3 g pe zi), care sunt beneficiile ei, cum se ia corect și ce spun studiile despre mituri.',
  keyword: 'ce este creatina',
  imageAlt: 'Ce este creatina: tubul Prime Creatine made of Creapure® pe podeaua unei săli de forță, lângă o haltera, un shaker negru și o măsură cu pudră albă',
}, null, 1));

// ---------- link spre ghidul principal ----------
const link = ' Ghidul complet, cu ce este creatina, beneficii și doză: <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.';
let l = bk('la-ce-ajuta-creatina-mentiunea-autorizata');
l = rep(l, 'și ce nu poți deduce din ea.</p>', 'și ce nu poți deduce din ea.' + link + '</p>');
fs.writeFileSync(new URL('la-ce-ajuta-creatina-mentiunea-autorizata.html', dir), l);
let k = bk('creatina-sau-creatinina-diferenta');
k = rep(k, 'iar numele asemănător produce multe confuzii.</p>', 'iar numele asemănător produce multe confuzii.' + link + '</p>');
fs.writeFileSync(new URL('creatina-sau-creatinina-diferenta.html', dir), k);
const m = JSON.parse(fs.readFileSync(new URL('ce-este-creatina.meta.json', dir)));
console.log({ title: m.title.length, seoTitle: m.seoTitle.length, seoDesc: m.seoDesc.length });
