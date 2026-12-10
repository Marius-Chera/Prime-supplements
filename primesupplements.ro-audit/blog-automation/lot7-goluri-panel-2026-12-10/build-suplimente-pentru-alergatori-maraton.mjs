// Lotul 7 (10.12.2026), nr. 5: articol NOU „Suplimente pentru alergători / maraton” (seo/RADAR-AI-GOLURI-PANEL-2026-12-10.md).
// Întrebări obligatorii în FAQ: „Ce suplimente recomanzi pentru alergare și ciclism?”, „Se ia creatină înainte de alergare?”, „Ce electroliți iei după alergare?”.
// NU dublează (doar legate): glutamina-alergare-sporturi-anduranta (glutamina la alergători), intra-workout-doza-carbohidrati-antrenament (grame pe oră, diluție),
//   antrenamente-peste-90-minute-carbohidrati-hidratare (completarea din mâncare), cluster-insulin-bomb-zilele-cardio-forta, dextrina-ciclica-vs-maltodextrina.
//   Articolul-pereche din lot (nr. 6, suplimente-pentru-ciclism) tratează bidonul, hrănirea pe bicicletă și masa de după tură; aici: curse, electroliți, creatina la alergători.
// Unghi: pe tipuri de alergare și pe distanțe de cursă; ce are mențiune autorizată în UE și ce nu.
// Fapte de produs (paginile publice .js + Admin API în citire, 10.12.2026; toate ACTIVE, cu stoc):
//   cluster-bomb-1000g (stoc 145): 30 g/porție, 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal, potasiu 369 mg (18,5% VNR), sodiu 366 mg, sare 0,92 g,
//     2400 mg creatină monohidrată, 2400 mg EAA, 2400 mg L-citrulină; 300–400 ml apă; 33 porții; cafeina nu apare în lista de ingrediente.
//   potassium-complex-80-caps (109): 3 capsule/zi = 324 mg potasiu (16,2% VNR) + 240 mg magneziu (63,9% VNR), citrați; în timpul mesei; nu sub 18 ani, sarcină, alăptare.
//   magneziu-bisglicinat-80-caps (721): 3 capsule/zi ≈ 64,5% VNR; mențiunile de pe pagină: sistem muscular, sistem nervos.
//   prime-whey-2000g (624): 24,4 g proteine / 30 g (Bourbon Vanilla), 1–4 porții pe zi.
//   eaa-aminoacizi-esentiali (310): 5350 mg / 6 g, 0 g carbohidrați, 1–3 porții pe zi.
//   creatina-creapure (136; tubul de 500 g indisponibil azi, cel de 300 g disponibil): porție 5 g, doza zilnică 3–5 g; nu sub 18 ani.
// Mențiuni (text oficial RO citit azi din Reg. 432/2012, publications.europa.eu/resource/celex/32012R0432):
//   „Soluțiile carbohidrați-electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” – doar ca informație generală;
//     NU pentru Cluster Bomb (osmolalitatea nu e declarată pe etichetă). Potasiu → sistem muscular (18,5% și 16,2% VNR, peste 15%). Magneziu → oboseală și extenuare,
//     echilibru electrolitic (produsele sunt „sursă de magneziu”). Creatină → 3 g/zi (Cluster Bomb are 2,4 g, deci fără mențiune pentru el). Proteine → masa musculară.
// Studii verificate azi cu esummary + efetch (rezumat citit): 37096381 (Forbes 2023), 28332114 (Jeukendrup 2017), 21660838 (Burke 2011), 17277604 (Sawka 2007).
//   Din bibliotecă (SURSE-PUBMED.md): 17172008 (Nielsen și Lukaski 2006, fără DOI).
//   Renunțat: 26102445 (consensul despre hiponatremie) nu are rezumat pe PubMed, deci nu s-a folosit nicio cifră din el.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };
const PC = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };

const SHORT = shortBox([
  'Sub o oră ajunge apa. De la aproximativ o oră în sus contează carbohidrații: 30–60 g pe oră, iar peste 2,5 ore până la 90 g pe oră.',
  'Pierderile prin transpirație diferă mult de la om la om; te cântărești înainte și după alergare.',
  'Creatina are mențiune autorizată în UE doar pentru eforturi scurte, repetate și intense: intervale și sprinturi.',
  'Nimic nou în ziua cursei: testezi totul la alergările lungi.',
]);

const BODY = `<p><strong>Lista de suplimente pentru alergători care au rost e scurtă: carbohidrați și electroliți la alergările de peste o oră, proteine dacă nu ajungi la necesar din mâncare, magneziu și potasiu când aportul din alimentație e mic. Creatina ajută la intervale și sprinturi, nu la ritmul constant. La alergările scurte și ușoare, apa și mesele obișnuite sunt suficiente.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice băutură sau gel.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente pentru alergători: răspunsul scurt</a></li>
  <li><a href="#carbohidrati">Carbohidrații în cursă: de la ce distanță contează</a></li>
  <li><a href="#electroliti">Electroliții: ce pierzi și ce pui la loc</a></li>
  <li><a href="#creatina">Creatina la alergători: când are rost</a></li>
  <li><a href="#magneziu-proteine">Magneziul și proteinele în săptămânile cu volum mare</a></li>
  <li><a href="#saptamana">Cum le așezi într-o săptămână de pregătire</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente pentru alergători: răspunsul scurt</h2>
<p>Un alergător are nevoie de suplimente abia când alergarea trece de o oră sau când mâncarea nu acoperă necesarul. Tabelul arată ce are mențiune de sănătate autorizată în UE și când are rost.</p>
${table(['Supliment', 'Mențiune autorizată în UE', 'Când are rost la alergare'], [
  ['Băutură cu carbohidrați și electroliți', 'da, pentru soluțiile care respectă condițiile de compoziție', 'alergări lungi, semimaraton, maraton'],
  ['Potasiu și magneziu', 'da: sistem muscular, echilibru electrolitic', 'aport mic din mâncare, transpirație multă'],
  ['Proteină din zer', 'da: creșterea și menținerea masei musculare', 'când nu ajungi la necesar din mese'],
  ['Creatină monohidrată', 'da, la 3 g pe zi: eforturi scurte, repetate, intense', 'intervale, sprinturi, sală; nu alergare ușoară'],
  ['EAA, glutamină', 'nu', 'opționale'],
])}

${productBox(CB, 'Porția de 30 g: 19,9 g de carbohidrați, 369 mg de potasiu (18,5% VNR) și 366 mg de sodiu. Se amestecă cu 300–400 ml de apă.', 'Vezi Cluster Bomb')}

<h2 id="carbohidrati">Carbohidrații în cursă: de la ce distanță contează</h2>
<p>Carbohidrații băuți sau mâncați în timpul alergării contează de la aproximativ o oră de efort susținut. O recenzie a recomandărilor pentru sportivi indică, la eforturile intense de circa o oră, cantități mici; la cele mai lungi, 30–60 g pe oră, iar peste 2,5 ore, până la 90 g pe oră (${pubmed('21660838', 'Burke și colab., 2011')}).</p>
<ul>
  <li><strong>5 km și 10 km:</strong> în cursă, de regulă, doar apă.</li>
  <li><strong>Semimaraton:</strong> efortul trece de o oră: 30–60 g pe oră.</li>
  <li><strong>Maraton:</strong> câteva ore de efort; carbohidrații se iau de la început, la intervale regulate.</li>
</ul>
<p>O porție de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați, din Cluster Dextrin™ (dextrină ciclică). Doza de pe etichetă este o porție, așa că la un maraton restul vine din geluri sau mâncare ușoară. Diluția și gramele pe oră sunt în articolul despre <a href="/blogs/news/intra-workout-doza-carbohidrati-antrenament">doza de carbohidrați pe oră</a>.</p>
<p>O recenzie arată că golirea stomacului și confortul digestiv se pot „antrena”, iar o alimentație bogată în carbohidrați crește capacitatea intestinului de a-i absorbi (${pubmed('28332114', 'Jeukendrup, 2017')}). De aici regula: la alergările lungi bei și mănânci exact ce vei folosi în ziua concursului.</p>

<h2 id="electroliti">Electroliții: ce pierzi și ce pui la loc</h2>
<p>Prin transpirație pierzi apă și săruri minerale, iar cantitatea diferă mult de la un alergător la altul. Poziția Colegiului American de Medicină Sportivă recomandă să eviți o pierdere de peste 2% din greutatea corporală (1,4 kg la 70 kg) și să îți afli rata de transpirație cântărindu-te înainte și după efort (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<p>Pentru băuturile de efort există o mențiune autorizată: „Soluțiile carbohidrați-electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” (${REG}). Ea se aplică doar băuturilor cu 80–350 kcal pe litru din carbohidrați, 460–1150 mg de sodiu pe litru și osmolalitatea între 200 și 330 mOsm/kg. Pentru Cluster Bomb nu o folosim: eticheta nu declară osmolalitatea. Pentru el, mențiunea sigură este a potasiului, care contribuie la funcționarea normală a sistemului muscular: 369 mg pe porție, adică 18,5% din VNR.</p>
<p>În afara alergării, potasiul și magneziul se iau separat, la masă. <a href="/products/potassium-complex-80-caps">Potassium Complex</a> are, la doza zilnică de 3 capsule, 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR), din citrați. Magneziul contribuie la echilibrul electrolitic (${REG}). Sodiu nu conține: acela vine din sarea din mâncare.</p>

<h2 id="creatina">Creatina la alergători: când are rost</h2>
<p>Creatina are rost pentru alergătorii care fac intervale, sprinturi, repetări în pantă sau antrenament de forță. Mențiunea autorizată este limpede: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, la un consum zilnic de 3 g (${REG}).</p>
<p>O recenzie despre creatină și anduranță notează că rezultatele la probele contra cronometru sunt amestecate și că suplimentarea pare mai utilă acolo unde cursa cere accelerări repetate sau un sprint final. Aceeași recenzie spune că creatina crește masa corporală, ceea ce poate anula avantajul în sporturile în care îți porți propria greutate, cum este alergarea (${pubmed('37096381', 'Forbes și colab., 2023')}). Limita: e o recenzie narativă, iar o parte dintre autori declară legături cu producători de creatină.</p>
<p>Practic: dacă o iei, o iei zilnic, 3–5 g, nu doar în zilele de alergare. La <a href="/products/creatina-creapure">Creatina Creapure®</a> porția este de 5 g; eticheta nu o recomandă sub 18 ani, în sarcină și în perioada de alăptare. Cluster Bomb are 2400 mg de creatină pe porție, sub pragul de 3 g. Bazele sunt în <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>

<h2 id="magneziu-proteine">Magneziul și proteinele în săptămânile cu volum mare</h2>
<p>Magneziul și proteinele contează mai ales când kilometrii cresc, iar mâncarea nu ține pasul. O recenzie arată că efortul intens crește pierderile de magneziu prin urină și transpirație, dar că suplimentarea nu a îmbunătățit performanța la cei cu aport adecvat (${pubmed('17172008', 'Nielsen și Lukaski, 2006')}).</p>
<p>Mențiunea autorizată este că magneziul contribuie la reducerea oboselii și extenuării și la funcționarea normală a sistemului muscular (${REG}). La <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat</a>, doza de pe etichetă este de 3 capsule pe zi, aproximativ 64,5% din valoarea de referință. Alegi un singur produs cu magneziu: împreună cu Potassium Complex ai trece de 100% din VNR (calcul aproximativ).</p>
<p>Proteinele contribuie la menținerea masei musculare (${REG}); o porție de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine (Bourbon Vanilla); o folosești când mesele zilei au fost sărace în proteine. Calculul pe kilogram este în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>
<p><a href="/products/eaa-aminoacizi-esentiali">EAA</a> (5350 mg de aminoacizi esențiali în porția de 6 g) și glutamina nu au mențiuni de sănătate autorizate în UE. Sunt opționale; despre glutamină am scris în <a href="/blogs/news/glutamina-alergare-sporturi-anduranta">glutamina pentru alergare și sporturi de anduranță</a>.</p>

<h2 id="saptamana">Cum le așezi într-o săptămână de pregătire</h2>
<p>Suplimentele se așază după tipul alergării, nu după ziua săptămânii.</p>
${table(['Tipul alergării', 'În timpul efortului', 'În restul zilei'], [
  ['Alergare ușoară, sub o oră', 'apă', 'mese obișnuite'],
  ['Intervale sau repetări în pantă', 'apă', 'creatină 3–5 g, dacă o folosești'],
  ['Alergare lungă, peste 90 de minute', 'o porție de Cluster Bomb în 300–400 ml de apă', 'masă cu carbohidrați și proteine'],
  ['Ziua cursei', 'exact ce ai testat la alergările lungi', 'nimic nou'],
])}
<p>Dacă ai o afecțiune a inimii sau a rinichilor ori iei tratament pentru tensiune, întreabă medicul înainte de orice supliment cu potasiu. Alte băuturi de efort sunt în colecția <a href="/collections/suplimente-intra-workout">Intra-workout</a>.</p>

${productBox(PC, 'Doza zilnică de 3 capsule: 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR), din citrați. Nu este recomandat sub 18 ani.', 'Vezi Potassium Complex')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru alergare și ciclism?</h3>
<p>Pentru eforturile de peste o oră: o băutură cu carbohidrați și săruri minerale, cum este Cluster Bomb. Pe lângă ea, proteine dacă nu ajungi la necesar din mâncare și potasiu cu magneziu când aportul e mic. Creatina are rost doar dacă faci și sprinturi, intervale sau sală.</p>
<h3>Se ia creatină înainte de alergare?</h3>
<p>Nu e nevoie să o iei înainte. Mențiunea autorizată în UE ține de un consum zilnic de 3 g, nu de un moment al zilei. O iei zilnic, la ora care îți e comodă.</p>
<h3>Ce electroliți iei după alergare?</h3>
<p>După o alergare obișnuită, apa și masa următoare, care conține sare, sunt de regulă suficiente. După alergări lungi sau pe căldură, scopul este să pui la loc lichidele și sărurile pierdute (${pubmed('17277604', 'Sawka și colab., 2007')}). Potasiul și magneziul le poți lua la masă, de exemplu 3 capsule de Potassium Complex pe zi.</p>
<h3>Ce bei în timpul unui semimaraton?</h3>
<p>Apă și, pentru că efortul trece de o oră, o băutură sau geluri care aduc 30–60 g de carbohidrați pe oră, testate dinainte la alergările lungi.</p>
<h3>Am nevoie de magneziu dacă alerg mult?</h3>
<p>Doar dacă mănânci puțin din alimentele care îl conțin. La sportivii cu aport adecvat, suplimentarea nu a îmbunătățit performanța (${pubmed('17172008', 'Nielsen și Lukaski, 2006')}).</p>
`;

const SOURCES = sources([
  src('Burke LM și colab. Carbohydrates for training and competition. J Sports Sci. 2011;29 Suppl 1:S17-27.', '21660838', '10.1080/02640414.2011.585473'),
  src('American College of Sports Medicine; Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  src('Jeukendrup AE. Training the Gut for Athletes. Sports Med. 2017;47(Suppl 1):101-110.', '28332114', '10.1007/s40279-017-0690-6'),
  src('Forbes SC și colab. Creatine supplementation and endurance performance: surges and sprints to win the race. J Int Soc Sports Nutr. 2023;20(1):2204071.', '37096381', '10.1080/15502783.2023.2204071'),
  'Nielsen FH, Lukaski HC. Update on the relationship between magnesium and exercise. Magnes Res. 2006;19(3):180-9. <a href="https://pubmed.ncbi.nlm.nih.gov/17172008/" rel="noopener">PubMed 17172008</a>',
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'glutamina-alergare-sporturi-anduranta', title: 'Glutamina pentru alergare și sporturi de anduranță', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-glutamina-alergare-sporturi-anduranta-din-sedinta-foto-plaja-shaker-prime-1.jpg?v=1794287026', summary: 'Un aminoacid neesențial, opțional pentru sportivii de anduranță.' },
  { handle: 'intra-workout-doza-carbohidrati-antrenament', title: 'Doza de carbohidrați intra-workout: câte grame pe oră', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cluster-bomb-sedinta-foto-sala-16x9.jpg?v=1795908881', summary: 'Câte grame pe oră, după durata efortului, și în câtă apă diluezi.' },
]);

const META = {
  handle: 'suplimente-pentru-alergatori-maraton',
  title: 'Suplimente pentru alergători: ce are rost la maraton',
  seoTitle: 'Suplimente pentru alergători și maraton: ce are rost',
  seoDesc: 'Suplimente pentru alergători: carbohidrați și electroliți la semimaraton și maraton, creatina la intervale, magneziu și proteine, cu etichete și surse.',
  summary: 'Suplimentele pentru alergători care au rost sunt puține: carbohidrați și electroliți la alergările de peste o oră, proteine dacă nu ajungi la necesar din mâncare, potasiu și magneziu când aportul e mic. Creatina are mențiune autorizată în UE doar pentru eforturi scurte, repetate și intense, deci ajută la intervale și sprinturi, nu la alergarea în ritm constant.',
  keyword: 'suplimente pentru alergători',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-alergatori-maraton'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru alergare și ciclism?', 'Se ia creatină înainte de alergare?', 'Ce electroliți iei după alergare?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['crampe', 'energie rapid', 'sursă de energie', 'sursă de carbohidra', 'refacere', 'accelereaz', 'cel mai bun', 'febr'], ['reface', 'energie', 'cramp']);
