// Lotul 9 (14.12.2026), nr. 17: vitaminele-b-complex-ce-face-fiecare.
// Anti-dublare (14.12.2026): handle liber în publicate.txt și programate.txt; niciun articol despre complexul B. Legate, nu repetate:
//   vitamine-b12-90-zile-vitamina-d3-k2 (B12 cu D3+K2), multivitamine-plicuri-alegi-formula-zilnica (secțiunea „Procentele mari de VNR
//   la vitaminele B” – aici mergem pe ce face fiecare vitamină), multivitamine-efecte-secundare (B2 și culoarea urinei).
// Fapte de produs (curl https://primesupplements.ro/products/daily-vitamin-formula.js, 14.12.2026), pe plic:
//   B1 (mononitrat de tiamină) 18,6 mg 1691% · B2 18,6 mg 1329% · niacină (nicotinamidă) 93 mg 581% · acid pantotenic (D-pantotenat de
//   calciu) 93 mg 1550% · B6 (clorhidrat de piridoxină) 19,6 mg 1400% · acid folic 370 µg 185% · biotină 305 µg 610% ·
//   B12 (cianocobalamină) 23 µg 920%. Un plic pe zi, în timpul mesei, de preferință dimineața; nu copiilor, nu în sarcină/alăptare.
// Mențiuni (reg432_claims_ro.txt, textul RO oficial al Reg. 432/2012, cuvânt cu cuvânt; toate cantitățile sunt peste 15% VNR).
//   Nicio formulare cu „sursă de energie” / „energie rapidă”: folosim doar „metabolismul energetic normal”.
// PMID-uri verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   37207271 (EFSA 2023, UL vitamina B6: 12 mg/zi la adulți, inclusiv sarcină/alăptare; efect critic = neuropatia periferică;
//     depășire puțin probabilă, cu excepția celor care iau regulat suplimente cu doze mari de B6),
//   40007837 (EFSA 2016, DRV B6: PRI 1,6 mg/zi femei, 1,7 mg/zi bărbați),
//   42109795 (EFSA 2015, DRV B12: AI 4 µg/zi adulți; 4,5 µg sarcină, 5 µg alăptare),
//   42125559 (EFSA 2026, β-NMN: confirmă UL de 900 mg/zi pentru nicotinamidă),
//   17240780 (Woolf și Manore 2006: B1, B2, B6 în căile energetice; folat și B12 pentru celule noi; efortul poate crește nevoia de
//     riboflavină și B6; date limitate pentru folat și B12),
//   23356638 (Pawlak 2013: 18 articole; deficit/depleție de B12 la vegetarieni: 62% gravide, 25–86% copii, 21–41% adolescenți,
//     11–90% vârstnici; recomandă suplimente cu B12).
// DECIZIE PENTRU MARIUS (raport-D.md): B6 19,6 mg pe plic depășește limita superioară EFSA de 12 mg/zi. Articolul spune deschis cifra
//   de pe etichetă și limita, fără să sugereze B6 în plus. Decizia din ISTORIC („avertizări EFSA pe pagini: deocamdată nu”) rămâne a lui.
// Linkuri verificate azi cu curl (200): /products/daily-vitamin-formula, /collections/vitamine-si-minerale,
//   vitamine-b12-90-zile-vitamina-d3-k2, multivitamine-plicuri-alegi-formula-zilnica, multivitamine-efecte-secundare.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DVF = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };
const efsa = (doi, text) => `<a href="https://doi.org/${doi}" rel="noopener">${text}</a>`;

const SHORT = shortBox([
  'Vitaminele B complex sunt opt vitamine hidrosolubile: B1, B2, B3, B5, B6, B7, B9 și B12.',
  'Șapte dintre ele au mențiunea autorizată de contribuție la metabolismul energetic normal; folatul are, în schimb, mențiuni pentru hematopoieză și diviziunea celulară.',
  'Un plic Daily Vitamin Formula are toate cele opt, între 185% și 1691% VNR.',
  'Vitamina B6 din plic, 19,6 mg, depășește limita superioară EFSA de 12 mg pe zi: nu adăuga alt supliment cu B6.',
]);

const BODY = `<p><strong>Vitaminele B complex sunt opt vitamine solubile în apă, B1, B2, B3, B5, B6, B7, B9 și B12, care lucrează împreună în metabolism. Cele mai multe contribuie la metabolismul energetic normal, iar B6, B9 și B12 și la formarea globulelor roșii sau la hematopoieză. Le iei zilnic din mâncare, iar un supliment doar completează.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplul din articol este Daily Vitamin Formula, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Cifrele au fost verificate pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-sunt">Ce sunt vitaminele B complex</a></li>
  <li><a href="#ce-face-fiecare">Ce face fiecare vitamină B: tabelul cu mențiunile UE</a></li>
  <li><a href="#alimente">Din ce alimente iei vitaminele B</a></li>
  <li><a href="#sportivi">Au sportivii nevoie de mai multe vitamine B?</a></li>
  <li><a href="#limite">Care sunt limitele: B6 și niacina</a></li>
  <li><a href="#cum-le-iei">Cum iei vitaminele B dintr-un plic</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-sunt">Ce sunt vitaminele B complex</h2>
<p>Complexul B este numele comun pentru opt vitamine diferite, grupate pentru că sunt solubile în apă și lucrează ca ajutoare ale enzimelor în metabolism. Fiecare are un nume propriu: tiamina (B1), riboflavina (B2), niacina (B3), acidul pantotenic (B5), piridoxina (B6), biotina (B7), folatul (B9) și cobalamina (B12).</p>
<p>O recenzie despre vitaminele B și efort le împarte în două grupe: tiamina, riboflavina și B6 lucrează în căile prin care corpul produce energie din alimente, iar folatul și B12 sunt necesare pentru celule noi, de exemplu globulele roșii (${pubmed('17240780', 'Woolf și Manore, 2006')}). Fiind solubile în apă, se iau zilnic, din mâncare sau dintr-un supliment.</p>

<h2 id="ce-face-fiecare">Ce face fiecare vitamină B: tabelul cu mențiunile UE</h2>
<p>Tabelul de mai jos pune alături, pentru fiecare vitamină B, o mențiune de sănătate autorizată, scurtată la ideea principală, și cantitatea dintr-un plic Daily Vitamin Formula. Textul complet al mențiunilor este în ${REG}; toate cantitățile din plic depășesc pragul de 15% VNR cerut pentru folosirea lor.</p>
${table(['Vitamina', 'Mențiune autorizată (exemplu)', 'Într-un plic Daily Vitamin Formula'], [
  ['B1 (tiamină)', 'contribuie la funcționarea normală a inimii', '18,6 mg (1691% VNR)'],
  ['B2 (riboflavină)', 'contribuie la menținerea vederii normale', '18,6 mg (1329% VNR)'],
  ['B3 (niacină)', 'contribuie la menținerea sănătății pielii', '93 mg, ca nicotinamidă (581% VNR)'],
  ['B5 (acid pantotenic)', 'contribuie la performanța mentală normală', '93 mg (1550% VNR)'],
  ['B6 (piridoxină)', 'contribuie la reglarea activității hormonale', '19,6 mg (1400% VNR)'],
  ['B7 (biotină)', 'contribuie la menținerea sănătății părului', '305 µg (610% VNR)'],
  ['B9 (folat, ca acid folic)', 'contribuie la procesul de diviziune celulară', '370 µg (185% VNR)'],
  ['B12 (cobalamină)', 'contribuie la formarea normală a globulelor roșii', '23 µg (920% VNR)'],
])}
<p>Pe lângă exemplele din tabel, șapte dintre ele au aceeași mențiune comună. Tiamina, riboflavina, niacina, acidul pantotenic, vitamina B6, biotina și vitamina B12 contribuie la metabolismul energetic normal. Riboflavina, niacina, acidul pantotenic, vitamina B6, folatul și vitamina B12 contribuie la reducerea oboselii și extenuării, iar B1, B2, B3, B6, B7 și B12 contribuie la funcționarea normală a sistemului nervos.</p>
<p>Despre acidul folic separat, cu diferența față de folat și discuția despre sarcină, am scris în articolul dedicat. Despre vitamina B12 luată împreună cu vitamina D3+K2 găsești detalii în <a href="/blogs/news/vitamine-b12-90-zile-vitamina-d3-k2">vitamina D3+K2 și B12: cum le iei</a>.</p>

${productBox(DVF, 'Un plic pe zi (5 tablete și o capsulă), la masă, de preferință dimineața. Conține toate cele opt vitamine B, alături de vitaminele A, C, D3, E și 8 minerale. Nu se recomandă copiilor și femeilor în sarcină sau alăptare.', 'Vezi Daily Vitamin Formula')}

<h2 id="alimente">Din ce alimente iei vitaminele B</h2>
<p>Vitaminele B sunt răspândite în alimente obișnuite, așa că o dietă variată acoperă de regulă necesarul. Excepția clară este vitamina B12, care se găsește aproape doar în alimente de origine animală.</p>
<ul>
  <li><strong>B1, tiamina:</strong> carne de porc, cereale integrale, leguminoase, semințe.</li>
  <li><strong>B2, riboflavina:</strong> lapte și lactate, ouă, carne, ciuperci.</li>
  <li><strong>B3, niacina:</strong> carne de pui, pește, carne roșie, arahide.</li>
  <li><strong>B5, acidul pantotenic:</strong> prezent în aproape toate alimentele, mai ales în carne, ouă și cereale integrale.</li>
  <li><strong>B6, piridoxina:</strong> pește, carne de pasăre, cartofi, banane, năut.</li>
  <li><strong>B7, biotina:</strong> ouă, nuci, semințe, ficat.</li>
  <li><strong>B9, folatul:</strong> legume cu frunze verzi, leguminoase, ficat.</li>
  <li><strong>B12, cobalamina:</strong> carne, pește, ouă, lactate.</li>
</ul>
<p>Pentru vegetarieni și vegani, B12 este punctul slab. O recenzie a 18 studii a găsit depleție sau deficit de B12 la 62% dintre gravidele vegetariene și la 11–90% dintre vârstnicii vegetarieni, după studiu (${pubmed('23356638', 'Pawlak și colab., 2013')}). Autorii recomandă suplimente cu B12 pentru acest grup.</p>

<h2 id="sportivi">Au sportivii nevoie de mai multe vitamine B?</h2>
<p>Dovezile sunt puține și nu justifică doze mari pentru sportivii care mănâncă variat. Recenzia lui Woolf și Manore notează că efortul ar putea crește nevoia de riboflavină și de vitamina B6, dar că datele pentru folat și B12 sunt limitate (${pubmed('17240780', 'Woolf și Manore, 2006')}).</p>
<p>Aceeași recenzie spune că sportivii cu dietă săracă, mai ales cei care taie mult din calorii sau elimină grupe întregi de alimente, ar trebui să ia în calcul o multivitamină cu minerale. Asta este exact situația pentru care am gândit <a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a>: o completare, nu un înlocuitor al mâncării.</p>
<p>Ce nu este dovedit: că mai multe vitamine B decât ai nevoie îți cresc forța sau rezistența. Mențiunile autorizate vorbesc despre funcții normale, nu despre performanță peste normal.</p>

<h2 id="limite">Care sunt limitele: B6 și niacina</h2>
<p>Pentru două vitamine B, EFSA a stabilit limite superioare care contează pentru suplimente: vitamina B6 și nicotinamida, forma de niacină folosită în multivitamine. Pentru acidul folic, limita EFSA de 1000 µg pe zi este departe de cei 370 µg din plic.</p>
<p>Limita superioară pentru vitamina B6 este de 12 mg pe zi la adulți, inclusiv în sarcină și alăptare, iar efectul critic este neuropatia periferică (${efsa('10.2903/j.efsa.2023.8006', 'EFSA, 2023')}). Pentru comparație, necesarul este de 1,6 mg pe zi la femei și 1,7 mg pe zi la bărbați (${efsa('10.2903/j.efsa.2016.4485', 'EFSA, 2016')}).</p>
<p>Spunem deschis: un plic Daily Vitamin Formula are 19,6 mg de vitamina B6, peste limita superioară EFSA de 12 mg pe zi. EFSA notează că limita este depășită mai ales de cei care iau regulat suplimente cu doze mari de B6. Practic, asta înseamnă:</p>
<ul>
  <li>nu iei mai mult de un plic pe zi;</li>
  <li>nu adaugi alt supliment cu vitamina B6 (verifică etichetele produselor cu magneziu, de exemplu);</li>
  <li>dacă simți furnicături sau amorțeli în mâini sau picioare, oprești suplimentul și mergi la medic.</li>
</ul>
<p>Pentru nicotinamidă, limita superioară de 900 mg pe zi este confirmată într-un aviz EFSA din 2026 (${efsa('10.2903/j.efsa.2026.10007', 'EFSA, 2026')}). Plicul are 93 mg, adică aproximativ o zecime din limită.</p>

<h2 id="cum-le-iei">Cum iei vitaminele B dintr-un plic</h2>
<p>Vitaminele B se iau o dată pe zi, cu o masă, de preferință dimineața, așa cum cere eticheta Daily Vitamin Formula. Ora exactă contează mai puțin decât regularitatea.</p>
<p>Urina galben intens după plic este un efect cunoscut al riboflavinei (B2) și nu este un semn de alarmă; detaliile sunt în <a href="/blogs/news/multivitamine-efecte-secundare">efectele secundare ale multivitaminelor</a>. Cum citești %VNR și de ce procentele mari de la vitaminele B nu sunt o greșeală de tipar afli în <a href="/blogs/news/multivitamine-plicuri-alegi-formula-zilnica">multivitamine în plicuri: cum alegi formula zilnică</a>. Vitaminele luate separat sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

${productBox(DVF, 'Complex de 12 vitamine și 8 minerale. Tubul de 219,7 g are 30 de plicuri, adică doza pentru 30 de zile. Un singur plic pe zi; nu se combină cu alte suplimente cu vitamina B6.', 'Vezi produsul')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce face complexul de vitamine B?</h3>
<p>Șapte dintre cele opt vitamine B contribuie la metabolismul energetic normal, conform mențiunilor autorizate în UE. Mai multe contribuie și la funcționarea normală a sistemului nervos și la reducerea oboselii și extenuării.</p>
<h3>Când se iau vitaminele B, dimineața sau seara?</h3>
<p>Se iau o dată pe zi, cu masa. Eticheta Daily Vitamin Formula recomandă un plic pe zi, în timpul mesei, de preferință dimineața.</p>
<h3>De ce procentele de VNR la vitaminele B sunt atât de mari?</h3>
<p>Formula are cantități de câteva ori peste VNR la vitaminele B, iar VNR-ul nu este o limită maximă. Excepția care cere atenție este B6: 19,6 mg pe plic, peste limita superioară EFSA de 12 mg pe zi, deci nu adaugi alt supliment cu B6.</p>
<h3>Vegetarienii au nevoie de vitamina B12?</h3>
<p>Da, de regulă: B12 vine aproape doar din alimente de origine animală. Pentru adulți, EFSA a stabilit un aport adecvat de 4 µg pe zi; un plic Daily Vitamin Formula are 23 µg.</p>`;

const SOURCES = sources([
  src('EFSA Panel on Nutrition, Novel Foods and Food Allergens (NDA). Scientific opinion on the tolerable upper intake level for vitamin B6. EFSA J. 2023;21(5):e08006.', '37207271', '10.2903/j.efsa.2023.8006'),
  src('EFSA Panel on Dietetic Products, Nutrition and Allergies (NDA). Dietary Reference Values for vitamin B6. EFSA J. 2016;14(6):e04485.', '40007837', '10.2903/j.efsa.2016.4485'),
  src('EFSA Panel on Dietetic Products, Nutrition and Allergies (NDA). Scientific Opinion on Dietary Reference Values for cobalamin (vitamin B12). EFSA J. 2015;13(7):4150.', '42109795', '10.2903/j.efsa.2015.4150'),
  src('EFSA Panel on Nutrition, Novel Foods and Food Allergens (NDA). Safety of beta-nicotinamide mononucleotide (β-NMN) as a novel food. EFSA J. 2026;24(5):e10007.', '42125559', '10.2903/j.efsa.2026.10007'),
  src('Woolf K, Manore MM. B-vitamins and exercise: does exercise alter requirements? Int J Sport Nutr Exerc Metab. 2006;16(5):453-84.', '17240780', '10.1123/ijsnem.16.5.453'),
  src('Pawlak R și colab. How prevalent is vitamin B12 deficiency among vegetarians? Nutr Rev. 2013;71(2):110-7.', '23356638', '10.1111/nure.12001'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'vitamine-b12-90-zile-vitamina-d3-k2', title: 'Vitamina D3+K2 și B12: cum le iei și ce scrie pe etichetă', img: 'https://primesupplements.ro/cdn/shop/articles/barbat-normal-care-e-preocupat-sa-fie-sanatos-intre-30-40-ani-si-ia-pastile-pentru-sanatate-d3-k2-dar-sa-nu-fie-flaconul-in-poza-si-sa-iti-transmita-gandul-de-healthy_eb4801ab-174b-4fb4-90a5-7a29e08b18dc.png?v=1791864665', summary: 'Formele de pe etichetă, dozele, % VNR pe zi și când întrebi medicul.' },
  { handle: 'multivitamine-efecte-secundare', title: 'Multivitamine: efecte secundare normale și semne de alarmă', img: 'https://primesupplements.ro/cdn/shop/articles/blog-magneziu-glicinat-daily-vitamin-formula-natural-vs-1779433359051.png?v=1796935039', summary: 'Reacții normale și semne de alarmă la multivitamine, inclusiv B2 și culoarea urinei.' },
]);

const META = {
  handle: 'vitaminele-b-complex-ce-face-fiecare',
  title: 'Vitaminele B complex: ce face fiecare și cât iei',
  seoTitle: 'Vitaminele B complex: ce face fiecare și cât iei',
  seoDesc: 'Vitaminele B complex: ce face fiecare dintre cele opt după mențiunile UE, din ce alimente le iei, limitele EFSA pentru B6 și niacină și cum le iei zilnic.',
  summary: 'Vitaminele B complex sunt opt vitamine hidrosolubile care lucrează în metabolism; șapte contribuie la metabolismul energetic normal. Le iei din alimente variate, iar B12 vine aproape doar din produse animale; pentru B6, limita superioară EFSA este de 12 mg pe zi.',
  keyword: 'vitaminele B complex',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ce-este:vitamine-b'],
  imageAlt: 'Plic Daily Vitamin Formula pe masă, lângă ouă, năut, o banană și o felie de pâine integrală',
  intrebariRadar: ['Ce face complexul de vitamine B?', 'Când se iau vitaminele B?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'previne', 'sursă de energie', 'energie rapidă'], ['garantat', 'cel mai bun']);
