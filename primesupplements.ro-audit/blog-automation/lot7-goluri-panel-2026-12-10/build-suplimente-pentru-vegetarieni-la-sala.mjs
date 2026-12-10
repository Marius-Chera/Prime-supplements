// Lotul 7 (10.12.2026), nr. 48: articol NOU „Suplimente pentru vegetarieni la sală” (căutare Google: „suplimente pentru vegetarieni”).
// Unghi: privirea de ansamblu + ce NU acoperă articolele înguste: din ce e făcută capsula fiecărui produs (gelatină sau celuloză),
//   ce avem și ce nu avem pentru vegetarieni (nu vindem proteină vegană, B12 separat sau omega-3 din alge).
// Anti-dublură (Admin API + curl, 10.12): handle-ul nu există (404). Articolele înguste, publicate, sunt doar legate, nu repetate:
//   creatina-vegetarieni-vegani-conteaza (creatina pe larg), eaa-vegetarieni-completezi-aminoacizii (aminoacizii din farfurie),
//   proteina-whey-vegetarieni-trebuie-sa-stii (zerul și lacto-vegetarienii), proteina-din-zer-vs-vegetala (comparația cu pudrele vegetale).
// Fapte de produs (Admin API, metafield-uri custom.*, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   creatina-creapure (134): un singur ingredient, creatină monohidrată micronizată (Creapure®); porție 5 g; 3–5 g/zi; pagina nu declară certificare vegană.
//   prime-whey-2000g (624): concentrat proteic din zer (lapte), glicină, L-lizină; 24,4 g proteine/30 g (Bourbon Vanilla); 1–4 porții/zi.
//   eaa-aminoacizi-esentiali (310): 5350 mg/6 g, 8 aminoacizi (fără histidină), 1–3 porții/zi; urme posibile de lapte, ou, soia, gluten.
//   vitamina-d3-k2 (902): „capsulă vegetală (celuloză)”; K2 din natto (soia); pagina nu declară sursa colecalciferolului.
//   magneziu-bisglicinat-80-caps (721): „capsulă vegetală”; 3 capsule/zi.
//   zinc-citrate-80-caps (105): „învelișul capsulei (gelatină, oxid de zinc)”; 40 mg zinc/capsulă.
//   omega-3 (71): ulei de pește, „capsule gelatinoase moi”.
//   daily-vitamin-formula (83): B12 23 µg, fier 7 mg, zinc 2,5 mg/plic; „Capsula: înveliș din gelatină”.
// Nu vindem: proteină vegană, vitamina B12 separat, omega-3 din alge (verificat în lista produselor active, 10.12).
// Mențiuni (Reg. 432/2012, formulările de pe paginile produselor): proteine (masă musculară), creatină 3 g/zi. Pentru B12, fier, zinc: nicio mențiune folosită.
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit): 27886704 (Melina 2016), 28924423 (Rogerson 2017),
//   23356638 (Pawlak 2013), 14600563 (Burke 2003), 32349356 (Kaviani 2020).
//   Din bibliotecă (SURSE-PUBMED.md): 33599941 (Hevia-Larraín 2021), 18589030 (Arterburn 2008), 16188209 (Burdge și Calder 2005).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const SHORT = shortBox([
  'Pentru vegetarienii care merg la sală, primele suplimente de luat în calcul sunt creatina monohidrată și o proteină pudră, dacă mâncarea nu acoperă necesarul.',
  'Proteina din zer vine din lapte: se potrivește lacto-vegetarienilor, nu veganilor. Nu vindem proteină vegană.',
  'Vitamina B12 este nutrientul pe care veganii trebuie să îl ia sigur din alimente fortificate sau din suplimente.',
  'Citește și materialul capsulei: unele capsule sunt din gelatină, altele din celuloză.',
]);

const BODY = `<p><strong>Suplimentele care au sens pentru vegetarienii care merg la sală sunt creatina monohidrată, pentru că lipsește aproape complet dintr-o dietă fără carne, și o proteină pudră, dacă mesele nu acoperă necesarul: din zer pentru lacto-vegetarieni, vegetală pentru vegani. Veganii au nevoie sigur de vitamina B12. La fiecare produs verifici și din ce este făcută capsula.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Spunem limpede și ce nu avem: nu vindem proteină vegană, vitamina B12 separat sau omega-3 din alge. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente pentru vegetarieni: ce are sens, pe scurt</a></li>
  <li><a href="#tip">Lacto-vegetarian sau vegan: de aici pornești</a></li>
  <li><a href="#creatina">Creatina: ce lipsește dintr-o dietă fără carne</a></li>
  <li><a href="#proteina">Proteina: din zer sau vegetală</a></li>
  <li><a href="#b12">Vitamina B12, fierul și omega-3: ce avem și ce nu</a></li>
  <li><a href="#capsule">Capsula: gelatină sau celuloză</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente pentru vegetarieni: ce are sens, pe scurt</h2>
<p>Are sens ce completează alimentele pe care le-ai scos din farfurie. Dietele vegetariene și vegane planificate corect sunt adecvate nutrițional, inclusiv pentru sportivi, spune poziția Academiei de Nutriție și Dietetică din SUA (${pubmed('27886704', 'Melina și colab., 2016')}). „Planificate corect” este partea care contează.</p>
${table(['Supliment', 'De ce se discută la vegetarieni', 'Ce avem noi'], [
  ['Creatină monohidrată', 'vine din carne și pește; rezervele din mușchi sunt mai mici', 'Creatină Creapure®, un singur ingredient'],
  ['Proteină pudră', 'necesarul zilnic se atinge mai greu doar din plante', 'Prime Whey și Pure Isolate, din zer (lapte); nu vindem proteină vegană'],
  ['Aminoacizi esențiali', 'sursele vegetale au profiluri mai puțin echilibrate', 'EAA, pudră, 5350 mg pe porție'],
  ['Vitamina B12', 'veganii au nevoie de o sursă sigură: alimente fortificate sau suplimente', 'nu avem B12 separat'],
  ['Omega-3 (EPA, DHA)', 'vin din pește și din alge', 'doar din ulei de pește; nu avem din alge'],
])}

${productBox(CREA, 'Un singur ingredient: creatină monohidrată micronizată (Creapure®), fără arome, îndulcitori sau coloranți. Porție de 5 g, doza zilnică 3–5 g.', 'Vezi Creatina Creapure®')}

<h2 id="tip">Lacto-vegetarian sau vegan: de aici pornești</h2>
<p>Ce suplimente îți trebuie depinde de ce mănânci, nu de eticheta „vegetarian”. Un lacto-ovo-vegetarian mănâncă ouă și lactate, care au profil complet de aminoacizi esențiali. Un vegan se bazează doar pe plante.</p>
<p>O recenzie despre dietele vegane la sportivi enumeră punctele de urmărit: caloriile și proteinele suficiente, vitamina B12, fierul, zincul, calciul, iodul, vitamina D și acizii grași EPA și DHA (${pubmed('28924423', 'Rogerson, 2017')}). Autorul notează că datele din nutriția sportivă sunt puține și că recomandările vin mai ales din cercetarea generală.</p>
<p>La sportivii vegetarieni cu care lucrăm, problema obișnuită nu este un nutrient exotic, ci totalul: prea puține calorii și prea puține proteine pe zi.</p>

<h2 id="creatina">Creatina: ce lipsește dintr-o dietă fără carne</h2>
<p>Creatina din alimentație vine din carne și pește, așa că vegetarienii pornesc cu rezerve mai mici în mușchi. Într-un studiu cu 18 vegetarieni și 24 de nevegetarieni, creatina totală din mușchi a fost la început 117 față de 130 mmol/kg. După 8 săptămâni de creatină și antrenament cu greutăți, vegetarienii au avut creșteri mai mari ale creatinei din mușchi și ale masei slabe decât nevegetarienii care au luat creatină (${pubmed('14600563', 'Burke și colab., 2003')}).</p>
<p>O recenzie sistematică a nouă studii conchide că sportivii vegetarieni probabil beneficiază de creatină, dar notează un risc moderat spre mare de erori în studiile incluse (${pubmed('32349356', 'Kaviani și colab., 2020')}).</p>
<p>Mențiunea autorizată este aceeași pentru toată lumea: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}), la un consum zilnic de 3 g. <a href="/products/creatina-creapure">Creatina Creapure®</a> are un singur ingredient în listă; pagina produsului nu declară o certificare vegană, așa că, dacă ai nevoie de ea, ne scrii înainte. Detaliile sunt în articolul <a href="/blogs/news/creatina-vegetarieni-vegani-conteaza">creatina pentru vegetarieni și vegani</a>, iar celelalte formate, în colecția <a href="/collections/creatina">Creatină</a>.</p>

<h2 id="proteina">Proteina: din zer sau vegetală</h2>
<p>Proteina din zer se potrivește lacto-vegetarienilor, pentru că zerul vine din lapte; veganii aleg o pudră vegetală. Noi nu vindem proteină vegană, deci nu avem ce să îți recomandăm din gama noastră dacă ești vegan.</p>
<p>Pentru masa musculară, sursa contează mai puțin decât cantitatea. Într-un studiu de 12 săptămâni, 19 vegani și 19 omnivori, aduși la 1,6 g de proteine pe kg corp pe zi, au câștigat la fel masă slabă și forță; veganii au completat cu izolat de soia, omnivorii cu zer (${pubmed('33599941', 'Hevia-Larraín și colab., 2021')}). Proteinele contribuie la creșterea și la menținerea masei musculare, indiferent de sursă (${REG}).</p>
<p>Dacă mănânci lactate, <a href="/products/prime-whey-2000g">Prime Whey</a> are în jur de 24 g de proteine în porția de 30 g. Lista de ingrediente: concentrat proteic din zer, glicină, L-lizină, arome și îndulcitori. Am scris separat despre <a href="/blogs/news/proteina-whey-vegetarieni-trebuie-sa-stii">proteina whey pentru vegetarieni</a> și despre <a href="/blogs/news/proteina-din-zer-vs-vegetala">proteina vegetală față de cea din zer</a>.</p>
<p>Aminoacizii esențiali pudră sunt o completare, nu o proteină. <a href="/products/eaa-aminoacizi-esentiali">EAA</a> are 5350 mg pe porția de 6 g, din opt aminoacizi; histidina nu este în formulă, iar aminoacizii esențiali nu au mențiuni de sănătate autorizate în UE. Cum îi acoperi din mâncare am arătat în <a href="/blogs/news/eaa-vegetarieni-completezi-aminoacizii">EAA pentru vegetarieni</a>.</p>

<h2 id="b12">Vitamina B12, fierul și omega-3: ce avem și ce nu</h2>
<p>Vitamina B12 este nutrientul pe care veganii trebuie să îl ia sigur din alimente fortificate sau din suplimente (${pubmed('27886704', 'Melina și colab., 2016')}). O recenzie a 18 articole a găsit deficit de B12 la vegetarieni indiferent de vârstă sau de tipul dietei, mai des la vegani (${pubmed('23356638', 'Pawlak și colab., 2013')}). Deficitul îl confirmă medicul, prin analize.</p>
<ul>
  <li><strong>B12.</strong> Nu avem un supliment doar cu B12. <a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a> are 23 µg pe plic, dar capsula din plic are înveliș din gelatină.</li>
  <li><strong>Fier.</strong> Se ia doar când analizele arată un deficit și medicul îl recomandă.</li>
  <li><strong>Omega-3.</strong> Corpul transformă doar puțin din ALA din nuci și semințe în EPA și foarte puțin în DHA (${pubmed('16188209', 'Burdge și Calder, 2005')}). Într-un studiu pe 32 de adulți, capsulele cu ulei de alge au crescut DHA din sânge la fel ca somonul gătit (${pubmed('18589030', 'Arterburn și colab., 2008')}). Produsul nostru este din ulei de pește, deci nu este vegetarian.</li>
</ul>

<h2 id="capsule">Capsula: gelatină sau celuloză</h2>
<p>Un supliment poate avea un ingredient vegetal într-o capsulă din gelatină, care este de origine animală. Materialul capsulei apare în lista de ingrediente. Iată ce scrie pe etichetele noastre:</p>
${table(['Produs', 'Ce scrie pe etichetă despre capsulă sau formă'], [
  ['Magneziu bisglicinat', 'capsulă vegetală'],
  ['Vitamina D3 + K2', 'capsulă vegetală (celuloză); K2 din natto (soia). Sursa vitaminei D3 nu este declarată pe pagină'],
  ['Citrat de zinc', 'învelișul capsulei: gelatină'],
  ['Omega-3', 'ulei de pește, în capsule gelatinoase moi'],
  ['Daily Vitamin Formula', '5 tablete și o capsulă cu înveliș din gelatină'],
  ['Creatină Creapure®, EAA', 'pudre, fără capsulă'],
])}
<p>Dacă ții strict la originea fiecărui ingredient, scrie-ne înainte de comandă. Nu declarăm „vegan” acolo unde eticheta nu o spune.</p>

${productBox(WHEY, 'Pentru lacto-vegetarieni: proteină din concentrat de zer, 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 66 de porții. Conține lapte; nu este potrivită pentru vegani.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente pentru vegetarieni au sens la sală?</h3>
<p>Creatina monohidrată, 3–5 g pe zi, și o proteină pudră, dacă mâncarea nu acoperă necesarul. Veganii adaugă sigur vitamina B12. Restul, cum ar fi fierul, se decide după analize, cu medicul.</p>
<h3>Ce suplimente iau veganii care fac sală?</h3>
<p>Vitamina B12, creatină și, la nevoie, o proteină vegetală. O recenzie mai pomenește fierul, zincul, calciul, iodul, vitamina D și EPA cu DHA ca puncte de urmărit (${pubmed('28924423', 'Rogerson, 2017')}). Proteină vegană nu găsești la noi.</p>
<h3>Pot lua creatină dacă sunt vegetarian?</h3>
<p>Da. Creatina Creapure® are un singur ingredient, creatină monohidrată, fără arome, îndulcitori sau coloranți. Pagina produsului nu declară însă o certificare vegană.</p>
<h3>Proteina din zer este vegetariană?</h3>
<p>Este potrivită pentru lacto-vegetarieni, pentru că vine din lapte. Nu este potrivită pentru vegani.</p>
<h3>Capsulele suplimentelor sunt vegetariene?</h3>
<p>Nu toate. La noi, Magneziu bisglicinat și Vitamina D3 + K2 au capsulă vegetală, iar Citratul de zinc și Omega-3 au capsule din gelatină. Verifici lista de ingrediente la fiecare produs.</p>
`;

const SOURCES = sources([
  src('Melina V, Craig W, Levin S. Position of the Academy of Nutrition and Dietetics: Vegetarian Diets. J Acad Nutr Diet. 2016;116(12):1970-1980.', '27886704', '10.1016/j.jand.2016.09.025'),
  src('Rogerson D. Vegan diets: practical advice for athletes and exercisers. J Int Soc Sports Nutr. 2017;14:36.', '28924423', '10.1186/s12970-017-0192-9'),
  src('Burke DG și colab. Effect of creatine and weight training on muscle creatine and performance in vegetarians. Med Sci Sports Exerc. 2003;35(11):1946-55.', '14600563', '10.1249/01.MSS.0000093614.17517.79'),
  src('Kaviani M, Shaw K, Chilibeck PD. Benefits of Creatine Supplementation for Vegetarians Compared to Omnivorous Athletes: A Systematic Review. Int J Environ Res Public Health. 2020;17(9):3041.', '32349356', '10.3390/ijerph17093041'),
  src('Hevia-Larraín V și colab. High-Protein Plant-Based Diet Versus a Protein-Matched Omnivorous Diet to Support Resistance Training Adaptations: A Comparison Between Habitual Vegans and Omnivores. Sports Med. 2021;51(6):1317-1330.', '33599941', '10.1007/s40279-021-01434-9'),
  src('Pawlak R și colab. How prevalent is vitamin B(12) deficiency among vegetarians? Nutr Rev. 2013;71(2):110-7.', '23356638', '10.1111/nure.12001'),
  src('Burdge GC, Calder PC. Conversion of alpha-linolenic acid to longer-chain polyunsaturated fatty acids in human adults. Reprod Nutr Dev. 2005;45(5):581-97.', '16188209', '10.1051/rnd:2005047'),
  src('Arterburn LM și colab. Algal-oil capsules and cooked salmon: nutritionally equivalent sources of docosahexaenoic acid. J Am Diet Assoc. 2008;108(7):1204-9.', '18589030', '10.1016/j.jada.2008.04.020'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'creatina-vegetarieni-vegani-conteaza', title: 'Creatina pentru vegetarieni și vegani: de ce contează', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-creatina-vegetarieni-vegani-conteaza.jpg?v=1794891864', summary: 'De ce vegetarienii primesc puțină creatină din dietă și cum se ia, conform etichetei.' },
  { handle: 'proteina-whey-vegetarieni-trebuie-sa-stii', title: 'Proteina whey pentru vegetarieni: ce trebuie să știi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-proteina-whey-vegetarieni-trebuie-sa-stii.jpg?v=1796360565', summary: 'Zerul vine din lapte: potrivit pentru lacto-vegetarieni, nu pentru vegani.' },
]);

const META = {
  handle: 'suplimente-pentru-vegetarieni-la-sala',
  title: 'Suplimente pentru vegetarieni la sală: ce are sens',
  seoTitle: 'Suplimente pentru vegetarieni la sală: ce are sens',
  seoDesc: 'Suplimente pentru vegetarieni la sală: creatină, proteină din zer sau vegetală, vitamina B12 și cum verifici dacă o capsulă este din gelatină.',
  summary: 'Pentru vegetarienii care merg la sală au sens creatina monohidrată, care lipsește aproape complet dintr-o dietă fără carne, și o proteină pudră, dacă mesele nu acoperă necesarul: din zer pentru lacto-vegetarieni, vegetală pentru vegani. Veganii au nevoie sigur de vitamina B12, iar la fiecare supliment se verifică și materialul capsulei (gelatină sau celuloză).',
  keyword: 'suplimente pentru vegetarieni',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-vegetarieni-sala'],
  imageAlt: '',
  intrebariRadar: ['suplimente pentru vegetarieni'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['100% vegan', 'certificat vegan', 'cruelty', 'cel mai bun', 'anemi', 'imunit', 'energi'], ['vegan certificat', 'anemi', 'energi']);
