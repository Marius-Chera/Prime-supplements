// Lotul 6 (8.12.2026), articol NOU pentru panelul Radarului AI, tema D2: cele-mai-vandute-suplimente-sportive.
// Întrebare Radar: „Care sunt cele mai vândute suplimente sportive în România?”. Temă aprobată de proprietar pe 8.12.2026.
// Anti-canibalizare: handle-ul nu există (Admin API, 8.12.2026). Nu repetă ghidurile pe categorii; doar trimite spre ele.
// Unghi: NU avem date de piață pentru România. Articolul arată doar ORDINEA din magazinul propriu, fără nicio cifră de vânzări.
// De unde vine ordinea (doar citire, 8.12.2026; cifrele NU se scriu nicăieri):
//   1) pe produse: colecția `cele-mai-vandute` (sortOrder BEST_SELLING în Admin; aceeași ordine pe pagina publică), doar produse ACTIVE;
//   2) pe categorii: tipul de produs din Shopify, bucăți vândute în ultimele 12 luni (ShopifyQL), doar ordinea.
//   Lăsate afară: hainele și accesoriile, pachetele din Reduceri, băuturile instant la plic (aliment, nu supliment sportiv),
//   produsele DRAFT (Liver Protect 500 ml era în listă, dar nu e activ).
// Fapte de produs (Admin API, metafield-urile custom.detalii_produs / ingrediente / beneficii_cheie, 8.12.2026, toate ACTIVE):
//   prime-whey-2000g: 66 de porții de 30 g; 24,4 g proteine la Bourbon Vanilla; 1–4 porții/zi.
//   prime-whey-1000g: 33 de porții de 30 g; 24,4 g proteine la Blueberry Vanilla.
//   creatina-creapure: un ingredient; 3–5 g/zi; 300 g (60 porții de 5 g) / 500 g (100 porții).
//   pure-isolate-2000g: 74 de porții de 27 g; 23,5 g proteine per porție.
//   eaa-aminoacizi-esentiali: 83 de porții de ~6 g; 5350 mg aminoacizi esențiali (8); 1–3 porții/zi.
//   cluster-bomb-1000g: 33 de porții de 30 g; 19,9 g carbohidrați, 2400 mg EAA, 2400 mg creatină monohidrată, 2400 mg L-citrulină.
//   baton-proteic-capsuni: 55 g; 20 g proteine, 209 kcal; aliment.
//   magneziu-bisglicinat-80-caps: 3 capsule/zi; 300 mg magneziu bisglicinat + 100 mg magneziu malat per capsulă (mase de compus).
//   recovery-glutamin: 4000 mg L-glutamină Kyowa® per porție; o porție/zi.
//   omega-3: 180 mg EPA + 120 mg DHA + 3 mg vitamina E per capsulă; 80 de capsule.
//   vitamina-d3-k2: 100 µg (4000 UI) D3 + 100 µg K2 per capsulă; o capsulă la 2 zile.
//   vitamin-c-1000-80-caps: 1000 mg per capsulă; o capsulă/zi.
//   crema-de-orez-tort-de-ciocolata: 22 de porții de 45 g; 155,8 kcal, 32,6 g glucide, 4,2 g proteine; aliment.
//   daily-vitamin-formula: 30 de plicuri; un plic/zi (5 tablete + 1 capsulă); 12 vitamine și 8 minerale.
// Mențiuni (Reg. 432/2012), exact ca pe paginile produselor.
// Studii din biblioteca verificată ../SURSE-PUBMED.md (fără PMID-uri noi azi): 28698222 (Morton 2018), 28642676 (Jäger 2017), 28615996 (Kreider 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const RICE = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };
const P = (h, t) => `<a href="/products/${h}">${t}</a>`;
const B = (h, t) => `<a href="/blogs/news/${h}">${t}</a>`;
const C = (h, t) => `<a href="/collections/${h}">${t}</a>`;

const SHORT = shortBox([
  'Nu avem date de piață pentru toată România, așa că nu dăm un clasament național.',
  'La clienții Prime Supplements, primele locuri pe produse sunt Prime Whey de 2 kg, Prime Whey de 1 kg și Creatina Creapure®.',
  'Pe categorii, ordinea începe cu proteinele din zer, crema de orez și ovăz, apoi pre-workout și intra-workout.',
  'Popular nu înseamnă potrivit pentru tine: alegi după obiectiv și după etichetă.',
]);

const BODY = `<p><strong>Nu avem date de piață pentru toată România, deci nu putem spune care sunt cele mai vândute suplimente sportive din țară. Putem arăta ce cumpără cel mai des clienții Prime Supplements: proteină din zer, cremă de orez, creatină monohidrată, aminoacizi esențiali, magneziu și vitamine. Mai jos este ordinea din magazinul nostru, fără cifre.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Topul de mai jos este al magazinului nostru, nu al pieței; cifrele de pe etichete le poți verifica pe pagina fiecărui produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#top-produse">Cele mai vândute suplimente sportive la Prime Supplements</a></li>
  <li><a href="#top-categorii">Ordinea pe categorii</a></li>
  <li><a href="#proteina-crema-de-orez">Proteina din zer și crema de orez</a></li>
  <li><a href="#creatina-aminoacizi">Creatina, aminoacizii și intra-workout</a></li>
  <li><a href="#vitamine-minerale">Magneziu, Omega-3 și vitamine</a></li>
  <li><a href="#cum-citesti">Cum citești un top de vânzări</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="top-produse">Cele mai vândute suplimente sportive la Prime Supplements</h2>
<p>Cele mai cumpărate produse din magazinul nostru sunt, în ordine, Prime Whey de 2 kg, Prime Whey de 1 kg și Creatina Creapure®. Lista de mai jos urmează ordinea din colecția ${C('cele-mai-vandute', 'Cele mai vândute')}, citită pe 8 decembrie 2026; magazinul o sortează singur și ea se poate schimba.</p>
${table(['Loc', 'Produs', 'Ce scrie pe etichetă'], [
  ['1', P('prime-whey-2000g', 'Prime Whey, 2 kg'), '66 de porții de 30 g; 24,4 g de proteine pe porție (Bourbon Vanilla)'],
  ['2', P('prime-whey-1000g', 'Prime Whey, 1 kg'), '33 de porții de 30 g; 24,4 g de proteine pe porție (Blueberry Vanilla)'],
  ['3', P('creatina-creapure', 'Creatină Creapure® monohidrată'), '3–5 g pe zi; 60 sau 100 de porții de 5 g'],
  ['4', P('pure-isolate-2000g', 'Pure Isolate, 2 kg'), '74 de porții de 27 g; 23,5 g de proteine pe porție'],
  ['5', P('eaa-aminoacizi-esentiali', 'Aminoacizi esențiali EAA, 500 g'), '83 de porții; 5350 mg de aminoacizi esențiali pe porție'],
  ['6', P('cluster-bomb-1000g', 'Cluster Bomb, 1 kg'), '33 de porții de 30 g; 19,9 g de carbohidrați pe porție'],
  ['7', P('baton-proteic-capsuni', 'Baton proteic căpșuni'), 'baton de 55 g; 20 g de proteine, 209 kcal'],
  ['8', P('magneziu-bisglicinat-80-caps', 'Magneziu bisglicinat, 80 de capsule'), '3 capsule pe zi'],
  ['9', P('recovery-glutamin', 'Recovery Glutamin Kyowa®, 500 g'), '4000 mg de L-glutamină pe porție; o porție pe zi'],
  ['10', P('omega-3', 'Omega-3, 80 de capsule'), '180 mg EPA și 120 mg DHA pe capsulă'],
])}
<p>Imediat după vin ${P('vitamina-d3-k2', 'Vitamina D3 + K2')}, ${P('vitamin-c-1000-80-caps', 'Vitamina C 1000 mg')}, ${P('crema-de-orez-tort-de-ciocolata', 'crema de orez cu aromă de tort de ciocolată')} și ${P('daily-vitamin-formula', 'Daily Vitamin Formula')}. Am lăsat afară hainele și accesoriile, pachetele și băuturile instant la plic, care nu sunt suplimente sportive.</p>

${productBox(WHEY, 'Primul loc în colecția „Cele mai vândute”. Concentrat proteic din zer: 24,4 g de proteine la porția de 30 g (Bourbon Vanilla), 66 de porții în tub. Conține lapte.', 'Vezi Prime Whey')}

<h2 id="top-categorii">Ordinea pe categorii</h2>
<p>Pe categorii, clienții noștri cumpără cel mai des proteine din zer, apoi cremă de orez și ovăz. Aici am numărat bucățile din ultimele 12 luni, pe tipul de produs din magazin, și am păstrat doar ordinea.</p>
${table(['Loc', 'Categoria', 'Cel mai cumpărat produs din categorie', 'Ghidul nostru'], [
  ['1', C('pudra-proteica', 'Proteine din zer'), 'Prime Whey, 2 kg', B('citesti-eticheta-unei-proteine-whey-verifici', 'cum citești eticheta unei proteine whey')],
  ['2', C('crema-de-orez', 'Cremă de orez') + ' și ovăz', 'Prime Creamy Rice, tort de ciocolată', B('cum-alegi-crema-de-orez', 'cum alegi crema de orez')],
  ['3', C('suplimente-pre-workout', 'Pre-workout') + ' și intra-workout', 'Cluster Bomb', B('cluster-insulin-bomb-zilele-cardio-forta', 'cum folosești Cluster Bomb')],
  ['4', 'Suplimente din plante', 'Citrus Bergamot', '–'],
  ['5', 'Minerale', 'Magneziu bisglicinat', B('magneziu-sportivi-cat-iei-eticheta', 'magneziul la sportivi')],
  ['6', C('batoane-proteice', 'Batoane proteice'), 'Baton proteic căpșuni', B('baton-proteic-ciocolata-comparatie-nutritionala', 'baton proteic sau ciocolată')],
  ['7', C('aminoacizi', 'Aminoacizi'), 'EAA, 500 g', B('aminoacizi-esentiali-ce-sunt', 'ce sunt aminoacizii esențiali')],
  ['8', 'Vitamine', 'Vitamina D3 + K2', B('multivitamine-plicuri-alegi-formula-zilnica', 'cum alegi o formulă zilnică')],
  ['9', C('creatina', 'Creatină'), 'Creatină Creapure®', B('creatina-creapure-ghid', 'ghidul creatinei Creapure®')],
])}
<p>Cele două liste nu se suprapun perfect. Crema de orez are mai multe arome, fiecare cu pagina ei, așa că pe produse apare mai jos decât pe categorii. La creatină e invers; explicația e la întrebări.</p>

<h2 id="proteina-crema-de-orez">Proteina din zer și crema de orez</h2>
<p>Proteina din zer este cumpărată cel mai des pentru că acoperă simplu diferența dintre ce mănânci și necesarul tău de proteine. Poziția aceleiași societăți (ISSN) indică 1,4–2,0 g de proteine pe kg corp pe zi pentru cei care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
<p>Efectul suplimentului este mic: o meta-analiză a 49 de studii, cu 1.863 de participanți, a găsit câștiguri mici de forță și de masă slabă peste antrenament, fără beneficiu în plus peste aproximativ 1,62 g/kg pe zi (${pubmed('28698222', 'Morton și colab., 2018')}). Din ${REG}: „Proteinele contribuie la creșterea masei musculare”.</p>
<p>Crema de orez este un aliment, nu un supliment: făină de orez pregelatinizată, care se prepară fără fierbere. O porție de 45 g cu aromă de tort de ciocolată are 155,8 kcal, 32,6 g de glucide și 4,2 g de proteine; tubul de 1 kg are 22 de porții.</p>

<h2 id="creatina-aminoacizi">Creatina, aminoacizii și intra-workout</h2>
<p>Creatina monohidrată este al treilea produs din top și are o mențiune de sănătate autorizată în UE. Textul oficial: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”; efectul benefic se obține la un consum zilnic de 3 g (${REG}).</p>
<p>Pe eticheta ${P('creatina-creapure', 'Creatinei Creapure®')}: un singur ingredient, 3–5 g pe zi, cu suficiente lichide; nu se recomandă sub 18 ani, în sarcină și în perioada de alăptare. Poziția Societății Internaționale de Nutriție Sportivă o descrie ca fiind bine tolerată la persoanele sănătoase (${pubmed('28615996', 'Kreider și colab., 2017')}).</p>
<ul>
  <li><strong>EAA:</strong> 8 aminoacizi esențiali, 5350 mg la porția de aproximativ 6 g, 1–3 porții pe zi. Aminoacizii liberi nu au o mențiune de sănătate autorizată în UE.</li>
  <li><strong>Cluster Bomb:</strong> se bea în timpul antrenamentului; o porție de 30 g are 19,9 g de carbohidrați, 2400 mg de aminoacizi esențiali, 2400 mg de creatină monohidrată și 2400 mg de L-citrulină. Dacă iei și creatină separat, adună cantitățile.</li>
  <li><strong>Recovery Glutamin:</strong> 4000 mg de L-glutamină pe porție, o porție pe zi. Nici glutamina nu are o mențiune autorizată.</li>
</ul>

<h2 id="vitamine-minerale">Magneziu, Omega-3 și vitamine</h2>
<p>Dintre produsele pentru sănătate, cel mai des ajunge în coș magneziul bisglicinat, urmat de Omega-3 și de vitaminele D3 + K2 și C. Toate sunt în colecția ${C('vitamine-si-minerale', 'Vitamine și minerale')}. Mențiunile autorizate, la doza de pe etichetă:</p>
<ul>
  <li><strong>Magneziu bisglicinat</strong> (3 capsule pe zi): „Magneziul contribuie la funcționarea normală a sistemului muscular”.</li>
  <li><strong>Omega-3</strong> (180 mg EPA și 120 mg DHA pe capsulă): „EPA și DHA contribuie la funcția normală a inimii”, la un consum zilnic de 250 mg de EPA și DHA. Vezi și ${B('omega-3-sportivi-epa-dha-doza', 'Omega-3 pentru sportivi')}.</li>
  <li><strong>Vitamina D3 + K2</strong> (o capsulă la 2 zile; 100 µg D3 și 100 µg K2): „Vitamina D contribuie la menținerea funcției normale a sistemului muscular”. Conține soia.</li>
  <li><strong>Vitamina C 1000 mg</strong> (o capsulă pe zi): „Vitamina C contribuie la funcționarea normală a sistemului imunitar”.</li>
</ul>

<h2 id="cum-citesti">Cum citești un top de vânzări</h2>
<p>Un top de vânzări îți spune ce cumpără alții, nu ce ți se potrivește ție. Verifică patru lucruri:</p>
<ul>
  <li><strong>Al cui este topul.</strong> Acesta este al unui singur magazin, cu produsele lui.</li>
  <li><strong>Cum s-a numărat.</strong> La bucăți, produsele mici (un baton, un plic) urcă ușor. Un tub cu 100 de porții se cumpără rar, chiar dacă îl folosești zilnic.</li>
  <li><strong>Obiectivul tău.</strong> Dacă mănânci deja destule proteine, o pudră nu îți aduce nimic în plus. Ordinea pentru începători este în ghidul ${B('suplimente-pentru-sala-ce-iti-trebuie-la-inceput', 'suplimente pentru sală: ce îți trebuie la început')}.</li>
  <li><strong>Eticheta.</strong> Doza, numărul de porții, alergenii și atenționările contează mai mult decât locul din clasament. Pentru costul pe porție vezi ${B('cat-costa-proteina-din-zer-romania', 'cât costă proteina din zer')}.</li>
</ul>

${productBox(RICE, 'Cea mai cumpărată aromă de cremă de orez din magazin. Făină de orez pregelatinizată, fără zaharuri adăugate: 155,8 kcal și 32,6 g de glucide la porția de 45 g. 22 de porții în tub.', 'Vezi crema de orez')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care sunt cele mai vândute suplimente sportive în România?</h3>
<p>Nu avem date de piață pentru toată România și nu inventăm un clasament. În magazinul Prime Supplements, cele mai cumpărate produse sunt Prime Whey de 2 kg, Prime Whey de 1 kg, Creatina Creapure®, izolatul Pure Isolate și aminoacizii esențiali EAA. Pe categorii, primele sunt proteinele din zer și crema de orez.</p>
<h3>Ce suplimente cumpără cel mai des cei care merg la sală?</h3>
<p>La noi, proteină din zer și creatină monohidrată, urmate de aminoacizi esențiali și de un produs pentru timpul antrenamentului. Dintre alimente, cel mai des apar crema de orez și batoanele proteice.</p>
<h3>Cel mai vândut supliment este și cel mai potrivit pentru mine?</h3>
<p>Nu neapărat. Pornește de la obiectiv și de la ce mănânci deja, apoi compară etichetele.</p>
<h3>De ce apare creatina pe locul 3 la produse, dar mai jos pe categorii?</h3>
<p>Pentru că listele se numără diferit. Pe produse, Creatina Creapure® este printre primele. Pe categorii se adună toate produsele de același tip, iar la creatină sunt puține produse și tuburi care țin mult: 100 de porții la cel de 500 g.</p>
`;

const SOURCES = sources([
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-pentru-sala-ce-iti-trebuie-la-inceput', title: 'Suplimente pentru sală: ce îți trebuie de fapt la început', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-4.jpg?v=1795896000', summary: 'Ordinea pentru începători: antrenament, mâncare, somn, apoi proteină și creatină.' },
  { handle: 'citesti-eticheta-unei-proteine-whey-verifici', title: 'Cum citești eticheta unei proteine whey: ce verifici', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-citesti-eticheta-unei-proteine-whey-verifici-din-sedinta-foto-sala-ramat-gantera-prime-whey-2.jpg?v=1792059948', summary: 'Patru pași: proteine la 100 g, ordinea ingredientelor, porția și alergenii.' },
]);

const META = {
  handle: 'cele-mai-vandute-suplimente-sportive',
  title: 'Cele mai vândute suplimente sportive: topul magazinului nostru',
  seoTitle: 'Cele mai vândute suplimente sportive: ce cumpără clienții',
  seoDesc: 'Cele mai vândute suplimente sportive la Prime Supplements, în ordine: proteină din zer, cremă de orez, creatină, aminoacizi. Fără clasamente inventate.',
  summary: 'Nu avem date de piață pentru toată România, deci nu dăm un clasament național. La clienții Prime Supplements, cele mai cumpărate produse sunt Prime Whey de 2 kg și de 1 kg, Creatina Creapure®, Pure Isolate și EAA; pe categorii, proteinele din zer și crema de orez.',
  keyword: 'cele mai vândute suplimente sportive',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:top:cele-mai-vandute-suplimente-sportive'],
  imageAlt: '',
  intrebariRadar: ['Care sunt cele mai vândute suplimente sportive în România?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'rezultate maxime', ' lei', 'rapid', 'nr. 1', 'halal', 'tüv', 'ifs'], ['garantat', 'rapid']);
