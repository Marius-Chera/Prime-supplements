// Rescrierea articolului cand-se-ia-vitamina-d3-k2 (28.11.2026), pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 6.341 afișări, poziția 5,5, 95 de clicuri; căutări: „cand se ia vitamina d3 cu k2” (471, 6,3),
// „cand se ia d3 cu k2” (59), „cand se ia vit d3 cu k2” (51), „... dimineata sau seara” (20), „cum se ia” (8), „menaq7 cat timp se ia” (4).
// Fapte de produs: textul vechi (verificat pe etichetă în 05.2026) + pagina produsului vitamina-d3-k2. Studii verificate cu esummary pe 28.11.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1749666736' };

const META = {
  handle: 'cand-se-ia-vitamina-d3-k2',
  id: 'gid://shopify/Article/1024017072503',
  title: 'Când se ia vitamina D3 cu K2: dimineața sau seara, la ce masă',
  seoTitle: 'Când se ia vitamina D3 cu K2: dimineața sau seara?',
  seoDesc: 'Când se ia vitamina D3 cu K2: la o masă cu grăsimi, dimineața sau seara, o capsulă la 2 zile, cât timp și ce verifici dacă iei anticoagulante.',
  summary: 'Vitamina D3 cu K2 se ia la o masă care conține grăsimi, pentru că ambele vitamine sunt liposolubile. Ora din zi contează mai puțin decât masa: dimineața, la prânz sau seara, important e să fie aceeași masă. Eticheta Prime Health indică o capsulă o dată la 2 zile; cine ia anticoagulante discută întâi cu medicul.',
  keyword: 'cand se ia vitamina d3',
  imageAlt: 'Când se ia vitamina D3+K2: capsule moi aurii și capsule albe într-un bol de lemn, lângă somon, avocado, ouă și portocală, alimente care conțin grăsimi',
};

const SHORT = [
  'Vitamina D3 cu K2 se ia la o masă care conține grăsimi: ouă, pește gras, avocado, nuci sau ulei de măsline.',
  'Dimineața sau seara: ora contează mai puțin decât masa; alegi masa cu grăsimi pe care o ai în fiecare zi.',
  'Doza de pe eticheta Prime Health: o capsulă o dată la 2 zile (100 µg D3 și 100 µg K2 pe capsulă).',
  'Dacă iei anticoagulante, discută cu medicul înainte: vitamina K poate interfera cu ele.',
];

const BODY = `<p><strong>Când se ia vitamina D3 cu K2? La o masă care conține grăsimi, pentru că ambele vitamine sunt liposolubile, iar ora din zi contează mai puțin decât masa.</strong> Pe eticheta Vitamina D3 + K2 Prime Health, doza este o capsulă o dată la 2 zile, sau cum îți recomandă specialistul. Alege masa cu grăsimi pe care o ai zilnic, dimineața, la prânz sau seara, și leagă capsula de ea, ca să n-o uiți.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#masa">De ce se ia la o masă cu grăsimi</a></li>
  <li><a href="#ora">Vitamina D3 cu K2: dimineața sau seara?</a></li>
  <li><a href="#cum-se-ia">Cum se ia vitamina D3 cu K2, pas cu pas</a></li>
  <li><a href="#doza">Doza de pe etichetă: de ce o dată la 2 zile</a></li>
  <li><a href="#k2">De ce sunt D3 și K2 în aceeași capsulă</a></li>
  <li><a href="#cat-timp">Cât timp se ia vitamina D3 cu K2</a></li>
  <li><a href="#atentie">Anticoagulante, sarcină, copii: când întrebi medicul</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="masa">De ce se ia la o masă cu grăsimi</h2>
<p>Vitamina D3 se absoarbe mai bine când o iei împreună cu grăsimi. Într-un studiu randomizat pe 50 de adulți, nivelul maxim de vitamina D3 din sânge a fost cu 32% mai mare la cei care au luat suplimentul la o masă cu grăsimi decât la cei care l-au luat la o masă fără grăsimi; tipul de grăsime nu a contat (${pubmed('25441954', 'Dawson-Hughes și colab., 2015')}).</p>
<p>Un studiu mai mic, pe 17 pacienți care nu răspundeau la tratament, a găsit o creștere medie de aproximativ 57% a nivelului de 25(OH)D după 2–3 luni, când aceștia au început să ia vitamina D la cea mai consistentă masă a zilei (${pubmed('20200983', 'Mulligan și Licata, 2010')}). Studiul nu a avut grup de control, dar direcția e aceeași.</p>
${table(['Masa', 'Exemple de grăsimi din farfurie'], [
  ['Micul dejun', 'ouă, iaurt grecesc integral, unt de arahide pe pâine'],
  ['Prânzul', 'pește gras (somon, macrou), salată cu ulei de măsline, avocado'],
  ['Cina', 'carne cu garnitură gătită cu ulei, brânză, o mână de nuci'],
])}
<p>O cafea neagră, un fruct sau un shake proteic cu apă nu sunt „mese cu grăsimi”. Dacă dimineața bei doar cafea, mută capsula la prânz.</p>

<h2 id="ora">Vitamina D3 cu K2: dimineața sau seara?</h2>
<p>Vitamina D3 cu K2 se poate lua și dimineața, și seara: studiile de mai sus au comparat mesele cu și fără grăsimi, nu orele din zi. De aceea alegem momentul pe care îl poți repeta.</p>
${table(['Momentul', 'Când are sens', 'La ce fii atent'], [
  ['Dimineața, la micul dejun', 'mănânci ouă, iaurt sau unt de arahide și iei și alte suplimente atunci', 'să nu fie doar cafea pe stomacul gol'],
  ['La prânz', 'e masa ta cea mai consistentă în zilele de lucru', 'ține flaconul la birou sau în geantă'],
  ['Seara, la cină', 'cina e masa cu cele mai multe grăsimi', 'leagă capsula de aceeași cină, nu de ora de culcare'],
])}
<p>Mulți dintre sportivii cu care lucrăm o iau la micul dejun, lângă celelalte capsule, ca să nu uite. Dacă însă cina e masa ta cea mai consistentă, o poți lua și atunci. Pentru magneziu, unde întrebarea „seara sau dimineața” apare la fel de des, am scris un ghid separat: <a href="/blogs/news/magneziu-seara-somn-il-iei-doza">magneziu seara sau dimineața</a>.</p>

<h2 id="cum-se-ia">Cum se ia vitamina D3 cu K2, pas cu pas</h2>
<ol>
  <li><strong>Alege masa:</strong> una cu grăsimi, pe care o ai în fiecare zi.</li>
  <li><strong>Notează ziua:</strong> o capsulă o dată la 2 zile, de exemplu în zilele impare ale lunii.</li>
  <li><strong>Înghite capsula cu apă</strong>, în timpul mesei, nu la câteva ore după ce ai mâncat.</li>
  <li><strong>Nu dubla doza</strong> dacă ai uitat o zi; continui cu schema obișnuită.</li>
  <li><strong>Adună sursele:</strong> dacă mai iei un multivitamine cu vitamina D, întreabă un specialist înainte să le combini.</li>
</ol>

${productBox(P, 'O capsulă conține 100 µg (4000 UI) vitamina D3 și 100 µg vitamina K2 MK-7 din natto; 80 de capsule vegetale, adică 160 de zile la o capsulă la 2 zile.', 'Vezi produsul')}

<h2 id="doza">Doza de pe etichetă: de ce o dată la 2 zile</h2>
<p>O capsulă Prime Health conține 100 µg (4000 UI) de vitamina D3 și 100 µg de vitamina K2 (133% VNR). La o capsulă o dată la 2 zile, media zilnică este de aproximativ 50 µg (2000 UI) de vitamina D3 și 50 µg de vitamina K2 (calcul aproximativ). Nu depăși doza recomandată pe etichetă.</p>
<p>La această doză se aplică mențiunile autorizate în UE: vitamina D contribuie la menținerea sănătății sistemului osos, la menținerea funcției normale a sistemului muscular, la absorbția și utilizarea normală a calciului și fosforului și la funcționarea normală a sistemului imunitar; vitamina K contribuie la menținerea sănătății sistemului osos și la coagularea normală a sângelui (${REG}).</p>
<p>Cât de mult îți trebuie ție depinde de analize și de anotimp; am explicat pe larg în <a href="/blogs/news/cata-vitamina-d-zi-doze-analize-greseli">câtă vitamina D pe zi</a>.</p>

<h2 id="k2">De ce sunt D3 și K2 în aceeași capsulă</h2>
<p>Vitamina D3 și vitamina K2 sunt puse în aceeași capsulă mai ales din motive practice: sunt amândouă liposolubile, deci se iau la aceeași masă cu grăsimi, și ai un singur flacon în loc de două. Fiecare are mențiunile ei autorizate, enumerate mai sus; în UE nu există o mențiune separată pentru combinația lor.</p>
<p>Vitamina K2 din capsulă este menachinona MK-7, obținută din natto (boabe de soia fermentate). Un studiu publicat în revista <em>Blood</em> a comparat-o cu vitamina K1 sintetică: ambele s-au absorbit bine, dar MK-7 a rămas mult mai mult timp în sânge și a dus la niveluri mai stabile la administrarea repetată (${pubmed('17158229', 'Schurgers și colab., 2007')}). Din același studiu vine și atenționarea despre anticoagulante de mai jos.</p>

<h2 id="cat-timp">Cât timp se ia vitamina D3 cu K2</h2>
<p>Eticheta nu fixează o durată a curei: indică doar doza, o capsulă o dată la 2 zile. Un flacon de 80 de capsule ține 160 de zile, adică peste 5 luni, cât un sezon rece întreg.</p>
<p>Cât timp o iei după aceea se decide cel mai bine pe baza analizelor (nivelul de 25(OH)D din sânge), împreună cu medicul. Mulți fac analiza toamna și o repetă după 3–4 luni, ca să vadă dacă schema de pe etichetă li se potrivește.</p>

<h2 id="atentie">Anticoagulante, sarcină, copii: când întrebi medicul</h2>
<ul>
  <li><strong>Anticoagulante orale:</strong> autorii studiului din <em>Blood</em> atrag atenția că preparatele cu 50 µg pe zi sau mai mult de MK-7 pot interfera cu tratamentul anticoagulant oral (${pubmed('17158229', 'Schurgers și colab., 2007')}). Dacă iei un astfel de tratament, discută cu medicul înainte.</li>
  <li><strong>Copii, sarcină, alăptare:</strong> eticheta spune să nu fie consumat fără avizul medicului.</li>
  <li><strong>Alergie la soia:</strong> vitamina K2 provine din natto, deci produsul conține soia.</li>
  <li><strong>Alte suplimente cu vitamina D:</strong> adună cantitățile de pe toate etichetele, ca să nu iei dublu.</li>
</ul>

${productBox(P, 'Vitamina D3 și K2 MK-7 în aceeași capsulă vegetală, din gama Prime Health. O capsulă o dată la 2 zile, la o masă cu grăsimi.', 'Comandă Vitamina D3 + K2')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Când se ia vitamina D3 cu K2?</h3>
<p>La o masă care conține grăsimi, o capsulă o dată la 2 zile, conform etichetei Prime Health. Ora nu contează la fel de mult ca masa; alege una pe care o ai zilnic.</p>
<h3>Vitamina D3 cu K2 se ia dimineața sau seara?</h3>
<p>Ora nu a fost un factor în studiile despre absorbție (${pubmed('25441954', 'Dawson-Hughes și colab., 2015')}); masa a fost. O poți lua dimineața, la prânz sau seara, important e să fie o masă cu grăsimi și aceeași masă de fiecare dată.</p>
<h3>Pot lua vitamina D3 cu K2 pe stomacul gol?</h3>
<p>Nu e recomandat. Vitamina D se absoarbe mai bine cu grăsimi, iar eticheta indică de preferință o masă care conține grăsimi.</p>
<h3>De ce o capsulă o dată la 2 zile și nu în fiecare zi?</h3>
<p>Capsula are 4000 UI de vitamina D3, deci o capsulă la 2 zile aduce o medie de aproximativ 2000 UI pe zi. Așa scrie pe etichetă; orice altă schemă o stabilești cu un specialist.</p>
<h3>Cât timp se ia vitamina K2 MK-7?</h3>
<p>Eticheta nu indică o durată maximă, doar doza. Un flacon ține 160 de zile; dacă vrei s-o iei mai mult, decide pe baza analizelor, împreună cu medicul.</p>
<h3>Pot lua vitamina D3 cu K2 împreună cu magneziul?</h3>
<p>Da, sunt suplimente separate și le poți lua la aceeași masă. Mulți le iau împreună, de exemplu cu <a href="/products/magneziu-bisglicinat-80-caps">magneziul bisglicinat Prime Health</a>.</p>

<p>Toate suplimentele din gama Prime Health sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = [
  { cite: 'Dawson-Hughes B și colab. Dietary fat increases vitamin D-3 absorption. J Acad Nutr Diet. 2015;115(2):225-230.', pmid: '25441954', doi: '10.1016/j.jand.2014.09.014' },
  { cite: 'Mulligan GB, Licata A. Taking vitamin D with the largest meal improves absorption and results in higher serum levels of 25-hydroxyvitamin D. J Bone Miner Res. 2010;25(4):928-30.', pmid: '20200983', doi: '10.1002/jbmr.67' },
  { cite: 'Schurgers LJ și colab. Vitamin K-containing dietary supplements: comparison of synthetic vitamin K1 and natto-derived menaquinone-7. Blood. 2007;109(8):3279-83.', pmid: '17158229', doi: '10.1182/blood-2006-08-040709' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cata-vitamina-d-zi-doze-analize-greseli', title: 'Câtă vitamina D pe zi: doze, analize și greșeli', img: A + 'blog-cata-vitamina-d-zi-doze-analize-greseli.jpg?v=1794571440', summary: 'Doza de pe etichetă, analizele de sânge și greșelile frecvente la vitamina D.' },
  { handle: 'vitamina-d-iarna-scade-mentii', title: 'Vitamina D iarna: de ce scade și cum o menții', img: A + 'blog-vitamina-d-iarna-scade-mentii.jpg?v=1792665296', summary: 'De ce scade vitamina D în lunile reci și ce poți face concret.' },
  { handle: 'magneziu-seara-somn-il-iei-doza', title: 'Magneziu seara sau dimineața: când îl iei și ce doză', img: A + 'blog-magneziu-seara-somn-il-iei-doza.jpg?v=1792059753', summary: 'Când iei magneziul, cu sau fără mâncare, și ce doză urmezi de pe ambalaj.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['previn', 'calciu în artere']);
