// Lotul 9 (14.12.2026), nr. 14: acid-folic-ce-este-cand-se-ia.
// Anti-dublare (14.12.2026): handle liber în publicate.txt și programate.txt; niciun articol cu „acid folic” sau „folat” în handle.
//   Legate, nu repetate: multivitamine-plicuri-alegi-formula-zilnica (cum citești eticheta unei multivitamine), multivitamine-efecte-secundare.
// Fapte de produs (curl https://primesupplements.ro/products/daily-vitamin-formula.js, 14.12.2026): 30 de plicuri, fiecare cu 5 tablete
//   și o capsulă = doza zilnică; acid folic (acid pteroilmonoglutamic) 370 µg pe plic (185% VNR); vitamina B12 (cianocobalamină) 23 µg
//   (920% VNR); un plic pe zi, în timpul mesei, de preferință dimineața; nu se recomandă copiilor și femeilor în perioada de sarcină
//   sau alăptare; tub de 219,7 g.
// VNR acid folic 200 µg (Reg. 1169/2011, anexa XIII; confirmat de raportul 370 µg = 185% de pe etichetă).
// Mențiuni (reg432_claims_ro.txt, textul RO oficial al Reg. 432/2012, cuvânt cu cuvânt; DVF = 185% VNR, deci peste 15%):
//   „Folatul contribuie la sinteza normală a aminoacizilor”, „Folatul contribuie la buna funcționare a hematopoiezei”,
//   „Folatul contribuie la metabolismul normal al homocisteinei”, „Folatul contribuie la reducerea oboselii și extenuării”,
//   „Folatul contribuie la funcționarea normală a sistemului imunitar”, „Folatul contribuie la procesul de diviziune celulară”.
//   (Mențiunea despre țesutul matern în sarcină nu e legată de produs: eticheta nu îl recomandă în sarcină.)
// PMID-uri verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   37965303 (EFSA 2023, UL folat: limitele SCF păstrate, 1000 µg/zi acid folic la adulți, inclusiv sarcină/alăptare; efectul critic =
//     progresia simptomelor neurologice la cei cu deficit de B12; ULs pentru acid folic + formele de metilfolat autorizate),
//   17284745 (Winkels 2007: 72 de adulți, 4 săptămâni; folatul din fructe, legume și ficat ≈ 80% din biodisponibilitatea acidului folic),
//   26662928 (De-Regil 2015, Cochrane: 5 studii, 7.391 de femei; risc relativ 0,31 pentru defecte de tub neural; doza 400 µg sau mai mult),
//   1677062 (MRC Vitamin Study 1991: 1.817 femei cu sarcină anterioară afectată, 33 de centre în 7 țări; efect protector 72%),
//   17240780 (Woolf și Manore 2006: folatul și B12, necesare pentru celule noi, de exemplu globule roșii; date limitate la sportivi).
// Linkuri verificate azi cu curl (200): /products/daily-vitamin-formula, /collections/vitamine-si-minerale,
//   multivitamine-plicuri-alegi-formula-zilnica, multivitamine-efecte-secundare, vitamine-b12-90-zile-vitamina-d3-k2.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DVF = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };
const efsa = (doi, text) => `<a href="https://doi.org/${doi}" rel="noopener">${text}</a>`;

const SHORT = shortBox([
  'Acidul folic este forma sintetică a folatului (vitamina B9), folosită în suplimente și în alimentele fortificate.',
  'Valoarea nutrițională de referință pentru adulți este de 200 µg pe zi; limita superioară EFSA pentru acidul folic din suplimente este de 1000 µg pe zi.',
  'Un plic Daily Vitamin Formula are 370 µg de acid folic (185% VNR) și se ia la masă, de preferință dimineața.',
  'Sarcina este altă discuție: doza și momentul le stabilește medicul, iar plicul nostru nu se recomandă în sarcină și alăptare.',
]);

const BODY = `<p><strong>Acidul folic este forma sintetică a folatului, vitamina B9, și se ia o dată pe zi, la masă. Pentru adulți, valoarea nutrițională de referință este de 200 µg pe zi, iar limita superioară stabilită de EFSA pentru acidul folic din suplimente este de 1000 µg pe zi. În sarcină, doza o stabilește medicul.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplul din articol este Daily Vitamin Formula, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Cifrele au fost verificate pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este acidul folic și prin ce diferă de folat</a></li>
  <li><a href="#cat-pe-zi">Cât acid folic pe zi îți trebuie</a></li>
  <li><a href="#ce-face">La ce contribuie folatul: mențiunile autorizate</a></li>
  <li><a href="#cand-se-ia">Când se ia acidul folic și cu ce</a></li>
  <li><a href="#sarcina">Acidul folic și sarcina: de ce vorbești cu medicul</a></li>
  <li><a href="#cine-atentie">Cine trebuie să fie atent la acidul folic</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este acidul folic și prin ce diferă de folat</h2>
<p>Folatul este numele vitaminei B9 așa cum există ea în alimente, de exemplu în legumele cu frunze verzi, în leguminoase și în ficat. Acidul folic este forma sintetică, stabilă, pusă în suplimente și în alimentele fortificate. În organism, ambele ajung în același rezervor de folat.</p>
<p>Diferența practică este absorbția. Un studiu de 4 săptămâni pe 72 de adulți a găsit că folatul din fructe, legume și ficat se absoarbe în proporție de aproximativ 80% față de acidul folic (${pubmed('17284745', 'Winkels și colab., 2007')}). Pe eticheta Daily Vitamin Formula, forma declarată este acidul pteroilmonoglutamic, adică acidul folic.</p>

<h2 id="cat-pe-zi">Cât acid folic pe zi îți trebuie</h2>
<p>Pentru un adult, reperul de pe etichete este valoarea nutrițională de referință (VNR) de 200 µg de acid folic pe zi, din ${REG1169}. Limita superioară pentru acidul folic din suplimente și alimente fortificate este de 1000 µg pe zi la adulți, inclusiv în sarcină și alăptare, conform avizului EFSA din 2023.</p>
<p>Avizul a păstrat limitele vechi ale Comitetului Științific pentru Alimentație și le-a aplicat pe vârste: 1000 µg pe zi la adulți, 800 µg între 15 și 17 ani, 600 µg între 11 și 14 ani (${efsa('10.2903/j.efsa.2023.8353', 'EFSA, 2023')}). Folatul din alimente nu intră în această limită; ea privește acidul folic și formele de metilfolat autorizate.</p>
${table(['Ce compari', 'Cantitate pe zi', 'Sursa'], [
  ['Valoarea nutrițională de referință (adulți)', '200 µg', 'Reg. (UE) 1169/2011, anexa XIII'],
  ['Un plic Daily Vitamin Formula', '370 µg acid folic (185% VNR)', 'eticheta produsului'],
  ['Limita superioară EFSA, adulți (inclusiv sarcină și alăptare)', '1000 µg acid folic', 'EFSA, 2023'],
  ['Limita superioară EFSA, 15–17 ani', '800 µg acid folic', 'EFSA, 2023'],
  ['Doza din studiile despre sarcină', '400 µg sau mai mult', 'Cochrane, 2015'],
])}
<p>Un plic Daily Vitamin Formula aduce 370 µg, adică mai puțin de jumătate din limita superioară pentru adulți. Dacă mai iei un alt supliment cu acid folic, adună cifrele de pe ambele etichete.</p>

${productBox(DVF, 'Un plic pe zi (5 tablete și o capsulă), la masă, de preferință dimineața. Conține 370 µg de acid folic (185% VNR) și 23 µg de vitamina B12, alături de alte 10 vitamine și 8 minerale. Nu se recomandă copiilor și femeilor în sarcină sau alăptare.', 'Vezi Daily Vitamin Formula')}

<h2 id="ce-face">La ce contribuie folatul: mențiunile autorizate</h2>
<p>În Uniunea Europeană, folatul are mențiuni de sănătate autorizate, care se pot folosi când produsul aduce cel puțin 15% din VNR pe doza zilnică. Un plic Daily Vitamin Formula aduce 185% VNR, deci condiția este îndeplinită. Textul oficial, din ${REG}, este următorul:</p>
<ul>
  <li>Folatul contribuie la sinteza normală a aminoacizilor.</li>
  <li>Folatul contribuie la buna funcționare a hematopoiezei.</li>
  <li>Folatul contribuie la metabolismul normal al homocisteinei.</li>
  <li>Folatul contribuie la reducerea oboselii și extenuării.</li>
  <li>Folatul contribuie la funcționarea normală a sistemului imunitar.</li>
  <li>Folatul contribuie la procesul de diviziune celulară.</li>
</ul>
<p>Pentru sportivi, datele sunt puține. O recenzie despre vitaminele B și efort notează că folatul și vitamina B12 sunt necesare pentru celulele noi, de exemplu globulele roșii, dar că datele despre nevoi mai mari la sportivi sunt limitate (${pubmed('17240780', 'Woolf și Manore, 2006')}). Nu există o doză „pentru sală”.</p>

<h2 id="cand-se-ia">Când se ia acidul folic și cu ce</h2>
<p>Acidul folic se ia o dată pe zi, iar ora contează mai puțin decât regularitatea. În Daily Vitamin Formula vine împreună cu celelalte vitamine B, așa că urmezi eticheta: un plic pe zi, în timpul mesei, de preferință dimineața.</p>
<p>Masa ajută la toleranță, pentru că un plic are 5 tablete și o capsulă. Cum le iei, pas cu pas, și ce verifici pe o multivitamină găsești în ghidul <a href="/blogs/news/multivitamine-plicuri-alegi-formula-zilnica">multivitamine în plicuri: cum alegi formula zilnică</a>. Dacă ai senzații neplăcute după plic, citește și <a href="/blogs/news/multivitamine-efecte-secundare">efectele secundare ale multivitaminelor</a>.</p>
<p>Acidul folic și vitamina B12 lucrează împreună în metabolismul homocisteinei, de aceea multivitaminele le pun de obicei pe amândouă. Un plic de <a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a> are 23 µg de vitamina B12, adică 920% VNR.</p>

<h2 id="sarcina">Acidul folic și sarcina: de ce vorbești cu medicul</h2>
<p>Dacă plănuiești o sarcină sau ești însărcinată, doza de acid folic și momentul în care începi le stabilește medicul, nu eticheta unei multivitamine pentru sportivi. Daily Vitamin Formula nu se recomandă în sarcină și alăptare, conform etichetei.</p>
<p>Cercetarea pe acest subiect este veche și solidă. Studiul britanic MRC, pe 1.817 femei care avuseseră deja o sarcină cu un defect de tub neural, a găsit un efect protector de 72% în grupurile cu acid folic (${pubmed('1677062', 'MRC Vitamin Study Research Group, 1991')}). O recenzie Cochrane a 5 studii, cu 7.391 de femei, a găsit un risc relativ de 0,31 pentru aceste defecte cu acid folic zilnic, la doze de 400 µg sau mai mult (${pubmed('26662928', 'De-Regil și colab., 2015')}).</p>
<p>Limitele sunt spuse chiar de autorii recenziei Cochrane: un singur studiu inclus a avut risc mic de erori, iar efectul asupra altor malformații nu este clar (${pubmed('26662928', 'De-Regil și colab., 2015')}). Pentru tine, concluzia practică este o programare la medic înainte de sarcină.</p>

<h2 id="cine-atentie">Cine trebuie să fie atent la acidul folic</h2>
<p>Atenția principală privește persoanele cu deficit de vitamina B12. Avizul EFSA a ales ca efect critic pentru limita superioară progresia simptomelor neurologice la cei cu deficit de B12, la doze mari de acid folic (${efsa('10.2903/j.efsa.2023.8353', 'EFSA, 2023')}).</p>
<ul>
  <li><strong>Vegetarienii și veganii</strong>, care primesc puțină vitamina B12 din mâncare: analizele și discuția cu medicul vin înaintea dozelor mari de acid folic.</li>
  <li><strong>Cei care iau medicamente</strong> sau au o afecțiune: întreabă medicul înainte de orice supliment.</li>
  <li><strong>Cei care iau mai multe suplimente deodată</strong>: adună acidul folic de pe toate etichetele și rămâi sub 1000 µg pe zi.</li>
</ul>
<p>Alte vitamine și minerale, luate separat, sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

${productBox(DVF, 'Complex de 12 vitamine și 8 minerale, cu acid folic 370 µg pe plic. Tubul de 219,7 g are 30 de plicuri, adică doza pentru 30 de zile.', 'Vezi produsul')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este acidul folic?</h3>
<p>Acidul folic este forma sintetică a folatului, vitamina B9. Se folosește în suplimente și în alimentele fortificate, pentru că este stabil. Folatul este forma din alimente.</p>
<h3>Când se ia acidul folic, dimineața sau seara?</h3>
<p>Ora contează mai puțin decât să îl iei zilnic. Eticheta Daily Vitamin Formula cere un plic pe zi, în timpul mesei, de preferință dimineața.</p>
<h3>Cât acid folic pe zi poate lua un adult?</h3>
<p>Valoarea nutrițională de referință este de 200 µg pe zi. Limita superioară EFSA pentru acidul folic din suplimente și alimente fortificate este de 1000 µg pe zi la adulți. Un plic Daily Vitamin Formula are 370 µg.</p>
<h3>Acidul folic este același lucru cu vitamina B9?</h3>
<p>Da, acidul folic este una dintre formele vitaminei B9. Folatul din alimente este cealaltă formă și se absoarbe ceva mai puțin.</p>
<h3>Pot lua Daily Vitamin Formula dacă sunt însărcinată?</h3>
<p>Nu: eticheta nu o recomandă în sarcină și alăptare. Acidul folic pentru sarcină îl stabilește medicul, ca doză și ca moment.</p>`;

const SOURCES = sources([
  src('EFSA Panel on Nutrition, Novel Foods and Food Allergens (NDA). Scientific opinion on the tolerable upper intake level for folate. EFSA J. 2023;21(11):e08353.', '37965303', '10.2903/j.efsa.2023.8353'),
  src('Winkels RM și colab. Bioavailability of food folates is 80% of that of folic acid. Am J Clin Nutr. 2007;85(2):465-73.', '17284745', '10.1093/ajcn/85.2.465'),
  src('De-Regil LM și colab. Effects and safety of periconceptional oral folate supplementation for preventing birth defects. Cochrane Database Syst Rev. 2015;(12):CD007950.', '26662928', '10.1002/14651858.CD007950.pub3'),
  `MRC Vitamin Study Research Group. Prevention of neural tube defects: results of the Medical Research Council Vitamin Study. Lancet. 1991;338(8760):131-7. <a href="https://pubmed.ncbi.nlm.nih.gov/1677062/" rel="noopener">PubMed 1677062</a>`,
  src('Woolf K, Manore MM. B-vitamins and exercise: does exercise alter requirements? Int J Sport Nutr Exerc Metab. 2006;16(5):453-84.', '17240780', '10.1123/ijsnem.16.5.453'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'multivitamine-plicuri-alegi-formula-zilnica', title: 'Multivitamine în plicuri: cum alegi formula zilnică', img: 'https://primesupplements.ro/cdn/shop/articles/blog-multivitamine-plicuri-alegi-formula-zilnica-din-sedinta-foto-produse-prime-health-instant-oats-gantera-2.jpg?v=1793885801', summary: 'Ce verifici pe etichetă, cum citești %VNR și cum iei un plic pe zi.' },
  { handle: 'vitamine-b12-90-zile-vitamina-d3-k2', title: 'Vitamina D3+K2 și B12: cum le iei și ce scrie pe etichetă', img: 'https://primesupplements.ro/cdn/shop/articles/barbat-normal-care-e-preocupat-sa-fie-sanatos-intre-30-40-ani-si-ia-pastile-pentru-sanatate-d3-k2-dar-sa-nu-fie-flaconul-in-poza-si-sa-iti-transmita-gandul-de-healthy_eb4801ab-174b-4fb4-90a5-7a29e08b18dc.png?v=1791864665', summary: 'Formele de pe etichetă, dozele, % VNR pe zi și când întrebi medicul.' },
]);

const META = {
  handle: 'acid-folic-ce-este-cand-se-ia',
  title: 'Acid folic: ce este, când se ia și cât pe zi',
  seoTitle: 'Acid folic: ce este, când se ia și cât pe zi',
  seoDesc: 'Acid folic: ce este, prin ce diferă de folat, cât iei pe zi (VNR 200 µg, limita EFSA 1000 µg), când se ia și de ce sarcina se discută cu medicul.',
  summary: 'Acidul folic este forma sintetică a folatului (vitamina B9). Adulții au o valoare de referință de 200 µg pe zi, iar limita superioară EFSA pentru acidul folic din suplimente este de 1000 µg pe zi; se ia o dată pe zi, la masă. În sarcină, doza o stabilește medicul.',
  keyword: 'acid folic',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ce-este:acid-folic'],
  imageAlt: 'Plicuri Daily Vitamin Formula pe o masă de mic dejun, lângă spanac, linte și un pahar cu apă',
  intrebariRadar: ['Ce este acidul folic?', 'Când se ia acidul folic?', 'Cât acid folic pe zi?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'previne'], ['garantat', 'cel mai bun']);
