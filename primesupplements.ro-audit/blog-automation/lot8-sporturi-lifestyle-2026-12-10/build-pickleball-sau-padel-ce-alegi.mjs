// Lotul 8 (10.12.2026), nr. 7: articol NOU „Pickleball sau padel: ce alegi” (BRIEF.md lot 8; reguli loturile 5 și 7).
// Căutări Google RO: pickleball ce este · pickleball vs padel · pickleball reguli.
// Dublură verificată (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „pickleball” în titlu.
// Unghi: diferențe generale între sporturi, efort, pentru cine e fiecare; hidratare și proteine spuse puțin și cinstit.
// Sport nou: descris neutru, fără cluburi, competiții, federații, mărci de echipament sau jucători reali. Fără dimensiuni de teren,
//   fără sistem de punctaj detaliat (nu le dăm, regulamentele se schimbă); doar regulile de bază larg descrise.
// Fapte de produs (Admin API în citire, 10.12.2026; ACTIVE, cu stoc):
//   prime-whey-2000g (stoc 623): 24,4 g proteine / 30 g (Bourbon Vanilla), 1–4 porții pe zi; nu se recomandă copiilor și femeilor
//     în perioada de sarcină sau alăptare.
//   potassium-complex-80-caps (109): 3 capsule = 324 mg potasiu + 240 mg magneziu; la masă; nu sub 18 ani, sarcină, alăptare.
// Mențiuni (Reg. 432/2012, text RO): proteinele contribuie la menținerea masei musculare; potasiul și magneziul contribuie la funcționarea
//   normală a sistemului muscular.
// Studii verificate azi (PubMed, rezumat citit): 31796221 (Forrester 2020, leziuni la urgențe), 36087934 (Webber 2023, 53 de jucători,
//   62 de ani în medie), 39330711 (Navalta 2024, ceasuri), 40942670 (Marcos-Rivero 2025, padel), 40606278 (Paulauskas 2025).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const POT = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-produse-potassium-complex-l-carnitina-1.jpg?v=1794336094' };

const SHORT = shortBox([
  'Pickleball și padel sunt sporturi cu paletă, jucate des la dublu, dar padelul are pereți și un ritm mai rapid.',
  `La pickleball, jucători în medie de 62 de ani au stat peste 70% din timp în zona de efort moderat sau intens (${pubmed('36087934', 'Webber și colab., 2023')}).`,
  'Pickleball e mai ușor de învățat de la zero; padelul cere mai multă mișcare și mai multe sprinturi scurte.',
  'Niciunul nu cere suplimente speciale: apă, mâncare normală și, dacă nu ajungi la proteine, o pudră din zer.',
]);

const BODY = `<p><strong>Pickleball sau padel: alegi pickleball dacă vrei un sport ușor de învățat, cu teren mic și ritm moderat, și padel dacă vrei mai multă alergare, pereți și schimburi rapide. Ambele sunt sporturi cu paletă, jucate des la dublu, și ambele contează ca mișcare moderată sau intensă.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Nu vindem palete, mingi sau echipament; partea de alimentație o scriem pe produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Pickleball sau padel: diferențele pe scurt</a></li>
  <li><a href="#pickleball">Ce este pickleball și cum se joacă</a></li>
  <li><a href="#efort">Cât efort cere fiecare</a></li>
  <li><a href="#pentru-cine">Pentru cine e fiecare</a></li>
  <li><a href="#alimentatie">Hidratare și proteine: ce îți trebuie, cinstit</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Pickleball sau padel: diferențele pe scurt</h2>
<p>Diferența principală este ritmul: padelul e mai rapid și mai alergat, pickleball e mai lent și mai tehnic la fileu. Tabelul compară cele două sporturi în linii mari; detaliile de regulament se schimbă și variază de la o organizație la alta.</p>
${table(['', 'Pickleball', 'Padel'], [
  ['Cu ce lovești', 'paletă plină, minge ușoară din plastic, cu găuri', 'paletă perforată, minge asemănătoare celei de tenis'],
  ['Terenul', 'mic, fără pereți', 'închis, cu pereți de care mingea poate sări'],
  ['Simplu sau dublu', 'ambele', 'aproape mereu dublu'],
  ['Ritmul', 'moderat, multe lovituri scurte la fileu', 'rapid, schimbări dese de direcție'],
  ['Cât înveți', 'câteva ore până joci un meci', 'mai mult, din cauza pereților'],
  ['Efort măsurat', 'aprox. 70% din pulsul maxim estimat la jucători de 62 de ani', 'puls în creștere de la un set la altul la amatori'],
])}
<p>Pentru ambele, mâncarea și apa contează mai mult decât orice supliment. Cum bei apă vara, pe teren în aer liber, găsești în <a href="/blogs/news/potasiu-si-retentia-de-apa">potasiul și apa din corp</a> și în secțiunea despre hidratare de mai jos.</p>

${productBox(WHEY, 'Concentrat proteic din zer, cu 24,4 g de proteine în măsura de 30 g (Bourbon Vanilla). Îl folosești doar dacă nu ajungi la proteine din mâncare. Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.', 'Vezi Prime Whey')}

<h2 id="pickleball">Ce este pickleball și cum se joacă</h2>
<p>Pickleball este un sport cu paletă care combină elemente din tenis, badminton și tenis de masă, jucat pe un teren mic, cu o minge ușoară din plastic. A devenit foarte popular printre adulții de peste 50 de ani: într-o analiză a leziunilor tratate la urgențe, 90,9% dintre pacienți aveau 50 de ani sau mai mult (${pubmed('31796221', 'Forrester, 2020')}).</p>
<p>Regulile de bază, în linii mari: serviciul se face pe sub mână, iar lângă fileu există o zonă în care nu ai voie să lovești mingea din zbor. De aceea jocul are multe lovituri scurte și precise, nu doar forță. Punctajul și dimensiunile exacte ale terenului le afli de la locul unde joci, pentru că pot diferi.</p>
<p>Padelul se joacă aproape mereu la dublu, pe un teren închis cu pereți. Mingea poate fi jucată și după ce sare din perete, ceea ce lungește schimburile.</p>

<h2 id="efort">Cât efort cere fiecare</h2>
<p>Ambele sporturi sunt efort moderat spre intens, dar padelul are mai multe sprinturi scurte. La pickleball, un studiu pe 53 de jucători recreaționali, în medie de 62 de ani, a măsurat un puls mediu de aproximativ 111 bătăi pe minut, adică 70–71% din maximul estimat, la simplu și la dublu. Peste 70% din timpul de joc a fost în zona moderată sau intensă, iar pașii pe oră au fost 3.322 la simplu și 2.791 la dublu (${pubmed('36087934', 'Webber și colab., 2023')}).</p>
<p>La padel, în 13 meciuri între amatori, durata medie a fost de 57,2 minute, iar încărcarea inimii a crescut de la primul la al treilea set (${pubmed('40942670', 'Marcos-Rivero și colab., 2025')}). Comparat cu tenisul la dublu, padelul a avut mai multe schimburi și mai mult timp de joc efectiv (${pubmed('40606278', 'Paulauskas și colab., 2025')}).</p>
<p>Despre calorii: nu te baza pe cifra de pe ceas. Într-un test cu 20 de adulți care au jucat pickleball, ceasurile au măsurat corect pulsul, dar estimarea caloriilor a avut erori de aproximativ 19–28% (${pubmed('39330711', 'Navalta și colab., 2024')}). Folosește pulsul ca reper, nu caloriile.</p>

<h2 id="pentru-cine">Pentru cine e fiecare</h2>
<p>Pickleball se potrivește celor care încep de la zero, celor peste 50 de ani și celor care vor un sport social, fără multă alergare. Padelul se potrivește celor care au mai jucat sporturi cu racheta sau vor un efort mai intens.</p>
<ul>
  <li><strong>Ai genunchi sau umeri sensibili:</strong> începi cu meciuri scurte, oricare ar fi sportul, și întrebi medicul dacă ai o problemă cunoscută.</li>
  <li><strong>Ai peste 50 de ani:</strong> atenție la căderi. În aceeași analiză de la urgențe, cele mai frecvente leziuni au fost entorsele și întinderile (28,7%) și fracturile (27,7%) (${pubmed('31796221', 'Forrester, 2020')}). Încălțămintea potrivită și încălzirea contează mai mult decât orice supliment.</li>
  <li><strong>Cauți un sport cu prietenii:</strong> ambele se joacă des la dublu; contează mai mult unde găsești teren și parteneri aproape de casă.</li>
</ul>

<h2 id="alimentatie">Hidratare și proteine: ce îți trebuie, cinstit</h2>
<p>La un meci de o oră de pickleball sau padel îți trebuie apă și o masă normală, nu suplimente. Bei câteva înghițituri la fiecare pauză și mai mult vara, pe teren în aer liber.</p>
<p>Unde pot ajuta produsele, ca să fim corecți:</p>
<ul>
  <li><strong>Proteinele</strong>, dacă mănânci puțină carne, ouă sau lactate. O porție de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine. Proteinele contribuie la menținerea masei musculare (${REG}). Cât îți trebuie pe zi afli în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</li>
  <li><strong>Potasiul și magneziul</strong>, dacă mănânci puține legume, fructe și nuci. <a href="/products/potassium-complex-80-caps">Potassium Complex</a> are 324 mg de potasiu și 240 mg de magneziu în 3 capsule; potasiul și magneziul contribuie la funcționarea normală a sistemului muscular (${REG}). Dacă iei tratament pentru tensiune sau ai o boală de rinichi, întrebi medicul înainte.</li>
  <li><strong>Gustarea de după meci:</strong> un baton proteic sau un iaurt, dacă masa e departe. Aromele sunt în colecția <a href="/collections/batoane-proteice">Batoane proteice</a>.</li>
</ul>
<p>Ce nu îți trebuie: pre-workout cu cafeină, băuturi „de efort” la un meci de o oră sau creatină pentru jocul propriu-zis. Lista discutată pe larg pentru sporturile cu racheta este în <a href="/blogs/news/suplimente-pentru-tenis-si-padel">suplimente pentru tenis și padel</a>.</p>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(POT, 'Capsule cu 324 mg de potasiu și 240 mg de magneziu la doza zilnică de 3 capsule, luate de preferat la masă. Nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Vezi Potassium Complex')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este pickleball?</h3>
<p>Pickleball este un sport cu paletă, jucat la simplu sau la dublu pe un teren mic, cu o minge ușoară din plastic cu găuri. Combină elemente din tenis, badminton și tenis de masă și se învață repede.</p>
<h3>Pickleball sau padel: care e diferența?</h3>
<p>Padelul se joacă pe un teren închis, cu pereți, și e mai rapid și mai alergat. Pickleball are teren mic, fără pereți, ritm moderat și multe lovituri scurte la fileu.</p>
<h3>Care sunt regulile de bază la pickleball?</h3>
<p>În linii mari, serviciul se face pe sub mână, iar lângă fileu e o zonă în care nu lovești mingea din zbor. Punctajul și dimensiunile terenului le verifici la locul unde joci, pentru că pot diferi.</p>
<h3>Pickleball e un sport bun pentru cei peste 50 de ani?</h3>
<p>Mulți jucători sunt peste 50 de ani, iar efortul măsurat a fost moderat spre intens (${pubmed('36087934', 'Webber și colab., 2023')}). Riscul principal sunt căderile, deci contează încălzirea, încălțămintea și acordul medicului dacă ai probleme cunoscute.</p>
<h3>Ai nevoie de suplimente pentru pickleball sau padel?</h3>
<p>De obicei nu. Apa, mâncarea normală și somnul ajung; o proteină din zer are rost doar dacă nu ajungi la proteine din mâncare.</p>`;

const SOURCES = sources([
  src('Forrester MB. Pickleball-Related Injuries Treated in Emergency Departments. J Emerg Med. 2020;58(2):275-279.', '31796221', '10.1016/j.jemermed.2019.09.016'),
  src('Webber SC și colab. Physical Activity Intensity of Singles and Doubles Pickleball in Older Adults. J Aging Phys Act. 2023;31(3):365-370.', '36087934', '10.1123/japa.2022-0194'),
  src('Navalta JW și colab. Validity and Reliability of Wearable Technology Devices during Simulated Pickleball Game Play. Sports (Basel). 2024;12(9):234.', '39330711', '10.3390/sports12090234'),
  src('Marcos-Rivero B și colab. Evolution of Physiological Responses and Fatigue Analysis in Padel Matches According to Match Outcome and Playing Position. Sensors (Basel). 2025;25(17):5240.', '40942670', '10.3390/s25175240'),
  src('Paulauskas R și colab. Padel vs. tennis doubles: a comparison of performance demands and game attributes. Front Sports Act Living. 2025;7:1540424.', '40606278', '10.3389/fspor.2025.1540424'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Calculul pe kilogram, pentru greutatea și obiectivul tău.' },
  { handle: 'potasiu-si-retentia-de-apa', title: 'Potasiul și apa din corp: ce face și cât îți trebuie', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-suplimente-potasiu-alimentatie-calatorii-2026-1776206864825_3b7f8204-c1e4-47d5-ab4b-931df9112d77.png?v=1795904631', summary: 'Ce face potasiul și de unde îl iei din mâncare.' },
]);

const META = {
  handle: 'pickleball-sau-padel-ce-alegi',
  title: 'Pickleball sau padel: ce alegi, diferențe și efort',
  seoTitle: 'Pickleball sau padel: diferențe și ce alegi',
  seoDesc: 'Pickleball sau padel: ce este fiecare, regulile de bază, cât efort cer, pentru cine se potrivesc și ce îți trebuie cinstit la hidratare și proteine.',
  summary: 'Alegi pickleball dacă vrei un sport ușor de învățat, cu teren mic și ritm moderat, și padel dacă vrei mai multă alergare, pereți și schimburi rapide. Ambele sunt mișcare moderată spre intensă și nu cer suplimente speciale: apă, mâncare normală și proteine suficiente.',
  keyword: 'pickleball sau padel',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:comparatie:pickleball-sau-padel'],
  imageAlt: 'Patru jucători amatori la dublu pe un teren de pickleball în aer liber, cu palete și o minge de plastic cu găuri',
  intrebariRadar: ['Ce este pickleball?', 'Pickleball sau padel: care e diferența?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'energie rapid', 'sursă de carbohidr', 'sursă de energ', 'cel mai bun', 'arde '], ['cramp', 'energie', 'slăb']);
