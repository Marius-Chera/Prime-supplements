// Lotul 7 (10.12.2026), extindere, nr. 36: articol NOU „Unt de caju: ce conține și cum îl folosești”.
// Căutare (sugestii Google România): „unt de caju”.
// Dublură verificată (Admin API + citirea articolelor live, 10.12): handle-ul nu există. Articole apropiate, doar legate:
//   unt-arahide-migdale-caju-comparatie-nutritionala (comparația celor trei, tabel complet, porția de 30 g) și unt-de-arahide-beneficii-sportivi.
//   Nr. 4 din lot (unt-de-migdale-ce-contine-cum-il-alegi) se scrie în paralel și NU e legat (nepublicat). Unghiul de aici: doar untul de caju,
//   ce scrie pe eticheta lui, nuca din care se face, cum îl folosești; comparația e redusă la un paragraf cu link.
// STOC: unt-de-caju ACTIVE, totalInventory 0 (Admin API, 10.12.2026) → fără casetă de produs și fără „cumpără”; doar link. Casetele sunt
//   pentru unt-de-arahide (ACTIVE, stoc 18). Untul de migdale are stoc 2: doar pomenit cu link.
// Fapte de produs (Admin API în citire, 10.12.2026):
//   unt-de-caju: borcan de sticlă 600 g, capac negru; la 100 g: 2415 kJ / 582 kcal, 43,8 g grăsimi (7,8 g saturate), 18 g proteine, 27 g glucide
//     (5,9 g zaharuri), 3,3 g fibre, 0 g sare; alergen: caju (fructe cu coajă); „nu este potrivit persoanelor alergice la fructe cu coajă”;
//     se întinde pe pâine sau clătite, în smoothie-uri și deserturi de casă. Pagina NU redă lista de ingrediente („disponibilă pe eticheta produsului”)
//     și NU spune „100%”, „fără zahăr adăugat” ori „sursă de proteine” → nu le scriem nici noi.
//   unt-de-arahide: 581 kcal, 46 g grăsimi, 26 g proteine, 12 g glucide, 7 g fibre la 100 g; 100% arahide prăjite; se amestecă înainte de folosire.
//   unt-de-migdale: 567 kcal, 49 g grăsimi, 21,2 g proteine, 9,5 g glucide, 3 g fibre la 100 g.
// Calcul propriu (marcat „calcul aproximativ”): porții de 15 g și 30 g; proteinele dau 18 × 4 = 72 kcal din 582 = 12,4% din energie.
// Studii verificate azi cu esummary + efetch (rezumat citit): 30586843 (Baer și Novotny 2018, energia metabolizabilă a nucilor caju),
//   27004123 (Rico 2016, compoziția miezului crud de caju). Din bibliotecă (SURSE-PUBMED.md): 27713968 (Gebauer 2016), 24791919 (de Oliveira 2014),
//   28642676 (Jäger 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const PB = { handle: 'unt-de-arahide', title: 'Unt de arahide Prime Health, 600 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_UNTDEARAHIDE_600g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  'Untul de caju este o pastă din nuci caju măcinate. Cel din gama Prime Health are 582 kcal, 43,8 g de grăsimi, 18 g de proteine și 27 g de glucide la 100 g.',
  'Față de untul de arahide și de cel de migdale are mai multe glucide și mai puține proteine; caloriile sunt aproape aceleași.',
  'Este un aliment dens în calorii: o porție de 15 g are aproximativ 87 kcal (calcul aproximativ), deci îl cântărești.',
  'Conține caju, un fruct cu coajă: nu este pentru persoanele alergice la fructe cu coajă.',
]);

const BODY = `<p><strong>Untul de caju este o pastă cremoasă obținută din nuci caju măcinate. La 100 g, borcanul de unt de caju Prime Health are 582 kcal, 43,8 g de grăsimi, 18 g de proteine, 27 g de glucide și 3,3 g de fibre, conform etichetei. Îl folosești cântărit, în porții mici: pe pâine, pe clătite, în smoothie-uri sau în deserturi de casă.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu. Untul de caju face parte din gama noastră de alimente Prime Health, așa că cifrele de mai jos sunt cele de pe borcanul nostru; aceleași verificări le poți face pe orice unt de caju. Nu este mereu în stoc: disponibilitatea de azi o vezi pe pagina produsului.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-contine">Unt de caju: ce conține la 100 g și pe porție</a></li>
  <li><a href="#nuca-caju">Din ce se face: ce se știe despre nuca caju</a></li>
  <li><a href="#calorii">Caloriile din untul de caju: ce arată studiile</a></li>
  <li><a href="#comparatie">Unt de caju, de arahide sau de migdale</a></li>
  <li><a href="#cum-il-folosesti">Cum folosești untul de caju</a></li>
  <li><a href="#eticheta">Cum citești eticheta și cine îl evită</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-contine">Unt de caju: ce conține la 100 g și pe porție</h2>
<p>Untul de caju conține în principal grăsimi, apoi glucide și proteine. Valorile la 100 g sunt cele din declarația nutrițională a <a href="/products/unt-de-caju">untului de caju Prime Health</a>; coloanele pe porție sunt calculate de noi, pentru că eticheta nu definește o lingură.</p>
${table(['', 'La 100 g (eticheta)', '30 g (calcul aproximativ)', '15 g (calcul aproximativ)'], [
  ['Valoare energetică', '2415 kJ / 582 kcal', '≈ 175 kcal', '≈ 87 kcal'],
  ['Grăsimi', '43,8 g', '≈ 13,1 g', '≈ 6,6 g'],
  ['– din care acizi grași saturați', '7,8 g', '≈ 2,3 g', '≈ 1,2 g'],
  ['Glucide', '27 g', '≈ 8,1 g', '≈ 4,1 g'],
  ['– din care zaharuri', '5,9 g', '≈ 1,8 g', '≈ 0,9 g'],
  ['Fibre', '3,3 g', '≈ 1,0 g', '≈ 0,5 g'],
  ['Proteine', '18 g', '≈ 5,4 g', '≈ 2,7 g'],
  ['Sare', '0 g', '0 g', '0 g'],
])}
<p>Două observații. Proteinele dau aproximativ 12,4% din calorii (18 g × 4 kcal din 582 kcal, calcul aproximativ), deci untul de caju aduce proteine, dar este în primul rând o grăsime. Iar lista completă a ingredientelor se citește pe borcan; pagina produsului redă valorile nutriționale și alergenii.</p>

${productBox(PB, 'Din aceeași gamă, în stoc: 100% unt de arahide din arahide prăjite, cu 26 g de proteine și 7 g de fibre la 100 g. Borcan de sticlă de 600 g. Conține arahide.', 'Vezi untul de arahide')}

<h2 id="nuca-caju">Din ce se face: ce se știe despre nuca caju</h2>
<p>Untul de caju se face din miezul nucii caju, care are aproape jumătate din greutate grăsimi. O analiză a 11 probe de miez crud din India, Brazilia, Coasta de Fildeș, Kenya, Mozambic și Vietnam a găsit în medie 48,3% grăsimi, 21,3 g de proteine și 20,5 g de carbohidrați la 100 g (${pubmed('27004123', 'Rico și colab., 2016')}).</p>
<p>În aceeași analiză, 79,7% din grăsimi au fost acizi grași nesaturați, iar acidul oleic a reprezentat 60,7% din total. Limita: sunt probe de miez crud, nu de unt, iar compoziția diferă după origine și prelucrare. De aceea cifrele care contează pentru tine sunt cele de pe borcan. Eticheta noastră nu defalcă grăsimile nesaturate, așa că nu folosim nicio mențiune despre ele.</p>

<h2 id="calorii">Caloriile din untul de caju: ce arată studiile</h2>
<p>La untul de caju numeri caloriile de pe etichetă, fără să scazi nimic. Există un ${pubmed('30586843', 'studiu')} care a măsurat mai puține calorii din nucile caju, dar el este pe nuci întregi.</p>
<p>La 18 adulți sănătoși care au primit 42 g de caju pe zi într-o dietă controlată, energia măsurată a fost de 137 kcal la o porție de 28 g, cu 16% sub valoarea de pe etichete (${pubmed('30586843', 'Baer și Novotny, 2018')}). În dieta cu caju, digestibilitatea energiei și a grăsimilor a fost ceva mai mică.</p>
<p>Măcinarea schimbă lucrurile. Într-un studiu pe migdale, cele întregi au livrat mai puține calorii decât calculul, în timp ce untul de migdale a fost apropiat de valoarea calculată (${pubmed('27713968', 'Gebauer și colab., 2016')}). Lucrarea e pe migdale, nu pe caju, dar concluzia practică e aceeași pentru o pastă fină: cele 582 kcal la 100 g se socotesc integral.</p>

<h2 id="comparatie">Unt de caju, de arahide sau de migdale</h2>
<p>Untul de caju are cele mai multe glucide dintre cele trei unturi Prime Health și cele mai puține proteine; la calorii, diferența este de cel mult 15 kcal la 100 g. Pe etichete: 27 g de glucide la caju, 12 g la arahide și 9,5 g la migdale; 18 g de proteine la caju, 26 g la arahide și 21,2 g la migdale.</p>
<p>Alegi după gust și după ce urmărești în farfurie. Tabelul complet este în <a href="/blogs/news/unt-arahide-migdale-caju-comparatie-nutritionala">comparația nutrițională dintre untul de arahide, de migdale și de caju</a>, iar despre <a href="/products/unt-de-arahide">untul de arahide</a> am scris separat în <a href="/blogs/news/unt-de-arahide-beneficii-sportivi">unt de arahide: proteine și valori la 100 g</a>.</p>

<h2 id="cum-il-folosesti">Cum folosești untul de caju</h2>
<p>Untul de caju se folosește ca un ingredient pe care îl cântărești, nu ca un sos pus din ochi. Pagina produsului indică folosirile obișnuite: întins pe pâine sau pe clătite ori adăugat în smoothie-uri și deserturi de casă.</p>
<ul>
  <li><strong>La micul dejun:</strong> 15 g pe pâine prăjită sau într-un bol de ovăz ori de <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">cremă de orez</a>.</li>
  <li><strong>În smoothie:</strong> o lingură cântărită, alături de fructe și de o porție de proteine.</li>
  <li><strong>În sosuri și deserturi de casă:</strong> are gustul specific nucilor caju.</li>
  <li><strong>Lângă proteine:</strong> o porție de 30 g aduce aproximativ 5,4 g de proteine, iar recomandarea pentru cei care se antrenează este de 20–40 g pe masă (${pubmed('28642676', 'Jäger și colab., 2017')}). Untul completează masa, nu o acoperă.</li>
</ul>
<p>Înainte de antrenament, păstrează porția mică și lasă timp: grăsimile, fibrele și proteinele luate aproape de efort au fost asociate cu mai multe simptome digestive la sportivi (${pubmed('24791919', 'de Oliveira și colab., 2014')}).</p>

<h2 id="eticheta">Cum citești eticheta și cine îl evită</h2>
<p>La orice unt de caju citești patru lucruri: lista de ingrediente, valorile la 100 g, alergenii și gramajul. Untul de caju nu este pentru persoanele alergice la fructe cu coajă.</p>
<ul>
  <li><strong>Lista de ingrediente:</strong> cauți dacă apar zahăr, sare, uleiuri adăugate sau arome.</li>
  <li><strong>Valorile la 100 g:</strong> compari glucidele, zaharurile și sarea între produse, nu doar caloriile.</li>
  <li><strong>Alergenii:</strong> produsul nostru conține caju (fructe cu coajă). Dacă tu sau cineva din casă are alergie la nuci, nu îl folosi și discută cu medicul.</li>
  <li><strong>Gramajul și ambalajul:</strong> la noi, borcan de sticlă de 600 g; la 15 g pe zi, ține aproximativ 40 de zile (calcul aproximativ).</li>
</ul>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). Celelalte alimente din gamă, inclusiv <a href="/products/unt-de-migdale">untul de migdale</a>, sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>

${productBox(PB, 'Unt de arahide cu un singur ingredient, fără zahăr adăugat: 581 kcal și 26 g de proteine la 100 g. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă untul de arahide')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce conține untul de caju?</h3>
<p>Este o pastă din nuci caju. Cel din gama Prime Health are, la 100 g, 582 kcal, 43,8 g de grăsimi, 18 g de proteine, 27 g de glucide, 3,3 g de fibre și 0 g de sare, conform etichetei.</p>
<h3>Câte calorii are untul de caju?</h3>
<p>Pe eticheta noastră, 582 kcal la 100 g. O porție de 15 g înseamnă aproximativ 87 kcal, iar una de 30 g aproximativ 175 kcal (calcul aproximativ).</p>
<h3>Untul de caju îngrașă?</h3>
<p>Niciun aliment nu îngrașă singur; contează totalul de calorii din zi. Untul de caju este dens în calorii, așa că îl cântărești și îl pui în locul altei grăsimi, nu peste ea.</p>
<h3>Unt de caju sau unt de arahide: ce alegi?</h3>
<p>Untul de arahide are mai multe proteine și fibre (26 g și 7 g la 100 g), untul de caju mai multe glucide (27 g) și gustul specific nucilor caju. Caloriile sunt practic egale: 582 și 581 kcal la 100 g.</p>
<h3>Cum se mănâncă untul de caju?</h3>
<p>Întins pe pâine sau pe clătite ori amestecat în smoothie-uri, ovăz și deserturi de casă. Pornește de la 15–30 g, cântărite.</p>
<h3>De unde cumpăr unt de caju?</h3>
<p>Untul de caju Prime Health, în borcan de sticlă de 600 g, este pe primesupplements.ro, în gama Prime Health. Nu este mereu în stoc; disponibilitatea o vezi pe pagina produsului.</p>`;

const SOURCES = sources([
  src('Rico R, Bulló M, Salas-Salvadó J. Nutritional composition of raw fresh cashew (Anacardium occidentale L.) kernels from different origin. Food Sci Nutr. 2016;4(2):329-38.', '27004123', '10.1002/fsn3.294'),
  src('Baer DJ, Novotny JA. Metabolizable Energy from Cashew Nuts is Less than that Predicted by Atwater Factors. Nutrients. 2018;11(1):33.', '30586843', '10.3390/nu11010033'),
  src('Gebauer SK și colab. Food processing and structure impact the metabolizable energy of almonds. Food Funct. 2016;7(10):4231-4238.', '27713968', '10.1039/c6fo01076h'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('de Oliveira EP, Burini RC, Jeukendrup A. Gastrointestinal complaints during exercise: prevalence, etiology, and nutritional recommendations. Sports Med. 2014;44 Suppl 1:S79-85.', '24791919', '10.1007/s40279-014-0153-2'),
]);

const RELATED = related([
  { handle: 'unt-arahide-migdale-caju-comparatie-nutritionala', title: 'Unt de arahide, migdale sau caju: comparație nutrițională', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-unt-arahide-migdale-caju-comparatie-nutritionala-din-sedinta-foto-plaja-prime-bar-2.jpg?v=1793885810', summary: 'Cele trei unturi, rând cu rând, după declarația nutrițională de pe borcan.' },
  { handle: 'unt-de-arahide-beneficii-sportivi', title: 'Unt de arahide: beneficii, proteine și valori la 100 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-3-6-9-unt-de-arahide-supplements-for-1780040479477.png?v=1792130831', summary: 'Ce scrie pe eticheta untului de arahide și cât contează proteinele lui.' },
]);

const META = {
  handle: 'unt-de-caju-ce-contine-cum-il-folosesti',
  title: 'Unt de caju: ce conține, calorii și cum îl folosești',
  seoTitle: 'Unt de caju: ce conține, calorii și cum îl folosești',
  seoDesc: 'Unt de caju: valori nutriționale la 100 g și pe porție, calorii, diferențe față de untul de arahide și de migdale, cum îl folosești și cine îl evită.',
  summary: 'Untul de caju este o pastă din nuci caju măcinate. Cel din gama Prime Health are, la 100 g, 582 kcal, 43,8 g de grăsimi, 18 g de proteine și 27 g de glucide, conform etichetei; îl folosești cântărit, în porții de 15–30 g, iar persoanele alergice la fructe cu coajă îl evită.',
  keyword: 'unt de caju',
  tags: ['Alimente', 'hub:prime-health', 'intent:ce-este:unt-de-caju'],
  imageAlt: '',
  intrebariRadar: ['Ce conține untul de caju?', 'Câte calorii are untul de caju?', 'De unde cumpăr unt de caju?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['sursă de energie', 'energie rapidă', 'grăsimi sănătoase', 'colesterol', 'inim', 'cel mai bun', 'superaliment', '100% caju', 'dulceag'], ['beneficii', 'sănătos', 'inim']);
