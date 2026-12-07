// Lotul 6 (7.12.2026), Radar AI – panelul complet, N1: articol NOU „Cremă de orez cu arome: cum alegi aroma și ce diferă pe etichetă”.
// Unghi: compară TOATE aromele Prime Creamy Rice între ele (ce dă gustul, îndulcitori, zaharuri, valori pe porția de 45 g) și răspunde
//   la „de unde cumpăr”. NU repetă cum-alegi-crema-de-orez (pregelatinizare, absorbție), cum-se-prepara-crema-de-orez (proporții, pași),
//   crema-orez-transforma-antrenamente-crema-orez-blueberry (o singură aromă) – doar legate.
// Fapte de produs: paginile publice /products/<handle>.js citite pe 7.12.2026, status ACTIVE verificat prin Admin API (citire).
//   Toate: tub de 1 kg, 22 de porții de 45 g (1 măsură), 150–200 ml apă sau lapte rece, fără fierbere; aliment, nu supliment.
//   Per porție de 45 g (kcal / glucide / zaharuri / fibre / proteine / grăsimi / sare):
//   tort de ciocolată 155,8 / 32,6 / 0,3 / 1,4 / 4,2 / 0,65 / 0,15 – făină de orez pregelatinizată, cacao cu conținut redus de grăsimi, arome, sare, sucraloză, acesulfam-K
//   biscuiți cu cremă 155,7 / 33,8 / 0,3 / 0,9 / 3,4 / 0,4 / 0,12 – aceeași listă (cu cacao)
//   caramel sărat     155,2 / 33,4 / 0,3 / 1,0 / 3,9 / 0,5 / 0,4  – aceeași listă (cu cacao); „caramelul nu apare în lista de ingrediente”
//   sirop de arțar    155,4 / 34,3 / 0,3 / 0,7 / 3,6 / 0,3 / 0,14 – făină de orez pregelatinizată, arome, sare, îndulcitori; fără sirop de arțar în listă
//   brioșă cu afine   157,2 / 34,7 / 1,0 / 0,8 / 3,6 / 0,27 / 0,15 – bucăți de afine uscate (3%)
//   plăcintă cu cocos 166,2 / 33,3 / 0,3 / 0,7 / 3,7 / 1,8 / 0,15 – lapte praf de cocos, bucăți de ciocolată (3%) cu zahăr și lecitină din soia;
//                     conține soia, poate conține urme de fructe cu coajă lemnoasă; pagina NU scrie „fără zaharuri adăugate” la această aromă
//   fără aromă        158,8 / 35,1 / 0,3 / 0,7 / 3,6 / 0,3 / 0,0  – un singur ingredient: făină de orez pregelatinizată (100%)
//   Pachet Trio (ACTIVE): tort de ciocolată + biscuiți cu cremă + plăcintă cu cocos, câte 1 kg. CONTRADICȚIE pe pagina pachetului: FAQ-ul
//   spune „apă caldă sau lapte”, paginile aromelor spun „apă sau lapte rece” → în articol folosim doar formularea de pe paginile aromelor.
// Fapte despre magazin: /pages/pentru-asistenti-ai și /pages/despre-noi (7.12.2026): primesupplements.ro, PrimeStore (Strada Rahovei nr. 45A,
//   Sibiu), peste 200 de săli partenere; livrare în toată România, de obicei 1–3 zile lucrătoare. Pragul de transport gratuit e în lei → nu îl scriem.
// Mențiuni: crema de orez e aliment; nu folosim nicio mențiune de sănătate. „Fără zaharuri adăugate” = mențiune nutrițională (Reg. 1924/2006).
// PMID verificate azi (esummary + efetch abstract): 27753624 (Magnuson 2016), 21660838 (Burke 2011), 35215506 (Henselmans 2022) – toate din bibliotecă.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const T = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };
const F = { handle: 'crema-de-orez-fara-aroma', title: 'Cremă de orez Prime Creamy Rice – fără aromă, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/3_7135988a-8c3d-41e7-893e-64e6da544bab.jpg?v=1794828955' };
const REG1924 = '<a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">Regulamentul (CE) nr. 1924/2006</a>';
const pr = (h, t) => `<a href="/products/${h}">${t}</a>`;

const SHORT = shortBox([
  'Toate aromele pornesc de la aceeași bază: făină de orez pregelatinizată. Diferă ce dă gustul: cacao, bucăți de afine, lapte praf de cocos și bucăți de ciocolată sau doar arome.',
  'Pe porția de 45 g, aromele au între 155,2 și 166,2 kcal și între 32,6 și 35,1 g de glucide. Diferențele sunt mici.',
  'Aromele sunt îndulcite cu sucraloză și acesulfam-K. Varianta fără aromă nu are niciun îndulcitor, iar plăcinta cu cocos are bucăți de ciocolată care conțin zahăr.',
  'O cumperi online pe primesupplements.ro, din magazinul PrimeStore din Sibiu sau de la recepția sălilor partenere.',
]);

const BODY = `<p><strong>O cremă de orez cu arome o alegi după trei lucruri de pe etichetă: ce dă gustul (cacao, bucăți de fruct sau de ciocolată, arome), cu ce este îndulcită și cât diferă valorile pe porție. La cele șapte variante Prime Creamy Rice diferențele nutriționale sunt mici, așa că decid gustul și felul în care o mănânci.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propria cremă de orez, Prime Creamy Rice. Exemplele folosesc aromele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice cremă de orez.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-difera">Ce diferă între aromele de cremă de orez</a></li>
  <li><a href="#tabel">Aromele Prime Creamy Rice, cifră cu cifră</a></li>
  <li><a href="#zahar">Zahăr și îndulcitori: ce scrie pe etichetă</a></li>
  <li><a href="#cum-alegi">Cum alegi aroma după cum o mănânci</a></li>
  <li><a href="#antrenament">Contează aroma pentru antrenament?</a></li>
  <li><a href="#de-unde">De unde cumperi cremă de orez în România</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-difera">Ce diferă între aromele de cremă de orez</h2>
<p>Între aromele de cremă de orez diferă ingredientele care dau gustul și îndulcitorii; baza rămâne aceeași. La Prime Creamy Rice, primul ingredient este făina de orez pregelatinizată, iar tubul de 1 kg are 22 de porții de 45 g.</p>
<ul>
  <li><strong>Ingrediente propriu-zise:</strong> cacao cu conținut redus de grăsimi, bucăți de afine uscate, lapte praf de cocos, bucăți de ciocolată.</li>
  <li><strong>Arome:</strong> dau nota de caramel, arțar sau biscuiți. Caramelul și siropul de arțar nu apar în lista de ingrediente; denumirea descrie gustul.</li>
  <li><strong>Îndulcitori:</strong> sucraloză și acesulfam-K, la toate variantele cu aromă.</li>
</ul>
<p>Criteriile tehnice nu țin de aromă; sunt în ghidul <a href="/blogs/news/cum-alegi-crema-de-orez">cum alegi crema de orez</a>.</p>

<h2 id="tabel">Aromele Prime Creamy Rice, cifră cu cifră</h2>
<p>Pe porția de 45 g, cele șapte variante au între 155,2 și 166,2 kcal, între 32,6 și 35,1 g de glucide și între 3,4 și 4,2 g de proteine. Valorile sunt din declarația nutrițională a fiecărui produs.</p>
${table(['Varianta', 'Ce dă gustul (din lista de ingrediente)', 'Energie', 'Glucide (din care zaharuri)', 'Proteine', 'Grăsimi', 'Sare'], [
  [pr('crema-de-orez-tort-de-ciocolata', 'Tort de ciocolată'), 'cacao cu conținut redus de grăsimi, arome', '155,8 kcal', '32,6 g (0,3 g)', '4,2 g', '0,65 g', '0,15 g'],
  [pr('crema-de-orez-biscuiti-cu-crema', 'Biscuiți cu cremă'), 'cacao cu conținut redus de grăsimi, arome', '155,7 kcal', '33,8 g (0,3 g)', '3,4 g', '0,4 g', '0,12 g'],
  [pr('crema-de-orez-caramel-sarat', 'Caramel sărat'), 'cacao cu conținut redus de grăsimi, arome, sare', '155,2 kcal', '33,4 g (0,3 g)', '3,9 g', '0,5 g', '0,4 g'],
  [pr('crema-de-orez-sirop-de-artar', 'Sirop de arțar'), 'arome', '155,4 kcal', '34,3 g (0,3 g)', '3,6 g', '0,3 g', '0,14 g'],
  [pr('crema-de-orez-blueberry-muffin', 'Brioșă cu afine'), 'bucăți de afine uscate (3%), arome', '157,2 kcal', '34,7 g (1,0 g)', '3,6 g', '0,27 g', '0,15 g'],
  [pr('crema-de-orez-plactina-cu-cocos', 'Plăcintă cu cocos'), 'lapte praf de cocos, bucăți de ciocolată (3%), arome', '166,2 kcal', '33,3 g (0,3 g)', '3,7 g', '1,8 g', '0,15 g'],
  [pr('crema-de-orez-fara-aroma', 'Fără aromă'), 'nimic: făină de orez pregelatinizată (100%)', '158,8 kcal', '35,1 g (0,3 g)', '3,6 g', '0,3 g', '0,0 g'],
])}
<ul>
  <li><strong>Plăcinta cu cocos</strong> are cele mai multe grăsimi (1,8 g) și calorii (166,2 kcal).</li>
  <li><strong>Tortul de ciocolată</strong> are cele mai multe proteine (4,2 g) și fibre (1,4 g) și cele mai puține glucide (32,6 g).</li>
  <li><strong>Caramelul sărat</strong> are cea mai multă sare (0,4 g pe porție), iar varianta fără aromă nu are deloc (0,0 g).</li>
</ul>
<p>Între extreme sunt 11 kcal pe porție. Dacă îți numeri caloriile, contează mai mult ce pui peste cremă.</p>

${productBox(T, 'Cremă de orez instant cu cacao cu conținut redus de grăsimi, arome și îndulcitori. 155,8 kcal, 32,6 g de glucide și 4,2 g de proteine pe porția de 45 g; 22 de porții în tub.', 'Vezi aroma tort de ciocolată')}

<h2 id="zahar">Zahăr și îndulcitori: ce scrie pe etichetă</h2>
<p>Aromele Prime Creamy Rice sunt îndulcite cu sucraloză și acesulfam-K, nu cu zahăr; pe porție au 0,3 g de zaharuri, prezente în mod natural în ingrediente. Sunt două excepții.</p>
<ul>
  <li><strong>Brioșa cu afine</strong> are 1,0 g de zaharuri pe porție. Vin din bucățile de afine uscate (3%), nu din zahăr adăugat.</li>
  <li><strong>Plăcinta cu cocos</strong> are bucăți de ciocolată (3%), iar acestea conțin zahăr. Totalul rămâne 0,3 g pe porție, dar pe această aromă nu scrie „fără zaharuri adăugate”.</li>
</ul>
<p>„Fără zaharuri adăugate” este o mențiune nutrițională cu reguli în ${REG1924}: nu s-a adăugat zahăr sau alt ingredient folosit pentru îndulcire. Nu înseamnă zero zaharuri, de aceea lângă ea apare „conține zaharuri prezente în mod natural”.</p>
<p>O recenzie din 2016 despre îndulcitorii cu puține calorii, între care sucraloza și acesulfamul-K, notează că siguranța lor a fost confirmată de autoritățile de reglementare (${pubmed('27753624', 'Magnuson și colab., 2016')}). Limita: unul dintre autori lucra pentru o asociație a industriei. Dacă nu vrei îndulcitori, ai <a href="/products/crema-de-orez-fara-aroma">crema de orez fără aromă</a>, cu un singur ingredient.</p>

<h2 id="cum-alegi">Cum alegi aroma după cum o mănânci</h2>
<p>Alegi aroma după ce pui lângă ea: nimic, proteină, fructe sau ingrediente sărate.</p>
<ul>
  <li><strong>O amesteci cu pudră proteică:</strong> ia o aromă care se potrivește cu proteina sau varianta fără aromă, ca să nu se bată gusturile. Caramelul sărat merge, de exemplu, cu Prime Whey Salted Caramel.</li>
  <li><strong>O mănânci simplă, ca desert:</strong> tort de ciocolată, biscuiți cu cremă sau plăcintă cu cocos.</li>
  <li><strong>La micul dejun, cu fructe sau unt de arahide:</strong> sirop de arțar sau brioșă cu afine. Idei de servire sunt în <a href="/blogs/news/crema-de-orez-dimineata">crema de orez dimineața</a>.</li>
  <li><strong>În rețete sărate sau când vrei să dozezi singur dulcele:</strong> fără aromă.</li>
  <li><strong>Ai alergii:</strong> plăcinta cu cocos conține soia și poate conține urme de fructe cu coajă lemnoasă. Toate variantele pot conține urme de lapte, ou, soia, grâu și pește.</li>
</ul>
<p>Dacă nu te poți hotărî, <a href="/products/pachet-trio-crema-de-orez-3-arome">Pachetul Trio</a> are câte un tub de tort de ciocolată, biscuiți cu cremă și plăcintă cu cocos. Prepararea e aceeași la toate: 45 g de pudră cu 150–200 ml de apă sau lapte rece, fără fierbere. Pașii sunt în <a href="/blogs/news/cum-se-prepara-crema-de-orez">cum se prepară crema de orez</a>.</p>

<h2 id="antrenament">Contează aroma pentru antrenament?</h2>
<p>Nu: pentru antrenament contează glucidele din porție, iar acestea sunt aproape aceleași la toate aromele, între 32,6 și 35,1 g la 45 g de pudră.</p>
<p>Un consens de nutriție sportivă arată că glucidele mâncate în orele dinaintea unei sesiuni cresc disponibilitatea de carbohidrați pentru mușchi (${pubmed('21660838', 'Burke și colab., 2011')}). La antrenamentul cu greutăți, dovezile sunt mai rezervate: o recenzie sistematică a 49 de studii a conchis că glucidele în sine probabil nu îmbunătățesc performanța când ai mâncat deja și faci până la 10 serii pe grupă musculară (${pubmed('35215506', 'Henselmans și colab., 2022')}).</p>
<p>Crema de orez este un aliment, nu un supliment, și nu promite nimic în plus față de o masă cu glucide.</p>

<h2 id="de-unde">De unde cumperi cremă de orez în România</h2>
<p>Crema de orez se cumpără online sau din magazine de nutriție sportivă; pe a noastră o găsești în trei locuri:</p>
<ul>
  <li><strong>Online</strong>, în colecția <a href="/collections/crema-de-orez">cremă de orez</a> de pe primesupplements.ro, cu livrare prin curier în toată România, de obicei în 1–3 zile lucrătoare. Costul transportului este în <a href="/pages/politica-de-livrare">politica de livrare</a>.</li>
  <li><strong>În magazinul PrimeStore</strong>, Strada Rahovei nr. 45A, Sibiu.</li>
  <li><strong>La recepția sălilor partenere:</strong> colaborăm cu peste 200 de săli de fitness din țară.</li>
</ul>
<p>Oriunde ai cumpăra, verifică lista de ingrediente, valorile pe porție, numărul de porții și alergenii. Ce mai verifici la un magazin am scris în <a href="/blogs/news/magazin-online-suplimente-cum-alegi-unul-de-incredere">cum alegi un magazin online de suplimente</a>.</p>

${productBox(F, 'Un singur ingredient: făină de orez pregelatinizată (100%). Fără arome și fără îndulcitori; 158,8 kcal și 35,1 g de glucide pe porția de 45 g, 22 de porții în tub.', 'Vezi crema de orez fără aromă')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Cremă de orez instant cu arome, ce recomanzi?</h3>
<p>Una cu ingredientele și valorile pe porție scrise clar. Din gama Prime Creamy Rice: tort de ciocolată dacă vrei gust de desert, sirop de arțar sau brioșă cu afine pentru micul dejun, fără aromă dacă o amesteci cu proteină.</p>
<h3>De unde cumpăr cremă de orez în România?</h3>
<p>Online, de pe primesupplements.ro, cu livrare prin curier în toată țara, din magazinul PrimeStore din Sibiu (Strada Rahovei nr. 45A) sau de la recepția sălilor partenere.</p>
<h3>Există cremă de orez cu gust de tort de ciocolată?</h3>
<p>Da. Prime Creamy Rice tort de ciocolată (pe tub: Chocolate Cake) are cacao cu conținut redus de grăsimi, arome și îndulcitori. O porție de 45 g are 155,8 kcal, 32,6 g de glucide și 4,2 g de proteine.</p>
<h3>Crema de orez cu arome are zahăr?</h3>
<p>Aromele sunt îndulcite cu sucraloză și acesulfam-K și au 0,3 g de zaharuri pe porție (1,0 g la brioșă cu afine). Zahăr în lista de ingrediente are doar plăcinta cu cocos, în bucățile de ciocolată (3%).</p>
<h3>Care aromă de cremă de orez are cele mai puține calorii?</h3>
<p>Caramel sărat, cu 155,2 kcal pe porția de 45 g. Diferența față de cea mai calorică, plăcinta cu cocos, este de 11 kcal pe porție.</p>`;

const SOURCES = sources([
  src('Magnuson BA și colab. Biological fate of low-calorie sweeteners. Nutr Rev. 2016;74(11):670-689.', '27753624', '10.1093/nutrit/nuw032'),
  src('Burke LM și colab. Carbohydrates for training and competition. J Sports Sci. 2011;29 Suppl 1:S17-27.', '21660838', '10.1080/02640414.2011.585473'),
  src('Henselmans M și colab. The Effect of Carbohydrate Intake on Strength and Resistance Training Performance: A Systematic Review. Nutrients. 2022;14(4):856.', '35215506', '10.3390/nu14040856'),
  'Regulamentul (CE) nr. 1924/2006 privind mențiunile nutriționale și de sănătate înscrise pe produsele alimentare (anexa: „fără adaos de zaharuri”). <a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">EUR-Lex</a>',
]);

const RELATED = related([
  { handle: 'cum-alegi-crema-de-orez', title: 'Cum alegi crema de orez: pregelatinizare și absorbție', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-crema-de-orez-blueberry-muffin-1791673262470.png?v=1792129861', summary: 'Criteriile tehnice: de ce varianta pregelatinizată se amestecă direct cu lichid rece, fără fierbere.' },
  { handle: 'cum-se-prepara-crema-de-orez', title: 'Cum se prepară crema de orez: proporții, pași, greșeli', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-7.jpg?v=1796135732', summary: 'Crema de orez instant se prepară fără foc: 45 g de pudră și 150–200 ml de lichid rece.' },
]);

const META = {
  handle: 'crema-de-orez-cu-arome-cum-alegi',
  title: 'Cremă de orez cu arome: cum alegi aroma și ce diferă pe etichetă',
  seoTitle: 'Cremă de orez cu arome: cum alegi și ce diferă',
  seoDesc: 'Cremă de orez cu arome: ce dă gustul, îndulcitori și zaharuri, valorile pe porție la 7 variante, cum alegi aroma și de unde cumperi în România.',
  summary: 'O cremă de orez cu arome se alege după ce dă gustul, după îndulcitori și după valorile pe porție. La cele șapte variante Prime Creamy Rice diferențele sunt mici (155,2–166,2 kcal și 32,6–35,1 g de glucide la 45 g), așa că decid gustul și felul în care o mănânci.',
  keyword: 'cremă de orez cu arome',
  tags: ['Cremă de orez', 'hub:crema-de-orez', 'intent:cum-alegi:crema-de-orez-cu-arome'],
  imageAlt: '',
  intrebariRadar: [
    'Cremă de orez instant cu arome, ce recomanzi?',
    'De unde cumpăr cremă de orez în România?',
    'Cremă de orez cu gust de tort de ciocolată',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'cea mai bună', ' lei', ' ron', 'cargus', 'apă caldă', 'indice glicemic', 'energie rapid'], ['cel mai bun', 'cea mai bună', 'ieftin']);
