// Lotul 7 (10.12.2026), nr. 50: articol NOU „Suplimente post-antrenament: ce iei după sală” (căutare Google: „suplimente post antrenament”).
// ATENȚIE, TEMĂ APROPIATĂ: suplimente-recuperare-dupa-antrenament (lot 6, publicat 10.12) răspunde la „ce suplimente sunt bune pentru recuperare”
//   (dovezi despre durerea musculară, glutamină, magneziu). Ca să nu fie dublură, aici e DOAR unghiul din handle: MOMENTUL.
//   Ce are rost să iei chiar după sală, ce poate aștepta, ce se ia de fapt înainte sau în timpul antrenamentului, ce pui în același shaker
//   și cât iese pe etichetă. Fără glutamină, magneziu și durere musculară (trimitere spre articolul din lotul 6).
// Alte articole apropiate, doar legate: cand-se-ia-proteina, cand-se-ia-creatina-inainte-sau-dupa-antrenament,
//   carbohidrati-dupa-antrenament-refacerea-glicogenului (toate publicate, 200 azi). ce-mananci-inainte-si-dupa-antrenament (lot 5, apare 11.12)
//   și baton-proteic-sau-shake-dupa-antrenament (lot 6) nu sunt legate, pentru că azi dau 404.
// Anti-dublură (Admin API + curl, 10.12): handle-ul nu există (404).
// Fapte de produs (Admin API, metafield-uri custom.*, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   prime-whey-2000g (624): 30 g (o măsură) cu 150–200 ml apă sau lapte; 1–4 porții/zi; Bourbon Vanilla: 24,4 g proteine, 1,3 g carbohidrați, 120,9 kcal.
//   pure-isolate-2000g (378): 27 g = 23,5 g proteine; „după antrenament sau pe parcursul zilei”.
//   creatina-creapure (134): porție 5 g, 3–5 g/zi; „se amestecă în apă sau în shake-ul proteic”; suficiente lichide.
//   crema-de-orez-tort-de-ciocolata (139): aliment; 45 g = 155,8 kcal, 32,6 g glucide, 4,2 g proteine; „se consumă ca atare sau adăugată în smoothie-uri ori shake-uri proteice”.
//   eaa-aminoacizi-esentiali (310): 6 g = 5350 mg; „între mese, cu 30–45 de minute înainte de antrenament sau imediat după”; 1–3 porții/zi.
//   cluster-bomb-1000g (145): 30 g cu 300–400 ml apă, „pe parcursul antrenamentului”; 19,9 g carbohidrați, 2400 mg creatină/porție.
// Calcul propriu (marcat în text): Prime Whey 30 g + cremă de orez 45 g = 28,6 g proteine, 33,9 g carbohidrați, 276,7 kcal.
// Mențiuni (Reg. 432/2012, formulările de pe paginile produselor): proteine (creșterea și menținerea masei musculare), creatină 3 g/zi.
//   Mențiunea carbohidraților pentru refacerea funcției musculare (Reg. 2015/7) NU e folosită: textul oficial nu a putut fi verificat azi (EUR-Lex nu răspunde la curl).
// Studii: toate din bibliotecă (SURSE-PUBMED.md), cu formulările deja verificate în loturile 5 și 6: 24299050 (Schoenfeld 2013), 28070459 (Schoenfeld 2017),
//   23360586 (Aragon și Schoenfeld 2013), 28919842 (Kerksick 2017), 23919405 (Antonio și Ciccone 2013), 22451437 (Churchward-Venne 2012). Niciun PMID nou.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  'După sală au rost două suplimente: o porție de proteină, dacă următoarea masă e departe, și creatina, dacă atunci îți e mai ușor să o iei zilnic.',
  'Niciunul nu trebuie luat în primele 30 de minute: la proteină contează totalul zilei, la creatină contează să nu sari zile.',
  'Carbohidrații imediat după contează doar dacă mai ai un antrenament în aceeași zi.',
  'Pre-workout-ul și băutura intra-workout nu sunt suplimente post-antrenament; se iau înainte, respectiv în timpul antrenamentului.',
]);

const BODY = `<p><strong>Ca suplimente post-antrenament au rost o porție de proteină din zer, cu 20–40 g de proteine, dacă următoarea masă e la mai mult de o oră sau două, și creatina monohidrată, 3–5 g, dacă după sală îți e cel mai simplu să o iei zilnic. Carbohidrații imediat după contează doar când ai al doilea antrenament în aceeași zi. Restul poate aștepta masa.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. În gama noastră nu există un produs numit „post-workout”; exemplele folosesc proteina, creatina și crema de orez, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente post-antrenament: ce iei după sală</a></li>
  <li><a href="#proteina">Proteina după sală: cât de repede</a></li>
  <li><a href="#creatina">Creatina după sală: comodă, nu obligatorie</a></li>
  <li><a href="#carbohidrati">Carbohidrații: când îi pui în shake</a></li>
  <li><a href="#shaker">Ce pui în shaker: trei variante, cu cifrele de pe etichetă</a></li>
  <li><a href="#nu-dupa">Ce nu este supliment post-antrenament</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente post-antrenament: ce iei după sală</h2>
<p>Un supliment post-antrenament este orice supliment luat în prima oră sau două după efort; nu este o categorie definită de lege. Produsele vândute sub numele „post-workout” amestecă de obicei proteine sau aminoacizi, carbohidrați și creatină. Le poți lua și separat.</p>
${table(['Supliment', 'Trebuie luat chiar după sală?', 'Ce scrie pe eticheta noastră'], [
  ['Proteină din zer', 'nu neapărat; e momentul cel mai practic', 'Prime Whey: 30 g cu 150–200 ml de apă sau lapte, 1–4 porții pe zi'],
  ['Izolat din zer', 'nu neapărat', 'Pure Isolate: 27 g, „după antrenament sau pe parcursul zilei”'],
  ['Creatină monohidrată', 'nu; important e să o iei zilnic', 'Creatină Creapure®: 3–5 g pe zi, în apă sau în shake-ul proteic'],
  ['Cremă de orez (aliment)', 'doar dacă vrei carbohidrați în shake', 'Prime Creamy Rice: 45 g, ca atare sau în shake-uri proteice'],
  ['Aminoacizi esențiali', 'opțional', 'EAA: 6 g, între mese, înainte de antrenament sau imediat după'],
  ['Băutură intra-workout', 'nu; se bea în timpul antrenamentului', 'Cluster Bomb: 30 g cu 300–400 ml de apă, pe parcursul antrenamentului'],
])}

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 66 de porții, 7 arome. Proteinele contribuie la creșterea și la menținerea masei musculare.', 'Vezi Prime Whey')}

<h2 id="proteina">Proteina după sală: cât de repede</h2>
<p>Proteina nu trebuie băută în primele 30 de minute; intervalul util este de câteva ore. Într-o meta-analiză, după ce s-a ținut cont de totalul de proteine din zi, momentul nu a mai contat pentru forță și masă musculară (${pubmed('24299050', 'Schoenfeld și colab., 2013')}).</p>
<p>Un studiu de 10 săptămâni pe 21 de bărbați antrenați a comparat 25 g de proteină luate imediat înainte cu aceeași cantitate luată imediat după antrenament. Rezultatele au fost asemănătoare (${pubmed('28070459', 'Schoenfeld și colab., 2017')}). Lotul e mic.</p>
<p>Regula practică: masa dinaintea antrenamentului și cea de după să nu fie la mai mult de 3–4 ore una de alta. Dacă ai mâncat ultima dată cu peste 3–4 ore înainte de sală, cel puțin 25 g de proteine cât mai curând după au sens (${pubmed('23360586', 'Aragon și Schoenfeld, 2013')}).</p>
<p>De aici vine rostul shake-ului: ajungi acasă abia peste două ore, iar o porție de <a href="/products/prime-whey-2000g">Prime Whey</a> îți dă în jur de 24 g de proteine fără să gătești. Dacă mănânci o masă normală în prima oră, nu ai nevoie de shake. Pe larg, în <a href="/blogs/news/cand-se-ia-proteina">când se ia proteina</a>; restul gamei este în colecția <a href="/collections/pudra-proteica">Pudre proteice</a>.</p>

<h2 id="creatina">Creatina după sală: comodă, nu obligatorie</h2>
<p>Creatina funcționează prin acumulare în mușchi, zi după zi, așa că ora contează foarte puțin. Mențiunea autorizată este legată de doză, nu de moment: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}), la un consum zilnic de 3 g.</p>
<p>Un singur studiu mic a comparat direct momentele: 19 culturiști amatori au luat 5 g de creatină fie înainte, fie după antrenament, timp de 4 săptămâni. Ambele grupuri au progresat; diferența în favoarea variantei „după” a fost mică și nesigură statistic (${pubmed('23919405', 'Antonio și Ciccone, 2013')}).</p>
<p>Avantajul real al momentului „după sală” este obiceiul: pui creatina în același shaker cu proteina și nu o mai uiți. Eticheta de la <a href="/products/creatina-creapure">Creatina Creapure®</a> spune chiar asta: 3–5 g pe zi, în apă sau în shake-ul proteic, cu suficiente lichide în timpul zilei. În zilele fără antrenament o iei la orice masă. Detalii în <a href="/blogs/news/cand-se-ia-creatina-inainte-sau-dupa-antrenament">când se ia creatina</a>.</p>

<h2 id="carbohidrati">Carbohidrații: când îi pui în shake</h2>
<p>Carbohidrații imediat după antrenament sunt urgenți într-un singur caz: când ai mai puțin de 4 ore până la următorul efort. Pentru această situație, Societatea Internațională de Nutriție Sportivă vorbește despre aproximativ 1,2 g de carbohidrați pe kg corp pe oră; tot ea notează că antrenamentul cu greutăți scade glicogenul din mușchi mai puțin decât anduranța (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
<p>Dacă te antrenezi o dată pe zi, masa de după acoperă carbohidrații. Îi pui în shake când nu ai timp de masă sau vrei mai multe calorii. Cantitățile sunt în articolul <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament</a>.</p>

<h2 id="shaker">Ce pui în shaker: trei variante, cu cifrele de pe etichetă</h2>
<p>Cea mai simplă variantă este proteina cu apă; celelalte două adaugă creatină și carbohidrați. Cifrele sunt adunate din declarațiile nutriționale (Prime Whey Bourbon Vanilla și crema de orez cu aromă de tort de ciocolată); totalurile sunt calcul propriu.</p>
${table(['Varianta', 'Ce pui', 'Ce iese'], [
  ['1. Doar proteină', '30 g Prime Whey, 150–200 ml de apă', '24,4 g proteine, 1,3 g carbohidrați, 120,9 kcal'],
  ['2. Proteină și creatină', 'varianta 1 plus 3–5 g de creatină', 'aceleași valori, plus doza zilnică de creatină'],
  ['3. Cu carbohidrați', 'varianta 1 plus 45 g de cremă de orez și mai multă apă', '28,6 g proteine, 33,9 g carbohidrați, 276,7 kcal'],
])}
<p><a href="/products/crema-de-orez-tort-de-ciocolata">Crema de orez Prime Creamy Rice</a> este un aliment, nu un supliment: făină de orez pregelatinizată care se amestecă la rece, fără fierbere. Eticheta ei spune că se poate adăuga în shake-uri proteice. Creatina este fără aromă, deci nu schimbă gustul.</p>

<h2 id="nu-dupa">Ce nu este supliment post-antrenament</h2>
<p>Unele produse ajung în shakerul de după sală, deși se iau în alt moment.</p>
<ul>
  <li><strong>Pre-workout-ul</strong> se ia înainte de antrenament, după eticheta fiecărui produs.</li>
  <li><strong>Băutura intra-workout.</strong> <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> se bea pe parcursul antrenamentului; are 19,9 g de carbohidrați și 2400 mg de creatină pe porție, deci nu dublezi creatina fără să aduni dozele.</li>
  <li><strong>Aminoacizii în locul proteinei.</strong> Într-un studiu pe 24 de bărbați, la 3–5 ore după antrenament doar doza întreagă de 25 g de zer a mai ținut sinteza proteinelor musculare peste nivelul de repaus, față de o doză mică de zer completată cu aminoacizi (${pubmed('22451437', 'Churchward-Venne și colab., 2012')}). Aminoacizii esențiali nu au mențiuni de sănătate autorizate în UE.</li>
</ul>
<p>Ce au măsurat studiile despre durerea musculară, glutamină și magneziu am scris separat, în <a href="/blogs/news/suplimente-recuperare-dupa-antrenament">suplimente pentru recuperare după antrenament</a>.</p>

${productBox(CREA, 'Un singur ingredient: creatină monohidrată micronizată (Creapure®). Porție de 5 g, doza zilnică 3–5 g, în apă sau în shake-ul proteic de după sală.', 'Vezi Creatina Creapure®')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente post antrenament au sens?</h3>
<p>O porție de proteină din zer, dacă următoarea masă e departe, și creatina monohidrată, 3–5 g, dacă atunci o iei cel mai ușor. Carbohidrații în shake au rost mai ales când ai două antrenamente în aceeași zi.</p>
<h3>Ce iei după sală: proteină sau creatină?</h3>
<p>Le poți lua pe amândouă, în același shaker; eticheta creatinei permite amestecul în shake-ul proteic. Proteina completează mesele zilei, iar creatina se ia zilnic, indiferent de oră.</p>
<h3>La cât timp după antrenament bei shake-ul proteic?</h3>
<p>Când îți e comod, în următoarele ore. După ce s-a ținut cont de totalul de proteine din zi, momentul nu a mai contat (${pubmed('24299050', 'Schoenfeld și colab., 2013')}). Te grăbești doar dacă ai mâncat ultima dată cu peste 3–4 ore înainte de sală.</p>
<h3>Ce este un supliment post-workout?</h3>
<p>Un produs gândit să fie luat după efort, de obicei un amestec de proteine sau aminoacizi, carbohidrați și creatină. Nu este o categorie legală; contează cantitățile de pe etichetă, nu numele.</p>
<h3>Trebuie să iei suplimente după fiecare antrenament?</h3>
<p>Nu. Dacă mănânci o masă cu proteine în orele de după și îți atingi totalul zilei, nu ai nevoie de nimic în plus.</p>
`;

const SOURCES = sources([
  src('Schoenfeld BJ și colab. The effect of protein timing on muscle strength and hypertrophy: a meta-analysis. J Int Soc Sports Nutr. 2013;10(1):53.', '24299050', '10.1186/1550-2783-10-53'),
  src('Schoenfeld BJ și colab. Pre- versus post-exercise protein intake has similar effects on muscular adaptations. PeerJ. 2017;5:e2825.', '28070459', '10.7717/peerj.2825'),
  src('Aragon AA, Schoenfeld BJ. Nutrient timing revisited: is there a post-exercise anabolic window? J Int Soc Sports Nutr. 2013;10(1):5.', '23360586', '10.1186/1550-2783-10-5'),
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  src('Antonio J, Ciccone V. The effects of pre versus post workout supplementation of creatine monohydrate on body composition and strength. J Int Soc Sports Nutr. 2013;10:36.', '23919405', '10.1186/1550-2783-10-36'),
  src('Churchward-Venne TA și colab. Supplementation of a suboptimal protein dose with leucine or essential amino acids: effects on myofibrillar protein synthesis at rest and following resistance exercise in men. J Physiol. 2012;590(11):2751-65.', '22451437', '10.1113/jphysiol.2012.228833'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-recuperare-dupa-antrenament', title: 'Suplimente pentru recuperare după antrenament: ce are dovezi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-plaja-recovery-shaker-masura-1.jpg?v=1796655156', summary: 'Ce are mențiuni autorizate în UE și ce au măsurat studiile despre proteină, creatină, glutamină și magneziu.' },
  { handle: 'cand-se-ia-proteina', title: 'Când se ia proteina: înainte sau după antrenament? Ce contează', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-whey-isolate-proteina-prime-whey-go-protein-timing-1775824267307.png?v=1792129206', summary: 'Înainte sau după, rezultatele sunt asemănătoare; totalul de proteine din zi contează cel mai mult.' },
]);

const META = {
  handle: 'suplimente-post-antrenament-ce-iei-dupa-sala',
  title: 'Suplimente post-antrenament: ce iei după sală și ce poate aștepta',
  seoTitle: 'Suplimente post-antrenament: ce iei după sală',
  seoDesc: 'Suplimente post-antrenament: când au rost proteina, creatina și carbohidrații după sală, ce pui în shaker și ce se ia de fapt înainte de antrenament.',
  summary: 'După sală au rost o porție de proteină din zer, cu 20–40 g de proteine, dacă următoarea masă e departe, și creatina monohidrată, 3–5 g, dacă atunci îți e cel mai ușor să o iei zilnic. Carbohidrații imediat după contează doar când ai al doilea antrenament în aceeași zi; totalul zilei cântărește mai mult decât minutul.',
  keyword: 'suplimente post antrenament',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:dozaj-si-cand-se-ia:suplimente-post-antrenament'],
  imageAlt: '',
  intrebariRadar: ['suplimente post antrenament'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['repar', 'accelereaz', 'febr', 'scapi de', 'doms', 'refacere musculară', 'regenere', 'fereastra anabolică', 'energi', 'cel mai bun'], ['reface', 'repar', 'febr', 'recuper']);
