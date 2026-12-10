// Lotul 8 (10.12.2026), nr. 20: „Sport seara după muncă: ce mănânci”. Căutări Google RO: antrenament seara · sport după serviciu.
// Dublură verificată (Admin API, 10.12): handle-ul nu există. Apropiate, doar legate (nu se repetă): proteina-seara-poti-lua-inainte-culcare (publicat;
//   proteina pre-somn), suplimente-pentru-somn-la-sportivi (lot 7; cafeina și mențiunile despre somn), ce-este-un-pre-workout-fara-cofeina (publicat),
//   ce-mananci-inainte-si-dupa-antrenament (lot 5). Aici: organizarea zilei de lucru (prânz, gustarea de la 16–17, cina după), cafeina după-amiaza.
// TEMĂ SENSIBILĂ (somn): nicio promisiune de somn mai bun; magneziul doar cu mențiunile de pe pagina produsului (sistemul muscular, sistemul nervos,
//   la 3 capsule/zi) și cu fraza explicită că nu există mențiune autorizată pentru somn.
// Fapte de produs (Admin API + /products/<handle>.js, 10.12.2026; ACTIVE, cu stoc):
//   nitrox-no-stim (80): cafeina și sinefrina nu apar în lista de ingrediente; 22 g (2 măsuri) în 300–400 ml apă; 30 de porții; 3753 mg L-citrulină,
//     2200 mg creatină monohidrată, 1000 mg beta-alanină, 200 mg citicolină; 36,3 kcal; nu sub 18 ani, sarcină, alăptare; nu pentru copii (citicolină).
//   crema-de-orez-caramel-sarat (188): aliment; 45 g = 155,2 kcal, 33,4 g glucide, 3,9 g proteine; 150–200 ml apă sau lapte rece; urme de lapte, ou, soia, grâu, pește.
//   magneziu-bisglicinat-80-caps (721): 3 capsule/zi; 21,52% VNR/capsulă; cu sau fără alimente; mențiunile de pe pagină: sistem muscular, sistem nervos.
//   Cafeina din pre-workout-urile noastre (Admin API, citit azi în lotul 7): Energy Pump Shot 100 mg/fiolă, Nitrox 3D 200 mg/porție, Combat Pro 300 mg/porție.
// Mențiuni (Reg. 432/2012): „Proteinele contribuie la menținerea masei musculare”; „Magneziul contribuie la funcționarea normală a sistemului muscular”
//   și „… a sistemului nervos”. Cafeina nu are mențiuni autorizate.
// Studii (verificate azi cu esummary + rezumat citit): 30374942 (Stutz 2019: 23 de studii; efortul de seară nu a afectat negativ somnul, excepție efortul
//   intens terminat cu cel mult o oră înainte de culcare), 36870101 (Gardiner 2023: 24 de studii, −45 min somn; pre-workout 217,5 mg cu ≥ 13,2 ore înainte),
//   24235903 (Drake 2013: 400 mg la 0, 3 și 6 ore înainte de culcare, somn tulburat de fiecare dată), 28919842 (Kerksick 2017, ISSN: 20–40 g proteine la 3–4 ore),
//   22330017 (Res 2012: 16 bărbați, antrenament la 20:00, 40 g cazeină cu 30 min înainte de somn).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const NS = { handle: 'nitrox-no-stim', title: 'Pre-workout fără stimulente Nitrox No-Stim, 660 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH325.jpg?v=1794829000' };
const RICE = { handle: 'crema-de-orez-caramel-sarat', title: 'Cremă de orez Prime Creamy Rice – caramel sărat, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/2_eca46c98-8128-47b9-bd0a-569154ae236b.jpg?v=1794828956' };

const SHORT = shortBox([
  'Sport seara după muncă: prânzul normal, o gustare cu carbohidrați și proteine la 16–17, antrenamentul, apoi o cină cu 20–40 g de proteine.',
  `Efortul de seară nu a stricat somnul în studii, cu o excepție: efortul intens terminat cu cel mult o oră înainte de culcare (${pubmed('30374942', 'Stutz și colab., 2019')}).`,
  'Cafeina din pre-workout rămâne în corp multe ore; după prânz alegi un pre-workout fără cafeină.',
  'Niciun supliment nu are o mențiune autorizată în UE pentru somn; ora de culcare constantă contează mai mult.',
]);

const BODY = `<p><strong>Sport seara după muncă înseamnă să muți mâncarea, nu să o tai: un prânz normal, o gustare cu carbohidrați și proteine pe la 16–17, antrenamentul, apoi o cină completă, cu 20–40 g de proteine, cu 1–2 ore înainte de culcare. Cafeina din pre-workout o lași pentru dimineață.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sală. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ziua">Cum arată ziua, oră cu oră</a></li>
  <li><a href="#gustarea">Gustarea de la 16–17</a></li>
  <li><a href="#pre-workout">Pre-workout seara: de ce fără cafeină</a></li>
  <li><a href="#cina">Cina după antrenament</a></li>
  <li><a href="#somnul">Somnul după sportul de seară</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ziua">Cum arată ziua, oră cu oră</h2>
<p>O zi cu antrenament seara are 4–5 mese, la 3–4 ore distanță, iar gustarea de după-amiază ține locul mesei de dinainte de sală. Ghidul despre momentul meselor al Societății Internaționale de Nutriție Sportivă recomandă 20–40 g de proteine la fiecare 3–4 ore (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
${table(['Ora (exemplu)', 'Ce faci', 'Ce mănânci sau bei'], [
  ['7:30', 'mic dejun', 'ouă, pâine, iaurt sau terci; cafeaua, dacă o bei'],
  ['12:30–13:00', 'prânz', 'masă completă: carne sau pește, orez sau cartofi, legume'],
  ['16:00–17:00', 'gustare la birou', 'carbohidrați și ceva proteine, 200–400 kcal'],
  ['18:30–19:45', 'antrenament', 'apă; la sesiuni lungi, și o băutură cu carbohidrați'],
  ['20:30', 'cină', '20–40 g de proteine, carbohidrați, legume'],
  ['22:30–23:00', 'culcare', 'fără mâncare grea în ultima oră'],
])}
<p>Dacă ajungi acasă abia la 21, mută cina mai devreme sub forma unei gustări mai consistente la 17 și mănâncă după sală ceva mai ușor. Totalul de proteine și calorii din zi contează mai mult decât ora exactă.</p>

<h2 id="gustarea">Gustarea de la 16–17</h2>
<p>Gustarea de după-amiază este masa de dinainte de antrenament: cu 1,5–2 ore înainte, carbohidrați ușor de digerat și puține grăsimi, ca să nu te simți greu la sală.</p>
<ul>
  <li><strong>Cremă de orez cu lapte:</strong> o porție de <a href="/products/crema-de-orez-caramel-sarat">cremă de orez caramel sărat</a> de 45 g are 155,2 kcal, 33,4 g de glucide și 3,9 g de proteine; se face fără fierbere, cu 150–200 ml de apă sau lapte rece, deci merge și la birou.</li>
  <li><strong>Altele:</strong> o banană cu iaurt, un sandviș cu piept de pui, un baton proteic.</li>
  <li><strong>Apa:</strong> bei peste zi, nu doar la sală; un pahar mare înainte de plecare.</li>
</ul>
<p>Toate aromele sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>. Variante pentru alte ore, în <a href="/blogs/news/ce-mananci-inainte-si-dupa-antrenament">ce mănânci înainte și după antrenament</a>.</p>

${productBox(RICE, 'Aliment: 45 g au 155,2 kcal, 33,4 g de glucide și 3,9 g de proteine. Se prepară fără fierbere, cu 150–200 ml de apă sau lapte rece. Poate conține urme de lapte, ou, soia, grâu și pește.', 'Vezi crema de orez')}

<h2 id="pre-workout">Pre-workout seara: de ce fără cafeină</h2>
<p>Seara alegi un pre-workout fără cafeină, pentru că efectul cafeinei asupra somnului ține multe ore. O meta-analiză pe 24 de studii a găsit că cafeina a scurtat somnul în medie cu 45 de minute și a estimat că o porție de pre-workout de 217,5 mg trebuie luată cu cel puțin 13,2 ore înainte de culcare ca somnul să nu scadă (${pubmed('36870101', 'Gardiner și colab., 2023')}).</p>
<p>Într-un alt studiu, 400 mg de cafeină au tulburat somnul chiar și luate cu 6 ore înainte de culcare (${pubmed('24235903', 'Drake și colab., 2013')}). Pre-workout-urile noastre cu cafeină au între 100 și 300 mg pe porție, după produs, deci după prânz nu le mai recomandăm.</p>
<p><a href="/products/nitrox-no-stim">Nitrox No-Stim</a> nu are cafeină și nici sinefrină în lista de ingrediente. O porție de 22 g (2 măsuri) se amestecă cu 300–400 ml de apă și are 3753 mg de L-citrulină, 2200 mg de creatină monohidrată și 1000 mg de beta-alanină. Nu se recomandă sub 18 ani, în sarcină sau în alăptare. Ce conține o asemenea formulă: <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ce este un pre-workout fără cofeină</a>. Restul formulelor sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>

${productBox(NS, 'Pre-workout fără cafeină și fără sinefrină în lista de ingrediente: 22 g în 300–400 ml de apă, 30 de porții. Conține citicolină; nu se recomandă sub 18 ani, în sarcină sau în alăptare.', 'Vezi Nitrox No-Stim')}

<h2 id="cina">Cina după antrenament</h2>
<p>Cina de după sală este o masă normală, cu 20–40 g de proteine, carbohidrați și legume; nu trebuie sărită de teama orei târzii. Proteinele contribuie la menținerea masei musculare (${REG}).</p>
<ul>
  <li>Exemple: omletă cu pâine și salată, paste cu ton, orez cu pui și legume, brânză de vaci cu fructe.</li>
  <li>Dacă mai rămân 1–2 ore până la culcare, o masă moderată e în regulă; o masă foarte mare chiar înainte de somn este greu de dus pentru mulți.</li>
  <li>Proteina înainte de somn a fost studiată: 16 bărbați s-au antrenat la ora 20:00 și au băut 40 g de cazeină cu 30 de minute înainte de somn; sinteza proteinelor din tot corpul a fost mai mare peste noapte (${pubmed('22330017', 'Res și colab., 2012')}). Ce înseamnă asta practic: <a href="/blogs/news/proteina-seara-poti-lua-inainte-culcare">proteina seara înainte de culcare</a>.</li>
</ul>

<h2 id="somnul">Somnul după sportul de seară</h2>
<p>Antrenamentul de seară nu strică somnul la majoritatea oamenilor. O meta-analiză pe 23 de studii, pe adulți sănătoși, nu a găsit efecte negative ale efortului de seară, cu excepția efortului intens terminat cu cel mult o oră înainte de culcare (${pubmed('30374942', 'Stutz și colab., 2019')}).</p>
<ul>
  <li>Termină partea intensă cu cel puțin o oră înainte de culcare; ultimele minute pot fi mobilitate și întinderi.</li>
  <li>Ora de culcare constantă și camera răcoroasă și întunecată contează mai mult decât orice produs.</li>
  <li><strong>Magneziul:</strong> nu există o mențiune autorizată în UE pentru magneziu și somn. Mențiunile autorizate sunt altele: magneziul contribuie la funcționarea normală a sistemului muscular și a sistemului nervos (${REG}); <a href="/products/magneziu-bisglicinat-80-caps">magneziul bisglicinat</a> le îndeplinește la doza de 3 capsule pe zi, care se poate lua la orice masă.</li>
</ul>
<p>Despre cafeină, ore și mențiunile care există cu adevărat: <a href="/blogs/news/suplimente-pentru-somn-la-sportivi">suplimente pentru somn la sportivi</a>.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce mănânci înainte de antrenamentul de seară?</h3>
<p>O gustare cu carbohidrați și ceva proteine cu 1,5–2 ore înainte, de exemplu la 16–17: cremă de orez cu lapte, o banană cu iaurt sau un sandviș. Prânzul rămâne o masă normală.</p>
<h3>Ce mănânci după sport seara târziu?</h3>
<p>O cină normală, cu 20–40 g de proteine, carbohidrați și legume. Nu o sari din cauza orei; dacă e foarte târziu, alegi o porție moderată.</p>
<h3>Strică antrenamentul de seară somnul?</h3>
<p>La majoritatea adulților, nu. Excepția este efortul intens terminat cu cel mult o oră înainte de culcare (${pubmed('30374942', 'Stutz și colab., 2019')}).</p>
<h3>Poți lua pre-workout seara, după serviciu?</h3>
<p>Doar unul fără cafeină. Cafeina din pre-workout poate scurta somnul chiar și luată cu multe ore înainte (${pubmed('36870101', 'Gardiner și colab., 2023')}).</p>
<h3>E bine să faci sport după serviciu, dacă ești obosit?</h3>
<p>De obicei, da, cu o gustare bună la 16–17 și un antrenament ajustat: dacă ziua a fost grea, scazi volumul, nu sari mâncarea. Dacă oboseala durează săptămâni, discută cu medicul.</p>`;

const SOURCES = sources([
  src('Stutz J, Eiholzer R, Spengler CM. Effects of Evening Exercise on Sleep in Healthy Participants: A Systematic Review and Meta-Analysis. Sports Med. 2019;49(2):269-287.', '30374942', '10.1007/s40279-018-1015-0'),
  src('Gardiner C și colab. The effect of caffeine on subsequent sleep: A systematic review and meta-analysis. Sleep Med Rev. 2023;69:101764.', '36870101', '10.1016/j.smrv.2023.101764'),
  src('Drake C și colab. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. J Clin Sleep Med. 2013;9(11):1195-200.', '24235903', '10.5664/jcsm.3170'),
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  src('Res PT și colab. Protein ingestion before sleep improves postexercise overnight recovery. Med Sci Sports Exerc. 2012;44(8):1560-9.', '22330017', '10.1249/MSS.0b013e31824cc363'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'proteina-seara-poti-lua-inainte-culcare', title: 'Proteina seara înainte de culcare: ce spun ghidurile și studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-proteina-seara-poti-lua-inainte-culcare.jpg?v=1795151012', summary: 'Proteina seara se poate lua, dar contează totalul zilnic.' },
  { handle: 'ce-este-un-pre-workout-fara-cofeina', title: 'Ce este un pre-workout fără cofeină: ghid Nitrox NO-STIM', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/HILA_13_15_03_17_1447_cacea2eb-578a-4ba4-84b3-dfcef6abccc8.jpg?v=1791864534', summary: 'Ce conține o formulă fără cafeină și fără sinefrină.' },
]);

const META = {
  handle: 'sport-seara-dupa-munca-ce-mananci',
  title: 'Sport seara după muncă: ce mănânci înainte și după',
  seoTitle: 'Sport seara după muncă: ce mănânci și când',
  seoDesc: 'Sport seara după muncă: ce mănânci la 16–17, ce cină faci după sală, de ce pre-workout fără cafeină și ce arată studiile despre efortul de seară și somn.',
  summary: 'Când faci sport seara după muncă, păstrezi prânzul normal, mănânci o gustare cu carbohidrați și proteine pe la 16–17, iar după antrenament o cină cu 20–40 g de proteine. Pre-workout-ul de seară este fără cafeină; efortul de seară nu a afectat somnul în studii, cu excepția efortului intens terminat cu mai puțin de o oră înainte de culcare.',
  keyword: 'sport seara după muncă',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:ghid:sport-seara-dupa-munca'],
  imageAlt: 'Sportivă blondă în echipament negru, așezată pe o bancă în sala de forță, întinde spre cameră un tub de pre-workout Nitrox',
  intrebariRadar: ['antrenament seara', 'sport după serviciu', 'Ce mănânci înainte de antrenamentul de seară?', 'Strică antrenamentul de seară somnul?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['somn mai bun', 'dormi mai bine', 'adormi mai repede', 'relax', 'stres', 'insomni', 'cel mai bun', 'energie rapid', 'sursă de', ' lei', 'arde'], ['somn mai bun', 'adormi', 'relax', 'slăb']);
