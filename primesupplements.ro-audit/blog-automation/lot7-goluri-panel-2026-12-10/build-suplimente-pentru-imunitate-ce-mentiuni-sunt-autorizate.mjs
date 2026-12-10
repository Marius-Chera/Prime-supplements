// Lotul 7 (10.12.2026), extindere, nr. 45: articol NOU. Căutări Google: „suplimente pentru imunitate”, „suplimente pentru imunitate adulți”.
// Handle verificat azi în Admin API: nu există. Unghi: lista completă a mențiunilor autorizate „contribuie la funcționarea normală a sistemului
//   imunitar” (10 nutrienți), pragul de 15% VNR verificat pe etichetele noastre și, mai ales, cum aduni dozele când iei mai multe produse.
// Anti-dublură (citite azi integral): vitamina-d-imunitate-ce-spune-ue (doar vitamina D, iarna; are un tabel scurt cu alți nutrienți),
//   zinc-citrat-dozaj-optim-zinc-imunitate-evaluare (doza de zinc, limita de 25 mg), vitamina-c-sportivi-doza-ce-spune-ue (vitamina C la efort).
//   Fiecare tratează un singur nutrient; aici sunt doar legate. Articolele vechi „zinc … imunitate” sunt nepublicate. Nicio dublură pe căutare.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   zinc-citrate-80-caps: 40 mg zinc (400% VNR), o capsulă pe zi; nu sub 18 ani, sarcină, alăptare. ATENȚIE: peste limita UE de 25 mg/zi (spus în text).
//   vitamin-c-1000-80-caps: 1000 mg (1250% VNR), o capsulă pe zi, în timpul mesei; pentru adulți.
//   vitamina-d3-k2: 100 µg (4000 UI) D3 + 100 µg K2 MK-7 (133% VNR) pe capsulă, o capsulă o dată la 2 zile; soia; copii, sarcină, alăptare doar cu
//     avizul medicului; anticoagulante → medic; pagina produsului: „nu combina produsul cu alte suplimente cu vitamina D fără avizul medicului”.
//   daily-vitamin-formula (un plic pe zi): vitamina A 400 µg (50%), C 650 mg (812,5%), D3 5 µg (100%), B6 19,6 mg (1400%), B12 23 µg (920%),
//     acid folic 370 µg (185%), fier 7 mg (50%), zinc 2,5 mg (25%), seleniu 30 µg (54,5%); cuprul nu apare.
//   nitrox (Nitrox 3D): zinc (citrat de zinc) 40 mg pe porție – de adunat cu capsula de zinc.
// Mențiuni (Reg. 432/2012, text RO citit azi de pe publications.europa.eu, CELEX 32012R0432): „… contribuie la funcționarea normală a sistemului
//   imunitar” la cupru, folat, fier, seleniu, vitamina A, B12, B6, C, D, zinc; plus vitamina C în timpul și după exerciții fizice intense (200 mg
//   în plus față de aportul zilnic recomandat). GREȘEALĂ DE TIPAR în textul oficial RO (și în versiunile consolidate 2017 și 2021): la rândul
//   nutrientului „Vitamina D” scrie „Vitamina C contribuie la funcționarea normală a sistemului imunitar”; textul EN (verificat azi) are
//   „Vitamin D contributes to the normal function of the immune system”, iar condiția din același rând RO spune „sursă de vitamina D”.
//   Articolul folosește „Vitamina D contribuie…”, cum scrie și pagina produsului. De raportat.
// Studii: recitite azi (esummary + rezumat): 38999082 (Schoofs 2024), 21646368 (Holick 2011), 8623000 (Levine 1996), 29211007 (Blumberg 2017);
//   din biblioteca verificată SURSE-PUBMED.md: 2839537 (Webb 1988), 15817846 (Hathcock 2005).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const D3 = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1795913995' };
const VC = { handle: 'vitamin-c-1000-80-caps', title: 'Vitamina C 1000 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_VITAMINC_80caps_front.jpg?v=1794828862' };

const SHORT = shortBox([
  'Zece nutrienți au în UE mențiunea „contribuie la funcționarea normală a sistemului imunitar”: vitaminele A, B6, B12, C și D, folatul, zincul, fierul, seleniul și cuprul.',
  'Mențiunea cere cel puțin 15% din valoarea nutrițională de referință pe doza zilnică de pe etichetă.',
  '„Funcționare normală” nu înseamnă protecție față de vreo boală; niciun supliment nu are voie să promită asta.',
  'Dacă iei mai multe produse, aduni dozele: zincul și vitamina D apar des în două sau trei flacoane.',
]);

const BODY = `<p><strong>La suplimente pentru imunitate, în UE zece nutrienți au mențiunea de sănătate autorizată „contribuie la funcționarea normală a sistemului imunitar”: vitaminele A, B6, B12, C și D, folatul, zincul, fierul, seleniul și cuprul. Mențiunea cere cel puțin 15% din valoarea de referință pe doza zilnică. Niciun supliment nu are voie să promită mai mult decât o funcționare normală.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente cu vitamine și minerale. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice flacon.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#mentiuni">Ce mențiuni sunt autorizate pentru sistemul imunitar</a></li>
  <li><a href="#ce-inseamna">Ce înseamnă „funcționare normală”</a></li>
  <li><a href="#eticheta">Ce scrie pe etichetele noastre</a></li>
  <li><a href="#aduna">Adună dozele: zinc, vitamina D, vitamina C</a></li>
  <li><a href="#studii">Ce arată studiile, cu limite</a></li>
  <li><a href="#cum-alegi">Cum alege un adult</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="mentiuni">Ce mențiuni sunt autorizate pentru sistemul imunitar</h2>
<p>Suplimentele pentru imunitate pot folosi o singură formulare autorizată, „contribuie la funcționarea normală a sistemului imunitar”, și doar pentru zece nutrienți din ${REG}:</p>
<ul>
  <li>vitamina A, vitamina B6, vitamina B12, vitamina C și vitamina D;</li>
  <li>folatul;</li>
  <li>zincul, fierul, seleniul și cuprul.</li>
</ul>
<p>Pentru cele trei produse despre care vorbim mai jos, textul este: „Vitamina C contribuie la funcționarea normală a sistemului imunitar”, „Vitamina D contribuie la funcționarea normală a sistemului imunitar” și „Zincul contribuie la funcționarea normală a sistemului imunitar”.</p>
<p>Vitamina C mai are o mențiune, legată de sport: „Vitamina C contribuie la menținerea funcționării normale a sistemului imunitar în timpul exercițiilor fizice intense și după acestea”. Efectul benefic se obține la un consum zilnic de 200 mg, în plus față de aportul zilnic recomandat de vitamina C.</p>

<h2 id="ce-inseamna">Ce înseamnă „funcționare normală”</h2>
<p>„Funcționare normală” înseamnă că nutrientul are un rol dovedit într-un sistem imunitar care lucrează obișnuit; nu înseamnă un sistem imunitar „mai puternic” și nu spune nimic despre vreo boală.</p>
<p>De aici vine și regula practică: un supliment are rost când aportul din mâncare este mic, de exemplu vitamina D iarna. Peste necesar, mai mult nu înseamnă mai bine.</p>

<h2 id="eticheta">Ce scrie pe etichetele noastre</h2>
<p>Condiția pentru mențiune este ca doza zilnică de pe etichetă să aducă cel puțin 15% din valoarea nutrițională de referință (VNR) din ${REG1169}. Iată cifrele de pe patru produse ale noastre.</p>
${table(['Produs', 'Nutrienți cu mențiune pentru sistemul imunitar', 'Doza de pe etichetă'], [
  ['<a href="/products/vitamin-c-1000-80-caps">Vitamina C 1000 mg</a>', 'vitamina C: 1000 mg (1250% VNR)', 'o capsulă pe zi, în timpul mesei'],
  ['<a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a>', 'vitamina D3: 100 µg (4000 UI) pe capsulă; VNR este 5 µg', 'o capsulă o dată la 2 zile'],
  ['<a href="/products/zinc-citrate-80-caps">Citrat de zinc 40 mg</a>', 'zinc: 40 mg (400% VNR)', 'o capsulă pe zi'],
  ['<a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a>', 'vitamina A 400 µg (50%), C 650 mg (812,5%), D3 5 µg (100%), B6 19,6 mg (1400%), B12 23 µg (920%), acid folic 370 µg (185%), fier 7 mg (50%), zinc 2,5 mg (25%), seleniu 30 µg (54,5%)', 'un plic pe zi, în timpul mesei'],
])}
<p>Plicul acoperă nouă dintre cei zece nutrienți; cuprul nu apare pe eticheta lui.</p>

${productBox(D3, 'O capsulă vegetală: 100 µg (4000 UI) vitamina D3 și 100 µg vitamina K2 MK-7 din natto (133% VNR). O capsulă o dată la 2 zile; 80 de capsule ajung 160 de zile. Conține soia.', 'Vezi Vitamina D3 + K2')}

<h2 id="aduna">Adună dozele: zinc, vitamina D, vitamina C</h2>
<p>Cea mai frecventă greșeală la suplimentele pentru imunitate este suprapunerea: același nutrient luat din două sau trei produse. Aduni cantitățile din toată ziua.</p>
<ul>
  <li><strong>Zinc.</strong> Limita superioară folosită de EFSA pentru adulți este de 25 mg pe zi, iar un aport peste cel recomandat poate duce la deficit de cupru indus de zinc (${pubmed('38999082', 'Schoofs și colab., 2024')}). O capsulă de citrat de zinc are 40 mg, deci este peste această limită; nu o depăși și discută cu medicul dacă vrei să o iei mai mult timp. Atenție: și o porție de pre-workout Nitrox 3D are 40 mg de zinc, deci nu le lua în aceeași zi fără acordul medicului. Detalii: <a href="/blogs/news/zinc-citrat-dozaj-optim-zinc-imunitate-evaluare">doza zilnică de zinc</a>.</li>
  <li><strong>Vitamina D.</strong> O capsulă la 2 zile înseamnă în medie 50 µg (2000 UI) pe zi (calcul). Pagina produsului cere să nu îl combini cu alte suplimente cu vitamina D fără avizul medicului; plicul de multivitamine mai aduce 5 µg.</li>
  <li><strong>Vitamina C.</strong> Capsula de 1000 mg și plicul cu 650 mg, luate în aceeași zi, fac 1650 mg (calcul). O evaluare de risc a considerat sigure pentru majoritatea adulților dozele de până la 2000 mg pe zi, cu disconfort digestiv ca efect constant la doze mari; primul autor lucra pentru o asociație a industriei (${pubmed('15817846', 'Hathcock și colab., 2005')}).</li>
</ul>

<h2 id="studii">Ce arată studiile, cu limite</h2>
<p>Lucrările citate mai jos arată de ce unii nutrienți ajung să lipsească și cât se absoarbe dintr-o capsulă; niciunul nu schimbă ce are voie să promită o etichetă.</p>
<ul>
  <li>Ghidul Endocrine Society notează că deficitul de vitamina D este foarte frecvent la toate vârstele și că puține alimente conțin vitamina D; recomandă analiza 25(OH)D la persoanele cu risc, nu la toată lumea (${pubmed('21646368', 'Holick și colab., 2011')}).</li>
  <li>La Boston (42° N), soarele din noiembrie până în februarie nu a produs deloc previtamina D3 în piele (${pubmed('2839537', 'Webb și colab., 1988')}). România se află mai la nord.</li>
  <li>La vitamina C, plasma s-a saturat complet la 1000 mg pe zi, iar la doze unice de 500 mg sau mai mari absorbția a scăzut (${pubmed('8623000', 'Levine și colab., 1996')}). Studiul a avut 7 voluntari.</li>
  <li>Într-o analiză pe 10.698 de adulți din SUA, folosirea suplimentelor a fost asociată cu mai puține aporturi insuficiente, dar și cu ceva mai multe aporturi peste limita superioară, de regulă la sub 5% dintre persoane (${pubmed('29211007', 'Blumberg și colab., 2017')}). Autorii au declarat legături cu industria.</li>
</ul>
<p>Pe larg despre vitamina D în sezonul rece: <a href="/blogs/news/vitamina-d-imunitate-ce-spune-ue">vitamina D și imunitatea</a>.</p>

<h2 id="cum-alegi">Cum alege un adult</h2>
<p>Un adult alege pornind de la ce îi lipsește: întâi farfuria, apoi analizele, apoi un singur produs pentru fiecare nutrient.</p>
<ol>
  <li><strong>Mâncarea:</strong> fructe și legume zilnic pentru vitamina C; carne, ouă, lactate sau leguminoase pentru zinc și fier.</li>
  <li><strong>Analize:</strong> pentru vitamina D, nivelul de 25(OH)D îl cere și îl interpretează medicul; vezi <a href="/blogs/news/cata-vitamina-d-zi-doze-analize-greseli">câtă vitamina D se ia pe zi</a>.</li>
  <li><strong>Un produs pe nutrient:</strong> ori complexul zilnic, ori capsulele separate.</li>
  <li><strong>Atenționările:</strong> citratul de zinc nu se recomandă sub 18 ani, în sarcină și alăptare; Vitamina D3 + K2 conține soia și cere avizul medicului la copii, în sarcină, alăptare și tratament anticoagulant.</li>
</ol>
<p>Pentru cine se antrenează intens, doza și momentul vitaminei C sunt în <a href="/blogs/news/vitamina-c-sportivi-doza-ce-spune-ue">vitamina C pentru sportivi</a>. Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(VC, 'Supliment alimentar pentru adulți: 1000 mg de vitamina C (acid ascorbic) pe capsulă, 1250% VNR. O capsulă pe zi, de preferat în timpul mesei; 80 de capsule.', 'Vezi Vitamina C 1000 mg')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente pentru imunitate au mențiuni autorizate?</h3>
<p>Cele care aduc, la doza zilnică, cel puțin 15% din VNR pentru vitamina A, B6, B12, C sau D, folat, zinc, fier, seleniu ori cupru. Mențiunea este aceeași pentru toate: „contribuie la funcționarea normală a sistemului imunitar”.</p>
<h3>Ce suplimente pentru imunitate pot lua adulții?</h3>
<p>Un adult sănătos poate lua vitamina C, vitamina D sau zinc în doza de pe etichetă, dacă aportul din mâncare este mic. Dacă ai o afecțiune, urmezi un tratament, ești însărcinată sau alăptezi, întrebi medicul înainte.</p>
<h3>Zincul, vitamina C și vitamina D se pot lua în aceeași zi?</h3>
<p>Da, sunt nutrienți diferiți. Verifici doar să nu iei același nutrient din două produse, de exemplu zinc din capsulă și din pre-workout sau vitamina D din capsulă și din multivitamine.</p>
<h3>Câtă vitamina C cere mențiunea pentru efort intens?</h3>
<p>200 mg pe zi, în plus față de aportul zilnic recomandat. Valoarea de referință este de 80 mg, deci aproximativ 280 mg în total (calcul).</p>
<h3>Copiii pot lua aceste suplimente?</h3>
<p>Produsele din acest articol sunt pentru adulți. La copii, orice supliment se dă doar la recomandarea medicului.</p>

<p>Restul gamei este în colecția <a href="/collections/vitamine-si-minerale">vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Schoofs H, Schmit J, Rink L. Zinc Toxicity: Understanding the Limits. Molecules. 2024;29(13):3130.', '38999082', '10.3390/molecules29133130'),
  src('Holick MF și colab. Evaluation, treatment, and prevention of vitamin D deficiency: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2011;96(7):1911-30.', '21646368', '10.1210/jc.2011-0385'),
  src('Webb AR, Kline L, Holick MF. Influence of season and latitude on the cutaneous synthesis of vitamin D3. J Clin Endocrinol Metab. 1988;67(2):373-8.', '2839537', '10.1210/jcem-67-2-373'),
  src('Levine M și colab. Vitamin C pharmacokinetics in healthy volunteers: evidence for a recommended dietary allowance. Proc Natl Acad Sci U S A. 1996;93(8):3704-9.', '8623000', '10.1073/pnas.93.8.3704'),
  src('Hathcock JN și colab. Vitamins E and C are safe across a broad range of intakes. Am J Clin Nutr. 2005;81(4):736-45.', '15817846', '10.1093/ajcn/81.4.736'),
  src('Blumberg JB și colab. Contribution of Dietary Supplements to Nutritional Adequacy in Various Adult Age Groups. Nutrients. 2017;9(12):1325.', '29211007', '10.3390/nu9121325'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'vitamina-d-imunitate-ce-spune-ue', title: 'Vitamina D și imunitatea: ce spune UE și cum o iei iarna', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/fit-girl-taking-health-capsules-in-kitchen.png?v=1794577400', summary: 'Ce înseamnă mențiunea pentru vitamina D și de unde vine vitamina D în sezonul rece.' },
  { handle: 'zinc-citrat-dozaj-optim-zinc-imunitate-evaluare', title: 'Doza zilnică de zinc: cât zinc pe zi și cum iei zinc citrat', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-dozaj-optim-zinc-imunitate-evaluare-studii-2026-1786704066799.png?v=1792128954', summary: 'Valoarea de referință de 10 mg, limita de 25 mg pe zi și ce înseamnă 40 mg pe capsulă.' },
]);

const META = {
  handle: 'suplimente-pentru-imunitate-ce-mentiuni-sunt-autorizate',
  title: 'Suplimente pentru imunitate: ce mențiuni sunt autorizate în UE',
  seoTitle: 'Suplimente pentru imunitate: ce mențiuni sunt autorizate',
  seoDesc: 'Suplimente pentru imunitate la adulți: cei 10 nutrienți cu mențiune autorizată în UE, pragul de 15% din VNR pe etichetă și cum aduni dozele.',
  summary: 'În UE, zece nutrienți au mențiunea autorizată „contribuie la funcționarea normală a sistemului imunitar”: vitaminele A, B6, B12, C și D, folatul, zincul, fierul, seleniul și cuprul, doar dacă doza zilnică aduce cel puțin 15% din valoarea de referință. Mențiunea nu promite protecție față de boli; dacă iei mai multe produse, aduni dozele.',
  keyword: 'suplimente pentru imunitate',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:mentiuni-autorizate:suplimente-imunitate'],
  imageAlt: '',
  intrebariRadar: [
    'suplimente pentru imunitate',
    'suplimente pentru imunitate adulți',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'întărește', 'întări', 'răcea', 'răcel', 'grip', 'viro', 'infecți', 'covid', 'stimulează imunitatea', 'crește imunitatea', 'boost'], ['cel mai bun', 'întăr', 'răce', 'grip', 'crește imunitatea']);
