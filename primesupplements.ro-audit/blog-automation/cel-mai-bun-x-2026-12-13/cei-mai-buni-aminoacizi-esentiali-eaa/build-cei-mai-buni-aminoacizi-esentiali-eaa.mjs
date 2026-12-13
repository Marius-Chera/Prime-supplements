// 13.12.2026 – articol NOU „Cei mai buni aminoacizi esențiali EAA” (#6 din cel-mai-bun-x-2026-12-13/BRIEF.md).
// Model: blog-automation/cea-mai-buna-creatina-2026-12-13/. Unghi: criteriile + costul pe porție, la prețurile din 13.12.2026.
// NU repetă: aminoacizi-esentiali-ce-sunt (lista celor 9), aminoacizi-esentiali-dozaj (când se iau), bcaa-vs-eaa,
//   eaa-pudra-cum-alegi-aminoacizii-esentiali (programat 19.12 11:00, nu e legat ca să nu ducă la o pagină încă nepublicată).
// Fapte de produs: /products/<handle>.js + Admin API (status ACTIVE, stoc), citite pe 13.12.2026.
//   EAA: 175 lei, 83 porții de 6 g, 5350 mg EAA (8 aminoacizi, fără histidină), 1070 mg leucină, 0 g carbohidrați, 1–3 porții/zi.
//   Recovery BCAA: 120 lei (Pear fără stoc, Cherry în stoc), 62 porții de 8 g, 7100 mg BCAA 4:1:1, 1,5 mg B6.
//   Cluster Bomb: 220 lei, 33 porții de 30 g, 2400 mg EAA + 19,9 g carbohidrați + 2400 mg creatină + 2400 mg citrulină.
// Mențiuni: EAA nu au mențiune autorizată în UE (spus clar). Mențiunea pentru proteine doar ca informație despre alimentele
//   care îndeplinesc condiția, nu atribuită pudrei EAA.
// PMID verificate azi (get_article_metadata, rezumat citit): 37800468 (Ferrando 2023, poziția ISSN EAA; autori cu legături în
//   industrie), 28642676 (Jäger 2017, poziția ISSN proteine; 700–3000 mg leucină pe porție), 27053525 (Moberg 2016, 8 sportivi),
//   22451437 (Churchward-Venne 2012, 24 de bărbați).
// Poza principală: ședința foto Constanța, sedinta-foto-exterior-eaa-shaker-masura-1.jpg (NU packshot).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const PRETURI = { eaa: 175, bcaa: 120, cluster: 220 };
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const E = { handle: 'eaa-aminoacizi-esentiali', title: 'Aminoacizi esențiali EAA, tub de 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_EAA_Blueberry_500g_front_69ace7f5-a663-4032-97c8-c94138efaa5a.jpg?v=1794828862' };
const B = { handle: 'recovery-bcaa-500g', title: 'Aminoacizi Recovery BCAA 4:1:1, 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_RECOVERYBCAA_Cherry_500g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  `Cei mai buni aminoacizi esențiali sunt cei cu fiecare aminoacid scris pe etichetă în miligrame, cu leucina la vedere și cu un cost pe porție pe care îl poți plăti zilnic.`,
  `La odihnă, sinteza proteinelor musculare pornește de la 1,5–3 g de EAA și pare să atingă un platou pe la 15–18 g (${pubmed('37800468', 'Ferrando și colab., 2023')}).`,
  `O porție din EAA-ul nostru are 5350 mg din opt aminoacizi esențiali, dintre care 1070 mg leucină.`,
  `La prețurile din ${DATA}, porția de 6 g costă ${lei(PRETURI.eaa / 83)}; în UE, aminoacizii esențiali nu au nicio mențiune de sănătate autorizată.`,
]);

const BODY = `<p><strong>Cei mai buni aminoacizi esențiali (EAA) sunt cei care îți arată pe etichetă fiecare aminoacid în miligrame, au suficientă leucină în porție și un preț pe porție pe care îl poți susține. Dacă mănânci deja destule proteine, EAA sunt o comoditate, nu o obligație.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriii aminoacizi. Avem un interes în subiect, așa că în tabele sunt doar produsele noastre, cu prețul pe porție calculat la vedere, iar afirmațiile despre aminoacizi au sursa lângă ele.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cei mai buni aminoacizi esențiali”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă porția: EAA, BCAA și intra-workout</a></li>
  <li><a href="#pentru-cine">EAA sau proteină: pentru cine are sens</a></li>
  <li><a href="#cum-folosesti">Cum folosești EAA și cât ține un tub</a></li>
  <li><a href="#mentiune">Ce poți aștepta: ce spune UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cei mai buni aminoacizi esențiali”</h2>
<p>Aminoacizii esențiali sunt cei pe care organismul nu îi poate produce și pe care îi ia din mâncare. Un supliment EAA îi aduce sub formă liberă, fără restul proteinei, într-o pudră care se dizolvă în apă.</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă (ISSN) din 2023 spune că EAA liberi cresc repede nivelul de aminoacizi din sânge și pornesc sinteza proteinelor musculare. La odihnă, efectul apare de la doze mici, de 1,5–3 g, și pare să se oprească în jur de 15–18 g; pentru asta nu sunt necesari și aminoacizii neesențiali (${pubmed('37800468', 'Ferrando și colab., 2023')}). Limita lucrării: o parte dintre autori au legături cu industria suplimentelor, iar multe date vin din studii scurte, de laborator.</p>
<p>Așadar „cel mai bun” nu înseamnă cel mai scump sau cu cele mai multe ingrediente. Înseamnă o formulă completă, scrisă clar, într-o doză care are sens pentru tine. Lista celor nouă aminoacizi și alimentele în care se găsesc sunt în <a href="/blogs/news/aminoacizi-esentiali-ce-sunt">aminoacizi esențiali: ce sunt și lista celor 9</a>.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>Ce aminoacizi sunt în formulă.</strong> Numără aminoacizii esențiali de pe etichetă. Formula noastră are opt: leucină, valină, izoleucină, lizină, fenilalanină, treonină, metionină și triptofan. Histidina, al nouălea, nu este inclusă, iar noi o spunem deschis.</li>
  <li><strong>Miligramele pentru fiecare aminoacid.</strong> O etichetă bună nu ascunde cantitățile într-un „amestec brevetat”. La EAA-ul nostru, fiecare aminoacid are cifra lui pe tub.</li>
  <li><strong>Leucina pe porție.</strong> Poziția ISSN despre proteine recomandă ca o porție de proteine să aducă 700–3000 mg de leucină, alături de toți aminoacizii esențiali (${pubmed('28642676', 'Jäger și colab., 2017')}). O porție de EAA are 1070 mg.</li>
  <li><strong>Ce mai conține pudra.</strong> Verifici carbohidrații, îndulcitorii și atenționările. Porția noastră are 21,4 kcal, 0,00 g carbohidrați și conține fenilalanină.</li>
  <li><strong>Prețul pe porție și pe gramul de aminoacizi.</strong> Împarți prețul la numărul de porții, apoi la gramele de aminoacizi din porție. Așa compari corect două tuburi de mărimi diferite.</li>
</ol>

${productBox(E, 'Opt aminoacizi esențiali, 5350 mg pe porția de 6 g, dintre care 1070 mg L-leucină. Tub de 500 g cu 83 de porții, 0,00 g carbohidrați, patru arome.', 'Vezi aminoacizii EAA')}

<h2 id="cost">Cât costă porția: EAA, BCAA și intra-workout</h2>
<p>Am pus în tabel cele trei produse ale noastre care conțin aminoacizi esențiali, cu prețurile din ${DATA}. Prețul actual este cel de pe pagina fiecărui produs.</p>
${table(['Produs', 'Aminoacizi pe porție', 'Porții', 'Preț', 'Cost pe porție', 'Cost pe 1 g de aminoacizi'], [
  ['<a href="/products/eaa-aminoacizi-esentiali">Aminoacizi esențiali EAA, 500 g</a>', '5350 mg (8 aminoacizi esențiali), 1070 mg leucină', '83', `${PRETURI.eaa} lei`, lei(PRETURI.eaa / 83), lei(PRETURI.eaa / 83 / 5.35)],
  ['<a href="/products/recovery-bcaa-500g">Recovery BCAA 4:1:1, 500 g</a>', '7100 mg (doar 3: leucină, izoleucină, valină), 4733 mg leucină', '62', `${PRETURI.bcaa} lei`, lei(PRETURI.bcaa / 62), lei(PRETURI.bcaa / 62 / 7.1)],
  ['<a href="/products/cluster-bomb-1000g">Cluster Bomb, 1 kg</a>', '2400 mg (8 aminoacizi esențiali), plus 19,9 g carbohidrați, 2400 mg creatină și 2400 mg L-citrulină', '33', `${PRETURI.cluster} lei`, lei(PRETURI.cluster / 33), 'nu se compară direct'],
])}
<p>Cum citești tabelul: BCAA iese mai ieftin pe gram, dar are doar trei aminoacizi din opt. Cluster Bomb e o băutură de antrenament cu carbohidrați, deci costul ei acoperă și alte ingrediente. Dacă vrei aminoacizii esențiali compleți, comparația corectă rămâne EAA cu EAA.</p>

<h2 id="pentru-cine">EAA sau proteină: pentru cine are sens</h2>
<p>EAA au sens când vrei aminoacizi fără calorii în plus, într-o băutură pe care o bei între mese sau în jurul antrenamentului. Nu înlocuiesc proteinele din mâncare.</p>
<p>Un studiu pe 8 sportivi antrenați a comparat după antrenamentul de forță placebo, leucina, BCAA și EAA: semnalul de pornire a sintezei proteice a fost cel mai mare cu EAA la 90 de minute, iar la 180 de minute EAA și BCAA au ajuns la același nivel (${pubmed('27053525', 'Moberg și colab., 2016')}). Lotul a fost mic, iar semnalul din celulă nu este același lucru cu masa musculară câștigată.</p>
<p>Un alt studiu, pe 24 de bărbați, a găsit că o doză mică de proteine din zer, completată cu leucină sau cu ceilalți aminoacizi esențiali, a pornit sinteza la fel ca 25 g de proteine din zer; doar proteina întreagă a menținut-o crescută și la 3–5 ore după efort (${pubmed('22451437', 'Churchward-Venne și colab., 2012')}). De aceea, la sportivii cu care lucrăm, recomandăm întâi proteine suficiente din mese sau dintr-o pudră precum <a href="/products/prime-whey-2000g">Prime Whey</a>, iar EAA ca supliment, nu ca bază.</p>
${table(['Dacă vrei…', 'Alegi', 'De ce'], [
  ['toți cei opt aminoacizi esențiali, fără carbohidrați', '<a href="/products/eaa-aminoacizi-esentiali">EAA</a>', `5350 mg pe porție, ${lei(PRETURI.eaa / 83)} porția`],
  ['cea mai multă leucină pe leu', '<a href="/products/recovery-bcaa-500g">Recovery BCAA</a>', `4733 mg leucină pe porție, ${lei(PRETURI.bcaa / 62)} porția`],
  ['aminoacizi și carbohidrați în aceeași sticlă, la antrenamente lungi', '<a href="/products/cluster-bomb-1000g">Cluster Bomb</a>', '19,9 g carbohidrați și 2400 mg EAA pe porție'],
])}
<p>Diferențele dintre cele două tipuri de aminoacizi sunt explicate pe larg în <a href="/blogs/news/bcaa-vs-eaa">BCAA vs EAA</a>, iar combinațiile în <a href="/blogs/news/cum-combini-aminoacizii-esentiali">cum combini EAA cu BCAA</a>.</p>

<h2 id="cum-folosesti">Cum folosești EAA și cât ține un tub</h2>
<p>Conform etichetei, amesteci 2 măsuri (aproximativ 6 g) cu cantitatea dorită de apă, de 1–3 ori pe zi. Porția se bea între mese, cu 30–45 de minute înainte de antrenament sau imediat după.</p>
<ul>
  <li><strong>O porție pe zi:</strong> tubul de 500 g ține 83 de zile, adică ${lei(PRETURI.eaa / 83)} pe zi.</li>
  <li><strong>Trei porții pe zi (maximul de pe etichetă):</strong> tubul ține aproximativ 27 de zile, adică ${lei(PRETURI.eaa * 3 / 83)} pe zi.</li>
  <li><strong>Gust:</strong> patru arome (Peach Ice Tea, Blueberry, Strawberry &amp; Kiwi, Tropical), îndulcite cu sucraloză și acesulfam de potasiu.</li>
  <li><strong>Cui nu i se potrivește:</strong> eticheta exclude copiii și femeile în perioada de sarcină sau alăptare; produsul conține fenilalanină.</li>
</ul>
<p>Momentul din zi e detaliat în <a href="/blogs/news/aminoacizi-esentiali-dozaj">când se iau EAA</a>. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

${productBox(E, 'Aminoacizi esențiali EAA: 5350 mg pe porție, 83 de porții în tub, de 1–3 ori pe zi, conform etichetei.', 'Comandă EAA')}

<h2 id="mentiune">Ce poți aștepta: ce spune UE</h2>
<p>În UE, aminoacizii esențiali, ca și BCAA, nu au nicio mențiune de sănătate autorizată în lista oficială (${REG}). De aceea nu le promitem niciun efect: îți spunem ce conține porția, cât costă și ce au măsurat studiile citate mai sus.</p>
<p>Mențiunea autorizată pentru proteine, „proteinele contribuie la creșterea masei musculare”, se aplică alimentelor care îndeplinesc condiția de sursă de proteine, nu unui produs doar pentru că are aminoacizi. Dacă ai o afecțiune metabolică sau urmezi un tratament, întrebi medicul înainte.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care sunt cei mai buni aminoacizi esențiali?</h3>
<p>Cei cu fiecare aminoacid scris în miligrame pe etichetă, cu leucina la vedere și cu un preț pe porție rezonabil. Formula noastră are 5350 mg din opt aminoacizi esențiali pe porție, la ${lei(PRETURI.eaa / 83)} porția.</p>
<h3>EAA sau BCAA: ce aleg?</h3>
<p>EAA dacă vrei toți cei opt aminoacizi din formulă, BCAA dacă vrei mai multă leucină pe leu. Un studiu mic a văzut semnalul cel mai puternic cu EAA la 90 de minute după antrenament (${pubmed('27053525', 'Moberg și colab., 2016')}).</p>
<h3>Câte grame de EAA pe zi?</h3>
<p>Eticheta noastră indică 1–3 porții de 6 g pe zi, adică până la aproximativ 16 g de aminoacizi esențiali. Poziția ISSN notează un platou al efectului pe sinteza proteică în jur de 15–18 g, la odihnă (${pubmed('37800468', 'Ferrando și colab., 2023')}).</p>
<h3>Cât costă pe zi aminoacizii esențiali?</h3>
<p>La prețurile din ${DATA}, între ${lei(PRETURI.eaa / 83)} (o porție) și ${lei(PRETURI.eaa * 3 / 83)} (trei porții). Tubul de 500 g are 83 de porții.</p>
<h3>De ce nu are histidină EAA-ul vostru?</h3>
<p>Formula a fost gândită cu opt aminoacizi, iar histidina nu este în listă. O spunem pe pagina produsului și aici, ca să compari corect cu alte etichete.</p>

<p>Toate produsele cu aminoacizi sunt în colecția <a href="/collections/aminoacizi">Aminoacizi</a>.</p>`;

const SOURCES = sources([
  src('Ferrando AA și colab. International Society of Sports Nutrition Position Stand: Effects of essential amino acid supplementation on exercise and performance. J Int Soc Sports Nutr. 2023;20(1):2263409.', '37800468', '10.1080/15502783.2023.2263409'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Moberg M și colab. Activation of mTORC1 by leucine is potentiated by branched-chain amino acids and even more so by essential amino acids following resistance exercise. Am J Physiol Cell Physiol. 2016;310(11):C874-84.', '27053525', '10.1152/ajpcell.00374.2015'),
  src('Churchward-Venne TA și colab. Supplementation of a suboptimal protein dose with leucine or essential amino acids: effects on myofibrillar protein synthesis at rest and following resistance exercise in men. J Physiol. 2012;590(11):2751-65.', '22451437', '10.1113/jphysiol.2012.228833'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'aminoacizi-esentiali-ce-sunt', title: 'Aminoacizi esențiali (EAA): ce sunt, lista celor 9 și alimente', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-aminoacizi-eaa-aminoacizi-esentiali-how-to-1778477544241.png?v=1792128221', summary: 'Care sunt cei nouă aminoacizi esențiali și din ce alimente îi iei.' },
  { handle: 'bcaa-vs-eaa', title: 'BCAA vs EAA: diferențe și ce să alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/HILA_13_16_35_43_2090_cc4beccf-dba4-4ecc-9a76-ec4f00f50075.jpg?v=1791878227', summary: 'Trei aminoacizi sau opt: ce diferă între cele două formule.' },
]);

const META = {
  handle: 'cei-mai-buni-aminoacizi-esentiali-eaa',
  title: 'Cei mai buni aminoacizi esențiali EAA: criterii și cost',
  seoTitle: 'Cei mai buni aminoacizi esențiali EAA: cost pe porție',
  seoDesc: 'Cei mai buni aminoacizi esențiali EAA: fiecare aminoacid în mg pe etichetă și leucina la vedere. Criteriile și costul pe porție, la produsele noastre.',
  summary: 'Cei mai buni aminoacizi esențiali (EAA) sunt cei cu fiecare aminoacid scris în miligrame pe etichetă, cu suficientă leucină în porție și un preț pe porție pe care îl poți susține. Mai jos compari EAA, BCAA și intra-workout-ul nostru, cu costul calculat la vedere.',
  keyword: 'cei mai buni aminoacizi esențiali',
  tags: ['Aminoacizi', 'hub:aminoacizi', 'intent:cel-mai-bun:eaa'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-exterior-eaa-shaker-masura-1.jpg?v=1794336095',
  imageAlt: 'Aminoacizi esențiali EAA Prime Supplements, tub de 500 g, lângă un shaker în care se toarnă pudra, la ședința foto',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['nr. 1', 'refacere', 'energie', 'puritate'], ['refacere', 'energie', 'rezultat', 'beneficii', 'ieftin']);
