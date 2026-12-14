// Lotul 9 (14.12.2026), nr. 13: iod-ce-este-surse-cat-pe-zi.
// Anti-dublare (14.12.2026): handle-ul nu e în publicate.txt / programate.txt; niciun articol cu „iod” în handle.
// Fapte de produs (curl https://primesupplements.ro/products/daily-vitamin-formula.js, 14.12.2026): iod 50 µg (33,3% VNR) pe plic,
//   din iodură de potasiu (tableta 3); tableta 4 conține și 25 mg de alge marine kelp; iodul declarat pe tub = 50 µg pe plic.
//   Un plic pe zi, la masă, de preferință dimineața; nu se recomandă copiilor și în sarcină/alăptare. 12 vitamine și 8 minerale pe plic.
// VNR iod = 150 µg (Reg. 1169/2011 anexa XIII, RO, citit azi).
// Mențiuni (Reg. 432/2012, RO, citit azi, cuvânt cu cuvânt): „Iodul contribuie la producția normală de hormoni tiroidieni și la
//   funcționarea normală a glandei tiroide”, „Iodul contribuie la funcția cognitivă normală”, „Iodul contribuie la metabolismul
//   energetic normal”, „Iodul contribuie la funcționarea normală a sistemului nervos”, „Iodul contribuie la menținerea sănătății
//   pielii”. Condiția (≥15% VNR) e îndeplinită: 33,3%.
// Studii / avize verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   42125360 EFSA 2014, DRV iod: aport adecvat 150 µg/zi la adulți; 200 µg/zi în sarcină și alăptare; 70–130 µg la copii;
//     prag de iod urinar ≥100 µg/L; absorbție ~92%; deficitul → gușă și hipotiroidism la nivel de populație.
//   19460960 Zimmermann 2009: ~50% din Europa rămâne cu deficit ușor de iod; cea mai bună strategie = iodarea universală a sării,
//     monitorizată; aport optim din sare iodată 150–250 µg/zi la adulți.
//   15588380 Teas 2004: 12 specii de alge; de la 16 µg/g (nori) la peste 8.165 µg/g (granule de kelp); iodul se pierde la gătit.
//   33889064 Aakre 2021: 96 de produse cu alge din Norvegia; suplimentele aveau 5–5.600 µg iod pe doza zilnică; la 54 de produse
//     o porție/doză depășea limita superioară; etichetarea iodului a fost inadecvată sau inexactă la mai multe produse.
//   16175493 Smyth 2005: sportivii pot pierde mult iod prin transpirație; „no case as yet” pentru suplimentarea de iod la sportivi.
//   Limita superioară pentru iod: tabelul EFSA „Overview on Tolerable Upper Intake Levels”, versiunea 11 (august 2025), descărcat
//     azi de pe efsa.europa.eu (PDF citit local): adulți 600 µg/zi, inclusiv sarcină și alăptare (SCF, 2003). Fără link extern (domeniu
//     în afara listei permise), citat doar ca text în Surse.
// Linkuri verificate azi (200): /products/daily-vitamin-formula, /collections/vitamine-si-minerale,
//   /blogs/news/multivitamine-plicuri-alegi-formula-zilnica, /blogs/news/multivitamine-efecte-secundare.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DVF = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };

const SHORT = shortBox([
  'Iodul este mineralul din care glanda tiroidă își face hormonii; corpul nu îl produce, îl ia doar din mâncare.',
  'EFSA recomandă adulților un aport adecvat de 150 µg de iod pe zi și 200 µg în sarcină și alăptare.',
  'Sursele de bază sunt sarea iodată, peștele, fructele de mare și lactatele; algele au cantități foarte variabile, uneori mult prea mari.',
  'Un plic Daily Vitamin Formula are 50 µg de iod din iodură de potasiu (33,3% din VNR). Tiroida și sarcina se discută cu medicul.',
]);

const BODY = `<p><strong>Iodul este un mineral esențial din care glanda tiroidă își produce hormonii. Pentru adulți, EFSA recomandă un aport adecvat de 150 µg pe zi, iar în sarcină și alăptare 200 µg. Îl iei din sare iodată, pește, fructe de mare și lactate; algele pot avea de zeci de ori mai mult decât îți trebuie.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplul de produs este Daily Vitamin Formula, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Cifrele au fost verificate pe 14 decembrie 2026. Nu dăm sfaturi pentru boli ale tiroidei: acolo decide medicul endocrinolog.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este iodul și la ce folosește?</a></li>
  <li><a href="#cat-pe-zi">Cât iod pe zi îți trebuie?</a></li>
  <li><a href="#alimente">Din ce alimente iei iod</a></li>
  <li><a href="#alge">De ce algele și kelpul cer atenție</a></li>
  <li><a href="#sportivi">Sportivii pierd iod prin transpirație?</a></li>
  <li><a href="#multivitamina">Iodul din Daily Vitamin Formula</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este iodul și la ce folosește?</h2>
<p>Iodul este un oligoelement pe care corpul nu îl poate produce, așa că trebuie să vină zilnic din mâncare. Aproape tot iodul ajunge la glanda tiroidă, care îl folosește ca să fabrice hormonii tiroidieni, cei care reglează felul în care corpul își folosește energia.</p>
<p>Mențiunile autorizate în UE pentru iod, cuvânt cu cuvânt din ${REG}:</p>
<ul>
  <li>„Iodul contribuie la producția normală de hormoni tiroidieni și la funcționarea normală a glandei tiroide.”</li>
  <li>„Iodul contribuie la metabolismul energetic normal.”</li>
  <li>„Iodul contribuie la funcția cognitivă normală.”</li>
  <li>„Iodul contribuie la funcționarea normală a sistemului nervos.”</li>
  <li>„Iodul contribuie la menținerea sănătății pielii.”</li>
</ul>
<p>Mențiunile descriu rolul iodului la un aport normal. Dacă ai noduli, gușă, hipotiroidie, hipertiroidie sau iei tratament pentru tiroidă, nu adăuga iod din proprie inițiativă: întreabă medicul.</p>

<h2 id="cat-pe-zi">Cât iod pe zi îți trebuie?</h2>
<p>Un adult are nevoie de aproximativ 150 µg de iod pe zi, valoarea aportului adecvat stabilită de EFSA, iar o femeie însărcinată sau care alăptează de 200 µg. Pe etichetele din UE, procentul se calculează tot la 150 µg, valoarea de referință din ${REG1169}.</p>
${table(['Grup', 'Aport adecvat EFSA (pe zi)', 'Limita superioară (pe zi)'], [
  ['Adulți', `150 µg (${pubmed('42125360', 'EFSA, 2014')})`, '600 µg (EFSA, tabelul limitelor superioare)'],
  ['Sarcină', '200 µg', '600 µg; orice supliment doar cu medicul'],
  ['Alăptare', '200 µg', '600 µg; orice supliment doar cu medicul'],
  ['Copii', '70–130 µg, după vârstă', 'mai mică decât la adulți'],
])}
<p>EFSA a stabilit în 2014 aportul adecvat de 150 µg pe zi pentru adulți, pornind de la nivelul de iod din urină de cel puțin 100 µg/L, asociat cu cea mai mică frecvență a gușii în populație (${pubmed('42125360', 'EFSA, 2014')}). Limita superioară de 600 µg pe zi pentru adulți apare în tabelul EFSA al limitelor superioare, versiunea din august 2025, care preia evaluarea din 2003.</p>

${productBox(DVF, 'Un plic pe zi, la masă, de preferință dimineața: 50 µg de iod din iodură de potasiu (33,3% VNR), alături de 12 vitamine și alte 7 minerale. Nu se recomandă copiilor și în sarcină sau alăptare.', 'Vezi Daily Vitamin Formula')}

<h2 id="alimente">Din ce alimente iei iod?</h2>
<p>Iodul vine în principal din sarea iodată, din peștele de mare și fructele de mare, din lactate și din ouă. Cantitatea din legume și cereale depinde de solul pe care au crescut, iar în multe zone din Europa solul are puțin iod, de aceea sarea iodată contează.</p>
<p>O recenzie amplă despre deficitul de iod arăta că aproximativ jumătate din Europa rămânea cu un deficit ușor și că iodarea sării, monitorizată atent, este cea mai bună strategie pentru populație; aportul optim din sare iodată la adulți era estimat la 150–250 µg pe zi (${pubmed('19460960', 'Zimmermann, 2009')}).</p>
<ul>
  <li><strong>Sare iodată:</strong> sursa de bază; nu înseamnă să mănânci mai multă sare, ci să folosești sare iodată în locul celei simple.</li>
  <li><strong>Pește și fructe de mare:</strong> cele mai bogate surse obișnuite.</li>
  <li><strong>Lactate și ouă:</strong> aport constant, mai ales la cine le mănâncă zilnic.</li>
  <li><strong>Sare de mare sau sare roz:</strong> verifică eticheta, pentru că nu sunt automat iodate.</li>
</ul>

<h2 id="alge">De ce algele și kelpul cer atenție?</h2>
<p>Algele și kelpul cer atenție pentru că au mult iod, iar cantitatea diferă enorm de la o specie la alta și chiar de la un lot la altul. O porție de alge poate trece singură de limita superioară, așa că nu sunt o sursă pe care s-o poți doza sigur.</p>
<p>Analiza a 12 specii de alge a găsit între 16 µg de iod pe gram la nori și peste 8.165 µg pe gram într-o probă de granule de kelp; iodul se pierde și la gătit, deci conținutul real e greu de estimat (${pubmed('15588380', 'Teas și colab., 2004')}).</p>
<p>Într-o analiză a 96 de produse cu alge, suplimentele aveau între 5 și 5.600 µg de iod pe doza zilnică, iar la 54 de produse o singură porție sau doză depășea limita superioară; la mai multe produse, iodul declarat pe etichetă era inexact (${pubmed('33889064', 'Aakre și colab., 2021')}).</p>
<p>În Daily Vitamin Formula, tableta 4 conține 25 mg de alge marine kelp, iar iodul declarat în tabelul de pe tub este 50 µg pe plic, din iodură de potasiu. Pentru iod te uiți la cifra din tabel, nu la cantitatea de alge.</p>

<h2 id="sportivi">Sportivii pierd iod prin transpirație?</h2>
<p>Da, o parte din iod se pierde prin transpirație, iar la antrenamente lungi, la căldură, pierderea poate fi importantă. Asta nu înseamnă automat că sportivii au nevoie de supliment de iod; înseamnă că merită să aibă în farfurie surse sigure, ca sarea iodată, peștele și lactatele.</p>
<p>O recenzie despre pierderile de iod la efort notează că transpirația poate egala pierderile prin urină în zonele cu aport mic, dar concluzionează că nu există încă argumente pentru suplimente de iod la cei care fac sport intens (${pubmed('16175493', 'Smyth și Duntas, 2005')}).</p>
<p>Limitele dovezilor: pentru sportivi, datele sunt puține și vechi, iar recomandările EFSA nu au o valoare separată pentru cei activi. Dacă te antrenezi mult la căldură și ai simptome sau analize tiroidiene modificate, discuția e cu medicul.</p>

<h2 id="multivitamina">Iodul din Daily Vitamin Formula</h2>
<p>Un plic Daily Vitamin Formula are 50 µg de iod din iodură de potasiu, adică 33,3% din valoarea de referință, conform tabelului de pe tub. Restul iodului zilei vine din mâncare, așa că totalul rămâne, la o dietă obișnuită, mult sub limita de 600 µg.</p>
<p>Dacă iei deja un alt supliment cu iod sau cu alge, adună cifrele de pe etichete. Plicul nu se recomandă în sarcină și alăptare, perioade în care necesarul de iod crește, iar suplimentul potrivit îl alege medicul. Cum citești restul etichetei: <a href="/blogs/news/multivitamine-plicuri-alegi-formula-zilnica">multivitamine în plicuri</a>; ce reacții sunt normale: <a href="/blogs/news/multivitamine-efecte-secundare">efectele secundare ale multivitaminelor</a>. Alte produse găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

${productBox(DVF, 'Daily Vitamin Formula de la Prime Supplements: 30 de plicuri, fiecare cu 5 tablete și o capsulă; 12 vitamine și 8 minerale, între ele 50 µg de iod pe plic.', 'Comandă Daily Vitamin Formula')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Cât iod pe zi are nevoie un adult?</h3>
<p>Aproximativ 150 µg pe zi, aportul adecvat stabilit de EFSA. În sarcină și alăptare, 200 µg. Limita superioară pentru adulți este 600 µg pe zi.</p>
<h3>Ce alimente au cel mai mult iod?</h3>
<p>Algele, dar cu variații foarte mari, uneori peste limita superioară într-o singură porție. Pentru un aport constant contează sarea iodată, peștele de mare, fructele de mare și lactatele.</p>
<h3>Pot lua iod dacă am probleme cu tiroida?</h3>
<p>Doar dacă îți spune medicul endocrinolog. Atât lipsa, cât și excesul de iod pot încurca tiroida, iar tratamentele pentru tiroidă se ajustează după analize.</p>
<h3>Kelpul din multivitamine aduce mult iod?</h3>
<p>Depinde de produs, de aceea cauți iodul în tabel, nu cantitatea de alge. În Daily Vitamin Formula sunt 25 mg de kelp, iar iodul declarat este 50 µg pe plic.</p>`;

const SOURCES = sources([
  src('EFSA Panel on Dietetic Products, Nutrition and Allergies (NDA). Scientific Opinion on Dietary Reference Values for iodine. EFSA J. 2014;12(5):3660.', '42125360', '10.2903/j.efsa.2014.3660'),
  src('Zimmermann MB. Iodine deficiency. Endocr Rev. 2009;30(4):376-408.', '19460960', '10.1210/er.2009-0011'),
  src('Teas J și colab. Variability of iodine content in common commercially available edible seaweeds. Thyroid. 2004;14(10):836-41.', '15588380', '10.1089/thy.2004.14.836'),
  src('Aakre I și colab. Commercially available kelp and seaweed products – valuable iodine source or risk of excess intake? Food Nutr Res. 2021;65.', '33889064', '10.29219/fnr.v65.7584'),
  src('Smyth PP, Duntas LH. Iodine uptake and loss – can frequent strenuous exercise induce iodine deficiency? Horm Metab Res. 2005;37(9):555-8.', '16175493', '10.1055/s-2005-870423'),
  'EFSA. Overview on Tolerable Upper Intake Levels as derived by the Scientific Committee on Food (SCF) and the EFSA Panel on Dietetic Products, Nutrition and Allergies (NDA), versiunea 11, august 2025 (rândul pentru iod: SCF, 2003).',
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'multivitamine-plicuri-alegi-formula-zilnica', title: 'Multivitamine în plicuri: cum alegi formula zilnică', img: 'https://primesupplements.ro/cdn/shop/articles/blog-multivitamine-plicuri-alegi-formula-zilnica-din-sedinta-foto-produse-prime-health-instant-oats-gantera-2.jpg?v=1793885801', summary: 'Ce verifici pe etichetă și cum citești %VNR la o multivitamină.' },
  { handle: 'multivitamine-efecte-secundare', title: 'Multivitamine: efecte secundare normale și semne de alarmă', img: 'https://primesupplements.ro/cdn/shop/articles/blog-magneziu-glicinat-daily-vitamin-formula-natural-vs-1779433359051.png?v=1796935039', summary: 'Reacții normale și semne de alarmă la multivitamine, plus ce aduc plicurile zilnice.' },
]);

const META = {
  handle: 'iod-ce-este-surse-cat-pe-zi',
  title: 'Iod: ce este, din ce alimente îl iei și cât pe zi',
  seoTitle: 'Iod: ce este, din ce alimente îl iei și cât pe zi',
  seoDesc: 'Iod: ce este, ce face pentru tiroidă, cât pe zi (150 µg la adulți, 200 µg în sarcină), din ce alimente îl iei și de ce algele și kelpul cer atenție.',
  summary: 'Iodul este mineralul din care tiroida își face hormonii. EFSA recomandă adulților 150 µg pe zi, iar în sarcină și alăptare 200 µg; sursele de bază sunt sarea iodată, peștele și lactatele, iar algele au cantități foarte variabile.',
  keyword: 'iod',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ce-este:iod-surse-cat-pe-zi'],
  imageAlt: 'Pește, ouă, iaurt și o solniță cu sare iodată lângă plicuri Daily Vitamin Formula pe o masă de bucătărie',
  intrebariRadar: ['Cât iod pe zi?', 'Iod ce este și din ce alimente îl iei'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'previne', 'detox'], ['garantat', 'cel mai bun']);
