// Lotul 7 (10.12.2026), articolul nr. 10: suplimente-pentru-adolescenti-sportivi.
// Întrebare obligatorie în FAQ: „Ce suplimente poate lua un adolescent de 16–17 ani care merge la sală?”.
// REGULA DIN BRIEF (adolescenți): ton prudent; mâncarea întâi; suplimentele doar cu acordul părinților și, la nevoie, al medicului;
//   atenționările de vârstă citate exact de pe paginile produselor; fără pre-workout cu cafeină și fără arzătoare la minori.
//   Casetele de produs sunt puse DOAR pe alimente (cremă de orez, unt de arahide), nu pe suplimente. Fără linkuri spre pre-workout-uri
//   cu cafeină sau spre arzătoare. Nicio mențiune de sănătate folosită ca argument pentru minori.
// Consecvență cu „creatină la 16 ani”: blocul FAQ anunțat în DE-FACUT ca fiind în lot6/COMPLETARI-FAQ-SI-PAGINA-SIBIU.md NU există în
//   fișier (citit întreg, 10.12.2026). Rămân consecvent cu ce e publicat: articolul creatina-contraindicatii-cine-nu-o-ia și eticheta
//   Creatinei Creapure® („nu se recomandă persoanelor cu vârsta sub 18 ani”); JURNAL 7.12: „articolul spune deja «nu sub 18 ani»”.
// Anti-canibalizare: handle-ul nu există (Admin API, 10.12.2026); niciun articol publicat despre adolescenți.
// Atenționări de vârstă, citate de pe paginile publice ale produselor (10.12.2026):
//   prime-whey-1000g: „supliment alimentar pentru adulți”; „Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.”
//     (eticheta nu dă o vârstă în ani)
//   creatina-creapure: „supliment alimentar pentru adulți”; „Nu se recomandă persoanelor sub 18 ani și femeilor în perioada de sarcină
//     și alăptare.”
//   creatina-monohidrat-micronized-300g-fara-aroma: „Supliment alimentar pentru adulți”; „Nu se recomandă copiilor și femeilor în
//     perioada de sarcină sau alăptare.”
//   nitrox-no-stim: „Conține citicolină: nu este destinat copiilor; nu se recomandă persoanelor sub 18 ani și femeilor în perioada de
//     sarcină sau alăptare.”
//   nitrox (Nitrox 3D): „Conține cafeină (200 mg/porție): nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care
//     alăptează și persoanelor sensibile la cafeină.” (pe aceeași pagină apare și varianta „Nu se recomandă pentru copii”)
//   combat-pro: „Conține cafeină (300 mg/porție): nu se recomandă copiilor, femeilor însărcinate sau care alăptează și persoanelor
//     sensibile la cafeină.”; 30 mg sinefrină/porție (în FAQ-ul paginii apare și „copiilor și adolescenților sub 18 ani”)
//   thermo-core-120-caps: „Nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează și persoanelor sensibile la
//     cafeină sau la alți stimulenți.”; cafeină 49 mg/porție și sinefrină
//   eaa-aminoacizi-esentiali: „Nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare.”
//   cluster-bomb-1000g: „Produsul este pentru adulți.”; 2400 mg creatină/porție
//   Alimente, fără atenționare de vârstă pe pagină: crema-de-orez-fara-aroma (45 g: 158,8 kcal, 35,1 g glucide, 3,6 g proteine; un
//     singur ingredient; poate conține urme de lapte, ou, soia, grâu și pește), unt-de-arahide (100 g: 581 kcal, 26 g proteine, 7 g
//     fibre; un singur ingredient; lingură rasă ≈ 15 g ≈ 87 kcal, 4 g proteine – calculul de pe pagina produsului),
//     instant-oat-cream-800g-25-serv (făină de ovăz, cacao, arome, îndulcitori; valorile sunt pe etichetă, pagina nu le dă).
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit): 24668620 (Desbrow 2014, poziția Sports Dietitians Australia:
//   nevoile se acoperă din alimente de bază, nu din suplimente; carbohidrați și proteine de calitate repartizate pe zi, mai ales după
//   antrenament; atenție la calciu, vitamina D, fier; hidratare), 33670822 (Jagim și Kerksick 2021: date limitate la adolescenți,
//   fără evenimente adverse raportate; autorii au fost plătiți de sponsorul numărului special, un producător de creatină),
//   21624882 (AAP 2011: cafeina și stimulentele din băuturile energizante nu au ce căuta în alimentația copiilor și adolescenților),
//   28438661 (Wikoff 2017: date puține la copii și adolescenți; 2,5 mg cafeină/kg/zi rămâne o recomandare potrivită).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-fara-aroma', title: 'Cremă de orez Prime Creamy Rice – fără aromă, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/3_7135988a-8c3d-41e7-893e-64e6da544bab.jpg?v=1794828955' };
const PB = { handle: 'unt-de-arahide', title: 'Unt de arahide Prime Health, 600 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_UNTDEARAHIDE_600g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  'La 16–17 ani, mâncarea vine întâi: mese regulate cu proteine și carbohidrați, apă și somn.',
  'Creatina, pre-workout-urile și arzătoarele nu sunt recomandate sub 18 ani pe etichetele noastre.',
  'Prime Whey este, pe etichetă, un supliment pentru adulți, nerecomandat copiilor; la un minor, decizia este a părinților și a medicului.',
  'Alimentele obișnuite din gamă, ca untul de arahide sau crema de orez, se folosesc ca la orice masă din familie.',
]);

const BODY = `<p><strong>Întrebarea despre suplimente pentru adolescenți sportivi are un răspuns scurt: un adolescent de 16–17 ani care merge la sală nu are nevoie de ele; mesele regulate, cu proteine și carbohidrați, apa și somnul acoperă ce cere antrenamentul. Creatina, pre-workout-urile și arzătoarele nu sunt recomandate sub 18 ani pe etichetele noastre, iar o pudră proteică se discută întâi cu părinții și, la nevoie, cu medicul.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Articolul este pentru adolescenți și pentru părinții lor. Cităm atenționările de vârstă exact cum apar pe paginile produselor noastre; aceleași rânduri le poți căuta pe orice etichetă.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-poate-lua">Ce suplimente poate lua un adolescent sportiv</a></li>
  <li><a href="#mancarea-intai">Mâncarea întâi: ce spun specialiștii în nutriție sportivă</a></li>
  <li><a href="#alimente">Alimente din gama noastră care sunt mâncare, nu suplimente</a></li>
  <li><a href="#proteina">Pudra proteică: ce scrie pe etichetă</a></li>
  <li><a href="#creatina">Creatina: nu sub 18 ani, conform etichetei</a></li>
  <li><a href="#cafeina">Pre-workout și arzătoare: nu la minori</a></li>
  <li><a href="#parinti">Pentru părinți: cum citiți o etichetă</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-poate-lua">Ce suplimente poate lua un adolescent sportiv</h2>
<p>Un adolescent sportiv nu ia suplimente din proprie inițiativă: pornește de la mâncare, iar orice produs se alege împreună cu părinții, după ce citesc atenționarea de vârstă de pe etichetă. Tabelul arată ce scrie azi pe paginile produselor noastre.</p>
${table(['Produs', 'Ce este', 'Ce scrie despre vârstă'], [
  ['Cremă de orez Prime Creamy Rice', 'aliment', 'nicio atenționare de vârstă'],
  ['Unt de arahide Prime Health', 'aliment', 'nicio atenționare de vârstă; conține arahide'],
  ['Prime Whey', 'supliment alimentar pentru adulți', '„Nu se recomandă copiilor”'],
  ['Creatină Creapure®', 'supliment alimentar pentru adulți', '„Nu se recomandă persoanelor sub 18 ani”'],
  ['Creatină monohidrată micronizată', 'supliment alimentar pentru adulți', '„Nu se recomandă copiilor”'],
  ['Aminoacizi esențiali EAA', 'supliment alimentar', '„Nu se administrează copiilor”'],
  ['Nitrox No-Stim (fără cafeină)', 'pre-workout', '„nu este destinat copiilor; nu se recomandă persoanelor sub 18 ani”'],
  ['Nitrox 3D, Combat Pro (cu cafeină)', 'pre-workout', 'nu se recomandă persoanelor sub 18 ani, respectiv copiilor'],
  ['Thermo Core', 'capsule cu cafeină și sinefrină', '„Nu se recomandă persoanelor sub 18 ani”'],
])}
<p>Unele etichete spun „sub 18 ani”, altele „copiilor”, fără o vârstă în ani. Noi citim ambele formulări la fel de prudent: până la 18 ani, aceste produse nu se iau fără acordul părinților și fără o discuție cu medicul.</p>

${productBox(RICE, 'Aliment cu un singur ingredient: făină de orez pregelatinizată. O porție de 45 g are 158,8 kcal și 35,1 g de glucide, conform etichetei. Poate conține urme de lapte, ou, soia, grâu și pește.', 'Vezi crema de orez')}

<h2 id="mancarea-intai">Mâncarea întâi: ce spun specialiștii în nutriție sportivă</h2>
<p>La adolescenți, nevoile de nutrienți se acoperă din alimente obișnuite, nu din suplimente. Aceasta este poziția asociației dieteticienilor sportivi din Australia, care notează că recomandarea de suplimente unui sportiv în creștere le dă o importanță exagerată față de antrenament și alimentație (${pubmed('24668620', 'Desbrow și colab., 2014')}).</p>
<p>Aceeași poziție recomandă:</p>
<ul>
  <li><strong>Carbohidrați și proteine de calitate repartizate pe toată ziua</strong>, mai ales în perioada de după antrenament.</li>
  <li><strong>Atenție la calciu, vitamina D și fier</strong>, pentru care riscul de deficit este mai mare la această vârstă. Un deficit îl stabilește medicul, prin analize.</li>
  <li><strong>Lichide la îndemână</strong> înainte, în timpul și după sport.</li>
</ul>
<p>Practic: trei mese și una–două gustări, cu un aliment bogat în proteine la fiecare (ouă, lactate, carne, pește, leguminoase), cu pâine, orez, cartofi sau paste și cu apă. Cum așezi mesele în jurul sălii, în ghidul <a href="/blogs/news/ce-mananci-inainte-si-dupa-antrenament">ce mănânci înainte și după antrenament</a>.</p>

<h2 id="alimente">Alimente din gama noastră care sunt mâncare, nu suplimente</h2>
<p>Crema de orez, crema de ovăz și untul de arahide sunt alimente, nu suplimente alimentare, iar pe paginile lor nu apare nicio atenționare de vârstă.</p>
<ul>
  <li><strong><a href="/products/crema-de-orez-fara-aroma">Crema de orez fără aromă</a>:</strong> un singur ingredient, făină de orez; 45 g se amestecă direct cu 150–200 ml de apă sau lapte rece. Celelalte variante sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>; cele aromate conțin îndulcitori.</li>
  <li><strong><a href="/products/unt-de-arahide">Untul de arahide Prime Health</a>:</strong> un singur ingredient, fără zahăr adăugat; 26 g de proteine și 581 kcal la 100 g. O lingură rasă, de aproximativ 15 g, are cam 87 kcal și 4 g de proteine. Nu este pentru cei alergici la arahide.</li>
  <li><strong><a href="/products/instant-oat-cream-800g-25-serv">Instant Oat Cream</a>:</strong> făină de ovăz cu cacao, arome și îndulcitori; valorile nutriționale sunt pe eticheta tubului.</li>
</ul>
<p>Porția se potrivește cu restul meselor. Detalii despre unt, în articolul <a href="/blogs/news/unt-de-arahide-beneficii-sportivi">unt de arahide: proteine și valori la 100 g</a>.</p>

<h2 id="proteina">Pudra proteică: ce scrie pe etichetă</h2>
<p>O pudră proteică este un supliment alimentar pentru adulți, iar la un minor nu se folosește fără acordul părinților. Pe pagina <a href="/products/prime-whey-1000g">Prime Whey</a> scrie: „Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.” Eticheta nu dă o vârstă în ani.</p>
<p>Dacă un adolescent de 16–17 ani nu reușește să mănânce destule proteine, primul pas este revizuirea meselor. Abia apoi părinții pot întreba medicul de familie sau un medic de medicină sportivă dacă o porție de pudră are rost și în ce cantitate. Noi nu stabilim doze pentru minori.</p>

<h2 id="creatina">Creatina: nu sub 18 ani, conform etichetei</h2>
<p>Creatina nu se recomandă sub 18 ani: așa scrie pe eticheta Creatinei Creapure®, „Nu se recomandă persoanelor sub 18 ani și femeilor în perioada de sarcină și alăptare.” Mențiunea de sănătate autorizată în UE pentru creatină se referă la adulții care fac exerciții de mare intensitate (${REG}).</p>
<p>O recenzie despre creatină la copii și adolescenți notează că datele pe adolescenți sportivi sunt limitate și că studiile existente nu au raportat evenimente adverse (${pubmed('33670822', 'Jagim și Kerksick, 2021')}). Limita, declarată de autori: au fost plătiți pentru articol de sponsorul numărului special, un producător de creatină. Pentru noi, regula rămâne eticheta. Detalii, în articolul <a href="/blogs/news/creatina-contraindicatii-cine-nu-o-ia">creatina: contraindicații și cine nu o ia</a>.</p>
<p>Atenție la creatina „ascunsă”: unele băuturi pentru antrenament o conțin. Cluster Bomb are 2400 mg pe porție și este, conform paginii, pentru adulți.</p>

<h2 id="cafeina">Pre-workout și arzătoare: nu la minori</h2>
<p>Produsele cu cafeină și sinefrină nu sunt pentru minori. Academia Americană de Pediatrie a concluzionat că stimulentele și cafeina din băuturile energizante nu au ce căuta în alimentația copiilor și adolescenților (${pubmed('21624882', 'Committee on Nutrition, 2011')}).</p>
<p>O recenzie sistematică a găsit puține date la copii și adolescenți și a păstrat ca reper 2,5 mg de cafeină pe kg corp pe zi (${pubmed('28438661', 'Wikoff și colab., 2017')}). La 60 kg, reperul înseamnă 150 mg pe zi (calcul aproximativ). O porție de Nitrox 3D are 200 mg de cafeină, iar una de Combat Pro are 300 mg și 30 mg de sinefrină: ambele trec de reper dintr-o singură porție.</p>
<p>Nici varianta fără cafeină nu este o soluție: Nitrox No-Stim conține citicolină și creatină, iar eticheta nu îl recomandă sub 18 ani. Capsulele Thermo Core, cu cafeină și sinefrină, au aceeași atenționare.</p>

<h2 id="parinti">Pentru părinți: cum citiți o etichetă</h2>
<p>Înainte de orice produs, citiți împreună trei rânduri de pe etichetă.</p>
<ul>
  <li><strong>Atenționările:</strong> căutați „sub 18 ani”, „copiilor”, „adulți”.</li>
  <li><strong>Lista de ingrediente:</strong> căutați cafeină, sinefrină, creatină, citicolină.</li>
  <li><strong>Doza zilnică:</strong> este stabilită pentru adulți; nu o împărțiți după ureche.</li>
</ul>
<p>Lista scurtă pentru adulții aflați la început este în ghidul <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">suplimente pentru sală: ce îți trebuie la început</a>.</p>

${productBox(PB, 'Aliment cu un singur ingredient: 100% unt de arahide, fără zahăr adăugat, fără sare, fără ulei de palmier. 26 g de proteine la 100 g, conform etichetei. Conține arahide.', 'Vezi untul de arahide')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente poate lua un adolescent de 16–17 ani care merge la sală?</h3>
<p>De regulă, niciunul nu este necesar: mesele regulate, apa și somnul acoperă ce cere antrenamentul. Creatina, pre-workout-urile și arzătoarele nu sunt recomandate sub 18 ani pe etichetele noastre. O pudră proteică este un supliment pentru adulți și se discută întâi cu părinții și cu medicul.</p>
<h3>Este sigur să iei creatină la 16 ani?</h3>
<p>Eticheta Creatinei Creapure® spune că produsul nu se recomandă persoanelor sub 18 ani, iar mențiunea autorizată în UE se referă la adulți. Studiile pe adolescenți sunt puține (${pubmed('33670822', 'Jagim și Kerksick, 2021')}). La 16 ani, creatina nu se ia fără acordul părinților și fără avizul medicului.</p>
<h3>Poate lua un adolescent proteină whey?</h3>
<p>Prime Whey este, conform etichetei, un supliment alimentar pentru adulți și nu se recomandă copiilor. Proteinele se iau întâi din mâncare. Dacă mesele nu ajung, părinții întreabă medicul înainte de a cumpăra o pudră.</p>
<h3>De la ce vârstă poți lua pre-workout?</h3>
<p>De la 18 ani, dacă urmezi etichetele noastre: Nitrox 3D și Nitrox No-Stim nu se recomandă persoanelor sub 18 ani, iar Combat Pro nu se recomandă copiilor. Formulele cu cafeină au 200–300 mg pe porție.</p>
<h3>Ce mănâncă un adolescent înainte și după sală?</h3>
<p>O masă obișnuită, cu carbohidrați și proteine, cu câteva ore înainte, și o altă masă după antrenament, plus apă. Nu este nevoie de produse speciale.</p>`;

const SOURCES = sources([
  src('Desbrow B și colab. Sports Dietitians Australia position statement: sports nutrition for the adolescent athlete. Int J Sport Nutr Exerc Metab. 2014;24(5):570-84.', '24668620', '10.1123/ijsnem.2014-0031'),
  src('Jagim AR, Kerksick CM. Creatine Supplementation in Children and Adolescents. Nutrients. 2021;13(2):664.', '33670822', '10.3390/nu13020664'),
  src('Committee on Nutrition and the Council on Sports Medicine and Fitness. Sports drinks and energy drinks for children and adolescents: are they appropriate? Pediatrics. 2011;127(6):1182-9.', '21624882', '10.1542/peds.2011-0965'),
  src('Wikoff D și colab. Systematic review of the potential adverse effects of caffeine consumption in healthy adults, pregnant women, adolescents, and children. Food Chem Toxicol. 2017;109(Pt 1):585-648.', '28438661', '10.1016/j.fct.2017.04.002'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'creatina-contraindicatii-cine-nu-o-ia', title: 'Creatina: contraindicații și cine nu ar trebui să o ia', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-creatina-contraindicatii-cine-nu-o-ia.jpg?v=1792667467', summary: 'Cine nu o ia și când întrebi medicul.' },
  { handle: 'suplimente-pentru-sala-ce-iti-trebuie-la-inceput', title: 'Suplimente pentru sală: ce îți trebuie de fapt la început', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-4.jpg?v=1795896000', summary: 'Lista scurtă pentru adulții aflați la început.' },
]);

const META = {
  handle: 'suplimente-pentru-adolescenti-sportivi',
  title: 'Suplimente pentru adolescenți sportivi: ce spun etichetele',
  seoTitle: 'Suplimente pentru adolescenți sportivi: ce e permis',
  seoDesc: 'Suplimente pentru adolescenți sportivi: mâncarea întâi, acordul părinților și ce scrie pe etichete despre vârstă. Creatină și pre-workout: nu sub 18 ani.',
  summary: 'Un adolescent de 16–17 ani care merge la sală nu are nevoie de suplimente: mesele regulate, apa și somnul acoperă ce cere antrenamentul. Creatina, pre-workout-urile și arzătoarele nu sunt recomandate sub 18 ani pe etichetele noastre, iar o pudră proteică se discută întâi cu părinții și cu medicul.',
  keyword: 'suplimente pentru adolescenți sportivi',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-adolescenti-sportivi'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente poate lua un adolescent de 16–17 ani care merge la sală?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'energie', 'sursă de', 'masă musculară', 'masa musculară', 'crește mai', 'înălțime', 'products/nitrox"', 'products/combat-pro', 'products/thermo-core'], ['garantat', 'energie', 'masă musculară']);
