// Lotul 7 (10.12.2026), nr. 11: articol NOU „Suplimente în dieta keto” (seo/RADAR-AI-GOLURI-PANEL-2026-12-10.md).
// Întrebare obligatorie în FAQ: „Ce suplimente sunt compatibile cu dieta keto?”.
// Verificat azi (Admin API, doar citire): handle-ul nu există; niciun articol cu „keto” în titlu. Articole apropiate, din alt unghi:
//   suplimente-in-dieta-la-sala (lot 6, programat 22.12.2026: deficit caloric), izolat-proteic-beneficii, potasiu-si-retentia-de-apa,
//   unt-arahide-migdale-caju-comparatie-nutritionala, ce-este-creatina (toate publicate, 200). electroliti-si-hidratare-la-sala e ciornă
//   nepublicată din afara loturilor 5–6, deci NU e legat.
// Regula temei (BRIEF lot 7): fără nicio promisiune legată de greutate; doar carbohidrații pe porție, de pe etichetă, și ce încape
//   într-un plan sărac în carbohidrați. „Compatibil” = câți carbohidrați aduce porția, nu un efect.
// Fapte de produs (Admin API, metafield-urile custom.ingrediente / detalii_produs / beneficii_cheie, 10.12.2026; toate ACTIVE):
//   pure-isolate-2000g (stoc 378): porție 27 g: 23,5 g proteine, 0,26 g carbohidrați (din care zaharuri 0,26 g), 0,26 g grăsimi, 97,3 kcal;
//     74 de porții; îndulcitori sucraloză + acesulfam de potasiu; mențiunile despre proteine de pe pagină.
//   eaa-aminoacizi-esentiali (stoc 310): porție 6 g: 5350 mg aminoacizi esențiali, 0,00 g carbohidrați, 21,4 kcal; 1–3 porții/zi;
//     nu se administrează copiilor și femeilor în sarcină sau alăptare.
//   creatina-creapure (stoc 136): un singur ingredient, creatină monohidrată micronizată (Creapure®), fără arome/îndulcitori; porție 5 g;
//     3–5 g/zi; eticheta NU are rând de carbohidrați (nu scriem „0 g”, scriem că lista are un singur ingredient).
//   creatina-monohidrat-micronized-300g-fara-aroma (stoc 183): creatină monohidrată (100%), 5000 mg / porție de 5 g, 60 de porții.
//   potassium-complex-80-caps (stoc 109): 3 capsule/zi = 324 mg potasiu (16,2% VNR) + 240 mg magneziu (63,9% VNR), din citrați; de preferat
//     în timpul mesei; nu se recomandă sub 18 ani, în sarcină și alăptare; antiaglomeranți: între alții amidon modificat din porumb
//     (cantitate nedeclarată). Mențiunile de pe pagină: potasiu/magneziu – funcționarea normală a sistemului muscular și nervos.
//   magneziu-bisglicinat-80-caps (stoc 721): 3 capsule/zi; per capsulă 300 mg magneziu bisglicinat (21,52% VNR), 100 mg magneziu malat,
//     300 mg făină de orez (agent de încărcare) → 0,9 g făină de orez la 3 capsule (calcul).
//   unt-de-arahide (stoc 18): la 100 g 12 g glucide (6,4 g zaharuri), 7 g fibre, 46 g grăsimi, 26 g proteine, 581 kcal; 100% arahide.
//   unt-de-migdale (stoc 2): la 100 g 9,5 g glucide (3,9 g zaharuri), 3 g fibre, 49 g grăsimi, 21,2 g proteine, 567 kcal; 100% migdale.
//   unt-de-caju (STOC 0 azi): la 100 g 27 g glucide (5,9 g zaharuri), 43,8 g grăsimi, 18 g proteine, 582 kcal → doar pomenit cu link, fără casetă.
//   Etichetele unturilor nu declară o porție: valorile la 20 g sunt calcul propriu, marcat „calcul aproximativ”.
// Mențiuni (Reg. 432/2012), în formularea de pe paginile produselor: proteinele – menținerea masei musculare; creatina – 3 g/zi;
//   potasiul și magneziul – funcționarea normală a sistemului muscular. EUR-Lex nu a fost recitit azi (formulările sunt cele din magazin).
// Studii verificate azi în PubMed (esummary + rezumat citit): 31814784 (McSwiney 2019: KD = <50 g/zi carbohidrați, >75% grăsimi),
//   15507148 (Phinney 2004: sodiu și potasiu, proteine 15–25% din energie), 39064644 (Vargas-Molina 2024: 1RM genuflexiune 106 participanți,
//   împins din culcat 119, fără diferențe semnificative), 36231929 (Vargas-Molina 2022: 5 studii, 111 participanți, masă fără grăsime fără
//   diferențe; sațietate și aderență). (28615996, Kreider 2017, a fost recitit, dar scos la scurtare.)
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const ISO = { handle: 'pure-isolate-2000g', title: 'Izolat proteic din zer Pure Isolate – 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMEPUREISOLATE_bourbonvanilla_2000g_front.jpg?v=1794828905' };
const POT = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };
const p = (handle, text) => `<a href="/products/${handle}">${text}</a>`;

const SHORT = shortBox([
  'Suplimente în dieta keto: un produs este compatibil dacă porția lui aduce foarte puțini carbohidrați; cifra o citești în tabelul nutrițional.',
  'De pe etichetele noastre: Pure Isolate are 0,26 g de carbohidrați la porția de 27 g, EAA 0,00 g la porția de 6 g, iar creatina monohidrată are un singur ingredient.',
  'Untul de migdale are 9,5 g de glucide la 100 g, cel de arahide 12 g, cel de caju 27 g.',
  'Dacă ai o afecțiune sau iei tratament, vorbești cu medicul înainte de o dietă restrictivă.',
]);

const BODY = `<p><strong>Cu dieta keto sunt compatibile suplimentele care aduc foarte puțini carbohidrați pe porție: izolatul proteic din zer, creatina monohidrată, aminoacizii esențiali (EAA), mineralele în capsule (potasiu, magneziu) și, cu măsură, unturile de nuci fără zahăr adăugat. Cifra care contează este rândul „carbohidrați” din tabelul nutrițional, pe porție.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Cifrele sunt de pe etichete, citite pe 10 decembrie 2026. Nu recomandăm și nu descurajăm dieta keto.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce suplimente sunt compatibile cu dieta keto</a></li>
  <li><a href="#proteina">Proteina: izolatul din zer în dieta keto</a></li>
  <li><a href="#creatina">Creatina în dieta keto</a></li>
  <li><a href="#electroliti">Electroliții: potasiu și magneziu</a></li>
  <li><a href="#eaa">EAA: 0 g carbohidrați pe porție</a></li>
  <li><a href="#unturi">Unturile de nuci: citești glucidele la 100 g</a></li>
  <li><a href="#ce-nu">Ce nu se potrivește și ce verifici pe orice etichetă</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce suplimente sunt compatibile cu dieta keto</h2>
<p>Un supliment este compatibil cu dieta keto atunci când porția lui consumă foarte puțin din limita ta zilnică de carbohidrați. În literatura de nutriție sportivă, dieta ketogenică este descrisă ca având sub 50 g de carbohidrați pe zi și peste 75% din energie din grăsimi (${pubmed('31814784', 'McSwiney și colab., 2019')}).</p>
${table(['Produs', 'Porția de pe etichetă', 'Carbohidrați pe porție', 'Ce mai trebuie să știi'], [
  ['Pure Isolate (izolat proteic din zer)', '27 g', '0,26 g, din care zaharuri 0,26 g', '23,5 g proteine, 0,26 g grăsimi, 97,3 kcal'],
  ['EAA (aminoacizi esențiali)', '6 g', '0,00 g', '5350 mg aminoacizi esențiali, 21,4 kcal'],
  ['Creatină Creapure® monohidrată', '5 g', 'eticheta are un singur ingredient: creatină monohidrată', 'fără arome, îndulcitori sau coloranți'],
  ['Potassium Complex', '3 capsule pe zi', 'capsule; nu au tabel de carbohidrați', '324 mg potasiu, 240 mg magneziu'],
])}

${productBox(ISO, 'Izolat proteic din zer microfiltrat: 23,5 g de proteine, 0,26 g de carbohidrați și 0,26 g de grăsimi la porția de 27 g, conform tabelului nutrițional. 74 de porții, 7 arome.', 'Vezi Pure Isolate')}

<h2 id="proteina">Proteina: izolatul din zer în dieta keto</h2>
<p>Dintre pudrele proteice, izolatul din zer se potrivește cel mai ușor într-un plan sărac în carbohidrați, pentru că filtrarea suplimentară lasă foarte puține zaharuri din lapte. ${p('pure-isolate-2000g', 'Pure Isolate')} are 0,26 g de carbohidrați la porția de 27 g și 0,96 g la 100 g.</p>
<p>Rostul lui rămâne cel obișnuit. Mențiunea autorizată este „Proteinele contribuie la menținerea masei musculare” (${REG}).</p>
<p>Pentru cei care fac sală, o meta-analiză a cinci studii, cu 111 participanți antrenați, nu a găsit diferențe semnificative de masă fără grăsime între dieta ketogenică și dieta de control. Autorii notează însă că sațietatea și aderența fac dieta greu de ținut opt săptămâni sau mai mult (${pubmed('36231929', 'Vargas-Molina și colab., 2022')}).</p>
<p>Îl amesteci cu apă, nu cu lapte, care își aduce propriile zaharuri. Ce este izolatul am explicat în <a href="/blogs/news/izolat-proteic-beneficii">ghidul despre izolatul proteic din zer</a>.</p>

<h2 id="creatina">Creatina în dieta keto</h2>
<p>Creatina monohidrată se potrivește cu dieta keto, pentru că lista ei de ingrediente are un singur element și nu conține zaharuri, arome sau îndulcitori. La ${p('creatina-creapure', 'Creatina Creapure®')}, porția este de 5 g de pulbere, iar doza zilnică recomandată este de 3–5 g.</p>
<p>Mențiunea autorizată nu depinde de ce mănânci: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}); efectul benefic se obține la un consum zilnic de 3 g.</p>
<p>Despre forță: o meta-analiză pe sportivi antrenați (106 participanți la genuflexiune, 119 la împins din culcat) nu a găsit diferențe semnificative la o repetare maximă între dieta ketogenică și dieta de control (${pubmed('39064644', 'Vargas-Molina și colab., 2024')}).</p>
<p>La fel stau lucrurile la ${p('creatina-monohidrat-micronized-300g-fara-aroma', 'creatina monohidrată micronizată')}. Detalii în articolul <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>

<h2 id="electroliti">Electroliții: potasiu și magneziu</h2>
<p>Potasiul și magneziul în capsule se potrivesc cu dieta keto, pentru că se iau cu apă, fără zahăr. Sodiul vine, de regulă, din sarea din mâncare.</p>
<p>Când scoți cerealele, fructele și leguminoasele, scoți și alimente din care vin de obicei aceste minerale. O recenzie despre dietele ketogenice și efort numește aportul de sodiu și potasiu, alături de timpul de adaptare, printre condițiile în care performanța de anduranță nu a avut de suferit (${pubmed('15507148', 'Phinney, 2004')}); este o recenzie narativă, nu un studiu controlat.</p>
<ul>
  <li>${p('potassium-complex-80-caps', 'Potassium Complex')}: doza zilnică de 3 capsule aduce 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR), din citrați. Eticheta nu îl recomandă sub 18 ani, în sarcină și în alăptare.</li>
  <li>${p('magneziu-bisglicinat-80-caps', 'Magneziu bisglicinat 300 mg')}: 3 capsule pe zi; fiecare capsulă are 300 mg de magneziu bisglicinat (21,52% VNR) și 100 mg de magneziu malat, plus 300 mg de făină de orez ca agent de încărcare (sub 1 g la doza zilnică).</li>
</ul>
<p>Mențiunile autorizate, la doza zilnică de pe etichetă: „Potasiul contribuie la funcționarea normală a sistemului muscular” și „Magneziul contribuie la funcționarea normală a sistemului muscular” (${REG}). Dacă le iei pe amândouă, aduni magneziul din ele. Cu o boală de rinichi sau cu medicamente pentru tensiune ori inimă, întrebi medicul înainte de orice supliment cu potasiu. Mai multe în <a href="/blogs/news/potasiu-si-retentia-de-apa">potasiul și apa din corp</a>.</p>

<h2 id="eaa">EAA: 0 g carbohidrați pe porție</h2>
<p>EAA se potrivesc cu dieta keto pentru că eticheta declară 0,00 g de carbohidrați la porția de 6 g; gustul vine din arome și îndulcitori. O porție de ${p('eaa-aminoacizi-esentiali', 'EAA')} are 5350 mg de aminoacizi esențiali și 21,4 kcal, iar eticheta indică 1–3 porții pe zi.</p>
<p>Sunt opționali: nu au mențiuni de sănătate autorizate în UE. Eticheta spune că produsul nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare.</p>

<h2 id="unturi">Unturile de nuci: citești glucidele la 100 g</h2>
<p>Unturile de nuci sunt alimente, nu suplimente, și încap într-un plan sărac în carbohidrați doar dacă le cântărești: glucidele diferă mult de la un tip la altul.</p>
${table(['La 100 g, conform etichetei', 'Glucide', 'din care zaharuri', 'Fibre', 'Grăsimi', 'Glucide la 20 g (calcul aproximativ)'], [
  [p('unt-de-migdale', 'Unt de migdale Prime Health'), '9,5 g', '3,9 g', '3 g', '49 g', '1,9 g'],
  [p('unt-de-arahide', 'Unt de arahide Prime Health'), '12 g', '6,4 g', '7 g', '46 g', '2,4 g'],
  [p('unt-de-caju', 'Unt de caju Prime Health'), '27 g', '5,9 g', '3,3 g', '43,8 g', '5,4 g'],
])}
<p>Untul de migdale și cel de arahide au un singur ingredient, fără zahăr adăugat; zaharurile din tabel sunt cele prezente natural. Untul de caju are de aproape trei ori mai multe glucide decât cel de migdale. Etichetele nu declară o porție; 20 g este doar un exemplu. Comparația completă: <a href="/blogs/news/unt-arahide-migdale-caju-comparatie-nutritionala">unt de arahide, migdale sau caju</a>.</p>

<h2 id="ce-nu">Ce nu se potrivește și ce verifici pe orice etichetă</h2>
<p>Nu se potrivesc cu dieta keto produsele făcute, prin rețetă, din carbohidrați: crema de orez, ovăzul instant, pudrele de carbohidrați pentru antrenament și gainerele. La orice alt produs, două verificări:</p>
<ol>
  <li><strong>Carbohidrații pe porție</strong>, nu la 100 g, și câte porții iei pe zi.</li>
  <li><strong>Rândul „din care zaharuri”</strong> și lista de ingrediente: maltodextrină, dextroză, zahăr, sirop de glucoză.</li>
</ol>
<p>Pentru o dietă obișnuită, lista e în <a href="/blogs/news/suplimente-in-dieta-la-sala">suplimente când ții dietă la sală</a>. Produsele de aici sunt în colecția <a href="/collections/suplimente-sala">suplimente de sală</a>.</p>

${productBox(POT, 'Potasiu și magneziu din citrați: 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR) la doza zilnică de 3 capsule, de preferat în timpul mesei. 80 de capsule.', 'Vezi Potassium Complex')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente sunt compatibile cu dieta keto?</h3>
<p>Cele care aduc foarte puțini carbohidrați pe porție: izolatul proteic din zer (0,26 g la 27 g de Pure Isolate), creatina monohidrată, EAA (0,00 g la 6 g) și mineralele în capsule, cum sunt potasiul și magneziul. Unturile de nuci încap doar cântărite.</p>
<h3>Pot lua creatină în dieta keto?</h3>
<p>Da. Creatina monohidrată are un singur ingredient și se ia în apă. Mențiunea autorizată în UE se aplică la un consum zilnic de 3 g și nu depinde de câți carbohidrați mănânci.</p>
<h3>Ce electroliți iau în dieta keto?</h3>
<p>Sodiul vine din sarea din mâncare, iar potasiul și magneziul din legume și, la nevoie, din capsule. Potassium Complex aduce 324 mg de potasiu și 240 mg de magneziu la 3 capsule pe zi.</p>
<h3>Untul de arahide este keto?</h3>
<p>Are 12 g de glucide la 100 g, deci o cantitate mică, cântărită, poate încăpea în limita zilei. Untul de migdale are 9,5 g la 100 g, iar cel de caju 27 g.</p>`;

const SOURCES = sources([
  src('McSwiney FT și colab. Impact Of Ketogenic Diet On Athletes: Current Insights. Open Access J Sports Med. 2019;10:171-183.', '31814784', '10.2147/OAJSM.S180409'),
  src('Phinney SD. Ketogenic diets and physical performance. Nutr Metab (Lond). 2004;1(1):2.', '15507148', '10.1186/1743-7075-1-2'),
  src('Vargas-Molina S și colab. Effects of the Ketogenic Diet on Muscle Hypertrophy in Resistance-Trained Men and Women: A Systematic Review and Meta-Analysis. Int J Environ Res Public Health. 2022;19(19):12629.', '36231929', '10.3390/ijerph191912629'),
  src('Vargas-Molina S și colab. Effects of the Ketogenic Diet on Strength Performance in Trained Men and Women: A Systematic Review and Meta-Analysis. Nutrients. 2024;16(14):2200.', '39064644', '10.3390/nu16142200'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'izolat-proteic-beneficii', title: 'Izolat proteic din zer: ce este și ce scrie pe etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ghid-izolat-proteic-performanta-2026-1773825620277_92dbefea-2c37-4dcd-b912-f80d6724c61b.png?v=1792125698', summary: 'Ce este izolatul din zer și cum citești proteinele, grăsimile și zaharurile de pe etichetă.' },
  { handle: 'unt-arahide-migdale-caju-comparatie-nutritionala', title: 'Unt de arahide, migdale sau caju: comparație nutrițională', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-unt-arahide-migdale-caju-comparatie-nutritionala-din-sedinta-foto-plaja-prime-bar-2.jpg?v=1793885810', summary: 'Proteine, glucide, grăsimi și calorii la 100 g, de pe etichetele celor trei unturi.' },
]);

const META = {
  handle: 'suplimente-in-dieta-keto',
  title: 'Suplimente în dieta keto: ce e compatibil, după etichetă',
  seoTitle: 'Suplimente în dieta keto: ce e compatibil',
  seoDesc: 'Suplimente în dieta keto: câți carbohidrați are porția de izolat proteic, creatină, EAA, potasiu, magneziu și unt de migdale, citit de pe etichetă.',
  summary: 'Cu dieta keto sunt compatibile suplimentele care aduc foarte puțini carbohidrați pe porție: izolatul proteic din zer, creatina monohidrată, EAA, potasiul și magneziul în capsule și, cântărite, unturile de nuci fără zahăr adăugat. Cifra care contează este rândul „carbohidrați” din tabelul nutrițional.',
  keyword: 'suplimente în dieta keto',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:cum-alegi:suplimente-dieta-keto'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente sunt compatibile cu dieta keto?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['topește', 'kilograme', 'cetoză rapid', 'arde ', 'gripa keto', 'keto flu', 'sursă de energie', 'fără gluten', ' lei ', ' lei.', ' lei,', ' ron ', 'gymbeam', 'myprotein', 'emag'],
  ['grăsim', 'arzător', 'cântar', 'kilogram']);
