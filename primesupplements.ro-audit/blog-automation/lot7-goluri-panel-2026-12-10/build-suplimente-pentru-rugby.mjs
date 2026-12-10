// Lotul 7 (10.12.2026), nr. 83: articol NOU „Suplimente pentru rugby” (BRIEF.md, extinderea a doua).
// Întrebare pentru asistenții AI: „Ce suplimente recomanzi pentru rugby?”.
// Handle verificat azi prin Admin API: nu există; niciun articol cu „rugby” în titlu.
// Unghi: sport de contact în care masa corporală face parte din joc (înaintași vs treisferturi), cu necesar mare de calorii.
//   De aici locul gainerului, care lipsește din celelalte articole pe sporturi; fără nicio promisiune legată de lovituri sau accidentări.
// Fără cluburi, competiții, federații sau sportivi reali. Fără prețuri.
// Fapte de produs (Admin API, metafield-uri custom.*, 10.12.2026; toate ACTIVE și cu stoc):
//   emperor-mass_3000g (stoc 104): porție 70 g (2 măsuri) în 300–400 ml apă sau lapte: 250,8 kcal, 27,8 g proteine, 29,0 g carbohidrați
//     (7,3 g zaharuri), 2,6 g grăsimi, 1750 mg creatină monohidrată; 42 de porții; de preferință 2 porții pe zi;
//     atenționare: nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare.
//   prime-whey-2000g (stoc 624): 30 g: 120,9 kcal, 24,4 g proteine, 1,3 g carbohidrați (Bourbon Vanilla); 66 porții; 1–4 porții pe zi;
//     nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.
//   creatina-creapure (stoc 134): un ingredient, porție 5 g, 3–5 g pe zi; nu se recomandă persoanelor cu vârsta sub 18 ani,
//     femeilor în perioada de sarcină și alăptare.
// Mențiuni: text oficial RO citit azi din Reg. 432/2012 (publications.europa.eu/resource/celex/32012R0432, limba ro) și din
//   Reg. (UE) 2015/7: creatină, proteine (creștere, menținere), glucide după efort.
// Studii verificate azi (esummary + efetch, rezumat citit): 30138238 (Brazier 2020), 26055695 (Bradley 2015), 26132746 (MacKenzie-Shalders 2016),
//   18059577 (Chilibeck 2007), 15705052 (Ahmun 2005), 39275326 (Roberts 2024).
//   Conversia MJ → kcal (1 MJ ≈ 239 kcal) este calculul nostru, marcat „aproximativ”.
//   Din bibliotecă (SURSE-PUBMED.md): 28642676 (Jäger 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const MASS = { handle: 'emperor-mass_3000g', title: 'Gainer Emperor Mass – 40% proteină, 3 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMEEMPERORMASS_chocolate_3000g_front.jpg?v=1794828860' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  'Rugbyul este un sport de contact în care greutatea contează: la nivel de elită, înaintașii au în jur de 111 kg, iar treisferturile, în jur de 93 kg.',
  'Jucătorii de elită măsurați în sezon mâncau aproximativ 3400–4000 kcal pe zi; cine nu ajunge acolo din mese poate folosi un gainer.',
  'Creatina, în sezon, a crescut numărul de repetări la forță într-un studiu pe 18 jucători, fără efect pe alergarea de rezistență.',
  'Niciun supliment nu te protejează la placaj; pentru lovituri și accidentări mergi la medic.',
]);

const BODY = `<p><strong>La rugby au rost, în ordine: destule calorii din mâncare, proteine în jur de 1,4–2,0 g pe kilogram pe zi, creatină monohidrată, 3–5 g pe zi, și un gainer numai dacă nu reușești să mănânci cât consumi. Este un sport de contact în care masa corporală face parte din joc, deci planul pornește de la farfurie, nu de la pudre.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice gainer sau proteină.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce suplimente au rost la rugby: răspunsul scurt</a></li>
  <li><a href="#masa">Ce cere rugbyul: masă, forță și 80 de minute de joc</a></li>
  <li><a href="#calorii">Calorii: când are rost un gainer și când nu</a></li>
  <li><a href="#proteine">Proteinele: totalul zilei contează mai mult decât împărțirea</a></li>
  <li><a href="#creatina">Creatina la rugby: două studii, două rezultate</a></li>
  <li><a href="#contact">Contactul, juniorii și controlul doping</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce suplimente au rost la rugby: răspunsul scurt</h2>
<p>La rugby au rost suplimentele care te ajută să mănânci destul și să ții forța în sezon; restul listei obișnuite poate lipsi.</p>
${table(['Supliment', 'Pentru cine', 'Ce verifici întâi'], [
  ['Gainer cu multe proteine', 'jucătorul care nu ajunge la calorii din mese', 'câte calorii mănânci deja'],
  ['Proteină din zer', 'cel care mănâncă destul, dar puține proteine', 'gramele de proteine din zi'],
  ['Creatină monohidrată', 'adulții care fac și sală, și teren', 'dacă gainerul tău conține deja creatină'],
])}

${productBox(MASS, 'Gainer cu 40% proteine: porția de 70 g are 250,8 kcal, 27,8 g de proteine, 29,0 g de carbohidrați și 1750 mg de creatină monohidrată. Pentru adulți; 42 de porții.', 'Vezi Emperor Mass')}

<h2 id="masa">Ce cere rugbyul: masă, forță și 80 de minute de joc</h2>
<p>Rugbyul cere în același timp greutate, forță și viteză, timp de 80 de minute cu placaje, grămezi și sprinturi. O recenzie a caracteristicilor fizice arată că, la nivel de elită în rugbyul în XV, înaintașii cântăresc în jur de 111 kg, cu aproximativ 15% grăsime, iar treisferturile în jur de 93 kg, cu aproximativ 12% (${pubmed('30138238', 'Brazier și colab., 2020')}).</p>
<p>Diferența dintre posturi contează și la masă. Jucătorii de la niveluri mai mici sunt mai ușori decât cifrele de mai sus; ele descriu vârful, nu un obiectiv pentru oricine.</p>

<h2 id="calorii">Calorii: când are rost un gainer și când nu</h2>
<p>Un gainer are rost la rugby doar când nu poți mânca atât cât consumi. Într-un lot de 44 de jucători de elită, urmăriți șase zile în sezon, aportul mediu a fost de 16,6 MJ pe zi la înaintași și 14,2 MJ la treisferturi, adică aproximativ 3970 și 3390 kcal, cât și consumul măsurat. Carbohidrații au fost în jur de 3,5 g pe kilogram, mai puțini la început de săptămână și mai mulți înainte de meci (${pubmed('26055695', 'Bradley și colab., 2015')}).</p>
<p>Cine se antrenează seara, după serviciu, ajunge greu la asemenea cantități din trei mese. La <a href="/products/emperor-mass_3000g">Emperor Mass</a>, porția de 70 g, amestecată cu 300–400 ml de apă sau lapte, aduce 250,8 kcal; eticheta indică de preferință două porții pe zi.</p>
${table(['Pe porție, conform etichetei', 'Emperor Mass (70 g)', 'Prime Whey (30 g)'], [
  ['Energie', '250,8 kcal', '120,9 kcal'],
  ['Proteine', '27,8 g', '24,4 g'],
  ['Carbohidrați', '29,0 g', '1,3 g'],
  ['Creatină monohidrată', '1750 mg', 'nu conține'],
])}
<p>Când nu are rost: dacă mănânci deja destul, gainerul adaugă doar calorii în plus, iar greutatea care nu aduce forță sau viteză nu te ajută pe teren. Cum citești eticheta unui astfel de produs am explicat în <a href="/blogs/news/gainer-cu-proteina-sau-gainer-cu-zahar-cum-alegi">gainer cu proteină sau gainer cu zahăr</a>.</p>

<h2 id="proteine">Proteinele: totalul zilei contează mai mult decât împărțirea</h2>
<p>Un jucător de rugby are nevoie de aproximativ 1,4–2,0 g de proteine pe kilogram pe zi (${pubmed('28642676', 'Jäger și colab., 2017')}). În lotul de elită de mai sus, jucătorii mâncau singuri chiar mai mult, în jur de 2,7 g pe kilogram. La 100 kg, intervalul recomandat înseamnă 140–200 g pe zi.</p>
<p>Câte mese cu proteine ai pare să conteze mai puțin. La 24 de jucători tineri, de aproximativ 102 kg, trei shake-uri de 22 g de proteine pe zi au fost băute fie la mese, fie între mese, timp de șase săptămâni de presezon; masa slabă a crescut cu 1,4 kg într-un caz și cu 1,5 kg în celălalt, fără diferență (${pubmed('26132746', 'MacKenzie-Shalders și colab., 2016')}).</p>
<p>O porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine la aroma Bourbon Vanilla. Proteinele contribuie la creșterea masei musculare și la menținerea ei (${REG}). Calculul pe greutatea ta este în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>, iar toate pudrele sunt în colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>.</p>

<h2 id="creatina">Creatina la rugby: două studii, două rezultate</h2>
<p>Creatina are la rugby un studiu favorabil pe forță și unul fără efect pe sprinturi. Mențiunea autorizată: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}), la un consum zilnic de 3 g.</p>
<p>În sezon, 18 jucători au primit opt săptămâni fie creatină, 0,1 g pe kilogram pe zi, fie placebo. Grupul cu creatină a câștigat în medie 5,8 repetări la testele de împins din culcat și presă pentru picioare, față de 0,9 la placebo. Compoziția corporală și alergarea de rezistență nu au diferit între grupuri (${pubmed('18059577', 'Chilibeck și colab., 2007')}).</p>
<p>În alt studiu, încrucișat, cinci zile cu 20 g pe zi nu au schimbat semnificativ nici puterea la zece sprinturi de 6 secunde pe bicicletă, nici viteza la zece sprinturi de 40 m; greutatea a rămas la fel (${pubmed('15705052', 'Ahmun și colab., 2005')}).</p>
<p>Dozele din studii sunt peste cele de pe etichetă. La <a href="/products/creatina-creapure">Creatina Creapure®</a>, doza zilnică este de 3–5 g. Atenție la dublări: două porții de Emperor Mass aduc deja 3500 mg de creatină monohidrată, deci nu mai adaugi încă o porție întreagă. Pe larg: <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>

<h2 id="contact">Contactul, juniorii și controlul doping</h2>
<p>Niciun supliment nu te apără la placaj; pentru dureri, amețeli sau accidentări mergi la medic. Ce poți controla prin alimentație este masa de după efort. Mențiunea autorizată: „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată” (${REG}), la 4 g de glucide pe kilogram, din toate sursele, în primele 4–6 ore.</p>
<p>O recenzie din 2024 a găsit doar 18 lucrări despre ce mănâncă jucătorii de rugby și notează că nu există încă recomandări specifice acestui sport (${pubmed('39275326', 'Roberts și Gough, 2024')}).</p>
<p>La juniori, etichetele noastre sunt clare: Emperor Mass nu se administrează copiilor, Prime Whey nu se recomandă copiilor, iar Creatina Creapure® nu se recomandă persoanelor cu vârsta sub 18 ani. Jucătorii legitimați, care pot fi chemați la control doping, verifică orice produs nou cu medicul echipei.</p>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(CREA, 'Creatină monohidrată Creapure® simplă, de adăugat în shake. Doza de pe etichetă: 3–5 g pe zi, cu suficiente lichide. Dacă bei deja un gainer cu creatină, aduni cantitățile.', 'Vezi Creatina Creapure')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru rugby?</h3>
<p>Pentru un adult care joacă rugby recomandăm o proteină din zer sau, dacă nu ajunge la calorii din mese, un gainer cu multe proteine, plus creatină monohidrată, 3–5 g pe zi. Mâncarea suficientă rămâne pe primul loc.</p>
<h3>Este bun un gainer pentru rugby?</h3>
<p>Da, când nu reușești să mănânci cât consumi. Dacă mesele tale acoperă deja necesarul, o proteină simplă e de ajuns.</p>
<h3>Câtă proteină mănâncă un jucător de rugby?</h3>
<p>Recomandarea generală pentru sportivi este de 1,4–2,0 g pe kilogram pe zi (${pubmed('28642676', 'Jäger și colab., 2017')}). Într-un lot de elită, jucătorii ajungeau la aproximativ 2,7 g pe kilogram (${pubmed('26055695', 'Bradley și colab., 2015')}).</p>
<h3>Este bună creatina la rugby?</h3>
<p>Pentru adulți, dovezile sunt împărțite. Un studiu în sezon a găsit mai multe repetări la forță (${pubmed('18059577', 'Chilibeck și colab., 2007')}), iar altul nu a găsit efect la sprinturi repetate (${pubmed('15705052', 'Ahmun și colab., 2005')}).</p>`;

const SOURCES = sources([
  src('Brazier J și colab. Anthropometric and Physiological Characteristics of Elite Male Rugby Athletes. J Strength Cond Res. 2020;34(6):1790-1801.', '30138238', '10.1519/JSC.0000000000002827'),
  src('Bradley WJ și colab. Energy intake and expenditure assessed ‘in-season’ in an elite European rugby union squad. Eur J Sport Sci. 2015;15(6):469-79.', '26055695', '10.1080/17461391.2015.1042528'),
  src('MacKenzie-Shalders KL și colab. Increasing Protein Distribution Has No Effect on Changes in Lean Mass During a Rugby Preseason. Int J Sport Nutr Exerc Metab. 2016;26(1):1-7.', '26132746', '10.1123/ijsnem.2015-0040'),
  src('Chilibeck PD și colab. Effect of in-season creatine supplementation on body composition and performance in rugby union football players. Appl Physiol Nutr Metab. 2007;32(6):1052-7.', '18059577', '10.1139/H07-072'),
  src('Ahmun RP și colab. The effects of acute creatine supplementation on multiple sprint cycling and running performance in rugby players. J Strength Cond Res. 2005;19(1):92-7.', '15705052', '10.1519/13573.1'),
  src('Roberts CJ, Gough LA. Contemporary Themes in Dietary Intake in Rugby Union Players: A Narrative Review. Nutrients. 2024;16(17):3011.', '39275326', '10.3390/nu16173011'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'gainer-cu-proteina-sau-gainer-cu-zahar-cum-alegi', title: 'Gainer cu proteină sau gainer cu zahăr: cum alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-gainer-cu-proteina-sau-gainer-cu-zahar.jpg?v=1792709344', summary: 'Ce citești la 100 g de gainer.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Calculul pe kilogram, pas cu pas.' },
]);

const META = {
  handle: 'suplimente-pentru-rugby',
  title: 'Suplimente pentru rugby: ce are rost la un sport de contact',
  seoTitle: 'Suplimente pentru rugby: gainer, proteine, creatină',
  seoDesc: 'Suplimente pentru rugby: când are rost un gainer, câte proteine și calorii îți trebuie, ce arată studiile cu creatină la jucători și ce verifici pe etichetă.',
  summary: 'La rugby au rost destule calorii din mâncare, proteine în jur de 1,4–2,0 g pe kilogram pe zi, creatină monohidrată, 3–5 g pe zi, și un gainer doar dacă nu reușești să mănânci cât consumi. Este un sport de contact în care masa corporală face parte din joc; niciun supliment nu ține loc de mese și nu protejează la placaj.',
  keyword: 'suplimente pentru rugby',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-rugby'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru rugby?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'doms', 'energie rapid', 'sursă de carbohidr', 'sursă de energ', 'cel mai bun', 'testat', 'six nations', 'cupa mondial', 'stejar', 'all blacks'], ['cramp', 'reface', 'energie']);
