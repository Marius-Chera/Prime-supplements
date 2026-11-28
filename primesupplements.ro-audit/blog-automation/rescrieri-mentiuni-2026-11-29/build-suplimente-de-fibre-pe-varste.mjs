// Rescrierea articolului suplimente-de-fibre-pe-varste (29.11.2026), aprobată de Marius („Da, următoarele 5”).
// Problema: secțiunile de beneficii pentru inulină/acacia (fără mențiune autorizată), titlu de secțiune gol și o celulă de tabel goală
// rămase după curățarea din 28.11, CTA-uri de tip „Nu ratați oportunitatea”, lista „5 motive” cu efecte neautorizate.
// Unghi nou: cât aport de fibre se recomandă pe vârste (EFSA), de unde vin fibrele din alimente, solubile vs insolubile,
// ce conține un supliment cu fibre (Fiber, eticheta din Shopify), cum introduci fibrele treptat și cu apă, mituri, mențiunile UE.
// Anti-canibalizare: „digestie-suplimente-fibre-…” = fibrele de acacia; „fibre-dieta-antiinflamatoare” = inulină și acacia (ce sunt,
// cum le iei); „doza-zilnica-de-fibre” nu e publicat. Aici: aportul pe vârste și eticheta, cu linkuri spre cele două publicate.
// Fapte de produs: fiber-blood-orange (descriere + custom.ingrediente / custom.detalii_produs / reviews.*), citite pe 29.11.2026.
// Mențiuni: eticheta nu declară cantitatea de inulină (nici că e din cicoare), nici de ovăz sau glucomanan → nicio mențiune de
// sănătate nu se aplică; doar mențiunea nutrițională „bogat în fibre” (74,0 g/100 g ≥ 6 g/100 g, Reg. 1924/2006).
// Valorile EFSA pe vârste verificate în EFSA DRV summary report 2017 (Table 2): 10/10/14/16/19/21/25 g pe zi.
// Studii verificate cu esummary + efetch pe 29.11.2026: 28676135, 27863994, 20497775, 27492975.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'fiber-blood-orange', title: 'Fiber – băutură cu fibre, aromă portocală roșie, 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH328.jpg?v=1794829001' };
const EFSA = '<a href="https://doi.org/10.2903/j.efsa.2010.1462" rel="noopener">EFSA, 2010</a>';
const EFSA_SUM = '<a href="https://doi.org/10.2903/sp.efsa.2017.e15121" rel="noopener">raportul de sinteză EFSA, 2017</a>';
const REG_1924 = '<a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">Regulamentul (CE) nr. 1924/2006</a>';
const REG_2314 = '<a href="https://eur-lex.europa.eu/eli/reg/2015/2314/oj" rel="noopener">Regulamentul (UE) 2015/2314</a>';

const META = {
  handle: 'suplimente-de-fibre-pe-varste',
  id: 'gid://shopify/Article/1023605604727',
  title: 'Suplimente de fibre pe vârste: aport, etichetă și mituri',
  seoTitle: 'Suplimente de fibre pe vârste: aport, etichetă și mituri',
  seoDesc: 'Suplimente de fibre pe vârste: cât aport de fibre recomandă EFSA de la 1 an la adult, din ce alimente vin, ce scrie pe etichetă și ce mituri nu rezistă.',
  summary: 'EFSA recomandă 25 g de fibre pe zi pentru adulți și între 10 g (1–3 ani) și 21 g (15–17 ani) pentru copii și adolescenți, luate în primul rând din alimente. Un supliment cu fibre completează alimentația; mențiunile de sănătate pentru fibre se aplică doar anumitor fibre, la cantitățile din regulament.',
  keyword: 'suplimente de fibre pe vârste',
  imageAlt: 'Mâini lângă un bol cu fulgi de ovăz, un măr verde, migdale, un borcan cu pudră și un pahar cu apă',
};

const SHORT = [
  'Adulții au nevoie de 25 g de fibre pe zi, după EFSA; la copii, aportul crește cu vârsta, de la 10 g (1–3 ani) la 21 g (15–17 ani).',
  'Fibrele vin mai ales din cereale integrale, leguminoase, legume și fructe; suplimente de fibre doar completează.',
  'O porție de 10 g de Fiber are 7,4 g de fibre din cinci ingrediente, conform etichetei, și se bea cu 150–250 ml de apă.',
  'Mențiunile de sănătate pentru fibre cer anumite fibre, la cantități precise; pentru Fiber nu se aplică.',
];

const BODY = `<p><strong>Suplimente de fibre pe vârste se aleg pornind de la aportul recomandat: EFSA consideră adecvate 25 g de fibre pe zi pentru adulți, iar pentru copii între 10 g (1–3 ani) și 21 g (15–17 ani).</strong> Fibrele alimentare sunt carbohidrați pe care intestinul subțire nu îi digeră și care ajung în intestinul gros. Un supliment e o completare pentru adulți, nu baza.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cat-fibre-pe-varste">Câte fibre îți trebuie pe zi, pe vârste</a></li>
  <li><a href="#alimente">De unde vin fibrele din alimente</a></li>
  <li><a href="#solubile-insolubile">Fibre solubile și insolubile</a></li>
  <li><a href="#ce-contine">Ce conține un supliment cu fibre: eticheta Fiber</a></li>
  <li><a href="#mentiuni">Mențiunile UE pentru fibre și când se aplică</a></li>
  <li><a href="#treptat">Cum introduci fibrele treptat și cu apă</a></li>
  <li><a href="#mituri">Mituri despre suplimentele de fibre</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cat-fibre-pe-varste">Câte fibre îți trebuie pe zi: suplimente de fibre pe vârste</h2>
<p>Aportul adecvat de fibre stabilit de EFSA este de 25 g pe zi pentru adulți și de 2 g pentru fiecare megajoule (MJ) de hrană la copiii de peste un an (${EFSA}).</p>
${table(['Vârsta', 'Aport adecvat de fibre (EFSA)'], [
  ['1–3 ani', '10 g pe zi'],
  ['4–6 ani', '14 g pe zi'],
  ['7–10 ani', '16 g pe zi'],
  ['11–14 ani', '19 g pe zi'],
  ['15–17 ani', '21 g pe zi'],
  ['18 ani și peste', '25 g pe zi'],
])}
<p>Valorile sunt cele din ${EFSA_SUM}, tabelul 2. Același raport arată că adulții din Europa mănâncă în medie între 16 și 29 g de fibre pe zi.</p>
<p>O recenzie a datelor din Europa a ajuns la aceeași concluzie: în sondajele naționale, aportul de fibre nu atinge recomandările (${pubmed('28676135', 'Stephen și colab., 2017')}). Recenzia are și autori din industria alimentară.</p>
<p>Fiber este gândit pentru adulți; la copii, fibrele vin din mâncare, iar un supliment se discută cu pediatrul.</p>

<h2 id="alimente">De unde vin fibrele din alimente</h2>
<p>Principalele surse de fibre, după EFSA, sunt cerealele integrale, leguminoasele, fructele, legumele și cartofii (${EFSA}).</p>
<ul>
  <li><strong>Cereale integrale:</strong> pâine integrală, fulgi de ovăz, orz, orez brun.</li>
  <li><strong>Leguminoase:</strong> fasole, linte, năut, mazăre.</li>
  <li><strong>Legume și fructe:</strong> broccoli, morcovi, varză, mere și pere cu coajă, fructe de pădure.</li>
</ul>
<p>La sportivii cu care lucrăm vedem des același tipar: piept de pui, orez alb și shake-uri, dar puține legume și leguminoase. Recomandăm întâi legume la fiecare masă și leguminoase de câteva ori pe săptămână, apoi un supliment. Vezi și ghidul despre <a href="/blogs/news/digestie-suplimente-fibre-alimentatie-rezultate-maxime">fibrele de acacia și alimentele cu fibre</a>.</p>

<h2 id="solubile-insolubile">Fibre solubile și insolubile</h2>
<p>Fibrele solubile se dizolvă sau se umflă în apă, iar cele insolubile rămân în mare parte neschimbate. Contează însă și dacă fibra face gel și cât fermentează în intestinul gros.</p>
<ul>
  <li><strong>Solubile, care formează gel:</strong> beta-glucanul din ovăz și orz, psylliumul, glucomananul din rădăcina de konjac.</li>
  <li><strong>Solubile, fără gel, ușor fermentate:</strong> inulina, fructooligozaharidele, guma de acacia.</li>
  <li><strong>Insolubile:</strong> tărâțele de grâu, coaja cerealelor, celuloza din legume.</li>
</ul>
<p>O recenzie despre fibrele din suplimente arată că fibrele solubile ușor fermentate, cum e inulina, sunt descompuse de bacterii aproape complet, pe când tărâțele de grâu în particule mari și psylliumul ajung până la capăt și rețin apă (${pubmed('27863994', 'McRorie și McKeown, 2017')}).</p>

<h2 id="ce-contine">Ce conține un supliment cu fibre: eticheta Fiber</h2>
<p>Fiber de la Prime Supplements este o pudră pentru băutură cu aromă de portocală roșie. Fibrele vin din cinci ingrediente: inulină, fibre de acacia, fibre de bambus, făină de ovăz și glucomanan din rădăcină de konjac, plus pulbere din fructe de baobab.</p>
${table(['Pe etichetă', 'Porție de 10 g', 'La 100 g'], [
  ['Fibre', '7,4 g', '74,0 g'],
  ['Valoare energetică', '21,0 kcal', '209,7 kcal'],
  ['Carbohidrați, din care zaharuri', '1,1 g / 0,10 g', '10,8 g / 1,0 g'],
  ['Proteine', '0,20 g', '2,0 g'],
  ['Grăsimi', '0,11 g', '1,1 g'],
])}
<p>Eticheta declară doar totalul de fibre. O porție de 10 g acoperă aproximativ 30% din cele 25 g recomandate adulților (calcul: 7,4 ÷ 25). Pudra are arome și îndulcitori (sucraloză, acesulfam-K), fără zaharuri adăugate, și conține ovăz, deci nu este fără gluten.</p>

${productBox(P, 'Pudră pentru băutură cu 7,4 g de fibre în porția de 10 g, din inulină, acacia, bambus, ovăz și glucomanan; tub de 500 g cu 50 de porții, conform etichetei.', 'Vezi produsul')}

<h2 id="mentiuni">Mențiunile UE pentru fibre și când se aplică</h2>
<p>În UE, fibrele au mențiuni de sănătate doar pentru anumite tipuri de fibre și doar peste o anumită cantitate pe zi.</p>
<ul>
  <li>Fibrele din boabele de ovăz, de orz și fibrele din sfeclă de zahăr contribuie la creșterea volumului fecal, pentru alimentele bogate în fibre de acel tip (${REG}).</li>
  <li>Fibrele din tărâțe de grâu contribuie la creșterea volumului fecal, iar la cel puțin 10 g pe zi, la accelerarea tranzitului intestinal (${REG}).</li>
  <li>Fibrele de secară contribuie la funcționarea normală a intestinului (${REG}).</li>
  <li>Inulina din cicoare contribuie la funcționarea normală a intestinului prin creșterea frecvenței scaunelor, la cel puțin 12 g pe zi de inulină nativă din cicoare (${REG_2314}).</li>
</ul>
<p>De exemplu, într-un studiu, 44 de adulți cu scaune rare au luat 3 × 4 g de inulină pe zi timp de 4 săptămâni sau placebo: mediana a crescut de la 3 la 4 scaune pe săptămână (${pubmed('27492975', 'Micka și colab., 2017')}). Studiul are autori din industria inulinei.</p>
<p>La Fiber, nicio mențiune de sănătate nu se aplică: eticheta nu arată cât din cele 7,4 g sunt inulină, nici că inulina e din cicoare, iar fibrele de ovăz și glucomananul nu au cantitatea declarată separat. Se aplică doar mențiunea nutrițională „bogat în fibre”, permisă de la 6 g de fibre la 100 g (${REG_1924}); Fiber are 74,0 g.</p>

<h2 id="treptat">Cum introduci fibrele treptat și cu apă</h2>
<p>Fibrele se cresc treptat, pe parcursul a una-două săptămâni, și se beau cu lichide suficiente. O creștere bruscă poate aduce gaze și balonare.</p>
<p>Într-un studiu randomizat pe 26 de adulți sănătoși, inulina nativă a fost bine tolerată până la 10 g pe zi, cu gaze și balonare ușoare, iar 10 g de oligofructoză au dat mult mai multe simptome (${pubmed('20497775', 'Bonnema și colab., 2010')}). Studiul a testat doze unice.</p>
<h3>Cum folosești Fiber</h3>
<ul>
  <li>Amesteci 10 g de pudră (aproximativ 1 măsură) cu 150–250 ml de apă.</li>
  <li>Bei o porție pe zi, înainte de masă; bea imediat, pentru că glucomananul se îngroașă.</li>
  <li>Bea suficiente lichide pe parcursul zilei. Dacă nu ești obișnuit cu multe fibre, poți începe cu jumătate de măsură câteva zile, fără să depășești porția de pe etichetă.</li>
  <li>Tubul de 500 g are 50 de porții: la o porție pe zi, ajunge pentru 50 de zile.</li>
</ul>
<p>Dacă iei medicamente, întreabă medicul sau farmacistul la ce distanță de ele bei fibrele. La afecțiuni digestive, sarcină sau alăptare, discută întâi cu medicul. Vezi și <a href="/blogs/news/bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza">cum bei mai multă apă</a>.</p>

<h2 id="mituri">Mituri despre suplimentele de fibre</h2>
<ul>
  <li><strong>„Suplimentul înlocuiește legumele.”</strong> Fals. Alimentele aduc mai multe tipuri de fibre, plus vitamine și minerale (${EFSA}).</li>
  <li><strong>„Toate fibrele solubile fac același lucru.”</strong> Fals, cum am văzut mai sus (${pubmed('27863994', 'McRorie și McKeown, 2017')}).</li>
  <li><strong>„Copiii au nevoie de aceeași cantitate ca adulții.”</strong> Fals. Aportul EFSA crește de la 10 g la 1–3 ani până la 25 g la adulți.</li>
  <li><strong>„Orice produs cu inulină poate scrie că ajută intestinul.”</strong> Fals. Mențiunea cere cel puțin 12 g pe zi de inulină nativă din cicoare, declarată pe etichetă (${REG_2314}).</li>
</ul>
<p>Despre inulină și acacia, separat, am scris în ghidul <a href="/blogs/news/fibre-inulina-acacia-ce-sunt">inulina și fibrele de acacia: ce sunt și prin ce diferă</a>.</p>

${productBox(P, 'Fiber de la Prime Supplements: o porție de 10 g pe zi, înainte de masă, în 150–250 ml de apă. Nota 5 din 5, din 2 recenzii.', 'Comandă Fiber')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Câte fibre trebuie să mănânce un adult pe zi?</h3>
<p>EFSA consideră adecvate 25 g de fibre pe zi pentru adulți, mai ales din alimente; un supliment acoperă doar o parte.</p>
<h3>Câte fibre au nevoie copiii, pe vârste?</h3>
<p>EFSA recomandă 10 g pe zi la 1–3 ani, 14 g la 4–6 ani, 16 g la 7–10 ani, 19 g la 11–14 ani și 21 g la 15–17 ani.</p>
<h3>Pot apărea gaze sau balonare la început?</h3>
<p>Da, mai ales dacă crești fibrele brusc. Crește-le treptat și bea lichide pe parcursul zilei.</p>
<h3>Fiber are mențiune de sănătate pentru intestin?</h3>
<p>Nu. Eticheta nu declară cantitatea de inulină din cicoare sau de fibre de ovăz pe care o cere regulamentul. Are doar mențiunea nutrițională „bogat în fibre”, cu 74,0 g de fibre la 100 g.</p>

<p>Mai multe produse găsești în colecția <a href="/collections/alimente-sanatoase">alimente sănătoase</a>.</p>`;

const SOURCES = [
  { cite: 'Stephen AM, Champ MM, Cloran SJ și colab. Dietary fibre in Europe: current state of knowledge on definitions, sources, recommendations, intakes and relationships to health. Nutr Res Rev. 2017;30(2):149-190.', pmid: '28676135', doi: '10.1017/S095442241700004X' },
  { cite: 'McRorie JW Jr, McKeown NM. Understanding the Physics of Functional Fibers in the Gastrointestinal Tract: An Evidence-Based Approach to Resolving Enduring Misconceptions about Insoluble and Soluble Fiber. J Acad Nutr Diet. 2017;117(2):251-264.', pmid: '27863994', doi: '10.1016/j.jand.2016.09.021' },
  { cite: 'Bonnema AL, Kolberg LW, Thomas W, Slavin JL. Gastrointestinal tolerance of chicory inulin products. J Am Diet Assoc. 2010;110(6):865-8.', pmid: '20497775', doi: '10.1016/j.jada.2010.03.025' },
  { cite: 'Micka A, Siepelmeyer A, Holz A și colab. Effect of consumption of chicory inulin on bowel function in healthy subjects with constipation: a randomized, double-blind, placebo-controlled trial. Int J Food Sci Nutr. 2017;68(1):82-89.', pmid: '27492975', doi: '10.1080/09637486.2016.1212819' },
  { cite: 'EFSA Panel on Dietetic Products, Nutrition and Allergies. Scientific Opinion on Dietary Reference Values for carbohydrates and dietary fibre. EFSA Journal. 2010;8(3):1462.', url: 'https://doi.org/10.2903/j.efsa.2010.1462', label: 'doi:10.2903/j.efsa.2010.1462' },
  { cite: 'EFSA. Dietary Reference Values for nutrients. Summary report. EFSA Supporting publication. 2017:e15121.', url: 'https://doi.org/10.2903/sp.efsa.2017.e15121', label: 'doi:10.2903/sp.efsa.2017.e15121' },
  REG_SRC,
  { cite: 'Regulamentul (UE) 2015/2314 al Comisiei – autorizarea mențiunii de sănătate pentru inulina nativă din cicoare.', url: 'https://eur-lex.europa.eu/eli/reg/2015/2314/oj', label: 'EUR-Lex' },
  { cite: 'Regulamentul (CE) nr. 1924/2006 privind mențiunile nutriționale și de sănătate (anexa: „bogat în fibre”).', url: 'https://eur-lex.europa.eu/eli/reg/2006/1924/oj', label: 'EUR-Lex' },
];

const RELATED = [
  { handle: 'digestie-suplimente-fibre-alimentatie-rezultate-maxime', title: 'Fibre de acacia: ce sunt, cum le iei și ce alimente au fibre', img: A + 'blog-suplimente-fibre-alimentatie-rezultate-maxime-2026-1773539233822_f94a7eca-7807-4d7e-8f81-4b8a3ff9a8ab.png?v=1792127178', summary: 'Fibrele de acacia și alimentele cu fibre.' },
  { handle: 'fibre-inulina-acacia-ce-sunt', title: 'Inulina și fibrele de acacia: ce sunt și prin ce diferă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/blog-fiber-portocala-rosie-bucatarie-16x9.jpg?v=1795908868', summary: 'De unde vin și cum le folosești.' },
  { handle: 'bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza', title: 'Cum bei mai multă apă: 7 trucuri care chiar funcționează', img: A + 'blog-bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza.jpg?v=1792210104', summary: 'Obiceiuri simple pentru hidratare.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['glicem', 'colesterol', 'inim', 'inflam', 'imunit', 'sațietat', 'energie', 'sursă de', 'beneficii', 'rezultat', 'microbiom', 'constipa', 'Prime ']);
