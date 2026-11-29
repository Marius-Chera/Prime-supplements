// Grupul „retenția de apă”, seria a 2-a (29.11.2026): 6 articole NOI în jurul studiilor PubMed.
// Marius (29.11): „fă și pe Pinterest articolele, iar în jurul studiilor de pe PubMed fă încă o serie de 3–5 articole noi… despre retenția
//   de apă și efectul diuretic al produselor noastre”, apoi „6 articole noi, toate azi, perfecte, cu scor 100/100 și studii PubMed”.
// Regula rămâne varianta STRICTĂ (Marius, 29.11): plantele nu primesc efecte; studiile se prezintă ca informație despre plantă, cu limite,
//   nu ca efect al produsului; mențiuni doar pentru potasiu, magneziu, vitamina C (Reg. 432/2012).
// Studii verificate azi cu get_article_metadata (PubMed): 24723963, 35168030, 37207877, 35809378 (coada-calului); 19678785, 37446683,
//   25858507, 23472485 (păpădie); 22846075, 22789797, 18620498 (ortosifon); 12522584, 35809378, 36014458, 29518971 (urzică, ienupăr);
//   9861593, 25540137, 26404370, 30880352 (magneziu); 21845193, 9861593, 30880352, 16203653 (menstruație).
// Fapte de produs: vezi build-retentie.mjs (Admin API, 29.11.2026). Magneziu bisglicinat: 300 mg bisglicinat/capsulă = 21,52% VNR, 3 capsule/zi.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../lot4-articole-noi-2026-11-28/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CDN = 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/';
const WO_CAPS = { handle: 'water-out-120-caps', title: 'Water Out – 120 capsule cu extracte din plante', img: CDN + '01_WATEROUT_120caps_front.jpg?v=1794828861' };
const WO_TINC = { handle: 'water-out-500-ml', title: 'Water Out – tinctură din plante, 500 ml', img: CDN + '01_WATEROUT_500ml_front.jpg?v=1794828908' };
const MAG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: CDN + '01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };
const boxCaps = () => productBox(WO_CAPS, 'Extracte din 8 plante (păpădie 400 mg, mesteacăn, sparanghel, coada-calului 200 mg, ortosifon 200 mg și altele), plus 375 mg de potasiu, 75 mg de magneziu și 80 mg de vitamina C la 3 capsule. Conține ceai verde și sinefrină: nu se ia sub 18 ani, în sarcină sau alăptare.', 'Vezi Water Out capsule');
const boxTinc = () => productBox(WO_TINC, 'Tinctură 1:6 din 8 plante: coada-calului, mesteacăn, ienupăr, păpădie (câte 15%), urzică, brusture, sânziene, afin (câte 10%). O linguriță diluată în 100 ml de apă, de 3–4 ori pe zi, pe stomacul gol. Fără stimulente declarate, cu 30% alcool.', 'Vezi Water Out tinctură');
const boxMag = () => productBox(MAG, 'Magneziu bisglicinat și malat, în capsule vegetale: 3 capsule pe zi aduc aproximativ 64,5% din valoarea nutrițională de referință pentru magneziu, conform etichetei.', 'Vezi magneziul bisglicinat');
const R = {
  central: { handle: 'ceai-diuretic-sfatul-medicului-cauze-retentie-apa', title: 'Ceai diuretic: ce plante se folosesc și când mergi la medic', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-sfatul-medicului-cauze-retentie-apa-solutii-2026-1773324963902_ac1338e8-9502-4cd2-8827-13162981689e.png?v=1792124657', summary: 'Păpădie, mesteacăn, coada-calului: ce sunt plantele din ceaiurile diuretice și ce știm despre ele.' },
  diuretice: { handle: 'diuretice-naturale-alimente-bauturi', title: 'Diuretice naturale: alimente și băuturi, ce spun studiile', img: CDN + 'sedinta-foto-sala-shaker-prime-prosop-4.jpg?v=1794335673', summary: 'Cât de diuretice sunt cafeaua, ceaiul și alcoolul și ce alimente au multă apă și potasiu.' },
  forme: { handle: 'water-out-capsule-tinctura-forma-alegi', title: 'Water Out capsule sau tinctură: ce formă alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-water-out-capsule-tinctura-forma-alegi.jpg?v=1794573045', summary: 'Două rețete diferite: plante, minerale, stimulente și alcool, comparate pe etichetă.' },
  potasiu: { handle: 'potasiu-si-retentia-de-apa', title: 'Potasiul și apa din corp: ce face și cât îți trebuie', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-suplimente-potasiu-alimentatie-calatorii-2026-1776206864825_3b7f8204-c1e4-47d5-ab4b-931df9112d77.png?v=1795904631', summary: 'Cât potasiu îți trebuie pe zi, din ce alimente îl iei și cine întreabă medicul înainte.' },
  sare: { handle: 'sarea-si-retentia-de-apa-cat-sodiu', title: 'Sarea și retenția de apă: cât sodiu e prea mult', img: CDN + 'sedinta-foto-sala-produse-potassium-complex-l-carnitina-1.jpg?v=1794336094', summary: 'Cum ține sodiul apa în corp, cât e prea mult și unde se ascunde sarea.' },
  magneziu: { handle: 'magneziul-si-retentia-de-apa', title: 'Magneziul și retenția de apă: ce arată studiile', img: CDN + 'magneziu-3-product1.png?v=1746429246', summary: 'Ce face magneziul în echilibrul electroliților și ce a găsit testul din faza premenstruală.' },
};
const FORB = ['elimină apa', 'scapi de apă', 'dezumfl', 'slăb', 'kilogram', 'cântar', 'arde', 'vindec'];
const META_FORB = ['slăb', 'elimin', 'garant', 'dezumfl', 'vindec'];
const PLANT_EU = `<p>În UE, plantele nu au mențiuni de sănătate autorizate: cererile pentru ele sunt încă „în așteptare”. De aceea, la Prime Supplements nu atribuim efecte plantelor, nici în texte, nici pe etichete. Rezultatele de mai sus spun ce s-a observat la un anumit extract, într-o anumită doză, nu ce face un produs anume.</p>`;
const WARN_PLANT = `<li>sarcină, alăptare și copii: nu;</li>
  <li>boli de inimă sau de rinichi, mai ales dacă ți s-a spus să reduci lichidele: doar cu medicul;</li>
  <li>medicamente diuretice, pentru tensiune, litiu sau anticoagulante: întreabă medicul sau farmacistul înainte;</li>
  <li>umflarea care apare brusc, doar la un picior sau cu lipsă de aer: mergi la medic, nu la ceai.</li>`;

// ───────────── 1. Coada-calului ─────────────
{
const SHORT = shortBox([
  'Coada-calului (Equisetum arvense) este o plantă folosită tradițional în ceaiuri pentru urinare; e una dintre puținele plante „diuretice” testate în <a href="#studii">studii dublu-orb</a> pe oameni.',
  'Într-un <a href="#studii">studiu dublu-orb</a> pe 36 de bărbați, 900 mg pe zi de extract standardizat au crescut urina mai mult decât placebo, aproape cât un diuretic medicament, în 4 zile.',
  'Dovezile sunt puține, pe perioade scurte și pe extracte anume; rezultatele nu se transferă automat la un ceai sau la un supliment.',
  'Nu se folosește fără medic în sarcină, la boli de inimă sau de rinichi ori împreună cu medicamente diuretice.',
]);
const BODY = `<p><strong>Coada-calului (Equisetum arvense) este o plantă cu tulpini verzi, segmentate, bogată în siliciu și flavonoide, folosită tradițional în ceaiuri și tincturi pentru urinare.</strong> Spre deosebire de multe plante „diuretice”, coada-calului are câteva <a href="#studii">studii controlate pe oameni</a>. Mai jos sunt rezultatele lor, cu limite, plus cum o găsești în produse și cine nu ar trebui să o folosească. Pentru tabelul cu toate plantele din ceaiurile diuretice, vezi ghidul despre <a href="/blogs/news/ceai-diuretic-sfatul-medicului-cauze-retentie-apa">ceaiul diuretic</a>.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este coada-calului</a></li>
  <li><a href="#studii">Ce spun studiile pe oameni</a></li>
  <li><a href="#tensiune">Studiul despre tensiunea arterială</a></li>
  <li><a href="#produse">Coada-calului în ceai, tinctură și capsule</a></li>
  <li><a href="#precautii">Cine nu o folosește</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este coada-calului</h2>
<p>Coada-calului este o plantă perenă din familia Equisetaceae, înrudită cu ferigile, care crește prin locuri umede. Se folosesc părțile aeriene (tulpinile verzi de vară). O recenzie din 2023 a adunat 229 de compuși identificați în speciile de Equisetum, mai ales flavonoide, și a notat că majoritatea efectelor descrise vin din laborator și de la animale (${pubmed('37207877', 'Sureshkumar și colab., 2023')}).</p>
<p>Tradițional, coada-calului e folosită în ceaiuri „pentru rinichi” și pentru urinare. Aici contează diferența dintre folosire tradițională și efect dovedit: prima înseamnă că oamenii au folosit planta mult timp, a doua cere teste controlate.</p>

<h2 id="studii">Ce spun studiile pe oameni</h2>
<p>Cel mai citat studiu e un studiu clinic randomizat, dublu-orb, făcut pe 36 de bărbați sănătoși. Fiecare a luat pe rând, câte 4 zile, 900 mg pe zi de extract uscat standardizat de coada-calului, placebo și hidroclorotiazidă 25 mg (un diuretic medicament), cu pauze de 10 zile între ele. Extractul a crescut urina mai mult decât placebo, la un nivel echivalent cu medicamentul, fără schimbări importante ale electroliților, iar analizele nu au arătat probleme (${pubmed('24723963', 'Carneiro și colab., 2014')}).</p>
<p>Un studiu din 2022 a dat timp de 7 zile extracte din mai multe plante unor voluntari sănătoși (câte 10 pe grup). Extractul apos de coada-calului a crescut în urină o proteină naturală a rinichiului (uromodulina) de până la 3 ori, iar electroliții din urină au indicat și un efect diuretic (${pubmed('35809378', 'Mo și colab., 2022')}).</p>
${table(['Lucrare', 'Cine', 'Ce s-a dat', 'Ce s-a găsit'], [
  ['Carneiro 2014', '36 de bărbați sănătoși', '900 mg/zi extract uscat, 4 zile', 'mai multă urină decât placebo, echivalent cu hidroclorotiazida'],
  ['Mo 2022', '10 voluntari pe grup', 'extract apos, 7 zile', 'uromodulina din urină de până la 3 ori mai mare'],
  ['Carneiro 2022', '58 de pacienți cu tensiune ușor crescută', '900 mg/zi extract uscat, 3 luni', 'tensiune scăzută cât cu hidroclorotiazida'],
])}
<p>Limitele: puțini participanți, perioade scurte, extracte standardizate anume. Un ceai făcut acasă sau un produs cu altă doză nu se poate compara direct.</p>

${boxTinc()}

<h2 id="tensiune">Studiul despre tensiunea arterială</h2>
<p>Același grup de cercetători a comparat, timp de 3 luni, 900 mg pe zi de extract de coada-calului cu hidroclorotiazida 25 mg la 58 de pacienți cu hipertensiune de gradul I. Tensiunea a scăzut în medie cu 12,6 mmHg (sistolică) și 8,1 mmHg (diastolică), fără diferență semnificativă față de medicament și cu efecte adverse rare în ambele grupuri (${pubmed('35168030', 'Carneiro și colab., 2022')}).</p>
<p>Atenție la cum citești asta: hipertensiunea e o boală de care se ocupă medicul. Rezultatul nu înseamnă că tratamentul se poate înlocui cu o plantă. Dacă ai tensiune mare, nu schimba nimic fără medic.</p>

<h2 id="produse">Coada-calului în ceai, tinctură și capsule</h2>
<p>Coada-calului se găsește în trei forme: ceai (plantă uscată), tinctură (extract în alcool și apă) și capsule cu extract uscat. Cantitatea de plantă diferă mult între ele.</p>
<ul>
  <li><a href="/products/water-out-500-ml">Water Out tinctură din plante</a>: coada-calului, părți aeriene, reprezintă 15% din amestecul de 8 plante, în extract 1:6; se ia câte o linguriță (5 ml) diluată, de 3–4 ori pe zi.</li>
  <li><a href="/products/water-out-120-caps">Water Out capsule</a>: 200 mg de extract de coada-calului la 3 capsule, alături de alte 7 plante, potasiu (375 mg), magneziu (75 mg) și vitamina C. Potasiul contribuie la funcționarea normală a sistemului muscular, iar magneziul contribuie la echilibrul electrolitic (${REG}).</li>
</ul>
<p>Doza din capsule (200 mg) e mai mică decât cea testată (900 mg), iar extractul e altul. Am scris despre diferențele dintre cele două forme în <a href="/blogs/news/water-out-capsule-tinctura-forma-alegi">Water Out capsule sau tinctură</a>.</p>
${PLANT_EU}

${boxCaps()}

<h2 id="precautii">Cine nu o folosește</h2>
<p>Coada-calului a fost bine tolerată pe termen scurt în testele de mai sus, dar nu e pentru oricine:</p>
<ul>
  ${WARN_PLANT}
</ul>
<p>Pentru senzația obișnuită de apă reținută (după o masă sărată, după o zi lungă pe scaun) contează mai mult obiceiurile; le găsești în ghidul despre <a href="/blogs/news/diuretice-naturale-alimente-bauturi">diuretice naturale din alimente și băuturi</a>.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Coada-calului are efect diuretic?</h3>
<p>Într-un <a href="#studii">studiu dublu-orb</a> pe 36 de bărbați, 900 mg pe zi de extract standardizat au crescut urina mai mult decât placebo. E un singur test mic, pe 4 zile, iar în UE planta nu are o mențiune de sănătate autorizată.</p>
<h3>Cât timp se poate lua coada-calului?</h3>
<p>Testele au durat de la 4 zile la 3 luni. Pentru un supliment, urmezi doza și durata de pe etichetă; pentru folosire mai lungă, întreabă medicul.</p>
<h3>Ceaiul de coada-calului e la fel ca extractul testat?</h3>
<p>Nu. S-au folosit extracte standardizate, într-o doză fixă. Un ceai are o cantitate variabilă de compuși, în funcție de plantă și de cum îl prepari.</p>
<h3>Pot lua coada-calului dacă iau pastile de tensiune?</h3>
<p>Doar după ce întrebi medicul. Planta a fost comparată chiar cu un diuretic medicament, așa că se poate adăuga la efectul tratamentului.</p>
<h3>În ce produs Prime Supplements e coada-calului?</h3>
<p>În ambele forme Water Out: în tinctură (15% din amestecul de plante) și în capsule (200 mg la 3 capsule).</p>

<p>Toate produsele din gama Prime Health sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;
const SOURCES = sources([
  src('Carneiro DM și colab. Randomized, Double-Blind Clinical Trial to Assess the Acute Diuretic Effect of Equisetum arvense (Field Horsetail) in Healthy Volunteers. Evid Based Complement Alternat Med. 2014;2014:760683.', '24723963', '10.1155/2014/760683'),
  src('Carneiro DM și colab. Antihypertensive effect of Equisetum arvense L.: a double-blind, randomized efficacy and safety clinical trial. Phytomedicine. 2022;99:153955.', '35168030', '10.1016/j.phymed.2022.153955'),
  src('Mo B, Sendker J, Herrmann F și colab. Aqueous extract from Equisetum arvense stimulates the secretion of Tamm-Horsfall protein in human urine after oral intake. Phytomedicine. 2022;104:154302.', '35809378', '10.1016/j.phymed.2022.154302'),
  src('Sureshkumar J și colab. Genus Equisetum L: Taxonomy, toxicology, phytochemistry and pharmacology. J Ethnopharmacol. 2023;314:116630.', '37207877', '10.1016/j.jep.2023.116630'),
  SRC_REG432,
]);
const META = {
  handle: 'coada-calului-ce-este-ce-spun-studiile',
  title: 'Coada-calului: ce este și ce spun studiile pe oameni',
  seoTitle: 'Coada-calului: ce este și ce spun studiile pe oameni',
  seoDesc: 'Coada-calului (Equisetum arvense): ce este, ce au găsit studiile dublu-orb pe oameni, în ce produse o găsești și cine nu ar trebui să o folosească.',
  summary: 'Coada-calului este o plantă folosită tradițional pentru urinare și una dintre puținele testate în studii dublu-orb pe oameni. Rezultatele sunt pe extracte anume și pe perioade scurte; în sarcină, la boli de inimă sau rinichi se folosește doar cu medicul.',
  keyword: 'coada-calului',
  imageAlt: 'Coada-calului în suplimente: flaconul negru Water Out cu 120 de capsule cu extracte din plante, potasiu și magneziu',
  image: CDN + '01_WATEROUT_120caps_front.jpg?v=1794828861',
  tags: ['Sănătate', 'hub:prime-health', 'intent:ce-este:coada-calului'],
};
write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, related([R.central, R.diuretice])], FORB, META_FORB);
}

// ───────────── 2. Păpădia ─────────────
{
const SHORT = shortBox([
  'Păpădia (Taraxacum officinale) este o plantă comună, folosită tradițional pentru digestie și urinare; se folosesc frunzele și rădăcina.',
  'Singurul <a href="#studii">studiu pe oameni</a> despre urinare a avut 17 voluntari, fără grup placebo: frecvența urinării a crescut după prima doză de extract din frunze.',
  'Recenziile notează că majoritatea efectelor descrise vin din laborator și că testele clinice lipsesc.',
  'Păpădia poate da alergii la cine e sensibil la plante din familia margaretei; în sarcină, la boli de rinichi sau cu medicamente diuretice, întreabă medicul.',
]);
const BODY = `<p><strong>Păpădia (Taraxacum officinale) este o plantă din familia margaretei, folosită de secole în medicina tradițională: frunzele, ca diuretic ușor, iar rădăcina, pentru digestie.</strong> Testele pe oameni sunt însă foarte puține. Mai jos e ce s-a testat cu adevărat, ce conține planta, cum o găsești în produse și cine o evită. Despre celelalte plante din ceaiurile diuretice am scris în ghidul despre <a href="/blogs/news/ceai-diuretic-sfatul-medicului-cauze-retentie-apa">ceaiul diuretic</a>.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este păpădia și ce conține</a></li>
  <li><a href="#studii">Studiul pe oameni despre urinare</a></li>
  <li><a href="#recenzii">Ce spun recenziile</a></li>
  <li><a href="#frunze-radacina">Frunze sau rădăcină: care e diferența</a></li>
  <li><a href="#siguranta">Siguranță și cine o evită</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este păpădia și ce conține</h2>
<p>Păpădia crește aproape peste tot în Europa. Frunzele tinere se mănâncă în salate, iar rădăcina prăjită se folosește ca înlocuitor de cafea. Planta conține lactone sescviterpenice (responsabile de gustul amar), compuși fenolici, flavonoide, triterpene, steroli și inulină în rădăcină (${pubmed('37446683', 'Fan și colab., 2023')}). Frunzele sunt bogate și în potasiu, ceea ce se discută des ca explicație pentru folosirea tradițională „pentru apă”.</p>

<h2 id="studii">Studiul pe oameni despre urinare</h2>
<p>Studiul cel mai citat e un studiu pilot din 2009: 17 voluntari au notat timp de două zile cât beau și cât urinează, apoi au luat într-o zi 3 doze de câte 8 ml de extract hidroalcoolic din frunze proaspete de păpădie. Frecvența urinării a crescut semnificativ în cele 5 ore de după prima doză, iar raportul dintre urina eliminată și lichidele băute a crescut după a doua doză. A treia doză nu a mai schimbat nimic (${pubmed('19678785', 'Clare și colab., 2009')}).</p>
${table(['Ce', 'Detaliu'], [
  ['Participanți', '17 voluntari'],
  ['Ce au luat', '3 × 8 ml extract hidroalcoolic din frunze proaspete, o singură zi'],
  ['Rezultat', 'mai multe urinări după doza 1, raport urină/lichide mai mare după doza 2'],
  ['Limite', 'fără grup placebo, o singură zi, date notate de participanți'],
])}
<p>Autorii au scris că rezultatul e promițător și că e nevoie de alte teste. De atunci, puține au urmat. Într-un studiu din 2022 pe voluntari sănătoși (câte 10 pe grup, 7 zile), extractul de păpădie a fost testat alături de alte plante, iar dintre ele doar coada-calului a crescut clar uromodulina din urină (${pubmed('35809378', 'Mo și colab., 2022')}).</p>

${boxCaps()}

<h2 id="recenzii">Ce spun recenziile</h2>
<p>O recenzie etnofarmacologică din 2015 a constatat că păpădia e cercetată mult în laborator, dar că interesul pentru teste clinice pe oameni e scăzut și că sub 1% din cele peste 2.500 de specii de Taraxacum au fost analizate (${pubmed('25858507', 'Martinez și colab., 2015')}). Recenzia din 2023 enumeră multe efecte de laborator, dar subliniază că aplicațiile clinice sunt încă de demonstrat (${pubmed('37446683', 'Fan și colab., 2023')}).</p>
${PLANT_EU}

<h2 id="frunze-radacina">Frunze sau rădăcină: care e diferența</h2>
<p>Tradițional, frunzele se folosesc „pentru urinare”, iar rădăcina „pentru digestie”, adică exact ce găsești în cele două forme Water Out:</p>
<ul>
  <li><a href="/products/water-out-120-caps">Water Out capsule</a>: 400 mg de extract din <strong>rădăcină</strong> de păpădie (cu 8 mg de inulină) la 3 capsule, cea mai mare cantitate dintre cele 8 plante. Capsulele au și 375 mg de potasiu și 75 mg de magneziu; potasiul contribuie la funcționarea normală a sistemului muscular, iar magneziul contribuie la echilibrul electrolitic (${REG}).</li>
  <li><a href="/products/water-out-500-ml">Water Out tinctură din plante</a>: <strong>frunze</strong> de păpădie, 15% din amestecul de 8 plante, în extract 1:6; se ia câte o linguriță (5 ml) diluată, de 3–4 ori pe zi.</li>
</ul>
<p>Cum le alegi după ce trebuie să eviți (stimulente, alcool) am explicat în <a href="/blogs/news/water-out-capsule-tinctura-forma-alegi">Water Out capsule sau tinctură</a>.</p>

${boxTinc()}

<h2 id="siguranta">Siguranță și cine o evită</h2>
<p>O analiză a recenziilor sistematice despre efectele adverse ale plantelor a încadrat păpădia la efecte „moderate”, cele mai cunoscute fiind reacțiile alergice și disconfortul digestiv (${pubmed('23472485', 'Posadzki și colab., 2013')}). Practic:</p>
<ul>
  <li>alergie la plante din familia margaretei (mușețel, arnică, ambrozie): evită păpădia;</li>
  ${WARN_PLANT}
</ul>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Păpădia are efect diuretic?</h3>
<p>Un <a href="#studii">studiu pilot</a> cu 17 voluntari a găsit mai multe urinări după un extract din frunze, dar fără grup placebo. Dovezile sunt slabe, iar în UE păpădia nu are o mențiune de sănătate autorizată.</p>
<h3>Ce parte a păpădiei se folosește?</h3>
<p>Frunzele, tradițional pentru urinare, și rădăcina, tradițional pentru digestie. Capsulele Water Out au extract din rădăcină, tinctura are frunze.</p>
<h3>Ceaiul de păpădie se poate bea zilnic?</h3>
<p>Ca aliment, frunzele de păpădie se mănâncă de mult. Pentru extracte și ceaiuri concentrate, respectă doza de pe ambalaj și întreabă medicul dacă ai boli cronice sau iei tratament.</p>
<h3>Cine nu ar trebui să ia păpădie?</h3>
<p>Persoanele alergice la plante din familia margaretei, femeile însărcinate sau care alăptează și cei cu boli de rinichi sau care iau diuretice, fără acordul medicului.</p>

<p>Toate produsele din gama Prime Health sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;
const SOURCES = sources([
  src('Clare BA, Conroy RS, Spelman K. The diuretic effect in human subjects of an extract of Taraxacum officinale folium over a single day. J Altern Complement Med. 2009;15(8):929-34.', '19678785', '10.1089/acm.2008.0152'),
  src('Fan M, Zhang X, Song H și colab. Dandelion (Taraxacum Genus): A Review of Chemical Constituents and Pharmacological Effects. Molecules. 2023;28(13):5022.', '37446683', '10.3390/molecules28135022'),
  src('Martinez M, Poirrier P, Chamy R și colab. Taraxacum officinale and related species—An ethnopharmacological review and its potential as a commercial medicinal plant. J Ethnopharmacol. 2015;169:244-62.', '25858507', '10.1016/j.jep.2015.03.067'),
  src('Posadzki P, Watson LK, Ernst E. Adverse effects of herbal medicines: an overview of systematic reviews. Clin Med (Lond). 2013;13(1):7-12.', '23472485', '10.7861/clinmedicine.13-1-7'),
  src('Mo B, Sendker J, Herrmann F și colab. Aqueous extract from Equisetum arvense stimulates the secretion of Tamm-Horsfall protein in human urine after oral intake. Phytomedicine. 2022;104:154302.', '35809378', '10.1016/j.phymed.2022.154302'),
  SRC_REG432,
]);
const META = {
  handle: 'papadia-ce-este-ce-spun-studiile',
  title: 'Păpădia: ce este, ce conține și ce spun studiile',
  seoTitle: 'Păpădia: ce este, frunze sau rădăcină, ce spun studiile',
  seoDesc: 'Păpădia (Taraxacum officinale): ce conține, ce a găsit singurul studiu pe oameni despre urinare, frunze sau rădăcină, alergii și cine nu ar trebui să o ia.',
  summary: 'Păpădia este o plantă folosită tradițional pentru urinare (frunzele) și digestie (rădăcina). Singurul studiu pe oameni despre urinare a avut 17 voluntari și niciun grup placebo, așa că dovezile sunt slabe; alergicii la plante din familia margaretei o evită.',
  keyword: 'papadia',
  imageAlt: 'Păpădia în suplimente: flaconul Water Out cu 120 de capsule cu extracte din plante, din față',
  image: CDN + 'WATER-out_120-Caps_-153g_80x205_fea92b9e-92d5-4754-a6a8-d9a8a6e19ba5.jpg?v=1746428886',
  tags: ['Sănătate', 'hub:prime-health', 'intent:ce-este:papadie'],
};
write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, related([R.central, R.forme])], FORB, META_FORB);
}

// ───────────── 3. Ortosifon ─────────────
{
const SHORT = shortBox([
  'Ortosifonul (Orthosiphon stamineus sau aristatus), numit și „ceai de Java” sau „mustața pisicii”, este o plantă din Asia de Sud-Est folosită tradițional pentru rinichi și urinare.',
  'O <a href="#cercetari">recenzie</a> descrie efecte diuretice, mai ales în laborator și la animale; testele pe oameni sunt puține.',
  'Un <a href="#oameni">studiu randomizat</a> a testat un produs combinat cu ortosifon la pacienți cu tensiune mare, deci rezultatul nu e doar al plantei.',
  'În UE ortosifonul nu are mențiuni autorizate; în sarcină, la boli de rinichi sau cu medicamente, întrebi medicul.',
]);
const BODY = `<p><strong>Ortosifonul este o plantă din familia mentei, cu flori albe și stamine lungi ca niște mustăți, folosită tradițional în Indonezia, Malaezia și apoi în Europa ca „ceai de Java” pentru rinichi și urinare.</strong> Numele botanice sunt Orthosiphon stamineus și Orthosiphon aristatus (sinonime). Mai jos: ce conține, ce s-a cercetat, cum îl găsești în produse și cine îl evită. Pentru alte plante folosite în ceaiuri, vezi ghidul despre <a href="/blogs/news/ceai-diuretic-sfatul-medicului-cauze-retentie-apa">ceaiul diuretic</a>.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este ortosifonul</a></li>
  <li><a href="#cercetari">Ce spune recenzia de referință</a></li>
  <li><a href="#oameni">Testele pe oameni</a></li>
  <li><a href="#produse">Ortosifonul în suplimente</a></li>
  <li><a href="#precautii">Cine îl evită</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este ortosifonul</h2>
<p>Se folosesc frunzele, uscate pentru ceai sau transformate în extract. Frunzele conțin flavonoide metoxilate (sinensetina e cea folosită pentru standardizarea extractelor), acid rosmarinic, terpenoide și uleiuri esențiale. Pe etichete apare des cantitatea de sinensetină: de exemplu, în Water Out capsule, extractul de ortosifon e standardizat la 0,2% sinensetină.</p>

<h2 id="cercetari">Ce spune recenzia de referință</h2>
<p>O recenzie amplă despre ortosifon a adunat folosirile tradiționale, compușii și efectele descrise: în modele de laborator și pe animale, planta a avut activitate diuretică, de scădere a acidului uric, de protecție a rinichilor și antioxidantă. Autorii concluzionează că planta merită teste clinice, adică pe oameni, care încă lipsesc în mare parte (${pubmed('22846075', 'Ameer și colab., 2012')}).</p>
${table(['Tip de dovadă', 'Ce există', 'Cât de mult contează'], [
  ['Laborator și animale', 'efect diuretic, acid uric, rinichi', 'arată mecanisme, nu efect la om'],
  ['Teste mici pe oameni', 'prevenția calculilor renali, preliminar', 'puține și vechi'],
  ['Test randomizat', 'produs combinat, tensiune și metabolism', 'nu se știe ce a făcut ortosifonul singur'],
  ['Mențiuni UE', 'niciuna autorizată', 'nu se atribuie efecte'],
])}

${boxCaps()}

<h2 id="oameni">Testele pe oameni</h2>
<p>O analiză a plantelor din medicina ayurvedică folosite pentru pietrele la rinichi a găsit 7 teste pe oameni pentru 9 plante; ortosifonul a fost printre cele evaluate în teste clinice preliminare de prevenție a calculilor (${pubmed('18620498', 'Kieley și colab., 2008')}). Preliminar înseamnă teste mici, adesea fără grup de comparație bun.</p>
<p>Un studiu clinic randomizat a testat un produs combinat care conținea extract de frunze de ortosifon la pacienți cu tensiune mare și grăsimi crescute în sânge, care luau deja medicamente pentru tensiune (${pubmed('22789797', 'Cicero și colab., 2012')}). Pentru că produsul avea mai multe ingrediente, rezultatul nu poate fi pus pe seama ortosifonului.</p>
<p>Concluzia sinceră: ortosifonul are multă tradiție, date bune de laborator și foarte puține date clinice. Nu avem voie și nici motiv să-i promitem un efect.</p>

<h2 id="produse">Ortosifonul în suplimente</h2>
<p>La Prime Supplements, ortosifonul se găsește în <a href="/products/water-out-120-caps">Water Out capsule</a>: 200 mg de extract din frunze, cu 0,4 mg de sinensetină, la 3 capsule, alături de păpădie, mesteacăn, sparanghel, coada-calului, frasin, ceai verde și Citrus aurantium. Capsulele aduc și 375 mg de potasiu și 75 mg de magneziu; potasiul contribuie la funcționarea normală a sistemului muscular, iar magneziul contribuie la echilibrul electrolitic (${REG}).</p>
<p><a href="/products/water-out-500-ml">Water Out tinctură din plante</a> nu conține ortosifon: rețeta ei are coada-calului, mesteacăn, ienupăr, păpădie, urzică, brusture, sânziene și afin. Diferențele complete sunt în <a href="/blogs/news/water-out-capsule-tinctura-forma-alegi">Water Out capsule sau tinctură</a>.</p>
${PLANT_EU}

<h2 id="precautii">Cine îl evită</h2>
<ul>
  ${WARN_PLANT}
  <li>capsulele Water Out au și ceai verde și sinefrină: nu le combini în aceeași zi cu alte produse cu cofeină sau sinefrină.</li>
</ul>
<p>Pentru senzația obișnuită de apă reținută, mai importante sunt sarea și mișcarea; vezi <a href="/blogs/news/sarea-si-retentia-de-apa-cat-sodiu">sarea și retenția de apă</a>.</p>

${boxTinc()}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este ceaiul de Java?</h3>
<p>Este numele popular al ceaiului din frunze de ortosifon (Orthosiphon stamineus), o plantă din Asia de Sud-Est folosită tradițional pentru rinichi și urinare.</p>
<h3>Ortosifonul are efect diuretic?</h3>
<p>Efectul diuretic apare în <a href="#cercetari">datele din laborator și de la animale</a>. La oameni datele sunt puține, iar în UE planta nu are o mențiune de sănătate autorizată.</p>
<h3>Ce înseamnă sinensetina de pe etichetă?</h3>
<p>Este un flavonoid din ortosifon folosit ca marker de calitate: arată că extractul are o cantitate constantă din compușii plantei. În Water Out capsule, 3 capsule aduc 0,4 mg de sinensetină.</p>
<h3>Pot lua ortosifon dacă am pietre la rinichi?</h3>
<p>Doar cu acordul medicului. Pietrele la rinichi sunt o problemă medicală, iar testele cu ortosifon pe acest subiect sunt preliminare.</p>

<p>Toate produsele din gama Prime Health sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;
const SOURCES = sources([
  src('Ameer OZ, Salman IM, Asmawi MZ și colab. Orthosiphon stamineus: traditional uses, phytochemistry, pharmacology, and toxicology. J Med Food. 2012;15(8):678-90.', '22846075', '10.1089/jmf.2011.1973'),
  src('Kieley S, Dwivedi R, Monga M. Ayurvedic medicine and renal calculi. J Endourol. 2008;22(8):1613-6.', '18620498', '10.1089/end.2008.0020'),
  src('Cicero AFG și colab. Effect of a combined nutraceutical containing Orthosiphon stamineus effect on blood pressure and metabolic syndrome components in hypertensive dyslipidaemic patients: a randomized clinical trial. Complement Ther Clin Pract. 2012;18(3):190-4.', '22789797', '10.1016/j.ctcp.2012.02.002'),
  SRC_REG432,
]);
const META = {
  handle: 'ortosifon-ceai-de-java-ce-este',
  title: 'Ortosifonul (ceaiul de Java): ce este și ce spun studiile',
  seoTitle: 'Ortosifon (ceai de Java): ce este și ce spun studiile',
  seoDesc: 'Ortosifonul sau ceaiul de Java (Orthosiphon stamineus): ce conține, ce spun cercetările și testele pe oameni, ce e sinensetina și cine nu îl folosește.',
  summary: 'Ortosifonul, numit și ceai de Java, este o plantă din Asia de Sud-Est folosită tradițional pentru rinichi și urinare. Efectele descrise vin mai ales din laborator și de la animale; pe oameni datele sunt puține, iar în UE planta nu are mențiuni autorizate.',
  keyword: 'ortosifon',
  imageAlt: 'Ortosifonul în suplimente: sportivă în echipament Prime Supplements care ține flaconul Water Out capsule, în sală',
  image: CDN + 'sedinta-foto-sala-thermo-core-water-out-2.jpg?v=1794335673',
  tags: ['Sănătate', 'hub:prime-health', 'intent:ce-este:ortosifon'],
};
write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, related([R.central, R.forme])], FORB, META_FORB);
}

// ───────────── 4. Urzica și ienupărul ─────────────
{
const SHORT = shortBox([
  'Urzica (Urtica dioica) și ienupărul (Juniperus communis) sunt două plante folosite tradițional în ceaiuri și tincturi pentru căile urinare.',
  'O <a href="#recenzii">recenzie despre plantele pentru căile urinare</a> trece urzica printre plantele diuretice tradiționale, iar ienupărul printre cele antiseptice.',
  'Datele pe oameni sunt puține: într-un <a href="#recenzii">test pe voluntari</a>, extractele de urzică și ienupăr nu au avut efectul clar găsit la coada-calului.',
  'Ienupărul nu se folosește în sarcină și nici la boli de rinichi; pentru ambele plante, cu medicamente, întrebi medicul.',
]);
const BODY = `<p><strong>Urzica și ienupărul sunt două plante folosite tradițional pentru căile urinare: frunzele de urzică, ca diuretic ușor, iar fructele de ienupăr (bacele), în ceaiuri pentru urinare și ca mirodenie.</strong> Amândouă se găsesc în tinctura Water Out. Mai jos e ce conțin, ce s-a testat, ce nu știm și cine le evită. Tabelul cu celelalte plante din ceaiuri e în ghidul despre <a href="/blogs/news/ceai-diuretic-sfatul-medicului-cauze-retentie-apa">ceaiul diuretic</a>.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#urzica">Urzica: ce este și ce conține</a></li>
  <li><a href="#ienupar">Ienupărul: ce este</a></li>
  <li><a href="#recenzii">Ce spun recenziile și testele</a></li>
  <li><a href="#tinctura">Urzica și ienupărul în tinctura Water Out</a></li>
  <li><a href="#precautii">Cine le evită</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="urzica">Urzica: ce este și ce conține</h2>
<p>Urzica este o plantă perenă care crește aproape peste tot în Europa, Asia și Africa. Frunzele tinere se mănâncă de mult, ca mâncare sau supă, iar uscate se folosesc pentru ceai. O recenzie din 2022 descrie frunzele ca foarte nutritive: conțin flavonoide (rutozid, kempferol), acizi fenolici, aminoacizi, carotenoide și minerale (${pubmed('36014458', 'Devkota și colab., 2022')}). Autorii notează că e nevoie de teste clinice pentru efectele descrise.</p>
<p>Atenție la confuzie: rădăcina de urzică e cercetată pentru prostată, iar frunza e cea folosită tradițional pentru urinare. Sunt părți diferite, cu folosiri diferite.</p>

<h2 id="ienupar">Ienupărul: ce este</h2>
<p>Ienupărul comun este un arbust conifer ale cărui fructe albastre-negricioase (bace) dau aroma ginului. Fructele conțin ulei esențial (cu terpene precum alfa-pinenul), flavonoide și zaharuri. Tradițional, sunt folosite în ceaiuri „pentru urinare” și pentru digestie, în cantități mici.</p>

<h2 id="recenzii">Ce spun recenziile și testele</h2>
<p>O recenzie despre plantele pentru căile urinare împarte plantele în categorii: urzica (planta, nu rădăcina) e discutată printre diureticele din plante, alături de pătrunjel și leuștean, iar ienupărul (frunzele) printre plantele antiseptice pentru urină (${pubmed('12522584', 'Yarnell, 2002')}). Recenzia descrie folosirea tradițională și datele de atunci, în mare parte mici.</p>
<p>Un test din 2022 pe voluntari sănătoși (câte 10 pe grup, 7 zile) a comparat extracte din coada-calului, leuștean, mate, ienupăr, urzică și păpădie. Doar extractul de coada-calului a crescut clar uromodulina din urină, o proteină naturală a rinichilor (${pubmed('35809378', 'Mo și colab., 2022')}). Asta nu înseamnă că urzica și ienupărul nu fac nimic, ci că nu au avut acest efect măsurat.</p>
<p>O recenzie despre plantele alimentare și pietrele la rinichi o trece pe urzică printre plantele cu dovezi preclinice și câteva clinice (${pubmed('29518971', 'Nirumand și colab., 2018')}). Pietrele la rinichi rămân însă o problemă pentru medic.</p>
${table(['Plantă', 'Parte folosită', 'Folosire tradițională', 'Dovezi la om'], [
  ['Urzică', 'frunze (pentru urinare)', 'diuretic ușor, aliment', 'puține, mici'],
  ['Urzică', 'rădăcină', 'prostată', 'cercetată separat'],
  ['Ienupăr', 'fructe (bace)', 'urinare, digestie, mirodenie', 'foarte puține'],
])}

${boxTinc()}

<h2 id="tinctura">Urzica și ienupărul în tinctura Water Out</h2>
<p><a href="/products/water-out-500-ml">Water Out tinctură din plante</a> are 8 plante în extract 1:6 (alcool și apă): coada-calului, mesteacăn, ienupăr (fructe) și păpădie (frunze), câte 15%, plus urzică (frunze), brusture (rădăcină), sânziene și afin (frunze), câte 10%. Se ia câte o linguriță diluată în 100 ml de apă, de 3–4 ori pe zi, pe stomacul gol. Tinctura are 30% alcool și nu are stimulente declarate.</p>
<p><a href="/products/water-out-120-caps">Water Out capsule</a> au altă rețetă, fără urzică și ienupăr, dar cu potasiu (375 mg), magneziu (75 mg) și vitamina C la 3 capsule. Potasiul contribuie la funcționarea normală a sistemului muscular, iar magneziul contribuie la echilibrul electrolitic (${REG}). Cum alegi între ele: <a href="/blogs/news/water-out-capsule-tinctura-forma-alegi">Water Out capsule sau tinctură</a>.</p>
${PLANT_EU}

<h2 id="precautii">Cine le evită</h2>
<ul>
  <li>ienupărul nu se folosește în sarcină și nici la boli de rinichi;</li>
  ${WARN_PLANT}
  <li>tinctura conține alcool: nu e pentru cine trebuie să evite alcoolul.</li>
</ul>
<p>Dacă te deranjează senzația de apă reținută după zile lungi pe scaun, vezi și <a href="/blogs/news/picioare-umflate-seara-cauze-cand-mergi-la-medic">picioarele umflate seara</a>.</p>

${boxCaps()}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ceaiul de urzică are efect diuretic?</h3>
<p>Frunza de urzică e folosită tradițional ca diuretic ușor și e trecută ca atare în <a href="#recenzii">recenziile despre plantele pentru căile urinare</a>. Testele pe oameni sunt puține, iar în UE planta nu are o mențiune autorizată.</p>
<h3>La ce se folosește ienupărul?</h3>
<p>Fructele de ienupăr se folosesc ca mirodenie (aroma ginului) și tradițional în ceaiuri pentru urinare și digestie, în cantități mici. Nu se folosesc în sarcină și la boli de rinichi.</p>
<h3>Ce diferență e între frunza și rădăcina de urzică?</h3>
<p>Frunza e folosită tradițional pentru urinare și ca aliment; rădăcina e cercetată separat, pentru prostată. Tinctura Water Out conține frunze de urzică.</p>
<h3>Pot lua tinctura cu urzică și ienupăr dacă iau diuretice?</h3>
<p>Doar după ce întrebi medicul. Plantele folosite pentru urinare se pot adăuga la efectul medicamentelor diuretice.</p>

<p>Toate produsele din gama Prime Health sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;
const SOURCES = sources([
  src('Yarnell E. Botanical medicines for the urinary tract. World J Urol. 2002;20(5):285-93.', '12522584', '10.1007/s00345-002-0293-0'),
  src('Mo B, Sendker J, Herrmann F și colab. Aqueous extract from Equisetum arvense stimulates the secretion of Tamm-Horsfall protein in human urine after oral intake. Phytomedicine. 2022;104:154302.', '35809378', '10.1016/j.phymed.2022.154302'),
  src('Devkota HP, Paudel KR, Khanal S și colab. Stinging Nettle (Urtica dioica L.): Nutritional Composition, Bioactive Compounds, and Food Functional Properties. Molecules. 2022;27(16):5219.', '36014458', '10.3390/molecules27165219'),
  src('Nirumand MC și colab. Dietary Plants for the Prevention and Management of Kidney Stones: Preclinical and Clinical Evidence and Molecular Mechanisms. Int J Mol Sci. 2018;19(3):765.', '29518971', '10.3390/ijms19030765'),
  SRC_REG432,
]);
const META = {
  handle: 'urzica-si-ienuparul-ce-spun-studiile',
  title: 'Urzica și ienupărul: ce sunt și ce spun studiile',
  seoTitle: 'Urzica și ienupărul: ceai, tinctură și ce spun studiile',
  seoDesc: 'Urzica și ienupărul: ce conțin, cum sunt folosite tradițional pentru urinare, ce au găsit testele pe oameni și cine nu ar trebui să le folosească.',
  summary: 'Urzica și ienupărul sunt plante folosite tradițional pentru căile urinare, frunzele de urzică ca diuretic ușor și bacele de ienupăr în ceaiuri. Testele pe oameni sunt puține; ienupărul nu se folosește în sarcină sau la boli de rinichi.',
  keyword: 'urzica',
  imageAlt: 'Urzica și ienupărul: sportivă așezată în sală, în pauza dintre serii, cu shakerul Prime Supplements în mâini',
  image: CDN + 'sedinta-foto-sala-shaker-prime-3.jpg?v=1794335673',
  tags: ['Sănătate', 'hub:prime-health', 'intent:ce-este:urzica-ienupar'],
};
write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, related([R.central, R.forme])], FORB, META_FORB);
}

// ───────────── 5. Magneziul și retenția de apă ─────────────
{
const SHORT = shortBox([
  'Magneziul și retenția de apă sunt legate prin echilibrul electroliților: magneziul este al doilea mineral din interiorul celulelor, după potasiu, și contribuie la echilibrul electrolitic (mențiune autorizată în UE).',
  'Într-un <a href="#studiu">studiu dublu-orb</a> pe 38 de femei, 200 mg de magneziu pe zi au redus simptomele premenstruale de retenție de apă abia în a doua lună.',
  'O <a href="#studiu">meta-analiză</a> nu a găsit diferențe clare de magneziu în sânge între femeile cu și fără sindrom premenstrual.',
  'Diureticele medicamente pot scădea magneziul; dacă iei un astfel de tratament, verifici cu medicul.',
]);
const BODY = `<p><strong>Magneziul și retenția de apă sunt legate prin echilibrul electroliților: magneziul este un mineral care, alături de potasiu și sodiu, participă la reglarea apei și a semnalelor din celule, iar în UE are mențiunea autorizată că „magneziul contribuie la echilibrul electrolitic”.</strong> Asta nu înseamnă că magneziul „scoate apa”. Mai jos e ce arată cercetarea, inclusiv singurul test controlat despre retenția de apă premenstruală, cât magneziu îți trebuie și când întrebi medicul. Pentru restul cauzelor retenției de apă, vezi ghidul despre <a href="/blogs/news/ceai-diuretic-sfatul-medicului-cauze-retentie-apa">ceaiul diuretic și cauzele retenției</a>.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#rol">Ce rol are magneziul în echilibrul apei</a></li>
  <li><a href="#studiu">Testul despre retenția de apă premenstruală</a></li>
  <li><a href="#cat">Cât magneziu îți trebuie</a></li>
  <li><a href="#diuretice">Diureticele medicamente și magneziul</a></li>
  <li><a href="#produse">Ce produse au magneziu</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="rol">Ce rol are magneziul în echilibrul apei</h2>
<p>Magneziul este al doilea cel mai abundent ion din interiorul celulelor, după potasiu, și participă la peste 600 de reacții enzimatice. Rinichii, intestinul și oasele țin nivelul lui sub control; când magneziul scade, ei îl economisesc (${pubmed('25540137', 'de Baaij și colab., 2015')}). Magneziul e cofactor și pentru pompele care mută sodiul și potasiul prin membrana celulelor, adică pentru mecanismul care ține apa la locul ei.</p>
<p>În UE, magneziul are mai multe mențiuni autorizate, între care: contribuie la echilibrul electrolitic, la funcționarea normală a sistemului muscular și la reducerea oboselii (${REG}). Nicio mențiune nu spune că magneziul ar scoate apa din corp.</p>

<h2 id="studiu">Testul despre retenția de apă premenstruală</h2>
<p>Un studiu randomizat, dublu-orb, controlat cu placebo, a dat 38 de femei câte 200 mg de magneziu pe zi (ca oxid de magneziu) sau placebo, timp de două cicluri menstruale. În prima lună nu a apărut nicio diferență. În a doua lună, simptomele de „hidratare” (creștere în greutate, umflarea mâinilor și picioarelor, sâni sensibili, balonare) au scăzut mai mult cu magneziu decât cu placebo (${pubmed('9861593', 'Walker și colab., 1998')}).</p>
${table(['Ce', 'Detaliu'], [
  ['Participante', '38 de femei cu simptome premenstruale ușoare'],
  ['Doza', '200 mg magneziu pe zi (oxid de magneziu)'],
  ['Durata', '2 cicluri menstruale, apoi schimb cu placebo'],
  ['Rezultat', 'fără efect în luna 1; mai puține simptome de retenție în luna 2'],
  ['Limite', 'test mic, simptome notate de participante, din 1998'],
])}
<p>Rezultatul e interesant, dar singular. O meta-analiză a 13 studii observaționale nu a găsit, în general, diferențe de magneziu în sânge între femeile cu și fără sindrom premenstrual (${pubmed('30880352', 'Moslehi și colab., 2019')}). Pe larg despre zilele dinaintea menstruației, în <a href="/blogs/news/retentia-de-apa-inainte-de-menstruatie">retenția de apă înainte de menstruație</a>.</p>

${boxMag()}

<h2 id="cat">Cât magneziu îți trebuie</h2>
<p>Valoarea nutrițională de referință (VNR) pentru magneziu este de 375 mg pe zi, iar EFSA a stabilit pentru adulți un aport adecvat de 350 mg pe zi la bărbați și 300 mg la femei. Sursele bune sunt semințele, nucile, leguminoasele, cerealele integrale, legumele cu frunze verzi și cacaua. O recenzie despre magneziu notează că deficitul e mai frecvent decât se crede și că analizele obișnuite de sânge nu îl prind mereu (${pubmed('26404370', 'Gröber și colab., 2015')}).</p>
<p>Semnele care te pot face să te gândești la magneziu și cum le interpretezi sunt în articolul despre <a href="/blogs/news/semne-deficit-magneziu-sa-urmaresti">semnele de deficit de magneziu</a>.</p>

<h2 id="diuretice">Diureticele medicamente și magneziul</h2>
<p>Unele medicamente scad magneziul din corp, între ele diureticele, inhibitorii de pompă de protoni (pentru stomac) și unele tratamente din oncologie sau după transplant (${pubmed('25540137', 'de Baaij și colab., 2015')}). Dacă iei diuretice pentru tensiune sau pentru inimă, medicul îți verifică electroliții. Nu lua magneziu sau potasiu „ca să compensezi” fără să întrebi: la boli de rinichi, excesul e periculos.</p>

<h2 id="produse">Ce produse au magneziu</h2>
<p>La Prime Supplements, magneziul apare în trei produse, cu doze diferite:</p>
<ul>
  <li><a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat</a>: 3 capsule pe zi, aproximativ 64,5% din VNR, forme bisglicinat și malat.</li>
  <li><a href="/products/potassium-complex-80-caps">Potassium Complex</a>: 240 mg de magneziu (63,9% VNR) și 324 mg de potasiu la 3 capsule.</li>
  <li><a href="/products/water-out-120-caps">Water Out capsule</a>: 75 mg de magneziu (20% VNR) și 375 mg de potasiu la 3 capsule, plus extracte din 8 plante fără efecte autorizate. Varianta <a href="/products/water-out-500-ml">Water Out tinctură</a> nu are minerale.</li>
</ul>
<p>La aceste doze, magneziul contribuie la echilibrul electrolitic și la funcționarea normală a sistemului muscular (${REG}). Alegi un singur produs cu magneziu, nu pe toate.</p>

${boxCaps()}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Magneziul ajută la retenția de apă?</h3>
<p>Magneziul contribuie la echilibrul electrolitic (mențiune autorizată în UE), dar nu are o mențiune pentru retenția de apă. Un singur <a href="#studiu">test mic</a> a găsit mai puține simptome de retenție premenstruală după două luni cu 200 mg pe zi.</p>
<h3>Ce formă de magneziu aleg?</h3>
<p>Bisglicinatul și citratul se absorb bine și sunt de obicei bine tolerate; oxidul (folosit în testul din 1998) e mai ieftin, dar poate da tranzit accelerat. Alegi după toleranță și doza de pe etichetă.</p>
<h3>Când se ia magneziul?</h3>
<p>Oricând în zi, ideal cu mâncare. Mulți preferă seara; am explicat în articolul despre <a href="/blogs/news/magneziu-seara-somn-il-iei-doza">magneziul seara sau dimineața</a>.</p>
<h3>Pot lua magneziu dacă iau diuretice?</h3>
<p>Doar cu acordul medicului, care îți verifică electroliții. Unele diuretice scad magneziul, altele îl păstrează, iar la boli de rinichi excesul e periculos.</p>

<p>Toate mineralele, cu doza de pe etichetă, sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și Minerale</a>.</p>`;
const SOURCES = sources([
  src('Walker AF, De Souza MC, Vickers MF și colab. Magnesium supplementation alleviates premenstrual symptoms of fluid retention. J Womens Health. 1998;7(9):1157-65.', '9861593', '10.1089/jwh.1998.7.1157'),
  src('de Baaij JH, Hoenderop JG, Bindels RJ. Magnesium in man: implications for health and disease. Physiol Rev. 2015;95(1):1-46.', '25540137', '10.1152/physrev.00012.2014'),
  src('Moslehi M, Arab A, Shadnoush M și colab. The Association Between Serum Magnesium and Premenstrual Syndrome: a Systematic Review and Meta-Analysis of Observational Studies. Biol Trace Elem Res. 2019;192(2):145-152.', '30880352', '10.1007/s12011-019-01672-z'),
  src('Gröber U, Schmidt J, Kisters K. Magnesium in Prevention and Therapy. Nutrients. 2015;7(9):8199-226.', '26404370', '10.3390/nu7095388'),
  SRC_REG432,
]);
const META = {
  handle: 'magneziul-si-retentia-de-apa',
  title: 'Magneziul și retenția de apă: ce arată studiile',
  seoTitle: 'Magneziul și retenția de apă: ce arată studiile',
  seoDesc: 'Magneziul și retenția de apă: ce rol are magneziul în echilibrul electrolitic, ce a găsit testul despre faza premenstruală și cât magneziu îți trebuie.',
  summary: 'Magneziul și retenția de apă sunt legate prin echilibrul electroliților; magneziul contribuie la echilibrul electrolitic, dar nu are o mențiune pentru retenția de apă. Un singur test mic a găsit mai puține simptome premenstruale de retenție după două luni.',
  keyword: 'magneziul si retentia de apa',
  imageAlt: 'Magneziul și retenția de apă: trei flacoane de magneziu bisglicinat Prime Health pe fundal roz',
  image: CDN + 'magneziu-3-product1.png?v=1746429246',
  tags: ['Vitamine și minerale', 'hub:prime-health', 'intent:ce-este:magneziu-retentie-apa'],
};
write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, related([R.potasiu, R.central])], FORB, META_FORB);
}

// ───────────── 6. Retenția de apă înainte de menstruație ─────────────
{
const SHORT = shortBox([
  'Retenția de apă înainte de menstruație este frecventă și trece de obicei în primele zile ale ciclului; vine din variațiile hormonale normale.',
  'Într-un <a href="#cand">studiu pe un an</a>, cu 62 de femei și 765 de cicluri, senzația de apă reținută a fost cea mai mare în prima zi a menstruației și cea mai mică la mijlocul fazei foliculare.',
  'Ce ajută: mai puțină sare, apă constant, mișcare și somn; un <a href="#magneziu">test mic</a> a găsit mai puține simptome de retenție după 2 luni cu magneziu.',
  'Umflarea bruscă, dureroasă, doar la un picior sau care nu trece după ciclu se discută cu medicul.',
]);
const BODY = `<p><strong>Retenția de apă înainte de menstruație este senzația de corp „umflat”, cu balonare, sâni sensibili și uneori glezne sau degete umflate, care apare în zilele dinaintea ciclului și trece de obicei în primele zile ale menstruației.</strong> E legată de schimbările hormonale normale ale ciclului, nu de ceva ce ai greșit. Mai jos: când apare, de ce, ce poți face și când mergi la medic. Pentru retenția de apă în general, vezi ghidul despre <a href="/blogs/news/ceai-diuretic-sfatul-medicului-cauze-retentie-apa">ceaiul diuretic și cauzele retenției</a>.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cand">Când apare retenția de apă în ciclu</a></li>
  <li><a href="#de-ce">De ce apare</a></li>
  <li><a href="#ce-faci">Ce poți face</a></li>
  <li><a href="#magneziu">Magneziul și simptomele premenstruale</a></li>
  <li><a href="#suplimente">Suplimentele cu plante și minerale</a></li>
  <li><a href="#medic">Când mergi la medic</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cand">Când apare retenția de apă în ciclu</h2>
<p>Un studiu canadian a urmărit 62 de femei timp de un an (765 de cicluri), cu un jurnal zilnic al simptomelor. Senzația de apă reținută a crescut în zilele dinaintea menstruației, a fost cea mai mare în prima zi a menstruației și cea mai mică la mijlocul fazei foliculare, adică la aproximativ o săptămână după ce începe ciclul (${pubmed('21845193', 'White și colab., 2011')}).</p>
${table(['Faza ciclului', 'Zile (ciclu de 28 de zile)', 'Senzația de apă reținută'], [
  ['Menstruația', 'zilele 1–5', 'cea mai mare în ziua 1, apoi scade'],
  ['Faza foliculară', 'zilele 6–13', 'cea mai mică la mijlocul ei'],
  ['Ovulația', 'în jur de ziua 14', 'poate crește ușor'],
  ['Faza luteală', 'zilele 15–28', 'crește spre final'],
])}
<p>Asta poate însemna o variație temporară a greutății de la o zi la alta. Compară greutatea din aceeași zi a ciclului, de la lună la lună, nu de la o săptămână la alta.</p>

<h2 id="de-ce">De ce apare</h2>
<p>Estrogenul și progesteronul se schimbă în timpul ciclului și influențează hormonii care reglează sarea și apa, precum aldosteronul. Un exemplu indirect vine din farmacologie: drospirenona, un progestativ din unele anticoncepționale, are efect antimineralocorticoid (contrar aldosteronului) tocmai ca să reducă simptomele legate de lichide și creșterea în greutate (${pubmed('16203653', 'Foidart, 2005')}). Alegerea unui anticoncepțional rămâne însă la medicul ginecolog.</p>
<p>Pe lângă hormoni, contează și pofta de mâncare sărată sau dulce din zilele dinainte, somnul mai slab și mișcarea mai puțină.</p>

${boxMag()}

<h2 id="ce-faci">Ce poți face</h2>
<ul>
  <li><strong>Mai puțină sare</strong> în săptămâna dinainte: mezeluri, brânzeturi sărate, mâncare gata preparată. Cât e prea mult, în <a href="/blogs/news/sarea-si-retentia-de-apa-cat-sodiu">sarea și retenția de apă</a>.</li>
  <li><strong>Apă constant</strong>, peste zi: lipsa lichidelor nu reduce senzația de umflare.</li>
  <li><strong>Mișcare</strong>: mersul, antrenamentul ușor și pauzele de la birou ajută lichidele să circule.</li>
  <li><strong>Somn</strong> regulat și mese la ore cât de cât fixe.</li>
  <li><strong>Legume, fructe, leguminoase</strong>, pentru potasiu; detalii în <a href="/blogs/news/potasiu-si-retentia-de-apa">potasiul și apa din corp</a>.</li>
</ul>

<h2 id="magneziu">Magneziul și simptomele premenstruale</h2>
<p>Un studiu randomizat, dublu-orb, cu 38 de femei, a comparat 200 mg de magneziu pe zi cu placebo, timp de două cicluri. În prima lună nu a fost nicio diferență; în a doua, simptomele de retenție de apă (creștere în greutate, umflarea extremităților, sâni sensibili, balonare) au scăzut mai mult cu magneziu (${pubmed('9861593', 'Walker și colab., 1998')}). În schimb, o meta-analiză a 13 studii observaționale nu a găsit, în general, magneziu mai mic în sânge la femeile cu sindrom premenstrual (${pubmed('30880352', 'Moslehi și colab., 2019')}).</p>
<p>Magneziul contribuie la echilibrul electrolitic și la reducerea oboselii, mențiuni autorizate în UE (${REG}), dar nu are o mențiune pentru simptomele premenstruale. Pe larg, în <a href="/blogs/news/magneziul-si-retentia-de-apa">magneziul și retenția de apă</a>.</p>

<h2 id="suplimente">Suplimentele cu plante și minerale</h2>
<p>Multe femei caută „ceai pentru retenția de apă” în zilele dinaintea ciclului. Plantele din ceaiuri (păpădie, mesteacăn, coada-calului) au puține date pe oameni și nicio mențiune autorizată în UE, deci nu le atribuim efecte. Dacă folosești <a href="/products/water-out-120-caps">Water Out capsule</a> (8 plante, plus 375 mg de potasiu și 75 mg de magneziu la 3 capsule) sau <a href="/products/water-out-500-ml">Water Out tinctură din plante</a> (8 plante, 30% alcool), le iei după etichetă. Capsulele conțin și ceai verde și sinefrină, deci nu se iau în sarcină, în alăptare sau dacă ești sensibilă la stimulente.</p>

${boxCaps()}

<h2 id="medic">Când mergi la medic</h2>
<ul>
  <li>umflarea nu trece după menstruație sau crește de la o lună la alta;</li>
  <li>un singur picior e umflat, dureros sau roșu;</li>
  <li>ai dificultăți de respirație sau umflare bruscă la față;</li>
  <li>simptomele premenstruale (inclusiv starea psihică) îți afectează serios zilele;</li>
  <li>ai putea fi însărcinată: umflarea are atunci alte cauze și se discută cu medicul.</li>
</ul>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Cu câte zile înainte de menstruație apare retenția de apă?</h3>
<p>De obicei în ultimele zile ale fazei luteale, cu un vârf în prima zi a menstruației, după <a href="#cand">urmărirea pe 765 de cicluri</a>. Trece de regulă în primele zile ale ciclului.</p>
<h3>Cât de mult poate crește greutatea înainte de menstruație?</h3>
<p>Variază de la femeie la femeie; câteva sute de grame până la ceva mai mult sunt frecvente. Compară greutatea în aceeași zi a ciclului, lună de lună.</p>
<h3>Ajută magneziul înainte de menstruație?</h3>
<p>Un <a href="#magneziu">test mic</a> a găsit mai puține simptome de retenție după două luni cu 200 mg pe zi. Magneziul nu are însă o mențiune autorizată pentru simptomele premenstruale.</p>
<h3>Pot lua un ceai diuretic înainte de ciclu?</h3>
<p>Ceaiurile din plante au dovezi slabe. Nu în sarcină sau la boli de rinichi și nu cu medicamente diuretice fără medic. Sarea mai puțină și mișcarea contează mai mult.</p>

<p>Mineralele și produsele Prime Health sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;
const SOURCES = sources([
  src('White CP, Hitchcock CL, Vigna YM, Prior JC. Fluid Retention over the Menstrual Cycle: 1-Year Data from the Prospective Ovulation Cohort. Obstet Gynecol Int. 2011;2011:138451.', '21845193', '10.1155/2011/138451'),
  src('Walker AF, De Souza MC, Vickers MF și colab. Magnesium supplementation alleviates premenstrual symptoms of fluid retention. J Womens Health. 1998;7(9):1157-65.', '9861593', '10.1089/jwh.1998.7.1157'),
  src('Moslehi M, Arab A, Shadnoush M și colab. The Association Between Serum Magnesium and Premenstrual Syndrome: a Systematic Review and Meta-Analysis of Observational Studies. Biol Trace Elem Res. 2019;192(2):145-152.', '30880352', '10.1007/s12011-019-01672-z'),
  src('Foidart JM. Added benefits of drospirenone for compliance. Climacteric. 2005;8 Suppl 3:28-34.', '16203653', '10.1080/13697130500330309'),
  SRC_REG432,
]);
const META = {
  handle: 'retentia-de-apa-inainte-de-menstruatie',
  title: 'Retenția de apă înainte de menstruație: de ce apare',
  seoTitle: 'Retenția de apă înainte de menstruație: de ce apare',
  seoDesc: 'Retenția de apă înainte de menstruație: în ce zile apare, de ce, ce poți face (sare, apă, mișcare), ce a găsit testul cu magneziu și când mergi la medic.',
  summary: 'Retenția de apă înainte de menstruație este frecventă, are un vârf în prima zi a ciclului și trece de obicei în câteva zile. Ajută mai puțină sare, apă constant și mișcare; umflarea care nu trece sau e doar la un picior se discută cu medicul.',
  keyword: 'retentia de apa inainte de menstruatie',
  imageAlt: 'Retenția de apă înainte de menstruație: sportivă în echipament Prime Supplements agitând shakerul, lângă ferestrele sălii',
  image: CDN + 'sedinta-foto-sala-shaker-prime-2.jpg?v=1794335673',
  tags: ['Sănătate', 'hub:prime-health', 'intent:cauze:retentie-apa-menstruatie'],
};
write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, related([R.magneziu, R.sare])], FORB, META_FORB);
}
