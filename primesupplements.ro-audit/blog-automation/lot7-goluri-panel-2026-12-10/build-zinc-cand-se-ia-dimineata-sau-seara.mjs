// Lotul 7, extinderea din 10.12.2026, nr. 29: articol NOU „zinc când se ia”.
// Anti-dublare (verificat 10.12.2026, articles title:zinc* + curl): publicate (200): zinc-citrat-dozaj-optim-zinc-imunitate-evaluare
//   („Doza zilnică de zinc…”, are o întrebare FAQ „Se poate lua zincul seara?” și secțiunea „Cum iei citratul de zinc”) și
//   zinc-magneziu-seara-combinatia-zma-explicata (ZMA seara). Celelalte articole cu zinc sunt nepublicate (301 spre produs) → nelegate.
//   Suprapunere parțială, nu dublură: niciunul nu răspunde la „când se ia” (dimineața/seara, cu masa/pe stomacul gol, față de fier și
//   antibiotice). Aici doar momentul; doza, formele și lista completă de mențiuni rămân în articolul despre doză (legat).
//   Handle-ul nu există (articles handle:… gol, URL 404).
// Fapte de produs (Admin API, doar citire, 10.12.2026): zinc-citrate-80-caps ACTIVE, totalInventory 105; 40 mg zinc din citrat de zinc pe
//   capsulă (400% VNR, VNR 10 mg); „o capsulă pe zi, înainte sau după masă”; 80 de capsule = 80 de zile; capsulă din gelatină; nu se recomandă
//   sub 18 ani, în sarcină și alăptare; unitate care procesează lapte, ou, soia, gluten, pește; „fabricat în UE”. Pe etichetă sunt tipărite
//   trei mențiuni: metabolismul normal al macronutrienților, sinteza normală a proteinelor, funcția cognitivă normală.
// Mențiuni: formularea oficială RO din Reg. (UE) 432/2012, citită azi pe EUR-Lex (CELEX 32012R0432, versiunea RO): „Zincul contribuie la
//   funcționarea normală a sistemului imunitar”, „…la metabolismul normal al macronutrienților”, „…la sinteza normală a proteinelor”,
//   „…la funcția cognitivă normală”; condiția: produsul să fie cel puțin o sursă de zinc (15% din VNR = 1,5 mg).
// Limita superioară EFSA, verificată azi în sursa EFSA: „Overview on Tolerable Upper Intake Levels as derived by the SCF and the EFSA NDA
//   Panel”, versiunea 11 (august 2025), tabelul 1, rândul Zinc: 7 / 10 / 13 / 18 / 22 mg/zi (1–3, 4–6, 7–10, 11–14, 15–17 ani), adulți 25,
//   sarcină 25, alăptare 25; referință (SCF, 2002c). https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf
//   Notă: articolul despre doză scrie „stabilită în 2003”; tabelul EFSA citează avizul ca „SCF, 2002c” → aici nu dăm anul.
// Studii verificate azi, 10.12.2026 (efetch rezumat): 15867288 (Hotz 2005), 9701159 (Whittaker 1998), 2610494 (Polk 1989),
//   786686 (Penttilä 1975); din bibliotecă, recitite azi: 24259556 (Wegmüller 2014), 10801947 (Lönnerdal 2000), 38999082 (Schoofs 2024).
// Poză propusă: nu există cadru de ședință cu zincul; cel mai apropiat: sedinta-foto-sala-produse-capsule-omega-silymarin-spirulina-1.jpg.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'zinc-citrate-80-caps', title: 'Citrat de zinc 40 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_ZINC_80caps_front.jpg?v=1794828861' };
const EFSA_UL = '<a href="https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf" rel="noopener">tabelul EFSA al limitelor superioare</a>';

const SHORT = shortBox([
  'Zincul se ia o dată pe zi, la ora pe care o poți repeta; nici eticheta, nici studiile nu arată un avantaj pentru dimineață sau seară.',
  'Pe eticheta citratului de zinc de la Prime Supplements: o capsulă pe zi, înainte sau după masă.',
  'Pe stomacul gol zincul se absoarbe în proporție mare; lângă o masă cu multe cereale integrale și leguminoase, mai puțin. Dacă te deranjează la stomac, îl iei după masă.',
  'Nu îl înghiți odată cu un supliment de fier, iar dacă iei antibiotice, întrebi farmacistul la ce distanță.',
]);

const BODY = `<p><strong>Zincul se ia o dată pe zi, la o oră pe care o poți repeta: dimineața sau seara, înainte sau după masă. Ora nu schimbă mare lucru; contează să nu depășești doza de pe etichetă, să nu îl iei odată cu un supliment de fier și să îl separi de anumite antibiotice.</strong> Pe eticheta citratului de zinc de la Prime Supplements scrie simplu: o capsulă pe zi, înainte sau după masă.</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplul folosește citratul nostru de zinc, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cand-se-ia">Zinc: când se ia, pe scurt</a></li>
  <li><a href="#dimineata-sau-seara">Zincul se ia dimineața sau seara?</a></li>
  <li><a href="#cu-masa">Înainte sau după masă: ce arată studiile</a></li>
  <li><a href="#fier-antibiotice">Zincul față de fier și de antibiotice</a></li>
  <li><a href="#cat-timp">Cât și cât timp: limita superioară EFSA</a></li>
  <li><a href="#mentiuni">De ce iei zinc: mențiunile autorizate</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cand-se-ia">Zinc: când se ia, pe scurt</h2>
<p>Zincul se ia o singură dată pe zi, în momentul în care îți e cel mai ușor să nu uiți. La <a href="/products/zinc-citrate-80-caps">citratul de zinc în capsule</a>, eticheta indică o capsulă pe zi, înainte sau după masă, fără oră fixă.</p>
${table(['Situația ta', 'Când iei capsula'], [
  ['Nu ai stomac sensibil', 'înainte de masă sau între mese, cu un pahar de apă'],
  ['Te deranjează la stomac pe gol', 'după masă'],
  ['Masa are multe cereale integrale, fasole, linte', 'la altă masă sau între mese'],
  ['Iei și un supliment de fier', 'la altă oră decât fierul'],
  ['Iei un antibiotic', 'întrebi farmacistul la ce distanță'],
])}

${productBox(P, '40 mg de zinc din citrat de zinc pe capsulă (400% VNR). O capsulă pe zi, înainte sau după masă; flaconul de 80 de capsule ajunge 80 de zile.', 'Vezi citratul de zinc')}

<h2 id="dimineata-sau-seara">Zincul se ia dimineața sau seara?</h2>
<p>Zincul se poate lua la fel de bine dimineața sau seara; nu am găsit studii care să arate că ora din zi îi schimbă absorbția, iar eticheta nu cere un moment anume.</p>
<ul>
  <li><strong>Dimineața</strong> merge dacă micul dejun nu e doar terci de ovăz sau pâine integrală și dacă fierul, în caz că iei, e la altă masă.</li>
  <li><strong>Seara</strong> merge dacă cina e masa la care nu uiți suplimentele. Obiceiul „zinc seara” vine din formulele de tip ZMA, despre care am scris în <a href="/blogs/news/zinc-magneziu-seara-combinatia-zma-explicata">zinc și magneziu seara: combinația ZMA explicată</a>.</li>
</ul>

<h2 id="cu-masa">Înainte sau după masă: ce arată studiile</h2>
<p>Pe stomacul gol, zincul dintr-un supliment se absoarbe în proporție mare; alături de o masă bogată în fitați, mult mai puțin.</p>
<p>Într-un studiu randomizat, 15 adulți sănătoși au primit 10 mg de zinc fără mâncare; absorbția mediană din citrat a fost de 61,3% (${pubmed('24259556', 'Wegmüller și colab., 2014')}). Limite: 15 persoane, 10 mg, nu 40 mg.</p>
<p>La polul opus, într-un studiu pe 42 de femei din Mexic, zincul adăugat într-o masă cu tortilla de porumb, fasole și lapte cu cafea s-a absorbit în proporție de 10–12,7%, indiferent de forma folosită (${pubmed('15867288', 'Hotz și colab., 2005')}). Masa avea mulți fitați. Cele două studii nu se compară cifră cu cifră, dar arată direcția.</p>
<p>O recenzie explică de ce: fitații din cereale, porumb și orez scad puternic absorbția zincului din masă, în timp ce proteinele din masă o cresc, iar acizii organici precum citratul o favorizează (${pubmed('10801947', 'Lönnerdal, 2000')}). Practic: capsula merge mai bine lângă o masă cu carne, ouă sau lactate decât lângă un bol de cereale integrale.</p>
<p>Dacă pe gol îți dă greață, îl iei după masă.</p>

<h2 id="fier-antibiotice">Zincul față de fier și de antibiotice</h2>
<p>Zincul nu se înghite odată cu un supliment de fier și se ține la distanță de unele antibiotice; în ambele cazuri, problema este absorbția.</p>
<ul>
  <li><strong>Fierul.</strong> O sinteză a studiilor pe oameni arată că fierul în cantități mari poate scădea absorbția zincului când cele două sunt date împreună în soluție, cu un efect măsurabil de la peste 25 mg de fier; când vin dintr-o masă, efectul nu se mai vede (${pubmed('9701159', 'Whittaker, 1998')}). Dacă iei fier, pune-l la altă oră; despre el am scris în <a href="/blogs/news/vitamina-c-fierul-iei-impreuna">fierul se ia cu vitamina C?</a>.</li>
  <li><strong>Antibioticele din familia chinolonelor.</strong> La 12 voluntari, ciprofloxacina luată împreună cu o multivitamină cu zinc a ajuns în sânge în cantitate mai mică: aria de sub curbă a fost 11,3 față de 14,5–15,7 µg·h/ml fără supliment (${pubmed('2610494', 'Polk și colab., 1989')}). Autorii nu au stabilit care componentă a multivitaminei a fost responsabilă.</li>
  <li><strong>Tetraciclina.</strong> La șapte voluntari, 45 mg de zinc luate odată cu tetraciclina au redus cu aproximativ 30% antibioticul din sânge; la doxiciclină, diferența nu a fost semnificativă (${pubmed('786686', 'Penttilä și colab., 1975')}).</li>
</ul>
<p>Studiile sunt mici și vechi. Practic: pe durata unui antibiotic, întrebi medicul sau farmacistul dacă mai iei zincul și la câte ore distanță.</p>

<h2 id="cat-timp">Cât și cât timp: limita superioară EFSA</h2>
<p>Limita superioară tolerabilă pentru zinc la adulți este de 25 mg pe zi, din toate sursele, conform celui mai recent ${EFSA_UL}; aceeași valoare apare pentru sarcină și alăptare, iar pentru 15–17 ani limita este de 22 mg. Valoarea de referință de pe etichete (VNR) este de 10 mg, din ${REG1169}.</p>
<p>O capsulă din produsul nostru are 40 mg de zinc, adică peste limita EFSA de 25 mg. O recenzie notează că limita din SUA este de 40 mg și că excesul menținut în timp poate duce la anemie, neutropenie și deficit de cupru (${pubmed('38999082', 'Schoofs și colab., 2024')}). De aceea:</p>
<ul>
  <li>nu iei mai mult de o capsulă pe zi și nu aduni peste ea alte produse cu zinc (multivitamine, formule ZMA);</li>
  <li>eticheta nu stabilește o durată; pentru folosire de luni de zile, discuți cu medicul;</li>
  <li>produsul nu se recomandă persoanelor sub 18 ani, femeilor în perioada de sarcină și alăptare.</li>
</ul>
<p>Cifrele pe larg sunt în ghidul despre <a href="/blogs/news/zinc-citrat-dozaj-optim-zinc-imunitate-evaluare">doza zilnică de zinc</a>.</p>

<h2 id="mentiuni">De ce iei zinc: mențiunile autorizate</h2>
<p>Zincul are mențiuni de sănătate autorizate în UE, valabile pentru produsele care sunt cel puțin o sursă de zinc. Textul oficial din ${REG}, pentru cele tipărite pe eticheta noastră și pentru cea mai căutată:</p>
<ul>
  <li>„Zincul contribuie la metabolismul normal al macronutrienților.”</li>
  <li>„Zincul contribuie la sinteza normală a proteinelor.”</li>
  <li>„Zincul contribuie la funcția cognitivă normală.”</li>
  <li>„Zincul contribuie la funcționarea normală a sistemului imunitar.”</li>
</ul>
<p>Ora la care iei capsula nu le schimbă, iar mai mult zinc nu înseamnă mai mult efect.</p>

${productBox(P, 'Citrat de zinc în capsule de gelatină, 40 mg de zinc pe capsulă. O capsulă pe zi; pentru folosire îndelungată, discută cu medicul.', 'Comandă citratul de zinc')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Când se ia zincul?</h3>
<p>O dată pe zi, la o oră pe care o poți repeta. Eticheta citratului de zinc de la Prime Supplements spune o capsulă pe zi, înainte sau după masă, fără moment fix.</p>
<h3>Zincul se ia dimineața sau seara?</h3>
<p>Oricare. Nu am găsit studii care să arate o diferență între dimineață și seară; alege ora la care nu uiți și la care nu iei și fier.</p>
<h3>Zincul se ia înainte sau după masă?</h3>
<p>Eticheta permite ambele. Luat fără mâncare, zincul din citrat s-a absorbit în proporție de 61,3% într-un studiu (${pubmed('24259556', 'Wegmüller și colab., 2014')}); dacă te deranjează la stomac, îl iei după masă.</p>
<h3>Pot lua zinc și fier împreună?</h3>
<p>Mai bine la ore diferite. Fierul în doze mari, luat odată cu zincul ca supliment, îi poate scădea absorbția (${pubmed('9701159', 'Whittaker, 1998')}).</p>
<h3>Cât timp se ia zincul?</h3>
<p>Eticheta nu fixează o durată. Fiindcă o capsulă are 40 mg, peste limita EFSA de 25 mg pe zi pentru adulți, folosirea îndelungată se discută cu medicul.</p>

<p>Alte minerale și vitamine în capsule găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Wegmüller R și colab. Zinc absorption by young adults from supplemental zinc citrate is comparable with that from zinc gluconate and higher than from zinc oxide. J Nutr. 2014;144(2):132-6.', '24259556', '10.3945/jn.113.181487'),
  src('Hotz C și colab. Zinc absorption from zinc oxide, zinc sulfate, zinc oxide + EDTA, or sodium-zinc EDTA does not differ when added as fortificants to maize tortillas. J Nutr. 2005;135(5):1102-5.', '15867288', '10.1093/jn/135.5.1102'),
  src('Lönnerdal B. Dietary factors influencing zinc absorption. J Nutr. 2000;130(5S Suppl):1378S-83S.', '10801947', '10.1093/jn/130.5.1378S'),
  src('Whittaker P. Iron and zinc interactions in humans. Am J Clin Nutr. 1998;68(2 Suppl):442S-446S.', '9701159', '10.1093/ajcn/68.2.442S'),
  src('Polk RE și colab. Effect of ferrous sulfate and multivitamins with zinc on absorption of ciprofloxacin in normal volunteers. Antimicrob Agents Chemother. 1989;33(11):1841-4.', '2610494', '10.1128/AAC.33.11.1841'),
  src('Penttilä O, Hurme H, Neuvonen PJ. Effect of zinc sulphate on the absorption of tetracycline and doxycycline in man. Eur J Clin Pharmacol. 1975;9(2-3):131-4.', '786686', '10.1007/BF00614009'),
  src('Schoofs H, Schmit J, Rink L. Zinc Toxicity: Understanding the Limits. Molecules. 2024;29(13):3130.', '38999082', '10.3390/molecules29133130'),
  'Autoritatea Europeană pentru Siguranța Alimentară (EFSA). Overview on Tolerable Upper Intake Levels as derived by the Scientific Committee on Food (SCF) and the EFSA Panel on Dietetic Products, Nutrition and Allergies (NDA), versiunea 11, august 2025 (tabelul 1, zinc). <a href="https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf" rel="noopener">EFSA</a>',
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'zinc-citrat-dozaj-optim-zinc-imunitate-evaluare', title: 'Doza zilnică de zinc: cât zinc pe zi și cum iei zinc citrat', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-dozaj-optim-zinc-imunitate-evaluare-studii-2026-1786704066799.png?v=1792128954', summary: 'VNR de 10 mg, limita de 25 mg și ce înseamnă 40 mg pe capsulă.' },
  { handle: 'zinc-magneziu-seara-combinatia-zma-explicata', title: 'Zinc și magneziu seara: combinația ZMA explicată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-zinc-magneziu-seara-combinatia-zma-explicata.jpg?v=1795237476', summary: 'De unde vine obiceiul de seară și ce a găsit studiul pe 42 de sportivi.' },
]);

const META = {
  handle: 'zinc-cand-se-ia-dimineata-sau-seara',
  title: 'Zinc: când se ia, dimineața sau seara, înainte sau după masă',
  seoTitle: 'Zinc: când se ia, dimineața sau seara?',
  seoDesc: 'Zinc când se ia: dimineața sau seara, înainte sau după masă, la ce distanță de fier și de antibiotice și de ce nu depășești o capsulă pe zi.',
  summary: 'Zincul se ia o dată pe zi, la o oră pe care o poți repeta; ora din zi nu contează, iar eticheta citratului de zinc de la Prime Supplements spune o capsulă pe zi, înainte sau după masă. Îl iei separat de suplimentele de fier, iar pe durata unui antibiotic întrebi farmacistul.',
  keyword: 'zinc când se ia',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:cand-se-ia:zinc'],
  imageAlt: '',
  intrebariRadar: ['Când se ia zincul?', 'Zincul se ia dimineața sau seara?', 'Zincul se ia înainte sau după masă?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['somn', 'testosteron', 'răceal', 'cel mai bun', 'ajută la', 'rezultate', 'energie'], ['somn', 'imunit', 'răceal']);
