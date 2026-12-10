// Lotul 7 (10.12.2026), extinderea a doua, nr. 70: articol NOU. Căutări Google: „bcaa în timpul antrenamentului”, „suplimente în timpul antrenamentului”.
// Handle verificat azi în Admin API: nu există.
// Anti-dublură (citite azi): bcaa-ce-sunt-si-beneficii (ce sunt, rapoarte, efecte secundare), bcaa-vs-eaa, bcaa-doza-si-cand-se-iau (pragul de leucină,
//   glutamină), cum-combini-bcaa, bcaa-pudra-cum-alegi (lot 6, programat 16.12: eticheta), ce-este-intra-workout (băutura cu carbohidrați),
//   intra-workout-doza-carbohidrati-antrenament, aminoacizi-esentiali-dozaj (EAA: momentul). Niciunul nu răspunde direct la „BCAA în timpul
//   antrenamentului”. Unghi: doar momentul „în timpul”, ce spune eticheta, ce au măsurat studiile făcute cu BCAA băuți în timpul efortului și ce
//   alternative ai în sticlă (apă, EAA, carbohidrați). Restul se leagă, nu se repetă.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   recovery-bcaa-500g (stoc 40): 62 de porții de 8 g; BCAA 4:1:1 7100 mg (L-leucină 4733,4 mg, L-izoleucină 1183,3 mg, L-valină 1183,3 mg),
//     vitamina B6 1,5 mg (106% VNR), 28,2 kcal, 0,0 g carbohidrați; 8 g cu cantitatea dorită de apă, de 2–4 ori pe zi; „înainte, în timpul sau după
//     antrenament ori oricând în timpul zilei”; nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare; arome Cherry, Pear.
//   eaa-aminoacizi-esentiali (stoc 310): 6 g = 5350 mg (8 aminoacizi esențiali; L-leucină 1070 mg), 21,4 kcal, 0 g carbohidrați; 1–3 ori pe zi; eticheta:
//     între mese, cu 30–45 de minute înainte de antrenament sau imediat după; conține fenilalanină.
//   cluster-bomb-1000g (stoc 145): 30 g = 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal, 2400 mg mix de aminoacizi esențiali (L-leucină 480 mg),
//     2400 mg creatină monohidrată, 2400 mg L-citrulină, sodiu 366 mg, potasiu 369 mg; 300–400 ml apă, pe parcursul antrenamentului.
//   nitrox-no-stim: BCAA 2:1:1 4000 mg per porție de 22 g (pentru regula „nu dubla”).
// Mențiuni (Reg. 432/2012, text RO citit azi de pe publications.europa.eu/resource/celex/32012R0432): BCAA / leucina NU apar. Vitamina B6:
//   „Vitamina B6 contribuie la metabolismul normal al proteinelor și al glicogenilor” (formularea din textul oficial; cel puțin 15% VNR).
//   Mențiunea pentru soluțiile carbohidrați – electroliți NU se atribuie Cluster Bomb (eticheta nu declară osmolalitatea).
// PMID-uri verificate azi (esummary + rezumat): 9124069 (Blomstrand 1997), 28638350 (Jackman 2017), 30938579 (Fedewa 2019), 37800468 (Ferrando 2023).
//   Din bibliotecă: 28852372 (Wolfe 2017), 24791914 (Jeukendrup 2014).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const BCAA = { handle: 'recovery-bcaa-500g', title: 'Aminoacizi Recovery BCAA 4:1:1 – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_RECOVERYBCAA_Cherry_500g_front.jpg?v=1794828908' };
const CLUSTER = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };

const SHORT = shortBox([
  'BCAA în timpul antrenamentului: se pot bea, iar eticheta Recovery BCAA permite orice moment al zilei.',
  'BCAA nu au mențiuni de sănătate autorizate în UE, iar datele de până acum nu arată că momentul „în timpul” ar aduce ceva în plus.',
  'Dacă mănânci destule proteine, primești deja cei trei aminoacizi din mâncare.',
  'La antrenamente lungi, carbohidrații și sărurile minerale au mai mult rost în sticlă decât aminoacizii.',
]);

const BODY = `<p><strong>Da, BCAA se pot lua în timpul antrenamentului: o porție amestecată în apă, băută treptat, printre serii. Eticheta Recovery BCAA permite orice moment: înainte, în timpul sau după antrenament. BCAA nu au însă mențiuni de sănătate autorizate în UE, iar datele de până acum nu arată un avantaj al acestui moment. Rostul lor practic este o băutură cu gust, fără carbohidrați.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile pudre de aminoacizi. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#se-iau">Se iau BCAA în timpul antrenamentului</a></li>
  <li><a href="#eticheta">Ce scrie pe eticheta Recovery BCAA</a></li>
  <li><a href="#studii">Ce au măsurat studiile cu BCAA băuți în timpul efortului</a></li>
  <li><a href="#ce-bei">Suplimente în timpul antrenamentului: ce poți pune în sticlă</a></li>
  <li><a href="#cand-altceva">Când alegi EAA sau carbohidrați în loc de BCAA</a></li>
  <li><a href="#cum">Cum îi bei, practic</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="se-iau">Se iau BCAA în timpul antrenamentului</h2>
<p>BCAA se pot lua în timpul antrenamentului, dar nu este un moment mai bun decât altele. Cei trei aminoacizi (leucina, izoleucina și valina) ajung în sânge și dintr-o masă cu proteine mâncată cu câteva ore înainte.</p>
<p>În ${REG} nu există nicio mențiune de sănătate pentru BCAA sau pentru leucină, deci unei astfel de băuturi nu i se poate atribui un efect asupra mușchilor sau a oboselii. Ce sunt BCAA și ce înseamnă rapoartele am explicat în <a href="/blogs/news/bcaa-ce-sunt-si-beneficii">BCAA: ce este și ce fac aminoacizii ramificați</a>.</p>
<p>Motivul cinstit pentru care mulți îi beau la sală este practic: o băutură aromată, fără zahăr, cu care bei mai ușor apă pe parcursul unei ore.</p>

${productBox(BCAA, 'BCAA 4:1:1 cu vitamina B6: 7100 mg de aminoacizi cu catenă ramificată pe porția de 8 g, din care 4733,4 mg L-leucină; 28,2 kcal și 0 g carbohidrați. Tub de 500 g, 62 de porții, arome Cherry și Pear.', 'Vezi Recovery BCAA')}

<h2 id="eticheta">Ce scrie pe eticheta Recovery BCAA</h2>
<p>Eticheta <a href="/products/recovery-bcaa-500g">Recovery BCAA</a> lasă momentul la alegerea ta: 8 g (aproximativ 2 măsuri) cu cantitatea dorită de apă, de 2–4 ori pe zi, înainte, în timpul sau după antrenament ori oricând în timpul zilei.</p>
<ul>
  <li><strong>Per porție de 8 g:</strong> 7100 mg BCAA în raport 4:1:1, adică 4733,4 mg L-leucină, 1183,3 mg L-izoleucină și 1183,3 mg L-valină.</li>
  <li><strong>Vitamina B6:</strong> 1,5 mg (106% VNR). Mențiunea autorizată: „Vitamina B6 contribuie la metabolismul normal al proteinelor și al glicogenilor” (${REG}).</li>
  <li><strong>Calorii și carbohidrați:</strong> 28,2 kcal și 0,0 g carbohidrați.</li>
  <li><strong>Atenționări:</strong> a nu se depăși doza recomandată pentru consumul zilnic; nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare.</li>
</ul>

<h2 id="studii">Ce au măsurat studiile cu BCAA băuți în timpul efortului</h2>
<p>Studiile în care BCAA au fost băuți chiar în timpul efortului sunt puține, mici și făcute mai ales pe anduranță, nu la sală. Într-un studiu pe 7 cicliști antrenați, cu rezervele de glicogen scăzute din seara dinainte, o băutură cu BCAA în timpul a 60 de minute de pedalat a fost asociată cu un efort perceput cu 7% mai mic și cu o oboseală mentală percepută cu 15% mai mică decât la placebo. Performanța fizică din ultimele 20 de minute, pedalate la maximum, nu a diferit (${pubmed('9124069', 'Blomstrand și colab., 1997')}). Limitele: șapte oameni, un sport de anduranță, o situație pregătită special.</p>
<p>La antrenamentul cu greutăți, datele privesc momentul de după: la 10 bărbați antrenați, 5,6 g de BCAA băuți imediat după efort au crescut sinteza proteinelor miofibrilare cu 22% față de placebo, în patru ore (${pubmed('28638350', 'Jackman și colab., 2017')}). O recenzie a studiilor pe oameni atrage însă atenția că BCAA luați singuri nu pot susține un răspuns anabolic real, pentru că lipsesc ceilalți aminoacizi esențiali (${pubmed('28852372', 'Wolfe, 2017')}).</p>
<p>O meta-analiză a 8 studii a găsit că durerea musculară de după efort a fost mai mică la cei care au primit BCAA decât la placebo (${pubmed('30938579', 'Fedewa și colab., 2019')}). Datele vin de la doar 61 de participanți, iar comparația este cu placebo, nu cu o masă cu proteine. Dacă ai dureri care nu trec, mergi la medic.</p>

<h2 id="ce-bei">Suplimente în timpul antrenamentului: ce poți pune în sticlă</h2>
<p>În timpul antrenamentului poți bea patru lucruri: apă, o băutură cu BCAA, una cu EAA sau una cu carbohidrați și săruri minerale. Alegi după durata antrenamentului și după ce ai mâncat înainte.</p>
${table(['Ce bei', 'Ce aduce o porție', 'Când are rost', 'Mențiune autorizată în UE'], [
  ['Apă', 'lichid', 'la orice antrenament; de regulă ajunge la o oră de sală', 'doar pentru apă, la cel puțin 2 litri pe zi din toate sursele'],
  ['Recovery BCAA (8 g)', '7100 mg BCAA, 28,2 kcal, 0 g carbohidrați', 'vrei gust fără carbohidrați', 'niciuna pentru BCAA'],
  ['EAA (6 g)', '5350 mg, opt aminoacizi esențiali, 21,4 kcal', 'ai mâncat demult și vrei toți aminoacizii esențiali', 'niciuna pentru EAA'],
  ['Cluster Bomb (30 g)', '19,9 g carbohidrați, 366 mg sodiu, 369 mg potasiu, 2400 mg aminoacizi esențiali', 'antrenamente lungi sau două sesiuni pe zi', 'nu îi atribuim una: eticheta nu declară osmolalitatea'],
])}
<p>Ce este o băutură intra-workout și cui îi folosește am scris pe larg în <a href="/blogs/news/ce-este-intra-workout">intra-workout: ce este și când are sens</a>.</p>

<h2 id="cand-altceva">Când alegi EAA sau carbohidrați în loc de BCAA</h2>
<p>Alegi altceva decât BCAA atunci când îți lipsește fie proteina, fie energia: EAA aduc și ceilalți aminoacizi esențiali, iar carbohidrații aduc calorii pentru antrenamentele lungi.</p>
<p><strong>EAA.</strong> Poziția Societății Internaționale de Nutriție Sportivă (ISSN) notează că aminoacizii esențiali în formă liberă cresc rapid concentrația lor în sânge (${pubmed('37800468', 'Ferrando și colab., 2023')}). O porție de <a href="/products/eaa-aminoacizi-esentiali">EAA</a> are 5350 mg, din care 1070 mg L-leucină. Eticheta ei recomandă alt moment: între mese, cu 30–45 de minute înainte de antrenament sau imediat după. Momentele sunt comparate în <a href="/blogs/news/aminoacizi-esentiali-dozaj">când se iau EAA</a>, iar diferențele dintre cele două pudre în <a href="/blogs/news/bcaa-vs-eaa">BCAA vs EAA</a>.</p>
<p><strong>Carbohidrații.</strong> Recomandările se scalează după durată: la aproximativ o oră ajung cantități mici, iar la 2–3 ore se ajunge până la 60 g pe oră (${pubmed('24791914', 'Jeukendrup, 2014')}). <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați pe porția de 30 g și se bea pe parcursul antrenamentului, în 300–400 ml de apă. Calculul pe ore este în <a href="/blogs/news/intra-workout-doza-carbohidrati-antrenament">doza de carbohidrați intra-workout</a>.</p>

<h2 id="cum">Cum îi bei, practic</h2>
<p>Amesteci o porție în apă înainte să intri în sală și bei câteva înghițituri între serii, până la final.</p>
<ol>
  <li><strong>Porția:</strong> 8 g de Recovery BCAA; eticheta spune „cu cantitatea dorită de apă”, deci o sticlă obișnuită de sală e potrivită.</li>
  <li><strong>Totalul zilei:</strong> porția de la antrenament intră în cele 2–4 porții de pe etichetă.</li>
  <li><strong>Fără dubluri:</strong> o porție de <a href="/products/nitrox-no-stim">Nitrox No-Stim</a> are deja 4000 mg de BCAA 2:1:1, iar Cluster Bomb are 2400 mg de aminoacizi esențiali. Dacă le iei, nu mai ai de ce să adaugi încă o pudră.</li>
  <li><strong>Mâncarea întâi:</strong> dacă îți atingi ținta de proteine din mese, BCAA rămân o alegere de gust, nu o nevoie.</li>
</ol>

${productBox(CLUSTER, 'Băutură pentru timpul antrenamentului: 19,9 g de carbohidrați din Cluster Dextrin™, 2400 mg de aminoacizi esențiali, 366 mg de sodiu și 369 mg de potasiu pe porția de 30 g. Conține și 2400 mg de creatină monohidrată. 33 de porții.', 'Vezi Cluster Bomb')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Se pot lua BCAA în timpul antrenamentului?</h3>
<p>Da. Eticheta Recovery BCAA permite 8 g în apă înainte, în timpul sau după antrenament, de 2–4 ori pe zi. Datele de până acum nu arată că momentul „în timpul” ar fi mai bun decât celelalte.</p>
<h3>Ce suplimente iei în timpul antrenamentului?</h3>
<p>La o oră de sală, apa ajunge de regulă. La antrenamente lungi are rost o băutură cu carbohidrați și săruri minerale. BCAA sau EAA sunt opționale și nu au mențiuni de sănătate autorizate în UE.</p>
<h3>BCAA sau EAA în timpul antrenamentului?</h3>
<p>EAA aduc opt aminoacizi esențiali, BCAA doar trei. Dacă ai mâncat proteine cu câteva ore înainte, diferența practică este mică și alegi după gust și după etichetă.</p>
<h3>Câte grame de BCAA iei în timpul antrenamentului?</h3>
<p>O porție de pe etichetă: la Recovery BCAA, 8 g de pudră, adică 7100 mg de BCAA. Nu depăși numărul de porții zilnice indicat.</p>
<h3>BCAA în timpul antrenamentului pe stomacul gol?</h3>
<p>Se pot bea, dar nu țin loc de masă: BCAA sunt trei aminoacizi, nu o proteină completă. Dacă te antrenezi nemâncat des, o masă sau un shake proteic după antrenament contează mai mult.</p>

<p>BCAA, EAA și glutamina sunt în colecția <a href="/collections/aminoacizi">Aminoacizi</a>.</p>`;

const SOURCES = sources([
  src('Blomstrand E și colab. Influence of ingesting a solution of branched-chain amino acids on perceived exertion during exercise. Acta Physiol Scand. 1997;159(1):41-9.', '9124069', '10.1046/j.1365-201X.1997.547327000.x'),
  src('Jackman SR și colab. Branched-Chain Amino Acid Ingestion Stimulates Muscle Myofibrillar Protein Synthesis following Resistance Exercise in Humans. Front Physiol. 2017;8:390.', '28638350', '10.3389/fphys.2017.00390'),
  src('Wolfe RR. Branched-chain amino acids and muscle protein synthesis in humans: myth or reality? J Int Soc Sports Nutr. 2017;14:30.', '28852372', '10.1186/s12970-017-0184-9'),
  src('Fedewa MV și colab. Effect of branched-Chain Amino Acid Supplementation on Muscle Soreness following Exercise: A Meta-Analysis. Int J Vitam Nutr Res. 2019;89(5-6):348-356.', '30938579', '10.1024/0300-9831/a000543'),
  src('Ferrando AA și colab. International Society of Sports Nutrition Position Stand: Effects of essential amino acid supplementation on exercise and performance. J Int Soc Sports Nutr. 2023;20(1):2263409.', '37800468', '10.1080/15502783.2023.2263409'),
  src('Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. Sports Med. 2014;44 Suppl 1:S25-33.', '24791914', '10.1007/s40279-014-0148-z'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ce-este-intra-workout', title: 'Intra-workout: ce este, ce conține și când are sens', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cluster-bomb-intra-workout-sala-16x9.jpg?v=1795905164', summary: 'Băutura din timpul antrenamentului: ce conține și de la ce durată are rost.' },
  { handle: 'bcaa-ce-sunt-si-beneficii', title: 'BCAA: ce este, ce fac aminoacizii ramificați și efecte secundare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-bcaa-ce-este-recovery-bcaa-500g-complete-beginner-1781343293087.png?v=1781429414', summary: 'Cei trei aminoacizi cu lanț ramificat, rapoartele 2:1:1 și 4:1:1 și cine nu ar trebui să îi ia.' },
]);

const META = {
  handle: 'bcaa-in-timpul-antrenamentului',
  title: 'BCAA în timpul antrenamentului: se iau și la ce folosesc',
  seoTitle: 'BCAA în timpul antrenamentului: se iau sau nu?',
  seoDesc: 'BCAA în timpul antrenamentului: ce scrie pe etichetă, ce au măsurat studiile și când au mai mult rost EAA, carbohidrații sau doar apa din sticlă.',
  summary: 'BCAA se pot lua în timpul antrenamentului: o porție în apă, băută printre serii; eticheta Recovery BCAA permite orice moment. BCAA nu au mențiuni de sănătate autorizate în UE, iar studiile nu arată un avantaj al acestui moment. La antrenamente lungi, carbohidrații și sărurile minerale au mai mult rost în sticlă.',
  keyword: 'bcaa în timpul antrenamentului',
  tags: ['Aminoacizi', 'hub:aminoacizi', 'intent:dozaj-si-cand-se-ia:bcaa-in-timpul-antrenamentului'],
  imageAlt: '',
  intrebariRadar: [
    'bcaa în timpul antrenamentului',
    'suplimente în timpul antrenamentului',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'anti-catabolic', 'anticatabolic', 'protejează mușchii', 'previne', 'scapă de', 'energie rapidă'], ['cel mai bun', 'garantat', 'previne']);
