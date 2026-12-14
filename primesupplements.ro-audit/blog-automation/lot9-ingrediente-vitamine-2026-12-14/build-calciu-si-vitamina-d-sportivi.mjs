// Lotul 9 (14.12.2026), nr. 11: calciu-si-vitamina-d-sportivi.
// Anti-dublare (14.12.2026): handle-ul nu e în publicate.txt / programate.txt. Există articole doar despre vitamina D
//   (cata-vitamina-d-zi-doze-analize-greseli, vitamina-d-iarna-scade-mentii, cand-se-ia-vitamina-d3-k2): aici unghiul e perechea
//   calciu + vitamina D la sportivi (sportivii de sală închisă, aportul de calciu, limitele), cu trimitere la ele pentru doze de D.
// Fapte de produs (curl .js, 14.12.2026):
//   daily-vitamin-formula: calciu 320 mg (40% VNR), din pudră de alge roșii Lithothamnium calcareum (capsula Ca-Mg-Zn-D3);
//     vitamina D3 5 µg (100% VNR); magneziu 30 mg (8% VNR, sub 15% → fără mențiune); un plic pe zi, la masă, de preferință dimineața;
//     nu se recomandă copiilor și în sarcină/alăptare.
//   vitamina-d3-k2: 100 µg (4000 UI) D3 + 100 µg K2 MK-7 pe capsulă, o capsulă o dată la 2 zile, la o masă cu grăsimi; eticheta:
//     nu combina cu alte suplimente cu vitamina D fără avizul medicului; anticoagulante → medic; conține soia.
// VNR (Reg. 1169/2011 anexa XIII, RO, citit azi): calciu 800 mg, vitamina D 5 µg.
// Mențiuni (Reg. 432/2012, RO, citit azi, cuvânt cu cuvânt): „Calciul este necesar pentru menținerea sănătății sistemului osos”,
//   „Calciul contribuie la funcționarea normală a sistemului muscular”, „Vitamina D contribuie la absorbția/utilizarea normală a
//   calciului și fosforului”, „Vitamina D contribuie la menținerea sănătății sistemului osos”, „Vitamina D contribuie la menținerea
//   funcției normale a sistemului muscular”. Condiții: calciu 40% VNR, D 100% VNR pe plic → îndeplinite.
// Studii / avize verificate azi, 14.12.2026 (esummary + efetch):
//   18332692 Lovell 2008: 18 gimnaste 10–17 ani; 15 sub 75 nmol/L vitamina D, 6 sub 50 nmol/L; 13 cu aport de calciu sub recomandare.
//   39770914 Rigoli 2024: 12 studii pe dansatori; fierul și calciul = principalii micronutrienți de urmărit.
//   2839537 Webb 1988: Boston 42,2° N fără previtamina D3 din noiembrie până în februarie; Edmonton 52° N din octombrie până în martie.
//   42016128 EFSA 2012, UL calciu: 2.500 mg/zi pentru adulți (dietă + suplimente), inclusiv sarcină și alăptare.
//   37560437 EFSA 2023, UL vitamina D: 100 µg/zi la adulți și adolescenți 11–17 ani; 50 µg la copii 1–10 ani.
// Linkuri verificate azi (200): /products/daily-vitamin-formula, /products/vitamina-d3-k2, /collections/vitamine-si-minerale,
//   /blogs/news/cata-vitamina-d-zi-doze-analize-greseli, /blogs/news/vitamina-d-iarna-scade-mentii, /blogs/news/cand-se-ia-vitamina-d3-k2.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DVF = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };

const SHORT = shortBox([
  'Calciul și vitamina D lucrează împreună: vitamina D contribuie la absorbția normală a calciului, iar calciul este necesar pentru menținerea sănătății sistemului osos.',
  'Sportivii de sală închisă (gimnastică, dans, sporturi de sală) și cei care mănâncă puțin au cel mai des aport mic de calciu și vitamina D scăzută.',
  'Valoarea de referință de pe etichete: 800 mg de calciu și 5 µg de vitamina D pe zi; limitele EFSA: 2.500 mg de calciu și 100 µg de vitamina D.',
  'Un plic Daily Vitamin Formula are 320 mg de calciu (40% VNR) și 5 µg de vitamina D3 (100% VNR).',
]);

const BODY = `<p><strong>Calciu și vitamina D la sportivi: calciul este mineralul de care depind oasele și contracția mușchilor, iar vitamina D contribuie la absorbția lui. Sportivii care se antrenează mult în sală, mănâncă puțin sau evită lactatele au cel mai des aport mic; analiza 25(OH)D și o discuție cu medicul arată dacă ai nevoie de supliment.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Cifrele de pe etichete și limitele EFSA au fost verificate pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-fac">Ce fac calciul și vitamina D pentru un sportiv?</a></li>
  <li><a href="#cine-are-risc">Care sportivi au cel mai des aport mic?</a></li>
  <li><a href="#cat-pe-zi">Cât calciu și câtă vitamina D pe zi</a></li>
  <li><a href="#de-unde">De unde le iei: mâncare, soare, suplimente</a></li>
  <li><a href="#produse">Calciul și vitamina D din produsele noastre</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-fac">Ce fac calciul și vitamina D pentru un sportiv?</h2>
<p>Calciul și vitamina D contează pentru un sportiv pentru că susțin împreună oasele și mușchii care preiau fiecare aterizare, sprint sau ridicare. Vitamina D ajută corpul să folosească calciul din mâncare, iar fără destul calciu nici vitamina D nu are cu ce lucra.</p>
<p>Mențiunile autorizate în UE, exact cum sunt scrise în ${REG}:</p>
<ul>
  <li>„Calciul este necesar pentru menținerea sănătății sistemului osos.”</li>
  <li>„Calciul contribuie la funcționarea normală a sistemului muscular.”</li>
  <li>„Vitamina D contribuie la absorbția/utilizarea normală a calciului și fosforului.”</li>
  <li>„Vitamina D contribuie la menținerea sănătății sistemului osos.”</li>
  <li>„Vitamina D contribuie la menținerea funcției normale a sistemului muscular.”</li>
</ul>
<p>Mențiunile descriu rolul nutrienților la un aport normal. Nu promit oase mai rezistente decât ale altora și nu înlocuiesc evaluarea medicală după o fractură sau după dureri osoase care nu trec.</p>

<h2 id="cine-are-risc">Care sportivi au cel mai des aport mic?</h2>
<p>Cel mai des au aport mic de calciu și vitamina D sportivii care se antrenează în săli închise, cei care țin diete restrictive și cei care nu consumă lactate. Riscul crește când două dintre aceste situații se adună, de exemplu la o dansatoare care mănâncă puțin și stă toată ziua în sală.</p>
<p>Într-un program de gimnastică de performanță, 15 din 18 sportive de 10–17 ani aveau vitamina D sub pragul folosit atunci pentru sănătatea oaselor, iar 13 aveau aport de calciu sub recomandarea pentru vârsta lor (${pubmed('18332692', 'Lovell, 2008')}). Este un lot mic, dar arată de ce sporturile de sală merită verificate.</p>
<p>O sinteză a 12 studii pe dansatori profesioniști și în formare a găsit aport de energie sub consum la cei în formare și a numit fierul și calciul principalii micronutrienți de urmărit (${pubmed('39770914', 'Rigoli și colab., 2024')}).</p>
<p>Iarna adaugă o problemă: la latitudinea Bostonului, 42° N, pielea nu a produs vitamina D din noiembrie până în februarie, iar la 52° N, din octombrie până în martie (${pubmed('2839537', 'Webb și colab., 1988')}). România se află între aceste latitudini. Pe larg despre sezon: <a href="/blogs/news/vitamina-d-iarna-scade-mentii">vitamina D iarna</a>.</p>

${productBox(DVF, 'Un plic pe zi, la masă, de preferință dimineața: 320 mg de calciu (40% VNR) și 5 µg de vitamina D3 (100% VNR), alături de restul vitaminelor și mineralelor. Nu se recomandă copiilor și în sarcină sau alăptare.', 'Vezi Daily Vitamin Formula')}

<h2 id="cat-pe-zi">Cât calciu și câtă vitamina D pe zi?</h2>
<p>Pe etichetele din UE, valoarea de referință pentru un adult este de 800 mg de calciu și 5 µg de vitamina D pe zi, conform ${REG1169}. Sunt repere pentru procentele de pe ambalaj; necesarul tău exact de vitamina D se stabilește după analiză, cu medicul.</p>
${table(['Nutrient', 'Valoare de referință pe etichetă (adult)', 'Limita superioară EFSA (adult)', 'Un plic Daily Vitamin Formula'], [
  ['Calciu', '800 mg', `2.500 mg pe zi, din mâncare și suplimente (${pubmed('42016128', 'EFSA, 2012')})`, '320 mg (40% VNR)'],
  ['Vitamina D', '5 µg (200 UI)', `100 µg pe zi (${pubmed('37560437', 'EFSA, 2023')})`, '5 µg (100% VNR)'],
  ['Magneziu (pentru comparație)', '375 mg', 'nu e subiectul acestui articol', '30 mg (8% VNR, fără mențiune)'],
])}
<p>EFSA a confirmat în 2012 limita superioară de 2.500 mg de calciu pe zi pentru adulți, inclusiv în sarcină și alăptare, socotind mâncarea și suplimentele împreună (${pubmed('42016128', 'EFSA, 2012')}). Pentru vitamina D, EFSA a stabilit în 2023 o limită de 100 µg pe zi la adulți și la adolescenții de 11–17 ani și de 50 µg la copiii de 1–10 ani (${pubmed('37560437', 'EFSA, 2023')}).</p>
<p>Câtă vitamina D pe zi și cum citești analiza: <a href="/blogs/news/cata-vitamina-d-zi-doze-analize-greseli">câtă vitamina D pe zi</a>.</p>

<h2 id="de-unde">De unde le iei: mâncare, soare, suplimente</h2>
<p>Calciul vine mai ales din mâncare, iar vitamina D vine mai ales din soare vara și din pește gras, ouă sau suplimente iarna. Ordinea firească este întâi farfuria, apoi analiza, apoi suplimentul, dacă e nevoie.</p>
<ul>
  <li><strong>Calciu:</strong> lactate (lapte, iaurt, brânzeturi), apoi semințe de susan, migdale, legume cu frunze verzi și alimente îmbogățite. Cine nu mănâncă lactate trebuie să fie mai atent.</li>
  <li><strong>Vitamina D:</strong> pielea expusă la soare în lunile calde, pește gras, ouă; iarna, la latitudinea noastră, soarele ajută puțin.</li>
  <li><strong>Suplimente:</strong> doar după ce știi ce lipsește. La calciu nu funcționează „mai mult e mai bine”: mâncarea și suplimentele se adună.</li>
</ul>
<p>Limitele dovezilor: studiile pe sportivi citate aici sunt mici și descriu frecvența aportului scăzut, nu efectul unui supliment anume. Ce îți trebuie ție arată analizele și jurnalul de mâncare, nu media unui lot.</p>

<h2 id="produse">Calciul și vitamina D din produsele noastre</h2>
<p>La Prime Supplements, calciul și vitamina D apar în două produse diferite, cu roluri diferite: Daily Vitamin Formula ca multivitamină zilnică și Vitamina D3 + K2 ca vitamină D separată, în doză mare. Nu le combina fără să întrebi medicul.</p>
<p><a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a> are în capsula plicului 320 mg de calciu din alge roșii Lithothamnium calcareum și 5 µg de vitamina D3; se ia un plic pe zi, la masă, de preferință dimineața.</p>
<p><a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a> are 100 µg (4000 UI) de vitamina D3 și 100 µg de vitamina K2 pe capsulă, cu o capsulă o dată la 2 zile, la o masă cu grăsimi. Eticheta ei cere să nu o combini cu alte suplimente cu vitamina D fără avizul medicului și să discuți cu medicul dacă iei anticoagulante. Când o iei: <a href="/blogs/news/cand-se-ia-vitamina-d3-k2">vitamina D3 cu K2, dimineața sau seara</a>. Restul gamei e în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

${productBox(DVF, 'Daily Vitamin Formula de la Prime Supplements: 30 de plicuri, fiecare cu 5 tablete și o capsulă; 12 vitamine și 8 minerale, între ele calciu și vitamina D3.', 'Comandă Daily Vitamin Formula')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Se iau calciul și vitamina D împreună?</h3>
<p>Da, se potrivesc, pentru că vitamina D contribuie la absorbția normală a calciului. De aceea multe multivitamine le au în aceeași porție, ca Daily Vitamin Formula, care are 320 mg de calciu și 5 µg de vitamina D3 pe plic.</p>
<h3>Câtă vitamina D pe zi pentru un sportiv?</h3>
<p>Valoarea de referință de pe etichete este 5 µg, iar limita superioară EFSA pentru adulți este 100 µg pe zi. Doza potrivită ție depinde de analiza 25(OH)D și o stabilești cu medicul.</p>
<h3>Cât calciu pe zi este prea mult?</h3>
<p>EFSA a stabilit limita superioară de 2.500 mg de calciu pe zi pentru adulți, din mâncare și suplimente la un loc. La un plic de multivitamine cu 320 mg, riscul vine doar dacă mai iei și alte suplimente de calciu.</p>
<h3>Pot lua Daily Vitamin Formula și Vitamina D3 + K2 în aceeași perioadă?</h3>
<p>Doar dacă îți spune medicul. Eticheta Vitaminei D3 + K2 cere să nu o combini cu alte suplimente cu vitamina D fără avizul medicului, iar plicul are și el 5 µg de D3.</p>`;

const SOURCES = sources([
  src('Lovell G. Vitamin D status of females in an elite gymnastics program. Clin J Sport Med. 2008;18(2):159-61.', '18332692', '10.1097/JSM.0b013e3181650eee'),
  src('Rigoli A și colab. What Do We Know About the Energy Status and Diets of Pre-Professional and Professional Dancers: A Scoping Review. Nutrients. 2024;16(24):4293.', '39770914', '10.3390/nu16244293'),
  src('Webb AR și colab. Influence of season and latitude on the cutaneous synthesis of vitamin D3. J Clin Endocrinol Metab. 1988;67(2):373-8.', '2839537', '10.1210/jcem-67-2-373'),
  src('EFSA Panel on Dietetic Products, Nutrition and Allergies (NDA). Scientific Opinion on the Tolerable Upper Intake Level of calcium. EFSA J. 2012;10(7):2814.', '42016128', '10.2903/j.efsa.2012.2814'),
  src('EFSA Panel on Nutrition, Novel Foods and Food Allergens (NDA). Scientific opinion on the tolerable upper intake level for vitamin D, including the derivation of a conversion factor for calcidiol monohydrate. EFSA J. 2023;21(8):e08145.', '37560437', '10.2903/j.efsa.2023.8145'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'cata-vitamina-d-zi-doze-analize-greseli', title: 'Câtă vitamina D pe zi? Doza recomandată în µg și UI', img: 'https://primesupplements.ro/cdn/shop/articles/blog-cata-vitamina-d-zi-doze-analize-greseli.jpg?v=1794571440', summary: 'Reperul EFSA pentru adulți, limita superioară, cum citești eticheta și când faci analiza.' },
  { handle: 'vitamina-d-iarna-scade-mentii', title: 'Vitamina D iarna: de ce scade și cum o menții', img: 'https://primesupplements.ro/cdn/shop/articles/blog-vitamina-d-iarna-scade-mentii.jpg?v=1792665296', summary: 'De ce scade producția din piele iarna și cum afli nivelul prin analiză.' },
]);

const META = {
  handle: 'calciu-si-vitamina-d-sportivi',
  title: 'Calciu și vitamina D la sportivi: cât îți trebuie pe zi',
  seoTitle: 'Calciu și vitamina D la sportivi: cât îți trebuie pe zi',
  seoDesc: 'Calciu și vitamina D la sportivi: ce fac, cine are aport mic, cât pe zi după etichetă și limitele EFSA, de unde le iei și cât are un plic de multivitamine.',
  summary: 'Calciul este necesar pentru menținerea sănătății sistemului osos, iar vitamina D contribuie la absorbția normală a calciului. Sportivii de sală, cei care mănâncă puțin sau evită lactatele au cel mai des aport mic; analizele arată dacă ai nevoie de supliment.',
  keyword: 'calciu și vitamina D',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ghid:calciu-vitamina-d-sportivi'],
  imageAlt: 'Plicuri Daily Vitamin Formula lângă un pahar cu lapte, iaurt și o sticlă de apă într-o sală de gimnastică',
  intrebariRadar: ['Se iau calciul și vitamina D împreună?', 'Calciu și vitamina D pentru sportivi'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'previne'], ['garantat', 'cel mai bun']);
