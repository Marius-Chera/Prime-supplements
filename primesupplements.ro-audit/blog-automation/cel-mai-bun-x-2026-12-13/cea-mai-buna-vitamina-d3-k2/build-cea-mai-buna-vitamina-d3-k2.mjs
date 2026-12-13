// 13.12.2026 – articol NOU „Cea mai bună vitamina D3 + K2” (#13 din calendarul cel-mai-bun-x-2026-12-13/BRIEF.md), programat 26.12.2026 10:30 UTC.
// Unghi: criteriile + costul pe zi + pentru cine (și cine întreabă medicul). NU repetă vitamina-d3-k2-cum-alegi (eticheta pe larg, µg/UI,
//   MK-7 vs MK-4), cand-se-ia-vitamina-d3-k2 (momentul), cata-vitamina-d-zi-doze-analize-greseli (doza, analize) – doar le leagă.
// Fapte de produs: Admin API (status ACTIVE, custom.detalii_produs, recenzii Judge.me 5,0 din 8) + /products/vitamina-d3-k2.js, citite pe 13.12.2026.
//   Preț de vânzare 55 lei (fără prețul tăiat). 100 µg (4000 UI) D3 colecalciferol + 100 µg K2 MK-7 din natto pe capsulă, o capsulă
//   o dată la 2 zile, 80 de capsule = 160 de zile, alergen soia, capsulă vegetală, atenționare anticoagulante.
//   Rânduri noi în „Detalii produs” (13.12): ISO 22000, cost ≈ 0,34 lei pe zi, notificare AC 4637 din 12.06.2024.
// PMID verificate azi (get_article_metadata, rezumat citit): 22552031 (Tripkovic 2012), 17158229 (Schurgers 2007),
//   23525894 (Knapen 2013 – doar femei după menopauză), 26864360 (Cashman 2016).
// Mențiuni: doar Reg. 432/2012 – vitamina D (funcția musculară, oase, sistem imunitar, calciu), vitamina K (coagulare, oase).
// Poza principală: ședința foto (sedinta-foto-plaja-sportiva-shaker-prime-1.jpg) – nu există cadru cu D3 + K2; poză în soare, fără alt supliment.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const PRET = 55;
const ZILE = 160;
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const perZi = PRET / ZILE;
const perCaps = PRET / 80;

const P = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1795913995' };

const SHORT = shortBox([
  `Cea mai bună vitamina D3 + K2 are D3 sub formă de colecalciferol, care a crescut nivelul de vitamina D din sânge mai mult decât D2 (${pubmed('22552031', 'Tripkovic și colab., 2012')}), și K2 sub formă de MK-7.`,
  'Compari produsele după doza medie pe zi, nu după cifra de pe o capsulă: 100 µg luate o dată la 2 zile înseamnă 50 µg pe zi.',
  `MK-7 rămâne mult timp în sânge; de la 50 µg pe zi poate interfera cu anticoagulantele orale (${pubmed('17158229', 'Schurgers și colab., 2007')}).`,
  `La prețurile din ${DATA}, Vitamina D3 + K2 Prime Health costă ${lei(perZi)} pe zi: un flacon ține ${ZILE} de zile.`,
]);

const BODY = `<p><strong>Cea mai bună vitamina D3 + K2 este cea cu colecalciferol (D3) și menachinonă MK-7 (K2), cu dozele scrise în µg, un ritm pe care îl poți respecta și o atenționare clară pentru anticoagulante. Vitamina D3 + K2 Prime Health are 100 µg (4000 UI) D3 și 100 µg K2 pe capsulă, o capsulă la 2 zile, și costă ${lei(perZi)} pe zi.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propria Vitamina D3 + K2. Avem un interes în subiect, așa că exemplele folosesc produsul nostru, cu prețul pe zi calculat la vedere, iar afirmațiile despre vitamine au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cea mai bună vitamina D3 + K2”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă pe zi</a></li>
  <li><a href="#iarna">De ce se caută mai ales iarna</a></li>
  <li><a href="#pentru-cine">Cui i se potrivește și cine întreabă medicul</a></li>
  <li><a href="#mentiune">Ce poți aștepta: mențiunile autorizate în UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cea mai bună vitamina D3 + K2”</h2>
<p>„Cea mai bună vitamina D3 + K2” este un produs cu formele potrivite ale celor două vitamine, la o doză zilnică pe care o înțelegi din etichetă. Diferențele reale între produse țin de formă, de ritmul de administrare și de cost.</p>
<p>Pentru vitamina D, forma contează. O meta-analiză a studiilor randomizate care au comparat direct cele două forme a găsit că D3 crește mai mult nivelul de 25(OH)D din sânge decât D2; diferența a fost clară la dozele mari luate rar și s-a pierdut la administrarea zilnică (${pubmed('22552031', 'Tripkovic și colab., 2012')}).</p>
<p>Pentru vitamina K2, forma MK-7 are un avantaj practic. Într-un studiu pe voluntari sănătoși, atât vitamina K1, cât și MK-7 s-au absorbit bine, dar MK-7 a avut un timp de înjumătățire foarte lung, niveluri mai stabile în sânge și s-a acumulat de 7–8 ori mai mult la administrarea prelungită (${pubmed('17158229', 'Schurgers și colab., 2007')}). Eticheta citită rând cu rând, cu µg și UI, este în <a href="/blogs/news/vitamina-d3-k2-cum-alegi">vitamina D3 + K2: cum alegi capsulele după etichetă</a>.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>D3 sub formă de colecalciferol.</strong> Pe etichetă scrie „colecalciferol” sau „vitamina D3”, cu cantitatea în µg (1 µg = 40 UI).</li>
  <li><strong>K2 sub formă de MK-7, în µg.</strong> „Menachinonă-7” sau „MK-7”. La noi: 100 µg MK-7 din natto pe capsulă, adică 133% din VNR.</li>
  <li><strong>Doza medie pe zi.</strong> Te uiți la ritm: o capsulă de 100 µg o dată la 2 zile înseamnă, în medie, 50 µg (2000 UI) de D3 pe zi.</li>
  <li><strong>Capsula și alergenii.</strong> Capsula noastră este vegetală, din celuloză; K2 din natto înseamnă că produsul conține soia.</li>
  <li><strong>Costul pe zi.</strong> Împarți prețul la zilele pe care le ține flaconul, după ritmul de pe etichetă, nu la numărul de capsule.</li>
</ol>
<p>Momentul din zi și masa cu care o iei sunt explicate în <a href="/blogs/news/cand-se-ia-vitamina-d3-k2">când se ia vitamina D3 cu K2</a>. Pe scurt: la o masă care conține grăsimi, cum scrie și pe eticheta noastră.</p>

${productBox(P, 'O capsulă vegetală: 100 µg (4000 UI) vitamina D3 (colecalciferol) și 100 µg vitamina K2 MK-7 din natto (133% VNR). O capsulă o dată la 2 zile, 160 de zile pe flacon. Nota 5 din 5, din 8 recenzii.', 'Vezi Vitamina D3 + K2')}

<h2 id="cost">Cât costă pe zi</h2>
<p>Costul unei vitamine D3 + K2 se calculează pe zi, după ritmul de pe etichetă. Mai jos sunt cifrele produsului nostru la prețul de vânzare din ${DATA}; prețul actual este cel de pe pagina produsului.</p>
${table(['Ce calculezi', 'Vitamina D3 + K2 Prime Health, 80 de capsule'], [
  ['Preț', `${PRET} lei`],
  ['Ritm de pe etichetă', 'o capsulă o dată la 2 zile'],
  ['Cât ține flaconul', `${ZILE} de zile (80 × 2)`],
  ['Cost pe capsulă', lei(perCaps)],
  ['Cost pe zi', lei(perZi)],
  ['D3 în medie pe zi', '50 µg (2000 UI)'],
  ['K2 MK-7 în medie pe zi', '50 µg'],
])}
<p>Un flacon acoperă toată perioada rece, din octombrie până în martie, cu rezervă. Livrarea este gratuită la comenzile de peste 300 de lei, de exemplu dacă o comanzi împreună cu <a href="/products/magneziu-bisglicinat-80-caps">magneziul bisglicinat</a> din aceeași gamă Prime Health.</p>

<h2 id="iarna">De ce se caută mai ales iarna</h2>
<p>Vitamina D se caută iarna pentru că, din octombrie până în martie, nivelurile din sânge scad la o parte mare din populația Europei. O analiză pe 55.844 de europeni, cu valori standardizate, a găsit că 13% aveau 25(OH)D sub 30 nmol/L în medie pe an: 17,7% în sezonul rece și 8,3% vara (${pubmed('26864360', 'Cashman și colab., 2016')}). Cu pragul de 50 nmol/L, procentul a urcat la 40,4%.</p>
<p>Cifrele sunt pentru populație, nu pentru tine. Singurul mod de a-ți ști nivelul este analiza 25(OH)D; ce înseamnă valorile și ce doză se discută după ele am explicat în <a href="/blogs/news/cata-vitamina-d-zi-doze-analize-greseli">câtă vitamina D se ia pe zi</a> și în <a href="/blogs/news/vitamina-d-iarna-scade-mentii">vitamina D iarna</a>.</p>

<h2 id="pentru-cine">Cui i se potrivește și cine întreabă medicul</h2>
${table(['Situația ta', 'Ce faci', 'De ce'], [
  ['stai mult în interior, mai ales iarna', '<a href="/products/vitamina-d3-k2">o capsulă de D3 + K2</a> o dată la 2 zile, la masă', '50 µg D3 și 50 µg K2 în medie pe zi'],
  ['iei anticoagulante orale', 'nu începi fără medic', 'MK-7 de la 50 µg pe zi poate interfera cu tratamentul'],
  ['ai alergie la soia', 'alegi alt produs', 'K2 din natto: alergen soia, declarat pe etichetă'],
  ['ești însărcinată, alăptezi sau e pentru un copil', 'doar cu avizul medicului', 'atenționare scrisă pe etichetă'],
  ['iei deja o multivitamină cu vitamina D', 'aduni dozele', 'nu depăși doza recomandată'],
])}
<p>Atenționarea pentru anticoagulante nu e o formalitate. Autorii studiului despre MK-7 au scris că preparatele cu 50 µg pe zi sau mai mult pot interfera cu anticoagulantele orale într-un mod relevant clinic (${pubmed('17158229', 'Schurgers și colab., 2007')}). La sportivii cu care lucrăm, recomandăm analiza 25(OH)D înainte de iarnă și o discuție cu medicul la orice tratament cronic.</p>
<p>Despre oase, cel mai cunoscut studiu pe MK-7 a urmărit 244 de femei sănătoase după menopauză, timp de 3 ani: 180 µg MK-7 pe zi au încetinit scăderea densității osoase la coloana lombară și la colul femural față de placebo (${pubmed('23525894', 'Knapen și colab., 2013')}). Limita: doar femei după menopauză, iar autorii spun că nu se știe dacă același lucru e valabil la bărbați sau la copii.</p>

<h2 id="mentiune">Ce poți aștepta: mențiunile autorizate în UE</h2>
<p>Vitamina D3 + K2 poate purta în UE doar mențiunile autorizate pentru cele două vitamine (${REG}). Ambele sunt peste pragul de 15% din VNR la doza de pe etichetă:</p>
<ul>
  <li>vitamina D contribuie la menținerea funcției musculare normale;</li>
  <li>vitamina D contribuie la menținerea oaselor normale și la funcționarea normală a sistemului imunitar;</li>
  <li>vitamina D contribuie la absorbția și utilizarea normală a calciului și fosforului;</li>
  <li>vitamina K contribuie la coagularea normală a sângelui și la menținerea oaselor normale.</li>
</ul>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). Vitamina D3 + K2 este notificată la Ministerul Sănătății ca supliment alimentar, nr. AC 4637 din 12.06.2024.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cea mai bună vitamina D3 + K2?</h3>
<p>Cea cu colecalciferol și K2 MK-7, cu dozele în µg și un ritm clar pe etichetă, pe care o poți lua constant. Între produse corecte compari doza medie pe zi și costul pe zi, nu cifra mare de pe o capsulă.</p>
<h3>De ce se ia vitamina D3 împreună cu K2?</h3>
<p>Pentru că ambele au mențiuni autorizate pentru oase normale, iar K2 este cofactor pentru proteine din os, precum osteocalcina. În studiul de comparație, MK-7 a dus la o carboxilare mai completă a osteocalcinei decât vitamina K1 (${pubmed('17158229', 'Schurgers și colab., 2007')}).</p>
<h3>Cât costă pe zi vitamina D3 + K2?</h3>
<p>La prețurile din ${DATA}, ${lei(perZi)} pe zi: 55 de lei pentru 80 de capsule, luate o dată la 2 zile, adică ${ZILE} de zile. O capsulă costă ${lei(perCaps)}.</p>
<h3>Este 4000 UI de vitamina D prea mult?</h3>
<p>Capsula are 4000 UI, dar se ia o dată la 2 zile, deci media este de 2000 UI pe zi. Nu depăși doza de pe etichetă și nu o combina cu alte produse cu vitamina D fără să aduni dozele.</p>
<h3>Pot lua vitamina D3 + K2 dacă iau anticoagulante?</h3>
<p>Doar după ce vorbești cu medicul. Vitamina K intervine în coagulare, iar MK-7 de la 50 µg pe zi poate interfera cu anticoagulantele orale (${pubmed('17158229', 'Schurgers și colab., 2007')}).</p>

<p>Restul gamei este în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = sources([
  src('Tripkovic L și colab. Comparison of vitamin D2 and vitamin D3 supplementation in raising serum 25-hydroxyvitamin D status: a systematic review and meta-analysis. Am J Clin Nutr. 2012;95(6):1357-64.', '22552031', '10.3945/ajcn.111.031070'),
  src('Schurgers LJ și colab. Vitamin K-containing dietary supplements: comparison of synthetic vitamin K1 and natto-derived menaquinone-7. Blood. 2007;109(8):3279-83.', '17158229', '10.1182/blood-2006-08-040709'),
  src('Knapen MHJ și colab. Three-year low-dose menaquinone-7 supplementation helps decrease bone loss in healthy postmenopausal women. Osteoporos Int. 2013;24(9):2499-507.', '23525894', '10.1007/s00198-013-2325-6'),
  src('Cashman KD și colab. Vitamin D deficiency in Europe: pandemic? Am J Clin Nutr. 2016;103(4):1033-44.', '26864360', '10.3945/ajcn.115.120873'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'vitamina-d3-k2-cum-alegi', title: 'Vitamina D3 + K2: cum alegi capsulele după etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-antrenament-biceps-gantera-1.jpg?v=1796654969', summary: 'Ce cauți pe etichetă: forma, µg și UI, MK-7 sau MK-4 și doza pe zi.' },
  { handle: 'cand-se-ia-vitamina-d3-k2', title: 'Când se ia vitamina D3 cu K2: dimineața sau seara, la ce masă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cand-se-ia-vitamina-d3-k2.jpg?v=1794568401', summary: 'Cu ce masă iei capsula, în ce moment al zilei și cum o combini cu alte suplimente.' },
]);

const META = {
  handle: 'cea-mai-buna-vitamina-d3-k2',
  title: 'Cea mai bună vitamina D3 + K2: cum alegi și cât costă',
  seoTitle: 'Cea mai bună vitamina D3 + K2: criterii și cost pe zi',
  seoDesc: 'Cea mai bună vitamina D3 + K2: colecalciferol și MK-7, doze în µg, ritm clar. Criteriile după care alegi, cui i se potrivește și costul pe zi.',
  summary: 'Cea mai bună vitamina D3 + K2 are colecalciferol și K2 MK-7, cu dozele în µg și un ritm clar pe etichetă. Mai jos ai criteriile, costul pe zi calculat la vedere și situațiile în care întrebi medicul înainte.',
  keyword: 'cea mai bună vitamina D3 + K2',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:cel-mai-bun:vitamina-d3-k2'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-plaja-sportiva-shaker-prime-1.jpg?v=1794336093',
  imageAlt: 'Sportivă pe un șezlong, în soare, pe plajă, cu shakerul Prime Supplements în mână, la ședința foto',
  preturiVerificate: '2026-12-13',
  publishDate: '2026-12-26T10:30:00Z',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['somn', 'stres', 'energie', 'refacere', 'rezultate', 'testat', 'osteoporoz'], ['ieftin']);
