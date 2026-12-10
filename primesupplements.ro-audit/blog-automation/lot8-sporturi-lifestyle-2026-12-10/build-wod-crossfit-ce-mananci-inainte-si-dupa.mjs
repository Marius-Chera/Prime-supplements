// Lotul 8 (10.12.2026), nr. 3: articol NOU „WOD CrossFit: ce mănânci înainte și după, pe ore”.
// Căutare Google RO: „wod crossfit”.
// Dubluri verificate (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „WOD” în titlu.
//   Articole apropiate, doar legate: ce-mananci-inainte-si-dupa-antrenament (lot 5, ghidul general pentru sală), suplimente-pentru-crossfit (lot 7),
//   carbohidrati-dupa-antrenament-refacerea-glicogenului (publicat). Unghiul de aici: calendarul pe ore al unei zile cu WOD și ce bei în timpul lui.
// CrossFit® este marcă înregistrată: doar ca denumire a tipului de antrenament; notă sub primul paragraf.
// Fapte de produs (Admin API, doar citire, 10.12.2026; ACTIVE, cu stoc):
//   crema-de-orez-tort-de-ciocolata (138): aliment; 45 g cu 150–200 ml apă sau lapte rece; 155,8 kcal, 32,6 g glucide, 4,2 g proteine,
//     0,65 g grăsimi, 1,4 g fibre / 45 g; 22 de porții.
//   cluster-bomb-1000g (145): 30 g în 300–400 ml apă, pe parcursul antrenamentului; 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal,
//     2400 mg creatină monohidrată, 2400 mg EAA, 2400 mg L-citrulină, potasiu 369 mg, sodiu 366 mg; cafeina nu apare în ingrediente; 33 de porții.
//   prime-whey-1000g (465): 30 g cu 150–200 ml apă sau lapte; 24,4 g proteine, 120,6 kcal (Blueberry Vanilla).
// Mențiuni (Reg. 432/2012): „Proteinele contribuie la menținerea masei musculare”. Mențiunea soluțiilor carbohidrați-electroliți NU se folosește
//   (nu se atribuie produsului Cluster Bomb). Cafeina nu are mențiuni.
// Studii verificate azi cu esummary + efetch (rezumat citit): 39671024 (Triviño 2025: 23 de bărbați, 60 g maltodextrină + fructoză vs placebo în
//   timpul unei sesiuni; fără diferențe la febra musculară, efort perceput, performanță, lactat), 38390927 (Grijota 2024: 21 de bărbați,
//   30 g Cluster Dextrin® vs placebo, două WOD-uri de 20 de minute: fără efecte), 28919842 (Kerksick 2017: 20–40 g proteine la 3–4 ore;
//   proteine imediat–2 ore după efort; mărimea și momentul mesei dinainte schimbă cât de necesară e proteina de după; 30–60 g carbohidrați/oră la
//   efort de peste 70 de minute), 40471841 (Martinho 2025: carbohidrații înainte/în timpul sesiunii – efect neglijabil; dietele bogate în
//   carbohidrați – efect pozitiv), 21660838 (Burke 2011: la efort intens de ~1 oră, cantități mici de carbohidrați).
// Calcul propriu (marcat): concentrația Cluster Bomb 19,9 g în 300–400 ml ≈ 5–6,6%.
// Poza propusă: sedinta-foto-sala-crema-de-orez-1.jpg (imageAlt mai jos).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };
const CLUSTER = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };

const SHORT = shortBox([
  'Cu 2–3 ore înainte de WOD: o masă normală, cu carbohidrați și proteine; cu 30–60 de minute înainte, doar o gustare ușoară, dacă ți-e foame.',
  'În timpul unui WOD scurt bei apă; o băutură cu carbohidrați are rost la sesiuni de peste o oră sau la două antrenamente pe zi.',
  'După: o masă cu 20–40 g de proteine și carbohidrați, în următoarele 1–2 ore.',
  'Totalul de carbohidrați și proteine din zi contează mai mult decât minutul exact.',
]);

const BODY = `<p><strong>WOD CrossFit înseamnă antrenamentul zilei: o parte scurtă și intensă, de obicei 5–20 de minute. Înainte mănânci o masă normală cu 2–3 ore înainte sau o gustare ușoară cu 30–60 de minute înainte; în timpul lui bei apă; după, o masă cu 20–40 g de proteine și carbohidrați, în 1–2 ore.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sportivi. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceeași masă o faci și din mâncare obișnuită. CrossFit® este marcă înregistrată a deținătorului ei; aici folosim numele doar ca denumire a tipului de antrenament, fără nicio legătură cu marca.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#pe-ore">Ce mănânci înainte și după WOD, pe ore</a></li>
  <li><a href="#inainte">Masa și gustarea dinainte</a></li>
  <li><a href="#in-timpul">Ce bei în timpul WOD-ului</a></li>
  <li><a href="#dupa">Ce mănânci după WOD</a></li>
  <li><a href="#dimineata-seara">WOD dimineața, la prânz sau seara</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="pe-ore">Ce mănânci înainte și după WOD, pe ore</h2>
<p>Ce mănânci înainte și după un WOD se poate pune pe un ceas simplu: masă normală cu câteva ore înainte, gustare mică aproape de start, apă în timpul lui și masă cu proteine după. Tabelul de mai jos e un punct de plecare; ajustezi după cum îți reacționează stomacul.</p>
${table(['Momentul', 'Ce mănânci sau bei', 'Exemplu'], [
  ['Cu 2–3 ore înainte', 'masă normală, cu carbohidrați, proteine și puține grăsimi', 'orez cu pui și legume; paste cu brânză slabă'],
  ['Cu 30–60 de minute înainte', 'gustare mică, ușor de digerat, doar dacă ți-e foame', 'o banană; jumătate de porție de cremă de orez'],
  ['În timpul WOD-ului', 'apă, câteva guri între runde', 'apă; la sesiuni lungi, o băutură cu carbohidrați'],
  ['În 1–2 ore după', 'masă cu 20–40 g de proteine și carbohidrați', 'ouă cu pâine; iaurt grecesc cu fulgi și fructe'],
  ['Restul zilei', 'mese obișnuite, la 3–4 ore', 'proteine la fiecare masă'],
])}

${productBox(RICE, 'Aliment din făină de orez pregelatinizată: 32,6 g de glucide, 4,2 g de proteine și 155,8 kcal în porția de 45 g, cu doar 0,65 g de grăsimi, conform etichetei. Se prepară cu 150–200 ml de apă sau lapte rece.', 'Vezi crema de orez')}

<h2 id="inainte">Masa și gustarea dinainte</h2>
<p>Înainte de WOD contează să nu intri flămând și nici cu stomacul plin. Masa de cu 2–3 ore înainte poate fi una completă; gustarea de cu 30–60 de minute înainte trebuie să fie mică, săracă în grăsimi și fibre, ca să nu te deranjeze la sărituri și burpees.</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă notează că mărimea și momentul mesei dinainte schimbă cât de importantă devine masa de după (${pubmed('28919842', 'Kerksick și colab., 2017')}). Dacă ai mâncat bine cu 2–3 ore înainte, nu e nevoie să te grăbești după.</p>
<p>O variantă rapidă pentru gustare: 45 g de <a href="/products/crema-de-orez-tort-de-ciocolata">cremă de orez Prime Creamy Rice</a> cu 150–200 ml de apă sau lapte rece, preparată fără fierbere. Are 32,6 g de glucide și 1,4 g de fibre la porție, conform etichetei. Ce este crema de orez, pe larg, în <a href="/blogs/news/crema-de-orez-ce-este-la-ce-foloseste">ce este crema de orez și la ce folosește</a>.</p>

<h2 id="in-timpul">Ce bei în timpul WOD-ului</h2>
<p>În timpul unui WOD de 5–20 de minute, apa este suficientă; carbohidrații în băutură n-au arătat un câștig la sesiuni de felul acesta. O recenzie despre carbohidrați notează că la efortul intens de aproximativ o oră ajung cantități mici (${pubmed('21660838', 'Burke și colab., 2011')}).</p>
<p>Două studii au testat chiar antrenamentul de tip CrossFit. Într-unul, 21 de bărbați au primit 30 g de Cluster Dextrin® sau placebo în timpul a două WOD-uri de 20 de minute, fără efecte metabolice sau de performanță (${pubmed('38390927', 'Grijota și colab., 2024')}). În celălalt, 23 de bărbați au primit 60 g de carbohidrați sau placebo într-o sesiune; nu au ieșit diferențe la febra musculară, la efortul perceput sau la numărul de repetări (${pubmed('39671024', 'Triviño și colab., 2025')}). Limita: grupuri mici, doar bărbați.</p>
<p>O băutură cu carbohidrați are rost când sesiunea trece de o oră (forță, apoi WOD, apoi accesorii), la două antrenamente în aceeași zi sau la concursuri cu mai multe probe. ISSN recomandă, la efort de peste 70 de minute, 30–60 g de carbohidrați pe oră, într-o soluție de 6–8% (${pubmed('28919842', 'Kerksick și colab., 2017')}). O porție de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați în 300–400 ml de apă, adică o soluție de aproximativ 5–6,6% (calcul aproximativ), plus 366 mg de sodiu și 369 mg de potasiu, conform etichetei.</p>
<p><strong>Atenție la creatină:</strong> porția de Cluster Bomb conține și 2400 mg de creatină monohidrată. Dacă iei și creatină separat, adună-le, ca să rămâi la doza zilnică de pe eticheta produsului. Diferența dintre dextrina ciclică și maltodextrină este în <a href="/blogs/news/dextrina-ciclica-vs-maltodextrina">dextrina ciclică: ce este</a>.</p>

<h2 id="dupa">Ce mănânci după WOD</h2>
<p>După WOD mănânci, în următoarele 1–2 ore, o masă cu 20–40 g de proteine și carbohidrați. ISSN notează că proteina de calitate luată imediat sau până la 2 ore după efort stimulează sinteza proteinelor musculare și recomandă porții de 20–40 g la 3–4 ore (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
<p>La carbohidrați, o recenzie din 2025 a 49 de studii a găsit că practicanții mănâncă de obicei sub recomandări și că dietele bogate în carbohidrați au ajutat performanța, în timp ce carbohidrații luați chiar înainte sau în timpul sesiunii au avut un efect neglijabil (${pubmed('40471841', 'Martinho și colab., 2025')}). Concluzia practică: contează ce mănânci toată ziua, nu shake-ul din vestiar.</p>
<ul>
  <li><strong>Masa vine repede:</strong> ai nevoie doar de masă.</li>
  <li><strong>Masa întârzie peste 2 ore:</strong> o porție de 30 g de <a href="/products/prime-whey-1000g">Prime Whey</a>, cu 24,4 g de proteine (Blueberry Vanilla), plus un fruct sau o porție de cremă de orez.</li>
  <li><strong>Al doilea antrenament în aceeași zi:</strong> carbohidrați cât mai curând; detalii în <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament: cât și când</a>.</li>
</ul>
<p>Din ${REG}: „Proteinele contribuie la menținerea masei musculare”. Toate aromele de cremă de orez sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>

<h2 id="dimineata-seara">WOD dimineața, la prânz sau seara</h2>
<p>Ora WOD-ului schimbă doar ce mănânci înainte; după, regula rămâne aceeași.</p>
<ul>
  <li><strong>La 7 dimineața:</strong> o gustare mică cu 30–60 de minute înainte (banană, cremă de orez) sau nimic, dacă te simți bine; micul dejun complet vine după.</li>
  <li><strong>La prânz:</strong> mic dejun normal, apoi o gustare la 10–11 și prânzul după antrenament.</li>
  <li><strong>Seara, după birou:</strong> prânz normal, gustare la 16–17, cina după WOD, cu proteine și carbohidrați.</li>
</ul>
<p>Ghidul general, valabil pentru orice antrenament, este în <a href="/blogs/news/ce-mananci-inainte-si-dupa-antrenament">ce mănânci înainte și după antrenament</a>. Ce suplimente au rost la acest tip de antrenament, în <a href="/blogs/news/suplimente-pentru-crossfit">suplimente pentru CrossFit</a>.</p>

${productBox(CLUSTER, 'Pentru sesiunile de peste o oră sau două antrenamente pe zi: 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu la porția de 30 g, în 300–400 ml de apă. Conține 2400 mg de creatină monohidrată. Fără cafeină în ingrediente.', 'Vezi Cluster Bomb')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este un WOD la CrossFit?</h3>
<p>WOD vine din engleză, de la „workout of the day”, adică antrenamentul zilei. Este partea scurtă și intensă a sesiunii, de obicei 5–20 de minute, contra cronometru sau pe număr de runde.</p>
<h3>Ce mănânci înainte de un WOD?</h3>
<p>O masă normală, cu carbohidrați și proteine, cu 2–3 ore înainte. Dacă ai mai puțin timp, o gustare mică și ușor de digerat, cu 30–60 de minute înainte: o banană sau o porție mică de cremă de orez.</p>
<h3>Ce mănânci după un WOD?</h3>
<p>O masă cu 20–40 g de proteine și carbohidrați, în următoarele 1–2 ore. Dacă masa întârzie, un shake de proteină și un fruct țin locul până atunci.</p>
<h3>Poți face WOD-ul pe stomacul gol?</h3>
<p>Poți, dacă e dimineața devreme și te simți bine. Dacă ai amețeli sau scade intensitatea, încearcă o gustare mică înainte. Mănânci bine după.</p>
<h3>Ai nevoie de băutură cu carbohidrați în timpul unui WOD?</h3>
<p>La un WOD de 5–20 de minute, nu; apa ajunge. O băutură cu carbohidrați are rost la sesiuni de peste o oră, la două antrenamente pe zi sau la concursuri cu mai multe probe.</p>`;

const SOURCES = sources([
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  src('Burke LM și colab. Carbohydrates for training and competition. J Sports Sci. 2011;29 Suppl 1:S17-27.', '21660838', '10.1080/02640414.2011.585473'),
  src('Grijota FJ și colab. Acute Effects of 30 g Cyclodextrin Intake during CrossFit® Training on Performance and Fatigue. J Funct Morphol Kinesiol. 2024;9(1):27.', '38390927', '10.3390/jfmk9010027'),
  src('Triviño AR și colab. Acute effects of intra-training carbohydrate ingestion in CrossFit® trained adults: a randomized, triple-blind, placebo-controlled crossover trial. Eur J Appl Physiol. 2025;125(5):1337-1347.', '39671024', '10.1007/s00421-024-05689-8'),
  src('Martinho DV și colab. Nutrition in CrossFit® – scientific evidence and practical perspectives: a systematic scoping review. J Int Soc Sports Nutr. 2025;22(1):2509674.', '40471841', '10.1080/15502783.2025.2509674'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ce-mananci-inainte-si-dupa-antrenament', title: 'Ce mănânci înainte și după antrenament: ghid practic', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-antrenament-umeri-gantere-1.jpg?v=1796648088', summary: 'Masa cu 2–4 ore înainte sau gustarea de cu 30–60 de minute înainte, apoi 20–40 g de proteine după.' },
  { handle: 'carbohidrati-dupa-antrenament-refacerea-glicogenului', title: 'Carbohidrați după antrenament: cât și când mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-carbohidrati-dupa-antrenament-refacerea-glicogenului-din-sedinta-foto-sala-cluster-3.jpg?v=1795348942', summary: 'Contează cel mai mult când ai două sesiuni la mai puțin de 4 ore distanță.' },
]);

const META = {
  handle: 'wod-crossfit-ce-mananci-inainte-si-dupa',
  title: 'WOD CrossFit: ce mănânci înainte și după, pe ore',
  seoTitle: 'WOD CrossFit: ce mănânci înainte și după',
  seoDesc: 'WOD CrossFit: ce mănânci cu 2–3 ore și cu 30–60 de minute înainte, ce bei în timpul lui și ce masă faci după, pe ore, cu exemple și studii făcute pe WOD.',
  summary: 'Înainte de un WOD de CrossFit mănânci o masă normală cu 2–3 ore înainte sau o gustare ușoară cu 30–60 de minute înainte, în timpul lui bei apă, iar după mănânci, în 1–2 ore, o masă cu 20–40 g de proteine și carbohidrați. O băutură cu carbohidrați are rost doar la sesiuni de peste o oră sau la două antrenamente pe zi.',
  keyword: 'WOD CrossFit',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:dozaj-si-cand-se-ia:wod-crossfit-mese-pe-ore'],
  imageAlt: 'Sportiv așezat pe o bancă de sală, cu câte un tub de cremă de orez Prime Creamy Rice în fiecare mână',
  intrebariRadar: ['Ce mănânci înainte de un WOD?', 'Ce mănânci după un WOD?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'arzător', ' lei', 'refacere', 'energie', 'sursă de', 'fără gluten'], ['garantat', 'refacere', 'energie']);
