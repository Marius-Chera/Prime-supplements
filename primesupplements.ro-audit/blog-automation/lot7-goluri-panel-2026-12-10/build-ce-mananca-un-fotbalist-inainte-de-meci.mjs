// Lotul 7 (10.12.2026), extinderea a doua, nr. 55: articol NOU „Ce mănâncă un fotbalist înainte de meci”.
// Căutări (sugestii Google România), puse ca <h3> în FAQ: „ce mănâncă un fotbalist înainte de meci”, „ce mănâncă fotbaliștii”.
// Dubluri verificate (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „fotbal” sau „meci” în titlu. Articolul mare din lot,
//   suplimente-pentru-fotbalisti (nr. 7, nepublicat; 404 până la publicare), tratează creatina, proteina, lichidele și juniorii. Aici: DOAR mâncarea
//   și mesele (ce, cât, când), pe linia timpului: ziua dinainte → masa de dinainte → ultima oră → pauză → după meci. Fără secțiuni despre suplimente.
// Fără cluburi, competiții sau sportivi reali; fără meniuri medicale; fără prețuri.
// Fapte de produs (Admin API în citire, metafield-uri custom.*, 10.12.2026; ACTIVE, cu stoc):
//   crema-de-orez-tort-de-ciocolata (stoc 139): aliment; 45 g (1 măsură) cu 150–200 ml apă sau lapte rece, fără fierbere; per 45 g: 155,8 kcal,
//     32,6 g glucide (0,3 g zaharuri), 1,4 g fibre, 0,65 g grăsimi, 4,2 g proteine, 0,15 g sare; 22 de porții; poate conține urme de lapte, ou, soia, grâu, pește.
//   cluster-bomb-1000g (stoc 145): supliment alimentar; 30 g cu 300–400 ml apă, pe parcursul antrenamentului; 19,9 g carbohidrați, sodiu 366 mg,
//     potasiu 369 mg, 2400 mg creatină monohidrată; cafeina nu apare în lista de ingrediente. Pagina NU folosește mențiunea pentru soluții
//     carbohidrați-electroliți, deci nici articolul.
// Mențiune (text oficial RO citit azi: Reg. (UE) 2015/7, anexa care completează Reg. 432/2012, publications.europa.eu/resource/celex/32015R0007):
//   „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată…”;
//   4 g/kg, din toate sursele, în primele 4 ore și nu mai târziu de 6 ore; doar pentru adulți.
// Studii verificate azi cu efetch (rezumat citit): 39519564 (Pueyo 2024), 26553494 (Williams și Rollo 2015), 28919844 (Ranchordas 2017),
//   17277604 (Sawka 2007), 30068354 (Kerksick 2018; + text integral PMC6090881: gustare ușoară cu 30–60 de minute înainte, de exemplu 50 g de
//   carbohidrați și 5–10 g de proteine).
// Calcule proprii, marcate în text: 1–3 g/kg la 70 kg = 70–210 g; 6–8 g/kg la 70 kg = 420–560 g; 2 porții de cremă de orez = 65,2 g glucide.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };

const SHORT = shortBox([
  'Ce mănâncă un fotbalist înainte de meci: o masă cu 1–3 g de carbohidrați pe kilogram corp, cu 3–4 ore înainte.',
  'În ziua dinainte, recomandarea pentru fotbal este de 6–8 g de carbohidrați pe kilogram.',
  'Puține grăsimi și puține fibre la ultima masă; nimic nou în ziua meciului.',
  'La pauză și în joc: 30–60 g de carbohidrați pe oră, din băutură sau mâncare ușoară.',
]);

const BODY = `<p><strong>Un fotbalist mănâncă înainte de meci o masă bogată în carbohidrați, cu puține grăsimi și puține fibre, cu 3–4 ore înainte de start: orez, paste sau cartofi, cu o porție mică de carne slabă. Recomandarea din studii este de 1–3 g de carbohidrați pe kilogram corp la această masă și de 6–8 g pe kilogram în ziua dinainte.</strong> Sursa: ${pubmed('39519564', 'Pueyo și colab., 2024')}.</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sportivi. Articolul este despre mâncare și mese, nu despre suplimente; exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce mănâncă un fotbalist înainte de meci: răspunsul scurt</a></li>
  <li><a href="#de-ce">De ce contează carbohidrații la fotbal</a></li>
  <li><a href="#ziua-dinainte">Ziua dinaintea meciului</a></li>
  <li><a href="#masa">Masa de dinaintea meciului: ce pui în farfurie</a></li>
  <li><a href="#ultima-ora">Ultima oră și pauza</a></li>
  <li><a href="#dupa-meci">După meci: ce mănânci și când</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce mănâncă un fotbalist înainte de meci: răspunsul scurt</h2>
<p>Înainte de meci, un fotbalist mănâncă mai ales carbohidrați ușor de digerat, împărțiți pe trei momente: ziua dinainte, masa de dinaintea meciului și ultima oră. Cifrele vin dintr-o recenzie sistematică a 61 de articole despre carbohidrați la fotbaliști (${pubmed('39519564', 'Pueyo și colab., 2024')}).</p>
${table(['Moment', 'Cât', 'Exemple de alimente'], [
  ['Ziua dinainte', '6–8 g de carbohidrați pe kilogram, pe toată ziua', 'orez, paste, cartofi, pâine, fructe la fiecare masă'],
  ['Cu 3–4 ore înainte', 'o masă cu 1–3 g de carbohidrați pe kilogram', 'orez sau paste cu pui, cartofi copți, pâine albă'],
  ['Ultima oră', 'o gustare mică, dacă îți e foame', 'banană, pâine albă cu miere, cremă de orez'],
  ['În joc și la pauză', '30–60 g de carbohidrați pe oră', 'băutură cu carbohidrați, banană'],
  ['După meci', '1–1,5 g pe kilogram pe oră, în primele 4 ore', 'masă cu carbohidrați și proteine'],
])}
<p>La 70 kg, masa de dinaintea meciului înseamnă 70–210 g de carbohidrați (calcul aproximativ).</p>

${productBox(RICE, 'Aliment din făină de orez pregelatinizată: 32,6 g de glucide, 1,4 g de fibre și 0,65 g de grăsimi în porția de 45 g. Se prepară fără fierbere, cu 150–200 ml de apă sau lapte rece.', 'Vezi crema de orez')}

<h2 id="de-ce">De ce contează carbohidrații la fotbal</h2>
<p>Carbohidrații contează la fotbal pentru că sprinturile repetate golesc rezervele de glicogen din mușchi. O recenzie despre sporturile de echipă descrie jocul ca pe un efort de tip „pornit-oprit”: sprinturi de 2–4 secunde, despărțite de perioade mai lente. Perioadele lungi cu multe sprinturi scad glicogenul, iar odată cu el scad puterea și ritmul de joc (${pubmed('26553494', 'Williams și Rollo, 2015')}).</p>
<p>Aceeași recenzie notează că rezervele mai mari de carbohidrați, făcute înainte de efort, întârzie apariția oboselii la alergarea intermitentă prelungită. Recenzia pe fotbaliști adaugă ce s-a măsurat în joc: carbohidrații luați înainte și în timpul meciului au fost asociați cu mai multe sprinturi, cu o viteză mai bună și cu o precizie a șutului care scade mai puțin spre final. La pase, dribling și sărituri nu există consens (${pubmed('39519564', 'Pueyo și colab., 2024')}).</p>
<p>Limita acestor date: multe dintre lucrările analizate folosesc teste care imită meciul, nu meciuri oficiale, iar răspunsul diferă de la un jucător la altul.</p>

<h2 id="ziua-dinainte">Ziua dinaintea meciului</h2>
<p>În ziua dinaintea meciului mănânci carbohidrați la fiecare masă, în total 6–8 g pe kilogram corp (${pubmed('39519564', 'Pueyo și colab., 2024')}). La 70 kg, asta înseamnă 420–560 g de carbohidrați pe zi (calcul aproximativ).</p>
<p>Nu trebuie să cântărești fiecare aliment. Ajunge ca farfuria să se schimbe:</p>
<ul>
  <li>orezul, pastele, cartofii sau pâinea ocupă cam jumătate din farfurie, la toate mesele;</li>
  <li>carnea slabă, peștele, ouăle sau brânza rămân, în porții obișnuite;</li>
  <li>prăjelile, sosurile grase și porțiile mari de salată crudă scad;</li>
  <li>între mese: fructe, iaurt cu cereale, pâine cu gem sau miere.</li>
</ul>
<p>Când joci de două ori în câteva zile, un ghid de nutriție pentru fotbal urcă intervalul la 6–10 g pe kilogram pe zi (${pubmed('28919844', 'Ranchordas și colab., 2017')}). La un meci de amatori, o dată pe săptămână, ajunge regula simplă: carbohidrați la fiecare masă cu o zi înainte.</p>

<h2 id="masa">Masa de dinaintea meciului: ce pui în farfurie</h2>
<p>Masa de dinaintea meciului se mănâncă cu 3–4 ore înainte și are 1–3 g de carbohidrați pe kilogram corp (${pubmed('39519564', 'Pueyo și colab., 2024')}).</p>
<p>Trei reguli practice, pe care le verifici întâi la antrenamente:</p>
<ul>
  <li><strong>Carbohidrați cunoscuți:</strong> orez alb, paste, cartofi fierți sau copți, pâine albă.</li>
  <li><strong>Proteine puține și slabe:</strong> piept de pui, pește alb, ouă. Porția mare de carne rămâne pentru după meci.</li>
  <li><strong>Puține grăsimi și fibre:</strong> fără prăjeli, fără sosuri cu smântână, fără fasole sau varză. Se digeră încet și pot deranja stomacul în joc.</li>
</ul>
<p>Pentru meciurile de dimineață, când masa completă cu 3–4 ore înainte nu e posibilă, mănânci mai puțin și mai simplu. Două porții (90 g) de <a href="/products/crema-de-orez-tort-de-ciocolata">cremă de orez Prime Creamy Rice</a> au 65,2 g de glucide (calcul aproximativ, din 32,6 g pe porție) și se prepară cu apă sau lapte rece, fără fierbere. Cât și când o mănânci am detaliat în <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">crema de orez înainte de antrenament</a>; toate aromele sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>
<p>Apa începe tot de aici. Colegiul American de Medicină Sportivă recomandă ca hidratarea să înceapă cu cel puțin câteva ore înainte de efort (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>

<h2 id="ultima-ora">Ultima oră și pauza</h2>
<p>În ultima oră mănânci doar dacă îți e foame, și atunci ceva mic. Poziția Societății Internaționale de Nutriție Sportivă descrie o gustare ușoară cu 30–60 de minute înainte de efort, de exemplu 50 g de carbohidrați și 5–10 g de proteine (${pubmed('30068354', 'Kerksick și colab., 2018')}). În practică: o banană cu o felie de pâine albă cu miere sau o porție de <a href="/products/crema-de-orez-tort-de-ciocolata">cremă de orez</a>.</p>
<p>În joc, recomandarea este de 30–60 g de carbohidrați pe oră (${pubmed('39519564', 'Pueyo și colab., 2024')}). La fotbal, momentele sunt încălzirea și pauza: o banană sau o băutură cu carbohidrați. O porție de 30 g de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a>, amestecată cu 300–400 ml de apă, are 19,9 g de carbohidrați și 366 mg de sodiu. Este un supliment alimentar pentru adulți și conține și 2400 mg de creatină monohidrată pe porție. Diluția și gramele pe oră sunt în <a href="/blogs/news/intra-workout-doza-carbohidrati-antrenament">doza de carbohidrați pe oră</a>.</p>

<h2 id="dupa-meci">După meci: ce mănânci și când</h2>
<p>După meci mănânci carbohidrați și proteine cât mai curând, mai ales dacă joci din nou în câteva zile. Glicogenul din mușchi scade puternic la finalul meciului și poate rămâne scăzut și la 48 de ore. De aceea, recenzia pe fotbaliști recomandă 1–1,5 g de carbohidrați pe kilogram pe oră în primele 4 ore, începând din primele 20 de minute (${pubmed('39519564', 'Pueyo și colab., 2024')}).</p>
<p>Mențiunea autorizată în UE merge în aceeași direcție: „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată” (${REG}). Efectul se obține la 4 g de glucide pe kilogram, din toate sursele, în primele 4 ore și nu mai târziu de 6 ore după efort, la adulți.</p>
<p>Cantitățile pentru situațiile obișnuite sunt în <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament</a>. Ce suplimente au rost, de la creatină la proteină, am scris separat, în <a href="/blogs/news/suplimente-pentru-fotbalisti">suplimente pentru fotbaliști</a>.</p>
<p>La juniori, tot ce e mai sus rămâne valabil ca mâncare obișnuită: orez, paste, pâine, fructe. Crema de orez este un aliment; Cluster Bomb este pentru adulți.</p>

${productBox(CB, 'Băutură pentru timpul efortului: 19,9 g de carbohidrați din Cluster Dextrin™, 366 mg de sodiu și 369 mg de potasiu în porția de 30 g, plus 2400 mg de creatină monohidrată. Pentru adulți.', 'Vezi Cluster Bomb')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce mănâncă un fotbalist înainte de meci?</h3>
<p>O masă bogată în carbohidrați, cu puține grăsimi și fibre, cu 3–4 ore înainte: orez, paste sau cartofi, cu puțină carne slabă. Recomandarea din studii este de 1–3 g de carbohidrați pe kilogram corp (${pubmed('39519564', 'Pueyo și colab., 2024')}). În ultima oră, cel mult o gustare mică.</p>
<h3>Ce mănâncă fotbaliștii?</h3>
<p>În zilele obișnuite, mese normale, cu carbohidrați, proteine, legume și fructe. În ziua dinaintea meciului cresc carbohidrații la 6–8 g pe kilogram, iar după meci mănâncă din nou carbohidrați și proteine.</p>
<h3>Cu cât timp înainte de meci mănânci?</h3>
<p>Masa principală, cu 3–4 ore înainte. Dacă meciul e dimineața, mănânci mai puțin și mai simplu, iar cu 30–60 de minute înainte poți lua o gustare ușoară (${pubmed('30068354', 'Kerksick și colab., 2018')}).</p>
<h3>Ce mănânci la pauza meciului?</h3>
<p>Ceva mic și ușor de digerat: o banană sau o băutură cu carbohidrați. Ținta din studii este de 30–60 g de carbohidrați pe oră de joc (${pubmed('39519564', 'Pueyo și colab., 2024')}).</p>`;

const SOURCES = sources([
  src('Pueyo M și colab. Influence of Carbohydrate Intake on Different Parameters of Soccer Players’ Performance: Systematic Review. Nutrients. 2024;16(21):3731.', '39519564', '10.3390/nu16213731'),
  src('Williams C, Rollo I. Carbohydrate Nutrition and Team Sport Performance. Sports Med. 2015;45 Suppl 1:S13-22.', '26553494', '10.1007/s40279-015-0399-3'),
  src('Ranchordas MK și colab. Practical nutritional recovery strategies for elite soccer players when limited time separates repeated matches. J Int Soc Sports Nutr. 2017;14:35.', '28919844', '10.1186/s12970-017-0193-8'),
  src('Kerksick CM și colab. ISSN exercise &amp; sports nutrition review update: research &amp; recommendations. J Int Soc Sports Nutr. 2018;15(1):38.', '30068354', '10.1186/s12970-018-0242-y'),
  src('American College of Sports Medicine; Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'crema-orez-inainte-antrenament-cand-cat-mananci', title: 'Crema de orez înainte de antrenament: când și cât mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-crema-orez-inainte-antrenament-cand-cat-mananci.jpg?v=1792059886', summary: 'O porție când ai puțin timp, două porții plus proteine când ai 2–3 ore.' },
  { handle: 'carbohidrati-dupa-antrenament-refacerea-glicogenului', title: 'Carbohidrați după antrenament: cât și când mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-carbohidrati-dupa-antrenament-refacerea-glicogenului-din-sedinta-foto-sala-cluster-3.jpg?v=1795348942', summary: 'Contează cel mai mult când ai două eforturi la mai puțin de 4 ore distanță.' },
]);

const META = {
  handle: 'ce-mananca-un-fotbalist-inainte-de-meci',
  title: 'Ce mănâncă un fotbalist înainte de meci: mese, ore, cantități',
  seoTitle: 'Ce mănâncă un fotbalist înainte de meci: mese și ore',
  seoDesc: 'Ce mănâncă un fotbalist înainte de meci: câți carbohidrați pe kilogram, cu câte ore înainte, ce pui în farfurie, ce mănânci la pauză și după meci.',
  summary: 'Un fotbalist mănâncă înainte de meci o masă bogată în carbohidrați, cu puține grăsimi și fibre, cu 3–4 ore înainte de start: orez, paste sau cartofi, cu puțină carne slabă. Studiile recomandă 1–3 g de carbohidrați pe kilogram la această masă, 6–8 g pe kilogram în ziua dinainte și 30–60 g pe oră în timpul jocului.',
  keyword: 'ce mănâncă un fotbalist înainte de meci',
  tags: ['Cremă de orez', 'hub:crema-de-orez', 'intent:ghid:ce-mananca-un-fotbalist-inainte-de-meci'],
  imageAlt: '',
  intrebariRadar: ['Ce mănâncă un fotbalist înainte de meci?', 'Ce mănâncă fotbaliștii?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'energie rapid', 'cel mai bun', 'testat', 'uefa', 'fifa', 'champions', 'stoke', 'meniu'], ['cramp', 'reface', 'energie']);
