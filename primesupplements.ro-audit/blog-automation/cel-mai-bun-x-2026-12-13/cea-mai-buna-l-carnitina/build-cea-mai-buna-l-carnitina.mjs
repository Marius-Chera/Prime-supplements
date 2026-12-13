// 13.12.2026 – articolul #19 din calendarul „cel mai bun X” (BRIEF.md din folderul părinte), după modelul
//   blog-automation/cea-mai-buna-creatina-2026-12-13/. Programat pe 20.12.2026, 14:30 UTC.
// Unghi: criteriile după care alegi o L-carnitină (forma, cât L-carnitină pură ai pe porție, ce se adaugă, cafeina)
//   + costul pe porție și pe 1 g de L-carnitină la L-carnitină 1000 și Thermo Core. NU repetă l-carnitina-lichida-sau-capsule,
//   cum-se-ia-l-carnitina, l-carnitina-pentru-cine-este-potrivita – le leagă.
// FĂRĂ slăbire / „arde grăsimi” / greutate: L-carnitina, ceaiul verde și sinefrina NU au mențiuni autorizate (spus clar).
//   Singurele mențiuni: cromul din Thermo Core (50 µg = 125% VNR pe porție) – glicemie normală și metabolismul
//   macronutrienților (Reg. 432/2012). Colecția legată: suplimente-sala (nu cea de „arzătoare”).
// Calcul: tartratul de L-carnitină are ≈ 68% L-carnitină (raportul maselor moleculare; același procent ca în cum-se-ia-l-carnitina).
// PMID verificate azi (get_article_metadata, rezumat citit): 12908852 (Evans 2003), 21224234 (Wall 2011),
//   16901595 (Hathcock 2006 – autori de la o asociație a industriei suplimentelor, spus ca limită), 22991491 (Stohs 2012).
// Poza principală: ședința foto (sedinta-foto-sala-thermo-core-1.jpg), NU packshot. Poza cu flaconul L-carnitine
//   (potassium-complex-l-carnitina-1) e deja imaginea articolului l-carnitina-lichida-sau-capsule, deci n-am repetat-o.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const PRETURI = { lc: 100, tc: 115 }; // /products/<handle>.js, 13.12.2026, preț de vânzare
const LC_PUR = 0.68; // L-carnitină în tartratul de L-carnitină (calcul aproximativ)
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const lcPortie = PRETURI.lc / 80;
const tcPortie = PRETURI.tc / 40;
const L = { handle: 'l-carnitine-1000-80-caps', title: 'L-carnitină 1000 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_LCARNITINE_80caps_front.jpg?v=1794828862' };
const T = { handle: 'thermo-core-120-caps', title: 'Thermo Core – 120 capsule cu L-carnitină și ceai verde', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_THERMOCORE_fatburner_120caps_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Cea mai bună L-carnitină este cea la care știi câtă L-carnitină pură iei pe porție, cu forma scrisă pe etichetă și fără stimulente pe care nu le vrei.',
  'În UE, L-carnitina nu are nicio mențiune de sănătate autorizată; nici ceaiul verde și nici sinefrina nu au.',
  `Din dozele de supliment de 1–6 g se absoarbe doar 5–18% (${pubmed('12908852', 'Evans și Fornasini, 2003')}); siguranța e bine documentată până la 2000 mg pe zi (${pubmed('16901595', 'Hathcock și Shao, 2006')}).`,
  `La prețurile din ${DATA}, o capsulă de L-carnitină 1000 costă ${lei(lcPortie)}, iar o porție de 3 capsule Thermo Core ${lei(tcPortie)}.`,
]);

const BODY = `<p><strong>Cea mai bună L-carnitină este cea la care eticheta îți spune forma și câtă L-carnitină pură iei pe porție, la un cost corect pe gram. Diferența reală dintre produse o fac forma (tartrat sau L-carnitină simplă), ce se mai adaugă lângă ea și dacă are cafeină, nu promisiunile de pe ambalaj.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile produse cu L-carnitină. Avem un interes în subiect, așa că în tabelele de mai jos sunt doar produsele noastre, cu prețul pe porție calculat la vedere, iar afirmațiile despre L-carnitină au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cea mai bună L-carnitină”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă porția: produsele noastre comparate</a></li>
  <li><a href="#ce-arata-studiile">Ce arată cercetarea, cu limitele ei</a></li>
  <li><a href="#pentru-cine">Care se potrivește și cui nu</a></li>
  <li><a href="#mentiune">Ce poți aștepta: ce spune UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cea mai bună L-carnitină”</h2>
<p>„Cea mai bună L-carnitină” nu este o marcă anume, ci un produs la care știi exact ce iei: forma, cantitatea de L-carnitină pură pe porție și ce mai conține. L-carnitina este o substanță pe care corpul o produce singur și pe care o primești și din carne, pește și lactate.</p>
<p>Prima verificare este forma. Pe eticheta noastră scrie „tartrat de L-carnitină”, o sare în care aproximativ 68% din masa sării este L-carnitină (calcul din formula chimică). O capsulă de 1000 mg de tartrat înseamnă deci în jur de 680 mg de L-carnitină. Cum citești eticheta și ce doză scrie pe ea am explicat în <a href="/blogs/news/cum-se-ia-l-carnitina">cum se ia L-carnitina</a>.</p>
<p>A doua verificare este absorbția. O recenzie de farmacocinetică arată că din dozele de supliment de 1–6 g se absoarbe doar 5–18%, față de până la 75% din cantitățile mici din alimente (${pubmed('12908852', 'Evans și Fornasini, 2003')}). De aceea „mai mult” nu înseamnă automat „mai bine”.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>Forma, scrisă pe etichetă.</strong> Tartrat de L-carnitină, L-carnitină simplă sau acetil-L-carnitină. Contează pentru calculul cantității pure.</li>
  <li><strong>Miligramele de L-carnitină pe porție.</strong> Cauți cifra pe porție și, la săruri, câtă L-carnitină pură înseamnă. La Thermo Core, eticheta declară direct 1125 mg de L-carnitină pe porția de 3 capsule.</li>
  <li><strong>Cafeina și alte stimulente.</strong> L-carnitină 1000 nu are cafeină în lista de ingrediente. Thermo Core are 49 mg de cafeină din ceai verde și 45 mg de sinefrină pe porție.</li>
  <li><strong>Ce se mai adaugă.</strong> O formulă combinată are și extracte din plante, iar fiecare vine cu atenționările ei. La Thermo Core: ceai verde, bioflavonoide din citrice, extract de zmeură, piper negru și crom.</li>
  <li><strong>Costul pe gramul de L-carnitină.</strong> Împarți prețul la porții, apoi la gramele de L-carnitină pură. Formatul (capsule sau lichid) se alege după comoditate; diferențele sunt în <a href="/blogs/news/l-carnitina-lichida-sau-capsule">L-carnitină lichidă sau capsule</a>.</li>
</ol>

${productBox(L, 'Tartrat de L-carnitină, 1000 mg pe capsulă, singurul ingredient activ, fără cafeină în lista de ingrediente. 80 de capsule; o capsulă cu apă, de preferat cu 30 de minute înainte de antrenament.', 'Vezi L-carnitină 1000')}

<h2 id="cost">Cât costă porția: produsele noastre comparate</h2>
<p>Ambele produse sunt capsule, dar au porții diferite: L-carnitină 1000 are o capsulă pe porție, Thermo Core are 3 capsule. Mai jos e costul pe porție și pe 1 g de L-carnitină, la prețurile din ${DATA}. Prețul actual este cel de pe pagina produsului.</p>
${table(['Produs', 'L-carnitină pe porție', 'Porții', 'Preț', 'Cost pe porție', 'Cost pe 1 g de L-carnitină'], [
  ['<a href="/products/l-carnitine-1000-80-caps">L-carnitină 1000, 80 de capsule</a>', '1000 mg tartrat (≈ 680 mg L-carnitină, calcul)', '80 × 1 capsulă', `${PRETURI.lc} lei`, lei(lcPortie), lei(lcPortie / LC_PUR)],
  ['<a href="/products/thermo-core-120-caps">Thermo Core, 120 de capsule</a>', '1125 mg L-carnitină + ceai verde, sinefrină, crom etc.', '40 × 3 capsule', `${PRETURI.tc} lei`, lei(tcPortie), lei(tcPortie / 1.125)],
])}
<p>Cum citești tabelul: la Thermo Core, prețul acoperă și celelalte ingrediente, deci costul pe gramul de L-carnitină nu se compară unu la unu. Dacă vrei doar L-carnitină, capsula simplă este varianta cu cel mai mic cost pe gram. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

<h2 id="ce-arata-studiile">Ce arată cercetarea, cu limitele ei</h2>
<p>Cercetarea pe L-carnitină la oameni sănătoși este puțină și cere răbdare: cantitatea din mușchi se schimbă greu. Iată trei lucrări care ajută la alegere, cu limitele lor.</p>
<ul>
  <li><strong>Cât durează până crește în mușchi:</strong> într-un studiu randomizat pe 14 bărbați sănătoși, carnitina din mușchi a crescut cu 21% abia după 24 de săptămâni, cu 2 g de tartrat de L-carnitină și 80 g de carbohidrați de două ori pe zi; grupul care a luat doar carbohidrați nu s-a schimbat (${pubmed('21224234', 'Wall și colab., 2011')}). Grupul e mic, iar dozele sunt mai mari decât o capsulă pe zi.</li>
  <li><strong>Până la ce doză e documentată siguranța:</strong> o evaluare a riscului a găsit dovezi solide de siguranță până la 2000 mg pe zi echivalent L-carnitină, pe termen lung; peste, datele nu ajung pentru o concluzie fermă (${pubmed('16901595', 'Hathcock și Shao, 2006')}). Limita: autorii lucrau pentru o asociație a industriei suplimentelor.</li>
  <li><strong>Sinefrina din formulele combinate:</strong> o recenzie a peste 20 de studii, cu aproximativ 360 de persoane și 10–53 mg de sinefrină pe zi, adesea cu cafeină, nu a găsit creșteri importante ale pulsului sau tensiunii la dozele studiate, pe cel mult 12 săptămâni (${pubmed('22991491', 'Stohs și colab., 2012')}). Autorii cer studii mai lungi.</li>
</ul>
<p>Concluzia practică: alegi după cantitatea pură, după stimulente și după cost, nu după promisiuni. O capsulă de L-carnitină 1000 (≈ 680 mg) și o porție de Thermo Core (1125 mg) rămân sub pragul de 2000 mg chiar luate în aceeași zi, dar nu le combini fără să aduni dozele și fără să citești atenționările.</p>

${productBox(T, '1125 mg L-carnitină, 618 mg extract de ceai verde (49 mg cafeină), 45 mg sinefrină și 50 µg crom pe porția de 3 capsule. 40 de porții; nu se ia pe stomacul gol și nu se combină cu alte surse de cafeină.', 'Vezi Thermo Core')}

<h2 id="pentru-cine">Care se potrivește și cui nu</h2>
${table(['Dacă vrei…', 'Alegi', 'De ce'], [
  ['doar L-carnitină, fără cafeină', '<a href="/products/l-carnitine-1000-80-caps">L-carnitină 1000</a>', `${lei(lcPortie)} pe capsulă, un singur ingredient activ`],
  ['L-carnitină împreună cu ceai verde și crom', '<a href="/products/thermo-core-120-caps">Thermo Core</a>', '1125 mg L-carnitină pe porție, plus extractele din formulă'],
  ['să eviți stimulentele', '<a href="/products/l-carnitine-1000-80-caps">L-carnitină 1000</a>', 'Thermo Core are cafeină și sinefrină'],
])}
<p>Thermo Core nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează și celor sensibile la cafeină sau la alte stimulente. Dacă ai tensiune mare, o afecțiune cardiacă sau urmezi un tratament, discuți cu medicul înainte; nu îl iei pe stomacul gol, nu îl combini cu cafea sau băuturi energizante și nu iei în aceeași zi alte produse cu ceai verde.</p>
<p>La sportivii cu care lucrăm, întrebarea „care L-carnitină e cea mai bună” se rezolvă de obicei simplu: cine bea deja cafea alege capsula fără cafeină. Pentru cine e potrivită L-carnitina în general găsești în <a href="/blogs/news/l-carnitina-pentru-cine-este-potrivita">L-carnitina: pentru cine e potrivită</a>.</p>

<h2 id="mentiune">Ce poți aștepta: ce spune UE</h2>
<p>În UE nu există nicio mențiune de sănătate autorizată pentru L-carnitină, pentru extractul de ceai verde sau pentru sinefrină. De aceea nu promitem niciun efect al lor, iar un ambalaj care promite unul nu are acoperire în lista oficială.</p>
<p>La Thermo Core există mențiuni doar pentru crom, care are 50 µg pe porție (125% din valoarea nutrițională de referință): „Cromul contribuie la menținerea unui nivel normal al glicemiei” și „Cromul contribuie la metabolismul normal al macronutrienților” (${REG}). Ele vin de la crom, nu de la L-carnitină.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cea mai bună L-carnitină?</h3>
<p>Cea la care știi forma și câtă L-carnitină pură iei pe porție, fără stimulente pe care nu le vrei, la un cost corect pe gram. Dintre ale noastre, L-carnitină 1000 are cel mai mic cost pe gram și nu are cafeină.</p>
<h3>Câtă L-carnitină are o capsulă de 1000 mg?</h3>
<p>Capsula are 1000 mg de tartrat de L-carnitină, adică aproximativ 680 mg de L-carnitină pură (calcul din formula chimică). Doza zilnică este cea de pe etichetă.</p>
<h3>L-carnitina are cafeină?</h3>
<p>L-carnitina în sine nu are. L-carnitină 1000 nu are cafeină în lista de ingrediente, iar Thermo Core are 49 mg de cafeină pe porția de 3 capsule, din extractul de ceai verde.</p>
<h3>Cât costă pe zi L-carnitina?</h3>
<p>La prețurile din ${DATA}, o capsulă de L-carnitină 1000 costă ${lei(lcPortie)}, iar o porție de Thermo Core costă ${lei(tcPortie)}. Numărul de porții pe zi este cel de pe eticheta fiecărui produs.</p>
<h3>Când se ia L-carnitina?</h3>
<p>L-carnitină 1000 se ia cu apă, de preferat cu 30 de minute înainte de antrenament, conform etichetei. Thermo Core nu se ia pe stomacul gol.</p>

<p>Ambele produse sunt în colecția <a href="/collections/suplimente-sala">Suplimente de sală</a>.</p>`;

const SOURCES = sources([
  src('Evans AM, Fornasini G. Pharmacokinetics of L-carnitine. Clin Pharmacokinet. 2003;42(11):941-67.', '12908852', '10.2165/00003088-200342110-00002'),
  src('Wall BT și colab. Chronic oral ingestion of L-carnitine and carbohydrate increases muscle carnitine content and alters muscle fuel metabolism during exercise in humans. J Physiol. 2011;589(Pt 4):963-73.', '21224234', '10.1113/jphysiol.2010.201343'),
  src('Hathcock JN, Shao A. Risk assessment for carnitine. Regul Toxicol Pharmacol. 2006;46(1):23-8.', '16901595', '10.1016/j.yrtph.2006.06.007'),
  src('Stohs SJ, Preuss HG, Shara M. A review of the human clinical studies involving Citrus aurantium (bitter orange) extract and its primary protoalkaloid p-synephrine. Int J Med Sci. 2012;9(7):527-38.', '22991491', '10.7150/ijms.4446'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'l-carnitina-lichida-sau-capsule', title: 'L-carnitină lichidă sau capsule: cum alegi forma potrivită', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-produse-potassium-complex-l-carnitina-1_6737e761-4512-455d-af9b-590c692636b3.jpg?v=1796654932', summary: 'Aceeași substanță, alte doze pe porție, alt gust și alte ingrediente adăugate.' },
  { handle: 'cum-se-ia-l-carnitina', title: 'Cum se ia L-carnitina: doza pe zi și cum citești eticheta', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-3-6-9-l-carnitine-1000-80-caps-1786638681227.png?v=1792131030', summary: 'O capsulă cu apă, înainte de antrenament; la tartrat, aproximativ 68% este L-carnitină.' },
]);

const META = {
  handle: 'cea-mai-buna-l-carnitina',
  title: 'Cea mai bună L-carnitină: cum alegi și cât costă porția',
  seoTitle: 'Cea mai bună L-carnitină: criterii și cost pe porție',
  seoDesc: 'Cea mai bună L-carnitină: forma și cantitatea pură pe porție scrise clar, fără stimulente nedorite. Cele 5 criterii și costul pe porție și pe gram.',
  summary: 'Cea mai bună L-carnitină este cea la care știi forma și câtă L-carnitină pură iei pe porție, fără stimulente pe care nu le vrei. În UE nu are mențiuni autorizate; mai jos compari produsele noastre după cost pe porție și pe gram.',
  keyword: 'cea mai bună L-carnitină',
  tags: ['L-carnitină', 'hub:suplimente-sala', 'intent:cel-mai-bun:l-carnitina'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-thermo-core-1.jpg?v=1794335672',
  imageAlt: 'Sportivă în echipament negru Prime Supplements ținând un flacon de capsule Thermo Core cu L-carnitină, în sală, la ședința foto',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['grăsim', 'greutate', 'kilogram', 'energie', 'refacere', 'metabolism accelerat', 'termogen'], ['ieftin', 'grăsim', 'greutate', 'slab']);
