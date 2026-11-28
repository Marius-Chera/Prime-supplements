// Rescrierea articolului pauza-de-creatina (29.11.2026), lotul 3 pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 473 afișări, poziția 4,3, 12 clicuri. Căutare vizibilă: „creatina expira” (1, 11).
// Intenția = „trebuie pauză de la creatină?” (ciclare) + „creatina expiră?”.
// Fapte de produs: corpul vechi + /products/<handle>.js (creatina-creapure, creatina-monohidrat-micronized-300g-fara-aroma,
// creatine-ready-to-go-plicuri-prime-supplements), citite pe 29.11. Păstrarea: doar textul de pe pagina pudrei micronizate
// („loc răcoros, ferit de lumină, umiditate și căldură excesivă; a se consuma de preferință înainte de data expirării”)
// și Creapure („lotul, data expirării … sunt tipărite pe tub”). Nicio durată de valabilitate inventată.
// Studii verificate cu esummary + efetch pe 29.11: 8828669, 9390981, 12701826, 28615996, 19635041, 12916907.
// Atenție: din Vandenberghe 1997 folosim DOAR PCr menținută cu doză mică și revenirea la normal în 4 săptămâni după oprire
// (fără rezultatele de forță). Din Tarnopolsky 2003 nu dăm dozele g/kg (unele peste etichete).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const RTG = { handle: 'creatine-ready-to-go-plicuri-prime-supplements', title: 'Creatină Ready To Go – plicuri efervescente 10 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINEBLUE1.jpg?v=1794828957' };

const CLAIM = 'Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate. Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină.';

const META = {
  handle: 'pauza-de-creatina',
  id: 'gid://shopify/Article/1024016679287',
  title: 'Pauza de creatină: trebuie făcută? Și creatina expiră?',
  seoTitle: 'Pauza de creatină: e necesară? Ce spun studiile',
  seoDesc: 'Pauza de creatină nu e obligatorie: după oprire, rezerva din mușchi revine la normal în circa 4 săptămâni. Când o faci, cum revii și dacă creatina expiră.',
  summary: 'Pauza de creatină nu este obligatorie: studiile nu au găsit un motiv fiziologic pentru ciclare, iar după oprire rezerva din mușchi revine la nivelul de dinainte în aproximativ 4 săptămâni. Urmezi eticheta produsului: plicurile Ready To Go indică o pauză de 2–3 săptămâni după 8 săptămâni. Creatina pudră e stabilă cât timp stă la uscat; respecți data de pe ambalaj.',
  keyword: 'pauza de creatina',
  imageAlt: 'Creatină Creapure® Prime Supplements: tub negru de 500 g, 100 de porții, „made of Creapure®” pe eticheta din față',
};

const SHORT = [
  'Pauza de creatină nu este obligatorie: mențiunea autorizată în UE are o singură condiție, consumul zilnic de 3 g, fără o durată maximă.',
  `După ce oprești creatina, rezerva din mușchi scade treptat și revine la nivelul de dinainte în aproximativ 4 săptămâni (${pubmed('8828669', 'Hultman și colab., 1996')}; ${pubmed('9390981', 'Vandenberghe și colab., 1997')}).`,
  'Pe plicurile Creatine Ready To Go scrie o pauză de 2–3 săptămâni după 8 săptămâni; eticheta Creapure® nu descrie o pauză.',
  `Creatina expiră: respecți data de pe ambalaj. Pudra uscată este foarte stabilă, cea dizolvată în apă nu (${pubmed('19635041', 'Uzzan și colab., 2009')}).`,
];

const BODY = `<p><strong>Pauza de creatină nu este obligatorie: o poți lua zilnic, fără ciclare, iar dacă faci totuși pauză, rezerva din mușchi revine la nivelul de dinainte în aproximativ 4 săptămâni.</strong> Singura regulă fixă este eticheta produsului: pe plicurile Creatine Ready To Go scrie o pauză de 2–3 săptămâni după 8 săptămâni de consum regulat. Mai jos: ce se întâmplă după oprire, cum revii și dacă creatina expiră.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#trebuie-pauza">Trebuie făcută pauză de la creatină?</a></li>
  <li><a href="#dupa-oprire">Ce se întâmplă în mușchi când oprești creatina</a></li>
  <li><a href="#ciclare">De unde vine ideea de ciclare</a></li>
  <li><a href="#ce-scrie-pe-eticheta">Ce scrie pe etichetă despre pauză</a></li>
  <li><a href="#cum-faci-pauza">Dacă faci pauză: cum o faci și cum revii</a></li>
  <li><a href="#creatina-expira">Creatina expiră?</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="trebuie-pauza">Trebuie făcută pauză de la creatină?</h2>
<p>Nu. Pauza nu este o condiție ca creatina să funcționeze. ${CLAIM} Mențiunea se referă la adulții care efectuează exerciții fizice de mare intensitate și este autorizată prin ${REG}. Ea nu stabilește o durată maximă.</p>
<p>Nici siguranța nu cere ciclare la persoanele sănătoase. Poziția oficială a Societății Internaționale de Nutriție Sportivă spune că suplimentarea pe termen scurt și lung, până la 30 g pe zi timp de 5 ani, a fost sigură și bine tolerată la persoane sănătoase. (${pubmed('28615996', 'Kreider și colab., 2017')}). Asta nu înseamnă că îți trebuie mai mult decât doza de pe etichetă.</p>
<p>Cu sportivii cu care lucrăm luăm creatina continuu, 3–5 g pe zi, și facem pauză doar când o cere eticheta. Mai important este să nu sari zile.</p>

${productBox(CREA, 'Un singur ingredient, creatină monohidrată (Creapure®). Doza zilnică recomandată: 3–5 g; tub de 300 g (60 de porții) sau 500 g (100 de porții). Eticheta nu descrie o pauză.', 'Vezi creatina Creapure®')}

<h2 id="dupa-oprire">Ce se întâmplă în mușchi când oprești creatina</h2>
<p>Creatina din supliment se adună în mușchi. Când oprești, rezerva scade treptat, iar corpul continuă să-și producă propria creatină. Iată ce s-a măsurat:</p>
<ul>
  <li>La 31 de bărbați, 20 g pe zi timp de 6 zile au crescut creatina totală din mușchi cu aproximativ 20%. Fără doza de întreținere, concentrația a scăzut treptat, iar la 30 de zile după oprire nu mai era diferită de valoarea de dinainte (${pubmed('8828669', 'Hultman și colab., 1996')}).</li>
  <li>La 19 femei care s-au antrenat cu greutăți, fosfocreatina din mușchi a rămas crescută cât timp au luat 5 g pe zi, 20 de săptămâni. După oprirea creatinei, a revenit la normal în 4 săptămâni (${pubmed('9390981', 'Vandenberghe și colab., 1997')}).</li>
</ul>
${table(['Ce s-a măsurat', 'Rezultatul din rezumat', 'Sursa'], [
  ['Doză mică de 3 g pe zi, 28 de zile', 'aceeași creștere de circa 20%, mai lent', pubmed('8828669', 'Hultman, 1996')],
  ['Oprire după încărcare', 'nicio diferență față de început după 30 de zile', pubmed('8828669', 'Hultman, 1996')],
  ['5 g pe zi, 10 + 10 săptămâni', 'fosfocreatina rămâne crescută cât continui', pubmed('9390981', 'Vandenberghe, 1997')],
  ['Oprire după 20 de săptămâni', 'fosfocreatina revine la normal în 4 săptămâni', pubmed('9390981', 'Vandenberghe, 1997')],
])}
<p>Concluzia practică: o pauză de 2–3 săptămâni golește doar o parte din rezervă, iar una de o lună o aduce la nivelul de dinainte. Cât durează umplerea la reluare, cu încărcare și fără, găsești în articolul <a href="/blogs/news/in-cat-timp-face-efect-creatina">în cât timp face efect creatina</a>.</p>

<h2 id="ciclare">De unde vine ideea de ciclare</h2>
<p>Argumentul pentru pauză este că mușchiul s-ar „obișnui” cu creatina: transportorul care o duce în celule ar scădea în timp. Ideea a pornit de la animale, unde scăderea transportorului a apărut la doze de 5–10 ori mai mari decât cele folosite la oameni (${pubmed('12701826', 'Tarnopolsky și colab., 2003')}).</p>
<p>Același studiu a măsurat transportorul în mușchi la tineri, după 2 luni de creatină, și la persoane peste 65 de ani, după 4 luni. Nu s-a modificat, deși creatina totală din mușchi a crescut (${pubmed('12701826', 'Tarnopolsky și colab., 2003')}).</p>
<p>Pauza rămâne deci o alegere personală sau o indicație de pe ambalaj, nu o necesitate fiziologică.</p>

<h2 id="ce-scrie-pe-eticheta">Ce scrie pe etichetă despre pauză</h2>
<p>Dacă produsul tău descrie o cură cu pauză, o urmezi. Pe cele trei creatine Prime Supplements scrie:</p>
${table(['Produs', 'Doza de pe etichetă', 'Pauză'], [
  ['<a href="/products/creatine-ready-to-go-plicuri-prime-supplements">Creatine Ready To Go</a> (plic de 10 g)', '1 plic pe zi (5000 mg de creatină monohidrată), în 200–300 ml de apă', 'după 8 săptămâni de consum regulat, pauză de 2–3 săptămâni'],
  ['<a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">Creatină micronizată fără aromă</a> (300 g)', 'încărcare 1½–3 măsuri pe zi (5–15 zile), apoi ½–1½ măsuri pe zi; ½ măsură = 5 g', 'eticheta descrie o perioadă de menținere de 6–8 săptămâni, fără o pauză numită'],
  ['<a href="/products/creatina-creapure">Creatină Creapure®</a> (300 g sau 500 g)', '3–5 g de creatină pe zi', 'eticheta nu descrie o pauză'],
])}
<p>Nu depășești doza zilnică recomandată. Doza pe zi și pe kilogram este în ghidul <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>.</p>

${productBox(RTG, '5000 mg de creatină monohidrată într-un plic de 10 g, un plic pe zi în 200–300 ml de apă; pe ambalaj, pauză de 2–3 săptămâni după 8 săptămâni.', 'Vezi plicurile Ready To Go')}

<h2 id="cum-faci-pauza">Dacă faci pauză: cum o faci și cum revii</h2>
<ol>
  <li><strong>Oprești toată creatina.</strong> Verifică și celelalte suplimente: pre-workout-ul <a href="/products/nitrox-no-stim">Nitrox No-Stim</a> are 2200 mg de creatină monohidrată per porție, iar gainerul Emperor MASS, 1750 mg per porție.</li>
  <li><strong>Păstrezi antrenamentul și alimentația obișnuite.</strong></li>
  <li><strong>Reiei după eticheta produsului.</strong> La Creapure®, 3–5 g pe zi; la plicuri, un plic pe zi; la pudra micronizată, poți reface faza de încărcare de pe etichetă sau începi direct cu doza de menținere.</li>
  <li><strong>Nu compensezi zilele pierdute.</strong> Dacă ai uitat o zi, continui a doua zi cu doza obișnuită, fără să o dublezi.</li>
</ol>
<p>Dacă ai o afecțiune, mai ales de rinichi, sau urmezi un tratament, întrebi medicul înainte de a relua. Lista completă este în articolul <a href="/blogs/news/creatina-contraindicatii-cine-nu-o-ia">contraindicațiile creatinei: cine nu o ia</a>.</p>

<h2 id="creatina-expira">Creatina expiră?</h2>
<p>Da, ca orice supliment alimentar, creatina are o dată de expirare tipărită pe ambalaj, împreună cu lotul. Pe tubul de creatină micronizată scrie: „a se consuma de preferință înainte de data expirării înscrisă pe ambalaj”.</p>
<p>Ce o degradează este apa. Creatina se transformă treptat în creatinină, care nu mai are activitate biologică. Un studiu de laborator a arătat că transformarea este mai rapidă la temperatură mai mare și când produsul are mai multă umiditate, dar că creatina în formă cristalină, adică pudra uscată, este foarte stabilă cât timp nu absoarbe apă până se dizolvă (${pubmed('19635041', 'Uzzan și colab., 2009')}).</p>
<p>Într-un studiu cu pudre efervescente dizolvate în apă și păstrate 45 de zile, aproximativ 90% din creatină s-a degradat la 25 °C și circa 80% la frigider, la 4 °C (${pubmed('12916907', 'Ganguly și colab., 2003')}). De aceea nu pregătești creatina dinainte: o amesteci și o bei imediat, cum scrie și pe plicuri.</p>
${table(['Situația', 'Ce faci'], [
  ['Tub închis, în termen', 'îl păstrezi în loc răcoros, ferit de lumină, umiditate și căldură excesivă, cum scrie pe etichetă'],
  ['Tub deschis', 'închizi bine capacul și folosești măsura uscată'],
  ['Creatină amestecată în apă', 'o bei imediat; nu o păstrezi de pe o zi pe alta'],
  ['Data de pe ambalaj a trecut', 'nu o mai folosești'],
])}
<p>La 5 g pe zi, tubul de 300 g ține 60 de zile, iar cel de 500 g, 100 de zile, deci luat zilnic se termină de obicei înainte de data de pe ambalaj.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Este obligatoriu să fac pauză de la creatină?</h3>
<p>Nu. Mențiunea autorizată în UE are o singură condiție, consumul zilnic de 3 g, fără durată maximă. Urmezi totuși eticheta: pe plicurile Ready To Go scrie o pauză de 2–3 săptămâni după 8 săptămâni de consum regulat.</p>
<h3>Pierd progresul dacă fac pauză de 2–3 săptămâni?</h3>
<p>Rezerva din mușchi revine la nivelul de dinainte abia în aproximativ 4 săptămâni, deci o pauză scurtă o golește doar parțial. La reluare o umpli din nou.</p>
<h3>Trebuie să refac faza de încărcare după pauză?</h3>
<p>Nu este obligatoriu. Cu 3–5 g pe zi rezerva se umple oricum, doar mai lent, în aproximativ 4 săptămâni. La pudra micronizată poți reface încărcarea de pe etichetă, fără să depășești 3 măsuri pe zi.</p>
<h3>Creatina expiră?</h3>
<p>Da. Respecți data de expirare de pe ambalaj și păstrezi tubul închis, la loc răcoros și uscat. Creatina dizolvată în apă o bei imediat.</p>
<h3>Pot lua creatină expirată?</h3>
<p>Nu îți recomandăm. După data de pe ambalaj calitatea nu mai este asigurată, iar o pudră care a prins umezeală poate avea mai puțină creatină activă. Cumperi un tub nou.</p>

<p>Toate formatele găsești în colecția <a href="/collections/creatina">creatină</a>.</p>`;

const SOURCES = [
  { cite: 'Hultman E, Söderlund K, Timmons JA și colab. Muscle creatine loading in men. J Appl Physiol (1985). 1996;81(1):232-7.', pmid: '8828669', doi: '10.1152/jappl.1996.81.1.232' },
  { cite: 'Vandenberghe K, Goris M, Van Hecke P și colab. Long-term creatine intake is beneficial to muscle performance during resistance training. J Appl Physiol (1985). 1997;83(6):2055-63.', pmid: '9390981', doi: '10.1152/jappl.1997.83.6.2055' },
  { cite: 'Tarnopolsky M, Parise G, Fu MH și colab. Acute and moderate-term creatine monohydrate supplementation does not affect creatine transporter mRNA or protein content in either young or elderly humans. Mol Cell Biochem. 2003;244(1-2):159-66.', pmid: '12701826' },
  { cite: 'Kreider RB, Kalman DS, Antonio J și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', pmid: '28615996', doi: '10.1186/s12970-017-0173-z' },
  { cite: 'Uzzan M, Nechrebeki J, Zhou P, Labuza TP. Effect of water activity and temperature on the stability of creatine during storage. Drug Dev Ind Pharm. 2009;35(8):1003-8.', pmid: '19635041', doi: '10.1080/03639040902755197' },
  { cite: 'Ganguly S, Jayappa S, Dash AK. Evaluation of the stability of creatine in solution prepared from effervescent creatine formulations. AAPS PharmSciTech. 2003;4(2):E25.', pmid: '12916907', doi: '10.1208/pt040225' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cum-se-ia-creatina', title: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina', img: A + 'blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', summary: 'Doza zilnică, tabelul pe kilogram și cum se bea creatina.' },
  { handle: 'in-cat-timp-face-efect-creatina', title: 'În cât timp face efect creatina', img: A + 'ALLMERCH-CREATINE300g1.jpg?v=1792109273', summary: 'Cât durează umplerea rezervei din mușchi, cu încărcare și fără.' },
  { handle: 'creatina-contraindicatii-cine-nu-o-ia', title: 'Creatina: contraindicații și cine nu o ia', img: A + 'blog-creatina-contraindicatii-cine-nu-o-ia.jpg?v=1792667467', summary: 'Cine întreabă medicul înainte de creatină și de ce.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['slab', 'ard', 'energ', 'recuper', 'refacer', 'perform', 'imunit', 'furnizor', 'previn']);
