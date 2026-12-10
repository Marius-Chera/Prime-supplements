// Lotul 7, extinderea a doua din 10.12.2026, nr. 63: „ce magneziu pentru crampe musculare” · „suplimente pentru crampe musculare” (sugestii Google România).
// Anti-dublare (Admin API + curl, 10.12): handle 404; nu există niciun articol cu „crampe” în titlu. Articolele despre magneziu
//   (magneziu-sportivi-cat-iei-eticheta, magneziu-sportivi-necesar-pierderi-prin-transpiratie, semne-deficit-magneziu-sa-urmaresti,
//   magneziu-seara-somn-il-iei-doza, magneziu-bisglicinat-vs-citrat – lot 6, apare 14.12) nu tratează crampele; potasiu-sau-magneziu-diferenta
//   (lot 7, nepublicat) are chiar „cramp” pe lista de cuvinte interzise. Aici doar unghiul din handle: ce spune UE, ce arată recenzia
//   Cochrane, ce se știe despre crampele din efort, cum citești eticheta dacă tot vrei magneziu, când mergi la medic.
// Fapte de produs (Admin API, doar citire, 10.12.2026, toate ACTIVE):
//   magneziu-bisglicinat-80-caps (stoc 721): 300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat pe capsulă vegetală;
//     3 capsule/zi (aprox. 64,5% VNR, cum scrie pe pagină); cu sau fără alimente; mențiuni pe pagină: sistem muscular, sistem nervos, sănătate psihică.
//   magnesium-citrate-80-caps (stoc 35): 225 mg magneziu/capsulă (60% VNR), 2 capsule/zi = 450 mg (120% VNR), preferabil în timpul mesei;
//     gelatină; nu sub 18 ani, sarcină, alăptare.
//   potassium-complex-80-caps (stoc 109): 324 mg potasiu (16,2% VNR) + 240 mg magneziu (63,9% VNR) la 3 capsule/zi, de preferat în timpul mesei;
//     gelatină; nu sub 18 ani, sarcină, alăptare.
// NEFOLOSIT (contradicție pe site): numărul notificării la bisglicinat – descrierea spune „C.R.S.P. Cluj, AC nr. 4637/2024”, metafield-urile „AC 4820/2024”.
// Mențiuni: text oficial RO al Reg. 432/2012 citit azi (publications.europa.eu/resource/celex/32012R0432, limba ro): „Magneziul contribuie la
//   funcționarea normală a sistemului muscular”, „…a sistemului nervos”, „…la echilibrul electrolitic”, „…la reducerea oboselii și extenuării”;
//   „Potasiul contribuie la funcționarea normală a sistemului muscular”. În listă nu există nicio mențiune despre crampe.
// PMID-uri verificate azi, 10.12.2026 (efetch rezumat): 32956536 (Garrison și colab., Cochrane 2020: 11 studii, 735 de persoane; la crampele
//   idiopatice, mai ales vârstnici, diferențe mici și nesemnificative; sarcină: rezultate contradictorii; niciun RCT la crampele din efort;
//   efecte digestive la 11–37% față de 10–14% la control), 18981039 (Schwellnus 2009), 31696455 (Maughan și Shirreffs 2019),
//   34185846 (Miller și colab. 2022). Din bibliotecă: 17172008 (Nielsen și Lukaski 2006).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const MG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };
const K = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };

const SHORT = shortBox([
  'În UE nu există nicio mențiune de sănătate autorizată pentru magneziu și crampe musculare, la nicio formă de magneziu.',
  pubmed('32956536', 'Recenzia Cochrane din 2020') + ' (11 studii, 735 de persoane) a găsit diferențe mici și nesemnificative față de placebo la crampele fără cauză cunoscută.',
  'Pentru crampele din timpul efortului, aceeași ' + pubmed('32956536', 'recenzie') + ' nu a găsit niciun studiu randomizat cu magneziu.',
  'Crampele care se repetă, apar noaptea sau nu trec se discută cu medicul, nu cu un flacon de capsule.',
]);

const BODY = `<p><strong>Ce magneziu pentru crampe musculare? Niciunul anume: nicio formă nu are în UE o mențiune de sănătate autorizată pentru crampe, iar recenzia Cochrane din 2020 a conchis că este puțin probabil ca suplimentele cu magneziu să aducă un efect relevant la adulții în vârstă cu crampe. Pentru crampele din efort, magneziul nu a fost testat în niciun experiment randomizat. Crampele repetate se discută cu medicul.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv trei produse cu magneziu. Tocmai de aceea spunem aici ce are dovezi și ce nu; exemplele folosesc etichetele noastre, pentru că le cunoaștem cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce magneziu pentru crampe musculare: răspunsul cinstit</a></li>
  <li><a href="#mentiuni">Ce are voie să scrie pe etichetă</a></li>
  <li><a href="#cochrane">Ce a găsit recenzia Cochrane</a></li>
  <li><a href="#efort">Crampele din timpul efortului: ce se știe</a></li>
  <li><a href="#eticheta">Dacă tot vrei magneziu: cum citești eticheta</a></li>
  <li><a href="#medic">Când mergi la medic</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce magneziu pentru crampe musculare: răspunsul cinstit</h2>
<p>Niciunul în mod special: bisglicinatul, citratul și celelalte forme sunt surse de magneziu, iar pentru crampe nu există dovezi solide la niciuna. Diferă între ele prin cantitatea de magneziu pe capsulă, prin toleranța digestivă și prin modul de administrare, nu printr-un efect dovedit asupra crampelor.</p>
<p>Ce rămâne adevărat este că magneziul este un mineral de care corpul are nevoie zilnic, în primul rând din mâncare. Un supliment are rost când aportul tău din alimentație este mic, nu ca soluție pentru un cârcel.</p>
${table(['Întrebarea ta', 'Răspunsul scurt'], [
  ['Are magneziul o mențiune autorizată pentru crampe?', 'Nu, la nicio formă.'],
  ['Ce a găsit recenzia Cochrane la adulții în vârstă?', 'Diferențe mici, nesemnificative față de placebo.'],
  ['Dar la crampele din efort?', 'Niciun studiu randomizat cu magneziu.'],
  ['Dar în sarcină?', 'Rezultate contradictorii; decide medicul.'],
  ['Ce poate spune o etichetă?', 'Că magneziul contribuie la funcționarea normală a sistemului muscular.'],
])}

${productBox(MG, 'Sursă de magneziu, nu un produs pentru crampe: 300 mg magneziu bisglicinat (21,52% VNR) și 100 mg magneziu malat pe capsulă vegetală. Doza de pe etichetă: 3 capsule pe zi.', 'Vezi Magneziu bisglicinat')}

<h2 id="mentiuni">Ce are voie să scrie pe etichetă</h2>
<p>Pe eticheta unui supliment cu magneziu pot apărea doar mențiunile din ${REG}, în formularea oficială, iar printre ele nu se află niciuna despre crampe.</p>
<p>Cele care au legătură cu mușchii și cu efortul sunt acestea: „Magneziul contribuie la funcționarea normală a sistemului muscular”, „Magneziul contribuie la funcționarea normală a sistemului nervos”, „Magneziul contribuie la echilibrul electrolitic” și „Magneziul contribuie la reducerea oboselii și extenuării”. Se pot folosi doar dacă doza zilnică aduce cel puțin 15% din valoarea nutrițională de referință (VNR), adică din 375 mg.</p>
<p>„Funcționarea normală a sistemului muscular” descrie rolul mineralului în corp. Nu înseamnă că o capsulă oprește un cârcel și nici că îl face mai rar. La fel stau lucrurile cu potasiul, care are și el mențiunea despre sistemul muscular, fără nimic despre crampe.</p>

<h2 id="cochrane">Ce a găsit recenzia Cochrane</h2>
<p>Recenzia Cochrane despre magneziu și crampele musculare, actualizată în 2020, este cea mai riguroasă sinteză pe această temă și are un rezultat modest. Autorii au adunat 11 studii randomizate, cu 735 de persoane (${pubmed('32956536', 'Garrison și colab., 2020')}).</p>
<ul>
  <li><strong>Crampe fără cauză cunoscută, mai ales la vârstnici:</strong> după patru săptămâni, diferențele față de placebo la numărul de crampe pe săptămână au fost mici și nesemnificative statistic. Nici intensitatea și nici durata crampelor nu au diferit.</li>
  <li><strong>Crampe în sarcină:</strong> rezultatele se contrazic, iar autorii cer date noi.</li>
  <li><strong>Crampe din efort:</strong> autorii nu au găsit niciun experiment randomizat care să fi testat magneziul.</li>
</ul>
<p>Concluzia lor (${pubmed('32956536', 'Garrison și colab., 2020')}): este puțin probabil ca suplimentele cu magneziu să aducă un efect relevant clinic la adulții în vârstă cu crampe. În studiile cu magneziu oral au apărut mai ales efecte digestive, de exemplu diaree, la 11–37% dintre participanți, față de 10–14% în grupurile de control.</p>
<p>Limita acestei concluzii trebuie spusă și ea: participanții erau în mare parte vârstnici cu crampe nocturne, nu sportivi. La sportivi, efectul pur și simplu nu s-a măsurat.</p>

<h2 id="efort">Crampele din timpul efortului: ce se știe</h2>
<p>Cauza crampelor din efort nu este pe deplin lămurită, iar specialiștii vorbesc astăzi despre mai mulți factori, nu despre un singur mineral care lipsește.</p>
<p>O recenzie din 2009 arată că ideea „crampele vin din pierderea de electroliți și din deshidratare” se sprijinea mai ales pe observații clinice și pe serii mici de cazuri, iar patru studii prospective nu au confirmat-o; autorul consideră mai bine susținută ipoteza unui control neuromuscular modificat de oboseala mușchiului (${pubmed('18981039', 'Schwellnus, 2009')}). O sinteză mai nouă admite că unele cazuri par legate de echilibrul apei și al sării, altele de oboseala mușchiului, și că niciun remediu popular nu funcționează constant (${pubmed('31696455', 'Maughan și Shirreffs, 2019')}).</p>
<p>Ce recomandă practic o trecere în revistă pentru medicii și kinetoterapeuții sportivi: când apare crampa, întindere statică blândă a mușchiului până când cedează; după aceea, căutarea factorilor de risc ai fiecărui sportiv, în loc de sfaturi generale de tipul „bea mai multe lichide” (${pubmed('34185846', 'Miller și colab., 2022')}).</p>
<p>La antrenamentele lungi contează oricum lichidele și carbohidrații, din motive care nu țin de crampe; detaliile sunt în articolul despre <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamentele de peste 90 de minute</a>. Cât magneziu se pierde prin transpirație am explicat în <a href="/blogs/news/magneziu-sportivi-necesar-pierderi-prin-transpiratie">magneziul la sportivi</a>.</p>

<h2 id="eticheta">Dacă tot vrei magneziu: cum citești eticheta</h2>
<p>Dacă mănânci puține alimente bogate în magneziu și vrei un supliment, îl alegi ca sursă de magneziu și compari procentul din VNR la doza zilnică, nu promisiunile de pe ambalaj.</p>
${table(['Ce compari', 'Magneziu bisglicinat Prime Health', 'Citrat de magneziu', 'Potassium Complex'], [
  ['Magneziu la doza zilnică', 'aproximativ 64,5% din VNR', '450 mg (120% VNR)', '240 mg (63,9% VNR)'],
  ['Potasiu la doza zilnică', 'nu conține', 'nu conține', '324 mg (16,2% VNR)'],
  ['Doza de pe etichetă', '3 capsule pe zi', '2 capsule pe zi', '3 capsule pe zi'],
  ['Cum se ia', 'cu sau fără alimente', 'preferabil în timpul mesei', 'de preferat în timpul mesei'],
  ['Capsulă', 'vegetală', 'gelatină', 'gelatină'],
  ['Sub 18 ani, sarcină, alăptare', 'întrebi medicul', 'nu se recomandă', 'nu se recomandă'],
])}
<p><a href="/products/magneziu-bisglicinat-80-caps">Magneziul bisglicinat</a> este legat de aminoacidul glicină, iar <a href="/products/magnesium-citrate-80-caps">Citratul de magneziu</a> aduce mai mult magneziu pe capsulă. <a href="/products/potassium-complex-80-caps">Potassium Complex</a> are în aceeași capsulă potasiu și magneziu. Dacă iei două dintre ele în aceeași zi, aduni magneziul și poți trece de 100% din VNR; alegi unul singur sau întrebi farmacistul.</p>
<p>Diferența dintre forme este tratată separat, în <a href="/blogs/news/magneziu-bisglicinat-vs-citrat">Magneziu bisglicinat sau citrat</a>, iar restul mineralelor sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

<h2 id="medic">Când mergi la medic</h2>
<p>Mergi la medic când crampele se repetă, te trezesc noaptea, nu cedează la întindere sau vin împreună cu alte semne; un supliment nu lămurește cauza.</p>
<ul>
  <li>crampe dese, fără legătură cu efortul, sau care apar mai ales noaptea;</li>
  <li>crampe însoțite de umflarea piciorului, amorțeli sau scăderea forței;</li>
  <li>crampe apărute după ce ai început un medicament nou;</li>
  <li>crampe în sarcină: eticheta Citratului de magneziu și a Potassium Complex nu recomandă produsele în sarcină și alăptare, deci decide medicul;</li>
  <li>probleme renale: orice supliment cu magneziu sau potasiu se ia doar cu acordul medicului.</li>
</ul>
<p>Semnele unui aport mic de magneziu sunt nespecifice și nu pun singure un diagnostic; despre ele am scris în <a href="/blogs/news/semne-deficit-magneziu-sa-urmaresti">Semne de deficit de magneziu</a>.</p>

${productBox(K, 'Potasiu și magneziu în aceeași capsulă: 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR) la 3 capsule pe zi, de preferat în timpul mesei. Nu are mențiuni despre crampe.', 'Vezi Potassium Complex')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce magneziu pentru crampe musculare?</h3>
<p>Nicio formă de magneziu nu are o mențiune autorizată în UE pentru crampe, iar recenzia Cochrane din 2020 nu a găsit un efect relevant la adulții în vârstă. Dacă vrei magneziu pentru că mănânci puțin din alimentele care îl conțin, alegi după procentul din VNR și după toleranță.</p>
<h3>Suplimente pentru crampe musculare: există unele cu dovezi?</h3>
<p>Niciun supliment nu are în UE o mențiune de sănătate autorizată pentru crampe. Sintezele despre crampele din efort arată că niciun remediu nu funcționează constant; pe moment, măsura recomandată este întinderea blândă a mușchiului.</p>
<h3>Magneziu bisglicinat sau citrat pentru crampe?</h3>
<p>Pentru crampe, niciuna dintre forme nu are dovezi în plus față de cealaltă. Diferă cantitatea de magneziu la doza zilnică (aproximativ 64,5% din VNR la bisglicinat, 120% la citrat), capsula și modul de administrare.</p>
<h3>Potasiul ajută la crampe musculare?</h3>
<p>Potasiul are mențiunea „contribuie la funcționarea normală a sistemului muscular”, dar nicio mențiune despre crampe. Cine are probleme renale sau un tratament zilnic întreabă medicul înainte de orice supliment cu potasiu.</p>
<h3>Când mergi la medic pentru crampe musculare?</h3>
<p>Când se repetă des, apar noaptea, nu cedează la întindere sau vin cu umflături, amorțeli ori scăderea forței. La fel în sarcină și dacă iei zilnic un medicament.</p>`;

const SOURCES = sources([
  src('Garrison SR și colab. Magnesium for skeletal muscle cramps. Cochrane Database Syst Rev. 2020;9(9):CD009402.', '32956536', '10.1002/14651858.CD009402.pub3'),
  src('Schwellnus MP. Cause of exercise associated muscle cramps (EAMC) – altered neuromuscular control, dehydration or electrolyte depletion? Br J Sports Med. 2009;43(6):401-8.', '18981039', '10.1136/bjsm.2008.050401'),
  src('Maughan RJ, Shirreffs SM. Muscle Cramping During Exercise: Causes, Solutions, and Questions Remaining. Sports Med. 2019;49(Suppl 2):115-124.', '31696455', '10.1007/s40279-019-01162-1'),
  src('Miller KC și colab. An Evidence-Based Review of the Pathophysiology, Treatment, and Prevention of Exercise-Associated Muscle Cramps. J Athl Train. 2022;57(1):5-15.', '34185846', '10.4085/1062-6050-0696.20'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'magneziu-sportivi-necesar-pierderi-prin-transpiratie', title: 'Magneziu sportivi: necesar și pierderi prin transpirație', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-sportivi-necesar-pierderi-prin-transpiratie-din-sedinta-foto-sala-antrenament-biceps-gantera-1.jpg?v=1795755853', summary: 'Cât magneziu pierzi la efort și ce se știe despre suplimentare.' },
  { handle: 'semne-deficit-magneziu-sa-urmaresti', title: 'Semne de deficit de magneziu: ce să urmărești', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-semne-deficit-magneziu-sa-urmaresti.jpg?v=1794571443', summary: 'Semnele sunt nespecifice; deficitul se confirmă cu medicul și cu analize.' },
]);

const META = {
  handle: 'magneziu-pentru-crampe-musculare',
  title: 'Magneziu pentru crampe musculare: ce arată studiile',
  seoTitle: 'Magneziu pentru crampe musculare: ce arată studiile',
  seoDesc: 'Ce magneziu pentru crampe musculare? Nicio formă nu are mențiune autorizată în UE; vezi ce a găsit recenzia Cochrane și când mergi la medic.',
  summary: 'Nicio formă de magneziu nu are în UE o mențiune de sănătate autorizată pentru crampe musculare. Recenzia Cochrane din 2020 (11 studii, 735 de persoane) a găsit diferențe mici și nesemnificative față de placebo la adulții în vârstă și niciun studiu randomizat la crampele din efort. Crampele repetate se discută cu medicul.',
  keyword: 'magneziu pentru crampe musculare',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ce-arata-studiile:magneziu-crampe-musculare'],
  imageAlt: '',
  intrebariRadar: ['Ce magneziu pentru crampe musculare?', 'Suplimente pentru crampe musculare: există unele cu dovezi?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'scapi de', 'scapă de', 'previn', 'combate', 'elimină cramp', 'relax', 'beneficii', ' lei'], ['scapi', 'scapă', 'previn', 'cel mai bun', 'combate']);
