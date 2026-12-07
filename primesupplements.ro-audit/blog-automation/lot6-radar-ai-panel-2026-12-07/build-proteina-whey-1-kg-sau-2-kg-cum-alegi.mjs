// Lotul 6 (7.12.2026), Radar AI – panelul complet, N2: articol NOU „Proteină whey de 1 kg sau de 2 kg: câte porții are și cum alegi”.
// Unghi: mărimea ambalajului – grame pe porție, porții pe tub, cât ține la 1–3 porții pe zi, cum alegi, păstrare. FĂRĂ PREȚURI:
//   doar formula „preț ÷ porții”; pentru prețuri trimitem la cat-costa-proteina-din-zer-romania. NU repetă criteriile de calitate din
//   proteina-cum-alegi-pudra-proteica-calitate și nici studiul de preț – doar legate. Înlocuiește tema nr. 123 din calendarul rutinei.
// Fapte de produs: /products/<handle>.js citite pe 7.12.2026, status ACTIVE verificat prin Admin API (citire).
//   prime-whey-1000g: 1000 g, 33 de porții de 30 g (o măsură), 150–200 ml apă sau lapte, 1–4 porții pe zi; Blueberry Vanilla: 24,4 g
//     proteine / 30 g, 120,6 kcal, 81,3 g / 100 g; „în jur de 23–24 g la celelalte arome”; 7 arome.
//   prime-whey-2000g: 2000 g, 66 de porții de 30 g; Bourbon Vanilla: 24,4 g / 30 g, 120,9 kcal, 81,5 g / 100 g; celelalte arome
//     23,7–24,4 g; aceleași 7 arome; „nu depăși 4 porții pe zi”. Ambele: concentrat proteic din zer, glicină, L-lizină, arome,
//     îndulcitori (sucraloză, acesulfam-K); păstrare „în loc răcoros, ferit de lumină, umiditate și căldură excesivă”.
//   prime-whey-go: plic de 30 g sau cutie cu 15 plicuri; „82 g de proteine la 100 g” (pagina plicurilor rotunjește; tuburile dau 81,3 / 81,5).
//   pachet-starter-forta-prime-whey-2kg-creatina-creapure: ACTIVE, dar toate variantele indisponibile azi (available false) → un singur link, fără stoc.
//   NEVERIFICABIL: niciuna dintre pagini nu dă un termen de valabilitate după deschidere → nu scriem nicio cifră, doar condițiile de păstrare.
// Mențiune (Reg. 432/2012), formularea de pe paginile produselor: „Proteinele contribuie la creșterea masei musculare.”
// PMID din bibliotecă, reverificate azi (esummary; rezumatele 28642676 și 29497353 recitite cu efetch): 28642676 (Jäger 2017),
//   29497353 (Schoenfeld și Aragon 2018), 28698222 (Morton 2018).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const W2 = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const W1 = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };

const SHORT = shortBox([
  'Tubul de 1 kg are 33 de porții de 30 g, iar cel de 2 kg are 66. Pudra, porția și aromele sunt aceleași la Prime Whey.',
  'O porție de 30 g are în jur de 24 g de proteine (24,4 g la Bourbon Vanilla).',
  'La o porție pe zi, 1 kg ține 33 de zile și 2 kg țin 66 de zile; la două porții pe zi, 16 și 33 de zile.',
  'Care merită mai mult afli cu o împărțire: prețul tubului ÷ numărul de porții. Compari doar porții cu aceeași cantitate de proteine.',
]);

const BODY = `<p><strong>Un tub de proteină whey de 2 kg are de două ori mai multe porții decât unul de 1 kg: la Prime Whey, 66 față de 33, fiecare de 30 g. Alegi 2 kg dacă iei proteină zilnic și știi ce aromă îți place; alegi 1 kg pentru prima comandă, pentru o aromă nouă sau dacă o folosești rar.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propria proteină din zer, Prime Whey. Exemplele folosesc tuburile noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași calcule le poți face pe orice proteină.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cifre">Whey de 1 kg și de 2 kg, în cifre</a></li>
  <li><a href="#portie">Câte grame are o porție de proteină whey</a></li>
  <li><a href="#cat-tine">Cât ține un tub de 1 kg și unul de 2 kg</a></li>
  <li><a href="#cum-alegi">Cum alegi între 1 kg și 2 kg</a></li>
  <li><a href="#pret">Ce merită mai mult: calculul pe porție</a></li>
  <li><a href="#pastrare">Cum păstrezi un tub deschis</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cifre">Whey de 1 kg și de 2 kg, în cifre</h2>
<p>Între tubul de 1 kg și cel de 2 kg diferă cantitatea de pudră și numărul de porții; rețeta, porția și aromele sunt aceleași. Cifrele sunt de pe paginile celor două tuburi <a href="/products/prime-whey-2000g">Prime Whey</a>.</p>
${table(['Ce scrie pe etichetă', 'Prime Whey 1 kg', 'Prime Whey 2 kg'], [
  ['Cantitate', '1000 g', '2000 g'],
  ['Porția', '30 g (o măsură)', '30 g (o măsură)'],
  ['Porții în tub', '33', '66'],
  ['Proteine pe porție', '24,4 g (Blueberry Vanilla)', '24,4 g (Bourbon Vanilla)'],
  ['Proteine la 100 g', '81,3 g (Blueberry Vanilla)', '81,5 g (Bourbon Vanilla)'],
  ['Porții pe zi, după etichetă', '1–4', '1–4'],
  ['Arome', '7', 'aceleași 7'],
])}
<p>Proteinele diferă puțin de la o aromă la alta: la tubul de 2 kg, între 23,7 și 24,4 g pe porție. Ingredientele sunt aceleași la ambele mărimi: concentrat proteic din zer, glicină, L-lizină, arome și îndulcitori (sucraloză, acesulfam-K).</p>

${productBox(W2, 'Proteină din concentrat de zer, 2000 g: 66 de porții de 30 g, cu 24,4 g de proteine pe porție la Bourbon Vanilla (23,7–24,4 g la celelalte arome). 7 arome.', 'Vezi Prime Whey 2 kg')}

<h2 id="portie">Câte grame are o porție de proteină whey</h2>
<p>La Prime Whey, o porție are 30 g de pudră, adică o măsură, și aduce în jur de 24 g de proteine. La alte produse, porția este cea din tabelul nutrițional de pe ambalaj.</p>
<p>Gramele de pudră nu sunt grame de proteine: pudra mai conține arome, îndulcitori, puține grăsimi și carbohidrați. Când compari două produse, te uiți și la proteinele pe porție, și la mărimea porției.</p>
<p>Cât ar trebui să aibă o porție? Poziția Societății Internaționale de Nutriție Sportivă dă ca reper general 0,25 g de proteine de calitate pe kilogram corp sau 20–40 g la o masă (${pubmed('28642676', 'Jäger și colab., 2017')}). O altă analiză propune o țintă de 0,4 g pe kilogram corp la fiecare masă, în cel puțin patru mese pe zi (${pubmed('29497353', 'Schoenfeld și Aragon, 2018')}). Reperele sunt pentru toată proteina dintr-o masă, nu doar pentru shake. Necesarul zilnic îl calculezi în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">ghidul pe greutate și obiectiv</a>.</p>
<p>Mențiunea autorizată în UE pentru proteine este: „Proteinele contribuie la creșterea masei musculare” (${REG}).</p>

<h2 id="cat-tine">Cât ține un tub de 1 kg și unul de 2 kg</h2>
<p>Cât ține un tub afli împărțind numărul de porții la câte porții iei pe zi. La o porție pe zi, tubul de 1 kg ține 33 de zile, iar cel de 2 kg ține 66 de zile.</p>
${table(['Porții pe zi', 'Prime Whey 1 kg (33 de porții)', 'Prime Whey 2 kg (66 de porții)'], [
  ['1', '33 de zile', '66 de zile'],
  ['2', '16 zile', '33 de zile'],
  ['3', '11 zile', '22 de zile'],
  ['doar în zilele de antrenament (3 pe săptămână)', '11 săptămâni', '22 de săptămâni'],
])}
<p>Eticheta recomandă 1–4 porții pe zi, în funcție de necesarul proteic. Pudra completează mâncarea: o meta-analiză a 49 de studii, cu 1.863 de participanți, a găsit că suplimentarea cu proteine a adăugat câștiguri mici de forță și masă musculară la antrenamentul cu greutăți și că peste aproximativ 1,6 g de proteine pe kilogram corp pe zi nu a mai apărut un câștig suplimentar (${pubmed('28698222', 'Morton și colab., 2018')}).</p>

<h2 id="cum-alegi">Cum alegi între 1 kg și 2 kg</h2>
<p>Alegi mărimea după cât de des iei proteină și cât de sigur ești pe aromă; pudra este aceeași.</p>
<ul>
  <li><strong>1 kg</strong> dacă e prima comandă, dacă vrei să încerci o aromă nouă, dacă iei proteină doar în zilele de antrenament sau dacă vrei să alternezi două arome.</li>
  <li><strong>2 kg</strong> dacă iei 1–2 porții în fiecare zi, dacă ai deja aroma preferată sau dacă din același tub iau doi oameni din casă.</li>
  <li><strong>Plicuri</strong> dacă îți trebuie o porție la birou sau pe drum: <a href="/products/prime-whey-go">Prime Whey Go</a> are aceeași porție de 30 g, la bucată sau în cutie de 15 plicuri.</li>
</ul>
<p>Dacă te plictisești repede de un gust, două tuburi de 1 kg în arome diferite au tot 66 de porții. Dacă iei și creatină, există <a href="/products/pachet-starter-forta-prime-whey-2kg-creatina-creapure">Pachetul Starter Forță</a>, cu Prime Whey 2 kg și Creatină Creapure® 500 g.</p>
<p>Criteriile de calitate (proteinele la 100 g, ordinea ingredientelor, alergenii) sunt aceleași la orice mărime; le găsești în <a href="/blogs/news/proteina-cum-alegi-pudra-proteica-calitate">cum alegi o proteină whey bună</a>.</p>

<h2 id="pret">Ce merită mai mult: calculul pe porție</h2>
<p>Merită mai mult tubul la care plătești mai puțin pe porția de proteine, nu cel cu prețul mai mic pe raft. Faci două împărțiri, cu prețurile din ziua în care cumperi:</p>
<ul>
  <li><strong>Prețul pe porție</strong> = prețul tubului ÷ numărul de porții (33 la 1 kg, 66 la 2 kg).</li>
  <li><strong>Prețul la 100 g de proteine</strong> = prețul tubului ÷ gramele de proteine din tub × 100. La 24,4 g pe porție, tubul de 1 kg are în jur de 805 g de proteine, iar cel de 2 kg în jur de 1.610 g.</li>
</ul>
<p>A doua împărțire e cea corectă când compari produse diferite, pentru că porțiile nu au peste tot aceeași mărime și aceeași concentrație. Nu trecem prețuri în articol, fiindcă se schimbă; cele de azi sunt pe pagina fiecărui produs, iar comparația pe piață este în studiul nostru <a href="/blogs/news/cat-costa-proteina-din-zer-romania">cât costă proteina din zer în România</a>.</p>
<p>Un tub mare merită doar dacă îl termini. Dacă iei proteină de două ori pe săptămână, 66 de porții țin peste șapte luni.</p>

<h2 id="pastrare">Cum păstrezi un tub deschis</h2>
<p>Un tub deschis se păstrează, conform etichetei, în loc răcoros, ferit de lumină, umiditate și căldură excesivă. Eticheta nu dă un număr de zile după deschidere; data până la care se consumă produsul este tipărită pe tub.</p>
<ul>
  <li>Închide bine capacul după fiecare porție.</li>
  <li>Folosește măsura uscată; nu o băga udă în pudră.</li>
  <li>Nu ține tubul lângă aragaz, pe calorifer sau în mașină.</li>
</ul>
${productBox(W1, 'Aceeași proteină din concentrat de zer, în tub de 1000 g: 33 de porții de 30 g, cu 24,4 g de proteine pe porție la Blueberry Vanilla. Aceleași 7 arome ca la tubul de 2 kg.', 'Vezi Prime Whey 1 kg')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Whey de 1 kg sau de 2 kg, ce merită mai mult?</h3>
<p>Tubul la care prețul împărțit la numărul de porții iese mai mic, cu condiția să îl și termini. Dacă iei proteină zilnic, 2 kg (66 de porții); dacă o iei rar sau testezi o aromă, 1 kg (33 de porții).</p>
<h3>Câte grame de proteină whey într-o porție?</h3>
<p>La Prime Whey, porția este de 30 g de pudră (o măsură) și are în jur de 24 g de proteine: 24,4 g la Bourbon Vanilla, 23,7–24,4 g la celelalte arome ale tubului de 2 kg.</p>
<h3>Proteină whey 1 kg, ce recomanzi?</h3>
<p>Una cu proteinele la 100 g și pe porție scrise clar și cu zerul pe primul loc în lista de ingrediente. Din gama noastră, Prime Whey 1 kg: 33 de porții de 30 g, 7 arome.</p>
<h3>Proteină whey 2 kg la preț bun în România: cum o găsești?</h3>
<p>Împarți prețul fiecărui tub la numărul de porții și compari doar produse cu aceeași cantitate de proteine pe porție. Prețul de azi al tubului Prime Whey 2 kg este pe pagina produsului.</p>
<h3>De unde cumpăr proteină whey de 2 kg la preț bun?</h3>
<p>De la un magazin care afișează ingredientele, valorile nutriționale și numărul de porții, ca să poți face calculul pe porție. Prime Whey 2 kg se găsește pe primesupplements.ro, în magazinul PrimeStore din Sibiu și la recepția sălilor partenere.</p>

<p>Toate proteinele noastre, inclusiv izolatul, sunt în colecția <a href="/collections/pudra-proteica">pudră proteică</a>.</p>`;

const SOURCES = sources([
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Schoenfeld BJ, Aragon AA. How much protein can the body use in a single meal for muscle-building? Implications for daily protein distribution. J Int Soc Sports Nutr. 2018;15:10.', '29497353', '10.1186/s12970-018-0215-1'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cat-costa-proteina-din-zer-romania', title: 'Cât costă de fapt proteina din zer în România? Am comparat 50 de produse', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cat-costa-proteina-din-zer-romania.jpg?v=1795904248', summary: 'Studiul nostru de preț: contează procentul de proteine la 100 g, nu prețul de pe cutie.' },
  { handle: 'proteina-cum-alegi-pudra-proteica-calitate', title: 'Cum alegi o proteină whey bună: 5 criterii și prețul pe 100 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-produse-prime-whey-1.jpg?v=1796124789', summary: 'Cinci lucruri de verificat pe etichetă, indiferent de mărimea tubului.' },
]);

const META = {
  handle: 'proteina-whey-1-kg-sau-2-kg-cum-alegi',
  title: 'Proteină whey de 1 kg sau de 2 kg: câte porții are și cum alegi',
  seoTitle: 'Proteină whey 2 kg sau 1 kg: porții și cum alegi',
  seoDesc: 'Proteină whey 2 kg sau 1 kg: câte porții are fiecare tub, câte grame are o porție, cât ține la 1–3 porții pe zi și cum calculezi care merită.',
  summary: 'Un tub de proteină whey de 2 kg are de două ori mai multe porții decât unul de 1 kg: la Prime Whey, 66 față de 33, fiecare de 30 g, cu în jur de 24 g de proteine. Alegi 2 kg dacă iei proteină zilnic și 1 kg pentru prima comandă sau o aromă nouă; care merită mai mult afli împărțind prețul la numărul de porții.',
  keyword: 'proteină whey 2 kg',
  tags: ['Proteine', 'hub:pudra-proteica', 'intent:cum-alegi:proteina-whey-1-kg-sau-2-kg'],
  imageAlt: '',
  intrebariRadar: [
    'Proteină whey 2 kg la preț bun în România',
    'Whey de 1 kg sau de 2 kg, ce merită mai mult?',
    'Proteină whey 1 kg, ce recomanzi?',
    'De unde cumpăr proteină whey de 2 kg la preț bun?',
    'Câte grame de proteină whey într-o porție?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'cea mai bună', ' lei', ' ron', 'mai ieftin', 'ieftin', 'economise'], ['cel mai bun', 'ieftin']);
