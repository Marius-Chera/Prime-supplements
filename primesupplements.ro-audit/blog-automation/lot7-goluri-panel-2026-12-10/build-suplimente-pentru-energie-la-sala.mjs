// Lotul 7 (10.12.2026), extindere, nr. 43: articol NOU. Căutări Google: „suplimente pentru energie la sală”, „suplimente pentru energie și forță”.
// Handle verificat azi în Admin API: nu există. Unghi: „energie” înseamnă trei lucruri diferite pe o etichetă (calorii din carbohidrați,
//   cafeină = stimulent fără mențiune autorizată, creatină = mențiune la 3 g/zi) plus vitaminele cu „metabolism energetic normal”.
// Anti-dublură (citite azi): pre-workout-ce-contine-cum-alegi (lot 5, programat 13.12: ingredientele și dozele unui pre-workout),
//   ce-este-un-pre-workout-fara-cofeina, pre-workout-cu-creatina, cluster-insulin-bomb-zilele-cardio-forta, cum-se-ia-creatina:
//   aici doar se leagă (cele publicate), nu se repetă. Nu există articol publicat sau programat pe „energie la sală”.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   nitrox (Nitrox 3D, 500 g, 25 porții de 20 g): cafeină 200 mg, L-citrulină 6000 mg, tri-creatină citrat 2000 mg, vitamina B12 0,8 µg (32% DZR),
//     acid nicotinic 0,30 mg (3% DZR), zinc 40 mg; 250–300 ml apă rece, cu 20–30 min înainte; prima dată 10 g; nu sub 18 ani, sarcină, alăptare,
//     sensibili la cafeină; nu cu cafea, energizante sau alte produse cu cafeină.
//   combat-pro (500 g, 22 porții de 22 g): cafeină 300 mg + sinefrină 30 mg; o porție pe zi.
//   nitrox-no-stim (660 g, 30 porții de 22 g): cafeina și sinefrina nu apar în listă; creatină monohidrată 2200 mg, niacină 35 mg (218,8% VNR),
//     vitamina B12 0,7 µg (28,0% VNR), 36,3 kcal; nu sub 18 ani, sarcină, alăptare.
//   cluster-bomb-1000g (33 porții de 30 g): 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal, sodiu 366 mg, potasiu 369 mg, creatină monohidrată
//     2400 mg; 300–400 ml apă, pe parcursul antrenamentului; cafeina nu apare în listă.
//   creatina-creapure (300 g / 500 g): un singur ingredient, porție 5 g, doza zilnică 3–5 g; nu sub 18 ani, sarcină, alăptare.
// Mențiuni (Reg. 432/2012, text RO citit azi de pe publications.europa.eu, CELEX 32012R0432): creatina (3 g/zi, adulți cu exerciții de mare
//   intensitate), „Niacina contribuie la metabolismul energetic normal”, „Vitamina B12 contribuie la metabolismul energetic normal”,
//   soluțiile carbohidrați – electroliți (condiții: 80–350 kcal/L din carbohidrați, sodiu 460–1150 mg/L, osmolalitate 200–330 mOsm/kg).
//   Cafeina/cofeina NU apare deloc în regulament. Mențiunea pentru soluțiile carbohidrați – electroliți NU e atribuită Cluster Bomb:
//   eticheta nu declară osmolalitatea.
// Studii recitite azi (esummary + rezumat): 33388079 (Guest 2021), 28605236 (Verster 2018, reperele EFSA), 35215506 (Henselmans 2022),
//   8828669 (Hultman 1996), 17430086 (Brosnan 2007), 28615996 (Kreider 2017, nefolosit în text).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const STIM = { handle: 'nitrox', title: 'Supliment pre-antrenament Nitrox 3D – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_NITROX3D_Cherry_500g_front.jpg?v=1794828862' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  '„Energie” pe o etichetă poate însemna calorii (carbohidrați), un stimulent (cafeină) sau rezerva pentru eforturi scurte (creatină).',
  'Cafeina nu are nicio mențiune de sănătate autorizată în UE; creatina are una, la un consum zilnic de 3 g.',
  'Aduni cafeina din toată ziua: reperul EFSA pentru adultul sănătos este 400 mg pe zi, din toate sursele.',
  'Dacă ești obosit mereu, nu doar la sală, nu cauți un supliment mai tare: vorbești cu medicul.',
]);

const BODY = `<p><strong>Suplimentele pentru energie la sală sunt de trei feluri: cele care aduc calorii din carbohidrați, cele cu cafeină, care este un stimulent, și creatina, folosită pentru eforturi scurte și intense. În UE, cafeina nu are nicio mențiune de sănătate autorizată, iar creatina are una, la 3 g pe zi. Înaintea oricărei pudre contează masa de dinainte și somnul.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente pentru sală. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „energie” pe eticheta unui supliment</a></li>
  <li><a href="#cafeina">Cafeina: stimulent, fără mențiuni autorizate</a></li>
  <li><a href="#carbohidrati">Carbohidrații: energia în sens de calorii</a></li>
  <li><a href="#creatina">Creatina: pentru energie și forță în eforturi scurte</a></li>
  <li><a href="#vitamine">Vitaminele cu „metabolism energetic normal”</a></li>
  <li><a href="#cum-alegi">Cum alegi, după ora și durata antrenamentului</a></li>
  <li><a href="#medic">Când problema nu e suplimentul</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „energie” pe eticheta unui supliment</h2>
<p>Pe eticheta unui supliment, „energie” are un singur sens măsurabil: valoarea energetică, în kilocalorii. Ce simți ca „energie” după un pre-workout vine de obicei de la cafeină, un stimulent fără calorii.</p>
${table(['Tip de supliment', 'Ce aduce', 'Mențiune autorizată în UE', 'Exemplu din gama noastră (per porție)'], [
  ['Băutură cu carbohidrați', 'calorii din carbohidrați', 'doar pentru soluțiile carbohidrați – electroliți care îndeplinesc condițiile din regulament', 'Cluster Bomb: 19,9 g carbohidrați, 91,5 kcal la 30 g'],
  ['Pre-workout cu cafeină', 'un stimulent', 'niciuna pentru cafeină', 'Nitrox 3D: 200 mg cafeină la 20 g'],
  ['Creatină', 'creatină pentru rezerva de fosfocreatină din mușchi', 'da, la un consum zilnic de 3 g', 'Creatină Creapure®: 5 g, un singur ingredient'],
  ['Vitamine din grupul B', 'vitamine, fără calorii', '„contribuie la metabolismul energetic normal”', 'Nitrox No-Stim: niacină 35 mg (218,8% VNR)'],
])}

<h2 id="cafeina">Cafeina: stimulent, fără mențiuni autorizate</h2>
<p>Cafeina este ingredientul care dă senzația de „energie” dintr-un pre-workout, dar în ${REG} nu există nicio mențiune de sănătate pentru ea.</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă (ISSN) notează că studiile au folosit de regulă 3–6 mg de cafeină pe kilogram de greutate, că răspunsul diferă de la om la om și că dozele de 9 mg/kg vin cu multe efecte nedorite (${pubmed('33388079', 'Guest și colab., 2021')}). La 70 kg, 3 mg/kg înseamnă 210 mg (calcul).</p>
<p>Reperul Autorității Europene pentru Siguranța Alimentară (EFSA) pentru adultul sănătos este de 400 mg de cafeină pe zi, din toate sursele, așa cum îl rezumă o recenzie a consumului de cafeină (${pubmed('28605236', 'Verster și Koenig, 2018')}).</p>
<ul>
  <li><a href="/products/nitrox">Nitrox 3D</a>: 200 mg de cafeină pe porția de 20 g, băută cu 20–30 de minute înainte de antrenament; prima dată, jumătate de porție.</li>
  <li><a href="/products/combat-pro">Combat Pro</a>: 300 mg de cafeină și 30 mg de sinefrină pe porția de 22 g, o porție pe zi.</li>
  <li>Eticheta Nitrox 3D: nu se recomandă sub 18 ani, femeilor însărcinate sau care alăptează și persoanelor sensibile la cafeină; nu se combină cu cafea sau băuturi energizante.</li>
</ul>
<p>Dacă ai tensiune mare, o problemă de inimă sau iei un tratament, întrebi medicul înainte de orice produs cu cafeină.</p>

${productBox(STIM, 'Pre-workout cu cafeină: 200 mg de cafeină, 6000 mg L-citrulină și 2000 mg beta-alanină pe porția de 20 g. Tub de 500 g, 25 de porții. Conține cafeină; nu se recomandă copiilor sau femeilor însărcinate.', 'Vezi Nitrox 3D')}

<h2 id="carbohidrati">Carbohidrații: energia în sens de calorii</h2>
<p>Carbohidrații sunt singurii din această listă care aduc energie în sensul de pe etichetă, adică aproximativ 4 kcal pe gram.</p>
<p>O analiză sistematică a 49 de studii despre carbohidrați și antrenamentul de forță a găsit că, pe termen scurt, un aport mai mare nu a îmbunătățit performanța în 13 studii și a îmbunătățit-o în 6, mai ales acolo unde grupul de control era nemâncat și antrenamentul avea peste 10 seturi pe grupă musculară (${pubmed('35215506', 'Henselmans și colab., 2022')}).</p>
<p>Practic: după o masă normală, apa ajunge pentru o oră de sală. O băutură cu carbohidrați are rost la sesiuni lungi, la două antrenamente pe zi sau când vii nemâncat. <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați, din care 0,44 g zaharuri, și 91,5 kcal la porția de 30 g, plus 366 mg de sodiu și 369 mg de potasiu, conform etichetei. Se amestecă în 300–400 ml de apă și se bea pe parcursul antrenamentului.</p>
<p>Regulamentul are o mențiune pentru „soluțiile carbohidrați – electroliți”, care „contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite”. Ea cere, printre altele, o osmolalitate de 200–330 mOsm/kg; eticheta Cluster Bomb nu o declară, așa că nu îi atribuim mențiunea. Modul de folosire este în ghidul <a href="/blogs/news/cluster-insulin-bomb-zilele-cardio-forta">Cluster Bomb în zilele de cardio și forță</a>.</p>

<h2 id="creatina">Creatina: pentru energie și forță în eforturi scurte</h2>
<p>Creatina este suplimentul cu mențiune autorizată pentru cine caută „energie și forță”: ${REG} spune „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”. Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină.</p>
<p>În mușchi, creatina și fosfocreatina funcționează ca o rezervă pentru refacerea ATP-ului (${pubmed('17430086', 'Brosnan și Brosnan, 2007')}). Nu este un stimulent. Într-un studiu pe 31 de bărbați, 3 g pe zi au crescut creatina totală din mușchi cu aproximativ 20% în 28 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}).</p>
<p>De aceea se ia zilnic. <a href="/products/creatina-creapure">Creatina Creapure® monohidrată</a> are un singur ingredient, porția de 5 g și doza zilnică de 3–5 g pe etichetă. Adună creatina din toate produsele: o porție de Cluster Bomb are 2400 mg, iar una de Nitrox No-Stim, 2200 mg. Dozele sunt explicate în ghidul <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a> și în <a href="/blogs/news/pre-workout-cu-creatina">pre-workout cu creatină</a>.</p>

<h2 id="vitamine">Vitaminele cu „metabolism energetic normal”</h2>
<p>Unele vitamine au în UE mențiunea „contribuie la metabolismul energetic normal”; ea descrie o funcție normală a organismului, nu un plus de energie la antrenament. Din ${REG}:</p>
<ul>
  <li>„Niacina contribuie la metabolismul energetic normal.”</li>
  <li>„Vitamina B12 contribuie la metabolismul energetic normal.”</li>
</ul>
<p>Mențiunea e permisă doar dacă doza zilnică aduce cel puțin 15% din valoarea nutrițională de referință (VNR). O porție de <a href="/products/nitrox-no-stim">Nitrox No-Stim</a> are 35 mg de niacină (218,8% VNR) și 0,7 µg de vitamina B12 (28,0% VNR), deci condiția este îndeplinită. Despre formulele fără cafeină am scris în <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ce este un pre-workout fără cofeină</a>.</p>

<h2 id="cum-alegi">Cum alegi, după ora și durata antrenamentului</h2>
<p>Alegi după ora antrenamentului, durata lui și cafeina băută deja în ziua respectivă.</p>
<ol>
  <li><strong>Dimineața sau la prânz, o oră de forță:</strong> masa de dinainte și, dacă tolerezi cafeina, un pre-workout cu doza scrisă pe etichetă.</li>
  <li><strong>Seara:</strong> o formulă fără cafeină și fără sinefrină în lista de ingrediente.</li>
  <li><strong>Sesiuni lungi sau două antrenamente pe zi:</strong> o băutură cu carbohidrați și săruri minerale, băută treptat.</li>
  <li><strong>În orice program de forță:</strong> creatină, 3–5 g în fiecare zi.</li>
  <li><strong>Mereu:</strong> o singură porție pe zi din produsele cu cafeină și nimic peste doza de pe etichetă.</li>
</ol>

<h2 id="medic">Când problema nu e suplimentul</h2>
<p>Lipsa de energie la sală vine cel mai des din somn puțin, mâncare puțină sau un program prea încărcat, iar pe acestea nu le rezolvă nicio pudră.</p>
<p>Dacă oboseala ține de mai mult timp, apare și în zilele fără antrenament sau vine împreună cu alte semne, nu o acoperi cu cafeină. Mergi la medicul de familie, care decide ce analize sunt necesare.</p>

${productBox(CREA, 'Creatină monohidrată Creapure®, un singur ingredient, fără arome sau îndulcitori. Porție de 5 g; doza zilnică de pe etichetă: 3–5 g. Tub de 300 g sau 500 g.', 'Vezi Creatina Creapure®')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente pentru energie la sală există?</h3>
<p>Trei tipuri: băuturi cu carbohidrați, care aduc calorii, pre-workout-uri cu cafeină, care este un stimulent, și creatină, pentru eforturi scurte și intense. Doar creatina are o mențiune de sănătate autorizată în UE.</p>
<h3>Ce suplimente pentru energie și forță au dovezi?</h3>
<p>Creatina monohidrată: mențiunea autorizată în UE spune că ea crește performanța fizică în eforturi succesive, de scurtă durată și de mare intensitate, la un consum zilnic de 3 g. Pentru cafeină, studiile folosesc 3–6 mg/kg, dar o etichetă nu are voie să promită un efect (${pubmed('33388079', 'Guest și colab., 2021')}).</p>
<h3>Câtă cafeină are un pre-workout?</h3>
<p>Depinde de produs: la noi, Nitrox 3D are 200 mg pe porție, iar Combat Pro are 300 mg. Aduni și cafeaua din aceeași zi și rămâi sub 400 mg.</p>
<h3>Ce fac dacă sunt obosit la fiecare antrenament?</h3>
<p>Verifici somnul, mâncarea și zilele de pauză. Dacă oboseala nu trece, mergi la medic; un stimulent doar o ascunde câteva ore.</p>

<p>Formulele cu și fără cafeină sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>`;

const SOURCES = sources([
  src('Guest NS și colab. International society of sports nutrition position stand: caffeine and exercise performance. J Int Soc Sports Nutr. 2021;18(1):1.', '33388079', '10.1186/s12970-020-00383-4'),
  src('Verster JC, Koenig J. Caffeine intake and its sources: A review of national representative studies. Crit Rev Food Sci Nutr. 2018;58(8):1250-1259.', '28605236', '10.1080/10408398.2016.1247252'),
  src('Henselmans M și colab. The Effect of Carbohydrate Intake on Strength and Resistance Training Performance: A Systematic Review. Nutrients. 2022;14(4):856.', '35215506', '10.3390/nu14040856'),
  src('Brosnan JT, Brosnan ME. Creatine: endogenous metabolite, dietary, and therapeutic supplement. Annu Rev Nutr. 2007;27:241-61.', '17430086', '10.1146/annurev.nutr.27.061406.093621'),
  src('Hultman E și colab. Muscle creatine loading in men. J Appl Physiol. 1996;81(1):232-7.', '8828669', '10.1152/jappl.1996.81.1.232'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ce-este-un-pre-workout-fara-cofeina', title: 'Ce este un pre-workout fără cofeină: ghid Nitrox NO-STIM', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/HILA_13_15_03_17_1447_cacea2eb-578a-4ba4-84b3-dfcef6abccc8.jpg?v=1791864534', summary: 'Ce rămâne într-o formulă fără cafeină și fără sinefrină și cui i se potrivește.' },
  { handle: 'cum-se-ia-creatina', title: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', summary: 'De obicei 3–5 g pe zi, în fiecare zi; faza de încărcare este opțională.' },
]);

const META = {
  handle: 'suplimente-pentru-energie-la-sala',
  title: 'Suplimente pentru energie la sală: ce conțin și cum alegi',
  seoTitle: 'Suplimente pentru energie la sală: ce conțin, cum alegi',
  seoDesc: 'Suplimente pentru energie la sală: carbohidrați, cafeină, creatină și vitamine B. Ce mențiuni sunt autorizate în UE, ce scrie pe etichetă și cum alegi.',
  summary: 'Suplimentele pentru energie la sală sunt de trei feluri: băuturi cu carbohidrați, care aduc calorii, pre-workout-uri cu cafeină, care este un stimulent fără mențiuni de sănătate autorizate în UE, și creatina, cu mențiune autorizată la 3 g pe zi. Alegi după ora și durata antrenamentului și aduni cafeina din toată ziua.',
  keyword: 'suplimente pentru energie la sală',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:cum-alegi:suplimente-energie-sala'],
  imageAlt: '',
  intrebariRadar: [
    'suplimente pentru energie la sală',
    'suplimente pentru energie și forță',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'sursă de energie', 'energie rapidă', 'energie de durată', 'oboseală cronică', 'energie garantat'], ['cel mai bun', 'forță garantat']);
