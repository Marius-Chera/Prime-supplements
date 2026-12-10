// Lotul 8 (10.12.2026), nr. 5: articol NOU „HYROX în ziua cursei: ce mănânci și ce bei”.
// Căutări Google RO: „hyrox race”, „hyrox competition”.
// Dubluri verificate (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „hyrox” în titlu. Perechea nr. 4 (lot 8) explică formatul și
//   pregătirea; aici doar ziua dinainte, dimineața cursei, cursa și după. Nu se leagă nr. 4 (lot 8, nepublicat; brief: doar loturile 5–7 și publicate).
// HYROX este marcă înregistrată; doar denumirea formatului de concurs. Fără organizatori, orașe, săli, sportivi. Regulile despre unde și ce poți bea
//   în timpul cursei NU sunt verificate → „verifică în regulamentul evenimentului”.
// Fapte de produs (Admin API, doar citire, 10.12.2026; ACTIVE, cu stoc):
//   cluster-bomb-1000g (145): 30 g în 300–400 ml apă, pe parcursul antrenamentului; 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal, sodiu 366 mg,
//     potasiu 369 mg, 2400 mg creatină monohidrată; cafeina nu apare în ingrediente; 33 de porții.
//   potassium-complex-80-caps (109): 3 capsule/zi, de preferat la masă = 324 mg potasiu (16,2% VNR) + 240 mg magneziu (63,9% VNR), din citrați;
//     nu conține sodiu; nu se recomandă sub 18 ani, în sarcină și alăptare.
//   prime-whey-1000g (465): 30 g cu 150–200 ml apă sau lapte; 24,4 g proteine (Blueberry Vanilla).
// Mențiuni (Reg. 432/2012): „Potasiul contribuie la funcționarea normală a sistemului muscular” (16,2% VNR ≥ 15%), „Magneziul contribuie la echilibrul
//   electrolitic”, „Proteinele contribuie la menținerea masei musculare”. Mențiunea soluțiilor carbohidrați-electroliți NU se atribuie Cluster Bomb.
// Studii verificate azi cu esummary + efetch (rezumat citit): 42697540 (Gutiérrez-Hellín 2026: 24 de bărbați PRO, timp mediu 69:58; viteza scade de la
//   segment la segment), 21660838 (Burke 2011: carbohidrați în orele/zilele dinainte; la ~1 h cantități mici; 30–60 g/h la efort mai lung),
//   24791914 (Jeukendrup 2014: ~1 h – clătirea gurii sau cantități mici; ~60 g/h la 2–3 h), 17277604 (Sawka 2007: pornești hidratat, bei cu câteva ore
//   înainte; în efort eviți pierderea a peste 2% din greutate; te cântărești înainte și după), 28919842 (Kerksick 2017: 8–12 g/kg/zi pentru depozite
//   maxime de glicogen; 30–60 g/h la efort de peste 70 de minute; 20–40 g proteine; proteine imediat–2 ore după).
// Calcul propriu (marcat): 2% din 70 kg = 1,4 kg; Cluster Bomb ≈ 5–6,6% carbohidrați în 300–400 ml.
// Poza propusă: sedinta-foto-sala-cluster-1.jpg (imageAlt mai jos).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CLUSTER = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };
const PC = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };

const SHORT = shortBox([
  'Cu o zi înainte: mese normale, cu carbohidrați la fiecare masă, fără mâncăruri noi; o încărcare cu carbohidrați ca la maraton nu e necesară pentru o cursă de aproximativ o oră.',
  'Dimineața: un mic dejun cunoscut, cu 3–4 ore înainte, și apă, ca să pornești hidratat.',
  'În cursă: câteva guri de apă când poți; carbohidrații în băutură au rost dacă te aștepți să depășești 70–90 de minute.',
  'După: apă după cât ai pierdut pe cântar și o masă cu 20–40 g de proteine și carbohidrați.',
]);

const BODY = `<p><strong>HYROX în ziua cursei: regula de bază este un mic dejun cunoscut, cu carbohidrați, mâncat cu 3–4 ore înainte; apoi pornești hidratat și bei câteva guri de apă în cursă. Carbohidrații în băutură au rost doar dacă te aștepți să treci de 70–90 de minute. După, bei după cât ai pierdut și mănânci o masă cu proteine și carbohidrați.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. HYROX este marcă înregistrată a deținătorului ei; folosim numele doar ca denumire a formatului de concurs, fără nicio legătură cu organizatorii.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#pe-scurt">Ziua cursei, oră cu oră</a></li>
  <li><a href="#ziua-dinainte">Ziua dinainte: fără încărcare de tip maraton</a></li>
  <li><a href="#dimineata">Dimineața cursei: micul dejun și apa</a></li>
  <li><a href="#in-cursa">În cursă: apă și, uneori, carbohidrați</a></li>
  <li><a href="#electroliti">Sare, potasiu și magneziu</a></li>
  <li><a href="#dupa">După cursă: ce bei și ce mănânci</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="pe-scurt">Ziua cursei, oră cu oră</h2>
<p>Ziua cursei de HYROX se planifică după ora startului: masă mare departe de start, gustare mică aproape de el, apă tot timpul, iar după cursă o masă completă. Regula de bază: nimic nou în ziua concursului; totul se testează întâi la antrenamente.</p>
${table(['Momentul', 'Ce faci', 'Exemplu'], [
  ['Ziua dinainte', 'mese normale, cu carbohidrați la fiecare masă, mai puține fibre seara', 'paste sau orez la prânz și la cină'],
  ['Cu 3–4 ore înainte', 'mic dejun cunoscut, cu carbohidrați și puține grăsimi', 'pâine cu miere, iaurt, o banană; sau terci de ovăz'],
  ['Cu 1–2 ore înainte', 'apă, câteva sute de ml; o gustare mică, dacă ți-e foame', 'o banană sau un baton testat dinainte'],
  ['În cursă', 'câteva guri de apă când se poate; carbohidrați doar la cursă lungă', 'apă; o băutură cu carbohidrați, dacă ai testat-o'],
  ['În 1–2 ore după', 'apă după cântar și o masă cu 20–40 g de proteine', 'orez cu pui, sau un shake și apoi masă'],
])}

${productBox(CLUSTER, 'Pentru cine se așteaptă la o cursă lungă: 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu la porția de 30 g, în 300–400 ml de apă. Conține 2400 mg de creatină monohidrată. Fără cafeină în ingrediente.', 'Vezi Cluster Bomb')}

<h2 id="ziua-dinainte">Ziua dinainte: fără încărcare de tip maraton</h2>
<p>În ziua dinaintea unei curse HYROX mănânci normal, cu carbohidrați la fiecare masă; încărcarea masivă cu carbohidrați, de câteva zile, e gândită pentru eforturi mai lungi. Poziția ISSN notează că depozitele de glicogen ajung la maximum cu 8–12 g de carbohidrați pe kg corp pe zi (${pubmed('28919842', 'Kerksick și colab., 2017')}), dar pentru o cursă de aproximativ o oră nu ai nevoie de atât.</p>
<p>O recenzie despre carbohidrați explică că rezerva lor crește prin ce mănânci în orele și zilele dinaintea efortului (${pubmed('21660838', 'Burke și colab., 2011')}). Practic: pâine, orez, paste, cartofi, fructe, ca într-o zi bună de antrenament. Seara, mai puține fibre și mâncăruri grase, ca să nu ai probleme cu stomacul dimineața.</p>
<p>Cât durează cursa: într-un studiu pe 24 de bărbați din categoria PRO, timpul mediu a fost 69:58, iar viteza de alergare a scăzut de la un kilometru la altul (${pubmed('42697540', 'Gutiérrez-Hellín și colab., 2026')}). La majoritatea participanților cursa durează mai mult, deci planul de mai jos ține cont de durata ta estimată.</p>

<h2 id="dimineata">Dimineața cursei: micul dejun și apa</h2>
<p>Dimineața cursei mănânci un mic dejun pe care l-ai mai mâncat înainte de antrenamente grele, cu 3–4 ore înainte de start, și bei apă ca să pornești hidratat. Colegiul American de Medicină Sportivă recomandă să bei cu câteva ore înainte de efort, ca lichidul să se absoarbă și urina să revină la normal până la start (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<ul>
  <li><strong>Micul dejun:</strong> carbohidrați ușor de digerat, puține grăsimi și fibre, o porție moderată de proteine.</li>
  <li><strong>Start devreme:</strong> dacă nu ai 3 ore, mănâncă ceva mai mic, cu 1–2 ore înainte.</li>
  <li><strong>Cafeaua:</strong> doar dacă o bei oricum și ai testat-o înainte de antrenamente grele. Cafeina nu are mențiuni de sănătate autorizate în UE.</li>
</ul>
<p>Detalii despre mesele dinainte de un efort intens, în ghidul <a href="/blogs/news/ce-mananci-inainte-si-dupa-antrenament">ce mănânci înainte și după antrenament</a>.</p>

<h2 id="in-cursa">În cursă: apă și, uneori, carbohidrați</h2>
<p>În timpul cursei bei câteva guri de apă când ai ocazia, iar carbohidrații în băutură au rost doar dacă cursa ta trece de 70–90 de minute. Unde și ce poți bea în timpul cursei verifici în regulamentul evenimentului.</p>
<p>La eforturi intense de aproximativ o oră, recenziile notează că ajung cantități mici de carbohidrați, chiar și clătirea gurii, iar 30–60 g pe oră sunt ținta pentru eforturi mai lungi (${pubmed('24791914', 'Jeukendrup, 2014')}; ${pubmed('21660838', 'Burke și colab., 2011')}). ISSN recomandă, la efort de peste 70 de minute, 30–60 g de carbohidrați pe oră, într-o soluție de 6–8% (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
<p>O porție de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați în 300–400 ml de apă, adică aproximativ 5–6,6% (calcul aproximativ). Conține și 2400 mg de creatină: dacă o bei în ziua cursei, nu mai adaugi porția întreagă de creatină. Folosește-o doar dacă ai băut-o înainte la sesiunile lungi de antrenament. Cât și când, în <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamente de peste 90 de minute</a>.</p>
<p>La apă, ținta e să nu pierzi mai mult de 2% din greutate prin transpirație (${pubmed('17277604', 'Sawka și colab., 2007')}); la 70 kg, asta înseamnă 1,4 kg (calcul aproximativ). Cât transpiri afli cântărindu-te înainte și după o sesiune lungă de antrenament.</p>

<h2 id="electroliti">Sare, potasiu și magneziu</h2>
<p>Electrolitul pe care îl pierzi cel mai mult prin transpirație este sodiul, iar în ziua cursei îl iei din mâncarea sărată normal și, la nevoie, din băutura cu carbohidrați. Potasiul și magneziul vin din legume, fructe, leguminoase și nuci; nu sunt un truc pentru ziua concursului.</p>
<p>Dacă mănânci puține legume și fructe în săptămânile de pregătire, le poți completa la masă. <a href="/products/potassium-complex-80-caps">Potassium Complex</a> are, la doza zilnică de 3 capsule, 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR), din citrați, și nu conține sodiu. Potasiul contribuie la funcționarea normală a sistemului muscular, iar magneziul contribuie la echilibrul electrolitic (${REG}). Eticheta nu îl recomandă sub 18 ani, în sarcină și alăptare; cu afecțiuni ale rinichilor sau tratament pentru tensiune, întreabă medicul.</p>
<p>Ce sunt electroliții și când au rost, pe larg, în <a href="/blogs/news/electroliti-ce-sunt-cand-se-iau">electroliți: ce sunt și când se iau</a>. Băuturile pentru timpul efortului sunt în colecția <a href="/collections/suplimente-intra-workout">Intra-workout</a>.</p>

<h2 id="dupa">După cursă: ce bei și ce mănânci</h2>
<p>După cursă bei apă treptat, după cât ai pierdut pe cântar, și mănânci în 1–2 ore o masă cu 20–40 g de proteine și carbohidrați. Colegiul American de Medicină Sportivă spune că după efort scopul este să înlocuiești deficitul de lichide și electroliți (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<p>ISSN notează că proteina de calitate luată imediat sau până la 2 ore după efort stimulează sinteza proteinelor musculare (${pubmed('28919842', 'Kerksick și colab., 2017')}). Dacă masa întârzie, o porție de 30 g de <a href="/products/prime-whey-1000g">Prime Whey</a>, cu 24,4 g de proteine (Blueberry Vanilla), plus un fruct. „Proteinele contribuie la menținerea masei musculare” (${REG}).</p>

${productBox(PC, 'Doza zilnică de 3 capsule: 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR), din citrați. Se ia la masă. Nu este recomandat sub 18 ani.', 'Vezi Potassium Complex')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce mănânci înainte de o cursă HYROX?</h3>
<p>Un mic dejun cunoscut, cu carbohidrați, puține grăsimi și fibre, cu 3–4 ore înainte de start. Dacă startul e devreme, o masă mai mică, cu 1–2 ore înainte, și apă.</p>
<h3>Ce bei în timpul unei curse HYROX?</h3>
<p>Câteva guri de apă când ai ocazia; verifici în regulament unde se poate bea. O băutură cu carbohidrați are rost dacă te aștepți să depășești 70–90 de minute și ai testat-o la antrenament.</p>
<h3>Trebuie să faci încărcare cu carbohidrați înainte de HYROX?</h3>
<p>Nu ca la maraton. Mesele normale, cu carbohidrați la fiecare masă în ziua dinainte, ajung pentru o cursă de aproximativ o oră.</p>
<h3>Ce mănânci după o cursă HYROX?</h3>
<p>O masă cu 20–40 g de proteine și carbohidrați, în 1–2 ore, și apă după cât ai pierdut pe cântar. Dacă masa întârzie, un shake de proteină și un fruct.</p>
<h3>Iei electroliți în ziua cursei?</h3>
<p>Sodiul vine din mâncarea sărată și, la nevoie, din băutura cu carbohidrați. Potasiul și magneziul îi completezi zilnic, la masă, doar dacă mănânci puține legume și fructe.</p>`;

const SOURCES = sources([
  src('Gutiérrez-Hellín J și colab. Relative Running Intensity and Pacing During an Official HYROX PRO MEN Competition: The HYScience Study. Int J Sports Physiol Perform. 2026 (online înainte de tipar).', '42697540', '10.1123/ijspp.2026-0098'),
  src('Burke LM și colab. Carbohydrates for training and competition. J Sports Sci. 2011;29 Suppl 1:S17-27.', '21660838', '10.1080/02640414.2011.585473'),
  src('Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. Sports Med. 2014;44 Suppl 1:S25-33.', '24791914', '10.1007/s40279-014-0148-z'),
  src('American College of Sports Medicine; Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Aproximativ 30–60 g de carbohidrați pe oră și lichide după transpirație.' },
  { handle: 'electroliti-ce-sunt-cand-se-iau', title: 'Electroliți: ce sunt, când se iau și cine are nevoie de ei', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-shaker-prime-3_fdb43e38-f777-4056-bb67-67db362292a2.jpg?v=1796918674', summary: 'Sodiu, potasiu, magneziu: când are rost un produs cu electroliți și când ajung mesele.' },
]);

const META = {
  handle: 'hyrox-ziua-cursei-ce-mananci-si-ce-bei',
  title: 'HYROX în ziua cursei: ce mănânci și ce bei',
  seoTitle: 'HYROX în ziua cursei: ce mănânci și ce bei',
  seoDesc: 'HYROX în ziua cursei: ce mănânci cu o zi și cu 3–4 ore înainte, ce bei în cursă, când au rost carbohidrații și electroliții și ce masă faci după.',
  summary: 'În ziua unei curse HYROX mănânci un mic dejun cunoscut, cu carbohidrați, cu 3–4 ore înainte, pornești hidratat și bei câteva guri de apă în cursă; carbohidrații în băutură au rost doar dacă te aștepți să treci de 70–90 de minute. După, bei după cât ai pierdut pe cântar și mănânci o masă cu 20–40 g de proteine și carbohidrați.',
  keyword: 'HYROX în ziua cursei',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:dozaj-si-cand-se-ia:hyrox-ziua-cursei-mese-hidratare'],
  imageAlt: 'Sportivă într-o sală de forță care ține un tub de Cluster Bomb, cu un raft de gantere în fundal',
  intrebariRadar: ['Ce mănânci înainte de o cursă HYROX?', 'Ce bei în timpul unei curse HYROX?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'arzător', ' lei', 'refacere', 'energie', 'sursă de', 'fără gluten'], ['garantat', 'refacere', 'energie']);
