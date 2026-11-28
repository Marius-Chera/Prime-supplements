// Rescrierea articolului cata-proteina-trebuie-zi-calcul-greutate-obiectiv (28.11.2026), pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 2.017 afișări, poziția 5,8, 6 clicuri (CTR 0,3%); căutări vizibile: „cata proteina pe zi” (11, 7,5),
// „cata pudra proteica pe zi” (9, 4,8), „calcul proteine” (6, 8,7). Restul afișărilor sunt căutări rare, anonimizate de Google.
// Fapte de produs: textul vechi (eticheta Prime Whey 2 kg, Bourbon Vanilla). Studii verificate cu esummary + efetch pe 28.11.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1781469928' };

const META = {
  handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv',
  id: 'gid://shopify/Article/1025262748023',
  title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv',
  seoTitle: 'Câtă proteină pe zi îți trebuie: calcul pe kg și tabel',
  seoDesc: 'Câtă proteină pe zi: 0,8 g/kg sedentar, 1,6–2,2 g/kg la sală. Calcul pe greutate, tabel pentru 60–100 kg, câtă pudră proteică pe zi și surse PubMed.',
  summary: 'Câtă proteină pe zi îți trebuie depinde de greutate și de obiectiv: aproximativ 0,8 g/kg dacă ești sedentar, 1,2–1,6 g/kg dacă te miști regulat și 1,6–2,2 g/kg dacă te antrenezi cu greutăți. Înmulțești greutatea cu ținta, împarți pe 3–5 mese, iar pudra proteică acoperă doar diferența.',
  keyword: 'cata proteina pe zi',
  imageAlt: 'Prime Whey pe o masă de lemn, cu pui și orez la caserolă, ouă, brânză de vaci și un caiet pentru calculul proteinei pe zi',
};

const SHORT = [
  'Un adult sănătos și sedentar are nevoie de aproximativ 0,8 g de proteine pe kilogram corp pe zi.',
  `Dacă te antrenezi cu greutăți, ținta uzuală este 1,6–2,2 g/kg pe zi (${pubmed('28698222', 'Morton și colab., 2018')}).`,
  'Calculul: greutatea ta × ținta aleasă, apoi împărțit pe 3–5 mese, cu aproximativ 0,4 g/kg la o masă.',
  'Pudra proteică acoperă doar diferența: de obicei 1–2 porții pe zi, nu toată proteina.',
];

const BODY = `<p><strong>Câtă proteină pe zi îți trebuie depinde de greutate și de obiectiv: aproximativ 0,8 g/kg dacă ești sedentar, 1,2–1,6 g/kg dacă te miști regulat și 1,6–2,2 g/kg dacă te antrenezi cu greutăți.</strong> Pentru o persoană de 80 kg, asta înseamnă între 64 g și 176 g pe zi. Calculul e simplu: înmulțești greutatea cu ținta și împarți rezultatul pe mese; tabelul de mai jos îl face deja pentru 60–100 kg.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#necesar-proteine">Care este necesarul de proteine pe zi</a></li>
  <li><a href="#tabel-greutate">Tabel: câtă proteină pe zi după greutate</a></li>
  <li><a href="#calcul-proteine">Cum calculezi proteina pe greutate</a></li>
  <li><a href="#distributie-mese">Cum împarți proteina pe mese</a></li>
  <li><a href="#pudra-proteica">Câtă pudră proteică pe zi</a></li>
  <li><a href="#obiectii">Obiecții frecvente</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="necesar-proteine">Care este necesarul de proteine pe zi</h2>
<p>Necesarul de proteine este cantitatea care îți acoperă nevoile de bază plus cerințele antrenamentului. Valoarea de referință pentru adulți, stabilită de Autoritatea Europeană pentru Siguranța Alimentară (EFSA), este de 0,83 g de proteine pe kilogram corp pe zi, iar în practică se rotunjește la 0,8 g/kg.</p>
<p>Această valoare vizează o persoană sănătoasă, fără efort fizic intens. Când te antrenezi, țintele cresc. Proteinele contribuie la creșterea și la menținerea masei musculare (${REG}), dar asta nu înlocuiește antrenamentul constant.</p>
<p>O meta-analiză pe 49 de studii și 1.863 de participanți care făceau antrenament de forță a găsit că, peste aproximativ 1,6 g/kg pe zi, câștigul suplimentar de masă fără grăsime nu mai creștea vizibil; marginea de sus a intervalului de încredere a fost 2,2 g/kg (${pubmed('28698222', 'Morton și colab., 2018')}). Poziția oficială a Societății Internaționale de Nutriție Sportivă recomandă, pentru cei care se antrenează, 1,4–2,0 g/kg pe zi (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
${table(['Situația ta', 'Proteine pe zi (g/kg)', 'Exemplu la 80 kg'], [
  ['Adult sănătos, activitate redusă', 'aproximativ 0,8', 'aproximativ 64 g'],
  ['Mișcare regulată, menținere', '1,2–1,6', '96–128 g'],
  ['Antrenament de forță, masă musculară', '1,6–2,2', '128–176 g'],
  ['Antrenament de forță în deficit caloric', '1,8–2,2 sau mai mult', '144–176 g'],
])}
<p>Valorile din tabel sunt intervale orientative, nu reguli rigide. Începe de la jumătatea intervalului și ajustează după progres, apetit și cum te simți. Pentru sportivii slabi aflați în deficit caloric, o recenzie sistematică a estimat chiar 2,3–3,1 g pe kg de masă fără grăsime (${pubmed('24092765', 'Helms și colab., 2014')}), o țintă pe care o stabilești cu antrenorul.</p>

<h2 id="tabel-greutate">Tabel: câtă proteină pe zi după greutate</h2>
<p>Ca să nu mai faci calculul de mână, iată totalul zilnic pentru câteva greutăți frecvente (calcul aproximativ, rotunjit la gram).</p>
${table(['Greutatea', 'Sedentar (0,8 g/kg)', 'Activ (1,4 g/kg)', 'Sală (1,6 g/kg)', 'Sală, maxim (2,2 g/kg)'], [
  ['60 kg', '48 g', '84 g', '96 g', '132 g'],
  ['70 kg', '56 g', '98 g', '112 g', '154 g'],
  ['80 kg', '64 g', '112 g', '128 g', '176 g'],
  ['90 kg', '72 g', '126 g', '144 g', '198 g'],
  ['100 kg', '80 g', '140 g', '160 g', '220 g'],
])}

<h2 id="calcul-proteine">Cum calculezi proteina pe greutate</h2>
<p>Calculul proteinei pe zi are doi pași: alegi ținta în g/kg, apoi o înmulțești cu greutatea corporală. Folosește greutatea actuală dacă ești aproape de forma dorită, iar dacă ai mult exces de grăsime, calculează după o greutate-țintă realistă.</p>
<ol>
  <li>Alege ținta din tabelul de mai sus, în funcție de obiectiv.</li>
  <li>Înmulțește cu greutatea ta în kilograme.</li>
  <li>Împarte rezultatul la numărul de mese (de obicei 3–5).</li>
</ol>
<p>Exemplu: ai 70 kg și vrei masă musculară. Alegi 1,8 g/kg și obții 70 × 1,8 = 126 g de proteine pe zi. În 4 mese, vine aproximativ 31 g la fiecare.</p>
<p>Poți verifica rapid ce mănânci acum. Un ou mare are aproximativ 6 g de proteine, iar 100 g de piept de pui gătit au în jur de 30 g. Un jurnal alimentar de trei zile îți arată de cât ai nevoie în plus.</p>

<h2 id="distributie-mese">Cum împarți proteina pe mese</h2>
<p>Contează cel mai mult totalul zilnic, iar distribuția pe mese vine pe locul doi. O recenzie din 2018 propune aproximativ 0,4 g/kg la o masă, în cel puțin 4 mese, ca să ajungi la minimum 1,6 g/kg pe zi; la ținta de 2,2 g/kg, porția urcă la cel mult 0,55 g/kg pe masă (${pubmed('29497353', 'Schoenfeld și Aragon, 2018')}). Pentru 80 kg, asta înseamnă aproximativ 32–44 g la o masă.</p>
<ul>
  <li>pune o sursă de proteină la fiecare masă principală, nu doar la cină;</li>
  <li>adaugă o porție după antrenament sau între mese, dacă mâncarea nu ajunge la țintă.</li>
</ul>
<p>Nu e nevoie să cronometrezi totul la minut. Dacă vrei detaliile momentului, avem un ghid separat despre <a href="/blogs/news/cand-se-ia-proteina">când se ia proteina, înainte sau după antrenament</a>. Dacă nu știi sigur dacă mănânci destul, citește și <a href="/blogs/news/semne-deficit-proteic">semnele de deficit proteic</a>.</p>

${productBox(P, 'Prime Whey 2 kg este pudra proteică din concentrat de zer Prime Supplements, cu 81,5 g de proteine la 100 g de produs (aroma Bourbon Vanilla), 66 de porții și șapte arome.', 'Vezi produsul')}

<h2 id="pudra-proteica">Câtă pudră proteică pe zi</h2>
<p>Câtă pudră proteică pe zi iei depinde de cât îți lipsește din mâncare, nu de o regulă fixă: de obicei 1–2 porții. <a href="/products/prime-whey-2000g">Prime Whey 2 kg</a> conține 81,5 g de proteine la 100 g de produs (aroma Bourbon Vanilla; celelalte arome au valori apropiate), adică 24,4 g de proteine într-o porție de 30 g.</p>
${table(['Cât îți lipsește pe zi', 'Porții de 30 g Prime Whey', 'Proteine din shake'], [
  ['sub 20 g', 'nu e nevoie sau o porție mică', '0–20 g'],
  ['aproximativ 25 g', '1 porție', '24,4 g'],
  ['aproximativ 50 g', '2 porții, la momente diferite', '48,8 g'],
  ['peste 60 g', 'mai întâi mai multă proteină din mese', '–'],
])}
<p>Eticheta recomandă o porție de aproximativ 30 g, amestecată cu apă sau lapte, după antrenament sau ca gustare între mese. Tubul de 2000 g are 66 de porții: cu un shake pe zi ține aproape două luni, cu două pe zi aproximativ o lună.</p>
<p>Exemplu: 80 kg și 1,8 g/kg înseamnă 144 g de proteine pe zi. Dacă din mese obții aproximativ 120 g, un shake de 30 g aduce aproximativ 24 g și închide diferența. Proteina din shake nu înlocuiește mesele; o pui pe lângă o alimentație variată.</p>
<p>După antrenament, shake-ul merge bine alături de un aliment cu carbohidrați, de exemplu <a href="/products/crema-de-orez-tort-de-ciocolata">crema de orez Prime Creamy Rice, tort de ciocolată</a>. Prime Whey are nota 4,75 din 5, din 44 de recenzii ale clienților. Comenzile peste 300 de lei au livrare gratuită.</p>

<h2 id="obiectii">Obiecții frecvente</h2>
<p>Cele mai multe îndoieli țin de gust, de digestie și de siguranță. Răspunsurile de mai jos sunt generale și nu înlocuiesc sfatul medicului.</p>
<ul>
  <li><strong>„Sunt prea multe proteine?”</strong> La persoanele sănătoase, aporturile din intervalele de mai sus sunt uzuale în sport. Dacă ai o afecțiune renală sau urmezi un tratament, discută cu medicul înainte să crești aportul.</li>
  <li><strong>„Mă balonează?”</strong> Prime Whey este din concentrat de zer și conține lactoză (alergen: lapte). Dacă ești sensibil la lactoză, citește comparația dintre <a href="/blogs/news/izolat-vs-concentrat-proteic">izolat și concentrat proteic</a>.</li>
  <li><strong>„Ce gust are?”</strong> Sunt șapte arome, printre care vanilie Bourbon, caramel sărat și ciocolată cu cocos.</li>
  <li><strong>„Conține îndulcitori?”</strong> Da, sucraloză și acesulfam-K, alături de arome. Lista completă a ingredientelor este pe pagina produsului.</li>
</ul>

${productBox(P, 'Dacă mâncarea nu îți acoperă ținta, o porție de aproximativ 30 g de Prime Whey adaugă în jur de 24 g de proteine, cu apă sau cu lapte.', 'Comandă Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Câtă proteină pe zi îmi trebuie?</h3>
<p>Aproximativ 0,8 g pe kilogram corp dacă ești sedentar, 1,2–1,6 g/kg dacă te miști regulat și 1,6–2,2 g/kg dacă te antrenezi cu greutăți. Înmulțește ținta cu greutatea ta.</p>
<h3>Câtă proteină pe zi pentru masă musculară?</h3>
<p>Ținta uzuală este 1,6–2,2 g de proteine pe kilogram corp pe zi. Pentru 80 kg, asta înseamnă între 128 și 176 g. Pornește de la 1,6 g/kg și crește doar dacă progresul se oprește.</p>
<h3>Câtă pudră proteică pe zi pot lua?</h3>
<p>De obicei 1–2 porții de aproximativ 30 g, doar cât îți lipsește din mâncare ca să atingi ținta. Restul proteinei vine din mesele obișnuite.</p>
<h3>Câtă proteină pe zi în deficit caloric?</h3>
<p>Cu antrenament de forță, 1,8–2,2 g/kg te ajută să rămâi aproape de ținta pentru masa musculară. Kilogramele se pierd însă prin deficitul caloric, nu prin proteina în sine.</p>
<h3>Pot să iau toată proteina dintr-o singură masă?</h3>
<p>Poți, dar nu e cea mai practică variantă. Împărțită în 3–5 mese, cu aproximativ 0,4 g/kg la fiecare, este mai ușor de digerat și de ținut constant.</p>
<h3>Se poate lua proteina din zer și în zilele fără antrenament?</h3>
<p>Da, dacă ai nevoie de ea ca să atingi ținta zilnică. Contează totalul zilei, nu doar zilele de sală.</p>

<p>Mai multe produse găsești în colecția <a href="/collections/pudra-proteica">Pudre Proteice</a>.</p>`;

const SOURCES = [
  { cite: 'Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', pmid: '28698222', doi: '10.1136/bjsports-2017-097608' },
  { cite: 'Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', pmid: '28642676', doi: '10.1186/s12970-017-0177-8' },
  { cite: 'Schoenfeld BJ, Aragon AA. How much protein can the body use in a single meal for muscle-building? Implications for daily protein distribution. J Int Soc Sports Nutr. 2018;15:10.', pmid: '29497353', doi: '10.1186/s12970-018-0215-1' },
  { cite: 'Helms ER și colab. A systematic review of dietary protein during caloric restriction in resistance trained lean athletes: a case for higher intakes. Int J Sport Nutr Exerc Metab. 2014;24(2):127-38.', pmid: '24092765', doi: '10.1123/ijsnem.2013-0054' },
  { cite: 'EFSA Panel on Dietetic Products, Nutrition and Allergies. Scientific Opinion on Dietary Reference Values for protein. EFSA Journal. 2012;10(2):2557.', url: 'https://doi.org/10.2903/j.efsa.2012.2557', label: 'doi:10.2903/j.efsa.2012.2557' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cand-se-ia-proteina', title: 'Când se ia proteina: înainte sau după antrenament?', img: A + 'blog-whey-isolate-proteina-prime-whey-go-protein-timing-1775824267307.png?v=1776429004', summary: 'Momentul shake-ului contează mai puțin decât totalul zilei. Ce spun ghidurile.' },
  { handle: 'semne-deficit-proteic', title: 'Semne de deficit proteic: ce e normal la refacere', img: A + 'blog-refacere-musculara-semne-deficit-proteic-2026-1779273831959.png?v=1779877915', summary: 'Ce semne pot arăta că nu mănânci destulă proteină și ce verifici întâi.' },
  { handle: 'proteina-seara-poti-lua-inainte-culcare', title: 'Proteina seara înainte de culcare: ce spun ghidurile și studiile', img: A + 'blog-proteina-seara-poti-lua-inainte-culcare.jpg?v=1795151012', summary: 'Când are sens o porție de proteină seara și cât iei.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['slab']);
