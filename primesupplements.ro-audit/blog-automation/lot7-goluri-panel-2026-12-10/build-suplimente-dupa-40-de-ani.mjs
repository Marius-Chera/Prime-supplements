// Lotul 7 (10.12.2026), extindere, nr. 46: articol NOU. Căutări Google: „suplimente necesare după 40 de ani”, „suplimente alimentare după 40 ani”.
// Handle verificat azi în Admin API: nu există. Unghi: intervalul 40–50 de ani, pentru cine se antrenează; ordinea în care au sens cinci
//   suplimente și ce mențiune autorizată are fiecare. Articolul 47 (după 50 de ani) îl scrie alt agent: aici nu intrăm în 50+ și nu legăm spre el
//   (nepublicat). Fără promisiuni legate de vârstă.
// Anti-dublură (citite azi): creatina-dupa-40-de-ani (doar creatina: mențiune, Creapure®, doză) – aici e doar un paragraf + link;
//   proteine-dupa-30-de-ani (izolat sau gainer), cata-proteina-trebuie-zi-calcul-greutate-obiectiv, epa-dha-explicate-cat-omega-3-trebuie-zi,
//   cata-vitamina-d-zi-doze-analize-greseli, magneziu-sportivi-cat-iei-eticheta: doar legate. „aminoacizi-recuperare-pe-varste” e nepublicat.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   prime-whey-2000g: 66 de porții de 30 g, aprox. 24 g proteine pe porție (24,4 g la Bourbon Vanilla), 1–4 porții pe zi; nu se recomandă copiilor
//     și femeilor în perioada de sarcină sau alăptare; alergen lapte.
//   creatina-creapure: un singur ingredient, porție 5 g, doza zilnică 3–5 g; nu sub 18 ani, sarcină, alăptare; afecțiuni sau tratament → medic.
//   vitamina-d3-k2: 100 µg (4000 UI) D3 + 100 µg K2 MK-7 pe capsulă, o capsulă o dată la 2 zile; soia; anticoagulante → medic.
//   omega-3: 180 mg EPA + 120 mg DHA (300 mg) pe capsulă, 80 de capsule; pagina produsului NU spune câte capsule pe zi („doza zilnică de pe etichetă”).
//   magneziu-bisglicinat-80-caps: 300 mg magneziu bisglicinat (21,52% VNR pe capsulă) + 100 mg magneziu malat, 3 capsule pe zi (aprox. 64,5% VNR).
// Mențiuni (Reg. 432/2012, text RO citit azi de pe publications.europa.eu, CELEX 32012R0432): proteinele (creșterea / menținerea masei musculare),
//   creatina (3 g/zi, adulți cu exerciții de mare intensitate), vitamina D (funcția normală a sistemului muscular, sistemul osos), vitamina K
//   (sistemul osos), EPA și DHA (funcția normală a inimii, 250 mg/zi), magneziul (sistemul muscular; reducerea oboselii și extenuării).
//   Mențiunea pentru creatină la adulții de peste 55 de ani NU e în textul de bază citit azi și nu ține de intervalul 40–50: nefolosită.
// Studii: recitite azi (esummary + rezumat): 22934016 (Mitchell 2012), 28698222 (Morton 2018), 33557850 (Antonio 2021), 21646368 (Holick 2011),
//   33266318 (Thielecke 2020), 17172008 (Nielsen 2006); din biblioteca verificată SURSE-PUBMED.md: 28642676 (Jäger 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  'Niciun supliment nu este „necesar” doar pentru că ai trecut de 40 de ani; alegi după ce lipsește din mâncare și după cum te antrenezi.',
  'Ordinea obișnuită: proteine, creatină, vitamina D3 cu K2 în sezonul rece, omega-3 dacă mănânci rar pește, magneziu.',
  'Fiecare are o mențiune de sănătate autorizată în UE, legată de nutrient și valabilă doar la doza de pe etichetă.',
  'Dacă urmezi un tratament sau ai o afecțiune, întrebi medicul înainte de orice supliment.',
]);

const BODY = `<p><strong>După 40 de ani au sens puține suplimente, alese după ce lipsește din farfurie: proteina din zer, dacă nu ajungi la necesarul de proteine din mâncare, creatina monohidrată, 3–5 g pe zi, dacă faci antrenament de forță, vitamina D3 cu K2 în sezonul rece, omega-3 dacă mănânci rar pește și magneziu. Analizele și tratamentele le discuți cu medicul.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Ghidul privește adulții între 40 și 50 de ani care se antrenează.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-se-schimba">Ce se schimbă între 40 și 50 de ani</a></li>
  <li><a href="#ordine">Suplimente după 40 de ani: ordinea și mențiunile autorizate</a></li>
  <li><a href="#proteine">Proteinele: prima verificare</a></li>
  <li><a href="#creatina">Creatina: pentru cine face antrenament de forță</a></li>
  <li><a href="#vitamina-d-omega">Vitamina D3 cu K2 și omega-3</a></li>
  <li><a href="#magneziu">Magneziul</a></li>
  <li><a href="#medic">Ce discuți cu medicul</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-se-schimba">Ce se schimbă între 40 și 50 de ani</h2>
<p>Între 40 și 50 de ani, masa și forța musculară scad lent dacă nu le folosești. Asta nu cere un supliment anume; cere antrenament de forță și destule proteine.</p>
<p>O analiză cantitativă a studiilor care au comparat adulți tineri cu persoane de peste 65 de ani a calculat o pierdere mediană de masă musculară de 0,47% pe an la bărbați și 0,37% pe an la femei, forța scăzând mai repede decât masa (${pubmed('22934016', 'Mitchell și colab., 2012')}). Limita: cifrele sunt medii pe decenii, nu măsurători făcute anume între 40 și 50 de ani.</p>

<h2 id="ordine">Suplimente după 40 de ani: ordinea și mențiunile autorizate</h2>
<p>Ordinea suplimentelor după 40 de ani pornește de la ce lipsește cel mai des din mâncare. Mențiunile din tabel sunt cele din ${REG}, în formularea oficială.</p>
${table(['Supliment', 'Când are sens', 'Mențiunea autorizată în UE', 'Pe eticheta noastră'], [
  ['Proteină din zer', 'nu ajungi la proteine din mâncare', '„Proteinele contribuie la menținerea masei musculare.”', 'Prime Whey: aproximativ 24 g proteine la 30 g; 1–4 porții pe zi'],
  ['Creatină monohidrată', 'faci antrenament de forță sau eforturi scurte, intense', '„Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate.” (la 3 g pe zi)', 'Creatină Creapure®: 3–5 g pe zi'],
  ['Vitamina D3 + K2', 'sezonul rece, puțin soare; doza se stabilește cu medicul', '„Vitamina D contribuie la menținerea funcției normale a sistemului muscular.”', '100 µg (4000 UI) D3 și 100 µg K2 pe capsulă; o capsulă o dată la 2 zile'],
  ['Omega-3', 'mănânci rar pește gras', '„EPA și DHA contribuie la funcția normală a inimii.” (la 250 mg pe zi)', '300 mg EPA și DHA pe capsulă'],
  ['Magneziu', 'aport mic din mâncare, transpirație multă', '„Magneziul contribuie la funcționarea normală a sistemului muscular.”', 'Magneziu bisglicinat: 3 capsule pe zi'],
])}

<h2 id="proteine">Proteinele: prima verificare</h2>
<p>Prima verificare după 40 de ani este câte grame de proteine mănânci pe zi. Două mențiuni autorizate spun de ce: „Proteinele contribuie la menținerea masei musculare” și „Proteinele contribuie la menținerea sănătății sistemului osos”.</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă recomandă 1,4–2,0 g de proteine pe kilogram pe zi celor care se antrenează, în porții de 20–40 g (${pubmed('28642676', 'Jäger și colab., 2017')}). O meta-analiză a 49 de studii, cu 1.863 de participanți, a găsit că suplimentarea cu proteine a adăugat câștiguri mici de forță și masă slabă la antrenamentul cu greutăți, fără beneficiu suplimentar peste aproximativ 1,6 g/kg pe zi, și că efectul a fost mai mic la vârste mai mari (${pubmed('28698222', 'Morton și colab., 2018')}).</p>
<p>La 80 kg, 1,6 g/kg înseamnă 128 g de proteine pe zi (calcul). Dacă din mese strângi 100 g, o porție de <a href="/products/prime-whey-2000g">Prime Whey</a> acoperă diferența: aproximativ 24 g de proteine la 30 g de pudră, conform etichetei. Calculul complet: <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>

${productBox(WHEY, 'Proteină din zer: aproximativ 24 g de proteine la porția de 30 g (24,4 g la Bourbon Vanilla). Tub de 2 kg, 66 de porții, șapte arome. Conține lapte.', 'Vezi Prime Whey')}

<h2 id="creatina">Creatina: pentru cine face antrenament de forță</h2>
<p>Creatina are sens după 40 de ani dacă faci antrenament de forță sau alte eforturi scurte și intense, pentru că exact la ele se referă mențiunea autorizată. Efectul benefic se obține la un consum zilnic de 3 g de creatină.</p>
<p>O recenzie a celor mai frecvente întrebări despre creatină notează că dozele recomandate, de 3–5 g pe zi, sunt relativ bine tolerate și că faza de încărcare nu este obligatorie (${pubmed('33557850', 'Antonio și colab., 2021')}). <a href="/products/creatina-creapure">Creatina Creapure® monohidrată</a> are un singur ingredient și porția de 5 g.</p>
<p>Eticheta cere să consulți medicul înainte dacă ai o afecțiune sau urmezi un tratament. Am scris separat despre <a href="/blogs/news/creatina-dupa-40-de-ani">creatina după 40 de ani</a>.</p>

<h2 id="vitamina-d-omega">Vitamina D3 cu K2 și omega-3</h2>
<p>Vitamina D și omega-3 sunt nutrienții pe care mâncarea obișnuită îi aduce cel mai greu.</p>
<ul>
  <li><strong>Vitamina D3 + K2.</strong> Ghidul Endocrine Society notează că deficitul de vitamina D este foarte frecvent la toate vârstele și recomandă analiza 25(OH)D la persoanele cu risc (${pubmed('21646368', 'Holick și colab., 2011')}). <a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a> are 100 µg (4000 UI) de D3 pe capsulă, la o capsulă o dată la 2 zile; doza potrivită ție o stabilește medicul, după analize. Mai mult: <a href="/blogs/news/cata-vitamina-d-zi-doze-analize-greseli">câtă vitamina D se ia pe zi</a>.</li>
  <li><strong>Omega-3.</strong> Mențiunea pentru inimă cere 250 mg de EPA și DHA pe zi; o capsulă de <a href="/products/omega-3">Omega-3 din ulei de pește</a> are 300 mg. Pentru performanța sportivă, o recenzie a găsit studii puține și diferite între ele, care nu permit recomandări ferme (${pubmed('33266318', 'Thielecke și Blannin, 2020')}). Vezi și <a href="/blogs/news/epa-dha-explicate-cat-omega-3-trebuie-zi">EPA și DHA pe zi</a>.</li>
</ul>

<h2 id="magneziu">Magneziul</h2>
<p>Magneziul are rost când aportul din mâncare este mic sau transpiri mult; nu este un supliment „de vârstă”. O recenzie notează că efortul intens poate crește necesarul cu 10–20% și că suplimentarea nu a îmbunătățit performanța la persoanele active cu aport adecvat (${pubmed('17172008', 'Nielsen și Lukaski, 2006')}).</p>
<p>La <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat 300 mg</a>, doza de pe etichetă este de 3 capsule pe zi, adică aproximativ 64,5% din valoarea de referință. La această doză se aplică și mențiunea „Magneziul contribuie la reducerea oboselii și extenuării”.</p>

<h2 id="medic">Ce discuți cu medicul</h2>
<p>După 40 de ani, discuția cu medicul de familie vine înaintea listei de suplimente dacă iei un tratament sau ai o afecțiune cunoscută.</p>
<ul>
  <li><strong>Tratamente:</strong> anticoagulantele și vitamina K2; tratamentele pentru tensiune și pre-workout-urile cu cafeină.</li>
  <li><strong>Analize:</strong> medicul decide ce are sens pentru tine, de exemplu 25(OH)D pentru vitamina D.</li>
  <li><strong>Oboseală sau dureri care nu trec:</strong> sunt motive de consult, nu de supliment.</li>
</ul>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(CREA, 'Creatină monohidrată Creapure®, un singur ingredient, fără arome sau îndulcitori. Porție de 5 g; doza zilnică de pe etichetă: 3–5 g. Tub de 300 g sau 500 g.', 'Vezi Creatina Creapure®')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente sunt necesare după 40 de ani?</h3>
<p>Niciunul nu este necesar doar din cauza vârstei. Au sens cele care acoperă o lipsă: proteine, dacă nu ajungi la necesar din mâncare, vitamina D în sezonul rece, omega-3 dacă mănânci rar pește, plus creatină dacă faci antrenament de forță.</p>
<h3>Ce suplimente alimentare poți lua după 40 de ani?</h3>
<p>Un adult sănătos poate lua proteină din zer, creatină monohidrată, vitamina D3 cu K2, omega-3 și magneziu, fiecare în doza de pe etichetă. Dacă urmezi un tratament sau ai o afecțiune, întrebi medicul înainte.</p>
<h3>Se poate lua creatină după 40 de ani?</h3>
<p>Da. Mențiunea autorizată se referă la adulții care fac exerciții fizice de mare intensitate, fără limită de vârstă, la un consum zilnic de 3 g.</p>
<h3>Câtă proteină îți trebuie după 40 de ani dacă mergi la sală?</h3>
<p>Reperul din poziția ISSN este 1,4–2,0 g pe kilogram pe zi, împărțit în porții de 20–40 g (${pubmed('28642676', 'Jäger și colab., 2017')}). Pudra acoperă doar diferența față de ce mănânci.</p>

<p>Restul produselor pentru antrenament sunt în colecția <a href="/collections/suplimente-sala">suplimente pentru sală</a>.</p>`;

const SOURCES = sources([
  src('Mitchell WK și colab. Sarcopenia, dynapenia, and the impact of advancing age on human skeletal muscle size and strength; a quantitative review. Front Physiol. 2012;3:260.', '22934016', '10.3389/fphys.2012.00260'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  src('Antonio J și colab. Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show? J Int Soc Sports Nutr. 2021;18(1):13.', '33557850', '10.1186/s12970-021-00412-w'),
  src('Holick MF și colab. Evaluation, treatment, and prevention of vitamin D deficiency: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2011;96(7):1911-30.', '21646368', '10.1210/jc.2011-0385'),
  src('Thielecke F, Blannin A. Omega-3 Fatty Acids for Sport Performance – Are They Equally Beneficial for Athletes and Amateurs? A Narrative Review. Nutrients. 2020;12(12):3712.', '33266318', '10.3390/nu12123712'),
  'Nielsen FH, Lukaski HC. Update on the relationship between magnesium and exercise. Magnes Res. 2006;19(3):180-9. <a href="https://pubmed.ncbi.nlm.nih.gov/17172008/" rel="noopener">PubMed 17172008</a>',
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'creatina-dupa-40-de-ani', title: 'Creatina după 40 de ani: forța, doza și ce spune UE', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-de-ce-nu-vezi-rezultate-creatina-peste-40-ani-2026-1780293693473.png?v=1792128470', summary: 'Ce este creatina, ce spune mențiunea ei autorizată și cum se ia, conform etichetei.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta, împarți pe 3–5 mese, iar pudra acoperă doar diferența.' },
]);

const META = {
  handle: 'suplimente-dupa-40-de-ani',
  title: 'Suplimente după 40 de ani: ce are sens și în ce ordine',
  seoTitle: 'Suplimente după 40 de ani: ce are sens și în ce ordine',
  seoDesc: 'Suplimente după 40 de ani pentru cine se antrenează: proteine, creatină, vitamina D3 cu K2, omega-3 și magneziu. Mențiuni autorizate și doze de pe etichetă.',
  summary: 'După 40 de ani niciun supliment nu este necesar doar din cauza vârstei. Au sens, în ordine, proteina din zer dacă nu ajungi la necesar din mâncare, creatina monohidrată (3–5 g pe zi) la antrenamentul de forță, vitamina D3 cu K2 în sezonul rece, omega-3 dacă mănânci rar pește și magneziul; tratamentele și analizele se discută cu medicul.',
  keyword: 'suplimente după 40 de ani',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-dupa-40-de-ani'],
  imageAlt: '',
  intrebariRadar: [
    'suplimente necesare după 40 de ani',
    'suplimente alimentare după 40 ani',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'îmbătrân', 'tinere', 'menopauz', 'andropauz', 'testosteron', 'după 50', 'peste 50', 'longevit', 'osteoporoz'], ['cel mai bun', 'tinere', 'îmbătrân']);
