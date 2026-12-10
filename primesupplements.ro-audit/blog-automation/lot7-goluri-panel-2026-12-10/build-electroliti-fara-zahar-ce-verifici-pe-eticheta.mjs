// Lotul 7, extinderea a doua din 10.12.2026, nr. 93: articol NOU „electroliți fără zahăr” · „electroliți fără zahăr sau îndulcitori”
//   (sugestii Google România).
// Anti-dublare (verificat 10.12.2026): title:electroli* → doar ciorna ascunsă electroliti-si-hidratare-la-sala (nepublicată, neprogramată);
//   title:zahăr* → bauturi-fara-zahar-indulcite-stevia-trebuie-sa-stii (publicat; despre băuturile instant Frutilu și stevia, fără
//   electroliți) – se leagă, nu se repetă. În lotul 7: electroliti-ce-sunt-cand-se-iau, izotonic-sau-hipertonic-ce-inseamna,
//   potasiu-cand-se-ia-cine-nu-il-ia, potasiu-sau-magneziu-diferenta, electroliti-dupa-sauna (nr. 92, scris azi). Niciunul nu explică
//   „fără zahăr” pe un produs cu electroliți. Aici DOAR: ce înseamnă legal „fără zaharuri”, ce verifici pe etichetă, îndulcitorii,
//   când contează carbohidrații, ce avem și ce nu avem. Handle verificat: articles handle:… gol, URL 404.
// CE NU VINDEM: o băutură de electroliți fără zahăr. Avem capsulele Potassium Complex (fără sodiu) și Cluster Bomb (cu carbohidrați).
//   Spus limpede în text; fără mărci străine.
// Fapte de produs (Admin API, doar citire, 10.12.2026):
//   potassium-complex-80-caps (ACTIVE, stoc 109): 324 mg potasiu (16,2% VNR) + 240 mg magneziu (63,9% VNR) la 3 capsule/zi, de preferat în
//     timpul mesei; ingrediente: citrat de magneziu, citrat de potasiu, gelatină, oxid de zinc, fosfat tricalcic, amidon modificat din
//     porumb, dioxid de siliciu, săruri de magneziu ale acizilor grași → fără sodiu, fără zahăr și fără îndulcitori în LISTA de ingrediente
//     (pagina nu are tabel cu zaharuri, deci nu folosim mențiunea „fără zaharuri”); nu sub 18 ani, sarcină, alăptare.
//   cluster-bomb-1000g (ACTIVE, stoc 145): porție 30 g cu 300–400 ml apă; 19,9 g carbohidrați, din care 0,44 g zaharuri; 91,5 kcal;
//     sodiu 366 mg, potasiu 369 mg (18,5% VNR), clorură 483 mg; îndulcitori sucraloză și acesulfam-K; 2400 mg creatină.
// Legislație, text oficial RO citit azi de pe publications.europa.eu/resource/celex/… (limba ro):
//   32006R1924, anexă: „FĂRĂ ZAHARURI … nu conține mai mult de 0,5 g zaharuri per 100 g sau 100 ml”; „FĂRĂ ADAOS DE ZAHARURI … nu conține
//     adaos de monozaharide sau dizaharide sau un orice alt produs alimentar folosit pentru proprietățile sale de îndulcire”;
//     „FĂRĂ VALOARE ENERGETICĂ … maxim 4 kcal (17 kJ)/100 ml”.
//   32011R1169: anexa I – „«Zaharuri» înseamnă toate monozaharidele și dizaharidele prezente într-un produs alimentar, cu excepția
//     poliolilor”; anexa III – „cu îndulcitor(i)” însoțește numele produsului; „conține o sursă de fenilalanină” (aspartam);
//     peste 10% polioli adăugați: „Consumul excesiv poate cauza efecte laxative”.
//   32012R0432: „Potasiul contribuie la funcționarea normală a sistemului muscular”, „Magneziul contribuie la echilibrul electrolitic”;
//     soluțiile carbohidrați-electroliți: 80–350 kcal/L din carbohidrați, sodiu 460–1150 mg/L, 200–330 mOsm/kg → o băutură fără
//     carbohidrați nu le poate purta. Nu se folosesc pentru niciun produs.
// PMID-uri verificate azi, 10.12.2026 (efetch rezumat): 18463891 (Merson 2008: 8 bărbați; 1, 31, 40, 50 mmol/L clorură de sodiu),
//   38004153 (Ly 2023: 26 de sportivi; apă 58,1%, băutură pentru sportivi 73,9%, soluție de rehidratare 76,9% lichid reținut; un autor
//   a declarat onorarii din industrie), 22150427 (Shirreffs și Sawka 2011). Citit, nefolosit: 26702122 (Maughan 2016).
// Calcule proprii (marcate): 40 mmol/L × 23 mg = 920 mg/L sodiu; 45 → 1035; 18 → 414; Cluster Bomb 366 mg ÷ 0,4 L = 915 mg/L.
// Poză propusă: sedinta-foto-sala-shaker-prime-2.jpg (Ana Savici, sală, cu shakerul în mână).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const K = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };
const REG1924 = '<a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">Regulamentul (CE) nr. 1924/2006</a>';

const SHORT = shortBox([
  '„Fără zaharuri” înseamnă, în UE, cel mult 0,5 g de zaharuri la 100 g sau 100 ml. Nu înseamnă fără carbohidrați, fără calorii sau fără îndulcitori.',
  'Pe etichetă cauți miligramele de sodiu pe porție, apoi celelalte minerale, rândul „din care zaharuri” și lista de îndulcitori.',
  'Fără zahăr și fără îndulcitori găsești mai ales capsule, tablete de înghițit și pudre fără aromă.',
  'Prime Supplements nu are o băutură de electroliți fără zahăr. Avem capsulele Potassium Complex (fără sodiu) și Cluster Bomb (cu carbohidrați).',
]);

const BODY = `<p><strong>Electroliții fără zahăr sunt produse cu minerale (sodiu, potasiu, magneziu, clorură) care au cel mult 0,5 g de zaharuri la 100 g sau 100 ml. Pe etichetă verifici patru lucruri: câte miligrame din fiecare mineral are o porție, dacă există sodiu, câți carbohidrați rămân pe lângă zaharuri și cu ce este îndulcit produsul.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Nu vindem o băutură de electroliți fără zahăr; avem capsule cu potasiu și magneziu și o băutură de antrenament cu carbohidrați. Le folosim ca exemple de citit eticheta; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „fără zahăr” pe un produs cu electroliți</a></li>
  <li><a href="#eticheta">Ce verifici pe etichetă, rând cu rând</a></li>
  <li><a href="#indulcitori">Electroliți fără zahăr sau îndulcitori</a></li>
  <li><a href="#carbohidrati">Când contează carbohidrații și când nu</a></li>
  <li><a href="#ce-avem">Ce avem noi și ce nu avem</a></li>
  <li><a href="#cum-alegi">Cum alegi, pe situații</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „fără zahăr” pe un produs cu electroliți</h2>
<p>„Fără zahăr” este o mențiune nutrițională cu prag legal: produsul nu are mai mult de 0,5 g de zaharuri la 100 g sau 100 ml. Pragul și formulările vin din anexa la ${REG1924}.</p>
${table(['Ce scrie pe ambalaj', 'Ce înseamnă legal', 'Ce nu înseamnă'], [
  ['Fără zaharuri', 'cel mult 0,5 g de zaharuri la 100 g sau 100 ml', 'fără carbohidrați; fără îndulcitori'],
  ['Fără adaos de zaharuri', 'nu s-au adăugat zaharuri și nici alt aliment folosit pentru îndulcire', 'fără zaharuri prezente natural'],
  ['Fără valoare energetică', 'cel mult 4 kcal la 100 ml', 'fără minerale'],
  ['Cu îndulcitor(i)', 'conține îndulcitori autorizați; mențiunea însoțește denumirea produsului', 'că are sau nu are zahăr'],
])}
<p>„Zaharuri” înseamnă, în ${REG1169}, toate monozaharidele și dizaharidele dintr-un aliment, cu excepția poliolilor. Maltodextrina și dextrinele nu intră aici: apar la „carbohidrați”, nu la „din care zaharuri”. Un produs poate avea deci puține zaharuri și mulți carbohidrați.</p>
<p>Ce sunt electroliții și când se iau am explicat în <a href="/blogs/news/electroliti-ce-sunt-cand-se-iau">Electroliți: ce sunt și când se iau</a>.</p>

${productBox(K, 'Capsule cu potasiu și magneziu: 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR) la 3 capsule pe zi. În lista de ingrediente nu apar zahăr, îndulcitori sau arome. Nu conțin sodiu.', 'Vezi Potassium Complex')}

<h2 id="eticheta">Ce verifici pe etichetă, rând cu rând</h2>
<p>Pe un produs cu electroliți fără zahăr citești întâi mineralele, în miligrame pe porție, și abia apoi zaharurile.</p>
${table(['Ce verifici', 'De ce', 'Pe etichetele noastre'], [
  ['Sodiu, în mg pe porție', 'este mineralul pierdut cel mai mult prin transpirație', 'Cluster Bomb: 366 mg; Potassium Complex: nu are'],
  ['Potasiu și magneziu, în mg și % VNR', 'sub 15% din VNR nu se poate face nicio mențiune', 'Potassium Complex: 324 mg (16,2%) și 240 mg (63,9%)'],
  ['Carbohidrați și „din care zaharuri”', 'sunt două rânduri diferite', 'Cluster Bomb: 19,9 g, din care 0,44 g zaharuri'],
  ['Îndulcitorii din lista de ingrediente', 'arată de unde vine gustul dulce', 'Cluster Bomb: sucraloză, acesulfam-K'],
  ['În câtă apă se amestecă', 'concentrația contează, nu doar porția', 'Cluster Bomb: 300–400 ml'],
  ['Atenționări', 'vârstă, sarcină, tratamente', 'Potassium Complex: nu sub 18 ani, în sarcină și alăptare'],
])}
<p>VNR înseamnă valoarea nutrițională de referință: 2.000 mg pe zi pentru potasiu și 375 mg pentru magneziu, conform etichetei.</p>

<h2 id="indulcitori">Electroliți fără zahăr sau îndulcitori</h2>
<p>Un produs fără zahăr cu gust dulce conține îndulcitori; dacă nu vrei nici zahăr, nici îndulcitori, cauți formele fără aromă.</p>
<ul>
  <li><strong>Cum îi recunoști.</strong> Lângă denumire apare „cu îndulcitor(i)”, iar în lista de ingrediente îi găsești cu numele: sucraloză, acesulfam-K, glicozide de steviol, aspartam și alții.</li>
  <li><strong>Două avertizări obligatorii.</strong> La aspartam, eticheta spune „conține o sursă de fenilalanină”. La produsele cu peste 10% polioli adăugați (de exemplu sorbitol sau xilitol), scrie „consumul excesiv poate cauza efecte laxative” (${REG1169}, anexa III).</li>
  <li><strong>Fără niciunul.</strong> Capsulele și tabletele de înghițit nu au nevoie de gust, deci de regulă nu au zahăr sau îndulcitori. La fel, pudrele fără aromă, care au gust sărat. Verifici oricum lista.</li>
</ul>
<p>Despre stevia și băuturile instant am scris în <a href="/blogs/news/bauturi-fara-zahar-indulcite-stevia-trebuie-sa-stii">Băuturi fără zahăr îndulcite cu stevia</a>.</p>

<h2 id="carbohidrati">Când contează carbohidrații și când nu</h2>
<p>Pentru rehidratare contează în primul rând sodiul și cantitatea de lichid; carbohidrații contează când efortul e lung și ai nevoie și de combustibil.</p>
<ul>
  <li><strong>Sodiul.</strong> La 8 bărbați deshidratați prin efort, băuturile au diferit doar prin sare. Cele cu 40 sau 50 mmol/L, adică aproximativ 920–1.150 mg de sodiu la litru (calcul), au redus urina eliminată și au rehidratat mai bine decât băutura fără sodiu (${pubmed('18463891', 'Merson și colab., 2008')}).</li>
  <li><strong>Puțin zahăr sau mai mult.</strong> La 26 de sportivi, o soluție cu mult sodiu și 2,5% carbohidrați și o băutură pentru sportivi cu 6% carbohidrați au dus la un procent asemănător de lichid reținut după 3,5 ore (76,9% și 73,9%), ambele peste apa simplă (58,1%) (${pubmed('38004153', 'Ly și colab., 2023')}). Limită: unul dintre autori a declarat onorarii din industrie.</li>
</ul>
<p>Niciunul dintre aceste studii nu a comparat direct o băutură de electroliți fără carbohidrați cu una cu zahăr, deci nu tragem o concluzie. Fără grabă, apa și sodiul se pot înlocui și prin mâncarea și băutura obișnuite (${pubmed('22150427', 'Shirreffs și Sawka, 2011')}).</p>
<p>În UE, cele două mențiuni pentru „soluțiile carbohidrați-electroliți” cer 80–350 kcal la litru din carbohidrați (${REG}). O băutură fără carbohidrați nu le poate folosi. Câți carbohidrați pe oră la efort lung am calculat în <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">Antrenamente de peste 90 de minute</a>.</p>

<h2 id="ce-avem">Ce avem noi și ce nu avem</h2>
<p>Prime Supplements nu vinde o băutură de electroliți fără zahăr. Avem două produse cu minerale, diferite de ea.</p>
<ul>
  <li><strong><a href="/products/potassium-complex-80-caps">Potassium Complex</a></strong> este în capsule: 324 mg de potasiu și 240 mg de magneziu la 3 capsule pe zi, de preferat în timpul mesei. Fără zahăr, îndulcitori sau arome în lista de ingrediente, dar și fără sodiu, deci nu ține locul unei băuturi de rehidratare. Potasiul contribuie la funcționarea normală a sistemului muscular, iar magneziul contribuie la echilibrul electrolitic.</li>
  <li><strong><a href="/products/cluster-bomb-1000g">Cluster Bomb</a></strong> este o băutură de antrenament: 366 mg de sodiu, 369 mg de potasiu și 483 mg de clorură pe porție. Are 0,44 g de zaharuri, dar 19,9 g de carbohidrați și 91,5 kcal, plus sucraloză și acesulfam-K: nu este fără carbohidrați și nici fără îndulcitori.</li>
</ul>
<p>Sodiu fără zahăr și fără îndulcitori aduce și mâncarea sărată obișnuită; cât, am scris în <a href="/blogs/news/sarea-si-retentia-de-apa-cat-sodiu">Sarea: cât sodiu e prea mult</a>. Când se iau capsulele este în <a href="/blogs/news/potasiu-cand-se-ia-cine-nu-il-ia">Potasiu: când se ia și cine nu îl ia</a>.</p>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). Alte minerale sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

<h2 id="cum-alegi">Cum alegi, pe situații</h2>
<p>Alegi după cât durează efortul și după ce vrei să eviți, apoi verifici miligramele.</p>
${table(['Situația ta', 'Ce se potrivește', 'Ce verifici'], [
  ['O oră de sală, cu mese normale', 'apă; un produs nu e necesar', 'nimic special'],
  ['Zi caldă sau <a href="/blogs/news/electroliti-dupa-sauna">saună</a>, fără efort lung', 'apă și mâncare cu sare; opțional electroliți fără zahăr', 'sodiul pe porție'],
  ['Efort de peste o oră', 'băutură cu electroliți și carbohidrați', 'carbohidrații și sodiul pe porție'],
  ['Eviți îndulcitorii', 'capsule sau pudră fără aromă', 'lista de ingrediente'],
  ['Tratament pentru tensiune sau rinichi', 'ce îți spune medicul', 'potasiul și sodiul, înainte de orice produs'],
])}

${productBox(K, 'Flacon cu 80 de capsule, cât pentru aproximativ 26 de zile: 3 capsule pe zi, de preferat în timpul mesei. Nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Comandă Potassium Complex')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Electroliți fără zahăr: ce verifici pe etichetă?</h3>
<p>Miligramele de sodiu, potasiu și magneziu pe porție, rândurile „carbohidrați” și „din care zaharuri”, îndulcitorii din lista de ingrediente și în câtă apă se amestecă porția.</p>
<h3>Electroliți fără zahăr sau îndulcitori: există?</h3>
<p>Da, mai ales sub formă de capsule, tablete de înghițit și pudre fără aromă. Un produs fără zahăr care are gust dulce conține îndulcitori, trecuți cu numele în lista de ingrediente.</p>
<h3>Ce înseamnă „fără zahăr” pe o băutură cu electroliți?</h3>
<p>Cel mult 0,5 g de zaharuri la 100 ml. Băutura poate avea totuși alți carbohidrați, calorii și îndulcitori.</p>
<h3>Electroliții fără zahăr hidratează la fel de bine?</h3>
<p>Nu am găsit un studiu care să compare direct cele două variante. În cercetări, sodiul a contat clar pentru cât lichid rămâne în corp (${pubmed('18463891', 'Merson și colab., 2008')}).</p>
<h3>Aveți electroliți fără zahăr?</h3>
<p>Nu avem o băutură de acest fel. Avem Potassium Complex, capsule cu potasiu și magneziu, fără sodiu, și Cluster Bomb, băutură de antrenament cu 19,9 g de carbohidrați pe porție.</p>`;

const SOURCES = sources([
  src('Merson SJ, Maughan RJ, Shirreffs SM. Rehydration with drinks differing in sodium concentration and recovery from moderate exercise-induced hypohydration in man. Eur J Appl Physiol. 2008;103(5):585-94.', '18463891', '10.1007/s00421-008-0748-0'),
  src('Ly NQ, Hamstra-Wright KL, Horswill CA. Post-Exercise Rehydration in Athletes: Effects of Sodium and Carbohydrate in Commercial Hydration Beverages. Nutrients. 2023;15(22):4759.', '38004153', '10.3390/nu15224759'),
  src('Shirreffs SM, Sawka MN. Fluid and electrolyte needs for training, competition, and recovery. J Sports Sci. 2011;29 Suppl 1:S39-46.', '22150427', '10.1080/02640414.2011.614269'),
  'Regulamentul (CE) nr. 1924/2006 privind mențiunile nutriționale și de sănătate înscrise pe produsele alimentare (anexa: „fără zaharuri”, „fără adaos de zaharuri”, „fără valoare energetică”). <a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">EUR-Lex</a>',
  'Regulamentul (UE) nr. 1169/2011 privind informarea consumatorilor cu privire la produsele alimentare (anexa I, definiția zaharurilor; anexa III, mențiunile pentru îndulcitori). <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" rel="noopener">EUR-Lex</a>',
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'bauturi-fara-zahar-indulcite-stevia-trebuie-sa-stii', title: 'Băuturi fără zahăr îndulcite cu stevia: ce trebuie să știi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-bauturi-fara-zahar-indulcite-stevia-trebuie-sa-stii.jpg?v=1792667533', summary: 'Ce înseamnă „fără zahăr adăugat” și cum citești eticheta unei băuturi instant.' },
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Ce bei și ce mănânci când antrenamentul trece de o oră și jumătate.' },
]);

const META = {
  handle: 'electroliti-fara-zahar-ce-verifici-pe-eticheta',
  title: 'Electroliți fără zahăr: ce verifici pe etichetă',
  seoTitle: 'Electroliți fără zahăr: ce verifici pe etichetă',
  seoDesc: 'Electroliți fără zahăr: ce înseamnă legal „fără zaharuri”, ce cauți pe etichetă (sodiu, carbohidrați, îndulcitori) și ce există fără îndulcitori.',
  summary: 'Electroliții fără zahăr sunt produse cu minerale care au cel mult 0,5 g de zaharuri la 100 g sau 100 ml; pot avea totuși alți carbohidrați și îndulcitori. Pe etichetă verifici miligramele de sodiu, potasiu și magneziu pe porție, rândurile „carbohidrați” și „din care zaharuri” și lista de îndulcitori. Prime Supplements nu vinde o băutură de electroliți fără zahăr.',
  keyword: 'electroliți fără zahăr',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:cum-alegi:electroliti-fara-zahar'],
  imageAlt: '',
  intrebariRadar: ['Electroliți fără zahăr: ce verifici pe etichetă?', 'Electroliți fără zahăr sau îndulcitori: există?', 'Ce înseamnă „fără zahăr” pe o băutură cu electroliți?', 'Aveți electroliți fără zahăr?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'cramp', 'umfl', 'beneficii', 'sursă de energie', 'energie rapidă', 'sănătos', 'dăunător', 'cancer', 'keto', 'dietă de'], ['cramp', 'beneficii', 'energie', 'dietă']);
