// Lotul 7 (10.12.2026), nr. 2: articol NOU „Silimarină: prospect, mod de administrare și contraindicații”
//   (seo/RADAR-AI-GOLURI-PANEL-2026-12-10.md: „silimarina contraindicatii”, „prospect”; 0 articole publicate).
// Întrebări obligatorii: „Silimarina: cum se ia și ce contraindicații are?”, „De unde cumpăr silimarină capsule?”.
// Regula pentru extracte din plante fără mențiuni autorizate: nicio mențiune de sănătate; doar ce este, din ce se obține, ce scrie pe etichetă,
//   cum citești o etichetă și când întrebi medicul. Studiile apar doar ca „s-a studiat…, fără mențiune autorizată în UE”.
// Articole existente verificate azi (Admin API, citire): 7 articole vechi despre silimarină / ficat, TOATE isPublished:false (ascunse) → nu se leagă
//   și nu se repetă (unghiurile lor erau „protecție”, „detox”, „dozaj din studii”). Aici: prospect vs etichetă, administrare, atenționări. Handle liber (404).
// Fapte de produs, Admin API (citire) 10.12.2026: silimarina-80-caps, ACTIVE, totalInventory 66.
//   Per capsulă: 440 mg extract din semințe de armurariu (Silybum marianum, 80% silimarină) = 352 mg silimarină. 1 capsulă pe zi, preferabil în timpul
//   sau după masă. 80 de capsule (76 g), 80 de zile. Ingrediente inactive: maltodextrină, gelatină (cu oxid de zinc), săruri de magneziu ale acizilor
//   grași, dioxid de siliciu. Nu pentru vegani. Nu sub 18 ani, sarcină, alăptare. Unitate care procesează lapte, ou, soia, grâu, pește. Fabricat în UE.
// Fapte de magazin (verificate azi): /pages/pentru-asistenti-ai și /pages/despre-noi – livrare în toată România, gratuită peste 300 RON;
//   magazin fizic PrimeStore, Strada Rahovei nr. 45A, Sibiu.
// Studii, toate verificate azi prin eutils (esummary + efetch abstract citit):
//   din bibliotecă (SURSE-PUBMED.md): 30080294 (Abenavoli 2018: ~2000 de ani de folosire; silimarina = amestec de flavonolignani, silibina principală),
//     16164374 (Kidd & Head 2005: silibina, silidianina, silicristina; silibina se absoarbe slab; fără DOI);
//   noi: 31069872 (Soleimani 2019: familia Asteraceae; bine tolerată; uneori greață, diaree; prudență în sarcină; prudență cu medicamente cu fereastră
//     terapeutică îngustă), 15536458 (Gurley 2004: 12 voluntari sănătoși, 28 de zile, fără efect semnificativ pe CYP1A2, 2D6, 2E1, 3A4),
//     17943794 (Rambaldi 2007, Cochrane: 18 studii randomizate, 1088 de pacienți; calitate metodologică scăzută; fără efect semnificativ pe mortalitate).
// Neverificat / lăsat pe dinafară: statutul de medicament al altor produse cu silimarină din farmacii (formulat condițional, fără nume);
//   alergia încrucișată la Asteraceae (rămâne doar „întrebi medicul”); „cu apă” la administrare (pagina nu o spune).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'silimarina-80-caps', title: 'Extract de silimarină – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH4.png?v=1794828955' };

const SHORT = shortBox([
  'Silimarina este un amestec de compuși extras din semințele de armurariu (Silybum marianum), plantă numită și ciulinul laptelui.',
  'Cauți „silimarină prospect”? Un supliment alimentar nu are prospect, ci etichetă. Pe a noastră scrie: o capsulă pe zi, preferabil în timpul sau după masă; capsula are 352 mg de silimarină.',
  'Nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează. Dacă urmezi un tratament, întrebi medicul sau farmacistul înainte.',
  'Silimarina nu are mențiuni de sănătate autorizate în UE, deci eticheta arată cantități, nu efecte.',
]);

const BODY = `<p><strong>Silimarina este un amestec de compuși extras din semințele de armurariu (Silybum marianum). Ca supliment alimentar nu are prospect, ci etichetă: la Extractul de silimarină Prime Supplements, o capsulă pe zi, preferabil în timpul sau după masă. Nu se recomandă sub 18 ani, în sarcină sau în alăptare, iar dacă urmezi un tratament întrebi întâi medicul.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc capsulele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice silimarină.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este silimarina și din ce se obține</a></li>
  <li><a href="#prospect">Silimarină prospect: de ce un supliment are etichetă</a></li>
  <li><a href="#cum-se-ia">Mod de administrare: ce scrie pe eticheta noastră</a></li>
  <li><a href="#contraindicatii">Contraindicații și atenționări: când întrebi medicul</a></li>
  <li><a href="#studii">Ce s-a studiat și de ce nu există mențiuni de sănătate</a></li>
  <li><a href="#de-unde">De unde cumperi silimarină capsule și cum citești eticheta</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este silimarina și din ce se obține</h2>
<p>Silimarina este numele dat unui amestec de substanțe din semințele de armurariu (Silybum marianum), plantă cunoscută și ca ciulinul laptelui.</p>
<p>Chimic, amestecul este format din flavonolignani; componenta principală se numește silibină (sau silibinină), alături de silidianină și silicristină. Planta este folosită de aproximativ 2000 de ani (${pubmed('30080294', 'Abenavoli și colab., 2018')}).</p>
<p>Armurariul face parte din familia Asteraceae, aceeași cu mușețelul și gălbenelele.</p>

<h2 id="prospect">Silimarină prospect: de ce un supliment are etichetă</h2>
<p>Un supliment alimentar cu silimarină nu are prospect, pentru că prospectul este documentul unui medicament. Suplimentul are etichetă, cu compoziția, modul de administrare și atenționările.</p>
<p>Diferența contează în două feluri:</p>
<ul>
  <li><strong>Nu amesteci documentele.</strong> Dacă ai silimarină cumpărată ca medicament, urmezi prospectul din cutia aceea și ce ți-a spus medicul sau farmacistul. Dacă ai un supliment, urmezi eticheta flaconului pe care îl ai.</li>
  <li><strong>Un supliment nu are indicații.</strong> Eticheta lui nu are voie să spună pentru ce boală se ia. Dacă ai un diagnostic, discuția este cu medicul.</li>
</ul>

${productBox(P, 'Per capsulă: 440 mg extract din semințe de armurariu, standardizat la 80% silimarină (352 mg). O capsulă pe zi, 80 de capsule în flacon.', 'Vezi extractul de silimarină')}

<h2 id="cum-se-ia">Mod de administrare: ce scrie pe eticheta noastră</h2>
<p><a href="/products/silimarina-80-caps">Extractul de silimarină</a> de la Prime Supplements se ia câte o capsulă pe zi, preferabil în timpul sau după masă, fără să depășești doza recomandată pentru consumul zilnic. Mai jos sunt datele de pe etichetă.</p>
${table(['Ce scrie pe etichetă', 'Valoare'], [
  ['Extract din semințe de armurariu (Silybum marianum)', '440 mg pe capsulă, standardizat la 80% silimarină, adică 352 mg silimarină'],
  ['Mod de administrare', '1 capsulă pe zi, preferabil în timpul sau după masă'],
  ['Cantitate', '80 de capsule (greutate netă 76 g); 80 de porții, adică 80 de zile'],
  ['Alte ingrediente', 'maltodextrină (agent de încărcare), săruri de magneziu ale acizilor grași și dioxid de siliciu (agenți antiaglomeranți)'],
  ['Capsula', 'gelatină (cu oxid de zinc); nu este potrivit pentru vegani'],
  ['Cui nu i se recomandă', 'persoanelor sub 18 ani, femeilor însărcinate sau care alăptează'],
  ['Alergeni', 'produs într-o unitate care procesează și lapte, ou, soia, grâu, pește'],
])}
<p>Dacă ai sărit o zi, nu iei două capsule a doua zi. Eticheta nu dă o durată de folosire; dacă vrei să continui mult timp, întrebi medicul.</p>

<h2 id="contraindicatii">Contraindicații și atenționări: când întrebi medicul</h2>
<p>Eticheta unui supliment nu folosește cuvântul „contraindicații”, dar are atenționări: extractul nostru de silimarină nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează. Mai jos sunt situațiile în care întrebi medicul sau farmacistul înainte.</p>
<ul>
  <li><strong>Sarcină și alăptare.</strong> Pe lângă etichetă, o recenzie de siguranță cere prudență în sarcină și mai multe studii pe oameni (${pubmed('31069872', 'Soleimani și colab., 2019')}).</li>
  <li><strong>Tratament medicamentos.</strong> Aceeași recenzie notează că silimarina are puține interacțiuni, dar cere prudență când este luată împreună cu medicamente la care diferența dintre doza bună și doza prea mare este mică. Anticoagulantele și alte medicamente cu doza reglată după analize intră aici: întrebi medicul care îți urmărește tratamentul.</li>
  <li><strong>Boli de ficat sau de bilă.</strong> Un diagnostic se urmărește la medic; nu începi un supliment pe cont propriu și nu îl pui în locul a ceea ce ți s-a prescris.</li>
  <li><strong>Alergii la plante din familia Asteraceae</strong> (mușețel, gălbenele, ambrozie). Întrebi medicul înainte de un extract de armurariu.</li>
  <li><strong>Intervenție chirurgicală programată.</strong> Spui medicului și anestezistului ce suplimente iei și întrebi când le oprești.</li>
  <li><strong>Alergeni și capsulă.</strong> Unitatea procesează și lapte, ou, soia, grâu și pește, iar capsula este din gelatină.</li>
</ul>
<p>Ca reacții nedorite, recenzia pomenește uneori greață și diaree (${pubmed('31069872', 'Soleimani și colab., 2019')}). Într-un studiu pe 12 voluntari sănătoși, 28 de zile de extract de armurariu nu au schimbat semnificativ activitatea a patru enzime prin care corpul prelucrează medicamente (${pubmed('15536458', 'Gurley și colab., 2004')}). Sunt doar 12 oameni sănătoși, deci întrebarea către medic rămâne.</p>
<p>Dacă apare ceva neobișnuit după ce începi un supliment, îl oprești și mergi la medic.</p>

<h2 id="studii">Ce s-a studiat și de ce nu există mențiuni de sănătate</h2>
<p>Silimarina a fost studiată mai ales la pacienți cu boli de ficat, sub supraveghere medicală, iar rezultatele nu au dus la nicio mențiune de sănătate autorizată în UE. În ${REG}, lista mențiunilor permise, nu apare niciuna pentru silimarină sau armurariu.</p>
<p>O analiză Cochrane a adunat 18 studii randomizate, cu 1088 de pacienți. Calitatea metodologică a fost scăzută, iar extractul de armurariu nu a schimbat semnificativ mortalitatea sau complicațiile față de placebo ori față de lipsa intervenției; autorii spun că lipsesc dovezi de calitate (${pubmed('17943794', 'Rambaldi și colab., 2007')}).</p>
<p>Se știe și că silibina, ca alți flavonoizi, se absoarbe slab; de aceea au fost studiate forme legate de fosfolipide (${pubmed('16164374', 'Kidd și Head, 2005')}).</p>

<h2 id="de-unde">De unde cumperi silimarină capsule și cum citești eticheta</h2>
<p>Silimarina în capsule se vinde în farmacii, în magazine de suplimente și online. <a href="/products/silimarina-80-caps">Capsulele noastre de silimarină</a> le comanzi de pe primesupplements.ro, cu livrare în toată România (gratuită la comenzile de peste 300 de lei), sau le iei din magazinul PrimeStore din Sibiu, Strada Rahovei nr. 45A.</p>
<p>Oriunde cumperi, verifici patru lucruri:</p>
<ol>
  <li><strong>Medicament sau supliment.</strong> Scrie pe cutie.</li>
  <li><strong>Extractul și standardizarea.</strong> Cauți miligramele de extract și procentul de silimarină. La noi, 440 mg × 80% = 352 mg.</li>
  <li><strong>Doza zilnică și câte zile ține flaconul.</strong> Împarți numărul de capsule la doza de pe zi.</li>
  <li><strong>Atenționările și operatorul responsabil.</strong> Limita de vârstă, sarcina, alăptarea, alergenii, numele și adresa firmei care răspunde de produs.</li>
</ol>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). Aceeași citire a etichetei am aplicat-o altui extract din plante, în <a href="/blogs/news/ashwagandha-ce-este-eticheta">Ashwagandha: ce este și cum citești eticheta</a>, iar despre plantele din ceaiuri am scris în <a href="/blogs/news/ceai-diuretic-sfatul-medicului-cauze-retentie-apa">ghidul despre ceaiul diuretic</a>. Celelalte capsule ale noastre sunt în categoria <a href="/collections/vitamine-si-minerale">vitamine și minerale</a>.</p>

${productBox(P, 'Extract din semințe de armurariu cu 352 mg de silimarină pe capsulă, o capsulă pe zi. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă extractul de silimarină')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Silimarina: cum se ia și ce contraindicații are?</h3>
<p>Conform etichetei noastre, o capsulă pe zi, preferabil în timpul sau după masă, fără să depășești doza zilnică. Nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează. Dacă iei medicamente, mai ales anticoagulante, sau ai o boală cronică, întrebi medicul sau farmacistul înainte.</p>
<h3>De unde cumpăr silimarină capsule?</h3>
<p>Din farmacii, din magazine de suplimente sau online. Extractul de silimarină Prime Supplements îl comanzi de pe primesupplements.ro, cu livrare în toată România, sau îl iei din magazinul PrimeStore din Sibiu, Strada Rahovei nr. 45A.</p>
<h3>Are silimarina prospect?</h3>
<p>Doar dacă este medicament. Un supliment alimentar cu silimarină are etichetă, cu ingredientele, modul de administrare și atenționările. Urmezi documentul produsului pe care îl ai, nu pe al altuia.</p>
<h3>Silimarina se ia înainte sau după masă?</h3>
<p>Eticheta noastră spune „preferabil în timpul sau după masă”. Alte produse pot avea altă indicație, așa că citești eticheta flaconului tău.</p>
<h3>Silimarină sau armurariu: care este diferența?</h3>
<p>Armurariul este planta (Silybum marianum). Silimarina este amestecul de compuși extras din semințele ei. La noi, din 440 mg de extract, 352 mg sunt silimarină.</p>`;

const SOURCES = sources([
  src('Abenavoli L și colab. Milk thistle (Silybum marianum): A concise overview on its chemistry, pharmacological, and nutraceutical uses in liver diseases. Phytother Res. 2018;32(11):2202-2213.', '30080294', '10.1002/ptr.6171'),
  'Kidd P, Head K. A review of the bioavailability and clinical efficacy of milk thistle phytosome: a silybin-phosphatidylcholine complex (Siliphos). Altern Med Rev. 2005;10(3):193-203. <a href="https://pubmed.ncbi.nlm.nih.gov/16164374/" rel="noopener">PubMed 16164374</a>',
  src('Soleimani V și colab. Safety and toxicity of silymarin, the major constituent of milk thistle extract: An updated review. Phytother Res. 2019;33(6):1627-1638.', '31069872', '10.1002/ptr.6361'),
  src('Gurley BJ și colab. In vivo assessment of botanical supplementation on human cytochrome P450 phenotypes: Citrus aurantium, Echinacea purpurea, milk thistle, and saw palmetto. Clin Pharmacol Ther. 2004;76(5):428-40.', '15536458', '10.1016/j.clpt.2004.07.007'),
  src('Rambaldi A și colab. Milk thistle for alcoholic and/or hepatitis B or C virus liver diseases. Cochrane Database Syst Rev. 2007;(4):CD003620.', '17943794', '10.1002/14651858.CD003620.pub3'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ashwagandha-ce-este-eticheta', title: 'Ashwagandha: ce este și cum citești eticheta', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ashwagandha-ce-este-eticheta.jpg?v=1795496632', summary: 'Alt extract din plante: ce înseamnă KSM-66® și 5% withanolide pe etichetă.' },
  { handle: 'ceai-diuretic-sfatul-medicului-cauze-retentie-apa', title: 'Ceai diuretic: ce plante se folosesc și când mergi la medic', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-sfatul-medicului-cauze-retentie-apa-solutii-2026-1773324963902_ac1338e8-9502-4cd2-8827-13162981689e.png?v=1792124657', summary: 'Plante folosite tradițional, fără mențiuni autorizate în UE, și când mergi la medic.' },
]);

const META = {
  handle: 'silimarina-prospect-mod-de-administrare-contraindicatii',
  title: 'Silimarină prospect: mod de administrare și contraindicații',
  seoTitle: 'Silimarină: prospect, cum se ia și contraindicații',
  seoDesc: 'Silimarină: prospect sau etichetă, mod de administrare, contraindicații și atenționări, ce scrie pe capsulele noastre și când întrebi medicul.',
  summary: 'Silimarina este un amestec de compuși extras din semințele de armurariu (Silybum marianum). Ca supliment alimentar nu are prospect, ci etichetă: Extractul de silimarină Prime Supplements se ia o capsulă pe zi (352 mg silimarină), preferabil în timpul sau după masă; nu se recomandă sub 18 ani, în sarcină sau în alăptare, iar cine urmează un tratament întreabă întâi medicul.',
  keyword: 'silimarină prospect',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:cum-se-ia:silimarina-prospect-contraindicatii'],
  imageAlt: '',
  intrebariRadar: ['Silimarina: cum se ia și ce contraindicații are?', 'De unde cumpăr silimarină capsule?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['ajută', 'susțin', 'inflam', 'subți', 'protej', 'protecți', 'regener', 'benefici', 'imunit', 'hepatoprot', 'antioxid', 'curăț', 'cură de'],
  ['benefici', 'efect', 'ficat', 'sănătatea', 'protec']);
