// Lotul 8 (10.12.2026), nr. 4: articol NOU „Ce este HYROX, cum te pregătești și ce mănânci”.
// Căutări Google RO: „hyrox ce este”, „hyrox training”, „hyrox probe”.
// Dubluri verificate (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „hyrox” în titlu sau în loturile 5–7.
//   Articolul-pereche nr. 5 (ziua cursei) tratează masa dinainte, hidratarea și ce iei după; aici: formatul, săptămânile de pregătire și mâncarea lor.
// HYROX este marcă înregistrată; numele apare doar ca denumire a formatului de concurs. Fără organizatori, săli, orașe, sportivi.
//   Probe: DOAR ce e verificat în PubMed – „opt intervale de alergare de 1 km alternate cu opt stații de fitness funcțional” (Chittenden 2026).
//   Numele și greutățile stațiilor NU se dau (nu se pot verifica aici și se pot schimba) → trimitere la regulamentul evenimentului.
// Fapte de produs (Admin API, doar citire, 10.12.2026; ACTIVE, cu stoc):
//   creatina-creapure (134): porție 5 g, 3–5 g pe zi, cu suficiente lichide; nu sub 18 ani, sarcină, alăptare.
//   prime-whey-1000g (465): 30 g cu 150–200 ml apă sau lapte; 24,4 g proteine, 120,6 kcal (Blueberry Vanilla); 1–4 porții/zi.
//   cluster-bomb-1000g (145): 30 g în 300–400 ml apă, pe parcursul antrenamentului; 19,9 g carbohidrați, 366 mg sodiu, 369 mg potasiu, 2400 mg creatină.
// Mențiuni (Reg. 432/2012): creatina (3 g/zi, eforturi succesive scurte și intense, adulți); proteinele – menținerea masei musculare.
// Studii verificate azi cu esummary + efetch (rezumat citit): 42780891 (Chittenden 2026: format 8 × 1 km + 8 stații; 89 de sportivi, 12 săptămâni;
//   prevalență săptămânală a problemelor de sănătate 30%; 14,4 accidentări la 1000 de ore; 73% de suprasolicitare; genunchiul 22%),
//   42697540 (Gutiérrez-Hellín 2026: 24 de bărbați din categoria de elită, timp mediu 69:58; viteza de alergare scade de la segment la segment;
//   intensitate medie 84% din pragul ventilator 2), 41133555 (Villarroel López 2025: recenzie de tip scoping, 39 de studii; VO2max +8–15%, forță
//   +10–20% la exercițiile mari, mai pronunțat la cei antrenați), 42189569 (Fernández-Navarrete 2026: 186.411 rezultate;
//   categorii individual, perechi, ștafetă), 42524284 (Rappelt 2026: alergarea ≈ 50% din timpul total; stațiile de forță adaugă mai mult
//   timp la cei mai lenți). Numele stațiilor NU apar în niciun rezumat → nu se dau (doar „standardizate, de forță și condiție fizică”). Din bibliotecă: 28642676 (Jäger 2017).
// Calcul propriu (marcat): 8 × 1 km = 8 km de alergare.
// Poza propusă: sedinta-foto-sala-fandare-instant-oats-1.jpg (imageAlt mai jos).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };

const SHORT = shortBox([
  'HYROX este un concurs de fitness în care alergi de opt ori câte 1 km, iar între ele lucrezi la opt stații de exerciții funcționale.',
  'Te pregătești pe trei piloni: alergare, forță și condiție fizică pe stații, apoi sesiuni care le combină.',
  'În săptămânile de pregătire mănânci mai mulți carbohidrați în zilele grele și proteine la fiecare masă.',
  'Creatina, proteina din zer și o băutură cu carbohidrați la sesiunile lungi sunt opționale, după mâncare.',
]);

const BODY = `<p><strong>Ce este HYROX: un concurs de fitness care alternează opt alergări de câte 1 km cu opt stații de exerciții funcționale de forță și condiție fizică. Te pregătești cu alergare, forță și sesiuni combinate, iar în săptămânile de pregătire mănânci carbohidrați în zilele grele și proteine la fiecare masă.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. HYROX este marcă înregistrată a deținătorului ei; folosim numele doar ca denumire a formatului de concurs, fără nicio legătură cu organizatorii.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este HYROX</a></li>
  <li><a href="#ce-cere">Ce cere de la corp</a></li>
  <li><a href="#pregatire">Cum te pregătești: săptămâna tip</a></li>
  <li><a href="#alimentatie">Ce mănânci în săptămânile de pregătire</a></li>
  <li><a href="#suplimente">Suplimentele: ce are rost</a></li>
  <li><a href="#accidentari">Accidentările: ce s-a observat</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este HYROX</h2>
<p>HYROX este un format de concurs de fitness în care opt intervale de alergare de câte 1 km alternează cu opt stații de exerciții funcționale; ordinea e fixă, deci toți participanții fac aceeași cursă (${pubmed('42780891', 'Chittenden și colab., 2026')}). În total, 8 km de alergare, plus stațiile.</p>
<p>Se concurează individual, în perechi sau în ștafetă: o analiză a 186.411 rezultate a publicat repere de timp pentru fiecare categorie și fiecare segment al cursei (${pubmed('42189569', 'Fernández-Navarrete și colab., 2026')}). Stațiile sunt standardizate, cu exerciții de forță și de condiție fizică; exercițiile exacte, greutățile și standardele de execuție le citești în regulamentul evenimentului la care te înscrii, pentru că pot varia de la un eveniment la altul.</p>
${table(['Element', 'Ce știm sigur', 'Ce verifici înainte de înscriere'], [
  ['Alergarea', '8 intervale de câte 1 km', 'traseul din sală și zona de trecere'],
  ['Stațiile', '8 stații de exerciții funcționale, în ordine fixă', 'exercițiile, greutățile și standardele de execuție'],
  ['Durata', 'la 24 de bărbați din categoria PRO, studiați, în medie aproximativ 70 de minute; la începători, mai mult', 'timpul limită, dacă există'],
  ['Categoriile', 'individual, în perechi și în ștafetă', 'ce categorie ți se potrivește'],
])}

${productBox(CREA, 'Un singur ingredient: creatină monohidrată micronizată Creapure®. Porție de 5 g; doza zilnică de pe etichetă: 3–5 g, cu suficiente lichide. Nu se recomandă sub 18 ani.', 'Vezi creatina Creapure®')}

<h2 id="ce-cere">Ce cere de la corp</h2>
<p>HYROX cere rezistență aerobă pentru alergare și forță-rezistență pentru stații, iar greul vine din combinație: alergi obosit după fiecare stație. Un studiu pe 24 de bărbați din categoria PRO, cu un timp mediu de 69:58, a găsit că alergarea se face sub intensitatea maximă, la aproximativ 84% din al doilea prag ventilator, iar viteza scade de la un kilometru la altul (${pubmed('42697540', 'Gutiérrez-Hellín și colab., 2026')}).</p>
<p>O analiză a rezultatelor din primele șapte sezoane a găsit că alergarea ocupă constant aproximativ 50% din timpul total, iar stațiile de forță adaugă cel mai mult timp la concurenții mai lenți (${pubmed('42524284', 'Rappelt și colab., 2026')}). Pentru un începător, asta înseamnă bază aerobă solidă, plus forță suficientă ca stațiile să nu te oprească. Limita: ambele lucrări privesc mai ales sportivi de nivel înalt.</p>

<h2 id="pregatire">Cum te pregătești: săptămâna tip</h2>
<p>Te pregătești pentru HYROX cu 3–5 antrenamente pe săptămână, care acoperă alergarea, forța și stațiile, plus o sesiune care le leagă. O recenzie de tip scoping a 39 de studii despre antrenamentul funcțional de mare intensitate a raportat creșteri de 8–15% ale VO2max și de 10–20% ale forței la exercițiile mari, mai pronunțate la cei deja antrenați (${pubmed('41133555', 'Villarroel López și Juárez Santos-García, 2025')}).</p>
<ul>
  <li><strong>Alergare ușoară (1–2 pe săptămână):</strong> 30–60 de minute în ritm de conversație.</li>
  <li><strong>Intervale (1 pe săptămână):</strong> de exemplu 6–8 × 1 km, cu pauze, în ritmul de concurs.</li>
  <li><strong>Forță (1–2 pe săptămână):</strong> genuflexiuni, îndreptări, fandări, împins, tracțiuni.</li>
  <li><strong>Sesiune combinată (1 pe săptămână):</strong> 1 km alergare, apoi o stație, de 3–4 ori, ca să te obișnuiești să alergi obosit.</li>
  <li><strong>Pauză:</strong> măcar o zi complet liberă.</li>
</ul>
<p>Recomandăm 8–12 săptămâni de pregătire dacă alergi deja și faci forță; dacă pornești de la zero, mai mult. Crește volumul treptat, nu cu toate componentele în aceeași săptămână.</p>

<h2 id="alimentatie">Ce mănânci în săptămânile de pregătire</h2>
<p>În săptămânile de pregătire pentru HYROX mănânci după antrenament: mai mulți carbohidrați în zilele cu intervale și sesiuni combinate, mai puțini în zilele ușoare, și proteine la fiecare masă.</p>
<p>La proteine, poziția Societății Internaționale de Nutriție Sportivă recomandă 1,4–2,0 g pe kg corp pe zi pentru cei care se antrenează, în porții de 20–40 g, la 3–4 ore (${pubmed('28642676', 'Jäger și colab., 2017')}). Calculul pe greutatea ta este în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.</p>
<ul>
  <li><strong>Zi grea:</strong> pâine, orez, paste sau cartofi la fiecare masă, plus o gustare cu carbohidrați înainte de antrenament.</li>
  <li><strong>Zi ușoară:</strong> porții mai mici de carbohidrați, legume și proteine ca de obicei.</li>
  <li><strong>După sesiunea combinată:</strong> o masă completă, cu 20–40 g de proteine, în 1–2 ore.</li>
  <li><strong>Apa:</strong> te cântărești înainte și după o sesiune lungă; diferența îți arată cât transpiri.</li>
</ul>

<h2 id="suplimente">Suplimentele: ce are rost</h2>
<p>Pentru HYROX, suplimentele cu sens sunt puține: creatina monohidrată, o proteină din zer când mesele nu ajung și, la sesiunile lungi, o băutură cu carbohidrați. Toate sunt opționale.</p>
<p><strong>Creatina:</strong> mențiunea autorizată în UE spune că „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, la 3 g pe zi, la adulți (${REG}). Se potrivește cu stațiile, nu cu alergarea în ritm constant. Pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a>: 3–5 g pe zi, zilnic.</p>
<p><strong>Proteina din zer:</strong> o porție de 30 g de <a href="/products/prime-whey-1000g">Prime Whey</a> are 24,4 g de proteine (Blueberry Vanilla). „Proteinele contribuie la menținerea masei musculare” (${REG}). Variantele sunt în colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>.</p>
<p><strong>Băutura cu carbohidrați:</strong> la sesiunile combinate de peste o oră, o porție de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu în 300–400 ml de apă; conține și 2400 mg de creatină, pe care o aduni cu restul. Cât și când, în <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamente de peste 90 de minute</a>.</p>

<h2 id="accidentari">Accidentările: ce s-a observat</h2>
<p>Accidentările la HYROX sunt mai ales de suprasolicitare, la picioare, pe fondul alergării. Un studiu prospectiv pe 89 de sportivi, urmăriți 12 săptămâni, a găsit o prevalență săptămânală de 30% a problemelor de sănătate și 14,4 accidentări la 1000 de ore; 73% au fost de suprasolicitare, iar genunchiul a fost cel mai des afectat (22%) (${pubmed('42780891', 'Chittenden și colab., 2026')}).</p>
<p>Practic: crește kilometrii treptat, nu sări peste zilele de pauză și învață tehnica la stații cu greutăți mici. O accidentare veche a fost cel mai puternic semnal de risc în acel studiu (${pubmed('42780891', 'Chittenden și colab., 2026')}); dacă ai una, vorbește cu medicul sau cu un kinetoterapeut înainte de a începe.</p>

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine și 120,6 kcal în porția de 30 g (Blueberry Vanilla), conform etichetei. Se amestecă în 150–200 ml de apă sau lapte; 1–4 porții pe zi.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este HYROX?</h3>
<p>Este un concurs de fitness în care alternezi opt alergări de câte 1 km cu opt stații de exerciții funcționale, într-o ordine fixă. Se concurează individual, în perechi sau în ștafetă.</p>
<h3>Ce probe are HYROX?</h3>
<p>Opt intervale de alergare de 1 km și opt stații standardizate de exerciții funcționale, de forță și de condiție fizică, într-o ordine fixă. Exercițiile exacte și greutățile le găsești în regulamentul evenimentului, pentru că pot varia.</p>
<h3>Cum arată un antrenament pentru HYROX?</h3>
<p>O săptămână tip are alergare ușoară, intervale de 1 km, una–două sesiuni de forță și o sesiune combinată, în care alergi 1 km și apoi lucrezi la o stație, de câteva ori. Plus cel puțin o zi de pauză.</p>
<h3>Cât durează pregătirea pentru HYROX?</h3>
<p>Dacă alergi deja și faci forță, 8–12 săptămâni sunt un reper rezonabil. Dacă pornești de la zero, construiește întâi baza de alergare și forță, câteva luni.</p>
<h3>Ce mănânci când te pregătești pentru HYROX?</h3>
<p>Carbohidrați mai mulți în zilele grele, proteine la fiecare masă, în porții de 20–40 g, și apă după cât transpiri. Suplimentele vin după mâncare și sunt opționale.</p>`;

const SOURCES = sources([
  src('Chittenden E și colab. Prevalence, burden and risk markers of health problems in HYROX athletes: a 12-week prospective cohort study. Front Sports Act Living. 2026;8:1937574.', '42780891', '10.3389/fspor.2026.1937574'),
  src('Fernández-Navarrete I și colab. Where am I struggling? Detailed benchmarks for every workout and category in Hyrox© competition. J Sports Med Phys Fitness. 2026;66(10):1087-1094.', '42189569', '10.23736/S0022-4707.26.17926-2'),
  src('Rappelt L și colab. Longitudinal performance development in PRO and ELITE HYROX competitions across the first seven competitive seasons. Front Physiol. 2026;17:1847569.', '42524284', '10.3389/fphys.2026.1847569'),
  src('Gutiérrez-Hellín J și colab. Relative Running Intensity and Pacing During an Official HYROX PRO MEN Competition: The HYScience Study. Int J Sports Physiol Perform. 2026 (online înainte de tipar).', '42697540', '10.1123/ijspp.2026-0098'),
  src('Villarroel López P, Juárez Santos-García D. High Intensity Functional Training in Hybrid Competitions: A Scoping Review of Performance Models and Physiological Adaptations. J Funct Morphol Kinesiol. 2025;10(4):365.', '41133555', '10.3390/jfmk10040365'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Aproximativ 30–60 g de carbohidrați pe oră și lichide după transpirație.' },
  { handle: 'suplimente-pentru-crossfit', title: 'Suplimente pentru CrossFit: ce are sens și ce arată studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-franghii-cluster-shaker-2.jpg?v=1796918141', summary: 'Creatină, proteină, carbohidrați la sesiuni lungi și pre-workout opțional.' },
]);

const META = {
  handle: 'hyrox-ce-este-cum-te-pregatesti',
  title: 'Ce este HYROX, cum te pregătești și ce mănânci',
  seoTitle: 'Ce este HYROX și cum te pregătești',
  seoDesc: 'Ce este HYROX: 8 alergări de 1 km alternate cu 8 stații funcționale. Cum arată o săptămână de pregătire, ce mănânci și ce suplimente au rost, cu studii.',
  summary: 'HYROX este un concurs de fitness care alternează opt alergări de câte 1 km cu opt stații de exerciții funcționale. Te pregătești cu alergare, forță și sesiuni combinate, iar în săptămânile de pregătire mănânci mai mulți carbohidrați în zilele grele și proteine la fiecare masă.',
  keyword: 'ce este HYROX',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:ghid:hyrox-ce-este-pregatire-alimentatie'],
  imageAlt: 'Sportivă care face fandări laterale cu o ganteră într-o sală de antrenament, cu un tub de Instant Oats pe un suport alături',
  intrebariRadar: ['Ce este HYROX?', 'Ce probe are HYROX?', 'Cum arată un antrenament pentru HYROX?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'arzător', ' lei', 'refacere', 'energie', 'sursă de', 'fără gluten'], ['garantat', 'refacere', 'energie']);
