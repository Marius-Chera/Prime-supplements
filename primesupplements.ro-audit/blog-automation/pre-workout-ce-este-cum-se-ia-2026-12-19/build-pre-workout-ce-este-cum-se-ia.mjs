// 19.12.2026: articol nou, conform, pe adresa veche pre-workout-ce-este-cum-se-ia (Article/1023967887735, ascuns pe 13.11.2026
// pentru mențiunile „hepatic, tensiune”; 301 spre /collections/suplimente-pre-workout). Aprobat de Marius pe 19.12.2026 („Da, fă-le”),
// DOAR ca ciornă: nu se publică și nu se scoate redirecționarea până la decizia din ~30.12 (seo/COLECTII-POZITII-DIAGNOZA-2026-12-19.md).
// Anti-dublare (19.12.2026): pre-workout-ce-contine-cum-alegi (ingrediente, cum alegi), ce-este-un-pre-workout-fara-cofeina,
//   pre-workout-nu-mai-are-efect, pre-workout-cu-creatina, pre-workout-lichid-fiole-cand-are-sens, cel-mai-bun-pre-workout (programat 22.12),
//   cafeina-inainte-de-sala-cata-si-cand (lot 9, nepublicat). Aici: doar ce este și pașii de folosire (porție, apă, minute, prima dată,
//   câte porții, cafeina pe zi, cine nu). Ingredientele și alegerea rămân la articolele de mai sus, legate din text.
// Reguli: niciun efect promis. Cafeina, L-citrulina și beta-alanina nu au mențiuni autorizate (Reg. 432/2012); creatina are una la 3 g/zi,
//   pe care porțiile noastre nu o ating, deci nu o folosim. Fără cuvântul „energie”, fără „performanța fizică”.
// Fapte de produs (Admin API, descrierile produselor, 19.12.2026):
//   nitrox: 20 g în 250–300 ml apă rece, cu 20–30 min înainte; prima dată 10 g; 200 mg cafeină; 2000 mg beta-alanină; 2000 mg tri-creatină citrat;
//     nu sub 18 ani, sarcină, alăptare, sensibili la cafeină; nu se combină cu cafea/băuturi energizante/alte produse cu cafeină.
//   combat-pro: 22 g (2 măsuri) în 250–300 ml apă rece, cu 30 min înainte, 1 porție pe zi; 300 mg cafeină + 30 mg sinefrină; 4000 mg beta-alanină;
//     nu copiilor, sarcină, alăptare, sensibili la cafeină.
//   combat-pro-2-0-660g-30-serv: 22 g (2 măsuri) în 300–400 ml apă; fără cafeină, 45 mg sinefrină; 3900 mg beta-alanină; nu sub 18 ani.
//   nitrox-no-stim: 22 g (2 măsuri) în 300–400 ml apă; fără cafeină și fără sinefrină; 1000 mg beta-alanină; 2200 mg creatină monohidrată;
//     conține citicolină: nu e destinat copiilor; nu sub 18 ani, sarcină, alăptare; pudra se poate aglomera (normal, conform etichetei); desicant în tub.
//   energy-pump: fiolă 25 ml, se agită, cu cel puțin 30 min înainte, cel mult 2 fiole pe zi; 100 mg cafeină; 3000 mg beta-alanină;
//     eticheta: furnicături și înroșirea pielii, a căror intensitate scade sau dispare pe parcursul utilizării.
// Sursă oficială: EFSA 2015 (doi:10.2903/j.efsa.2015.4102): doză unică până la 200 mg, 400 mg/zi la adulții sănătoși; 200 mg/zi sarcină/alăptare
//   (verificat pe 14.12.2026 pentru lotul 9).
// Studii verificate azi, 19.12.2026 (esummary + efetch, rezumat citit):
//   30678328 Jagim 2019 (Nutrients 11(2):254): 100 de produse; 18,4 ingrediente în medie; 44,3% din ingrediente în amestecuri proprietare;
//     beta-alanină 87% (2,0 g), cafeină 86% (254 mg), citrulină 71% (4,0 g), creatină 49% (2,1 g).
//   31014016 Jagim 2019 (Nutrients 11(4):855): sondaj online, 872 de răspunsuri complete; 14% iau două sau mai multe porții, 18% de mai multe
//     ori pe zi; 54% au raportat reacții (piele, inimă, greață); frecvență: 4 zile (24,1%) sau 5 zile (24,3%) pe săptămână; autorii: nu depăși
//     porția, limitează alte suplimente cu multă cafeină sau niacină.
//   30089501 Harty 2018 (JISSN 15(1):41): recenzie; rezultate amestecate la forță și putere; siguranța testată mai ales sub 8 săptămâni;
//     amestecurile proprietare fac comparațiile adesea imposibile.
//   26175657 Trexler 2015 (JISSN 12:30): parestezia e singurul efect secundar raportat; atenuată cu doze împărțite de 1,6 g.
// Din bibliotecă (SURSE-PUBMED.md, verificată pe 14.12.2026): 36870101 Gardiner 2023 (33388079 Guest 2021 a fost scos la scurtare,
//   ca articolul să rămână sub 1.900 de cuvinte) (24 de studii; pre-workout 217,5 mg cu cel puțin 13,2 h înainte de culcare; cafea 107 mg/250 ml).
// Linkuri verificate azi cu curl (200): /products/nitrox, /products/nitrox-no-stim, /products/combat-pro, /collections/suplimente-pre-workout,
//   /pages/ghid-pre-workout, pre-workout-ce-contine-cum-alegi, ce-este-un-pre-workout-fara-cofeina, pre-workout-nu-mai-are-efect,
//   pre-workout-cu-creatina, pre-workout-lichid-fiole-cand-are-sens, combat-pro-combat-pro-2-0-diferente-alegi.
//   NU sunt legate (404 până la publicare): cafeina-inainte-de-sala-cata-si-cand, beta-alanina-furnicaturi-doza, citrulina-malat-ce-este-cum-se-ia.
// Poza principală: sedinta-foto-sala-nitrox-no-stim-2.jpg (cadru real din ședința foto, sportivă identificată; nu ambalaj; nu bărbatul neidentificat).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../lot9-ingrediente-vitamine-2026-12-14/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const EFSA = (t) => `<a href="https://doi.org/10.2903/j.efsa.2015.4102" rel="noopener">${t}</a>`;
const NITROX = { handle: 'nitrox', title: 'Supliment pre-antrenament Nitrox 3D – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_NITROX3D_Cherry_500g_front.jpg?v=1794828862' };
const NOSTIM = { handle: 'nitrox-no-stim', title: 'Pre-workout fără stimulente Nitrox No-Stim, 660 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH325.jpg?v=1794829000' };

const SHORT = shortBox([
  'Un pre-workout este un supliment alimentar, pudră sau fiolă, pe care îl iei înainte de antrenament; formulele combină aminoacizi și, de multe ori, cafeină.',
  'Se ia o singură porție, amestecată cu apă, cu 20–30 de minute înainte de antrenament, după cum scrie pe eticheta produsului.',
  'Prima dată iei jumătate de porție și nu îl combini cu cafea, băuturi energizante sau alt produs cu stimulente.',
  'Reperele EFSA pentru adulții sănătoși: cel mult 200 mg de cafeină o dată și 400 mg pe zi, din toate sursele.',
]);

const BODY = `<p><strong>Un pre-workout este un supliment alimentar, pudră sau lichid, pe care îl iei înainte de antrenament. Se ia o singură porție, amestecată cu apă, cu 20–30 de minute înainte, după eticheta produsului. Prima dată începi cu jumătate de porție și nu îl combini cu cafea sau cu alte produse care conțin cafeină.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile pre-workout-uri, cu și fără cafeină. Exemplele folosesc etichetele noastre; aceiași pași îi urmezi pe orice produs. Verificat pe 19 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este un pre-workout?</a></li>
  <li><a href="#cum-se-ia">Cum se ia un pre-workout?</a></li>
  <li><a href="#cand">Cu cât timp înainte de antrenament se ia?</a></li>
  <li><a href="#cat-de-des">Câte porții iei și cât de des?</a></li>
  <li><a href="#cafeina">Câtă cafeină aduni într-o zi cu pre-workout?</a></li>
  <li><a href="#cine-nu">Cine nu ar trebui să ia pre-workout?</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este un pre-workout?</h2>
<p>Un pre-workout, numit și supliment pre-antrenament, este un supliment alimentar cu mai multe ingrediente, luat înainte de efort. Cele mai multe formule sunt pudre care se amestecă cu apă; există și fiole lichide, gata de băut.</p>
<p>O analiză a celor mai vândute 100 de produse de pe piața americană a numărat în medie 18,4 ingrediente pe produs. Cele mai des întâlnite au fost beta-alanina (87% dintre produse, în medie 2,0 g), cafeina (86%, în medie 254 mg), citrulina (71%, 4,0 g) și creatina (49%, 2,1 g) (${pubmed('30678328', 'Jagim, Harty și Camic, 2019')}). Aproape jumătate dintre ingrediente (44,3%) erau trecute în „amestecuri proprietare”, fără cantități.</p>
<p>De aceea cauți o etichetă cu toate cantitățile la vedere, cum au pre-workout-urile Prime Supplements. Ce face fiecare ingredient am explicat în <a href="/blogs/news/pre-workout-ce-contine-cum-alegi">ce conține un pre-workout și cum alegi</a>.</p>

<h2 id="cum-se-ia">Cum se ia un pre-workout?</h2>
<p>Un pre-workout se ia ca băutură, înainte de antrenament: o porție măsurată cu măsura din tub, amestecată cu apă. Cantitatea de pudră, apa și minutele diferă de la un produs la altul, așa că urmezi eticheta produsului tău.</p>
<ol>
  <li><strong>Citești eticheta.</strong> Cauți trei cifre: porția în grame, cafeina în miligrame și numărul maxim de porții pe zi.</li>
  <li><strong>Măsori porția.</strong> La pudrele noastre, porția are 20 g sau 22 g.</li>
  <li><strong>Amesteci cu apă.</strong> 250–300 ml de apă rece la Nitrox 3D și Combat Pro, 300–400 ml la Nitrox No-Stim și Combat Pro 2.0.</li>
  <li><strong>Bei înainte de antrenament.</strong> Cu 20–30 de minute înainte, după cum scrie pe etichetă.</li>
  <li><strong>Nu adaugi alte stimulente.</strong> Fără cafea, băuturi energizante sau un al doilea produs cu cafeină ori sinefrină.</li>
</ol>

<h2 id="cand">Cu cât timp înainte de antrenament se ia un pre-workout?</h2>
<p>Un pre-workout se ia cu 20–30 de minute înainte de antrenament la pudrele noastre cu cafeină și cu cel puțin 30 de minute înainte la fiola lichidă. Tabelul arată ce scrie pe fiecare etichetă: porția, apa, momentul și cafeina.</p>
${table(['Produs', 'Porție', 'Cu ce îl amesteci', 'Când îl iei', 'Cafeină pe porție'], [
  ['Nitrox 3D', '20 g', '250–300 ml apă rece', 'cu 20–30 min înainte', '200 mg'],
  ['Combat Pro', '22 g (2 măsuri)', '250–300 ml apă rece', 'cu 30 min înainte, o porție pe zi', '300 mg, plus 30 mg sinefrină'],
  ['Energy Pump Shot', 'o fiolă de 25 ml', 'nimic, doar o agiți', 'cu cel puțin 30 min înainte, cel mult 2 fiole pe zi', '100 mg'],
  ['Combat Pro 2.0', '22 g (2 măsuri)', '300–400 ml apă', 'înainte de antrenament', 'fără cafeină; 45 mg sinefrină'],
  ['Nitrox No-Stim', '22 g (2 măsuri)', '300–400 ml apă', 'înainte de antrenament', 'fără cafeină și fără sinefrină'],
])}
<p>Diferențele dintre lichid și pudră sunt în <a href="/blogs/news/pre-workout-lichid-fiole-cand-are-sens">pre-workout lichid în fiole</a>.</p>

${productBox(NITROX, 'Pre-workout pudră cu 200 mg de cafeină pe porția de 20 g. Prima dată, jumătate de porție. Nu se combină cu cafea; nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Vezi eticheta Nitrox 3D')}

<h2 id="cat-de-des">Câte porții iei și cât de des?</h2>
<p>Iei o singură porție o dată și o singură dată pe zi, în zilele de antrenament. Limitele fiecărei etichete sunt în tabelul de mai sus. Dacă dublezi porția, dublezi și cafeina.</p>
<p>Într-un sondaj online cu 872 de consumatori obișnuiți de pre-workout, 14% iau două sau mai multe porții o dată, iar 18% îl iau de mai multe ori pe zi (${pubmed('31014016', 'Jagim, Camic și Harty, 2019')}). Peste jumătate dintre ei (54%) au raportat reacții după folosire: reacții ale pielii, manifestări la nivelul inimii și greață.</p>
<p>Autorii recomandă să nu depășești porția de pe etichetă. Limita sondajului: datele sunt declarate de participanți, deci nu arată cauza reacțiilor. Dacă aceeași porție „nu se mai simte” ca la început, nu o mărești; vezi <a href="/blogs/news/pre-workout-nu-mai-are-efect">pre-workout-ul nu mai are efect</a>.</p>

<h2 id="prima-data">Cum iei un pre-workout prima dată?</h2>
<p>Prima dată iei jumătate de porție, într-o zi în care nu ai băut deja multă cafea, și vezi cum îl tolerezi. Eticheta Nitrox 3D cere explicit acest pas: 10 g în loc de 20 g la prima utilizare.</p>
<p>Recomandăm să începi cu o formulă cu mai puțină cafeină sau fără: o fiolă Energy Pump Shot are 100 mg, Nitrox 3D are 200 mg, iar <a href="/products/nitrox-no-stim">Nitrox No-Stim</a> nu are nici cafeină, nici sinefrină în lista de ingrediente. <a href="/products/combat-pro">Combat Pro</a>, cu 300 mg de cafeină și 30 mg de sinefrină pe porție, este pentru cei care știu deja cum tolerează stimulentele.</p>

<h2 id="cafeina">Câtă cafeină aduni într-o zi cu pre-workout?</h2>
<p>Pentru un adult sănătos, EFSA consideră fără probleme de siguranță o doză unică de cafeină de până la 200 mg și un total de până la 400 mg pe zi, din toate sursele. Porția de pre-workout intră în acest total alături de cafea, ceai și cola.</p>
<p>Cifrele sunt din opinia științifică a Autorității Europene pentru Siguranța Alimentară (${EFSA('EFSA, 2015')}); pentru femeile însărcinate sau care alăptează, reperul este de 200 mg pe zi.</p>
<p>Seara contează și ora. O meta-analiză a 24 de studii a calculat că o porție obișnuită de pre-workout, cu 217,5 mg, ar trebui luată cu cel puțin 13,2 ore înainte de culcare ca să nu scurteze somnul (${pubmed('36870101', 'Gardiner și colab., 2023')}). Pentru seară există formule fără cafeină; vezi <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ce este un pre-workout fără cofeină</a>.</p>

${productBox(NOSTIM, 'Pre-workout fără cafeină și fără sinefrină în lista de ingrediente, 30 de porții de 22 g. Conține citicolină: nu este destinat copiilor și nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Vezi Nitrox No-Stim')}

<h2 id="furnicaturi">De ce apar furnicături după pre-workout?</h2>
<p>Furnicăturile de pe piele vin de la beta-alanină, un aminoacid prezent în majoritatea formulelor. Senzația se numește parestezie. Eticheta Energy Pump Shot precizează că pot apărea furnicături și înroșirea pielii, a căror intensitate scade sau dispare pe parcursul utilizării.</p>
<p>Poziția ISSN (Societatea Internațională de Nutriție Sportivă) despre beta-alanină notează că parestezia este singurul efect secundar raportat și că poate fi atenuată cu doze mai mici, împărțite, de 1,6 g (${pubmed('26175657', 'Trexler și colab., 2015')}). Porțiile noastre au între 1000 mg (Nitrox No-Stim) și 4000 mg (Combat Pro) de beta-alanină.</p>

<h2 id="cine-nu">Cine nu ar trebui să ia pre-workout?</h2>
<p>Pre-workout-urile sunt pentru adulți. Produsele cu cafeină sau sinefrină nu se recomandă copiilor și persoanelor sub 18 ani, femeilor însărcinate sau care alăptează și persoanelor sensibile la stimulente. Dacă ai hipertensiune, o afecțiune cardiacă sau urmezi un tratament, discuți cu medicul înainte.</p>
<p>Nici formulele fără cafeină nu sunt pentru copii: Nitrox No-Stim conține citicolină. Sinefrina din Combat Pro și Combat Pro 2.0 este tot un stimulent, deci „fără cafeină” nu înseamnă automat „fără stimulente”.</p>
<p>Toate formulele sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>, iar restul întrebărilor în <a href="/pages/ghid-pre-workout">ghidul complet despre pre-workout</a>.</p>

<h2 id="limite">Ce nu știm și ce nu promitem</h2>
<p>Un pre-workout nu are, ca tip de produs, nicio mențiune de sănătate autorizată în Uniunea Europeană, așa că nu îți promitem un efect anume la antrenament. Cafeina, L-citrulina și beta-alanina nu apar cu mențiuni în ${REG}. Îți dăm cantitățile, pașii și limitele de pe etichetă.</p>
<p>O recenzie a lucrărilor despre pre-workout-urile cu mai multe ingrediente a găsit rezultate amestecate la forță și putere și a notat că majoritatea testelor de siguranță au durat mai puțin de opt săptămâni (${pubmed('30089501', 'Harty și colab., 2018')}). Autorii spun că folosirea pare relativ sigură pe termen scurt, dar că lipsesc date pe termen lung. De aceea recomandăm porția de pe etichetă și pauză în zilele fără antrenament.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Pre-workout-ul este același lucru cu un supliment pre-antrenament?</h3>
<p>Da. „Pre-workout” este denumirea din engleză pentru un supliment alimentar luat înainte de antrenament, pudră sau fiolă lichidă.</p>
<h3>Cu câte minute înainte de sală bei pre-workout-ul?</h3>
<p>Cu 20–30 de minute înainte la Nitrox 3D, cu 30 de minute la Combat Pro și cu cel puțin 30 de minute la Energy Pump Shot, conform etichetelor.</p>
<h3>Se poate lua pre-workout în fiecare zi?</h3>
<p>Recomandăm doar în zilele de antrenament, o singură porție pe zi.</p>
<h3>Pot bea cafea și pre-workout în aceeași zi?</h3>
<p>Etichetele produselor noastre cu cafeină cer să nu le combini cu cafea sau cu băuturi energizante. Reperul EFSA pentru adulții sănătoși este de cel mult 400 mg de cafeină pe zi, din toate sursele.</p>
<h3>De la ce vârstă se poate lua pre-workout?</h3>
<p>De la 18 ani: pre-workout-urile sunt pentru adulți și nu se recomandă copiilor și adolescenților.</p>`;

const SOURCES = sources([
  src('Jagim AR și colab. Common Ingredient Profiles of Multi-Ingredient Pre-Workout Supplements. Nutrients. 2019;11(2):254.', '30678328', '10.3390/nu11020254'),
  src('Jagim AR și colab. Common Habits, Adverse Events, and Opinions Regarding Pre-Workout Supplement Use Among Regular Consumers. Nutrients. 2019;11(4):855.', '31014016', '10.3390/nu11040855'),
  src('Harty PS și colab. Multi-ingredient pre-workout supplements, safety implications, and performance outcomes: a brief review. J Int Soc Sports Nutr. 2018;15(1):41.', '30089501', '10.1186/s12970-018-0247-6'),
  src('Trexler ET și colab. International society of sports nutrition position stand: Beta-Alanine. J Int Soc Sports Nutr. 2015;12:30.', '26175657', '10.1186/s12970-015-0090-y'),
  src('Gardiner C și colab. The effect of caffeine on subsequent sleep: A systematic review and meta-analysis. Sleep Med Rev. 2023;69:101764.', '36870101', '10.1016/j.smrv.2023.101764'),
  'EFSA Panel on Dietetic Products, Nutrition and Allergies. Scientific Opinion on the safety of caffeine. EFSA Journal. 2015;13(5):4102. <a href="https://doi.org/10.2903/j.efsa.2015.4102" rel="noopener">doi:10.2903/j.efsa.2015.4102</a>',
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'pre-workout-ce-contine-cum-alegi', title: 'Pre-workout: ce conține și cum alegi unul bun', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-produse-nitrox-3d-nitrox-no-stim-glycerol-shaker.jpg?v=1796648270', summary: 'Ce face fiecare ingredient de pe etichetă și cum compari două formule.' },
  { handle: 'pre-workout-lichid-fiole-cand-are-sens', title: 'Pre-workout lichid în fiole: când are sens', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-pre-workout-lichid-fiole-cand-are-sens.jpg?v=1796397449', summary: 'Fiolă de 25 ml sau pudră: ce diferă la porție, cafeină și folosire.' },
]);

const META = {
  articleId: 'gid://shopify/Article/1023967887735',
  handle: 'pre-workout-ce-este-cum-se-ia',
  title: 'Pre-workout: ce este și cum se ia corect',
  seoTitle: 'Pre-workout: ce este, cum se ia și cu cât timp înainte',
  seoDesc: 'Pre-workout: ce este și cum se ia. Porția de pe etichetă, apa, cu cât timp înainte de antrenament, cafeina pe zi și cine nu ar trebui să îl ia.',
  summary: 'Un pre-workout este un supliment alimentar, pudră sau fiolă, luat înainte de antrenament. Se ia o singură porție, amestecată cu apă, cu 20–30 de minute înainte, după etichetă; prima dată jumătate de porție, fără cafea sau alte produse cu cafeină alături.',
  keyword: 'pre-workout',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:cum-se-ia:pre-workout'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-nitrox-no-stim-2.jpg?v=1791921696',
  imageAlt: 'Sportivă cu șapcă Prime Supplements ținând un tub de Nitrox No-Stim, între aparatele sălii de forță',
  intrebariRadar: ['Ce este un pre-workout?', 'Cum se ia pre-workout-ul?', 'Cu cât timp înainte de antrenament se ia pre-workout-ul?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['cel mai bun', ' lei', 'arde', 'energie', 'performanța fizică', 'hepatic', 'tensiunea arterială'],
  ['garantat', 'cel mai bun', 'energie']);
