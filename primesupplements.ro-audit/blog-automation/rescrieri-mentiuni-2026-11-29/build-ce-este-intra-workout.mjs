// Rescrierea articolului ce-este-intra-workout (29.11.2026), lotul „mențiuni” aprobat de Marius („Da, primele 5”).
// Problema veche: text de reclamă („volumizare”, „energie”, „recuperare”, „avantaj”, „catabolism”), tabel cu efecte, alt text greșit („omega 3 beneficii”).
// Unghi nou: ce este un intra-workout, ce conține de obicei, când are sens după durata efortului, ce scrie pe eticheta Cluster Bomb, cum se bea, cine nu are nevoie.
// Fapte de produs: Shopify, produsul cluster-bomb-1000g (descriere + custom.ingrediente + custom.detalii_produs), citite pe 29.11.2026.
// Mențiuni UE verificate pe etichetă:
//  - soluții carbohidrați-electroliți: NU se folosește pentru produs (osmolalitatea nu e declarată; la 300 ml sodiul = 1220 mg/L > 1150 mg/L);
//  - creatină (3 g/zi): NU pentru produs (2400 mg/porție, o porție pe zi);
//  - potasiu: DA (369 mg = 18,5% VNR pe porție, peste pragul de 15%).
// Studii verificate cu esummary + efetch pe 29.11.2026: 24791914, 26891166, 28919842, 17277604, 28615996.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin®, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };

const META = {
  handle: 'ce-este-intra-workout',
  id: 'gid://shopify/Article/1023971328375',
  title: 'Intra-workout: ce este, ce conține și când are sens',
  seoTitle: 'Intra-workout: ce este, ce conține și când are sens',
  seoDesc: 'Intra-workout: ce este, ce conține de obicei (carbohidrați, săruri, aminoacizi, creatină), la ce durată de antrenament are sens și cum citești eticheta.',
  summary: 'Intra-workout-ul este o băutură pe care o bei în timpul antrenamentului, de obicei cu carbohidrați, săruri minerale și uneori aminoacizi sau creatină. Are sens mai ales la antrenamentele lungi, de peste 60–70 de minute; la o oră de sală, apa și mesele obișnuite ajung de regulă.',
  keyword: 'intra-workout',
  imageAlt: 'Recipient alb de pudră pe o masă gri, cu o frunză, baloane dezumflate, un ghiveci spart și o cheie fixă',
};

const SHORT = [
  'Un intra-workout este o pudră care se amestecă cu apă și se bea în timpul antrenamentului, nu înainte sau după.',
  'Conține de obicei carbohidrați și săruri minerale (sodiu, potasiu); unele formule au și aminoacizi, creatină sau L-citrulină.',
  'Are sens mai ales la antrenamentele lungi sau cu volum mare, de peste 60–70 de minute; la o oră de sală, apa ajunge de regulă.',
  'Cluster Bomb are pe porția de 30 g: 19,9 g carbohidrați, 369 mg potasiu, 366 mg sodiu, 2400 mg creatină și 2400 mg aminoacizi esențiali.',
];

const BODY = `<p><strong>Un intra-workout este o băutură pe care o prepari din pudră și apă și o bei în timpul antrenamentului, cu înghițituri mici, de la primele minute până la final.</strong> Formulele conțin de obicei carbohidrați și săruri minerale, iar unele adaugă aminoacizi, creatină sau L-citrulină. Intra-workout-ul are sens mai ales la antrenamentele lungi sau cu volum mare; la o oră de sală, apa și mesele obișnuite ajung de regulă.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este un intra-workout</a></li>
  <li><a href="#ce-contine">Ce conține de obicei un intra-workout</a></li>
  <li><a href="#cand-are-sens">Când are sens un intra-workout</a></li>
  <li><a href="#cluster-bomb">Ce conține Cluster Bomb, conform etichetei</a></li>
  <li><a href="#cum-se-bea">Cum se bea un intra-workout</a></li>
  <li><a href="#cine-nu-are-nevoie">Cine nu are nevoie de intra-workout</a></li>
  <li><a href="#mentiuni-ue">Ce mențiuni permite UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este un intra-workout</h2>
<p>Un intra-workout este un supliment sub formă de pudră care se bea în timpul efortului, spre deosebire de pre-workout (înainte) și de shake-ul de proteine (de obicei după). Numele vine din engleză: „intra” înseamnă „în timpul”.</p>
<p>Se adresează celor care stau mult în sală, de exemplu la antrenamente de volum sau la forță și cardio în aceeași zi.</p>

<h2 id="ce-contine">Ce conține de obicei un intra-workout</h2>
<p>Majoritatea formulelor de intra-workout pornesc de la un carbohidrat sub formă de pudră și de la săruri minerale; restul diferă de la produs la produs.</p>
${table(['Ingredient', 'De ce apare în formulă', 'Ce verifici pe etichetă'], [
  ['Carbohidrați (dextrină ciclică, maltodextrină, glucoză)', 'combustibil pentru efortul lung, băut în timpul antrenamentului', 'gramele de carbohidrați pe porție și câte zaharuri'],
  ['Săruri minerale (sodiu, potasiu, clorură)', 'înlocuiesc o parte din ce se pierde prin transpirație', 'mg de sodiu și potasiu pe porție, % VNR'],
  ['Aminoacizi esențiali (EAA) sau BCAA', 'adăugați de unii producători lângă carbohidrați', 'mg pe porție și ce aminoacizi sunt listați'],
  ['Creatină monohidrată', 'pentru cei care vor să o ia în aceeași băutură', 'dacă porția ajunge la 3 g pe zi'],
  ['L-citrulină', 'aminoacid întâlnit și în pre-workout', 'mg pe porție'],
  ['Cafeină', 'apare în unele formule, nu în toate', 'mg pe porție, dacă te antrenezi seara'],
])}
<p>Despre carbohidrați am scris separat cum diferă <a href="/blogs/news/dextrina-ciclica-vs-maltodextrina">dextrina ciclică și maltodextrina</a>, iar despre lichidul natural cu potasiu, <a href="/blogs/news/apa-de-cocos-intra-workout">ce conține apa de cocos</a>.</p>

<h2 id="cand-are-sens">Când are sens un intra-workout</h2>
<p>Un intra-workout are sens când antrenamentul este lung și intens: poziția comună a ACSM, a Academiei de Nutriție și Dietetică și a Dietitians of Canada leagă cantitatea de carbohidrați din timpul efortului de durata lui (<a href="https://pubmed.ncbi.nlm.nih.gov/26891166/" rel="noopener">Thomas și colab., 2016</a>). </p>
${table(['Durata efortului', 'Ce recomandă ghidurile', 'Ce înseamnă în sală'], [
  ['sub 45 de minute', 'carbohidrații nu sunt necesari în timpul efortului', 'apă'],
  ['45–75 de minute', 'cantități mici sau doar clătirea gurii cu o băutură cu carbohidrați', 'apă; intra-workout doar dacă vii flămând'],
  ['1–2,5 ore', '30–60 g de carbohidrați pe oră', 'intra-workout sau o băutură cu carbohidrați'],
  ['peste 2,5 ore', 'până la 90 g pe oră, din mai multe tipuri de carbohidrați', 'competiții de anduranță, nu antrenamentul obișnuit de forță'],
])}
<p>Recenzia lui Jeukendrup arată că un singur tip de carbohidrat se oxidează cu până la aproximativ 60 g pe oră, motiv pentru care 60 g/oră este recomandarea pentru eforturile de 2–3 ore (<a href="https://pubmed.ncbi.nlm.nih.gov/24791914/" rel="noopener">Jeukendrup, 2014</a>).</p>
<p>Pentru antrenamentul cu greutăți, poziția ISSN despre momentul nutrienților recomandă circa 30–60 g de carbohidrați pe oră, într-o soluție de 6–8%, la eforturile intense de peste 60 de minute, mai ales la cele de peste 70 de minute (<a href="https://pubmed.ncbi.nlm.nih.gov/28919842/" rel="noopener">Kerksick și colab., 2017</a>). Detaliile despre cantitate le găsești în ghidul despre <a href="/blogs/news/intra-workout-dozaj-optim-carbohidrati-combatere-stres">câți carbohidrați bei pe antrenament</a> și în cel despre <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamentele de peste 90 de minute</a>.</p>

<h2 id="cluster-bomb">Ce conține Cluster Bomb, conform etichetei</h2>
<p>Cluster Bomb este intra-workout-ul Prime Supplements: o pudră cu Cluster Dextrin® (dextrină ciclică puternic ramificată) ca prim ingredient, într-un tub de 1 kg cu 33 de porții de 30 g. Valorile de mai jos sunt din tabelul nutrițional de pe tub, pentru o porție.</p>
${table(['Pe porția de 30 g', 'Cantitate'], [
  ['Carbohidrați', '19,9 g, din care zaharuri 0,44 g'],
  ['Valoare nutritivă', '91,5 kcal'],
  ['Creatină monohidrată', '2400 mg'],
  ['Mix de 8 aminoacizi esențiali', '2400 mg (din care L-leucină 480 mg)'],
  ['L-citrulină', '2400 mg'],
  ['Potasiu', '369 mg (18,5% VNR)'],
  ['Sodiu', '366 mg'],
  ['Clorură', '483 mg (60,4% VNR)'],
  ['Sare', '0,92 g'],
])}
<p>Pe lângă acestea, formula are pulbere din apă de cocos, citrat trisodic, clorură de potasiu și de sodiu, arome, riboflavină (colorant) și îndulcitori (sucraloză, acesulfam-K). Cafeina nu apare în lista de ingrediente.</p>
<p>Potasiul contribuie la funcționarea normală a mușchilor (${REG}); o porție aduce 18,5% din valoarea de referință, peste pragul de 15% cerut pentru această mențiune.</p>

${productBox(P, 'Intra-workout cu Cluster Dextrin®: 19,9 g carbohidrați, 2400 mg creatină și 2400 mg aminoacizi esențiali pe porția de 30 g; tub de 1 kg, 33 de porții.', 'Vezi produsul')}

<h2 id="cum-se-bea">Cum se bea un intra-workout</h2>
<p>Un intra-workout se bea în timpul antrenamentului, cu înghițituri mici la câteva minute, nu dintr-o dată la început. Pentru Cluster Bomb, eticheta spune: o porție de 30 g amestecată cu 300–400 ml de apă, consumată pe parcursul antrenamentului, fără a depăși doza zilnică recomandată.</p>
<ul>
  <li><strong>Ritmul:</strong> câteva înghițituri la 10–15 minute, până la finalul antrenamentului.</li>
  <li><strong>Concentrația:</strong> 19,9 g de carbohidrați în 300 ml dau o soluție de aproximativ 6,6%, iar în 400 ml de aproximativ 5% (calcul aproximativ).</li>
  <li><strong>Cât ține un tub:</strong> 33 de porții, adică circa 8 săptămâni la 4 antrenamente pe săptămână (calcul aproximativ).</li>
  <li><strong>Apă în plus:</strong> la antrenamentele lungi sau la căldură, bea și apă simplă; shakerul nu acoperă singur tot lichidul pierdut.</li>
</ul>
<p>O porție are 19,9 g de carbohidrați, deci la un efort de două ore, la care ghidurile vorbesc de 30–60 g pe oră, restul vine din masa dinainte sau dintr-o banană. Felul în care îl folosești în zilele de forță și în cele de cardio l-am explicat în ghidul <a href="/blogs/news/cluster-insulin-bomb-zilele-cardio-forta">Cluster Bomb: mod de utilizare</a>.</p>

<h2 id="cine-nu-are-nevoie">Cine nu are nevoie de intra-workout</h2>
<p>Nu ai nevoie de intra-workout dacă antrenamentul durează sub o oră, dacă ai mâncat o masă cu carbohidrați cu 2–3 ore înainte sau dacă faci un efort ușor, cum ar fi mersul pe bandă.</p>
<ul>
  <li><strong>Antrenamente scurte:</strong> sub 45 de minute, ghidurile nu recomandă carbohidrați în timpul efortului (<a href="https://pubmed.ncbi.nlm.nih.gov/26891166/" rel="noopener">Thomas și colab., 2016</a>).</li>
  <li><strong>Deficit caloric strict:</strong> o porție are 91,5 kcal, care intră în totalul zilei.</li>
  <li><strong>Copii, sarcină, alăptare, afecțiuni sau tratament medicamentos:</strong> discută cu medicul înainte. Produsul conține L-fenilalanină (312 mg pe porție) și 0,92 g de sare, de care țin cont persoanele care trebuie să le limiteze.</li>
</ul>
<p>Pierderea de lichide o estimezi cântărindu-te înainte și după antrenament. Poziția ACSM despre hidratare recomandă să eviți o pierdere de peste 2% din greutatea corporală prin deshidratare (<a href="https://pubmed.ncbi.nlm.nih.gov/17277604/" rel="noopener">Sawka și colab., 2007</a>).</p>

<h2 id="mentiuni-ue">Ce mențiuni permite UE</h2>
<p>Pentru băuturile de antrenament, Uniunea Europeană a autorizat o mențiune specifică: soluțiile carbohidrați-electroliți contribuie la menținerea performanței de anduranță în timpul exercițiilor de anduranță prelungite (${REG}). Ea se poate folosi doar dacă băutura are 80–350 kcal/L din carbohidrați, cel puțin 75% din valoarea calorică din carbohidrați precum glucoza, polimerii de glucoză sau zaharoza, 460–1150 mg/L sodiu și o osmolalitate de 200–330 mOsm/kg.</p>
<p>Pentru Cluster Bomb nu folosim această mențiune: eticheta nu declară osmolalitatea, iar la 300 ml de apă sodiul ajunge la circa 1220 mg/L, peste limită (calcul aproximativ). Nici mențiunea pentru creatină nu se aplică produsului, pentru că ea cere 3 g pe zi, iar porția are 2,4 g. Poziția ISSN descrie creatina monohidrată ca forma cea mai studiată, cu 3–5 g pe zi ca doză de întreținere (<a href="https://pubmed.ncbi.nlm.nih.gov/28615996/" rel="noopener">Kreider și colab., 2017</a>); despre ea am scris în ghidul <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>
<p>Pentru aminoacizii esențiali și L-citrulină, UE nu a autorizat nicio mențiune de sănătate.</p>

${productBox(P, 'O porție de 30 g în 300–400 ml de apă, băută pe parcursul antrenamentului; fără cafeină în lista de ingrediente; trei arome.', 'Comandă Cluster Bomb')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Când se bea intra-workout-ul?</h3>
<p>Se bea în timpul antrenamentului, cu înghițituri mici, de la primele minute până la final.</p>
<h3>Am nevoie de intra-workout la un antrenament de o oră?</h3>
<p>De regulă, nu. Ghidurile nu recomandă carbohidrați în timpul eforturilor sub 45 de minute, iar până la 75 de minute vorbesc doar de cantități mici. Intra-workout-ul are sens de la 60–70 de minute de efort intens în sus.</p>
<h3>Care e diferența dintre pre-workout și intra-workout?</h3>
<p>Pre-workout-ul se bea înainte de antrenament și conține adesea cafeină. Intra-workout-ul se bea în timpul antrenamentului și are în principal carbohidrați și săruri minerale. Cluster Bomb nu are cafeină în lista de ingrediente.</p>
<h3>Pot lua Cluster Bomb dacă iau deja creatină?</h3>
<p>Da, dar socotește totalul: o porție de Cluster Bomb are 2,4 g de creatină monohidrată. Dacă iei 3–5 g pe zi separat, ține cont de cantitatea din shaker.</p>

<p>Mai multe formule găsești în colecția <a href="/collections/suplimente-intra-workout">Intra-workout: aminoacizi și carbohidrați</a>.</p>`;

const SOURCES = [
  { cite: 'Thomas DT, Erdman KA, Burke LM. American College of Sports Medicine Joint Position Statement. Nutrition and Athletic Performance. Med Sci Sports Exerc. 2016;48(3):543-68.', pmid: '26891166', doi: '10.1249/MSS.0000000000000852' },
  { cite: 'Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. Sports Med. 2014;44 Suppl 1:S25-33.', pmid: '24791914', doi: '10.1007/s40279-014-0148-z' },
  { cite: 'Kerksick CM, Arent S, Schoenfeld BJ și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', pmid: '28919842', doi: '10.1186/s12970-017-0189-4' },
  { cite: 'American College of Sports Medicine; Sawka MN, Burke LM și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', pmid: '17277604', doi: '10.1249/mss.0b013e31802ca597' },
  { cite: 'Kreider RB, Kalman DS, Antonio J și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', pmid: '28615996', doi: '10.1186/s12970-017-0173-z' },
  REG_SRC,
];

const RELATED = [
  { handle: 'dextrina-ciclica-vs-maltodextrina', title: 'Dextrină ciclică vs maltodextrină la intra-workout', img: A + 'hila_1119_154251_3490_24109f2c-4cae-4646-b02f-0b503c8f48b3.jpg?v=1791866874', summary: 'Cum diferă cei doi carbohidrați din băuturile de antrenament și ce citești pe etichetă.' },
  { handle: 'apa-de-cocos-intra-workout', title: 'Apa de cocos intra-workout: ce conține și cât bei pe zi', img: A + 'blog-secretele-absorbtiei-carbohidratilor-intra-workout-2026-1775819465453.png?v=1778411404', summary: 'Potasiu, sodiu și zaharuri în apa de cocos: ce conține și ce cantitate are sens.' },
  { handle: 'carbohidrati-intra-workout-rezultate', title: 'Carbohidrați intra-workout: ce notezi în 90 de zile', img: A + 'blog-90-zile-carbohidrati-intra-workout-asteptari-2026-1778412066953.png?v=1792127918', summary: 'Un jurnal simplu pentru a vedea cum tolerezi băutura și cum o potrivești cu mesele.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['energ', 'recuper', 'refacere', 'insulin', 'glicem', 'rezultat', 'volumiz', 'avantaj', 'catabol', 'pompa', 'sursă de', 'stres', 'crampe', 'somn', 'beneficii', 'face efect', 'prime ', 'cluster insulin bomb']);
