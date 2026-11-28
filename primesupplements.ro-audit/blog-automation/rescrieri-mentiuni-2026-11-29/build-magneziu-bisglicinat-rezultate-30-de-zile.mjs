// Rescrierea articolului magneziu-bisglicinat-rezultate-30-de-zile (29.11.2026), aprobată de Marius („Da, următoarele 5”).
// Problema: handle-ul și textul vechi promiteau „rezultate după 30 de zile” (plan pe zile, „30 de zile” în title/description),
// plus tabel cu „biodisponibilitate foarte ridicată”, secțiune „relaxare mentală”, mențiune despre somn/crampe/stres repetată.
// Unghi nou: forma bisglicinat (chelat) față de oxid și citrat, cum citești eticheta (compus vs magneziu, % VNR),
// condiția mențiunilor UE verificată pe etichetă, cum se iau cele 3 capsule, cine discută cu medicul.
// Fără canibalizare: „ce este + cui i se potrivește” e în magneziu-bisglicinat-cum-iti-dai-seama-daca,
// ora din zi în magneziu-seara-somn-il-iei-doza, semnele în semne-deficit-magneziu-sa-urmaresti,
// necesarul sportivilor în magneziu-sportivi-cat-iei-eticheta / magneziu-sportivi-necesar-pierderi-prin-transpiratie.
// Fapte de produs: magneziu-bisglicinat-80-caps, metafield-urile custom.ingrediente / custom.detalii_produs, citite pe 29.11.
// Condiția mențiunilor: 21,52% VNR pe capsulă × 3 = 64,56% VNR la doza zilnică (prag 15%) → mențiunile pentru magneziu sunt permise.
// Studii verificate cu esummary + efetch pe 29.11.2026: 34111673, 14596323, 11794633, 7815675, 31747218.
// Handle, data publicării și imaginea rămân; se schimbă doar textul alternativ (imagine AI cu flacoane inventate „Natural/Synthetic”).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };
const EFSA_MG = '<a href="https://doi.org/10.2903/j.efsa.2015.4186" rel="noopener">EFSA, 2015</a>';

const META = {
  handle: 'magneziu-bisglicinat-rezultate-30-de-zile',
  id: 'gid://shopify/Article/1023859491191',
  title: 'Magneziu bisglicinat: cum îl iei și ce scrie pe etichetă',
  seoTitle: 'Magneziu bisglicinat: cum îl iei și ce scrie pe etichetă',
  seoDesc: 'Magneziu bisglicinat: ce este forma chelată, cum diferă de oxid și citrat, cum citești procentul din VNR de pe etichetă și cum iei 3 capsule pe zi.',
  summary: 'Magneziul bisglicinat este magneziu legat de glicină, o formă chelată. Pe etichetă contează procentul din VNR, nu miligramele compusului: la Magneziu bisglicinat Prime Health, 3 capsule pe zi aduc 64,56% din VNR pentru magneziu, peste pragul de 15% de la care se pot folosi mențiunile de sănătate autorizate în UE.',
  keyword: 'magneziu bisglicinat',
  imageAlt: 'Două flacoane generice de capsule și două borcănele cu capsule, pe o masă albă',
};

const SHORT = [
  'Magneziul bisglicinat este magneziu legat de două molecule de glicină, adică o formă chelată, organică.',
  'Pe etichetă, „300 mg” înseamnă masa compusului, nu magneziul ca mineral; procentul din VNR îți spune cât magneziu primești.',
  'La Magneziu bisglicinat Prime Health, doza zilnică este de 3 capsule: 3 × 21,52% = 64,56% din VNR pentru magneziu.',
  'Cine are o boală de rinichi sau ia medicamente discută cu medicul înainte de orice supliment cu magneziu.',
];

const BODY = `<p><strong>Magneziul bisglicinat este o formă de magneziu în care mineralul este legat de două molecule de glicină, un aminoacid; de aceea i se spune și chelat de magneziu. Se ia zilnic, în doza de pe etichetă: la Magneziu bisglicinat Prime Health, 3 capsule pe zi, care aduc 64,56% din valoarea nutrițională de referință (VNR) pentru magneziu.</strong></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#forma-chelata">Ce înseamnă forma bisglicinat (chelată)</a></li>
  <li><a href="#bisglicinat-oxid-citrat">Magneziu bisglicinat, oxid sau citrat: ce spun studiile</a></li>
  <li><a href="#eticheta">Cum citești eticheta: compus, magneziu și VNR</a></li>
  <li><a href="#mentiuni">Ce mențiuni de sănătate are voie să poarte</a></li>
  <li><a href="#cum-il-iei">Cum iei Magneziu bisglicinat Prime Health</a></li>
  <li><a href="#medicul">Cine discută cu medicul înainte</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="forma-chelata">Ce înseamnă forma bisglicinat (chelată)</h2>
<p>Într-un supliment, magneziul e mereu legat de o altă substanță. În magneziul bisglicinat, un atom de magneziu e prins între două molecule de glicină, cel mai mic aminoacid; legătura de tip „cleștar” se numește chelat.</p>
<p>Celelalte forme des întâlnite sunt sărurile: oxidul (magneziu cu oxigen), citratul (cu acid citric), malatul (cu acid malic) sau carbonatul. Oxidul și carbonatul sunt forme anorganice; citratul, malatul și bisglicinatul sunt organice.</p>
<p>Forma schimbă cât magneziu are un gram de compus și cât de ușor îl tolerează stomacul, nu ce face magneziul după absorbție.</p>

<h2 id="bisglicinat-oxid-citrat">Magneziu bisglicinat, oxid sau citrat: ce spun studiile</h2>
<p>Formele organice par absorbite mai bine decât oxidul, dar diferențele dintre ele sunt mai mici decât sugerează reclamele. O recenzie sistematică a analizat 14 studii, alese din 433, și a concluzionat că formele anorganice par mai puțin biodisponibile decât cele organice, iar procentul absorbit depinde de doză (${pubmed('34111673', 'Pardo și colab., 2021')}).</p>
<p>Într-un studiu randomizat, dublu-orb, cu 46 de adulți sănătoși, care au luat 300 mg de magneziu pe zi timp de 60 de zile, chelatul cu aminoacizi și citratul au fost absorbite mai bine decât oxidul, iar oxidul nu s-a deosebit de placebo. Cele mai mari valori în sânge le-a avut însă citratul, nu chelatul (${pubmed('14596323', 'Walker și colab., 2003')}).</p>
<p>Alt studiu, pe voluntari sănătoși, a măsurat pentru oxid o absorbție de doar 4%, iar unele săruri anorganice, precum clorura, s-au absorbit la fel de bine ca cele organice (${pubmed('11794633', 'Firoz și Graber, 2001')}).</p>
<p>Despre bisglicinat în mod special, datele sunt puține. Un studiu încrucișat, pe doar 12 pacienți cu o parte din intestin operată, a găsit absorbție egală cu oxidul la grupul întreg, mai bună la cei 4 care absorbeau cel mai slab, și o toleranță mai bună pentru chelat la toți pacienții (${pubmed('7815675', 'Schuette și colab., 1994')}).</p>
${table(['Forma', 'Tip', 'Ce au găsit studiile citate'], [
  ['Bisglicinat (chelat cu glicină)', 'organică', 'tolerat mai bine decât oxidul într-un studiu mic, pe 12 pacienți'],
  ['Chelat cu aminoacizi', 'organică', 'absorbit mai bine decât oxidul după 60 de zile'],
  ['Citrat', 'organică', 'cele mai mari valori în sânge în studiul pe 46 de adulți'],
  ['Oxid', 'anorganică', 'absorbție de circa 4%, fără diferență față de placebo într-un studiu'],
])}
<p>Concluzia practică: între bisglicinat și citrat nu există un câștigător clar (${pubmed('14596323', 'Walker și colab., 2003')}). Bisglicinatul se alege mai ales pentru toleranță, iar oxidul are cea mai slabă absorbție dintre formele comparate.</p>

${productBox(P, 'Capsule vegetale cu două forme de magneziu: 300 mg magneziu bisglicinat (21,52% VNR) și 100 mg magneziu malat în fiecare capsulă, conform etichetei.', 'Vezi produsul')}

<h2 id="eticheta">Cum citești eticheta: compus, magneziu și VNR</h2>
<p>Pe eticheta unui supliment cu magneziu, cifra mare din dreptul formei este de obicei masa compusului, iar procentul din VNR arată cât magneziu primești de fapt. VNR pentru magneziu este de 375 mg pe zi pentru adulți și se raportează mereu la magneziul ca mineral, nu la compus.</p>
<p>Iată eticheta Magneziu bisglicinat Prime Health, rând cu rând, cum apare în pagina produsului:</p>
${table(['Rând de pe etichetă', 'Ce înseamnă'], [
  ['Magneziu bisglicinat 300 mg (21,52% VNR)', 'masa compusului într-o capsulă; procentul din VNR este cel care contează'],
  ['Magneziu malat 100 mg', 'a doua formă de magneziu din capsulă, magneziu legat de acid malic'],
  ['Extract de bambus (Bambusa vulgaris), 70% siliciu, 5 mg', 'ingredient separat, fără magneziu'],
  ['Făină de orez 300 mg', 'agent de încărcare; capsula este vegetală'],
  ['3 capsule pe zi', 'doza zilnică; 3 × 21,52% = 64,56% din VNR pentru magneziu'],
  ['80 de capsule (56,24 g)', 'aproximativ 26 de zile la 3 capsule pe zi (calcul: 80 ÷ 3)'],
])}
<p>Greșeala frecventă: compari 300 mg de bisglicinat cu 300 mg de oxid. Partea de magneziu din compus diferă de la o formă la alta, așa că suplimentele se compară prin procentul din VNR la doza zilnică.</p>
<p>Exemplu din magazin: la <a href="/products/magnesium-citrate-80-caps">citratul de magneziu</a>, eticheta declară direct magneziul, 225 mg pe capsulă (60% VNR), la o doză de 2 capsule pe zi.</p>
<p>Pe orice flacon verifici forma exactă, procentul din VNR la doza zilnică și doza recomandată. Pentru context, EFSA consideră adecvat pentru adulți un aport de 350 mg pe zi la bărbați și 300 mg pe zi la femei, din toate sursele (${EFSA_MG}). Am explicat mai pe larg citirea etichetei pentru sportivi în <a href="/blogs/news/magneziu-sportivi-cat-iei-eticheta">magneziul la sportivi: cât iei și ce verifici pe etichetă</a>.</p>

<h2 id="mentiuni">Ce mențiuni de sănătate are voie să poarte</h2>
<p>Un supliment cu magneziu poate folosi mențiunile de sănătate autorizate în UE doar dacă doza zilnică aduce cel puțin 15% din VNR, adică minimum 56,25 mg de magneziu. Magneziu bisglicinat Prime Health aduce 64,56% din VNR la 3 capsule, deci condiția este îndeplinită.</p>
<p>La această doză, conform ${REG}:</p>
<ul>
  <li>Magneziul contribuie la reducerea oboselii și extenuării.</li>
  <li>Magneziul contribuie la funcționarea normală a sistemului muscular.</li>
  <li>Magneziul contribuie la echilibrul electrolitic.</li>
</ul>
<p>Mențiunile sunt aceleași pentru orice formă de magneziu, iar bisglicinatul nu adaugă altele. Niciun supliment nu poate promite un efect după un număr fix de zile.</p>

<h2 id="cum-il-iei">Cum iei Magneziu bisglicinat Prime Health</h2>
<p>Doza de pe etichetă este de 3 capsule pe zi, sau cum îți recomandă specialistul, fără să o depășești. Conform datelor produsului, capsulele se pot lua cu sau fără alimente, cu apă.</p>
<ul>
  <li><strong>Când:</strong> eticheta nu fixează ora; le poți lua pe toate la o masă sau împărțite pe parcursul zilei. Pentru alegerea momentului, vezi <a href="/blogs/news/magneziu-seara-somn-il-iei-doza">magneziul seara sau dimineața: când se ia și ce doză</a>.</li>
  <li><strong>Adună sursele:</strong> dacă mai iei multivitamine sau o băutură cu electroliți, adună magneziul de pe toate etichetele.</li>
  <li><strong>Cât ține un flacon:</strong> 80 de capsule la 3 pe zi înseamnă aproximativ 26 de zile.</li>
</ul>
<p>La sportivii cu care lucrăm, verificăm întâi alimentația (semințe, nuci, leguminoase, legume verzi); suplimentul completează un aport scăzut.</p>
<p>Se poate lua la aceeași masă cu <a href="/products/vitamina-d3-k2">vitamina D3 + K2 Prime Health</a>. Produsul are nota 4,75 din 5, din 8 recenzii, iar livrarea este gratuită la comenzile peste 300 de lei.</p>

<h2 id="medicul">Cine discută cu medicul înainte</h2>
<p>Rinichii sunt organul care elimină magneziul în plus, așa că funcția renală contează cel mai mult. Nivelul prea mare de magneziu în sânge este rar și apare aproape doar când rinichii funcționează slab, când se ia prea mult magneziu sau ambele (${pubmed('31747218', 'Chokshi și Rout, StatPearls')}).</p>
<p>Întreabă medicul sau farmacistul înainte să începi dacă:</p>
<ul>
  <li>ai o boală de rinichi sau valori modificate ale funcției renale la analize;</li>
  <li>iei antibiotice din grupa tetraciclinelor sau chinolonelor, medicamente pentru oase (bisfosfonați) ori hormoni tiroidieni, pentru că magneziul le poate reduce absorbția și trebuie luate la distanță;</li>
  <li>iei diuretice, medicamente pentru inimă sau pentru aciditate (inhibitori de pompă de protoni) folosite pe termen lung;</li>
  <li>ești însărcinată sau alăptezi.</li>
</ul>
<p>Un deficit nu se ghicește după simptome; vezi <a href="/blogs/news/semne-deficit-magneziu-sa-urmaresti">semne de deficit de magneziu</a>, iar diagnosticul îl pune medicul.</p>

${productBox(P, 'Flacon cu 80 de capsule vegetale de la Prime Supplements, gama Prime Health: 3 capsule pe zi, 64,56% din VNR pentru magneziu la doza zilnică.', 'Comandă Magneziu bisglicinat')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce înseamnă „300 mg” pe flaconul de magneziu bisglicinat?</h3>
<p>Este masa de magneziu bisglicinat dintr-o capsulă, adică a compusului, nu cantitatea de magneziu. Cât magneziu primești îți arată procentul din VNR: 21,52% pe capsulă, 64,56% la 3 capsule.</p>
<h3>Magneziul bisglicinat se absoarbe mai bine decât citratul?</h3>
<p>Nu există o dovadă clară. Formele organice par absorbite mai bine decât oxidul, iar în comparația directă citratul a dat cele mai mari valori în sânge (${pubmed('14596323', 'Walker și colab., 2003')}).</p>
<h3>Câte capsule de magneziu bisglicinat iau pe zi?</h3>
<p>Eticheta Prime Health recomandă 3 capsule pe zi, sau cum îți recomandă specialistul. Nu depăși această doză și adună magneziul din alte suplimente.</p>
<h3>Magneziul chelat este același lucru cu magneziul bisglicinat?</h3>
<p>Bisglicinatul este un chelat, dar „chelat” se folosește și pentru alte forme, așa că verifică pe etichetă denumirea exactă.</p>

<p>Toate suplimentele din gamă sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = [
  { cite: 'Pardo MR, Garicano Vilar E, San Mauro Martín I, Camina Martín MA. Bioavailability of magnesium food supplements: A systematic review. Nutrition. 2021;89:111294.', pmid: '34111673', doi: '10.1016/j.nut.2021.111294' },
  { cite: 'Walker AF, Marakis G, Christie S, Byng M. Mg citrate found more bioavailable than other Mg preparations in a randomised, double-blind study. Magnes Res. 2003;16(3):183-91.', pmid: '14596323' },
  { cite: 'Firoz M, Graber M. Bioavailability of US commercial magnesium preparations. Magnes Res. 2001;14(4):257-62.', pmid: '11794633' },
  { cite: 'Schuette SA, Lashner BA, Janghorbani M. Bioavailability of magnesium diglycinate vs magnesium oxide in patients with ileal resection. JPEN J Parenter Enteral Nutr. 1994;18(5):430-5.', pmid: '7815675', doi: '10.1177/0148607194018005430' },
  { cite: 'Chokshi BH, Rout P. Hypermagnesemia. În: StatPearls. Treasure Island (FL): StatPearls Publishing; 2026.', pmid: '31747218' },
  { cite: 'EFSA Panel on Dietetic Products, Nutrition and Allergies. Scientific Opinion on Dietary Reference Values for magnesium. EFSA Journal. 2015;13(7):4186.', url: 'https://doi.org/10.2903/j.efsa.2015.4186', label: 'doi:10.2903/j.efsa.2015.4186' },
  REG_SRC,
];

const RELATED = [
  { handle: 'magneziu-bisglicinat-cum-iti-dai-seama-daca', title: 'Magneziu bisglicinat: ce este, cum îl iei și cui i se potrivește', img: A + 'blog-cum-iti-dai-seama-daca-magneziul-bisglicinat-este-bun-pentru-tine-1773403893180_d8fa5520-dd4e-4ae6-8995-bfb62c2ad031.png?v=1794568598', summary: 'Forma organică de magneziu, ce arată recenziile și cui i se potrivește.' },
  { handle: 'magneziu-sportivi-cat-iei-eticheta', title: 'Magneziul la sportivi: cât iei și ce verifici pe etichetă', img: A + 'blog-magneziu-sportivi-cat-iei-eticheta.jpg?v=1792695730', summary: 'Cât magneziu are o doză, ce înseamnă VNR și ce verifici pe flacon.' },
  { handle: 'semne-deficit-magneziu-sa-urmaresti', title: 'Semne de deficit de magneziu: ce să urmărești', img: A + 'blog-semne-deficit-magneziu-sa-urmaresti.jpg?v=1794571443', summary: 'Ce poate indica un aport scăzut de magneziu și când mergi la medic.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['somn', 'stres', 'cramp', 'relax', 'anxiet', 'calm', 'refacere', 'recuper', 'energie', 'sursă de', 'rezultat', 'beneficii', 'face efect', '30 de zile', 'ş', 'ţ']);
