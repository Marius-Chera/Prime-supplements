// Lotul 7 (10.12.2026), extindere, nr. 54: articol NOU „Prosop de sală: ce mărime și ce material”.
// Căutări (Google România): „prosop pentru sală”, „prosop sală” – puse ca întrebări <h3> în FAQ.
// Dubluri verificate (Admin API, citire, 10.12.2026): handle liber (404); niciun articol cu „prosop*” sau „accesori*” în titlu.
// Articol despre un accesoriu, nu despre suplimente: fără mențiuni de sănătate, fără DISCLAIMER-ul de suplimente. Prosopul NU este
//   prezentat ca protecție împotriva infecțiilor; singurul studiu citat descrie ce s-a găsit pe suprafețele din săli și motivează regula
//   de bun-simț „pui prosopul pe bancă”. Fără mărci străine, fără prețuri.
// LUNGIME: 1.319 cuvinte la linia de control (cu sursele, caseta autorului și „Articole Similare”), deci în intervalul 1.200–1.800.
// Regula mărcii: titlul real al produsului este „Prosop de sală Prime – negru, 50 x 100 cm”; în articol e scris fără „Prime” singur,
//   cu „(Prime Supplements)” în caseta produsului; „logo Prime” devine „logoul mărcii”.
// Fapte de produs (Admin API + pagina publică, 10.12.2026): prosop-negru, ACTIVE, stoc 57, o singură variantă.
//   Material: 100% bumbac; dimensiuni: 50 x 100 cm; culoare: negru, logo brodat în roșu și alb pe banda laterală; utilizare: sală,
//   antrenamente în aer liber, acasă. Pagina: „suficient pentru a șterge transpirația de pe față și gât între seturi și pentru a-l folosi
//   ca suport pe bancă, pe aparat sau pe saltea”; „suficient pentru față, gât și brațe, dar și pentru a acoperi spătarul unei bănci de
//   împins sau o porțiune de saltea”; „absorbant și rezistent”; „se împăturește compact și încape ușor în geanta de sală”.
//   Pagina NU dă: gramajul (g/m²), temperatura de spălare, instrucțiuni de îngrijire. Nu sunt scrise în articol.
//   centura-hardcore: ACTIVE; piele, mărimi S și M. Colecția accesorii-sala: shakerele proprii au stoc 0 azi, de aceea articolul trimite
//   la colecție, nu la un shaker anume.
// Studiu verificat azi (esummary + efetch, rezumat citit): 25479039 (Mukherjee 2014: suprafețe atinse de piele în săli de fitness din
//   Memphis, SUA – aparate, saltele, balustrade; 25 de genuri de bacterii, majoritatea de origine umană și din mediu; Staphylococcus cel
//   mai răspândit; autorii subliniază igiena personală și curățenia sălii). Nu spune nimic despre prosoape – nici articolul nu susține asta.
// FĂRĂ SURSĂ VERIFICATĂ (cunoștințe generale, formulate prudent și semnalate în raport): mărimile orientative ale altor tipuri de prosoape
//   (de față, de duș) și comparația bumbac / microfibră (microfibra: fibre sintetice, de obicei mai subțire și mai ușoară). Nicio cifră
//   de absorbție sau de timp de uscare.
// Fapt de magazin NEFOLOSIT din cauza unei contradicții: pagina produsului afișează „Livrare în 1–2 zile lucrătoare”, politica de
//   livrare spune 1–3 zile lucrătoare (24–72 de ore). Articolul nu dă termen de livrare.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, src, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'prosop-negru', title: 'Prosop de sală negru, 50 x 100 cm (Prime Supplements)', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/IMG_14951.jpg?v=1746429657' };

const SHORT = shortBox([
  'Mărimea potrivită a unui prosop pentru sală este în jur de 50 x 100 cm: acoperă spătarul unei bănci și încape în geantă.',
  'Bumbacul este moale și absorbant; microfibra este de obicei mai subțire și mai ușoară. Alegi după ce contează mai mult pentru tine.',
  'Prosopul de sală stă între tine și bancă, aparat sau saltea și șterge transpirația între seturi.',
  'Îl speli după fiecare antrenament și nu îl lași ud în geantă.',
]);

const BODY = `<p><strong>Un prosop de sală potrivit are în jur de 50 x 100 cm: destul de mare cât să acopere spătarul unei bănci sau o porțiune de saltea, destul de mic cât să încapă în geantă. Ca material, bumbacul este moale și absorbant, iar microfibra este de obicei mai subțire și mai ușoară. Oricare ai alege, îl speli după fiecare antrenament.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde și accesorii de sală. Datele despre prosopul nostru (material, dimensiuni) sunt de pe pagina produsului, citită pe 10 decembrie 2026; aceleași verificări le poți face la orice prosop.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#marime">Ce mărime să aibă un prosop de sală</a></li>
  <li><a href="#material">Bumbac sau microfibră</a></li>
  <li><a href="#la-ce">La ce folosești prosopul în sală</a></li>
  <li><a href="#cate">Câte prosoape îți trebuie</a></li>
  <li><a href="#spalare">Cum îl speli și cum îl cari</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="marime">Ce mărime să aibă un prosop de sală</h2>
<p>Pentru sală, mărimea practică este în jur de 50 x 100 cm. Un prosop mai mic nu acoperă banca, iar unul de duș ocupă jumătate din geantă și atârnă pe jos lângă aparat.</p>
${table(['Tip de prosop', 'Mărime orientativă', 'La ce îl folosești'], [
  ['Prosop mic, de față', 'mai mic de 50 x 100 cm', 'ștergi fața și mâinile; nu acoperă banca'],
  ['Prosop de sală', 'în jur de 50 x 100 cm', 'față, gât și brațe; suport pe bancă, pe aparat sau pe saltea'],
  ['Prosop de duș', 'mai mare de 50 x 100 cm', 'la duș, după antrenament; prea mare pentru aparate'],
])}
<p><a href="/products/prosop-negru">Prosopul nostru de sală</a> are 50 x 100 cm. Pagina produsului îl descrie ca suficient pentru față, gât și brațe, dar și pentru a acoperi spătarul unei bănci de împins sau o porțiune de saltea.</p>

${productBox(P, 'Material: 100% bumbac. Dimensiuni: 50 x 100 cm. Negru, cu logoul mărcii brodat în roșu și alb pe banda laterală. Pentru sală, antrenamente în aer liber sau acasă.', 'Vezi prosopul')}

<h2 id="material">Bumbac sau microfibră</h2>
<p>Bumbacul este alegerea clasică: moale la atingere și absorbant. Microfibra este făcută din fibre sintetice și este de obicei mai subțire și mai ușoară, deci ocupă mai puțin loc în geantă. Niciuna nu este „mai bună” în general; alegi după ce te deranjează mai tare, volumul din geantă sau senzația pe piele.</p>
<ul>
  <li><strong>Alegi bumbac</strong> dacă vrei un prosop plăcut pe față și pe gât și îl folosești și ca suport pe bancă.</li>
  <li><strong>Alegi microfibră</strong> dacă mergi la sală direct de la serviciu sau de la școală și fiecare centimetru din geantă contează.</li>
  <li><strong>Citește compoziția</strong> de pe pagina produsului sau de pe etichetă: „100% bumbac” înseamnă că nu este un amestec.</li>
</ul>
<p>Prosopul nostru este din 100% bumbac; pagina îl descrie ca având o textură plăcută la atingere, absorbant și rezistent la folosirea zilnică. Culoarea neagră este practică pentru un accesoriu folosit des.</p>

<h2 id="la-ce">La ce folosești prosopul în sală</h2>
<p>Prosopul de sală are două treburi: stă între tine și bancă, aparat sau saltea și șterge transpirația între seturi. În multe săli este cerut prin regulament; verifică regulile sălii tale.</p>
<p>Motivul ține de bun-simț. Un studiu care a analizat suprafețele atinse de piele în săli de fitness din Statele Unite (aparate, saltele, balustrade) a găsit pe ele 25 de genuri de bacterii, cele mai multe de origine umană și din mediu, iar autorii au subliniat importanța igienei personale și a curățeniei din săli (${pubmed('25479039', 'Mukherjee și colab., 2014')}). Studiul nu a testat prosoape și nu spune că prosopul te apără de ceva. Spune doar că aparatele sunt atinse de multă lume.</p>
<ul>
  <li><strong>Întinde-l pe bancă sau pe saltea</strong> înainte să te așezi.</li>
  <li><strong>Ține mereu aceeași față spre aparat</strong> și pe cealaltă spre tine; broderia sau eticheta te ajută să le deosebești.</li>
  <li><strong>Șterge aparatul după tine</strong> cu soluția și hârtia puse la dispoziție de sală, nu cu prosopul tău.</li>
</ul>

<h2 id="cate">Câte prosoape îți trebuie</h2>
<p>Îți trebuie cel puțin două: unul de sală, pentru aparate, și unul de duș, dacă te speli acolo. Dacă te antrenezi 3–4 zile pe săptămână, două–trei prosoape de sală, folosite prin rotație, te scutesc de spălatul în fiecare seară.</p>
<p>Cât de repede se udă prosopul diferă mult de la om la om. O recenzie despre transpirația la sportivi arată că ritmul transpirației variază cu intensitatea efortului, căldura, aclimatizarea și mărimea corpului (${pubmed('28332116', 'Baker, 2017')}). Într-un meci de tenis în sală, la 17 °C, 16 jucători au transpirat în medie 1,1 litri pe oră, cu valori între 0,3 și 2,0 litri, în meciuri de 68 de minute în medie (${pubmed('22089307', 'Lott și Galloway, 2011')}). Dacă transpiri mult, ia două prosoape de sală la antrenamentele lungi.</p>
<p>Nu folosi același prosop și pe bancă, și la duș. Cel de sală atinge aparatele; cel de duș atinge doar pielea curată.</p>

<h2 id="spalare">Cum îl speli și cum îl cari</h2>
<p>Prosopul de sală se spală după fiecare antrenament, după instrucțiunile de pe eticheta lui de îngrijire. Un prosop ud, uitat în geantă până a doua zi, prinde miros.</p>
<ul>
  <li><strong>Scoate-l din geantă</strong> imediat ce ajungi acasă și pune-l la spălat sau întinde-l la uscat.</li>
  <li><strong>Ține-l separat</strong> de hainele curate, într-un buzunar al genții sau într-o pungă.</li>
  <li><strong>Împăturește-l</strong> în trei pe lungime și apoi rulează-l: așa ocupă cel mai puțin loc. Pagina prosopului nostru notează că se împăturește compact și încape ușor în geanta de sală, alături de shaker.</li>
</ul>
<p>În aceeași geantă mai intră, de obicei, un shaker și, la antrenamentele grele, o centură; pe amândouă le găsești în colecția <a href="/collections/accesorii-sala">Accesorii de sală</a>, alături de <a href="/products/centura-hardcore">centura din piele Hardcore</a>. Dacă ești la început, vezi și <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">ce îți trebuie de fapt la început</a> și <a href="/blogs/news/magazin-online-suplimente-cum-alegi-unul-de-incredere">cum verifici un magazin online</a> înainte de prima comandă.</p>

${productBox(P, 'Prosop din 100% bumbac, 50 x 100 cm: pentru față și gât, dar și ca suport pe bancă sau pe saltea. Se împăturește compact și încape în geanta de sală.', 'Vezi prosopul de sală')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Prosop pentru sală: ce mărime alegi?</h3>
<p>În jur de 50 x 100 cm. Este destul cât să acopere spătarul unei bănci sau o porțiune de saltea și să ștergi fața, gâtul și brațele, dar încape ușor în geantă. Prosopul nostru de sală are exact 50 x 100 cm.</p>
<h3>Prosop sală: bumbac sau microfibră?</h3>
<p>Bumbacul este moale și absorbant; microfibra este de obicei mai subțire și mai ușoară. Dacă îl pui și pe bancă și vrei să fie plăcut pe piele, alege bumbac; prosopul nostru este din 100% bumbac. Dacă te interesează mai ales locul din geantă, alege microfibră.</p>
<h3>Este obligatoriu prosopul la sală?</h3>
<p>Depinde de regulamentul sălii; multe săli îl cer. Chiar și unde nu este cerut, este o regulă de bun-simț să pui un prosop între tine și bancă sau aparat.</p>
<h3>Cât de des speli prosopul de sală?</h3>
<p>După fiecare antrenament, după instrucțiunile de pe eticheta de îngrijire. Nu îl lăsa ud în geantă: scoate-l imediat ce ajungi acasă.</p>
<h3>Pot folosi un prosop de baie la sală?</h3>
<p>Poți, dar un prosop mare ocupă mult loc în geantă și atârnă pe lângă aparat. Păstrează-l pe cel mare pentru duș și folosește la aparate unul de aproximativ 50 x 100 cm.</p>`;

const SOURCES = `<h2 id="surse">Surse</h2>
<p>Articolul este despre un accesoriu, nu despre suplimente. Datele despre prosop sunt de pe pagina produsului, citită pe 10 decembrie 2026; comparația dintre bumbac și microfibră este generală și nu se referă la un produs anume.</p>
<ol style="padding-left: 20px; color: #334155;">
  <li style="margin-bottom: 8px;">Pagina produsului <a href="/products/prosop-negru">Prosop de sală negru, 50 x 100 cm</a>: material, dimensiuni și utilizare.</li>
  <li style="margin-bottom: 8px;">${src('Mukherjee N și colab. Diversity of bacterial communities of fitness center surfaces in a U.S. metropolitan area. Int J Environ Res Public Health. 2014;11(12):12544-61.', '25479039', '10.3390/ijerph111212544')}</li>
  <li style="margin-bottom: 8px;">${src('Baker LB. Sweating Rate and Sweat Sodium Concentration in Athletes: A Review of Methodology and Intra/Interindividual Variability. Sports Med. 2017;47(Suppl 1):111-128.', '28332116', '10.1007/s40279-017-0691-5')}</li>
  <li style="margin-bottom: 8px;">${src('Lott MJ, Galloway SD. Fluid balance and sodium losses during indoor tennis match play. Int J Sport Nutr Exerc Metab. 2011;21(6):492-500.', '22089307', '10.1123/ijsnem.21.6.492')}</li>
</ol>`;

const RELATED = related([
  { handle: 'suplimente-pentru-sala-ce-iti-trebuie-la-inceput', title: 'Suplimente pentru sală: ce îți trebuie de fapt la început', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-4.jpg?v=1795896000', summary: 'Proteina din zer și creatina; restul depinde de alimentație.' },
  { handle: 'magazin-online-suplimente-cum-alegi-unul-de-incredere', title: 'Magazin online de suplimente: cum alegi unul de încredere', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-cuplu-prime-whey-1.jpg?v=1796648356', summary: 'Lista de verificat înainte de comandă: firmă, etichetă, retur, plată și livrare.' },
]);

const META = {
  handle: 'prosop-de-sala-ce-marime-si-material',
  title: 'Prosop pentru sală: ce mărime și ce material alegi',
  seoTitle: 'Prosop de sală: ce mărime și ce material alegi',
  seoDesc: 'Prosop pentru sală: de ce 50 x 100 cm este mărimea practică, bumbac sau microfibră, câte prosoape îți trebuie, la ce îl folosești și cât de des îl speli.',
  summary: 'Un prosop de sală potrivit are în jur de 50 x 100 cm: acoperă spătarul unei bănci și încape în geantă. Bumbacul este moale și absorbant, iar microfibra este de obicei mai subțire și mai ușoară. Îl speli după fiecare antrenament.',
  keyword: 'prosop pentru sală',
  tags: ['Accesorii de sală', 'hub:accesorii-sala', 'intent:cum-alegi:prosop-de-sala-marime-material'],
  imageAlt: '',
  intrebariRadar: ['prosop pentru sală', 'prosop sală'],
};

write(dir, META, [SHORT, BODY, SOURCES, AUTHOR, RELATED], ['cel mai bun', ' lei', 'antibacterian', 'infecți', 'te protejează', 'gymbeam', 'myprotein', 'emag', 'decathlon', 'nike', 'adidas', 'zile lucrătoare'], ['garantat', 'cel mai bun', 'antibacterian']);
