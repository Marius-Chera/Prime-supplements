// Lotul 7, extinderea din 10.12.2026, nr. 32: „potasiu sau magneziu” · „potasiu și magneziu” (sugestii Google România).
// Anti-dublare: potasiu-si-retentia-de-apa (ce face potasiul, necesar, alimente), magneziu-sportivi-necesar-pierderi-prin-transpiratie
//   (magneziul la efort), magneziu-bisglicinat-vs-citrat (lotul 6, apare pe 14.12: formele de magneziu), magneziul-si-retentia-de-apa.
//   Niciunul nu compară cele două minerale. Aici doar comparația: ce mențiuni are fiecare, cât aduce fiecare produs, când le iei
//   împreună și cum alegi. Handle verificat: 404 pe 10.12.
// Fapte de produs (Admin API, doar citire, 10.12.2026, toate ACTIVE):
//   potassium-complex-80-caps (stoc 109): 324 mg potasiu (16,2% VNR) + 240 mg magneziu (63,9% VNR) la 3 capsule/zi, de preferat în
//     timpul mesei; citrați; capsulă din gelatină; nu sub 18 ani, sarcină, alăptare; ~26 de zile.
//   magneziu-bisglicinat-80-caps (stoc 721): 300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat pe capsulă; 3 capsule/zi
//     (64,56% VNR, calcul din lotul 6); capsulă vegetală; fără potasiu.
//   magnesium-citrate-80-caps (stoc 35): 225 mg magneziu/capsulă (60% VNR), 2 capsule/zi = 450 mg (120% VNR); preferabil în timpul mesei;
//     gelatină; nu sub 18 ani, sarcină, alăptare; fără potasiu.
// Mențiuni: text oficial RO al Reg. 432/2012 citit azi (publications.europa.eu/resource/celex/32012R0432, limba ro). Potasiu: sistem
//   nervos, sistem muscular, tensiune arterială normală. Magneziu: echilibrul electrolitic, reducerea oboselii și extenuării, sistem
//   nervos, sistem muscular, metabolism energetic normal, sinteza normală a proteinelor (plus altele, nefolosite). Condiția de 15% VNR
//   e îndeplinită de toate cele trei produse pentru mineralul lor.
// PMID-uri verificate azi, 10.12.2026 (efetch rezumat): 27756725 (Palmer și Clegg 2016), 17804670 (Huang și Kuo 2007),
//   25047526 (Ben Salem 2014); din bibliotecă, recitite azi: 17172008 (Nielsen și Lukaski 2006), 34111673 (Pardo 2021).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const K = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };
const MG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Potasiul și magneziul sunt două minerale diferite, cu roluri și mențiuni autorizate diferite; unul nu îl înlocuiește pe celălalt.',
  'Se pot lua împreună. Potassium Complex le are în aceeași capsulă: 324 mg de potasiu și 240 mg de magneziu la 3 capsule pe zi.',
  'Vrei doar magneziu? Alegi un produs numai cu magneziu și compari procentul din VNR la doza zilnică.',
  'La potasiu, cine are probleme renale sau un tratament care reține potasiul întreabă medicul înainte.',
]);

const BODY = `<p><strong>Potasiu sau magneziu nu este o alegere de tip „ori, ori”: sunt două minerale diferite, cu roluri diferite, și se pot lua împreună. Potasiul este mineralul principal din interiorul celulelor, magneziul participă la sute de reacții din corp. Alegi după ce îți lipsește din alimentație și după ce scrie pe etichetă, la doza zilnică.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv produsele cu potasiu și magneziu din acest articol. Exemplele folosesc etichetele noastre, pentru că le cunoaștem cifră cu cifră; aceleași verificări le poți face pe orice flacon.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Potasiu sau magneziu: răspunsul scurt</a></li>
  <li><a href="#diferente">Ce diferă între potasiu și magneziu</a></li>
  <li><a href="#mentiuni">Ce mențiuni autorizate are fiecare</a></li>
  <li><a href="#impreuna">Potasiu și magneziu împreună: de ce apar în aceeași capsulă</a></li>
  <li><a href="#eticheta">Cât aduce fiecare produs, pe etichetă</a></li>
  <li><a href="#cum-alegi">Cum alegi, pe situații</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Potasiu sau magneziu: răspunsul scurt</h2>
<p>Nu alegi între ele ca între două variante ale aceluiași lucru: potasiul și magneziul fac lucruri diferite, iar corpul are nevoie de amândouă, în primul rând din mâncare.</p>
<p>Dacă vrei un singur produs cu amândouă, există <a href="/products/potassium-complex-80-caps">Potassium Complex</a>. Dacă vrei doar magneziu, iei un produs numai cu magneziu. Un supliment doar cu potasiu nu avem în gamă.</p>

${productBox(K, 'Amândouă mineralele în aceeași capsulă: 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR) la 3 capsule pe zi, de preferat în timpul mesei.', 'Vezi Potassium Complex')}

<h2 id="diferente">Ce diferă între potasiu și magneziu</h2>
<p>Diferă cantitatea de care ai nevoie, locul din corp unde lucrează și alimentele din care le iei. Valoarea nutrițională de referință (VNR) de pe etichete este 2.000 mg pe zi pentru potasiu și 375 mg pe zi pentru magneziu (${REG1169}).</p>
${table(['Criteriu', 'Potasiu', 'Magneziu'], [
  ['VNR pe etichetă', '2.000 mg pe zi', '375 mg pe zi'],
  ['Unde se află', 'mai ales în interiorul celulelor', 'în oase, mușchi și celelalte țesuturi'],
  ['Cine îl reglează', 'rinichii, zi de zi, după cât primești', 'intestinul și rinichii'],
  ['Alimente', 'cartofi, leguminoase, legume, fructe, lactate', 'semințe, nuci, cereale integrale, legume verzi'],
  ['Atenția principală', 'probleme renale și tratamente care rețin potasiul', 'tranzit accelerat la doze mari, la unele forme'],
])}
<p>Rinichii țin potasiul în echilibru: elimină mai mult sau mai puțin, după cât mănânci, iar insulina și adrenalina îl mută între sânge și celule (${pubmed('27756725', 'Palmer și Clegg, 2016')}). De aceea potasiul din supliment cere mai multă prudență decât magneziul la cine are rinichii afectați.</p>
<p>La magneziu, forma contează pentru absorbție. O recenzie sistematică pe 14 studii a găsit că formele organice par mai biodisponibile decât cele anorganice (${pubmed('34111673', 'Pardo și colab., 2021')}). Citratul din Potassium Complex și bisglicinatul sunt amândouă forme organice.</p>

<h2 id="mentiuni">Ce mențiuni autorizate are fiecare</h2>
<p>În UE, fiecare mineral are propria listă de mențiuni de sănătate, iar ele nu se suprapun decât parțial. Formulările de mai jos sunt cele oficiale din ${REG} și se pot folosi doar dacă doza zilnică aduce cel puțin 15% din VNR.</p>
${table(['Mențiune autorizată', 'Potasiu', 'Magneziu'], [
  ['contribuie la funcționarea normală a sistemului muscular', 'da', 'da'],
  ['contribuie la funcționarea normală a sistemului nervos', 'da', 'da'],
  ['contribuie la menținerea tensiunii arteriale normale', 'da', 'nu'],
  ['contribuie la echilibrul electrolitic', 'nu', 'da'],
  ['contribuie la reducerea oboselii și extenuării', 'nu', 'da'],
  ['contribuie la metabolismul energetic normal', 'nu', 'da'],
  ['contribuie la sinteza normală a proteinelor', 'nu', 'da'],
])}
<p>Ce nu găsești în listă nu are voie să apară nici pe etichetă, nici în reclamă. Niciunul dintre cele două minerale nu are o mențiune autorizată despre somn sau despre eliminarea apei.</p>

<h2 id="impreuna">Potasiu și magneziu împreună: de ce apar în aceeași capsulă</h2>
<p>Potasiul și magneziul se pot lua împreună și apar des în același produs, pentru că amândouă sunt electroliți și amândouă se pierd, în cantități mici, prin transpirație și urină.</p>
<p>Există și o legătură pe care o cunosc medicii. O sinteză din nefrologie arată că deficitul de magneziu este asociat frecvent cu potasiu scăzut în sânge și că, atunci când lipsește magneziul, rinichii pierd mai mult potasiu. Autorii notează că deficitul de magneziu singur nu duce neapărat la potasiu scăzut (${pubmed('17804670', 'Huang și Kuo, 2007')}). Aceasta este o situație medicală, care se stabilește prin analize, nu un motiv să iei capsule fără să fie nevoie.</p>
<p>La sportivi, o sinteză despre magneziu și efort estimează că efortul intens poate crește necesarul de magneziu cu 10–20%, prin pierderi mai mari în urină și transpirație. Tot ea arată că suplimentarea nu a îmbunătățit performanța la cei cu aport adecvat (${pubmed('17172008', 'Nielsen și Lukaski, 2006')}). Detaliile sunt în articolul despre <a href="/blogs/news/magneziu-sportivi-necesar-pierderi-prin-transpiratie">magneziul la sportivi</a>.</p>

<h2 id="eticheta">Cât aduce fiecare produs, pe etichetă</h2>
<p>Produsele noastre cu aceste minerale nu aduc aceleași cantități, așa că le compari la doza zilnică, nu pe capsulă.</p>
${table(['Ce compari', 'Potassium Complex', 'Magneziu bisglicinat Prime Health', 'Citrat de magneziu'], [
  ['Potasiu la doza zilnică', '324 mg (16,2% VNR)', 'nu conține', 'nu conține'],
  ['Magneziu la doza zilnică', '240 mg (63,9% VNR)', '64,56% din VNR, aproximativ 242 mg (calcul)', '450 mg (120% VNR)'],
  ['Doza de pe etichetă', '3 capsule pe zi', '3 capsule pe zi', '2 capsule pe zi'],
  ['Cum se ia', 'de preferat în timpul mesei', 'cu sau fără alimente', 'preferabil în timpul mesei'],
  ['Capsulă', 'gelatină', 'vegetală', 'gelatină'],
  ['Vârstă, sarcină, alăptare', 'nu se recomandă sub 18 ani, în sarcină și alăptare', 'nu depăși 3 capsule pe zi', 'nu se recomandă sub 18 ani, în sarcină și alăptare'],
])}
<p>Observă că Potassium Complex aduce aproape la fel de mult magneziu cât <a href="/products/magneziu-bisglicinat-80-caps">Magneziul bisglicinat</a>. Dacă le iei pe amândouă în aceeași zi, aduni magneziul: 63,9% plus 64,56% din VNR trec de 100%. În acest caz alegi unul dintre ele sau întrebi medicul ori farmacistul.</p>
<p>Diferența dintre formele de magneziu am tratat-o separat, în <a href="/blogs/news/magneziu-bisglicinat-vs-citrat">Magneziu bisglicinat sau citrat</a>.</p>

<h2 id="cum-alegi">Cum alegi, pe situații</h2>
<p>Alegi după situația ta și după ce iei deja, nu după care mineral „e mai bun”.</p>
${table(['Situația ta', 'Ce poți alege', 'De ce'], [
  ['Mănânci puține legume, fructe și leguminoase', 'întâi farfuria, apoi Potassium Complex', 'potasiul vine mai ales din alimente vegetale'],
  ['Vrei doar magneziu, fără potasiu', 'Magneziu bisglicinat sau Citrat de magneziu', 'niciunul nu conține potasiu'],
  ['Vrei un singur flacon cu amândouă', 'Potassium Complex', '324 mg potasiu și 240 mg magneziu la 3 capsule'],
  ['Eviți gelatina', 'Magneziu bisglicinat', 'capsulă vegetală'],
  ['Ai probleme renale sau un tratament care reține potasiul', 'niciun supliment cu potasiu fără acordul medicului', 'rinichii elimină potasiul în plus'],
  ['Ești însărcinată, alăptezi sau ai sub 18 ani', 'niciunul fără acordul medicului', 'atenționările de pe etichetă'],
])}
<p>Prudența de la potasiu nu e o formalitate. O recenzie despre medicamente și potasiu arată că multe tratamente obișnuite, de la cele pentru tensiune la antiinflamatoare, pot crește potasiul din sânge, uneori fără simptome (${pubmed('25047526', 'Ben Salem și colab., 2014')}). Dacă iei orice medicament zilnic, arată-i medicului sau farmacistului eticheta.</p>
<p>Cât potasiu îți trebuie pe zi și din ce alimente îl iei am explicat în <a href="/blogs/news/potasiu-si-retentia-de-apa">Potasiul și apa din corp</a>. Restul mineralelor sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

${productBox(MG, 'Doar magneziu, fără potasiu: 300 mg magneziu bisglicinat (21,52% VNR) și 100 mg magneziu malat pe capsulă vegetală. Doza de pe etichetă: 3 capsule pe zi.', 'Vezi Magneziu bisglicinat')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Potasiu sau magneziu?</h3>
<p>Nu se înlocuiesc unul pe altul: sunt minerale diferite, cu mențiuni autorizate diferite. Dacă vrei amândouă, Potassium Complex le are în aceeași capsulă; dacă vrei doar magneziu, alegi un produs numai cu magneziu.</p>
<h3>Potasiu și magneziu: se pot lua împreună?</h3>
<p>Da. Potassium Complex conține 324 mg de potasiu și 240 mg de magneziu la doza zilnică de 3 capsule, de preferat în timpul mesei. Dacă iei și alt produs cu magneziu, aduni cantitățile.</p>
<h3>Care este diferența dintre potasiu și magneziu?</h3>
<p>Potasiul este mineralul principal din interiorul celulelor și are VNR de 2.000 mg; magneziul are VNR de 375 mg și mai multe mențiuni autorizate, între care echilibrul electrolitic și reducerea oboselii și extenuării (${REG}).</p>
<h3>Când se iau potasiul și magneziul?</h3>
<p>La masă, în doza de pe etichetă. Eticheta Potassium Complex nu fixează o oră, deci alegi masa pe care o ai zilnic.</p>
<h3>Cine nu ia potasiu și magneziu fără medic?</h3>
<p>Persoanele cu probleme renale sau cu tratamente care rețin potasiul întreabă medicul înainte. Eticheta Potassium Complex nu recomandă produsul sub 18 ani, în sarcină și alăptare.</p>`;

const SOURCES = sources([
  src('Palmer BF, Clegg DJ. Physiology and pathophysiology of potassium homeostasis. Adv Physiol Educ. 2016;40(4):480-490.', '27756725', '10.1152/advan.00121.2016'),
  src('Huang CL, Kuo E. Mechanism of hypokalemia in magnesium deficiency. J Am Soc Nephrol. 2007;18(10):2649-52.', '17804670', '10.1681/ASN.2007070792'),
  `Nielsen FH, Lukaski HC. Update on the relationship between magnesium and exercise. Magnes Res. 2006;19(3):180-9. <a href="https://pubmed.ncbi.nlm.nih.gov/17172008/" rel="noopener">PubMed 17172008</a>`,
  src('Pardo MR și colab. Bioavailability of magnesium food supplements: A systematic review. Nutrition. 2021;89:111294.', '34111673', '10.1016/j.nut.2021.111294'),
  src('Ben Salem C, Badreddine A, Fathallah N, Slim R, Hmouda H. Drug-induced hyperkalemia. Drug Saf. 2014;37(9):677-92.', '25047526', '10.1007/s40264-014-0196-1'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'potasiu-si-retentia-de-apa', title: 'Potasiul și apa din corp: ce face și cât îți trebuie', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-suplimente-potasiu-alimentatie-calatorii-2026-1776206864825_3b7f8204-c1e4-47d5-ab4b-931df9112d77.png?v=1795904631', summary: 'Ce face potasiul, cât îți trebuie pe zi și din ce alimente îl iei.' },
  { handle: 'magneziu-sportivi-necesar-pierderi-prin-transpiratie', title: 'Magneziu sportivi: necesar și pierderi prin transpirație', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-sportivi-necesar-pierderi-prin-transpiratie-din-sedinta-foto-sala-antrenament-biceps-gantera-1.jpg?v=1795755853', summary: 'Cât magneziu pierzi la efort și ce arată studiile.' },
]);

const META = {
  handle: 'potasiu-sau-magneziu-diferenta',
  title: 'Potasiu sau magneziu: diferența și când le iei împreună',
  seoTitle: 'Potasiu sau magneziu: diferența și cum le combini',
  seoDesc: 'Potasiu sau magneziu: ce diferă, ce mențiuni autorizate are fiecare, cât aduc produsele pe etichetă și când se iau potasiu și magneziu împreună.',
  summary: 'Potasiul și magneziul sunt două minerale diferite, cu roluri și mențiuni autorizate diferite, și se pot lua împreună. Potassium Complex le are în aceeași capsulă (324 mg de potasiu și 240 mg de magneziu la 3 capsule pe zi); cine vrea doar magneziu alege un produs numai cu magneziu și compară procentul din VNR.',
  keyword: 'potasiu sau magneziu',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:comparatie:potasiu-vs-magneziu'],
  imageAlt: '',
  intrebariRadar: ['Potasiu sau magneziu?', 'Potasiu și magneziu: se pot lua împreună?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'relax', 'anxiet', 'stres', 'cramp', 'adormi', 'umfl', 'beneficii', 'rezultate'], ['somn', 'relax', 'stres', 'cramp', 'beneficii']);
