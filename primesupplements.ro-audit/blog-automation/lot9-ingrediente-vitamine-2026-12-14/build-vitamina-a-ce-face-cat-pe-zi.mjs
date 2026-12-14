// Lotul 9 (14.12.2026), nr. 16: vitamina-a-ce-face-cat-pe-zi.
// Anti-dublare (14.12.2026): handle liber în publicate.txt și programate.txt; niciun articol despre vitamina A. Legate, nu repetate:
//   vitamina-c-fierul-iei-impreuna (absorbția fierului), multivitamine-plicuri-alegi-formula-zilnica.
// Fapte de produs (curl https://primesupplements.ro/products/daily-vitamin-formula.js, 14.12.2026): vitamina A 400 µg pe plic (50% VNR),
//   declarată ca „vitamina A (beta-caroten)” în tableta 3; cantitatea de beta-caroten în mg NU este declarată; un plic pe zi, în timpul
//   mesei, de preferință dimineața; nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare. Pagina NU are o atenționare
//   pentru fumători (vezi raportul).
// VNR vitamina A 800 µg (Reg. 1169/2011, anexa XIII; confirmat de 400 µg = 50% pe etichetă).
// Mențiuni (reg432_claims_ro.txt, cuvânt cu cuvânt; DVF = 50% VNR): „Vitamina A contribuie la metabolismul normal al fierului”,
//   „… la menținerea sănătății membranelor mucoase”, „… la menținerea sănătății pielii”, „… la menținerea vederii normale”,
//   „… la funcționarea normală a sistemului imunitar”, „… la procesul de diferențiere celulară”.
// PMID-uri verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   38846679 (EFSA 2024, UL vitamina A preformată și beta-caroten: 3000 µg RE/zi la adulți, inclusiv femei la vârstă fertilă, sarcină,
//     alăptare; efect critic = teratogenitatea; femeile care plănuiesc o sarcină sau sunt însărcinate: fără produse din ficat; pentru
//     beta-carotenul din suplimente nu s-a putut stabili UL (risc de cancer pulmonar); fumătorii să evite suplimentele cu beta-caroten;
//     beta-carotenul din dietă nu e asociat cu efecte adverse),
//   7477116 (Rothman 1995: 22.748 de femei însărcinate; peste 10.000 UI/zi vitamina A preformată din suplimente → prevalență de 4,8 ori mai
//     mare a malformațiilor din creasta neurală craniană; prag aparent ~10.000 UI/zi; estimat 1 copil din 57),
//   23053560 (Haskell 2012: absorbția beta-carotenului din plante 5–65%; raport de echivalență beta-caroten:vitamina A între 3,8:1 și 28:1),
//   8127329 (ATBC 1994: 29.133 de fumători bărbați, 50–69 de ani, 20 mg beta-caroten/zi, 5–8 ani: incidența cancerului pulmonar +18%,
//     mortalitatea totală +8%).
// Linkuri verificate azi cu curl (200): /products/daily-vitamin-formula, /collections/vitamine-si-minerale,
//   vitamina-c-fierul-iei-impreuna, multivitamine-plicuri-alegi-formula-zilnica, multivitamine-efecte-secundare.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DVF = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };
const efsa = (doi, text) => `<a href="https://doi.org/${doi}" rel="noopener">${text}</a>`;

const SHORT = shortBox([
  'Vitamina A există ca vitamina A preformată (retinol, din alimente de origine animală) și ca beta-caroten, din plante, pe care corpul îl transformă.',
  'Valoarea nutrițională de referință este de 800 µg pe zi; limita superioară EFSA pentru vitamina A preformată este de 3000 µg pe zi.',
  'În sarcină sau dacă plănuiești o sarcină, vitamina A se discută cu medicul: dozele mari de retinol sunt riscante pentru făt.',
  'Fumătorii ar trebui să evite suplimentele cu beta-caroten, conform EFSA; Daily Vitamin Formula are vitamina A din beta-caroten.',
]);

const BODY = `<p><strong>Vitamina A este o vitamină liposolubilă care contribuie la menținerea vederii normale, a pielii și a membranelor mucoase și la funcționarea normală a sistemului imunitar. Valoarea de referință pentru adulți este de 800 µg pe zi, iar limita superioară EFSA pentru retinol este de 3000 µg pe zi. În sarcină, întreabă medicul.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplul din articol este Daily Vitamin Formula, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Cifrele au fost verificate pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este vitamina A: retinol și beta-caroten</a></li>
  <li><a href="#ce-face">Ce face vitamina A: mențiunile autorizate</a></li>
  <li><a href="#cat-pe-zi">Câtă vitamina A pe zi și care este limita</a></li>
  <li><a href="#sarcina">De ce vitamina A în sarcină se discută cu medicul</a></li>
  <li><a href="#fumatori">Cine nu ar trebui să ia beta-caroten</a></li>
  <li><a href="#cum-o-iei">Cum iei vitamina A dintr-o multivitamină</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este vitamina A: retinol și beta-caroten</h2>
<p>Vitamina A ajunge în corp în două forme. Vitamina A preformată, adică retinolul și esterii lui, vine din alimente de origine animală, mai ales din ficat, lapte și ouă. Beta-carotenul vine din legume și fructe colorate și este transformat de organism în vitamina A, după nevoie.</p>
<p>Transformarea variază mult de la un om la altul. O recenzie a studiilor pe oameni a găsit că absorbția beta-carotenului din plante merge de la 5% la 65%, iar echivalența cu vitamina A variază între 3,8:1 și 28:1, după aliment, grăsimea din masă și persoană (${pubmed('23053560', 'Haskell, 2012')}). În Daily Vitamin Formula, vitamina A este declarată din beta-caroten.</p>

<h2 id="ce-face">Ce face vitamina A: mențiunile autorizate</h2>
<p>Vitamina A are șase mențiuni de sănătate autorizate în Uniunea Europeană, care se pot folosi când produsul aduce cel puțin 15% din VNR pe doza zilnică. Un plic Daily Vitamin Formula are 400 µg, adică 50% din VNR. Textul oficial, din ${REG}, este:</p>
<ul>
  <li>Vitamina A contribuie la metabolismul normal al fierului.</li>
  <li>Vitamina A contribuie la menținerea sănătății membranelor mucoase.</li>
  <li>Vitamina A contribuie la menținerea sănătății pielii.</li>
  <li>Vitamina A contribuie la menținerea vederii normale.</li>
  <li>Vitamina A contribuie la funcționarea normală a sistemului imunitar.</li>
  <li>Vitamina A contribuie la procesul de diferențiere celulară.</li>
</ul>
<p>Legătura cu fierul o regăsești și la vitamina C, explicată în <a href="/blogs/news/vitamina-c-fierul-iei-impreuna">fierul se ia cu vitamina C?</a></p>

${productBox(DVF, 'Un plic pe zi (5 tablete și o capsulă), la masă, de preferință dimineața. Conține 400 µg de vitamina A din beta-caroten (50% VNR). Nu se recomandă copiilor și femeilor în sarcină sau alăptare.', 'Vezi Daily Vitamin Formula')}

<h2 id="cat-pe-zi">Câtă vitamina A pe zi și care este limita</h2>
<p>Reperul de pe etichete este valoarea nutrițională de referință de 800 µg de vitamina A pe zi, din ${REG1169}. Limita superioară EFSA pentru vitamina A preformată este de 3000 µg echivalenți retinol pe zi la adulți, inclusiv femei la vârstă fertilă, în sarcină și în alăptare (${efsa('10.2903/j.efsa.2024.8814', 'EFSA, 2024')}).</p>
<p>Pentru beta-carotenul din suplimente, EFSA nu a putut stabili o limită, iar beta-carotenul din mâncarea obișnuită nu a fost asociat cu efecte adverse. Avizul spune că europenii nu depășesc limita pentru retinol dacă mănâncă ficat sau produse din ficat cel mult o dată pe lună.</p>
${table(['Ce compari', 'Vitamina A pe zi', 'Sursa'], [
  ['Valoarea nutrițională de referință (adulți)', '800 µg', 'Reg. (UE) 1169/2011'],
  ['Un plic Daily Vitamin Formula', '400 µg, din beta-caroten (50% VNR)', 'eticheta produsului'],
  ['Limita superioară pentru vitamina A preformată, adulți', '3000 µg echivalenți retinol', 'EFSA, 2024'],
  ['Limita superioară pentru beta-carotenul din suplimente', 'nu s-a putut stabili', 'EFSA, 2024'],
  ['Pragul aparent din studiul pe gravide', 'circa 10.000 UI vitamina A preformată din suplimente', 'Rothman și colab., 1995'],
])}

<h2 id="sarcina">De ce vitamina A în sarcină se discută cu medicul</h2>
<p>Dacă ești însărcinată sau plănuiești o sarcină, orice supliment cu vitamina A îl alegi împreună cu medicul. EFSA a pornit chiar de la riscul pentru făt când a stabilit limita de 3000 µg și recomandă ca femeile care plănuiesc o sarcină sau sunt însărcinate să nu mănânce produse din ficat (${efsa('10.2903/j.efsa.2024.8814', 'EFSA, 2024')}).</p>
<p>Un studiu pe 22.748 de femei însărcinate a găsit, la cele care luau peste 10.000 UI de vitamina A preformată pe zi din suplimente, o frecvență de 4,8 ori mai mare a unor malformații, față de cele cu cel mult 5000 UI (${pubmed('7477116', 'Rothman și colab., 1995')}). Studiul este observațional, cu limitele lui, dar direcția lui a fost confirmată de avizul EFSA.</p>
<p>Daily Vitamin Formula nu se recomandă în sarcină și alăptare, conform etichetei. Vitaminele pentru sarcină le recomandă medicul.</p>

<h2 id="fumatori">Cine nu ar trebui să ia beta-caroten</h2>
<p>Fumătorii ar trebui să evite suplimentele care conțin beta-caroten, spune avizul EFSA din 2024, iar beta-carotenul din suplimente ar trebui folosit doar pentru acoperirea necesarului de vitamina A. Daily Vitamin Formula are vitamina A din beta-caroten, deci dacă fumezi, nu este alegerea potrivită.</p>
<p>Recomandarea vine din studii mari pe fumători. În studiul finlandez ATBC, 29.133 de bărbați fumători de 50–69 de ani au primit 20 mg de beta-caroten pe zi, timp de 5–8 ani; cancerul pulmonar a fost cu 18% mai frecvent decât la cei fără beta-caroten (${pubmed('8127329', 'ATBC Study Group, 1994')}). Doza a fost mult peste ce aduce o multivitamină obișnuită, dar EFSA nu a putut stabili o doză sigură pentru fumători.</p>
<ul>
  <li><strong>Fumătorii și foștii fumători recenți:</strong> întreabă medicul înainte de orice supliment cu beta-caroten.</li>
  <li><strong>Cei care iau medicamente pe bază de retinoizi</strong> sau au o afecțiune hepatică: discută cu medicul.</li>
  <li><strong>Copiii:</strong> plicul este pentru adulți; limitele EFSA la copii sunt mai mici.</li>
</ul>

<h2 id="cum-o-iei">Cum iei vitamina A dintr-o multivitamină</h2>
<p>Vitamina A se ia cu o masă care are și puțină grăsime, pentru că este liposolubilă. Eticheta Daily Vitamin Formula cere un plic pe zi, în timpul mesei, de preferință dimineața, iar plicul conține toată doza zilnică.</p>
<p>Dacă mai iei un supliment cu vitamina A, adună cifrele de pe etichete. Cum citești tabelul unei multivitamine afli în <a href="/blogs/news/multivitamine-plicuri-alegi-formula-zilnica">multivitamine în plicuri: cum alegi formula zilnică</a>, iar reacțiile normale și semnele de alarmă sunt în <a href="/blogs/news/multivitamine-efecte-secundare">efectele secundare ale multivitaminelor</a>. Tabelul complet este pe pagina <a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a>, iar restul gamei în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

${productBox(DVF, 'Complex de 12 vitamine și 8 minerale, cu vitamina A din beta-caroten, 400 µg pe plic. Nu este potrivit pentru fumători, conform recomandării EFSA pentru suplimentele cu beta-caroten.', 'Vezi produsul')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce face vitamina A?</h3>
<p>Mențiunile autorizate în UE spun că vitamina A contribuie la menținerea vederii normale, a pielii și a membranelor mucoase, la funcționarea normală a sistemului imunitar, la metabolismul normal al fierului și la diferențierea celulară.</p>
<h3>Câtă vitamina A pe zi?</h3>
<p>Valoarea nutrițională de referință este de 800 µg pe zi. Limita superioară EFSA pentru vitamina A preformată este de 3000 µg pe zi la adulți. Un plic Daily Vitamin Formula are 400 µg, din beta-caroten.</p>
<h3>Pot lua vitamina A în sarcină?</h3>
<p>Doar dacă ți-o recomandă medicul, care alege forma și doza. Dozele mari de vitamina A preformată sunt riscante pentru făt, iar Daily Vitamin Formula nu se recomandă în sarcină și alăptare.</p>
<h3>Beta-carotenul este același lucru cu vitamina A?</h3>
<p>Nu: beta-carotenul este un pigment din plante pe care corpul îl transformă în vitamina A, după nevoie. Fumătorii ar trebui să evite suplimentele cu beta-caroten, conform EFSA.</p>`;

const SOURCES = sources([
  src('EFSA Panel on Nutrition, Novel Foods and Food Allergens (NDA). Scientific opinion on the tolerable upper intake level for preformed vitamin A and β-carotene. EFSA J. 2024;22(6):e8814.', '38846679', '10.2903/j.efsa.2024.8814'),
  src('Rothman KJ și colab. Teratogenicity of high vitamin A intake. N Engl J Med. 1995;333(21):1369-73.', '7477116', '10.1056/NEJM199511233332101'),
  src('Haskell MJ. The challenge to reach nutritional adequacy for vitamin A: β-carotene bioavailability and conversion – evidence in humans. Am J Clin Nutr. 2012;96(5):1193S-203S.', '23053560', '10.3945/ajcn.112.034850'),
  src('Alpha-Tocopherol, Beta Carotene Cancer Prevention Study Group. The effect of vitamin E and beta carotene on the incidence of lung cancer and other cancers in male smokers. N Engl J Med. 1994;330(15):1029-35.', '8127329', '10.1056/NEJM199404143301501'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'vitamina-c-fierul-iei-impreuna', title: 'Fierul se ia cu vitamina C? Cum le combini la masă', img: 'https://primesupplements.ro/cdn/shop/articles/blog-vitamina-c-fierul-iei-impreuna-din-sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-2.jpg?v=1793275561', summary: 'Vitamina C crește absorbția fierului: ce pui în farfurie și ce scade absorbția.' },
  { handle: 'multivitamine-plicuri-alegi-formula-zilnica', title: 'Multivitamine în plicuri: cum alegi formula zilnică', img: 'https://primesupplements.ro/cdn/shop/articles/blog-multivitamine-plicuri-alegi-formula-zilnica-din-sedinta-foto-produse-prime-health-instant-oats-gantera-2.jpg?v=1793885801', summary: 'Ce verifici pe etichetă, cum citești %VNR și cum iei un plic pe zi.' },
]);

const META = {
  handle: 'vitamina-a-ce-face-cat-pe-zi',
  title: 'Vitamina A: ce face și câtă iei pe zi',
  seoTitle: 'Vitamina A: ce face și câtă iei pe zi',
  seoDesc: 'Vitamina A: ce face după mențiunile UE, cât iei pe zi (VNR 800 µg, limita EFSA 3000 µg), retinol sau beta-caroten și de ce sarcina cere sfatul medicului.',
  summary: 'Vitamina A contribuie la menținerea vederii normale, a pielii și a membranelor mucoase. Valoarea de referință este de 800 µg pe zi, iar limita superioară EFSA pentru retinol este de 3000 µg pe zi; în sarcină, întrebi medicul, iar fumătorii evită suplimentele cu beta-caroten.',
  keyword: 'vitamina A',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ce-este:vitamina-a'],
  imageAlt: 'Plic Daily Vitamin Formula pe o masă de mic dejun, lângă morcovi, spanac și un ou fiert',
  intrebariRadar: ['Ce face vitamina A?', 'Câtă vitamina A pe zi?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'previne', 'acnee', 'antirid'], ['garantat', 'cel mai bun']);
