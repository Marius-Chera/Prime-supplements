// Lotul 6 (7.12.2026), Radar AI – panel complet, N12: articol NOU „Tricouri și maiouri de sală pentru bărbați: cum le alegi”.
// Întrebările din Radar (2): „De unde cumpăr haine de sală în România?” e pusă exact în FAQ; „Tricouri și maiouri de sală pentru bărbați”
//   nu e întrebare, așa că în FAQ e reformulată minim, cu aceleași cuvinte: „Tricouri și maiouri de sală pentru bărbați: ce alegi?”.
// Nu există articol publicat despre haine (doar o ciornă veche, ascunsă, pe altă temă), deci nu dublează nimic.
// Articolul NU e despre suplimente: fără mențiuni de sănătate, fără PubMed, fără DISCLAIMER-ul de suplimente. Secțiunea „Surse” e scurtă
//   și trimite doar la paginile produselor noastre, de unde vin TOATE faptele despre material, croială, mărimi și îngrijire.
//   Nicio afirmație generală despre fibre (absorbție, uscare, transpirație) – nu e pe paginile produselor.
// Regula mărcii: titlurile reale ale produselor proprii conțin „Prime” singur („Maiou stringer Prime – negru”, „… Prime Hammer 3.0 …”);
//   în articol sunt scrise fără el („maioul stringer negru”, „tricoul Hammer 3.0”), cu „(Prime Supplements)” în caseta produsului.
//   MNX este marca de haine pe care o distribuim oficial (scrie pe /pages/despre-noi) și are colecția ei, deci e numită.
// Fapte de produs (Admin API, doar citire, 7.12.2026; toate ACTIVE):
//   tricou-oversized-barbati-hammer-3-0-prime-negru: croială largă, supradimensionată, umeri căzuți, mâneci largi; logo mic roșu pe piept;
//     mărimi S/M, L/XL, XXL/3XL, 4XL/5XL; colecția făcută cu MNX Sportswear; compoziția materialului NU e pe pagină. Stoc total 70.
//   maieu-fitness-barbati-edge-prime-negru: spate decupat, bretele în Y, „material ușor și respirabil”, croială atletică; aceleași 4 mărimi duble;
//     compoziția NU e pe pagină. Stoc total 92.
//   maiou-stringer (negru): stringer, umeri și brațe libere, logo roșu pe piept; S, M, L, XL; „Compoziția materialului este indicată pe eticheta
//     produsului”. Stoc 33.   maiou-stringer-white: S–XL, ghid de mărimi în galeria de imagini (lățime piept, lățime bazin, lungime). Stoc 14.
//   t-shirt-drop-shoulder-muscle (negru): 100% bumbac, croială lejeră, supradimensionată, umeri căzuți, decolteu rotund; M, L, XL; „dacă preferi
//     un tricou mai aproape de corp, alege o mărime mai mică”. STOC TOTAL 0 azi (semnalat în raport).
//   tricou-sala-suffer-to-dominate-bumbac-premium-negru: 100% bumbac, croială atletică; S–XXL; modelul poartă L; „pentru un croi mai lejer, alege o
//     mărime mai mare”. STOC TOTAL 0 azi.
//   mnx-cotton-t-shirt-basix-black: 100% bumbac, aprox. 300 g, croială lejeră, ușor supradimensionată; contracție la spălare 5%; S/M, L/XL;
//     modelul din fotografii: 178 cm, 84 kg, poartă L/XL. Stoc 3.
//   mnx-workout-top-hammer-3-0-black: 50% bumbac, 50% poliester, material reiat, aprox. 350 g, croială supradimensionată; S/M, L/XL. STOC 0 azi.
//   mnx-stringer-tank-top-edge-black: 100% bumbac, aprox. 150 g, bretele subțiri, spate decupat, margini nefinisate, tiv rotunjit; contracție 5%;
//     S/M, L/XL. Stoc 2.
//   Îngrijire (pe toate paginile citite): spălare la 30 °C, fără înălbitor, fără uscător.
// Colecții (Admin API, 7.12.2026): echipament-sala („Haine de sală”, peste 80 de produse active), haine-mnx („Haine MNX”).
// Fapte despre magazin (citite azi): /pages/despre-noi (distribuitor oficial MNX Sportswear în România; magazin online),
//   /pages/politica-de-livrare (curier, 1–3 zile lucrătoare), /policies/refund-policy (14 zile). Pragul de transport gratuit nu e pomenit (fără sume în lei).
//   NU afirmăm că hainele se găsesc în magazinul fizic PrimeStore sau în sălile partenere: nu scrie nicăieri (semnalat în raport).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { productBox, table, shortBox, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const T = { handle: 'tricou-oversized-barbati-hammer-3-0-prime-negru', title: 'Tricou supradimensionat bărbați Hammer 3.0 – negru (Prime Supplements)', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/187297_ochi-1.jpg?v=1789339693' };
const M = { handle: 'maieu-fitness-barbati-edge-prime-negru', title: 'Maiou fitness bărbați Edge – negru (Prime Supplements)', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/187298_ochi_2c83928b-cd7a-4e2a-b4f9-d2a2199bf189.jpg?v=1789340448' };
const p = (handle, text) => `<a href="/products/${handle}">${text}</a>`;

const SHORT = shortBox([
  'La tricouri și maiouri de sală pentru bărbați, croiala o alegi după cum vrei să stea: atletică (aproape de corp) sau supradimensionată, cu umeri căzuți.',
  'Maioul stringer lasă umerii și brațele libere; modelele cu spate decupat lasă liber și spatele.',
  'Materialul se citește pe pagina produsului: 100% bumbac sau amestec de bumbac cu poliester, cu greutatea în grame.',
  'La bumbac, ține cont de contracția la spălare (5% la modelele care o declară) când alegi mărimea.',
]);

const BODY = `<p><strong>Tricourile și maiourile de sală pentru bărbați se aleg după trei lucruri: croiala (atletică sau supradimensionată), materialul (bumbac 100% sau amestec cu poliester) și mărimea, la care contează dacă modelul vine în mărimi simple sau duble. Maioul stringer lasă umerii liberi, iar tricoul supradimensionat acoperă mai mult și se poartă și în afara sălii.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde haine de sală proprii și este distribuitor oficial MNX Sportswear în România. Toate datele despre material, croială și mărimi sunt de pe paginile produselor noastre, citite pe 7 decembrie 2026; aceleași întrebări le poți pune la orice tricou.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#croiala">Croiala: atletică sau supradimensionată</a></li>
  <li><a href="#tricou-sau-maiou">Tricou sau maiou la sală</a></li>
  <li><a href="#maiou">Maiou stringer sau maiou cu spate decupat</a></li>
  <li><a href="#material">Materialul: ce scrie pe pagina produsului</a></li>
  <li><a href="#marime">Cum alegi mărimea</a></li>
  <li><a href="#ingrijire">Cum le speli ca să țină</a></li>
  <li><a href="#de-unde">De unde cumperi haine de sală în România</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="croiala">Croiala: atletică sau supradimensionată</h2>
<p>Croiala atletică stă aproape de corp și pune în evidență fizicul, iar cea supradimensionată (oversized) cade larg, cu umeri căzuți și mâneci largi. Niciuna nu e „mai bună”: alegi după cum vrei să arate tricoul pe tine și după cât de liber vrei să te miști.</p>
<ul>
  <li><strong>Atletică.</strong> ${p('tricou-sala-suffer-to-dominate-bumbac-premium-negru', 'Tricoul Suffer to Dominate')} are croială atletică: pune în evidență fizicul, dar lasă libertate de mișcare la exerciții.</li>
  <li><strong>Lejeră, cu umeri căzuți.</strong> La ${p('t-shirt-drop-shoulder-muscle', 'tricoul Drop Shoulder Muscle')}, cusătura umărului coboară pe braț, iar decolteul este rotund.</li>
  <li><strong>Supradimensionată.</strong> ${p('tricou-oversized-barbati-hammer-3-0-prime-negru', 'Tricoul supradimensionat Hammer 3.0')} are umeri căzuți și mâneci largi, deci cade lejer pe corp.</li>
</ul>
<p>Un tricou supradimensionat se poartă larg prin construcție. Dacă îl vrei mai aproape de corp, nu schimba modelul, ci citește recomandarea de mărime de pe pagină.</p>

${productBox(T, 'Croială largă, supradimensionată, cu umeri căzuți și mâneci largi. Negru, cu logo mic roșu pe piept. Mărimi duble: S/M, L/XL, XXL/3XL și 4XL/5XL.', 'Vezi tricoul')}

<h2 id="tricou-sau-maiou">Tricou sau maiou la sală</h2>
<p>Tricoul acoperă umerii și se poartă la fel de ușor în afara sălii; maioul lasă umerii și brațele libere și este gândit pentru antrenament. Mulți le au pe amândouă și aleg după zi.</p>
<p>Paginile produselor noastre descriu maioul stringer ca potrivit pentru antrenamentele de forță, pentru zilele călduroase sau pentru cei care preferă o piesă lejeră la sală. Tricourile supradimensionate sunt descrise ca potrivite atât la antrenament, cât și în ținutele de zi cu zi. Verifică și regulile sălii tale: unele au cerințe proprii de ținută.</p>

<h2 id="maiou">Maiou stringer sau maiou cu spate decupat</h2>
<p>Maioul stringer are bretele înguste și lasă umerii și brațele libere; la modelele cu spate decupat, bretelele se unesc între omoplați și rămâne liber și spatele. Diferența se vede mai ales din spate.</p>
<ul>
  <li>${p('maiou-stringer', 'Maioul stringer negru')} are design minimalist, cu logo roșu pe piept, și vine în mărimile S, M, L și XL. Există și ${p('maiou-stringer-white', 'varianta albă')}, cu imprimeu negru și roșu.</li>
  <li>${p('maieu-fitness-barbati-edge-prime-negru', 'Maioul Edge negru')} are spatele decupat, cu bretele în formă de Y, material ușor și respirabil și croială atletică.</li>
  <li>${p('mnx-stringer-tank-top-edge-black', 'Maioul stringer MNX Edge')} are bretele subțiri, spate decupat, margini nefinisate și tiv rotunjit la bază.</li>
</ul>

<h2 id="material">Materialul: ce scrie pe pagina produsului</h2>
<p>Materialul unui tricou de sală se alege citind compoziția și greutatea de pe pagina produsului, nu după poză. La modelele de mai jos, compoziția este fie 100% bumbac, fie un amestec egal de bumbac și poliester, iar greutatea declarată merge de la aproximativ 150 g la aproximativ 350 g.</p>
${table(['Model', 'Material', 'Greutate declarată', 'Croială', 'Mărimi'], [
  ['Tricou Drop Shoulder Muscle', '100% bumbac', 'nedeclarată', 'lejeră, supradimensionată, umeri căzuți', 'M, L, XL'],
  ['Tricou Suffer to Dominate', '100% bumbac', 'nedeclarată', 'atletică', 'S–XXL'],
  ['Tricou din bumbac MNX Basix', '100% bumbac (contracție la spălare 5%)', 'aprox. 300 g', 'lejeră, ușor supradimensionată', 'S/M, L/XL'],
  ['Tricou de antrenament MNX Hammer 3.0', '50% bumbac, 50% poliester, reiat', 'aprox. 350 g', 'supradimensionată', 'S/M, L/XL'],
  ['Maiou stringer MNX Edge', '100% bumbac (contracție la spălare 5%)', 'aprox. 150 g', 'stringer, spate decupat', 'S/M, L/XL'],
  ['Maiou stringer negru', 'pe eticheta produsului', 'nedeclarată', 'stringer', 'S, M, L, XL'],
])}
<p>Două observații. ${p('mnx-workout-top-hammer-3-0-black', 'Tricoul de antrenament MNX Hammer 3.0')} este din material reiat, cu textură striată, deci arată și se simte altfel decât un tricou neted din bumbac, cum este ${p('mnx-cotton-t-shirt-basix-black', 'MNX Basix')}. Iar acolo unde pagina nu declară compoziția, o găsești pe eticheta cusută în produs; dacă pentru tine contează, întreabă înainte de comandă.</p>

<h2 id="marime">Cum alegi mărimea</h2>
<p>Mărimea se alege după sistemul modelului (mărimi simple sau duble), după croială și, la bumbac, după contracția la spălare. Sunt trei verificări de un minut.</p>
<ol>
  <li><strong>Simple sau duble.</strong> Maiourile stringer proprii vin în S, M, L, XL. Tricoul Hammer 3.0 și maioul Edge vin în mărimi duble, de la S/M la 4XL/5XL. Modelele MNX din tabel vin în S/M și L/XL.</li>
  <li><strong>Recomandarea de pe pagină.</strong> La Drop Shoulder Muscle, croit lejer, pagina spune să alegi o mărime mai mică dacă îl vrei aproape de corp. La Suffer to Dominate, cu croială atletică, modelul din fotografii poartă L, iar pentru un croi mai lejer alegi o mărime mai mare.</li>
  <li><strong>Reperul și contracția.</strong> La MNX Basix, modelul din fotografii are 178 cm și 84 kg și poartă L/XL, iar bumbacul are o contracție la spălare de 5%. La maioul stringer alb, galeria de imagini are un ghid cu lățimea pieptului, lățimea bazinului și lungimea totală.</li>
</ol>

<h2 id="ingrijire">Cum le speli ca să țină</h2>
<p>Toate modelele de mai sus au aceeași recomandare de îngrijire: spălare la 30 °C, fără înălbitor și fără uscător. Paginile produselor o dau pentru a păstra culoarea și imprimeul sau logoul.</p>

<h2 id="de-unde">De unde cumperi haine de sală în România</h2>
<p>Haine de sală cumperi din magazine de sport, de la mărcile de fitness și de la magazinele de nutriție sportivă care au și îmbrăcăminte. Indiferent de unde, caută pe pagină compoziția, croiala, tabelul de mărimi și politica de retur.</p>
<p>La Prime Supplements, tricourile, maiourile, pantalonii scurți și pantalonii de trening sunt în colecția <a href="/collections/echipament-sala">Haine de sală</a>, iar piesele mărcii pe care o distribuim oficial în România sunt în colecția <a href="/collections/haine-mnx">Haine MNX</a>. Livrarea se face prin curier, de obicei în 1–3 zile lucrătoare, iar la comenzile online ai 14 zile să te retragi din contract; păstrează produsul nepurtat și cu etichete până te hotărăști. Disponibilitatea pe mărimi se schimbă des și o vezi pe pagina fiecărui produs.</p>
<p>Dacă ești la început și cu sala, nu doar cu garderoba, vezi și <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">ce suplimente îți trebuie de fapt la început</a> și <a href="/blogs/news/magazin-online-suplimente-cum-alegi-unul-de-incredere">cum verifici un magazin online</a> înainte de prima comandă.</p>

${productBox(M, 'Maiou de sală cu spate decupat și bretele în formă de Y, material ușor și respirabil. Negru, cu logo roșu și alb pe piept. Mărimi duble, de la S/M la 4XL/5XL.', 'Vezi maioul')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Tricouri și maiouri de sală pentru bărbați: ce alegi?</h3>
<p>Alegi tricou dacă vrei umerii acoperiți și o piesă pe care o porți și în afara sălii; alegi maiou dacă vrei umerii și brațele libere la antrenament. Apoi te uiți la croială (atletică sau supradimensionată), la material și la sistemul de mărimi.</p>
<h3>De unde cumpăr haine de sală în România?</h3>
<p>Din magazine de sport, de la mărci de fitness și de la magazine de nutriție sportivă cu îmbrăcăminte. Pe primesupplements.ro, colecția Haine de sală are tricouri, maiouri, pantaloni scurți și pantaloni de trening pentru bărbați, de la Prime Supplements și MNX, cu livrare prin curier în România.</p>
<h3>Tricou oversized sau croială atletică la sală?</h3>
<p>Croiala atletică stă aproape de corp și pune în evidență fizicul. Cea oversized cade larg, cu umeri căzuți și mâneci largi, și se poartă ușor și în ținutele de zi cu zi. Ambele lasă libertate de mișcare; diferența e de aspect și de preferință.</p>
<h3>Ce mărime aleg la un tricou de sală din bumbac?</h3>
<p>Pornește de la reperul de pe pagina produsului, de exemplu înălțimea și greutatea modelului și mărimea purtată. Dacă pagina declară contracție la spălare (5% la modelele MNX din bumbac prezentate aici), ține cont de ea când ești între două mărimi.</p>
<h3>Cum speli un tricou de sală ca să nu se strice imprimeul?</h3>
<p>După recomandarea de pe paginile produselor: la 30 °C, fără înălbitor și fără uscător. Așa se păstrează culoarea și imprimeul.</p>`;

const SOURCES = `<h2 id="surse">Surse</h2>
<p>Articolul este despre îmbrăcăminte, nu despre suplimente. Datele despre material, croială, greutate, mărimi și îngrijire sunt de pe paginile produselor, citite pe 7 decembrie 2026:</p>
<ol style="padding-left: 20px; color: #334155;">
  <li style="margin-bottom: 8px;">Paginile produselor din colecția <a href="/collections/echipament-sala">Haine de sală</a>: tricourile Hammer 3.0, Drop Shoulder Muscle și Suffer to Dominate, maiourile stringer și maioul Edge.</li>
  <li style="margin-bottom: 8px;">Paginile produselor din colecția <a href="/collections/haine-mnx">Haine MNX</a>: tricoul din bumbac Basix, tricoul de antrenament Hammer 3.0 și maioul stringer Edge.</li>
  <li style="margin-bottom: 8px;">Pagina <a href="/pages/despre-noi">Despre noi</a> (distribuția oficială MNX Sportswear în România) și <a href="/pages/politica-de-livrare">politica de livrare</a>.</li>
</ol>`;

const RELATED = related([
  { handle: 'suplimente-pentru-sala-ce-iti-trebuie-la-inceput', title: 'Suplimente pentru sală: ce îți trebuie de fapt la început', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-4.jpg?v=1795896000', summary: 'Proteina din zer și creatina; restul depinde de alimentație.' },
  { handle: 'magazin-online-suplimente-cum-alegi-unul-de-incredere', title: 'Magazin online de suplimente: cum alegi unul de încredere', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-cuplu-prime-whey-1.jpg?v=1796648356', summary: 'Lista de verificat înainte de comandă: firmă, etichetă, retur, plată și livrare.' },
]);

const META = {
  handle: 'tricouri-maiouri-sala-barbati-cum-alegi',
  title: 'Tricouri și maiouri de sală pentru bărbați: cum le alegi',
  seoTitle: 'Tricouri și maiouri de sală pentru bărbați: cum alegi',
  seoDesc: 'Tricouri sală bărbați și maiouri stringer: cum alegi croiala (atletică sau oversized), materialul, mărimea simplă sau dublă și cum le speli.',
  summary: 'Tricourile și maiourile de sală pentru bărbați se aleg după croială (atletică sau supradimensionată), material (bumbac 100% sau amestec cu poliester) și mărime, simplă sau dublă. Maioul stringer lasă umerii liberi, iar tricoul supradimensionat se poartă și în afara sălii.',
  keyword: 'tricouri și maiouri de sală pentru bărbați',
  tags: ['Haine de sală', 'hub:echipament-sala', 'intent:cum-alegi:tricouri-maiouri-sala-barbati'],
  imageAlt: '',
  intrebariRadar: [
    'Tricouri și maiouri de sală pentru bărbați',
    'De unde cumpăr haine de sală în România?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, AUTHOR, RELATED], ['gymbeam', 'myprotein', 'emag', 'decathlon', 'gymshark', 'nike', 'adidas', 'transpira', 'pubmed', ' lei ', ' lei.', ' lei,', ' ron '], ['cel mai bun', 'garantat']);
