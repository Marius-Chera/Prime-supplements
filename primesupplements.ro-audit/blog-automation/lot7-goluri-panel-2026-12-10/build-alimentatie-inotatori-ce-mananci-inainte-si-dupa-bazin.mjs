// Lotul 7 (10.12.2026), extinderea a doua, nr. 56: articol NOU „Alimentație înotători: ce mănânci înainte și după bazin”.
// Căutare (sugestii Google România), pusă ca <h3> în FAQ: „alimentație înotători”.
// Dubluri verificate (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „înot” în titlu. Articolul mare din lot,
//   suplimente-pentru-inotatori (nr. 38, nepublicat; 404 până la publicare), tratează proteina, băutura de la marginea bazinului, creatina, juniorii
//   și sportivii legitimați. Aici: DOAR mâncarea și mesele (ce, cât, când): necesarul zilei după volum, antrenamentul de dimineață, masa de după,
//   două ședințe pe zi, ziua de concurs. Fără secțiuni despre suplimente.
// Fără cluburi, competiții sau sportivi reali; fără meniuri medicale; fără prețuri.
// Fapte de produs (Admin API în citire, metafield-uri custom.*, 10.12.2026; ACTIVE, cu stoc):
//   crema-de-orez-tort-de-ciocolata (stoc 139): aliment; 45 g (1 măsură) cu 150–200 ml apă sau lapte rece, fără fierbere; per 45 g: 155,8 kcal,
//     32,6 g glucide, 1,4 g fibre, 0,65 g grăsimi, 4,2 g proteine; poate conține urme de lapte, ou, soia, grâu, pește.
//   instant-oat-cream-800g-25-serv (stoc 63): aliment; făină de ovăz, cacao cu conținut redus de grăsime, arome, îndulcitori; apă fierbinte sau lapte,
//     1–3 minute; arome ciocolată și biscuiți. Pagina NU publică valorile nutriționale („disponibile pe eticheta produsului”), deci articolul nu dă cifre.
//   prime-whey-2000g (stoc 624): supliment alimentar pentru adulți; 24,4 g proteine / 30 g (Bourbon Vanilla); 30 g cu 150–200 ml apă sau lapte;
//     1–4 porții pe zi; nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.
// Mențiuni (text oficial RO citit azi, publications.europa.eu/resource/celex/32012R0432): „Proteinele contribuie la creșterea masei musculare”,
//   „Proteinele contribuie la menținerea masei musculare”.
// Studii verificate azi cu efetch (rezumat citit): 24903758 (Shaw 2014), 24901517 (Burke și Mujika 2014), 28919842 (Kerksick 2017; + text integral
//   PMC5596471: 1–4 g/kg în orele dinaintea eforturilor intense de peste 90 de minute), 30068354 (Kerksick 2018; + text integral PMC6090881:
//   5–8 g/kg/zi la 2–3 ore de antrenament intens pe zi, de 5–6 ori pe săptămână; gustare cu 30–60 de minute înainte, de exemplu 50 g de carbohidrați
//   și 5–10 g de proteine), 17277604 (Sawka 2007).
// Calcule proprii, marcate în text: 3–10 g/kg la 60 kg = 180–600 g, la 70 kg = 210–700 g, la 80 kg = 240–800 g; 0,3 g/kg la 70 kg = 21 g;
//   1,2 g/kg la 70 kg = 84 g.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const SHORT = shortBox([
  'Alimentație înotători, pe scurt: carbohidrații se potrivesc cu antrenamentul, între 3 și 10 g pe kilogram corp pe zi, după volum.',
  'Înainte de bazinul de dimineață: o gustare mică, ușor de digerat, cu 30–60 de minute înainte.',
  'După ședințele-cheie: aproximativ 0,3 g de proteine pe kilogram, plus carbohidrați.',
  'În zilele ușoare, în pauze și în perioada de dinaintea concursului, porțiile scad odată cu efortul.',
]);

const BODY = `<p><strong>Alimentația înotătorilor se construiește în jurul antrenamentului: între 3 și 10 g de carbohidrați pe kilogram corp pe zi, în funcție de volum, o gustare ușor de digerat înainte de bazin și, după ședințele-cheie, aproximativ 0,3 g de proteine pe kilogram, cu carbohidrați. În zilele ușoare mănânci mai puțin, nu la fel.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sportivi. Articolul este despre mâncare și mese, nu despre suplimente; exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Alimentația înotătorilor: răspunsul scurt</a></li>
  <li><a href="#cat">Câți carbohidrați pe zi, după volumul de antrenament</a></li>
  <li><a href="#inainte">Ce mănânci înainte de bazin, mai ales dimineața</a></li>
  <li><a href="#dupa">Ce mănânci după bazin</a></li>
  <li><a href="#doua-sedinte">Două ședințe în aceeași zi</a></li>
  <li><a href="#concurs">Ziua de concurs și zilele ușoare</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Alimentația înotătorilor: răspunsul scurt</h2>
<p>Un înotător mănâncă după ce are de făcut în apă: mult în zilele cu volum mare, mai puțin în cele ușoare. Reperele vin din recenzia de referință despre nutriția în înot (${pubmed('24903758', 'Shaw și colab., 2014')}).</p>
${table(['Moment', 'Ce mănânci', 'Reper din studii'], [
  ['Peste zi', 'carbohidrați la fiecare masă, după volumul de antrenament', '3–10 g pe kilogram pe zi'],
  ['Înainte de bazin', 'gustare mică, cu puține grăsimi și fibre', 'cu 30–60 de minute înainte'],
  ['După ședințele-cheie', 'proteine de calitate și carbohidrați', 'aproximativ 0,3 g de proteine pe kilogram'],
  ['Între două ședințe', 'masă cu carbohidrați imediat după prima', 'contează sub 4 ore de pauză'],
  ['Zile ușoare, pauze', 'aceleași alimente, porții mai mici', 'aportul urmează consumul'],
])}

${productBox(RICE, 'Aliment din făină de orez pregelatinizată: 32,6 g de glucide, 1,4 g de fibre și 0,65 g de grăsimi în porția de 45 g. Se prepară fără fierbere, cu 150–200 ml de apă sau lapte rece.', 'Vezi crema de orez')}

<h2 id="cat">Câți carbohidrați pe zi, după volumul de antrenament</h2>
<p>Necesarul de carbohidrați al unui înotător se mișcă între 3 și 10 g pe kilogram corp pe zi, în funcție de cât și cât de tare înoată în ziua respectivă (${pubmed('24903758', 'Shaw și colab., 2014')}).</p>
${table(['Greutate', '3 g pe kilogram (zi ușoară)', '10 g pe kilogram (volum foarte mare)'], [
  ['60 kg', '180 g', '600 g'],
  ['70 kg', '210 g', '700 g'],
  ['80 kg', '240 g', '800 g'],
])}
<p>Cifrele din tabel sunt calcule aproximative. Un reper de mijloc vine din poziția Societății Internaționale de Nutriție Sportivă: 5–8 g pe kilogram pe zi pentru sportivii care fac 2–3 ore de antrenament intens pe zi, de 5–6 ori pe săptămână (${pubmed('30068354', 'Kerksick și colab., 2018')}).</p>
<p>În farfurie, asta înseamnă orez, paste, cartofi, pâine, ovăz și fructe la fiecare masă în zilele grele. Proteinele rămân constante: carne, pește, ouă, lactate. Recenzia despre înot notează că o dietă mixtă, din alimente variate, acoperă de regulă și vitaminele și mineralele.</p>

<h2 id="inainte">Ce mănânci înainte de bazin, mai ales dimineața</h2>
<p>Înainte de bazin mănânci ceva mic și ușor de digerat; problema apare la antrenamentul de la prima oră, când nu ai timp de o masă. Poziția Societății Internaționale de Nutriție Sportivă descrie o gustare ușoară cu 30–60 de minute înainte de efort, de exemplu 50 g de carbohidrați și 5–10 g de proteine (${pubmed('30068354', 'Kerksick și colab., 2018')}).</p>
<p>Variante care se pregătesc repede:</p>
<ul>
  <li>o banană și o felie de pâine albă cu miere;</li>
  <li>un iaurt de băut cu câțiva biscuiți simpli;</li>
  <li>o porție de <a href="/products/crema-de-orez-tort-de-ciocolata">cremă de orez Prime Creamy Rice</a>: 45 g cu 150–200 ml de apă sau lapte rece, fără fierbere, adică 32,6 g de glucide, cu 1,4 g de fibre și 0,65 g de grăsimi.</li>
</ul>
<p>Dacă antrenamentul e după-amiaza, masa de dinainte e prânzul. Pentru eforturile intense de peste 90 de minute se recomandă de obicei 1–4 g de carbohidrați pe kilogram, în orele dinainte (${pubmed('28919842', 'Kerksick și colab., 2017')}). Grăsimile și porțiile mari rămân pentru după.</p>
<p>Cine are 2–3 ore până la bazin poate alege și ovăz. <a href="/products/instant-oat-cream-800g-25-serv">Instant Oat Cream</a> este făină de ovăz cu cacao, care se prepară cu apă fierbinte sau lapte, în 1–3 minute. Diferențele dintre cele două sunt în <a href="/blogs/news/crema-de-orez-vs-ovaz-instant">cremă de orez sau ovăz înainte de antrenament</a>.</p>

<h2 id="dupa">Ce mănânci după bazin</h2>
<p>După ședințele-cheie, înotătorii ar trebui să ia aproximativ 0,3 g de proteine de calitate pe kilogram corp și să repete porția la intervale regulate peste zi (${pubmed('24903758', 'Shaw și colab., 2014')}). La 70 kg, asta înseamnă în jur de 21 g de proteine (calcul aproximativ).</p>
<p>Din mâncare: orez cu pui, omletă cu pâine, iaurt cu cereale și fructe. Când masa e departe, de exemplu după antrenamentul de dimineață, înainte de școală sau de serviciu, un shake acoperă golul. O porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine la aroma Bourbon Vanilla; este un supliment alimentar pentru adulți. Proteinele contribuie la creșterea și la menținerea masei musculare (${REG}).</p>
<p>Nu orice ședință cere o masă imediată. O recenzie despre refacere în sporturile acvatice notează că unele situații cer o masă planificată imediat după efort, iar altele nu (${pubmed('24901517', 'Burke și Mujika, 2014')}). Calculul proteinelor pe toată ziua este în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>

<h2 id="doua-sedinte">Două ședințe în aceeași zi</h2>
<p>Când ai două ședințe în aceeași zi, masa de după prima este cea mai importantă din zi. Dacă pauza e mai scurtă de 4 ore, poziția despre momentul meselor recomandă carbohidrați în ritm susținut, în jur de 1,2 g pe kilogram pe oră (${pubmed('28919842', 'Kerksick și colab., 2017')}). La 70 kg, asta înseamnă aproximativ 84 g pe oră (calcul aproximativ).</p>
<p>Practic, nu aștepți prânzul: mănânci ceva în prima jumătate de oră, de exemplu două porții de cremă de orez cu o banană, apoi masa obișnuită. Pe larg, în <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament</a>. Toate aromele de cremă de orez sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>
<p>Nu uita de apă: transpiri și în bazin. Colegiul American de Medicină Sportivă recomandă să îți afli pierderile cântărindu-te înainte și după efort (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>

<h2 id="concurs">Ziua de concurs și zilele ușoare</h2>
<p>În ziua de concurs mănânci ce ai mai mâncat la antrenamente, în porții mici, între probe. Recenzia despre înot cere, la concursurile cu multe starturi, practici de refacere care țin rezervele de glicogen pline pe toată durata competiției (${pubmed('24903758', 'Shaw și colab., 2014')}). Practic: o gustare cu carbohidrați după probă și o masă completă seara.</p>
<p>Regula inversă e la fel de importantă: când volumul scade, înaintea concursului, la o accidentare sau în vacanță, aceeași recenzie recomandă ca aportul de energie să urmeze consumul. Porțiile de orez și paste se micșorează, proteinele și legumele rămân.</p>
<p>La copii și adolescenți, recenzia pune accentul pe o dietă bine planificată, cu energie suficientă în perioadele de creștere. Crema de orez și crema de ovăz sunt alimente; Prime Whey nu se recomandă copiilor. Ce suplimente au dovezi la înot și ce verifică un sportiv legitimat am scris separat, în <a href="/blogs/news/suplimente-pentru-inotatori">suplimente pentru înotători</a>.</p>

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 66 de porții. Supliment alimentar pentru adulți; proteinele contribuie la menținerea masei musculare.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Alimentație înotători: ce mănânci într-o zi cu antrenament?</h3>
<p>Carbohidrați la fiecare masă, proteine la intervale regulate și o gustare ușoară înainte de bazin. Reperele din recenzia despre înot sunt 3–10 g de carbohidrați pe kilogram pe zi, după volum, și aproximativ 0,3 g de proteine pe kilogram după ședințele-cheie (${pubmed('24903758', 'Shaw și colab., 2014')}).</p>
<h3>Ce mănânci înainte de antrenamentul de înot de dimineață?</h3>
<p>Ceva mic, cu puține grăsimi și fibre, cu 30–60 de minute înainte: o banană cu pâine albă și miere sau o porție de cremă de orez. Micul dejun complet vine după antrenament.</p>
<h3>Cu cât timp înainte de înot mănânci?</h3>
<p>O masă completă, cu câteva ore înainte; o gustare ușoară, cu 30–60 de minute înainte (${pubmed('30068354', 'Kerksick și colab., 2018')}).</p>
<h3>Ce mănânci după înot?</h3>
<p>O masă cu proteine și carbohidrați: orez cu pui, omletă cu pâine, iaurt cu cereale și fructe. Dacă mai ai o ședință în mai puțin de 4 ore, mănânci imediat după prima.</p>
<h3>Ce mănâncă un copil care face înot?</h3>
<p>Mese obișnuite, variate, cu destulă energie pentru creștere și antrenament, plus o gustare înainte și una după bazin. Suplimentele nu sunt punctul de pornire; pentru orice nelămurire, întrebați medicul pediatru sau medicul sportiv.</p>`;

const SOURCES = sources([
  src('Shaw G, Boyd KT, Burke LM, Koivisto A. Nutrition for swimming. Int J Sport Nutr Exerc Metab. 2014;24(4):360-72.', '24903758', '10.1123/ijsnem.2014-0015'),
  src('Burke LM, Mujika I. Nutrition for recovery in aquatic sports. Int J Sport Nutr Exerc Metab. 2014;24(4):425-36.', '24901517', '10.1123/ijsnem.2014-0022'),
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  src('Kerksick CM și colab. ISSN exercise &amp; sports nutrition review update: research &amp; recommendations. J Int Soc Sports Nutr. 2018;15(1):38.', '30068354', '10.1186/s12970-018-0242-y'),
  src('American College of Sports Medicine; Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'crema-de-orez-vs-ovaz-instant', title: 'Cremă de orez sau ovăz înainte de antrenament: ce alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-genuflexiune-instant-oats-2.jpg?v=1796655175', summary: 'Crema de orez când ai sub o oră; ovăzul cu 2–3 ore înainte sau la micul dejun.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta și împarți pe 3–5 mese; pudra acoperă doar diferența.' },
]);

const META = {
  handle: 'alimentatie-inotatori-ce-mananci-inainte-si-dupa-bazin',
  title: 'Alimentație înotători: ce mănânci înainte și după bazin',
  seoTitle: 'Alimentație înotători: ce mănânci înainte și după bazin',
  seoDesc: 'Alimentație înotători: câți carbohidrați pe kilogram, ce mănânci înainte de antrenamentul de dimineață, după bazin și când ai două ședințe pe zi.',
  summary: 'Alimentația înotătorilor urmează antrenamentul: între 3 și 10 g de carbohidrați pe kilogram corp pe zi, după volum, o gustare ușor de digerat cu 30–60 de minute înainte de bazin și, după ședințele-cheie, aproximativ 0,3 g de proteine pe kilogram, alături de carbohidrați. În zilele ușoare, porțiile scad odată cu efortul.',
  keyword: 'alimentație înotători',
  tags: ['Cremă de orez', 'hub:crema-de-orez', 'intent:ghid:alimentatie-inotatori-inainte-si-dupa-bazin'],
  imageAlt: '',
  intrebariRadar: ['Alimentație înotători: ce mănânci într-o zi cu antrenament?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'energie rapid', 'cel mai bun', 'testat', 'olimpi', 'meniu'], ['cramp', 'reface', 'energie']);
