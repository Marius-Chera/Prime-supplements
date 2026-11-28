// Rescrierea articolului crema-de-orez-dimineata (29.11.2026, aprobat de Marius: „Da, primele 5”).
// Problema veche: construit pe „rutina matinală pentru energie”, „energie rapidă”, „refacere”, „somn”, „combustibil curat”,
// 50 g cu apă fierbinte (eticheta spune 45 g cu 150–200 ml lichid rece), link fără legătură spre taurină, alt text cu „omega 9 6 3 … Energie”.
// Unghi nou: crema de orez la micul dejun – preparare (apă/lapte, cu proteină în bol), porția de pe etichetă, valori per porție,
// combinații, dimineața vs seara fără promisiuni, idei rapide. Nu canibalizează: cum-se-prepara-crema-de-orez (preparare generală),
// cum-alegi-crema-de-orez (alegere), retete-crema-orez-6-idei-dulci-proteice (rețete), crema-orez-inainte-antrenament-cand-cat-mananci (antrenament).
// Fapte de produs: metafield-urile custom.ingrediente / custom.detalii_produs / custom.curiozitati ale crema-de-orez-tort-de-ciocolata
// și custom.ingrediente / custom.detalii_produs ale prime-whey-2000g, citite prin Admin API pe 29.11.2026.
// Mențiunea UE folosită: proteinele contribuie la creșterea masei musculare – DOAR pentru proteina din zer adăugată
// (Prime Whey: 24,4 g proteine / 120,9 kcal = ~81% din energie, peste pragul de 12% pentru „sursă de proteine”);
// crema de orez singură are 4,2 g proteine / 155,8 kcal = ~11%, deci NU primește mențiunea.
// Studii verificate cu esummary + efetch pe 29.11.2026.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };

const META = {
  handle: 'crema-de-orez-dimineata',
  id: 'gid://shopify/Article/1024780697975',
  title: 'Crema de orez dimineața: cum o pregătești la micul dejun',
  seoTitle: 'Crema de orez dimineața: cum o pregătești la micul dejun',
  seoDesc: 'Crema de orez dimineața, pas cu pas: porția de 45 g cu apă sau lapte rece, cum adaugi proteina în bol, valorile pe porție și 5 idei rapide de mic dejun.',
  summary: 'Crema de orez dimineața se pregătește fără fierbere: 45 g de pudră (o măsură) cu 150–200 ml de apă sau lapte rece, amestecate până devin cremă. La micul dejun o completezi cu o porție de proteină din zer și cu fructe sau unt de arahide.',
  keyword: 'crema de orez dimineata',
  imageAlt: 'Tort de ciocolată cu banderola Crema de orez Chocolate Cake, într-o lumină de dimineață și una de seară',
};

const SHORT = [
  'Porția de pe etichetă este 45 g (o măsură) de pudră, cu 150–200 ml de apă sau lapte rece, fără fierbere.',
  'O porție de cremă de orez tort de ciocolată are 155,8 kcal, 32,6 g glucide, 4,2 g proteine și 0,65 g grăsimi.',
  'Ca să ai și proteine la micul dejun, adaugi o porție de proteină din zer în bol: de exemplu 30 g de Prime Whey, cu 24,4 g de proteine.',
  'Eticheta nu fixează o oră: crema de orez merge dimineața, la prânz sau seara; contează ce încape în ziua ta.',
];

const BODY = `<p><strong>Crema de orez dimineața se pregătește în două minute, fără foc: amesteci 45 g de pudră (o măsură) cu 150–200 ml de apă sau lapte rece până devine cremoasă.</strong> Crema de orez este o pudră din făină de orez pregelatinizată, adică gătită și uscată dinainte, de aceea se leagă direct cu lichidul rece. Pentru un mic dejun complet, adaugi în bol o porție de proteină din zer și fructe.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cum-o-pregatesti">Cum pregătești crema de orez dimineața</a></li>
  <li><a href="#portia-si-valorile">Porția de pe etichetă și valorile nutriționale</a></li>
  <li><a href="#cu-proteina">Crema de orez cu proteină în bol</a></li>
  <li><a href="#combinatii">Cu ce combini crema de orez la micul dejun</a></li>
  <li><a href="#idei-rapide">5 idei rapide de mic dejun</a></li>
  <li><a href="#dimineata-sau-seara">Dimineața sau seara: contează ora?</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cum-o-pregatesti">Cum pregătești crema de orez dimineața</h2>
<p>Crema de orez dimineața se face cu o măsură de pudră (45 g) și 150–200 ml de lichid rece, amestecate cu lingura sau în shaker. Nu se fierbe: amidonul este deja gătit, conform descrierii de pe etichetă.</p>
<ol>
  <li>Pui 45 g de pudră (o măsură) într-un bol.</li>
  <li>Torni 150–200 ml de apă sau lapte rece, puțin câte puțin.</li>
  <li>Amesteci 30–60 de secunde și lași bolul un minut să se îngroașe.</li>
</ol>
<p>Cu 150 ml iese densă, ca o budincă; cu 200 ml iese mai fluidă. Dacă vrei o variantă caldă iarna, încălzești laptele, îl iei de pe foc și abia apoi amesteci pudra. Varianta în shaker e în ghidul <a href="/blogs/news/cum-se-prepara-crema-de-orez">cum se prepară crema de orez</a>. Cu apă obții exact valorile de pe etichetă; cu lapte, de vacă sau vegetal, adaugi și valorile laptelui.</p>

<h2 id="portia-si-valorile">Porția de pe etichetă și valorile nutriționale</h2>
<p>O porție este de 45 g, adică o măsură, iar tubul de 1 kg are 22 de porții, deci aproximativ 22 de mic dejunuri. Valorile de mai jos sunt cele din declarația nutrițională a aromei tort de ciocolată, pentru pudra preparată cu apă.</p>
${table(['Pe porție', 'Crema de orez (45 g)', 'Prime Whey (30 g)', 'Bolul împreună (calcul aproximativ)'], [
  ['Valoare energetică', '155,8 kcal', '120,9 kcal', '≈ 277 kcal'],
  ['Glucide', '32,6 g (zaharuri 0,3 g)', '1,3 g (zaharuri 1,3 g)', '≈ 33,9 g'],
  ['Proteine', '4,2 g', '24,4 g', '≈ 28,6 g'],
  ['Grăsimi', '0,65 g', '2,0 g', '≈ 2,7 g'],
  ['Fibre', '1,4 g', '0 g', '1,4 g'],
])}
<p>La Prime Whey valorile sunt ale aromei Bourbon Vanilla (celelalte arome au în jur de 24 g de proteine). Bolul e calculat cu apă; laptele și fructele se adună separat.</p>
<p>Crema de orez tort de ciocolată are pe etichetă „fără zaharuri adăugate”: cele 0,3 g de zaharuri sunt prezente în mod natural, iar gustul dulce vine de la sucraloză și acesulfam-K. Eticheta mai declară că poate conține urme de lapte, ou, soia, grâu și pește. Despre partea de glucide am scris separat: <a href="/blogs/news/crema-orez-glicemia-inseamna-indicele-glicemic">crema de orez și indicele glicemic</a>; tabelul internațional arată valori foarte diferite între preparatele din orez (${pubmed('12081815', 'Foster-Powell și colab., 2002')}).</p>

${productBox(P, 'Cremă de orez instant din făină de orez pregelatinizată, cu cacao; fără zaharuri adăugate. Tub de 1 kg, 22 de porții de 45 g, se prepară cu apă sau lapte rece.', 'Vezi produsul')}

<h2 id="cu-proteina">Crema de orez cu proteină în bol</h2>
<p>Crema de orez are puține proteine (4,2 g pe porție), așa că la micul dejun o completezi cu o porție de proteină din zer amestecată direct în bol, dizolvată întâi în puțin lichid rece, ca să nu facă cocoloașe.</p>
<ul>
  <li>Prepari crema de orez cu 150 ml de lichid, ca să rămână densă după ce adaugi proteina.</li>
  <li>Dizolvi o măsură de <a href="/products/prime-whey-2000g">Prime Whey</a> (30 g) în 40–50 ml de apă sau lapte.</li>
  <li>Torni peste cremă și amesteci până se omogenizează.</li>
</ul>
<p>Proteinele contribuie la creșterea și la menținerea masei musculare (${REG}); mențiunea se referă la proteina din zer adăugată, nu la crema de orez singură. Ghidul Societății Internaționale de Nutriție Sportivă (ISSN) recomandă 1,4–2,0 g de proteine pe kilogram pe zi pentru majoritatea celor care fac sport și 20–40 g pe masă, distribuite la intervale de 3–4 ore (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
<p>De ce contează proteina dimineața? Într-un studiu mic, pe 8 adulți sănătoși, aceeași cantitate zilnică de proteine împărțită egal pe trei mese (aproximativ 30 g la fiecare) a dus la o sinteză a proteinelor musculare pe 24 de ore cu 25% mai mare decât atunci când micul dejun avea doar aproximativ 11 g și cina 63 g (${pubmed('24477298', 'Mamerow și colab., 2014')}). Limita: 7 zile, 8 oameni, fără antrenament. Dacă vrei să-ți calculezi necesarul, folosește ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină îți trebuie pe zi</a>.</p>
<p>Ambele produse sunt și în <a href="/products/pachet-mic-dejun-proteic-prime-whey-2kg-crema-de-orez">Pachetul Mic Dejun Proteic</a>.</p>

<h2 id="combinatii">Cu ce combini crema de orez la micul dejun</h2>
<p>Crema de orez se combină cu o proteină, un fruct și, dacă vrei, puțină grăsime, ca să ai un mic dejun complet.</p>
<ul>
  <li><strong>Proteină din zer:</strong> 30 g; aromele Toffee Chocolate sau Chocolate Coconut merg cu tortul de ciocolată.</li>
  <li><strong>Fructe:</strong> fructe de pădure, banană feliată sau măr ras, puse deasupra după ce crema s-a îngroșat.</li>
  <li><strong>Unt de arahide:</strong> o linguriță amestecată la final sau pusă deasupra; citește pe borcan cât adaugă.</li>
  <li><strong>Iaurt grecesc sau brânză de vaci:</strong> în straturi, dacă preferi proteina din alimente.</li>
</ul>
<p>La sportivii cu care lucrăm vedem des un bol mare cu fructe și miere, aproape fără proteine; pentru un necesar proteic mare, proteina adăugată contează la totalul zilei.</p>

<h2 id="idei-rapide">5 idei rapide de mic dejun</h2>
<p>Toate pornesc de la 45 g de cremă de orez cu 150 ml de lichid rece și se fac în 3–5 minute.</p>
${table(['Ideea', 'Ce pui în bol', 'Pentru cine'], [
  ['Bol de ciocolată cu proteină', 'cremă tort de ciocolată + 30 g Prime Whey ciocolată + fructe de pădure', 'micul dejun de zi cu zi'],
  ['Banană și unt de arahide', 'cremă fără aromă sau tort de ciocolată + ½ banană + 1 linguriță unt de arahide', 'cine vrea un bol mai consistent'],
  ['Pahar cu straturi', 'cremă + iaurt grecesc + fructe, în straturi, într-un borcan', 'micul dejun luat la birou'],
  ['Varianta caldă', 'cremă amestecată în lapte încălzit, luat de pe foc + scorțișoară', 'diminețile reci'],
  ['Shake de băut', 'cremă + Prime Whey + 300 ml lapte, în shaker', 'când ești pe fugă'],
])}
<p>Pentru deserturi, clătite și varianta „overnight” pregătită de seara, găsești pașii în <a href="/blogs/news/retete-crema-orez-6-idei-dulci-proteice">rețete cu cremă de orez: 6 idei dulci și proteice</a>.</p>

<h2 id="dimineata-sau-seara">Dimineața sau seara: contează ora?</h2>
<p>Eticheta cremei de orez nu fixează un moment din zi: o poți mânca dimineața, la prânz sau seara, ca parte din totalul zilei. Dimineața e doar varianta cea mai comodă.</p>
<p>Nici micul dejun în sine nu e obligatoriu. O meta-analiză pe 13 studii randomizate a găsit că participanții care au luat micul dejun au mâncat în medie cu aproximativ 260 kcal mai mult pe zi decât cei care l-au sărit, iar autorii spun că studiile au fost scurte și de calitate scăzută (${pubmed('30700403', 'Sievert și colab., 2019')}). Mănânci dimineața dacă ți se potrivește programului.</p>
<p>Dacă te antrenezi dimineața devreme, întrebarea devine alta: cât timp lași între masă și sală și cât mănânci. Poziția ISSN despre momentul meselor discută exact aceste intervale (${pubmed('28919842', 'Kerksick și colab., 2017')}), iar noi le-am aplicat în ghidul <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">crema de orez înainte de antrenament</a>. Seara, o poți mânca drept desert rece, în aceeași porție de 45 g.</p>

<p>La o porție pe zi, tubul de 1 kg îți ajunge aproximativ trei săptămâni; Prime Whey 2 kg are 66 de porții de 30 g. Livrarea este gratuită la comenzile de peste 300 de lei, iar crema de orez tort de ciocolată are nota 4,92 din 5, din 39 de recenzii.</p>

${productBox(P, 'Aroma tort de ciocolată: 45 g pe porție, cu 150–200 ml de apă sau lapte rece.', 'Comandă crema de orez')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Cum se prepară crema de orez dimineața?</h3>
<p>Amesteci 45 g de pudră cu 150–200 ml de apă sau lapte rece, fără fierbere, și lași bolul un minut să se îngroașe.</p>
<h3>Câtă cremă de orez mănânci la micul dejun?</h3>
<p>Porția de pe etichetă este de 45 g, cu 155,8 kcal și 32,6 g de glucide la aroma tort de ciocolată.</p>
<h3>Se poate pune proteină în crema de orez?</h3>
<p>Da. Dizolvi întâi proteina în puțin lichid rece și o amesteci în crema deja legată, ca să nu facă cocoloașe.</p>
<h3>Crema de orez se face cu apă caldă?</h3>
<p>Modul de preparare de pe etichetă folosește apă sau lapte rece. Pentru o variantă caldă, încălzești laptele, îl iei de pe foc și abia apoi amesteci pudra.</p>
<h3>Crema de orez e mai bună dimineața sau seara?</h3>
<p>Eticheta nu recomandă o oră anume. O mănânci când ți se potrivește programului; contează porția și ce mai mănânci în ziua respectivă.</p>

<p>Toate aromele și varianta fără aromă găsești în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>`;

const SOURCES = [
  { cite: 'Jäger R, Kerksick CM, Campbell BI și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', pmid: '28642676', doi: '10.1186/s12970-017-0177-8' },
  { cite: 'Mamerow MM, Mettler JA, English KL și colab. Dietary protein distribution positively influences 24-h muscle protein synthesis in healthy adults. J Nutr. 2014;144(6):876-80.', pmid: '24477298', doi: '10.3945/jn.113.185280' },
  { cite: 'Sievert K, Hussain SM, Page MJ și colab. Effect of breakfast on weight and energy intake: systematic review and meta-analysis of randomised controlled trials. BMJ. 2019;364:l42.', pmid: '30700403', doi: '10.1136/bmj.l42' },
  { cite: 'Kerksick CM, Arent S, Schoenfeld BJ și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', pmid: '28919842', doi: '10.1186/s12970-017-0189-4' },
  { cite: 'Foster-Powell K, Holt SH, Brand-Miller JC. International table of glycemic index and glycemic load values: 2002. Am J Clin Nutr. 2002;76(1):5-56.', pmid: '12081815', doi: '10.1093/ajcn/76.1.5' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cum-se-prepara-crema-de-orez', title: 'Cum se prepară crema de orez?', img: A + 'Crema_De_Orez.png?v=1792048069', summary: 'Pașii de bază, cu apă sau lapte, în bol sau în shaker, fără fierbere.' },
  { handle: 'retete-crema-orez-6-idei-dulci-proteice', title: 'Rețete cu cremă de orez: 6 idei dulci și proteice, fără foc', img: A + 'blog-retete-crema-orez-6-idei-dulci-proteice.jpg?v=1792296778', summary: 'Budincă, pahar cu straturi, clătite și overnight, din 45 g de pudră.' },
  { handle: 'crema-orez-inainte-antrenament-cand-cat-mananci', title: 'Crema de orez înainte de antrenament: când și cât mănânci', img: A + 'blog-crema-orez-inainte-antrenament-cand-cat-mananci.jpg?v=1792059886', summary: 'Intervalul dintre masă și sală și porția potrivită pentru greutatea ta.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['energi', 'refacer', 'somn', 'sursă de', 'rezultat', 'face efect', 'combustibil', 'fără gluten', 'sățio', 'sătul', 'digest', 'prime ', 'recuper']);
