// Lotul 9 (14.12.2026), nr. 10: fier-pentru-sportivi-cand-se-ia.
// Anti-dublare (14.12.2026): handle-ul nu e în publicate.txt / programate.txt. Singurul articol despre fier este
//   vitamina-c-fierul-iei-impreuna (vitamina C + fier la masă): aici doar trimitere, fără să repetăm subiectul.
//   Unghiul de aici: de ce sportivii au risc, când se ia fierul (dimineața, departe de cafea/ceai/calciu), analizele cu medicul.
// Fapte de produs (curl https://primesupplements.ro/products/daily-vitamin-formula.js, 14.12.2026):
//   30 de plicuri, un plic = 5 tablete + 1 capsulă = doza zilnică; un plic pe zi, în timpul mesei, de preferință dimineața.
//   Fier 7 mg (50% VNR) din gluconat feros; calciu 320 mg (40% VNR) în același plic; vitamina C 650 mg; zinc 2,5 mg.
//   Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare. Alergeni: unitate cu lapte, ou, soia, grâu.
// VNR fier = 14 mg (Reg. 1169/2011 anexa XIII, text RO citit azi pe publications.europa.eu, celex 32011R1169); 7 mg = 50%, cum scrie pe tub.
// Mențiuni (Reg. 432/2012, text RO citit azi, celex 32012R0432, cuvânt cu cuvânt): „Fierul contribuie la formarea normală a globulelor
//   roșii și a hemoglobinei”, „Fierul contribuie la transportul normal al oxigenului în corp”, „Fierul contribuie la metabolismul
//   energetic normal”, „Fierul contribuie la reducerea oboselii și extenuării”. Condiția (sursă de fier, ≥15% VNR) e îndeplinită: 50%.
// Studii verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   31055680 Sim 2019: deficit de fier la ~15–35% din loturile de sportive și ~5–11% din sportivi; hepcidina crește după efort.
//   29032957 Stoffel 2017: femei cu feritină ≤25 µg/L; 60 mg la 8:00 în zile consecutive (14 zile) vs alternative (28 de zile):
//     absorbție cumulată 16,3% vs 21,8%; 120 mg o dată vs 2×60 mg: absorbție la fel, hepcidină mai mare la doza împărțită.
//   6402915 Morck 1983: o cană de cafea a redus absorbția fierului dintr-o masă cu hamburger cu 39%, ceaiul cu 64%; cafeaua băută
//     cu 1 h înainte de masă nu a scăzut absorbția, cea băută la 1 h după, da.
//   21462112 Lönnerdal 2010: calciul poate inhiba absorbția fierului; studiile pe termen lung cu mult calciu nu au arătat schimbări
//     ale statusului de fier (efect probabil de scurtă durată).
//   38868106 EFSA 2024, UL fier: nu s-a putut stabili UL; nivel sigur de aport 40 mg/zi pentru adulți (inclusiv sarcină și alăptare).
// Linkuri verificate azi cu curl (200): /products/daily-vitamin-formula, /collections/vitamine-si-minerale,
//   /blogs/news/vitamina-c-fierul-iei-impreuna, /blogs/news/multivitamine-plicuri-alegi-formula-zilnica,
//   /blogs/news/zinc-cand-se-ia-dimineata-sau-seara, /pages/autor-marius-chera.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DVF = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };

const SHORT = shortBox([
  'Fierul este un mineral de care depind hemoglobina și transportul oxigenului; sportivele, alergătorii și vegetarienii au cel mai des rezerve mici.',
  'Nu începe singur un supliment de fier în doze mari: întâi analizele (hemoglobină și feritină) și discuția cu medicul.',
  'Fierul se absoarbe mai bine dimineața, departe de cafea, ceai și calciu; vitamina C luată la aceeași masă ajută.',
  'Un plic Daily Vitamin Formula are 7 mg de fier (50% din VNR), o doză de întreținere, nu una de tratament.',
]);

const BODY = `<p><strong>Fier pentru sportivi: se ia doar după analize, pentru că hemoglobina și feritina arată dacă ai nevoie de mai mult decât din mâncare. Dacă medicul recomandă un supliment, se ia de regulă dimineața, la cel puțin o oră distanță de cafea, ceai și calciu, iar o multivitamină cu 7 mg de fier acoperă doar întreținerea.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplul de produs este Daily Vitamin Formula, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Cifrele au fost verificate pe 14 decembrie 2026. Nu dăm scheme de tratament: anemia rămâne în grija medicului.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#de-ce-sportivii">De ce au sportivii nevoie de atenție la fier?</a></li>
  <li><a href="#analize">Ce analize faci înainte de un supliment de fier</a></li>
  <li><a href="#cand-se-ia">Când se ia fierul: dimineața, seara, la masă?</a></li>
  <li><a href="#ce-scade-absorbtia">Ce scade absorbția: cafea, ceai, calciu</a></li>
  <li><a href="#cat-fier">Cât fier pe zi și unde e limita</a></li>
  <li><a href="#multivitamina">Fierul din Daily Vitamin Formula</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="de-ce-sportivii">De ce au sportivii nevoie de atenție la fier?</h2>
<p>Sportivii au nevoie de atenție la fier pentru că efortul regulat, pierderile prin menstruație și dietele restrictive pot goli rezervele fără ca omul să observe. Fierul intră în hemoglobină, proteina care duce oxigenul de la plămâni la mușchi, iar mușchii care lucrează mult cer mult oxigen.</p>
<p>O recenzie despre fier la sportivi notează deficit la aproximativ 15–35% din loturile de sportive și la 5–11% din loturile de sportivi bărbați; după efort crește hepcidina, hormonul care reduce temporar absorbția fierului (${pubmed('31055680', 'Sim și colab., 2019')}). Grupele cu risc mai mare:</p>
<ul>
  <li><strong>femeile</strong>, din cauza pierderilor lunare;</li>
  <li><strong>alergătorii și sportivii de anduranță</strong>, cu volum mare de antrenament;</li>
  <li><strong>vegetarienii și veganii</strong>, care primesc doar fier non-hem, mai greu de absorbit;</li>
  <li><strong>cei aflați în deficit caloric</strong> mult timp, care mănâncă pur și simplu mai puțin.</li>
</ul>
<p>Mențiunile autorizate în UE spun ce face fierul, nu ce face un supliment anume: „Fierul contribuie la formarea normală a globulelor roșii și a hemoglobinei”, „Fierul contribuie la transportul normal al oxigenului în corp” și „Fierul contribuie la reducerea oboselii și extenuării” (${REG}).</p>

<h2 id="analize">Ce analize faci înainte de un supliment de fier</h2>
<p>Înainte de un supliment de fier faci analize de sânge, iar rezultatul îl interpretează medicul. Oboseala are multe cauze, iar fierul luat „pe ghicite” poate ascunde o problemă sau poate duce la exces. Cel mai des se cer hemoglobina, hemoleucograma și feritina, care arată rezervele.</p>
<p>Ce întrebi la medic, ca sportiv:</p>
<ul>
  <li>dacă feritina mică cere doar mâncare mai bogată în fier sau un supliment în doză de tratament;</li>
  <li>cât timp iei suplimentul și când repeți analizele;</li>
  <li>dacă ai alte medicamente sau suplimente cu care fierul trebuie despărțit în timp.</li>
</ul>

${productBox(DVF, 'Un plic pe zi, în timpul mesei, de preferință dimineața: 7 mg de fier (50% VNR), alături de vitamina C, calciu și restul formulei. Doză de întreținere, nu de tratament. Nu se recomandă copiilor și în sarcină sau alăptare.', 'Vezi Daily Vitamin Formula')}

<h2 id="cand-se-ia">Când se ia fierul: dimineața, seara, la masă?</h2>
<p>Fierul se ia de regulă dimineața, o singură doză, pentru că absorbția depinde de hepcidină, hormon care crește după fiecare doză și frânează absorbția următoarei. Un supliment de fier recomandat de medic se ia, de obicei, departe de mese bogate în calciu și de cafea; o multivitamină se ia cum scrie pe etichetă.</p>
<p>Un studiu pe femei cu feritina sub 25 µg/L a comparat 60 mg de fier luate la ora 8 în zile consecutive cu aceeași doză o dată la două zile: absorbția cumulată a fost 16,3% față de 21,8%, iar împărțirea dozei în două pe zi a crescut hepcidina fără să crească absorbția (${pubmed('29032957', 'Stoffel și colab., 2017')}). Sunt doze de tratament, la femei fără anemie, deci schema exactă o alege medicul.</p>
${table(['Situație', 'Ce înseamnă', 'Sursa'], [
  ['Supliment de fier prescris', 'de regulă o doză dimineața; schema (zilnic sau la 2 zile) o stabilește medicul', `${pubmed('29032957', 'Stoffel, 2017')}`],
  ['Multivitamina cu fier', 'cum scrie pe etichetă: Daily Vitamin Formula, un plic pe zi, la masă, de preferință dimineața', 'eticheta produsului'],
  ['Cafea sau ceai', 'la cel puțin o oră după fier sau după masa cu fier', `${pubmed('6402915', 'Morck, 1983')}`],
  ['Lactate sau supliment de calciu', 'despărțite de suplimentul de fier, dacă medicul nu spune altfel', `${pubmed('21462112', 'Lönnerdal, 2010')}`],
  ['Vitamina C', 'la aceeași masă cu alimentele bogate în fier', 'articolul despre vitamina C și fier'],
])}
<p>Despre vitamina C și fier am scris separat, cu exemple de farfurie: <a href="/blogs/news/vitamina-c-fierul-iei-impreuna">fierul se ia cu vitamina C?</a></p>

<h2 id="ce-scade-absorbtia">Ce scade absorbția: cafea, ceai, calciu</h2>
<p>Cafeaua, ceaiul și calciul băute sau luate odată cu fierul scad cât fier absorbi din acea masă. Efectul ține de moment: contează ce bei lângă fier, nu ce bei în restul zilei. De aceea mutarea cafelei cu o oră e mai simplă decât renunțarea la ea.</p>
<p>Într-un studiu clasic cu izotopi, o cană de cafea a redus absorbția fierului dintr-o masă cu 39%, iar ceaiul cu 64%; cafeaua băută cu o oră înainte de masă nu a mai avut efect, dar cea băută la o oră după masă, da (${pubmed('6402915', 'Morck și colab., 1983')}).</p>
<p>Calciul poate inhiba absorbția fierului, fie din săruri, fie din lactate; totuși, studiile lungi în care oamenii au primit mult calciu nu au arătat scăderi ale statusului de fier, deci efectul pare de scurtă durată (${pubmed('21462112', 'Lönnerdal, 2010')}). Despre distanța dintre fier și zinc găsești detalii în articolul <a href="/blogs/news/zinc-cand-se-ia-dimineata-sau-seara">zinc: când se ia</a>.</p>

<h2 id="cat-fier">Cât fier pe zi și unde e limita?</h2>
<p>Valoarea de referință pentru fier pe etichetele din UE este de 14 mg pe zi pentru un adult, conform ${REG1169}. Este reperul după care se calculează procentul de pe ambalaj, nu doza personală, care diferă între bărbați și femei și se stabilește cu medicul.</p>
<p>Pentru partea de sus, EFSA nu a putut stabili o limită superioară, dar a fixat în 2024 un nivel sigur de aport de 40 mg de fier pe zi pentru adulți, inclusiv în sarcină și alăptare (${pubmed('38868106', 'EFSA, 2024')}).</p>
<p>Dacă iei deja un supliment de fier prescris, spune-i medicului și despre multivitamina ta, ca să socotească totalul.</p>

<h2 id="multivitamina">Fierul din Daily Vitamin Formula</h2>
<p>Un plic Daily Vitamin Formula are 7 mg de fier din gluconat feros, adică 50% din valoarea de referință, conform tabelului de pe tub. Este o cantitate de întreținere, potrivită pentru cine vrea vitaminele și mineralele zilei într-un singur plic, nu pentru corectarea unui deficit diagnosticat.</p>
<p>Spunem deschis ce mai e în plic: 320 mg de calciu, 650 mg de vitamina C și 2,5 mg de zinc. Calciul și fierul din același plic se întâlnesc, ca într-o masă obișnuită cu lactate; vitamina C e și ea acolo. Plicul se ia o dată pe zi, în timpul mesei, de preferință dimineața. Cum citești restul etichetei: <a href="/blogs/news/multivitamine-plicuri-alegi-formula-zilnica">multivitamine în plicuri</a>. Alte produse găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>
<p>Limitele acestui articol: studiile citate au loturi mici și doze de tratament, iar recomandarea pentru tine depinde de analize. Dovezile despre sportivi sunt adunate mai ales din recenzii, nu din studii mari pe sportivi români.</p>

${productBox(DVF, 'Daily Vitamin Formula de la Prime Supplements: 30 de plicuri, fiecare cu 5 tablete și o capsulă; 12 vitamine și 8 minerale, între ele 7 mg de fier pe plic.', 'Comandă Daily Vitamin Formula')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Când se ia fierul, dimineața sau seara?</h3>
<p>De regulă dimineața, o singură doză, dacă medicul nu indică altfel. A doua doză din aceeași zi ridică hepcidina fără să crească absorbția. Multivitamina se ia cum scrie pe etichetă: Daily Vitamin Formula, la masă, de preferință dimineața.</p>
<h3>Pot lua fier dacă mă simt obosit la sală?</h3>
<p>Nu fără analize. Oboseala are multe cauze, de la somn și calorii puține la boli care trebuie văzute de medic. Hemoglobina și feritina arată dacă fierul e problema.</p>
<h3>Fierul se ia cu cafea?</h3>
<p>Nu e o idee bună. Cafeaua băută odată cu masa sau la o oră după a redus absorbția fierului; cafeaua băută cu o oră înainte nu a avut efect. Mută cafeaua, nu renunța la ea.</p>
<h3>Cât fier are o multivitamină pentru sportivi?</h3>
<p>Depinde de produs, de aceea citești tabelul. Daily Vitamin Formula are 7 mg de fier pe plic, adică 50% din valoarea de referință de 14 mg.</p>`;

const SOURCES = sources([
  src('Sim M și colab. Iron considerations for the athlete: a narrative review. Eur J Appl Physiol. 2019;119(7):1463-1478.', '31055680', '10.1007/s00421-019-04157-y'),
  src('Stoffel NU și colab. Iron absorption from oral iron supplements given on consecutive versus alternate days and as single morning doses versus twice-daily split dosing in iron-depleted women: two open-label, randomised controlled trials. Lancet Haematol. 2017;4(11):e524-e533.', '29032957', '10.1016/S2352-3026(17)30182-5'),
  src('Morck TA și colab. Inhibition of food iron absorption by coffee. Am J Clin Nutr. 1983;37(3):416-20.', '6402915', '10.1093/ajcn/37.3.416'),
  src('Lönnerdal B. Calcium and iron absorption – mechanisms and public health relevance. Int J Vitam Nutr Res. 2010;80(4-5):293-9.', '21462112', '10.1024/0300-9831/a000036'),
  src('EFSA Panel on Nutrition, Novel Foods and Food Allergens (NDA). Scientific opinion on the tolerable upper intake level for iron. EFSA J. 2024;22(6):e8819.', '38868106', '10.2903/j.efsa.2024.8819'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'vitamina-c-fierul-iei-impreuna', title: 'Fierul se ia cu vitamina C? Cum le combini la masă', img: 'https://primesupplements.ro/cdn/shop/articles/blog-vitamina-c-fierul-iei-impreuna-din-sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-2.jpg?v=1793275561', summary: 'Vitamina C crește absorbția fierului: ce pui în farfurie și ce scade absorbția.' },
  { handle: 'multivitamine-plicuri-alegi-formula-zilnica', title: 'Multivitamine în plicuri: cum alegi formula zilnică', img: 'https://primesupplements.ro/cdn/shop/articles/blog-multivitamine-plicuri-alegi-formula-zilnica-din-sedinta-foto-produse-prime-health-instant-oats-gantera-2.jpg?v=1793885801', summary: 'Ce verifici pe etichetă și cum citești %VNR la o multivitamină.' },
]);

const META = {
  handle: 'fier-pentru-sportivi-cand-se-ia',
  title: 'Fier pentru sportivi: când se ia și ce analize faci',
  seoTitle: 'Fier pentru sportivi: când se ia și ce analize faci',
  seoDesc: 'Fier pentru sportivi: de ce femeile și alergătorii au risc, ce analize faci, când se ia fierul și ce scade absorbția. Plus cât fier are o multivitamină.',
  summary: 'Fierul pentru sportivi se ia doar după analize (hemoglobină, feritină) și discuția cu medicul. Un supliment de fier se ia de regulă dimineața, departe de cafea, ceai și calciu; o multivitamină cu 7 mg de fier acoperă doar întreținerea.',
  keyword: 'fier pentru sportivi',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ghid:fier-sportivi-cand-se-ia'],
  imageAlt: 'Plicuri Daily Vitamin Formula pe o masă de mic dejun, lângă linte, spanac și o portocală',
  intrebariRadar: ['Când se ia fierul, dimineața sau seara?', 'Fier pentru sportivi'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'anemia se vindec', 'previne'], ['garantat', 'cel mai bun', 'energie']);
