// Lotul 9 (14.12.2026), nr. 5: cafeina-inainte-de-sala-cata-si-cand. Aprobat de Marius pe 14.12.2026.
// Reguli: cafeina NU are mențiuni de sănătate autorizate (Reg. 432/2012, reg432_claims_ro.txt verificat azi: niciun rând „Cafeină”);
//   fără promisiuni de efect; doar cât (mg, mg/kg, limitele EFSA) și când (etichetele + somnul). Nu am folosit PMID 42078729
//   (EFSA 2011, mențiuni despre cafeină și performanță): rezumatul PubMed e gol, deci nu am putut verifica azi ce a concluzionat.
// Anti-dublare (14.12.2026): handle liber. Apropiate, legate și nerepetate: suplimente-pentru-somn-la-sportivi (ora pre-workout-ului
//   față de somn, ca parte dintr-un articol despre somn), creatina-cafeaua-poti-lua-impreuna (creatină + cafea),
//   ce-este-un-pre-workout-fara-cofeina, pre-workout-ce-contine-cum-alegi (toate ingredientele). Aici: doar doza și ora cafeinei.
// Fapte de produs (curl /products/<handle>.js, 14.12.2026):
//   nitrox: 200 mg cafeină/porție de 20 g; 250–300 ml apă rece, cu 20–30 min înainte; prima dată jumătate de porție (10 g);
//     nu se combină cu cafea/alte produse cu cafeină; nu sub 18 ani, sarcină, alăptare, sensibili; hipertensiune/afecțiuni cardiace → medic.
//   combat-pro: 300 mg cafeină anhidră + 30 mg sinefrină/porție de 22 g; 30 min înainte; o porție pe zi.
//   energy-pump: 100 mg cafeină/fiolă de 25 ml; agiți, bei cu cel puțin 30 min înainte; cel mult două fiole pe zi.
//   thermo-core-120-caps: 49 mg cafeină (din ceai verde) + 45 mg sinefrină per porție de 3 capsule.
//   nitrox-no-stim: cafeina nu apare în lista de ingrediente.
// Surse oficiale: EFSA 2015 (doi:10.2903/j.efsa.2015.4102), pagina-temă EFSA citită azi: doze unice până la 200 mg (~3 mg/kg) din toate
//   sursele fără probleme pentru adulții sănătoși; până la 400 mg/zi (~5,7 mg/kg), cu excepția gravidelor; gravide/alăptare până la
//   200 mg/zi; 100 mg (~1,4 mg/kg) pot afecta somnul la unii adulți, mai ales aproape de culcare; copii și adolescenți 3 mg/kg/zi.
// Studii verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   33388079 Guest 2021 (ISSN): în studii, 3–6 mg/kg; cel mai folosit moment: cu 60 min înainte; răspuns individual (genetică,
//     consum obișnuit); autori cu legături declarate cu industria. Nu preluăm efectele ca promisiune.
//   24235903 Drake 2013: 400 mg luate la culcare, cu 3 h sau cu 6 h înainte au tulburat semnificativ somnul față de placebo.
//   36870101 Gardiner 2023: 24 de studii; somnul total −45 min, eficiența −7%; cafea 107 mg/250 ml cu cel puțin 8,8 h înainte de culcare,
//     o porție standard de pre-workout (217,5 mg) cu cel puțin 13,2 h înainte, ca să nu scadă durata somnului.
//   28438661 Wikoff 2017: recenzie sistematică (381 de studii): până la 400 mg/zi la adulții sănătoși nu au fost asociate cu efecte
//     adverse evidente cardiovasculare, comportamentale, osoase sau acute; la copii și adolescenți 2,5 mg/kg/zi.
// Linkuri verificate azi cu curl (200): /products/nitrox, /products/combat-pro, /products/energy-pump, /products/nitrox-no-stim,
//   /collections/suplimente-pre-workout, ce-este-un-pre-workout-fara-cofeina, creatina-cafeaua-poti-lua-impreuna,
//   suplimente-pentru-somn-la-sportivi, pre-workout-ce-contine-cum-alegi, sinefrina: articolul nr. 3 din acest lot NU e legat (404 până la publicare).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const EFSA = (t) => `<a href="https://doi.org/10.2903/j.efsa.2015.4102" rel="noopener">${t}</a>`;
const NITROX = { handle: 'nitrox', title: 'Supliment pre-antrenament Nitrox 3D – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_NITROX3D_Cherry_500g_front.jpg?v=1794828862' };
const PUMP = { handle: 'energy-pump', title: 'Energy Pump Shot – pre-workout lichid, 25 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_ENERGY_PUMP_wild_berries_25_ml_front_f144eb46-1c28-4634-be86-ebd144059a75.jpg?v=1794828908' };

const SHORT = shortBox([
  'Cafeina înainte de sală: EFSA consideră fără probleme de siguranță o doză unică de până la 200 mg (circa 3 mg/kg) la adulții sănătoși.',
  'Pe zi, din toate sursele, reperul EFSA este 400 mg; la gravide și în alăptare, 200 mg.',
  'Etichetele cer 20–30 de minute (Nitrox 3D) sau cel puțin 30 de minute (Combat Pro, Energy Pump) înainte de antrenament.',
  'Seara contează ora: o porție de pre-workout luată prea târziu scurtează somnul. Cafeina nu are mențiuni de sănătate autorizate în UE.',
]);

const BODY = `<p><strong>Cafeina înainte de sală se ia într-o doză unică de cel mult 200 mg, circa 3 mg pe kilogram, cu 20–60 de minute înainte de antrenament, după cum scrie pe eticheta produsului. Pe zi, din toate sursele, adulții sănătoși rămân sub 400 mg, iar seara alegi un antrenament fără cafeină, ca să nu-ți scurtezi somnul.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile pre-workout-uri, cu și fără cafeină. Exemplele folosesc etichetele noastre, pentru că le cunoaștem cifră cu cifră; aceleași calcule le faci pe orice produs. Verificat pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cata-cafeina">Câtă cafeină înainte de sală?</a></li>
  <li><a href="#cand">Cu cât timp înainte de antrenament iei cafeina?</a></li>
  <li><a href="#etichete">Câtă cafeină are un pre-workout: etichetele noastre</a></li>
  <li><a href="#seara">Antrenamentul de seară și somnul</a></li>
  <li><a href="#cine-nu">Cine nu ar trebui să ia cafeină înainte de sală</a></li>
  <li><a href="#limite">Ce nu știm și ce nu promitem</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cata-cafeina">Câtă cafeină înainte de sală?</h2>
<p>Pentru un adult sănătos, o doză unică de cafeină de până la 200 mg, circa 3 mg pe kilogram corp, nu ridică probleme de siguranță după evaluarea EFSA. Asta înseamnă cel mult o porție de Nitrox 3D (200 mg), fără cafea în plus în aceeași oră.</p>
<p>EFSA consideră fără probleme de siguranță dozele unice de până la 200 mg (aproximativ 3 mg/kg) din toate sursele și până la 400 mg pe zi (aproximativ 5,7 mg/kg) la adulții sănătoși, cu excepția gravidelor (${EFSA('EFSA, 2015')}). La 70 kg, 3 mg/kg înseamnă 210 mg (calcul aproximativ).</p>
<p>Poziția ISSN notează că studiile despre efort au folosit de obicei 3–6 mg/kg și că răspunsul diferă mult de la un om la altul, în funcție de genetică și de cât cafea bei de obicei (${pubmed('33388079', 'Guest și colab., 2021')}). Partea de sus a intervalului depășește reperul EFSA pentru o doză unică, așa că noi rămânem la reperul european. Autorii poziției ISSN declară legături cu industria suplimentelor.</p>

<h2 id="cand">Cu cât timp înainte de antrenament iei cafeina?</h2>
<p>Cafeina se ia cu 20–60 de minute înainte de antrenament: etichetele noastre cer 20–30 de minute pentru pudră și cel puțin 30 de minute pentru fiola lichidă. Momentul exact depinde de produs și de cât de repede îl tolerezi pe stomacul tău.</p>
<ul>
  <li><strong><a href="/products/nitrox">Nitrox 3D</a>:</strong> o porție de 20 g în 250–300 ml de apă rece, cu 20–30 de minute înainte; prima dată doar jumătate de porție (10 g), ca să vezi cum tolerezi cafeina.</li>
  <li><strong><a href="/products/combat-pro">Combat Pro</a>:</strong> o porție de 22 g în 250–300 ml de apă rece, cu 30 de minute înainte; o singură porție pe zi.</li>
  <li><strong><a href="/products/energy-pump">Energy Pump Shot</a>:</strong> agiți fiola de 25 ml și o bei cu cel puțin 30 de minute înainte; cel mult două fiole pe zi.</li>
</ul>
<p>În studiile analizate de ISSN, momentul cel mai folosit a fost cu 60 de minute înainte de efort, iar forma contează: guma de mestecat cu cafeină cere mai puțină așteptare decât capsulele (${pubmed('33388079', 'Guest și colab., 2021')}).</p>

<h2 id="etichete">Câtă cafeină are un pre-workout: etichetele noastre</h2>
<p>Un pre-workout poate avea între zero și 300 mg de cafeină pe porție, așa că prima cifră pe care o cauți pe etichetă este cafeina, în miligrame. Tabelul arată ce scrie pe produsele noastre și cât reprezintă din reperul EFSA de 400 mg pe zi.</p>
${table(['Produs', 'Cafeină pe porție', 'Când îl iei', 'Din 400 mg pe zi'], [
  ['Nitrox 3D (20 g)', '200 mg', 'cu 20–30 min înainte', 'jumătate'],
  ['Combat Pro (22 g)', '300 mg, plus 30 mg sinefrină', 'cu 30 min înainte, o porție pe zi', 'trei sferturi'],
  ['Energy Pump Shot (25 ml)', '100 mg', 'cu cel puțin 30 min înainte, maximum 2 fiole', 'un sfert pe fiolă'],
  ['Thermo Core (3 capsule)', '49 mg, din ceai verde, plus 45 mg sinefrină', 'conform etichetei, nu pe stomacul gol', 'circa o optime'],
  ['Nitrox No-Stim (22 g)', 'nu apare în lista de ingrediente', 'conform etichetei', '0'],
])}
<p>Socotești tot ce bei în aceeași zi. O cafea de 250 ml a avut în medie 107 mg de cafeină în calculele unei meta-analize (${pubmed('36870101', 'Gardiner și colab., 2023')}), deci două cafele plus o porție de Combat Pro trec de 400 mg. De aceea etichetele cer să nu combini pre-workout-ul cu cafea sau cu băuturi energizante. Despre cafea și creatină în aceeași zi am scris separat, în <a href="/blogs/news/creatina-cafeaua-poti-lua-impreuna">creatina și cafeaua</a>.</p>

${productBox(NITROX, 'Pre-workout pudră cu 200 mg de cafeină pe porția de 20 g, în 250–300 ml de apă rece, cu 20–30 de minute înainte de antrenament. Prima dată, jumătate de porție. Nu se combină cu cafea; nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Vezi eticheta Nitrox 3D')}

<h2 id="seara">Antrenamentul de seară și somnul</h2>
<p>Dacă te antrenezi seara, cafeina dintr-un pre-workout îți poate scurta somnul chiar dacă adormi, așa că alegi o formulă fără cafeină. EFSA notează că și o doză de 100 mg, luată aproape de culcare, poate afecta durata și tiparul somnului la unii adulți.</p>
<p>Un studiu a dat 400 mg de cafeină la culcare, cu 3 ore sau cu 6 ore înainte, iar somnul a fost tulburat semnificativ în toate cele trei situații față de placebo (${pubmed('24235903', 'Drake și colab., 2013')}). O meta-analiză a 24 de studii a calculat că o porție obișnuită de pre-workout, de 217,5 mg, ar trebui luată cu cel puțin 13,2 ore înainte de culcare ca să nu scadă durata somnului (${pubmed('36870101', 'Gardiner și colab., 2023')}).</p>
<p>Pentru antrenamentele de seară există pre-workout-uri fără cafeină, cum este <a href="/products/nitrox-no-stim">Nitrox No-Stim</a>; diferențele sunt în <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ce este un pre-workout fără cofeină</a>. Restul formulelor sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>

<h2 id="cine-nu">Cine nu ar trebui să ia cafeină înainte de sală</h2>
<p>Cafeina din pre-workout nu este pentru copii și adolescenți, pentru femeile însărcinate sau care alăptează și pentru persoanele sensibile la cafeină. Dacă ai tensiune mare, o afecțiune a inimii sau iei medicamente, întrebi medicul înainte, cu eticheta în mână.</p>
<p>La gravide și în alăptare, EFSA consideră fără risc pentru făt până la 200 mg pe zi din toate sursele, iar la copii și adolescenți propune un nivel de 3 mg/kg pe zi (${EFSA('EFSA, 2015')}). Toate pre-workout-urile noastre cu cafeină sunt pentru adulți.</p>

<h2 id="limite">Ce nu știm și ce nu promitem</h2>
<p>Cafeina nu are nicio mențiune de sănătate autorizată în ${REG}, așa că nu îți promitem nimic despre antrenament. Ce îți putem da sunt limitele de siguranță și orele de pe etichetă.</p>
<p>O recenzie sistematică a 381 de studii a găsit că până la 400 mg pe zi la adulții sănătoși nu au fost asociate cu efecte adverse evidente asupra inimii, comportamentului sau oaselor; la copii și adolescenți, autorii păstrează 2,5 mg/kg pe zi (${pubmed('28438661', 'Wikoff și colab., 2017')}). Limitele ei: datele despre copii sunt puține, iar persoanele cu boli au fost puțin studiate. Lista completă de ingrediente dintr-un pre-workout este explicată în <a href="/blogs/news/pre-workout-ce-contine-cum-alegi">ce conține un pre-workout</a>.</p>

${productBox(PUMP, 'Fiolă de 25 ml cu 100 mg de cafeină, gata de băut: o agiți și o bei cu cel puțin 30 de minute înainte de antrenament, cel mult două fiole pe zi. Nu se combină cu cafea; nu se recomandă copiilor, în sarcină și alăptare.', 'Vezi Energy Pump Shot')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Câtă cafeină înainte de sală?</h3>
<p>EFSA consideră fără probleme o doză unică de până la 200 mg, circa 3 mg/kg, la adulții sănătoși. Pe zi, din toate sursele, rămâi sub 400 mg. Nitrox 3D are 200 mg pe porție, iar o fiolă Energy Pump are 100 mg.</p>
<h3>Cu cât timp înainte de sală bei cafeaua sau pre-workout-ul?</h3>
<p>Cu 20–60 de minute înainte. Eticheta Nitrox 3D cere 20–30 de minute, iar Combat Pro și Energy Pump cel puțin 30 de minute.</p>
<h3>Pot bea cafea și pre-workout în aceeași zi?</h3>
<p>Doar dacă totalul rămâne sub 400 mg, iar etichetele noastre cer să nu le combini în aceeași oră. Socotește cafeaua, băuturile energizante și pre-workout-ul împreună.</p>
<h3>Până la ce oră pot lua cafeină dacă mă antrenez seara?</h3>
<p>Calculul citat mai sus dă circa 13 ore între o porție de pre-workout și culcare, ca să nu scadă durata somnului. Seara alegi un pre-workout fără cafeină.</p>
<h3>Cafeina are mențiuni de sănătate autorizate în UE?</h3>
<p>Nu. În Regulamentul (UE) nr. 432/2012 nu există nicio mențiune pentru cafeină, așa că un produs nu poate promite efecte ale ei.</p>`;

const SOURCES = sources([
  'EFSA Panel on Dietetic Products, Nutrition and Allergies. Scientific Opinion on the safety of caffeine. EFSA Journal. 2015;13(5):4102. <a href="https://doi.org/10.2903/j.efsa.2015.4102" rel="noopener">doi:10.2903/j.efsa.2015.4102</a>',
  src('Guest NS și colab. International society of sports nutrition position stand: caffeine and exercise performance. J Int Soc Sports Nutr. 2021;18(1):1.', '33388079', '10.1186/s12970-020-00383-4'),
  src('Drake C și colab. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. J Clin Sleep Med. 2013;9(11):1195-200.', '24235903', '10.5664/jcsm.3170'),
  src('Gardiner C și colab. The effect of caffeine on subsequent sleep: A systematic review and meta-analysis. Sleep Med Rev. 2023;69:101764.', '36870101', '10.1016/j.smrv.2023.101764'),
  src('Wikoff D și colab. Systematic review of the potential adverse effects of caffeine consumption in healthy adults, pregnant women, adolescents, and children. Food Chem Toxicol. 2017;109(Pt 1):585-648.', '28438661', '10.1016/j.fct.2017.04.002'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-pentru-somn-la-sportivi', title: 'Suplimente pentru somn la sportivi: ce spune eticheta', img: 'https://primesupplements.ro/cdn/shop/articles/blog-lot7-suplimente-pentru-somn-la-sportivi.jpg?v=1796918367', summary: 'Ce mențiuni există în UE și la ce oră iei un pre-workout cu cafeină.' },
  { handle: 'creatina-cafeaua-poti-lua-impreuna', title: 'Creatina și cafeaua: se pot lua împreună?', img: 'https://primesupplements.ro/cdn/shop/articles/blog-creatina-cafeaua-poti-lua-impreuna-din-sedinta-foto-exterior-creatina-combat-pro-shaker-1.jpg?v=1797138112', summary: 'Ce au găsit două lucrări pe oameni și cum iei 3–5 g de creatină dacă bei cafea.' },
]);

const META = {
  handle: 'cafeina-inainte-de-sala-cata-si-cand',
  title: 'Cafeina înainte de sală: câtă iei și cu cât timp înainte',
  seoTitle: 'Cafeina înainte de sală: câtă și cu cât timp înainte',
  seoDesc: 'Cafeina înainte de sală: până la 200 mg o dată și 400 mg pe zi (EFSA), cu 20–60 de minute înainte. Cât au pre-workout-urile și ce faci seara.',
  summary: 'Cafeina înainte de sală se ia într-o doză unică de cel mult 200 mg (circa 3 mg/kg), cu 20–60 de minute înainte, după eticheta produsului. Pe zi, adulții sănătoși rămân sub 400 mg din toate sursele, iar seara aleg un pre-workout fără cafeină.',
  keyword: 'cafeina inainte de sala',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:doza:cafeina-inainte-de-sala'],
  imageAlt: 'Shaker cu pre-workout Nitrox 3D pe o bancă de sală, dimineața, lângă un prosop',
  intrebariRadar: ['Câtă cafeină înainte de sală?', 'Cu cât timp înainte de sală bei cafeaua sau pre-workout-ul?', 'cafeina inainte de antrenament'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['cel mai bun', ' lei', 'arde', 'slăbi', 'energie', 'performanța fizică'],
  ['garantat', 'cel mai bun', 'energie']);
