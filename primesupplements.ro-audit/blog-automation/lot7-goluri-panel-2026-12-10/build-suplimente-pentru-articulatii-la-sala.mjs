// Lotul 7 (10.12.2026), nr. 13 din BRIEF.md: articol NOU „suplimente pentru articulații la sală”. TEMĂ SENSIBILĂ.
// Întrebări obligatorii (Radar AI): „Ce suplimente recomanzi pentru articulații la sală?” · „Colagen lichid sau colagen pudră?”.
// Handle verificat azi în Admin API: nu există (articles query gol; URL public 404).
// Unghi (anti-dublare, citite azi integral): vitamina-c-colagenul-rolul-piele-articulatii (vitamina C și colagenul, studiile Shaw/DePhillipo/
//   Noriega) și colagen-hidrolizat-lichid-ce-este-cum-se-ia (ce este colagenul hidrolizat, lichid vs pudră, eticheta Complete Collagen).
//   Aici: ce are voie să promită un supliment „pentru articulații” (lista mențiunilor), ce conțin produsele noastre, ce ține de antrenament.
//   Lichid vs pudră: doar răspuns scurt + link. Studiile despre accidentări NU sunt reluate.
// Regulă aplicată: nicio mențiune despre dureri, refacere, uzură, inflamație. Doar mențiunile din Reg. 432/2012, în formularea oficială în română.
// LEGISLAȚIE citită azi pe EUR-Lex, text consolidat RO 17.05.2021 (CELEX 02012R0432-20210517), cuvânt cu cuvânt:
//   „Vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a ligamentelor”
//   „Vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a sistemului osos”
//   „Vitamina D contribuie la menținerea sănătății sistemului osos” · „Vitamina K contribuie la menținerea sănătății sistemului osos”
//   „Proteinele contribuie la menținerea sănătății sistemului osos” · „EPA și DHA contribuie la funcția normală a inimii”
//   ATENȚIE: textul RO NU conține cuvântul „cartilaj”. Unde versiunea EN (aceeași consolidare) spune „normal function of cartilage”,
//   versiunea RO spune „ligamentelor”; „bones” = „sistemului osos”. BRIEF.md citează „cartilajelor și oaselor” – nu e formularea oficială RO.
//   În textul RO nu apar deloc: glucozamină, condroitină, metilsulfonilmetan, acid hialuronic, colagen hidrolizat/peptide (0 apariții).
// Fapte de produs (Admin API, doar citire, 10.12.2026, toate ACTIVE):
//   vitamin-c-1000-80-caps (stoc 106): 1000 mg acid ascorbic/capsulă (1250% VNR, VNR 80 mg), 1 capsulă/zi, de preferat la masă, capsulă gelatină, 80 de zile.
//   complete-collagen (stoc 13): 6 g colagen hidrolizat bovin (Peptan, 40% din formulă) la 15 ml/zi; extracte apoase din 8 plante (salcie, soc, mentă,
//     urzică, ienupăr, cătină, măceș, hibiscus), aloe, vitamina C (cantitate NEDECLARATĂ), stevie, acid citric, sorbat de potasiu, benzoat de sodiu;
//     500 ml ≈ 33 de zile; de preferat pe stomacul gol; nu pentru alergici la ingrediente; sarcină/alăptare: sfatul specialistului.
//   omega-3 (stoc 71): 180 mg EPA + 120 mg DHA + 3 mg vitamina E/capsulă; pagina nu spune câte capsule pe zi → articolul nu dă un număr.
//   vitamina-d3-k2 (stoc 902): 100 µg (4000 UI) D3 + 100 µg K2 MK-7 (133% VNR)/capsulă; 1 capsulă la 2 zile; conține soia (natto); anticoagulante → medic.
// Studii: verificat azi (esummary + rezumat): 27747846 (Bohm 2015). Din SURSE-PUBMED.md: 34491424 (Khatri 2021), 31096622 (Paul 2019),
//   33266318 (Thielecke și Blannin 2020).
// Linkuri verificate azi cu curl (200): toate produsele, /collections/vitamine-si-minerale, cele 5 articole legate.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const VC = { handle: 'vitamin-c-1000-80-caps', title: 'Vitamina C 1000 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_VITAMINC_80caps_front.jpg?v=1794828862' };
const COL = { handle: 'complete-collagen', title: 'Colagen hidrolizat lichid Complete Collagen – 500 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECOMPLETECOLLAGEN_500ml_front.jpg?v=1794828862' };

const SHORT = shortBox([
  'Suplimente pentru articulații: în UE nu este autorizată nicio mențiune de sănătate formulată „pentru articulații”. Există mențiuni pentru ligamente și pentru sistemul osos.',
  'Vitamina C are mențiunea despre formarea normală a colagenului; vitaminele D și K și proteinele au mențiuni despre sistemul osos.',
  'Colagenul hidrolizat și omega-3 nu au nicio mențiune autorizată legată de articulații.',
  'La sală, încărcarea crescută treptat și tehnica fac mai mult decât orice flacon.',
]);

const BODY = `<p><strong>Niciun supliment nu are în UE o mențiune de sănătate autorizată „pentru articulații”. Ce există în lege: vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a ligamentelor și a sistemului osos, iar vitamina D contribuie la menținerea sănătății sistemului osos. Colagenul hidrolizat și omega-3 nu au mențiuni despre articulații. Restul ține de antrenament.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv vitamina C, colagenul lichid și omega-3 din acest articol. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente pentru articulații la sală: răspunsul scurt</a></li>
  <li><a href="#mentiuni">Ce mențiuni autorizate există: ligamente și sistem osos</a></li>
  <li><a href="#fara-mentiuni">Colagen, omega-3 și alte ingrediente fără mențiuni</a></li>
  <li><a href="#lichid-sau-pudra">Colagen lichid sau colagen pudră</a></li>
  <li><a href="#antrenament">Ce ține de antrenament, nu de suplimente</a></li>
  <li><a href="#eticheta">Cum citești eticheta și cum iei produsele</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente pentru articulații la sală: răspunsul scurt</h2>
<p>Dintre suplimentele pentru articulații, singurele pe care le putem recomanda cu o mențiune oficială sunt cele cu vitamina C și cu vitamina D, iar mențiunile lor vorbesc despre colagen, ligamente și sistemul osos, nu despre „articulații” în general.</p>
<p>Ce le spunem sportivilor cu care lucrăm:</p>
<ul>
  <li><strong>Întâi mâncarea:</strong> destule proteine și fructe sau legume cu vitamina C în fiecare zi.</li>
  <li><strong>Apoi golurile:</strong> o capsulă de <a href="/products/vitamin-c-1000-80-caps">Vitamina C 1000 mg</a> pe zi, dacă mănânci rar fructe și legume; <a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a>, mai ales în lunile cu puțin soare.</li>
  <li><strong>Colagenul și omega-3</strong> sunt alegeri de alimentație, nu produse cu efect promis asupra articulațiilor.</li>
  <li><strong>Dacă o articulație îți dă probleme,</strong> mergi la medic sau la kinetoterapeut. Un supliment nu ține locul unui consult.</li>
</ul>

${productBox(VC, 'Un singur ingredient activ: 1000 mg de vitamina C (acid ascorbic) pe capsulă, adică 1250% din VNR. O capsulă pe zi, de preferat în timpul mesei.', 'Vezi Vitamina C 1000 mg')}

<h2 id="mentiuni">Ce mențiuni autorizate există: ligamente și sistem osos</h2>
<p>Lista mențiunilor de sănătate permise în UE este în ${REG}, iar pentru sala de forță contează cinci rânduri din ea. Le redăm exact cum apar în textul oficial în limba română.</p>
${table(['Nutrient', 'Mențiunea, în formularea oficială', 'În produsele noastre'], [
  ['Vitamina C', '„Vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a ligamentelor”', 'Vitamina C 1000 mg: 1000 mg pe capsulă (1250% VNR)'],
  ['Vitamina C', '„Vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a sistemului osos”', 'aceeași capsulă'],
  ['Vitamina D', '„Vitamina D contribuie la menținerea sănătății sistemului osos”', 'Vitamina D3 + K2: 100 µg (4000 UI) D3 pe capsulă'],
  ['Vitamina K', '„Vitamina K contribuie la menținerea sănătății sistemului osos”', 'Vitamina D3 + K2: 100 µg K2 (133% VNR) pe capsulă'],
  ['Proteine', '„Proteinele contribuie la menținerea sănătății sistemului osos”', 'orice aliment sau pudră care este sursă de proteine'],
])}
<p>Fiecare mențiune are o condiție: produsul trebuie să fie cel puțin „sursă” de acel nutrient. La vitamine, asta înseamnă minimum 15% din valoarea nutrițională de referință (VNR) din ${REG1169}; pentru vitamina C, 12 mg din VNR-ul de 80 mg.</p>
<p>Un detaliu de traducere: versiunea în engleză a textului (${REG}) spune „cartilage” (cartilaj) acolo unde textul oficial în română spune „ligamentelor”. Folosim formularea în română. Legătura dintre vitamina C și colagen este explicată în articolul <a href="/blogs/news/vitamina-c-colagenul-rolul-piele-articulatii">Vitamina C și colagenul: ce spune UE și ce arată studiile</a>.</p>

<h2 id="fara-mentiuni">Colagen, omega-3 și alte ingrediente fără mențiuni</h2>
<p>Colagenul hidrolizat, omega-3, glucozamina, condroitina, MSM și acidul hialuronic nu au în UE nicio mențiune autorizată legată de articulații. Ultimele patru nu apar deloc în lista din Reg. 432/2012.</p>
<p><strong>Colagenul hidrolizat.</strong> Este o proteină, dar una incompletă: îi lipsește triptofanul, deci nu ține locul proteinei din carne, ouă sau zer (${pubmed('31096622', 'Paul și colab., 2019')}). Colagenul luat împreună cu antrenamentul s-a studiat: o recenzie sistematică a adunat 15 studii randomizate (${pubmed('34491424', 'Khatri și colab., 2021')}). Rezultatele nu au dus la o mențiune autorizată în UE, iar la sinteza proteinelor musculare colagenul nu a depășit proteinele de calitate mai bună.</p>
<p><a href="/products/complete-collagen">Complete Collagen</a> are 6 g de colagen hidrolizat bovin în doza zilnică de 15 ml. În lista lui de ingrediente apare și vitamina C, dar eticheta nu îi declară cantitatea, deci mențiunile vitaminei C nu se pot verifica pentru acest produs.</p>
<p><strong>Omega-3.</strong> Singura mențiune a uleiului de pește pe care o folosim este „EPA și DHA contribuie la funcția normală a inimii”, la un consum zilnic de 250 mg de EPA și DHA. O capsulă de <a href="/products/omega-3">Omega-3</a> are 180 mg EPA și 120 mg DHA. La sportivi, o trecere în revistă notează că studiile sunt puține și nu permit recomandări ferme (${pubmed('33266318', 'Thielecke și Blannin, 2020')}). Despre doză am scris în <a href="/blogs/news/omega-3-sportivi-epa-dha-doza">Omega-3 pentru sportivi</a>.</p>

<h2 id="lichid-sau-pudra">Colagen lichid sau colagen pudră</h2>
<p>Colagenul lichid și colagenul pudră conțin același ingredient, colagen hidrolizat; diferă forma, nu substanța. Compari gramele de colagen pe doza zilnică, sursa și restul ingredientelor.</p>
<p>Lichidul e gata de băut, cu doza în mililitri și cu conservanți; pudra se dizolvă de fiecare dată și are, de regulă, mai puține ingrediente adăugate.</p>
<p>Comparația completă, cu tabelul de etichetă, este în ghidul <a href="/blogs/news/colagen-hidrolizat-lichid-ce-este-cum-se-ia">Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia</a>.</p>

<h2 id="antrenament">Ce ține de antrenament, nu de suplimente</h2>
<p>Pentru articulații, la sală contează în primul rând cum încarci: greutăți crescute treptat, tehnică și timp.</p>
<p>O meta-analiză a 27 de studii, cu 264 de adulți sănătoși între 18 și 50 de ani, a urmărit tendonul lui Ahile și tendonul rotulian după cel puțin 8 săptămâni de antrenament. Rigiditatea tendoanelor a crescut, iar adaptarea a depins de intensitatea încărcării, nu de tipul contracției (${pubmed('27747846', 'Bohm și colab., 2015')}). Limita: s-au măsurat tendoane sănătoase, nu articulații întregi.</p>
<p>Ce facem practic cu sportivii:</p>
<ul>
  <li>încălzire cu 2–3 serii ușoare din primul exercițiu, înainte de seriile de lucru;</li>
  <li>greutate crescută în pași mici, de la o săptămână la alta, nu dintr-odată;</li>
  <li>amplitudine pe care o controlezi, fără smucituri la capătul mișcării;</li>
  <li>exercițiul care îți creează probleme se schimbă, nu se forțează.</li>
</ul>
<p>Vezi și <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">Suplimente pentru sală: ce îți trebuie de fapt la început</a>.</p>

<h2 id="eticheta">Cum citești eticheta și cum iei produsele</h2>
<p>Un supliment „pentru articulații” se judecă după etichetă: ce nutrient are, în ce cantitate pe doza zilnică și ce mențiune poartă.</p>
${table(['Produs', 'Pe doza de pe etichetă', 'Cum se ia', 'La ce fii atent'], [
  ['Vitamina C 1000 mg', '1000 mg vitamina C (1250% VNR)', 'o capsulă pe zi, de preferat în timpul mesei', 'capsulă din gelatină'],
  ['Vitamina D3 + K2', '100 µg (4000 UI) D3 și 100 µg K2 (133% VNR) pe capsulă', 'o capsulă o dată la 2 zile, la o masă cu grăsimi', 'conține soia (natto); cu tratament anticoagulant, întrebi medicul'],
  ['Complete Collagen', '6 g colagen hidrolizat bovin la 15 ml', '15 ml pe zi, simplu sau în apă, de preferat pe stomacul gol', 'extracte din 8 plante și aloe; verifică lista dacă ai alergii'],
  ['Omega-3', '180 mg EPA și 120 mg DHA pe capsulă', 'doza zilnică de pe etichetă, de preferat în timpul mesei', 'conține pește'],
])}
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). Restul gamei este în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

${productBox(COL, 'Colagen hidrolizat lichid din gama Prime Health: 6 g de peptide din colagen bovin în doza zilnică de 15 ml, îndulcit cu stevie. Sticla de 500 ml ajunge aproximativ 33 de zile.', 'Vezi Complete Collagen')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru articulații la sală?</h3>
<p>Niciun supliment nu are în UE o mențiune autorizată „pentru articulații”. Recomandăm întâi mâncarea, apoi vitamina C și vitamina D dacă aportul e mic: vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a ligamentelor, iar vitamina D contribuie la menținerea sănătății sistemului osos. Încărcarea crescută treptat rămâne pe primul loc.</p>
<h3>Colagen lichid sau colagen pudră?</h3>
<p>Este același ingredient, colagen hidrolizat, în două forme. Lichidul e gata de băut, pudra se dizolvă de fiecare dată. Alegi după gramele de colagen pe doză și după restul ingredientelor.</p>
<h3>Colagenul are vreo mențiune autorizată pentru articulații?</h3>
<p>Nu. În Reg. (UE) 432/2012 nu există nicio mențiune pentru colagen. Singurele mențiuni care pomenesc colagenul aparțin vitaminei C.</p>
<h3>Când merg la medic și nu la raftul cu suplimente?</h3>
<p>Ori de câte ori o articulație îți dă probleme la antrenament sau în afara lui. Medicul sau kinetoterapeutul stabilește ce ai și ce ai voie să faci; suplimentele alimentare nu sunt medicamente.</p>`;

const SOURCES = sources([
  src('Bohm S, Mersmann F, Arampatzis A. Human tendon adaptation in response to mechanical loading: a systematic review and meta-analysis of exercise intervention studies on healthy adults. Sports Med Open. 2015;1(1):7.', '27747846', '10.1186/s40798-015-0009-9'),
  src('Khatri M și colab. The effects of collagen peptide supplementation on body composition, collagen synthesis, and recovery from joint injury and exercise: a systematic review. Amino Acids. 2021;53(10):1493-1506.', '34491424', '10.1007/s00726-021-03072-x'),
  src('Paul C, Leser S, Oesser S. Significant Amounts of Functional Collagen Peptides Can Be Incorporated in the Diet While Maintaining Indispensable Amino Acid Balance. Nutrients. 2019;11(5):1079.', '31096622', '10.3390/nu11051079'),
  src('Thielecke F, Blannin A. Omega-3 Fatty Acids for Sport Performance – Are They Equally Beneficial for Athletes and Amateurs? A Narrative Review. Nutrients. 2020;12(12):3712.', '33266318', '10.3390/nu12123712'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'vitamina-c-colagenul-rolul-piele-articulatii', title: 'Vitamina C și colagenul: ce spune UE și ce arată studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-vitamina-c-colagenul-rolul-piele-articulatii-din-sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-2.jpg?v=1796101418', summary: 'Ce face vitamina C în formarea colagenului și ce mențiuni îi permite UE.' },
  { handle: 'colagen-hidrolizat-lichid-ce-este-cum-se-ia', title: 'Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-complete-collagen-2.jpg?v=1795895521', summary: 'Lichid sau pudră, ce citești pe etichetă și cum se ia.' },
]);

const META = {
  handle: 'suplimente-pentru-articulatii-la-sala',
  title: 'Suplimente pentru articulații la sală: ce au voie să promită',
  seoTitle: 'Suplimente pentru articulații la sală: ce pot promite',
  seoDesc: 'Suplimente pentru articulații la sală: ce mențiuni autorizate au vitamina C și vitamina D, ce conțin colagenul lichid și omega-3 și ce ține de antrenament.',
  summary: 'Niciun supliment nu are în UE o mențiune autorizată „pentru articulații”. Vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a ligamentelor și a sistemului osos, iar vitamina D contribuie la menținerea sănătății sistemului osos; colagenul și omega-3 nu au mențiuni despre articulații.',
  keyword: 'suplimente pentru articulații',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:cum-alegi:suplimente-articulatii'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru articulații la sală?', 'Colagen lichid sau colagen pudră?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['durer', 'doare', 'refacerea articula', 'repar', 'inflama', 'uzur', 'artroz', 'lubrifi', 'cel mai bun', 'articulații sănătoase'], ['durer', 'reface', 'repar', 'sănătoase']);
