// Lotul 7 (10.12.2026), extindere, nr. 19: „silimarina sau armurariu” · „silimarina sau anghinare” (sugestii Google România).
// Unghi îngust: plantă vs. grup de compuși vs. extract standardizat; ceai, semințe, ulei, capsule; anghinarea ca altă plantă.
// Modul de administrare și atenționările pe larg rămân în articolul 2 al lotului (silimarina-prospect-mod-de-administrare-contraindicatii,
//   scris în paralel; linkul dă 404 până la publicare). Ora de administrare rămâne la nr. 18.
// Anti-dublare (Admin API, 10.12.2026): articolele vechi cu silimarină (protectie-ficat-…, detox-ficat-…) sunt toate nepublicate
//   (isPublished:false) și nu sunt legate. Handle-ul nou nu există (404).
// Fapte de produs (Admin API, doar citire, 10.12.2026): silimarina-80-caps „Extract de silimarină – 80 de capsule”, ACTIVE, stoc 66.
//   Per capsulă 440 mg extract din semințe de armurariu (Silybum marianum), din care 352 mg silimarină (80%); 1 capsulă pe zi,
//   preferabil în timpul sau după masă; 80 de porții (76 g net); capsulă din gelatină (cu oxid de zinc), maltodextrină, antiaglomeranți;
//   nu sub 18 ani, sarcină, alăptare; unitate care procesează lapte, ou, soia, grâu, pește; fabricat în UE.
// Ce NU vindem: ceai, semințe, ulei de armurariu, anghinare (Liver Protect, care conține armurariu și anghinare, e DRAFT: nepomenit).
// Mențiuni: silimarina, armurariul și anghinarea nu au mențiuni de sănătate autorizate (Reg. 432/2012) → fără niciun efect promis.
// Studii verificate azi, 10.12.2026 (esummary + efetch rezumat): 35510639 (Křen 2022), 33587317 (Tvrdý 2021), 31181687 (Di Costanzo 2019),
//   26310198 (Ben Salem 2015). Din bibliotecă (SURSE-PUBMED.md, recitite azi): 30080294 (Abenavoli 2018), 16164374 (Kidd 2005).
//   RESPINS: 33473288 (Aziz 2021, conținutul de silimarină și ceai de armurariu) – articol RETRAS în 2024.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'silimarina-80-caps', title: 'Extract de silimarină – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH4.png?v=1794828955' };

const SHORT = shortBox([
  'Armurariul (Silybum marianum) este planta; silimarina este grupul de compuși din semințele ei. Nu sunt două produse concurente.',
  'Diferența practică este între forme: ceaiul, semințele și uleiul nu declară silimarina, extractul standardizat o declară în miligrame.',
  'Extractul de silimarină Prime Supplements: 440 mg extract din semințe de armurariu pe capsulă, din care 352 mg silimarină (80%).',
  'Anghinarea este altă plantă, cu alți compuși. Nici silimarina, nici anghinarea nu au mențiuni de sănătate autorizate în UE.',
]);

const BODY = `<p><strong>Silimarina și armurariul nu sunt două lucruri diferite între care alegi: armurariul (Silybum marianum) este planta, iar silimarina este grupul de compuși din semințele ei. Diferența reală este între forme. Un ceai sau o pulbere de armurariu nu declară câtă silimarină conține; un extract standardizat o declară în miligrame, pe capsulă.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv un extract de silimarină în capsule. Exemplele folosesc produsul nostru, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice flacon sau cutie de ceai.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Silimarină sau armurariu: răspunsul scurt</a></li>
  <li><a href="#cine-e-cine">Armurariu, silimarină, silibină: cine e cine</a></li>
  <li><a href="#forme">Ceai, semințe, ulei sau extract: ce diferă</a></li>
  <li><a href="#eticheta">Cum citești „80% silimarină” pe etichetă</a></li>
  <li><a href="#anghinare">Silimarină sau anghinare: două plante diferite</a></li>
  <li><a href="#studii">Ce s-a studiat și ce statut au în UE</a></li>
  <li><a href="#medic">Când întrebi medicul sau farmacistul</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Silimarină sau armurariu: răspunsul scurt</h2>
<p>Între silimarină și armurariu nu alegi una în locul celeilalte, pentru că silimarina vine din armurariu. Alegi forma: planta ca atare (ceai, semințe măcinate, ulei) sau un extract din semințe, standardizat la un procent de silimarină.</p>
<p>O sinteză despre armurariu îl descrie ca plantă din familia Asteraceae, folosită de aproximativ 2000 de ani, ale cărei fructe conțin un amestec de flavonolignani numit silimarină (${pubmed('30080294', 'Abenavoli și colab., 2018')}). „Fructele” din textele botanice sunt ceea ce numim de obicei semințe de armurariu.</p>

${productBox(P, 'Extract din semințe de armurariu (Silybum marianum), standardizat la 80% silimarină: 440 mg extract pe capsulă, din care 352 mg silimarină. O capsulă pe zi.', 'Vezi Extractul de silimarină')}

<h2 id="cine-e-cine">Armurariu, silimarină, silibină: cine e cine</h2>
<p>Cele trei cuvinte descriu trei niveluri: planta, amestecul de compuși din semințe și compusul principal din acel amestec. Pe etichete apar toate, uneori amestecate, de aici confuzia.</p>
${table(['Cuvântul de pe etichetă', 'Ce este', 'Unde îl găsești'], [
  ['Armurariu (Silybum marianum, ciulinul laptelui)', 'planta, din familia Asteraceae', 'ceai, semințe, pulbere, ulei, extract'],
  ['Silimarină', 'amestecul de flavonolignani din semințe', 'extractele din semințe; procentul apare pe etichetă'],
  ['Silibină (silibinină)', 'componenta principală a silimarinei', 'unele etichete o declară separat'],
])}
<p>Pe lângă silibină, silimarina mai conține izosilibină, silicristină, silidianină și alți compuși înrudiți (${pubmed('35510639', 'Křen și Valentová, 2022')}). Aceeași recenzie notează că multe neînțelegeri din literatură vin din compoziția nestandardizată a preparatelor și din confuzia dintre silimarină și silibină.</p>

<h2 id="forme">Ceai, semințe, ulei sau extract: ce diferă</h2>
<p>Formele de armurariu diferă prin ce declară eticheta: doar extractul standardizat spune câtă silimarină primești. La ceai mai apare o problemă: o recenzie descrie silimarina ca fiind slab solubilă în apă, sub 50 µg/mL (${pubmed('31181687', 'Di Costanzo și Angelico, 2019')}), deci o infuzie nu este echivalentul unui extract.</p>
${table(['Forma', 'Ce scrie de obicei pe etichetă', 'Ce nu afli'], [
  ['Ceai de armurariu', 'grame de plantă pe plic', 'câtă silimarină ajunge în cană'],
  ['Semințe măcinate sau pulbere', 'grame de semințe pe porție', 'conținutul de silimarină, care variază de la un lot la altul'],
  ['Ulei de armurariu', 'ml sau grame de ulei', 'silimarina; uleiul este partea grasă a seminței'],
  ['Extract standardizat (capsule)', 'mg de extract și procentul de silimarină', 'rămâne să verifici doza zilnică și atenționările'],
])}
<p>Noi vindem doar extractul standardizat în capsule. Nu avem ceai, semințe sau ulei de armurariu, așa că pentru acestea citești eticheta producătorului lor.</p>
<p>Nici extractul nu se absoarbe integral: silibina, ca alte flavonoide, se absoarbe slab (${pubmed('16164374', 'Kidd și Head, 2005')}).</p>

<h2 id="eticheta">Cum citești „80% silimarină” pe etichetă</h2>
<p>„Standardizat la 80% silimarină” înseamnă că 80% din masa extractului sunt compușii din grupul silimarinei. Înmulțești miligramele de extract cu procentul și afli silimarina pe capsulă.</p>
<p>La <a href="/products/silimarina-80-caps">Extractul de silimarină</a>, calculul e deja făcut pe etichetă: 440 mg × 80% = 352 mg.</p>
${table(['Ce verifici', 'Extract de silimarină – 80 de capsule'], [
  ['Planta și partea folosită', 'armurariu (Silybum marianum), semințe'],
  ['Extract pe capsulă', '440 mg'],
  ['Din care silimarină', '352 mg (standardizare 80%)'],
  ['Doza de pe etichetă', '1 capsulă pe zi, preferabil în timpul sau după masă'],
  ['Cât ține flaconul', '80 de capsule, 80 de zile'],
  ['Capsula', 'gelatină (cu oxid de zinc); nu e potrivită pentru vegani'],
  ['Alte ingrediente', 'maltodextrină, săruri de magneziu ale acizilor grași, dioxid de siliciu'],
  ['Atenționări', 'nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează'],
])}
<p>Capcana clasică: un flacon pe care scrie mare „armurariu 1000 mg” poate însemna pulbere de semințe, nu extract. Fără procentul de silimarină, cele 1000 mg nu se pot compara cu 440 mg de extract standardizat.</p>
<p>Modul de administrare și atenționările, rând cu rând, sunt în ghidul <a href="/blogs/news/silimarina-prospect-mod-de-administrare-contraindicatii">Silimarină: prospect, mod de administrare și contraindicații</a>.</p>

<h2 id="anghinare">Silimarină sau anghinare: două plante diferite</h2>
<p>Silimarina și anghinarea nu sunt variante ale aceluiași produs: anghinarea (Cynara scolymus) este altă plantă, iar suplimentele folosesc extractul din frunzele ei, nu din semințe. Anghinarea nu conține silimarină.</p>
<p>Amândouă fac parte din familia Asteraceae și apar des pe același raft. Asta nu le face interschimbabile: sunt compuși diferiți, doze diferite și studii diferite.</p>
<p>Extractul din frunze de anghinare a fost și el studiat, dar autorii unei recenzii scriu deschis că cercetarea nu este încă concludentă (${pubmed('26310198', 'Ben Salem și colab., 2015')}). Noi nu vindem anghinare, deci nu avem o etichetă proprie din care să îți dăm cifre.</p>

<h2 id="studii">Ce s-a studiat și ce statut au în UE</h2>
<p>În UE, nici armurariul, nici silimarina, nici anghinarea nu au vreo mențiune de sănătate autorizată: lista din ${REG} nu conține nicio frază despre ele. Un supliment cu aceste plante nu are voie să promită un efect.</p>
<p>Silimarina s-a studiat mai ales în legătură cu ficatul. Sinteza citată mai sus conchide că, în ciuda datelor preclinice încurajatoare, e nevoie de studii clinice bine făcute pentru a stabili valoarea reală a preparatelor din armurariu (${pubmed('30080294', 'Abenavoli și colab., 2018')}). Rezultatele de până acum nu au dus la o mențiune autorizată în UE.</p>
<p>În farmacii există și medicamente cu silimarină, care au prospect și indicații stabilite de autoritatea medicamentului. Produsul nostru este supliment alimentar: are etichetă, nu prospect, și nu înlocuiește un tratament. Aceeași diferență am explicat-o la <a href="/blogs/news/prospect-spirulina-cum-sa-alegi-spirulina-de">spirulină și „prospectul” ei</a>.</p>

<h2 id="medic">Când întrebi medicul sau farmacistul</h2>
<p>Întrebi medicul sau farmacistul înainte de orice formă de armurariu dacă urmezi un tratament, ai o afecțiune, ești însărcinată sau alăptezi. Eticheta noastră spune că produsul nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează.</p>
<ul>
  <li><strong>Tratament medicamentos:</strong> o recenzie sistematică a găsit că majoritatea studiilor pe oameni nu au arătat interacțiuni între silimarină și medicamente prin mecanismele bănuite (${pubmed('33587317', 'Tvrdý și colab., 2021')}). Asta nu înlocuiește întrebarea pusă medicului tău, care îți știe tratamentul.</li>
  <li><strong>Afecțiuni ale ficatului sau analize modificate:</strong> diagnosticul și tratamentul le stabilește medicul, nu un supliment.</li>
  <li><strong>Alergii:</strong> dacă ești alergic la plante din familia Asteraceae, spune-i farmacistului. Produsul nostru este fabricat într-o unitate care procesează și lapte, ou, soia, grâu și pește.</li>
  <li><strong>Mai multe extracte deodată:</strong> la sportivii cu care lucrăm, recomandăm să nu adune mai multe extracte din plante fără aviz medical, la fel ca la <a href="/blogs/news/bergamota-este-se-foloseste-suplimente">extractul de bergamotă</a>.</li>
</ul>

${productBox(P, '352 mg silimarină pe capsulă, din 440 mg extract din semințe de armurariu. 80 de capsule, 80 de zile. Fabricat în UE; livrare gratuită la comenzile de peste 300 de lei.', 'Comandă Extractul de silimarină')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Silimarina sau armurariu?</h3>
<p>Nu sunt alternative: armurariul este planta, silimarina este grupul de compuși din semințele ei. Alegi între forme. Un extract standardizat declară silimarina în miligrame; ceaiul, semințele și uleiul nu o declară.</p>
<h3>Silimarina sau anghinare?</h3>
<p>Sunt două plante diferite, cu compuși diferiți: silimarina vine din semințele de armurariu, iar extractul de anghinare din frunzele de Cynara scolymus. Niciuna nu are mențiuni de sănătate autorizate în UE, deci nu există un „mai bun” oficial. Noi vindem doar extract de silimarină.</p>
<h3>Ceai de armurariu sau capsule cu silimarină?</h3>
<p>Ceaiul îți dă planta, fără o cantitate declarată de silimarină, iar silimarina este slab solubilă în apă. Capsulele cu extract standardizat declară miligramele pe capsulă. Sunt produse diferite, nu doze diferite din același lucru.</p>
<h3>Câtă silimarină are o capsulă?</h3>
<p>Depinde de produs: înmulțești miligramele de extract cu procentul de standardizare. La Extractul de silimarină Prime Supplements, 440 mg de extract la 80% înseamnă 352 mg de silimarină pe capsulă, la o capsulă pe zi.</p>

<p>Alte capsule cu un singur ingredient activ găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Abenavoli L și colab. Milk thistle (Silybum marianum): A concise overview on its chemistry, pharmacological, and nutraceutical uses in liver diseases. Phytother Res. 2018;32(11):2202-2213.', '30080294', '10.1002/ptr.6171'),
  src('Křen V, Valentová K. Silybin and its congeners: from traditional medicine to molecular effects. Nat Prod Rep. 2022;39(6):1264-1281.', '35510639', '10.1039/d2np00013j'),
  src('Di Costanzo A, Angelico R. Formulation Strategies for Enhancing the Bioavailability of Silymarin: The State of the Art. Molecules. 2019;24(11):2155.', '31181687', '10.3390/molecules24112155'),
  src('Tvrdý V și colab. Systematic review of pharmacokinetics and potential pharmacokinetic interactions of flavonolignans from silymarin. Med Res Rev. 2021;41(4):2195-2246.', '33587317', '10.1002/med.21791'),
  'Kidd P, Head K. A review of the bioavailability and clinical efficacy of milk thistle phytosome: a silybin-phosphatidylcholine complex. Altern Med Rev. 2005;10(3):193-203. <a href="https://pubmed.ncbi.nlm.nih.gov/16164374/" rel="noopener">PubMed 16164374</a>',
  src('Ben Salem M și colab. Pharmacological Studies of Artichoke Leaf Extract and Their Health Benefits. Plant Foods Hum Nutr. 2015;70(4):441-53.', '26310198', '10.1007/s11130-015-0503-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'prospect-spirulina-cum-sa-alegi-spirulina-de', title: 'Cea mai bună spirulină: cum o alegi și ce scrie în prospect', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cum-sa-alegi-spirulina-de-calitate-2026-1779009665492.png?v=1795901291', summary: 'De ce un supliment are etichetă, nu prospect, și ce verifici pe ea.' },
  { handle: 'bergamota-este-se-foloseste-suplimente', title: 'Bergamota: ce este, cum arată fructul și la ce se folosește', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-bergamota-este-se-foloseste-suplimente.jpg?v=1794571445', summary: 'Alt extract din plante: fructul, partea folosită și standardizarea.' },
]);

const META = {
  handle: 'silimarina-sau-armurariu-diferenta',
  title: 'Silimarină sau armurariu: care e diferența și ce alegi',
  seoTitle: 'Silimarină sau armurariu: care e diferența',
  seoDesc: 'Silimarină sau armurariu: armurariul e planta, silimarina e grupul de compuși din semințe. Ce diferă între ceai, semințe, extract și anghinare.',
  summary: 'Silimarina și armurariul nu sunt alternative: armurariul (Silybum marianum) este planta, iar silimarina este grupul de compuși din semințele ei. Diferența reală e între forme: doar extractul standardizat declară silimarina în miligrame. Anghinarea este altă plantă.',
  keyword: 'silimarina sau armurariu',
  tags: ['Sănătate', 'hub:vitamine-si-minerale', 'intent:comparatie:silimarina-sau-armurariu'],
  imageAlt: '',
  intrebariRadar: ['Silimarina sau armurariu?', 'Silimarina sau anghinare?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['cel mai bun', 'hepatoprotect', 'protejează', 'protecția ficat', 'regener', 'curăț', 'susține', 'ajută la', 'antiinflam', 'antioxid', 'beneficii'],
  ['ficat', 'protec', 'beneficii', 'efect']);
