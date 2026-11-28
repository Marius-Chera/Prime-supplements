// Rescrierea articolului cum-se-ia-arzatorul-de-grasimi (29.11.2026), aprobată de Marius („Da, primele 5”).
// Problema: încadrare de supliment de slăbit (termogeneză, „arzător”, L-carnitină care „arde”), contrar regulilor UE de mențiuni.
// Unghi nou: cum se ia un supliment cu cafeină și sinefrină (Thermo Core): porția de pe etichetă, ora, durata, pauzele,
// cine nu îl ia, cafeina din alte surse. Fără nicio promisiune de efect asupra greutății.
// Fapte de produs: produsul thermo-core-120-caps (descriere + metafield-uri custom.ingrediente / detalii_produs), citite pe 29.11.
// Studii verificate cu esummary + efetch pe 29.11: 33388079, 22991491, 24235903, 28438661; EFSA 2015 verificat prin Crossref (doi).
// Handle-ul, data și imaginea rămân; se schimbă doar textul alternativ al imaginii (cel vechi promitea un efect).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'thermo-core-120-caps', title: 'Thermo Core – 120 capsule cu L-carnitină și ceai verde', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_THERMOCORE_fatburner_120caps_front.jpg?v=1794828861' };
const EUR_CEAI = '<a href="https://eur-lex.europa.eu/eli/reg/2022/2340/oj" rel="noopener">Regulamentului (UE) 2022/2340</a>';
const EFSA = '<a href="https://doi.org/10.2903/j.efsa.2015.4102" rel="noopener">EFSA, 2015</a>';

const META = {
  handle: 'cum-se-ia-arzatorul-de-grasimi',
  id: 'gid://shopify/Article/1024041845111',
  title: 'Supliment cu cafeină și sinefrină: doză, moment și durată',
  seoTitle: 'Supliment cu cafeină și sinefrină: doză, moment și durată',
  seoDesc: 'Supliment cu cafeină și sinefrină: câte capsule iei, la ce oră, cât timp, când faci pauză, cine nu îl ia și ce cafeină mai ai în zi. Ghid Thermo Core.',
  summary: 'Un supliment cu cafeină și sinefrină se ia în porția de pe etichetă (la Thermo Core, 3 capsule cu 49 mg cafeină și 45 mg sinefrină), după masă, nu pe stomacul gol, de preferat dimineața sau la prânz și fără alte surse de cafeină în aceeași zi.',
  keyword: 'supliment cu cafeină și sinefrină',
  imageAlt: 'Flacon de capsule Thermo Core pe o masă albă, în lumina ferestrei, lângă o carte',
};

const SHORT = [
  'O porție de Thermo Core înseamnă 3 capsule, cu 49 mg de cafeină și 45 mg de sinefrină; câte porții pe zi citești pe eticheta flaconului.',
  'Se ia după ce ai mâncat, nu pe stomacul gol, de preferat dimineața sau la prânz, cu cel puțin 6 ore înainte de culcare.',
  'Eticheta cere să nu îl combini cu cafea, băuturi energizante, alte produse cu ceai verde sau alte suplimente cu cafeină ori sinefrină.',
  'Nu este pentru persoane sub 18 ani, în sarcină, în alăptare sau pentru cei sensibili la stimulente; cu tensiune mare sau tratament, întâi medicul.',
];

const BODY = `<p><strong>Un supliment cu cafeină și sinefrină se ia în porția de pe etichetă, după masă, dimineața sau la prânz, fără alte surse de cafeină în aceeași zi.</strong> La Thermo Core, o porție este de 3 capsule și aduce 49 mg de cafeină și 45 mg de sinefrină. Câte porții pe zi iei scrie pe flacon, iar doza zilnică nu se depășește.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este un supliment cu cafeină și sinefrină</a></li>
  <li><a href="#doza">Doza: cât iei dintr-o dată și pe zi</a></li>
  <li><a href="#moment">La ce oră se ia</a></li>
  <li><a href="#durata">Cât timp îl iei și când faci pauză</a></li>
  <li><a href="#alte-surse">Cafeina din alte surse și combinațiile de evitat</a></li>
  <li><a href="#cine-nu">Cine nu îl ia</a></li>
  <li><a href="#cum-folosesti">Cum folosești Thermo Core, pas cu pas</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este un supliment cu cafeină și sinefrină</h2>
<p>Un supliment cu cafeină și sinefrină este un supliment alimentar care conține două substanțe cu efect stimulant, declarate cu cantitatea exactă pe porție. Cafeina este cea din cafea și ceai. Sinefrina este principalul alcaloid din fructul de portocal amar (<em>Citrus aurantium</em>).</p>
<p>La <a href="/products/thermo-core-120-caps">Thermo Core</a>, toată cafeina vine din extractul de ceai verde, standardizat la 8% cafeină, iar sinefrina este trecută pe etichetă ca ingredient separat. Tabelul redă valorile de pe etichetă pentru o porție.</p>
${table(['Ingredient (per porție de 3 capsule)', 'Cantitate', 'Mențiune de sănătate în UE'], [
  ['L-carnitină', '1125 mg', 'nu există mențiune autorizată'],
  ['Extract din frunze de ceai verde', '618 mg (309 mg polifenoli, 185 mg catechine, 49 mg cafeină)', 'nu există mențiune autorizată'],
  ['Sinefrină', '45 mg', 'nu există mențiune autorizată'],
  ['Bioflavonoide din citrice (<em>Citrus aurantium</em>)', '225 mg', 'nu există mențiune autorizată'],
  ['Extract din fructe de zmeură', '300 mg', 'nu există mențiune autorizată'],
  ['Extract din fructe de piper negru', '11,3 mg (10,7 mg piperină)', 'nu există mențiune autorizată'],
  ['Crom (din picolinat de crom)', '50 µg (125% VNR)', 'da, vezi mai jos'],
])}
<p>Singurul ingredient cu mențiune autorizată este cromul: cromul contribuie la menținerea unui nivel normal al glucozei în sânge (${REG}). Condiția de minimum 15% din VNR este îndeplinită, pentru că o porție aduce 125%. Am explicat separat <a href="/blogs/news/cromul-glicemia-spune-mentiunea-aprobata-ue">ce spune mențiunea aprobată în UE pentru crom și glicemie</a>. Pentru cafeină, sinefrină, L-carnitină și extractele din plante nu există mențiuni autorizate, deci nu promitem niciun efect.</p>

<h2 id="doza">Doza: cât iei dintr-o dată și pe zi</h2>
<p>Doza se ia de pe eticheta flaconului: o porție de Thermo Core înseamnă 3 capsule, iar numărul de porții pe zi este cel scris pe etichetă. Nu depăși doza zilnică recomandată și nu recupera a doua zi o porție uitată.</p>
<p>Flaconul are 120 de capsule, adică 40 de porții. La o porție pe zi, un flacon ține aproximativ 40 de zile (calcul aproximativ). La sportivii cu care lucrăm recomandăm ca prima zi de folosire să fie o zi fără alte stimulente, ca să vezi cum reacționezi. Poți începe cu mai puțin decât o porție; mai mult decât scrie pe etichetă, niciodată.</p>
<p>Ca reper pentru toată ziua, Autoritatea Europeană pentru Siguranța Alimentară consideră că până la 400 mg de cafeină pe zi și până la 200 mg într-o singură doză nu ridică probleme de siguranță la adulții sănătoși (${EFSA}). O recenzie sistematică a datelor publicate între 2001 și 2015 a ajuns la aceeași concluzie pentru 400 mg pe zi la adulții sănătoși (${pubmed('28438661', 'Wikoff și colab., 2017')}). Pragurile nu se aplică celor sensibili, sub 18 ani sau în sarcină.</p>

${productBox(P, 'Capsule cu L-carnitină, extract de ceai verde, sinefrină și crom; o porție de 3 capsule are 49 mg de cafeină și 45 mg de sinefrină. Flacon cu 120 de capsule, 40 de porții.', 'Vezi produsul')}

<h2 id="moment">La ce oră se ia</h2>
<p>Un supliment cu cafeină și sinefrină se ia de preferat dimineața sau la prânz, după o masă, și nu mai târziu de 6 ore înainte de culcare. Extractul de ceai verde nu se ia pe stomacul gol.</p>
<p>Într-un studiu controlat, 400 mg de cafeină luate chiar la culcare, cu 3 ore sau cu 6 ore înainte au tulburat toate odihna de noapte față de placebo; autorii recomandă o pauză de cel puțin 6 ore între cafeină și culcare (${pubmed('24235903', 'Drake și colab., 2013')}). Doza din studiu e mult mai mare decât o porție, dar regula celor 6 ore rămâne un reper bun.</p>
<p>Pentru zilele de antrenament: în studiile pe sportivi, cafeina a fost luată cel mai des cu 60 de minute înainte de efort (${pubmed('33388079', 'Guest și colab., 2021')}). Dacă te antrenezi seara târziu, ia porția la prânz.</p>

<h2 id="durata">Cât timp îl iei și când faci pauză</h2>
<p>Eticheta nu impune un număr de săptămâni, dar un supliment cu stimulente nu se ia la nesfârșit fără pauză. Recomandarea noastră practică: folosește-l în perioade de câteva săptămâni, cu zile libere în fiecare săptămână și cu o pauză de cel puțin 2 săptămâni între perioade.</p>
<p>Studiile pe sinefrină au durat cel mult 12 săptămâni: o recenzie a peste 20 de studii, pe aproximativ 360 de persoane care au luat 10–53 mg de sinefrină pe zi, adesea cu cafeină, nu a găsit creșteri importante ale pulsului sau ale tensiunii, dar autorii cer studii mai lungi (${pubmed('22991491', 'Stohs și colab., 2012')}). În plus, consumul obișnuit de cafeină poate schimba felul în care reacționezi la ea (${pubmed('33388079', 'Guest și colab., 2021')}).</p>
<ul>
  <li>Oprește-l imediat dacă apar palpitații, amețeli, tremor, neliniște sau dureri de cap și discută cu medicul.</li>
</ul>

<h2 id="alte-surse">Cafeina din alte surse și combinațiile de evitat</h2>
<p>Cea mai frecventă greșeală este să aduni cafeina din mai multe surse. Eticheta Thermo Core spune clar: nu se combină cu cafea, băuturi energizante sau alte suplimente care conțin cafeină ori sinefrină.</p>
<ul>
  <li><strong>Cafea, ceai negru sau verde, cola, băuturi energizante:</strong> toate aduc cafeină în plus.</li>
  <li><strong>Pre-workout-uri și shoturi cu cafeină:</strong> de exemplu, <a href="/products/fat-burning-booster">Fat Burning Booster</a> are 117,5 mg de cafeină și extract de ceai verde pe fiolă, deci nu îl iei în aceeași zi cu Thermo Core.</li>
  <li><strong>Alte produse cu ceai verde:</strong> conform ${EUR_CEAI}, eticheta cere să nu le iei în aceeași zi și să nu depășești 800 mg de galat de epigalocatechină pe zi.</li>
  <li><strong>Medicamente:</strong> dacă urmezi un tratament, întreabă medicul sau farmacistul înainte.</li>
</ul>
<p>Ce poate apărea la doze prea mari am scris în articolul despre <a href="/blogs/news/arzatoare-de-grasimi-efecte-secundare">efectele secundare ale suplimentelor cu cafeină și sinefrină</a>.</p>

<h2 id="cine-nu">Cine nu îl ia</h2>
<p>Un supliment cu cafeină și sinefrină nu este pentru toată lumea. Conform etichetei Thermo Core, nu se recomandă:</p>
<ul>
  <li>persoanelor sub 18 ani;</li>
  <li>femeilor însărcinate sau care alăptează;</li>
  <li>persoanelor sensibile la cafeină sau la alți stimulenți.</li>
</ul>
<p>Dacă ai hipertensiune, o afecțiune a inimii, altă afecțiune cronică sau urmezi un tratament, discută cu medicul înainte.</p>

<h2 id="cum-folosesti">Cum folosești Thermo Core, pas cu pas</h2>
<p>Thermo Core se folosește după patru reguli simple:</p>
<ol>
  <li>Citește pe flacon câte porții pe zi sunt recomandate.</li>
  <li>Ia porția de 3 capsule cu un pahar de apă, după micul dejun sau după prânz.</li>
  <li>În ziua respectivă renunță la cafea, băuturi energizante și alte produse cu ceai verde.</li>
  <li>Păstrează zile libere în fiecare săptămână și o pauză între perioadele de folosire.</li>
</ol>
<p>Produsul are nota 5 din 5, din 1 recenzie. Pentru lista completă a ingredientelor, citește <a href="/blogs/news/thermo-core-ghid">ghidul de ingrediente Thermo Core</a>. Livrarea este gratuită la comenzile peste 300 de lei.</p>

${productBox(P, 'Supliment alimentar Prime Supplements: 3 capsule per porție, 40 de porții în flacon. Conține cafeină (49 mg/porție) și sinefrină (45 mg/porție).', 'Comandă Thermo Core')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Câte capsule de Thermo Core se iau pe zi?</h3>
<p>O porție înseamnă 3 capsule, iar numărul de porții pe zi este cel de pe etichetă. Nu depăși doza zilnică recomandată.</p>
<h3>Se poate lua un supliment cu cafeină seara?</h3>
<p>Nu este recomandat. Cafeina luată cu mai puțin de 6 ore înainte de culcare îți poate tulbura odihna (${pubmed('24235903', 'Drake și colab., 2013')}).</p>
<h3>Pot bea cafea în ziua în care iau Thermo Core?</h3>
<p>Nu: eticheta spune să nu îl combini cu cafea, băuturi energizante sau alte suplimente cu cafeină ori sinefrină.</p>
<h3>Se ia Thermo Core pe stomacul gol?</h3>
<p>Nu. Produsul conține extract de ceai verde, iar regula din UE pentru aceste produse este să nu se ia pe stomacul gol. Ia capsulele după o masă.</p>
<h3>Cât timp pot lua un supliment cu cafeină și sinefrină?</h3>
<p>Eticheta nu fixează un număr de săptămâni. Noi recomandăm perioade de câteva săptămâni, cu zile libere și cu o pauză de cel puțin 2 săptămâni între ele. Studiile pe sinefrină au durat cel mult 12 săptămâni (${pubmed('22991491', 'Stohs și colab., 2012')}).</p>

<p>Mai multe produse găsești în <a href="/collections/arzator-de-grasimi">categoria cu L-carnitină și extracte din plante</a>.</p>`;

const SOURCES = [
  { cite: 'Guest NS, VanDusseldorp TA, Nelson MT și colab. International society of sports nutrition position stand: caffeine and exercise performance. J Int Soc Sports Nutr. 2021;18(1):1.', pmid: '33388079', doi: '10.1186/s12970-020-00383-4' },
  { cite: 'Stohs SJ, Preuss HG, Shara M. A review of the human clinical studies involving Citrus aurantium (bitter orange) extract and its primary protoalkaloid p-synephrine. Int J Med Sci. 2012;9(7):527-38.', pmid: '22991491', doi: '10.7150/ijms.4446' },
  { cite: 'Drake C, Roehrs T, Shambroom J, Roth T. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. J Clin Sleep Med. 2013;9(11):1195-200.', pmid: '24235903', doi: '10.5664/jcsm.3170' },
  { cite: 'Wikoff D, Welsh BT, Henderson R și colab. Systematic review of the potential adverse effects of caffeine consumption in healthy adults, pregnant women, adolescents, and children. Food Chem Toxicol. 2017;109(Pt 1):585-648.', pmid: '28438661', doi: '10.1016/j.fct.2017.04.002' },
  { cite: 'EFSA Panel on Dietetic Products, Nutrition and Allergies (NDA). Scientific Opinion on the safety of caffeine. EFSA Journal. 2015;13(5):4102.', url: 'https://doi.org/10.2903/j.efsa.2015.4102', label: 'doi:10.2903/j.efsa.2015.4102' },
  { cite: 'Regulamentul (UE) 2022/2340 al Comisiei privind extractele de ceai verde care conțin (-)-galat de epigalocatechină.', url: 'https://eur-lex.europa.eu/eli/reg/2022/2340/oj', label: 'EUR-Lex' },
  REG_SRC,
];

const RELATED = [
  { handle: 'thermo-core-ghid', title: 'Thermo Core: ghid de ingrediente, dozaj și administrare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-acetyl-l-carnitine-thermo-core-120-caps-sleep-1786638768364.png?v=1786725012', summary: 'Ce conține o porție de 3 capsule Thermo Core, ingredient cu ingredient, după etichetă.' },
  { handle: 'arzatoare-de-grasimi-efecte-secundare', title: 'Suplimente cu cafeină și sinefrină: efecte secundare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-l-carnitine-fat-burning-booster-meal-replacement-1778478141240.png?v=1778564411', summary: 'Ce reacții pot apărea la cafeină și sinefrină și când oprești produsul.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['termogen', 'metabolism', 'grăsim', 'greutat', 'energie', 'somn', 'performan', 'refacere']);
