// Rescrierea articolului creatina-si-proteina-impreuna (28.11.2026), lotul 2, pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 1.228 afișări, poziția 5,0, 29 clicuri. Căutări: „creatina si proteina in acelasi timp” (1|18|5,5),
// „proteina si creatina” (0|16|11,9), „creatina si proteina” (0|12|12,5), „proteina creatina” (0|10|16,3), „proteine si creatina” (0|10|18,9),
// „proteina cu creatina” (0|9|21,4), „proteina vs creatina” (0|7|7,6).
// Concluzie: răspuns direct „da, în același shake” în primul paragraf, titlu pe „în același timp”, H2 nou „proteina vs creatina” cu tabel.
// Momentul zilei rămâne la cand-se-ia-creatina-inainte-sau-dupa-antrenament, doza la cum-se-ia-creatina (aici doar linkuri).
// Fapte de produs: /products/pure-isolate-2000g.js și /products/creatina-monohidrat-micronized-300g-fara-aroma.js (description, 28.11).
// Pure Isolate: 23,5 g proteine din 97,3 kcal per porție (~97% din energie) → îndeplinește condiția „sursă de proteine” (≥12% din energie),
// deci mențiunile despre proteine se pot folosi. Creatina: porția de 5 g acoperă condiția de 3 g/zi.
// Studii verificate cu esummary + efetch pe 28.11: 10956365 Steenge 2000, 17277594 Cribb 2007, 28615996 Kreider 2017,
// 28642676 Jäger 2017, 33557850 Antonio 2021.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const bk = JSON.parse(fs.readFileSync(path.join(dir, '../../backups/blog-pozitii-5-10-lot2-2026-11-28/creatina-si-proteina-impreuna.json'), 'utf8'));
const CR = { handle: 'creatina-monohidrat-micronized-300g-fara-aroma', title: 'Creatină monohidrată micronizată fără aromă, 300 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINE300g1.jpg?v=1794828954' };
const PI = { handle: 'pure-isolate-2000g', title: 'Izolat proteic din zer Pure Isolate – 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMEPUREISOLATE_bourbonvanilla_2000g_front.jpg?v=1794828905' };

const META = {
  handle: 'creatina-si-proteina-impreuna',
  id: 'gid://shopify/Article/1023877054839',
  title: 'Creatina și proteina în același timp: se pot amesteca?',
  seoTitle: 'Creatina și proteina în același timp: cum le iei',
  seoDesc: 'Creatina și proteina se pot lua în același timp, chiar în același shake. Cât pui din fiecare, ce face fiecare și diferența proteina vs creatina, în tabel.',
  summary: 'Creatina și proteina se pot lua în același timp, chiar în același shake: pui porția de creatină monohidrată în shake-ul proteic și le bei împreună. Sunt două suplimente diferite: creatina ajută în eforturile scurte și intense, iar proteinele contribuie la creșterea masei musculare. Contează să le iei zilnic, nu ora exactă.',
  keyword: 'creatina si proteina',
  imageAlt: bk.image.altText, // alt-ul imaginii principale rămâne cel actual (cerut de coordonator 28.11)
};

const SHORT = [
  'Creatina și proteina se pot lua în același timp: pui porția de creatină direct în shake-ul proteic.',
  'Sunt suplimente diferite: creatina ajută în eforturile scurte și intense, proteina aduce aminoacizii pentru mușchi.',
  'Un shake comun: 5 g de creatină (½ măsură) + o porție de 27 g de Pure Isolate, cu 300–500 ml de apă sau lapte.',
  'Ora exactă contează puțin; important este să le iei în fiecare zi, inclusiv în zilele fără antrenament.',
];

const BODY = `<p><strong>Creatina și proteina se pot lua în același timp, chiar în același shake: pui porția de creatină monohidrată în shake-ul proteic, amesteci și bei.</strong> Nu se „anulează” una pe alta și nu trebuie despărțite la ore diferite. Sunt două suplimente diferite, cu roluri diferite: creatina ajută în eforturile scurte și intense, iar proteina este materia primă pentru mușchi. Shake-ul comun e doar cea mai simplă cale să nu uiți niciuna.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#acelasi-timp">Creatina și proteina în același timp: da, în același shake</a></li>
  <li><a href="#ce-face-fiecare">Ce face creatina și ce face proteina</a></li>
  <li><a href="#proteina-vs-creatina">Proteina vs creatina: diferența, în tabel</a></li>
  <li><a href="#ce-arata-studiile">Ce arată studiile despre combinație</a></li>
  <li><a href="#cum-faci-shake-ul">Cum faci shake-ul cu creatină și proteină</a></li>
  <li><a href="#cand-il-bei">Când bei shake-ul</a></li>
  <li><a href="#greseli">Greșeli frecvente</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="acelasi-timp">Creatina și proteina în același timp: da, în același shake</h2>
<p>Creatina și proteina în același timp sunt o combinație obișnuită la sportivii cu care lucrăm. Creatina monohidrată fără aromă nu are gust și se dizolvă în shake, deci nu strică aroma proteinei. Eticheta creatinei Prime Supplements spune chiar asta: o poți pune în shake-ul proteic.</p>
<p>Nu există o interacțiune care să facă una dintre ele inutilă. Ambele sunt bine tolerate de adulții sănătoși la dozele uzuale: pentru creatină, 3–5 g pe zi sau 0,1 g pe kg corp (${pubmed('33557850', 'Antonio și colab., 2021')}). Poziția oficială a Societății Internaționale de Nutriție Sportivă (ISSN) arată că și dozele mult mai mari, până la 30 g pe zi timp de 5 ani, au fost bine tolerate la persoane sănătoase (${pubmed('28615996', 'Kreider și colab., 2017')}).</p>
<p>Poți să le iei și separat, de exemplu creatina dimineața și proteina după sală. Rezultatul ține de doza zilnică, nu de faptul că sunt în același pahar.</p>

<h2 id="ce-face-fiecare">Ce face creatina și ce face proteina</h2>
<p><strong>Creatina</strong> este o substanță pe care corpul o produce și o stochează mai ales în mușchi. Suplimentarea crește cantitatea de creatină din mușchi (${pubmed('28615996', 'Kreider și colab., 2017')}). Mențiunea de sănătate autorizată în UE este una singură: creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate. Efectul benefic se obține la un consum zilnic de 3 g, la adulții care fac exerciții de mare intensitate (${REG}).</p>
<p><strong>Proteina</strong> din zer aduce aminoacizii din care corpul construiește țesut muscular. Pentru un produs care este sursă de proteine, UE permite, printre altele, aceste două mențiuni (${REG}):</p>
<ul>
  <li>Proteinele contribuie la creșterea masei musculare.</li>
  <li>Proteinele contribuie la menținerea masei musculare.</li>
</ul>
<p>Pure Isolate îndeplinește condiția: o porție de 27 g are 23,5 g de proteine din 97,3 kcal, deci aproape toate caloriile porției vin din proteine (calcul aproximativ: 23,5 g × 4 kcal = 94 kcal).</p>

<h2 id="proteina-vs-creatina">Proteina vs creatina: diferența, în tabel</h2>
<p>Proteina vs creatina nu este o alegere „una sau alta”. Una acoperă necesarul de proteine al zilei, cealaltă umple rezervele de creatină din mușchi. Diferența, pe scurt:</p>
${table(['', 'Creatină monohidrată', 'Proteină din zer (izolat)'], [
  ['Ce este', 'un compus stocat în mușchi', 'un aliment concentrat în proteine'],
  ['Doza uzuală', '3–5 g pe zi; porția Prime Supplements: 5 g', '20–40 g de proteine pe porție; Pure Isolate: 23,5 g în 27 g de pudră'],
  ['Cât contează totalul zilei', 'rezervele se umplu în timp, cu o doză zilnică', '1,4–2,0 g/kg pe zi, din mâncare plus shake'],
  ['Calorii pe porție', 'practic zero', '97,3 kcal la Pure Isolate'],
  ['Mențiunea UE', 'eforturi succesive scurte și intense, la 3 g pe zi', 'creșterea și menținerea masei musculare'],
  ['Se ia în zilele libere?', 'da, zilnic', 'da, dacă mâncarea nu-ți acoperă necesarul'],
])}
<p>Dozele pentru proteine vin din poziția ISSN despre proteine și exercițiu (${pubmed('28642676', 'Jäger și colab., 2017')}). Calculul pe greutatea ta îl găsești în articolul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.</p>

${productBox(CR, 'Un singur ingredient, creatină monohidrată (100%), micronizată și fără aromă. Tub de 300 g cu 60 de porții de 5 g și măsură inclusă; se amestecă în apă sau în shake-ul proteic.', 'Vezi creatina')}

<h2 id="ce-arata-studiile">Ce arată studiile despre combinație</h2>
<p>Două studii au testat direct creatina luată împreună cu proteina. În primul, 12 bărbați au luat de 4 ori câte 5 g de creatină, în patru variante: cu 5 g de carbohidrați, cu 50 g de proteine și 47 g de carbohidrați, cu 96 g de carbohidrați sau cu 50 g de carbohidrați. Varianta cu proteine și carbohidrați a crescut insulina la fel de mult ca cea cu aproape 100 g de carbohidrați, iar corpul a reținut cu aproximativ 25% mai multă creatină decât în varianta placebo (${pubmed('10956365', 'Steenge și colab., 2000')}). Efectul insulinei a scăzut însă deja în primele 24 de ore.</p>
<p>Atenție la detaliu: la Steenge, băutura avea și 47 g de carbohidrați. Un shake cu izolat și apă are doar 0,26 g. Dacă vrei să imiți condițiile, bei shake-ul lângă o masă cu carbohidrați, de exemplu după antrenament.</p>
<p>În al doilea studiu, bărbați antrenați au urmat 11 săptămâni un program de forță, în patru grupuri: creatină cu carbohidrați, creatină cu proteină din zer, doar proteină din zer sau doar carbohidrați (${pubmed('17277594', 'Cribb și colab., 2007')}). Toate cele trei grupuri cu creatină sau proteină au progresat mai mult la forță și la dimensiunea mușchilor decât grupul cu carbohidrați. Autorii notează că răspunsul a variat între grupuri, deci studiul nu dovedește că amestecul bate fiecare supliment luat singur.</p>

<h2 id="cum-faci-shake-ul">Cum faci shake-ul cu creatină și proteină</h2>
<p>Rețeta e simplă și ține sub un minut:</p>
<ol>
  <li>Pui în shaker 300–500 ml de apă sau lapte.</li>
  <li>Adaugi o porție de 27 g de Pure Isolate (23,5 g de proteine).</li>
  <li>Adaugi 5 g de creatină monohidrată, adică ½ măsură.</li>
  <li>Agiți și bei imediat.</li>
</ol>
<p>Eticheta creatinei descrie și o fază de încărcare, calculată după greutate (greutatea în kg împărțită la 3, în grame pe zi, în primele 5–15 zile), urmată de o perioadă de menținere. Încărcarea nu e obligatorie: cu o porție pe zi rezervele se umplu în câteva săptămâni. Toate variantele de doză, pe kg și pe zi, le-am explicat în <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>.</p>
<p>Nu depăși doza de pe etichetă. Creatina nu se recomandă copiilor și femeilor însărcinate sau care alăptează. Pure Isolate conține lapte (zer), deci nu e pentru cei alergici la proteinele din lapte.</p>

${productBox(PI, 'Izolat proteic din zer microfiltrat: 23,5 g de proteine per porție de 27 g (87 g la 100 g), 97,3 kcal, 74 de porții în cutia de 2 kg și 7 arome.', 'Vezi Pure Isolate')}

<h2 id="cand-il-bei">Când bei shake-ul</h2>
<p>Cel mai practic: după antrenament, când oricum îți faci shake-ul proteic. Poziția ISSN spune că momentul proteinei ține mai ales de toleranța fiecăruia, pentru că beneficiile apar și înainte, și după efort; recomandă porții de 20–40 g la fiecare 3–4 ore (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
<p>În zilele fără sală, iei creatina oricând, de exemplu la micul dejun, și proteina doar dacă nu-ți atingi necesarul din mâncare. Discuția „înainte sau după” pentru creatină are un articol separat: <a href="/blogs/news/cand-se-ia-creatina-inainte-sau-dupa-antrenament">când se ia creatina, înainte sau după antrenament</a>.</p>

<h2 id="greseli">Greșeli frecvente</h2>
<ul>
  <li><strong>Iei creatina doar în zilele de antrenament.</strong> Rezervele se mențin prin doza zilnică, așa că o iei și în zilele libere.</li>
  <li><strong>Pregătești shake-ul de seara pentru a doua zi.</strong> Amestecă-l și bea-l pe loc; pudra se depune, iar gustul se schimbă.</li>
  <li><strong>Dublezi porțiile după o zi uitată.</strong> Nu ajută; continui cu doza normală.</li>
  <li><strong>Crezi că shake-ul înlocuiește mesele.</strong> Proteina din pudră completează mâncarea, nu o înlocuiește.</li>
  <li><strong>Bei prea puțină apă.</strong> Respectă cantitatea de lichid de pe etichetă, 300–500 ml pentru o porție de creatină.</li>
</ul>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Creatina și proteina se pot lua în același timp?</h3>
<p>Da. Pui 5 g de creatină în shake-ul proteic și le bei împreună. Nu se anulează și nu trebuie despărțite la ore diferite.</p>
<h3>Care este diferența dintre proteina și creatina?</h3>
<p>Proteina este un aliment din care corpul construiește mușchi; contează câte grame aduni pe zi. Creatina este un compus stocat în mușchi, folosit în eforturile scurte și intense; se ia 3–5 g pe zi.</p>
<h3>Proteina cu creatina se ia înainte sau după antrenament?</h3>
<p>Ambele variante merg. Cei mai mulți o iau după antrenament, pentru că atunci își fac oricum shake-ul. Mai important e să o iei zilnic.</p>
<h3>Câtă creatină pun în shake-ul proteic?</h3>
<p>O porție de 5 g, adică ½ măsură din tubul Prime Supplements. Mențiunea UE se aplică de la 3 g pe zi, deci porția o acoperă.</p>
<h3>Pot amesteca creatina cu proteina în lapte?</h3>
<p>Da. Pure Isolate se amestecă cu apă sau lapte, iar creatina fără aromă nu schimbă gustul. Cu lapte, shake-ul are mai multe calorii.</p>
<h3>Trebuie să iau creatina și proteina și în zilele libere?</h3>
<p>Creatina, da, în fiecare zi. Proteina din pudră o iei doar dacă mâncarea nu-ți acoperă necesarul zilnic.</p>

<p>Alte formate găsești în colecțiile <a href="/collections/creatina">Creatină</a> și <a href="/collections/pudra-proteica">Pudre proteice</a>.</p>`;

const SOURCES = [
  { cite: 'Steenge GR, Simpson EJ, Greenhaff PL. Protein- and carbohydrate-induced augmentation of whole body creatine retention in humans. J Appl Physiol (1985). 2000;89(3):1165-71.', pmid: '10956365', doi: '10.1152/jappl.2000.89.3.1165' },
  { cite: 'Cribb PJ, Williams AD, Stathis CG, Carey MF, Hayes A. Effects of whey isolate, creatine, and resistance training on muscle hypertrophy. Med Sci Sports Exerc. 2007;39(2):298-307.', pmid: '17277594', doi: '10.1249/01.mss.0000247002.32589.ef' },
  { cite: 'Kreider RB, Kalman DS, Antonio J și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', pmid: '28615996', doi: '10.1186/s12970-017-0173-z' },
  { cite: 'Jäger R, Kerksick CM, Campbell BI și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', pmid: '28642676', doi: '10.1186/s12970-017-0177-8' },
  { cite: 'Antonio J, Candow DG, Forbes SC și colab. Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show? J Int Soc Sports Nutr. 2021;18(1):13.', pmid: '33557850', doi: '10.1186/s12970-021-00412-w' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cum-se-ia-creatina', title: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina', img: A + 'blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', summary: 'Doza zilnică, calculul pe kilogram și cum amesteci creatina.' },
  { handle: 'cand-se-ia-proteina', title: 'Când se ia proteina: înainte sau după antrenament?', img: A + 'blog-whey-isolate-proteina-prime-whey-go-protein-timing-1775824267307.png?v=1792129206', summary: 'Momentul shake-ului contează mai puțin decât totalul zilei. Ce spun ghidurile.' },
  { handle: 'creatina-si-retentia-de-apa', title: 'Creatina și retenția de apă: cum te hidratezi corect', img: A + 'blog-creatine-monohydrate-creatina-monohidrat-micronized-300g-fara-1775730078786.png?v=1776334804', summary: 'Unde merge apa atrasă de creatină și cât bei pe zi.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['slab', 'ard', 'energ', 'recuper', 'refacer', 'perform', 'imunit', 'furnizor', 'previn', 'anabolic']);
