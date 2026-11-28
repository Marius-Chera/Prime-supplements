// Rescrierea articolului in-cat-timp-face-efect-creatina (29.11.2026), lotul 3 pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 602 afișări, poziția 5,2, 10 clicuri. Căutări: „in cat timp isi face efectul creatina” (7, 2,6),
// „cat timp se ia creatina” (3, 5,0). Intenția = cât durează până se umple rezerva de creatină din mușchi (ce au măsurat
// studiile) + ce înseamnă „efect” legal (doar mențiunea UE exactă, 3 g/zi), fără promisiuni de rezultate, kg sau forță.
// Fapte de produs: corpul vechi (backup lot3) + /products/<handle>.js (creatina-monohidrat-micronized-300g-fara-aroma,
// creatina-creapure, creatine-ready-to-go-plicuri-prime-supplements), citite pe 29.11.
// Studii verificate cu esummary + efetch pe 29.11: 8828669, 1327657, 8944667, 33557850, 28615996.
// Atenție: rezumatul Antonio 2021 (33557850) doar enumeră întrebarea „e necesară faza de încărcare?”, fără răspuns în rezumat –
// îl folosim doar pentru dozele 3–5 g/zi și toleranță. Rezumatul Harris 1992 e trunchiat la 250 de cuvinte.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const MICRO = { handle: 'creatina-monohidrat-micronized-300g-fara-aroma', title: 'Creatină monohidrată micronizată fără aromă, 300 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINE300g1.jpg?v=1794828954' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const CLAIM = 'Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate. Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină.';
const TARGET = 'Mențiunea se referă la adulții care efectuează exerciții fizice de mare intensitate.';

const META = {
  handle: 'in-cat-timp-face-efect-creatina',
  id: 'gid://shopify/Article/1024296157559',
  title: 'În cât timp își face efectul creatina: 6 zile sau 4 săptămâni',
  seoTitle: 'În cât timp își face efectul creatina? 6 sau 28 de zile',
  seoDesc: 'În cât timp își face efectul creatina: rezerva din mușchi crește în circa 6 zile cu încărcare sau în 28 de zile cu 3 g pe zi. Ce au măsurat studiile.',
  summary: 'În cât timp își face efectul creatina: studiile au măsurat cât durează până crește rezerva de creatină din mușchi – circa 6 zile cu încărcare de 20 g pe zi și circa 28 de zile cu 3 g pe zi. Mențiunea de sănătate autorizată în UE nu stabilește un termen; condiția ei este consumul zilnic de 3 g de creatină.',
  keyword: 'in cat timp isi face efectul creatina',
  imageAlt: 'Creatină monohidrată micronizată fără aromă Prime Supplements, tub alb de 300 g cu 60 de porții de 5 g, din față',
};

const SHORT = [
  `Cu încărcare (20 g pe zi), creatina totală din mușchi a crescut cu aproximativ 20% în 6 zile; cu 3 g pe zi, aceeași creștere a apărut treptat, în 28 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}).`,
  `${CLAIM} ${TARGET} Mențiunea nu stabilește un număr de zile.`,
  'Nu există o zi în care „simți” creatina: s-a măsurat cantitatea din mușchi, nu senzații, kilograme sau forță.',
  'Cât timp se ia: zilnic, după etichetă; la plicuri, pauză de 2–3 săptămâni după 8 săptămâni.',
];

const BODY = `<p><strong>În cât timp își face efectul creatina: rezerva de creatină din mușchi crește în aproximativ 6 zile dacă faci încărcare cu 20 g pe zi și în aproximativ 28 de zile dacă iei 3 g pe zi.</strong> Duratele au fost măsurate direct în mușchi, pe 31 de bărbați (${pubmed('8828669', 'Hultman și colab., 1996')}). Mențiunea de sănătate autorizată în UE nu stabilește un termen; condiția ei este consumul zilnic de 3 g de creatină. Mai jos: cronologia pe zile și cât timp se ia.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna-efectul">Ce înseamnă „efectul” creatinei</a></li>
  <li><a href="#cronologie">Cronologia pe zile: ce au măsurat studiile</a></li>
  <li><a href="#incarcare-sau-3-g">Cu încărcare sau cu 3 g pe zi: 6 zile față de 28</a></li>
  <li><a href="#de-ce-difera">De ce diferă de la un om la altul</a></li>
  <li><a href="#cat-timp-se-ia">Cât timp se ia creatina</a></li>
  <li><a href="#primele-30-de-zile">Primele 30 de zile, pe produs</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna-efectul">Ce înseamnă „efectul” creatinei</h2>
<p>Creatina este un compus prezent natural în organism, mai ales în mușchi. Ca supliment, ce se schimbă măsurabil este cantitatea depozitată în mușchi. Poziția Societății Internaționale de Nutriție Sportivă rezumă că suplimentarea crește concentrația de creatină din mușchi (${pubmed('28615996', 'Kreider și colab., 2017')}).</p>
<p>În UE, singurul efect pe care îl poți atribui creatinei pe un supliment este mențiunea autorizată prin ${REG}: ${CLAIM} ${TARGET}</p>
<p>Mențiunea nu spune „în 7 zile” sau „într-o lună”, ci doar condiția: 3 g pe zi, în fiecare zi. Întrebarea la care există un răspuns în zile este „în cât timp se umple rezerva din mușchi”. Nu îți promitem kilograme, forță sau o zi în care „o simți”.</p>

<h2 id="cronologie">Cronologia pe zile: ce au măsurat studiile</h2>
<p>În lucrările din tabel s-a măsurat prin biopsie, în mușchiul coapsei, creatina totală (creatină plus fosfocreatină), înainte și după suplimentare (${pubmed('1327657', 'Harris și colab., 1992')}):</p>
${table(['Schema', 'Durata', 'Ce s-a măsurat în mușchi', 'Sursa'], [
  ['5 g de 4–6 ori pe zi (20–30 g)', '2 zile sau mai mult', 'creștere semnificativă a creatinei totale; cea mai mare absorbție în primele 2 zile', pubmed('1327657', 'Harris și colab., 1992')],
  ['20 g pe zi (încărcare)', '6 zile', 'creatina totală +aproximativ 20%', pubmed('8828669', 'Hultman și colab., 1996')],
  ['3 g pe zi, fără încărcare', '28 de zile', 'aceeași creștere de aproximativ 20%, mai treptat', pubmed('8828669', 'Hultman și colab., 1996')],
  ['5 g de 4 ori pe zi, cu sau fără 93 g de zaharuri simple', '5 zile', 'cu zaharuri, creșterea creatinei totale a fost cu 60% mai mare', pubmed('8944667', 'Green și colab., 1996')],
])}
<p>Rezerva se umple în zile, nu în luni; schemele diferă doar prin viteză. După încărcare, 2 g pe zi au menținut nivelul încă 30 de zile.</p>

<h2 id="incarcare-sau-3-g">Cu încărcare sau cu 3 g pe zi: 6 zile față de 28</h2>
<p>În studiul pe 31 de bărbați, autorii au tras două concluzii: încărcarea cu 20 g pe zi timp de 6 zile este un mod rapid de a umple mușchii, iar 3 g pe zi sunt, pe termen lung, la fel de eficiente pentru nivelul din țesut (${pubmed('8828669', 'Hultman și colab., 1996')}).</p>
<p>O recenzie scrisă de cercetători din aceeași societate de nutriție sportivă numește dozele recomandate „3–5 g pe zi sau 0,1 g pe kilogram corp pe zi” și notează că, la aceste doze, creatina este relativ bine tolerată (${pubmed('33557850', 'Antonio și colab., 2021')}).</p>
<p>Cu sportivii cu care lucrăm pornim de obicei direct cu 3–5 g pe zi. Încărcarea o păstrăm pentru când contează cele circa 3 săptămâni câștigate.</p>
<p>Formula de încărcare de pe eticheta pudrei micronizate (greutatea / 3 grame pe zi) e explicată în ghidul despre <a href="/blogs/news/faza-de-incarcare-creatina-formula-eticheta">faza de încărcare cu creatină</a>, iar doza pe zi și pe kilogram în articolul <a href="/blogs/news/cum-se-ia-creatina">câte grame de creatină pe zi</a>.</p>

${productBox(MICRO, 'Un singur ingredient, creatină monohidrată (100%). O porție de 5 g (½ măsură) = 5000 mg; 60 de porții, măsură inclusă; eticheta descrie încărcare și menținere.', 'Vezi creatina micronizată')}

<h2 id="de-ce-difera">De ce diferă de la un om la altul</h2>
<p>Nu toți pornesc de la aceeași rezervă. În primul studiu cu biopsii, creșterea a fost cea mai mare la cei care aveau de la început puțină creatină în mușchi; la unii a ajuns până la 50%, iar efectul a fost să-i aducă mai aproape de limita de sus a valorilor normale (${pubmed('1327657', 'Harris și colab., 1992')}).</p>
<p>Când creatina a fost luată cu 93 g de zaharuri simple, de 4 ori pe zi, mușchii au acumulat cu 60% mai multă creatină, efect pus de autori pe seama insulinei (${pubmed('8944667', 'Green și colab., 1996')}). Înseamnă aproape 400 g de zahăr pe zi (calcul aproximativ), deci nu e o rutină pe care o recomandăm; o masă obișnuită sau shake-ul proteic ajung.</p>

<h2 id="cat-timp-se-ia">Cât timp se ia creatina</h2>
<p>Creatina se ia zilnic, inclusiv în zilele libere, după schema de pe etichetă. Mențiunea cere 3 g pe zi, nu o cură cu dată de final.</p>
<ul>
  <li><strong>Pudra micronizată fără aromă:</strong> încărcare 1½–3 măsuri pe zi în primele 5–15 zile, apoi menținere ½–1½ măsuri pe zi timp de 6–8 săptămâni (½ măsură = 5 g).</li>
  <li><strong>Creatina Creapure®:</strong> 3–5 g pe zi, cu suficiente lichide pe parcursul zilei; informațiile produsului nu descriu încărcare.</li>
  <li><strong>Plicurile Creatine Ready To Go:</strong> un plic pe zi (5000 mg de creatină), în 200–300 ml de apă, cu 30–60 de minute înainte de antrenament; după 8 săptămâni de consum regulat, ambalajul indică o pauză de 2–3 săptămâni.</li>
</ul>
<p>Dacă te oprești, rezerva nu dispare peste noapte. Fără doza de întreținere, creatina totală din mușchi a scăzut treptat și, după 30 de zile, a revenit la valoarea de dinainte (${pubmed('8828669', 'Hultman și colab., 1996')}). Despre pauză citește articolul <a href="/blogs/news/pauza-de-creatina">pauza de creatină</a>.</p>
<p>Ca siguranță, până la 30 g pe zi timp de 5 ani au fost bine tolerate la persoane sănătoase (${pubmed('28615996', 'Kreider și colab., 2017')}); asta nu înseamnă că îți trebuie mai mult decât scrie pe etichetă.</p>

<h2 id="primele-30-de-zile">Primele 30 de zile, pe produs</h2>
<p>Cât consumi în prima lună, după etichetă (calcul aproximativ):</p>
${table(['Produs', 'Schema în primele 30 de zile', 'Consum în 30 de zile', 'Cât ține ambalajul'], [
  ['<a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">Creatină micronizată</a>, 300 g, fără încărcare', '5 g (½ măsură) pe zi', 'aproximativ 150 g', '60 de zile la 5 g pe zi'],
  ['Creatină micronizată, 300 g, cu încărcare (60 kg)', '20 g pe zi 7 zile, apoi 5 g pe zi', 'aproximativ 255 g', 'la 20 g pe zi, un tub ține 15 zile'],
  ['<a href="/products/creatina-creapure">Creatină Creapure®</a>, 300 g sau 500 g', '3–5 g pe zi', '90–150 g', '60 sau 100 de zile la 5 g; 100 sau circa 166 de zile la 3 g'],
  ['<a href="/products/creatine-ready-to-go-plicuri-prime-supplements">Creatine Ready To Go</a>, cutie de 25 de plicuri', '1 plic pe zi', '30 de plicuri', '25 de zile'],
])}
<p>Nu depășești doza zilnică recomandată; produsele nu se recomandă sub 18 ani, în sarcină sau alăptare. Cu o afecțiune sau un tratament, întreabă medicul.</p>
<p>Despre apa atrasă în mușchi odată cu creatina citește <a href="/blogs/news/creatina-si-retentia-de-apa">creatina și retenția de apă</a>.</p>

${productBox(CREA, 'Un singur ingredient, creatină monohidrată (Creapure®). Doza zilnică recomandată: 3–5 g; tub de 300 g (60 de porții) sau 500 g (100 de porții).', 'Vezi creatina Creapure®')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>În cât timp își face efectul creatina?</h3>
<p>Rezerva din mușchi crește cu aproximativ 20% în circa 6 zile cu încărcare de 20 g pe zi sau în circa 28 de zile cu 3 g pe zi. Mențiunea autorizată nu stabilește un termen; condiția ei este consumul zilnic de 3 g de creatină.</p>
<h3>Cât timp se ia creatina?</h3>
<p>Zilnic, după etichetă: la pudra micronizată, încărcare 5–15 zile și menținere 6–8 săptămâni; la plicuri, pauză de 2–3 săptămâni după 8 săptămâni.</p>
<h3>Simt ceva după prima doză?</h3>
<p>Nu. După 5 g, creatina din sânge are un vârf în circa o oră (${pubmed('1327657', 'Harris și colab., 1992')}), dar rezerva din mușchi se umple doar cu doze zilnice.</p>
<h3>Ce se întâmplă dacă sar o zi?</h3>
<p>Nu pierzi rezerva: după oprire, nivelul revine treptat, în circa 30 de zile. Reiei doza a doua zi, fără să o dublezi.</p>
<h3>Merge mai repede dacă iau creatina cu zahăr?</h3>
<p>Cu 93 g de zaharuri simple la fiecare doză, de 4 ori pe zi, acumularea a fost mai mare (${pubmed('8944667', 'Green și colab., 1996')}). E foarte mult zahăr; nu e nevoie de el.</p>

<p>Toate formatele găsești în colecția <a href="/collections/creatina">creatină</a>.</p>`;

const SOURCES = [
  { cite: 'Hultman E, Söderlund K, Timmons JA, Cederblad G, Greenhaff PL. Muscle creatine loading in men. J Appl Physiol (1985). 1996;81(1):232-7.', pmid: '8828669', doi: '10.1152/jappl.1996.81.1.232' },
  { cite: 'Harris RC, Söderlund K, Hultman E. Elevation of creatine in resting and exercised muscle of normal subjects by creatine supplementation. Clin Sci (Lond). 1992;83(3):367-74.', pmid: '1327657', doi: '10.1042/cs0830367' },
  { cite: 'Green AL, Hultman E, Macdonald IA, Sewell DA, Greenhaff PL. Carbohydrate ingestion augments skeletal muscle creatine accumulation during creatine supplementation in humans. Am J Physiol. 1996;271(5 Pt 1):E821-6.', pmid: '8944667', doi: '10.1152/ajpendo.1996.271.5.E821' },
  { cite: 'Antonio J, Candow DG, Forbes SC și colab. Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show? J Int Soc Sports Nutr. 2021;18(1):13.', pmid: '33557850', doi: '10.1186/s12970-021-00412-w' },
  { cite: 'Kreider RB, Kalman DS, Antonio J și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', pmid: '28615996', doi: '10.1186/s12970-017-0173-z' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cum-se-ia-creatina', title: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina', img: A + 'blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', summary: 'Doza zilnică de 3–5 g, tabelul pe kilogram și cum o amesteci.' },
  { handle: 'faza-de-incarcare-creatina-formula-eticheta', title: 'Faza de încărcare cu creatină: formula de pe etichetă', img: A + 'blog-faza-de-incarcare-creatina-formula-eticheta.jpg?v=1792383106', summary: 'Formula greutate / 3, pe măsuri, și cât durează încărcarea și menținerea.' },
  { handle: 'pauza-de-creatina', title: 'Pauza de creatină: când o faci și ce se întâmplă', img: A + '01_PRIME_CREATINE_Creapure_500g_front_abea1702-55d2-423f-b803-84d34cdc0d07.jpg?v=1792109206', summary: 'Trebuie pauză de la creatină și ce scrie pe ambalaje despre cură.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['slab', 'ard', 'energ', 'recuper', 'refacer', 'perform', 'imunit', 'furnizor', 'previn', 'forț', 'kg']);
