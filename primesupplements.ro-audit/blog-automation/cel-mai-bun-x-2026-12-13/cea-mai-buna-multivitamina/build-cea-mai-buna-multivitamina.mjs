// 13.12.2026 – articolul #18 din calendarul „cel mai bun X” (BRIEF.md din folderul părinte), după modelul
//   blog-automation/cea-mai-buna-creatina-2026-12-13/. Programat pe 31.12.2026, 10:30 UTC.
// Unghi: criteriile după care alegi o multivitamină + costul pe zi al Daily Vitamin Formula, comparat cu varianta
//   „doar ce îți lipsește” (D3+K2, vitamina C, magneziu în capsule separate). NU repetă multivitamine-plicuri-alegi-formula-zilnica
//   (cum alegi un plic) și multivitamine-efecte-secundare – le leagă.
// Mențiuni: doar pentru vitaminele/mineralele care au cel puțin 15% VNR pe plic (eticheta): D 100%, C 812,5%, B6 1400%,
//   B12 920%, calciu 40%, zinc 25%, fier 50%, seleniu 54,5%. Magneziul are 8% VNR → FĂRĂ mențiune (spus în text).
//   Numele complexului enzimatic de marcă NU apare (nu e în lista din BRIEF).
// DE RAPORTAT: vitamina B6 = 19,6 mg pe plic, peste nivelul maxim tolerabil de 12 mg/zi stabilit de EFSA în 2023 (nu e scris
//   în articol – decizia e a proprietarului).
// PMID verificate azi (get_article_metadata, rezumat citit): 21865568 (Fulgoni 2011), 29211007 (Blumberg 2017),
//   17240780 (Woolf 2006), 29540367 (Maughan 2018, consensul CIO). Date din SUA → spus ca limită.
// Poza principală: nu există poză de ședință cu Daily Vitamin Formula; cea mai neutră poză cu capsule în sală
//   (sedinta-foto-sala-produse-capsule-omega-silymarin-spirulina-1.jpg), NU packshot – notat în raport.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const PRETURI = { dvf: 160, d3k2: 55, vitc: 59, mg: 55 }; // /products/<handle>.js, 13.12.2026, preț de vânzare
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const ZI = { dvf: PRETURI.dvf / 30, d3k2: PRETURI.d3k2 / 160, vitc: PRETURI.vitc / 80, mg: PRETURI.mg / (80 / 3) };
const M = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };
const D = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1795913995' };

const SHORT = shortBox([
  'Cea mai bună multivitamină este cea care acoperă ce îți lipsește din alimentație, cu cantitatea și %VNR scrise pentru fiecare vitamină și mineral, într-o doză zilnică pe care chiar o iei.',
  'Daily Vitamin Formula are 12 vitamine și 8 minerale într-un plic pe zi (5 tablete și o capsulă); magneziul este doar 8% VNR, deci nu acoperă magneziul.',
  `Suplimentele cresc aportul de vitamine și minerale, dar și numărul celor care trec de limita maximă (${pubmed('29211007', 'Blumberg și colab., 2017')}).`,
  `La prețurile din ${DATA}, un plic costă ${lei(ZI.dvf)} pe zi; o capsulă de D3 + K2 o dată la 2 zile costă ${lei(ZI.d3k2)} pe zi.`,
]);

const BODY = `<p><strong>Cea mai bună multivitamină este cea care completează exact ce îți lipsește din alimentație, cu fiecare vitamină și mineral declarat în miligrame și în %VNR, la o doză zilnică simplă. Dacă îți lipsesc doar unul sau doi nutrienți, capsulele separate pot fi mai potrivite și mai ieftine decât un complex.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriul complex de vitamine și minerale, Daily Vitamin Formula, și vitamine în capsule separate. Avem un interes în subiect, așa că în tabelele de mai jos sunt doar produsele noastre, cu prețul calculat la vedere, iar afirmațiile despre nutriție au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cea mai bună multivitamină”</a></li>
  <li><a href="#criterii">Cele 6 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă pe zi: complex sau capsule separate</a></li>
  <li><a href="#cine-are-nevoie">Cine are nevoie de o multivitamină</a></li>
  <li><a href="#pentru-cine">Ce alegi, după situația ta</a></li>
  <li><a href="#mentiune">Ce poți aștepta: mențiunile autorizate în UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cea mai bună multivitamină”</h2>
<p>„Cea mai bună multivitamină” nu este cea cu cele mai multe ingrediente, ci cea care se potrivește cu alimentația ta și are eticheta completă. O multivitamină este un supliment cu mai multe vitamine și minerale într-o singură doză zilnică; nu înlocuiește mesele.</p>
<p>Consensul Comitetului Olimpic Internațional despre suplimente pune corectarea deficitelor de micronutrienți pe primul loc între motivele pentru care un sportiv ia suplimente și recomandă o evaluare a alimentației înainte de a alege (${pubmed('29540367', 'Maughan și colab., 2018')}). Cu alte cuvinte, întâi vezi ce îți lipsește, apoi alegi produsul.</p>
<p>Criteriile de etichetă pentru un complex în plicuri sunt explicate pe larg în <a href="/blogs/news/multivitamine-plicuri-alegi-formula-zilnica">multivitamine în plicuri: cum alegi o formulă zilnică</a>. Aici ne ocupăm de comparație și de cost.</p>

<h2 id="criterii">Cele 6 criterii după care alegi</h2>
<ol>
  <li><strong>Fiecare nutrient cu cantitate și %VNR.</strong> Pe etichetă cauți tabelul cu miligramele sau micrograma pe doza zilnică și procentul din valoarea nutrițională de referință (VNR).</li>
  <li><strong>Ce acoperă de fapt.</strong> Un complex poate avea mult dintr-un nutrient și foarte puțin din altul. În Daily Vitamin Formula, vitamina C este 650 mg (812,5% VNR), dar magneziul este 30 mg (8% VNR), deci magneziul îl iei separat dacă ai nevoie de el.</li>
  <li><strong>Dozele adunate cu alte suplimente.</strong> Dacă iei deja vitamina C, D sau zinc separat, aduni cantitățile. Vitaminele B apar des peste 100% VNR; nu depășești doza zilnică de pe etichetă.</li>
  <li><strong>Ce mai conține.</strong> Unele complexe adaugă și alte ingrediente. Plicul nostru are complex enzimatic, colină, inozitol, extract de armurariu (80 mg silimarină) și 25 mg L-carnitină.</li>
  <li><strong>Cui nu i se potrivește.</strong> Daily Vitamin Formula nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare; e produsă într-o unitate care prelucrează lapte, ou, soia și grâu.</li>
  <li><strong>Prețul pe zi.</strong> Împarți prețul la numărul de doze zilnice. Un complex de 30 de plicuri se compară cu suma capsulelor separate de care ai avea nevoie.</li>
</ol>

${productBox(M, '12 vitamine și 8 minerale într-un plic pe zi (5 tablete și o capsulă), fiecare cu cantitatea și %VNR pe tub. 30 de plicuri, cât pentru 30 de zile; nota 5 din 5, din 6 recenzii.', 'Vezi Daily Vitamin Formula')}

<h2 id="cost">Cât costă pe zi: complex sau capsule separate</h2>
<p>Daily Vitamin Formula se ia câte un plic pe zi, în timpul mesei, de preferință dimineața. Mai jos e costul pe zi comparat cu capsulele separate pe care le vindem, la prețurile din ${DATA}. Prețul actual este cel de pe pagina produsului.</p>
${table(['Produs', 'Doza zilnică', 'Ce aduce', 'Preț', 'Ajunge pentru', 'Cost pe zi'], [
  ['<a href="/products/daily-vitamin-formula">Daily Vitamin Formula, 30 de plicuri</a>', '1 plic', '12 vitamine și 8 minerale', `${PRETURI.dvf} lei`, '30 de zile', lei(ZI.dvf)],
  ['<a href="/products/vitamina-d3-k2">Vitamina D3 + K2, 80 de capsule</a>', '1 capsulă o dată la 2 zile', '100 µg D3 + 100 µg K2 pe capsulă', `${PRETURI.d3k2} lei`, '160 de zile', lei(ZI.d3k2)],
  ['<a href="/products/vitamin-c-1000-80-caps">Vitamina C 1000 mg, 80 de capsule</a>', '1 capsulă', '1000 mg vitamina C', `${PRETURI.vitc} lei`, '80 de zile', lei(ZI.vitc)],
  ['<a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat, 80 de capsule</a>', '3 capsule', 'magneziu bisglicinat și malat', `${PRETURI.mg} lei`, '≈ 26 de zile', lei(ZI.mg)],
])}
<p>Cum citești tabelul: capsulele separate nu sunt o multivitamină, ci o alternativă când îți lipsesc doar câțiva nutrienți. Dacă ai nevoie de toate trei, ajungi la ${lei(ZI.d3k2 + ZI.vitc + ZI.mg)} pe zi, fără vitaminele B, fier, seleniu sau iod. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

<h2 id="cine-are-nevoie">Cine are nevoie de o multivitamină</h2>
<p>O multivitamină are cel mai mult sens când alimentația nu acoperă constant necesarul: diete cu puține calorii, grupe de alimente eliminate sau mese foarte repetitive. Datele de mai jos vin din SUA, deci se aplică doar aproximativ și la noi.</p>
<ul>
  <li>Într-o analiză pe 16.110 persoane, mulți nu atingeau necesarul mediu la vitaminele A, C, D și E, la calciu și la magneziu (de exemplu 70% la vitamina D și 45% la magneziu); suplimentele au redus aceste procente, dar 10,3% treceau de limita maximă la niacină și 8,4% la zinc (${pubmed('21865568', 'Fulgoni și colab., 2011')}).</li>
  <li>Pe 10.698 de adulți, cei care luau suplimente aveau aporturi mai mari la 15–16 din 19 nutrienți și ceva mai des aporturi peste limita maximă, de regulă sub 5% din populație (${pubmed('29211007', 'Blumberg și colab., 2017')}).</li>
  <li>La sportivi, o recenzie despre vitaminele B notează că efortul poate crește necesarul de riboflavină și B6 și că sportivii cu diete restrictive ar trebui să ia în calcul o multivitamină cu minerale (${pubmed('17240780', 'Woolf și Manore, 2006')}).</li>
</ul>
<p>La sportivii cu care lucrăm vedem des același tablou în perioadele de dietă: mai puține calorii, mai puțină varietate. Atunci un plic pe zi e o soluție simplă; în rest, întâi îmbunătățim mesele.</p>

${productBox(D, 'Vitamina D3 100 µg (4000 UI) și vitamina K2 MK-7 100 µg pe capsulă, o capsulă o dată la 2 zile, la o masă cu grăsimi. 80 de capsule vegetale, cât pentru 160 de zile.', 'Vezi Vitamina D3 + K2')}

<h2 id="pentru-cine">Ce alegi, după situația ta</h2>
${table(['Dacă…', 'Alegi', 'De ce'], [
  ['vrei o singură doză zilnică, cu de toate', '<a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a>', '12 vitamine și 8 minerale într-un plic, ușor de luat la birou sau la sală'],
  ['iarna îți lipsește mai ales vitamina D', '<a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a>', `${lei(ZI.d3k2)} pe zi, o capsulă o dată la 2 zile`],
  ['vrei magneziu în cantitate mai mare', '<a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat</a>', 'plicul are doar 8% VNR de magneziu'],
])}
<p>Nu combini Daily Vitamin Formula cu Vitamina C 1000 fără să aduni dozele: plicul are deja 650 mg de vitamina C. Ce e normal la început (de exemplu urina mai galbenă de la vitamina B2) și când întrebi medicul găsești în <a href="/blogs/news/multivitamine-efecte-secundare">multivitamine: efecte secundare normale și semne de alarmă</a>.</p>

<h2 id="mentiune">Ce poți aștepta: mențiunile autorizate în UE</h2>
<p>O multivitamină poate folosi doar mențiunile autorizate pentru vitaminele și mineralele pe care le conține în cantitate suficientă, adică cel puțin 15% VNR pe doza zilnică (${REG}). La un plic de Daily Vitamin Formula, se aplică de exemplu:</p>
<ul>
  <li>Vitamina D contribuie la menținerea oaselor normale (5 µg, 100% VNR).</li>
  <li>Calciul este necesar pentru menținerea oaselor normale (320 mg, 40% VNR).</li>
  <li>Vitamina C, zincul și seleniul contribuie la funcționarea normală a sistemului imunitar (650 mg, 2,5 mg și 30 µg; 812,5%, 25% și 54,5% VNR).</li>
  <li>Vitaminele B6 și B12 contribuie la reducerea oboselii și extenuării (19,6 mg și 23 µg).</li>
  <li>Fierul contribuie la formarea normală a globulelor roșii și a hemoglobinei (7 mg, 50% VNR).</li>
</ul>
<p>Magneziul din plic (8% VNR) nu ajunge la pragul de 15%, deci pentru el nu folosim nicio mențiune. Un complex care promite mai mult decât aceste fraze nu are acoperire în lista oficială.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cea mai bună multivitamină?</h3>
<p>Cea care acoperă ce îți lipsește din alimentație, are fiecare nutrient declarat cu cantitate și %VNR și o doză zilnică pe care o respecți. Dacă îți lipsește un singur nutrient, o capsulă separată poate fi mai potrivită.</p>
<h3>Cât costă pe zi o multivitamină?</h3>
<p>La prețurile din ${DATA}, un plic de Daily Vitamin Formula costă ${lei(ZI.dvf)} pe zi. Tubul are 30 de plicuri, cât pentru o lună.</p>
<h3>Când se ia multivitamina?</h3>
<p>Daily Vitamin Formula se ia câte un plic pe zi, în timpul mesei, de preferință dimineața, conform etichetei. Nu depășești un plic pe zi.</p>
<h3>Pot lua multivitamina împreună cu alte vitamine?</h3>
<p>Da, dar aduni dozele. Plicul are deja 650 mg de vitamina C și 5 µg de vitamina D, iar suplimentele în plus cresc șansa de a trece de limita maximă la unii nutrienți (${pubmed('29211007', 'Blumberg și colab., 2017')}).</p>
<h3>Are nevoie un sportiv de multivitamine?</h3>
<p>Nu neapărat. Dacă mănânci variat și suficient, alimentația acoperă de obicei necesarul; în perioadele de dietă restrictivă, o multivitamină cu minerale merită luată în calcul (${pubmed('17240780', 'Woolf și Manore, 2006')}).</p>

<p>Toate vitaminele și mineralele sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Maughan RJ și colab. IOC consensus statement: dietary supplements and the high-performance athlete. Br J Sports Med. 2018;52(7):439-455.', '29540367', '10.1136/bjsports-2018-099027'),
  src('Fulgoni VL 3rd și colab. Foods, fortificants, and supplements: Where do Americans get their nutrients? J Nutr. 2011;141(10):1847-54.', '21865568', '10.3945/jn.111.142257'),
  src('Blumberg JB și colab. Contribution of Dietary Supplements to Nutritional Adequacy in Various Adult Age Groups. Nutrients. 2017;9(12):1325.', '29211007', '10.3390/nu9121325'),
  src('Woolf K, Manore MM. B-vitamins and exercise: does exercise alter requirements? Int J Sport Nutr Exerc Metab. 2006;16(5):453-84.', '17240780', '10.1123/ijsnem.16.5.453'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'multivitamine-plicuri-alegi-formula-zilnica', title: 'Multivitamine în plicuri: cum alegi o formulă zilnică', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-multivitamine-plicuri-alegi-formula-zilnica-din-sedinta-foto-produse-prime-health-instant-oats-gantera-2.jpg?v=1793885801', summary: 'Compari cantitatea și %VNR pentru fiecare nutrient, forma, alergenii și numărul de plicuri.' },
  { handle: 'multivitamine-efecte-secundare', title: 'Multivitamine: efecte secundare normale și semne de alarmă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-glicinat-daily-vitamin-formula-natural-vs-1779433359051.png?v=1796935039', summary: 'Ce e normal la început, cum ar fi urina galben intens, și când discuți cu medicul.' },
]);

const META = {
  handle: 'cea-mai-buna-multivitamina',
  title: 'Cea mai bună multivitamină: cum alegi și cât costă pe zi',
  seoTitle: 'Cea mai bună multivitamină: criterii și cost pe zi',
  seoDesc: 'Cea mai bună multivitamină: acoperă ce îți lipsește, cu fiecare nutrient și %VNR pe etichetă. Cele 6 criterii și costul pe zi: complex sau capsule.',
  summary: 'Cea mai bună multivitamină este cea care completează ce îți lipsește din alimentație, cu fiecare vitamină și mineral declarat în miligrame și %VNR. Mai jos compari costul pe zi al complexului nostru cu al capsulelor separate.',
  keyword: 'cea mai bună multivitamină',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:cel-mai-bun:multivitamina'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-produse-capsule-omega-silymarin-spirulina-1.jpg?v=1794336094',
  imageAlt: 'Flacoane de capsule Prime Supplements, printre ele Spirulină și Omega, pe o bancă de sală lângă un disc de greutăți, la ședința foto',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['energie', 'refacere', 'digezyme', 'imunitate'], ['ieftin', 'imun', 'oboseal']);
