// Lotul 7, extinderea din 10.12.2026, nr. 33: „electroliți ce sunt” · „electroliți când se iau” · „electroliți înainte sau după
// antrenament” · „electroliți pentru sportivi” (sugestii Google România).
// Anti-dublare: antrenamente-peste-90-minute-carbohidrati-hidratare (carbohidrați pe oră + hidratare la efort lung, Cluster Bomb),
//   magneziu-sportivi-necesar-pierderi-prin-transpiratie, potasiu-si-retentia-de-apa, sarea-si-retentia-de-apa-cat-sodiu,
//   apa-de-cocos-intra-workout. Niciunul nu răspunde la „ce sunt electroliții” și „când se iau”. Aici: definiția, cei cinci electroliți,
//   înainte / în timpul / după, cine nu are nevoie; dozele de carbohidrați și detaliile pe fiecare mineral rămân în articolele lor (link).
//   ATENȚIE: în magazin există ciorna ascunsă electroliti-si-hidratare-la-sala (creată 13.10.2026, niciodată publicată, fără dată de
//   publicare, fără imagine) – nu e publicată sau programată, deci nu e dublură după regula din brief, dar NU trebuie publicată lângă acesta.
// Fapte de produs (Admin API, doar citire, 10.12.2026):
//   cluster-bomb-1000g (ACTIVE, stoc 145): porție 30 g cu 300–400 ml apă, băută pe parcursul antrenamentului; 19,9 g carbohidrați,
//     91,5 kcal; sodiu 366 mg, potasiu 369 mg (18,5% VNR), clorură 483 mg (60,4% VNR), sare 0,92 g; 2400 mg creatină; 33 de porții.
//   potassium-complex-80-caps (ACTIVE, stoc 109): 324 mg potasiu (16,2% VNR) + 240 mg magneziu (63,9% VNR) la 3 capsule/zi.
// Mențiuni: text oficial RO al Reg. 432/2012 citit azi (publications.europa.eu/resource/celex/32012R0432, limba ro):
//   „Soluțiile carbohidrați-electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” și
//   „Soluțiile carbohidrați-electroliți cresc absorbția de apă în timpul exercițiilor fizice”; condiții: 80–350 kcal/L din carbohidrați,
//   min. 75% din energie din carbohidrați cu răspuns glicemic rapid, sodiu 460–1150 mg/L, osmolalitate 200–330 mOsm/kg apă.
//   NU se aplică la Cluster Bomb: osmolalitatea nu e declarată; sodiu 366 mg în 300 ml = 1220 mg/L (peste 1150), în 400 ml = 915 mg/L.
//   Se folosesc doar: potasiu (sistem muscular, sistem nervos) și „Magneziul contribuie la echilibrul electrolitic”.
// PMID-uri verificate azi, 10.12.2026 (efetch rezumat): 17277604 (ACSM, Sawka 2007; și în SURSE-PUBMED.md), 28332116 (Baker 2017),
//   22150427 (Shirreffs și Sawka 2011), 8897383 (Shirreffs 1996), 28316971 (Hew-Butler 2017).
// NEFOLOSIT: 26102445 (consensul EAH 2015) nu are rezumat pe PubMed; cifre despre potasiul/magneziul din transpirație (nu sunt în rezumate).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };
const K = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };

const SHORT = shortBox([
  'Electroliții sunt minerale care, dizolvate în apă, poartă sarcină electrică: sodiu, potasiu, clorură, magneziu și calciu.',
  'Îi pierzi prin transpirație, mai ales sodiul. Cât pierzi diferă mult de la om la om.',
  'La o oră de sală, mesele și apa ajung de regulă. Electroliții contează la efort lung, la căldură sau când ai două antrenamente apropiate.',
  'Se iau în timpul efortului lung și după el, împreună cu apa, nu „preventiv”, în cantități mari.',
]);

const BODY = `<p><strong>Electroliții sunt minerale care, dizolvate în apa din corp, poartă sarcină electrică: sodiu, potasiu, clorură, magneziu și calciu. Îi iei zilnic din mâncare și din sare și îi pierzi prin transpirație și urină. Un produs cu electroliți are sens la efort lung, la căldură sau când trebuie să te rehidratezi repede, nu la orice antrenament.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv o băutură de antrenament cu minerale și capsule cu potasiu și magneziu. Exemplele folosesc etichetele noastre, pentru că le cunoaștem cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-sunt">Electroliți: ce sunt</a></li>
  <li><a href="#transpiratie">Ce pierzi prin transpirație</a></li>
  <li><a href="#cand-se-iau">Electroliți: când se iau</a></li>
  <li><a href="#inainte-sau-dupa">Înainte sau după antrenament</a></li>
  <li><a href="#cine-are-nevoie">Electroliți pentru sportivi: cine are nevoie și cine nu</a></li>
  <li><a href="#eticheta">Ce scrie pe etichetă și ce mențiuni permite UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-sunt">Electroliți: ce sunt</h2>
<p>Electroliții sunt minerale care se desfac în apă în particule cu sarcină electrică. Datorită lor, apa stă unde trebuie, în celule și în jurul lor, iar nervii și mușchii își pot transmite semnalele.</p>
${table(['Electrolit', 'Unde îl găsești', 'Pe etichetele noastre'], [
  ['Sodiu', 'sarea de bucătărie, alimentele gata făcute', 'Cluster Bomb: 366 mg pe porție'],
  ['Clorură', 'tot sarea (clorură de sodiu)', 'Cluster Bomb: 483 mg pe porție (60,4% VNR)'],
  ['Potasiu', 'cartofi, leguminoase, legume, fructe', 'Cluster Bomb: 369 mg pe porție; Potassium Complex: 324 mg la 3 capsule'],
  ['Magneziu', 'semințe, nuci, cereale integrale', 'Potassium Complex: 240 mg la 3 capsule (63,9% VNR)'],
  ['Calciu', 'lactate, unele ape minerale', 'nu apare în aceste două produse'],
])}
<p>Despre fiecare am scris separat: <a href="/blogs/news/sarea-si-retentia-de-apa-cat-sodiu">cât sodiu e prea mult</a> și <a href="/blogs/news/potasiu-si-retentia-de-apa">ce face potasiul</a>.</p>

<h2 id="transpiratie">Ce pierzi prin transpirație</h2>
<p>Prin transpirație pierzi apă și electroliți, în primul rând sodiu, iar cantitatea diferă mult de la un om la altul și de la o zi la alta.</p>
<p>O sinteză despre transpirația la sportivi arată că ritmul transpirației și concentrația de sodiu din ea depind de intensitatea efortului, de căldură, de aclimatizare, de mărimea corpului, de sex și de alimentație. Cea mai simplă metodă de a-ți estima pierderea de apă este diferența de greutate dinainte și de după antrenament (${pubmed('28332116', 'Baker, 2017')}).</p>
<p>Cifrele mari apar doar în condiții grele. O sinteză despre nevoile de lichide ale sportivilor estimează că, la sportivii activi expuși la căldură, pierderile zilnice pot ajunge la 4–10 litri de apă și 3.500–7.000 mg de sodiu (${pubmed('22150427', 'Shirreffs și Sawka, 2011')}). O oră de forță într-o sală răcoroasă este departe de aceste valori.</p>

${productBox(CB, 'Băutură de antrenament cu minerale: o porție de 30 g are 366 mg de sodiu, 369 mg de potasiu (18,5% VNR) și 483 mg de clorură, plus 19,9 g de carbohidrați. Se amestecă cu 300–400 ml de apă.', 'Vezi Cluster Bomb')}

<h2 id="cand-se-iau">Electroliți: când se iau</h2>
<p>Electroliții se iau atunci când ai ce înlocui: în timpul unui efort lung cu multă transpirație și după el. În restul timpului, îi primești din mese.</p>
<p>Poziția Colegiului American de Medicină Sportivă (ACSM) împarte lucrurile în trei momente (${pubmed('17277604', 'Sawka și colab., 2007')}):</p>
<ul>
  <li><strong>Înainte:</strong> scopul este să începi hidratat și cu electroliții în limite normale. Dacă e nevoie, începi să bei cu câteva ore înainte, pe lângă mesele obișnuite.</li>
  <li><strong>În timpul efortului:</strong> scopul este să nu pierzi prin transpirație mai mult de 2% din greutate și să eviți schimbările mari ale echilibrului electrolitic. Băuturile cu electroliți și carbohidrați pot avea avantaje față de apă în anumite situații.</li>
  <li><strong>După:</strong> scopul este să înlocuiești apa și electroliții pierduți. Cât de repede trebuie să o faci depinde de cât ai pierdut și de când ai următorul antrenament.</li>
</ul>

<h2 id="inainte-sau-dupa">Înainte sau după antrenament</h2>
<p>Dacă trebuie să alegi un singur moment, electroliții contează mai mult în timpul efortului lung și după el decât înainte.</p>
${table(['Moment', 'Ce faci', 'Când are sens un produs cu electroliți'], [
  ['Înainte', 'mănânci normal, cu sare, și bei apă', 'rar; mesele obișnuite acoperă de regulă nevoia'],
  ['În timpul', 'bei treptat, pe parcurs', 'efort de peste o oră, căldură, transpirație abundentă'],
  ['După', 'bei mai mult decât ai pierdut, cu o masă sărată sau o băutură cu sodiu', 'când ai alt antrenament în aceeași zi sau a doua zi dimineață'],
])}
<p>De ce contează sodiul după efort: într-un studiu pe 12 bărbați, deshidratați prin efort cu aproximativ 2% din greutate, cei care au băut o băutură cu mai mult sodiu au eliminat mai puțină urină în orele următoare. Autorii au concluzionat că, pentru a reface echilibrul, trebuie băut un volum mai mare decât cel pierdut, iar fără destul sodiu o bună parte din apă se elimină (${pubmed('8897383', 'Shirreffs și colab., 1996')}). Limitele: 12 bărbați, în laborator.</p>
<p>Dacă nu te grăbești, nu ai nevoie de nimic special: aceeași sinteză despre nevoile sportivilor arată că apa și sodiul se pot înlocui prin mâncarea și băutura obișnuite, când nu există urgență pentru refacere (${pubmed('22150427', 'Shirreffs și Sawka, 2011')}).</p>

<h2 id="cine-are-nevoie">Electroliți pentru sportivi: cine are nevoie și cine nu</h2>
<p>Au nevoie de un produs cu electroliți mai ales sportivii cu eforturi lungi sau repetate, la căldură; la un antrenament de forță de o oră, mesele și apa ajung de regulă.</p>
<ul>
  <li><strong>Are sens:</strong> alergare, ciclism, fotbal sau alte eforturi de peste o oră; antrenamente vara, în săli neclimatizate; două antrenamente în aceeași zi.</li>
  <li><strong>De regulă nu e nevoie:</strong> o oră de sală cu pauze între serii, într-un spațiu răcoros, cu o masă normală înainte și după.</li>
  <li><strong>Întrebi întâi medicul:</strong> dacă ai probleme renale, tensiune mare sau un tratament care reține potasiul ori sodiul.</li>
</ul>
<p>Mai multă apă nu înseamnă automat mai bine. O sinteză despre hiponatremia asociată efortului (sodiu prea scăzut în sânge) arată că cea mai frecventă cauză este băutul în exces, peste senzația de sete (${pubmed('28316971', 'Hew-Butler și colab., 2017')}). Bei după sete și după cât ai transpirat, nu după un număr fix de litri.</p>
<p>Câți carbohidrați și câtă apă pe oră la efort lung am calculat în articolul <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">Antrenamente de peste 90 de minute</a>.</p>

<h2 id="eticheta">Ce scrie pe etichetă și ce mențiuni permite UE</h2>
<p>Pe un produs cu electroliți citești miligramele din fiecare mineral pe porție și în câtă apă se amestecă; cuvântul „electroliți” singur nu spune nimic.</p>
<p>În UE există două mențiuni pentru băuturile de acest tip (${REG}): „Soluțiile carbohidrați-electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” și „Soluțiile carbohidrați-electroliți cresc absorbția de apă în timpul exercițiilor fizice”. Se pot folosi doar dacă băutura are 80–350 kcal/L din carbohidrați, sodiu între 460 și 1.150 mg/L și o osmolalitate de 200–330 mOsm/kg.</p>
<p>Pentru <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> nu folosim aceste mențiuni: eticheta nu declară osmolalitatea, iar la 300 ml de apă sodiul ajunge la aproximativ 1.220 mg/L, peste limită (calcul: 366 mg ÷ 0,3 L). Osmolalitatea arată cât de concentrată este băutura față de sânge.</p>
<p>Mențiunile pe care produsele le îndeplinesc țin de minerale. Potasiul contribuie la funcționarea normală a sistemului muscular și a sistemului nervos: Cluster Bomb are 369 mg pe porție, <a href="/products/potassium-complex-80-caps">Potassium Complex</a> are 324 mg la 3 capsule. Magneziul contribuie la echilibrul electrolitic: Potassium Complex aduce 240 mg, adică 63,9% din VNR.</p>
<p>Celelalte băuturi de antrenament sunt în colecția <a href="/collections/suplimente-intra-workout">Intra-workout</a>.</p>

${productBox(K, 'Electroliți în capsule, pentru fiecare zi: 324 mg de potasiu și 240 mg de magneziu la 3 capsule, de preferat în timpul mesei. Nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Vezi Potassium Complex')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Electroliți: ce sunt?</h3>
<p>Minerale care, dizolvate în apă, poartă sarcină electrică: sodiu, potasiu, clorură, magneziu și calciu. Le iei din mâncare și din sare și le pierzi prin transpirație și urină.</p>
<h3>Electroliți: când se iau?</h3>
<p>În timpul unui efort lung cu multă transpirație și după el, împreună cu apa. În zilele obișnuite, mesele acoperă de regulă nevoia (${pubmed('22150427', 'Shirreffs și Sawka, 2011')}).</p>
<h3>Electroliții se iau înainte sau după antrenament?</h3>
<p>Mai ales în timpul efortului lung și după el. Înainte, scopul este doar să începi hidratat, cu mesele și apa obișnuite (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<h3>Au nevoie sportivii de electroliți?</h3>
<p>Cei cu eforturi de peste o oră, la căldură sau cu două antrenamente pe zi, da. La o oră de forță într-o sală răcoroasă, apa și o masă normală ajung de regulă.</p>
<h3>Pot să iau prea mulți electroliți?</h3>
<p>Da. Respecți doza de pe etichetă și aduni toate produsele din zi. Dacă ai probleme renale sau iei un tratament care reține potasiul, întrebi medicul înainte.</p>`;

const SOURCES = sources([
  src('American College of Sports Medicine; Sawka MN, Burke LM, Eichner ER și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  src('Baker LB. Sweating Rate and Sweat Sodium Concentration in Athletes: A Review of Methodology and Intra/Interindividual Variability. Sports Med. 2017;47(Suppl 1):111-128.', '28332116', '10.1007/s40279-017-0691-5'),
  src('Shirreffs SM, Sawka MN. Fluid and electrolyte needs for training, competition, and recovery. J Sports Sci. 2011;29 Suppl 1:S39-46.', '22150427', '10.1080/02640414.2011.614269'),
  src('Shirreffs SM, Taylor AJ, Leiper JB, Maughan RJ. Post-exercise rehydration in man: effects of volume consumed and drink sodium content. Med Sci Sports Exerc. 1996;28(10):1260-71.', '8897383', '10.1097/00005768-199610000-00009'),
  src('Hew-Butler T, Loi V, Pani A, Rosner MH. Exercise-Associated Hyponatremia: 2017 Update. Front Med (Lausanne). 2017;4:21.', '28316971', '10.3389/fmed.2017.00021'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Ce bei și ce mănânci când antrenamentul trece de o oră și jumătate.' },
  { handle: 'magneziu-sportivi-necesar-pierderi-prin-transpiratie', title: 'Magneziu sportivi: necesar și pierderi prin transpirație', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-sportivi-necesar-pierderi-prin-transpiratie-din-sedinta-foto-sala-antrenament-biceps-gantera-1.jpg?v=1795755853', summary: 'Cât magneziu pierzi la efort și ce arată studiile.' },
]);

const META = {
  handle: 'electroliti-ce-sunt-cand-se-iau',
  title: 'Electroliți: ce sunt, când se iau și cine are nevoie de ei',
  seoTitle: 'Electroliți: ce sunt și când se iau la antrenament',
  seoDesc: 'Electroliți: ce sunt (sodiu, potasiu, clorură, magneziu, calciu), când se iau, înainte sau după antrenament, și care sportivi au nevoie de ei.',
  summary: 'Electroliții sunt minerale care, dizolvate în apa din corp, poartă sarcină electrică: sodiu, potasiu, clorură, magneziu și calciu. Se pierd prin transpirație, mai ales sodiul. Un produs cu electroliți are sens în timpul efortului lung și după el, la căldură sau când ai două antrenamente apropiate; la o oră de sală, mesele și apa ajung de regulă.',
  keyword: 'electroliți',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:ce-este:electroliti'],
  imageAlt: '',
  intrebariRadar: ['Electroliți: ce sunt?', 'Electroliți: când se iau?', 'Electroliții se iau înainte sau după antrenament?', 'Au nevoie sportivii de electroliți?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'cramp', 'umfl', 'beneficii', 'rezultate', 'sursă de energie', 'energie rapidă', 'izotonică prime'], ['cramp', 'beneficii', 'energie', 'performanț']);
