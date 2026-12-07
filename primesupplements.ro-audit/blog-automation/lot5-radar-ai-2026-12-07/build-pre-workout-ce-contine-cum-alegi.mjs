// Lotul 5 (7.12.2026), Radar AI: „Ce conține un pre-workout?”, „Care este cel mai bun pre-workout disponibil în România?”,
// „Pre-workout cu cofeină sau fără cofeină?”. Articol NOU: ghid de ingrediente + doze din studii față de etichetă + cum alegi.
// Anti-canibalizare (verificat 7.12): cum-alegi-un-pre-workout și pre-workout-ce-este-cum-se-ia dau 301 (nepublicate/redirecționate);
//   ce-este-un-pre-workout-fara-cofeina, pre-workout-nu-mai-are-efect, beta-alanina-cum-sa-citesti-eticheta-suplimente,
//   pre-workout-cu-creatina, glicerol-culturism-pompare-musculara dau 200 și sunt doar legate, nu repetate.
// Fapte de produs (Admin API, doar citire, 7.12.2026; toate ACTIVE):
//   nitrox (Nitrox 3D, 500 g, 25 porții de 20 g): cafeină 200 mg, L-citrulină 6000 mg, AAKG 4420 mg, tri-creatină citrat 2000 mg,
//     beta-alanină 2000 mg, taurină 1500 mg, L-tirozină 1000 mg, L-teanină 400 mg; 250–300 ml apă rece, cu 20–30 min înainte;
//     prima dată jumătate de porție (10 g); nu sub 18 ani, sarcină, alăptare, sensibili la cafeină; nu cu cafea/energizante.
//   nitrox-no-stim (660 g, 30 porții de 22 g): cafeina și sinefrina nu apar în listă; BCAA 2:1:1 4000 mg, L-citrulină 3753 mg,
//     creatină monohidrată 2200 mg, AAKG 2000 mg, sfeclă roșie 1500 mg, beta-alanină 1000 mg, taurină 1000 mg,
//     glicerol monostearat 770 mg, citicolină 200 mg (nu pentru copii); 300–400 ml apă.
//   combat-pro (500 g, 22 porții de 22 g): cafeină 300 mg + sinefrină 30 mg; 1 porție pe zi, cu 30 min înainte.
//   combat-pro-2-0-660g-30-serv (660 g, 30 porții de 22 g): cafeina nu apare, sinefrină 45 mg (nu e „fără stimulente”),
//     glicerol monostearat 2000 mg.
// Mențiuni: cafeina, citrulina, beta-alanina, taurina, glicerolul nu au mențiuni autorizate; creatina da (Reg. 432/2012, 3 g/zi) –
//   o porție de No-Stim are 2200 mg, deci mențiunea NU se aplică produsului singur (scris ca atare).
// Studii verificate azi (esummary + efetch abstract): 30895562 (Trexler 2019, citrulină), 26175657 (Trexler 2015, beta-alanină),
//   20092365 (van Rosendal 2010, glicerol), 28605236 (Verster 2018, reperele EFSA pentru cafeină); recitite din bibliotecă:
//   33388079 (Guest 2021), 34039357 (Kurtz 2021). Verificate dar nefolosite: 30089501, 31014016, 34010809, 27797728, 31977835.
// EFSA: opinia din 2015 (doi:10.2903/j.efsa.2015.4102, titlu/revistă confirmate prin Crossref) NU a putut fi deschisă (403);
//   cifrele 400 mg/zi adulți și 3 mg/kg/zi copii și adolescenți sunt luate din rezumatul PubMed 28605236, care le atribuie EFSA.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const STIM = { handle: 'nitrox', title: 'Supliment pre-antrenament Nitrox 3D – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_NITROX3D_Cherry_500g_front.jpg?v=1794828862' };
const NOSTIM = { handle: 'nitrox-no-stim', title: 'Pre-workout fără stimulente Nitrox No-Stim, 660 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH325.jpg?v=1794829000' };

const SHORT = shortBox([
  'Un pre-workout conține de obicei cafeină, L-citrulină, beta-alanină și taurină; unele formule au și creatină sau glicerol.',
  'Eticheta bună arată miligramele fiecărui ingredient pe porție; la un „amestec proprietar” vezi doar totalul.',
  'Cu cafeină sau fără: aduni cafeina din toată ziua. Reperul EFSA pentru adultul sănătos este 400 mg pe zi, din toate sursele.',
  'Nitrox 3D are 200 mg de cafeină pe porție; Nitrox No-Stim nu are cafeină și nici sinefrină în lista de ingrediente.',
]);

const BODY = `<p><strong>Un pre-workout conține de obicei cafeină, L-citrulină, beta-alanină și taurină, uneori și creatină sau glicerol, într-o pudră pe care o bei înainte de antrenament. Unul bun se alege după etichetă: fiecare ingredient are doza scrisă în miligrame, cafeina pe porție se potrivește cu toleranța ta, iar atenționările sunt clare.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente pre-workout. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-contine">Ce conține un pre-workout</a></li>
  <li><a href="#doze">Dozele din studii față de ce scrie pe etichetă</a></li>
  <li><a href="#eticheta">Cum citești eticheta: doze declarate sau amestec proprietar</a></li>
  <li><a href="#cu-sau-fara">Pre-workout cu cafeină sau fără cafeină</a></li>
  <li><a href="#cine-nu">Cine nu ar trebui să ia un pre-workout cu cafeină</a></li>
  <li><a href="#cum-alegi">Cum alegi un pre-workout bun: 5 verificări</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-contine">Ce conține un pre-workout</h2>
<p>Un pre-workout este un amestec de mai multe ingrediente, iar șase dintre ele apar cel mai des: cafeina, L-citrulina, beta-alanina, taurina, creatina și glicerolul. Tabelul arată cât are o porție din două produse ale noastre, unul cu stimulente și unul fără.</p>
${table(['Ingredient', 'Ce este', 'Nitrox 3D (porție de 20 g)', 'Nitrox No-Stim (porție de 22 g)'], [
  ['Cafeină', 'stimulent', '200 mg', 'nu apare în lista de ingrediente'],
  ['L-citrulină', 'aminoacid neesențial; pe unele etichete apare ca citrulină malat', '6000 mg (L-citrulină, nu malat)', '3753 mg'],
  ['Beta-alanină', 'aminoacid; poate da furnicături trecătoare pe piele', '2000 mg', '1000 mg'],
  ['Taurină', 'aminoacid care se găsește și în carne și pește', '1500 mg', '1000 mg'],
  ['Creatină', 'singurul ingredient din listă cu mențiune de sănătate autorizată în UE', '2000 mg tri-creatină citrat', '2200 mg creatină monohidrată'],
  ['Glicerol', 'apare de obicei ca glicerol monostearat', 'nu este în cantitățile declarate', '770 mg glicerol monostearat'],
])}
<p>Lista completă de ingrediente este pe pagina fiecărui produs, de exemplu la <a href="/products/nitrox">Nitrox 3D</a>.</p>

${productBox(STIM, 'Pre-workout cu cafeină: 200 mg de cafeină, 6000 mg L-citrulină, 2000 mg beta-alanină și 1500 mg taurină pe porția de 20 g. Tub de 500 g, 25 de porții, 4 arome.', 'Vezi Nitrox 3D')}

<h2 id="doze">Dozele din studii față de ce scrie pe etichetă</h2>
<p>Dozele din studii sunt un reper pentru etichetă, nu o promisiune: în UE, dintre aceste ingrediente doar creatina are o mențiune de sănătate autorizată.</p>
<ul>
  <li><strong>Cafeină:</strong> poziția Societății Internaționale de Nutriție Sportivă (ISSN) notează că studiile au folosit de regulă 3–6 mg pe kilogram de greutate, că răspunsul diferă de la om la om și că dozele de 9 mg/kg vin cu multe efecte nedorite (${pubmed('33388079', 'Guest și colab., 2021')}). La 70 kg, 3 mg/kg înseamnă 210 mg.</li>
  <li><strong>L-citrulină:</strong> o meta-analiză pe 12 studii, cu 198 de participanți și doze de cel puțin 3 g, a găsit un efect mic; niciun studiu luat separat nu a arătat singur o diferență clară (${pubmed('30895562', 'Trexler și colab., 2019')}).</li>
  <li><strong>Beta-alanină:</strong> poziția ISSN vorbește despre 4–6 g pe zi, cel puțin 2–4 săptămâni, cu furnicături ca singur efect secundar raportat (${pubmed('26175657', 'Trexler și colab., 2015')}). Contează totalul zilnic pe săptămâni, nu o singură porție.</li>
  <li><strong>Taurină:</strong> o recenzie a 19 studii, cu doze de la sub 1 g până la 6 g, a găsit rezultate puține și variate, fără o concluzie fermă (${pubmed('34039357', 'Kurtz și colab., 2021')}).</li>
  <li><strong>Creatină:</strong> mențiunea autorizată spune „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, cu efect la un consum zilnic de 3 g (${REG}). O porție de Nitrox No-Stim are 2200 mg, deci singură nu ajunge la 3 g; vezi ghidul <a href="/blogs/news/pre-workout-cu-creatina">pre-workout cu creatină</a>.</li>
  <li><strong>Glicerol:</strong> ghidurile pentru sportivii de anduranță descriu 1,2 g de glicerol pe kilogram, cu 26 ml de lichid pe kilogram, pentru hidratare înaintea efortului (${pubmed('20092365', 'van Rosendal și colab., 2010')}). Este alt context decât glicerolul monostearat dintr-un pre-workout de sală.</li>
</ul>

<h2 id="eticheta">Cum citești eticheta: doze declarate sau amestec proprietar</h2>
<p>O etichetă cu doze declarate scrie câte miligrame are fiecare ingredient pe porție; un „amestec proprietar” (proprietary blend) dă doar gramajul total al amestecului. În al doilea caz nu ai ce compara.</p>
<ol>
  <li><strong>Caută tabelul cu „cantități per porție”</strong>, cu miligrame pentru fiecare ingredient activ.</li>
  <li><strong>Verifică mărimea porției:</strong> la produsele noastre, 20–22 g de pudră.</li>
  <li><strong>Citește forma ingredientului:</strong> „L-citrulină” și „citrulină malat” nu sunt același lucru.</li>
  <li><strong>Uită-te la ordinea din listă:</strong> ingredientele se scriu în ordinea descrescătoare a cantității (${REG1169}).</li>
  <li><strong>Caută rândul despre cafeină:</strong> atenționarea „Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate” și cantitatea pe porție.</li>
</ol>
<p>Un exemplu pas cu pas: <a href="/blogs/news/beta-alanina-cum-sa-citesti-eticheta-suplimente">beta-alanina și citirea etichetei</a>.</p>

<h2 id="cu-sau-fara">Pre-workout cu cafeină sau fără cafeină</h2>
<p>Alegi cu cafeină dacă o tolerezi și te antrenezi dimineața sau la prânz; alegi fără cafeină dacă te antrenezi seara, ești sensibil la stimulente sau ai deja cafelele zilei. „Fără cafeină” nu înseamnă automat „fără stimulente”: citește și rândul despre sinefrină.</p>
${table(['Produs', 'Cafeină pe porție', 'Sinefrină pe porție', 'Porții în tub'], [
  ['<a href="/products/nitrox">Nitrox 3D</a>, 500 g', '200 mg', 'nu este în cantitățile declarate', '25'],
  ['<a href="/products/combat-pro">Combat Pro cu cafeină</a>, 500 g', '300 mg', '30 mg', '22'],
  ['<a href="/products/combat-pro-2-0-660g-30-serv">Combat Pro 2.0</a>, 660 g', 'nu apare în lista de ingrediente', '45 mg (nu este un produs fără stimulente)', '30'],
  ['<a href="/products/nitrox-no-stim">Nitrox No-Stim</a>, 660 g', 'nu apare în lista de ingrediente', 'nu apare în lista de ingrediente', '30'],
])}
<p>Mai multe în <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ce este un pre-workout fără cofeină</a> și în <a href="/blogs/news/pre-workout-nu-mai-are-efect">de ce simți altfel aceeași doză de pre-workout</a>.</p>

<h2 id="cine-nu">Cine nu ar trebui să ia un pre-workout cu cafeină</h2>
<p>Un pre-workout cu cafeină nu este pentru copii și adolescenți, femei însărcinate sau care alăptează și persoane sensibile la cafeină. Dacă ai hipertensiune, o afecțiune cardiacă sau urmezi un tratament, vorbești întâi cu medicul.</p>
<p>Reperele Autorității Europene pentru Siguranța Alimentară (EFSA) sunt 400 mg de cafeină pe zi pentru adultul sănătos, din toate sursele, și 3 mg pe kilogram pe zi pentru copii și adolescenți, așa cum le rezumă o recenzie a consumului de cafeină (${pubmed('28605236', 'Verster și Koenig, 2018')}).</p>
<p>Calculul practic: o porție de Nitrox 3D are 200 mg, jumătate din reperul zilnic, și se bea cu 20–30 de minute înainte de antrenament. O porție de Combat Pro are 300 mg, deci îți mai rămân 100 mg pentru cafea, ceai și energizante. Recomandăm o singură porție pe zi, iar prima dată jumătate de porție, cum scrie pe eticheta Nitrox 3D.</p>

<h2 id="cum-alegi">Cum alegi un pre-workout bun: 5 verificări</h2>
<p>Un pre-workout bun este cel a cărui etichetă o înțelegi și care se potrivește cu ora antrenamentului și cu toleranța ta la cafeină.</p>
<ol>
  <li><strong>Doze declarate</strong> pentru fiecare ingredient activ.</li>
  <li><strong>Cafeina pe porție</strong>, adunată cu restul zilei, sub reperul de 400 mg.</li>
  <li><strong>Alte stimulente</strong> (sinefrină) trecute cu cantitatea lor.</li>
  <li><strong>Atenționările:</strong> vârstă, sarcină, alăptare, combinații de evitat.</li>
  <li><strong>Porțiile din tub:</strong> 25 de porții înseamnă 25 de antrenamente.</li>
</ol>
<p>La sportivii cu care lucrăm vedem des aceeași greșeală: două porții „ca să se simtă”. Rămâi la porția de pe etichetă. Pentru antrenamentele de seară, alegerea firească este <a href="/products/nitrox-no-stim">Nitrox No-Stim</a>.</p>

${productBox(NOSTIM, 'Fără cafeină și fără sinefrină în lista de ingrediente: 3753 mg L-citrulină, 2200 mg creatină monohidrată, 1000 mg beta-alanină și 1000 mg taurină pe porția de 22 g. 30 de porții.', 'Vezi Nitrox No-Stim')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce conține un pre-workout?</h3>
<p>De obicei cafeină, L-citrulină, beta-alanină și taurină, uneori și creatină sau glicerol, plus arome și îndulcitori. Cantitățile diferă mult între produse, de aceea contează tabelul cu miligrame pe porție.</p>
<h3>Care este cel mai bun pre-workout disponibil în România?</h3>
<p>Nu există unul singur. Cel potrivit pentru tine are dozele fiecărui ingredient declarate pe etichetă, o cantitate de cafeină pe care o tolerezi și atenționări clare. Compară miligramele pe porție și numărul de porții.</p>
<h3>Pre-workout cu cofeină sau fără cofeină?</h3>
<p>Cu cofeină, dacă o tolerezi și te antrenezi în prima parte a zilei. Fără cofeină, dacă te antrenezi seara, ești sensibil la stimulente sau bei deja cafea. Aduni cafeina din toată ziua și rămâi sub 400 mg.</p>
<h3>Câtă cafeină are un pre-workout?</h3>
<p>Depinde de produs. La noi, Nitrox 3D are 200 mg pe porție, Combat Pro are 300 mg, iar Nitrox No-Stim și Combat Pro 2.0 nu au cafeină în lista de ingrediente.</p>
<h3>De unde cumpăr pre-workout în România?</h3>
<p>Dintr-un magazin care afișează eticheta completă înainte de comandă: miligramele pe porție, cafeina și atenționările. La Prime Supplements, formulele cu și fără cafeină sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>, cu livrare prin curier în toată România, de obicei în 24–72 de ore (1–3 zile lucrătoare).</p>

<p>Toate formulele, cu și fără cafeină, sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>`;

const SOURCES = sources([
  src('Guest NS și colab. International society of sports nutrition position stand: caffeine and exercise performance. J Int Soc Sports Nutr. 2021;18(1):1.', '33388079', '10.1186/s12970-020-00383-4'),
  src('Trexler ET și colab. Acute Effects of Citrulline Supplementation on High-Intensity Strength and Power Performance: A Systematic Review and Meta-Analysis. Sports Med. 2019;49(5):707-718.', '30895562', '10.1007/s40279-019-01091-z'),
  src('Trexler ET și colab. International society of sports nutrition position stand: Beta-Alanine. J Int Soc Sports Nutr. 2015;12:30.', '26175657', '10.1186/s12970-015-0090-y'),
  src('Kurtz JA și colab. Taurine in sports and exercise. J Int Soc Sports Nutr. 2021;18(1):39.', '34039357', '10.1186/s12970-021-00438-0'),
  src('van Rosendal SP și colab. Guidelines for glycerol use in hyperhydration and rehydration associated with exercise. Sports Med. 2010;40(2):113-29.', '20092365', '10.2165/11530760-000000000-00000'),
  src('Verster JC, Koenig J. Caffeine intake and its sources: A review of national representative studies. Crit Rev Food Sci Nutr. 2018;58(8):1250-1259.', '28605236', '10.1080/10408398.2016.1247252'),
  'EFSA NDA Panel. Scientific Opinion on the safety of caffeine. EFSA Journal. 2015;13(5):4102. <a href="https://doi.org/10.2903/j.efsa.2015.4102" rel="noopener">doi:10.2903/j.efsa.2015.4102</a>',
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'ce-este-un-pre-workout-fara-cofeina', title: 'Ce este un pre-workout fără cofeină: ghid Nitrox NO-STIM', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/HILA_13_15_03_17_1447_cacea2eb-578a-4ba4-84b3-dfcef6abccc8.jpg?v=1791864534', summary: 'Ce rămâne într-o formulă fără cafeină și fără sinefrină și cui i se potrivește.' },
  { handle: 'pre-workout-cu-creatina', title: 'Pre-workout cu creatină: cum le combini corect', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-pre-workout-cu-creatina.jpg?v=1796398727', summary: 'Cum aduni creatina din pre-workout cu cea din suplimentul separat.' },
]);

const META = {
  handle: 'pre-workout-ce-contine-cum-alegi',
  title: 'Pre-workout: ce conține și cum alegi unul bun',
  seoTitle: 'Pre-workout: ce conține și cum alegi unul bun',
  seoDesc: 'Ce conține un pre-workout: cafeină, citrulină, beta-alanină, taurină, creatină, glicerol. Dozele din studii, cum citești eticheta și cum alegi unul.',
  summary: 'Un pre-workout conține de obicei cafeină, L-citrulină, beta-alanină și taurină, uneori și creatină sau glicerol. Unul bun are doza fiecărui ingredient declarată pe etichetă și o cantitate de cafeină pe porție pe care o tolerezi, adunată cu restul zilei.',
  keyword: 'pre-workout ce conține',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:cum-alegi:pre-workout-ingrediente-doze'],
  imageAlt: '',
  intrebariRadar: [
    'Ce conține un pre-workout?',
    'Care este cel mai bun pre-workout disponibil în România?',
    'Pre-workout cu cofeină sau fără cofeină?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['energie', 'pompare garantat', 'cel mai bun pre-workout de la'], ['energie', 'forță', 'efect']);
