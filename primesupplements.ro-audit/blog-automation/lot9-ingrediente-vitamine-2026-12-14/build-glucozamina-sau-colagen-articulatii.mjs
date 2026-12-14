// Lotul 9 (14.12.2026), nr. 21: glucozamina-sau-colagen-articulatii.
// Anti-dublare (14.12.2026): handle liber. Apropiate, citite azi și doar legate: suplimente-pentru-articulatii-la-sala (panorama
//   suplimentelor pentru articulații la sală), vitamina-c-colagenul-rolul-piele-articulatii (mențiunea vitamina C–colagen și studiile ei).
//   Unghiul de aici: comparația glucozamină – colagen hidrolizat (ce sunt, ce au măsurat studiile, siguranță, ce poți scrie legal).
//   Prime Supplements NU vinde glucozamină (căutare pe site 14.12.2026: niciun produs) – spus deschis.
// Fapte de produs (curl /products/complete-collagen.js, 14.12.2026): Complete Collagen 500 ml; 15 ml = 6 g de colagen hidrolizat bovin
//   (40% din formulă); extracte apoase din 8 plante (scoarță de salcie, soc, mentă, urzică, ienupăr, cătină, măceș, hibiscus), extract de aloe,
//   vitamina C (acid L-ascorbic), acid citric, sorbat de potasiu, benzoat de sodiu, stevie; 15 ml pe zi, simplu sau diluat, de preferat pe
//   stomacul gol; ≈33 de zile; origine bovină. Pagina NU declară cantitatea de vitamina C pe doză și nu are mențiuni de sănătate →
//   mențiunea vitamina C–colagen e citată ca text al regulamentului, cu condiția ei, NU atribuită produsului. Pagina numește marca
//   ingredientului de colagen; aici nu o folosim (regula: fără furnizor).
// Mențiuni (reg432_claims_ro.txt, textul RO, cuvânt cu cuvânt): „Vitamina C contribuie la formarea normală a colagenului pentru funcționarea
//   normală a sistemului osos” / „…a ligamentelor” / „…a pielii” (+ vase de sânge, gingii, dinți); condiția: cel puțin sursă de vitamina C.
//   Glucozamina și colagenul nu apar în lista de mențiuni autorizate (grep în textul RO: 0 rezultate).
// Studii verificate azi, 14.12.2026 (pm.mjs, rezumat citit):
//   16495392 Clegg 2006 (GAIT): 1.583 de pacienți cu artroză de genunchi, 1.500 mg glucozamină/zi, 24 de săptămâni; răspuns 3,9 puncte
//     procentuale peste placebo (60,1%), nesemnificativ (P=0,30); efecte adverse ușoare, rare, egale între grupuri.
//   29018060 Liu 2018: 69 de studii, 20 de suplimente, artroză; glucozamina și condroitina: ineficiente sau efecte mici, discutabile clinic;
//     colagenul hidrolizat printre cele 7 cu efect mare pe durere pe termen scurt, dar calitatea dovezilor foarte scăzută; nimic pe termen lung.
//   42015979 EFSA NDA 2011 (EFSA J 9(12):2473): peste 40 de cazuri cu INR crescut la pacienți pe anticoagulante cumarinice (mai ales warfarină)
//     după glucozamină; unele hemoragii; risc de interacțiune la unele persoane; nivelul riscului nu poate fi stabilit.
//   34491424 Khatri 2021: 15 studii randomizate (12 la sportivi amatori); colagen + exerciții: cele mai bune rezultate pe funcția articulară și
//     durere; sinteza de colagen crescută la 15 g/zi; fără avantaj pe sinteza proteinelor musculare față de proteine de calitate mai mare.
//   30859848 Lis și Baar 2019: 10 bărbați, 15 g gelatină sau colagen hidrolizat îmbogățite cu vitamina C, cu 1 h înainte de 6 min de sărituri
//     cu coarda; marker de sinteză a colagenului +~20% față de valoarea inițială, variabilitate mare, nesemnificativ statistic.
// Linkuri verificate azi cu curl (200): /products/complete-collagen, /collections/prime-health, suplimente-pentru-articulatii-la-sala,
//   vitamina-c-colagenul-rolul-piele-articulatii.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const COL = { handle: 'complete-collagen', title: 'Colagen hidrolizat lichid Complete Collagen – 500 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECOMPLETECOLLAGEN_500ml_front.jpg?v=1794828862' };

const SHORT = shortBox([
  'Glucozamina este un aminozaharid din structura cartilajului; colagenul hidrolizat este o proteină fragmentată în peptide mici.',
  'Niciuna dintre ele nu are mențiune de sănătate autorizată în UE; mențiunea autorizată legată de colagen este a vitaminei C.',
  'Glucozamina a avut efecte mici sau absente în testele mari pe artroză; datele despre colagen vin din loturi mici, de calitate scăzută (detalii mai jos).',
  'Glucozamina poate interacționa cu anticoagulantele de tip warfarină, conform EFSA. Prime Supplements nu vinde glucozamină.',
]);

const BODY = `<p><strong>Glucozamina sau colagenul pentru articulații: sunt substanțe diferite și niciuna nu are mențiune de sănătate autorizată în UE. Glucozamina este un aminozaharid, studiat mai ales la oameni cu artroză, cu efecte mici. Colagenul hidrolizat este o proteină, studiată la sportivi împreună cu exercițiile. Mențiunea autorizată legată de colagen aparține vitaminei C.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Vindem colagen hidrolizat lichid și nu vindem glucozamină, deci avem un interes declarat; de aceea îți arătăm și limitele colagenului. Verificat pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-sunt">Ce sunt glucozamina și colagenul</a></li>
  <li><a href="#glucozamina">Ce au găsit studiile cu glucozamină?</a></li>
  <li><a href="#colagen">Ce au găsit studiile cu colagen?</a></li>
  <li><a href="#ce-spune-ue">Ce spune UE: ce mențiuni există</a></li>
  <li><a href="#cum-alegi">Cum alegi și când întrebi medicul</a></li>
  <li><a href="#complete-collagen">Cum folosești Complete Collagen</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-sunt">Ce sunt glucozamina și colagenul</h2>
<p>Glucozamina este un aminozaharid pe care organismul îl folosește la construcția cartilajului, iar în suplimente apare de obicei ca sulfat sau clorhidrat de glucozamină. Colagenul este principala proteină structurală din tendoane, ligamente, piele și oase; în suplimente se folosește colagen hidrolizat, adică fragmentat în peptide mici, ușor de dizolvat.</p>
<p>Diferența de bază: glucozamina este o moleculă mică, folosită în doze de 1.500 mg pe zi în cel mai mare test (${pubmed('16495392', 'Clegg și colab., 2006')}), iar colagenul este o proteină, folosită în doze de câteva grame până la 15 g pe zi (${pubmed('34491424', 'Khatri și colab., 2021')}). Tabelul de mai jos le pune față în față.</p>
${table(['Criteriu', 'Glucozamină', 'Colagen hidrolizat'], [
  ['Ce este', 'aminozaharid', 'proteină fragmentată în peptide'],
  ['Doze folosite în studii', '1.500 mg pe zi', 'de obicei câteva grame, până la 15 g pe zi'],
  ['Pe cine s-a studiat mai mult', 'oameni cu artroză de genunchi', 'sportivi amatori, alături de exerciții'],
  ['Mențiune autorizată în UE', 'nu există', 'nu există (există doar pentru vitamina C și colagen)'],
  ['Atenționare cunoscută', 'posibilă interacțiune cu warfarina (EFSA)', 'alergie la ingrediente; origine animală'],
  ['La Prime Supplements', 'nu vindem', 'Complete Collagen, 500 ml'],
])}

${productBox(COL, 'Colagen hidrolizat bovin în formă lichidă: o doză de 15 ml are 6 g de colagen hidrolizat, alături de extracte din 8 plante, aloe și vitamina C. Sticla de 500 ml ajunge pentru aproximativ 33 de zile la o doză pe zi.', 'Vezi Complete Collagen')}

<h2 id="glucozamina">Ce au găsit studiile cu glucozamină?</h2>
<p>Studiile mari cu glucozamină au găsit efecte mici sau absente asupra durerii de genunchi. În cel mai cunoscut studiu, 1.583 de pacienți cu artroză de genunchi au primit 1.500 mg de glucozamină pe zi timp de 24 de săptămâni, iar rata de răspuns a fost cu doar 3,9 puncte procentuale peste placebo, diferență nesemnificativă (${pubmed('16495392', 'Clegg și colab., 2006')}).</p>
<p>O meta-analiză a 69 de studii cu 20 de suplimente pentru artroză a concluzionat că glucozamina și condroitina au fost fie ineficiente, fie cu efecte mici, discutabile clinic (${pubmed('29018060', 'Liu și colab., 2018')}). Ambele lucrări privesc oameni cu artroză, nu sportivi sănătoși, așa că nu spun nimic despre glucozamina „pentru prevenție” la sală.</p>
<p>La siguranță, Autoritatea Europeană pentru Siguranța Alimentară a strâns peste 40 de cazuri în care oameni care luau anticoagulante cumarinice, mai ales warfarină, au avut timpul de coagulare crescut după ce au început glucozamina, uneori cu sângerări (${pubmed('42015979', 'EFSA, 2011')}). EFSA a concluzionat că riscul de interacțiune există la unele persoane, dar nivelul lui nu poate fi stabilit.</p>

<h2 id="colagen">Ce au găsit studiile cu colagen?</h2>
<p>Studiile cu colagen hidrolizat sunt mai puține și mai mici, dar au fost făcute mai des la oameni activi, împreună cu exercițiile. O recenzie sistematică a 15 studii randomizate, 12 dintre ele la sportivi amatori, a găsit cele mai bune rezultate la funcția articulară și durere, iar sinteza de colagen a crescut la 15 g pe zi (${pubmed('34491424', 'Khatri și colab., 2021')}).</p>
<ul>
  <li>Aceeași recenzie arată că, pentru masa musculară, colagenul nu a avut avantaj față de proteinele de calitate mai mare, cum este zerul (${pubmed('34491424', 'Khatri și colab., 2021')}).</li>
  <li>Într-un test pe 10 bărbați, 15 g de colagen hidrolizat sau gelatină îmbogățite cu vitamina C, luate cu o oră înainte de 6 minute de sărituri cu coarda, au crescut un marker al sintezei de colagen cu circa 20%, dar variabilitatea a fost mare și rezultatul nu a fost semnificativ statistic (${pubmed('30859848', 'Lis și Baar, 2019')}).</li>
  <li>În meta-analiza despre artroză, colagenul hidrolizat a avut efect mare pe durere pe termen scurt, dar calitatea dovezilor a fost foarte scăzută și niciun supliment nu a avut efect pe termen lung (${pubmed('29018060', 'Liu și colab., 2018')}).</li>
</ul>
<p>Pe scurt, limitele sunt clare: loturi mici, durate scurte și rezultate care nu permit promisiuni. Nu îți spunem că un supliment cu colagen repară sau reface ceva în articulații.</p>

<h2 id="ce-spune-ue">Ce spune UE: ce mențiuni există</h2>
<p>În lista oficială a mențiunilor de sănătate permise în UE nu există nicio mențiune pentru glucozamină și nici pentru colagen. Mențiunile care vorbesc despre colagen sunt ale vitaminei C și se pot folosi doar la produsele care sunt cel puțin o sursă de vitamina C, conform ${REG}.</p>
<ul>
  <li>„Vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a ligamentelor”.</li>
  <li>„Vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a sistemului osos”.</li>
  <li>„Vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a pielii”.</li>
</ul>
<p>Complete Collagen conține vitamina C (acid L-ascorbic), dar pagina produsului nu declară câtă vitamina C are o doză, așa că nu îi atribuim aceste mențiuni. Ce face vitamina C în formarea colagenului este explicat în articolul <a href="/blogs/news/vitamina-c-colagenul-rolul-piele-articulatii">vitamina C și colagenul</a>.</p>

<h2 id="cum-alegi">Cum alegi și când întrebi medicul</h2>
<p>Alegi după situația ta, nu după reclamă. Dacă ai dureri articulare care nu trec, mergi întâi la medic; dacă iei anticoagulante, nu începe glucozamina fără acordul lui. Dacă te antrenezi și vrei proteină de colagen în rutină, o iei știind că dovezile sunt mici și că antrenamentul gradat contează mai mult.</p>
<ul>
  <li><strong>Ai durere articulară persistentă sau umflătură:</strong> consult medical înainte de orice supliment.</li>
  <li><strong>Iei warfarină sau alt anticoagulant:</strong> discută cu medicul înainte de glucozamină, conform avertizării EFSA.</li>
  <li><strong>Ești sportiv sănătos:</strong> colagenul hidrolizat se poate lua împreună cu antrenamentul; nu înlocuiește proteinele complete din alimentație.</li>
  <li><strong>Ești însărcinată sau alăptezi:</strong> eticheta Complete Collagen recomandă să întrebi specialistul.</li>
</ul>
<p>Panorama suplimentelor pentru articulații folosite la sală, cu ce spune legislația despre fiecare, este în articolul <a href="/blogs/news/suplimente-pentru-articulatii-la-sala">suplimente pentru articulații la sală</a>.</p>

<h2 id="complete-collagen">Cum folosești Complete Collagen</h2>
<p>Complete Collagen se ia câte 15 ml pe zi, simplu sau diluat în apă, de preferat pe stomacul gol, conform etichetei. O doză are 6 g de colagen hidrolizat bovin, iar sticla de 500 ml ajunge pentru aproximativ 33 de zile.</p>
<ul>
  <li>Ingrediente: peptide din colagen bovin hidrolizat (40%), extracte apoase din scoarță de salcie, flori de soc, frunze de mentă și de urzică, fructe de ienupăr, cătină și măceș, flori de hibiscus, extract de aloe și vitamina C.</li>
  <li>Este îndulcit cu extract de stevie și conține acid citric, sorbat de potasiu și benzoat de sodiu.</li>
  <li>Colagenul este de origine bovină, deci produsul nu se potrivește dacă eviți ingredientele de origine animală.</li>
</ul>
<p>Detaliile sunt pe pagina <a href="/products/complete-collagen">Complete Collagen</a>, iar restul gamei, în colecția <a href="/collections/prime-health">Prime Health</a>.</p>

${productBox(COL, 'Sticlă de 500 ml, 15 ml pe zi: 6 g de colagen hidrolizat bovin, extracte din 8 plante, aloe și vitamina C, îndulcit cu stevie. Pentru adulți; în sarcină și alăptare, întreabă specialistul.', 'Comandă Complete Collagen')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Glucozamină sau colagen pentru articulații?</h3>
<p>Niciuna nu are mențiune autorizată în UE. Glucozamina a avut efecte mici sau absente în testele mari pe artroză (${pubmed('29018060', 'Liu și colab., 2018')}) și poate interacționa cu warfarina; colagenul are studii mai mici, făcute mai des la sportivi. Prime Supplements vinde doar colagen.</p>
<h3>Se pot lua glucozamina și colagenul împreună?</h3>
<p>Unele produse le combină. Dacă iei medicamente, mai ales anticoagulante, întreabă medicul înainte de glucozamină.</p>
<h3>Cât colagen pe zi s-a folosit în studii?</h3>
<p>Cel mai des câteva grame până la 15 g pe zi. O doză de Complete Collagen are 6 g de colagen hidrolizat.</p>
<h3>Ce poți spune legal despre colagen și articulații?</h3>
<p>Doar mențiunile vitaminei C; colagenul în sine nu are mențiune autorizată. Mențiunea autorizată spune că vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a ligamentelor.</p>
<h3>Vindeți glucozamină?</h3>
<p>Nu. Pentru articulații, la Prime Supplements găsești Complete Collagen, colagen hidrolizat lichid.</p>`;

const SOURCES = sources([
  src('Clegg DO și colab. Glucosamine, chondroitin sulfate, and the two in combination for painful knee osteoarthritis. N Engl J Med. 2006;354(8):795-808.', '16495392', '10.1056/NEJMoa052771'),
  src('Liu X și colab. Dietary supplements for treating osteoarthritis: a systematic review and meta-analysis. Br J Sports Med. 2018;52(3):167-175.', '29018060', '10.1136/bjsports-2016-097333'),
  src('EFSA Panel on Dietetic Products, Nutrition and Allergies (NDA). Statement on the safety of glucosamine for patients receiving coumarin anticoagulants. EFSA J. 2011;9(12):2473.', '42015979', '10.2903/j.efsa.2011.2473'),
  src('Khatri M și colab. The effects of collagen peptide supplementation on body composition, collagen synthesis, and recovery from joint injury and exercise: a systematic review. Amino Acids. 2021;53(10):1493-1506.', '34491424', '10.1007/s00726-021-03072-x'),
  src('Lis DM, Baar K. Effects of Different Vitamin C-Enriched Collagen Derivatives on Collagen Synthesis. Int J Sport Nutr Exerc Metab. 2019;29(5):526-531.', '30859848', '10.1123/ijsnem.2018-0385'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-pentru-articulatii-la-sala', title: 'Suplimente pentru articulații la sală: ce spune legea', img: 'https://primesupplements.ro/cdn/shop/articles/sedinta-foto-sala-gantera-instant-oats-3.jpg?v=1796918283', summary: 'Ce suplimente pentru articulații se folosesc la sală și ce mențiuni permite legislația pentru fiecare.' },
  { handle: 'vitamina-c-colagenul-rolul-piele-articulatii', title: 'Vitamina C și colagenul: ce spune UE și studiile', img: 'https://primesupplements.ro/cdn/shop/articles/blog-vitamina-c-colagenul-rolul-piele-articulatii-din-sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-2.jpg?v=1796101418', summary: 'Ce spune mențiunea UE despre vitamina C și colagen și ce rol are vitamina C în formarea colagenului.' },
]);

const META = {
  handle: 'glucozamina-sau-colagen-articulatii',
  title: 'Glucozamină sau colagen pentru articulații: ce arată studiile',
  seoTitle: 'Glucozamină sau colagen: ce arată studiile',
  seoDesc: 'Glucozamină sau colagen pentru articulații: ce sunt, ce au găsit studiile, ce mențiuni permite UE și de ce contează warfarina. Comparație cu surse.',
  summary: 'Glucozamina este un aminozaharid, iar colagenul hidrolizat o proteină; niciuna nu are mențiune de sănătate autorizată în UE. Studiile mari cu glucozamină au găsit efecte mici, cele cu colagen sunt mai mici și de calitate scăzută, iar EFSA atenționează asupra interacțiunii glucozaminei cu warfarina.',
  keyword: 'glucozamina sau colagen',
  tags: ['Colagen', 'hub:prime-health', 'intent:comparatie:glucozamina-vs-colagen'],
  imageAlt: 'Sticla Complete Collagen și un pahar cu apă pe banca de lângă un aparat de presă pentru picioare la sală',
  intrebariRadar: ['glucozamină sau colagen pentru articulații?', 'Se pot lua glucozamina și colagenul împreună?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'peptan', 'repară articulațiile'], ['garantat', 'cel mai bun', 'peptan']);
