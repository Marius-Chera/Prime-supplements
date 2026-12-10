// Lotul 7 (10.12.2026), extinderea a doua, nr. 74: articol NOU „Suplimente pentru cardio” (BRIEF.md).
// Căutări (Google România): „suplimente cardio”, „pre workout cardio” – puse ca întrebări <h3> în FAQ.
// Dubluri verificate (Admin API + live, 10.12.2026): handle-ul nu există; niciun articol publicat sau programat pe „suplimente pentru cardio”.
//   cluster-insulin-bomb-zilele-cardio-forta (publicat) este ghidul unui singur produs; l-carnitina-pentru-cine-este-potrivita (publicat)
//   este despre L-carnitină. Aici: toate categoriile, pe durata și tipul de cardio, cu ce are și ce nu are mențiune; cele două sunt legate.
//   Nepublicate din lotul 7, nelegate: pre-workout-inainte-de-alergare (nr. 75), suplimente-pentru-alergatori-maraton (nr. 5),
//   creatina-la-alergatori-are-sens (nr. 40), suplimente-pentru-energie-la-sala (nr. 43).
// Fără promisiuni legate de greutate (regula din mesaj); L-carnitina: fără mențiuni autorizate, doar etichetă + „s-a studiat”.
// Fapte de produs (Admin API, doar citire, 10.12.2026 + paginile produselor; toate ACTIVE, cu stoc):
//   cluster-bomb-1000g (145): 33 de porții de 30 g; 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal, sodiu 366 mg, potasiu 369 mg (18,5% VNR),
//     2400 mg creatină monohidrată; 300–400 ml apă, pe parcursul antrenamentului; cafeina nu apare în lista de ingrediente.
//   l-carnitine-1000-80-caps (75): 1000 mg tartrat de L-carnitină / capsulă; 80 de capsule; o capsulă cu apă, de preferat cu 30 de minute
//     înainte de antrenament; nu se recomandă persoanelor sub 18 ani; cafeina nu apare în lista de ingrediente.
//   nitrox (pagina produsului): 200 mg cafeină / porție de 20 g; „Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate”.
//   nitrox-no-stim (pagina produsului): cafeina și sinefrina nu apar în lista de ingrediente.
//   creatina-creapure (134): porție 5 g, doza zilnică 3–5 g.
// Mențiuni (text oficial RO, citit azi de pe publications.europa.eu/resource/celex/32012R0432): „Soluțiile carbohidrați – electroliți contribuie
//   la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite”; „Soluțiile carbohidrați – electroliți cresc absorbția de apă
//   în timpul exercițiilor fizice”; condiții: 80–350 kcal/L din carbohidrați, sodiu 460–1150 mg/L, osmolalitate 200–330 mOsm/kg. NU sunt
//   atribuite Cluster Bomb (eticheta nu declară osmolalitatea). Creatina: 3 g/zi, eforturi scurte, de mare intensitate. Carnitina și
//   cafeina/cofeina nu apar deloc în regulament.
// Studii verificate azi cu esummary + efetch (rezumat citit): 24791914 (Jeukendrup 2014), 17277604 (ACSM, Sawka 2007), 33388079 (Guest 2021),
//   28605236 (Verster și Koenig 2018), 21224234 (Wall 2011), 36877404 (Fernández-Landa 2023).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CLUSTER = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };
const CARN = { handle: 'l-carnitine-1000-80-caps', title: 'L-carnitină 1000 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_LCARNITINE_80caps_front.jpg?v=1794828862' };

const SHORT = shortBox([
  'Sub o oră de cardio, apa și o masă normală ajung; niciun supliment nu este necesar.',
  'Peste o oră contează lichidele, sodiul și carbohidrații, în această ordine.',
  'Cafeina dintr-un pre-workout este un stimulent fără mențiuni autorizate în UE; nici L-carnitina nu are vreuna.',
  'Creatina ține de sprinturi și intervale, nu de ritmul constant.',
]);

const BODY = `<p><strong>Pentru cardio de până la o oră nu ai nevoie de suplimente: apă și o masă normală înainte. Peste o oră contează lichidele, sodiul și carbohidrații. Un pre-workout pentru cardio înseamnă cafeină, un stimulent fără mențiuni de sănătate autorizate în UE; nici L-carnitina nu are vreo mențiune. Creatina ține de sprinturi și intervale, nu de ritmul constant.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; spunem și unde un supliment nu are rost.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente pentru cardio: ce are sens, după durată</a></li>
  <li><a href="#lichide">Lichide și săruri: primul lucru de rezolvat</a></li>
  <li><a href="#carbohidrati">Carbohidrați în timpul efortului</a></li>
  <li><a href="#pre-workout">Pre-workout înainte de cardio</a></li>
  <li><a href="#l-carnitina">L-carnitina: ce scrie pe etichetă și ce nu promitem</a></li>
  <li><a href="#creatina">Creatina și cardio</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente pentru cardio: ce are sens, după durată</h2>
<p>La cardio, durata și intensitatea decid dacă ai nevoie de ceva în plus față de apă. Banda, bicicleta, eliptica sau alergarea în parc se judecă la fel.</p>
${table(['Tipul de cardio', 'Ce are sens', 'Ce nu are rost'], [
  ['Ușor, sub 45 de minute', 'apă', 'băuturi cu carbohidrați, pre-workout'],
  ['Susținut, 45–75 de minute', 'apă; la nevoie, cantități mici de carbohidrați', 'doze mari de carbohidrați'],
  ['Lung, peste 90 de minute', 'lichide, sodiu, carbohidrați băuți treptat', 'să pleci doar cu apă, pe căldură'],
  ['Intervale și sprinturi (HIIT)', 'creatină luată zilnic; apă', 'să aștepți un efect de la creatină la ritm constant'],
  ['Seara', 'formule fără cafeină', 'pre-workout cu cafeină'],
])}

${productBox(CLUSTER, 'Băutură pentru timpul efortului: 19,9 g carbohidrați (0,44 g zaharuri), 366 mg sodiu și 369 mg potasiu pe porția de 30 g. Se amestecă în 300–400 ml de apă. Cafeina nu apare în lista de ingrediente.', 'Vezi Cluster Bomb')}

<h2 id="lichide">Lichide și săruri: primul lucru de rezolvat</h2>
<p>La cardio, primul lucru de rezolvat este apa, nu un supliment. Poziția Colegiului American de Medicină Sportivă spune că scopul băutului în timpul efortului este să eviți o deshidratare de peste 2% din greutatea corpului și dezechilibrele mari de electroliți. Pentru că transpirația diferă mult de la om la om, recomandă să te cântărești înainte și după, ca să afli cât pierzi (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<p>Același document notează că, în anumite situații, băuturile cu electroliți și carbohidrați pot fi mai utile decât apa simplă. Legislația UE are două mențiuni pentru ele (${REG}):</p>
<ul>
  <li>„Soluțiile carbohidrați – electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite.”</li>
  <li>„Soluțiile carbohidrați – electroliți cresc absorbția de apă în timpul exercițiilor fizice.”</li>
</ul>
<p>Condițiile sunt stricte: 80–350 kcal pe litru din carbohidrați, sodiu între 460 și 1150 mg pe litru și o osmolalitate de 200–330 mOsm/kg. Eticheta <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> nu declară osmolalitatea, așa că nu îi atribuim aceste mențiuni. Îți spunem doar ce conține.</p>

<h2 id="carbohidrati">Carbohidrați în timpul efortului</h2>
<p>Carbohidrații băuți în timpul efortului au rost abia când cardio-ul trece de o oră. O sinteză a recomandărilor arată că la un efort de aproximativ o oră ajung cantități mici, la 2–3 ore se recomandă circa 60 g pe oră, iar la probele foarte lungi circa 90 g pe oră, din mai multe tipuri de carbohidrați. Cifrele se reduc când intensitatea este mică (${pubmed('24791914', 'Jeukendrup, 2014')}).</p>
<p>O porție de Cluster Bomb are 19,9 g de carbohidrați și 91,5 kcal. La o oră de bandă nu ai nevoie de ea; la o tură de două ore, o porție acoperă doar o parte, iar restul vine din mâncare. Cum o adaptezi am explicat în <a href="/blogs/news/cluster-insulin-bomb-zilele-cardio-forta">Cluster Bomb în zilele de cardio și forță</a>. Dacă îți numeri caloriile, pui la socoteală și băutura.</p>

<h2 id="pre-workout">Pre-workout înainte de cardio</h2>
<p>Un pre-workout luat înainte de cardio înseamnă, practic, cafeină: un stimulent care în UE nu are nicio mențiune de sănătate autorizată. Nicio etichetă nu îi poate promite un efect.</p>
<p>Ce arată studiile, cu limite: poziția Societății Internaționale de Nutriție Sportivă notează că efectele cafeinei au fost cele mai consecvente la anduranța aerobă, la doze de 3–6 mg pe kilogram, că răspunsul diferă mult de la om la om și că dozele de 9 mg/kg vin cu multe efecte nedorite (${pubmed('33388079', 'Guest și colab., 2021')}). Reperul EFSA pentru adultul sănătos este de 400 mg de cafeină pe zi, din toate sursele (${pubmed('28605236', 'Verster și Koenig, 2018')}).</p>
<ul>
  <li><a href="/products/nitrox">Nitrox 3D</a> are 200 mg de cafeină pe porția de 20 g. Eticheta: conține cafeină; nu se recomandă pentru copii sau femeile însărcinate.</li>
  <li>Aduni cafeina din cafeaua și băuturile din aceeași zi.</li>
  <li>Seara alegi o formulă fără cafeină, cum este <a href="/products/nitrox-no-stim">Nitrox No-Stim</a>; vezi <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ce este un pre-workout fără cofeină</a>.</li>
</ul>
<p>La cardio pulsul este deja ridicat. Dacă ai tensiune mare, palpitații, o problemă de inimă sau un tratament, întrebi medicul înainte de orice produs cu cafeină. Formulele sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>

<h2 id="l-carnitina">L-carnitina: ce scrie pe etichetă și ce nu promitem</h2>
<p>L-carnitina nu are nicio mențiune de sănătate autorizată în UE, deci nu îi atribuim niciun efect la cardio: nici asupra grăsimii, nici asupra greutății, nici asupra rezistenței. Cuvântul „carnitină” nu apare deloc în lista mențiunilor permise.</p>
<p>Ce putem spune este ce conține produsul. <a href="/products/l-carnitine-1000-80-caps">L-carnitină 1000</a> are 1000 mg de tartrat de L-carnitină pe capsulă; o porție este o capsulă, cu apă, de preferat cu 30 de minute înainte de antrenament. Nu se recomandă persoanelor sub 18 ani.</p>
<p>S-a studiat, iar rezultatele nu au dus la o mențiune autorizată în UE. Un exemplu arată de ce: la 14 bărbați sănătoși, carnitina din mușchi a crescut cu 21% abia după 24 de săptămâni în care au luat de două ori pe zi 2 g de tartrat de L-carnitină împreună cu 80 g de carbohidrați (${pubmed('21224234', 'Wall și colab., 2011')}). Este un grup mic, cu 160 g de carbohidrați pe zi în plus; nu se poate trage de aici o concluzie pentru o capsulă luată înainte de bandă. Mai multe în <a href="/blogs/news/l-carnitina-pentru-cine-este-potrivita">L-carnitina: pentru cine e potrivită</a>.</p>

<h2 id="creatina">Creatina și cardio</h2>
<p>Creatina are sens la cardio doar dacă faci intervale sau sprinturi. Mențiunea autorizată în UE este: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, la un consum zilnic de 3 g de creatină.</p>
<p>La ritm constant, dovezile lipsesc: o meta-analiză cu 13 studii pe sportivi antrenați a concluzionat că suplimentarea cu creatină monohidrată a fost ineficientă pentru performanța de anduranță (${pubmed('36877404', 'Fernández-Landa și colab., 2023')}). Dacă faci și sală, o iei oricum zilnic: <a href="/products/creatina-creapure">Creatina Creapure®</a> are doza de 3–5 g pe zi pe etichetă. O porție de Cluster Bomb aduce deja 2400 mg; le aduni.</p>

<p>Nu promitem nimic despre greutate: ea ține de cât mănânci și cât te miști, nu de un supliment. Băuturile pentru timpul efortului sunt în colecția <a href="/collections/suplimente-intra-workout">Intra-workout</a>.</p>

${productBox(CARN, 'O capsulă conține 1000 mg de tartrat de L-carnitină; flacon cu 80 de capsule. Cafeina nu apare în lista de ingrediente. L-carnitina nu are mențiuni de sănătate autorizate în UE; nu se recomandă persoanelor sub 18 ani.', 'Vezi L-carnitină 1000')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Suplimente cardio: care au sens?</h3>
<p>Sub o oră, niciunul: apă. Peste o oră, o băutură cu carbohidrați și sodiu. Creatina are sens doar la intervale și sprinturi, iar cafeina este un stimulent opțional, fără mențiuni autorizate în UE.</p>
<h3>Pre workout cardio: se ia înainte de cardio?</h3>
<p>Se poate, dar nu este necesar. Un pre-workout înseamnă mai ales cafeină; verifici doza pe etichetă (200 mg la Nitrox 3D), aduni cafeaua din aceeași zi și îl eviți seara. Cu probleme de inimă sau tensiune, întrebi medicul.</p>
<h3>Ce bei în timpul unei ore de cardio?</h3>
<p>Apă. Recomandările vorbesc despre cantități mici de carbohidrați la aproximativ o oră de efort și despre circa 60 g pe oră abia la 2–3 ore (${pubmed('24791914', 'Jeukendrup, 2014')}).</p>
<h3>L-carnitina se ia înainte de cardio?</h3>
<p>Eticheta noastră spune: o capsulă cu apă, de preferat cu 30 de minute înainte de antrenament. L-carnitina nu are nicio mențiune de sănătate autorizată în UE, deci nu promitem niciun efect.</p>
<h3>Se ia creatină dacă faci doar cardio?</h3>
<p>Doar dacă acel cardio include sprinturi sau intervale. Pentru ritm constant, o meta-analiză cu 13 studii nu a găsit un câștig la anduranță (${pubmed('36877404', 'Fernández-Landa și colab., 2023')}).</p>`;

const SOURCES = sources([
  src('American College of Sports Medicine; Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  src('Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. Sports Med. 2014;44 Suppl 1:S25-33.', '24791914', '10.1007/s40279-014-0148-z'),
  src('Guest NS și colab. International society of sports nutrition position stand: caffeine and exercise performance. J Int Soc Sports Nutr. 2021;18(1):1.', '33388079', '10.1186/s12970-020-00383-4'),
  src('Verster JC, Koenig J. Caffeine intake and its sources: A review of national representative studies. Crit Rev Food Sci Nutr. 2018;58(8):1250-1259.', '28605236', '10.1080/10408398.2016.1247252'),
  src('Wall BT și colab. Chronic oral ingestion of L-carnitine and carbohydrate increases muscle carnitine content and alters muscle fuel metabolism during exercise in humans. J Physiol. 2011;589(Pt 4):963-73.', '21224234', '10.1113/jphysiol.2010.201343'),
  src('Fernández-Landa J și colab. Effects of Creatine Monohydrate on Endurance Performance in a Trained Population: A Systematic Review and Meta-analysis. Sports Med. 2023;53(5):1017-1027.', '36877404', '10.1007/s40279-023-01823-2'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cluster-insulin-bomb-zilele-cardio-forta', title: 'Cluster Bomb: mod de utilizare în zilele de cardio și forță', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cluster-insulin-bomb-zilele-cardio-forta-din-sedinta-foto-produse-nitrox-3d-nitrox-no-stim-glycerol-shaker.jpg?v=1793941401', summary: 'O porție de 30 g cu 300–400 ml de apă; ce se schimbă între cardio și forță este durata.' },
  { handle: 'l-carnitina-pentru-cine-este-potrivita', title: 'L-carnitina: ce este, pentru cine e potrivită și cum o iei', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-l-carnitine-pareri-l-carnitine-1000-80-caps-1781516476089.png?v=1792124515', summary: 'Ce este L-carnitina, ce spune legea UE despre ea și cum se ia, conform etichetei.' },
]);

const META = {
  handle: 'suplimente-pentru-cardio',
  title: 'Suplimente pentru cardio: ce are sens și ce nu are rost',
  seoTitle: 'Suplimente pentru cardio: ce are sens și ce nu',
  seoDesc: 'Suplimente pentru cardio, după durată: apă, sodiu, carbohidrați, pre-workout cu cafeină, L-carnitină și creatină. Ce are mențiune autorizată în UE.',
  summary: 'Pentru cardio de până la o oră nu ai nevoie de suplimente: apă și o masă normală. Peste o oră contează lichidele, sodiul și carbohidrații; cafeina dintr-un pre-workout este un stimulent fără mențiuni autorizate în UE, L-carnitina nu are nici ea vreo mențiune, iar creatina ține de sprinturi și intervale.',
  keyword: 'suplimente pentru cardio',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:cum-alegi:suplimente-pentru-cardio'],
  imageAlt: '',
  intrebariRadar: ['suplimente cardio', 'pre workout cardio'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'arde', 'topește', 'topi', 'kilograme în minus', 'scădere în greutate', 'dai jos', 'metabolism accelerat', 'sursă de energie', 'energie garantat', 'crampe', 'rezultate maxime'], ['cel mai bun', 'garant', 'arde', 'grăsim']);
