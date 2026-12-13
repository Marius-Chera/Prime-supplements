// 13.12.2026 – articol NOU #2 din seria „cel mai bun X” (BRIEF.md din folderul-părinte). Model: cea-mai-buna-creatina-2026-12-13.
// Unghi: comparația finală izolat (Pure Isolate) vs concentrat (Prime Whey) + costul pe porție și pe 100 g de proteine
//   + pentru cine. NU repetă izolat-proteic-din-zer-cum-alegi (5 verificări de etichetă), izolat-vs-concentrat-proteic
//   (diferențele de fabricație), izolat-proteic-intoleranta-lactoza-trebuie-sa-stii, doza-optima-izolat-proteic – doar le leagă.
// Fapte de produs: /products/<handle>.js + Admin API (ACTIVE, stoc), citite pe 13.12.2026:
//   pure-isolate-2000g 510 lei, 74 porții × 27 g, 23,5 g proteine, 97,3 kcal, 0,26 g carbohidrați (din care 0,26 g zaharuri),
//     0,26 g grăsimi, Digezyme® 40,5 mg pe porție; 87,0 g proteine/100 g; 7 arome, toate cu stoc.
//   prime-whey-2000g 390 lei, 66 × 30 g, 24,4 g proteine, 120,9 kcal, 1,3 g carbohidrați (1,3 g zaharuri), 2,0 g grăsimi; 81,5 g/100 g.
//   prime-whey-1000g 215 lei, 33 × 30 g, 24,4 g proteine (Blueberry Vanilla); 81,3 g/100 g.
// Lactoza nu e declarată separat; „zaharuri” include toate mono- și dizaharidele, deci lactoza ≤ zaharurile de pe etichetă.
//   Nu scriem „fără lactoză” (eticheta nu o spune).
// PMID verificate azi (get_article_metadata, rezumat citit): 24482589 (Hoffman & Falvo 2004), 28382889 (Mathai 2017, DIAAS,
//   pe porci), 20404262 (Shaukat 2010, 12–15 g lactoză tolerate), 28642676 (Jäger 2017, ISSN).
// Poza principală: ședința foto Constanța (sedinta-foto-plaja-pure-isolate-1.jpg), NU packshot.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const PI = { pret: 510, portii: 74, total: 2000, p100: 87.0 };
const W2 = { pret: 390, portii: 66, total: 2000, p100: 81.5 };
const W1 = { pret: 215, portii: 33, total: 1000, p100: 81.3 };
const perPortie = x => x.pret / x.portii;
const per100p = x => x.pret / (x.total * x.p100 / 100) * 100;
const dif = Math.round((per100p(PI) / per100p(W2) - 1) * 100);

const PIP = { handle: 'pure-isolate-2000g', title: 'Izolat proteic din zer Pure Isolate – 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMEPUREISOLATE_bourbonvanilla_2000g_front.jpg?v=1794828905' };

const SHORT = shortBox([
  `Cel mai bun izolat proteic este un izolat din zer cu peste 85 g de proteine la 100 g, cu foarte puțini carbohidrați și grăsimi pe porție și cu un cost pe 100 g de proteine pe care îl poți susține.`,
  `Izolatul și concentratul din zer au amândouă aminoacizi foarte bine digerați, peste laptele praf, mazăre, soia sau grâu (${pubmed('28382889', 'Mathai și colab., 2017')}).`,
  `Diferența practică: izolatul are mai puține zaharuri (deci mai puțină lactoză) pe porție; majoritatea adulților cu intoleranță tolerează însă 12–15 g de lactoză (${pubmed('20404262', 'Shaukat și colab., 2010')}).`,
  `La prețurile din ${DATA}, 100 g de proteine costă ${lei(per100p(PI))} la Pure Isolate și ${lei(per100p(W2))} la Prime Whey 2 kg: izolatul costă cu ${dif}% mai mult pe gramul de proteină.`,
]);

const BODY = `<p><strong>Cel mai bun izolat proteic este un izolat din zer cu proteinele scrise clar pe porție, cu carbohidrați și grăsimi aproape de zero și cu un preț pe gramul de proteină care se justifică pentru tine. Izolatul nu construiește mai mult mușchi decât un concentrat bun; îți dă o porție mai „curată”, la un cost mai mare.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriul izolat (Pure Isolate) și propriul concentrat (Prime Whey). Avem un interes în subiect, așa că în tabelele de mai jos sunt doar produsele noastre, cu prețul pe porție calculat la vedere, iar afirmațiile despre proteine au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cel mai bun izolat proteic”</a></li>
  <li><a href="#comparatie">Izolat sau concentrat: comparația cifrelor de pe etichetă</a></li>
  <li><a href="#cost">Cât costă porția și 100 g de proteine</a></li>
  <li><a href="#lactoza">Lactoza: cât contează diferența</a></li>
  <li><a href="#pentru-cine">Pentru cine merită izolatul</a></li>
  <li><a href="#mentiune">Ce poți aștepta: mențiunile autorizate în UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cel mai bun izolat proteic”</h2>
<p>„Cel mai bun izolat proteic” este cel care îți dă cele mai multe proteine pe porție, cu cele mai puține lucruri în plus, la un preț corect. Pe etichetă cauți izolat proteic din zer pe primul loc, peste 85 g de proteine la 100 g și sub 1 g de carbohidrați și de grăsimi pe porție.</p>
<p>Calitatea proteinei nu este diferența mare dintre izolat și concentrat. Într-un studiu care a măsurat digestibilitatea aminoacizilor, izolatul și concentratul din zer au avut valori mai mari decât laptele praf degresat, proteina din mazăre, soia și grâul (${pubmed('28382889', 'Mathai și colab., 2017')}). Limita lui: măsurătorile au fost făcute pe porci, folosiți ca model pentru digestia umană.</p>
<p>O recenzie mai veche despre tipurile de proteine notează că zerul, cazeina și soia diferă ca valoare și ca potrivire pentru anumite grupuri, iar alegerea ține de cine le folosește și cum (${pubmed('24482589', 'Hoffman și Falvo, 2004')}). Pentru un om sănătos care se antrenează, alegerea între izolat și concentrat ține deci de macronutrienți, digestie și buget, nu de „puterea” proteinei. Pașii de etichetă sunt luați pe rând în <a href="/blogs/news/izolat-proteic-din-zer-cum-alegi">izolat proteic din zer: cum alegi unul bun</a>.</p>

<h2 id="comparatie">Izolat sau concentrat: comparația cifrelor de pe etichetă</h2>
<p>La o porție, Pure Isolate are cu aproximativ 1 g mai puține proteine decât Prime Whey, dar și cu aproape 24 de kcal, 1 g de carbohidrați și 1,7 g de grăsimi mai puțin. Porția de izolat este mai mică (27 g față de 30 g), de aceea gramele de proteine sunt apropiate.</p>
${table(['Pe porție, conform etichetei', 'Pure Isolate (izolat), 27 g', 'Prime Whey (concentrat), 30 g'], [
  ['Proteine', '23,5 g', '24,4 g'],
  ['Valoare energetică', '97,3 kcal', '120,9 kcal'],
  ['Carbohidrați (din care zaharuri)', '0,26 g (0,26 g)', '1,3 g (1,3 g)'],
  ['Grăsimi', '0,26 g', '2,0 g'],
  ['Proteine la 100 g', '87,0 g', '81,5 g'],
  ['Ce mai conține', 'arome, Digezyme® (40,5 mg), îndulcitori', 'glicină, L-lizină, arome, îndulcitori'],
  ['Arome', '7, inclusiv Caffè Latte, Chocolate, Strawberry', '7, inclusiv Toffee Chocolate, Blueberry Vanilla'],
])}
<p>Valorile Prime Whey sunt pentru aroma Bourbon Vanilla din tubul de 2 kg; celelalte arome au 23,7–24,4 g de proteine pe porție. Diferențele de fabricație dintre cele două tipuri sunt explicate în <a href="/blogs/news/izolat-vs-concentrat-proteic">izolat vs concentrat proteic</a>.</p>

${productBox(PIP, 'Izolat proteic din zer microfiltrat: 23,5 g de proteine și 97,3 kcal la porția de 27 g, 0,26 g carbohidrați și 0,26 g grăsimi, 74 de porții, 7 arome. Singurul izolat din gama noastră.', 'Vezi Pure Isolate')}

<h2 id="cost">Cât costă porția și 100 g de proteine</h2>
<p>Izolatul costă mai mult pe gramul de proteină decât concentratul; întrebarea este dacă diferența merită pentru tine. Mai jos e calculul la prețurile din ${DATA}; prețul actual este cel de pe pagina produsului.</p>
${table(['Produs', 'Porții', 'Preț', 'Cost pe porție', 'Cost pe 100 g proteine'], [
  ['<a href="/products/pure-isolate-2000g">Pure Isolate, 2 kg</a>', `${PI.portii} × 27 g`, `${PI.pret} lei`, lei(perPortie(PI)), lei(per100p(PI))],
  ['<a href="/products/prime-whey-2000g">Prime Whey, 2 kg</a>', `${W2.portii} × 30 g`, `${W2.pret} lei`, lei(perPortie(W2)), lei(per100p(W2))],
  ['<a href="/products/prime-whey-1000g">Prime Whey, 1 kg</a>', `${W1.portii} × 30 g`, `${W1.pret} lei`, lei(perPortie(W1)), lei(per100p(W1))],
])}
<p>Pe scurt: la o porție pe zi, Pure Isolate costă cu ${lei(perPortie(PI) - perPortie(W2))} mai mult decât Prime Whey 2 kg, adică aproximativ ${Math.round((perPortie(PI) - perPortie(W2)) * 30)} de lei pe lună. Pe gramul de proteină, diferența este de ${dif}%. Livrarea este gratuită la comenzile de peste 300 de lei.</p>
<p>Comparația cu toate pudrele noastre, inclusiv plicurile, este în <a href="/blogs/news/cea-mai-buna-proteina-whey">cea mai bună proteină whey</a>.</p>

<h2 id="lactoza">Lactoza: cât contează diferența</h2>
<p>Lactoza este un zahăr din lapte, iar pe etichetă intră la „zaharuri”, împreună cu celelalte zaharuri. Asta îți dă o limită de sus: o porție de Pure Isolate are cel mult 0,26 g de lactoză, iar o porție de Prime Whey cel mult 1,3 g. Eticheta nu scrie „fără lactoză”, așa că nici noi nu o scriem.</p>
<p>O recenzie sistematică a găsit, cu dovezi de calitate moderată, că majoritatea adulților cu intoleranță la lactoză tolerează 12–15 g de lactoză, cam cât într-o cană de lapte (${pubmed('20404262', 'Shaukat și colab., 2010')}). Limita ei: multe dintre lucrări au inclus persoane cu malabsorbție de lactoză, nu neapărat cu simptome. Pentru cei sensibili, izolatul este varianta mai sigură; pentru ceilalți, diferența de 1 g contează puțin.</p>
<p>Atenție: intoleranța la lactoză nu este alergie. Izolatul este tot proteină din lapte, deci nu se potrivește celor cu alergie la proteinele din lapte. Mai multe în <a href="/blogs/news/izolat-proteic-intoleranta-lactoza-trebuie-sa-stii">izolat proteic și intoleranța la lactoză</a>.</p>

<h2 id="pentru-cine">Pentru cine merită izolatul</h2>
${table(['Dacă…', 'Alegi', 'De ce'], [
  ['te deranjează laptele sau vrei cât mai puține zaharuri', '<a href="/products/pure-isolate-2000g">Pure Isolate</a>', 'cel mult 0,26 g zaharuri pe porție'],
  ['numeri caloriile din grăsimi și carbohidrați', '<a href="/products/pure-isolate-2000g">Pure Isolate</a>', '0,26 g grăsimi și 0,26 g carbohidrați pe porție'],
  ['vrei cel mai mic cost pe gramul de proteină', '<a href="/products/prime-whey-2000g">Prime Whey 2 kg</a>', `${lei(per100p(W2))} la 100 g de proteine`],
  ['îți plac Caffè Latte, Chocolate sau Strawberry', '<a href="/products/pure-isolate-2000g">Pure Isolate</a>', 'aceste arome nu există la Prime Whey'],
])}
<p>Porția rămâne aceeași ca la orice proteină: 20–40 g de proteine, cu 700–3000 mg de leucină, de câteva ori pe zi, după totalul tău zilnic (${pubmed('28642676', 'Jäger și colab., 2017')}). O porție de Pure Isolate (23,5 g) intră în acest interval. Câte porții îți trebuie, după greutate, afli în <a href="/blogs/news/doza-optima-izolat-proteic">doza de izolat proteic</a>.</p>

<h2 id="mentiune">Ce poți aștepta: mențiunile autorizate în UE</h2>
<p>Un izolat proteic poate promite în UE doar ce poate promite orice proteină: proteinele contribuie la creșterea masei musculare, la menținerea masei musculare și la menținerea sănătății sistemului osos (${REG}). Mențiunile sunt aceleași pentru izolat și pentru concentrat.</p>
<p>Un ambalaj care sugerează că izolatul „construiește mai repede” mușchi sau „ajută la definire” nu are acoperire în lista oficială. Rezultatul depinde de antrenament și de totalul de proteine din zi, nu de tipul de zer.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun izolat proteic?</h3>
<p>Un izolat din zer cu peste 85 g de proteine la 100 g, cu sub 1 g de carbohidrați și grăsimi pe porție și cu un cost pe gramul de proteină pe care îl poți susține. Pure Isolate are 87,0 g la 100 g și 0,26 g carbohidrați pe porție.</p>
<h3>Izolatul proteic e mai bun decât proteina whey obișnuită?</h3>
<p>Nu ca proteină: amândouă sunt foarte bine digerate (${pubmed('28382889', 'Mathai și colab., 2017')}). Izolatul are mai puține zaharuri, grăsimi și calorii pe porție și costă cu ${dif}% mai mult pe gramul de proteină.</p>
<h3>Pot lua izolat proteic dacă am intoleranță la lactoză?</h3>
<p>De obicei da: o porție de Pure Isolate are cel mult 0,26 g de lactoză, mult sub 12–15 g, cantitatea tolerată de majoritatea adulților cu intoleranță (${pubmed('20404262', 'Shaukat și colab., 2010')}). La alergia la proteinele din lapte, nu.</p>
<h3>Câte porții are un izolat de 2 kg?</h3>
<p>Pure Isolate are 74 de porții de 27 g. La o porție pe zi îți ajunge aproximativ două luni și jumătate; la două porții, cam 37 de zile.</p>

<p>Toate pudrele sunt în colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>.</p>`;

const SOURCES = sources([
  src('Mathai JK, Liu Y, Stein HH. Values for digestible indispensable amino acid scores (DIAAS) for some dairy and plant proteins may better describe protein quality than values calculated using the concept for protein digestibility-corrected amino acid scores (PDCAAS). Br J Nutr. 2017;117(4):490-499.', '28382889', '10.1017/S0007114517000125'),
  `Hoffman JR, Falvo MJ. Protein – Which is Best? J Sports Sci Med. 2004;3(3):118-30. <a href="https://pubmed.ncbi.nlm.nih.gov/24482589/" rel="noopener">PubMed 24482589</a>`,
  src('Shaukat A și colab. Systematic review: effective management strategies for lactose intolerance. Ann Intern Med. 2010;152(12):797-803.', '20404262', '10.7326/0003-4819-152-12-201006150-00241'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'izolat-proteic-din-zer-cum-alegi', title: 'Izolat proteic din zer: cum alegi unul bun, în 5 verificări', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/prime-pure-isolate-2kg-salted-caramel-bucatarie-1.jpg?v=1796648132', summary: 'Cele cinci verificări de pe eticheta unui izolat: tipul proteinei, gramele pe porție, zaharurile, aditivii și prețul.' },
  { handle: 'izolat-proteic-intoleranta-lactoza-trebuie-sa-stii', title: 'Izolat proteic și intoleranța la lactoză: ce trebuie să știi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-izolat-proteic-intoleranta-lactoza-trebuie-sa-stii.jpg?v=1792383000', summary: 'Cât lactoză are un izolat, ce înseamnă intoleranța și de ce nu e același lucru cu alergia la lapte.' },
]);

const META = {
  handle: 'cel-mai-bun-izolat-proteic',
  title: 'Cel mai bun izolat proteic: comparație și cost pe porție',
  seoTitle: 'Cel mai bun izolat proteic: comparație și cost pe porție',
  seoDesc: 'Cel mai bun izolat proteic: peste 85 g de proteine la 100 g și aproape zero zaharuri. Comparat cu concentratul, cu costul pe porție calculat la vedere.',
  summary: 'Cel mai bun izolat proteic are peste 85 g de proteine la 100 g și aproape zero carbohidrați și grăsimi pe porție. Mai jos îl compari cu concentratul din zer, cu costul pe porție și pe 100 g de proteine calculat la vedere.',
  keyword: 'cel mai bun izolat proteic',
  tags: ['Proteine', 'hub:pudra-proteica', 'intent:cel-mai-bun:izolat-proteic'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-plaja-pure-isolate-1.jpg?v=1792070499',
  imageAlt: 'Tub de Pure Isolate 2 kg Bourbon Vanilla, izolat proteic din zer, cu nisip pe capac, pe un palet de lemn la plajă, la ședința foto Prime Supplements',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['nr. 1', 'fără lactoză"', 'puritate', 'energie', 'testat'], ['ieftin']);
