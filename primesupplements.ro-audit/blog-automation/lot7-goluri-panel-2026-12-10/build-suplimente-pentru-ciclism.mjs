// Lotul 7 (10.12.2026), nr. 6: articol NOU „Suplimente pentru ciclism” (seo/RADAR-AI-GOLURI-PANEL-2026-12-10.md).
// Întrebări obligatorii în FAQ: „Ce suplimente sunt utile la ciclism?”, „Ce bei pe bicicletă la ture lungi?”.
// NU dublează (doar legate): antrenamente-peste-90-minute-carbohidrati-hidratare, intra-workout-doza-carbohidrati-antrenament, dextrina-ciclica-vs-maltodextrina,
//   crema-de-orez-vs-ovaz-instant, carbohidrati-dupa-antrenament-refacerea-glicogenului. Articolul-pereche din lot (nr. 5, suplimente-pentru-alergatori-maraton)
//   tratează cursele de alergare, electroliții și creatina la alergători; aici: bidonul, hrănirea pe bicicletă (lichid + solid), masa de dinainte și cea de după tură.
// Fapte de produs (paginile publice .js + Admin API în citire, 10.12.2026; toate ACTIVE, cu stoc):
//   cluster-bomb-1000g (stoc 145): 30 g/porție, 19,9 g carbohidrați, potasiu 369 mg (18,5% VNR), sodiu 366 mg, 2400 mg creatină; 300–400 ml apă; 33 porții.
//   crema-de-orez-caramel-sarat (189): 45 g = 155,2 kcal, 33,4 g glucide (0,3 g zaharuri), 3,9 g proteine, 1,0 g fibre, 0,5 g grăsimi, 0,4 g sare; 150–200 ml apă sau lapte rece;
//     22 porții; aliment, nu supliment; poate conține urme de lapte, ou, soia, grâu, pește.
//   instant-oat-cream-800g-25-serv (63): făină de ovăz, apă fierbinte sau lapte, 1–3 minute; pagina NU afișează valorile nutriționale → nicio cifră folosită.
//   potassium-complex-80-caps (109): 3 capsule/zi = 324 mg potasiu (16,2% VNR) + 240 mg magneziu (63,9% VNR); nu sub 18 ani, sarcină, alăptare.
//   prime-whey-2000g (624): 24,4 g proteine / 30 g (Bourbon Vanilla). creatina-creapure (136): porție 5 g, 3–5 g pe zi; nu sub 18 ani.
// Mențiuni (text oficial RO citit azi: publications.europa.eu/resource/celex/32012R0432 și .../32015R0007):
//   „Soluțiile carbohidrați-electroliți cresc absorbția de apă în timpul exercițiilor fizice” – informație generală, NU pentru Cluster Bomb (osmolalitate nedeclarată).
//   „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată, care conduce la
//     oboseală musculară și la epuizarea depozitelor de glicogen din mușchiul scheletic” (introdusă în lista din Reg. 432/2012 prin Reg. (UE) 2015/7), cu condiția
//     de 4 g/kg din toate sursele, în primele 4 ore și nu mai târziu de 6 ore – redată ca informație despre glucide, nu ca efect al unui produs.
//   Potasiu → sistem muscular (18,5% și 16,2% VNR). Proteine → creșterea și menținerea masei musculare. Creatină → 3 g/zi.
// Studii verificate azi cu esummary + efetch (rezumat citit): 18202575 (Currell și Jeukendrup 2008), 24791914 (Jeukendrup 2014), 21660838 (Burke 2011),
//   25080121 (Furuyashiki 2014), 17277604 (Sawka 2007), 37096381 (Forbes 2023).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };
const RICE = { handle: 'crema-de-orez-caramel-sarat', title: 'Cremă de orez Prime Creamy Rice – caramel sărat, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/2_eca46c98-8128-47b9-bd0a-569154ae236b.jpg?v=1794828956' };
const REG2015 = '<a href="https://eur-lex.europa.eu/eli/reg/2015/7/oj" rel="noopener">Regulamentul (UE) 2015/7</a>';

const SHORT = shortBox([
  'La turele de sub o oră ajunge apa. De la 1–2,5 ore, ținta este de 30–60 g de carbohidrați pe oră; peste 2,5 ore, până la 90 g pe oră.',
  'Pe bicicletă poți și bea, și mânca: un bidon cu băutură de efort, unul cu apă, mâncare în buzunar.',
  'O porție de Cluster Bomb are 19,9 g de carbohidrați, deci la turele lungi restul vine din mâncare.',
  'După o tură grea, contează carbohidrații și proteinele de la masă.',
]);

const BODY = `<p><strong>Cele mai utile suplimente pentru ciclism sunt cele pe care le bei și le mănânci: o băutură cu carbohidrați și săruri minerale în bidon la turele de peste o oră, carbohidrați ușor de digerat înainte și după tură și proteine dacă mesele nu acoperă necesarul. Potasiul, magneziul și creatina au rost doar în anumite situații.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sportivi. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași calcule le poți face pe orice baton sau gel.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente pentru ciclism: răspunsul scurt, pe durata turei</a></li>
  <li><a href="#bidon">Ce pui în bidon la ture lungi</a></li>
  <li><a href="#hranire">Hrănirea pe bicicletă: câte grame pe oră și din ce</a></li>
  <li><a href="#inainte">Masa de dinaintea turei</a></li>
  <li><a href="#dupa">După tură: carbohidrați și proteine</a></li>
  <li><a href="#minerale-creatina">Potasiu, magneziu și creatină la cicliști</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente pentru ciclism: răspunsul scurt, pe durata turei</h2>
<p>Ce suplimente pentru ciclism îți trebuie depinde în primul rând de durata turei. Recomandările pentru sportivi indică 30–60 g de carbohidrați pe oră la eforturile lungi și până la 90 g pe oră peste 2,5 ore (${pubmed('21660838', 'Burke și colab., 2011')}).</p>
${table(['Durata turei', 'În bidon', 'În buzunar'], [
  ['sub o oră', 'apă', 'nimic'],
  ['1–2,5 ore', 'un bidon cu băutură de efort, unul cu apă', 'ceva mic, până la 30–60 g pe oră în total'],
  ['peste 2,5 ore', 'la fel, cu reumplere pe traseu', 'mâncare solidă, la intervale regulate'],
])}

${productBox(CB, 'Pentru bidon: 19,9 g de carbohidrați din Cluster Dextrin™ în porția de 30 g, 369 mg de potasiu (18,5% VNR) și 366 mg de sodiu.', 'Vezi Cluster Bomb')}

<h2 id="bidon">Ce pui în bidon la ture lungi</h2>
<p>La turele lungi pui în primul bidon o băutură cu carbohidrați și săruri minerale, iar în al doilea apă simplă. Colegiul American de Medicină Sportivă recomandă să nu pierzi peste 2% din greutatea corporală; cât transpiri afli cântărindu-te înainte și după tură (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<p>Pentru băuturile de acest tip există o mențiune autorizată: „Soluțiile carbohidrați-electroliți cresc absorbția de apă în timpul exercițiilor fizice” (${REG}). Ea este rezervată băuturilor cu o compoziție precisă, inclusiv o osmolalitate de 200–330 mOsm/kg, pe care eticheta Cluster Bomb nu o declară; nu folosim mențiunea pentru el.</p>
<p>O porție de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> (30 g) se amestecă cu 300–400 ml de apă și are 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu. Potasiul contribuie la funcționarea normală a sistemului muscular (${REG}).</p>
<p>Un studiu încrucișat, dublu-orb, a comparat 15 g de dextrină ciclică puternic ramificată cu maltodextrină, băute în timpul unui efort de anduranță. Efortul perceput a crescut mai puțin cu dextrina ciclică, la 30 și la 60 de minute (${pubmed('25080121', 'Furuyashiki și colab., 2014')}). Limitele: doză mică, iar autorii lucrau la producătorul ingredientului. Mai multe în articolul despre <a href="/blogs/news/dextrina-ciclica-vs-maltodextrina">dextrina ciclică</a>.</p>

<h2 id="hranire">Hrănirea pe bicicletă: câte grame pe oră și din ce</h2>
<p>Pe bicicletă, carbohidrații pot veni din lichid, din geluri sau din mâncare solidă; contează totalul pe oră. Un singur tip de carbohidrat se poate folosi până la aproximativ 60 g pe oră; ținta de 90 g pe oră, pentru eforturile foarte lungi, cere un amestec de carbohidrați, de exemplu glucoză și fructoză; la intensitate mică, cifrele scad (${pubmed('24791914', 'Jeukendrup, 2014')}).</p>
<p>Un studiu pe opt cicliști antrenați a comparat o băutură cu glucoză și fructoză (2:1) cu una doar cu glucoză, în două ore de pedalat urmate de o probă contra cronometru. Proba a fost terminată cu 8% mai repede cu amestecul (${pubmed('18202575', 'Currell și Jeukendrup, 2008')}). Limitele: opt bărbați, în laborator, la o doză mare (1,8 g pe minut).</p>
<p>Pe o tură de trei ore:</p>
<ul>
  <li><strong>Bidonul:</strong> o porție de Cluster Bomb aduce 19,9 g de carbohidrați. Doza de pe etichetă este o porție, deci nu o dublezi.</li>
  <li><strong>Buzunarul:</strong> restul până la 30–60 g pe oră vine din mâncare: banane, batoane, geluri, sandvișuri mici.</li>
  <li><strong>Ritmul:</strong> mănânci puțin și des, din prima oră, nu când ți se face foame.</li>
</ul>
<p>Recomandăm să încerci totul la antrenament, nu în ziua unei curse. Calculul complet este în <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamente de peste 90 de minute</a>.</p>

<h2 id="inainte">Masa de dinaintea turei</h2>
<p>Înainte de o tură lungă mănânci o masă cu carbohidrați, cu puține fibre și grăsimi dacă pleci în mai puțin de o oră. <a href="/products/crema-de-orez-caramel-sarat">Crema de orez Prime Creamy Rice</a> are, în porția de 45 g, 33,4 g de glucide, 1,0 g de fibre și 0,5 g de grăsimi; se prepară cu 150–200 ml de apă sau lapte rece, fără fierbere.</p>
<p>Dacă ai 2–3 ore până la plecare, merge și ovăzul: <a href="/products/instant-oat-cream-800g-25-serv">Instant Oat Cream</a> este o cremă din făină de ovăz, preparată cu apă fierbinte sau lapte. Comparația este în <a href="/blogs/news/crema-de-orez-vs-ovaz-instant">cremă de orez sau ovăz înainte de antrenament</a>, iar aromele în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>

<h2 id="dupa">După tură: carbohidrați și proteine</h2>
<p>După o tură lungă sau foarte intensă, primul lucru de pus la loc sunt carbohidrații. Mențiunea autorizată în UE spune: „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată, care conduce la oboseală musculară și la epuizarea depozitelor de glicogen din mușchiul scheletic” (${REG2015}, care a completat lista din ${REG}).</p>
<p>Condiția este mare: 4 g de glucide pe kilogram de greutate corporală, din toate sursele, începând din primele 4 ore și nu mai târziu de 6 ore după efort. La 70 kg înseamnă 280 g (calcul), adică mese adevărate, cu orez, paste, cartofi sau pâine. O porție de cremă de orez acoperă 33,4 g din total.</p>
<p>Proteinele contribuie la creșterea și la menținerea masei musculare (${REG}). O porție de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine (Bourbon Vanilla) și se poate amesteca în crema de orez. După turele scurte, o masă obișnuită ajunge; detalii în <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament</a>.</p>

<h2 id="minerale-creatina">Potasiu, magneziu și creatină la cicliști</h2>
<p>Potasiul și magneziul au rost când mănânci puține legume, fructe, leguminoase și semințe; creatina, când tura ta are sprinturi și accelerări repetate. <a href="/products/potassium-complex-80-caps">Potassium Complex</a> are, la doza zilnică de 3 capsule, 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR); se ia la masă și nu este recomandat sub 18 ani.</p>
<p>La creatină, mențiunea autorizată privește eforturile succesive, scurte și de mare intensitate, la 3 g pe zi (${REG}). O recenzie narativă notează că suplimentarea pare mai utilă în probele cu accelerări repetate și sprint final, cum sunt mountain bike-ul sau ciclismul pe pistă, că rezultatele la contra cronometru sunt amestecate și că creatina crește masa corporală (${pubmed('37096381', 'Forbes și colab., 2023')}). La <a href="/products/creatina-creapure">Creatina Creapure®</a>, doza zilnică de pe etichetă este de 3–5 g.</p>

${productBox(RICE, 'Aliment, nu supliment: porția de 45 g are 33,4 g de glucide, 3,9 g de proteine și 155,2 kcal. Se prepară rece; 22 de porții în tub.', 'Vezi crema de orez')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente sunt utile la ciclism?</h3>
<p>O băutură cu carbohidrați și săruri minerale la turele de peste o oră, carbohidrați ușor de digerat înainte și după tură și proteine, dacă nu ajungi la necesar din mâncare. Potasiul și magneziul au rost când aportul e mic, iar creatina la probele cu sprinturi repetate.</p>
<h3>Ce bei pe bicicletă la ture lungi?</h3>
<p>Un bidon cu o băutură cu carbohidrați și săruri minerale și un bidon cu apă. O porție de Cluster Bomb se amestecă cu 300–400 ml de apă și aduce 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu. Bei câteva înghițituri la 10–15 minute.</p>
<h3>Câți carbohidrați pe oră la ciclism?</h3>
<p>Între 30 și 60 g pe oră la turele de 1–2,5 ore și până la 90 g pe oră la cele mai lungi, din băutură și mâncare la un loc (${pubmed('21660838', 'Burke și colab., 2011')}).</p>
<h3>Ce mănânci după o tură lungă cu bicicleta?</h3>
<p>O masă cu carbohidrați și proteine. Mențiunea autorizată în UE pentru glucide cere 4 g pe kilogram de greutate corporală, din toate sursele, în primele 4–6 ore după un efort foarte intens sau de lungă durată.</p>
`;

const SOURCES = sources([
  src('Burke LM și colab. Carbohydrates for training and competition. J Sports Sci. 2011;29 Suppl 1:S17-27.', '21660838', '10.1080/02640414.2011.585473'),
  src('Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. Sports Med. 2014;44 Suppl 1:S25-33.', '24791914', '10.1007/s40279-014-0148-z'),
  src('Currell K, Jeukendrup AE. Superior endurance performance with ingestion of multiple transportable carbohydrates. Med Sci Sports Exerc. 2008;40(2):275-81.', '18202575', '10.1249/mss.0b013e31815adf19'),
  src('Furuyashiki T și colab. Effects of ingesting highly branched cyclic dextrin during endurance exercise on rating of perceived exertion and blood components associated with energy metabolism. Biosci Biotechnol Biochem. 2014;78(12):2117-9.', '25080121', '10.1080/09168451.2014.943654'),
  src('American College of Sports Medicine; Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  src('Forbes SC și colab. Creatine supplementation and endurance performance: surges and sprints to win the race. J Int Soc Sports Nutr. 2023;20(1):2204071.', '37096381', '10.1080/15502783.2023.2204071'),
  SRC_REG432,
  'Regulamentul (UE) 2015/7 al Comisiei – autorizarea mențiunii de sănătate pentru glucide după efort. <a href="https://eur-lex.europa.eu/eli/reg/2015/7/oj" rel="noopener">EUR-Lex</a>',
]);

const RELATED = related([
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Câți carbohidrați pe oră și cât bei când efortul trece de o oră și jumătate.' },
  { handle: 'crema-de-orez-vs-ovaz-instant', title: 'Cremă de orez sau ovăz înainte de antrenament: ce alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-genuflexiune-instant-oats-2.jpg?v=1796655175', summary: 'Cât timp ai până la efort decide între crema de orez și ovăzul instant.' },
]);

const META = {
  handle: 'suplimente-pentru-ciclism',
  title: 'Suplimente pentru ciclism: ce bei și ce mănânci pe bicicletă',
  seoTitle: 'Suplimente pentru ciclism: ce bei la ture lungi',
  seoDesc: 'Suplimente pentru ciclism: ce pui în bidon la ture lungi, câți carbohidrați pe oră, ce mănânci înainte și după tură, când au rost potasiul și creatina.',
  summary: 'La ciclism sunt utile mai ales o băutură cu carbohidrați și săruri minerale în bidon la turele de peste o oră (30–60 g de carbohidrați pe oră, până la 90 g peste 2,5 ore), carbohidrați ușor de digerat înainte și după tură și proteine dacă mesele nu acoperă necesarul. Potasiul, magneziul și creatina au rost doar în anumite situații.',
  keyword: 'suplimente pentru ciclism',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-ciclism'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente sunt utile la ciclism?', 'Ce bei pe bicicletă la ture lungi?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['crampe', 'energie rapid', 'sursă de energie', 'sursă de carbohidra', 'refacere musculară', 'accelereaz', 'cel mai bun', 'febr'], ['reface', 'energie', 'cramp']);
