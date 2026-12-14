// Lotul 9 (14.12.2026), nr. 7: ginseng-ce-este-tipuri. Aprobat de Marius pe 14.12.2026.
// Reguli: pentru Testo Revive NU există machetă cu mențiuni (aviz 17092) → zero efecte atribuite produsului; doar faptele de pe
//   etichetă și „produs notificat IBA București – SNPMAPS nr. 17092 din 26.02.2024”. Nimic despre testosteron, libido, energie,
//   potență. Ginsengul nu are mențiuni autorizate în Reg. 432/2012 (reg432_claims_ro.txt verificat azi: 0 rânduri cu ginseng).
// Anti-dublare (14.12.2026): handle liber (publicate.txt, programate.txt); niciun articol publicat despre ginseng.
// Fapte de produs (curl /products/testo-revive-500-ml.js, 14.12.2026): tinctură 1:6 în soluție hidroetanolică (alcool/apă 34/66,
//   procente de masă), 30% v/v alcool (o linguriță de 5 ml ≈ 1,5 ml alcool); brânca-ursului 20%, rădăcină de țelină 20%, rădăcină
//   de ginseng coreean (Panax ginseng) 15%, năpraznic 15%, frunze de rozmarin 15%, tuberculi de sculătoare 15%; eticheta nu declară
//   miligrame de extract per linguriță; adulți: 5 ml de 3–4 ori pe zi, pe stomacul gol; 500 ml = 100 de lingurițe (25–33 de zile);
//   contraindicații: copii sub 12 ani, sarcină, alăptare, alergie la componente sau la țelină/Apiaceae, persoane cărora le e interzis
//   sau limitat alcoolul.
// Surse verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   14596440 Kiefer 2003: „ginseng” = rădăcinile mai multor plante; Panax ginseng = ginseng asiatic sau coreean; componente
//     principale: ginsenozidele; prudență cu warfarina, antidiabeticele orale, insulina și fenelzina; nu pare să crească performanța fizică.
//   25108743 Yang 2014: P. ginseng, P. quinquefolius, P. notoginseng; saponinele = ginsenozide (glicozide triterpenice de tip
//     dammaran sau oleanan); cel puțin 289 de saponine din 11 specii de Panax până la sfârșitul lui 2012.
//   38353635 Wang 2024: ginsengul alb = rădăcină uscată la aer; roșu = rădăcină tratată cu abur; 57 de ginsenozide izolate din
//     ginsengul roșu; conține și produși Maillard; ginsengul negru = abur de mai multe ori.
//   40572479 Kos 2025: Eleutherococcus senticosus, originar din nord-estul Asiei; se folosesc rizomii și scoarța; compuși:
//     eleuterozide, lignani, saponine, flavonoide, polizaharide; specie pe cale de dispariție în unele zone.
//   12020172 Coon & Ernst 2002: eficacitatea extractului de rădăcină nu a putut fi stabilită dincolo de orice îndoială pentru
//     nicio indicație (recenzie anterioară a RCT); în studii, reacțiile adverse au fost la fel de dese ca la placebo; cele mai dese:
//     dureri de cap, tulburări de somn și digestive; posibile interacțiuni cu warfarina, fenelzina și alcoolul; produsele combinate
//     au fost asociate mai des cu evenimente grave, fără cauzalitate clară.
//   15238367 Yuan 2004: RCT dublu-orb pe 20 de persoane sănătoase; ginsengul american 2 săptămâni a scăzut INR-ul maxim (−0,19)
//     și nivelul de warfarină față de placebo; limită: voluntari tineri, sănătoși.
// Linkuri verificate azi cu curl (200): /products/testo-revive-500-ml, /collections/prime-health,
//   water-out-capsule-tinctura-forma-alegi, ashwagandha-ce-este-eticheta.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const TESTO = { handle: 'testo-revive-500-ml', title: 'Tinctură din plante Testo Revive – 500 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_TESTOREVIVE_500ml_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Ginsengul este rădăcina unor plante din genul Panax: ginsengul coreean (Panax ginseng) și ginsengul american (Panax quinquefolius).',
  'Ginsengul alb este rădăcina uscată la aer, iar cel roșu este rădăcina tratată cu abur; diferă prin compușii numiți ginsenozide.',
  '„Ginsengul siberian” este altă plantă, Eleutherococcus senticosus, cu alți compuși.',
  'Ginsengul nu are mențiuni de sănătate autorizate în UE și poate interacționa cu warfarina; dacă iei medicamente, întrebi medicul.',
]);

const BODY = `<p><strong>Ginsengul este rădăcina unor plante din genul Panax, cel mai cunoscut fiind ginsengul coreean sau asiatic (Panax ginseng), urmat de ginsengul american (Panax quinquefolius). Compușii lui principali se numesc ginsenozide. „Ginsengul siberian” este, de fapt, altă plantă, iar niciun tip de ginseng nu are mențiuni de sănătate autorizate în UE.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv o tinctură cu ginseng coreean din gama Prime Health. Avem deci un interes în subiect, așa că mai jos găsești doar ce scrie pe etichetă și ce spun lucrările publicate, cu limitele lor. Verificat pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este ginsengul?</a></li>
  <li><a href="#tipuri">Ce tipuri de ginseng există?</a></li>
  <li><a href="#alb-rosu">Ginsengul alb și ginsengul roșu</a></li>
  <li><a href="#siberian">Ginsengul siberian: altă plantă</a></li>
  <li><a href="#siguranta">Interacțiuni și cine nu îl ia</a></li>
  <li><a href="#tinctura">Ginsengul din tinctura Testo Revive</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este ginsengul?</h2>
<p>Ginsengul este numele dat rădăcinilor mai multor plante, iar cel mai folosit și mai studiat este Panax ginseng, numit și ginseng asiatic sau coreean. Rădăcina se folosește de secole în Asia de Est, iar azi apare în ceaiuri, capsule și tincturi.</p>
<p>Componentele principale ale rădăcinii de Panax ginseng sunt ginsenozidele, iar o recenzie din medicina de familie atrage atenția asupra combinării cu unele medicamente, cum sunt warfarina, antidiabeticele orale, insulina și fenelzina (${pubmed('14596440', 'Kiefer și Pantuso, 2003')}). Aceeași recenzie notează că ginsengul nu pare să crească performanța fizică.</p>
<p>Ginsengul nu apare în lista de mențiuni de sănătate permise din ${REG}. Asta înseamnă că niciun produs cu ginseng din UE nu are voie să îți promită un efect al ginsengului pe baza acestui regulament.</p>

<h2 id="tipuri">Ce tipuri de ginseng există?</h2>
<p>În suplimente întâlnești trei tipuri principale: ginsengul coreean (Panax ginseng), ginsengul american (Panax quinquefolius) și ginsengul siberian, care nu face parte din genul Panax. La primele două contează specia și felul în care a fost prelucrată rădăcina.</p>
${table(['Tip', 'Denumire botanică', 'Ce se folosește', 'Compuși urmăriți'], [
  ['Ginseng coreean (asiatic)', 'Panax ginseng', 'rădăcina, albă sau roșie', 'ginsenozide'],
  ['Ginseng american', 'Panax quinquefolius', 'rădăcina', 'ginsenozide'],
  ['Ginseng notoginseng', 'Panax notoginseng', 'specie din același gen', 'ginsenozide'],
  ['„Ginseng siberian”', 'Eleutherococcus senticosus', 'rizomii și scoarța', 'eleuterozide, lignani, polizaharide'],
])}
<p>O recenzie sistematică a chimiei genului Panax a numărat cel puțin 289 de saponine izolate din 11 specii de Panax până la sfârșitul lui 2012 (${pubmed('25108743', 'Yang și colab., 2014')}). Saponinele acestea sunt chiar ginsenozidele, glicozide triterpenice care diferă de la o specie la alta, motiv pentru care un ginseng nu se poate înlocui automat cu altul.</p>

<h2 id="alb-rosu">Ginsengul alb și ginsengul roșu</h2>
<p>Ginsengul alb și ginsengul roșu vin din aceeași plantă, Panax ginseng, dar sunt prelucrate diferit: cel alb este rădăcina proaspătă uscată la aer, iar cel roșu este rădăcina tratată cu abur în condiții controlate. Prelucrarea schimbă compoziția.</p>
<p>O recenzie despre ginsengul roșu enumeră 57 de ginsenozide izolate din el, unele formate chiar în timpul tratării cu abur, plus compuși care apar la încălzire, numiți produși Maillard (${pubmed('38353635', 'Wang și colab., 2024')}). Ginsengul negru se obține tratând rădăcina cu abur de mai multe ori. Pe etichetă cauți deci specia și forma: rădăcină albă, roșie sau extract.</p>

${productBox(TESTO, 'Tinctură 1:6 din 6 plante, cu 15% rădăcină de ginseng coreean (Panax ginseng) în amestec și 30% v/v alcool. Adulți: o linguriță (5 ml) de 3–4 ori pe zi, pe stomacul gol. Produs notificat IBA București – SNPMAPS nr. 17092 din 26.02.2024.', 'Vezi eticheta Testo Revive')}

<h2 id="siberian">Ginsengul siberian: altă plantă</h2>
<p>„Ginsengul siberian” este Eleutherococcus senticosus, o plantă diferită de ginsengul coreean și de cel american, cu alți compuși activi. Dacă vrei ginseng din genul Panax, verifici denumirea botanică de pe etichetă, nu doar cuvântul „ginseng”.</p>
<p>Eleutherococcus senticosus este originar din nord-estul Asiei; se folosesc rizomii și scoarța, iar compușii urmăriți sunt eleuterozidele, lignanii, flavonoidele și polizaharidele (${pubmed('40572479', 'Kos și colab., 2025')}). Aceeași recenzie notează că specia a ajuns pe cale de dispariție în unele zone și cere cultivare sustenabilă.</p>

<h2 id="siguranta">Cu ce medicamente nu se combină ginsengul?</h2>
<p>Ginsengul poate interacționa cu warfarina, iar recenziile mai pomenesc fenelzina, alcoolul, insulina și antidiabeticele orale. Dacă iei oricare dintre ele sau alt tratament, discuți cu medicul înainte de orice produs cu ginseng.</p>
<p>Un studiu dublu-orb pe 20 de persoane sănătoase a arătat că ginsengul american, luat 2 săptămâni, a scăzut efectul warfarinei: INR-ul maxim a fost cu 0,19 mai mic decât la placebo (${pubmed('15238367', 'Yuan și colab., 2004')}). Limita lui: voluntari tineri și sănătoși, nu pacienți care iau warfarină pe termen lung.</p>
<p>O recenzie sistematică a datelor de siguranță pentru Panax ginseng a găsit că, în studii, reacțiile adverse au apărut cam la fel de des ca la placebo, cele mai frecvente fiind durerile de cap, tulburările de somn și cele digestive (${pubmed('12020172', 'Coon și Ernst, 2002')}). Tot ea notează că eficacitatea nu a putut fi stabilită dincolo de orice îndoială pentru nicio indicație și că dovezile pentru produsele combinate sunt și mai slabe.</p>

<h2 id="tinctura">Ginsengul din tinctura Testo Revive</h2>
<p>În <a href="/products/testo-revive-500-ml">Testo Revive</a>, rădăcina de ginseng coreean reprezintă 15% din amestecul de 6 plante al unei tincturi 1:6, iar eticheta nu declară miligrame de ginseng pe linguriță. Pentru această tinctură nu există mențiuni aprobate în macheta avizului, așa că nu îi atribuim niciun efect.</p>
<ul>
  <li>Plante: brânca-ursului 20%, rădăcină de țelină 20%, rădăcină de ginseng coreean 15%, năpraznic 15%, frunze de rozmarin 15%, tuberculi de sculătoare 15%.</li>
  <li>Conținut de alcool: 30% v/v, adică aproximativ 1,5 ml de alcool într-o linguriță de 5 ml.</li>
  <li>Adulți: o linguriță de 3–4 ori pe zi, pe stomacul gol; flaconul de 500 ml are 100 de lingurițe.</li>
  <li>Nu se folosește la copii sub 12 ani, în sarcină, în alăptare, la alergie la componente sau la țelină și alte plante din familia Apiaceae și de către cei cărora le este interzis sau limitat alcoolul.</li>
</ul>
<p>Produsul este notificat IBA București – SNPMAPS nr. 17092 din 26.02.2024. Diferența dintre o tinctură și capsule am explicat-o în <a href="/blogs/news/water-out-capsule-tinctura-forma-alegi">capsule sau tinctură</a>, iar o altă plantă din suplimente, cu eticheta citită pas cu pas, în <a href="/blogs/news/ashwagandha-ce-este-eticheta">ashwagandha: ce este</a>. Toate tincturile noastre 1:6 sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>

${productBox(TESTO, 'Flacon de 500 ml, 100 de lingurițe de 5 ml. Conține alcool (30% v/v); nu se folosește la copii sub 12 ani, în sarcină, alăptare sau de către cei cărora le este interzis alcoolul. Dacă iei warfarină sau alt tratament, întrebi medicul înainte.', 'Vezi Testo Revive')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este ginsengul?</h3>
<p>Este rădăcina unor plante din genul Panax, mai ales Panax ginseng (coreean sau asiatic) și Panax quinquefolius (american). Compușii lui principali se numesc ginsenozide.</p>
<h3>Care e diferența dintre ginsengul roșu și cel alb?</h3>
<p>Vin din aceeași plantă. Ginsengul alb este rădăcina uscată la aer, iar cel roșu este rădăcina tratată cu abur, ceea ce îi schimbă compoziția de ginsenozide.</p>
<h3>Ginsengul siberian este tot ginseng?</h3>
<p>Nu din punct de vedere botanic. Este Eleutherococcus senticosus, o plantă din alt gen, cu alți compuși, chiar dacă se vinde sub numele de ginseng.</p>
<h3>Ginsengul se poate lua cu medicamente?</h3>
<p>Nu fără acordul medicului. Interacțiunea cu warfarina a fost măsurată în lucrarea citată mai sus, iar recenziile mai pomenesc antidiabeticele, insulina și fenelzina.</p>
<h3>Cât ginseng are Testo Revive?</h3>
<p>Rădăcina de ginseng coreean este 15% din amestecul de plante al tincturii 1:6. Eticheta nu declară miligrame de ginseng pe linguriță.</p>`;

const SOURCES = sources([
  'Kiefer D, Pantuso T. Panax ginseng. Am Fam Physician. 2003;68(8):1539-42. <a href="https://pubmed.ncbi.nlm.nih.gov/14596440/" rel="noopener">PubMed 14596440</a>',
  src('Yang WZ și colab. Saponins in the genus Panax L. (Araliaceae): a systematic review of their chemical diversity. Phytochemistry. 2014;106:7-24.', '25108743', '10.1016/j.phytochem.2014.07.012'),
  src('Wang CZ și colab. Phytochemistry of Red Ginseng, a Steam-Processed Panax ginseng. Am J Chin Med. 2024;52(1):35-55.', '38353635', '10.1142/S0192415X24500022'),
  src('Kos G și colab. Eleutherococcus senticosus (Acanthopanax senticosus): An Important Adaptogenic Plant. Molecules. 2025;30(12):2512.', '40572479', '10.3390/molecules30122512'),
  src('Yuan CS și colab. Brief communication: American ginseng reduces warfarin\'s effect in healthy patients: a randomized, controlled Trial. Ann Intern Med. 2004;141(1):23-7.', '15238367', '10.7326/0003-4819-141-1-200407060-00011'),
  src('Coon JT, Ernst E. Panax ginseng: a systematic review of adverse effects and drug interactions. Drug Saf. 2002;25(5):323-44.', '12020172', '10.2165/00002018-200225050-00003'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'water-out-capsule-tinctura-forma-alegi', title: 'Water Out capsule sau tinctură: ce formă alegi', img: 'https://primesupplements.ro/cdn/shop/articles/blog-water-out-capsule-tinctura-forma-alegi.jpg?v=1794573045', summary: 'Ce diferă între capsule și tinctura 1:6: plante, alcool, mod de folosire.' },
  { handle: 'ashwagandha-ce-este-eticheta', title: 'Ashwagandha: ce este și cum citești eticheta', img: 'https://primesupplements.ro/cdn/shop/articles/blog-ashwagandha-ce-este-eticheta.jpg?v=1795496632', summary: 'Ce înseamnă KSM-66® și 5% withanolide pe etichetă și cui nu i se potrivește.' },
]);

const META = {
  handle: 'ginseng-ce-este-tipuri',
  title: 'Ginseng: ce este, ce tipuri există și ce e ginsengul roșu',
  seoTitle: 'Ginseng: ce este, tipuri, ginseng roșu și siberian',
  seoDesc: 'Ginseng: ce este, diferența dintre ginsengul coreean, american și siberian, alb și roșu, ce sunt ginsenozidele și cu ce medicamente nu îl combini.',
  summary: 'Ginsengul este rădăcina unor plante din genul Panax: coreean (Panax ginseng) și american (Panax quinquefolius). Ginsengul alb e uscat la aer, cel roșu e tratat cu abur, iar „ginsengul siberian” este altă plantă. Nu are mențiuni autorizate în UE.',
  keyword: 'ginseng',
  tags: ['Sănătate', 'hub:prime-health', 'intent:ingredient:ginseng-ce-este'],
  imageAlt: 'Rădăcini uscate de ginseng pe o masă de lemn, lângă un flacon de tinctură Testo Revive',
  intrebariRadar: ['ginseng ce este', 'ginseng tipuri', 'Care e diferența dintre ginsengul roșu și cel alb?', 'ginseng siberian vs ginseng coreean'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['testosteron', 'libido', 'potenț', 'energie', 'vitalitate', 'erect', 'sexual', 'cel mai bun', ' lei', 'imunitat'],
  ['testosteron', 'libido', 'potenț', 'energie', 'garantat']);
