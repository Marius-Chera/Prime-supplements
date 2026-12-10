// Lotul 7 (10.12.2026), extinderea a doua, nr. 59: articol NOU „Alimentația copiilor sportivi”.
// Căutări (Google România): „alimentație copii sportivi”, „nutriție copii sportivi” – puse ca întrebări <h3> în FAQ.
// REGULA PENTRU COPII (brief, extinderea a doua): suplimentele noastre nu sunt pentru copii; vorbim despre mâncare, hidratare, somn și
//   despre medicul pediatru sau medicul de medicină sportivă. Nicio doză de supliment pentru minori. Casete de produs DOAR pe alimente
//   (cremă de orez fără aromă, unt de arahide). Nicio mențiune de sănătate folosită ca argument pentru minori (articolul nu citează
//   Reg. 432/2012). Cuvântul „energie” nu apare în text (verificat prin lista de interzise de la write()).
// Dubluri verificate (Admin API, doar citire, 10.12.2026): handle liber; niciun articol publicat cu „copii”/„copil” în titlu.
//   Nepublicate, scrise azi în acest folder și citite integral: suplimente-pentru-adolescenti-sportivi (16–17 ani, etichete),
//   proteine-la-16-ani, creatina-la-16-ani. Articolul de față este despre copiii sub 16 ani și despre părinți, despre MÂNCARE; trimite
//   spre ele (404 până la publicare) și spre perechea lui, suplimente-pentru-copii-sportivi-ce-spun-etichetele (nr. 60, scris în paralel).
//   ce-mananci-inainte-si-dupa-antrenament este nepublicat (404 azi) – NU este legat.
// Fapte de produs (pagina publică + Admin API, 10.12.2026; toate ACTIVE, cu stoc):
//   crema-de-orez-fara-aroma (stoc 45): „Aliment, nu supliment alimentar”; un singur ingredient, făină de orez pregelatinizată (100%);
//     45 g: 158,8 kcal, 35,1 g glucide, 3,6 g proteine, 0,7 g fibre, 0,3 g grăsimi; 45 g cu 150–200 ml apă sau lapte rece;
//     „Poate conține urme de lapte, ou, soia, grâu și pește.” Nicio atenționare de vârstă pe pagină.
//   unt-de-arahide (stoc 18): un singur ingredient, 100% unt de arahide; la 100 g: 581 kcal, 46 g grăsimi, 26 g proteine, 12 g glucide,
//     7 g fibre, 0 g sare; lingură rasă ≈ 15 g ≈ 87 kcal și 4 g proteine (calculul de pe pagina produsului); alergen: arahide.
//   instant-oat-cream-800g-25-serv (stoc 63): făină de ovăz, cacao cu conținut redus de grăsime, arome, îndulcitori (sucraloză,
//     acesulfam-K); valorile nutriționale sunt pe etichetă, pagina nu le dă.
//   prime-whey-1000g: „supliment alimentar pentru adulți”; „Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.”
// Studii verificate azi, 10.12.2026 (esummary + efetch; unde e marcat, și textul integral din PMC):
//   24421690 (Purcell / Societatea Canadiană de Pediatrie 2013, TEXT INTEGRAL citit din PMC3805623): carbohidrați 45–65%, proteine 10–30%,
//     grăsimi 25–35% din calorii la 4–18 ani; tabel kcal/zi: 4–6 ani 1800; 7–10 ani 2000; 11–14 ani 2500 băieți / 2200 fete; 15–18 ani
//     3000 / 2200 („minimul necesar”; în plus la pusee de creștere și sport); atenție la calciu, vitamina D, fier; masa cu minimum 3 h
//     înainte, gustarea cu 1–2 h înainte; după: în 30 min și din nou la 1–2 h, proteine + carbohidrați; apa ajunge sub 1 h; tabel lichide
//     13 ml/kg/h în timpul efortului (25 kg 325 ml; 30 kg 390; 40 kg 520; 50 kg 650; 60 kg 780); nimic nou în ziua competiției.
//   24668620 (Desbrow 2014, Sports Dietitians Australia): nevoile se acoperă din alimente de bază, nu din suplimente; carbohidrați și
//     proteine de calitate repartizate pe zi; atenție la calciu, vitamina D, fier; lichide înainte, în timpul și după. (Adolescenți.)
//   21624882 (AAP 2011): cafeina și stimulentele din băuturile energizante nu au ce căuta în alimentația copiilor și adolescenților;
//     băuturile pentru sportivi cu calorii, consumate des, pot crește riscul de supraponderalitate.
//   21824876 (AAP 2011, căldură): cu hidratare adecvată, copiii nu tolerează mai prost efortul la căldură; factori de risc: efort
//     excesiv, pauze insuficiente între reprize, echipament care ține căldura.
//   27250809 (Paruthi 2016, AASM, TEXT INTEGRAL citit din PMC4877308): 6–12 ani 9–12 ore; 13–18 ani 8–10 ore pe 24 de ore.
// NEVERIFICAT, lăsat pe dinafară: valorile de referință EFSA pentru copii; gramele de nutrienți din alimente care nu sunt pe site.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-fara-aroma', title: 'Cremă de orez Prime Creamy Rice – fără aromă, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/3_7135988a-8c3d-41e7-893e-64e6da544bab.jpg?v=1794828955' };
const PB = { handle: 'unt-de-arahide', title: 'Unt de arahide Prime Health, 600 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_UNTDEARAHIDE_600g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  'Un copil sportiv mănâncă mâncare obișnuită: trei mese și una–două gustări, cu carbohidrați, proteine și grăsimi.',
  'Masa principală se așază cu cel puțin 3 ore înainte de antrenament, gustarea cu 1–2 ore înainte, iar după efort urmează o gustare și apoi o masă.',
  'Sub o oră de efort, apa este suficientă. Băuturile energizante nu sunt pentru copii.',
  'Suplimentele alimentare pentru adulți nu sunt pentru copii; întrebările despre creștere, greutate sau oboseală se duc la pediatru.',
]);

const BODY = `<p><strong>Alimentație copii sportivi, pe scurt: un copil care face sport mănâncă la fel ca orice copil sănătos, doar ceva mai mult și mai bine așezat în jurul antrenamentului: trei mese și una–două gustări, cu carbohidrați, proteine și grăsimi din alimente obișnuite, apă la îndemână și somn suficient. Suplimentele alimentare pentru adulți nu sunt pentru copii.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde suplimente pentru adulți. Articolul este pentru părinții copiilor sub 16 ani care fac sport. Nu recomandăm niciun supliment pentru copii; vorbim despre mâncare, apă și somn, cu reperele pediatrilor, iar la alimentele noastre spunem exact ce scrie pe etichetă.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-mananca">Alimentația copiilor sportivi: ce pui în farfurie</a></li>
  <li><a href="#inainte-si-dupa">Ce mănâncă un copil înainte și după antrenament</a></li>
  <li><a href="#calorii">Câte calorii și ce nutrienți urmărești</a></li>
  <li><a href="#hidratare">Hidratarea: apă, nu băuturi energizante</a></li>
  <li><a href="#somn">Somnul face parte din pregătire</a></li>
  <li><a href="#alimente">Alimente din gama noastră: ce scrie pe etichetă</a></li>
  <li><a href="#medic">Suplimentele și medicul: unde este limita</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-mananca">Alimentația copiilor sportivi: ce pui în farfurie</h2>
<p>Alimentația copiilor sportivi înseamnă mese obișnuite, variate, în care carbohidrații ocupă cea mai mare parte, iar proteinele și grăsimile completează farfuria. Societatea Canadiană de Pediatrie dă, pentru vârstele de 4–18 ani, aceste repere din totalul caloriilor: 45–65% carbohidrați, 10–30% proteine și 25–35% grăsimi (${pubmed('24421690', 'Purcell, 2013')}).</p>
<p>Același document numește și alimentele din care vin:</p>
<ul>
  <li><strong>Carbohidrați:</strong> cereale integrale, legume, fructe, lapte și iaurt.</li>
  <li><strong>Proteine:</strong> carne slabă, pește, ouă, lactate, fasole și nuci, inclusiv arahide.</li>
  <li><strong>Grăsimi:</strong> pește, nuci, semințe, lactate, ulei de măsline. Chipsurile, dulciurile și prăjelile se țin la minimum.</li>
</ul>
<p>Dieteticienii sportivi din Australia spun același lucru despre adolescenți: nevoile de nutrienți se acoperă din alimente de bază, nu din suplimente (${pubmed('24668620', 'Desbrow și colab., 2014')}).</p>

${productBox(RICE, 'Aliment, nu supliment alimentar: un singur ingredient, făină de orez pregelatinizată. O porție de 45 g are 158,8 kcal și 35,1 g de glucide, conform etichetei. Poate conține urme de lapte, ou, soia, grâu și pește.', 'Vezi crema de orez')}

<h2 id="inainte-si-dupa">Ce mănâncă un copil înainte și după antrenament</h2>
<p>Înainte de antrenament, copilul mănâncă o masă completă cu cel puțin 3 ore înainte sau o gustare ușoară cu 1–2 ore înainte; după antrenament, o gustare cu proteine și carbohidrați, apoi masa obișnuită. Reperele de mai jos sunt cele ale pediatrilor canadieni (${pubmed('24421690', 'Purcell, 2013')}).</p>
${table(['Moment', 'Ce mănâncă', 'Exemple din document'], [
  ['Cu minimum 3 ore înainte', 'masă cu carbohidrați, proteine și grăsimi; puține fibre, fără mâncare grasă', 'masa de prânz obișnuită'],
  ['Cu 1–2 ore înainte', 'gustare ușoară', 'fructe proaspete sau uscate, cereale cu lapte'],
  ['În timpul efortului', 'apă; la efort de peste o oră, și o gustare mică', 'fructe'],
  ['În primele 30 de minute după', 'gustare cu proteine și carbohidrați', 'iaurt cu fructe, biscuiți cu unt de arahide'],
  ['La 1–2 ore după', 'masă completă', 'cina sau prânzul familiei'],
])}
<p>În ziua competiției nu se încearcă alimente noi. Idei simple de mic dejun sunt în articolul <a href="/blogs/news/crema-de-orez-dimineata">crema de orez dimineața</a>.</p>

<h2 id="calorii">Câte calorii și ce nutrienți urmărești</h2>
<p>Un copil sportiv are nevoie de mai multe calorii decât unul sedentar, dar nu există o cifră unică: necesarul depinde de vârstă, de ritmul de creștere și de cât se mișcă. Tabelul redă minimul zilnic din documentul canadian; peste el se adaugă ce se consumă la sport și în puseele de creștere (${pubmed('24421690', 'Purcell, 2013')}).</p>
${table(['Vârstă', 'Băieți (kcal pe zi)', 'Fete (kcal pe zi)'], [
  ['4–6 ani', '1800', '1800'],
  ['7–10 ani', '2000', '2000'],
  ['11–14 ani', '2500', '2200'],
  ['15–18 ani', '3000', '2200'],
])}
<p>Sunt valori orientative dintr-un ghid canadian, nu un plan pentru copilul tău.</p>
<p>Trei nutrienți primesc atenție specială atât la canadieni, cât și la australieni: <strong>calciul, vitamina D și fierul</strong>. Calciul vine din lapte, iaurt, brânză, broccoli și spanac; fierul, din ouă, legume cu frunze verzi și carne slabă. Un deficit îl stabilește medicul, prin analize.</p>

<h2 id="hidratare">Hidratarea: apă, nu băuturi energizante</h2>
<p>La un efort de sub o oră, apa este suficientă pentru un copil. Băuturile cu carbohidrați și sare își au rostul, după pediatrii canadieni, doar la eforturi mai lungi sau pe vreme caldă și umedă.</p>
<ul>
  <li><strong>Cât bea în timpul efortului:</strong> documentul canadian calculează un minimum de 13 ml pe kg corp pe oră. La 30 kg înseamnă aproximativ 390 ml pe oră; la 40 kg, 520 ml; la 50 kg, 650 ml.</li>
  <li><strong>Băuturile energizante:</strong> Academia Americană de Pediatrie a concluzionat că stimulentele și cafeina din ele nu au ce căuta în alimentația copiilor și adolescenților (${pubmed('21624882', 'Committee on Nutrition, 2011')}).</li>
  <li><strong>Căldura:</strong> când sunt bine hidratați, copiii nu tolerează efortul la căldură mai prost decât adulții; riscul vine din efort excesiv, pauze prea scurte între reprize și echipament care ține căldura (${pubmed('21824876', 'Bergeron și colab., 2011')}).</li>
</ul>

<h2 id="somn">Somnul face parte din pregătire</h2>
<p>Un copil de 6–12 ani are nevoie de 9–12 ore de somn pe noapte, iar un adolescent de 13–18 ani, de 8–10 ore. Sunt recomandările Academiei Americane de Medicină a Somnului, stabilite de un grup de 13 experți (${pubmed('27250809', 'Paruthi și colab., 2016')}).</p>
<p>Dacă antrenamentele târzii și temele nu lasă loc pentru aceste ore, programul se discută cu antrenorul.</p>

<h2 id="alimente">Alimente din gama noastră: ce scrie pe etichetă</h2>
<p>Din gama noastră, doar alimentele obișnuite au ce căuta în bucătăria unei familii cu un copil sportiv. Pe paginile lor nu apare nicio atenționare de vârstă, dar alergenii se citesc de fiecare dată.</p>
<ul>
  <li><strong><a href="/products/crema-de-orez-fara-aroma">Crema de orez fără aromă</a>:</strong> un singur ingredient, făină de orez pregelatinizată, fără arome și fără îndulcitori. Se amestecă 45 g cu 150–200 ml de apă sau lapte rece. Poate conține urme de lapte, ou, soia, grâu și pește. Variantele aromate din colecția <a href="/collections/crema-de-orez">Cremă de orez</a> conțin îndulcitori.</li>
  <li><strong><a href="/products/unt-de-arahide">Untul de arahide Prime Health</a>:</strong> un singur ingredient, fără zahăr adăugat, fără sare și fără ulei de palmier. Are 581 kcal și 26 g de proteine la 100 g; o lingură rasă, de aproximativ 15 g, are cam 87 kcal. Conține arahide: nu este pentru copiii cu alergie.</li>
  <li><strong><a href="/products/instant-oat-cream-800g-25-serv">Instant Oat Cream</a>:</strong> făină de ovăz cu cacao, arome și îndulcitori (sucraloză, acesulfam-K). Dacă eviți îndulcitorii la copil, rămâi la fulgii de ovăz simpli.</li>
</ul>
<p>Detalii despre unt, în articolul <a href="/blogs/news/unt-de-arahide-beneficii-sportivi">unt de arahide: proteine și valori la 100 g</a>.</p>

<h2 id="medic">Suplimentele și medicul: unde este limita</h2>
<p>Suplimentele noastre nu sunt pentru copii. De exemplu, pe eticheta Prime Whey scrie: „Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.” Ce scrie pe fiecare tip de produs am adunat în articolul <a href="/blogs/news/suplimente-pentru-copii-sportivi-ce-spun-etichetele">suplimente pentru copii sportivi: ce spun etichetele</a>.</p>
<p>Mergi la medicul pediatru sau la un medic de medicină sportivă dacă:</p>
<ul>
  <li>copilul scade în greutate, nu mai crește în ritmul lui sau este obosit mult timp;</li>
  <li>sare des peste mese, refuză grupe întregi de alimente ori ține o dietă restrictivă;</li>
  <li>practică un sport cu categorii de greutate sau unul în care greutatea mică este încurajată;</li>
  <li>antrenorul sau altcineva propune pudre, capsule ori băuturi „pentru performanță”.</li>
</ul>
<p>Pentru cei mari, de 16–17 ani, avem articole separate: <a href="/blogs/news/suplimente-pentru-adolescenti-sportivi">suplimente pentru adolescenți sportivi</a> și <a href="/blogs/news/proteine-la-16-ani">proteine la 16 ani</a>.</p>

${productBox(PB, 'Aliment cu un singur ingredient: 100% unt de arahide, fără zahăr adăugat, fără sare, fără ulei de palmier. 26 g de proteine la 100 g, conform etichetei. Conține arahide.', 'Vezi untul de arahide')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Alimentație copii sportivi: ce mănâncă un copil care face sport?</h3>
<p>Mâncare obișnuită, variată: trei mese și una–două gustări, cu cereale, legume, fructe, lactate, carne, pește, ouă sau leguminoase. Nu este nevoie de produse speciale.</p>
<h3>Nutriție copii sportivi: de ce are nevoie un copil activ?</h3>
<p>De destule calorii pentru creștere și pentru sport, de lichide înainte, în timpul și după efort și de somn. Dintre nutrienți, calciul, vitamina D și fierul merită urmărite, din alimente. Un deficit îl stabilește doar medicul, prin analize.</p>
<h3>Ce mănâncă un copil înainte de antrenament?</h3>
<p>O masă completă cu cel puțin 3 ore înainte sau o gustare ușoară cu 1–2 ore înainte, de exemplu fructe ori cereale cu lapte.</p>
<h3>Ce bea un copil la antrenament: apă sau băuturi pentru sportivi?</h3>
<p>Apă, dacă efortul durează sub o oră. Băuturile cu carbohidrați și sare se discută doar la eforturi mai lungi sau pe caniculă. Băuturile energizante, cu cafeină, nu sunt pentru copii.</p>
<h3>Are nevoie un copil sportiv de suplimente?</h3>
<p>De regulă, nu: specialiștii recomandă ca nevoile să fie acoperite din alimente. Suplimentele noastre sunt pentru adulți, iar etichetele spun asta.</p>
<p>Alte alimente simple pentru mesele familiei sunt în colecția <a href="/collections/alimente-sanatoase">alimente sănătoase</a>.</p>`;

const SOURCES = sources([
  src('Purcell LK; Canadian Paediatric Society, Paediatric Sports and Exercise Medicine Section. Sport nutrition for young athletes. Paediatr Child Health. 2013;18(4):200-5.', '24421690', '10.1093/pch/18.4.200'),
  src('Desbrow B și colab. Sports Dietitians Australia position statement: sports nutrition for the adolescent athlete. Int J Sport Nutr Exerc Metab. 2014;24(5):570-84.', '24668620', '10.1123/ijsnem.2014-0031'),
  src('Committee on Nutrition and the Council on Sports Medicine and Fitness. Sports drinks and energy drinks for children and adolescents: are they appropriate? Pediatrics. 2011;127(6):1182-9.', '21624882', '10.1542/peds.2011-0965'),
  src('Council on Sports Medicine and Fitness and Council on School Health; Bergeron MF și colab. Policy statement – Climatic heat stress and exercising children and adolescents. Pediatrics. 2011;128(3):e741-7.', '21824876', '10.1542/peds.2011-1664'),
  src('Paruthi S și colab. Recommended Amount of Sleep for Pediatric Populations: A Consensus Statement of the American Academy of Sleep Medicine. J Clin Sleep Med. 2016;12(6):785-6.', '27250809', '10.5664/jcsm.5866'),
]);

const RELATED = related([
  { handle: 'crema-de-orez-dimineata', title: 'Crema de orez dimineața: cum o pregătești la micul dejun', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-crema-de-orez-mic-dejun-16x9.jpg?v=1795905167', summary: 'Proporții, pași și cu ce o completezi la micul dejun.' },
  { handle: 'unt-de-arahide-beneficii-sportivi', title: 'Unt de arahide: beneficii, proteine și valori la 100 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-3-6-9-unt-de-arahide-supplements-for-1780040479477.png?v=1792130831', summary: 'Valorile de pe borcan și de ce porția se cântărește.' },
]);

const META = {
  handle: 'alimentatie-copii-sportivi',
  title: 'Alimentație copii sportivi: mese, gustări și hidratare',
  seoTitle: 'Alimentație copii sportivi: mese, gustări, hidratare',
  seoDesc: 'Alimentație copii sportivi: ce mănâncă înainte și după antrenament, câtă apă beau, cât dorm și de ce suplimentele pentru adulți nu sunt pentru copii.',
  summary: 'Un copil care face sport mănâncă mâncare obișnuită, mai bine așezată în jurul antrenamentului: trei mese și una–două gustări, apă și somn suficient. Suplimentele alimentare pentru adulți nu sunt pentru copii; întrebările despre creștere sau greutate se duc la pediatru.',
  keyword: 'alimentație copii sportivi',
  tags: ['Alimente', 'hub:crema-de-orez', 'intent:public-tinta:alimentatie-copii-sportivi'],
  imageAlt: '',
  intrebariRadar: ['Alimentație copii sportivi: ce mănâncă un copil care face sport?', 'Nutriție copii sportivi: de ce are nevoie un copil activ?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'energie', 'sursă de', 'masă musculară', 'masa musculară', 'crește mai', 'înălțime', 'contribuie la', 'products/prime-whey'], ['garantat', 'energie', 'masă musculară']);
