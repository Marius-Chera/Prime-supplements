// 13.12.2026 – articolul #17 din calendarul „cel mai bun X” (BRIEF.md din folderul părinte), după modelul
//   blog-automation/cea-mai-buna-creatina-2026-12-13/. Programat pe 30.12.2026, 10:30 UTC.
// Unghi: criteriile după care alegi un colagen + costul pe zi și pe gramul de colagen (Complete Collagen) și
//   costul combinației cu Vitamina C 1000. NU repetă colagen-hidrolizat-lichid-ce-este-cum-se-ia,
//   vitamina-c-colagenul-rolul-piele-articulatii, colagen-cand-se-ia-*, colagen-lichid-sau-pudra-*, colagen-bovin-sau-marin-* – le leagă.
// Mențiuni: colagenul NU are mențiune autorizată. Singura mențiune folosită: vitamina C și formarea normală a colagenului
//   (Reg. 432/2012), la Vitamina C 1000 (1000 mg = 1250% VNR pe capsulă). Complete Collagen conține vitamina C, dar
//   cantitatea pe doză nu e declarată pe pagina produsului, deci mențiunea NU se leagă de el.
// Fără numele ingredientului de marcă al colagenului (nu e în lista din BRIEF).
// PMID verificate azi (get_article_metadata, rezumat citit): 31096622 (Paul 2019 – coautori din industria colagenului),
//   34491424 (Khatri 2021), 33742704 (de Miranda 2021), 27852613 (Shaw 2017).
// Poza principală: ședința foto (sedinta-foto-sala-complete-collagen-1.jpg), NU packshot. E singura serie cu colagenul;
//   aceeași poză e imaginea a 2 articole programate pe 19.12 (colagen-bovin-sau-marin, colagen-contraindicatii) – notat în raport.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const PRETURI = { colagen: 132, vitc: 59 }; // /products/<handle>.js, 13.12.2026, preț de vânzare
const DOZE = 500 / 15; // 33,3 doze de 15 ml
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const zi = PRETURI.colagen / DOZE;
const vc = PRETURI.vitc / 80;
const C = { handle: 'complete-collagen', title: 'Colagen hidrolizat lichid Complete Collagen – 500 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECOMPLETECOLLAGEN_500ml_front.jpg?v=1794828862' };
const V = { handle: 'vitamin-c-1000-80-caps', title: 'Vitamina C 1000 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_VITAMINC_80caps_front.jpg?v=1794828862' };

const SHORT = shortBox([
  'Cel mai bun colagen este un colagen hidrolizat (peptide de colagen), cu gramele de colagen scrise clar pe doza zilnică și cu sursa declarată (bovină, porcină sau marină).',
  `În literatură, cantitățile de peptide de colagen folosite sunt de 2,5–15 g pe zi (${pubmed('31096622', 'Paul și colab., 2019')}); Complete Collagen are 6 g la 15 ml.`,
  `În UE, colagenul nu are nicio mențiune de sănătate autorizată; vitamina C are: contribuie la formarea normală a colagenului.`,
  `La prețurile din ${DATA}, doza zilnică de Complete Collagen costă ${lei(zi)}, iar cu o capsulă de Vitamina C 1000, ${lei(zi + vc)}.`,
]);

const BODY = `<p><strong>Cel mai bun colagen este un colagen hidrolizat, cu gramele de colagen pe doză scrise pe etichetă, cu sursa declarată și cu un preț corect pe gramul de colagen. Forma (lichid, pudră sau capsule) ține de comoditate, iar vitamina C este singurul nutrient legat de colagen care are o mențiune autorizată în UE.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriul colagen lichid, Complete Collagen. Avem un interes în subiect, așa că în tabelele de mai jos sunt doar produsele noastre, cu prețul calculat la vedere, iar afirmațiile despre colagen au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cel mai bun colagen”</a></li>
  <li><a href="#criterii">Cele 6 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă pe zi: colagenul nostru, cu și fără vitamina C</a></li>
  <li><a href="#studii">Ce au urmărit studiile despre colagen</a></li>
  <li><a href="#pentru-cine">Pentru cine e potrivit și pentru cine nu</a></li>
  <li><a href="#mentiune">Ce poți aștepta: mențiunea autorizată în UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cel mai bun colagen”</h2>
<p>„Cel mai bun colagen” nu este o marcă anume, ci un colagen hidrolizat la care știi exact câte grame iei pe zi, din ce sursă vine și cât plătești pe gram. Hidrolizat înseamnă că proteina a fost descompusă cu enzime în peptide mici, care se dizolvă ușor în apă.</p>
<p>Colagenul este o proteină, dar una incompletă: îi lipsește aminoacidul esențial triptofan, așa că nu poate înlocui o proteină completă. O analiză din 2019 a calculat că peptidele de colagen pot acoperi până la 36% din proteina zilnică fără să strice echilibrul aminoacizilor esențiali și notează că studiile au folosit 2,5–15 g pe zi (${pubmed('31096622', 'Paul și colab., 2019')}). Limita: doi dintre autori lucrează în industria colagenului.</p>
<p>Ce este colagenul hidrolizat lichid și cum se ia pas cu pas am explicat în <a href="/blogs/news/colagen-hidrolizat-lichid-ce-este-cum-se-ia">colagen hidrolizat lichid: ce este și cum se ia</a>. Aici rămânem la comparație și la cost.</p>

<h2 id="criterii">Cele 6 criterii după care alegi</h2>
<ol>
  <li><strong>Colagen hidrolizat (peptide de colagen).</strong> Pe eticheta de ingrediente scrie „colagen hidrolizat” sau „peptide de colagen”. Gelatina obișnuită e tot colagen, dar se comportă altfel în apă.</li>
  <li><strong>Gramele de colagen pe doza zilnică.</strong> Cauți cifra în grame, nu doar procentul din formulă. La Complete Collagen, doza de 15 ml are 6 g de colagen hidrolizat, adică 40% din formulă.</li>
  <li><strong>Sursa.</strong> Bovină, porcină sau marină; eticheta trebuie să o spună. Colagenul nostru este de origine bovină, deci nu e potrivit dacă eviți ingredientele de origine animală.</li>
  <li><strong>Ce mai conține.</strong> Formulele lichide au de obicei conservanți, îndulcitor și arome. Complete Collagen are extracte apoase din 8 plante, extract de aloe, vitamina C, extract de stevie, acid citric, sorbat de potasiu și benzoat de sodiu.</li>
  <li><strong>Forma.</strong> Lichidul vine gata dozat în mililitri; pudra se dizolvă în băutură; la capsule verifici câte capsule fac doza zilnică. Diferențele sunt în <a href="/blogs/news/colagen-lichid-sau-pudra-sau-capsule">colagen lichid, pudră sau capsule</a>.</li>
  <li><strong>Prețul pe gramul de colagen.</strong> Împarți prețul la numărul de doze, apoi la gramele de colagen din doză. Așa compari corect un lichid cu o pudră.</li>
</ol>

${productBox(C, 'Colagen bovin hidrolizat: 6 g la doza zilnică de 15 ml, cu extracte din 8 plante, aloe, vitamina C și extract de stevie. Sticlă de 500 ml, aproximativ 33 de doze; de preferat pe stomacul gol.', 'Vezi Complete Collagen')}

<h2 id="cost">Cât costă pe zi: colagenul nostru, cu și fără vitamina C</h2>
<p>Complete Collagen se ia câte 15 ml pe zi, iar sticla de 500 ml are aproximativ 33 de doze (500 ml împărțit la 15 ml). Mai jos e costul pe zi și pe gramul de colagen, calculat la prețurile din ${DATA}. Prețul actual este cel de pe pagina produsului.</p>
${table(['Produs', 'Doza zilnică', 'Doze', 'Preț', 'Cost pe zi', 'Cost pe 1 g de colagen'], [
  ['<a href="/products/complete-collagen">Complete Collagen, 500 ml</a>', '15 ml (6 g colagen hidrolizat)', '≈ 33', `${PRETURI.colagen} lei`, lei(zi), lei(zi / 6)],
  ['<a href="/products/vitamin-c-1000-80-caps">Vitamina C 1000 mg, 80 de capsule</a>', '1 capsulă (1000 mg vitamina C)', '80', `${PRETURI.vitc} lei`, lei(vc), '–'],
  ['Complete Collagen + Vitamina C 1000', '15 ml + 1 capsulă', '≈ 33 de zile pentru colagen', `${PRETURI.colagen + PRETURI.vitc} lei`, lei(zi + vc), lei(zi / 6)],
])}
<p>Cum citești tabelul: sticla de colagen se termină în aproximativ 33 de zile, iar flaconul de vitamina C în 80 de zile, deci nu le cumperi în același ritm. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

<h2 id="studii">Ce au urmărit studiile despre colagen</h2>
<p>Despre colagen s-a publicat mult, dar lucrările sunt de obicei mici, iar rezultatele lor nu sunt mențiuni autorizate în UE. Le rezumăm ca să știi ce s-a cercetat, nu ca promisiuni.</p>
<ul>
  <li><strong>La sportivi:</strong> o recenzie sistematică a 15 studii randomizate, cele mai multe pe sportivi amatori, a găsit că 15 g de colagen pe zi au crescut ritmul de sinteză a colagenului, dar nu au stimulat sinteza proteinelor musculare mai mult decât o proteină de calitate mai bună, la aceeași cantitate de azot (${pubmed('34491424', 'Khatri și colab., 2021')}). Autorii cer studii mai mari.</li>
  <li><strong>Colagen și vitamina C, înainte de efort:</strong> într-un studiu pe 8 bărbați sănătoși, 15 g de gelatină cu vitamina C, luate cu o oră înainte de 6 minute de sărit coarda, au dublat în sânge un marker al sintezei de colagen, față de placebo (${pubmed('27852613', 'Shaw și colab., 2017')}). Grupul este foarte mic.</li>
  <li><strong>Pielea:</strong> o meta-analiză a 19 studii randomizate, cu 1.125 de participanți (95% femei), a urmărit hidratarea și elasticitatea pielii (${pubmed('33742704', 'de Miranda și colab., 2021')}). Rezultatele nu sunt o mențiune autorizată și nu le promitem.</li>
</ul>
<p>Pentru masa musculară, proteina completă rămâne baza; colagenul nu o înlocuiește. Ce spune UE despre vitamina C și colagen am detaliat în <a href="/blogs/news/vitamina-c-colagenul-rolul-piele-articulatii">vitamina C și colagenul</a>.</p>

${productBox(V, 'Vitamina C 1000 mg sub formă de acid ascorbic (1250% VNR) pe capsulă, o capsulă pe zi, în timpul mesei. 80 de capsule, cât pentru 80 de zile.', 'Vezi Vitamina C 1000')}

<h2 id="pentru-cine">Pentru cine e potrivit și pentru cine nu</h2>
${table(['Dacă…', 'Ce alegi', 'De ce'], [
  ['vrei colagenul gata dozat, fără să amesteci pudră', '<a href="/products/complete-collagen">Complete Collagen</a>', '15 ml pe zi, simplu sau diluat în apă'],
  ['vrei și mențiunea autorizată legată de colagen', '<a href="/products/complete-collagen">Complete Collagen</a> + <a href="/products/vitamin-c-1000-80-caps">Vitamina C 1000</a>', 'vitamina C contribuie la formarea normală a colagenului'],
  ['eviți ingredientele de origine animală', 'nu colagen', 'colagenul este întotdeauna de origine animală'],
])}
<p>Complete Collagen nu este recomandat persoanelor alergice la oricare dintre ingrediente; dacă ești însărcinată sau alăptezi, ceri sfatul unui specialist înainte. Extractele din plante (printre ele scoarța de salcie) sunt un motiv să întrebi medicul dacă urmezi un tratament. Lista completă e în <a href="/blogs/news/colagen-contraindicatii-cine-nu-il-ia">colagen: contraindicații și cine nu îl ia</a>.</p>
<p>La sportivii cu care lucrăm, colagenul vine după bazele alimentației: proteină suficientă din mese și shake-uri, apoi, dacă vor, colagenul ca adaos zilnic.</p>

<h2 id="mentiune">Ce poți aștepta: mențiunea autorizată în UE</h2>
<p>Colagenul, ca ingredient, nu are nicio mențiune de sănătate autorizată în UE. Singura mențiune legată de colagen este a vitaminei C: „Vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a pielii” și, la fel, a vaselor de sânge, oaselor, cartilajelor, gingiilor și dinților (${REG}).</p>
<p>Mențiunea se aplică unui produs care aduce cel puțin 15% din valoarea nutrițională de referință pentru vitamina C (12 mg) pe doza zilnică. O capsulă de Vitamina C 1000 are 1000 mg, adică 1250% din valoarea de referință. Dacă un colagen promite mai mult, de exemplu „articulații noi în 30 de zile”, promisiunea nu are acoperire în lista oficială.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun colagen?</h3>
<p>Un colagen hidrolizat cu gramele pe doză scrise clar, cu sursa declarată și cu un cost corect pe gramul de colagen. Între lichid, pudră și capsule alegi după cum îți e mai ușor să-l iei zilnic.</p>
<h3>Cât colagen pe zi?</h3>
<p>Cât scrie pe eticheta produsului: la Complete Collagen, 15 ml pe zi, adică 6 g de colagen hidrolizat. În literatură, cantitățile folosite sunt de 2,5–15 g pe zi (${pubmed('31096622', 'Paul și colab., 2019')}).</p>
<h3>Colagenul se ia cu vitamina C?</h3>
<p>Nu e obligatoriu, dar vitamina C este nutrientul cu mențiune autorizată: contribuie la formarea normală a colagenului. O capsulă de Vitamina C 1000 adaugă ${lei(vc)} pe zi la costul colagenului.</p>
<h3>Cât costă pe zi colagenul?</h3>
<p>La prețurile din ${DATA}, doza de 15 ml de Complete Collagen costă ${lei(zi)}, adică ${lei(zi / 6)} pe gramul de colagen. Sticla de 500 ml ajunge pentru aproximativ 33 de zile.</p>
<h3>Poate colagenul să înlocuiască proteina whey?</h3>
<p>Nu. Colagenul nu are triptofan, deci este o proteină incompletă, iar la sinteza proteinelor musculare nu a depășit proteinele de calitate mai bună (${pubmed('34491424', 'Khatri și colab., 2021')}).</p>

<p>Colagenul și restul suplimentelor din gamă sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = sources([
  src('Paul C, Leser S, Oesser S. Significant Amounts of Functional Collagen Peptides Can Be Incorporated in the Diet While Maintaining Indispensable Amino Acid Balance. Nutrients. 2019;11(5):1079.', '31096622', '10.3390/nu11051079'),
  src('Khatri M și colab. The effects of collagen peptide supplementation on body composition, collagen synthesis, and recovery from joint injury and exercise: a systematic review. Amino Acids. 2021;53(10):1493-1506.', '34491424', '10.1007/s00726-021-03072-x'),
  src('Shaw G și colab. Vitamin C-enriched gelatin supplementation before intermittent activity augments collagen synthesis. Am J Clin Nutr. 2017;105(1):136-143.', '27852613', '10.3945/ajcn.116.138594'),
  src('de Miranda RB, Weimer P, Rossi RC. Effects of hydrolyzed collagen supplementation on skin aging: a systematic review and meta-analysis. Int J Dermatol. 2021;60(12):1449-1461.', '33742704', '10.1111/ijd.15518'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'colagen-hidrolizat-lichid-ce-este-cum-se-ia', title: 'Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-complete-collagen-2.jpg?v=1795895521', summary: 'Colagenul hidrolizat, descompus în peptide mici; varianta lichidă e același ingredient, gata dizolvat.' },
  { handle: 'vitamina-c-colagenul-rolul-piele-articulatii', title: 'Vitamina C și colagenul: ce spune UE și ce arată studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-vitamina-c-colagenul-rolul-piele-articulatii-din-sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-2.jpg?v=1796101418', summary: 'Mențiunea autorizată pentru vitamina C și formarea colagenului, plus ce e încă preliminar.' },
]);

const META = {
  handle: 'cel-mai-bun-colagen',
  title: 'Cel mai bun colagen: cum alegi și cât costă pe zi',
  seoTitle: 'Cel mai bun colagen: criterii și cost pe zi',
  seoDesc: 'Cel mai bun colagen: hidrolizat, cu gramele pe doză și sursa scrise clar. Cele 6 criterii, costul pe zi și pe gram și mențiunea autorizată a vitaminei C.',
  summary: 'Cel mai bun colagen este un colagen hidrolizat, cu gramele pe doză și sursa scrise pe etichetă și cu un cost corect pe gramul de colagen. În UE colagenul nu are mențiuni autorizate; vitamina C contribuie la formarea normală a colagenului.',
  keyword: 'cel mai bun colagen',
  tags: ['Colagen', 'hub:prime-health', 'intent:cel-mai-bun:colagen'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-complete-collagen-1.jpg?v=1794335672',
  imageAlt: 'Sportivă în echipament negru ținând sticla de colagen lichid Complete Collagen, în sală, la ședința foto Prime Supplements',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['energie', 'refacere', 'riduri', 'peptan', 'tinerețe'], ['ieftin', 'piele', 'articula']);
