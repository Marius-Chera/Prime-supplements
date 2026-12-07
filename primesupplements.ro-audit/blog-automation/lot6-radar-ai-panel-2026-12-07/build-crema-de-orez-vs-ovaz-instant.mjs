// Lotul 6 (7.12.2026), C2 din seo/RADAR-AI-PANEL-ACOPERIRE-2026-12-07.md §4: RESCRIERE de la zero pe handle-ul EXISTENT
// crema-de-orez-vs-ovaz-instant (ciornă ascunsă din 13.10.2026, gid://shopify/Article/1025257177463, niciodată publicată, fără imagine).
// Întrebarea din panel: „Cremă de orez sau ovăz înainte de antrenament?”.
// De ce era ciornă: una dintre cele 12 „Suggested new articles” din applied/blog-consolidation-summary.md (rândurile 55 și 79), create
//   ca ciorne pe 13.10; publicarea a rămas la decizia D27 din SETARI-VANZARI-2026-10-16.md (rândul 666, „lotul 1”). Nu există decizie a
//   proprietarului împotriva temei și niciun redirect de la acest URL (404 simplu, 7.12).
// Ce s-a scos din ciorna veche: citările „(Sursa [n])”, valorile la 100 g care nu mai sunt pe pagina produsului (78,1 g glucide, 1,5 g
//   fibre, 8,0 g proteine, 353 kcal), calculele cu beta-glucani și mențiunile lor (eticheta Instant Oat Cream nu declară beta-glucanul),
//   arsenicul din orez și studiul canadian despre gluten (în afara întrebării), „fără gluten”, lipsa produsului nostru de ovăz.
// Anti-dublare: prepararea e în cum-se-prepara-crema-de-orez; alegerea cremei în cum-alegi-crema-de-orez; când și cât înainte de sală în
//   crema-orez-inainte-antrenament-cand-cat-mananci; ce este ovăzul instant, eticheta lui, beta-glucanul și „instant vs fulgi” în
//   ovaz-instant-ce-este-cum-se-prepara; ce-mananci-inainte-si-dupa-antrenament (lot 5, încă nepublicat, 404 azi → nelegat) are doar o
//   întrebare în FAQ. Aici: DOAR comparația orez vs ovăz înainte de antrenament (timp, fibre, indice glicemic, preparare, alergeni).
// Fapte de produs (Admin API, doar citire, 7.12.2026, toate ACTIVE):
//   crema-de-orez-fara-aroma: făină de orez pregelatinizată 100%; 45 g (1 măsură) cu 150–200 ml apă sau lapte rece, fără fierbere;
//     per 45 g: 158,8 kcal, 35,1 g glucide (0,3 g zaharuri), 0,7 g fibre, 3,6 g proteine, 0,3 g grăsimi; fără arome și îndulcitori;
//     poate conține urme de lapte, ou, soia, grâu, pește; 22 de porții/kg; aliment.
//   crema-de-orez-tort-de-ciocolata (din build-ul lot 5, verificat 7.12): per 45 g 155,8 kcal, 32,6 g glucide, 1,4 g fibre, 4,2 g
//     proteine, 0,65 g grăsimi.
//   instant-oat-cream-800g-25-serv „Instant Oat Cream – cremă de ovăz, 800 g”: făină de ovăz, cacao cu conținut redus de grăsime, arome,
//     îndulcitori (sucraloză, acesulfam-K); apă fierbinte sau lapte, 1–3 minute; arome ciocolată și biscuiți; aliment.
//     Pagina NU are tabel nutrițional („Valorile nutriționale sunt disponibile pe eticheta produsului”) și nu declară mărimea porției →
//     nicio cifră pentru ovăz în articol. „Conține ovăz (cereală cu gluten)”: din articolul publicat ovaz-instant-ce-este-cum-se-prepara.
// Mențiuni de sănătate: niciuna folosită (carbohidrații și beta-glucanii au condiții pe care nu le putem verifica pe aceste produse).
// Studii verificate azi, 7.12.2026: 18835944 (Atkinson 2008; efetch rezumat + text integral PMC2584181 pentru: terci din fulgi de ovăz
//   55 ± 2, terci din ovăz instant 79 ± 3, terci de orez 78 ± 9; variația la ovăz pusă pe seama procesării și a gelatinizării),
//   33296453 (Musa-Veloso 2021; rezumat: 10 publicații; fulgii subțiri/rapizi/instant ≤0,6 mm fără efect față de cereale rafinate;
//   autori afiliați unui producător de ovăz), 24791919 (de Oliveira 2014; rezumat + PMC4008808: fibrele, grăsimile, proteinele și
//   fructoza asociate cu risc mai mare de simptome; „evită alimentele bogate în fibre în ziua sau zilele dinaintea competiției”,
//   „bazat pe cercetări limitate”), 28919842 (Kerksick 2017; PMC5596471: sub 4 ore de recuperare → 1,2 g/kg/h, surse cu indice
//   glicemic peste 70; verificat și în lot 5).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-fara-aroma', title: 'Cremă de orez Prime Creamy Rice – fără aromă, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/3_7135988a-8c3d-41e7-893e-64e6da544bab.jpg?v=1794828955' };
const OAT = { handle: 'instant-oat-cream-800g-25-serv', title: 'Instant Oat Cream – cremă de ovăz, 800 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_INSTANTOATS_CookieCream_800g_front.jpg?v=1794828956' };

const SHORT = shortBox([
  'Sub o oră până la antrenament: cremă de orez, pentru că are foarte puține fibre și grăsimi și se face cu lichid rece.',
  'Cu 2–3 ore înainte: merg amândouă; ovăzul are de regulă mai multe fibre și ține mai mult de foame.',
  'Ovăzul instant nu e o variantă „lentă”: în tabelele internaționale, terciul din ovăz instant are indice glicemic 79, cel de orez 78.',
  'Decizia o iau timpul, stomacul tău și locul unde o prepari, nu indicele glicemic.',
]);

const BODY = `<p><strong>Înainte de antrenament alegi crema de orez dacă ai sub o oră până la sală sau un stomac sensibil: are foarte puține fibre și grăsimi și se prepară cu lichid rece. Ovăzul instant se potrivește cu 2–3 ore înainte sau la micul dejun. Ca indice glicemic, cele două sunt foarte apropiate, deci nu el decide.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde și cremă de orez, și cremă de ovăz instant. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Cremă de orez sau ovăz înainte de antrenament: răspunsul scurt</a></li>
  <li><a href="#diferente">Cremă de orez vs ovăz instant: diferențele pe etichetă</a></li>
  <li><a href="#timp">Cât timp ai până la antrenament</a></li>
  <li><a href="#indice-glicemic">Indicele glicemic: mai apropiate decât crezi</a></li>
  <li><a href="#fibre">Fibrele și stomacul la efort</a></li>
  <li><a href="#preparare">Unde o prepari: rece sau fierbinte</a></li>
  <li><a href="#cum-alegi">Cum alegi, pe situații</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Cremă de orez sau ovăz înainte de antrenament: răspunsul scurt</h2>
<p>Cu cât ești mai aproape de antrenament, cu atât crema de orez e alegerea mai sigură; cu cât ai mai mult timp, cu atât ovăzul devine la fel de bun. Amândouă sunt cereale măcinate fin, cu mulți carbohidrați, deci diferența nu e una de „bun” și „rău”.</p>

${productBox(RICE, 'Un singur ingredient: făină de orez pregelatinizată. 45 g (1 măsură) cu 150–200 ml de apă sau lapte rece, fără fierbere. O porție are 35,1 g de glucide și 0,7 g de fibre.', 'Vezi crema de orez')}

<h2 id="diferente">Cremă de orez vs ovăz instant: diferențele pe etichetă</h2>
<p>Pe etichetă, crema de orez fără aromă are un singur ingredient, iar crema de ovăz instant are patru. Iată ce scrie azi pe paginile celor două produse ale noastre.</p>
${table(['Ce compari', 'Prime Creamy Rice, fără aromă', 'Instant Oat Cream'], [
  ['Ingrediente', 'făină de orez pregelatinizată (100%)', 'făină de ovăz, cacao cu conținut redus de grăsime, arome, îndulcitori (sucraloză, acesulfam-K)'],
  ['Preparare', '45 g cu 150–200 ml de apă sau lapte rece, fără fierbere', 'apă fierbinte sau lapte, 1–3 minute de hidratare'],
  ['Glucide pe porție', '35,1 g la 45 g (0,3 g zaharuri)', 'vezi tabelul de pe tub'],
  ['Fibre pe porție', '0,7 g la 45 g', 'vezi tabelul de pe tub'],
  ['Grăsimi pe porție', '0,3 g la 45 g', 'vezi tabelul de pe tub'],
  ['Gust', 'neutru, fără arome și fără îndulcitori', 'ciocolată sau biscuiți'],
  ['Alergeni', 'poate conține urme de lapte, ou, soia, grâu, pește', 'conține ovăz, cereală cu gluten'],
])}
<p>Pagina produsului nostru de ovăz nu afișează tabelul nutrițional; valorile sunt tipărite pe tub. De aceea nu punem aici cifre pentru ovăz: le citești de pe etichetă și le compari cu rândurile de mai sus. Aromele de cremă de orez au valori puțin diferite; de exemplu, <a href="/products/crema-de-orez-tort-de-ciocolata">tort de ciocolată</a> are 32,6 g de glucide și 1,4 g de fibre la 45 g.</p>

<h2 id="timp">Cât timp ai până la antrenament</h2>
<p>Timpul rămas până la antrenament este primul criteriu: sub o oră alegi crema de orez, peste două ore merge oricare. Regula de mai jos vine din practica noastră cu sportivii, nu dintr-un studiu care să fi comparat direct cele două produse.</p>
${table(['Timp până la antrenament', 'Ce alegem de obicei', 'De ce'], [
  ['30–45 de minute', 'cremă de orez, 1 porție, mai fluidă (200 ml)', 'puține fibre și grăsimi, volum mic'],
  ['1–2 ore', 'cremă de orez, 1–2 porții, eventual cu proteină', 'încă aproape de efort'],
  ['2–3 ore', 'cremă de orez sau ovăz instant', 'stomacul are timp'],
  ['Mic dejun, antrenament seara', 'ovăz instant sau fulgi de ovăz', 'fibrele nu mai deranjează'],
])}
<p>Câtă cremă de orez mănânci după greutatea ta și cu cât timp înainte am calculat în ghidul <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">crema de orez înainte de antrenament</a>.</p>

<h2 id="indice-glicemic">Indicele glicemic: mai apropiate decât crezi</h2>
<p>Ovăzul instant și preparatele din orez au un indice glicemic aproape egal, deci ideea „orez rapid, ovăz lent” nu se aplică ovăzului instant. Tabelele internaționale dau 79 pentru terciul din ovăz instant și 78 pentru terciul de orez, față de 55 pentru terciul din fulgi de ovăz clasici (${pubmed('18835944', 'Atkinson și colab., 2008')}).</p>
<p>Două limite. Crema de orez instant nu apare în aceste tabele; terciul de orez e doar cea mai apropiată referință. Iar valorile sunt măsurate pe alimentul singur, nu pe un bol cu proteină sau cu lapte.</p>
<p>O meta-analiză pe 10 publicații a ajuns la aceeași idee: față de cerealele rafinate, boabele întregi și fulgii groși de ovăz au redus creșterea glicemiei după masă, dar fulgii subțiri, rapizi sau instant nu au avut niciun efect (${pubmed('33296453', 'Musa-Veloso și colab., 2021')}). De notat: o parte dintre autori lucrează pentru un producător de ovăz.</p>
<p>Contează indicele glicemic înainte de sală? Mai puțin decât se crede. Poziția Societății Internaționale de Nutriție Sportivă recomandă surse cu indice glicemic ridicat, peste 70, doar într-un caz precis: când ai mai puțin de 4 ore de recuperare între două eforturi (${pubmed('28919842', 'Kerksick și colab., 2017')}). Pentru o oră de sală pe zi, alegi după stomac și după program.</p>

<h2 id="fibre">Fibrele și stomacul la efort</h2>
<p>Fibrele sunt motivul real pentru care crema de orez se potrivește mai aproape de antrenament. O analiză despre problemele digestive la sportivi notează că fibrele, grăsimile, proteinele și fructoza au fost asociate cu un risc mai mare de simptome gastrointestinale la efort (${pubmed('24791919', 'de Oliveira și colab., 2014')}).</p>
<p>Aceiași autori recomandă evitarea alimentelor bogate în fibre în ziua competiției și precizează că sfaturile se bazează pe cercetări limitate, făcute mai ales pe sportivi de anduranță. Tot ei scriu că, în perioadele de antrenament, o dietă cu suficiente fibre ajută la un tranzit regulat. Deci fibrele ovăzului nu sunt o problemă; doar momentul lor contează.</p>
<p>Crema de orez fără aromă are 0,7 g de fibre și 0,3 g de grăsimi la porția de 45 g. Ovăzul are de regulă mai multe fibre decât orezul alb; cât anume are produsul tău vezi pe etichetă.</p>

<h2 id="preparare">Unde o prepari: rece sau fierbinte</h2>
<p>Crema de orez se face cu lichid rece, în shaker, iar crema de ovăz instant are nevoie de apă fierbinte sau lapte și de 1–3 minute. La vestiar sau în mașină, asta decide de multe ori mai mult decât orice tabel.</p>
<ul>
  <li><strong>La sală sau pe drum:</strong> <a href="/products/crema-de-orez-fara-aroma">crema de orez</a>, 45 g cu 150–200 ml de apă rece, agitată în shaker.</li>
  <li><strong>Acasă sau la birou, cu fierbător:</strong> oricare; <a href="/products/instant-oat-cream-800g-25-serv">Instant Oat Cream</a> e gata în 1–3 minute.</li>
  <li><strong>Vrei să controlezi gustul:</strong> crema de orez fără aromă nu are îndulcitori; Instant Oat Cream vine deja aromată, cu sucraloză și acesulfam-K.</li>
</ul>
<p>Pașii și proporțiile sunt în ghidurile <a href="/blogs/news/cum-se-prepara-crema-de-orez">cum se prepară crema de orez</a> și <a href="/blogs/news/ovaz-instant-ce-este-cum-se-prepara">ovăz instant: ce este și cum îl prepari</a>. Toate aromele sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>

<h2 id="cum-alegi">Cum alegi, pe situații</h2>
<p>Alegi după situație, iar multe persoane le folosesc pe amândouă: ovăz dimineața, cremă de orez înainte de sală.</p>
${table(['Situația ta', 'Ce alegi', 'De ce'], [
  ['Te antrenezi dimineața devreme, pe fugă', 'cremă de orez', 'gata în shaker, cu apă rece'],
  ['Ți se face greață la încălzire', 'cremă de orez, porție mai mică și mai fluidă', 'mai puține fibre și grăsimi'],
  ['Eviți glutenul', 'niciuna fără să citești eticheta', 'ovăzul e cereală cu gluten; crema de orez poate conține urme de grâu'],
  ['Eviți îndulcitorii', 'cremă de orez fără aromă', 'un singur ingredient'],
])}
<p>Dacă ai diabet sau urmezi o dietă prescrisă, discută cu medicul înainte să îți planifici carbohidrații din jurul antrenamentului.</p>

${productBox(OAT, 'Cremă de ovăz instant din făină de ovăz, cu cacao și îndulcitori. Se prepară cu apă fierbinte sau lapte, în 1–3 minute. Arome: ciocolată și biscuiți.', 'Vezi Instant Oat Cream')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Cremă de orez sau ovăz înainte de antrenament?</h3>
<p>Cremă de orez dacă ai sub o oră până la antrenament sau un stomac sensibil: are 0,7 g de fibre și 0,3 g de grăsimi la 45 g (fără aromă) și se face cu apă rece. Ovăzul instant merge la fel de bine cu 2–3 ore înainte.</p>
<h3>Ovăzul instant are indice glicemic mai mic decât crema de orez?</h3>
<p>Nu neapărat. În tabelele internaționale, terciul din ovăz instant are 79, iar terciul de orez 78; doar fulgii de ovăz clasici au 55 (${pubmed('18835944', 'Atkinson și colab., 2008')}). Crema de orez instant nu a fost măsurată separat în aceste tabele.</p>
<h3>Pot amesteca crema de orez cu ovăz instant?</h3>
<p>Da. Ovăzul instant cere lichid fierbinte, iar crema de orez se leagă și la rece. Înainte de antrenament păstrează partea de ovăz mică dacă ai stomacul sensibil.</p>
<h3>Crema de orez sau ovăzul instant conțin gluten?</h3>
<p>Ovăzul este o cereală cu gluten, iar Instant Oat Cream nu e etichetat „fără gluten”. Crema de orez Prime Creamy Rice are ca ingredient făina de orez, dar eticheta avertizează că poate conține urme de grâu.</p>`;

const SOURCES = sources([
  src('Atkinson FS, Foster-Powell K, Brand-Miller JC. International tables of glycemic index and glycemic load values: 2008. Diabetes Care. 2008;31(12):2281-3.', '18835944', '10.2337/dc08-1239'),
  src('Musa-Veloso K și colab. A Systematic Review and Meta-Analysis of Randomized Controlled Trials on the Effects of Oats and Oat Processing on Postprandial Blood Glucose and Insulin Responses. J Nutr. 2021;151(2):341-351.', '33296453', '10.1093/jn/nxaa349'),
  src('de Oliveira EP, Burini RC, Jeukendrup A. Gastrointestinal complaints during exercise: prevalence, etiology, and nutritional recommendations. Sports Med. 2014;44 Suppl 1:S79-85.', '24791919', '10.1007/s40279-014-0153-2'),
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
]);

const RELATED = related([
  { handle: 'crema-orez-inainte-antrenament-cand-cat-mananci', title: 'Crema de orez înainte de antrenament: când și cât mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-crema-orez-inainte-antrenament-cand-cat-mananci.jpg?v=1792059886', summary: 'Cu cât timp înainte și câte porții.' },
  { handle: 'ovaz-instant-ce-este-cum-se-prepara', title: 'Ovăz instant: ce este, cum îl prepari și ce scrie pe etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-secrete-nutritie-crema-ovaz-energie-2026-1776024877727_0eb4fdc1-2ef3-4818-aae4-f6e4069f8bd2.png?v=1795908256', summary: 'Ce este crema de ovăz și cum o prepari în 1–3 minute.' },
]);

const META = {
  handle: 'crema-de-orez-vs-ovaz-instant',
  title: 'Cremă de orez sau ovăz înainte de antrenament: ce alegi',
  seoTitle: 'Cremă de orez sau ovăz înainte de antrenament?',
  seoDesc: 'Cremă de orez sau ovăz înainte de antrenament: diferențele de fibre, indice glicemic și preparare și ce alegi după timpul rămas până la sală.',
  summary: 'Înainte de antrenament alegi crema de orez dacă ai sub o oră până la sală sau un stomac sensibil, pentru că are foarte puține fibre și grăsimi și se prepară cu lichid rece; ovăzul instant se potrivește cu 2–3 ore înainte sau la micul dejun. Indicele glicemic al celor două este aproape egal.',
  keyword: 'cremă de orez sau ovăz înainte de antrenament',
  tags: ['Cremă de orez', 'hub:crema-de-orez', 'intent:comparatie:crema-de-orez-vs-ovaz-instant'],
  imageAlt: '',
  intrebariRadar: ['Cremă de orez sau ovăz înainte de antrenament?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['fără gluten.', 'cel mai bun', 'colesterol', 'arsenic', 'sațietate', 'rezultate maxime'], ['energie', 'refacere', 'mușchi']);
