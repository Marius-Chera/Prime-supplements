// Lotul 6 (7.12.2026), N7 din seo/RADAR-AI-PANEL-ACOPERIRE-2026-12-07.md: articol NOU, STRICT „cum alegi capsulele de D3 + K2 după etichetă”.
// Întrebări din Radar: „Ce vitamina D3 cu K2 recomanzi?”, „Vitamina D3 + K2 capsule pentru sportivi”, „De unde cumpăr vitamina D3 K2 în România?”.
// Handle verificat azi în Admin API: nu există.
// Nu dublează (citite azi integral): cand-se-ia-vitamina-d3-k2 (momentul, masa cu grăsimi, cât ține cura), vitamine-b12-90-zile-vitamina-d3-k2
//   (D3+K2 împreună cu B12, % VNR pe zi, anticoagulante), vitamine-k-ce-vitamine-aleg-expertii-sanatatea (de ce împreună). Pentru moment, doză și
//   „de ce împreună” articolul doar trimite cu link la ele; aici sunt doar criteriile de etichetă: unități, forme, doza pe capsulă, numărul de capsule.
// Fapte de produs (Admin API, doar citire, 7.12.2026): vitamina-d3-k2 ACTIVE, „Vitamina D3 + K2 – 80 capsule”: 100 µg (4000 UI) colecalciferol +
//   100 µg K2 (133% VNR) ca menachinonă MK-7 1% din natto (10 mg), capsulă vegetală din celuloză, agent de încărcare făină de orez, 80 capsule (45,44 g),
//   o capsulă o dată la 2 zile (160 de zile), alergen soia, „pentru vitamina D3, eticheta nu declară un procent din VNR”, fabricat în UE (pagina produsului).
//   pachet-cura-de-iarna-3-vitamina-d3-k2 ACTIVE (3 flacoane). Fără prețuri.
// Legislație citită azi pe EUR-Lex (RO): Reg. 432/2012 (mențiunile pentru vitamina D și K, formularea oficială; la rândul „sistemului imunitar”
//   textul oficial RO are o greșeală de tipar, „Vitamina C”, așa că mențiunea despre imunitate NU e folosită aici); Reg. 1169/2011 anexa XIII (VNR: vitamina D 5 µg,
//   vitamina K 75 µg). Nefolosit, neverificat azi: limita maximă EFSA pentru vitamina D (apare în articolul cu B12).
// Studii: verificate azi (esummary + rezumat): 22552031 (Tripkovic 2012), 23140417 (Sato 2012), 23530987 (Theuwissen 2013).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1795913995' };
const PACK = { handle: 'pachet-cura-de-iarna-3-vitamina-d3-k2', title: 'Pachet Cura de Iarnă: 3 × Vitamina D3 + K2', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/pachet-cura-de-iarna-d3-k2.jpg?v=1792674071' };

const SHORT = shortBox([
  'Vitamina D3 apare pe etichete în µg sau în UI: 1 µg înseamnă 40 UI, deci 100 µg sunt 4000 UI.',
  'La K2 cauți forma (MK-7 sau MK-4), microgramele pe capsulă și sursa, de exemplu natto, care înseamnă soia.',
  'Doza pe capsulă nu este doza pe zi: citește cât de des se ia capsula și împarte.',
  'Vitamina D3 + K2 Prime Health: 100 µg (4000 UI) D3 și 100 µg K2 MK-7 pe capsulă, o capsulă o dată la 2 zile, 80 de capsule.',
]);

const BODY = `<p><strong>Vitamina D3 cu K2 se alege după patru rânduri de pe etichetă: câtă vitamina D3 are o capsulă, în micrograme sau UI, ce formă de vitamina K2 conține și câte micrograme, cât de des se ia capsula și câte capsule are flaconul. Abia apoi compari capsula, alergenii și ce alte suplimente cu vitamina D mai iei.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriul supliment cu vitamina D3 + K2. Exemplele folosesc produsul nostru, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice flacon.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#unitati">UI sau µg: cum citești cantitatea de vitamina D3</a></li>
  <li><a href="#forma-d">Forma vitaminei D: D3 sau D2</a></li>
  <li><a href="#forma-k2">Forma vitaminei K2: MK-7 sau MK-4 și sursa ei</a></li>
  <li><a href="#doza">Doza pe capsulă și doza pe zi</a></li>
  <li><a href="#capsule">Numărul de capsule, capsula și alergenii</a></li>
  <li><a href="#mentiuni">Ce are voie să promită eticheta</a></li>
  <li><a href="#de-unde">De unde cumperi vitamina D3 K2 în România</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="unitati">UI sau µg: cum citești cantitatea de vitamina D3</h2>
<p>Cantitatea de vitamina D3 este scrisă în micrograme (µg), în unități internaționale (UI) sau în amândouă, iar 1 µg înseamnă 40 UI. Așa ajung 100 µg să fie 4000 UI, cum scrie pe eticheta noastră.</p>
${table(['Pe etichetă', 'În cealaltă unitate', 'Față de VNR (5 µg)'], [
  ['25 µg', '1000 UI', '500% (calcul)'],
  ['50 µg', '2000 UI', '1000% (calcul)'],
  ['100 µg', '4000 UI', '2000% (calcul)'],
])}
<p>VNR este valoarea nutrițională de referință pentru adulți: 5 µg pentru vitamina D și 75 µg pentru vitamina K, potrivit ${REG1169}. Unele etichete trec procentul din VNR, altele nu; la <a href="/products/vitamina-d3-k2">Vitamina D3 + K2 Prime Health</a>, eticheta declară procentul doar pentru K2 (133%).</p>

<h2 id="forma-d">Forma vitaminei D: D3 sau D2</h2>
<p>În lista de ingrediente, vitamina D3 apare sub numele „colecalciferol”, iar vitamina D2 sub numele „ergocalciferol”. Cauți deci cuvântul, nu doar litera de pe fața flaconului.</p>
<p>O analiză sistematică a studiilor care le-au comparat direct a găsit că D3 a crescut mai mult nivelul de 25(OH)D din sânge decât D2; diferența a fost clară la dozele mari, luate rar, și a dispărut la administrarea zilnică (${pubmed('22552031', 'Tripkovic și colab., 2012')}). Autorii notează că nu au putut verifica efectul pe vârste, sexe și etnii. Produsul nostru conține colecalciferol; eticheta nu spune din ce sursă provine, așa că nu îl prezentăm ca vegan.</p>

<h2 id="forma-k2">Forma vitaminei K2: MK-7 sau MK-4 și sursa ei</h2>
<p>Vitamina K2 se numește pe etichetă „menachinonă”, urmată de un număr: MK-7 sau MK-4. Numărul arată lungimea lanțului moleculei.</p>
<ul>
  <li><strong>MK-7 față de MK-4.</strong> Într-un studiu pe femei sănătoase, după o doză unică de 420 µg, MK-7 a fost găsită în sânge până la 48 de ore, iar MK-4 nu a putut fi detectată deloc; nici 60 µg de MK-4 pe zi, timp de 7 zile, nu i-au crescut nivelul (${pubmed('23140417', 'Sato și colab., 2012')}). Studiul măsoară doar nivelul din sânge.</li>
  <li><strong>Sursa.</strong> MK-7 vine des din natto, adică boabe de soia fermentate. Pentru cine are alergie la soia, acesta este rândul care decide.</li>
  <li><strong>Cantitatea reală.</strong> Unele etichete trec materia primă („MK7 1%, 10 mg”), nu vitamina. Cauți rândul „din care vitamina K2”: la noi, 10 mg de MK7 1% înseamnă 100 µg de K2.</li>
</ul>

${productBox(P, 'O capsulă vegetală: 100 µg (4000 UI) vitamina D3 (colecalciferol) și 100 µg vitamina K2 MK-7 din natto (133% VNR). Conține soia.', 'Vezi Vitamina D3 + K2')}

<h2 id="doza">Doza pe capsulă și doza pe zi</h2>
<p>Cifra mare de pe flacon este doza pe capsulă; doza pe zi o afli abia după ce citești modul de administrare. Două produse cu „4000 UI” pe etichetă pot însemna cantități zilnice diferite.</p>
<p>Exemplul nostru: capsula are 100 µg (4000 UI) de D3 și 100 µg de K2, iar eticheta spune o capsulă o dată la 2 zile. Media pe zi este de aproximativ 50 µg (2000 UI) de D3 și 50 µg de K2 (calcul). Fiindcă o capsulă are multă vitamina D3, eticheta cere să nu o combini cu alte suplimente cu vitamina D fără avizul medicului. Adună deci și multivitaminele.</p>
<p>Câtă vitamina D îți trebuie ție nu se citește de pe flacon: depinde de analize și de medic. Am explicat separat <a href="/blogs/news/cata-vitamina-d-zi-doze-analize-greseli">câtă vitamina D se ia pe zi</a>, iar la ce masă iei capsula, în <a href="/blogs/news/cand-se-ia-vitamina-d3-k2">când se ia vitamina D3 cu K2</a>.</p>

<h2 id="capsule">Numărul de capsule, capsula și alergenii</h2>
<p>Numărul de capsule spune câte zile ține flaconul doar împreună cu doza: împarți capsulele la câte iei pe zi. La noi, 80 de capsule luate o dată la 2 zile ajung 160 de zile.</p>
${table(['Ce verifici', 'Ce cauți pe orice flacon', 'Vitamina D3 + K2 Prime Health'], [
  ['Vitamina D3 pe capsulă', 'µg și UI, forma (colecalciferol)', '100 µg (4000 UI), colecalciferol'],
  ['Vitamina K2 pe capsulă', 'µg, forma (MK-7 sau MK-4), sursa', '100 µg (133% VNR), MK-7 din natto'],
  ['Doza de pe etichetă', 'cât de des se ia capsula', 'o capsulă o dată la 2 zile'],
  ['Capsule în flacon', 'câte zile ajung la doza de pe etichetă', '80 de capsule, 160 de zile'],
  ['Capsula și restul ingredientelor', 'gelatină sau celuloză, agenți de încărcare', 'capsulă vegetală (celuloză), făină de orez'],
  ['Alergeni și atenționări', 'soia, sarcină, copii, tratamente', 'conține soia; copiii și femeile însărcinate sau care alăptează, doar cu avizul medicului'],
])}
<p>Dacă iei anticoagulante, rândul cu vitamina K decide înaintea tuturor celorlalte. Într-un studiu pe 18 voluntari tratați cu acenocumarol, chiar și 10 µg de MK-7 pe zi au influențat coagularea la o parte dintre ei, iar autorii recomandă evitarea MK-7 în tratamentul cu antagoniști ai vitaminei K (${pubmed('23530987', 'Theuwissen și colab., 2013')}). Discuți cu medicul înainte de orice produs cu K2.</p>

<h2 id="mentiuni">Ce are voie să promită eticheta</h2>
<p>O etichetă corectă folosește doar mențiunile de sănătate autorizate în UE, legate de fiecare vitamină în parte. Din ${REG}:</p>
<ul>
  <li>„Vitamina D contribuie la absorbția/utilizarea normală a calciului și fosforului.”</li>
  <li>„Vitamina D contribuie la menținerea sănătății sistemului osos.”</li>
  <li>„Vitamina D contribuie la menținerea funcției normale a sistemului muscular.”</li>
  <li>„Vitamina K contribuie la menținerea sănătății sistemului osos.”</li>
  <li>„Vitamina K contribuie la coagularea normală a sângelui.”</li>
</ul>
<p>Nu există o mențiune autorizată pentru combinația D3 + K2 și niciuna „pentru sportivi”. De ce sunt puse totuși în aceeași capsulă am explicat în <a href="/blogs/news/vitamine-k-ce-vitamine-aleg-expertii-sanatatea">de ce D3 și K2 se iau împreună</a>.</p>

<h2 id="de-unde">De unde cumperi vitamina D3 K2 în România</h2>
<p>Vitamina D3 cu K2 se găsește în farmacii, în magazine naturiste și în magazinele online de suplimente; alege un loc care afișează eticheta completă înainte de comandă.</p>
<p>Vitamina D3 + K2 Prime Health se comandă de pe primesupplements.ro, cu livrare prin curier în toată România, de obicei în 1–3 zile lucrătoare, și se găsește în magazinul nostru PrimeStore din Sibiu (Strada Rahovei nr. 45A). Restul gamei este în colecția <a href="/collections/vitamine-pentru-iarna">vitamine pentru iarnă</a>.</p>

${productBox(PACK, 'Trei flacoane de Vitamina D3 + K2 Prime Health, câte 80 de capsule vegetale fiecare, cu aceeași etichetă: 100 µg D3 și 100 µg K2 MK-7 pe capsulă.', 'Vezi pachetul')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce vitamina D3 cu K2 recomanzi?</h3>
<p>Una la care eticheta arată clar cele patru lucruri: µg sau UI de D3 pe capsulă, forma și µg de K2, cât de des se ia și câte capsule are flaconul. Vitamina D3 + K2 Prime Health are 100 µg (4000 UI) de D3 și 100 µg de K2 MK-7 pe capsulă, la o capsulă o dată la 2 zile. Doza potrivită ție o stabilești cu medicul.</p>
<h3>Vitamina D3 + K2 capsule pentru sportivi: ce verifici?</h3>
<p>Aceleași rânduri ca orice adult; nu există o formulă sau o mențiune separată pentru sportivi. Mențiunea autorizată care îi interesează pe sportivi este că vitamina D contribuie la menținerea funcției normale a sistemului muscular. Verifică și dacă multivitaminele tale au deja vitamina D.</p>
<h3>De unde cumpăr vitamina D3 K2 în România?</h3>
<p>Din farmacii, magazine naturiste și magazine online de suplimente. Vitamina D3 + K2 Prime Health se comandă de pe primesupplements.ro, cu livrare în toată România, și se găsește în magazinul PrimeStore din Sibiu.</p>
<h3>Câte UI are 1 µg de vitamina D3?</h3>
<p>40 UI. O capsulă cu 100 µg are 4000 UI, iar una cu 25 µg are 1000 UI.</p>
<h3>Ce înseamnă MK-7 pe eticheta unei vitamine K2?</h3>
<p>Menachinona-7, o formă de vitamina K2 cu lanț lung, obținută des din natto (soia fermentată). În studii a rămas în sânge mai mult decât MK-4 (${pubmed('23140417', 'Sato și colab., 2012')}).</p>

<p>Alte vitamine și minerale găsești în colecția <a href="/collections/vitamine-si-minerale">vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Tripkovic L și colab. Comparison of vitamin D2 and vitamin D3 supplementation in raising serum 25-hydroxyvitamin D status: a systematic review and meta-analysis. Am J Clin Nutr. 2012;95(6):1357-64.', '22552031', '10.3945/ajcn.111.031070'),
  src('Sato T, Schurgers LJ, Uenishi K. Comparison of menaquinone-4 and menaquinone-7 bioavailability in healthy women. Nutr J. 2012;11:93.', '23140417', '10.1186/1475-2891-11-93'),
  src('Theuwissen E și colab. Effect of low-dose supplements of menaquinone-7 (vitamin K2) on the stability of oral anticoagulant treatment: dose-response relationship in healthy volunteers. J Thromb Haemost. 2013;11(6):1085-92.', '23530987', '10.1111/jth.12203'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'cand-se-ia-vitamina-d3-k2', title: 'Când se ia vitamina D3 cu K2: dimineața sau seara, la ce masă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cand-se-ia-vitamina-d3-k2.jpg?v=1794568401', summary: 'La ce masă și la ce oră iei capsula, plus cine discută întâi cu medicul.' },
  { handle: 'cata-vitamina-d-zi-doze-analize-greseli', title: 'Câtă vitamina D se ia pe zi: doza recomandată și analize', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-vitamina-d-zi-doze-analize-greseli.jpg?v=1794571440', summary: 'Unități, doze, analize și greșelile frecvente la vitamina D.' },
]);

const META = {
  handle: 'vitamina-d3-k2-cum-alegi',
  title: 'Vitamina D3 + K2: cum alegi capsulele după etichetă',
  seoTitle: 'Vitamina D3 K2: cum alegi capsulele după etichetă',
  seoDesc: 'Vitamina D3 K2: ce verifici pe etichetă înainte să cumperi. UI și µg, forma K2 (MK-7 sau MK-4), doza pe capsulă, numărul de capsule și alergenii.',
  summary: 'Vitamina D3 cu K2 se alege după etichetă: µg sau UI de D3 pe capsulă (1 µg = 40 UI), forma și cantitatea de K2, cât de des se ia capsula și câte capsule are flaconul. Vitamina D3 + K2 Prime Health are 100 µg (4000 UI) D3 și 100 µg K2 MK-7 pe capsulă, la o capsulă o dată la 2 zile.',
  keyword: 'vitamina D3 K2',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:cum-alegi:vitamina-d3-k2-capsule'],
  imageAlt: '',
  intrebariRadar: [
    'Ce vitamina D3 cu K2 recomanzi?',
    'Vitamina D3 + K2 capsule pentru sportivi',
    'De unde cumpăr vitamina D3 K2 în România?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'osteoporoz', 'imunitar'], ['cel mai bun']);
