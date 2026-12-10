// Lotul 7 (10.12.2026), extinderea a doua, nr. 68: articol NOU. Căutări Google: „suplimente pentru definire”, „proteine pentru definire”.
// Handle verificat azi în Admin API: nu există; niciun articol cu „definire” în titlu.
// Anti-dublură (citite azi): suplimente-in-dieta-la-sala (lot 6, programat 22.12: lista de suplimente în dietă, cu Helms 2014 [24092765], Mettler,
//   Longland, Calton) și izolat-proteic-pentru-slabit (publicat: plan pe 8 săptămâni cu izolat). Tema e vecină, căutarea e alta („definire”).
//   Unghi luat aici: ce înseamnă „definire”, ce pudră proteică alegi după etichetă (izolat, concentrat, EAA, cifră cu cifră) și ce nu ține de
//   suplimente (deshidratarea). Lista completă pentru dietă NU se repetă: se leagă spre articolul din lotul 6. Surse diferite de cele din lotul 6.
// Reguli: nicio promisiune legată de greutate sau grăsime; proteinele doar cu mențiunea autorizată; studiile la timpul prudent.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   pure-isolate-2000g (stoc 378): 74 de porții de 27 g; 23,5 g proteine, 97,3 kcal, 0,26 g carbohidrați, 0,26 g grăsimi; 87,0 g proteine la 100 g; 7 arome.
//   prime-whey-2000g (stoc 624): 66 de porții de 30 g; Bourbon Vanilla: 24,4 g proteine, 120,9 kcal, 1,3 g carbohidrați, 2,0 g grăsimi; 81,5 g la 100 g.
//   eaa-aminoacizi-esentiali (stoc 310): 83 de porții de 6 g; 5350 mg aminoacizi esențiali (8), 21,4 kcal, 0 g carbohidrați; 1–3 porții pe zi;
//     nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare; conține fenilalanină.
//   creatina-creapure (stoc 134): porție 5 g, 3–5 g pe zi.
// Mențiuni (Reg. 432/2012, text RO citit azi de pe publications.europa.eu/resource/celex/32012R0432): „Proteinele contribuie la menținerea masei
//   musculare”; „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (3 g/zi).
// PMID-uri verificate azi (esummary + rezumat): 24864135 (Helms, Aragon, Fitschen 2014), 34623696 (Murphy și Koehler 2022).
//   Din bibliotecă: 29497353 (Schoenfeld și Aragon 2018), 28852372 (Wolfe 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const ISO = { handle: 'pure-isolate-2000g', title: 'Izolat proteic din zer Pure Isolate – 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMEPUREISOLATE_bourbonvanilla_2000g_front.jpg?v=1794828905' };
const EAA = { handle: 'eaa-aminoacizi-esentiali', title: 'Aminoacizi esențiali EAA – tub de 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_EAA_Blueberry_500g_front_69ace7f5-a663-4032-97c8-c94138efaa5a.jpg?v=1794828862' };

const SHORT = shortBox([
  'Definirea vine din mâncare și antrenament; niciun supliment nu are în UE o mențiune autorizată pentru pierderea de grăsime.',
  'Proteinele au mențiunea potrivită temei: „Proteinele contribuie la menținerea masei musculare”.',
  'Un izolat aduce aproape aceleași proteine pe porție ca un concentrat, cu mai puține calorii, carbohidrați și grăsimi.',
  'Creatina rămâne; EAA sunt opționale; deshidratarea „pentru definire” este periculoasă.',
]);

const BODY = `<p><strong>Suplimentele pentru definire care au rost sunt puține: o pudră proteică, de preferat cu puține calorii pe porție, și creatina monohidrată, pe care o păstrezi din perioada de masă. Definirea în sine vine din alimentație și antrenament. În UE, niciun supliment nu are o mențiune autorizată pentru pierderea de grăsime; proteinele au una pentru menținerea masei musculare.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente pentru sală. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă definire și ce pot face suplimentele</a></li>
  <li><a href="#proteine">Proteine pentru definire: cât și cum le împarți</a></li>
  <li><a href="#izolat-sau-concentrat">Izolat, concentrat sau EAA: cifrele de pe etichetă</a></li>
  <li><a href="#creatina">Creatina la definire: rămâne</a></li>
  <li><a href="#eaa-bcaa">EAA și BCAA: opționale</a></li>
  <li><a href="#ce-nu">Ce nu ține de suplimente</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă definire și ce pot face suplimentele</h2>
<p>Definirea înseamnă mușchi care se văd mai bine, adică mai puțină grăsime deasupra lor, cu masa musculară păstrată. La asta se ajunge mâncând ceva mai puțin decât consumi și continuând antrenamentul cu greutăți; suplimentele doar completează ce mâncarea redusă nu mai acoperă ușor.</p>
<p>O meta-analiză a studiilor cu antrenament de forță făcut în deficit caloric a găsit că masa slabă a crescut mai puțin decât la grupurile fără deficit, în timp ce forța a crescut comparabil; autorii recomandă celor care vor să își păstreze masa slabă să evite deficitele de peste aproximativ 500 kcal pe zi (${pubmed('34623696', 'Murphy și Koehler, 2022')}). Cu alte cuvinte, graba costă mușchi.</p>
<p>Lista completă pentru o perioadă de dietă, cu vitamine și minerale, este în articolul <a href="/blogs/news/suplimente-in-dieta-la-sala">suplimente când ții dietă la sală</a>. Aici rămânem la întrebarea cea mai căutată: ce proteină alegi.</p>

${productBox(ISO, 'Izolat proteic din zer microfiltrat: 23,5 g de proteine și 97,3 kcal într-o porție de 27 g, cu 0,26 g carbohidrați și 0,26 g grăsimi. 74 de porții, 7 arome.', 'Vezi Pure Isolate')}

<h2 id="proteine">Proteine pentru definire: cât și cum le împarți</h2>
<p>La definire, proteinele sunt nutrientul pe care îl urci, nu îl tai, pentru că mențiunea autorizată în UE vorbește exact despre asta: „Proteinele contribuie la menținerea masei musculare” (${REG}).</p>
<p>O recenzie a literaturii pentru culturiștii care se pregătesc de concurs a ajuns la 2,3–3,1 g de proteine pe kilogram de masă fără grăsime pe zi, cu 15–30% din calorii din grăsimi și restul din carbohidrați. Tot ea notează că numărul de mese și momentul lor par să conteze puțin (${pubmed('24864135', 'Helms și colab., 2014')}). Limita: recomandările sunt gândite pentru sportivi deja slabi, aflați în pregătire de concurs.</p>
<p>Un exemplu de calcul: la 70 kg de masă fără grăsime, intervalul înseamnă 161–217 g de proteine pe zi. Dacă nu concurezi, ținta obișnuită pentru cine se antrenează cu greutăți este mai jos; o calculezi cu ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>
<p>Cum le împarți: o recenzie propune în jur de 0,4 g de proteine pe kilogram corp la o masă, în cel puțin patru mese pe zi (${pubmed('29497353', 'Schoenfeld și Aragon, 2018')}). Pudra acoperă doar diferența dintre țintă și ce aduni din carne, ouă, pește și lactate.</p>

<h2 id="izolat-sau-concentrat">Izolat, concentrat sau EAA: cifrele de pe etichetă</h2>
<p>La definire alegi pudra după caloriile de lângă proteine: izolatul are mai puține decât concentratul, la aproape aceeași cantitate de proteine pe porție.</p>
${table(['Produs (porția)', 'Proteine', 'Valoare energetică', 'Carbohidrați', 'Grăsimi'], [
  ['Pure Isolate, izolat din zer (27 g)', '23,5 g', '97,3 kcal', '0,26 g', '0,26 g'],
  ['Prime Whey, concentrat din zer, Bourbon Vanilla (30 g)', '24,4 g', '120,9 kcal', '1,3 g', '2,0 g'],
  ['EAA, aminoacizi esențiali (6 g)', '5,4 g, ca aminoacizi liberi', '21,4 kcal', '0 g', 'nedeclarate în tabel'],
])}
<p>Diferența dintre izolat și concentrat este de 23,6 kcal pe porție (calcul). La o porție pe zi contează puțin; la două sau trei porții, într-un meniu strâns, începe să se vadă în total. Dacă ai deja <a href="/products/prime-whey-2000g">Prime Whey</a> în casă, nu e nevoie să îl schimbi: îl treci în calculul zilei.</p>
<p><a href="/products/pure-isolate-2000g">Pure Isolate</a> are 87,0 g de proteine la 100 g, față de 81,5 g la Prime Whey (Bourbon Vanilla). Ce mai verifici pe eticheta unui izolat am scris în <a href="/blogs/news/izolat-proteic-din-zer-cum-alegi">izolat proteic din zer: cum alegi</a>, iar comparația pe larg este în <a href="/blogs/news/izolat-vs-concentrat-proteic">izolat vs concentrat proteic</a>.</p>

<h2 id="creatina">Creatina la definire: rămâne</h2>
<p>Creatina nu se scoate la definire, pentru că rolul ei ține de seriile grele, nu de calorii: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}), la un consum zilnic de 3 g.</p>
<p>Recenzia pentru pregătirea de concurs o trece printre puținele suplimente cu efecte relevante în această perioadă (${pubmed('24864135', 'Helms și colab., 2014')}). Un lucru te poate păcăli: creatina reține apă în mușchi, deci cântarul poate urca puțin, fără legătură cu grăsimea. Detaliile sunt în <a href="/blogs/news/creatina-si-retentia-de-apa">creatina și retenția de apă</a>. <a href="/products/creatina-creapure">Creatina Creapure®</a> are porția de 5 g și doza zilnică de 3–5 g pe etichetă.</p>

<h2 id="eaa-bcaa">EAA și BCAA: opționale</h2>
<p>EAA și BCAA sunt opționale la definire și nu au mențiuni de sănătate autorizate în UE, deci nu li se poate atribui păstrarea mușchilor.</p>
<p>Rostul practic al unei pudre de <a href="/products/eaa-aminoacizi-esentiali">EAA</a> este altul: o băutură cu gust, cu 21,4 kcal și 0 g carbohidrați pe porția de 6 g, pe care o bei la antrenament sau între mese. Eticheta indică 1–3 porții pe zi; produsul conține fenilalanină și nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare.</p>
<p>BCAA sunt doar trei dintre aminoacizii esențiali. O recenzie a studiilor pe oameni conchide că, luați singuri, nu pot susține un răspuns anabolic real (${pubmed('28852372', 'Wolfe, 2017')}). Dacă îți atingi ținta de proteine, îi primești deja din mâncare.</p>

<h2 id="ce-nu">Ce nu ține de suplimente</h2>
<p>Aspectul „uscat” din ziua de concurs nu vine dintr-un supliment și nu este un obiectiv sănătos pentru sala de zi cu zi.</p>
<ul>
  <li><strong>Deshidratarea și jocul cu sarea.</strong> Aceeași recenzie avertizează că deshidratarea și manipularea electroliților în ultimele zile dinaintea concursului pot fi periculoase și s-ar putea să nu îmbunătățească aspectul (${pubmed('24864135', 'Helms și colab., 2014')}).</li>
  <li><strong>Produsele cu stimulente.</strong> Cafeina și sinefrina nu au mențiuni de sănătate autorizate; nu le recomandăm ca parte a unei perioade de definire.</li>
  <li><strong>Relația cu mâncarea.</strong> Recenzia amintește și riscul mai mare de tulburări de alimentație în sporturile estetice. Dacă dieta începe să îți ocupe toată ziua, vorbești cu un medic sau cu un psiholog.</li>
</ul>

${productBox(EAA, 'Opt aminoacizi esențiali, 5350 mg pe porția de 6 g, cu 21,4 kcal și 0 g carbohidrați. Tub de 500 g, 83 de porții, 4 arome. Conține fenilalanină.', 'Vezi EAA')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente pentru definire au rost?</h3>
<p>O pudră proteică, dacă nu ajungi la proteine din mâncare, și creatina monohidrată, 3–5 g pe zi. EAA sunt opționale. Niciun supliment nu are în UE o mențiune autorizată pentru pierderea de grăsime.</p>
<h3>Ce proteine pentru definire alegi?</h3>
<p>Una cu multe proteine la puține calorii. Pure Isolate are 23,5 g de proteine la 97,3 kcal pe porție; Prime Whey are 24,4 g la 120,9 kcal. Ambele se potrivesc, dacă le treci în calculul zilei.</p>
<h3>Izolat sau concentrat la definire?</h3>
<p>Izolatul are mai puține calorii, carbohidrați și grăsimi pe porție. Diferența contează mai ales când bei două sau trei porții pe zi; la o singură porție, poți rămâne la concentrat.</p>
<h3>Iau creatină la definire?</h3>
<p>Da. Mențiunea autorizată (3 g pe zi) se referă la eforturile scurte și intense și nu depinde de calorii. Cântarul poate urca puțin la început, din apa reținută în mușchi.</p>
<h3>Câtă proteină pe zi la definire?</h3>
<p>O recenzie pentru culturiștii în pregătire de concurs indică 2,3–3,1 g pe kilogram de masă fără grăsime pe zi (${pubmed('24864135', 'Helms și colab., 2014')}). Dacă nu concurezi, pornești de la ținta obișnuită pentru antrenamentul cu greutăți.</p>

<p>Izolatul, concentratul și plicurile sunt în colecția <a href="/collections/pudra-proteica">Pudre proteice</a>.</p>`;

const SOURCES = sources([
  src('Helms ER, Aragon AA, Fitschen PJ. Evidence-based recommendations for natural bodybuilding contest preparation: nutrition and supplementation. J Int Soc Sports Nutr. 2014;11:20.', '24864135', '10.1186/1550-2783-11-20'),
  src('Murphy C, Koehler K. Energy deficiency impairs resistance training gains in lean mass but not strength: A meta-analysis and meta-regression. Scand J Med Sci Sports. 2022;32(1):125-137.', '34623696', '10.1111/sms.14075'),
  src('Schoenfeld BJ, Aragon AA. How much protein can the body use in a single meal for muscle-building? Implications for daily protein distribution. J Int Soc Sports Nutr. 2018;15:10.', '29497353', '10.1186/s12970-018-0215-1'),
  src('Wolfe RR. Branched-chain amino acids and muscle protein synthesis in humans: myth or reality? J Int Soc Sports Nutr. 2017;14:30.', '28852372', '10.1186/s12970-017-0184-9'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'izolat-proteic-din-zer-cum-alegi', title: 'Izolat proteic din zer: cum alegi unul bun, în 5 verificări', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/prime-pure-isolate-2kg-salted-caramel-bucatarie-1.jpg?v=1796648132', summary: 'Proteinele la 100 g, locul izolatului în lista de ingrediente, grăsimile, zaharurile și numărul de porții.' },
  { handle: 'izolat-vs-concentrat-proteic', title: 'Izolat vs concentrat proteic: merită diferența de preț?', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-izolat-vs-concentrat-proteic.jpg?v=1794568498', summary: 'Când merită izolatul și când concentratul din zer este o alegere foarte bună.' },
]);

const META = {
  handle: 'suplimente-pentru-definire-musculara',
  title: 'Suplimente pentru definire musculară: ce proteine alegi',
  seoTitle: 'Suplimente pentru definire: ce proteine alegi',
  seoDesc: 'Suplimente pentru definire: proteine cu puține calorii pe porție, creatină și EAA. Ce scrie pe etichetă, ce mențiuni sunt autorizate în UE și ce eviți.',
  summary: 'Suplimentele pentru definire care au rost sunt o pudră proteică, de preferat cu puține calorii pe porție, și creatina monohidrată. Definirea vine din alimentație și antrenament; în UE niciun supliment nu are o mențiune autorizată pentru pierderea de grăsime, iar proteinele au una pentru menținerea masei musculare.',
  keyword: 'suplimente pentru definire',
  tags: ['Proteine', 'hub:pudra-proteica', 'intent:cum-alegi:suplimente-proteine-definire'],
  imageAlt: '',
  intrebariRadar: [
    'suplimente pentru definire',
    'proteine pentru definire',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', ' arde', 'ardere', 'topeș', 'topi', 'arzător', 'kilograme în minus', 'slab rapid', 'metabolism accelerat'], ['cel mai bun', 'garantat', ' arde', 'topeș']);
