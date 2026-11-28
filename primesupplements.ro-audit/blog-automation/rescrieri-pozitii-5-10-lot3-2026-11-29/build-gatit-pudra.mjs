// Rescrierea articolului gatit-cu-pudra-proteica (29.11.2026), lotul 3, pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 697 afișări, poziția 4,5, 16 clicuri. Căutare vizibilă: „cum se consuma pudra proteica” (5, poz. 2,0).
// Intenție: cum gătești / coci cu pudră proteică (temperatură, rețete, greșeli) → răspuns direct în primul paragraf,
// H2 pentru „cum se consumă”, temperatură, ce face căldura cu proteina (studii), proporții, rețete, greșeli, FAQ.
// Fapte de produs: corpul vechi + Admin GraphQL (descrierile prime-whey-1000g și prime-whey-go, 29.11; /products/*.js a dat 429):
// Prime Whey 1 kg: concentrat proteic din zer, 33 de porții de 30 g, 24,4 g proteine/porție la Blueberry Vanilla (23–24 g la celelalte),
// 4,4 g carbohidrați la 100 g (Blueberry Vanilla), 1–4 porții pe zi, 150–200 ml apă sau lapte, șapte arome,
// ingrediente: concentrat proteic din zer, glicină, L-lizină, arome, sucraloză, acesulfam-K; alergeni: lapte (zer).
// Prime Whey Go: plic 30 g, 82 g proteine la 100 g, la bucată sau cutie cu 15 plicuri, șapte arome.
// Sfaturile de bucătărie (160–170 °C, cel mult o treime din făină, pudra după ce iei vasul de pe foc, caserolă închisă) vin din
// articolul vechi și sunt prezentate ca sfat practic, nu ca rezultat de studiu.
// Studii verificate cu esummary + efetch (rezumat) pe 29.11: 9772141, 35522150, 33996872, 28642676.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const PW = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };
const PG = { handle: 'prime-whey-go', title: 'Prime Whey Go – proteină din zer, plicuri 30 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH7.png?v=1794828955' };

const META = {
  handle: 'gatit-cu-pudra-proteica',
  id: 'gid://shopify/Article/1023312986487',
  title: 'Cum gătești cu pudră proteică: temperatură, rețete, greșeli',
  seoTitle: 'Cum gătești cu pudră proteică: temperatură și rețete',
  seoDesc: 'Cum gătești cu pudră proteică: la ce temperatură coci, câtă pudră pui în aluat, când o adaugi în terci și 4 rețete simple. Plus ce face căldura cu proteina',
  summary: 'Poți găti cu pudră proteică dacă respecți câteva reguli: coci la 160–170 °C, înlocuiești cel mult o treime din făină cu pudră, adaugi ingrediente umede și pui pudra în terci sau în băuturi calde abia după ce le-ai luat de pe foc. Căldura schimbă forma proteinei, dar aminoacizii rămân.',
  keyword: 'cum gătești cu pudră proteică',
  imageAlt: 'Cuplu zâmbitor în haine sport ține pahare cu shake într-o bucătărie modernă, lângă un blender și un bol cu fructe',
};

const SHORT = [
  'Pudra proteică se poate coace: căldura îi schimbă forma (denaturare), dar aminoacizii rămân în preparat.',
  'Coace la 160–170 °C și înlocuiește cel mult o treime din făină cu pudră, ca aluatul să nu iasă uscat sau cauciucat.',
  'În terci, cafea sau lapte cald pui pudra după ce iei vasul de pe foc; în lichid care fierbe face cocoloașe.',
  'O porție de 30 g de Prime Whey are 24,4 g de proteine la aroma Blueberry Vanilla și doar 4,4 g de carbohidrați la 100 g.',
];

const BODY = `<p><strong>Cum gătești cu pudră proteică? Pe scurt: o folosești ca pe un ingredient uscat, coci la 160–170 °C, înlocuiești cel mult o treime din făină cu pudră și adaugi destul lichid.</strong> În terci, cafea sau lapte cald, pui pudra abia după ce ai luat vasul de pe foc. Gătitul este sigur pentru proteină: căldura îi schimbă forma, dar aminoacizii rămân în preparat. Mai jos ai temperaturile, proporțiile, 4 rețete și greșelile pe care le vedem cel mai des la sportivii cu care lucrăm.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cum-se-consuma">Cum se consumă pudra proteică: în shake sau în mâncare</a></li>
  <li><a href="#caldura">Ce face căldura cu proteina: ce arată studiile</a></li>
  <li><a href="#temperatura">La ce temperatură coci cu pudră proteică</a></li>
  <li><a href="#proportii">Câtă pudră pui în aluat: regula „o treime”</a></li>
  <li><a href="#retete">4 rețete simple cu pudră proteică</a></li>
  <li><a href="#greseli">7 greșeli când gătești cu pudră proteică</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cum-se-consuma">Cum se consumă pudra proteică: în shake sau în mâncare</h2>
<p>Pudra proteică se consumă cel mai simplu ca shake: o măsură de 30 g în 150–200 ml de apă sau lapte, agitată în shaker. Așa scrie și pe eticheta Prime Whey, care recomandă 1–4 porții pe zi, în funcție de necesarul tău de proteine. Diferențele dintre cele două lichide le-am explicat separat, în articolul despre <a href="/blogs/news/shake-proteic-apa-lapte-diferente-alegi">shake-ul proteic cu apă sau cu lapte</a>.</p>
<p>A doua variantă este să pui pudra în mâncare: clătite, brioșe, terci sau iaurt. Totalul zilei rămâne reperul: pentru cei care se antrenează, Societatea Internațională de Nutriție Sportivă (ISSN) indică 1,4–2,0 g de proteine pe kg corp pe zi, cu 20–40 g pe masă, la 3–4 ore distanță, și pune pe primul loc alimentele întregi (${pubmed('28642676', 'Jäger și colab., 2017')}). Cât îți trebuie ție calculezi în articolul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi, pe kg</a>.</p>
${table(['Preparat', 'Când adaugi pudra', 'La ce fii atent'], [
  ['Shake', 'în lichidul rece sau la temperatura camerei', 'lichidul întâi, apoi pudra; agiți 10–15 secunde'],
  ['Terci de ovăz', 'după ce iei vasul de pe foc și îl lași 1–2 minute', 'adaugă 2–3 linguri de lapte, dacă se îngroașă'],
  ['Clătite', 'în aluat, înainte de prăjire', 'foc mediu; clătitele subțiri se fac în 1–2 minute pe fiecare parte'],
  ['Brioșe, prăjitură', 'în amestecul uscat, cu făina', 'cel mult o treime din făină; 160–170 °C'],
  ['Iaurt, budincă', 'amesteci direct, la rece', 'fără căldură, textura rămâne cremoasă'],
  ['Cafea, lapte cald', 'faci întâi o pastă cu puțin lichid rece', 'nu turna pudra direct în lichid care fierbe'],
])}

<h2 id="caldura">Ce face căldura cu proteina: ce arată studiile</h2>
<p>Căldura denaturează proteina: îi desface forma, ca la albușul care se întărește în tigaie. Aminoacizii rămân. Un exemplu clar vine de la ou: într-un studiu pe 5 voluntari, proteina din oul gătit a fost digerată și absorbită în proporție de 90,9%, față de 51,3% pentru oul crud (${pubmed('9772141', 'Evenepoel și colab., 1998')}). La ou, gătitul a crescut digestibilitatea.</p>
<p>Pentru zer, un studiu de laborator din 2022 a comparat izolatul proteic din zer nativ cu unul denaturat prin căldură, într-un model de digestie care imită stomacul și intestinul. Proteina denaturată s-a desfăcut mai repede, iar cantitatea de aminoacizi și peptide mici gata de absorbție a fost asemănătoare cu a celei native (${pubmed('35522150', 'Abrahamse și colab., 2022')}). Este un model de laborator, nu un test pe oameni.</p>
<p>Încălzirea foarte lungă e altă poveste. O recenzie din 2021 a găsit doar 4 studii pe adulți despre laptele tratat termic. Într-unul, pe 7 participanți, laptele încălzit la cuptor timp de 5 ore a dus la mai puțină lizină în sânge după masă. Autorii spun că studiile sunt puține și cu risc moderat sau mare de erori (${pubmed('33996872', 'Fatih și colab., 2021')}). Pentru bucătărie, regula practică rămâne: temperatură moderată și timp scurt.</p>

<p><img src="https://cdn.shopify.com/s/files/1/0917/5138/3415/files/HILA_13_13_31_59_0798_a601d4c4-d27e-42c6-90d9-5df985b156d3.jpg?v=1774256492&amp;width=1600" alt="Cutii Prime Whey Bourbon Vanilla și White Chocolate Raspberry în sala de forță, cu o femeie la frânghii în fundal" loading="lazy" style="max-width: 100%; height: auto; border-radius: 8px; margin: 20px 0;"></p>

<h2 id="temperatura">La ce temperatură coci cu pudră proteică</h2>
<p>Coace preparatele cu pudră proteică la 160–170 °C, puțin mai mult timp decât rețeta clasică. Este un sfat practic de bucătărie, nu un prag măsurat în laborator: la temperatură moderată, brioșele cresc uniform și rămân pufoase. Peste 180 °C, marginea se usucă înainte să se coacă mijlocul.</p>
<ul>
  <li><strong>Brioșe:</strong> 160–170 °C, în jur de 20–25 de minute; verifici cu o scobitoare.</li>
  <li><strong>Prăjitură în tavă:</strong> 160 °C; scoate-o când mijlocul abia s-a legat, pentru că se mai întărește la răcire.</li>
  <li><strong>Clătite:</strong> foc mediu, tigaie unsă ușor; focul mare le rumenește prea tare pe dinafară și le lasă crude înăuntru.</li>
</ul>

${productBox(PW, 'Concentrat proteic din zer: 24,4 g de proteine la o porție de 30 g (Blueberry Vanilla), 4,4 g de carbohidrați la 100 g, 33 de porții în tub, șapte arome.', 'Vezi Prime Whey')}

<h2 id="proportii">Câtă pudră pui în aluat: regula „o treime”</h2>
<p>Înlocuiește cel mult o treime din făină cu pudră proteică. Pudra din zer absoarbe lichid și, în cantitate mare, face aluatul dens sau „cauciucat”. Compensează cu iaurt, piure de banană sau puțin ulei.</p>
${table(['Făină în rețetă', 'Pudră proteică (cel mult)', 'Proteine din pudră (calcul aproximativ)'], [
  ['90 g', '30 g (o măsură)', 'aproximativ 24 g'],
  ['150 g', '50 g', 'aproximativ 40 g'],
  ['180 g', '60 g (două măsuri)', 'aproximativ 49 g'],
])}
<p>Calculul pornește de la 24,4 g de proteine la 30 g de Prime Whey Blueberry Vanilla; proteinele din ouă sau iaurt se adaugă peste.</p>
<p>Proteinele contribuie la creșterea masei musculare și la menținerea masei musculare; sunt mențiuni de sănătate autorizate în UE (${REG}), valabile pentru alimentele care sunt cel puțin o sursă de proteine. Prime Whey îndeplinește această condiție.</p>

<h2 id="retete">4 rețete simple cu pudră proteică</h2>
<p>Rețetele de mai jos folosesc o măsură de 30 g; vanilia merge la clătite și terci, ciocolata la brioșe. Mai multe idei rapide găsești în articolul cu <a href="/blogs/news/retete-rapide-proteina-whey-micul-dejun">rețete cu proteină whey pentru micul dejun</a>.</p>
<h3>Clătite proteice</h3>
<p>Amesteci 2 ouă, o banană coaptă zdrobită, 40 g de fulgi de ovăz măcinați, 30 g de pudră și 50–80 ml de lapte, până obții un aluat ca de clătite groase. Le faci pe foc mediu, câte 1–2 minute pe fiecare parte.</p>
<h3>Brioșe cu pudră proteică</h3>
<p>Amesteci 90 g de făină, 30 g de pudră și o linguriță de praf de copt. Separat, bați 2 ouă cu 150 g de iaurt și 2 linguri de ulei. Le combini, umpli 6 forme pe trei sferturi și coci la 160–170 °C, în jur de 20–25 de minute.</p>
<h3>Terci de ovăz proteic</h3>
<p>Fierbi 50 g de fulgi de ovăz în 200 ml de apă sau lapte. Iei vasul de pe foc, aștepți 1–2 minute, apoi amesteci 30 g de pudră. Dacă se îngroașă, adaugi 2–3 linguri de lapte rece.</p>
<h3>Iaurt proteic, fără gătit</h3>
<p>Amesteci 200 g de iaurt grecesc cu 30 g de pudră și puțin lapte, până devine cremos.</p>

${productBox(PG, 'Plic individual de 30 g, exact o măsură pentru o rețetă: 82 g de proteine la 100 g de produs, la bucată sau în cutie cu 15 plicuri.', 'Vezi Prime Whey Go')}

<h2 id="greseli">7 greșeli când gătești cu pudră proteică</h2>
<ol>
  <li><strong>Cuptorul prea fierbinte:</strong> peste 180 °C, preparatul se usucă.</li>
  <li><strong>Prea multă pudră:</strong> peste o treime din făină, aluatul iese dens.</li>
  <li><strong>Prea puțin lichid:</strong> pudra absoarbe apă; adaugă iaurt sau fructe.</li>
  <li><strong>Pudra în lichid care fierbe:</strong> face cocoloașe.</li>
  <li><strong>Gainer în loc de proteină, fără ajustări:</strong> un gainer are mulți carbohidrați; pune mai puțină făină. Vezi <a href="/blogs/news/gainer-sau-proteina">gainer sau proteină whey</a>.</li>
  <li><strong>Lista de ingrediente necitită:</strong> unele pudre au gume care îngroașă aluatul; Prime Whey conține concentrat proteic din zer, glicină, L-lizină, arome, sucraloză și acesulfam-K.</li>
  <li><strong>Preparatele lăsate la aer:</strong> păstrează-le în caserolă închisă.</li>
</ol>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Se poate coace pudra proteică?</h3>
<p>Da. Căldura îi schimbă forma, dar aminoacizii rămân. La ou, proteina gătită a fost digerată mai bine decât cea crudă: 90,9% față de 51,3% (${pubmed('9772141', 'Evenepoel și colab., 1998')}). Coace la 160–170 °C.</p>
<h3>Își pierde pudra proteică valoarea dacă o gătești?</h3>
<p>La gătitul obișnuit, nu dispare. Zerul denaturat prin căldură a eliberat, în laborator, cam aceeași cantitate de aminoacizi gata de absorbție ca zerul nativ (${pubmed('35522150', 'Abrahamse și colab., 2022')}). Încălzirea foarte lungă, de ordinul orelor, a redus lizina din sânge într-un studiu mic pe lapte (${pubmed('33996872', 'Fatih și colab., 2021')}).</p>
<h3>Pot pune pudră proteică în cafeaua fierbinte?</h3>
<p>Da, dar nu direct. Amestecă întâi pudra cu 2–3 linguri de lapte rece sau apă, până devine pastă, apoi toarnă cafeaua peste ea, amestecând continuu. Turnată direct în lichid foarte fierbinte, se brânzește.</p>
<h3>Pot face clătite doar din pudră proteică, fără făină?</h3>
<p>Se poate, dar ies uscate și se rup ușor. Combină pudra cu ouă, banană și ovăz, ca în rețeta de mai sus.</p>
<h3>Cât timp se păstrează brioșele cu pudră proteică?</h3>
<p>Ca orice preparat cu ouă și lactate: în caserolă închisă, la frigider, câteva zile.</p>
<h3>Pot găti cu pudră proteică dacă am intoleranță la lactoză?</h3>
<p>Prime Whey este un concentrat din zer și conține lapte. Dacă ai intoleranță la lactoză, citește articolul despre <a href="/blogs/news/izolat-proteic-intoleranta-lactoza-trebuie-sa-stii">izolatul proteic și intoleranța la lactoză</a> și discută cu medicul înainte să folosești o pudră proteică.</p>

<p>Toate formatele și aromele găsești în colecția <a href="/collections/pudra-proteica">Pudră proteică</a>.</p>`;

const SOURCES = [
  { cite: 'Evenepoel P, Geypens B, Luypaerts A, Hiele M și colab. Digestibility of cooked and raw egg protein in humans as assessed by stable isotope techniques. J Nutr. 1998;128(10):1716-22.', pmid: '9772141', doi: '10.1093/jn/128.10.1716' },
  { cite: 'Abrahamse E, Thomassen GGM, Renes IB, Wierenga PA, Hettinga KA. Assessment of milk protein digestion kinetics: effects of denaturation by heat and protein type used. Food Funct. 2022;13(10):5715-29.', pmid: '35522150', doi: '10.1039/d2fo00542e' },
  { cite: 'Fatih M, Barnett MPG, Gillies NA, Milan AM. Heat Treatment of Milk: A Rapid Review of the Impacts on Postprandial Protein and Lipid Kinetics in Human Adults. Front Nutr. 2021;8:643350.', pmid: '33996872', doi: '10.3389/fnut.2021.643350' },
  { cite: 'Jäger R, Kerksick CM, Campbell BI, Cribb PJ și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', pmid: '28642676', doi: '10.1186/s12970-017-0177-8' },
  REG_SRC,
];

const RELATED = [
  { handle: 'retete-rapide-proteina-whey-micul-dejun', title: 'Rețete cu proteină whey pentru micul dejun: 5 idei rapide', img: A + 'blog-retete-rapide-proteina-whey-micul-dejun.jpg?v=1792296723', summary: 'Cinci mic-dejunuri cu proteină whey, gata în câteva minute.' },
  { handle: 'cand-se-ia-proteina', title: 'Când se ia proteina: înainte sau după antrenament? Ce contează', img: A + 'blog-whey-isolate-proteina-prime-whey-go-protein-timing-1775824267307.png?v=1792129206', summary: 'Momentul shake-ului, totalul zilei și cum împarți proteina în mese.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: A + 'blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Calculul simplu al necesarului de proteine, în funcție de greutate și obiectiv.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['energ', 'recuper', 'refacer', 'perform', 'imunit', 'furniz', 'ard', 'slab', 'previn']);
