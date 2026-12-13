// 13.12.2026 – articol NOU „Cel mai bun zinc” (#15 din calendarul cel-mai-bun-x-2026-12-13/BRIEF.md), programat 28.12.2026 10:30 UTC.
// Unghi: criteriile (forma, zincul elementar, doza, ce iei la aceeași masă) + costul pe zi + pentru cine.
//   NU repetă zinc-citrat-dozaj-optim-zinc-imunitate-evaluare (cât zinc pe zi, cum iei zinc citrat), zinc-cand-se-ia-dimineata-sau-seara
//   (momentul, interacțiuni), zinc-magneziu-seara-combinatia-zma-explicata – doar le leagă.
// Fapte de produs: Admin API (status ACTIVE, custom.detalii_produs, recenzii Judge.me 5,0 din 2) + /products/zinc-citrate-80-caps.js, 13.12.2026.
//   Preț 55 lei (prețul comparativ e tot 55, deci fără reducere). 40 mg zinc din citrat de zinc (400% VNR) pe capsulă, o capsulă pe zi,
//   80 de capsule, capsulă de gelatină, nu sub 18 ani / sarcină / alăptare.
// PMID verificate azi (get_article_metadata, rezumat citit): 24259556 (Wegmüller 2014), 10801947 (Lönnerdal 2000),
//   16632171 (Maret și Sandstead 2006), 18500945 (Wilborn 2004).
// Hemilä 2017 (pastile de supt și răceala) NU e folosit: efect pe boală, fără mențiune autorizată.
// Mențiuni: doar Reg. 432/2012 – sistem imunitar, testosteron normal în sânge, sinteza proteinelor, păr/unghii/piele/oase normale.
// Poza principală: ședința foto (sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-1.jpg) – nu există cadru cu zincul; flacoane de capsule
//   din aceeași gamă, ultima folosire ca imagine principală pe 30.10.2026 (în afara ultimelor 100 de articole).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const PRET = 55;
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const perZi = PRET / 80;
const per10 = perZi / 4;

const Z = { handle: 'zinc-citrate-80-caps', title: 'Citrat de zinc 40 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_ZINC_80caps_front.jpg?v=1794828861' };

const SHORT = shortBox([
  `Cel mai bun zinc este o formă bine absorbită: într-un studiu, zincul din citrat s-a absorbit la fel de bine ca din gluconat și mai bine decât din oxid (${pubmed('24259556', 'Wegmüller și colab., 2014')}).`,
  'Pe etichetă cauți miligramele de zinc elementar pe capsulă și procentul din VNR (10 mg pe zi), nu masa sării.',
  `Mai mult nu e mai bine: excesul de zinc față de cupru poate duce la deficit de cupru (${pubmed('16632171', 'Maret și Sandstead, 2006')}).`,
  `La prețurile din ${DATA}, Citratul de zinc de la Prime Supplements costă ${lei(perZi)} pe zi, la o capsulă de 40 mg.`,
]);

const BODY = `<p><strong>Cel mai bun zinc este o formă bine absorbită, precum citratul sau gluconatul, cu zincul elementar scris clar pe capsulă, luat la doza de pe etichetă și fără alte surse de zinc adunate peste ea. Citratul de zinc de la Prime Supplements are 40 mg de zinc pe capsulă, o capsulă pe zi, și costă ${lei(perZi)} pe zi.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriul citrat de zinc. Avem un interes în subiect, așa că exemplele folosesc produsul nostru, cu prețul pe zi calculat la vedere, iar afirmațiile despre zinc au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cel mai bun zinc”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă pe zi</a></li>
  <li><a href="#doza">Doza: de ce mai mult nu e mai bine</a></li>
  <li><a href="#pentru-cine">Cui i se potrivește și cui nu</a></li>
  <li><a href="#mentiune">Ce poți aștepta: mențiunile autorizate în UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cel mai bun zinc”</h2>
<p>„Cel mai bun zinc” este un produs cu o formă bine absorbită, cu doza de zinc elementar clară și cu o doză zilnică potrivită pentru tine. Mineralul este același în toate produsele; diferă sarea de care e legat, miligramele pe capsulă și prețul.</p>
<p>Forma contează. Într-un studiu randomizat încrucișat, 15 adulți sănătoși au primit pe nemâncate câte 10 mg de zinc din citrat, gluconat și oxid: s-au absorbit 61,3% din citrat, 60,9% din gluconat și 49,9% din oxid, iar trei participanți aproape nu au absorbit zinc din oxid (${pubmed('24259556', 'Wegmüller și colab., 2014')}). Limita: un grup mic și o singură doză, luată fără mâncare.</p>
<p>Ce mănânci odată cu zincul contează și el. O recenzie despre absorbția zincului arată că fitații din cereale, porumb și orez o scad puternic, fierul dat în același supliment o poate scădea, iar acizii organici precum citratul o favorizează (${pubmed('10801947', 'Lönnerdal, 2000')}).</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>Forma.</strong> Citratul și gluconatul se absorb bine; oxidul, mai slab. Pe lista de ingrediente forma este scrisă lângă zinc.</li>
  <li><strong>Zincul elementar pe capsulă.</strong> VNR pentru zinc este 10 mg pe zi (${REG1169}). Capsula noastră are 40 mg de zinc din citrat, adică 400% din VNR.</li>
  <li><strong>Doza zilnică, nu doar capsula.</strong> Aduni zincul din toate suplimentele: o multivitamină sau un ZMA adaugă zinc peste capsulă.</li>
  <li><strong>Cu ce îl iei.</strong> Nu îl iei odată cu un supliment de fier; dacă te deranjează la stomac, îl iei după masă, cum permite eticheta.</li>
  <li><strong>Costul pe zi.</strong> Împarți prețul la zilele pe care le ține flaconul, la doza de pe etichetă.</li>
</ol>
<p>Cât zinc îți trebuie pe zi și cum iei citratul am explicat în <a href="/blogs/news/zinc-citrat-dozaj-optim-zinc-imunitate-evaluare">doza zilnică de zinc</a>, iar momentul din zi și interacțiunile cu medicamentele în <a href="/blogs/news/zinc-cand-se-ia-dimineata-sau-seara">zinc: când se ia</a>.</p>

${productBox(Z, 'Zinc din citrat de zinc: 40 mg pe capsulă (400% VNR), o capsulă pe zi, înainte sau după masă. 80 de capsule, 80 de zile pe flacon. Nota 5 din 5, din 2 recenzii.', 'Vezi citratul de zinc')}

<h2 id="cost">Cât costă pe zi</h2>
<p>Costul unui zinc se calculează pe zi, la doza de pe etichetă. Mai jos sunt cifrele produsului nostru la prețul din ${DATA}; prețul actual este cel de pe pagina produsului.</p>
${table(['Ce calculezi', 'Citrat de zinc 40 mg, 80 de capsule'], [
  ['Preț', `${PRET} lei`],
  ['Zinc pe capsulă', '40 mg, din citrat de zinc (400% VNR)'],
  ['Doza de pe etichetă', 'o capsulă pe zi, înainte sau după masă'],
  ['Cât ține flaconul', '80 de zile'],
  ['Cost pe zi', lei(perZi)],
  ['Cost pe 10 mg de zinc (un VNR)', lei(per10)],
])}
<p>Când compari cu alt produs, te uiți la zincul elementar: o tabletă cu „50 mg gluconat de zinc” are doar în jur de o șeptime din masă zinc, deci mult mai puțin decât pare. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

<h2 id="doza">Doza: de ce mai mult nu e mai bine</h2>
<p>Zincul are o marjă îngustă între cât îți trebuie și cât e prea mult. O recenzie despre necesarul de zinc arată că marja dintre doza recomandată și doza considerată sigură este relativ mică, că suplimentele luate în exces pot da toxicitate cronică și că un aport mare de zinc față de cupru poate duce la deficit de cupru (${pubmed('16632171', 'Maret și Sandstead, 2006')}).</p>
<p>Capsula de 40 mg este o doză mare, de 400% din VNR. De aceea:</p>
<ul>
  <li>nu depășești o capsulă pe zi;</li>
  <li>nu o combini cu alte suplimente cu zinc (multivitamine, ZMA, pastile de supt) fără să aduni miligramele;</li>
  <li>dacă vrei să o iei luni la rând, discuți cu medicul, mai ales dacă ai o afecțiune sau iei medicamente.</li>
</ul>
<p>La sala de forță, zincul e vândut des ca „booster”. Un studiu pe 42 de bărbați antrenați, 8 săptămâni cu un supliment comercial de zinc și magneziu (ZMA) seara, nu a găsit diferențe față de placebo la hormoni, compoziția corporală sau forță (${pubmed('18500945', 'Wilborn și colab., 2004')}). Combinația cu magneziu este explicată în <a href="/blogs/news/zinc-magneziu-seara-combinatia-zma-explicata">zinc și magneziu seara</a>.</p>

<h2 id="pentru-cine">Cui i se potrivește și cui nu</h2>
${table(['Situația ta', 'Ce faci', 'De ce'], [
  ['mănânci puțină carne, ouă sau lactate', '<a href="/products/zinc-citrate-80-caps">o capsulă de citrat de zinc</a> pe zi', '40 mg zinc din citrat, formă bine absorbită'],
  ['mănânci multe cereale integrale și leguminoase', 'capsula la distanță de masa bogată în cereale', 'fitații scad absorbția zincului'],
  ['iei un supliment de fier', 'zincul și fierul la ore diferite', 'fierul din același supliment poate scădea absorbția zincului'],
  ['iei deja o multivitamină cu zinc', 'aduni dozele sau alegi una singură', '40 mg este deja o doză mare'],
  ['ai sub 18 ani, ești însărcinată sau alăptezi', 'nu îl iei', 'atenționare scrisă pe etichetă'],
])}
<p>La sportivii cu care lucrăm, zincul are sens când alimentația are puține surse de zinc; nu îl adăugăm „pentru siguranță” peste o multivitamină care îl are deja.</p>

<h2 id="mentiune">Ce poți aștepta: mențiunile autorizate în UE</h2>
<p>Zincul poate purta în UE doar mențiunile autorizate pentru zinc (${REG}). Cele mai căutate sunt:</p>
<ul>
  <li>zincul contribuie la funcționarea normală a sistemului imunitar;</li>
  <li>zincul contribuie la menținerea unui nivel normal de testosteron în sânge;</li>
  <li>zincul contribuie la sinteza normală a proteinelor;</li>
  <li>zincul contribuie la menținerea stării normale a părului, a unghiilor, a pielii și a oaselor.</li>
</ul>
<p>„Nivel normal de testosteron” înseamnă menținerea lui în limite normale, nu creșterea peste ele. Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun zinc?</h3>
<p>O formă bine absorbită, precum citratul sau gluconatul, cu zincul elementar scris pe capsulă, luată la doza de pe etichetă. Citratul și gluconatul s-au absorbit la fel de bine într-un studiu direct (${pubmed('24259556', 'Wegmüller și colab., 2014')}).</p>
<h3>Citrat de zinc sau gluconat de zinc?</h3>
<p>Ambele se absorb bine; citratul are mai mult zinc pe gram de sare, deci capsule mai mici la aceeași doză. Oxidul de zinc s-a absorbit mai slab în același studiu (${pubmed('24259556', 'Wegmüller și colab., 2014')}).</p>
<h3>Cât costă pe zi zincul?</h3>
<p>La prețurile din ${DATA}, ${lei(perZi)} pe zi pentru o capsulă de 40 mg. Flaconul de 80 de capsule ține 80 de zile.</p>
<h3>Când se ia zincul, dimineața sau seara?</h3>
<p>Oricând, o dată pe zi, înainte sau după masă, cum scrie pe etichetă. Contează să nu îl iei odată cu fierul sau cu anumite antibiotice; detaliile sunt în <a href="/blogs/news/zinc-cand-se-ia-dimineata-sau-seara">zinc: când se ia</a>.</p>
<h3>Pot lua zinc și magneziu împreună?</h3>
<p>Da, dar aduni dozele din toate produsele și nu depășești doza de pe etichetă. Un studiu cu ZMA la bărbați antrenați nu a găsit diferențe față de placebo la forță sau hormoni (${pubmed('18500945', 'Wilborn și colab., 2004')}).</p>

<p>Toate mineralele sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Wegmüller R și colab. Zinc absorption by young adults from supplemental zinc citrate is comparable with that from zinc gluconate and higher than from zinc oxide. J Nutr. 2014;144(2):132-6.', '24259556', '10.3945/jn.113.181487'),
  src('Lönnerdal B. Dietary factors influencing zinc absorption. J Nutr. 2000;130(5S Suppl):1378S-83S.', '10801947', '10.1093/jn/130.5.1378S'),
  src('Maret W, Sandstead HH. Zinc requirements and the risks and benefits of zinc supplementation. J Trace Elem Med Biol. 2006;20(1):3-18.', '16632171', '10.1016/j.jtemb.2006.01.006'),
  src('Wilborn CD și colab. Effects of Zinc Magnesium Aspartate (ZMA) Supplementation on Training Adaptations and Markers of Anabolism and Catabolism. J Int Soc Sports Nutr. 2004;1(2):12-20.', '18500945', '10.1186/1550-2783-1-2-12'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'zinc-citrat-dozaj-optim-zinc-imunitate-evaluare', title: 'Doza zilnică de zinc: cât zinc pe zi și cum iei zinc citrat', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-dozaj-optim-zinc-imunitate-evaluare-studii-2026-1786704066799.png?v=1792128954', summary: 'Cât zinc îți trebuie pe zi, din mâncare și din suplimente, și cum iei citratul de zinc.' },
  { handle: 'zinc-cand-se-ia-dimineata-sau-seara', title: 'Zinc când se ia: dimineața sau seara, înainte sau după masă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-lot7-zinc-cand-se-ia-dimineata-sau-seara.jpg?v=1796919008', summary: 'Momentul din zi, masa și ce nu iei odată cu zincul: fier, antibiotice, calciu.' },
]);

const META = {
  handle: 'cel-mai-bun-zinc',
  title: 'Cel mai bun zinc: cum alegi și cât costă pe zi',
  seoTitle: 'Cel mai bun zinc: criterii, doză și cost pe zi',
  seoDesc: 'Cel mai bun zinc: formă bine absorbită, zinc elementar clar pe capsulă, doza potrivită. Criteriile după care alegi și costul pe zi, calculat la vedere.',
  summary: 'Cel mai bun zinc este o formă bine absorbită, precum citratul sau gluconatul, cu zincul elementar scris clar pe capsulă și luat la doza de pe etichetă. Mai jos ai criteriile, costul pe zi și de ce o doză mai mare nu e mai bună.',
  keyword: 'cel mai bun zinc',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:cel-mai-bun:zinc'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-1.jpg?v=1792070499',
  imageAlt: 'Flacoane de capsule Prime Supplements pe o masă de lemn, la un bar de plajă, la ședința foto',
  preturiVerificate: '2026-12-13',
  publishDate: '2026-12-28T10:30:00Z',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['somn', 'stres', 'energie', 'refacere', 'rezultate', 'testat', 'răceal', 'gripă', 'crește testosteron'], ['ieftin']);
