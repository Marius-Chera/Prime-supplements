// Rescrierea articolului cand-se-ia-proteina (28.11.2026), lotul 2, pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 1.392 afișări, poziția 5,8, 14 clicuri. Căutări: „proteine inainte sau dupa antrenament” (31, poz. 10,0),
// „cand se ia proteina” (27, 5,2), „cand se ia proteina inainte sau dupa antrenament” (19, 9,3), „proteina inainte sau dupa antrenament” (17, 6,5),
// „proteina se ia inainte sau dupa antrenament” (16, 7,5), „proteine noapte” (5, 6,2), „cum se ia proteina” (4, 10,5).
// Concluzie: căutarea reală e „înainte sau după antrenament” → răspuns direct în primul paragraf și în primul H2, titlul SEO pe această formulare,
// plus H2 pentru „cum se ia” și pentru seară/noapte (cu link spre articolul dedicat). Totalul zilnic → link spre articolul de calcul.
// Fapte de produs: corpul vechi + https://primesupplements.ro/products/prime-whey-go.js (descrierea, 28.11): concentrat proteic din zer,
// 82 g proteine la 100 g, plic 30 g, la bucată sau cutie cu 15 plicuri, șapte arome, cu apă sau lapte, după antrenament sau ca gustare,
// ingrediente: concentrat proteic din zer, glicină, L-lizină, arome, sucraloză, acesulfam-K; alergeni: lapte.
// Studii verificate cu esummary + efetch (rezumat) pe 28.11: 24299050, 28070459, 28642676, 29497353.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'prime-whey-go', title: 'Prime Whey Go – proteină din zer, plicuri 30 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH7.png?v=1794828955' };

const META = {
  handle: 'cand-se-ia-proteina',
  id: 'gid://shopify/Article/1023663505783',
  title: 'Când se ia proteina: înainte sau după antrenament? Ce contează',
  seoTitle: 'Proteina înainte sau după antrenament? Când se ia proteina',
  seoDesc: 'Proteina înainte sau după antrenament? Ce arată studiile despre momentul shake-ului, câtă proteină iei pe zi, în câte porții și cum se ia Prime Whey Go.',
  summary: 'Proteina se poate lua înainte sau după antrenament: studiile au găsit rezultate asemănătoare, iar totalul de proteine din zi contează cel mai mult. După sală e momentul cel mai practic pentru un shake, dar intervalul util e de câteva ore. Restul proteinelor le împarți în 3–4 mese, la 3–4 ore distanță.',
  keyword: 'când se ia proteina',
  imageAlt: 'Recipient alb Prime Whey Go lângă un shaker metalic, o linguriță cu pudră proteică și un ceas digital',
};

const SHORT = [
  'Proteina se poate lua înainte sau după antrenament: cu aceeași porție, rezultatele au fost asemănătoare.',
  'Totalul de proteine din zi contează mai mult decât ora shake-ului; pentru cei care se antrenează, reperul este 1,4–2,0 g pe kg corp pe zi.',
  'Împarte proteinele în 3–4 mese, cu 20–40 g de proteine pe masă, la 3–4 ore distanță.',
  'Un plic Prime Whey Go de 30 g aduce aproximativ 24,6 g de proteine (calcul aproximativ: 30 g × 82%).',
];

const BODY = `<p><strong>Când se ia proteina, înainte sau după antrenament? Ambele variante funcționează: dacă iei aceeași porție, rezultatele sunt asemănătoare, iar ce contează cu adevărat este totalul de proteine din zi.</strong> „Fereastra anabolică” de 30 de minute este un mit: intervalul util e de câteva ore în jurul antrenamentului. Cel mai practic rămâne un shake după sală, dacă de la ultima masă au trecut mai mult de 3–4 ore, iar restul proteinelor le iei din mesele zilei.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#inainte-sau-dupa">Proteina înainte sau după antrenament: ce arată studiile</a></li>
  <li><a href="#fereastra-anabolica">Fereastra anabolică: cât timp ai, de fapt</a></li>
  <li><a href="#totalul-zilei">Ce contează mai mult: totalul de proteine din zi</a></li>
  <li><a href="#cum-imparti">Cum împarți proteina în zi: exemplu pentru 80 kg</a></li>
  <li><a href="#cum-se-ia">Cum se ia proteina din zer: cu apă sau cu lapte</a></li>
  <li><a href="#dimineata-seara">Proteina dimineața, seara sau noaptea</a></li>
  <li><a href="#greseli">Greșeli frecvente la momentul proteinei</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="inainte-sau-dupa">Proteina înainte sau după antrenament: ce arată studiile</h2>
<p>Proteina înainte sau după antrenament dă rezultate asemănătoare, cât timp porția și totalul zilei sunt aceleași. Cel mai direct test este un studiu din 2017: 21 de bărbați antrenați au luat 25 g de proteine fie imediat înainte, fie imediat după antrenament, 3 antrenamente pe săptămână, timp de 10 săptămâni. Forța, masa musculară și compoziția corporală au evoluat la fel în cele două grupuri (${pubmed('28070459', 'Schoenfeld și colab., 2017')}).</p>
<p>O meta-analiză din 2013 a strâns 23 de studii controlate, cu 525 de participanți, pentru masa musculară și 20 de studii, cu 478 de participanți, pentru forță. După ce autorii au ținut cont de cât de multă proteină lua fiecare grup în total, diferența dintre „proteina lângă antrenament” și restul a dispărut. Cel mai puternic factor a fost aportul total de proteine (${pubmed('24299050', 'Schoenfeld și colab., 2013')}).</p>
${table(['Momentul', 'Când are sens', 'La ce fii atent'], [
  ['Cu 1–2 ore înainte de antrenament', 'te antrenezi după o pauză lungă de la ultima masă', 'o porție mică, ca să nu te simți greu la sală'],
  ['Imediat după antrenament', 'cel mai ușor de ținut minte; shake-ul e gata în câteva secunde', 'nu e nevoie să alergi la vestiar în 30 de minute'],
  ['La 1–2 ore după antrenament, cu o masă', 'mănânci oricum o masă completă după sală', 'masa să aibă 20–40 g de proteine'],
  ['Înainte și după', 'te antrenezi dimineața devreme, pe stomacul gol', 'totalul zilei rămâne reperul, nu numărul de shake-uri'],
])}
<p>Concluzia pentru sportivii cu care lucrăm: alege momentul pe care îl poți respecta zi de zi.</p>

<h2 id="fereastra-anabolica">Fereastra anabolică: cât timp ai, de fapt</h2>
<p>Ideea de „fereastră anabolică” spunea că ai doar 30–60 de minute după antrenament ca să iei proteina, altfel pierzi efortul de la sală. Datele nu o susțin. Autorii studiului din 2017 scriu că intervalul pentru proteină poate fi de câteva ore sau chiar mai mult după antrenament, în funcție de când ai mâncat înainte (${pubmed('28070459', 'Schoenfeld și colab., 2017')}).</p>
<p>Poziția oficială a Societății Internaționale de Nutriție Sportivă (ISSN) merge în aceeași direcție: proteina luată înainte sau după antrenamentul de forță acționează împreună cu efortul, iar momentul exact ține mai ales de toleranța fiecăruia. Efectul antrenamentului asupra mușchilor durează cel puțin 24 de ore, deși probabil scade pe măsură ce trece timpul (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>

<h2 id="totalul-zilei">Ce contează mai mult: totalul de proteine din zi</h2>
<p>Totalul zilnic contează mai mult decât minutul în care bei shake-ul. Pentru cei care se antrenează, ISSN indică 1,4–2,0 g de proteine pe kg corp pe zi, suficient pentru majoritatea persoanelor active care vor să crească sau să-și mențină masa musculară (${pubmed('28642676', 'Jäger și colab., 2017')}). Calculul pas cu pas, pe greutate și obiectiv, îl găsești în articolul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină îți trebuie pe zi</a>.</p>
<p>Proteinele contribuie la creșterea masei musculare și la menținerea masei musculare; sunt mențiuni de sănătate autorizate în UE (${REG}), valabile pentru alimentele care sunt cel puțin o sursă de proteine. Prime Whey Go, cu 82 g de proteine la 100 g de produs, îndeplinește această condiție.</p>

${productBox(P, 'Proteină din zer în plic individual de 30 g: 82 g de proteine la 100 g de produs, șapte arome, la bucată sau în cutie cu 15 plicuri.', 'Vezi Prime Whey Go')}

<h2 id="cum-imparti">Cum împarți proteina în zi: exemplu pentru 80 kg</h2>
<p>Proteina se împarte cel mai bine în 3–4 mese, la 3–4 ore distanță. ISSN recomandă, ca reper pe masă, 0,25 g de proteine de calitate pe kg corp sau 20–40 g de proteine (${pubmed('28642676', 'Jäger și colab., 2017')}). O analiză din 2018 propune 0,4 g pe kg pe masă, în cel puțin 4 mese, ca să ajungi la minimum 1,6 g pe kg pe zi (${pubmed('29497353', 'Schoenfeld și Aragon, 2018')}).</p>
<p>Exemplul de mai jos e pentru o persoană de 80 kg care se antrenează seara (calcul aproximativ: 80 kg × 1,6 g = 128 g de proteine pe zi; 80 kg × 0,4 g = 32 g pe masă).</p>
${table(['Ora', 'Masa', 'Proteine (aprox.)'], [
  ['8:00', 'mic dejun: ouă, iaurt sau brânză', '32 g'],
  ['12:30', 'prânz: carne sau pește, garnitură, salată', '32 g'],
  ['16:00', 'gustare: un plic Prime Whey Go cu lapte', '30 g'],
  ['18:00–19:30', 'antrenament', '–'],
  ['20:30', 'cină: carne, pește sau leguminoase', '35 g'],
  ['Total', '4 mese', 'aproximativ 129 g'],
])}
<p>Shake-ul poate fi mutat după antrenament; totalul zilei rămâne același. Cu apă, un plic aduce aproximativ 24,6 g de proteine; laptele adaugă câteva grame în plus.</p>

<h2 id="cum-se-ia">Cum se ia proteina din zer: cu apă sau cu lapte</h2>
<p>Proteina din zer se ia amestecată cu apă sau cu lapte, într-un shaker: pui lichidul întâi, apoi pudra, și agiți 10–15 secunde. Eticheta Prime Whey Go indică un plic (30 g) cu apă sau lapte, după antrenament sau ca gustare între mese, în funcție de necesarul tău zilnic de proteine.</p>
<ul>
  <li><strong>Cu apă:</strong> mai puține calorii, se bea repede după sală.</li>
  <li><strong>Cu lapte:</strong> mai cremos și cu mai multe proteine pe porție; potrivit dacă vrei mai multe calorii.</li>
</ul>
<p>Prime Whey Go are o listă scurtă de ingrediente: concentrat proteic din zer, glicină, L-lizină, arome și îndulcitori (sucraloză, acesulfam-K). Conține lapte. Are șapte arome, de la vanilie Bourbon la caramel sărat.</p>
<p>Dacă iei și creatină, o poți pune în același shake; am explicat separat <a href="/blogs/news/creatina-si-proteina-impreuna">creatina și proteina împreună</a>.</p>

<h2 id="dimineata-seara">Proteina dimineața, seara sau noaptea</h2>
<p>Dimineața, după 7–8 ore de somn, micul dejun e o ocazie bună să adaugi proteine; un shake e varianta rapidă dacă nu ai timp să gătești. În zilele fără antrenament, iei proteina la fel, ca parte din mese, pentru că totalul zilnic rămâne același.</p>
<p>Seara sau înainte de culcare, ISSN notează că 30–40 g de cazeină înainte de somn cresc sinteza proteinelor musculare peste noapte (${pubmed('28642676', 'Jäger și colab., 2017')}). Detaliile, inclusiv ce alegi dacă ai doar proteină din zer, sunt în articolul <a href="/blogs/news/proteina-seara-poti-lua-inainte-culcare">proteina seara, înainte de culcare</a>.</p>

<h2 id="greseli">Greșeli frecvente la momentul proteinei</h2>
<ul>
  <li><strong>Graba de după sală:</strong> nu e nevoie să bei shake-ul în vestiar; ai câteva ore.</li>
  <li><strong>Shake-ul în locul meselor:</strong> suplimentele nu înlocuiesc hrana; majoritatea proteinelor vin din alimente.</li>
  <li><strong>Toate proteinele într-o singură masă:</strong> împarte-le în 3–4 mese, cu 20–40 g pe masă.</li>
  <li><strong>Mai multe plicuri decât e nevoie:</strong> nu depăși doza zilnică recomandată de pe etichetă.</li>
</ul>

${productBox(P, 'Un plic de 30 g cu apă sau lapte, înainte sau după antrenament ori ca gustare între mese. Conține lapte.', 'Comandă Prime Whey Go')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Proteina se ia înainte sau după antrenament?</h3>
<p>Se poate lua în ambele momente. Cu aceeași porție de 25 g, rezultatele au fost asemănătoare (${pubmed('28070459', 'Schoenfeld și colab., 2017')}). Alege momentul pe care îl respecți constant; după sală e cel mai ușor de ținut minte.</p>
<h3>Cât timp după antrenament poți lua proteina?</h3>
<p>Câteva ore, nu doar 30 de minute. Dacă ai mâncat o masă cu proteine înainte de sală, poți lua proteina la următoarea masă, la 1–2 ore după antrenament.</p>
<h3>Pot lua proteina dimineața, pe stomacul gol?</h3>
<p>Da. Un shake dimineața e o variantă rapidă de mic dejun. Dacă ai stomacul sensibil, ia-l cu lapte sau lângă o masă ușoară.</p>
<h3>Se ia proteina și în zilele fără antrenament?</h3>
<p>Da, pentru că totalul de proteine din zi contează și în zilele libere. Ia shake-ul ca gustare între mese, la aceeași doză.</p>
<h3>Câte shake-uri de proteină poți bea pe zi?</h3>
<p>Depinde de necesarul tău și de ce mănânci în restul zilei. De obicei, 1–2 plicuri sunt suficiente; restul proteinelor vin din alimente. Nu depăși doza zilnică recomandată de pe etichetă.</p>
<h3>Proteina din zer conține lactoză?</h3>
<p>Prime Whey Go este un concentrat proteic din zer și conține lapte, deci conține și lactoză. Dacă ai intoleranță la lactoză, citește eticheta și discută cu medicul înainte să folosești o pudră proteică.</p>

<p>Toate variantele de proteină găsești în colecția <a href="/collections/pudra-proteica">Pudră proteică</a>.</p>`;

const SOURCES = [
  { cite: 'Schoenfeld BJ, Aragon AA, Krieger JW. The effect of protein timing on muscle strength and hypertrophy: a meta-analysis. J Int Soc Sports Nutr. 2013;10(1):53.', pmid: '24299050', doi: '10.1186/1550-2783-10-53' },
  { cite: 'Schoenfeld BJ, Aragon A, Wilborn C, Urbina SL și colab. Pre- versus post-exercise protein intake has similar effects on muscular adaptations. PeerJ. 2017;5:e2825.', pmid: '28070459', doi: '10.7717/peerj.2825' },
  { cite: 'Jäger R, Kerksick CM, Campbell BI, Cribb PJ și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', pmid: '28642676', doi: '10.1186/s12970-017-0177-8' },
  { cite: 'Schoenfeld BJ, Aragon AA. How much protein can the body use in a single meal for muscle-building? Implications for daily protein distribution. J Int Soc Sports Nutr. 2018;15:10.', pmid: '29497353', doi: '10.1186/s12970-018-0215-1' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe greutate și obiectiv', img: A + 'blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Calculul simplu al necesarului de proteine, în funcție de greutate și obiectiv.' },
  { handle: 'proteina-seara-poti-lua-inainte-culcare', title: 'Proteina seara înainte de culcare: ce spun ghidurile și studiile', img: A + 'blog-proteina-seara-poti-lua-inainte-culcare.jpg?v=1795151012', summary: 'Când are sens o porție de proteină seara și cât iei.' },
  { handle: 'proteina-din-zer-vs-vegetala', title: 'Proteina din zer vs vegetală: ce alegi pentru mușchi', img: A + 'blog-izolat-proteic-din-zer-prime-whey-2000g-plant-vs-1776429092286.png?v=1792129726', summary: 'Aminoacizi esențiali, leucină și cum combini proteinele vegetale între ele.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['energ', 'recuper', 'refacer', 'perform', 'imunit', 'furniz', 'ard', 'slab']);
