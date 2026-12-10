// Lotul 6 (7.12.2026), N16: articol NOU „Suplimente când ții dietă la sală” (seo/RADAR-AI-PANEL-ACOPERIRE-2026-12-07.md, secțiunea 3).
// Întrebare din panel: „Ce suplimente să iau când țin dietă la sală?”. Absoarbe calendarul nr. 97, 107, 110 (EAA, creatină, BCAA în dietă).
// NU dublează: izolat-proteic-pentru-slabit (planul pe 8 săptămâni cu izolat) și batoane-proteice-dieta-slabit-integrezi (batoane). Aici e sinteza:
//   ce își păstrează rostul când mănânci mai puțin (proteină, creatină, vitamine/minerale), ce e opțional (EAA/BCAA) și ce nu intră pe listă.
// Fără promisiuni legate de greutate; nu se recomandă produse cu stimulente. Cuvântul din șablon „slăbi” e interzis, deci articolele vecine sunt legate cu alt text.
// Fapte de produs (paginile publice .js + Admin, 7.12.2026, toate disponibile):
//   pure-isolate-2000g: 23,5 g proteine și 97,3 kcal / porție de 27 g; 0,26 g carbohidrați, 0,26 g grăsimi; 74 porții; mențiunile despre proteine de pe pagină.
//   creatina-creapure: creatină monohidrată micronizată (Creapure®), porție 5 g, doza zilnică 3–5 g; 300 g (60 porții) / 500 g (100 porții).
//   eaa-aminoacizi-esentiali: 8 aminoacizi esențiali, 5350 mg / porție de 6 g, 21,4 kcal, 0,00 g carbohidrați; 1–3 porții pe zi; 83 porții.
//   daily-vitamin-formula: 30 plicuri, 1 plic/zi (5 tablete + 1 capsulă), în timpul mesei; vitamina D3 5 µg (100% VNR), vitamina C 650 mg (812,5%),
//     fier 7 mg (50%), zinc 2,5 mg (25%), calciu 320 mg (40%), magneziu 30 mg (8% VNR, sub pragul de 15%).
// Mențiuni (Reg. 432/2012): proteinele – menținerea masei musculare (formularea de pe pagina produsului); creatina 3 g/zi; vitamina C și vitamina D
//   (formulările folosite deja în repo). EUR-Lex nu a răspuns azi la curl, deci formulările sunt cele verificate anterior în repo, nu recitite azi.
// Studii: verificate azi (esummary + efetch): 26817506 (Longland 2016), 19927027 (Mettler 2010), 20537171 (Calton 2010).
//   Din bibliotecă (SURSE-PUBMED.md): 24092765 (Helms 2014), 28615996 (Kreider 2017), 28852372 (Wolfe 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const ISO = { handle: 'pure-isolate-2000g', title: 'Izolat proteic din zer Pure Isolate – 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMEPUREISOLATE_bourbonvanilla_2000g_front.jpg?v=1794828905' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  'Lista scurtă de suplimente în dietă la sală este: o pudră proteică (dacă nu ajungi la proteine din mâncare), creatină monohidrată și, la nevoie, un complex de vitamine și minerale.',
  'Proteinele contribuie la menținerea masei musculare; în deficit caloric, o recenzie pe sportivi a ajuns la aporturi mai mari decât în mod obișnuit (' + pubmed('24092765', 'Helms și colab., 2014') + ').',
  'Creatina nu se scoate în dietă: mențiunea autorizată (3 g pe zi) nu depinde de câte calorii mănânci.',
  'EAA și BCAA sunt opționale. Niciun supliment nu are o mențiune autorizată în UE pentru pierderea de grăsime.',
]);

const BODY = `<p><strong>Când ții dietă la sală, își păstrează rostul trei suplimente: o pudră proteică, dacă nu ajungi la necesarul de proteine din mâncare, creatina monohidrată, 3–5 g pe zi, și un complex de vitamine și minerale, dacă meniul tău a devenit restrâns. Restul este opțional. Deficitul caloric îl face mâncarea, nu un supliment.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce suplimente iei când ții dietă la sală: lista scurtă</a></li>
  <li><a href="#proteina">Proteina: primul lucru pe care îl păstrezi</a></li>
  <li><a href="#creatina">Creatina rămâne și în dietă</a></li>
  <li><a href="#vitamine">Vitamine și minerale: când mănânci mai puțin</a></li>
  <li><a href="#aminoacizi">EAA și BCAA în dietă: când au rost</a></li>
  <li><a href="#ce-nu">Ce nu îți trebuie</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce suplimente iei când ții dietă la sală: lista scurtă</h2>
<p>În dietă păstrezi suplimentele care acoperă ceva ce mâncarea redusă nu mai acoperă ușor: proteinele, creatina și, uneori, micronutrienții.</p>
${table(['Supliment', 'De ce rămâne în dietă', 'Ce are în spate'], [
  ['Pudră proteică (izolat sau concentrat din zer)', 'multe proteine la puține calorii, când mâncarea nu ajunge', 'mențiune autorizată: proteinele contribuie la menținerea masei musculare'],
  ['Creatină monohidrată', 'antrenamentul cu greutăți rămâne la fel de greu și în dietă', 'mențiune autorizată la 3 g pe zi'],
  ['Complex de vitamine și minerale', 'meniu mai mic și mai puțin variat', 'mențiuni autorizate pe fiecare vitamină sau mineral, de la 15% VNR'],
  ['EAA', 'opțional: o porție cu aminoacizi și puține calorii', 'fără mențiune autorizată'],
  ['BCAA', 'de obicei nu mai e nevoie, dacă mănânci destule proteine', 'fără mențiune autorizată'],
])}

${productBox(ISO, 'Izolat proteic din zer microfiltrat: 23,5 g de proteine și 97,3 kcal într-o porție de 27 g, cu 0,26 g carbohidrați și 0,26 g grăsimi. 74 de porții, 7 arome.', 'Vezi Pure Isolate')}

<h2 id="proteina">Proteina: primul lucru pe care îl păstrezi</h2>
<p>Proteina este suplimentul cu cel mai clar rost în dietă, pentru că are o mențiune de sănătate autorizată exact pe subiect: „Proteinele contribuie la menținerea masei musculare” (${REG}).</p>
<p>Câtă proteină? O recenzie sistematică pe sportivi slabi, antrenați cu greutăți, aflați în restricție calorică, a ajuns la un interval probabil de 2,3–3,1 g pe kilogram de masă fără grăsime pe zi, mai sus cu cât deficitul e mai mare (${pubmed('24092765', 'Helms și colab., 2014')}). Limitele: 13 studii, cu loturi mici.</p>
<p>Două studii controlate merg în aceeași direcție. La 20 de sportivi care au mâncat două săptămâni 60% din caloriile obișnuite, grupul cu aproximativ 2,3 g/kg de proteine a pierdut în medie 0,3 kg de masă slabă, față de 1,6 kg la grupul cu aproximativ 1,0 g/kg (${pubmed('19927027', 'Mettler și colab., 2010')}). La 40 de bărbați tineri, într-un deficit de aproximativ 40% și cu antrenament intens șase zile pe săptămână, grupul cu 2,4 g/kg a avut după patru săptămâni mai multă masă slabă decât grupul cu 1,2 g/kg (${pubmed('26817506', 'Longland și colab., 2016')}). Sunt studii scurte, pe bărbați tineri; în viața reală diferențele pot fi mai mici.</p>
<p>Practic: calculezi ținta zilei cu ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>, vezi cât iei din mâncare și acoperi diferența cu pudră. Un izolat are avantajul caloriilor: o porție de <a href="/products/pure-isolate-2000g">Pure Isolate</a> aduce 23,5 g de proteine la 97,3 kcal. Cum îl folosești săptămână cu săptămână am scris în <a href="/blogs/news/izolat-proteic-pentru-slabit">planul de 8 săptămâni cu izolat proteic</a>.</p>

<h2 id="creatina">Creatina rămâne și în dietă</h2>
<p>Creatina nu se scoate când începi dieta, pentru că rolul ei ține de antrenament, nu de calorii. Mențiunea autorizată spune: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}); efectul benefic se obține la un consum zilnic de 3 g.</p>
<p>Seriile grele sunt exact genul de efort scurt și intens din mențiune. Poziția Societății Internaționale de Nutriție Sportivă descrie creatina monohidrată drept forma cea mai studiată și bine tolerată de adulții sănătoși (${pubmed('28615996', 'Kreider și colab., 2017')}).</p>
<p>Un singur lucru te poate încurca: cântarul. Creatina reține apă în mușchi, așa că greutatea poate urca puțin în primele săptămâni, fără legătură cu grăsimea. Detaliile sunt în articolul <a href="/blogs/news/creatina-si-retentia-de-apa">creatina și retenția de apă</a>. La <a href="/products/creatina-creapure">Creatina Creapure®</a>, porția este de 5 g de pulbere, iar doza zilnică recomandată este de 3–5 g, amestecată în apă sau direct în shake-ul proteic.</p>

<h2 id="vitamine">Vitamine și minerale: când mănânci mai puțin</h2>
<p>Un complex de vitamine și minerale are sens în dietă atunci când meniul tău s-a micșorat și s-a simplificat, nu ca regulă pentru toată lumea.</p>
<p>O analiză a meniurilor recomandate de patru diete populare a găsit că niciuna nu acoperea doar din mâncare necesarul pentru toți cei 27 de micronutrienți urmăriți; în medie, erau acoperiți aproximativ 12 din 27 (${pubmed('20537171', 'Calton, 2010')}). Limita: sunt meniuri calculate pe hârtie, nu analize la oameni reali.</p>
<p>Întâi variezi mâncarea: legume, fructe, lactate, ouă, pește. Dacă tot rămân goluri, un complex le completează. <a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a> are 30 de plicuri, câte unul pe zi, în timpul mesei. Un plic aduce, între altele, 5 µg de vitamina D3 (100% VNR), 650 mg de vitamina C, 7 mg de fier (50% VNR) și 2,5 mg de zinc (25% VNR). Două mențiuni autorizate care contează la sală: vitamina D contribuie la menținerea funcției normale a sistemului muscular, iar vitamina C contribuie la reducerea oboselii și extenuării (${REG}).</p>

<h2 id="aminoacizi">EAA și BCAA în dietă: când au rost</h2>
<p>EAA și BCAA sunt opționale în dietă și nu înlocuiesc proteina completă. Nu au mențiuni de sănătate autorizate în UE, deci nu li se poate atribui păstrarea mușchilor.</p>
<p>EAA pot avea un rost practic: o băutură cu gust și cu puține calorii în timpul antrenamentului. O porție de 6 g de <a href="/products/eaa-aminoacizi-esentiali">EAA</a> are 5350 mg de aminoacizi esențiali, 21,4 kcal și 0 g carbohidrați; eticheta indică 1–3 porții pe zi.</p>
<p>BCAA sunt doar trei dintre aminoacizii esențiali. O recenzie a studiilor pe oameni conchide că, luați singuri, nu pot susține un răspuns anabolic real, pentru că lipsesc ceilalți aminoacizi esențiali (${pubmed('28852372', 'Wolfe, 2017')}). Dacă îți atingi ținta de proteine, BCAA adaugă puțin; diferențele sunt explicate în <a href="/blogs/news/bcaa-vs-eaa">BCAA vs EAA</a>.</p>

<h2 id="ce-nu">Ce nu îți trebuie</h2>
<p>Nu îți trebuie niciun supliment care promite că face dieta în locul tău. În lista mențiunilor de sănătate autorizate în UE nu există niciuna care să atribuie unui supliment pierderea de grăsime.</p>
<ul>
  <li><strong>Produsele cu stimulente</strong> (cafeină, sinefrină), vândute ca „arzătoare”: nu fac parte din lista de mai sus și nu le recomandăm ca parte a unei diete. Cafeina nu are mențiuni de sănătate autorizate.</li>
  <li><strong>Mai multe pudre cu același rol:</strong> o proteină plus EAA plus BCAA înseamnă de trei ori aceiași aminoacizi.</li>
</ul>
<p>Vezi și <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">suplimente pentru sală: ce îți trebuie la început</a> sau colecția de <a href="/collections/suplimente-sala">suplimente de sală</a>.</p>

${productBox(CREA, 'Un singur ingredient: creatină monohidrată micronizată (Creapure®), fără arome sau îndulcitori. Porție de 5 g; doza zilnică recomandată este de 3–5 g.', 'Vezi Creatina Creapure®')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente să iau când țin dietă la sală?</h3>
<p>O pudră proteică, dacă nu ajungi la proteine din mâncare, creatină monohidrată, 3–5 g pe zi, și un complex de vitamine și minerale, dacă meniul tău e restrâns. EAA sunt opționale. Deficitul caloric vine din mâncare, nu dintr-un supliment.</p>
<h3>Pot lua creatină când țin dietă?</h3>
<p>Da. Mențiunea autorizată pentru creatină (3 g pe zi) se referă la eforturile scurte și intense și nu depinde de calorii. Cântarul poate urca puțin la început, din apa reținută în mușchi.</p>
<h3>Câtă proteină îmi trebuie în deficit caloric?</h3>
<p>Mai multă decât de obicei. O recenzie pe sportivi slabi, antrenați, indică probabil 2,3–3,1 g pe kilogram de masă fără grăsime pe zi (${pubmed('24092765', 'Helms și colab., 2014')}).</p>
<h3>Am nevoie de EAA sau BCAA în dietă?</h3>
<p>Nu neapărat. Dacă mănânci destule proteine complete, primești deja toți aminoacizii esențiali. EAA pot fi o băutură cu puține calorii la antrenament.</p>
<h3>Am nevoie de multivitamine când mănânc mai puțin?</h3>
<p>Doar dacă meniul tău e mic și repetitiv. Întâi variezi mâncarea, apoi completezi. Dacă bănuiești o carență, mergi la medic.</p>`;

const SOURCES = sources([
  src('Helms ER și colab. A systematic review of dietary protein during caloric restriction in resistance trained lean athletes: a case for higher intakes. Int J Sport Nutr Exerc Metab. 2014;24(2):127-38.', '24092765', '10.1123/ijsnem.2013-0054'),
  src('Mettler S și colab. Increased protein intake reduces lean body mass loss during weight loss in athletes. Med Sci Sports Exerc. 2010;42(2):326-37.', '19927027', '10.1249/MSS.0b013e3181b2ef8e'),
  src('Longland TM și colab. Higher compared with lower dietary protein during an energy deficit combined with intense exercise promotes greater lean mass gain and fat mass loss: a randomized trial. Am J Clin Nutr. 2016;103(3):738-46.', '26817506', '10.3945/ajcn.115.119339'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  src('Calton JB. Prevalence of micronutrient deficiency in popular diet plans. J Int Soc Sports Nutr. 2010;7:24.', '20537171', '10.1186/1550-2783-7-24'),
  src('Wolfe RR. Branched-chain amino acids and muscle protein synthesis in humans: myth or reality? J Int Soc Sports Nutr. 2017;14:30.', '28852372', '10.1186/s12970-017-0184-9'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta, împarți pe mese, iar pudra proteică acoperă doar diferența.' },
  { handle: 'ce-este-creatina', title: 'Ce este creatina: la ce ajută, beneficii, doză și mituri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ce-este-creatina.jpg?v=1794568247', summary: 'Creatina monohidrată, 3–5 g pe zi, și ce spune mențiunea autorizată în UE.' },
]);

const META = {
  handle: 'suplimente-in-dieta-la-sala',
  title: 'Suplimente în dietă la sală: ce păstrezi și ce nu',
  seoTitle: 'Suplimente în dietă la sală: ce păstrezi și ce nu',
  seoDesc: 'Ce suplimente iei când ții dietă la sală: proteină, creatină, vitamine și minerale. Câtă proteină în deficit caloric, când au rost EAA și ce nu trebuie.',
  summary: 'Când ții dietă la sală, își păstrează rostul o pudră proteică (proteinele contribuie la menținerea masei musculare), creatina monohidrată, 3–5 g pe zi, și un complex de vitamine și minerale, dacă meniul e restrâns. EAA și BCAA sunt opționale, iar deficitul caloric vine din mâncare, nu dintr-un supliment.',
  keyword: 'suplimente în dietă la sală',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:cum-alegi:suplimente-in-dieta'],
  imageAlt: 'Sportivă în echipament roșu Prime, în sala de forță, cu un produs Prime în mână și brațul flexat',
  intrebariRadar: ['Ce suplimente să iau când țin dietă la sală?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['topește', 'kilograme în', 'definire garantat', 'arde '], ['grăsim', 'arzător']);
