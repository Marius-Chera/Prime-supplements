// Lotul 9 (14.12.2026), nr. 4: tirozina-ce-este-la-ce-foloseste-in-suplimente. Aprobat de Marius pe 14.12.2026 (AUDIT-SUBIECTE-LIPSA-GOOGLE-AI-2026-12-14.md).
// Anti-dublare (14.12.2026): handle-ul nu e în publicate.txt / programate.txt; niciun articol despre tirozină. Legăm articolele despre pre-workout.
// Fapte de produs (descrierile publice citite azi, curl /products/<handle>.js):
//   nitrox (Nitrox 3D): 1000 mg L-tirozină / 20 g; 200 mg cafeină; 250–300 ml apă rece, 20–30 min înainte; prima dată 10 g.
//   combat-pro: 1500 mg L-tirozină / 22 g; 300 mg cafeină, 30 mg sinefrină; 30 min înainte; o porție pe zi.
//   combat-pro-2-0-660g-30-serv: 1500 mg L-tirozină / 22 g; 45 mg sinefrină, fără cafeină în listă; 300–400 ml apă.
//   (nitrox-no-stim și energy-pump nu au tirozină în lista de ingrediente.)
//   (Emperor Mass a fost pomenit în audit cu tirozină; nu l-am verificat aici și nu îl folosim.)
// Mențiuni: în Reg. 432/2012 (text RO) nu există nicio mențiune pentru tirozină.
// PMID verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   17513421 Fernstrom și Fernstrom 2007: tirozina = precursor al catecolaminelor (dopamină, noradrenalină, adrenalină); mai multă proteină
//     într-o masă crește tirozina din creier; fenilalanina e și ea substrat al enzimei, dar tirozina e cel preferat.
//   26424423 Jongkees 2015: recenzie; tirozina = precursorul dopaminei și noradrenalinei; potențialul pentru efortul fizic pare „minim”;
//     efecte la teste cognitive în situații scurte de stres (redat prudent, fără promisiune; nu e mențiune).
//   38290812 Solon-Júnior 2023: meta-analiză, 8 studii, 10 intervenții; fără diferență față de placebo la timpul până la epuizare (SMD 0,02)
//     și la proba contra cronometru (SMD −0,04); calitatea dovezilor GRADE moderată.
//   21437603 Tumilty 2011: 8 bărbați, 150 mg/kg cu 1 h înainte, ciclism la 30 °C: 80,3 vs 69,2 minute până la epuizare.
//   24389518 Tumilty 2014: 7 bărbați antrenați, aceeași doză, probă contra cronometru la căldură: 34,8 vs 35,2 minute, fără diferență.
// Calcul aproximativ: 150 mg/kg la 75 kg = 11,25 g, față de 1000–1500 mg pe porție.
// Linkuri verificate azi cu curl (200): produsele de mai sus, /collections/suplimente-pre-workout, pre-workout-ce-contine-cum-alegi,
//   aminoacizi-esentiali-ce-sunt, pre-workout-nu-mai-are-efect, ce-este-un-pre-workout-fara-cofeina.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CP = { handle: 'combat-pro', title: 'Supliment pre-antrenament Combat Pro cu cafeină – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_COMBATPRO_ForestFruit_500g_front.jpg?v=1794828909' };
const NX = { handle: 'nitrox', title: 'Supliment pre-antrenament Nitrox 3D – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_NITROX3D_Cherry_500g_front.jpg?v=1794828862' };

const SHORT = shortBox([
  'Tirozina este un aminoacid din proteinele alimentelor, din care organismul face dopamină și noradrenalină.',
  'În suplimentele de sală apare în pre-workout-uri: 1000 mg în Nitrox 3D și 1500 mg în Combat Pro și Combat Pro 2.0, pe porție.',
  'În UE nu există nicio mențiune de sănătate autorizată pentru tirozină, deci nu îi promitem niciun efect.',
  `O meta-analiză din 2023 nu a găsit nicio diferență față de placebo la efortul de anduranță (${pubmed('38290812', 'Solon-Júnior și colab., 2023')}).`,
]);

const BODY = `<p><strong>Tirozina este un aminoacid din proteinele alimentelor, pe care organismul îl folosește ca materie primă pentru dopamină și noradrenalină. În suplimente apare mai ales în pre-workout-uri, în porții de 1000–1500 mg. Nu are mențiuni de sănătate autorizate în UE, iar măsurătorile la efort nu au arătat un efect constant.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv pre-workout-uri cu tirozină. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Etichetele și sursele au fost verificate pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este tirozina</a></li>
  <li><a href="#la-ce-foloseste">La ce folosește tirozina în suplimente?</a></li>
  <li><a href="#studii">Ce au găsit studiile despre tirozină și efort</a></li>
  <li><a href="#cat">Câtă tirozină are o porție, față de dozele din studii</a></li>
  <li><a href="#cum-iei">Cum iei un pre-workout cu tirozină</a></li>
  <li><a href="#atentie">Cine trebuie să fie atent</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este tirozina</h2>
<p>Tirozina, sau L-tirozina, este un aminoacid care se găsește în proteinele din alimente. Nu face parte din cei nouă aminoacizi esențiali, explicați în articolul despre <a href="/blogs/news/aminoacizi-esentiali-ce-sunt">aminoacizii esențiali</a>, iar organismul o folosește la construcția proteinelor și ca materie primă pentru alte substanțe.</p>
<p>Rolul cel mai cunoscut este cel de precursor. O recenzie despre tirozină și creier explică faptul că din ea se produc catecolaminele, adică dopamina, noradrenalina și adrenalina, și că o masă cu mai multe proteine crește tirozina care ajunge în creier (${pubmed('17513421', 'Fernstrom și Fernstrom, 2007')}). Fenilalanina, alt aminoacid, poate folosi aceeași enzimă, dar tirozina este substratul preferat.</p>

<h2 id="la-ce-foloseste">La ce folosește tirozina în suplimente?</h2>
<p>În suplimentele de sală, tirozina este unul dintre ingredientele pre-workout-urilor, pus acolo pentru legătura ei cu dopamina și noradrenalina. Legătura este un mecanism, nu un efect dovedit: în ${REG}, lista oficială a mențiunilor de sănătate permise în UE, nu există nicio mențiune pentru tirozină.</p>
<p>Tabelul arată unde apare tirozina în gama Prime Supplements și ce mai conține aceeași porție. Restul formulei contează mai mult pentru cine poate lua produsul.</p>
${table(['Produs', 'L-tirozină pe porție', 'Porția', 'Stimulente pe porție'], [
  ['<a href="/products/nitrox">Nitrox 3D</a>', '1000 mg', '20 g în 250–300 ml de apă rece', '200 mg cafeină'],
  ['<a href="/products/combat-pro">Combat Pro</a>', '1500 mg', '22 g în 250–300 ml de apă rece', '300 mg cafeină, 30 mg sinefrină'],
  ['<a href="/products/combat-pro-2-0-660g-30-serv">Combat Pro 2.0</a>', '1500 mg', '22 g în 300–400 ml de apă', '45 mg sinefrină, fără cafeină în listă'],
])}

${productBox(CP, 'Pudră pre-workout: la porția de 22 g, 1500 mg L-tirozină, 7000 mg L-citrulină, 4000 mg beta-alanină, 300 mg cafeină și 30 mg sinefrină. O singură porție pe zi. Pentru adulți.', 'Vezi Combat Pro')}

<h2 id="studii">Ce au găsit studiile despre tirozină și efort</h2>
<p>Studiile despre tirozină și efortul fizic au găsit, în cea mai mare parte, că nu face diferență față de placebo. Rezumăm ce au măsurat și limitele lor, ca să știi de ce nu promitem nimic despre acest ingredient (${pubmed('38290812', 'Solon-Júnior și colab., 2023')}).</p>
<ul>
  <li>O meta-analiză a 8 studii, cu 10 intervenții, nu a găsit nicio diferență între tirozină și placebo nici la timpul până la epuizare, nici la proba contra cronometru; autorii apreciază calitatea dovezilor ca moderată (${pubmed('38290812', 'Solon-Júnior și colab., 2023')}).</li>
  <li>Într-un studiu pe 8 bărbați care au pedalat la 30 °C, cei care au luat 150 mg de tirozină pe kg corp au rezistat 80,3 minute, față de 69,2 minute cu placebo (${pubmed('21437603', 'Tumilty și colab., 2011')}).</li>
  <li>Aceeași echipă a repetat testul la căldură pe 7 bărbați antrenați, cu o probă contra cronometru, și nu a găsit diferență: 34,8 față de 35,2 minute (${pubmed('24389518', 'Tumilty și colab., 2014')}).</li>
  <li>O recenzie din 2015 apreciază potențialul tirozinei pentru efortul fizic drept „minim”; efectele descrise de ea țin de teste cognitive în situații scurte de stres, nu de antrenament, și nu sunt mențiuni autorizate (${pubmed('26424423', 'Jongkees și colab., 2015')}).</li>
</ul>

<h2 id="cat">Câtă tirozină are o porție, față de dozele din studii</h2>
<p>O porție de pre-workout are 1000–1500 mg de tirozină, de câteva ori mai puțin decât dozele folosite la testele de efort de mai sus. Asta nu este un motiv să mărești porția: eticheta pre-workout-ului stabilește doza, pentru că în aceeași lingură vin cafeina și celelalte ingrediente.</p>
<p>În studiile la căldură s-au folosit 150 mg pe kg corp, adică aproximativ 11,25 g la un om de 75 kg, calcul aproximativ (${pubmed('21437603', 'Tumilty și colab., 2011')}). Rezultatele nu se mută automat pe un produs cu altă doză și cu alte ingrediente; limitele sunt loturile mici, de 7–8 oameni, și testele făcute doar pe bicicletă, la căldură.</p>

<h2 id="cum-iei">Cum iei un pre-workout cu tirozină</h2>
<p>Un pre-workout cu tirozină se ia ca orice pre-workout: o porție, la ora de pe etichetă, înainte de antrenament, fără să adaugi tirozină separat. Momentul diferă puțin între produse.</p>
<ul>
  <li><strong>Nitrox 3D:</strong> 20 g în 250–300 ml de apă rece, cu 20–30 de minute înainte; la prima utilizare, jumătate de porție.</li>
  <li><strong>Combat Pro:</strong> 22 g în 250–300 ml de apă rece, cu 30 de minute înainte; o singură porție pe zi.</li>
  <li><strong>Combat Pro 2.0:</strong> 22 g în 300–400 ml de apă.</li>
</ul>
<p>Dacă simți altfel aceeași porție de la o zi la alta, cauzele obișnuite sunt explicate în <a href="/blogs/news/pre-workout-nu-mai-are-efect">pre-workout: de ce simți altfel aceeași doză</a>. Restul ingredientelor sunt în <a href="/blogs/news/pre-workout-ce-contine-cum-alegi">ce conține un pre-workout și cum alegi</a>, iar formulele, în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>

<h2 id="atentie">Cine trebuie să fie atent</h2>
<p>La pre-workout-urile cu tirozină, atenția vine mai ales de la stimulente: toate cele trei produse au cafeină, sinefrină sau amândouă. Nu se recomandă sub 18 ani, în sarcină sau alăptare, persoanelor sensibile la stimulente și nici împreună cu alte produse cu cafeină sau sinefrină.</p>
<p>Dacă ai hipertensiune, afecțiuni cardiace sau urmezi un tratament medicamentos, discută cu medicul înainte. Dacă vrei un pre-workout fără cafeină și fără sinefrină, citește <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ce este un pre-workout fără cofeină</a>; formula de acolo nu are tirozină.</p>

${productBox(NX, 'Pudră pre-workout: la porția de 20 g, 1000 mg L-tirozină, 6000 mg L-citrulină, 2000 mg beta-alanină și 200 mg cafeină. Tub de 500 g, 25 de porții. Pentru adulți.', 'Vezi Nitrox 3D')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este tirozina?</h3>
<p>Este un aminoacid din proteinele alimentelor, pe care organismul îl folosește și ca materie primă pentru dopamină și noradrenalină. În suplimentele de sală apare în pre-workout-uri.</p>
<h3>La ce folosește tirozina?</h3>
<p>În pre-workout-uri este pusă pentru legătura cu dopamina și noradrenalina. În UE nu are nicio mențiune de sănătate autorizată, iar meta-analiza din 2023 nu a găsit diferență față de placebo la efortul de anduranță (${pubmed('38290812', 'Solon-Júnior și colab., 2023')}).</p>
<h3>Tirozina este un aminoacid esențial?</h3>
<p>Nu. Nu face parte din cei nouă aminoacizi esențiali; o iei din proteinele din mâncare și o găsești și în unele pre-workout-uri.</p>
<h3>Tirozina se ia dimineața sau înainte de sală?</h3>
<p>Când vine dintr-un pre-workout, o iei înainte de antrenament, la ora de pe etichetă, de obicei cu 20–30 de minute înainte. Nu o lua seara târziu dacă produsul are cafeină.</p>
<h3>Tirozina are efecte secundare?</h3>
<p>Atenționările de pe pre-workout-urile noastre vin de la cafeină și sinefrină. Dacă urmezi un tratament medicamentos sau ai afecțiuni, întreabă medicul înainte de orice pre-workout.</p>`;

const SOURCES = sources([
  src('Fernstrom JD, Fernstrom MH. Tyrosine, phenylalanine, and catecholamine synthesis and function in the brain. J Nutr. 2007;137(6 Suppl 1):1539S-1547S.', '17513421', '10.1093/jn/137.6.1539S'),
  src('Jongkees BJ și colab. Effect of tyrosine supplementation on clinical and healthy populations under stress or cognitive demands – A review. J Psychiatr Res. 2015;70:50-7.', '26424423', '10.1016/j.jpsychires.2015.08.014'),
  src('Solon-Júnior LJF și colab. The effect of tyrosine supplementation on whole-body endurance performance in physically active population: A systematic review and meta-analysis including GRADE qualification. J Sports Sci. 2023;41(22):2045-2053.', '38290812', '10.1080/02640414.2024.2309434'),
  src('Tumilty L și colab. Oral tyrosine supplementation improves exercise capacity in the heat. Eur J Appl Physiol. 2011;111(12):2941-50.', '21437603', '10.1007/s00421-011-1921-4'),
  src('Tumilty L și colab. Failure of oral tyrosine supplementation to improve exercise performance in the heat. Med Sci Sports Exerc. 2014;46(7):1417-25.', '24389518', '10.1249/MSS.0000000000000243'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'pre-workout-ce-contine-cum-alegi', title: 'Pre-workout: ce conține și cum alegi unul bun', img: 'https://primesupplements.ro/cdn/shop/articles/sedinta-foto-produse-nitrox-3d-nitrox-no-stim-glycerol-shaker.jpg?v=1796648270', summary: 'Cafeină, citrulină, beta-alanină, taurină, creatină: ce scrie pe etichetă și cum alegi.' },
  { handle: 'aminoacizi-esentiali-ce-sunt', title: 'Aminoacizi esențiali (EAA): ce sunt, lista și alimente', img: 'https://primesupplements.ro/cdn/shop/articles/blog-aminoacizi-eaa-aminoacizi-esentiali-how-to-1778477544241.png?v=1792128221', summary: 'Cei 9 aminoacizi pe care corpul nu îi produce, alimentele și diferența față de BCAA.' },
]);

const META = {
  handle: 'tirozina-ce-este-la-ce-foloseste-in-suplimente',
  title: 'Tirozina: ce este și la ce folosește în suplimente',
  seoTitle: 'Tirozina: ce este și de ce apare în pre-workout',
  seoDesc: 'Tirozina: ce este, de ce apare în pre-workout, câtă are o porție, ce au găsit studiile la efort și de ce nu are mențiuni de sănătate autorizate în UE.',
  summary: 'Tirozina este un aminoacid din proteinele alimentelor, din care organismul face dopamină și noradrenalină. În suplimente apare mai ales în pre-workout-uri, 1000–1500 mg pe porție; nu are mențiuni de sănătate autorizate în UE.',
  keyword: 'tirozina',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:ingredient:tirozina'],
  imageAlt: 'Tub Combat Pro lângă un shaker și o geantă de sală, pe banca din vestiar',
  intrebariRadar: ['Ce este tirozina?', 'Tirozina beneficii', 'La ce folosește tirozina?', 'Tirozina este un aminoacid esențial?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'focus', 'concentrare', 'garantat', 'energie', 'pompare'], ['garantat', 'beneficii', 'energie', 'focus', 'concentrare']);
