// Rescrierea articolului vitamine-b12-90-zile-vitamina-d3-k2 (29.11.2026), aprobată de Marius („Da, ultimele 7”).
// Problema veche: „rezultate în 90 de zile”, cronologie pe săptămâni (energie, imunitate, forță), simptome de deficit
// prezentate ca rezolvate de cură, „puritate”, „biodisponibilitate optimizată”, link spre un articol de creatină fără legătură.
// Unghi nou: cum iei D3+K2 și B12 (aceeași zi, cu masa, formele de pe etichetă), dozele de pe etichete, % VNR calculat pe zi,
// cine discută cu medicul (anticoagulante la K2, analize pentru vitamina D), vegetarieni/vegani și B12.
// Handle păstrat („90-zile” rămâne doar în adresă). Data publicării și imaginea principală rămân (poză AI generică, fără produs fals).
// Fapte de produs: vitamina-d3-k2 și daily-vitamin-formula (descriere + custom.ingrediente / custom.detalii_produs /
// custom.beneficii_cheie / prime.pagina_vizuala), citite prin Admin API pe 29.11.2026. Prime Supplements nu are un produs doar cu B12;
// B12 apare în Daily Vitamin Formula: 23 µg cianocobalamină pe plic (920% VNR).
// Calcule: D3 100 µg pe capsulă, o capsulă la 2 zile = 50 µg/zi în medie = 1000% VNR (VNR 5 µg; eticheta nu declară % pentru D3).
// K2 100 µg pe capsulă = 133% VNR (VNR 75 µg); în medie 50 µg/zi ≈ 67% VNR. Ambele peste 15% → mențiunile pentru D și K sunt permise.
// B12 23 µg = 920% VNR (VNR 2,5 µg) → mențiunile pentru B12 sunt permise doar pentru Daily Vitamin Formula.
// Studii verificate cu esummary + efetch pe 29.11.2026: 25441954, 17158229, 23530987, 23356638, 36615431, 38828931.
// EFSA UL vitamina D 2023 (doi 10.2903/j.efsa.2023.8145) verificat prin Crossref.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1794828861' };
const DVF = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };
const EFSA_UL = '<a href="https://doi.org/10.2903/j.efsa.2023.8145" rel="noopener">EFSA, 2023</a>';

const META = {
  handle: 'vitamine-b12-90-zile-vitamina-d3-k2',
  id: 'gid://shopify/Article/1023300010359',
  title: 'Vitamina D3+K2 și B12: cum le iei și ce scrie pe etichetă',
  seoTitle: 'Vitamina D3+K2 și B12: cum le iei și ce scrie pe etichetă',
  seoDesc: 'Vitamina D3+K2 și B12 se pot lua în aceeași zi, la o masă cu grăsimi. Vezi formele, dozele de pe etichetă, % VNR pe zi și când întrebi medicul.',
  summary: 'Vitamina D3+K2 și vitamina B12 se pot lua în aceeași zi, la aceeași masă, de preferat una care conține grăsimi. Pe etichetă verifici forma (colecalciferol, MK-7, cianocobalamină), doza și % VNR pe zi; cine ia anticoagulante sau are analize de făcut discută întâi cu medicul.',
  keyword: 'vitamina D3+K2 și B12',
  imageAlt: 'Bărbat zâmbitor în tricou albastru și pantaloni scurți ține un pahar într-o bucătărie luminoasă, cu fructe și legume',
};

const SHORT = [
  'Vitamina D3+K2 și vitamina B12 se pot lua în aceeași zi, la o masă cu grăsimi.',
  'Vitamina D3 + K2 de la Prime Supplements: o capsulă la 2 zile, adică în medie 50 µg de D3 (1000% VNR) și 50 µg de K2 (aproximativ 67% VNR) pe zi.',
  'Vitamina B12 apare în Daily Vitamin Formula: 23 µg de cianocobalamină pe plic (920% VNR).',
  'Cu anticoagulante, discuți cu medicul înainte de K2.',
];

const BODY = `<p><strong>Vitamina D3+K2 și vitamina B12 se pot lua în aceeași zi, chiar la aceeași masă: D3 și K2 sunt vitamine liposolubile și se iau la o masă cu grăsimi, iar B12 se ia după eticheta produsului. Contează doza de pe fiecare etichetă, procentul din VNR pe zi și discuția cu medicul dacă iei anticoagulante.</strong></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#aceeasi-zi">Se pot lua vitamina D3+K2 și B12 în aceeași zi?</a></li>
  <li><a href="#forme">Formele de pe etichetă: colecalciferol, MK-7, cianocobalamină</a></li>
  <li><a href="#doze-vnr">Dozele de pe etichete și % VNR pe zi</a></li>
  <li><a href="#mentiuni">Ce mențiuni de sănătate se aplică</a></li>
  <li><a href="#vegetarieni">Vegetarieni, vegani și vitamina B12</a></li>
  <li><a href="#medicul">Cine discută cu medicul: anticoagulante și analize</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="aceeasi-zi">Se pot lua vitamina D3+K2 și B12 în aceeași zi?</h2>
<p>Da, vitamina D3+K2 și vitamina B12 se pot lua în aceeași zi, iar pe etichetele celor două produse nu apare nicio restricție între ele. Singura regulă practică ține de masă: D3 și K2 se iau la o masă care conține grăsimi.</p>
<p>Într-un studiu cu 50 de adulți în vârstă, vârful de vitamina D3 în sânge a fost cu 32% mai mare când doza unică a fost luată la o masă cu grăsimi decât la una fără grăsimi (${pubmed('25441954', 'Dawson-Hughes și colab., 2015')}).</p>
<ul>
  <li><strong>În ziua cu capsulă de D3+K2:</strong> iei capsula și plicul cu B12 la micul dejun, dacă masa are grăsimi (ouă, brânză, nuci).</li>
  <li><strong>În ziua fără capsulă:</strong> iei doar plicul Daily Vitamin Formula, la masă, de preferință dimineața, cum scrie pe etichetă.</li>
</ul>
<p>Ora din zi am explicat-o în <a href="/blogs/news/cand-se-ia-vitamina-d3-k2">când se ia vitamina D3 cu K2: dimineața sau seara, la ce masă</a>.</p>

<h2 id="forme">Formele de pe etichetă: colecalciferol, MK-7, cianocobalamină</h2>
<p>Forma de pe etichetă îți spune ce moleculă primești; doza și procentul din VNR îți spun cât.</p>
${table(['Vitamina', 'Forma de pe etichetă', 'Ce înseamnă'], [
  ['D3', 'colecalciferol', 'forma produsă și de piele la soare'],
  ['K2', 'menachinonă MK-7, din natto', 'formă cu lanț lung, din soia fermentată'],
  ['B12', 'cianocobalamină (în Daily Vitamin Formula)', 'formă stabilă, folosită des în suplimente'],
])}
<p>MK-7 rămâne mult în sânge: la voluntari sănătoși a avut un timp de înjumătățire foarte lung și, luată zilnic, a ajuns la niveluri de 7–8 ori mai mari decât vitamina K1 (${pubmed('17158229', 'Schurgers și colab., 2007')}).</p>
<p>Pentru B12, suplimentele folosesc cianocobalamina, hidroxocobalamina, adenozilcobalamina sau metilcobalamina; o recenzie din 2022 arată că ele diferă mai ales prin stabilitate la lumină, căldură și pH (${pubmed('36615431', 'Temova Rakuša și colab., 2022')}).</p>

${productBox(P, 'Capsule vegetale cu 100 µg (4000 UI) de vitamina D3 (colecalciferol) și 100 µg de vitamina K2 MK-7 din natto (133% VNR) în fiecare capsulă, conform etichetei.', 'Vezi produsul')}

<h2 id="doze-vnr">Dozele de pe etichete și % VNR pe zi</h2>
<p>Procentul din VNR (valoarea nutrițională de referință) se raportează la o zi, așa că o doză luată o dată la 2 zile se împarte la 2. VNR este de 5 µg pentru vitamina D, 75 µg pentru vitamina K și 2,5 µg pentru vitamina B12.</p>
${table(['Nutrient și produs', 'Doza de pe etichetă', 'Media pe zi', '% VNR pe zi'], [
  ['Vitamina D3, Vitamina D3 + K2', '100 µg (4000 UI) într-o capsulă, o capsulă la 2 zile', '50 µg', '1000% (calcul; eticheta nu declară procentul pentru D3)'],
  ['Vitamina K2, Vitamina D3 + K2', '100 µg într-o capsulă (133% VNR), o capsulă la 2 zile', '50 µg', 'aproximativ 67% (calcul)'],
  ['Vitamina B12, Daily Vitamin Formula', '23 µg într-un plic, un plic pe zi', '23 µg', '920% (conform etichetei)'],
  ['Vitamina D3, Daily Vitamin Formula', '5 µg într-un plic, un plic pe zi', '5 µg', '100% (conform etichetei)'],
])}
<ul>
  <li><strong>O capsulă la 2 zile, nu zilnic:</strong> media de 50 µg de D3 pe zi este jumătate din limita maximă de 100 µg pe zi pentru adulți (${EFSA_UL}).</li>
  <li><strong>Vitamina D se adună:</strong> plicul mai aduce 5 µg de D3, iar eticheta Vitamina D3 + K2 cere avizul medicului pentru combinarea cu alte suplimente cu vitamina D.</li>
  <li><strong>Cât ține:</strong> 80 de capsule ajung pentru 160 de zile; tubul Daily Vitamin Formula are 30 de plicuri.</li>
</ul>
<p>Unitățile (µg și UI) le găsești explicate în <a href="/blogs/news/cata-vitamina-d-zi-doze-analize-greseli">câtă vitamina D se ia pe zi: doza recomandată și analize</a>.</p>

<h2 id="mentiuni">Ce mențiuni de sănătate se aplică</h2>
<p>O vitamină poartă mențiunile autorizate în UE doar dacă doza zilnică aduce cel puțin 15% din VNR. Toate trei trec pragul: D3 cu 1000%, K2 cu aproximativ 67%, B12 cu 920%.</p>
<p>Potrivit listei din ${REG}, la aceste doze:</p>
<ul>
  <li>Vitamina D contribuie la absorbția/utilizarea normală a calciului și fosforului.</li>
  <li>Vitamina D contribuie la menținerea sănătății sistemului osos.</li>
  <li>Vitamina D contribuie la menținerea funcției normale a sistemului muscular.</li>
  <li>Vitamina D contribuie la funcționarea normală a sistemului imunitar.</li>
  <li>Vitamina K contribuie la menținerea sănătății sistemului osos.</li>
  <li>Vitamina K contribuie la coagularea normală a sângelui.</li>
  <li>Vitamina B12 contribuie la reducerea oboselii și extenuării.</li>
  <li>Vitamina B12 contribuie la funcționarea normală a sistemului nervos.</li>
  <li>Vitamina B12 contribuie la funcționarea normală a sistemului imunitar.</li>
  <li>Vitamina B12 contribuie la formarea normală a globulelor roșii.</li>
</ul>
<p>Mențiunile pentru B12 se aplică la Daily Vitamin Formula; Vitamina D3 + K2 nu conține B12. Niciun supliment nu poate promite un efect după un număr fix de zile (vezi și <a href="/blogs/news/vitamina-d-imunitate-ce-spune-ue">vitamina D și imunitatea: ce spune UE</a>).</p>

${productBox(DVF, 'Un plic pe zi cu 12 vitamine și 8 minerale, printre care 23 µg de vitamina B12 (920% VNR), conform etichetei.', 'Comandă Daily Vitamin Formula')}

<h2 id="vegetarieni">Vegetarieni, vegani și vitamina B12</h2>
<p>Vitamina B12 vine în mod natural aproape numai din carne, pește, ouă și lactate, așa că veganii o iau din alimente fortificate sau din suplimente. O recenzie a 18 studii a găsit deficit la 21–41% dintre adolescenții vegetarieni și la 11–90% dintre vârstnici, mai des la vegani, iar autorii recomandă vegetarienilor suplimente cu B12 luate regulat (${pubmed('23356638', 'Pawlak și colab., 2013')}).</p>
<ul>
  <li><strong>Daily Vitamin Formula:</strong> capsula din plic are înveliș din gelatină, deci nu se potrivește unei diete vegetariene sau vegane.</li>
  <li><strong>Vitamina D3 + K2:</strong> capsula este vegetală, dar eticheta nu spune sursa vitaminei D3, așa că nu o prezentăm ca vegană. Conține soia (natto).</li>
</ul>

<h2 id="medicul">Cine discută cu medicul: anticoagulante și analize</h2>
<p>Vitamina K2 este punctul sensibil al combinației, pentru că vitamina K participă la coagulare. La 18 voluntari sănătoși tratați cu acenocumarol, chiar 10 µg de MK-7 pe zi au scăzut INR-ul relevant clinic la cel puțin 40% dintre ei, iar autorii recomandă evitarea MK-7 la cei care iau antagoniști ai vitaminei K (${pubmed('23530987', 'Theuwissen și colab., 2013')}). O capsulă are 100 µg de K2.</p>
<p>Discută cu medicul înainte să începi dacă:</p>
<ul>
  <li>iei orice tratament anticoagulant (eticheta o cere explicit);</li>
  <li>ai o boală de rinichi sau calciu mare în sânge;</li>
  <li>iei metformin sau medicamente pentru aciditate pe termen lung;</li>
  <li>ești însărcinată sau alăptezi.</li>
</ul>
<p>Analizele le decide medicul. Ghidul Endocrine Society din 2024 nu recomandă dozarea de rutină a 25(OH)D la persoanele sănătoase fără o indicație anume (${pubmed('38828931', 'Demay și colab., 2024')}).</p>
<p>La sportivii cu care lucrăm, adunăm întâi vitamina D de pe toate etichetele. Vitamina D3 + K2 are nota 5 din 5, din 8 recenzii; livrarea este gratuită peste 300 de lei.</p>

${productBox(P, '80 de capsule vegetale, gama Prime Health: o capsulă la 2 zile ajunge 160 de zile.', 'Comandă Vitamina D3 + K2')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Pot lua vitamina D3+K2 și B12 în aceeași zi?</h3>
<p>Da, chiar la aceeași masă, de preferat una cu grăsimi. Daily Vitamin Formula mai aduce 5 µg de vitamina D, deci întreabă medicul înainte să le combini.</p>
<h3>De ce se ia vitamina D3+K2 o dată la 2 zile?</h3>
<p>Așa scrie pe etichetă, iar o capsulă are 100 µg (4000 UI) de vitamina D3. La o capsulă la 2 zile, media este de 50 µg pe zi, sub limita maximă de 100 µg pe zi pentru adulți (${EFSA_UL}).</p>
<h3>Metilcobalamina este mai bună decât cianocobalamina?</h3>
<p>Nu există o dovadă clară pentru un adult sănătos. Ambele forme se folosesc în suplimente și diferă mai ales prin stabilitate (${pubmed('36615431', 'Temova Rakuša și colab., 2022')}); alegi după doza și % VNR de pe etichetă.</p>
<h3>Iau anticoagulante: pot lua vitamina K2?</h3>
<p>Nu fără medic. MK-7 a modificat INR-ul chiar la 10 µg pe zi (${pubmed('23530987', 'Theuwissen și colab., 2013')}), iar o capsulă are 100 µg.</p>

<p>Toate suplimentele din gamă sunt în colecția <a href="/collections/prime-health">Prime Health</a>. Cum alegi un multivitamin în plicuri afli din <a href="/blogs/news/multivitamine-plicuri-alegi-formula-zilnica">multivitamine în plicuri: cum alegi o formulă zilnică</a>.</p>`;

const SOURCES = [
  { cite: 'Dawson-Hughes B, Harris SS, Lichtenstein AH, Dolnikowski G, Palermo NJ, Rasmussen H. Dietary fat increases vitamin D-3 absorption. J Acad Nutr Diet. 2015;115(2):225-230.', pmid: '25441954', doi: '10.1016/j.jand.2014.09.014' },
  { cite: 'Schurgers LJ, Teunissen KJ, Hamulyák K, Knapen MH, Vik H, Vermeer C. Vitamin K-containing dietary supplements: comparison of synthetic vitamin K1 and natto-derived menaquinone-7. Blood. 2007;109(8):3279-83.', pmid: '17158229', doi: '10.1182/blood-2006-08-040709' },
  { cite: 'Theuwissen E, Teunissen KJ, Spronk HM și colab. Effect of low-dose supplements of menaquinone-7 (vitamin K2) on the stability of oral anticoagulant treatment: dose-response relationship in healthy volunteers. J Thromb Haemost. 2013;11(6):1085-92.', pmid: '23530987', doi: '10.1111/jth.12203' },
  { cite: 'Pawlak R, Parrott SJ, Raj S, Cullum-Dugan D, Lucus D. How prevalent is vitamin B12 deficiency among vegetarians? Nutr Rev. 2013;71(2):110-7.', pmid: '23356638', doi: '10.1111/nure.12001' },
  { cite: 'Temova Rakuša Ž, Roškar R, Hickey N, Geremia S. Vitamin B12 in Foods, Food Supplements, and Medicines – A Review of Its Role and Properties with a Focus on Its Stability. Molecules. 2022;28(1):240.', pmid: '36615431', doi: '10.3390/molecules28010240' },
  { cite: 'Demay MB, Pittas AG, Bikle DD și colab. Vitamin D for the Prevention of Disease: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2024;109(8):1907-1947.', pmid: '38828931', doi: '10.1210/clinem/dgae290' },
  { cite: 'EFSA Panel on Nutrition, Novel Foods and Food Allergens. Scientific opinion on the tolerable upper intake level for vitamin D. EFSA Journal. 2023;21(8):8145.', url: 'https://doi.org/10.2903/j.efsa.2023.8145', label: 'doi:10.2903/j.efsa.2023.8145' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cand-se-ia-vitamina-d3-k2', title: 'Când se ia vitamina D3 cu K2: dimineața sau seara, la ce masă', img: A + 'blog-cand-se-ia-vitamina-d3-k2.jpg?v=1794568401', summary: 'La ce masă și la ce oră iei vitamina D3 cu K2, plus cine discută întâi cu medicul.' },
  { handle: 'cata-vitamina-d-zi-doze-analize-greseli', title: 'Câtă vitamina D se ia pe zi: doza recomandată și analize', img: A + 'blog-cata-vitamina-d-zi-doze-analize-greseli.jpg?v=1794571440', summary: 'Unități (µg și UI), doze, analize și greșelile frecvente la vitamina D.' },
  { handle: 'multivitamine-plicuri-alegi-formula-zilnica', title: 'Multivitamine în plicuri: cum alegi o formulă zilnică', img: A + 'blog-multivitamine-plicuri-alegi-formula-zilnica-din-sedinta-foto-produse-prime-health-instant-oats-gantera-2.jpg?v=1793885801', summary: 'Ce compari la un multivitamin în plicuri: cantități, % VNR, forme și alergeni.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['somn', 'stres', 'refacere', 'recuper', 'energie', 'energetic', 'sursă de', 'rezultat', 'beneficii', 'face efect', '90 de zile', 'puritate', 'testat', 'ş', 'ţ', 'prime ', 'cortizol', 'slăb']);
