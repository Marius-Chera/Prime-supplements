// Rescrierea articolului crema-orez-inainte-antrenament-cand-cat-mananci (29.11.2026), lotul 3, pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 494 afișări, poziția 5,6, 3 clicuri. Căutări: „crema de orez prime” (39, poz. 5,8, 1 clic), „prime crema de orez” (8, 4,0).
// Concluzie: intenția din titlu („când și cât mănânci înainte de antrenament”) + numele produsului (Prime Creamy Rice, crema de orez Prime Supplements)
// în titlul SEO, în meta și în primul paragraf. Articolul vechi avea FAQ, dar nu avea surse; cifra ACSM „1–4 g/kg cu 1–4 ore înainte” NU apare
// în rezumatele PubMed, deci a fost scoasă: intervalele de 0,5–1 g/kg rămân doar ca regulă practică a antrenorului, nu ca recomandare din studii.
// Fapte de produs: corpul vechi + https://primesupplements.ro/products/crema-de-orez-tort-de-ciocolata.js și crema-de-orez-biscuiti-cu-crema.js (29.11):
// aliment, nu supliment; făină de orez pregelatinizată; 45 g (1 măsură) cu 150–200 ml apă sau lapte rece, fără fierbere; tub 1 kg = 22 porții;
// tort de ciocolată: 155,8 kcal, 32,6 g glucide (0,3 g zaharuri), 4,2 g proteine, 1,4 g fibre, 0,65 g grăsimi, 0,15 g sare la 45 g;
// biscuiți cu cremă: 155,7 kcal, 33,8 g glucide (0,3 g zaharuri), 3,4 g proteine, 0,9 g fibre, 0,4 g grăsimi; îndulcitori sucraloză, acesulfam-K;
// poate conține urme de lapte, ou, soia, grâu, pește. Prime Whey 2 kg: 81,5 g proteine la 100 g (Bourbon Vanilla), din corpul vechi.
// Studii verificate cu esummary + efetch (rezumat) pe 29.11: 28919842, 21660838, 35215506, 27993175, 33198277.
// Articole legate verificate live (200, 29.11): retete-crema-orez-6-idei-dulci-proteice, cum-se-prepara-crema-de-orez,
// crema-orez-glicemia-inseamna-indicele-glicemic, cum-alegi-crema-de-orez, crema-de-orez-dimineata (doar link, altă sesiune), cand-se-ia-proteina.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, A, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P1 = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };
const P2 = { handle: 'crema-de-orez-biscuiti-cu-crema', title: 'Cremă de orez Prime Creamy Rice – biscuiți cu cremă, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/5.jpg?v=1794828955' };

const META = {
  handle: 'crema-orez-inainte-antrenament-cand-cat-mananci',
  id: 'gid://shopify/Article/1025275199863',
  title: 'Crema de orez înainte de antrenament: când și cât mănânci',
  seoTitle: 'Crema de orez Prime înainte de antrenament: când și cât',
  seoDesc: 'Crema de orez Prime înainte de antrenament: cu cât timp înainte o mănânci, câte porții de 45 g îți trebuie după greutate și cum o prepari fără fierbere.',
  summary: 'Crema de orez se mănâncă cu 30 de minute până la 3 ore înainte de antrenament: o porție de 45 g cu 150–200 ml de apă sau lapte rece când ai puțin timp, 2 porții plus proteine când ai 2–3 ore. Contează mai ales dacă te antrenezi pe stomacul gol sau ai un antrenament lung.',
  keyword: 'crema de orez înainte de antrenament',
  imageAlt: 'Prime Creamy Rice cu tort de ciocolată lângă un bol cu cremă de orez, o banană și o geantă de sală pe masa din bucătărie',
};

const SHORT = [
  'Crema de orez înainte de antrenament se mănâncă cu 30 de minute până la 3 ore înainte; cu cât ai mai puțin timp, cu atât porția e mai mică.',
  'Porția de pe etichetă este 45 g (1 măsură) cu 150–200 ml de apă sau lapte rece, amestecate fără fierbere.',
  'Regula practică pe care o folosim: 0,5–1 g de carbohidrați pe kg corp, adică 1–2 porții pentru 70 kg (calcul aproximativ).',
  'Carbohidrații dinainte contează mai ales pe stomacul gol sau la antrenamente lungi, cu multe serii pe grupă musculară.',
];

const BODY = `<p><strong>Crema de orez înainte de antrenament se mănâncă cu 30 de minute până la 3 ore înainte de sală: o porție de 45 g dacă ai puțin timp, 2 porții plus o sursă de proteine dacă ai 2–3 ore.</strong> Porția de pe eticheta Prime Creamy Rice este 45 g (1 măsură), amestecată cu 150–200 ml de apă sau lapte rece, fără fierbere. Pentru o persoană de 70 kg, 1–2 porții înseamnă aproximativ 33–65 g de carbohidrați, adică 0,5–1 g pe kg corp (calcul aproximativ).</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cand-mananci">Când mănânci crema de orez înainte de antrenament</a></li>
  <li><a href="#cat-mananci">Câtă cremă de orez mănânci: calcul pe kilogram</a></li>
  <li><a href="#ce-arata-studiile">Contează carbohidrații înainte de sală? Ce arată studiile</a></li>
  <li><a href="#cum-o-prepari">Cum prepari crema de orez Prime înainte de sală</a></li>
  <li><a href="#ce-contine">Ce conține crema de orez Prime Creamy Rice</a></li>
  <li><a href="#greseli">Greșeli frecvente și cui nu i se potrivește</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cand-mananci">Când mănânci crema de orez înainte de antrenament</h2>
<p>Momentul depinde de cât timp ai până la prima serie. Cu cât te apropii de antrenament, cu atât porția se micșorează și devine mai lichidă. Are puține grăsimi și fibre și se prepară în două minute, de aceea sportivii cu care lucrăm o aleg când timpul e scurt.</p>
${table(['Cât timp ai până la antrenament', 'Ce mănânci', 'Cum o prepari'], [
  ['2–3 ore', '2 porții (90 g) plus iaurt grecesc, brânză de vaci sau proteină din zer și un fruct', 'cu lapte, mai densă, ca o budincă'],
  ['60–90 de minute', '1–2 porții (45–90 g), fără alimente grase alături', 'cu apă sau lapte, consistență medie'],
  ['30–45 de minute', '1 porție (45 g)', 'cu 200 ml de apă, mai fluidă'],
])}
<p>Cu 2–3 ore înainte, crema de orez devine o masă completă, cu proteine alături. Cu mai puțin timp, păstrează bolul simplu, fără unt de arahide sau nuci. Dacă te antrenezi dimineața devreme, citește și ghidul despre <a href="/blogs/news/crema-de-orez-dimineata">crema de orez dimineața</a>.</p>

${productBox(P1, 'Cremă de orez instant cu aromă de tort de ciocolată, fără zaharuri adăugate (conține zaharuri prezente în mod natural). Tub de 1 kg, 22 de porții de 45 g.', 'Vezi crema de orez')}

<h2 id="cat-mananci">Câtă cremă de orez mănânci: calcul pe kilogram</h2>
<p>Câtă cremă de orez mănânci depinde de greutatea ta. Regula practică pe care o folosim cu sportivii noștri este 0,5–1 g de carbohidrați pe kilogram corp în ultimele 1–2 ore: capătul de jos când ai puțin timp, cel de sus pentru antrenamente lungi. E un punct de pornire din experiența noastră, pe care îl ajustezi după cum te simți.</p>
<p>Pentru calcul ai nevoie de o singură cifră de pe etichetă: o porție de 45 g din aroma tort de ciocolată are 32,6 g de glucide. Tabelul de mai jos arată câte porții îți trebuie (calcul aproximativ, rotunjit la jumătate de porție).</p>
${table(['Greutatea ta', '0,5 g/kg', '1 g/kg', 'Porții Prime Creamy Rice (45 g)'], [
  ['60 kg', '30 g de carbohidrați', '60 g de carbohidrați', '1–2 porții'],
  ['70 kg', '35 g de carbohidrați', '70 g de carbohidrați', '1–2 porții'],
  ['80 kg', '40 g de carbohidrați', '80 g de carbohidrați', '1–2,5 porții'],
  ['90 kg', '45 g de carbohidrați', '90 g de carbohidrați', '1,5–3 porții'],
])}
<p>Exemplu: pentru 80 kg și 90 de minute până la sală, 2 porții (90 g de pudră) aduc aproximativ 65 g de carbohidrați și 312 kcal (calcul aproximativ: 2 × 32,6 g și 2 × 155,8 kcal).</p>
<p>Dacă ești în deficit caloric, nu adăuga crema de orez ca masă în plus: scade carbohidrații din altă masă a zilei.</p>

<h2 id="ce-arata-studiile">Contează carbohidrații înainte de sală? Ce arată studiile</h2>
<p>Pentru antrenamentul cu greutăți, depinde de context. O analiză sistematică din 2022 a strâns 49 de studii despre carbohidrați și forță. În 13 dintre cele 19 studii pe termen scurt, mai mulți carbohidrați nu au schimbat rezultatele; în celelalte 6 au ajutat, mai ales când grupul de comparație venea pe stomacul gol și când antrenamentul avea peste 10 serii pe grupă musculară. Autorii nu au găsit o relație de tip „mai mult înseamnă mai bine” (${pubmed('35215506', 'Henselmans și colab., 2022')}).</p>
<p>O altă analiză notează că recomandările de carbohidrați pentru forță (3–7 g pe kg pe zi) vin mai ales din sporturile de anduranță, iar antrenamentul cu greutăți golește rar complet glicogenul din mușchi (${pubmed('27993175', 'Escobar și colab., 2016')}).</p>
<p>La sporturile de durată, lucrurile stau altfel. Rezervele de carbohidrați pentru antrenament cresc prin carbohidrații mâncați în orele sau zilele de dinaintea sesiunii, iar asta contează la antrenamentele intense și la competiții (${pubmed('21660838', 'Burke și colab., 2011')}).</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă (ISSN) spune că o masă cu carbohidrați și proteine înainte sau după antrenament poate susține creșterea forței și compoziția corporală, iar pe primul loc pune totalul de proteine din zi, cu 20–40 g la 3–4 ore (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
<p>Concluzia: dacă ai mâncat normal cu 3–4 ore înainte și faci un antrenament obișnuit, crema de orez nu e obligatorie. Are sens după multe ore fără mâncare, la antrenamente lungi sau la două antrenamente pe zi. Despre proteina de lângă antrenament găsești detalii în articolul <a href="/blogs/news/cand-se-ia-proteina">când se ia proteina</a>.</p>

<h2 id="cum-o-prepari">Cum prepari crema de orez Prime înainte de sală</h2>
<p>Crema de orez Prime se prepară fără foc: 45 g de pudră (1 măsură) cu 150–200 ml de apă sau lapte rece, amestecate până devin cremoase. Cu 150 ml iese mai densă, cu 200 ml mai fluidă. Pașii și consistențele sunt explicate pe larg în ghidul <a href="/blogs/news/cum-se-prepara-crema-de-orez">cum se prepară crema de orez</a>.</p>
<ul>
  <li><strong>Cu apă:</strong> varianta cea mai ușoară, bună cu 30–60 de minute înainte.</li>
  <li><strong>Cu lapte:</strong> mai cremoasă și cu mai multe proteine în bol, potrivită când ai 1–3 ore.</li>
  <li><strong>Cu proteină:</strong> cu 2–3 ore înainte poți adăuga o porție de <a href="/products/prime-whey-2000g">Prime Whey 2 kg</a>, un concentrat de zer cu 81,5 g de proteine la 100 g de produs (aroma Bourbon Vanilla).</li>
</ul>
<p>Dacă vrei variații de gust, ai 6 idei în articolul cu <a href="/blogs/news/retete-crema-orez-6-idei-dulci-proteice">rețete cu cremă de orez</a>. Un tub de 1 kg (22 de porții) ajunge aproximativ șapte săptămâni la trei antrenamente pe săptămână (calcul aproximativ).</p>

<h2 id="ce-contine">Ce conține crema de orez Prime Creamy Rice</h2>
<p>Prime Creamy Rice este crema de orez instant de la Prime Supplements. Este un aliment, nu un supliment alimentar: o pudră pe bază de făină de orez pregelatinizată, adică amidonul a fost deja prelucrat, de aceea se leagă direct cu lichidul rece. Mai multe despre pregelatinizare găsești în ghidul <a href="/blogs/news/cum-alegi-crema-de-orez">cum alegi crema de orez</a>.</p>
${table(['La o porție de 45 g', 'Tort de ciocolată', 'Biscuiți cu cremă'], [
  ['Kilocalorii', '155,8 kcal', '155,7 kcal'],
  ['Glucide', '32,6 g', '33,8 g'],
  ['din care zaharuri', '0,3 g', '0,3 g'],
  ['Proteine', '4,2 g', '3,4 g'],
  ['Fibre', '1,4 g', '0,9 g'],
  ['Grăsimi', '0,65 g', '0,4 g'],
])}
<p>Ingrediente (tort de ciocolată): făină de orez pregelatinizată, cacao cu conținut redus de grăsimi, arome, sare, îndulcitori (sucraloză, acesulfam-K). Fără zaharuri adăugate; poate conține urme de lapte, ou, soia, grâu și pește.</p>
<p>Cele 32,6 g de glucide sunt în principal amidon din orez. Despre glicemie am scris separat: <a href="/blogs/news/crema-orez-glicemia-inseamna-indicele-glicemic">crema de orez și indicele glicemic</a>.</p>

${productBox(P2, 'Cremă de orez instant cu gust de biscuiți cu cremă: 33,8 g de glucide la porția de 45 g, fără fierbere.', 'Comandă crema de orez')}

<h2 id="greseli">Greșeli frecvente și cui nu i se potrivește</h2>
<ul>
  <li><strong>Porția prea mare, prea aproape de antrenament:</strong> dacă ți se face greață la încălzire, mută masa cu 30 de minute mai devreme sau scade la o porție.</li>
  <li><strong>Grăsimi în bolul de dinainte:</strong> untul de arahide și nucile încetinesc golirea stomacului.</li>
  <li><strong>Prea dulce sau prea groasă:</strong> folosește 200 ml de lichid în loc de 150 ml sau amestec-o cu iaurt natural.</li>
  <li><strong>Carbohidrați în plus la un antrenament scurt și ușor:</strong> pentru o plimbare, mobilitate sau 30 de minute de cardio ușor, o masă normală e suficientă.</li>
</ul>
<p>Dacă ai diabet, urmezi un tratament sau o dietă prescrisă, discută cu medicul înainte să-ți planifici carbohidrații din jurul antrenamentului.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Cât timp înainte de antrenament mănânc crema de orez?</h3>
<p>Cu 30 de minute până la 3 ore înainte. Cu 30–45 de minute alegi o porție de 45 g, făcută mai fluidă; cu 2–3 ore poți mânca 2 porții, cu proteine alături.</p>
<h3>Câtă cremă de orez mănânc înainte de sală?</h3>
<p>De obicei 1–2 porții de 45 g, adică aproximativ 33–65 g de carbohidrați. Regula practică: 0,5–1 g × kilogramele tale, împărțit la 32,6 g pe porție (calcul aproximativ).</p>
<h3>Crema de orez Prime se face cu apă sau cu lapte?</h3>
<p>Cu ambele. Eticheta indică 150–200 ml de apă sau lapte rece la 45 g de pudră. Cu apă e mai ușoară; cu lapte, mai cremoasă.</p>
<h3>Pot mânca crema de orez dimineața, pe stomacul gol, înainte de antrenament?</h3>
<p>Da, dacă o tolerezi: începe cu o porție făcută cu apă. Analiza din 2022 a găsit că mai mulți carbohidrați au ajutat mai ales când alternativa era antrenamentul pe stomacul gol (${pubmed('35215506', 'Henselmans și colab., 2022')}).</p>
<h3>Crema de orez este supliment alimentar?</h3>
<p>Nu. Prime Creamy Rice este un aliment: o pudră pe bază de făină de orez pregelatinizată, cu arome și îndulcitori.</p>

<p>Toate aromele, inclusiv varianta fără aromă, sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>`;

const SOURCES = [
  { cite: 'Kerksick CM, Arent S, Schoenfeld BJ, Stout JR și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', pmid: '28919842', doi: '10.1186/s12970-017-0189-4' },
  { cite: 'Burke LM, Hawley JA, Wong SH, Jeukendrup AE. Carbohydrates for training and competition. J Sports Sci. 2011;29 Suppl 1:S17-27.', pmid: '21660838', doi: '10.1080/02640414.2011.585473' },
  { cite: 'Henselmans M, Bjørnsen T, Hedderman R, Vårvik FT. The effect of carbohydrate intake on strength and resistance training performance: a systematic review. Nutrients. 2022;14(4):856.', pmid: '35215506', doi: '10.3390/nu14040856' },
  { cite: 'Escobar KA, VanDusseldorp TA, Kerksick CM. Carbohydrate intake and resistance-based exercise: are current recommendations reflective of actual need? Br J Nutr. 2016;116(12):2053-2065.', pmid: '27993175', doi: '10.1017/S0007114516003949' },
];

const RELATED = [
  { handle: 'retete-crema-orez-6-idei-dulci-proteice', title: 'Rețete cu cremă de orez: 6 idei dulci, fără foc', img: A + 'blog-retete-crema-orez-6-idei-dulci-proteice.jpg?v=1792296778', summary: 'Șase variante dulci și proteice, gata fără gătit.' },
  { handle: 'cum-se-prepara-crema-de-orez', title: 'Cum se prepară crema de orez', img: A + 'Crema_De_Orez.png?v=1792048069', summary: 'Cantități, lichid și consistență, pas cu pas.' },
  { handle: 'crema-orez-glicemia-inseamna-indicele-glicemic', title: 'Crema de orez și indicele glicemic: ce spune eticheta', img: A + 'blog-crema-orez-glicemia-inseamna-indicele-glicemic-din-sedinta-foto-produse-prime-health-instant-oats-1.jpg?v=1793885808', summary: 'Ce înseamnă indicele glicemic și cum citești eticheta.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['energ', 'recuper', 'refacer', 'perform', 'imunit', 'furniz', 'ard', 'slab', 'previn']);
