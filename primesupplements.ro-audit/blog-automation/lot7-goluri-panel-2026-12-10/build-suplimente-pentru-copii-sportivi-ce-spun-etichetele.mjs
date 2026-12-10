// Lotul 7 (10.12.2026), extinderea a doua, nr. 60: articol NOU „Suplimente pentru copii sportivi: ce spun etichetele”.
// Căutări (Google România): „suplimente pentru copii sportivi”, „vitamine pentru copii sportivi”, „magneziu pentru copii sportivi”,
//   „proteine pentru copii sportivi” – puse ca întrebări <h3> în FAQ.
// REGULA PENTRU COPII (brief, extinderea a doua): suplimentele noastre nu sunt pentru copii; atenționările se citează exact de pe paginile
//   produselor (fiecare produs pomenit a fost verificat azi); nicio doză pentru minori; NICIO casetă de produs pe supliment (casetele sunt
//   pe alimente: unt de arahide, cremă de orez fără aromă); trimitem la pediatru sau la medicul de medicină sportivă. Nicio mențiune de
//   sănătate folosită ca argument pentru minori (articolul nu citează Reg. 432/2012). Suplimentele sunt legate doar ca „citește eticheta”.
// Dubluri verificate (Admin API, doar citire, 10.12.2026): handle liber; niciun articol publicat cu „copii”/„copil” în titlu.
//   Nepublicate, scrise azi în acest folder și citite integral: suplimente-pentru-adolescenti-sportivi (16–17 ani), proteine-la-16-ani,
//   creatina-la-16-ani. Articolul de față: copii sub 16 ani, pentru părinți, pe cele patru căutări (suplimente, vitamine, magneziu,
//   proteine) și cu un argument pe care celelalte nu îl au: limitele superioare EFSA pentru copii față de dozele de adult de pe etichete.
//   Trimite spre cele trei (404 până la publicare) și spre perechea lui, alimentatie-copii-sportivi (nr. 59, scris în paralel).
// Atenționări citate de pe paginile publice ale produselor (curl, 10.12.2026; toate ACTIVE, cu stoc în Admin API):
//   prime-whey-1000g: „supliment alimentar pentru adulți, sub formă de pulbere, cu arome și îndulcitori”; „Nu se recomandă copiilor și
//     femeilor în perioada de sarcină sau alăptare.”
//   daily-vitamin-formula: „supliment alimentar pentru adulți”; „Nu se recomandă copiilor și femeilor în perioada de sarcină sau
//     alăptare.”; un plic: vitamina B6 19,6 mg (1400% VNR), vitamina D3 5 µg, zinc 2,5 mg.
//   vitamina-d3-k2: 100 µg (4000 UI) D3 pe capsulă; „Nu se consumă de către copii, femeile însărcinate sau care alăptează, fără avizul
//     medicului.”; alergen: soia.
//   vitamin-c-1000-80-caps: „supliment alimentar pentru adulți, sub formă de capsule, cu un conținut ridicat de vitamina C”; pagina NU
//     are un rând separat despre copii („A nu se lăsa la îndemâna și la vederea copiilor mici” este regula de păstrare).
//   zinc-citrate-80-caps: 40 mg zinc pe capsulă; „nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și
//     alăptare”.
//   magneziu-bisglicinat-80-caps: „Pentru adulți, la doza zilnică de 3 capsule”; pagina NU are un rând separat despre copii.
//   potassium-complex-80-caps: „nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare”.
//   creatina-creapure: „nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare”.
//   eaa-aminoacizi-esentiali: „Nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare.”
//   cluster-bomb-1000g: „Produsul este pentru adulți.”
//   Alimente: crema-de-orez-fara-aroma („Aliment, nu supliment alimentar”; 45 g: 158,8 kcal, 35,1 g glucide; urme de lapte, ou, soia,
//     grâu, pește), unt-de-arahide (un ingredient; 26 g proteine și 581 kcal la 100 g; alergen: arahide).
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit; Purcell și din textul integral PMC3805623):
//   24668620 (Desbrow 2014): nevoile se acoperă din alimente de bază, nu din suplimente; recomandarea de suplimente unui sportiv în
//     creștere le supraevaluează rolul; atenție la calciu, vitamina D, fier.
//   24421690 (Purcell 2013): proteine 10–30% din calorii la 4–18 ani; surse: carne slabă, pește, ouă, lactate, fasole, nuci; calciu,
//     vitamina D, fier; sportivii cu risc se verifică periodic pentru fier.
//   27354458 (LaBotz și Griesemer 2016, AAP): la majoritatea sportivilor tineri, substanțele pentru performanță nu aduc câștiguri peste
//     pubertate + alimentație + antrenament; îngrijorări: contaminarea frecventă a produselor.
//   28748643 (Whitehouse și Lawlis 2017): 87 de sportivi de 13–18 ani; 60% foloseau suplimente proteice; antrenorii le-au inițiat în 50%
//     din cazuri; cel mai des răspuns la riscuri: „nu știu” (22%). Studiu-pilot.
//   21624882 (AAP 2011): cafeina și stimulentele din băuturile energizante nu au ce căuta în alimentația copiilor și adolescenților.
//   37207271 (EFSA 2023, vitamina B6): limita superioară 12 mg/zi la adulți; la copii 3,2–4,5 mg/zi (1–6 ani) și 6,1–10,7 mg/zi
//     (7–17 ani); efectul critic: neuropatia periferică.
//   37560437 (EFSA 2023, vitamina D): limita superioară 100 µg/zi la adulți și la 11–17 ani; 50 µg/zi la copiii de 1–10 ani.
//   38999082 (Schoofs 2024): limita superioară EFSA pentru zinc la adulți, 25 mg/zi (o capsulă a noastră are 40 mg – spus deschis).
// NEVERIFICAT, lăsat pe dinafară: limita superioară EFSA pentru zinc și magneziu la copii; valorile de referință EFSA pe vârste;
//   orice legătură între suplimente și creșterea în înălțime.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-fara-aroma', title: 'Cremă de orez Prime Creamy Rice – fără aromă, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/3_7135988a-8c3d-41e7-893e-64e6da544bab.jpg?v=1794828955' };
const PB = { handle: 'unt-de-arahide', title: 'Unt de arahide Prime Health, 600 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_UNTDEARAHIDE_600g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  'Suplimentele noastre sunt pentru adulți. Etichetele spun „nu se recomandă copiilor” sau „persoanelor cu vârsta sub 18 ani”.',
  'O doză de adult nu se împarte pentru un copil: un plic de multivitamine sau o capsulă de vitamina D pot depăși limitele stabilite de EFSA pentru copii.',
  'Vitaminele, magneziul și proteinele unui copil sportiv vin din mâncare; un deficit îl stabilește medicul, prin analize.',
  'Creatina, pre-workout-urile și băuturile energizante nu sunt pentru minori.',
]);

const BODY = `<p><strong>Suplimentele pentru copii sportivi nu fac parte din gama noastră: produsele Prime Supplements sunt suplimente alimentare pentru adulți, iar etichetele spun că nu se recomandă copiilor sau persoanelor sub 18 ani. Un copil care face sport își ia vitaminele, magneziul și proteinele din mâncare; orice supliment îl hotărăște medicul pediatru.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde suplimente pentru adulți. Tocmai de aceea spunem limpede ce scrie pe etichetele noastre despre copii. Articolul este pentru părinții copiilor sub 16 ani; atenționările sunt citate exact de pe paginile produselor, verificate pe 10.12.2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#etichete">Suplimente pentru copii sportivi: ce scrie pe etichetele noastre</a></li>
  <li><a href="#doze">De ce o doză de adult nu se împarte</a></li>
  <li><a href="#vitamine">Vitamine pentru copii sportivi</a></li>
  <li><a href="#magneziu">Magneziu pentru copii sportivi</a></li>
  <li><a href="#proteine">Proteine pentru copii sportivi</a></li>
  <li><a href="#creatina">Creatină, pre-workout, băuturi energizante</a></li>
  <li><a href="#medic">Ce faceți în loc și când mergeți la medic</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="etichete">Suplimente pentru copii sportivi: ce scrie pe etichetele noastre</h2>
<p>Niciun supliment din gama noastră nu este făcut pentru copii, iar eticheta fiecăruia o spune într-un fel sau altul. Tabelul redă formularea exactă de pe paginile produselor.</p>
${table(['Produs', 'Ce scrie despre copii și vârstă'], [
  ['Prime Whey (pudră proteică)', '„supliment alimentar pentru adulți”; „Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.”'],
  ['Daily Vitamin Formula (multivitamine)', '„supliment alimentar pentru adulți”; „Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.”'],
  ['Vitamina D3 + K2', '„Nu se consumă de către copii, femeile însărcinate sau care alăptează, fără avizul medicului.”'],
  ['Vitamina C 1000 mg', '„supliment alimentar pentru adulți, sub formă de capsule, cu un conținut ridicat de vitamina C”'],
  ['Citrat de zinc 40 mg', '„nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare”'],
  ['Magneziu bisglicinat', 'doza este dată „pentru adulți, la doza zilnică de 3 capsule”; fără un rând separat despre copii'],
  ['Potassium Complex', '„nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare”'],
  ['Creatină Creapure®', '„nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare”'],
  ['Aminoacizi esențiali EAA', '„Nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare.”'],
  ['Cluster Bomb', '„Produsul este pentru adulți.”'],
])}
<p>Unele etichete spun „copiilor”, altele „sub 18 ani”, altele doar „pentru adulți”. Noi le citim la fel: la un copil, niciunul nu se dă fără medic.</p>

<h2 id="doze">De ce o doză de adult nu se împarte</h2>
<p>O doză de adult nu se împarte „după ureche” pentru un copil: limitele superioare de siguranță sunt mai mici la copii, iar produsele pentru adulți le pot depăși dintr-o singură porție. Două exemple, cu cifrele Autorității Europene pentru Siguranța Alimentară (EFSA):</p>
<ul>
  <li><strong>Vitamina B6.</strong> Limita superioară este de 12 mg pe zi la adulți și de 6,1–10,7 mg pe zi la 7–17 ani (${pubmed('37207271', 'EFSA, 2023')}). Un plic de Daily Vitamin Formula are 19,6 mg, deci trece și de limita pentru adulți.</li>
  <li><strong>Vitamina D.</strong> Limita superioară este de 50 µg pe zi la copiii de 1–10 ani și de 100 µg pe zi de la 11 ani în sus (${pubmed('37560437', 'EFSA, 2023')}). O capsulă de Vitamina D3 + K2 are 100 µg, de două ori limita unui copil de 9 ani.</li>
</ul>
<p>La zinc, o capsulă are 40 mg, peste limita superioară EFSA pentru adulți, de 25 mg pe zi (${pubmed('38999082', 'Schoofs și colab., 2024')}). De aceea nu dăm nicio doză pentru minori.</p>

<h2 id="vitamine">Vitamine pentru copii sportivi</h2>
<p>Vitaminele unui copil sportiv vin din mese variate, nu dintr-un complex pentru adulți. Atât pediatrii canadieni, cât și dieteticienii sportivi din Australia cer atenție la trei nutrienți: calciul, vitamina D și fierul (${pubmed('24421690', 'Purcell, 2013')}; ${pubmed('24668620', 'Desbrow și colab., 2014')}).</p>
<p>„Atenție” înseamnă aici farfurie și, la nevoie, analize:</p>
<ul>
  <li>lapte, iaurt, brânză, broccoli și spanac pentru calciu;</li>
  <li>carne slabă, ouă și legume cu frunze verzi pentru fier;</li>
  <li>analize cerute de medic la cei cu risc: pentru fier, mai ales fetele, vegetarienii și alergătorii de fond; pentru vitamina D, cei care se antrenează numai în sală.</li>
</ul>
<p>Dacă analizele arată un deficit, pediatrul alege un produs pentru copii, cu doza potrivită vârstei. Capsulele și plicurile noastre nu sunt acel produs.</p>

<h2 id="magneziu">Magneziu pentru copii sportivi</h2>
<p>Magneziul în capsule nu este un supliment de rutină pentru un copil care face sport. Pe pagina produsului nostru cu <a href="/products/magneziu-bisglicinat-80-caps">magneziu bisglicinat</a>, doza este dată pentru adulți, 3 capsule pe zi, și nu există o variantă pentru copii.</p>
<p>Crampele repetate sau oboseala care nu trece sunt un motiv de consult la pediatru, nu de capsule. Lichidele, mesele și somnul le-am descris în articolul <a href="/blogs/news/alimentatie-copii-sportivi">alimentația copiilor sportivi</a>.</p>

<h2 id="proteine">Proteine pentru copii sportivi</h2>
<p>Proteinele unui copil sportiv vin din mâncare: carne slabă, pește, ouă, lactate, fasole și nuci. Pediatrii canadieni dau ca reper 10–30% din caloriile zilei din proteine, la 4–18 ani (${pubmed('24421690', 'Purcell, 2013')}).</p>
<p>Pudra proteică este altceva. <a href="/products/prime-whey-1000g">Prime Whey</a> este, pe etichetă, un „supliment alimentar pentru adulți”, cu arome și îndulcitori, și nu se recomandă copiilor. Într-un studiu-pilot pe 87 de sportivi de 13–18 ani, 60% foloseau suplimente proteice, iar în jumătate din cazuri le propusese antrenorul (${pubmed('28748643', 'Whitehouse și Lawlis, 2017')}). Întrebați ce riscuri au, cel mai des au răspuns „nu știu”.</p>
<p>Pentru cei de 16–17 ani am scris separat: <a href="/blogs/news/proteine-la-16-ani">proteine la 16 ani</a>.</p>

${productBox(PB, 'Aliment, nu supliment: un singur ingredient, 100% unt de arahide, fără zahăr adăugat, fără sare, fără ulei de palmier. 26 g de proteine la 100 g, conform etichetei. Conține arahide.', 'Vezi untul de arahide')}

<h2 id="creatina">Creatină, pre-workout, băuturi energizante</h2>
<p>Creatina, pre-workout-urile și băuturile energizante nu sunt pentru copii și nici pentru adolescenți. Eticheta Creatinei Creapure® spune că produsul nu se recomandă persoanelor cu vârsta sub 18 ani.</p>
<ul>
  <li>Academia Americană de Pediatrie notează că, la majoritatea sportivilor tineri, substanțele pentru performanță nu aduc câștiguri semnificative peste cele date de pubertate, de alimentație și de antrenament; printre îngrijorări este contaminarea frecventă a produselor (${pubmed('27354458', 'LaBotz și Griesemer, 2016')}).</li>
  <li>Aceeași academie a concluzionat că stimulentele și cafeina din băuturile energizante nu au ce căuta în alimentația copiilor și adolescenților (${pubmed('21624882', 'Committee on Nutrition, 2011')}).</li>
</ul>
<p>Detalii pe vârsta de 16–17 ani: <a href="/blogs/news/creatina-la-16-ani">creatină la 16 ani</a> și <a href="/blogs/news/suplimente-pentru-adolescenti-sportivi">suplimente pentru adolescenți sportivi</a>.</p>

<h2 id="medic">Ce faceți în loc și când mergeți la medic</h2>
<p>În locul suplimentelor, un copil sportiv are nevoie de mese regulate, apă și somn. Mergeți la pediatru sau la un medic de medicină sportivă dacă:</p>
<ul>
  <li>copilul nu mai crește în ritmul lui, scade în greutate sau este obosit mult timp;</li>
  <li>refuză grupe întregi de alimente sau ține o dietă restrictivă;</li>
  <li>cineva de la club propune pudre, capsule ori „vitamine pentru performanță”;</li>
  <li>a luat deja un supliment pentru adulți: duceți ambalajul, ca medicul să vadă eticheta.</li>
</ul>
<p>Din gama noastră, în bucătăria familiei își au locul doar alimentele obișnuite, cum sunt <a href="/products/unt-de-arahide">untul de arahide</a> și <a href="/products/crema-de-orez-fara-aroma">crema de orez fără aromă</a>, cu alergenii citiți de pe etichetă. Restul sunt în colecția <a href="/collections/alimente-sanatoase">alimente sănătoase</a>.</p>

${productBox(RICE, 'Aliment, nu supliment alimentar: un singur ingredient, făină de orez pregelatinizată, fără arome și fără îndulcitori. Poate conține urme de lapte, ou, soia, grâu și pește.', 'Vezi crema de orez')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Suplimente pentru copii sportivi: are nevoie copilul de ele?</h3>
<p>De regulă, nu: nevoile se acoperă din alimente de bază. Produsele noastre sunt suplimente pentru adulți și nu se dau copiilor.</p>
<h3>Vitamine pentru copii sportivi: când se dau?</h3>
<p>Când medicul pediatru găsește un deficit, de obicei prin analize, și recomandă un produs pentru copii. Complexul nostru de multivitamine nu se recomandă copiilor, iar un plic are mai multă vitamina B6 decât limita superioară EFSA pentru 7–17 ani.</p>
<h3>Magneziu pentru copii sportivi: este indicat?</h3>
<p>Nu ca rutină. Produsul nostru cu magneziu are doza scrisă pentru adulți; crampele repetate se discută cu pediatrul.</p>
<h3>Proteine pentru copii sportivi: pudră sau mâncare?</h3>
<p>Mâncare: carne, pește, ouă, lactate, leguminoase. Prime Whey este un supliment alimentar pentru adulți, iar eticheta spune că nu se recomandă copiilor.</p>
<h3>Poate lua un copil creatină?</h3>
<p>Nu. Eticheta Creatinei Creapure® nu o recomandă persoanelor cu vârsta sub 18 ani, iar pediatrii americani descurajează substanțele pentru performanță la sportivii tineri.</p>`;

const SOURCES = sources([
  src('Desbrow B și colab. Sports Dietitians Australia position statement: sports nutrition for the adolescent athlete. Int J Sport Nutr Exerc Metab. 2014;24(5):570-84.', '24668620', '10.1123/ijsnem.2014-0031'),
  src('Purcell LK; Canadian Paediatric Society, Paediatric Sports and Exercise Medicine Section. Sport nutrition for young athletes. Paediatr Child Health. 2013;18(4):200-5.', '24421690', '10.1093/pch/18.4.200'),
  src('LaBotz M, Griesemer BA; Council on Sports Medicine and Fitness. Use of Performance-Enhancing Substances. Pediatrics. 2016;138(1):e20161300.', '27354458', '10.1542/peds.2016-1300'),
  src('Whitehouse G, Lawlis T. Protein supplements and adolescent athletes: A pilot study investigating the risk knowledge, motivations and prevalence of use. Nutr Diet. 2017;74(5):509-515.', '28748643', '10.1111/1747-0080.12367'),
  src('Committee on Nutrition and the Council on Sports Medicine and Fitness. Sports drinks and energy drinks for children and adolescents: are they appropriate? Pediatrics. 2011;127(6):1182-9.', '21624882', '10.1542/peds.2011-0965'),
  src('EFSA Panel on Nutrition, Novel Foods and Food Allergens. Scientific opinion on the tolerable upper intake level for vitamin B6. EFSA J. 2023;21(5):e08006.', '37207271', '10.2903/j.efsa.2023.8006'),
  src('EFSA Panel on Nutrition, Novel Foods and Food Allergens. Scientific opinion on the tolerable upper intake level for vitamin D, including the derivation of a conversion factor for calcidiol monohydrate. EFSA J. 2023;21(8):e08145.', '37560437', '10.2903/j.efsa.2023.8145'),
  src('Schoofs H, Schmit J, Rink L. Zinc Toxicity: Understanding the Limits. Molecules. 2024;29(13):3130.', '38999082', '10.3390/molecules29133130'),
]);

const RELATED = related([
  { handle: 'creatina-contraindicatii-cine-nu-o-ia', title: 'Creatina: contraindicații și cine nu ar trebui să o ia', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-creatina-contraindicatii-cine-nu-o-ia.jpg?v=1792667467', summary: 'Cine nu o ia și când întrebi medicul.' },
  { handle: 'citesti-eticheta-unei-proteine-whey-verifici', title: 'Cum citești eticheta unei proteine whey: ce verifici', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-citesti-eticheta-unei-proteine-whey-verifici-din-sedinta-foto-sala-ramat-gantera-prime-whey-2.jpg?v=1792059948', summary: 'Denumirea, ingredientele, porția, alergenii și atenționările.' },
]);

const META = {
  handle: 'suplimente-pentru-copii-sportivi-ce-spun-etichetele',
  title: 'Suplimente pentru copii sportivi: ce spun etichetele',
  seoTitle: 'Suplimente pentru copii sportivi: ce spun etichetele',
  seoDesc: 'Suplimente pentru copii sportivi: produsele noastre sunt pentru adulți. Vezi ce scrie pe etichete despre copii și de ce o doză de adult nu se împarte.',
  summary: 'Suplimentele Prime Supplements sunt pentru adulți: etichetele spun că nu se recomandă copiilor sau persoanelor sub 18 ani. Un copil care face sport își ia vitaminele, magneziul și proteinele din mâncare, iar orice supliment îl hotărăște medicul pediatru.',
  keyword: 'suplimente pentru copii sportivi',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-copii-sportivi'],
  imageAlt: '',
  intrebariRadar: ['Suplimente pentru copii sportivi: are nevoie copilul de ele?', 'Vitamine pentru copii sportivi: când se dau?', 'Magneziu pentru copii sportivi: este indicat?', 'Proteine pentru copii sportivi: pudră sau mâncare?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'energie', 'sursă de', 'masă musculară', 'masa musculară', 'crește mai', 'înălțime', 'contribuie la', 'cumpără'], ['garantat', 'energie', 'masă musculară']);
