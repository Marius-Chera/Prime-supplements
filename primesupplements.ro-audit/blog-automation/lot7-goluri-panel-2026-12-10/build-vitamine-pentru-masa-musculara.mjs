// Lotul 7 (10.12.2026), extinderea a doua, nr. 78: articol NOU. Căutare Google: „cele mai bune vitamine pentru masă musculară”.
// Handle verificat azi în Admin API: nu există. Mesajul cerut: vitaminele NU „construiesc” mușchi; doar mențiuni autorizate, în formularea oficială.
// Anti-dublură (citite azi): suplimente-pentru-masa-musculara (lot 6, programat 18.12: proteină, creatină, gainer, surplus – doar legat; nu vorbește
//   despre vitamine), vitamina-d-functia-musculara-sportivi (publicat: meta-analizele despre vitamina D, pe larg – aici un singur paragraf, cu altă
//   meta-analiză, și link), vitamina-d3-k2-cum-alegi (lot 6), vitamina-c-sportivi-doza-ce-spune-ue, cata-proteina-trebuie-zi-calcul-greutate-obiectiv.
//   Nr. 62 (vitamine-pentru-sportivi-cum-alegi) nu exista în folder la scriere; unghiul de aici e strict „masă musculară”.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   vitamina-d3-k2 (stoc 902): 100 µg (4000 UI) D3 + 100 µg K2 MK-7 (133% VNR) / capsulă; o capsulă o dată la 2 zile; conține soia (natto);
//     copiii, femeile însărcinate sau care alăptează: nu fără avizul medicului; anticoagulante: discută cu medicul; nu se combină cu alte suplimente
//     cu vitamina D fără avizul medicului. Pagina folosește mențiunea „Vitamina D contribuie la menținerea funcției normale a sistemului muscular”.
//   daily-vitamin-formula (stoc 83): un plic pe zi, în timpul mesei, de preferință dimineața; vitamina D3 5 µg (100% VNR), vitamina B6 19,6 mg
//     (1400% VNR), zinc 2,5 mg (25% VNR), calciu 320 mg (40% VNR), potasiu 375 mg (18,7% VNR), magneziu 30 mg (8% VNR – sub 15%, fără mențiune),
//     vitamina C 650 mg (812,5% VNR), vitamina E 6 mg (50% VNR); „nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare”.
//   magneziu-bisglicinat-80-caps (stoc 721): 300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat / capsulă; 3 capsule pe zi (≈64,5% VNR).
//   zinc-citrate-80-caps (stoc 105): 40 mg zinc (400% VNR) / capsulă; o capsulă pe zi; nu sub 18 ani, sarcină, alăptare; pagina cere adunarea zincului
//     din toate suplimentele. Nitrox 3D declară și el 40 mg zinc pe porție.
//   vitamin-c-1000-80-caps (stoc 106): 1000 mg (1250% VNR) / capsulă; o capsulă pe zi.
//   prime-whey-2000g (stoc 624): 24,4 g proteine / 30 g (Bourbon Vanilla). creatina-creapure (stoc 134): 3–5 g pe zi.
// Mențiuni (text oficial RO, Reg. 432/2012, citit azi de pe publications.europa.eu/resource/celex/32012R0432), cuvânt cu cuvânt:
//   „Proteinele contribuie la creșterea masei musculare” · „Proteinele contribuie la menținerea masei musculare”
//   „Vitamina D contribuie la menținerea funcției normale a sistemului muscular”
//   „Magneziul contribuie la funcționarea normală a sistemului muscular” · „Magneziul contribuie la sinteza normală a proteinelor”
//   „Zincul contribuie la sinteza normală a proteinelor” · „Zincul contribuie la menținerea concentrațiilor normale de testosteron din sânge”
//   „Vitamina B6 contribuie la metabolismul normal al proteinelor și al glicogenilor” (textul oficial scrie „glicogenilor”)
//   „Calciul contribuie la funcționarea normală a sistemului muscular” · „Potasiul contribuie la funcționarea normală a sistemului muscular”
//   „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (3 g/zi).
//   Condiție la vitamine și minerale: produsul să fie cel puțin „sursă de” (15% VNR). Verificat pe fiecare cantitate de mai sus.
//   În regulament NU există nicio mențiune care să lege o vitamină de creșterea masei musculare.
// Studii verificate azi (esummary + rezumat citit): 37841405 (Sist 2023), 18500945 (Wilborn 2004), 25384788 (Paulsen 2014).
//   Din bibliotecă (SURSE-PUBMED.md, metadate reverificate azi): 28698222 (Morton 2018).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const D3 = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1795913995' };
const DVF = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };

const SHORT = shortBox([
  'Nicio vitamină nu construiește mușchi. Masa musculară vine din antrenament, destule calorii și destule proteine.',
  'În UE, mențiunea despre creșterea masei musculare aparține proteinelor, nu vreunei vitamine.',
  'Vitamina D, magneziul, zincul și vitamina B6 au mențiuni despre funcționarea normală a mușchilor și a metabolismului proteinelor.',
  'Un supliment de vitamine are rost când mâncarea nu acoperă necesarul sau când o analiză arată o lipsă.',
]);

const BODY = `<p><strong>Nicio vitamină nu construiește masă musculară. Mușchiul crește din antrenament, din destule calorii și din proteine, singurele care au în UE mențiunea „contribuie la creșterea masei musculare”. Vitamina D, magneziul, zincul și vitamina B6 au mențiuni despre funcționarea normală a mușchilor și a metabolismului proteinelor; ele contează când îți lipsesc.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile vitamine și minerale. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Există vitamine pentru masă musculară?</a></li>
  <li><a href="#mentiuni">Ce mențiuni autorizate au legătură cu mușchii</a></li>
  <li><a href="#vitamina-d">Vitamina D: ce arată studiile la sportivi</a></li>
  <li><a href="#zinc-magneziu">Zincul și magneziul: „normal” nu înseamnă „mai mult”</a></li>
  <li><a href="#b6-multivitamine">Vitamina B6 și multivitaminele</a></li>
  <li><a href="#c-e">Dozele mari de vitamina C și E</a></li>
  <li><a href="#ordinea">Ce contează, de fapt, în ordine</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Există vitamine pentru masă musculară?</h2>
<p>Nu există o vitamină care să adauge mușchi. Vitaminele și mineralele nu aduc nici calorii, nici materialul din care se face mușchiul.</p>
<p>Dacă ai o lipsă, de exemplu de vitamina D iarna, corectarea ei are rost. Dacă nu ai, o doză în plus nu se transformă în masă musculară. Ordinea suplimentelor care au dovezi este în ghidul <a href="/blogs/news/suplimente-pentru-masa-musculara">suplimente pentru masă musculară</a>; aici ne uităm doar la vitamine și minerale.</p>

${productBox(D3, 'Vitamina D3 (100 µg, 4000 UI) și vitamina K2 MK-7 (100 µg) pe capsulă; doza de pe etichetă este o capsulă o dată la 2 zile. Vitamina D contribuie la menținerea funcției normale a sistemului muscular. Conține soia (natto).', 'Vezi Vitamina D3 + K2')}

<h2 id="mentiuni">Ce mențiuni autorizate au legătură cu mușchii</h2>
<p>În ${REG}, creșterea masei musculare apare doar la proteine; vitaminele și mineralele au mențiuni despre funcționarea normală. Le redăm în formularea oficială.</p>
${table(['Nutrient', 'Mențiunea oficială', 'Pe etichetele noastre'], [
  ['Proteine', '„Proteinele contribuie la creșterea masei musculare”', '<a href="/products/prime-whey-2000g">Prime Whey</a>: 24,4 g la porția de 30 g (Bourbon Vanilla)'],
  ['Vitamina D', '„Vitamina D contribuie la menținerea funcției normale a sistemului muscular”', '<a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a>: 100 µg (4000 UI) pe capsulă; Daily Vitamin Formula: 5 µg (100% VNR) pe plic'],
  ['Magneziu', '„Magneziul contribuie la funcționarea normală a sistemului muscular”; „Magneziul contribuie la sinteza normală a proteinelor”', '<a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat</a>: 3 capsule pe zi, aproximativ 64,5% VNR'],
  ['Zinc', '„Zincul contribuie la sinteza normală a proteinelor”; „Zincul contribuie la menținerea concentrațiilor normale de testosteron din sânge”', '<a href="/products/zinc-citrate-80-caps">Citrat de zinc</a>: 40 mg (400% VNR) pe capsulă; Daily Vitamin Formula: 2,5 mg (25% VNR)'],
  ['Vitamina B6', '„Vitamina B6 contribuie la metabolismul normal al proteinelor și al glicogenilor”', 'Daily Vitamin Formula: 19,6 mg (1400% VNR) pe plic'],
  ['Calciu și potasiu', '„Calciul contribuie la funcționarea normală a sistemului muscular”; „Potasiul contribuie la funcționarea normală a sistemului muscular”', 'Daily Vitamin Formula: calciu 320 mg (40% VNR), potasiu 375 mg (18,7% VNR)'],
])}
<p>O mențiune pentru o vitamină sau un mineral se poate folosi doar dacă produsul aduce cel puțin 15% din valoarea nutrițională de referință (VNR). De aceea nu legăm de Daily Vitamin Formula nicio mențiune pentru magneziu: un plic are 30 mg, adică 8% din VNR.</p>

<h2 id="vitamina-d">Vitamina D: ce arată studiile la sportivi</h2>
<p>Vitamina D este cea mai studiată vitamină în legătură cu mușchii, iar la sportivi rezultatele sunt modeste. O meta-analiză a 11 studii randomizate, cu 436 de sportivi, nu a găsit un efect semnificativ statistic al suplimentării asupra forței maxime și a puterii (${pubmed('37841405', 'Sist și colab., 2023')}).</p>
<p>Mențiunea autorizată vorbește despre menținerea funcției normale a sistemului muscular, nu despre creștere. Are sens să te ocupi de vitamina D dacă stai puțin la soare sau dacă o analiză (25-OH vitamina D), cerută de medic, arată un nivel scăzut.</p>
<p>Eticheta noastră indică o capsulă o dată la 2 zile. Nu combini două suplimente cu vitamina D fără avizul medicului; dacă iei anticoagulante, întrebi medicul din cauza vitaminei K2. Detaliile sunt în <a href="/blogs/news/vitamina-d-functia-musculara-sportivi">vitamina D și funcția musculară la sportivi</a> și în <a href="/blogs/news/vitamina-d3-k2-cum-alegi">vitamina D3 + K2: cum alegi</a>.</p>

<h2 id="zinc-magneziu">Zincul și magneziul: „normal” nu înseamnă „mai mult”</h2>
<p>Zincul și magneziul au mențiuni despre sinteza normală a proteinelor, dar asta nu înseamnă că un surplus adaugă mușchi sau ridică testosteronul. Într-un studiu pe 42 de bărbați antrenați, 8 săptămâni cu un supliment de zinc și magneziu nu au adus diferențe față de placebo la hormoni, la compoziția corporală sau la forță (${pubmed('18500945', 'Wilborn și colab., 2004')}).</p>
<ul>
  <li><strong>Magneziu:</strong> doza de pe eticheta noastră este de 3 capsule pe zi.</li>
  <li><strong>Zinc:</strong> o capsulă pe zi înseamnă 40 mg, de patru ori VNR; eticheta nu îl recomandă sub 18 ani, în sarcină și alăptare. Aduni zincul din toate produsele: și <a href="/products/nitrox">Nitrox 3D</a> declară 40 mg de zinc pe porție. Dacă iei două produse cu zinc, întrebi medicul sau farmacistul.</li>
</ul>

<h2 id="b6-multivitamine">Vitamina B6 și multivitaminele</h2>
<p>Vitamina B6 este singura vitamină cu o mențiune care pomenește proteinele: contribuie la metabolismul lor normal.</p>
<p>Un complex de multivitamine nu este un supliment de masă musculară, ci o plasă de siguranță pentru perioadele în care mănânci monoton. <a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a> are 12 vitamine și 8 minerale pe plic și se ia câte un plic pe zi, în timpul mesei, de preferință dimineața. Eticheta nu îl recomandă copiilor și femeilor în perioada de sarcină sau alăptare.</p>
<p>Dacă iei deja un complex, verifică suprapunerile: plicul are și vitamina D, și zinc, și 650 mg de vitamina C.</p>

<h2 id="c-e">Dozele mari de vitamina C și E</h2>
<p>Dozele mari de vitamine antioxidante nu ajută la creșterea mușchilor, iar un studiu sugerează prudență. Timp de 10 săptămâni, 32 de persoane care se antrenau cu greutăți au primit zilnic 1000 mg de vitamina C și 235 mg de vitamina E sau placebo: creșterea masei musculare a fost la fel în ambele grupuri, iar unele creșteri de forță au fost mai mici la cei cu vitamine (${pubmed('25384788', 'Paulsen și colab., 2014')}).</p>
<p>Este un singur studiu, mic, cu o combinație anume. Vitamina C se ia pentru mențiunile ei autorizate, în doza de pe etichetă, nu cu ideea că adaugă mușchi. Ce spune UE despre ea la efort găsești în <a href="/blogs/news/vitamina-c-sportivi-doza-ce-spune-ue">vitamina C pentru sportivi</a>.</p>

<h2 id="ordinea">Ce contează, de fapt, în ordine</h2>
<p>Pentru masă musculară, vitaminele vin la sfârșitul listei, după lucrurile care fac diferența.</p>
<ol>
  <li><strong>Antrenament cu greutăți, progresiv,</strong> și somn.</li>
  <li><strong>Destule calorii.</strong></li>
  <li><strong>Destule proteine.</strong> O meta-analiză a 49 de studii, cu 1.863 de participanți, a găsit că suplimentarea cu proteine a adăugat câștiguri mici de forță și masă slabă, fără câștig în plus peste aproximativ 1,6 g/kg pe zi (${pubmed('28698222', 'Morton și colab., 2018')}). Calculul este în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</li>
  <li><strong>Creatină,</strong> 3 g pe zi: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”. Vezi <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>.</li>
  <li><strong>Vitamine și minerale,</strong> doar unde mâncarea nu ajunge sau unde o analiză arată o lipsă.</li>
</ol>

${productBox(DVF, 'Complex de 12 vitamine și 8 minerale, un plic pe zi, în timpul mesei. Un plic are 19,6 mg de vitamina B6 (1400% VNR). Vitamina B6 contribuie la metabolismul normal al proteinelor și al glicogenilor. Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.', 'Vezi Daily Vitamin Formula')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care sunt cele mai bune vitamine pentru masă musculară?</h3>
<p>Nu există vitamine care să construiască masă musculară. Cele cu mențiuni autorizate legate de mușchi sunt vitamina D (funcția normală a sistemului muscular) și vitamina B6 (metabolismul normal al proteinelor), alături de mineralele magneziu și zinc. Au rost când îți lipsesc.</p>
<h3>Ce vitamine ajută la creșterea masei musculare?</h3>
<p>Niciuna direct. În UE, mențiunea „contribuie la creșterea masei musculare” aparține proteinelor. Vitaminele au mențiuni despre funcționarea normală a organismului.</p>
<h3>Crește vitamina D masa musculară?</h3>
<p>Studiile pe sportivi nu au arătat asta: o meta-analiză a 11 studii nu a găsit un efect semnificativ asupra forței și puterii (${pubmed('37841405', 'Sist și colab., 2023')}). Mențiunea autorizată privește menținerea funcției normale a sistemului muscular.</p>
<h3>Cresc zincul și magneziul testosteronul?</h3>
<p>Mențiunea autorizată spune că zincul contribuie la menținerea concentrațiilor normale de testosteron din sânge, nu la creșterea lor. În studiul pe bărbați antrenați citat mai sus, suplimentul nu a schimbat hormonii față de placebo.</p>
<h3>Am nevoie de multivitamine dacă merg la sală?</h3>
<p>Nu neapărat, dacă mănânci variat. Un complex are rost în perioadele cu mâncare monotonă sau la recomandarea medicului.</p>

<p>Toate capsulele și complexele sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Sist M și colab. Effects of vitamin D supplementation on maximal strength and power in athletes: a systematic review and meta-analysis of randomized controlled trials. Front Nutr. 2023;10:1163313.', '37841405', '10.3389/fnut.2023.1163313'),
  src('Wilborn CD și colab. Effects of Zinc Magnesium Aspartate (ZMA) Supplementation on Training Adaptations and Markers of Anabolism and Catabolism. J Int Soc Sports Nutr. 2004;1(2):12-20.', '18500945', '10.1186/1550-2783-1-2-12'),
  src('Paulsen G și colab. Vitamin C and E supplementation alters protein signalling after a strength training session, but not muscle growth during 10 weeks of training. J Physiol. 2014;592(24):5391-408.', '25384788', '10.1113/jphysiol.2014.279950'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'vitamina-d-functia-musculara-sportivi', title: 'Vitamina D și funcția musculară la sportivi: ce spun studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-vitamina-d-functia-musculara-sportivi.jpg?v=1795323916', summary: 'În UE, vitamina D contribuie la menținerea funcției normale a sistemului muscular, dar meta-analizele pe sportivi sunt mixte.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta, împarți pe 3–5 mese, iar pudra proteică acoperă doar diferența.' },
]);

const META = {
  handle: 'vitamine-pentru-masa-musculara',
  title: 'Vitamine pentru masă musculară: ce pot și ce nu pot face',
  seoTitle: 'Vitamine pentru masă musculară: ce pot și ce nu pot face',
  seoDesc: 'Vitamine pentru masă musculară: nicio vitamină nu construiește mușchi. Ce mențiuni autorizate au vitamina D, B6, zincul și magneziul și când au rost.',
  summary: 'Nicio vitamină nu construiește masă musculară: în UE, mențiunea despre creșterea masei musculare aparține proteinelor. Vitamina D, vitamina B6, magneziul și zincul au mențiuni autorizate despre funcționarea normală a mușchilor și a metabolismului proteinelor și au rost când alimentația nu le acoperă sau când o analiză arată o lipsă.',
  keyword: 'vitamine pentru masă musculară',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:mentiuni-autorizate:vitamine-masa-musculara'],
  imageAlt: '',
  intrebariRadar: [
    'cele mai bune vitamine pentru masă musculară',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], [' lei', 'construiește mușchi rapid', 'crește testosteronul', 'anabolizant', 'majoritatea produselor'], ['cel mai bun', 'cele mai bune', 'crește testosteron']);
