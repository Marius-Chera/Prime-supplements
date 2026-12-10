// Lotul 7 (10.12.2026), extinderea a doua, nr. 58: articol NOU „Alimentație box: ce mănâncă un boxer”.
// Căutare (sugestii Google România), pusă ca <h3> în FAQ: „alimentație box”.
// Dubluri verificate (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „box” în titlu. Articolul mare din lot,
//   suplimente-pentru-box-si-sporturi-de-lupta (nr. 8, nepublicat; 404 până la publicare), tratează proteina vs izolat, creatina, EAA, cafeina.
//   Aici: DOAR mâncarea și mesele (ce, cât, când) în perioada de antrenament. Fără secțiuni despre suplimente.
// REGULA TEMEI (BRIEF lot 7 + mesajul de lucru): NIMIC despre scăderea în greutate, pierderea de lichide, saună, diuretice sau cântar.
//   Din recenzia 41901059 se folosește exclusiv constatarea despre aportul de energie și carbohidrați sub recomandări; partea despre perioada
//   dinaintea competiției NU se preia. Sursele cu „weight cut / weight reduction” în titlu (40059405, 34395698, 28316263) au fost ocolite intenționat.
// Fără cluburi, competiții sau sportivi reali; fără meniuri medicale; fără prețuri.
// Fapte de produs (Admin API în citire, metafield-uri custom.*, 10.12.2026; ACTIVE, cu stoc):
//   prime-whey-2000g (stoc 624): supliment alimentar pentru adulți; per 30 g (Bourbon Vanilla): 120,9 kcal, 24,4 g proteine, 1,3 g carbohidrați,
//     2,0 g grăsimi; 30 g cu 150–200 ml apă sau lapte; 1–4 porții pe zi; 66 de porții; nu se recomandă copiilor și femeilor în sarcină sau alăptare.
//   crema-de-orez-tort-de-ciocolata (stoc 139): aliment; 45 g cu 150–200 ml apă sau lapte rece, fără fierbere; per 45 g: 155,8 kcal, 32,6 g glucide,
//     1,4 g fibre, 0,65 g grăsimi, 4,2 g proteine; „se consumă ca atare sau adăugată în smoothie-uri ori shake-uri proteice”.
// Mențiuni (text oficial RO citit azi: publications.europa.eu/resource/celex/32012R0432 și …/32015R0007): „Proteinele contribuie la creșterea masei
//   musculare” / „…la menținerea masei musculare”; „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu
//   fizic foarte intens și/sau de lungă durată…”, 4 g/kg din toate sursele, în primele 4 ore și nu mai târziu de 6 ore, adulți.
// Studii verificate azi cu efetch (rezumat citit): 25358529 (Chaabène 2015), 41901059 (Herrero Barceló 2026), 28642676 (Jäger 2017),
//   28919842 (Kerksick 2017), 30068354 (Kerksick 2018; + text integral PMC6090881: 3–5 g/kg/zi la un program general de fitness; 5–8 g/kg/zi la
//   2–3 ore de antrenament intens pe zi, de 5–6 ori pe săptămână; mesele de dinainte cu 4–6 ore înainte; gustare cu 30–60 de minute înainte,
//   de exemplu 50 g de carbohidrați și 5–10 g de proteine).
// Calcule proprii, marcate în text: 5–8 g/kg și 1,4–2,0 g/kg la 60/70/80 kg; 45 g cremă de orez + 30 g Prime Whey = 33,9 g glucide și 28,6 g proteine.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const RICE = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };

const SHORT = shortBox([
  'Greșeala cea mai des găsită în studii (' + pubmed('41901059', 'recenzie din 2026') + '): prea puțină mâncare și prea puțini carbohidrați pentru cât se antrenează.',
  'Carbohidrați: 5–8 g pe kilogram corp pe zi la 2–3 ore de antrenament intens, de 5–6 ori pe săptămână.',
  'Proteine: 1,4–2,0 g pe kilogram pe zi, în porții de 20–40 g, la 3–4 ore.',
  'Masa mare, cu câteva ore înainte de sală; în ultima oră, doar o gustare ușoară.',
]);

const BODY = `<p><strong>Alimentație box: un boxer mănâncă, în perioada de antrenament, suficient cât să susțină ședințele: 5–8 g de carbohidrați pe kilogram corp pe zi când se antrenează intens 2–3 ore zilnic și 1,4–2,0 g de proteine pe kilogram, în porții de 20–40 g. Masa mare vine cu câteva ore înainte de sală, iar după antrenament urmează carbohidrați cu proteine.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sportivi. Articolul este despre mâncarea din zilele de antrenament, nu despre suplimente; exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Alimentația la box: răspunsul scurt</a></li>
  <li><a href="#destul">Prima întrebare: mănânci destul?</a></li>
  <li><a href="#carbohidrati">Carbohidrații: câți, după cât te antrenezi</a></li>
  <li><a href="#proteine">Proteinele: câte și cum le împarți</a></li>
  <li><a href="#inainte">Ce mănânci înainte de antrenament</a></li>
  <li><a href="#dupa">Ce mănânci după antrenament</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Alimentația la box: răspunsul scurt</h2>
<p>La box, alimentația are trei piese: destulă energie, carbohidrați pe măsura antrenamentului și proteine împărțite pe toată ziua. Tabelul arată cum se așază într-o zi cu antrenament după-amiaza sau seara.</p>
${table(['Moment', 'Ce pui în farfurie', 'Reper din studii'], [
  ['Mic dejun', 'ouă sau lactate, pâine ori ovăz, un fruct', '20–40 g de proteine'],
  ['Prânz, cu 4–6 ore înainte', 'orez, paste sau cartofi, carne slabă ori pește, legume', 'masa mare a zilei'],
  ['Cu 30–60 de minute înainte', 'banană, pâine cu miere sau cremă de orez', 'aproximativ 50 g de carbohidrați, 5–10 g de proteine'],
  ['După antrenament', 'carbohidrați și proteine', '20–40 g de proteine'],
  ['Cină', 'masă completă, cu legume', 'completezi totalul zilei'],
])}

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 66 de porții. Supliment alimentar pentru adulți; proteinele contribuie la creșterea și menținerea masei musculare.', 'Vezi Prime Whey')}

<h2 id="destul">Prima întrebare: mănânci destul?</h2>
<p>Cea mai des întâlnită problemă de alimentație în sporturile de luptă este mâncarea prea puțină. O recenzie sistematică a 23 de studii pe sportivi din box, karate, kickbox, jiu-jitsu, taekwondo, judo, muay thai și MMA a găsit că majoritatea, bărbați și femei, aveau un aport de energie și de carbohidrați sub recomandările oficiale (${pubmed('41901059', 'Herrero Barceló și colab., 2026')}).</p>
<p>De ce contează: un meci de box înseamnă reprize scurte, foarte intense, cu pauze scurte. O recenzie despre boxul amator descrie boxerii de nivel înalt prin condiție cardiorespiratorie ridicată, putere anaerobă mare și forță bine dezvoltată în brațe și în picioare (${pubmed('25358529', 'Chaabène și colab., 2015')}).</p>
<p>Dacă ședințele merg tot mai greu și oboseala persistă, vorbește cu medicul sportiv.</p>

<h2 id="carbohidrati">Carbohidrații: câți, după cât te antrenezi</h2>
<p>Un sportiv care face 2–3 ore de antrenament intens pe zi, de 5–6 ori pe săptămână, are nevoie de obicei de 5–8 g de carbohidrați pe kilogram corp pe zi, conform poziției Societății Internaționale de Nutriție Sportivă. Pentru cine urmează doar un program general de mișcare, aceeași poziție indică 3–5 g pe kilogram (${pubmed('30068354', 'Kerksick și colab., 2018')}).</p>
${table(['La greutatea de', 'Carbohidrați pe zi (5–8 g pe kilogram)', 'Proteine pe zi (1,4–2,0 g pe kilogram)'], [
  ['60 kg', '300–480 g', '84–120 g'],
  ['70 kg', '350–560 g', '98–140 g'],
  ['80 kg', '400–640 g', '112–160 g'],
])}
<p>Cifrele din tabel sunt calcule aproximative. Dacă faci box de trei ori pe săptămână, câte o oră, ești la capătul de jos sau sub el.</p>
<p>Sursele sunt cele obișnuite: orez, cartofi, paste, pâine, ovăz, fructe. În zilele grele le pui la fiecare masă; în zilele libere, porțiile se micșorează.</p>

<h2 id="proteine">Proteinele: câte și cum le împarți</h2>
<p>Pentru cei care se antrenează, Societatea Internațională de Nutriție Sportivă recomandă 1,4–2,0 g de proteine pe kilogram corp pe zi, în porții de 20–40 g (${pubmed('28642676', 'Jäger și colab., 2017')}). Poziția despre momentul meselor adaugă ritmul: o porție de 20–40 g la fiecare 3–4 ore (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
<p>În practică, asta înseamnă 4–5 mese sau gustări cu proteine pe zi: ouă, carne slabă, pește, iaurt, brânză de vaci, leguminoase. Proteinele contribuie la creșterea și la menținerea masei musculare (${REG}).</p>
<p>Pudra intră doar acolo unde mâncarea nu ajunge, de exemplu imediat după un antrenament târziu. O porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine la aroma Bourbon Vanilla, deci se încadrează în porția de 20–40 g. Este un supliment alimentar pentru adulți și nu se recomandă copiilor. Calculul pe greutatea ta este în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>, iar celelalte pudre sunt în colecția <a href="/collections/pudra-proteica">Pudre proteice</a>.</p>

<h2 id="inainte">Ce mănânci înainte de antrenament</h2>
<p>Înainte de antrenament, masa mare se mănâncă din timp, iar în ultima oră rămâne loc doar pentru o gustare. Poziția Societății Internaționale de Nutriție Sportivă notează că mesele de dinainte ar trebui mâncate cu aproximativ 4–6 ore înainte de efort și descrie o gustare ușoară cu 30–60 de minute înainte, de exemplu 50 g de carbohidrați și 5–10 g de proteine (${pubmed('30068354', 'Kerksick și colab., 2018')}).</p>
<ul>
  <li><strong>Prânzul:</strong> orez sau cartofi cu pui ori pește și legume gătite.</li>
  <li><strong>Gustarea:</strong> banană cu iaurt, pâine albă cu miere sau o porție de <a href="/products/crema-de-orez-tort-de-ciocolata">cremă de orez Prime Creamy Rice</a>.</li>
  <li><strong>De evitat în ultima oră:</strong> prăjeli, porții mari, mâncăruri noi.</li>
</ul>
<p>O porție de 45 g de cremă de orez are 32,6 g de glucide, 4,2 g de proteine, 1,4 g de fibre și 0,65 g de grăsimi și se prepară cu 150–200 ml de apă sau lapte rece, fără fierbere. Cât și când, în <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">crema de orez înainte de antrenament</a>.</p>
<p>La antrenamentele de dimineață, schema se inversează: gustarea înainte, micul dejun complet după. Apa o bei peste zi și la pauzele dintre reprize.</p>

<h2 id="dupa">Ce mănânci după antrenament</h2>
<p>După antrenament mănânci carbohidrați și proteine la următoarea masă; graba contează mai ales când urmează încă o ședință în aceeași zi. Mențiunea autorizată în UE spune: „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată” (${REG}). Efectul se obține la 4 g de glucide pe kilogram, din toate sursele, în primele 4 ore și nu mai târziu de 6 ore, la adulți.</p>
<p>Exemple de mese: orez cu carne și legume, paste cu ton, cartofi copți cu ouă și salată. Când ajungi târziu acasă, o variantă rapidă este crema de orez amestecată cu proteină: 45 g de cremă de orez și 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> aduc împreună aproximativ 33,9 g de glucide și 28,6 g de proteine (calcul aproximativ, din valorile de pe etichete).</p>
<p>Dacă ai două ședințe la mai puțin de 4 ore, cantitățile sunt în <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament</a>. Ce suplimente au rost la box, de la creatină la aminoacizi, am scris separat, în <a href="/blogs/news/suplimente-pentru-box-si-sporturi-de-lupta">suplimente pentru box și sporturi de luptă</a>.</p>
<p>La juniori, tot ce e mai sus rămâne valabil ca mâncare obișnuită, în porții potrivite vârstei; crema de orez este un aliment, iar Prime Whey nu se recomandă copiilor.</p>

${productBox(RICE, 'Aliment din făină de orez pregelatinizată: 32,6 g de glucide, 4,2 g de proteine și 0,65 g de grăsimi în porția de 45 g. Se prepară fără fierbere, cu 150–200 ml de apă sau lapte rece.', 'Vezi crema de orez')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Alimentație box: ce mănâncă un boxer într-o zi de antrenament?</h3>
<p>Trei mese complete și una sau două gustări: carbohidrați la fiecare masă (orez, cartofi, paste, pâine, fructe), proteine în porții de 20–40 g și legume. Reperele sunt 5–8 g de carbohidrați și 1,4–2,0 g de proteine pe kilogram corp pe zi, la antrenament intens zilnic.</p>
<h3>Ce mănâncă un boxer înainte de antrenament?</h3>
<p>Masa mare, cu câteva ore înainte: orez sau cartofi cu carne slabă. Cu 30–60 de minute înainte, doar o gustare ușoară, de exemplu o banană cu iaurt sau o porție de cremă de orez (${pubmed('30068354', 'Kerksick și colab., 2018')}).</p>
<h3>Ce mănânci după antrenamentul de box?</h3>
<p>O masă cu carbohidrați și 20–40 g de proteine: orez cu carne, paste cu ton, cartofi cu ouă. Dacă masa e departe, un shake cu proteină și cremă de orez acoperă golul până acasă.</p>
<h3>Câte proteine îi trebuie unui boxer pe zi?</h3>
<p>Între 1,4 și 2,0 g pe kilogram corp, adică 98–140 g la 70 kg (calcul aproximativ), împărțite în porții de 20–40 g la 3–4 ore (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
<h3>Câți carbohidrați mănâncă un boxer?</h3>
<p>Depinde de volum: 3–5 g pe kilogram pe zi la un program ușor și 5–8 g pe kilogram la 2–3 ore de antrenament intens pe zi (${pubmed('30068354', 'Kerksick și colab., 2018')}).</p>`;

const SOURCES = sources([
  src('Herrero Barceló JF și colab. Body Composition and Dietary Intake of Combat Sports Athletes: A Systematic Review. Nutrients. 2026;18(6):884.', '41901059', '10.3390/nu18060884'),
  src('Chaabène H și colab. Amateur boxing: physical and physiological attributes. Sports Med. 2015;45(3):337-52.', '25358529', '10.1007/s40279-014-0274-7'),
  src('Kerksick CM și colab. ISSN exercise &amp; sports nutrition review update: research &amp; recommendations. J Int Soc Sports Nutr. 2018;15(1):38.', '30068354', '10.1186/s12970-018-0242-y'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta și împarți pe 3–5 mese; pudra acoperă doar diferența.' },
  { handle: 'crema-orez-inainte-antrenament-cand-cat-mananci', title: 'Crema de orez înainte de antrenament: când și cât mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-crema-orez-inainte-antrenament-cand-cat-mananci.jpg?v=1792059886', summary: 'O porție când ai puțin timp, două porții plus proteine când ai 2–3 ore.' },
]);

const META = {
  handle: 'alimentatie-box-ce-mananca-un-boxer',
  title: 'Alimentație box: ce mănâncă un boxer în zilele de antrenament',
  seoTitle: 'Alimentație box: ce mănâncă un boxer, mese și cantități',
  seoDesc: 'Alimentație box: câți carbohidrați și câte proteine pe kilogram, ce mănâncă un boxer înainte și după antrenament și cum arată mesele unei zile.',
  summary: 'În perioada de antrenament, un boxer mănâncă suficient cât să susțină ședințele: 5–8 g de carbohidrați pe kilogram corp pe zi la 2–3 ore de antrenament intens zilnic și 1,4–2,0 g de proteine pe kilogram, în porții de 20–40 g. Masa mare vine cu câteva ore înainte de sală, o gustare ușoară cu 30–60 de minute înainte, iar după antrenament urmează carbohidrați cu proteine.',
  keyword: 'alimentație box',
  tags: ['Cremă de orez', 'hub:crema-de-orez', 'intent:ghid:alimentatie-box-ce-mananca-un-boxer'],
  imageAlt: '',
  intrebariRadar: ['Alimentație box: ce mănâncă un boxer într-o zi de antrenament?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'energie rapid', 'cel mai bun', 'testat', 'meniu', 'saun', 'deshidrat', 'diuretic', 'categori', 'cântar', 'scăder', 'kilograme în minus', 'tăiere', 'tai greutate', 'pierdere în greutate', 'pierderea de lichide'], ['cramp', 'reface', 'energie', 'categori', 'scăder']);
