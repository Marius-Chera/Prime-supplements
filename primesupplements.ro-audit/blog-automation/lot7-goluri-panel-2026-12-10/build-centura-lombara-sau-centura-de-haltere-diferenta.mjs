// Lotul 7 (10.12.2026), extindere, nr. 53: articol NOU „Centură lombară sau centură de haltere: diferența”.
// Căutări (Google România): „centură lombară culturism”, „centură haltere”, „centură sală femei” – puse ca întrebări <h3> în FAQ.
// Unghi îngust: DIFERENȚA dintre tipurile de centuri (lombară elastică, de culturism, de haltere/powerlifting, textilă) și alegerea mărimii.
//   Ghidul de folosire („când și cum”) este articolul nr. 12, centura-de-culturism-cand-si-cum-se-foloseste (scris în paralel, 404 până la
//   publicare) – legat, nu repetat.
// Dubluri verificate (Admin API, citire, 10.12.2026): handle liber (404); niciun articol cu „centur*” în titlu.
// NU promitem prevenirea accidentărilor. Studiile sunt redate cu ce au măsurat (presiune intraabdominală, viteza repetărilor), nu cu
//   efecte asupra sănătății. Articol despre un accesoriu: fără DISCLAIMER-ul de suplimente; are propriul rând despre medic.
// Fără mărci străine, fără prețuri. Fără cifre din memorie: nicio lățime sau grosime în cm/mm pentru tipurile de centuri (nu sunt pe
//   pagina produsului și nu au sursă verificată).
// Regula mărcii: titlul real al produsului conține „Prime” singur („Centură de culturism Prime „Hardcore” – piele albă”); în articol e
//   scris „centura Hardcore”, cu „(Prime Supplements)” în caseta produsului.
// Fapte de produs (Admin API + pagina publică, 10.12.2026): centura-hardcore, ACTIVE, stoc total 10 (S: 10, M: 0 – indisponibilă azi).
//   Material: piele; culoare: alb, cu broderie roșie „Hardcore” și logo; închidere: reglabilă; mărimi: S, M; utilizare: exerciții cu
//   greutăți mari (genuflexiuni, îndreptări). Pagina: „se strânge în jurul taliei și oferă sprijin zonei lombare în timpul ridicărilor”;
//   „Centura se strânge înainte de serie și se poate desface între serii. Nu înlocuiește tehnica corectă de execuție și creșterea
//   treptată a greutăților.”; mărimea: „măsurați circumferința taliei în zona în care veți purta centura și comparați-o cu informațiile
//   de pe eticheta produsului sau cereți detalii echipei”. Pagina NU dă lățimea, grosimea sau circumferințele în cm pentru S și M.
//   Din fotografia produsului (singura): centura este mai lată în zona din spate, unde este broderia. Colecție: accesorii-sala.
//   prosop-negru: ACTIVE, stoc 57; 100% bumbac, 50 x 100 cm.
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit):
//   2709981 (Harman 1989: 9 persoane, îndreptări la 90% din maxim; presiunea intraabdominală a fost mai mare și a crescut mai devreme cu centura),
//   2304406 (Lander 1990: 6 persoane, genuflexiuni la 70–90% 1RM, fără centură / centură ușoară / centură grea; presiune mai mare cu
//     centură; puține diferențe între cele două tipuri de centură),
//   2141312 (McGill 1990: 6 persoane, ridicări de 72,7–90,9 kg; presiune 99 mmHg fără centură, 120 mmHg cu centură; și respirația ținută
//     a crescut presiunea; autorii: greu de justificat prescrierea centurilor abdominale muncitorilor),
//   11710410 (Zink 2001: 14 bărbați, genuflexiuni la 90% 1RM; repetări mai rapide cu centură, fără diferențe de activitate musculară),
//   12930176 (Finnie 2003: 352 de membri ai unui club; 27% purtau centură; 90% dintre ei, ca să evite accidentările; mulți o purtau în
//     situații nepotrivite: greutăți mici sau exerciții care nu solicită trunchiul),
//   11105177 (Wassell 2000, JAMA: 13.873 de angajați care manipulau marfă, 9.377 intervievați; centurile de spate purtate la muncă nu
//     s-au asociat cu mai puține cereri de despăgubire pentru spate sau cu mai puține dureri lombare).
// Fără DOI pe PubMed la: 2709981, 2304406, 11710410 – citate doar cu linkul PubMed. La 12930176, DOI-ul conține „<” și „>” (ar strica HTML-ul), deci tot doar PubMed.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'centura-hardcore', title: 'Centură de culturism „Hardcore” – piele albă (Prime Supplements)', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_CENTURA_front_9231c9eb-4fcf-4eb1-81c5-523fed3b5e78.jpg?v=1794828908' };
const srcNoDoi = (cit, pmid) => `${cit} <a href="https://pubmed.ncbi.nlm.nih.gov/${pmid}/" rel="noopener">PubMed ${pmid}</a>`;

const SHORT = shortBox([
  'Centura lombară elastică este un suport moale, purtat la recomandarea medicului; nu este gândită pentru seriile grele de la sală.',
  'Centura de culturism sau de haltere este rigidă, din piele ori material textil gros, și se strânge doar la seriile grele de genuflexiuni și îndreptări.',
  `În studii mici, centura rigidă a crescut presiunea din abdomen în timpul ridicării (${pubmed('2709981', 'Harman și colab., 1989')}). Asta nu dovedește că te ferește de accidentări.`,
  'Nu există centură „de femei”: alegi după circumferința taliei și după cât de lată o suporți între coaste și șold.',
]);

const BODY = `<p><strong>Centura lombară elastică este un suport moale, din material textil sau neopren, purtat de obicei la recomandarea medicului. Centura de haltere sau de culturism este rigidă, din piele ori material textil gros, și se strânge doar la seriile grele de genuflexiuni și îndreptări. La sală, prin „centură lombară” se înțelege aproape mereu a doua. Nu se înlocuiesc una pe alta.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde și accesorii de sală. Datele despre centura noastră (material, închidere, mărimi) sunt de pe pagina produsului, citită pe 10 decembrie 2026; aceleași întrebări le poți pune la orice centură.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#diferenta">Centură lombară sau centură de haltere: diferența</a></li>
  <li><a href="#ce-face">Ce face, de fapt, o centură rigidă</a></li>
  <li><a href="#lombara">Centura lombară elastică: când e treaba medicului</a></li>
  <li><a href="#tipuri">Culturism, haltere, powerlifting: aceeași idee, forme diferite</a></li>
  <li><a href="#femei">Centură de sală pentru femei</a></li>
  <li><a href="#cum-alegi">Cum alegi: material, închidere, mărime</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="diferenta">Centură lombară sau centură de haltere: diferența</h2>
<p>Diferența este de rigiditate și de scop: centura lombară elastică susține ușor și se poartă mai mult timp, iar centura de haltere este tare, se strânge ferm și se poartă câteva zeci de secunde, cât ține seria grea.</p>
${table(['', 'Centură lombară elastică', 'Centură de culturism / haltere'], [
  ['Material', 'textil elastic sau neopren, uneori cu inserții', 'piele sau material textil gros'],
  ['Rigiditate', 'moale, se mulează pe corp', 'rigidă, nu se întinde'],
  ['Cine o recomandă', 'medicul sau kinetoterapeutul', 'o alegi tu, pentru antrenament'],
  ['Când se poartă', 'după indicația primită', 'doar la seriile grele, strânsă înainte de serie'],
  ['La ce exerciții', 'nu este gândită pentru ridicări grele', 'genuflexiuni, îndreptări și alte ridicări grele'],
])}
<p>Încurcătura vine din vorbire: și centura de sală se poartă pe zona lombară, așa că mulți îi spun „centură lombară de culturism”. Când cauți una pentru sală, cauți de fapt o centură rigidă.</p>

${productBox(P, 'Centură din piele albă, cu textul „Hardcore” brodat cu roșu. Închidere reglabilă, pentru ajustarea pe talie. Pentru exercițiile cu greutăți mari, precum genuflexiunile sau îndreptările.', 'Vezi centura')}

<h2 id="ce-face">Ce face, de fapt, o centură rigidă</h2>
<p>O centură rigidă îți dă un perete în care abdomenul are în ce împinge: în măsurătorile de laborator de mai jos, presiunea din abdomen a fost mai mare cu centură decât fără. Este un efect mecanic măsurat, nu o promisiune că nu te accidentezi.</p>
<ul>
  <li>La îndreptări cu 90% din maxim, nouă persoane au avut presiunea intraabdominală mai mare și crescută mai devreme atunci când purtau centură (${pubmed('2709981', 'Harman și colab., 1989')}).</li>
  <li>La genuflexiuni cu 70, 80 și 90% din maxim, pe șase persoane, presiunea a fost mai mare cu centură, iar între o centură ușoară și una grea au apărut puține diferențe (${pubmed('2304406', 'Lander și colab., 1990')}).</li>
  <li>Alt studiu, tot pe șase persoane, a măsurat 99 mmHg fără centură și 120 mmHg cu centură. A găsit însă că și respirația ținută crește presiunea, cu sau fără centură (${pubmed('2141312', 'McGill și colab., 1990')}).</li>
  <li>La 14 bărbați, genuflexiunile cu 90% din maxim au fost executate mai repede cu centură, fără diferențe în activitatea mușchilor măsurați (${pubmed('11710410', 'Zink și colab., 2001')}).</li>
</ul>
<p>Limitele sunt mari: între șase și paisprezece participanți, câteva repetări, în laborator. Niciuna dintre aceste lucrări nu a urmărit accidentări. De aceea pagina centurii noastre spune doar că oferă sprijin zonei lombare în timpul ridicărilor și că nu înlocuiește tehnica corectă de execuție și creșterea treptată a greutăților.</p>

<h2 id="lombara">Centura lombară elastică: când e treaba medicului</h2>
<p>Centura lombară elastică ține de recomandarea medicului sau a kinetoterapeutului, nu de geanta de sală. Dacă te doare spatele, primul pas este consultul, nu o centură, oricare ar fi ea.</p>
<p>Nici la muncă centurile de spate nu au dat rezultatul sperat. Cel mai mare studiu de acest fel a urmărit angajați care manipulau marfă în 160 de magazine, cu peste 9.000 de interviuri: purtarea frecventă a centurii nu s-a asociat nici cu mai puține cereri de despăgubire pentru spate, nici cu mai puține dureri lombare (${pubmed('11105177', 'Wassell și colab., 2000')}). Acela a fost un studiu despre munca de zi cu zi, nu despre sală, dar concluzia merită ținută minte: centura nu este o asigurare.</p>

<h2 id="tipuri">Culturism, haltere, powerlifting: aceeași idee, forme diferite</h2>
<p>Centura de culturism, cea de haltere și cea de powerlifting sunt toate centuri rigide; diferă forma și închiderea, nu principiul.</p>
<ul>
  <li><strong>Centura de culturism.</strong> De obicei din piele, mai lată la spate și mai îngustă în față, ca să nu te incomodeze când te apleci. Așa arată și centura noastră în fotografia de pe pagina produsului.</li>
  <li><strong>Centura de powerlifting.</strong> Are aceeași lățime de jur împrejur și este, în general, mai groasă și mai tare.</li>
  <li><strong>Centura de haltere.</strong> Numele vine de la haltere, sportul olimpic; în vorbirea de sală, „centură de haltere” înseamnă pur și simplu o centură rigidă pentru bară.</li>
  <li><strong>Centura textilă cu arici.</strong> Mai ușoară și mai moale decât pielea; se strânge repede, dar ține mai puțin ferm.</li>
</ul>
<p>Când și cum o strângi, la ce serii și cum respiri sunt explicate în ghidul <a href="/blogs/news/centura-de-culturism-cand-si-cum-se-foloseste">centura de culturism: când și cum se folosește</a>.</p>

<h2 id="femei">Centură de sală pentru femei</h2>
<p>Nu există o centură diferită pentru femei: contează circumferința taliei și cât loc ai între coaste și șold. O centură prea lată pentru trunchiul tău apasă în coaste sau în osul șoldului când cobori în genuflexiune.</p>
<ul>
  <li><strong>Măsoară talia</strong> acolo unde vei purta centura, peste tricou, nu după mărimea de la pantaloni.</li>
  <li><strong>Probeaz-o în poziția de lucru:</strong> coboară într-o genuflexiune fără greutate și vezi dacă te apasă.</li>
  <li><strong>Dacă ești între două mărimi,</strong> întreabă înainte de comandă ce interval de talie acoperă fiecare.</li>
</ul>
<p><a href="/products/centura-hardcore">Centura Hardcore</a> vine în mărimile S și M. Pagina produsului recomandă să măsori circumferința taliei și să o compari cu informațiile de pe eticheta produsului sau să ceri detalii echipei înainte de comandă. Disponibilitatea pe mărimi o vezi pe pagină.</p>

<h2 id="cum-alegi">Cum alegi: material, închidere, mărime</h2>
<p>O centură de sală se alege după trei lucruri scrise pe pagina produsului: materialul, tipul de închidere și mărimea. Restul ține de gust.</p>
<ol>
  <li><strong>Materialul.</strong> Pielea este rigidă și își păstrează forma; textilul este mai ușor. Centura noastră este din piele.</li>
  <li><strong>Închiderea.</strong> Trebuie să poți strânge centura înainte de serie și să o desfaci între serii. La centura noastră, închiderea este reglabilă.</li>
  <li><strong>Mărimea.</strong> După circumferința taliei, măsurată în zona în care o porți.</li>
</ol>
<p>Mai contează când o folosești. Într-un sondaj pe 352 de membri ai unui club de fitness, 27% purtau centură, iar 90% dintre ei o purtau ca să evite accidentările. Mulți o foloseau în situații nepotrivite: la greutăți mici sau la exerciții care nu solicită trunchiul (${pubmed('12930176', 'Finnie și colab., 2003')}). O centură bună, purtată tot antrenamentul, nu face nimic în plus.</p>
<p>Celelalte accesorii, inclusiv <a href="/products/prosop-negru">prosopul de sală din bumbac, de 50 x 100 cm</a>, sunt în colecția <a href="/collections/accesorii-sala">Accesorii de sală</a>. Dacă ești la început, vezi și <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">ce îți trebuie de fapt la început</a> și <a href="/blogs/news/magazin-online-suplimente-cum-alegi-unul-de-incredere">cum verifici un magazin online</a> înainte de prima comandă.</p>

${productBox(P, 'Material: piele. Culoare: alb, cu broderie roșie. Închidere reglabilă. Mărimi: S și M. Se strânge înainte de serie și se poate desface între serii.', 'Vezi mărimile disponibile')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Centură lombară culturism: este același lucru cu centura de haltere?</h3>
<p>În vorbirea de sală, da: ambele denumiri descriu centura rigidă pe care o strângi la seriile grele. Centura lombară elastică, moale, recomandată de medic, este alt produs și nu o înlocuiește.</p>
<h3>Centură haltere: când se folosește?</h3>
<p>La seriile grele ale exercițiilor cu bara, precum genuflexiunile și îndreptările. Se strânge înainte de serie și se desface între serii. Nu înlocuiește tehnica corectă și creșterea treptată a greutăților.</p>
<h3>Centură sală femei: ce mărime alegi?</h3>
<p>Mărimea se alege după circumferința taliei, măsurată în zona în care porți centura, nu după sex. Verifică și lățimea: dacă te apasă în coaste sau în șold când cobori, este prea lată pentru tine. Centura noastră vine în S și M.</p>
<h3>Te ferește centura de accidentări?</h3>
<p>Nu putem promite asta. Studiile mici de laborator (${pubmed('2141312', 'McGill și colab., 1990')}) au măsurat o presiune mai mare în abdomen cu centură, nu mai puține accidentări. Tehnica, greutatea potrivită și progresul treptat rămân pe primul loc.</p>
<h3>Pot purta centura tot antrenamentul?</h3>
<p>Nu are rost. Centura este pentru seriile grele ale câtorva exerciții; la greutăți mici sau la exerciții care nu solicită trunchiul nu adaugă nimic. Între serii o desfaci.</p>

<p><em>Articolul are caracter general și nu înlocuiește sfatul medicului sau al unui antrenor. Dacă ai dureri de spate sau o afecțiune a coloanei, mergi la medic înainte să ridici greutăți mari, cu sau fără centură.</em></p>`;

const SOURCES = sources([
  srcNoDoi('Harman EA și colab. Effects of a belt on intra-abdominal pressure during weight lifting. Med Sci Sports Exerc. 1989;21(2):186-90.', '2709981'),
  srcNoDoi('Lander JE și colab. The effectiveness of weight-belts during the squat exercise. Med Sci Sports Exerc. 1990;22(1):117-26.', '2304406'),
  src('McGill SM și colab. The effect of an abdominal belt on trunk muscle activity and intra-abdominal pressure during squat lifts. Ergonomics. 1990;33(2):147-60.', '2141312', '10.1080/00140139008927106'),
  srcNoDoi('Zink AJ și colab. The effects of a weight belt on trunk and leg muscle activity and joint kinematics during the squat exercise. J Strength Cond Res. 2001;15(2):235-40.', '11710410'),
  srcNoDoi('Finnie SB și colab. Weight lifting belt use patterns among a population of health club members. J Strength Cond Res. 2003;17(3):498-502.', '12930176'),
  src('Wassell JT și colab. A prospective study of back belts for prevention of back pain and injury. JAMA. 2000;284(21):2727-32.', '11105177', '10.1001/jama.284.21.2727'),
  'Pagina produsului <a href="/products/centura-hardcore">Centură de culturism „Hardcore”</a>, citită pe 10 decembrie 2026: material, închidere, mărimi și mod de folosire.',
]);

const RELATED = related([
  { handle: 'suplimente-pentru-sala-ce-iti-trebuie-la-inceput', title: 'Suplimente pentru sală: ce îți trebuie de fapt la început', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-4.jpg?v=1795896000', summary: 'Proteina din zer și creatina; restul depinde de alimentație.' },
  { handle: 'magazin-online-suplimente-cum-alegi-unul-de-incredere', title: 'Magazin online de suplimente: cum alegi unul de încredere', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-cuplu-prime-whey-1.jpg?v=1796648356', summary: 'Lista de verificat înainte de comandă: firmă, etichetă, retur, plată și livrare.' },
]);

const META = {
  handle: 'centura-lombara-sau-centura-de-haltere-diferenta',
  title: 'Centură lombară sau centură de haltere: care e diferența',
  seoTitle: 'Centură lombară sau centură de haltere: diferența',
  seoDesc: 'Centură lombară elastică sau centură de haltere, din piele: ce face fiecare, ce arată studiile, cum alegi mărimea și ce contează la o centură pentru femei.',
  summary: 'Centura lombară elastică este un suport moale, purtat de obicei la recomandarea medicului. Centura de haltere sau de culturism este rigidă și se strânge doar la seriile grele de genuflexiuni și îndreptări. La sală, prin „centură lombară” se înțelege aproape mereu a doua.',
  keyword: 'centură lombară culturism',
  tags: ['Accesorii de sală', 'hub:accesorii-sala', 'intent:comparatie:centura-lombara-vs-centura-de-haltere'],
  imageAlt: '',
  intrebariRadar: ['centură lombară culturism', 'centură haltere', 'centură sală femei'],
};

write(dir, META, [SHORT, BODY, SOURCES, AUTHOR, RELATED], ['cel mai bun', ' lei', 'previne accident', 'te protejează', 'protejează coloana', 'protejează spatele', 'gymbeam', 'myprotein', 'emag', 'decathlon', 'rogue', 'sbd', 'harbinger', 'nike', 'adidas'], ['garantat', 'cel mai bun', 'previne']);
