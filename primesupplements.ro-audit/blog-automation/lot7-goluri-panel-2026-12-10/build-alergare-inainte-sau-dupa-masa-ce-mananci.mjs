// Lotul 7 (10.12.2026), extindere, nr. 42: articol NOU „Alergare înainte sau după masă” (BRIEF.md, tabelul extinderii).
// Căutări (Google România): „alergare înainte sau după masă”, „alergare dimineața sau seara” – puse ca întrebări <h3> în FAQ.
// Fără promisiuni legate de greutate: studiul despre alergarea pe nemâncate e redat doar ca „nicio diferență între grupuri”.
// Dubluri verificate (Admin API + live, 10.12.2026): handle-ul nu există. Articole apropiate, doar legate, nu repetate:
//   crema-orez-inainte-antrenament-cand-cat-mananci (câte porții, cu cât timp înainte de sală), crema-de-orez-vs-ovaz-instant (lot 6: fibre,
//   indice glicemic), crema-de-orez-dimineata (micul dejun), suplimente-pentru-alergatori-maraton (nr. 5 din lot; 404 până la publicare).
//   Unghiul de aici: alergarea pe stomacul gol vs. după masă, cât aștepți, dimineața vs. seara. Nu se leagă ce-mananci-inainte-si-dupa-antrenament
//   (lot 5, programat 11.12, încă 404).
// Fapte de produs (Admin API, doar citire, 10.12.2026; ACTIVE, cu stoc):
//   crema-de-orez-tort-de-ciocolata (139): aliment; 45 g (1 măsură) cu 150–200 ml apă sau lapte rece, fără fierbere; per 45 g: 155,8 kcal, 32,6 g glucide,
//     4,2 g proteine, 1,4 g fibre, 0,65 g grăsimi; poate conține urme de lapte, ou, soia, grâu, pește.
//   instant-oat-cream-800g-25-serv (63): aliment; făină de ovăz, cacao, arome, îndulcitori; apă fierbinte sau lapte, 1–3 minute; arome ciocolată și biscuiți;
//     pagina NU dă valori nutriționale („sunt pe eticheta produsului”), deci nu se scrie nicio cifră pentru el.
// Mențiuni de sănătate: niciuna folosită (alimentele de aici nu au; nu se scrie „sursă de”, „fără gluten” sau vreun efect).
// Studii verificate azi cu esummary + efetch (rezumat citit): 29315892 (Aird 2018), 33198277 (Rothschild 2020), 25429252 (Schoenfeld 2014),
//   24787031 (Ormsbee 2014), 34431827 (Knaier 2022), 24791919 (de Oliveira 2014; + text integral PMC4008808: fibrele, grăsimile, proteinele și
//   soluțiile concentrate de carbohidrați, asociate cu probleme digestive într-un studiu pe triatloniști citat de recenzie).
// Reperele „cât aștepți după masă” sunt din experiența noastră și sunt marcate așa în text; nu sunt atribuite niciunui studiu.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };
const OAT = { handle: 'instant-oat-cream-800g-25-serv', title: 'Instant Oat Cream – cremă de ovăz, 800 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_INSTANTOATS_CookieCream_800g_front.jpg?v=1794828956' };

const SHORT = shortBox([
  'Alergarea ușoară, sub o oră, merge și înainte, și după masă; alegi după cum te simți.',
  `Înaintea unei alergări lungi sau intense e mai bine să mănânci: într-o meta-analiză, masa de dinainte a ajutat doar la eforturile prelungite (${pubmed('29315892', 'Aird și colab., 2018')}).`,
  'După o masă completă aștepți 3–4 ore; după o gustare mică, 30–60 de minute.',
  'Dimineața sau seara: dovezile pentru o oră „ideală” la anduranță sunt puține; contează ora la care poți alerga regulat.',
]);

const BODY = `<p><strong>Alergare înainte sau după masă: alegi după durată. O alergare ușoară, sub o oră, merge la fel de bine pe stomacul gol sau la câteva ore după masă. Înaintea unei alergări lungi sau intense e mai bine să mănânci, cu 3–4 ore înainte o masă completă ori cu 30–60 de minute înainte o gustare mică. Dimineața sau seara contează mai puțin decât regularitatea.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sportivi. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași gustări le faci din mâncare obișnuită.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Alergare înainte sau după masă: răspunsul scurt</a></li>
  <li><a href="#cat-astepti">Cât aștepți după masă până alergi</a></li>
  <li><a href="#stomacul-gol">Alergarea pe stomacul gol: ce arată studiile</a></li>
  <li><a href="#dimineata">Alergarea de dimineață: ce mănânci când ai puțin timp</a></li>
  <li><a href="#seara">Alergarea de seară: prânzul și gustarea de după-amiază</a></li>
  <li><a href="#dimineata-sau-seara">Dimineața sau seara: când alergi mai bine</a></li>
  <li><a href="#semne">Semne că ai mâncat prea mult sau prea aproape</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Alergare înainte sau după masă: răspunsul scurt</h2>
<p>Alergarea înainte sau după masă dă rezultate asemănătoare când efortul e scurt și diferite când e lung. O meta-analiză a 46 de studii a găsit că masa de dinainte a îmbunătățit performanța la eforturile aerobe prelungite, dar nu și la cele mai scurte (${pubmed('29315892', 'Aird și colab., 2018')}).</p>
<p>De aici vine regula simplă: la alergarea ușoară de dimineață poți pleca fără să mănânci, dacă te simți bine așa. La alergarea lungă, la intervale sau în ziua unui concurs, mănânci înainte. O altă recenzie notează că sportivii de anduranță concurează rar pe nemâncate, tocmai ca să nu pornească cu rezervele scăzute (${pubmed('24787031', 'Ormsbee și colab., 2014')}).</p>

${productBox(RICE, 'Cremă de orez instant, fără fierbere: 45 g cu 150–200 ml de apă sau lapte rece. O porție are 32,6 g de glucide, 1,4 g de fibre și 0,65 g de grăsimi, conform etichetei.', 'Vezi crema de orez')}

<h2 id="cat-astepti">Cât aștepți după masă până alergi</h2>
<p>Cu cât masa a fost mai mare și mai grasă, cu atât aștepți mai mult. Reperele din tabel vin din experiența noastră cu sportivii și se ajustează după cum tolerezi tu.</p>
${table(['Ce ai mâncat', 'Cât aștepți', 'Exemplu'], [
  ['Masă completă, cu carne, garnitură și salată', '3–4 ore', 'prânzul obișnuit'],
  ['Masă mică, săracă în grăsimi', 'aproximativ 2 ore', 'orez cu iaurt, sandviș simplu'],
  ['Gustare mică, aproape fără fibre și grăsimi', '30–60 de minute', 'o banană, o porție de cremă de orez'],
  ['Nimic', 'pleci direct', 'alergare ușoară, sub o oră, dimineața'],
])}
<p>De ce contează ce și când mănânci: o analiză despre problemele digestive la sportivi împarte cauzele în fiziologice, mecanice și alimentare și arată că fibrele, grăsimile, proteinele și băuturile foarte concentrate în carbohidrați au fost asociate cu mai multe neplăceri în timpul efortului (${pubmed('24791919', 'de Oliveira și colab., 2014')}).</p>

<h2 id="stomacul-gol">Alergarea pe stomacul gol: ce arată studiile</h2>
<p>Alergarea pe stomacul gol nu are nimic special: schimbă ce folosește corpul în timpul efortului, dar dovezile pentru un avantaj pe termen lung sunt puține. O recenzie arată că, pe moment, carbohidrații mâncați înainte reduc oxidarea grăsimilor, dar că există puține dovezi că antrenamentul pe nemâncate, ținut mult timp, ar crește capacitatea corpului de a folosi grăsimile (${pubmed('33198277', 'Rothschild și colab., 2020')}).</p>
<p>Un studiu pe 20 de femei tinere a comparat, timp de patru săptămâni, o oră de efort aerob făcută de trei ori pe săptămână pe nemâncate sau după o masă, toate cu o dietă controlată. Între cele două grupuri nu a apărut nicio diferență de compoziție corporală (${pubmed('25429252', 'Schoenfeld și colab., 2014')}). Limita: un grup mic și doar patru săptămâni.</p>
<p>Concluzia practică: alergi pe nemâncate doar dacă îți e comod, nu pentru un efect anume. Dacă amețești, ai diabet sau iei tratament, mănânci înainte și întrebi medicul.</p>

<h2 id="dimineata">Alergarea de dimineață: ce mănânci când ai puțin timp</h2>
<p>Dimineața, cu 30–60 de minute până la plecare, încape doar o gustare mică și un pahar de apă. Alegi ceva cu puține fibre și grăsimi: o banană, o felie de pâine albă cu miere sau o porție de <a href="/products/crema-de-orez-tort-de-ciocolata">cremă de orez Prime Creamy Rice</a>.</p>
<p>Crema de orez se prepară fără fierbere: 45 g (o măsură) cu 150–200 ml de apă sau lapte rece. Porția are 155,8 kcal, 32,6 g de glucide, 1,4 g de fibre și 0,65 g de grăsimi, conform etichetei; poate conține urme de lapte, ou, soia, grâu și pește. Cu apă iese mai fluidă și trece mai ușor. Variante pentru micul dejun de după alergare sunt în <a href="/blogs/news/crema-de-orez-dimineata">crema de orez dimineața</a>.</p>
<p>Dacă alergarea de dimineață e lungă, te trezești mai devreme pentru o masă adevărată sau mănânci mai bine cu o seară înainte.</p>

<h2 id="seara">Alergarea de seară: prânzul și gustarea de după-amiază</h2>
<p>Seara alergi cel mai comod la 3–4 ore după prânz, cu o gustare la mijloc dacă pauza e mai lungă. Prânzul rămâne o masă normală; scoți doar prăjelile și porțiile mari de leguminoase sau varză.</p>
<p>Gustarea de după-amiază, cu 2–3 ore înainte, poate fi un iaurt cu fructe, un sandviș mic sau o cremă de ovăz. <a href="/products/instant-oat-cream-800g-25-serv">Instant Oat Cream</a> este o cremă din făină de ovăz, peste care torni apă fierbinte sau lapte și aștepți 1–3 minute; valorile nutriționale sunt pe eticheta cutiei. Ovăzul are de regulă mai multe fibre decât orezul, de aceea îl ții mai departe de alergare. Comparația este în <a href="/blogs/news/crema-de-orez-vs-ovaz-instant">cremă de orez sau ovăz înainte de antrenament</a>, iar cantitățile în <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">crema de orez înainte de antrenament</a>.</p>

<h2 id="dimineata-sau-seara">Dimineața sau seara: când alergi mai bine</h2>
<p>La alergare, ora contează puțin: dovezile că ar exista un moment al zilei cu performanță maximă la anduranță sunt slabe. O recenzie sistematică a 63 de articole, cu o meta-analiză pe 29 de studii, a găsit un avantaj mic pentru seară la testele de anduranță și unul mai mare la puterea anaerobă și la săritură, cu vârful între orele 13 și 20 (${pubmed('34431827', 'Knaier și colab., 2022')}). Autorii notează un risc de eroare moderat spre ridicat în studiile incluse.</p>
<p>Alegi deci ora la care poți alerga regulat. Dimineața ai drumul liber și stomacul gol; seara ai mesele zilei în spate, dar și oboseala ei. Dacă te pregătești pentru un concurs cu start dimineața, faci măcar alergările lungi la aceeași oră.</p>

<h2 id="semne">Semne că ai mâncat prea mult sau prea aproape</h2>
<p>Dacă simți înțepături în coaste, arsuri, greață sau nevoia de toaletă în primii kilometri, masa a fost prea mare, prea grasă sau prea aproape de plecare.</p>
<ul>
  <li>Muți masa cu o oră mai devreme.</li>
  <li>Scoți fibrele și grăsimile din ultima masă.</li>
  <li>Înlocuiești gustarea solidă cu una mai fluidă.</li>
</ul>
<p>Dacă neplăcerile se repetă la fiecare alergare sau apar dureri puternice ori sânge, mergi la medic. Ce au rost să iei pe lângă mâncare am scris în <a href="/blogs/news/suplimente-pentru-alergatori-maraton">suplimente pentru alergători</a>; toate aromele sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>

${productBox(OAT, 'Cremă din făină de ovăz, în cutie de 800 g, cu arome de ciocolată și biscuiți. Adaugi apă fierbinte sau lapte și aștepți 1–3 minute.', 'Vezi Instant Oat Cream')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Alergare înainte sau după masă: care e mai bine?</h3>
<p>Pentru o alergare ușoară, sub o oră, oricare. Pentru una lungă sau intensă, după masă: într-o meta-analiză, masa de dinainte a ajutat la eforturile prelungite (${pubmed('29315892', 'Aird și colab., 2018')}).</p>
<h3>Alergare dimineața sau seara: când e mai bine?</h3>
<p>Când poți alerga regulat. La testele de anduranță, avantajul serii a fost mic, iar dovezile sunt puține (${pubmed('34431827', 'Knaier și colab., 2022')}).</p>
<h3>Cât aștepți după masă până alergi?</h3>
<p>Din experiența noastră: 3–4 ore după o masă completă, aproximativ 2 ore după una mică și 30–60 de minute după o gustare. Ajustezi după cum te simți.</p>
<h3>Poți alerga dimineața pe stomacul gol?</h3>
<p>Da, dacă alergarea e ușoară și scurtă și te simți bine. Bei un pahar de apă înainte și mănânci după.</p>
<h3>Ce mănânci înainte de o alergare de dimineață?</h3>
<p>O gustare mică, cu puține fibre și grăsimi: o banană, pâine albă cu miere sau o porție de 45 g de cremă de orez, cu 150–200 ml de apă.</p>
`;

const SOURCES = sources([
  src('Aird TP, Davies RW, Carson BP. Effects of fasted vs fed-state exercise on performance and post-exercise metabolism: A systematic review and meta-analysis. Scand J Med Sci Sports. 2018;28(5):1476-1493.', '29315892', '10.1111/sms.13054'),
  src('Rothschild JA, Kilding AE, Plews DJ. What Should I Eat before Exercise? Pre-Exercise Nutrition and the Response to Endurance Exercise: Current Prospective and Future Directions. Nutrients. 2020;12(11):3473.', '33198277', '10.3390/nu12113473'),
  src('Schoenfeld BJ și colab. Body composition changes associated with fasted versus non-fasted aerobic exercise. J Int Soc Sports Nutr. 2014;11(1):54.', '25429252', '10.1186/s12970-014-0054-7'),
  src('Ormsbee MJ, Bach CW, Baur DA. Pre-exercise nutrition: the role of macronutrients, modified starches and supplements on metabolism and endurance performance. Nutrients. 2014;6(5):1782-808.', '24787031', '10.3390/nu6051782'),
  src('de Oliveira EP, Burini RC, Jeukendrup A. Gastrointestinal complaints during exercise: prevalence, etiology, and nutritional recommendations. Sports Med. 2014;44 Suppl 1:S79-85.', '24791919', '10.1007/s40279-014-0153-2'),
  src('Knaier R și colab. Diurnal Variation in Maximum Endurance and Maximum Strength Performance: A Systematic Review and Meta-analysis. Med Sci Sports Exerc. 2022;54(1):169-180.', '34431827', '10.1249/MSS.0000000000002773'),
]);

const RELATED = related([
  { handle: 'crema-orez-inainte-antrenament-cand-cat-mananci', title: 'Crema de orez înainte de antrenament: când și cât mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-crema-orez-inainte-antrenament-cand-cat-mananci.jpg?v=1792059886', summary: 'Cu cât timp înainte și câte porții.' },
  { handle: 'crema-de-orez-vs-ovaz-instant', title: 'Cremă de orez sau ovăz înainte de antrenament: ce alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-genuflexiune-instant-oats-2.jpg?v=1796655175', summary: 'Crema de orez când ai sub o oră; ovăzul cu 2–3 ore înainte.' },
]);

const META = {
  handle: 'alergare-inainte-sau-dupa-masa-ce-mananci',
  title: 'Alergare înainte sau după masă: ce mănânci și cât aștepți',
  seoTitle: 'Alergare înainte sau după masă, dimineața sau seara',
  seoDesc: 'Alergare înainte sau după masă: cât aștepți după ce mănânci, ce arată studiile despre alergarea pe stomacul gol și dacă e mai bine dimineața sau seara.',
  summary: 'O alergare ușoară, sub o oră, merge la fel de bine înainte sau după masă. Înaintea unei alergări lungi sau intense e mai bine să mănânci: o masă completă cu 3–4 ore înainte ori o gustare mică, săracă în fibre și grăsimi, cu 30–60 de minute înainte. Dimineața sau seara contează mai puțin decât regularitatea.',
  keyword: 'alergare înainte sau după masă',
  tags: ['Cremă de orez', 'hub:crema-de-orez', 'intent:dozaj-si-cand-se-ia:alergare-inainte-sau-dupa-masa'],
  imageAlt: '',
  intrebariRadar: ['Alergare înainte sau după masă: care e mai bine?', 'Alergare dimineața sau seara: când e mai bine?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['crampe', 'energie', 'sursă de', 'refacere', 'febr', 'accelereaz', 'cel mai bun', 'fără gluten', 'kilograme', 'gras în plus', 'somn'], ['reface', 'energie', 'cramp', 'greutate']);
