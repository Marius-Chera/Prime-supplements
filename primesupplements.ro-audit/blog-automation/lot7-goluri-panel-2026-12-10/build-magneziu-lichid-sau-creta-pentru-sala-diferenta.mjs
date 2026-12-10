// Lotul 7, extinderea a doua din 10.12.2026, nr. 66: „magneziu lichid sală” · „magneziu haltere” · „magneziu gimnastică” ·
//   „magneziu escaladă” (sugestii Google România). Căutările se referă la creta de sală (magnezie, carbonat de magneziu), nu la supliment.
// Anti-dublare (Admin API + curl, 10.12): handle 404; niciun articol cu „cretă”, „priză”, „chingi” în titlu. Articolele despre magneziu
//   vorbesc doar despre supliment. Aici doar unghiul din handle: lămurirea confuziei dintre „magneziul” pentru mâini și suplimentul de
//   magneziu. NU vindem cretă; fără mărci.
// Fapte de produs (Admin API, doar citire, 10.12.2026, toate ACTIVE):
//   magneziu-bisglicinat-80-caps (stoc 721): 300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat pe capsulă vegetală; 3 capsule/zi
//     (aprox. 64,5% VNR). magnesium-citrate-80-caps (stoc 35): ingrediente „complex de magneziu (citrat de magneziu, carbonat de magneziu)”,
//     225 mg magneziu/capsulă, 2 capsule/zi, preferabil în timpul mesei.
//   prosop-negru (stoc 57): 100% bumbac, 50 x 100 cm, negru, logo brodat; titlul din casetă e scris fără „Prime” singur.
//   centura-hardcore (stoc 10): doar link.
// Legislație citită azi: Directiva 2002/46/CE, anexa II (text RO, publications.europa.eu/resource/celex/32002L0046): „carbonat de magneziu”
//   și „săruri de magneziu ale acidului citric” sunt pe lista formelor de magneziu permise în suplimente. Reg. 432/2012 (text RO, aceeași
//   sursă): „Magneziul contribuie la funcționarea normală a sistemului muscular”, „…la reducerea oboselii și extenuării”.
// PMID-uri verificate azi, 10.12.2026 (efetch rezumat): 11411778 (Li 2001: 15 persoane, creta a scăzut coeficientul de frecare),
//   23259237 (Amca 2012: 11 cățărători, +18,7% pe calcar, +21,6% pe gresie), 27619723 (Kilgas 2016: 19 cățărători, frecare neschimbată,
//   atârnare 62,9 s față de 49,3 s), 29541333 (Bacon 2018: 9 persoane, tracțiuni asistate 22,8 față de 19,7 și 14,4 față de 9,1 repetări),
//   18449402 (Weinbruch 2008: praf în sălile de escaladă, PM10 200–500 µg/m³ în medie; „magnesia alba” = carbonat hidroxid de magneziu hidratat).
// NEVERIFICAT din sursă primară: compoziția cretei lichide (se spune doar „aceeași cretă într-un lichid care se usucă pe piele; compoziția
//   exactă e pe ambalaj”). Niciun studiu PubMed găsit azi despre creta lichidă și priză.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const MG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };
const TOWEL = { handle: 'prosop-negru', title: 'Prosop de sală negru, 50 x 100 cm (Prime Supplements)', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/IMG_14951.jpg?v=1746429657' };
const DIR46 = '<a href="https://eur-lex.europa.eu/eli/dir/2002/46/oj" rel="noopener">Directiva 2002/46/CE</a>';

const SHORT = shortBox([
  '„Magneziul” alb de la haltere, gimnastică și escaladă este cretă de sală (magnezie): carbonat de magneziu pus pe palme, pentru priză.',
  'Creta nu se înghite și nu este supliment. Suplimentul de magneziu este un mineral în capsule, cu doză zilnică pe etichetă.',
  '„Magneziu lichid” pentru sală înseamnă cretă lichidă; nu are legătură cu magneziul de băut.',
  'Prime Supplements nu vinde cretă, nici pudră, nici lichidă; vindem suplimente cu magneziu și accesorii de sală.',
]);

const BODY = `<p><strong>„Magneziul” pentru sală, pudră, bloc sau lichid, este cretă: carbonat de magneziu care se pune pe palme ca să usuce transpirația și să ajute priza. Nu se înghite și nu este supliment. Suplimentul de magneziu este cu totul altceva: un mineral în capsule, luat zilnic, cu mențiuni de sănătate autorizate. Au în comun doar numele.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și accesorii de sală. Cretă de sală nu vindem, așa că nu avem nimic de câștigat din ea; articolul lămurește doar confuzia dintre cele două „magnezii”.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Magneziu lichid sau cretă pentru sală: diferența pe scurt</a></li>
  <li><a href="#creta">Ce este „magneziul” de sală</a></li>
  <li><a href="#forme">Pudră, bloc sau lichid</a></li>
  <li><a href="#studii">Ce arată studiile despre cretă și priză</a></li>
  <li><a href="#supliment">Ce este suplimentul de magneziu</a></li>
  <li><a href="#sala">La sală: reguli simple</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Magneziu lichid sau cretă pentru sală: diferența pe scurt</h2>
<p>Diferența este între ceva ce pui pe mâini și ceva ce înghiți: creta de sală lucrează la suprafața pielii, iar suplimentul de magneziu este un nutrient.</p>
${table(['Criteriu', 'Creta de sală („magneziu”, magnezie)', 'Suplimentul de magneziu'], [
  ['Ce este', 'carbonat de magneziu, pulbere albă', 'săruri de magneziu de uz alimentar, în capsule'],
  ['Cum se folosește', 'pe palme și degete', 'se înghite, cu apă'],
  ['La ce folosește', 'usucă pielea, pentru priză', 'aduce magneziu în alimentație'],
  ['Forme', 'pudră, bloc, cretă lichidă', 'capsule, tablete, pudre, fiole'],
  ['Ce scrie pe ambalaj', 'mod de folosire pe mâini', 'doză zilnică, procent din VNR, atenționări'],
  ['Se înghite?', 'nu', 'da, în doza de pe etichetă'],
  ['Îl vindem?', 'nu', 'da'],
])}
<p>Așadar, dacă ai căutat „magneziu lichid” pentru bară sau pentru haltere, cauți cretă lichidă. Dacă ai căutat un magneziu de luat după antrenament, cauți un supliment.</p>

${productBox(MG, 'Acesta este suplimentul, nu creta: magneziu bisglicinat și magneziu malat în capsule vegetale, 3 capsule pe zi, aproximativ 64,5% din valoarea nutrițională de referință.', 'Vezi Magneziu bisglicinat')}

<h2 id="creta">Ce este „magneziul” de sală</h2>
<p>„Magneziul” de sală este carbonat de magneziu, numit și cretă sau magnezie: o pulbere albă, foarte fină, care absoarbe umezeala de pe palme.</p>
<p>Halterofilii o freacă pe mâini înainte de ridicare, gimnaștii înainte de bară, paralele sau inele, iar cățărătorii o țin într-un săculeț la brâu. O lucrare care a analizat praful din sălile de escaladă a găsit că particulele din aer sunt aproape în întregime carbonat hidroxid de magneziu hidratat, cunoscut ca „magnesia alba”, și că aceeași substanță se folosește la gimnastica pe aparate (${pubmed('18449402', 'Weinbruch și colab., 2008')}).</p>
<p>În vorbirea de sală i se spune „cretă”, „magnezie” sau, pe scurt, „magneziu”, și de aici confuzia cu suplimentul.</p>

<h2 id="forme">Pudră, bloc sau lichid</h2>
<p>Creta de sală se găsește ca pudră, ca bloc presat și ca variantă lichidă; toate au același rol, mâini uscate.</p>
${table(['Formă', 'Cum arată', 'La ce să te aștepți'], [
  ['Pudră', 'pulbere liberă, în săculeț sau în cutie', 'se aplică repede; face cel mai mult praf'],
  ['Bloc', 'cărămidă presată, care se sfărâmă în mână', 'iei cât ai nevoie; tot lasă praf'],
  ['Cretă lichidă', 'cremă sau lichid alb, în tub', 'se întinde pe palme și se usucă într-un strat subțire; mai puțin praf'],
])}
<p>„Magneziu lichid” este numele de raft al cretei lichide: aceeași cretă, într-un lichid care se usucă pe piele. Compoziția exactă diferă de la un producător la altul și o citești pe ambalaj, mai ales dacă ai pielea sensibilă.</p>
<p>Praful contează. În sălile de escaladă, aceeași lucrare a măsurat în medie 200–500 de micrograme de particule (PM10) pe metru cub de aer, mult peste sălile de sport obișnuite. De aceea sălile au adesea reguli proprii despre creta pudră.</p>

<h2 id="studii">Ce arată studiile despre cretă și priză</h2>
<p>Datele despre cretă și priză sunt puține, vin din experimente mici și nu spun toate același lucru.</p>
<ul>
  <li>Un experiment pe 15 persoane, cu vârful degetelor pe plăci de piatră, a găsit că stratul de cretă a scăzut coeficientul de frecare (${pubmed('11411778', 'Li și colab., 2001')}).</li>
  <li>Un test pe 11 cățărători experimentați, atârnați de prize reale, a găsit contrariul: frecare cu 18,7% mai mare pe calcar și cu 21,6% mai mare pe gresie (${pubmed('23259237', 'Amca și colab., 2012')}).</li>
  <li>La 19 cățărători, creta nu a schimbat coeficientul de frecare, dar participanții au atârnat mai mult: 62,9 secunde față de 49,3 (${pubmed('27619723', 'Kilgas și colab., 2016')}).</li>
  <li>La 9 persoane, în tracțiuni asistate, cu cretă s-au făcut în medie 22,8 repetări față de 19,7 fără, la priza deschisă, și 14,4 față de 9,1 la priza în pensă (${pubmed('29541333', 'Bacon și colab., 2018')}).</li>
</ul>
<p>Toate cele patru experimente de mai sus sunt pe cățărători sau pe prize de escaladă; pentru bara de haltere sau pentru aparatele de gimnastică nu am găsit lucrări comparabile. Datele susțin doar în parte ideea că mâinile cu cretă țin mai bine.</p>

<h2 id="supliment">Ce este suplimentul de magneziu</h2>
<p>Suplimentul de magneziu este un produs alimentar: un mineral în capsule, cu doză zilnică, procent din valoarea nutrițională de referință (VNR) și atenționări pe etichetă.</p>
<p>Despre el se poate spune doar ce autorizează ${REG}, de exemplu: „Magneziul contribuie la funcționarea normală a sistemului muscular” și „Magneziul contribuie la reducerea oboselii și extenuării”. Nicio mențiune nu are legătură cu priza sau cu forța de strângere.</p>
<p>Un detaliu care adâncește confuzia: carbonatul de magneziu apare și în suplimente. Este una dintre formele de magneziu permise de ${DIR46}, iar <a href="/products/magnesium-citrate-80-caps">Citratul nostru de magneziu</a> are pe lista de ingrediente un „complex de magneziu (citrat de magneziu, carbonat de magneziu)”. Asta nu face din creta de sală un supliment: creta este un produs pentru mâini, care nu este fabricat, verificat și etichetat ca aliment. Nu o înghiți și nu o pui în shaker.</p>
<p><a href="/products/magneziu-bisglicinat-80-caps">Magneziul bisglicinat</a> are 300 mg de magneziu bisglicinat (21,52% VNR) și 100 mg de magneziu malat pe capsulă, iar doza de pe etichetă este de 3 capsule pe zi. Cum citești o astfel de etichetă am explicat în <a href="/blogs/news/magneziu-sportivi-cat-iei-eticheta">magneziul la sportivi: cât iei și ce verifici</a>; celelalte minerale sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

<h2 id="sala">La sală: reguli simple</h2>
<p>La sală, creta se folosește cu măsură și după regulile locului, iar suplimentul rămâne acasă, lângă masă.</p>
<ul>
  <li>Întreabă la recepție ce fel de cretă este permisă; regulile diferă de la o sală la alta.</li>
  <li>Pune puțin, doar pe palme și pe degete, și scutură surplusul deasupra recipientului, nu pe podea.</li>
  <li>Șterge bara și aparatul după tine. Un <a href="/products/prosop-negru">prosop de sală</a> din bumbac ajută și la mâinile transpirate dintre seturi, când nu vrei sau nu ai voie cu cretă.</li>
  <li>Nu inspira praful și ține creta departe de ochi; spală-te pe mâini înainte să mănânci sau să îți prepari shake-ul.</li>
  <li>Dacă pielea se usucă ori se crapă, fă o pauză de la cretă.</li>
</ul>
<p>Pentru ridicările grele, alt accesoriu folosit des este centura; a noastră este <a href="/products/centura-hardcore">centura „Hardcore”</a>, din piele. Restul sunt în colecția <a href="/collections/accesorii-sala">Accesorii de sală</a>.</p>

${productBox(TOWEL, 'Prosop din 100% bumbac, 50 x 100 cm, negru, cu logo brodat: pentru mâini și față între seturi și ca suport pe bancă. Cretă de sală nu vindem.', 'Vezi prosopul de sală')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Magneziu lichid pentru sală: ce este?</h3>
<p>Este cretă lichidă: carbonat de magneziu într-un lichid care se usucă pe palme și lasă un strat subțire, pentru priză. Nu se bea și nu are legătură cu suplimentele de magneziu. Compoziția exactă o citești pe ambalaj.</p>
<h3>Magneziu pentru haltere: este același cu suplimentul?</h3>
<p>Nu. La haltere, „magneziul” este cretă pusă pe mâini înainte de ridicare. Suplimentul de magneziu este un mineral în capsule, luat zilnic, în doza de pe etichetă.</p>
<h3>Magneziu pentru gimnastică: ce se pune pe mâini?</h3>
<p>Tot carbonat de magneziu, numit magnezie sau cretă. Gimnaștii îl folosesc la aparate ca să își usuce palmele; nu este un produs alimentar.</p>
<h3>Magneziu pentru escaladă: pudră sau lichid?</h3>
<p>Ambele sunt cretă și au același rol. Pudra se aplică repede, dar face praf; creta lichidă lasă un strat subțire și mai puțin praf. Multe săli de escaladă au reguli proprii, așa că întreabă înainte.</p>
<h3>Se poate înghiți magneziul de sală?</h3>
<p>Nu. Creta de sală este un produs pentru mâini, nu un aliment, chiar dacă substanța de bază, carbonatul de magneziu, apare în formă alimentară și în unele suplimente. Pentru aport de magneziu folosești mâncarea și, la nevoie, un supliment.</p>
<h3>Vindeți cretă sau magneziu lichid pentru sală?</h3>
<p>Nu. Prime Supplements vinde suplimente cu magneziu în capsule și accesorii de sală, cum sunt prosopul și centura; cretă pudră, bloc sau lichidă nu avem.</p>`;

const SOURCES = sources([
  src('Li FX, Margetts S, Fowler I. Use of \'chalk\' in rock climbing: sine qua non or myth? J Sports Sci. 2001;19(6):427-32.', '11411778', '10.1080/026404101300149375'),
  src('Amca AM, Vigouroux L, Aritan S, Berton E. The effect of chalk on the finger-hold friction coefficient in rock climbing. Sports Biomech. 2012;11(4):473-9.', '23259237', '10.1080/14763141.2012.724700'),
  src('Kilgas MA și colab. The Effect of Magnesium Carbonate (Chalk) on Geometric Entropy, Force, and Electromyography During Rock Climbing. J Appl Biomech. 2016;32(6):553-557.', '27619723', '10.1123/jab.2016-0009'),
  src('Bacon NT și colab. Effect of Magnesium Carbonate Use on Repeated Open-Handed and Pinch Grip Weight-Assisted Pull-Ups. Int J Exerc Sci. 2018;11(4):479-492.', '29541333', '10.70252/VQZQ3716'),
  src('Weinbruch S și colab. Dust exposure in indoor climbing halls. J Environ Monit. 2008;10(5):648-54.', '18449402', '10.1039/b719344k'),
  'Directiva 2002/46/CE privind suplimentele alimentare (anexa II, formele de vitamine și minerale permise). <a href="https://eur-lex.europa.eu/eli/dir/2002/46/oj" rel="noopener">EUR-Lex</a>',
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'magneziu-sportivi-cat-iei-eticheta', title: 'Magneziul la sportivi: cât iei și ce verifici pe etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-sportivi-cat-iei-eticheta.jpg?v=1792695730', summary: 'Suplimentul de magneziu: cum citești forma, doza și procentul din VNR.' },
  { handle: 'magneziu-bisglicinat-cum-iti-dai-seama-daca', title: 'Magneziu bisglicinat: ce este, cum îl iei și cui i se potrivește', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cum-iti-dai-seama-daca-magneziul-bisglicinat-este-bun-pentru-tine-1773403893180_d8fa5520-dd4e-4ae6-8995-bfb62c2ad031.png?v=1794568598', summary: 'Magneziu legat de glicină, în capsule; doza zilnică este de 3 capsule.' },
]);

const META = {
  handle: 'magneziu-lichid-sau-creta-pentru-sala-diferenta',
  title: 'Magneziu lichid sau cretă pentru sală: care e diferența',
  seoTitle: 'Magneziu lichid sau cretă pentru sală: diferența',
  seoDesc: 'Magneziu lichid pentru sală, haltere, gimnastică sau escaladă înseamnă cretă (carbonat de magneziu) pentru priză, nu supliment. Vezi diferența.',
  summary: '„Magneziul” alb folosit la sală, la haltere, gimnastică și escaladă este cretă (magnezie): carbonat de magneziu pus pe palme pentru priză, ca pudră, bloc sau lichid. Nu se înghite și nu este supliment. Suplimentul de magneziu este un mineral în capsule, cu doză zilnică; Prime Supplements nu vinde cretă.',
  keyword: 'magneziu lichid sală',
  tags: ['Accesorii de sală', 'hub:accesorii-sala', 'intent:comparatie:creta-de-sala-vs-supliment-magneziu'],
  imageAlt: '',
  intrebariRadar: ['Magneziu lichid pentru sală: ce este?', 'Magneziu pentru haltere: este același cu suplimentul?', 'Magneziu pentru gimnastică: ce se pune pe mâini?', 'Magneziu pentru escaladă: pudră sau lichid?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'scapi de', 'previn', 'cramp', 'relax', 'beneficii', 'antibacterian', ' lei', 'decathlon', 'gymbeam', 'myprotein', 'emag'], ['cel mai bun', 'previn', 'garantat']);
