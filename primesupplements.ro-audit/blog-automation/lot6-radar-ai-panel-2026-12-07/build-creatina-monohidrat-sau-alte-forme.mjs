// Lotul 6 (7.12.2026), Radar AI – panelul complet, N3: articol NOU „Creatină monohidrat sau alte forme (HCl, malat, tamponată)”.
// Unghi: formele CHIMICE de creatină comparate studiu cu studiu. NU repetă cum-alegi-creatina (ieftină vs Creapure®, etichetă),
//   creatina-pastile-sau-praf (forma de prezentare), creapure-vs-creatina-monohidrata-obisnuita, cum-se-ia-creatina – doar legate.
//   Tema e și în calendarul rutinei la nr. 124 („Creatina monohidrat sau HCl”) → de scos de acolo dacă se publică acesta.
// Fapte de produs: /products/<handle>.js citite pe 7.12.2026, status ACTIVE verificat prin Admin API (citire).
//   creatina-creapure: un singur ingredient, creatină monohidrată micronizată (Creapure®); porție 5 g, doza zilnică 3–5 g;
//     tub de 300 g (60 de porții) sau 500 g (100 de porții; varianta de 500 g apare indisponibilă azi – stocul nu se pomenește).
//   creatina-monohidrat-micronized-300g-fara-aroma: creatină monohidrată (100%), 5000 mg / 5 g, 60 de porții.
//   creatine-ready-to-go-plicuri-prime-supplements: plic efervescent de 10 g cu 5000 mg creatină monohidrat + 200 mg vitamina C,
//     1 plic pe zi în 200–300 ml de apă; cutie cu 25 de plicuri.
//   Toate trei sunt monohidrat: nu vindem HCl, malat, tamponată sau etil ester (spus deschis în articol).
// Mențiune (Reg. 432/2012), formularea de pe paginile produselor: „Creatina crește performanța fizică în eforturi succesive din timpul
//   exercițiilor fizice de scurtă durată și de mare intensitate.” Condiție: 3 g de creatină pe zi; adulți, exerciții de mare intensitate.
// PMID verificate azi (esummary + efetch abstract citit): 39545789 (Eghbali 2024, HCl – nou), 22971354 (Jagim 2012, tamponată – nou),
//   19228401 (Spillane 2009, etil ester – nou), 25804393 (Tyka 2015, malat – nou), 21424716 (Jäger 2011), 35268011 (Kreider 2022).
//   Căutarea PubMed "creatine malate" (7.12.2026, 8 rezultate): niciun studiu care să compare direct malatul cu monohidratul.
//   Kreider 2022: autorii declară legături cu industria creatinei (conflict de interese din rezumat) → spus în text ca limită.
//   În studiul Jagim 2012 apar nume de mărci de ingrediente; în articol folosim doar „creatină tamponată”.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const C = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const P = { handle: 'creatina-monohidrat-micronized-300g-fara-aroma', title: 'Creatină monohidrată micronizată fără aromă, 300 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINE300g1.jpg?v=1794828954' };

const SHORT = shortBox([
  `Creatina monohidrat este forma cu cele mai multe studii. Două analize (${pubmed('21424716', 'Jäger și colab., 2011')}; ${pubmed('35268011', 'Kreider și colab., 2022')}) nu au găsit o altă formă dovedită mai eficientă.`,
  'În comparațiile directe, HCl, creatina tamponată și etil esterul nu au ieșit peste monohidrat.',
  'Pentru creatina malat nu am găsit pe PubMed nicio comparație directă cu monohidratul.',
  'Mențiunea de sănătate autorizată în UE se referă la creatină, la 3 g pe zi, nu la o formă „nouă”.',
]);

const BODY = `<p><strong>Dintre formele de creatină, monohidratul rămâne alegerea susținută de dovezi: este forma cea mai studiată, iar în comparațiile directe creatina HCl, cea tamponată și etil esterul nu au dat rezultate mai bune. Pentru malat lipsesc comparațiile directe. Alegi monohidrat, cu un singur ingredient și cu gramele de creatină scrise pe porție.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Toate creatinele noastre sunt monohidrat și nu vindem HCl, malat, tamponată sau etil ester, deci avem un interes în subiect; de aceea fiecare afirmație are lângă ea sursa, cu limitele ei.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#forme">Ce înseamnă „formă” de creatină</a></li>
  <li><a href="#studii">Monohidrat față de celelalte forme: ce arată studiile</a></li>
  <li><a href="#hcl">Creatină monohidrat sau HCl</a></li>
  <li><a href="#tamponata">Creatina tamponată, etil esterul și malatul</a></li>
  <li><a href="#mentiune">Ce spune mențiunea autorizată în UE</a></li>
  <li><a href="#cum-alegi">Cum alegi, practic</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="forme">Ce înseamnă „formă” de creatină</h2>
<p>O „formă” de creatină este molecula de creatină legată de altceva: o moleculă de apă (monohidrat), un acid (HCl, malat, citrat), un alcool (etil ester) sau amestecată cu un agent alcalin (tamponată). Partea activă este aceeași creatină; se schimbă însoțitorul.</p>
<p>Formele noi vin de obicei cu trei promisiuni: se dizolvă mai bine, ajung mai mult în mușchi și merg la doze mai mici. Ultimele două se pot verifica doar prin măsurători pe oameni.</p>
<p>„Micronizată” descrie cât de fin e măcinată pulberea, iar Creapure® este o marcă de creatină monohidrată; ambele sunt tot monohidrat. Nici pudra, capsulele sau plicurile nu sunt forme chimice, ci feluri de ambalare, despre care am scris în <a href="/blogs/news/creatina-pastile-sau-praf">creatina pastile, praf sau plicuri</a>.</p>

<h2 id="studii">Monohidrat față de celelalte forme: ce arată studiile</h2>
<p>Studiile de până acum nu arată că vreo altă formă ar fi mai eficientă decât creatina monohidrat. Aceasta este concluzia a două analize ale formelor de pe piață. Prima, din 2011, notează că monohidratul este forma cea mai studiată și că aproape 99 % din creatina înghițită este fie preluată de mușchi, fie eliminată prin urină; pentru formele mai noi a găsit „puține sau deloc” dovezi că ar fi mai eficiente sau mai sigure (${pubmed('21424716', 'Jäger și colab., 2011')}). A doua, din 2022, conchide că monohidratul rămâne singura sursă de creatină cu dovezi substanțiale de biodisponibilitate, eficacitate și siguranță (${pubmed('35268011', 'Kreider și colab., 2022')}).</p>
<p>Limita: autorii declară legături cu industria creatinei, inclusiv cu un producător de monohidrat. De aceea contează și comparațiile individuale:</p>
${table(['Forma', 'Studiul', 'Ce a comparat', 'Ce a găsit'], [
  ['HCl (clorhidrat)', pubmed('39545789', 'Eghbali și colab., 2024'), '40 de tineri, 8 săptămâni: HCl, monohidrat, placebo', 'HCl fără avantaj față de monohidrat la forță și masă musculară'],
  ['Tamponată', pubmed('22971354', 'Jagim și colab., 2012'), '36 de persoane antrenate, 28 de zile: tamponată față de monohidrat', 'fără diferențe la creatina din mușchi și la forță'],
  ['Etil ester', pubmed('19228401', 'Spillane și colab., 2009'), '30 de bărbați neantrenați, 7 săptămâni: etil ester, monohidrat, placebo', 'creatină mai puțină în sânge și creatinină mai mare decât la monohidrat'],
  ['Malat', pubmed('25804393', 'Tyka și colab., 2015'), 'sportivi, 6 săptămâni: malat față de placebo', 'nicio comparație cu monohidratul'],
])}

${productBox(C, 'Creatină monohidrată micronizată (Creapure®), singurul ingredient. Porție de 5 g, doza zilnică recomandată 3–5 g de creatină; tub de 300 g (60 de porții) sau 500 g (100 de porții).', 'Vezi Creatina Creapure®')}

<h2 id="hcl">Creatină monohidrat sau HCl</h2>
<p>Între creatina monohidrat și creatina HCl, ${pubmed('39545789', 'studiul comparativ pe care l-am găsit')} nu arată un avantaj pentru HCl. Creatina HCl este creatină legată de acid clorhidric, prezentată de obicei ca mai solubilă.</p>
<p>În studiul din 2024, 40 de tineri de 18–25 de ani au fost împărțiți în patru grupuri de câte 10: HCl, monohidrat cu încărcare, monohidrat fără încărcare și placebo. După opt săptămâni de antrenament, grupurile cu creatină au avut creșteri mai mari de forță și de masă musculară decât placebo, iar HCl nu a adus niciun beneficiu față de monohidrat (${pubmed('39545789', 'Eghbali și colab., 2024')}).</p>
<p>Limitele: grupuri de 10 persoane, o singură lucrare. Ideea că HCl ar merge la doze mai mici nu a fost verificată aici: grupul HCl și grupul monohidrat fără încărcare au primit aceeași doză, 0,03 g pe kilogram corp pe zi.</p>

<h2 id="tamponata">Creatina tamponată, etil esterul și malatul</h2>
<p>Nici creatina tamponată, nici etil esterul nu au ieșit mai bine decât monohidratul în comparațiile directe, iar malatul nu a fost comparat direct.</p>
<ul>
  <li><strong>Tamponată (cu pH alcalin).</strong> Într-un studiu dublu-orb pe 36 de persoane antrenate, nici doza recomandată de producător (1,5 g pe zi), nici doza egală cu a monohidratului nu au dus la mai multă creatină în mușchi sau la mai multă forță. Nu s-au raportat efecte secundare în niciun grup (${pubmed('22971354', 'Jagim și colab., 2012')}).</li>
  <li><strong>Etil ester.</strong> La 30 de bărbați neantrenați, după șapte săptămâni, creatina din mușchi a crescut la fel ca la monohidrat, dar creatina din sânge a fost mai mică, iar creatinina mai mare; autorii conchid că etil esterul nu a fost la fel de eficient (${pubmed('19228401', 'Spillane și colab., 2009')}).</li>
  <li><strong>Malat.</strong> Există studii față de placebo, de exemplu unul de șase săptămâni pe sprinteri și alergători de fond (${pubmed('25804393', 'Tyka și colab., 2015')}). În căutarea făcută pe PubMed la 7 decembrie 2026 nu am găsit niciun studiu care să compare malatul direct cu monohidratul.</li>
</ul>
<p>Comparațiile sunt puține, scurte și mici. Nu dovedesc că formele noi „nu funcționează”; arată că avantajele promise nu au fost confirmate.</p>

<h2 id="mentiune">Ce spune mențiunea autorizată în UE</h2>
<p>Mențiunea de sănătate autorizată în UE se referă la creatină și la doza zilnică, nu la o formă anume: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}). Efectul benefic se obține la un consum zilnic de 3 g de creatină, iar mențiunea se adresează adulților care fac exerciții fizice de mare intensitate.</p>
<p>Nu există o mențiune autorizată care să spună că o formă acționează mai repede, mai bine sau la doză mai mică decât alta. Verifică și câte grame de creatină are porția, nu doar câte grame de compus: la o formă legată de un acid, o parte din gramaj este însoțitorul.</p>

<h2 id="cum-alegi">Cum alegi, practic</h2>
<p>Alegi creatină monohidrat cu un singur ingredient, cu gramele de creatină scrise pe porție și cu doza zilnică pe etichetă.</p>
${table(['Dacă vrei…', 'Te uiți la', 'Din gama noastră'], [
  ['marca ingredientului declarată pe tub', '„made of Creapure®”, un singur ingredient', '<a href="/products/creatina-creapure">Creatină Creapure® monohidrată</a>, porție de 5 g'],
  ['monohidrat simplu, fără aromă', '„creatină monohidrată (100%)”, mg pe porție', '<a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">creatină monohidrată micronizată, 300 g</a>: 5000 mg la 5 g, 60 de porții'],
  ['porția gata măsurată, la sală sau pe drum', 'câtă creatină are plicul și ce mai conține', '<a href="/products/creatine-ready-to-go-plicuri-prime-supplements">Creatină Ready To Go</a>: 5000 mg de creatină monohidrat și 200 mg de vitamina C în plicul de 10 g'],
])}
<p>Doza este explicată în <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>, iar criteriile de etichetă în <a href="/blogs/news/cum-alegi-creatina">cum alegi creatina</a>. Nu depășești doza de pe etichetă; dacă ai o afecțiune sau iei tratament, întrebi medicul înainte.</p>

${productBox(P, 'Creatină monohidrată (100%), pulbere micronizată, un singur ingredient. 5000 mg de creatină monohidrată pe porția de 5 g, 60 de porții, măsură inclusă.', 'Vezi creatina micronizată')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Creatină monohidrat sau alte forme de creatină, care e mai bună?</h3>
<p>Monohidratul, după dovezile de până acum: este forma cea mai studiată (${pubmed('35268011', 'Kreider și colab., 2022')}), iar în comparațiile directe HCl, creatina tamponată și etil esterul nu au ieșit peste ea.</p>
<h3>Creatină monohidrat sau HCl?</h3>
<p>Monohidrat. Într-un ${pubmed('39545789', 'studiu de opt săptămâni')} pe 40 de tineri, creatina HCl nu a adus niciun beneficiu față de monohidrat la forță și masă musculară. Chiar dacă se dizolvă mai ușor, asta ține de pahar, nu de rezultat.</p>
<h3>Creatina HCl se ia în doză mai mică?</h3>
<p>Așa este prezentată, dar ${pubmed('39545789', 'studiul comparativ din 2024')} a folosit aceeași doză pentru HCl și pentru monohidratul fără încărcare. Mențiunea autorizată în UE cere 3 g de creatină pe zi, indiferent de formă.</p>
<h3>Creapure® este o altă formă de creatină?</h3>
<p>Nu. Creapure® este o marcă înregistrată de creatină monohidrată, deci aceeași formă chimică. Detalii în <a href="/blogs/news/creapure-vs-creatina-monohidrata-obisnuita">Creapure® vs creatină monohidrată obișnuită</a>.</p>

<p>Toate formatele noastre sunt în colecția <a href="/collections/creatina">Creatină</a>.</p>`;

const SOURCES = sources([
  src('Kreider RB, Jäger R, Purpura M. Bioavailability, Efficacy, Safety, and Regulatory Status of Creatine and Related Compounds: A Critical Review. Nutrients. 2022;14(5):1035.', '35268011', '10.3390/nu14051035'),
  src('Jäger R și colab. Analysis of the efficacy, safety, and regulatory status of novel forms of creatine. Amino Acids. 2011;40(5):1369-83.', '21424716', '10.1007/s00726-011-0874-6'),
  src('Eghbali E, Arazi H, Suzuki K. Supplementing With Which Form of Creatine (Hydrochloride or Monohydrate) Alongside Resistance Training Can Have More Impacts on Anabolic/Catabolic Hormones, Strength and Body Composition? Physiol Res. 2024;73(5):739-753.', '39545789', '10.33549/physiolres.935323'),
  src('Jagim AR și colab. A buffered form of creatine does not promote greater changes in muscle creatine content, body composition, or training adaptations than creatine monohydrate. J Int Soc Sports Nutr. 2012;9(1):43.', '22971354', '10.1186/1550-2783-9-43'),
  src('Spillane M și colab. The effects of creatine ethyl ester supplementation combined with heavy resistance training on body composition, muscle performance, and serum and muscle creatine levels. J Int Soc Sports Nutr. 2009;6:6.', '19228401', '10.1186/1550-2783-6-6'),
  src('Tyka AK și colab. Effect of creatine malate supplementation on physical performance, body composition and selected hormone levels in spinters and long-distance runners. Acta Physiol Hung. 2015;102(1):114-22.', '25804393', '10.1556/APhysiol.102.2015.1.12'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cum-alegi-creatina', title: 'Cum alegi creatina: ieftină vs Creapure, puritate și preț', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-creatine-pastile-creatina-creapure-seasonal-supplementation-adjus-1780212066770.png?v=1792124974', summary: 'Ce verifici pe eticheta unei creatine: lista de ingrediente, cantitatea pe porție și doza.' },
  { handle: 'cum-se-ia-creatina', title: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', summary: 'De obicei 3–5 g pe zi; faza de încărcare este opțională și se calculează după greutate.' },
]);

const META = {
  handle: 'creatina-monohidrat-sau-alte-forme',
  title: 'Creatină monohidrat sau alte forme (HCl, malat, tamponată)?',
  seoTitle: 'Creatină monohidrat sau HCl: ce arată studiile',
  seoDesc: 'Creatină monohidrat sau HCl, malat, tamponată, etil ester: ce au găsit studiile comparative, ce spune mențiunea UE (3 g pe zi) și cum alegi.',
  summary: 'Dintre formele de creatină, monohidratul rămâne alegerea susținută de dovezi: este forma cea mai studiată, iar în comparațiile directe creatina HCl, cea tamponată și etil esterul nu au dat rezultate mai bune. Pentru malat lipsesc studiile comparative, iar mențiunea autorizată în UE (3 g pe zi) nu deosebește formele.',
  keyword: 'creatină monohidrat sau HCl',
  tags: ['Creatină', 'hub:creatina', 'intent:comparatie:forme-de-creatina'],
  imageAlt: '',
  intrebariRadar: [
    'Creatină monohidrat sau alte forme de creatină, care e mai bună?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'cea mai bună creatină', 'nr. 1', ' lei', 'kre-alk', 'alzchem', 'puritate 99'], ['cel mai bun', 'ieftin']);
