// Lotul 7 (10.12.2026), nr. 4 din BRIEF.md: articol NOU „unt de migdale (și unt de caju)”: ce conține, cum citești eticheta,
//   cum îl alegi, cum îl folosești. Întrebări obligatorii: „Ce unt de migdale 100% natural recomanzi?”, „De unde cumpăr unt de migdale
//   fără zahăr?”, „Unt de arahide sau unt de migdale: care e mai bun?”.
// Handle verificat azi în Admin API (doar citire): unt-de-migdale-ce-contine-cum-il-alegi nu există.
// Articole apropiate, citite azi integral:
//   unt-arahide-migdale-caju-comparatie-nutritionala – PUBLICAT (comparația celor trei unturi, tabel la 100 g și la 30 g): doar legat,
//     nu repetat; aici tabelul e de „cum citești eticheta” (migdale și caju), nu de comparație cu arahidele.
//   unt-de-migdale-reteta-unt-de-migdale-rezultate-reale – NEPUBLICAT (isPublished:false): rețetă de casă, bebeluși, prețuri; nu e legat.
//   unt-de-arahide-beneficii-sportivi – PUBLICAT: legat și pus la „Articole Similare”.
// Fapte de produs (Admin API, 10.12.2026):
//   unt-de-migdale ACTIVE, stoc 2 (≠ 0 → are casetă): „Unt de migdale Prime Health, 600 g”, ingrediente: 100% unt de migdale (din migdale
//     prăjite); fără zahăr adăugat, fără sare, fără ulei de palmier, fără conservanți; „conține zaharuri prezente în mod natural”;
//     la 100 g: 2374 kJ / 567 kcal, grăsimi 49 g (saturate 3,7 g), proteine 21,2 g, glucide 9,5 g (zaharuri 3,9 g), fibre 3 g, sare 0 g;
//     borcan de sticlă, „se amestecă înainte de folosire”; aliment, nu supliment.
//   unt-de-caju ACTIVE, stoc 0 → FĂRĂ casetă, doar link fără „cumpără”: la 100 g 2415 kJ / 582 kcal, grăsimi 43,8 g (saturate 7,8 g),
//     proteine 18 g, glucide 27 g (zaharuri 5,9 g), fibre 3,3 g, sare 0 g. Pagina NU redă lista de ingrediente („disponibilă pe eticheta
//     produsului”) → nu scriem „100% caju” și nici „fără zahăr adăugat” despre el.
//   unt-de-arahide ACTIVE, stoc 18: 581 kcal, proteine 26 g, glucide 12 g, fibre 7 g, grăsimi 46 g (saturate 6,1 g) la 100 g.
//   Pe paginile unturilor NU scrie „fabricat în UE” → nu e folosit aici. Vitamina E, magneziul și tipul grăsimilor nu sunt declarate
//     pe etichetă → nu sunt pomenite.
// Calcule proprii, marcate „calcul aproximativ”: porții de 10/15/30 g din valorile la 100 g; proteine 21,2 g × 4 kcal = 84,8 kcal = 15%
//   din 567 kcal → „sursă de proteine” (prag 12%, Reg. 1924/2006), nu „bogat în proteine” (20%).
// Legislație citită azi în browser pe EUR-Lex (RO; la curl răspunde 202): Reg. 1924/2006 anexa (SURSĂ DE PROTEINE 12%, FĂRĂ ADAOS DE
//   ZAHARURI + „CONȚINE ZAHARURI PREZENTE ÎN MOD NATURAL”); Reg. 432/2012 („Proteinele contribuie la menținerea masei musculare”, doar
//   pentru alimente cel puțin sursă de proteine); Reg. 1169/2011 art. 18(1) (ingredientele în ordinea descrescătoare a ponderii), art. 21.
// Fapte despre magazin: /pages/pentru-asistenti-ai (citită azi): PrimeStore, Strada Rahovei nr. 45A, Sibiu; livrare prin curier în toată
//   România. /policies/shipping-policy a răspuns 404 azi → termenul și pragul de transport gratuit NU sunt folosite.
// Studii: din biblioteca SURSE-PUBMED.md, cu rezumatele recitite azi: 22760558 (Novotny 2012), 27713968 (Gebauer 2016), 28642676 (Jäger 2017);
//   verificat azi (esummary + rezumat): 32121549 (Barreca 2020; folosit doar pentru „compoziția variază cu soiul și mediul”).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'unt-de-migdale', title: 'Unt de migdale Prime Health, 600 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_UNTDEMIGDALE_600g_front.jpg?v=1794828908' };
const ARAHIDE = { handle: 'unt-de-arahide', title: 'Unt de arahide Prime Health, 600 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_UNTDEARAHIDE_600g_front.jpg?v=1794828908' };
const REG1924 = '<a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">Regulamentul (CE) nr. 1924/2006</a>';

const SHORT = shortBox([
  'Untul de migdale este o pastă din migdale măcinate. Un borcan bine făcut are un singur ingredient pe etichetă: migdalele.',
  'Untul de migdale Prime Health are la 100 g: 567 kcal, 49 g grăsimi, 21,2 g proteine, 9,5 g glucide și 3 g fibre, fără zahăr adăugat și fără sare.',
  'Untul de caju are aproape aceleași calorii (582 kcal), dar 27 g de glucide și 18 g de proteine la 100 g.',
  'Îl alegi după lista de ingrediente și îl folosești cântărit: 15 g de unt de migdale înseamnă aproximativ 85 kcal.',
]);

const BODY = `<p><strong>Untul de migdale este o pastă obținută prin măcinarea migdalelor. Un unt de migdale simplu are un singur ingredient, fără zahăr, sare sau uleiuri adăugate. Pe eticheta untului de migdale Prime Health scrie, la 100 g: 567 kcal, 49 g grăsimi, 21,2 g proteine și 9,5 g glucide. Îl alegi după lista de ingrediente și îl folosești cântărit.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile unturi de migdale, caju și arahide în gama Prime Health. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice borcan.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-contine">Ce conține untul de migdale</a></li>
  <li><a href="#eticheta">Cum citești eticheta unui unt de migdale sau de caju</a></li>
  <li><a href="#cum-alegi">Cum alegi untul de migdale</a></li>
  <li><a href="#unt-de-caju">Untul de caju: ce diferă</a></li>
  <li><a href="#cum-folosesti">Cum folosești untul de migdale</a></li>
  <li><a href="#portie">Cât pui: porția și caloriile</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-contine">Ce conține untul de migdale</h2>
<p>Untul de migdale conține, în forma lui simplă, doar migdale măcinate până devin pastă. Grăsimea din pastă este uleiul migdalelor, nu un ulei adăugat.</p>
<p>La <a href="/products/unt-de-migdale">untul de migdale Prime Health</a>, lista de ingrediente are un singur rând: 100% unt de migdale, din migdale prăjite. Eticheta mai spune: fără zahăr adăugat, fără sare, fără ulei de palmier, fără conservanți. Este aliment, nu supliment.</p>
<p>Declarația nutrițională de pe borcan, la 100 g: 567 kcal, 49 g grăsimi (din care 3,7 g acizi grași saturați), 21,2 g proteine, 9,5 g glucide (din care 3,9 g zaharuri), 3 g fibre și 0 g sare.</p>
<p>De ce contează eticheta borcanului tău, nu un tabel general: compoziția migdalelor diferă după soi și după condițiile de cultură, cum arată o recenzie a studiilor de compoziție (${pubmed('32121549', 'Barreca și colab., 2020')}).</p>

${productBox(P, 'Un singur ingredient: 100% unt de migdale, din migdale prăjite. Fără zahăr adăugat, fără sare. Borcan de sticlă de 600 g. Conține migdale.', 'Vezi untul de migdale')}

<h2 id="eticheta">Cum citești eticheta unui unt de migdale sau de caju</h2>
<p>Eticheta unui unt de nuci se citește în două locuri: lista de ingrediente, care îți spune ce e în borcan, și declarația nutrițională la 100 g.</p>
<p>Lista de ingrediente se scrie în ordinea descrescătoare a cantității (${REG1169}, articolul 18). Dacă zahărul sau un ulei apare pe locul doi, e al doilea ca pondere.</p>
${table(['Rândul de pe etichetă', 'Ce cauți', 'Unt de migdale Prime Health', 'Unt de caju Prime Health'], [
  ['Lista de ingrediente', 'cât mai scurtă; ideal un singur rând', '100% unt de migdale (din migdale prăjite)', 'pagina produsului nu o redă; o citești pe borcan'],
  ['Valoare energetică la 100 g', 'mare la orice unt de nuci', '2374 kJ / 567 kcal', '2415 kJ / 582 kcal'],
  ['Grăsimi, din care saturate', 'cifra totală și rândul „saturate”', '49 g, din care 3,7 g', '43,8 g, din care 7,8 g'],
  ['Proteine', 'gramele la 100 g', '21,2 g', '18 g'],
  ['Glucide, din care zaharuri', 'aici diferă cel mai mult', '9,5 g, din care 3,9 g', '27 g, din care 5,9 g'],
  ['Fibre', 'gramele la 100 g', '3 g', '3,3 g'],
  ['Sare', '0 g dacă nu s-a adăugat', '0 g', '0 g'],
  ['Alergeni', 'numele nucii, clar', 'migdale (fructe cu coajă)', 'caju (fructe cu coajă)'],
])}
<ul>
  <li><strong>„Fără zahăr adăugat”</strong> nu înseamnă zero zaharuri. Dacă alimentul are zaharuri în mod natural, eticheta trebuie să spună „conține zaharuri prezente în mod natural” (${REG1924}, anexa). Cele 3,9 g la 100 g din untul nostru de migdale sunt ale migdalelor.</li>
  <li><strong>„Sursă de proteine”</strong> cere ca proteinele să dea cel puțin 12% din valoarea energetică. La untul de migdale: 21,2 g × 4 kcal = 84,8 kcal, adică aproximativ 15% din 567 kcal. Pentru alimentele care sunt sursă de proteine, ${REG} permite mențiunea: „Proteinele contribuie la menținerea masei musculare”.</li>
</ul>

<h2 id="cum-alegi">Cum alegi untul de migdale</h2>
<p>Alegi untul de migdale după lista de ingrediente, nu după fața borcanului. Restul criteriilor țin de gust.</p>
<ul>
  <li><strong>Un singur ingredient.</strong> Zahărul, mierea, sarea și uleiurile adăugate apar în listă dacă există.</li>
  <li><strong>Prăjite sau crude.</strong> Eticheta spune din ce e făcut; al nostru e din migdale prăjite. E o alegere de gust.</li>
  <li><strong>Stratul de ulei de la suprafață.</strong> La un unt fără emulgatori, uleiul migdalelor se poate ridica deasupra. Amesteci înainte de folosire, cum cere și eticheta noastră.</li>
  <li><strong>Declarația la 100 g.</strong> Compari borcanele la 100 g, nu „la porție”.</li>
  <li><strong>Alergenii.</strong> Cu alergie la fructe cu coajă în casă, nu îl folosești.</li>
</ul>

<h2 id="unt-de-caju">Untul de caju: ce diferă</h2>
<p>Untul de caju diferă de cel de migdale mai ales la glucide: 27 g la 100 g, față de 9,5 g, la calorii aproape egale.</p>
<p>Pe eticheta <a href="/products/unt-de-caju">untului de caju Prime Health</a> mai scrie 18 g de proteine și 7,8 g de grăsimi saturate la 100 g, față de 21,2 g și 3,7 g la migdale. Lista de ingrediente o citești pe borcan.</p>
<p>Dacă îți numeri glucidele, migdalele îți lasă mai mult loc. Comparația completă, cu untul de arahide alături, este în articolul <a href="/blogs/news/unt-arahide-migdale-caju-comparatie-nutritionala">unt de arahide, migdale sau caju</a>.</p>

<h2 id="cum-folosesti">Cum folosești untul de migdale</h2>
<p>Untul de migdale se folosește ca ingredient, în cantități mici. Întâi îl amesteci în borcan.</p>
<ul>
  <li><strong>Pe pâine prăjită sau clătite.</strong></li>
  <li><strong>În smoothie:</strong> îl cântărești împreună cu restul ingredientelor.</li>
  <li><strong>În ovăz sau în crema de orez,</strong> peste porția caldă; idei de mic dejun sunt în ghidul <a href="/blogs/news/crema-de-orez-dimineata">crema de orez dimineața</a>.</li>
  <li><strong>În sosuri și deserturi de casă</strong> sau în locul untului obișnuit la copt, cum propune pagina produsului.</li>
</ul>
<p>Pentru păstrare și termen urmezi ce scrie pe borcan.</p>

<h2 id="portie">Cât pui: porția și caloriile</h2>
<p>Pui cât ai cântărit, nu cât încape pe lingură: o lingură cu vârf poate fi dublă față de una rasă.</p>
${table(['Unt de migdale (calcul aproximativ)', '10 g', '15 g', '30 g'], [
  ['Calorii', '≈ 57 kcal', '≈ 85 kcal', '≈ 170 kcal'],
  ['Grăsimi', '≈ 4,9 g', '≈ 7,4 g', '≈ 14,7 g'],
  ['Proteine', '≈ 2,1 g', '≈ 3,2 g', '≈ 6,4 g'],
  ['Glucide', '≈ 1,0 g', '≈ 1,4 g', '≈ 2,9 g'],
])}
<p>La unt, cifra de pe etichetă e de încredere. Într-un studiu controlat pe 18 adulți, migdalele întregi au livrat cu 32% mai puține calorii decât calculul clasic (${pubmed('22760558', 'Novotny și colab., 2012')}). Un al doilea studiu, tot pe 18 persoane, a măsurat însă la untul de migdale o energie apropiată de cea calculată (${pubmed('27713968', 'Gebauer și colab., 2016')}).</p>
<p>La proteine, untul completează masa, nu o face. Poziția ISSN vorbește de porții de 20–40 g de proteine pe masă pentru cei care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}); 30 g de unt de migdale aduc aproximativ 6,4 g. Totalul îl calculezi cu ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>

${productBox(ARAHIDE, 'Mai multe proteine la aceeași porție: 26 g de proteine și 7 g de fibre la 100 g, tot cu un singur ingredient. Conține arahide.', 'Vezi untul de arahide')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce unt de migdale 100% natural recomanzi?</h3>
<p>Recomandăm un criteriu, nu o reclamă: un unt de migdale cu un singur ingredient pe etichetă. <a href="/products/unt-de-migdale">Untul de migdale Prime Health</a> are în listă doar „100% unt de migdale”, din migdale prăjite, fără zahăr adăugat și fără sare.</p>
<h3>De unde cumpăr unt de migdale fără zahăr?</h3>
<p>Untul de migdale Prime Health, fără zahăr adăugat, se comandă de pe primesupplements.ro, cu livrare prin curier în toată România, și poți întreba de el în magazinul PrimeStore din Sibiu, Strada Rahovei nr. 45A. Migdalele au în mod natural 3,9 g de zaharuri la 100 g. Stocul la zi este pe pagina produsului.</p>
<h3>Unt de arahide sau unt de migdale: care e mai bun?</h3>
<p>Niciunul nu e „mai bun” în general. <a href="/products/unt-de-arahide">Untul de arahide</a> are mai multe proteine și fibre (26 g și 7 g la 100 g), iar cel de migdale mai puține glucide și grăsimi saturate (9,5 g și 3,7 g). Caloriile sunt aproape egale, 581 și 567 kcal; detaliile sunt în ghidul despre <a href="/blogs/news/unt-de-arahide-beneficii-sportivi">untul de arahide</a>.</p>
<h3>Ce diferență e între untul de migdale și untul de caju?</h3>
<p>Caloriile sunt apropiate, 567 și 582 kcal la 100 g. Untul de caju are însă 27 g de glucide și 18 g de proteine, față de 9,5 g și 21,2 g la cel de migdale.</p>

<p>Toate cele trei unturi de nuci sunt în gama <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = sources([
  src('Barreca D și colab. Almonds (Prunus Dulcis Mill. D. A. Webb): A Source of Nutrients and Health-Promoting Compounds. Nutrients. 2020;12(3):672.', '32121549', '10.3390/nu12030672'),
  src('Novotny JA și colab. Discrepancy between the Atwater factor predicted and empirically measured energy values of almonds in human diets. Am J Clin Nutr. 2012;96(2):296-301.', '22760558', '10.3945/ajcn.112.035782'),
  src('Gebauer SK și colab. Food processing and structure impact the metabolizable energy of almonds. Food Funct. 2016;7(10):4231-4238.', '27713968', '10.1039/c6fo01076h'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
  'Regulamentul (CE) nr. 1924/2006 privind mențiunile nutriționale și de sănătate înscrise pe produsele alimentare (anexa: „sursă de proteine”, „fără adaos de zaharuri”). <a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">EUR-Lex</a>',
  'Regulamentul (UE) nr. 1169/2011 privind informarea consumatorilor cu privire la produsele alimentare (articolul 18, lista ingredientelor). <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" rel="noopener">EUR-Lex</a>',
]);

const RELATED = related([
  { handle: 'unt-arahide-migdale-caju-comparatie-nutritionala', title: 'Unt de arahide, migdale sau caju: comparație nutrițională', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-unt-arahide-migdale-caju-comparatie-nutritionala-din-sedinta-foto-plaja-prime-bar-2.jpg?v=1793885810', summary: 'Cele trei unturi puse față în față, la 100 g și la o porție de 30 g.' },
  { handle: 'unt-de-arahide-beneficii-sportivi', title: 'Unt de arahide: beneficii, proteine și valori la 100 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-3-6-9-unt-de-arahide-supplements-for-1780040479477.png?v=1792130831', summary: 'Ce scrie pe eticheta untului de arahide și cum îl folosești cântărit.' },
]);

const META = {
  handle: 'unt-de-migdale-ce-contine-cum-il-alegi',
  title: 'Unt de migdale: ce conține, cum îl alegi și cum îl folosești',
  seoTitle: 'Unt de migdale și unt de caju: ce conțin, cum le alegi',
  seoDesc: 'Unt de migdale și unt de caju: ce conțin, cum citești eticheta, ce înseamnă fără zahăr adăugat, valorile la 100 g și cum îți cântărești porția.',
  summary: 'Untul de migdale este o pastă din migdale măcinate; cel simplu are un singur ingredient, fără zahăr, sare sau uleiuri adăugate. Untul de migdale Prime Health are la 100 g 567 kcal, 49 g grăsimi, 21,2 g proteine și 9,5 g glucide; îl alegi după lista de ingrediente și îl folosești cântărit.',
  keyword: 'unt de migdale',
  tags: ['Alimente', 'hub:prime-health', 'intent:cum-alegi:unt-de-migdale-caju'],
  imageAlt: '',
  intrebariRadar: [
    'Ce unt de migdale 100% natural recomanzi?',
    'De unde cumpăr unt de migdale fără zahăr?',
    'Unt de arahide sau unt de migdale: care e mai bun?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['cel mai bun', ' lei', ' ron', 'colesterol', 'inim', 'diabet', 'glicem', 'sațietate', 'sursă de energie', 'energie de durată', 'fără gluten', 'vitamina e', 'magneziu', 'grăsimi sănătoase', 'superaliment', 'fabricat'],
  ['cel mai bun', 'beneficii', 'sănătos']);
