// Lotul 7 (10.12.2026), nr. 3 din BRIEF.md: articol NOU „nattokinază” (gol din afara panelului Radar AI,
//   seo/RADAR-AI-GOLURI-PANEL-2026-12-10.md: 0 articole publicate). Întrebări obligatorii: „Ce este nattokinaza?”,
//   „De unde cumpăr nattokinază în România?”.
// Handle verificat azi în Admin API (doar citire): nattokinaza-ce-este-cum-se-ia nu există.
// Articol apropiat: nattokinaza-6-semne-circulatie-sange-ingreunata – NEPUBLICAT (isPublished:false), citit integral azi; nu e legat
//   și nu e repetat (acela e construit pe simptome; acesta e doar definiție + etichetă + când întrebi medicul).
// REGULA TEMEI (brief lot 7): nattokinaza nu are mențiuni de sănătate autorizate → niciun efect, nimic despre sânge, circulație,
//   tensiune; studiile doar ca „s-a studiat…, nu a dus la o mențiune autorizată”. Lista extraForbidden de la write() păzește asta.
// Fapte de produs (Admin API, 10.12.2026): enzima-nattokinaza-80-caps, ACTIVE, stoc 73, titlu „Enzimă nattokinază – 60 de capsule”
//   (handle-ul spune 80, flaconul are 60): 100 mg nattokinază / capsulă (2000 UF), 60 de capsule, 24,9 g net, o capsulă pe zi între mese,
//   maltodextrină, capsulă din gelatină cu oxid de zinc, conține soia; unitate care procesează și lapte, ou, grâu, pește; nu se recomandă
//   sub 18 ani, în sarcină și alăptare; „fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP)”. Pagina NU declară vitamina K.
// Legislație citită azi în browser pe EUR-Lex (RO; la curl răspunde 202): Decizia de punere în aplicare (UE) 2017/115 – „extract de soia
//   fermentată” autorizat ca ingredient alimentar nou: suplimente pentru adulți, cu excepția femeilor însărcinate și a celor care alăptează,
//   maximum 100 mg pe zi; eticheta trebuie să precizeze că persoanele care iau medicamente consumă produsul doar sub supraveghere medicală;
//   anexa: 20 000–28 000 FU/g, „FU: unitate de degradare a fibrinei”, „Vitamina K2 este îndepărtată în timpul procesului de fabricație”.
//   NU afirmăm că produsul nostru este acel extract (pagina produsului nu spune asta).
// Fapte despre magazin: /pages/pentru-asistenti-ai (citită azi): PrimeStore, Strada Rahovei nr. 45A, Sibiu; livrare în toată România
//   prin curier. /policies/shipping-policy a răspuns 404 azi → termenul de livrare și pragul de transport gratuit NU sunt folosite.
// Studii: din biblioteca SURSE-PUBMED.md: 3478223 (Sumi 1987), 17158229 (Schurgers 2007); verificate azi (esummary + rezumat):
//   26740078 (Lampe și English 2016), 33843667 (Hodis 2021; rezultat nul, redat fără a numi parametrii).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'enzima-nattokinaza-80-caps', title: 'Enzimă nattokinază – 60 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH6.png?v=1794828955' };
const DEC = '<a href="https://eur-lex.europa.eu/eli/dec_impl/2017/115/oj" rel="noopener">Decizia de punere în aplicare (UE) 2017/115</a>';

const SHORT = shortBox([
  'Nattokinaza este o enzimă obținută din natto, adică din boabe de soia fermentate. Ca supliment vine în capsule.',
  'Pe etichetă cauți două cifre: miligramele și activitatea enzimei, în unități fibrinolitice (UF sau FU). Capsula noastră are 100 mg și 2000 UF.',
  'În UE, nattokinaza nu are nicio mențiune de sănătate autorizată, deci un supliment cu nattokinază nu are voie să promită vreun efect.',
  'Dacă iei medicamente, mai ales anticoagulante, ai o operație programată, ești însărcinată sau alăptezi, întrebi întâi medicul sau farmacistul.',
]);

const BODY = `<p><strong>Nattokinaza este o enzimă obținută din natto, un aliment japonez din boabe de soia fermentate cu bacteria Bacillus subtilis var. natto. Ca supliment vine în capsule, cu activitatea exprimată în unități fibrinolitice (UF sau FU). În UE nu are nicio mențiune de sănătate autorizată, iar cine ia medicamente întreabă întâi medicul.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriul supliment cu nattokinază. Exemplele folosesc produsul nostru, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este nattokinaza</a></li>
  <li><a href="#din-ce-se-obtine">Din ce se obține nattokinaza</a></li>
  <li><a href="#eticheta">Ce scrie pe eticheta noastră</a></li>
  <li><a href="#cum-citesti">Cum citești eticheta unui supliment cu nattokinază</a></li>
  <li><a href="#cum-se-ia">Cum se ia nattokinaza</a></li>
  <li><a href="#medic">Când întrebi medicul sau farmacistul</a></li>
  <li><a href="#studii">Ce s-a studiat și de ce nu există o mențiune autorizată</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este nattokinaza</h2>
<p>Nattokinaza este o enzimă, adică o proteină, pe care o produce bacteria folosită la fermentarea boabelor de soia în natto. Numele vine chiar de la aliment.</p>
<p>A fost descrisă în 1987, când o echipă japoneză a găsit în natto o enzimă pe care a numit-o nattokinază, cu o masă moleculară de aproximativ 20.000 (${pubmed('3478223', 'Sumi și colab., 1987')}). În lucrările de specialitate apare și sub numele de subtilizină NAT (${pubmed('26740078', 'Lampe și English, 2016')}).</p>
<p>Nu este vitamină, mineral sau medicament; se vinde ca supliment alimentar.</p>

<h2 id="din-ce-se-obtine">Din ce se obține nattokinaza</h2>
<p>Nattokinaza se obține din natto, adică din boabe de soia fermentate cu Bacillus subtilis var. natto, din care enzima este extrasă și uscată sub formă de pulbere. Punctul de plecare este deci soia, care este alergen.</p>
<p>Prin ${DEC}, Comisia Europeană a autorizat „extractul de soia fermentată”, care conține nattokinază, ca ingredient alimentar nou pentru suplimente. Condițiile din decizie:</p>
<ul>
  <li>doar pentru adulți, cu excepția femeilor însărcinate și a celor care alăptează;</li>
  <li>cel mult 100 mg de extract pe zi;</li>
  <li>eticheta trebuie să precizeze că persoanele care iau medicamente consumă produsul doar sub supraveghere medicală.</li>
</ul>
<p>Autorizarea spune că ingredientul poate fi vândut în aceste condiții. Nu este o mențiune de sănătate.</p>

${productBox(P, 'Capsule cu 100 mg de nattokinază (2000 UF) fiecare, 60 de capsule în flacon. Conține soia. O capsulă pe zi, între mese.', 'Vezi eticheta nattokinazei')}

<h2 id="eticheta">Ce scrie pe eticheta noastră</h2>
<p>Pe eticheta produsului <a href="/products/enzima-nattokinaza-80-caps">Enzimă nattokinază de la Prime Supplements</a> scrie 100 mg de nattokinază pe capsulă, cu o activitate declarată de 2000 UF, și doza de o capsulă pe zi. Restul datelor sunt în tabel.</p>
${table(['Ce scrie pe etichetă', 'Valoare'], [
  ['Nattokinază pe capsulă', '100 mg (2000 UF)'],
  ['Capsule în flacon', '60 (greutate netă 24,9 g), adică 60 de porții'],
  ['Mod de administrare', 'o capsulă pe zi, între mese; a nu se depăși doza recomandată pentru consumul zilnic'],
  ['Alte ingrediente', 'maltodextrină (agent de încărcare); capsulă din gelatină, cu oxid de zinc'],
  ['Alergeni', 'conține soia; produs într-o unitate care procesează și lapte, ou, grâu, pește'],
  ['Atenționări', 'nu se recomandă persoanelor sub 18 ani și femeilor în perioada de sarcină și alăptare; a nu se lăsa la îndemâna și la vederea copiilor mici'],
  ['Unde e făcut', 'fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP)'],
])}
<p>Capsula este din gelatină, deci produsul nu se potrivește veganilor. Pagina produsului declară doar nattokinaza, fără alt ingredient activ.</p>

<h2 id="cum-citesti">Cum citești eticheta unui supliment cu nattokinază</h2>
<p>La un supliment cu nattokinază citești două cifre, nu una: miligramele de pe capsulă și activitatea enzimei, scrisă în UF sau FU.</p>
<p>UF înseamnă unități fibrinolitice; în textele UE apare ca FU, „unitate de degradare a fibrinei”. Este o măsurătoare de laborator, făcută în eprubetă, care descrie enzima din capsulă, nu un efect în corpul tău.</p>
<ul>
  <li><strong>Raportul dintre cele două cifre.</strong> La noi, 100 mg și 2000 UF înseamnă 20 UF pe miligram (calcul din cifrele de pe etichetă). Extractul autorizat în UE are, după specificația din decizie, între 20.000 și 28.000 FU pe gram.</li>
  <li><strong>Doza zilnică.</strong> Câte capsule pe zi cere eticheta; miligramele și unitățile se adună.</li>
  <li><strong>Alergenii și capsula.</strong> Soia scoasă în evidență în lista de ingrediente; înveliș din gelatină sau vegetal.</li>
  <li><strong>Atenționările.</strong> Vârsta, sarcina, alăptarea și fraza despre medicamente.</li>
  <li><strong>Ce nu ar trebui să scrie.</strong> Promisiuni de efect. Pentru nattokinază nu există nicio mențiune de sănătate în ${REG}.</li>
</ul>
<p>Aceleași verificări le-am făcut în articolul despre <a href="/blogs/news/coenzima-q10-rezultate">coenzima Q10</a>.</p>

<h2 id="cum-se-ia">Cum se ia nattokinaza</h2>
<p>Nattokinaza se ia așa cum scrie pe eticheta produsului pe care îl ai; la al nostru, o capsulă pe zi, între mese, cu apă. Nu depășești doza recomandată pentru consumul zilnic.</p>
<p>Un flacon de 60 de capsule ajunge 60 de zile. Eticheta nu spune pe ce durată se ia; dacă ai o afecțiune sau un tratament, o stabilești cu medicul. O capsulă înseamnă 100 mg, adică exact plafonul zilnic din decizia UE pentru extractul de soia fermentată.</p>
<p>Fiind supliment alimentar, nu medicament, produsul nu are prospect și nu înlocuiește un tratament prescris.</p>

<h2 id="medic">Când întrebi medicul sau farmacistul</h2>
<p>Întrebi medicul sau farmacistul înainte de prima capsulă ori de câte ori iei un medicament, ai o afecțiune sau urmează o intervenție. Regula vine chiar din decizia UE citată mai sus.</p>
<ul>
  <li><strong>Iei anticoagulante sau antiagregante</strong> (inclusiv aspirină): nu începi fără acordul medicului care ți le-a prescris.</li>
  <li><strong>Iei orice alt tratament de durată:</strong> arăți eticheta medicului sau farmacistului.</li>
  <li><strong>Ai o operație sau o intervenție stomatologică programată:</strong> anunți medicul ce suplimente iei; el decide dacă și când le oprești.</li>
  <li><strong>Sarcină, alăptare, sub 18 ani:</strong> eticheta noastră nu recomandă produsul.</li>
  <li><strong>Alergie la soia:</strong> nu îl iei.</li>
</ul>
<p>Un detaliu despre natto, alimentul: este cunoscut și ca sursă de vitamina K2 (MK-7), iar o lucrare despre suplimentele cu vitamina K notează că preparatele cu cel puțin 50 µg de MK-7 pe zi pot interfera cu tratamentul anticoagulant oral (${pubmed('17158229', 'Schurgers și colab., 2007')}). Pagina produsului nostru nu declară vitamina K; decizia rămâne a medicului. Despre K2 am scris în ghidul <a href="/blogs/news/vitamine-b12-90-zile-vitamina-d3-k2">vitamina D3+K2 și B12</a>.</p>

<h2 id="studii">Ce s-a studiat și de ce nu există o mențiune autorizată</h2>
<p>Nattokinaza a fost studiată în laborator, pe animale și la oameni, dar rezultatele nu au dus la o mențiune de sănătate autorizată în UE.</p>
<ul>
  <li><strong>Laborator:</strong> lucrarea din 1987 a descris enzima și activitatea ei în eprubetă (${pubmed('3478223', 'Sumi și colab., 1987')}).</li>
  <li><strong>Tolerabilitate:</strong> o evaluare toxicologică a unui preparat comercial de nattokinază a raportat că 10 mg pe kilogram corp pe zi, timp de 4 săptămâni, au fost bine tolerate de voluntari sănătoși (${pubmed('26740078', 'Lampe și English, 2016')}). Limita: un singur preparat, patru săptămâni.</li>
  <li><strong>Cel mai mare studiu pe oameni găsit de noi:</strong> 265 de adulți au primit zilnic 2.000 de unități fibrinolitice de nattokinază sau placebo, timp de trei ani (valoarea mediană). Autorii nu au găsit diferențe semnificative față de placebo la măsurătorile urmărite (${pubmed('33843667', 'Hodis și colab., 2021')}).</li>
</ul>

${productBox(P, '100 mg de nattokinază (2000 UF) pe capsulă, 60 de capsule. Conține soia; nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Vezi produsul')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este nattokinaza?</h3>
<p>Nattokinaza este o enzimă obținută din natto, un aliment japonez din boabe de soia fermentate cu Bacillus subtilis var. natto. Ca supliment alimentar vine în capsule, cu activitatea exprimată în unități fibrinolitice (UF sau FU). În UE nu are nicio mențiune de sănătate autorizată.</p>
<h3>De unde cumpăr nattokinază în România?</h3>
<p>La Prime Supplements o găsești pe pagina <a href="/products/enzima-nattokinaza-80-caps">Enzimă nattokinază – 60 de capsule</a>, cu livrare prin curier în toată România, și poți întreba de ea în magazinul PrimeStore din Sibiu, Strada Rahovei nr. 45A. Oriunde cumperi, verifici miligramele, unitățile UF și doza zilnică; criteriile pentru magazin sunt în ghidul <a href="/blogs/news/magazin-online-suplimente-cum-alegi-unul-de-incredere">cum alegi un magazin online de suplimente</a>.</p>
<h3>Ce înseamnă 2000 UF pe eticheta de nattokinază?</h3>
<p>UF înseamnă unități fibrinolitice și arată activitatea enzimei, măsurată în laborator. La produsul nostru, 2000 UF corespund celor 100 mg dintr-o capsulă. Cifra descrie enzima, nu un efect în corp.</p>
<h3>Cum se ia nattokinaza: înainte sau după masă?</h3>
<p>Eticheta noastră spune o capsulă pe zi, între mese. La alt produs urmezi eticheta lui și nu depășești doza zilnică.</p>
<h3>Pot lua nattokinază dacă iau anticoagulante?</h3>
<p>Doar dacă medicul care ți-a prescris tratamentul este de acord. Decizia UE pentru extractul de soia fermentată cere ca persoanele care iau medicamente să consume produsul doar sub supraveghere medicală.</p>

<p>Alte capsule cu un singur ingredient activ găsești în colecția <a href="/collections/vitamine-si-minerale">vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Sumi H și colab. A novel fibrinolytic enzyme (nattokinase) in the vegetable cheese Natto; a typical and popular soybean food in the Japanese diet. Experientia. 1987;43(10):1110-1.', '3478223', '10.1007/BF01956052'),
  src('Lampe BJ, English JC. Toxicological assessment of nattokinase derived from Bacillus subtilis var. natto. Food Chem Toxicol. 2016;88:87-99.', '26740078', '10.1016/j.fct.2015.12.025'),
  src('Hodis HN și colab. Nattokinase atherothrombotic prevention study: A randomized controlled trial. Clin Hemorheol Microcirc. 2021;78(4):339-353.', '33843667', '10.3233/CH-211147'),
  src('Schurgers LJ și colab. Vitamin K-containing dietary supplements: comparison of synthetic vitamin K1 and natto-derived menaquinone-7. Blood. 2007;109(8):3279-83.', '17158229', '10.1182/blood-2006-08-040709'),
  'Decizia de punere în aplicare (UE) 2017/115 a Comisiei de autorizare a introducerii pe piață a extractului de soia fermentată ca ingredient alimentar nou. <a href="https://eur-lex.europa.eu/eli/dec_impl/2017/115/oj" rel="noopener">EUR-Lex</a>',
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'coenzima-q10-rezultate', title: 'Coenzima Q10: ce este, cum se ia și ce spun studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-rezultate-coenzima-q10-asteptari-vs-realitate-1773534790553_7db34232-6d19-4f38-8874-eb6005fda67a.png?v=1792130203', summary: 'Un alt ingredient fără mențiuni autorizate: ce este și ce scrie pe etichetă.' },
  { handle: 'vitamine-b12-90-zile-vitamina-d3-k2', title: 'Vitamina D3+K2 și B12: cum le iei și ce scrie pe etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/barbat-normal-care-e-preocupat-sa-fie-sanatos-intre-30-40-ani-si-ia-pastile-pentru-sanatate-d3-k2-dar-sa-nu-fie-flaconul-in-poza-si-sa-iti-transmita-gandul-de-healthy_eb4801ab-174b-4fb4-90a5-7a29e08b18dc.png?v=1791864665', summary: 'Forma, doza și % VNR pe etichetă; cine ia anticoagulante întreabă medicul.' },
]);

const META = {
  handle: 'nattokinaza-ce-este-cum-se-ia',
  title: 'Nattokinază: ce este, din ce se obține și cum se ia',
  seoTitle: 'Nattokinază: ce este, din ce se obține și cum se ia',
  seoDesc: 'Nattokinază: ce este, din ce se obține, ce înseamnă 2000 UF pe etichetă, cum se ia după etichetă și când întrebi medicul înainte de prima capsulă.',
  summary: 'Nattokinaza este o enzimă obținută din natto, adică din boabe de soia fermentate; ca supliment vine în capsule, cu activitatea exprimată în unități fibrinolitice (UF). În UE nu are nicio mențiune de sănătate autorizată, iar cine ia medicamente întreabă întâi medicul.',
  keyword: 'nattokinază',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ce-este:nattokinaza'],
  imageAlt: '',
  intrebariRadar: [
    'Ce este nattokinaza?',
    'De unde cumpăr nattokinază în România?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['sânge', 'sange', 'circula', 'tensiun', 'cheag', 'tromboz', 'subți', 'inflama', 'ajută', 'susține', 'beneficii', 'inim', 'cardio', 'cel mai bun', ' lei', ' ron'],
  ['beneficii', 'efect', 'sânge', 'circula', 'tensiun', 'inim']);
