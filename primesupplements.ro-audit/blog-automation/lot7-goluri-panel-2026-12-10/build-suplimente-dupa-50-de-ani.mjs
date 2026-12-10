// Lotul 7 (10.12.2026), nr. 47: articol NOU „Suplimente după 50 de ani” (căutare Google: „suplimente după 50 ani”).
// Unghi (diferit de nr. 46, suplimente-dupa-40-de-ani, scris în paralel de alt agent, și de creatina-dupa-40-de-ani, publicat):
//   DOAR 50+: proteine și masa musculară, vitamina D, calciu (avem doar în Daily Vitamin Formula), creatină (mențiunea separată 55+),
//   și lista „întreabă medicul” pentru cine ia tratamente. Fără omega-3 și magneziu pe larg (sunt la 46 și în articolele lor).
// Anti-dublură (Admin API + curl, 10.12): handle-ul nu există (404); nu există alt articol publicat despre „suplimente după 50”.
//   proteine-dupa-30-de-ani (vechi, izolat vs gainer) nu e legat. suplimente-dupa-40-de-ani nu e legat (lot 7, nepublicat).
// Fapte de produs (Admin API, metafield-uri custom.*, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   prime-whey-2000g (624): 30 g = 24,4 g proteine (Bourbon Vanilla), 66 porții, 1–4 porții/zi; mențiunile despre proteine de pe pagină.
//   vitamina-d3-k2 (902): 100 µg (4000 UI) D3 + 100 µg K2 MK-7 (133% VNR)/capsulă; o capsulă o dată la 2 zile; capsulă vegetală; soia (natto);
//     „dacă urmezi un tratament anticoagulant, discută cu medicul”; „nu combina produsul cu alte suplimente cu vitamina D fără avizul medicului”.
//   daily-vitamin-formula (83): un plic/zi; calciu 320 mg (40% VNR), vitamina D3 5 µg (100% VNR); 5 tablete + 1 capsulă.
//   creatina-creapure (134): porție 5 g, doza zilnică 3–5 g; „afecțiuni sau tratament medicamentos: a se consulta medicul înainte de utilizare”.
// Mențiuni (formulările de pe paginile produselor, Reg. 432/2012): proteine (masă musculară, sistem osos), vitamina D (sistem muscular,
//   sistem osos, calciu și fosfor), vitamina K (sistem osos), creatina 3 g/zi. Mențiunea creatinei pentru adulții de peste 55 de ani
//   (Reg. (UE) 2017/672): textul oficial în română din seo/creatina/legal_creatina.md (rândurile 99–101), redat cuvânt cu cuvânt, cu condițiile.
//   Calciu: NU am citat mențiunea (EUR-Lex nu a răspuns azi la curl, formularea oficială nu a putut fi verificată); doar cantitatea de pe etichetă.
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit): 23867520 (Bauer 2013, PROT-AGE), 24814383 (Deutz 2014, ESPEN),
//   29138605 (Chilibeck 2017), 2997282 (MacLaughlin și Holick 1985).
//   Din bibliotecă (SURSE-PUBMED.md): 28698222 (Morton 2018), 21646368 (Holick 2011), 17158229 (Schurgers 2007), 21399917 (Kim 2011).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const D3 = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1795913995' };
const REG672 = '<a href="https://eur-lex.europa.eu/eli/reg/2017/672/oj" rel="noopener">Regulamentul (UE) 2017/672</a>';

const SHORT = shortBox([
  'După 50 de ani, ordinea este: antrenament de forță, proteine suficiente, apoi vitamina D și creatina.',
  'Grupurile europene de experți recomandă persoanelor în vârstă cel puțin 1,0–1,2 g de proteine pe kg corp pe zi, mai mult dacă fac mișcare.',
  'Creatina are în UE o mențiune separată pentru adulții de peste 55 de ani care fac regulat antrenament de rezistență, la 3 g pe zi.',
  'Dacă iei un tratament, întrebi medicul înainte de orice supliment.',
]);

const BODY = `<p><strong>După 50 de ani, suplimentele care au sens pentru cine merge la sală sunt puține: o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare, vitamina D, mai ales iarna și de preferat după o analiză, și creatina monohidrată, 3 g pe zi, alături de antrenamentul de forță. Calciul vine întâi din alimentație. Dacă iei un tratament, întrebi medicul înainte.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră. Articolul nu ține loc de consult medical.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente după 50 de ani: ce are sens, pe scurt</a></li>
  <li><a href="#proteine">Proteinele și masa musculară după 50 de ani</a></li>
  <li><a href="#vitamina-d">Vitamina D: de ce se discută mai des după 50 de ani</a></li>
  <li><a href="#calciu">Calciul: din farfurie, apoi din etichetă</a></li>
  <li><a href="#creatina">Creatina: mențiunea pentru adulții de peste 55 de ani</a></li>
  <li><a href="#medic">Când întrebi medicul înainte</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente după 50 de ani: ce are sens, pe scurt</h2>
<p>Au sens suplimentele care completează ce lipsește din farfurie și au o mențiune de sănătate autorizată în UE. Niciunul nu ține loc de antrenament.</p>
${table(['Nutrient', 'Mențiune autorizată în UE', 'Ce scrie pe eticheta noastră'], [
  ['Proteine', 'contribuie la menținerea masei musculare și la menținerea sănătății sistemului osos', 'Prime Whey: 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 1–4 porții pe zi'],
  ['Vitamina D', 'contribuie la menținerea funcției normale a sistemului muscular și la menținerea sănătății sistemului osos', 'Vitamina D3 + K2: 100 µg (4000 UI) pe capsulă, o capsulă o dată la 2 zile'],
  ['Creatină', 'la 3 g pe zi; mențiune separată pentru adulții de peste 55 de ani', 'Creatină Creapure®: porție de 5 g, doza zilnică 3–5 g'],
  ['Calciu', 'nu o cităm aici (vezi secțiunea despre calciu)', 'Daily Vitamin Formula: 320 mg pe plic (40% VNR); nu avem calciu separat'],
])}

${productBox(WHEY, 'Concentrat de zer: 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 66 de porții. Proteinele contribuie la menținerea masei musculare.', 'Vezi Prime Whey')}

<h2 id="proteine">Proteinele și masa musculară după 50 de ani</h2>
<p>Odată cu vârsta, corpul răspunde mai slab la aceeași porție de proteine, așa că necesarul pe kilogram crește, nu scade. Grupul de studiu PROT-AGE recomandă persoanelor de peste 65 de ani cel puțin 1,0–1,2 g de proteine pe kg corp pe zi și cel puțin 1,2 g pe kg pentru cei activi (${pubmed('23867520', 'Bauer și colab., 2013')}). Experții ESPEN au ajuns la aceleași cifre și adaugă mișcarea zilnică, inclusiv antrenamentul de rezistență (${pubmed('24814383', 'Deutz și colab., 2014')}).</p>
<p>Două limite: recomandările sunt scrise pentru vârste de peste 65 de ani, deci la 50–65 de ani sunt un reper, iar persoanele cu boală renală severă sunt exceptate și pot avea nevoie de mai puține proteine.</p>
<p>Cât adaugă o pudră? O meta-analiză cu 49 de studii și 1.863 de participanți a găsit că suplimentarea cu proteine adaugă câștiguri mici de forță și de masă slabă la antrenamentul cu greutăți, iar efectul este mai mic la vârste mai mari (${pubmed('28698222', 'Morton și colab., 2018')}).</p>
<p>Practic: la 80 kg, 1,2 g pe kg înseamnă 96 g de proteine pe zi (calcul aproximativ). Dacă mesele nu ajung, o porție de <a href="/products/prime-whey-2000g">Prime Whey</a> aduce în jur de 24 g. Calculul complet este în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>, iar celelalte pudre sunt în colecția <a href="/collections/pudra-proteica">Pudre proteice</a>.</p>

<h2 id="vitamina-d">Vitamina D: de ce se discută mai des după 50 de ani</h2>
<p>Vitamina D se discută mai des după 50 de ani pentru că pielea o produce mai greu. Un studiu pe probe de piele a găsit că, la aceeași expunere la ultraviolete, pielea unor persoane de 77 și 82 de ani a produs de peste două ori mai puțină previtamină D3 decât pielea unor tineri de 8 și 18 ani (${pubmed('2997282', 'MacLaughlin și Holick, 1985')}). Este un studiu mic, de laborator.</p>
<p>Ghidul Societății de Endocrinologie recomandă măsurarea 25(OH)D la persoanele cu risc de deficit, nu la toată lumea (${pubmed('21646368', 'Holick și colab., 2011')}). Întâi analiza, apoi doza.</p>
<p>Mențiunile autorizate (${REG}): vitamina D contribuie la menținerea funcției normale a sistemului muscular, la menținerea sănătății sistemului osos și la absorbția/utilizarea normală a calciului și fosforului. <a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a> are 100 µg (4000 UI) de D3 și 100 µg de K2 (MK-7) pe capsulă. Doza de pe etichetă este o capsulă o dată la 2 zile, la o masă cu grăsimi; nu o combini cu alt supliment cu vitamina D fără avizul medicului. Vezi și <a href="/blogs/news/cata-vitamina-d-zi-doze-analize-greseli">câtă vitamina D se ia pe zi</a>.</p>

<h2 id="calciu">Calciul: din farfurie, apoi din etichetă</h2>
<p>Calciul îl iei întâi din mâncare: lactate, pește cu oase moi, legume verzi.</p>
<p>În gama noastră nu există un supliment doar cu calciu. Singurul produs cu calciu este <a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a>: un plic pe zi are 320 mg de calciu (40% din valoarea nutrițională de referință) și 5 µg de vitamina D3. Plicul are deja vitamina D, deci nu îl combini cu D3 + K2 fără avizul medicului.</p>

<h2 id="creatina">Creatina: mențiunea pentru adulții de peste 55 de ani</h2>
<p>Creatina este singurul supliment sportiv cu o mențiune de sănătate scrisă anume pentru adulții de peste 55 de ani. Textul oficial din ${REG672} este: „Consumul zilnic de creatină poate potența efectul antrenamentului de rezistență asupra forței musculare la adulții cu vârste de peste 55 de ani.”</p>
<p>Condițiile fac parte din mențiune. Efectul se obține la 3 g de creatină pe zi, împreună cu un antrenament de rezistență făcut de cel puțin trei ori pe săptămână, mai multe săptămâni, la cel puțin 65–75% din sarcina maximă pentru o repetiție. Fără antrenament, mențiunea nu se aplică.</p>
<p>Ce arată studiile: o meta-analiză cu 22 de studii și 721 de participanți, cu vârste medii de 57–70 de ani, a găsit cu 1,37 kg mai multă masă slabă la cei care au luat creatină pe lângă antrenamentul de rezistență, față de placebo, și creșteri mai mari de forță la împins și la presa pentru picioare (${pubmed('29138605', 'Chilibeck și colab., 2017')}). Limite: autorii notează că rezultatele diferă de la un studiu la altul, iar duratele merg de la 7 la 52 de săptămâni.</p>
<p><a href="/products/creatina-creapure">Creatina Creapure®</a> are un singur ingredient, creatină monohidrată, și o porție de 5 g; doza zilnică de pe etichetă este 3–5 g. Mai multe în <a href="/blogs/news/creatina-dupa-40-de-ani">creatina după 40 de ani</a>.</p>

<h2 id="medic">Când întrebi medicul înainte</h2>
<p>Întrebi medicul înainte de orice supliment dacă iei un tratament sau ai o afecțiune. Câteva situații cer atenție:</p>
<ul>
  <li><strong>Anticoagulante și vitamina K2.</strong> Eticheta produsului nostru cere discuția cu medicul. Un studiu arată că preparatele cu cel puțin 50 µg de MK-7 pe zi pot interfera cu anticoagulantele orale (${pubmed('17158229', 'Schurgers și colab., 2007')}).</li>
  <li><strong>Boli de rinichi.</strong> Proteinele și creatina se discută cu nefrologul. La persoane sănătoase, studiile nu au găsit modificări ale funcției renale; celor cu boli sau risc renal nu li se recomandă doze mari (${pubmed('21399917', 'Kim și colab., 2011')}).</li>
  <li><strong>Alergii.</strong> Prime Whey conține lapte; Vitamina D3 + K2 conține soia (natto).</li>
</ul>

${productBox(D3, 'Vitamina D3 100 µg (4000 UI) și K2 MK-7 100 µg pe capsulă. O capsulă o dată la 2 zile; cu tratament anticoagulant, întrebi medicul.', 'Vezi Vitamina D3 + K2')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente să iau după 50 de ani?</h3>
<p>Pentru cine merge la sală: o proteină din zer, dacă mâncarea nu acoperă necesarul, vitamina D, de preferat după o analiză, și creatina monohidrată, 3 g pe zi. Restul se decide cu medicul.</p>
<h3>Câtă proteină îți trebuie după 50 de ani?</h3>
<p>Reperele experților pentru persoanele în vârstă sunt de cel puțin 1,0–1,2 g pe kg corp pe zi și cel puțin 1,2 g pe kg dacă ești activ (${pubmed('23867520', 'Bauer și colab., 2013')}). Cu o boală de rinichi, cantitatea o stabilește medicul.</p>
<h3>Se poate lua creatină după 50 de ani?</h3>
<p>Da, la 3–5 g pe zi, conform etichetei. Dacă ai o afecțiune sau iei un tratament, eticheta cere să consulți medicul înainte.</p>
<h3>Trebuie să iau calciu după 50 de ani?</h3>
<p>Nu automat. Calciul vine întâi din alimentație, iar suplimentarea se decide cu medicul. Noi nu avem un produs doar cu calciu.</p>
`;

const SOURCES = sources([
  src('Bauer J și colab. Evidence-based recommendations for optimal dietary protein intake in older people: a position paper from the PROT-AGE Study Group. J Am Med Dir Assoc. 2013;14(8):542-59.', '23867520', '10.1016/j.jamda.2013.05.021'),
  src('Deutz NE și colab. Protein intake and exercise for optimal muscle function with aging: recommendations from the ESPEN Expert Group. Clin Nutr. 2014;33(6):929-36.', '24814383', '10.1016/j.clnu.2014.04.007'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  src('Chilibeck PD și colab. Effect of creatine supplementation during resistance training on lean tissue mass and muscular strength in older adults: a meta-analysis. Open Access J Sports Med. 2017;8:213-226.', '29138605', '10.2147/OAJSM.S123529'),
  src('MacLaughlin J, Holick MF. Aging decreases the capacity of human skin to produce vitamin D3. J Clin Invest. 1985;76(4):1536-8.', '2997282', '10.1172/JCI112134'),
  SRC_REG432,
  'Regulamentul (UE) 2017/672 al Comisiei – autorizarea mențiunii de sănătate privind creatina pentru adulții de peste 55 de ani. <a href="https://eur-lex.europa.eu/eli/reg/2017/672/oj" rel="noopener">EUR-Lex</a>',
]);

const RELATED = related([
  { handle: 'creatina-dupa-40-de-ani', title: 'Creatina după 40 de ani: forța, doza și ce spune UE', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-de-ce-nu-vezi-rezultate-creatina-peste-40-ani-2026-1780293693473.png?v=1792128470', summary: 'Ce spune mențiunea autorizată a creatinei și cum se ia, conform etichetei.' },
  { handle: 'cata-vitamina-d-zi-doze-analize-greseli', title: 'Câtă vitamina D se ia pe zi: doza recomandată și analize', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-vitamina-d-zi-doze-analize-greseli.jpg?v=1794571440', summary: 'Unitatea (µg sau UI), cât de des iei capsula și ce analize ceri.' },
]);

const META = {
  handle: 'suplimente-dupa-50-de-ani',
  title: 'Suplimente după 50 de ani: ce are sens dacă mergi la sală',
  seoTitle: 'Suplimente după 50 de ani: ce are sens la sală',
  seoDesc: 'Suplimente după 50 de ani: proteine pentru masa musculară, vitamina D, calciu și creatină, cu mențiunile autorizate în UE și când întrebi medicul.',
  summary: 'După 50 de ani, suplimentele care au sens pentru cine merge la sală sunt puține: proteina din zer, dacă mâncarea nu acoperă necesarul, vitamina D, de preferat după o analiză, și creatina monohidrată, 3 g pe zi, alături de antrenamentul de forță. Calciul vine întâi din alimentație, iar cine ia un tratament întreabă medicul înainte.',
  keyword: 'suplimente după 50 de ani',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-dupa-50-de-ani'],
  imageAlt: '',
  intrebariRadar: ['suplimente după 50 ani'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['osteoporoz', 'sarcopeni', 'menopauz', 'îmbătrân', 'longevit', 'fractur', 'cel mai bun'], ['tiner', 'osteoporoz', 'îmbătrân']);
