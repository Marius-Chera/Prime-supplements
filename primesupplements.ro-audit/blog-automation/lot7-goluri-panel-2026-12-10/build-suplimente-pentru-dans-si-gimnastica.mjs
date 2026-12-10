// Lotul 7 (10.12.2026), extinderea a doua, nr. 88: articol NOU „Suplimente pentru dans și gimnastică”.
// Întrebare obligatorie în FAQ: „Ce suplimente recomanzi pentru dansatori și gimnaști?” + 3 variante.
// Dublură verificată (Admin API + 404 live, 10.12): handle-ul nu există; niciun articol cu „dans” sau „gimnast” în titlu.
// REGULI SPECIALE (din mesaj și din brief): nicio vorbă despre scăderea în greutate, greutate „ideală”, procent de grăsime sau calorii; la minori:
//   etichetele citate exact, mâncare, somn, medic; tulburările de alimentație: doar trimitere la medic, fără detalii. Din rezumatele citite NU s-au preluat
//   cifrele despre greutate, grăsime corporală sau praguri de energie. Fără link spre articole despre obiective de greutate.
//   Casetele de produs sunt marcate „pentru adulți”. Fără școli, trupe, cluburi, competiții sau sportivi reali.
// Unghi: ce cere activitatea – antrenamente și repetiții lungi, în sală (fără soare), precizie și coordonare, vârste mici.
// Fapte de produs (Admin API în citire, 10.12.2026; toate ACTIVE):
//   prime-whey-2000g (stoc 624): „supliment alimentar pentru adulți”; 30 g cu 150–200 ml apă sau lapte; 1–4 porții pe zi; 24,4 g proteine / 30 g
//     (Bourbon Vanilla); „nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare”.
//   vitamina-d3-k2 (902): 100 µg (4000 UI) D3 + 100 µg K2 MK-7 pe capsulă; o capsulă o dată la 2 zile, la o masă cu grăsimi; conține soia;
//     „a nu se consuma de către copii, femeile însărcinate sau care alăptează, fără avizul medicului”; anticoagulante → medic.
//   magneziu-bisglicinat-80-caps (721): 3 capsule pe zi ≈ 64,5% VNR; pagina: „pentru sportivi și adulți activi”; fără altă atenționare de vârstă decât
//     „a nu se lăsa la îndemâna și la vederea copiilor mici”.
//   creatina-creapure: „nu se recomandă persoanelor cu vârsta sub 18 ani” (verificat azi de build-urile-pereche din lot; aici doar pomenită, fără link de produs).
// Mențiuni (text oficial RO citit azi din Reg. 432/2012, publications.europa.eu/resource/celex/32012R0432):
//   „Vitamina D contribuie la menținerea sănătății sistemului osos”; „Vitamina D contribuie la menținerea funcției normale a sistemului muscular”;
//   „Proteinele contribuie la menținerea masei musculare”; „Magneziul contribuie la funcționarea normală a sistemului muscular”;
//   „Magneziul contribuie la reducerea oboselii și extenuării”; creatină: 3 g/zi, eforturi succesive, scurte, de mare intensitate.
// Studii verificate azi cu esummary + efetch (rezumat citit): 24013282 (Sousa 2013, fără DOI), 39770914 (Rigoli 2024, 12 studii), 23379989 (Wolman 2013,
//   19 balerini), 18332692 (Lovell 2008, 18 gimnaste de 10–17 ani), 34207034 (Villa 2021, 30 de gimnaste), 25433260 (Brown și Wyon 2014, 334 de dansatori),
//   42325513 (Vela-Andreu 2026, 22 de studii), 37752011 (Mountjoy 2023, consensul CIO). Citit și nefolosit: 36960692 (Brooks 2023, creatină, 13 dansatoare).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const D3 = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1795913995' };

const SHORT = shortBox([
  'Dansul și gimnastica înseamnă ore multe de antrenament în sală; studiile găsesc des un aport de energie sub cât cere antrenamentul.',
  'Punctul de pornire este mâncarea suficientă, cu un specialist; suplimentele acoperă doar ce lipsește.',
  'La adulți au sens vitamina D (antrenament în interior), proteina din zer când mesele sunt departe și, uneori, magneziul.',
  'La copii și adolescenți: mâncare, somn și medicul; suplimentele noastre sunt pentru adulți.',
]);

const BODY = `<p><strong>Pentru dansatori și gimnaști adulți, suplimentele care merită discutate sunt puține: vitamina D, pentru că antrenamentul se face în sală, o proteină din zer când mesele sunt departe de repetiții și, dacă mâncarea nu îl acoperă, magneziul. Studiile pun pe primul loc mâncarea suficientă. La copii și adolescenți decid părinții și medicul, nu eticheta unui supliment.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Suplimentele noastre sunt pentru adulți.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente pentru dans și gimnastică: răspunsul scurt</a></li>
  <li><a href="#ce-cere">Ce cer dansul și gimnastica</a></li>
  <li><a href="#mancarea">Mâncarea suficientă, înaintea oricărui supliment</a></li>
  <li><a href="#vitamina-d">Vitamina D la cei care se antrenează în sală</a></li>
  <li><a href="#proteine">Proteinele în zilele cu repetiții lungi</a></li>
  <li><a href="#restul">Magneziu, fier, calciu, creatină</a></li>
  <li><a href="#minori">Copii și adolescenți</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente pentru dans și gimnastică: răspunsul scurt</h2>
<p>La adulți, lista este scurtă și pornește de la ce lipsește din mâncare.</p>
${table(['Nutrient', 'Ce arată studiile pe dansatori și gimnaști', 'Ce facem cu el'], [
  ['Vitamina D', 'niveluri mici, mai ales iarna, la cei care se antrenează în interior', 'analiză, apoi doza de pe etichetă; la adulți'],
  ['Proteine', 'recomandare de 1,2–1,7 g pe kilogram corp pe zi', 'din mâncare; pudra doar când masa e departe'],
  ['Fier și calciu', 'nutrienții cu cele mai dese probleme de aport', 'mâncare și analize, cu medicul'],
  ['Magneziu', 'nu am găsit studii făcute pe dansatori', 'doar dacă mănânci puține surse'],
  ['Creatină', 'fără beneficii constante de performanță la dansatori', 'nu e punctul de pornire; nu sub 18 ani'],
])}

${productBox(WHEY, 'Pentru adulți. Proteină din concentrat de zer: 24,4 g de proteine la porția de 30 g (Bourbon Vanilla). Proteinele contribuie la menținerea masei musculare.', 'Vezi Prime Whey')}

<h2 id="ce-cere">Ce cer dansul și gimnastica</h2>
<p>Dansul și gimnastica cer ore multe de antrenament, aproape numai în sală, cu precizie până la ultimul exercițiu, iar practicanții sunt adesea foarte tineri.</p>
<p>O recenzie despre nutriția dansatorilor notează că există puțină cercetare făcută chiar pe dans, așa că multe recomandări sunt împrumutate de la alte persoane active (${pubmed('24013282', 'Sousa și colab., 2013')}). Autorii recomandă 3–5 g de carbohidrați și 1,2–1,7 g de proteine pe kilogram corp pe zi și atenție la lichide și la carbohidrați în timpul antrenamentului, pentru atenție, motivație și control motor.</p>
<p>Practic, la o repetiție de câteva ore ai nevoie de apă și de o gustare mică, nu de o băutură specială.</p>

<h2 id="mancarea">Mâncarea suficientă, înaintea oricărui supliment</h2>
<p>Problema găsită cel mai des în studii nu este lipsa unui supliment, ci faptul că se mănâncă mai puțin decât cere antrenamentul. O sinteză a 12 studii pe dansatori profesioniști și în formare a găsit, la cei în formare, un aport de energie sub consum; fierul și calciul au fost micronutrienții cu cele mai dese probleme (${pubmed('39770914', 'Rigoli și colab., 2024')}).</p>
<p>La gimnastică ritmică, un studiu pe 30 de sportive a ajuns la o concluzie apropiată: adolescentele nu mâncau zilnic câtă energie le trebuia, iar aportul de calciu și de vitamina D era foarte mic (${pubmed('34207034', 'Villa și colab., 2021')}).</p>
<p>Consensul Comitetului Internațional Olimpic din 2023 descrie efectele asupra sănătății și performanței atunci când aportul de energie rămâne mult timp sub cât cere efortul, la fete și la băieți (${pubmed('37752011', 'Mountjoy și colab., 2023')}). Evaluarea o face medicul, nu un supliment.</p>
<p>Dacă mâncarea a devenit o sursă de teamă sau de tensiune, pentru tine sau pentru copilul tău, vorbește cu medicul de familie sau cu un medic de medicină sportivă. Recenziile despre dans recomandă ca planul alimentar să fie făcut cu un specialist calificat.</p>

<h2 id="vitamina-d">Vitamina D la cei care se antrenează în sală</h2>
<p>Vitamina D este suplimentul cel mai bine justificat aici, pentru că pielea o produce la soare, iar antrenamentul se face în interior. La 19 balerini profesioniști, nivelul mediu din sânge a fost de 14,9 ng/ml iarna și de 23,9 ng/ml vara (${pubmed('23379989', 'Wolman și colab., 2013')}).</p>
<p>Într-un program de gimnastică de performanță, 15 din 18 sportive de 10–17 ani aveau un nivel sub pragul folosit atunci pentru sănătatea oaselor, iar 13 aveau și un aport de calciu sub cel recomandat vârstei (${pubmed('18332692', 'Lovell, 2008')}). Ambele studii sunt mici.</p>
<p>Mențiunile autorizate în UE: „Vitamina D contribuie la menținerea sănătății sistemului osos” și „Vitamina D contribuie la menținerea funcției normale a sistemului muscular” (${REG}). Mai mult în <a href="/blogs/news/vitamina-d-functia-musculara-sportivi">vitamina D și funcția musculară</a>.</p>
<p>La adulți, <a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a> are 100 µg (4000 UI) de vitamina D3 și 100 µg de vitamina K2 pe capsulă, cu doza de pe etichetă de o capsulă o dată la 2 zile, la o masă cu grăsimi. Eticheta spune că produsul nu se consumă de către copii, femei însărcinate sau care alăptează fără avizul medicului. Întâi analiza: <a href="/blogs/news/cata-vitamina-d-zi-doze-analize-greseli">câtă vitamina D se ia pe zi</a>.</p>

<h2 id="proteine">Proteinele în zilele cu repetiții lungi</h2>
<p>Proteinele se iau în primul rând din mâncare; pudra are rost când între repetiție și următoarea masă trec ore. Proteinele contribuie la menținerea masei musculare (${REG}).</p>
<p>O porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine (Bourbon Vanilla) și se amestecă cu 150–200 ml de apă sau lapte. Este un supliment alimentar pentru adulți; eticheta nu o recomandă copiilor și femeilor în perioada de sarcină sau alăptare. Restul: colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>.</p>

<h2 id="restul">Magneziu, fier, calciu, creatină</h2>
<p>Într-un sondaj pe 334 de dansatori din 53 de țări, 48% luau regulat suplimente și se bazau mai ales pe recomandările colegilor, nu pe sfatul unui specialist (${pubmed('25433260', 'Brown și Wyon, 2014')}). O recenzie sistematică a 22 de studii conchide că folosirea este răspândită, dar dovezile de beneficiu sunt limitate (${pubmed('42325513', 'Vela-Andreu și colab., 2026')}).</p>
<ul>
  <li><strong>Magneziu.</strong> Nu am găsit studii făcute pe dansatori sau gimnaști. Mențiunile nutrientului: „Magneziul contribuie la funcționarea normală a sistemului muscular” și „Magneziul contribuie la reducerea oboselii și extenuării” (${REG}). Pentru adulții care mănâncă puține legume, leguminoase și semințe: <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat</a>, 3 capsule pe zi; vezi <a href="/blogs/news/magneziu-sportivi-cat-iei-eticheta">magneziul la sportivi</a>.</li>
  <li><strong>Fier.</strong> Se ia doar după analize, la recomandarea medicului. Cum se combină la masă: <a href="/blogs/news/vitamina-c-fierul-iei-impreuna">fierul și vitamina C</a>.</li>
  <li><strong>Calciu.</strong> Vine din lactate și din alte alimente.</li>
  <li><strong>Creatină.</strong> Mențiunea autorizată privește eforturile succesive, scurte și de mare intensitate, la 3 g pe zi, la adulți. În recenzia de mai sus, la dansatori nu a adus beneficii constante de performanță. Eticheta creatinei noastre nu o recomandă sub 18 ani.</li>
</ul>

<h2 id="minori">Copii și adolescenți</h2>
<p>La copiii și adolescenții care fac dans sau gimnastică, răspunsul este mâncare, somn și medic, nu suplimente. Suplimentele noastre sunt pentru adulți, iar etichetele o spun: Prime Whey „nu se recomandă copiilor”, Vitamina D3 + K2 nu se consumă de către copii fără avizul medicului, iar creatina nu se recomandă sub 18 ani.</p>
<p>Dacă cineva recomandă un supliment, întrebați întâi medicul pediatru sau medicul de medicină sportivă; tot el cere și interpretează analizele.</p>

${productBox(D3, 'Pentru adulți. O capsulă are 100 µg (4000 UI) de vitamina D3 și 100 µg de vitamina K2 (MK-7); doza de pe etichetă: o capsulă o dată la 2 zile. Vitamina D contribuie la menținerea sănătății sistemului osos. Conține soia.', 'Vezi Vitamina D3 + K2')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru dansatori și gimnaști?</h3>
<p>La adulți: vitamina D, de preferat după o analiză, o proteină din zer când mesele sunt departe de repetiții și magneziu doar dacă mâncarea nu îl acoperă. Înaintea lor stă mâncarea suficientă. La minori decide medicul.</p>
<h3>Au nevoie dansatorii de vitamina D?</h3>
<p>Mulți au niveluri mici, pentru că se antrenează în interior (${pubmed('23379989', 'Wolman și colab., 2013')}). Dacă ai nevoie și tu îți arată o analiză.</p>
<h3>Pot lua copiii care fac gimnastică suplimente?</h3>
<p>Suplimentele noastre sunt pentru adulți. La un copil, mâncarea și somnul vin primele; orice supliment se ia doar la recomandarea medicului.</p>
<h3>Este bună proteina din zer pentru dansatori?</h3>
<p>Este o sursă comodă de proteine pentru adulți, când masa e departe; recenzia din 2026 nu a găsit beneficii constante de performanță la dansatori (${pubmed('42325513', 'Vela-Andreu și colab., 2026')}).</p>`;

const SOURCES = sources([
  'Sousa M, Carvalho P, Moreira P, Teixeira VH. Nutrition and nutritional issues for dancers. Med Probl Perform Art. 2013;28(3):119-23. <a href="https://pubmed.ncbi.nlm.nih.gov/24013282/" rel="noopener">PubMed 24013282</a>',
  src('Rigoli A și colab. What Do We Know About the Energy Status and Diets of Pre-Professional and Professional Dancers: A Scoping Review. Nutrients. 2024;16(24):4293.', '39770914', '10.3390/nu16244293'),
  src('Villa M și colab. Body Composition, Dietary Intake and the Risk of Low Energy Availability in Elite-Level Competitive Rhythmic Gymnasts. Nutrients. 2021;13(6):2083.', '34207034', '10.3390/nu13062083'),
  src('Mountjoy M și colab. 2023 International Olympic Committee\'s (IOC) consensus statement on Relative Energy Deficiency in Sport (REDs). Br J Sports Med. 2023;57(17):1073-1097.', '37752011', '10.1136/bjsports-2023-106994'),
  src('Wolman R și colab. Vitamin D status in professional ballet dancers: winter vs. summer. J Sci Med Sport. 2013;16(5):388-91.', '23379989', '10.1016/j.jsams.2012.12.010'),
  src('Lovell G. Vitamin D status of females in an elite gymnastics program. Clin J Sport Med. 2008;18(2):159-61.', '18332692', '10.1097/JSM.0b013e3181650eee'),
  src('Brown D, Wyon M. An international study on dietary supplementation use in dancers. Med Probl Perform Art. 2014;29(4):229-34.', '25433260', '10.21091/mppa.2014.4045'),
  src('Vela-Andreu M și colab. Dietary supplement and medication use in professional and pre-professional dancers: widespread use but limited evidence of benefit – a systematic review. Front Nutr. 2026;13:1850279.', '42325513', '10.3389/fnut.2026.1850279'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'vitamina-d-functia-musculara-sportivi', title: 'Vitamina D și funcția musculară la sportivi: ce spun studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-vitamina-d-functia-musculara-sportivi.jpg?v=1795323916', summary: 'Mențiunea autorizată în UE și ce au găsit meta-analizele pe sportivi.' },
  { handle: 'magneziu-sportivi-cat-iei-eticheta', title: 'Magneziul la sportivi: cât iei și ce verifici pe etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-sportivi-cat-iei-eticheta.jpg?v=1792695730', summary: 'Cât magneziu are o capsulă și cum citești procentul din VNR.' },
]);

const META = {
  handle: 'suplimente-pentru-dans-si-gimnastica',
  title: 'Suplimente pentru dans și gimnastică: ce are rost',
  seoTitle: 'Suplimente pentru dans și gimnastică: ce are rost',
  seoDesc: 'Suplimente pentru dansatori și gimnaști: ce arată studiile despre vitamina D, proteine și magneziu la adulți și ce faci la copii și adolescenți.',
  summary: 'Pentru dansatorii și gimnaștii adulți merită discutate puține suplimente: vitamina D, pentru că antrenamentul se face în sală, o proteină din zer când mesele sunt departe de repetiții și magneziul, dacă mâncarea nu îl acoperă. Studiile pun pe primul loc mâncarea suficientă; la copii și adolescenți decid părinții și medicul.',
  keyword: 'suplimente pentru dansatori și gimnaști',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-dans-gimnastica'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru dansatori și gimnaști?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['siluet', 'ideal', 'kcal', 'calori', 'grăsime corporal', 'kilograme', 'cântar', 'dietă de', 'regim', 'anorex', 'bulim', 'subponder', 'cel mai bun', 'energie rapid', 'crampe', 'febră', 'imunit', 'accident', 'products/creatina', 'products/nitrox', 'products/combat'], ['greutate', 'energie', 'imunit', 'cramp']);
