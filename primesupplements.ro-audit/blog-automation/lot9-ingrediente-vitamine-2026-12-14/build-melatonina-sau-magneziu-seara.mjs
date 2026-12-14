// Lotul 9 (14.12.2026), nr. 20: melatonina-sau-magneziu-seara.
// Anti-dublare (14.12.2026): handle liber. Articole apropiate, citite azi și doar legate: magneziu-seara-somn-il-iei-doza (când iei magneziul,
//   doza, ce spune UE despre magneziu și somn), suplimente-pentru-somn-la-sportivi (cafeina din pre-workout, igiena somnului). Unghiul de aici:
//   comparația melatonină – magneziu din perspectiva mențiunilor UE (melatonina are două mențiuni autorizate legate de somn, magneziul niciuna)
//   și a calității produselor cu melatonină. Prime Supplements NU vinde melatonină (spus deschis). Regula GHID §3: articolul NU sugerează
//   somn/relaxare ca efect al magneziului; mențiunile magneziului sunt redate exact, cele de pe pagina produsului.
// Fapte de produs (curl magneziu-bisglicinat-80-caps.js, 14.12.2026): 300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat pe capsulă;
//   3 capsule pe zi (≈64,5% VNR conform paginii); 80 de capsule vegetale ≈ 26 de zile; cu sau fără alimente; bambus 5 mg, făină de orez.
//   Mențiunile de pe pagină (identice cu textul RO din Reg. 432/2012, verificat în reg432_claims_ro.txt): „Magneziul contribuie la funcționarea
//   normală a sistemului muscular”, „Magneziul contribuie la funcționarea normală a sistemului nervos”, „Magneziul contribuie la menținerea
//   sănătății psihice”. Condiția „sursă de magneziu” (≥15% VNR) e îndeplinită la doza zilnică (64,5% VNR, după pagină).
// Mențiunile melatoninei (reg432_claims_ro.txt, cuvânt cu cuvânt, cu condițiile):
//   „Melatonina contribuie la reducerea timpului necesar pentru a adormi” – produse cu 1 mg de melatonină la o porție; efectul benefic se obține
//   în condițiile unui consum de 1 mg de melatonină înainte de culcare.
//   „Melatonina contribuie la atenuarea tulburărilor de somn” – cel puțin 0,5 mg la o porție; efectul benefic se obține în condițiile consumului
//   unei doze minime de 0,5 mg administrate înainte de culcare în prima zi de călătorie și în următoarele câteva zile după sosirea la destinație.
// Studii verificate azi, 14.12.2026 (pm.mjs, rezumat citit):
//   23691095 Ferracioli-Oda 2013: 19 studii, 1.683 de persoane cu tulburări primare de somn; latența somnului −7,06 min, somn total +8,25 min
//     față de placebo; efecte „modeste”.
//   27855744 Erland și Saxena 2017: 31 de suplimente cu melatonină analizate; conținutul între −83% și +478% față de etichetă; >71% în afara
//     marjei de 10%; serotonină în 8 produse.
//   39482109 Pawar 2025 (FDA): 110 produse cu melatonină pentru copii, SUA; melatonină găsită în 108; conținut 0–667% din eticheta.
//   33865376 Mah și Pitre 2021: 3 studii randomizate, 151 de vârstnici cu insomnie; risc moderat–mare de erori, dovezi de calitate scăzută
//     spre foarte scăzută; literatura nu permite recomandări bine fundamentate.
//   35184264 Arab 2023: 9 studii, 7.582 de persoane; asociere în studiile observaționale, rezultate contradictorii în studiile randomizate;
//     autorii cer studii mai mari, de peste 12 săptămâni.
// Linkuri verificate azi cu curl (200): /products/magneziu-bisglicinat-80-caps, /collections/prime-health, magneziu-seara-somn-il-iei-doza,
//   suplimente-pentru-somn-la-sportivi, magneziu-bisglicinat-vs-citrat.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const MG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Melatonina este un hormon care semnalează organismului că e noapte; magneziul este un mineral cu roluri în mușchi și în sistemul nervos.',
  'În UE, melatonina are două mențiuni autorizate legate de somn (1 mg, respectiv 0,5 mg înainte de culcare); magneziul nu are niciuna pentru somn.',
  'Analizele de laborator au găsit în multe produse cu melatonină altă cantitate decât cea de pe etichetă.',
  'Prime Supplements nu vinde melatonină; vindem magneziu bisglicinat, cu mențiunile lui, care nu privesc somnul.',
]);

const BODY = `<p><strong>Melatonina sau magneziul seara: sunt substanțe diferite, cu roluri diferite. Melatonina este un hormon care are în UE mențiune autorizată pentru reducerea timpului necesar ca să adormi, la 1 mg înainte de culcare. Magneziul este un mineral care contribuie la funcționarea normală a mușchilor și a sistemului nervos, dar nu are nicio mențiune autorizată pentru somn.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Vindem magneziu bisglicinat și nu vindem melatonină, deci avem un interes declarat; de aceea redăm exact ce permite legislația pentru fiecare. Verificat pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-sunt">Ce sunt melatonina și magneziul</a></li>
  <li><a href="#ce-spune-ue">Ce spune UE: mențiunile pentru fiecare</a></li>
  <li><a href="#melatonina">Ce au măsurat studiile despre melatonină?</a></li>
  <li><a href="#magneziu">Ajută magneziul la somn?</a></li>
  <li><a href="#cum-alegi">Cum alegi și când întrebi medicul</a></li>
  <li><a href="#cum-folosesti">Cum folosești magneziul bisglicinat</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-sunt">Ce sunt melatonina și magneziul</h2>
<p>Melatonina este un hormon produs de organism în principal seara și noaptea, care face parte din ceasul intern al zilei și al nopții. Magneziul este un mineral pe care îl iei din alimente, cum sunt nucile, semințele, legumele cu frunze verzi și cerealele integrale, și care participă la sute de reacții din corp.</p>
<p>Ca suplimente, cele două nu se înlocuiesc una pe alta. Melatonina se ia în doze mici, de ordinul miligramelor, iar magneziul în zeci sau sute de miligrame pe zi. Ce poți scrie legal despre ele este și el diferit, ca în tabelul de mai jos.</p>
${table(['Criteriu', 'Melatonină', 'Magneziu'], [
  ['Ce este', 'hormon', 'mineral'],
  ['Mențiuni autorizate legate de somn', 'două: adormire (1 mg) și călătorii (0,5 mg)', 'niciuna'],
  ['Alte mențiuni autorizate', '–', 'mușchi, sistem nervos, sănătate psihică, oboseală, oase și altele'],
  ['Doză din mențiune sau de pe etichetă', '0,5–1 mg înainte de culcare', '3 capsule pe zi la Magneziu bisglicinat'],
  ['La Prime Supplements', 'nu vindem', 'Magneziu bisglicinat, 80 de capsule'],
])}

${productBox(MG, 'Fiecare capsulă are 300 mg de magneziu bisglicinat (21,52% VNR) și 100 mg de magneziu malat. Doza de pe etichetă: 3 capsule pe zi, cu sau fără alimente; flaconul ajunge pentru aproximativ 26 de zile.', 'Vezi magneziul bisglicinat')}

<h2 id="ce-spune-ue">Ce spune UE: mențiunile pentru fiecare</h2>
<p>Lista oficială a mențiunilor de sănătate permise în UE are două mențiuni pentru melatonină, ambele legate de somn, și mai multe pentru magneziu, niciuna despre somn. Textele de mai jos sunt cele din versiunea în limba română a ${REG}, cuvânt cu cuvânt.</p>
<ul>
  <li><strong>Melatonină, 1 mg:</strong> „Melatonina contribuie la reducerea timpului necesar pentru a adormi”; efectul benefic se obține în condițiile unui consum de 1 mg de melatonină înainte de culcare.</li>
  <li><strong>Melatonină, 0,5 mg:</strong> „Melatonina contribuie la atenuarea tulburărilor de somn”, cu condiția unei doze minime de 0,5 mg înainte de culcare în prima zi de călătorie și în următoarele câteva zile după sosirea la destinație.</li>
  <li><strong>Magneziu:</strong> „Magneziul contribuie la funcționarea normală a sistemului muscular”, „Magneziul contribuie la funcționarea normală a sistemului nervos”, „Magneziul contribuie la menținerea sănătății psihice”, la produsele care sunt cel puțin o sursă de magneziu.</li>
</ul>

<h2 id="melatonina">Ce au măsurat studiile despre melatonină?</h2>
<p>Studiile despre melatonină arată efecte reale, dar mici, și o problemă de calitate a produselor. O meta-analiză a 19 studii, cu 1.683 de persoane cu tulburări primare de somn, a găsit că melatonina a scurtat timpul până la adormire cu circa 7 minute și a crescut somnul total cu circa 8 minute față de placebo (${pubmed('23691095', 'Ferracioli-Oda și colab., 2013')}).</p>
<p>Autorii meta-analizei au numit efectele „modeste” (${pubmed('23691095', 'Ferracioli-Oda și colab., 2013')}). Datele vin de la oameni cu tulburări de somn diagnosticate, nu pe sportivi sănătoși, deci nu știm cât de bine se aplică unui om care doar se culcă târziu după sală.</p>
<p>A doua problemă este eticheta. O analiză a 31 de suplimente cu melatonină a găsit cantități între −83% și +478% față de cea declarată, iar 8 produse conțineau și serotonină (${pubmed('27855744', 'Erland și Saxena, 2017')}). Un studiu al autorității americane FDA, pe 110 produse pentru copii, a găsit conținut între 0% și 667% din etichetă (${pubmed('39482109', 'Pawar și colab., 2025')}). Ambele analize sunt făcute pe produse din America de Nord, nu din România.</p>

<h2 id="magneziu">Ajută magneziul la somn?</h2>
<p>Magneziul nu are mențiune autorizată pentru somn în UE, iar rezultatele de până acum nu dau un răspuns clar (${pubmed('35184264', 'Arab și colab., 2023')}). Nu îți promitem efecte asupra somnului de la Magneziu bisglicinat și nu îl prezentăm ca supliment pentru somn; îl iei pentru aportul de magneziu, cu mențiunile lui.</p>
<ul>
  <li>O meta-analiză a găsit doar 3 studii randomizate, cu 151 de vârstnici cu insomnie, toate cu risc moderat sau mare de erori și dovezi de calitate scăzută spre foarte scăzută; autorii spun că literatura nu permite recomandări bine fundamentate (${pubmed('33865376', 'Mah și Pitre, 2021')}).</li>
  <li>O recenzie sistematică a 9 studii, cu 7.582 de persoane, a găsit o asociere în studiile observaționale și rezultate contradictorii în cele randomizate (${pubmed('35184264', 'Arab și colab., 2023')}).</li>
</ul>
<p>Pe scurt, limitele dovezilor sunt mari. Ce spun UE și cercetările despre magneziu și somn (${pubmed('33865376', 'Mah și Pitre, 2021')}), plus ora la care îl poți lua, sunt detaliate în articolul <a href="/blogs/news/magneziu-seara-somn-il-iei-doza">magneziu seara sau dimineața</a>.</p>

<h2 id="cum-alegi">Cum alegi și când întrebi medicul</h2>
<p>Alegi după ce problemă ai, nu după ce e la modă. Dacă adormi greu de mai multe săptămâni, cauza o caută medicul; dacă vrei magneziu pentru aportul zilnic, îl iei la doza de pe etichetă, la ora care ți se potrivește, fără să aștepți de la el un efect asupra somnului.</p>
<ul>
  <li><strong>Te gândești la melatonină:</strong> discută întâi cu medicul sau farmacistul, mai ales dacă iei medicamente, ești însărcinată, alăptezi sau e vorba de un copil.</li>
  <li><strong>Te antrenezi seara:</strong> verifică întâi cafeina din pre-workout și ora la care îl iei; detaliile sunt în articolul <a href="/blogs/news/suplimente-pentru-somn-la-sportivi">suplimente pentru somn la sportivi</a>.</li>
  <li><strong>Vrei magneziu:</strong> alegi forma și doza zilnică după etichetă; diferențele dintre forme sunt în <a href="/blogs/news/magneziu-bisglicinat-vs-citrat">magneziu bisglicinat sau citrat</a>.</li>
</ul>

<h2 id="cum-folosesti">Cum folosești magneziul bisglicinat</h2>
<p>Magneziul bisglicinat de la Prime Supplements se ia câte 3 capsule pe zi, cu sau fără alimente, fără să depășești această doză. Poți lua capsulele dimineața, la prânz sau seara; momentul nu schimbă mențiunile, care se referă la aportul zilnic de magneziu.</p>
<ul>
  <li>O capsulă are 300 mg de magneziu bisglicinat și 100 mg de magneziu malat; eticheta declară 21,52% VNR pe capsulă.</li>
  <li>La 3 capsule pe zi, un flacon de 80 de capsule ajunge pentru aproximativ 26 de zile.</li>
  <li>Capsula este vegetală; agentul de încărcare este făina de orez.</li>
</ul>
<p>Produsul este pe pagina <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat 300 mg</a>, iar restul gamei Prime Health, în colecția <a href="/collections/prime-health">Prime Health</a>.</p>

${productBox(MG, 'Magneziul contribuie la funcționarea normală a sistemului muscular și a sistemului nervos și la menținerea sănătății psihice, la doza zilnică de 3 capsule. Fără mențiuni pentru somn.', 'Comandă magneziul bisglicinat')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Melatonină sau magneziu seara?</h3>
<p>Depinde ce cauți. Melatonina are în UE mențiune pentru reducerea timpului necesar ca să adormi, la 1 mg înainte de culcare; magneziul nu are nicio mențiune pentru somn. Prime Supplements nu vinde melatonină.</p>
<h3>Se pot lua melatonina și magneziul împreună?</h3>
<p>Există produse care le combină, dar întrebarea despre combinația potrivită pentru tine o pui medicului sau farmacistului, mai ales dacă iei medicamente. Noi nu vindem melatonină.</p>
<h3>Câtă melatonină se ia?</h3>
<p>Mențiunile autorizate în UE folosesc 1 mg înainte de culcare, pentru adormire, și minimum 0,5 mg în zilele de călătorie. Ce doză ți se potrivește stabilești cu medicul.</p>
<h3>Magneziul bisglicinat te ajută să dormi?</h3>
<p>Nu există mențiune autorizată pentru asta, iar dovezile sunt slabe și contradictorii. Mențiunile lui privesc mușchii, sistemul nervos și sănătatea psihică.</p>`;

const SOURCES = sources([
  src('Ferracioli-Oda E și colab. Meta-analysis: melatonin for the treatment of primary sleep disorders. PLoS One. 2013;8(5):e63773.', '23691095', '10.1371/journal.pone.0063773'),
  src('Erland LA, Saxena PK. Melatonin Natural Health Products and Supplements: Presence of Serotonin and Significant Variability of Melatonin Content. J Clin Sleep Med. 2017;13(2):275-281.', '27855744', '10.5664/jcsm.6462'),
  src('Pawar RS și colab. A Survey of Melatonin in Dietary Supplement Products Sold in the United States. Drug Test Anal. 2025;17(8):1176-1185.', '39482109', '10.1002/dta.3823'),
  src('Mah J, Pitre T. Oral magnesium supplementation for insomnia in older adults: a Systematic Review & Meta-Analysis. BMC Complement Med Ther. 2021;21(1):125.', '33865376', '10.1186/s12906-021-03297-z'),
  src('Arab A și colab. The Role of Magnesium in Sleep Health: a Systematic Review of Available Literature. Biol Trace Elem Res. 2023;201(1):121-128.', '35184264', '10.1007/s12011-022-03162-1'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'magneziu-seara-somn-il-iei-doza', title: 'Magneziu seara sau dimineața? Când se ia și ce doză', img: 'https://primesupplements.ro/cdn/shop/articles/blog-magneziu-seara-somn-il-iei-doza.jpg?v=1792059753', summary: 'Când se ia magneziul, ce doză urmezi de pe etichetă și ce spune UE despre magneziu și somn.' },
  { handle: 'suplimente-pentru-somn-la-sportivi', title: 'Suplimente pentru somn la sportivi: ce spune eticheta', img: 'https://primesupplements.ro/cdn/shop/articles/blog-lot7-suplimente-pentru-somn-la-sportivi.jpg?v=1796918367', summary: 'Ce mențiuni există în UE, câtă cafeină are un pre-workout și la ce oră îl iei.' },
]);

const META = {
  handle: 'melatonina-sau-magneziu-seara',
  title: 'Melatonină sau magneziu seara: ce spun mențiunile UE',
  seoTitle: 'Melatonină sau magneziu seara: ce spune UE',
  seoDesc: 'Melatonină sau magneziu seara: melatonina are mențiuni UE la 1 mg și 0,5 mg, magneziul niciuna pentru somn. Ce au măsurat studiile și cum alegi.',
  summary: 'Melatonina este un hormon cu două mențiuni autorizate în UE legate de somn, la 1 mg și la 0,5 mg înainte de culcare. Magneziul este un mineral care contribuie la funcționarea normală a mușchilor și a sistemului nervos, dar nu are mențiune autorizată pentru somn.',
  keyword: 'melatonina sau magneziu',
  tags: ['Sănătate', 'hub:prime-health', 'intent:comparatie:melatonina-vs-magneziu'],
  imageAlt: 'Flacon de magneziu bisglicinat lângă un pahar cu apă pe o masă de bucătărie, în lumină de după-amiază',
  intrebariRadar: ['melatonină sau magneziu seara?', 'Se pot lua melatonina și magneziul împreună?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'relaxa', 'somn mai bun de la magneziu'], ['garantat', 'cel mai bun', 'relaxa']);
