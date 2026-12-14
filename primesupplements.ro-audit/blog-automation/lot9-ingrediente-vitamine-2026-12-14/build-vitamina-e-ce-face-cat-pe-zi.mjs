// Lotul 9 (14.12.2026), nr. 15: vitamina-e-ce-face-cat-pe-zi.
// Anti-dublare (14.12.2026): handle liber în publicate.txt și programate.txt; niciun articol despre vitamina E. Legate, nu repetate:
//   vitamina-c-sportivi-doza-ce-spune-ue (vitamina C la sportivi), multivitamine-plicuri-alegi-formula-zilnica.
// Fapte de produs (curl https://primesupplements.ro/products/daily-vitamin-formula.js, 14.12.2026): vitamina E 6 mg pe plic (50% VNR),
//   sub formă de acetat de D-alfa-tocoferil (tableta 3); vitamina C 650 mg (812,5% VNR); un plic pe zi, în timpul mesei, de preferință
//   dimineața; nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare; 30 de plicuri.
// VNR vitamina E 12 mg (Reg. 1169/2011, anexa XIII; confirmat de 6 mg = 50% pe etichetă).
// Mențiune (reg432_claims_ro.txt, cuvânt cu cuvânt; DVF = 50% VNR, peste 15%): „Vitamina E contribuie la protejarea celulelor împotriva
//   stresului oxidativ” (singura mențiune pentru vitamina E în Reg. 432/2012).
// PMID-uri verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   42109809 (EFSA 2015, valori de referință vitamina E ca alfa-tocoferol: AI 13 mg/zi bărbați, 11 mg/zi femei; 13/11 mg la 10–17 ani;
//     sarcina și alăptarea, același AI ca la femei; AR/PRI nu s-au putut stabili),
//   39099617 (EFSA 2024, UL vitamina E: 300 mg/zi la adulți, inclusiv sarcină/alăptare; efectul critic = coagularea/sângerarea;
//     nu se aplică celor cu anticoagulante sau antiagregante, de ex. aspirină),
//   24492839 (Paulsen 2014, anduranță: 54 de tineri, 1000 mg C + 235 mg E pe zi, 11 săptămâni; VO2max +8% în ambele grupuri;
//     markerii mitocondriali au crescut doar la placebo),
//   25384788 (Paulsen 2014, forță: 32 de persoane antrenate, aceleași doze, 10 săptămâni; masa musculară neafectată, unele creșteri de
//     forță (flexia bicepsului) frânate; autorii: efecte negative „tentative” pe termen lung).
// Linkuri verificate azi cu curl (200): /products/daily-vitamin-formula, /collections/vitamine-si-minerale,
//   vitamina-c-sportivi-doza-ce-spune-ue, multivitamine-plicuri-alegi-formula-zilnica, multivitamine-efecte-secundare.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DVF = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };
const efsa = (doi, text) => `<a href="https://doi.org/${doi}" rel="noopener">${text}</a>`;

const SHORT = shortBox([
  'Vitamina E este o vitamină liposolubilă; singura formă esențială pentru om este alfa-tocoferolul.',
  'Mențiunea autorizată în UE: vitamina E contribuie la protejarea celulelor împotriva stresului oxidativ.',
  'EFSA a stabilit un aport adecvat de 13 mg pe zi pentru bărbați și 11 mg pe zi pentru femei; limita superioară este de 300 mg pe zi.',
  'Dozele mari de vitamina C și E, luate zilnic, au fost studiate la sportivi cu rezultate care cer prudență.',
]);

const BODY = `<p><strong>Vitamina E este o vitamină liposolubilă care contribuie la protejarea celulelor împotriva stresului oxidativ. Un adult are nevoie, după EFSA, de aproximativ 13 mg pe zi (bărbați) sau 11 mg pe zi (femei), iar limita superioară sigură este de 300 mg pe zi. În alimentație, o găsești mai ales în uleiuri vegetale, nuci și semințe.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplul din articol este Daily Vitamin Formula, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Cifrele au fost verificate pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este vitamina E</a></li>
  <li><a href="#ce-face">Ce face vitamina E: mențiunea autorizată</a></li>
  <li><a href="#cat-pe-zi">Câtă vitamina E pe zi îți trebuie</a></li>
  <li><a href="#sportivi">Ce au găsit studiile cu doze mari la sportivi</a></li>
  <li><a href="#cum-o-iei">Cum iei vitamina E dintr-o multivitamină</a></li>
  <li><a href="#cine-atentie">Cine trebuie să fie atent la vitamina E</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este vitamina E</h2>
<p>Vitamina E este numele unui grup de compuși liposolubili, tocoferolii și tocotrienolii, dintre care doar alfa-tocoferolul este recunoscut ca esențial pentru om. De aceea, valorile de referință și limitele EFSA privesc doar alfa-tocoferolul. Fiind liposolubilă, se absoarbe împreună cu grăsimile din masă.</p>
<p>Pe etichete o vei găsi sub mai multe nume. În Daily Vitamin Formula forma declarată este acetatul de D-alfa-tocoferil, o formă de alfa-tocoferol legată de acid acetic, folosită în suplimente pentru că este stabilă.</p>

<h2 id="ce-face">Ce face vitamina E: mențiunea autorizată</h2>
<p>Vitamina E are o singură mențiune de sănătate autorizată în Uniunea Europeană: „Vitamina E contribuie la protejarea celulelor împotriva stresului oxidativ”, din ${REG}. Mențiunea se poate folosi când produsul aduce cel puțin 15% din valoarea nutrițională de referință pe doza zilnică.</p>
<p>Un plic Daily Vitamin Formula are 6 mg de vitamina E, adică 50% din VNR, deci condiția este îndeplinită. Alte efecte pe care le vezi pe internet, pentru piele sau pentru inimă, nu sunt mențiuni autorizate și nu le promitem.</p>

${productBox(DVF, 'Un plic pe zi (5 tablete și o capsulă), la masă, de preferință dimineața. Conține 6 mg de vitamina E (50% VNR), sub formă de acetat de D-alfa-tocoferil, alături de alte 11 vitamine și 8 minerale.', 'Vezi Daily Vitamin Formula')}

<h2 id="cat-pe-zi">Câtă vitamina E pe zi îți trebuie</h2>
<p>Pentru adulți, EFSA a stabilit un aport adecvat de 13 mg de alfa-tocoferol pe zi pentru bărbați și 11 mg pe zi pentru femei, fără cerințe în plus în sarcină sau alăptare (${efsa('10.2903/j.efsa.2015.4149', 'EFSA, 2015')}). Pe etichete, reperul este VNR-ul de 12 mg pe zi, din ${REG1169}.</p>
<p>Limita superioară sigură este de 300 mg pe zi la adulți, din toate sursele, iar efectul critic ales de EFSA este riscul de sângerare (${efsa('10.2903/j.efsa.2024.8953', 'EFSA, 2024')}). Avizul precizează că limita nu se aplică celor care iau anticoagulante sau antiagregante, de exemplu aspirină.</p>
${table(['Ce compari', 'Vitamina E pe zi', 'Sursa'], [
  ['Aport adecvat, bărbați adulți', '13 mg alfa-tocoferol', 'EFSA, 2015'],
  ['Aport adecvat, femei adulte (și în sarcină sau alăptare)', '11 mg alfa-tocoferol', 'EFSA, 2015'],
  ['Valoarea nutrițională de referință de pe etichete', '12 mg', 'Reg. (UE) 1169/2011'],
  ['Un plic Daily Vitamin Formula', '6 mg (50% VNR)', 'eticheta produsului'],
  ['Limita superioară, adulți', '300 mg', 'EFSA, 2024'],
  ['Doza din studiile pe sportivi de mai jos', '235 mg, cu 1000 mg vitamina C', 'Paulsen și colab., 2014'],
])}
<p>Un plic acoperă jumătate din VNR; restul vine din mâncare. EFSA notează că limita superioară este depășită rar în Europa, de regulă doar de cei care iau constant suplimente cu doze mari de vitamina E.</p>

<h2 id="sportivi">Ce au găsit studiile cu doze mari la sportivi</h2>
<p>La sportivi, dozele mari de vitamina E, luate zilnic împreună cu vitamina C, nu au adus un câștig în două studii norvegiene și au frânat unele adaptări ale mușchilor (${pubmed('24492839', 'Paulsen și colab., 2014')}). De aceea nu recomandăm doze mari de antioxidanți „pentru recuperare”.</p>
<p>Un studiu dublu-orb pe 54 de tineri a dat 1000 mg de vitamina C și 235 mg de vitamina E pe zi, timp de 11 săptămâni de alergare. VO2max a crescut cu 8% în ambele grupuri, dar markerii mitocondriali din mușchi au crescut doar la placebo (${pubmed('24492839', 'Paulsen și colab., 2014')}).</p>
<p>Același grup de cercetători a repetat dozele la 32 de persoane care făceau antrenament de forță de 4 ori pe săptămână, 10 săptămâni. Masa musculară a crescut la fel, dar unele creșteri de forță au fost frânate, iar autorii vorbesc de efecte negative posibile pe termen lung (${pubmed('25384788', 'Paulsen și colab., 2014')}).</p>
<p>Limitele lor sunt clare: loturi mici, doze de aproape 40 de ori mai mari decât un plic de multivitamine și combinația C plus E, nu vitamina E singură. Despre vitamina C la sportivi găsești detalii în <a href="/blogs/news/vitamina-c-sportivi-doza-ce-spune-ue">vitamina C pentru sportivi: doză și mențiune UE</a>.</p>

<h2 id="cum-o-iei">Cum iei vitamina E dintr-o multivitamină</h2>
<p>Vitamina E se ia cu o masă care are și puțină grăsime, pentru că este liposolubilă. Eticheta Daily Vitamin Formula cere exact asta: un plic pe zi, în timpul mesei, de preferință dimineața.</p>
<ul>
  <li><strong>O dată pe zi:</strong> plicul conține doza zilnică întreagă, nu o împarți.</li>
  <li><strong>Cu mâncare:</strong> un mic dejun cu ouă, iaurt sau nuci este suficient.</li>
  <li><strong>Fără dublări:</strong> dacă mai iei un supliment cu vitamina E, adună miligramele de pe etichete.</li>
</ul>
<p>Cum citești restul etichetei unei multivitamine afli în <a href="/blogs/news/multivitamine-plicuri-alegi-formula-zilnica">multivitamine în plicuri: cum alegi formula zilnică</a>. Pagina produsului <a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a> are tabelul complet, iar vitaminele luate separat sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

<h2 id="cine-atentie">Cine trebuie să fie atent la vitamina E</h2>
<p>Atenția privește în primul rând persoanele care iau anticoagulante sau antiagregante. Pentru ele, EFSA spune că limita de 300 mg nu se aplică, deci orice supliment cu vitamina E se discută cu medicul.</p>
<ul>
  <li><strong>Cei cu tratament medicamentos sau cu o afecțiune:</strong> întreabă medicul înainte de orice supliment.</li>
  <li><strong>Femeile însărcinate sau care alăptează:</strong> Daily Vitamin Formula nu se recomandă în această perioadă, conform etichetei.</li>
  <li><strong>Copiii:</strong> plicul este pentru adulți; limitele EFSA la copii sunt mai mici decât la adulți.</li>
</ul>
<p>Dacă ai reacții după o multivitamină, citește <a href="/blogs/news/multivitamine-efecte-secundare">efectele secundare ale multivitaminelor</a>.</p>

${productBox(DVF, 'Complex de 12 vitamine și 8 minerale, cu 6 mg de vitamina E pe plic. Tubul de 219,7 g are 30 de plicuri, adică doza pentru 30 de zile.', 'Vezi produsul')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce face vitamina E?</h3>
<p>Mențiunea autorizată în UE spune că vitamina E contribuie la protejarea celulelor împotriva stresului oxidativ. Alte efecte promise pe internet nu sunt mențiuni autorizate.</p>
<h3>Câtă vitamina E pe zi?</h3>
<p>EFSA recomandă un aport adecvat de 13 mg pe zi pentru bărbați și 11 mg pe zi pentru femei. Limita superioară pentru adulți este de 300 mg pe zi, din toate sursele.</p>
<h3>Când se ia vitamina E, dimineața sau seara?</h3>
<p>Ora contează mai puțin decât masa: vitamina E se ia cu mâncare. Eticheta Daily Vitamin Formula cere un plic pe zi, în timpul mesei, de preferință dimineața.</p>
<h3>Vitamina E și vitamina C se pot lua împreună?</h3>
<p>Da, în dozele dintr-o multivitamină. Dozele foarte mari, 1000 mg de C și 235 mg de E pe zi, au frânat unele adaptări la antrenament într-un studiu pe 54 de tineri (${pubmed('24492839', 'Paulsen și colab., 2014')}), așa că nu le recomandăm.</p>`;

const SOURCES = sources([
  src('EFSA Panel on Dietetic Products, Nutrition and Allergies (NDA). Scientific Opinion on Dietary Reference Values for vitamin E as α-tocopherol. EFSA J. 2015;13(7):4149.', '42109809', '10.2903/j.efsa.2015.4149'),
  src('EFSA Panel on Nutrition, Novel Foods and Food Allergens (NDA). Scientific opinion on the tolerable upper intake level for vitamin E. EFSA J. 2024;22(8):e8953.', '39099617', '10.2903/j.efsa.2024.8953'),
  src('Paulsen G și colab. Vitamin C and E supplementation hampers cellular adaptation to endurance training in humans: a double-blind, randomised, controlled trial. J Physiol. 2014;592(8):1887-901.', '24492839', '10.1113/jphysiol.2013.267419'),
  src('Paulsen G și colab. Vitamin C and E supplementation alters protein signalling after a strength training session, but not muscle growth during 10 weeks of training. J Physiol. 2014;592(24):5391-408.', '25384788', '10.1113/jphysiol.2014.279950'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'vitamina-c-sportivi-doza-ce-spune-ue', title: 'Vitamina C pentru sportivi: doză și mențiune UE', img: 'https://primesupplements.ro/cdn/shop/articles/blog-vitamina-c-sportivi-doza-ce-spune-ue.jpg?v=1792123819', summary: 'Câtă vitamina C iei, când și ce spune UE despre vitamina C la efort fizic intens.' },
  { handle: 'multivitamine-plicuri-alegi-formula-zilnica', title: 'Multivitamine în plicuri: cum alegi formula zilnică', img: 'https://primesupplements.ro/cdn/shop/articles/blog-multivitamine-plicuri-alegi-formula-zilnica-din-sedinta-foto-produse-prime-health-instant-oats-gantera-2.jpg?v=1793885801', summary: 'Ce verifici pe etichetă, cum citești %VNR și cum iei un plic pe zi.' },
]);

const META = {
  handle: 'vitamina-e-ce-face-cat-pe-zi',
  title: 'Vitamina E: ce face și câtă iei pe zi',
  seoTitle: 'Vitamina E: ce face și câtă iei pe zi',
  seoDesc: 'Vitamina E: ce face (mențiunea autorizată UE), câtă iei pe zi după EFSA (13 mg bărbați, 11 mg femei), limita de 300 mg și ce au arătat dozele mari.',
  summary: 'Vitamina E contribuie la protejarea celulelor împotriva stresului oxidativ. EFSA recomandă un aport adecvat de 13 mg pe zi pentru bărbați și 11 mg pe zi pentru femei, cu o limită superioară de 300 mg pe zi.',
  keyword: 'vitamina E',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ce-este:vitamina-e'],
  imageAlt: 'Plic Daily Vitamin Formula lângă un bol cu nuci, semințe și o sticlă de ulei vegetal pe masă',
  intrebariRadar: ['Ce face vitamina E?', 'Câtă vitamina E pe zi?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'previne', 'fertilit'], ['garantat', 'cel mai bun']);
