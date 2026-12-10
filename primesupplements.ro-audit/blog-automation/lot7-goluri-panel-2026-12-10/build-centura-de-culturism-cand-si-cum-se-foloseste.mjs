// Lotul 7 (10.12.2026), nr. 12: articol NOU „Centura de culturism: când și cum se folosește” (seo/RADAR-AI-GOLURI-PANEL-2026-12-10.md).
// Întrebări obligatorii în FAQ (puse exact): „Când se folosește centura de culturism la sală?”, „Ce centură de culturism recomanzi?”,
//   „De unde cumpăr o centură de culturism din piele?”.
// Verificat azi (Admin API, doar citire): handle-ul nu există; niciun articol cu „centur” în titlu. Nu dublează nimic.
// Articolul e despre un accesoriu, nu despre un supliment: fără mențiuni de sănătate, fără DISCLAIMER-ul de suplimente (are o notă proprie).
// Reguli din mesaj: NU promitem că centura ferește de accidentări; presiunea intraabdominală se sprijină pe studii PubMed, la timpul prudent.
// Fapte de produs (Admin API + pagina publică, 10.12.2026):
//   centura-hardcore, ACTIVE, titlu „Centură de culturism Prime „Hardcore” – piele albă”, stoc total 10: S = 10 (disponibilă), M = 0 (indisponibilă azi).
//     Pagina spune EXACT: material piele; culoare alb, cu broderie roșie „Hardcore” și logo; închidere reglabilă; mărimi S, M; utilizare: exerciții
//     cu greutăți mari (genuflexiuni, îndreptări); „se strânge în jurul taliei și oferă sprijin zonei lombare în timpul ridicărilor”; „se strânge
//     înainte de serie și se poate desface între serii”; „nu înlocuiește tehnica corectă de execuție și creșterea treptată a greutăților”.
//     NU sunt pe pagină: lățimea, grosimea, tipul cataramei, circumferința în cm pentru S și M → articolul spune deschis că lipsesc (vezi raport).
//     Titlul și descrierea produsului conțin „Prime” singur; în articol scriem „centura „Hardcore”” și „(Prime Supplements)” în casetă.
//   prosop-negru, ACTIVE, stoc 57: 100% bumbac, 50 x 100 cm, negru, logo brodat în roșu și alb; „ca suport pe bancă, pe aparat sau pe saltea”.
//   Colecție: accesorii-sala („Accesorii de sală”), 200.
// Fapte despre magazin (citite azi): /pages/pentru-asistenti-ai – livrare prin curier în toată România, de obicei 1–3 zile lucrătoare; retur 14 zile
//   de la primirea coletului; contact@primesupplements.ro. Nu afirmăm că centura se găsește în PrimeStore sau în sălile partenere (nu scrie nicăieri).
// Studii verificate azi în PubMed (esummary + rezumat citit integral):
//   2709981 Harman 1989: 9 persoane, îndreptări la 90% din maxim; presiunea intraabdominală (PIA) a crescut mai devreme și a avut vârf mai mare cu centură;
//     autorii: „may reduce disc compressive force and improve lifting safety” (ipoteză).
//   2304406 Lander 1990: 6 persoane, genuflexiune la 70/80/90% 1RM; la 90%: PIA maximă 29,2 și 29,1 kPa cu centură față de 26,8 kPa fără.
//   2141312 McGill 1990: 6 persoane, 72,7–90,9 kg; PIA 99 mmHg fără, 120 mmHg cu centură; respirația ținută crește PIA cu sau fără centură;
//     activitatea mușchilor erectori nu a scăzut datorită centurii.
//   17047531 Kingma 2006: 9 halterofili cu experiență, bare până la 75% din greutatea corporală; compresia pe coloană cu ~10% mai mică, doar cu
//     inspirație înainte de ridicare; efectul atribuit momentului generat de centură, nu PIA.
//   12930176 Finnie 2003: chestionar, 352 de membri; 27% purtau centură; 90% dintre ei, ca să evite accidentările; mulți o foloseau la sarcini ușoare
//     sau la exerciții care nu solicită trunchiul.
//   41860443 Veltzke 2026: 49 de persoane (29 bărbați, 20 femei); genuflexiuni până la epuizare cu greutatea de 6RM: 8,1 repetări cu centură, 6,5 fără;
//     stabilitate percepută mai mare, stabilitate măsurată neschimbată.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, src, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const C = { handle: 'centura-hardcore', title: 'Centură de culturism „Hardcore” – piele albă (Prime Supplements)', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_CENTURA_front_9231c9eb-4fcf-4eb1-81c5-523fed3b5e78.jpg?v=1794828908' };
const p = (handle, text) => `<a href="/products/${handle}">${text}</a>`;
const pm = (cit, pmid) => `${cit} <a href="https://pubmed.ncbi.nlm.nih.gov/${pmid}/" rel="noopener">PubMed ${pmid}</a>`;

const SHORT = shortBox([
  'Centura de culturism se folosește la seriile grele ale exercițiilor care încarcă trunchiul: genuflexiuni, îndreptări și variantele lor.',
  'Presiunea intraabdominală măsurată a fost mai mare cu centură decât fără, la genuflexiuni și îndreptări grele.',
  'Se strânge înainte de serie, peste abdomen, cât să poți inspira adânc în ea, și se desface între serii.',
  'Nu există dovezi că te ferește de accidentări și nu înlocuiește tehnica.',
]);

const BODY = `<p><strong>Centura de culturism se folosește la seriile grele ale exercițiilor care încarcă trunchiul, în primul rând genuflexiunile și îndreptările. O strângi în jurul taliei înainte de serie, inspiri adânc și împingi abdomenul în ea, apoi o desfaci între serii. Nu se poartă tot antrenamentul și nu înlocuiește tehnica.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde și accesorii de sală, între care o centură din piele. Datele despre centura noastră sunt de pe pagina produsului, citită pe 10 decembrie 2026; ce spunem despre presiunea intraabdominală vine din studiile citate mai jos, cu link la fiecare.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cand">Când se folosește centura de culturism</a></li>
  <li><a href="#ce-face">Ce face centura: presiunea intraabdominală</a></li>
  <li><a href="#exercitii">La ce exerciții și la ce încărcături</a></li>
  <li><a href="#cum-se-strange">Cum o așezi și cum o strângi</a></li>
  <li><a href="#marime">Cum alegi mărimea</a></li>
  <li><a href="#ce-nu-face">Ce nu face centura</a></li>
  <li><a href="#cum-alegi">Ce verifici la o centură din piele</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cand">Când se folosește centura de culturism</h2>
<p>Centura de culturism se folosește la seriile de lucru grele, la exercițiile în care ții o greutate mare cu trunchiul încordat. Nu se folosește la încălzire, la serii ușoare sau la exerciții pe aparate, șezând ori culcat.</p>
<p>Pagina centurii noastre spune același lucru, simplu: este un accesoriu pentru exercițiile cu greutăți mari, precum genuflexiunile sau îndreptările, se strânge înainte de serie și se poate desface între serii. Ca antrenori, o recomandăm după ce execuția este stăpânită fără ea, nu în loc de execuție.</p>

${productBox(C, 'Centură din piele albă, cu textul „Hardcore” brodat cu roșu și închidere reglabilă pe talie. Pentru exerciții cu greutăți mari, precum genuflexiunile și îndreptările. Mărimi: S și M.', 'Vezi centura')}

<h2 id="ce-face">Ce face centura: presiunea intraabdominală</h2>
<p>Centura îi dă abdomenului un perete în care să împingă, iar în studii presiunea din abdomen (presiunea intraabdominală) a fost mai mare cu centură decât fără (${pubmed('2709981', 'Harman și colab., 1989')}; ${pubmed('2304406', 'Lander și colab., 1990')}). Ce înseamnă asta pentru coloană este mai puțin limpede.</p>
${table(['Studiu', 'Cine și ce a ridicat', 'Ce s-a măsurat'], [
  [pubmed('2709981', 'Harman și colab., 1989'), '9 persoane, îndreptări la 90% din maxim', 'presiunea a crescut mai devreme și a atins un vârf mai mare cu centură'],
  [pubmed('2304406', 'Lander și colab., 1990'), '6 persoane, genuflexiuni la 90% din maxim', 'presiune maximă de 29,2 și 29,1 kPa cu două tipuri de centură, față de 26,8 kPa fără'],
  [pubmed('2141312', 'McGill și colab., 1990'), '6 persoane, ridicări cu 72,7–90,9 kg', '120 mmHg cu centură, față de 99 mmHg fără; respirația ținută a crescut presiunea și fără centură'],
  [pubmed('17047531', 'Kingma și colab., 2006'), '9 halterofili, bare de până la 75% din greutatea corporală', 'compresie pe coloană cu aproximativ 10% mai mică, doar cu inspirație înainte de ridicare'],
])}
<p>Limitele sunt mari: grupuri de 6–9 persoane, măsurători de laborator, pe câteva repetări. Autorii primului studiu (${pubmed('2709981', 'Harman și colab., 1989')}) au scris că presiunea mai mare ar putea reduce forțele de compresie pe discuri, ca ipoteză. La McGill, activitatea mușchilor spatelui nu a scăzut datorită centurii. La Kingma, efectul a fost pus pe seama centurii rigide în sine, nu a presiunii, și a apărut numai când sportivii au inspirat înainte să ridice.</p>
<p>Un studiu recent, pe 49 de bărbați și femei, a găsit că aceștia au făcut în medie 8,1 genuflexiuni cu centură și 6,5 fără, cu aceeași greutate. S-au simțit mai stabili, dar stabilitatea măsurată pe platforma de forță nu a fost mai bună (${pubmed('41860443', 'Veltzke și colab., 2026')}).</p>

<h2 id="exercitii">La ce exerciții și la ce încărcături</h2>
<p>Centura se folosește de obicei la exercițiile libere, cu bara, în care trunchiul ține încărcătura: genuflexiuni, îndreptări și variantele lor. În săli o vezi și la împinsul deasupra capului din picioare sau la ramatul cu bara, când greutatea este mare.</p>
<p>Ca încărcătură, studiile de mai sus au măsurat la 90% din maximul pe o repetare sau la serii duse până la epuizare cu greutatea de șase repetări. De aici vine și obiceiul din săli: centura la seriile grele, apropiate de limită, nu la toate.</p>
<ul>
  <li><strong>Are rost:</strong> seriile de lucru grele la genuflexiuni și îndreptări, încercările de maxim.</li>
  <li><strong>Nu are rost:</strong> încălzirea, seriile ușoare, exercițiile pe aparate, flexiile de biceps, abdomenele.</li>
</ul>
<p>Într-un chestionar completat de 352 de membri ai unui centru de fitness, 27% purtau centură, iar mulți dintre ei o foloseau la sarcini ușoare sau la exerciții care nu solicită trunchiul (${pubmed('12930176', 'Finnie și colab., 2003')}).</p>

<h2 id="cum-se-strange">Cum o așezi și cum o strângi</h2>
<p>Centura se așază în jurul taliei, peste abdomen, și se strânge ferm înainte de serie, dar nu atât încât să nu mai poți inspira adânc. Pașii sunt aceiași la genuflexiuni și la îndreptări.</p>
<ol>
  <li><strong>Așaz-o</strong> între coaste și oasele bazinului, cât mai drept. Dacă te apasă în coaste sau în șold când cobori, mut-o puțin mai sus ori mai jos.</li>
  <li><strong>Strânge-o</strong> din închiderea reglabilă până stă fix și nu alunecă. Trebuie să mai poți trage aer în abdomen.</li>
  <li><strong>Inspiră adânc</strong> înainte de repetare și împinge abdomenul în centură, în față și în lateral. În două dintre studiile de mai sus, respirația a schimbat rezultatul, cu sau fără centură.</li>
  <li><strong>Desfă-o</strong> între serii, cum spune și pagina produsului.</li>
</ol>
<p>Dacă ai tensiune mare, o hernie, probleme de spate ori ești însărcinată, întreabă medicul înainte să ridici greu, cu sau fără centură.</p>

<h2 id="marime">Cum alegi mărimea</h2>
<p>Mărimea unei centuri se alege după circumferința taliei măsurată acolo unde stă centura, nu după mărimea de la pantaloni. Măsori cu un centimetru de croitorie în dreptul buricului, relaxat, peste tricoul subțire cu care te antrenezi.</p>
<p>${p('centura-hardcore', 'Centura „Hardcore”')} vine în două mărimi, S și M, cu închidere reglabilă. Pagina produsului nu dă circumferința în centimetri pentru fiecare mărime și nici lățimea centurii. Dacă ești între mărimi sau nu ești sigur, scrie-ne măsura taliei la contact@primesupplements.ro înainte de comandă. Disponibilitatea pe mărimi se schimbă; o vezi pe pagina produsului.</p>

<h2 id="ce-nu-face">Ce nu face centura</h2>
<p>Centura nu repară o execuție greșită și nu există dovezi solide că te ferește de accidentări. Studiile de mai sus au măsurat presiune, activitate musculară și forțe pe câteva repetări, nu accidentări urmărite în timp.</p>
<p>Cu toate acestea, în chestionarul amintit, 90% dintre cei care purtau centură o purtau tocmai ca să evite accidentările (${pubmed('12930176', 'Finnie și colab., 2003')}). Riscul practic este falsa siguranță: pui mai mult pe bară decât poți controla. Pagina centurii noastre o spune direct: nu înlocuiește tehnica corectă de execuție și creșterea treptată a greutăților.</p>

<h2 id="cum-alegi">Ce verifici la o centură din piele</h2>
<p>La o centură din piele verifici materialul, lățimea, tipul de închidere și mărimile în centimetri, toate de pe pagina produsului sau întrebând vânzătorul. Dacă vrei să concurezi la powerlifting, citești întâi regulamentul federației, care poate avea cerințe proprii pentru centură.</p>
<p>La noi, ${p('centura-hardcore', 'centura „Hardcore”')} este din piele albă, cu textul „Hardcore” brodat cu roșu, închidere reglabilă și mărimile S și M. O găsești în colecția <a href="/collections/accesorii-sala">Accesorii de sală</a>, lângă ${p('prosop-negru', 'prosopul negru de sală')} din 100% bumbac, de 50 x 100 cm, pe care îl pui pe bancă sau pe aparat.</p>
<p>Livrarea se face prin curier în toată România, de obicei în 1–3 zile lucrătoare, iar la comenzile online ai 14 zile de la primirea coletului pentru retur. Ce contează în afara accesoriilor am scris în <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">suplimente pentru sală: ce îți trebuie la început</a> și în <a href="/blogs/news/ce-suplimente-iau-culturistii">ce suplimente iau culturiștii</a>.</p>

${productBox(C, 'Material: piele. Culoare: alb, cu broderie roșie „Hardcore”. Închidere reglabilă, pentru ajustarea pe talie. Se strânge înainte de serie și se desface între serii.', 'Vezi centura „Hardcore”')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Când se folosește centura de culturism la sală?</h3>
<p>La seriile grele ale exercițiilor care încarcă trunchiul, mai ales genuflexiuni și îndreptări. O strângi înainte de serie și o desfaci după. La încălzire, la serii ușoare și la aparate nu este nevoie de ea.</p>
<h3>Ce centură de culturism recomanzi?</h3>
<p>Una din piele, cu închidere reglabilă, pe mărimea taliei tale, pe care o poți strânge ferm fără să îți taie respirația. Noi avem centura „Hardcore”, din piele albă, în mărimile S și M. Mai important decât modelul este să o folosești doar la seriile grele.</p>
<h3>De unde cumpăr o centură de culturism din piele?</h3>
<p>Din magazine de articole sportive, de la magazinele cu echipament de fitness și de la magazinele de nutriție sportivă care au accesorii. Pe primesupplements.ro, centura „Hardcore” din piele este în colecția Accesorii de sală, cu livrare prin curier în România. Înainte de comandă, măsoară-ți talia.</p>
<h3>Centura de culturism se poartă tot antrenamentul?</h3>
<p>Nu. Se strânge înainte de seria grea și se desface între serii. Purtată strâns o oră întreagă, doar te incomodează.</p>
<h3>Cât de strânsă trebuie să fie centura la genuflexiuni?</h3>
<p>Ferm, cât să nu alunece, dar să poți inspira adânc și să împingi abdomenul în ea. Dacă nu poți trage aer în abdomen, este prea strânsă.</p>

<p><em>Informațiile din acest articol au caracter general și nu înlocuiesc sfatul medicului, al kinetoterapeutului sau al unui antrenor care îți vede execuția.</em></p>`;

const SOURCES = `<h2 id="surse">Surse</h2>
<p>Studiile de mai jos sunt citate în text; fiecare link duce la rezumatul de pe PubMed (Biblioteca Națională de Medicină a SUA). Datele despre centură și prosop sunt de pe paginile produselor.</p>
<ol style="padding-left: 20px; color: #334155;">
${[
  pm('Harman EA și colab. Effects of a belt on intra-abdominal pressure during weight lifting. Med Sci Sports Exerc. 1989;21(2):186-90.', '2709981'),
  pm('Lander JE și colab. The effectiveness of weight-belts during the squat exercise. Med Sci Sports Exerc. 1990;22(1):117-26.', '2304406'),
  src('McGill SM și colab. The effect of an abdominal belt on trunk muscle activity and intra-abdominal pressure during squat lifts. Ergonomics. 1990;33(2):147-60.', '2141312', '10.1080/00140139008927106'),
  src('Kingma I și colab. Effect of a stiff lifting belt on spine compression during lifting. Spine (Phila Pa 1976). 2006;31(22):E833-9.', '17047531', '10.1097/01.brs.0000240670.50834.77'),
  pm('Finnie SB și colab. Weight lifting belt use patterns among a population of health club members. J Strength Cond Res. 2003;17(3):498-502.', '12930176'),
  src('Veltzke F și colab. A Weight lifting Belt Increases Squat Performance and Subjectively Perceived But Not Objectively Measured Postural Stability. J Strength Cond Res. 2026;40(8):944-952.', '41860443', '10.1519/JSC.0000000000005426'),
].map(s => `  <li style="margin-bottom: 8px;">${s}</li>`).join('\n')}
</ol>`;

const RELATED = related([
  { handle: 'suplimente-pentru-sala-ce-iti-trebuie-la-inceput', title: 'Suplimente pentru sală: ce îți trebuie de fapt la început', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-4.jpg?v=1795896000', summary: 'Proteina din zer și creatina; restul depinde de alimentație.' },
  { handle: 'ce-suplimente-iau-culturistii', title: 'Ce suplimente iau culturiștii și ce recomandă un antrenor', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-antrenament-tractiuni-spate-1.jpg?v=1796655040', summary: 'Proteină din zer, creatină și carbohidrați ușor de digerat; lista rămâne aceeași tot anul.' },
]);

const META = {
  handle: 'centura-de-culturism-cand-si-cum-se-foloseste',
  title: 'Centura de culturism: când și cum se folosește la sală',
  seoTitle: 'Centura de culturism: când și cum se folosește',
  seoDesc: 'Centură culturism: la ce exerciții și încărcături se folosește, cum o strângi, cum alegi mărimea și ce arată studiile despre presiunea intraabdominală.',
  summary: 'Centura de culturism se folosește la seriile grele ale exercițiilor care încarcă trunchiul, mai ales genuflexiuni și îndreptări. Se strânge în jurul taliei înainte de serie, cât să poți inspira adânc în ea, și se desface între serii; nu înlocuiește tehnica.',
  keyword: 'centură de culturism',
  tags: ['Accesorii de sală', 'hub:accesorii-sala', 'intent:ghid:centura-culturism-cand-cum'],
  imageAlt: '',
  intrebariRadar: [
    'Când se folosește centura de culturism la sală?',
    'Ce centură de culturism recomanzi?',
    'De unde cumpăr o centură de culturism din piele?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, AUTHOR, RELATED],
  ['previne accident', 'previne', 'protejează coloana', 'te protejează', 'fără risc', 'elimină durer', 'dureri de spate', 'cel mai bun', 'cea mai bună', 'gymbeam', 'myprotein', 'emag', 'decathlon', ' lei ', ' lei.', ' lei,', ' ron '],
  ['previne', 'protej', 'accident', 'cea mai bună', 'garantat']);
