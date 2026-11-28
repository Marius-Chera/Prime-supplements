// Rescrierea articolului thermo-core-ghid (29.11.2026), aprobată de Marius („Da, următoarele 5”).
// Problema: produsul era prezentat ca ajutor de slăbire („perioade de definire”, termogeneză, „control glicemic”, comparație cu „arzătoare generice”).
// Unghi nou: ghidul produsului Thermo Core – ce conține pe etichetă, ce este fiecare ingredient (descriere neutră),
// singura mențiune UE (crom, 50 µg = 125% VNR), avertismente, cine nu îl ia, cum citești eticheta.
// Nu canibalizează: cum-se-ia-arzatorul-de-grasimi (doză, oră, durată) și arzatoare-de-grasimi-efecte-secundare (siguranță); le leagă pe amândouă.
// Fapte de produs: thermo-core-120-caps (descriere + custom.ingrediente + custom.detalii_produs), citite prin Admin API pe 29.11.
// Studii verificate cu esummary + efetch pe 29.11: 33388079, 22991491, 29580974, 9619120, 21561431; EFSA 2015 prin doi.
// Handle-ul, data și imaginea rămân; se schimbă doar textul alternativ al imaginii (poza AI veche are produs fals și cântar).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'thermo-core-120-caps', title: 'Thermo Core – 120 capsule cu L-carnitină și ceai verde', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_THERMOCORE_fatburner_120caps_front.jpg?v=1794828861' };
const EUR_CEAI = '<a href="https://eur-lex.europa.eu/eli/reg/2022/2340/oj" rel="noopener">Regulamentul (UE) 2022/2340</a>';
const EFSA = '<a href="https://doi.org/10.2903/j.efsa.2015.4102" rel="noopener">EFSA, 2015</a>';

const META = {
  handle: 'thermo-core-ghid',
  id: 'gid://shopify/Article/1024776438135',
  title: 'Thermo Core: ce conține și cum citești eticheta',
  seoTitle: 'Thermo Core: ce conține și cum citești eticheta',
  seoDesc: 'Thermo Core pe etichetă: L-carnitină, ceai verde cu 49 mg cafeină, 45 mg sinefrină și crom la 3 capsule, ce este fiecare ingredient și cine nu îl ia.',
  summary: 'Thermo Core este un supliment alimentar în capsule: o porție de 3 capsule are 1125 mg L-carnitină, 618 mg extract de ceai verde (49 mg cafeină), 45 mg sinefrină și 50 µg crom (125% VNR). Singura mențiune autorizată în UE este cea pentru crom.',
  keyword: 'thermo core',
  imageAlt: 'Flacon alb de capsule pe o masă albă, în lumina ferestrei, lângă o piatră neagră',
};

const SHORT = [
  'O porție de Thermo Core înseamnă 3 capsule; flaconul are 120 de capsule, adică 40 de porții.',
  'La porție: 1125 mg L-carnitină, 618 mg extract de ceai verde (49 mg cafeină), 45 mg sinefrină și 50 µg crom, plus zmeură, citrice și piper negru.',
  'Singura mențiune de sănătate autorizată în UE este la crom (50 µg = 125% VNR): cromul contribuie la menținerea unui nivel normal al glucozei în sânge.',
  'Conține cafeină și sinefrină: nu este pentru persoane sub 18 ani, în sarcină, în alăptare sau pentru cei sensibili la stimulente.',
];

const BODY = `<p><strong>Thermo Core este un supliment alimentar în capsule cu L-carnitină, extract de ceai verde, sinefrină și picolinat de crom, declarate cu cantitatea exactă pe porție.</strong> O porție înseamnă 3 capsule, iar flaconul are 40 de porții. Mai jos găsești fiecare ingredient, singura mențiune autorizată în UE și cum citești cifrele.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-contine">Ce conține Thermo Core: tabelul de pe etichetă</a></li>
  <li><a href="#ingrediente">Ce este fiecare ingredient</a></li>
  <li><a href="#mentiunea-ue">Singura mențiune autorizată: cromul</a></li>
  <li><a href="#citesti-eticheta">Cum citești eticheta Thermo Core</a></li>
  <li><a href="#avertismente">Avertismentele de pe etichetă și cine nu îl ia</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-contine">Ce conține Thermo Core: tabelul de pe etichetă</h2>
<p>Thermo Core conține șapte ingrediente active, iar eticheta le declară pe toate pentru o porție de 3 capsule. Tabelul redă valorile de pe flacon.</p>
${table(['Ingredient (per porție de 3 capsule)', 'Cantitate', 'Ce înseamnă cifra'], [
  ['L-carnitină', '1125 mg', 'cantitatea de L-carnitină ca atare'],
  ['Extract din frunze de ceai verde (<em>Camellia sinensis</em>)', '618 mg', 'din care 309 mg polifenoli, 185 mg catechine și 49 mg cafeină'],
  ['Extract din fructe de zmeură (<em>Rubus idaeus</em>)', '300 mg', 'extract standardizat la 10% cetone'],
  ['Bioflavonoide din citrice (<em>Citrus aurantium</em>)', '225 mg', 'din care 22,5 mg bioflavonoide'],
  ['Sinefrină', '45 mg', 'ingredient declarat separat'],
  ['Extract din fructe de piper negru (<em>Piper nigrum</em>)', '11,3 mg', 'din care 10,7 mg piperină'],
  ['Crom (din picolinat de crom)', '50 µg', '125% din valoarea nutrițională de referință (VNR)'],
])}
<p>Capsula este din gelatină, cu oxid de zinc. Flaconul are 120 de capsule (105,6 g). Toată cafeina din produs vine din extractul de ceai verde; sinefrina nu aduce cafeină.</p>

<h2 id="ingrediente">Ce este fiecare ingredient</h2>
<p>Mai jos găsești ce este fiecare ingredient din Thermo Core și ce au analizat recenziile. În afară de crom, niciunul nu are mențiune de sănătate autorizată în UE.</p>

<h3>L-carnitina (1125 mg)</h3>
<p>L-carnitina este o moleculă pe care organismul o produce singur din aminoacizii lizină și metionină. În alimentație, cele mai bogate surse sunt carnea roșie, apoi peștele, carnea de pasăre și laptele, conform unei recenzii despre rolul ei la om (${pubmed('21561431', 'Pekala și colab., 2011')}).</p>
<p>Aceeași recenzie notează că, pentru oboseală sau efort fizic, L-carnitina pare sigură, dar fără un efect semnificativ, și cere studii suplimentare (${pubmed('21561431', 'Pekala și colab., 2011')}). În UE nu există nicio mențiune de sănătate autorizată pentru L-carnitină.</p>

<h3>Extractul de ceai verde (618 mg, cu 49 mg cafeină)</h3>
<p>Extractul de ceai verde se obține din frunzele plantei <em>Camellia sinensis</em>. În Thermo Core este standardizat la 50% polifenoli, 30% catechine și 8% cafeină, de aceea o porție aduce 309 mg polifenoli, 185 mg catechine și 49 mg cafeină.</p>
<p>O recenzie sistematică a 159 de studii pe oameni a legat problemele de ficat de dozele mari de extract concentrat luate dintr-o dată, nu de ceaiul băut obișnuit; în studiile pe animale, riscul a crescut pe nemâncate (${pubmed('29580974', 'Hu și colab., 2018')}). Limita: autorii lucrau pentru o firmă de suplimente. De aici vin și regulile din ${EUR_CEAI}, preluate pe etichetă.</p>

<h3>Sinefrina (45 mg)</h3>
<p>Sinefrina este principalul alcaloid din fructul de portocal amar (<em>Citrus aurantium</em>) și are efect stimulant. O recenzie a peste 20 de studii, pe aproximativ 360 de persoane care au luat 10–53 mg de sinefrină pe zi, adesea cu cafeină, nu a găsit creșteri importante ale pulsului sau tensiunii; studiile au durat cel mult 12 săptămâni (${pubmed('22991491', 'Stohs și colab., 2012')}).</p>

<h3>Bioflavonoidele din citrice (225 mg) și extractul de zmeură (300 mg)</h3>
<p>Bioflavonoidele sunt compuși din citrice; aici provin din portocalul amar, cu 22,5 mg de bioflavonoide în cele 225 mg. Extractul de zmeură este standardizat la 10% cetone, compușii aromatici care dau mirosul fructului.</p>

<h3>Extractul de piper negru (11,3 mg, cu 10,7 mg piperină)</h3>
<p>Piperina este compusul care dă gustul iute al piperului negru. Într-un studiu pe voluntari, 20 mg de piperină luate împreună cu 2 g de curcumină au crescut de aproximativ 20 de ori cantitatea de curcumină ajunsă în sânge (${pubmed('9619120', 'Shoba și colab., 1998')}). Limita: studiul a testat curcumina, nu ingredientele din Thermo Core.</p>

<h3>Cromul (50 µg, din picolinat de crom)</h3>
<p>Cromul este un mineral esențial. În Thermo Core vine ca picolinat de crom, iar eticheta declară cromul elementar: 50 µg pe porție.</p>

${productBox(P, 'Supliment alimentar în capsule: la 3 capsule, 1125 mg L-carnitină, 618 mg extract de ceai verde (49 mg cafeină), 45 mg sinefrină și 50 µg crom. Flacon cu 120 de capsule, 40 de porții.', 'Vezi produsul')}

<h2 id="mentiunea-ue">Singura mențiune autorizată: cromul</h2>
<p>Thermo Core are o singură mențiune de sănătate permisă în UE: cromul contribuie la menținerea unui nivel normal al glucozei în sânge (${REG}). Mențiunea se poate folosi doar dacă porția aduce cel puțin 15% din VNR pentru crom.</p>
<p>VNR pentru crom este 40 µg pe zi. O porție de Thermo Core are 50 µg, adică 125% din VNR, deci condiția este îndeplinită de peste opt ori. Mențiunea nu înseamnă că produsul scade glicemia; am explicat diferența în articolul despre <a href="/blogs/news/cromul-glicemia-spune-mentiunea-aprobata-ue">ce spune mențiunea aprobată în UE pentru crom și glicemie</a>.</p>
<p>Pentru L-carnitină, ceai verde, cafeină, sinefrină, zmeură, bioflavonoide și piperină nu există mențiuni autorizate. Cromul există și separat, fără cafeină, ca <a href="/products/supliment-alimentar-chromium-picolinate-80-caps">picolinat de crom în capsule</a>.</p>

<h2 id="citesti-eticheta">Cum citești eticheta Thermo Core</h2>
<p>Eticheta Thermo Core se citește în patru pași: porția, extractul față de compusul activ, VNR-ul și avertismentele.</p>
<ol>
  <li><strong>Porția nu este o capsulă.</strong> Cifrele din tabel sunt pentru 3 capsule; o capsulă are o treime, de exemplu circa 16 mg de cafeină (calcul aproximativ).</li>
  <li><strong>Extractul nu este compusul activ.</strong> Cele 618 mg sunt extract de ceai verde; cafeina este doar 8% din el, adică 49 mg. La fel, din 11,3 mg extract de piper, piperina este 10,7 mg.</li>
  <li><strong>Procentul VNR există doar la vitamine și minerale.</strong> De aceea îl vezi numai la crom (125%). Pentru L-carnitină sau sinefrină nu există valori de referință.</li>
  <li><strong>Doza zilnică se citește pe flacon.</strong> Câte porții pe zi și când le iei scrie pe etichetă; pe acestea le-am explicat în ghidul despre <a href="/blogs/news/cum-se-ia-arzatorul-de-grasimi">doza, ora și durata pentru un supliment cu cafeină și sinefrină</a>.</li>
</ol>
<p>Ca reper pentru cafeina din toată ziua, Autoritatea Europeană pentru Siguranța Alimentară consideră că până la 400 mg pe zi și până la 200 mg într-o singură doză nu ridică probleme de siguranță la adulții sănătoși (${EFSA}). Poziția Societății Internaționale de Nutriție Sportivă adaugă că reacția la cafeină diferă mult de la om la om (${pubmed('33388079', 'Guest și colab., 2021')}).</p>

<h2 id="avertismente">Avertismentele de pe etichetă și cine nu îl ia</h2>
<p>Thermo Core conține cafeină, sinefrină și extract de ceai verde, așa că eticheta are avertismente obligatorii:</p>
<ul>
  <li>Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate (49 mg cafeină/porție de 3 capsule).</li>
  <li>Nu se recomandă persoanelor sub 18 ani, femeilor care alăptează și persoanelor sensibile la cafeină sau la alți stimulenți.</li>
  <li>Nu se consumă pe stomacul gol și nu se ia în aceeași zi cu alte produse care conțin ceai verde.</li>
  <li>Nu se depășesc 800 mg de (-)-galat de 3-epigalocatechină pe zi.</li>
  <li>Nu se combină cu cafea, băuturi energizante sau alte suplimente care conțin cafeină ori sinefrină.</li>
  <li>A nu se depăși doza zilnică recomandată; a nu se lăsa la îndemâna copiilor mici.</li>
</ul>
<p>Dacă ai hipertensiune, o afecțiune a inimii, altă afecțiune cronică sau urmezi un tratament, discută cu medicul înainte. Ce reacții pot apărea și când oprești produsul am scris în articolul despre <a href="/blogs/news/arzatoare-de-grasimi-efecte-secundare">efectele secundare ale suplimentelor cu cafeină și sinefrină</a>.</p>

${productBox(P, 'Produs Prime Supplements, 3 capsule per porție, 40 de porții. Conține cafeină (49 mg/porție) și sinefrină (45 mg/porție); nu se ia pe stomacul gol.', 'Comandă Thermo Core')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Câtă cafeină are Thermo Core?</h3>
<p>O porție de 3 capsule are 49 mg de cafeină, toată din extractul de ceai verde standardizat la 8% cafeină. Adună-o cu restul cafeinei din zi.</p>
<h3>Ce înseamnă 125% VNR la crom?</h3>
<p>Înseamnă că o porție aduce 50 µg de crom, cu un sfert peste valoarea nutrițională de referință de 40 µg. Pragul pentru mențiunea despre glucoza din sânge este 15% din VNR, deci este îndeplinit.</p>
<h3>Ce este sinefrina din Thermo Core?</h3>
<p>Sinefrina este principalul alcaloid din fructul de portocal amar și are efect stimulant. Thermo Core are 45 mg pe porție, declarate separat de cafeină (${pubmed('22991491', 'Stohs și colab., 2012')}).</p>
<h3>Thermo Core are prospect?</h3>
<p>Nu, pentru că este supliment alimentar, nu medicament. Compoziția, modul de administrare și avertismentele sunt pe eticheta flaconului și în <a href="/products/thermo-core-120-caps">pagina produsului Thermo Core</a>.</p>

<p>Mai multe produse găsești în <a href="/collections/arzator-de-grasimi">categoria cu L-carnitină și extracte din plante</a>.</p>`;

const SOURCES = [
  { cite: 'Pekala J, Patkowska-Sokoła B, Bodkowski R și colab. L-carnitine--metabolic functions and meaning in humans life. Curr Drug Metab. 2011;12(7):667-78.', pmid: '21561431', doi: '10.2174/138920011796504536' },
  { cite: 'Hu J, Webster D, Cao J, Shao A. The safety of green tea and green tea extract consumption in adults - Results of a systematic review. Regul Toxicol Pharmacol. 2018;95:412-433.', pmid: '29580974', doi: '10.1016/j.yrtph.2018.03.019' },
  { cite: 'Stohs SJ, Preuss HG, Shara M. A review of the human clinical studies involving Citrus aurantium (bitter orange) extract and its primary protoalkaloid p-synephrine. Int J Med Sci. 2012;9(7):527-38.', pmid: '22991491', doi: '10.7150/ijms.4446' },
  { cite: 'Shoba G, Joy D, Joseph T și colab. Influence of piperine on the pharmacokinetics of curcumin in animals and human volunteers. Planta Med. 1998;64(4):353-6.', pmid: '9619120', doi: '10.1055/s-2006-957450' },
  { cite: 'Guest NS, VanDusseldorp TA, Nelson MT și colab. International society of sports nutrition position stand: caffeine and exercise performance. J Int Soc Sports Nutr. 2021;18(1):1.', pmid: '33388079', doi: '10.1186/s12970-020-00383-4' },
  { cite: 'EFSA Panel on Dietetic Products, Nutrition and Allergies (NDA). Scientific Opinion on the safety of caffeine. EFSA Journal. 2015;13(5):4102.', url: 'https://doi.org/10.2903/j.efsa.2015.4102', label: 'doi:10.2903/j.efsa.2015.4102' },
  { cite: 'Regulamentul (UE) 2022/2340 al Comisiei privind extractele de ceai verde care conțin (-)-galat de epigalocatechină.', url: 'https://eur-lex.europa.eu/eli/reg/2022/2340/oj', label: 'EUR-Lex' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cum-se-ia-arzatorul-de-grasimi', title: 'Supliment cu cafeină și sinefrină: doză, moment și durată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-thermo-core-sedinta-foto-sala-16x9.jpg?v=1795905166', summary: 'Câte capsule iei, la ce oră, cât timp și când faci pauză.' },
  { handle: 'arzatoare-de-grasimi-efecte-secundare', title: 'Suplimente cu cafeină și sinefrină: efecte secundare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-l-carnitine-fat-burning-booster-meal-replacement-1778478141240.png?v=1778564411', summary: 'Ce reacții pot apărea la cafeină și sinefrină și când oprești produsul.' },
  { handle: 'cromul-glicemia-spune-mentiunea-aprobata-ue', title: 'Crom și glicemie: ce spune mențiunea aprobată în UE', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cromul-glicemia-spune-mentiunea-aprobata-ue-din-sedinta-foto-sala-produse-potassium-complex-l-carnitina-1.jpg?v=1794373523', summary: 'Ce înseamnă mențiunea autorizată pentru crom și ce nu promite.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['termogen', 'metabolism', 'grăsim', 'greutat', 'energ', 'definire', 'fat burner', 'somn', 'performan', 'refacere', 'glicemic', 'sursă de']);
