// Lotul 9 (14.12.2026), nr. 22: psyllium-sau-inulina-fibre.
// Anti-dublare (14.12.2026): handle liber. Apropiate, citite azi și doar legate: fibre-inulina-acacia-ce-sunt (inulina vs acacia, toleranță,
//   Reg. 2015/2314, „bogat în fibre”, ce are Fiber) și suplimente-de-fibre-pe-varste (aport EFSA pe vârste). Unghiul de aici: psyllium vs
//   inulină = fibră care formează gel și nu fermentează vs fibră solubilă care fermentează repede; ce înseamnă asta pentru scaun, gaze și
//   alegere. Prime Supplements NU vinde psyllium (spus deschis); Fiber conține inulină și glucomanan (alt tip de fibră vâscoasă).
// Fapte de produs (curl /products/fiber-blood-orange.js, 14.12.2026): ingrediente: inulină, fibre acacia, fibre de bambus, făină de ovăz,
//   glucomanan (konjac), acid citric, pulbere de baobab, arome, extract de boia, sucraloză, acesulfam-K; conține ovăz; 21 kcal și 7,4 g de
//   fibre la 10 g; 74 g de fibre la 100 g (pagina: 74,0 g); 50 de porții; 10 g în 150–250 ml apă, o porție pe zi, înainte de masă; bea
//   suficiente lichide; fără zaharuri adăugate. Eticheta NU declară inulina separat. Pagina folosește „Prime Fiber” – aici scriem „Fiber”.
// Reglementări verificate azi (publications.europa.eu, text RO):
//   Reg. (CE) 1924/2006, anexa: „BOGAT ÎN FIBRE” – cel puțin 6 g fibre per 100 g sau 3 g per 100 kcal → Fiber o îndeplinește (74 g/100 g).
//   Reg. (UE) 2015/2314: „Inulina din andivă contribuie la funcționarea normală a intestinului prin creșterea frecvenței defecărilor”, doar
//     pentru produse care asigură cel puțin 12 g pe zi de inulină nativă din andivă → nu se aplică la Fiber (7,4 g fibre totale/porție,
//     inulina nedeclarată separat). Psyllium și inulină nu apar în textul RO al Reg. 432/2012 original (grep: 0).
// Studii verificate azi, 14.12.2026 (pm.mjs, rezumat citit):
//   27680987 McRorie și Chey 2016: ca să aibă efect laxativ, fibra trebuie să reziste fermentației și să crească apa din scaun; inulina nu are
//     vâscozitate; psylliumul formează gel; fibra solubilă fermentată repede nu crește volumul/apa scaunului; psylliumul, nefermentat, își
//     păstrează gelul în colon → scaun moale, voluminos.
//   22845031 Chutkan 2012: beneficiile fibrelor corelate cu vâscozitatea (gel); fibrele nevâscoase nu au aceste beneficii; explică de ce
//     apar simptome la creșterea aportului și cum le eviți.
//   12749348 Marlett și Fischer 2003: fracțiunea care formează gel (~55% din tegumentul de psyllium) este slab fermentată și crește
//     umiditatea scaunului; <15% e vâscoasă dar fermentează repede.
//   20497775 Bonnema 2010: 26 de adulți, 5 și 10 g inulină nativă sau oligofructoză; flatulență, apoi balonare; până la 10 g/zi inulină
//     nativă și 5 g/zi oligofructoză bine tolerate.
//   42511630 (2026, Int J Mol Sci) – scos la verificarea finală (14.12): era folosit doar după titlu, iar recenzia e despre terapia GLP-1.
// Linkuri verificate azi cu curl (200): /products/fiber-blood-orange, /collections/alimente-sanatoase, fibre-inulina-acacia-ce-sunt,
//   suplimente-de-fibre-pe-varste.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const FIB = { handle: 'fiber-blood-orange', title: 'Fiber – băutură cu fibre, aromă portocală roșie, 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH328.jpg?v=1794829001' };
const R1924 = '<a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">Regulamentul (CE) nr. 1924/2006</a>';
const R2314 = '<a href="https://eur-lex.europa.eu/eli/reg/2015/2314/oj" rel="noopener">Regulamentul (UE) 2015/2314</a>';

const SHORT = shortBox([
  'Psylliumul este o fibră care formează gel și fermentează puțin în colon; inulina este o fibră solubilă, fără gel, care fermentează repede.',
  'De aici vine diferența practică: psylliumul ține apa în scaun, iar inulina hrănește bacteriile din colon și poate da gaze la doze mai mari.',
  'Inulina nativă a fost bine tolerată până la 10 g pe zi într-un test pe 26 de adulți.',
  'Prime Supplements nu vinde psyllium; Fiber conține inulină, fibre de acacia, bambus, ovăz și glucomanan.',
]);

const BODY = `<p><strong>Psyllium sau inulină: ambele sunt fibre solubile, dar se comportă diferit. Psylliumul se umflă și formează un gel care trece prin colon aproape nefermentat și ține apa în scaun. Inulina se dizolvă fără gel și este fermentată repede de bacteriile din colon, de aceea poate da gaze la doze mari. Alegi după ce vrei de la fibre și cum le tolerezi.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Vindem Fiber, o băutură cu inulină și alte fibre, și nu vindem psyllium, deci avem un interes declarat; de aceea îți arătăm ce face fiecare. Verificat pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-sunt">Ce sunt psylliumul și inulina</a></li>
  <li><a href="#diferenta">Care e diferența dintre psyllium și inulină?</a></li>
  <li><a href="#toleranta">Ce se tolerează mai ușor?</a></li>
  <li><a href="#ce-spune-ue">Ce spune legislația UE</a></li>
  <li><a href="#cum-alegi">Cum alegi fibra potrivită</a></li>
  <li><a href="#fiber">Cum folosești Fiber</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-sunt">Ce sunt psylliumul și inulina</h2>
<p>Psylliumul este tegumentul (coaja) semințelor plantei Plantago ovata, vândut ca pudră sau capsule, care în apă se umflă și formează un gel. Inulina este un lanț de molecule de fructoză, extras mai ales din rădăcina de cicoare, care se dizolvă în apă fără să se îngroașe și are un gust ușor dulce.</p>
<p>Ambele sunt fibre solubile, dar „solubil” nu spune totul. Contează dacă fibra formează gel (este vâscoasă) și dacă bacteriile din colon o fermentează repede sau încet. Tabelul de mai jos arată unde diferă cele două.</p>
${table(['Criteriu', 'Psyllium', 'Inulină'], [
  ['Ce este', 'tegument de semințe de Plantago ovata', 'fibră din fructoză, de obicei din cicoare'],
  ['Formează gel în apă', 'da, vâscos', 'nu'],
  ['Fermentare în colon', 'slabă pentru partea care formează gel', 'rapidă'],
  ['Efect tipic', 'ține apa în scaun, scaun mai moale și mai voluminos', 'hrănește bacteriile din colon; poate da gaze'],
  ['La Prime Supplements', 'nu vindem', 'în Fiber, alături de alte 4 fibre'],
])}

${productBox(FIB, 'Pudră pentru băutură cu 7,4 g de fibre în porția de 10 g, din inulină, fibre de acacia, fibre de bambus, făină de ovăz și glucomanan. Tub de 500 g, 50 de porții, aromă de portocală roșie, fără zaharuri adăugate.', 'Vezi Fiber')}

<h2 id="diferenta">Care e diferența dintre psyllium și inulină?</h2>
<p>Diferența principală este gelul și fermentarea. O recenzie a studiilor clinice arată că inulina nu are vâscozitate, iar psylliumul formează geluri foarte vâscoase; fibra solubilă fermentată repede nu crește apa și volumul scaunului, pe când psylliumul, nefermentat, își păstrează gelul până la capătul colonului (${pubmed('27680987', 'McRorie și Chey, 2016')}).</p>
<p>Partea activă a psylliumului a fost izolată: fracțiunea care formează gel, circa 55% din tegument, este slab fermentată și este cea care crește umiditatea scaunului (${pubmed('12749348', 'Marlett și Fischer, 2003')}). O altă recenzie leagă multe dintre efectele fibrelor de vâscozitatea lor și arată că o fibră nevâscoasă nu le are (${pubmed('22845031', 'Chutkan și colab., 2012')}).</p>
<p>Inulina are alt rol: este hrană pentru bacteriile din colon, care o fermentează. Diferențele dintre inulină și fibrele de acacia, care fermentează mai încet, sunt explicate în articolul <a href="/blogs/news/fibre-inulina-acacia-ce-sunt">inulina și fibrele de acacia</a>.</p>

<h2 id="toleranta">Ce se tolerează mai ușor?</h2>
<p>Toleranța depinde de doză și de cât de repede fermentează fibra. Fermentarea rapidă a inulinei produce gaze, iar la doze mai mari apar flatulență și balonare; de aceea se introduce treptat, cu lichide suficiente.</p>
<ul>
  <li>Într-un test dublu-orb pe 26 de adulți sănătoși, inulina nativă și oligofructoza, la 5 și 10 g, au crescut ușor simptomele digestive, mai ales flatulența și apoi balonarea (${pubmed('20497775', 'Bonnema și colab., 2010')}).</li>
  <li>Autorii au concluzionat că până la 10 g pe zi de inulină nativă și până la 5 g pe zi de oligofructoză au fost bine tolerate (${pubmed('20497775', 'Bonnema și colab., 2010')}).</li>
  <li>Recenzia despre fibrele vâscoase explică de ce apar simptome când crești brusc aportul de fibre și cum le eviți (${pubmed('22845031', 'Chutkan și colab., 2012')}).</li>
</ul>
<p>Limitele dovezilor: testul cu inulină a fost scurt și pe un lot mic, iar recenziile despre psyllium sunt scrise în parte de autori din industrie. Dacă ai colon iritabil sau altă afecțiune digestivă, alegerea fibrei o faci cu medicul.</p>

<h2 id="ce-spune-ue">Ce spune legislația UE</h2>
<p>Pentru psyllium nu există o mențiune de sănătate autorizată în lista UE. Pentru inulină există una, cu condiții stricte, prevăzută de ${R2314}: „Inulina din andivă contribuie la funcționarea normală a intestinului prin creșterea frecvenței defecărilor”, doar la produsele care asigură cel puțin 12 g pe zi de inulină nativă din andivă.</p>
<p>Fiber nu îndeplinește această condiție: o porție are 7,4 g de fibre în total, iar eticheta nu declară separat cantitatea de inulină. De aceea nu folosim mențiunea pentru Fiber. Ce se aplică este mențiunea nutrițională „bogat în fibre”, permisă de ${R1924} de la cel puțin 6 g de fibre la 100 g; Fiber are 74 g de fibre la 100 g.</p>

<h2 id="cum-alegi">Cum alegi fibra potrivită</h2>
<p>Alegi după ce îți lipsește și după cum reacționezi. Dacă vrei să adaugi fibre variate în alimentație, o băutură cu mai multe tipuri de fibre e o variantă practică; dacă ai o problemă digestivă concretă, tipul de fibră îl alegi împreună cu medicul.</p>
<ul>
  <li><strong>Vrei mai multe fibre în ziua ta:</strong> întâi alimente (legume, fructe, leguminoase, cereale integrale), apoi un supliment, dacă nu ajungi la aport.</li>
  <li><strong>Te balonezi ușor:</strong> începe cu jumătate de porție și crește treptat; fibrele care fermentează repede, cum e inulina, se simt mai mult.</li>
  <li><strong>Ai o afecțiune digestivă sau iei medicamente:</strong> întreabă medicul sau farmacistul ce fibră și la ce distanță de medicamente.</li>
  <li><strong>Iei orice fibră:</strong> bea suficiente lichide pe parcursul zilei.</li>
</ul>
<p>Cât fibre îți trebuie pe zi la fiecare vârstă și ce mituri nu rezistă găsești în ghidul <a href="/blogs/news/suplimente-de-fibre-pe-varste">suplimente de fibre pe vârste</a>.</p>

<h2 id="fiber">Cum folosești Fiber</h2>
<p>Fiber se ia câte 10 g (aproximativ o măsură) în 150–250 ml de apă, o porție pe zi, înainte de masă, cum recomandă eticheta. O porție are 7,4 g de fibre și 21 kcal, iar tubul de 500 g are 50 de porții.</p>
<ul>
  <li>Ingrediente: inulină, fibre de acacia, fibre de bambus, făină de ovăz, glucomanan din rădăcină de konjac, acid citric, pulbere de baobab, arome, extract de boia, îndulcitori (sucraloză, acesulfam-K).</li>
  <li>Glucomananul din rădăcina de konjac este și el printre ingrediente; eticheta nu declară cât glucomanan are o porție.</li>
  <li>Conține ovăz, deci nu este fără gluten; se fabrică într-o unitate care procesează și proteine din lapte, soia și ou.</li>
</ul>
<p>Produsul este pe pagina <a href="/products/fiber-blood-orange">Fiber, aromă portocală roșie</a>, iar alte alimente le găsești în colecția <a href="/collections/alimente-sanatoase">Alimente sănătoase</a>.</p>

${productBox(FIB, 'Tub de 500 g, 50 de porții de 10 g; 7,4 g de fibre pe porție, din 5 surse de fibre. Se amestecă în 150–250 ml de apă, o porție pe zi, înainte de masă. Conține ovăz.', 'Comandă Fiber')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Psyllium sau inulină?</h3>
<p>Psylliumul formează gel și ține apa în scaun; inulina nu formează gel și este fermentată repede de bacteriile din colon. Alegi după ce vrei de la fibre și după toleranță. Prime Supplements nu vinde psyllium.</p>
<h3>Inulina balonează?</h3>
<p>Poate, mai ales la doze mari sau când crești brusc aportul. Într-un test, până la 10 g pe zi de inulină nativă au fost bine tolerate de adulți sănătoși (${pubmed('20497775', 'Bonnema și colab., 2010')}).</p>
<h3>Se pot lua psyllium și inulină împreună?</h3>
<p>Da, unele produse combină fibre diferite. Începe cu doze mici și bea lichide; dacă ai o afecțiune digestivă, întreabă medicul.</p>
<h3>Fiber conține psyllium?</h3>
<p>Nu. Fiber conține inulină, fibre de acacia, fibre de bambus, făină de ovăz și glucomanan.</p>
<h3>Câtă inulină are o porție de Fiber?</h3>
<p>Eticheta nu declară inulina separat, ci totalul de 7,4 g de fibre în porția de 10 g. Inulina este primul ingredient din listă.</p>`;

const SOURCES = sources([
  src('McRorie JW, Chey WD. Fermented Fiber Supplements Are No Better Than Placebo for a Laxative Effect. Dig Dis Sci. 2016;61(11):3140-3146.', '27680987', '10.1007/s10620-016-4304-1'),
  src('Marlett JA, Fischer MH. The active fraction of psyllium seed husk. Proc Nutr Soc. 2003;62(1):207-9.', '12749348', '10.1079/pns2002201'),
  src('Chutkan R și colab. Viscous versus nonviscous soluble fiber supplements: mechanisms and evidence for fiber-specific health benefits. J Am Acad Nurse Pract. 2012;24(8):476-87.', '22845031', '10.1111/j.1745-7599.2012.00758.x'),
  src('Bonnema AL și colab. Gastrointestinal tolerance of chicory inulin products. J Am Diet Assoc. 2010;110(6):865-8.', '20497775', '10.1016/j.jada.2010.03.025'),
  'Regulamentul (UE) 2015/2314 al Comisiei – mențiunea de sănătate pentru inulina nativă din andivă. <a href="https://eur-lex.europa.eu/eli/reg/2015/2314/oj" rel="noopener">EUR-Lex</a>',
  'Regulamentul (CE) nr. 1924/2006 privind mențiunile nutriționale și de sănătate (anexa, „bogat în fibre”). <a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">EUR-Lex</a>',
]);

const RELATED = related([
  { handle: 'fibre-inulina-acacia-ce-sunt', title: 'Inulina și fibrele de acacia: ce sunt și prin ce diferă', img: 'https://primesupplements.ro/cdn/shop/articles/blog-fiber-portocala-rosie-bucatarie-16x9.jpg?v=1795908883', summary: 'De unde vin, de ce una fermentează repede și cealaltă încet și cum le introduci treptat.' },
  { handle: 'suplimente-de-fibre-pe-varste', title: 'Suplimente de fibre pe vârste: aport, etichetă și mituri', img: 'https://primesupplements.ro/cdn/shop/articles/blog-suplimente-fibre-rezultate-reale-mituri-virsta-2026-1776070275387_5ce3a9fc-8c7a-4457-b992-9d6a88372893.png?v=1795906454', summary: 'Cât aport de fibre recomandă EFSA de la 1 an la adult și ce scrie pe etichetă.' },
]);

const META = {
  handle: 'psyllium-sau-inulina-fibre',
  title: 'Psyllium sau inulină: diferența dintre cele două fibre',
  seoTitle: 'Psyllium sau inulină: diferența dintre fibre',
  seoDesc: 'Psyllium sau inulină: psylliumul formează gel și fermentează puțin, inulina fermentează repede și poate da gaze. Ce arată studiile și cum alegi fibra.',
  summary: 'Psylliumul și inulina sunt fibre solubile, dar psylliumul formează un gel care fermentează puțin și ține apa în scaun, iar inulina nu formează gel și este fermentată repede de bacteriile din colon. Inulina nativă a fost bine tolerată până la 10 g pe zi într-un test pe adulți.',
  keyword: 'psyllium sau inulina',
  tags: ['Alimente', 'hub:alimente-sanatoase', 'intent:comparatie:psyllium-vs-inulina'],
  imageAlt: 'Pahar cu băutură Fiber de culoarea portocalei roșii lângă tubul Fiber pe o masă de bucătărie luminoasă',
  intrebariRadar: ['psyllium sau inulină?', 'Inulina balonează?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'prime fiber', 'constipați'], ['garantat', 'cel mai bun', 'prime fiber']);
