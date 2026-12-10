// Lotul 7 (10.12.2026), extinderea a doua, nr. 87: articol NOU „Suplimente pentru schi și snowboard”.
// Întrebare obligatorie în FAQ: „Ce suplimente recomanzi pentru schi?” + 3 variante.
// Dublură verificată (Admin API + 404 live, 10.12): handle-ul nu există; niciun articol cu „schi” sau „snowboard” în titlu. Articolele despre
//   vitamina D iarna (vitamina-d-iarna-scade-mentii, cata-vitamina-d-zi-doze-analize-greseli) rămân doar legate; aici vitamina D e o singură secțiune.
// Unghi: ce cere pârtia (coborâri scurte și intense, pauze pe instalație, frig, zile lungi, mai multe zile la rând) → buzunar, sete, seara.
//   Articolul-pereche nr. 86 (drumeții) tratează deficitul de energie și rucsacul; nu se repetă aici.
// Fără stațiuni, pârtii, competiții sau sportivi reali. Nimic despre răul de altitudine. Vitamina D: doar mențiunile ei autorizate.
// Fapte de produs (Admin API în citire, 10.12.2026; toate ACTIVE):
//   baton-proteic-cocos-si-caramel (stoc 24): 55 g, 20 g proteine, 258 kcal, 9,28 g grăsimi, 27,40 g carbohidrați (14,75 g zaharuri, 11 g polioli);
//     „consumul excesiv poate cauza efecte laxative”; păstrare la cel mult 25 °C, ferit de lumina directă a soarelui și de îngheț; alergeni: lapte, soia, grâu, orz.
//   baton-proteic-caramel-sarat (29), baton-proteic-capsuni (16): 55 g, 20 g proteine, 209 kcal. baton-proteic-ciocolata-fructe-de-padure: STOC 0 (doar pomenit).
//   vitamina-d3-k2 (902): 100 µg (4000 UI) D3 + 100 µg K2 MK-7 (133% VNR) pe capsulă; o capsulă o dată la 2 zile, de preferat la o masă cu grăsimi;
//     80 de capsule; conține soia (natto); „a nu se consuma de către copii, femeile însărcinate sau care alăptează, fără avizul medicului”;
//     tratament anticoagulant → medic; nu se combină cu alte suplimente cu vitamina D fără avizul medicului.
//   prime-whey-go (157; în stoc doar cutiile de 15 plicuri; plicul la bucată are stoc 0 azi): plic 30 g, 82 g proteine la 100 g, cu apă sau lapte.
// Mențiuni (text oficial RO citit azi din Reg. 432/2012, publications.europa.eu/resource/celex/32012R0432):
//   „Vitamina D contribuie la menținerea sănătății sistemului osos”; „Vitamina D contribuie la menținerea funcției normale a sistemului muscular”;
//   „Proteinele contribuie la menținerea masei musculare”; creatină: 3 g/zi, eforturi succesive, scurte, de mare intensitate.
// Studii verificate azi cu esummary + efetch (rezumat citit): 22150424 (Meyer 2011, Nutrition for winter sports), 42690225 (Li 2026, cost energetic,
//   13 + 13 tineri), 28398944 (Stöggl 2017, 19 persoane), 24762424 (Mears 2014, 10 bărbați, 0 °C vs 25 °C), 29231753 (Vitale 2018, 152 de schiori).
//   Din bibliotecă (SURSE-PUBMED.md): 2839537 (Webb 1988, latitudine și sezon).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const BAR = { handle: 'baton-proteic-cocos-si-caramel', title: 'Baton proteic cocos și caramel, 55 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_BATONPROTEIC_coconut_front.jpg?v=1794828862' };
const D3 = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1795913995' };

const SHORT = shortBox([
  'Schiul și snowboardul recreațional sunt efort de intensitate mare, în reprize scurte, repetate o zi întreagă, în frig.',
  'Pe pârtie ai nevoie de o gustare în buzunar și de lichide băute după ceas: la frig, setea scade.',
  'Vitamina D are sens iarna, cu mențiunile ei autorizate și, ideal, după o analiză; la schiori, nivelul a fost cel mai mic tot iarna.',
  'Pre-workout-urile și băuturile speciale pentru efort nu au rost la o zi obișnuită de schi.',
]);

const BODY = `<p><strong>Lista de suplimente pentru schi și snowboard este foarte scurtă: o gustare cu proteine și carbohidrați în buzunar, lichide băute regulat, pentru că la frig setea scade, și vitamina D în lunile de iarnă, în doza de pe etichetă. Restul îl face mâncarea de dimineață și de seară, mai ales când schiezi mai multe zile la rând.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente pentru schi: răspunsul scurt</a></li>
  <li><a href="#ce-cere-partia">Ce cere o zi pe pârtie</a></li>
  <li><a href="#buzunarul">Gustarea din buzunar</a></li>
  <li><a href="#setea">Setea la frig</a></li>
  <li><a href="#vitamina-d">Vitamina D în lunile de iarnă</a></li>
  <li><a href="#seara">Seara, când schiezi mai multe zile la rând</a></li>
  <li><a href="#ce-nu-are-rost">Ce nu are rost pe pârtie</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente pentru schi: răspunsul scurt</h2>
<p>O zi de schi se împarte în patru momente, iar la fiecare ajunge un singur lucru simplu.</p>
${table(['Momentul', 'Ce iei', 'De ce'], [
  ['Dimineața', 'mic dejun cu carbohidrați și proteine', 'coborârile folosesc mult carbohidrați'],
  ['Pe pârtie', 'un baton în buzunarul interior', 'masa de prânz vine târziu sau deloc'],
  ['La pauze', 'apă, ceai, supă', 'la frig bei mai puțin decât pierzi'],
  ['Seara', 'masă completă; un plic de proteină, dacă masa e săracă în proteine', 'a doua zi schiezi din nou'],
  ['Toată iarna', 'vitamina D, în doza de pe etichetă', 'pielea produce puțină în lunile reci'],
])}

${productBox(BAR, 'Baton de 55 g cu 20 g de proteine, 258 kcal și 27,40 g de carbohidrați. Conține polioli: consumul excesiv poate cauza efecte laxative. Se ține ferit de îngheț.', 'Vezi batonul')}

<h2 id="ce-cere-partia">Ce cere o zi pe pârtie</h2>
<p>Schiul recreațional este efort de intensitate mare, făcut în reprize: într-un studiu pe tineri, o coborâre pe o pârtie de dificultate medie a cerut în medie 7,76 MET la schi alpin și 7,38 MET la snowboard, adică de peste șapte ori consumul din repaus (${pubmed('42690225', 'Li și colab., 2026')}). Au fost câte 13 participanți și o singură coborâre, deci cifrele sunt orientative.</p>
<p>În același studiu, coeficientul respirator a fost cel mai ridicat la schiul alpin, semn că se folosesc mai ales carbohidrați. La viraje scurte, schiorii obișnuiți au ajuns la peste 90% din pulsul maxim, indiferent de vârstă și de condiția fizică (${pubmed('28398944', 'Stöggl și colab., 2017')}).</p>
<p>Recenzia despre nutriția în sporturile de iarnă rezumă provocările: consum de energie crescut, folosire accelerată a glicogenului din mușchi și din ficat, pierderi mai mari de lichide și un circuit mai intens al fierului (${pubmed('22150424', 'Meyer și colab., 2011')}). Recenzia privește sportivii de performanță; pentru o vacanță la schi rămâne util să mănânci și să bei înainte, în timpul și după.</p>

<h2 id="buzunarul">Gustarea din buzunar</h2>
<p>Pe pârtie îți trebuie o gustare care încape în geacă și se mănâncă pe instalație, cu mănușile în mână. Un baton proteic de 55 g are 20 g de proteine; cel cu <a href="/products/baton-proteic-cocos-si-caramel">cocos și caramel</a> are 258 kcal și 27,40 g de carbohidrați, iar cele cu <a href="/products/baton-proteic-caramel-sarat">caramel sărat</a> și <a href="/products/baton-proteic-capsuni">căpșuni</a> au 209 kcal.</p>
<p>Detaliul care contează iarna este pe etichetă: batoanele se păstrează ferite de îngheț. Ține-l într-un buzunar interior, aproape de corp, nu în rucsac. Tot eticheta avertizează că un consum excesiv poate cauza efecte laxative, din cauza poliolilor, deci unul pe zi de pârtie este suficient.</p>
<p>Aroma ciocolată și fructe de pădure nu este în stoc acum; celelalte sunt în colecția <a href="/collections/batoane-proteice">Batoane proteice</a>. Vezi și <a href="/blogs/news/baton-proteic-inainte-antrenament-idee-buna">batonul proteic înainte de efort</a>.</p>

<h2 id="setea">Setea la frig</h2>
<p>La frig bei mai puțin fără să îți dai seama. Într-un studiu, 10 bărbați au pedalat o oră la 0 °C și, altă dată, la 25 °C: la frig au băut în medie 0,5 litri față de 0,8 litri, au eliminat mai multă urină și au ajuns la o pierdere de greutate asemănătoare; autorii vorbesc despre un răspuns al setei atenuat la frig (${pubmed('24762424', 'Mears și Shirreffs, 2014')}). Studiul este mic și făcut pe bicicletă, nu pe schiuri.</p>
<p>Regula practică: bei după ceas, nu după sete. Un pahar la fiecare pauză: apă, ceai sau supă.</p>

<h2 id="vitamina-d">Vitamina D în lunile de iarnă</h2>
<p>Vitamina D este singurul supliment din acest articol legat direct de sezon: iarna, la latitudinea noastră, pielea produce foarte puțină. La 42° latitudine nordică, un studiu clasic nu a găsit producție în piele din noiembrie până în februarie (${pubmed('2839537', 'Webb și colab., 1988')}); România se află mai la nord.</p>
<p>Faptul că stai afară pe pârtie nu schimbă mult lucrurile. La 152 de schiori profesioniști urmăriți trei sezoane, vitamina D a avut vârful vara și minimul iarna; jumătate au avut cel puțin o dată un nivel insuficient, iar 29,6% un nivel deficitar, procente apropiate de cele din populația generală (${pubmed('29231753', 'Vitale și colab., 2018')}).</p>
<p>Mențiunile autorizate sunt ale vitaminei, nu ale schiului: „Vitamina D contribuie la menținerea sănătății sistemului osos” și „Vitamina D contribuie la menținerea funcției normale a sistemului muscular” (${REG}). Nu spun nimic despre accidentări sau performanță.</p>
<p><a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a> are 100 µg (4000 UI) de vitamina D3 și 100 µg de vitamina K2 pe capsulă; doza de pe etichetă este o capsulă o dată la 2 zile, de preferat la o masă cu grăsimi. Nu o combina cu alte suplimente cu vitamina D fără avizul medicului. Copiii, femeile însărcinate sau care alăptează nu o iau fără avizul medicului, iar cine urmează un tratament anticoagulant întreabă întâi medicul. Nivelul tău îl arată o analiză: vezi <a href="/blogs/news/cata-vitamina-d-zi-doze-analize-greseli">câtă vitamina D se ia pe zi</a> și <a href="/blogs/news/vitamina-d-iarna-scade-mentii">vitamina D iarna</a>. Gama de sezon este în colecția <a href="/collections/vitamine-pentru-iarna">Vitamine pentru iarnă</a>.</p>

<h2 id="seara">Seara, când schiezi mai multe zile la rând</h2>
<p>Când schiezi mai multe zile la rând, masa de seară pregătește ziua următoare: carbohidrați pentru rezervele folosite pe pârtie și proteine. Proteinele contribuie la menținerea masei musculare (${REG}).</p>
<p>Dacă mesele de la cazare sunt sărace în proteine, un plic e mai ușor de pus în bagaj decât o cutie. <a href="/products/prime-whey-go">Prime Whey Go</a> este proteina noastră din zer în plic de 30 g, cu 82 g de proteine la 100 g de pudră; se amestecă cu apă sau lapte. Azi sunt în stoc cutiile cu 15 plicuri, nu și plicul la bucată. Este un supliment alimentar; copiii primesc mâncare.</p>

<h2 id="ce-nu-are-rost">Ce nu are rost pe pârtie</h2>
<p>Trei produse cerute des nu aduc nimic la o zi obișnuită de schi.</p>
<ul>
  <li><strong>Pre-workout cu cafeină.</strong> Cafeina nu are mențiuni de sănătate autorizate în UE, iar pe pârtie ai nevoie de atenție, nu de agitație.</li>
  <li><strong>Creatina luată „pentru schi”.</strong> Mențiunea autorizată privește eforturile succesive, scurte și de mare intensitate, la 3 g pe zi (${REG}), dar nu am găsit un studiu făcut pe schiori pe care să îl putem cita. Câteva zile de schi pe an nu sunt un motiv să o începi.</li>
  <li><strong>Băuturi cu carbohidrați pentru efort.</strong> Au rost la efort continuu de peste o oră, nu la coborâri de câteva minute, cu pauze.</li>
</ul>
<p>Durerile care nu trec după o căzătură se arată medicului.</p>

${productBox(D3, 'O capsulă are 100 µg (4000 UI) de vitamina D3 și 100 µg de vitamina K2 (MK-7). Doza de pe etichetă: o capsulă o dată la 2 zile. Vitamina D contribuie la menținerea sănătății sistemului osos. Conține soia.', 'Vezi Vitamina D3 + K2')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru schi?</h3>
<p>Foarte puține: vitamina D în lunile de iarnă, în doza de pe etichetă, și, la nevoie, o proteină în plic pentru serile cu mese sărace în proteine. Pe pârtie contează o gustare în buzunar și lichidele băute regulat.</p>
<h3>Ce mănânci pe pârtie?</h3>
<p>Ceva mic, care nu îngheață ușor și se mănâncă pe instalație: un baton, fructe uscate, un sandviș mic. Un baton proteic de 55 g din gama noastră are 20 g de proteine și 209–258 kcal, după aromă.</p>
<h3>Trebuie să iei vitamina D dacă schiezi toată iarna?</h3>
<p>Statul pe pârtie nu ține loc de soarele de vară: la schiorii profesioniști, nivelul a fost cel mai mic tot iarna (${pubmed('29231753', 'Vitale și colab., 2018')}). Dacă ai nevoie și de câtă îți arată o analiză, discutată cu medicul.</p>
<h3>Ce suplimente sunt utile la snowboard?</h3>
<p>Aceleași ca la schi. Costul energetic măsurat a fost apropiat, 7,38 MET față de 7,76 MET (${pubmed('42690225', 'Li și colab., 2026')}), iar frigul și durata zilei sunt la fel.</p>`;

const SOURCES = sources([
  src('Meyer NL, Manore MM, Helle C. Nutrition for winter sports. J Sports Sci. 2011;29 Suppl 1:S127-36.', '22150424', '10.1080/02640414.2011.574721'),
  src('Li L și colab. Assessment of energy cost in three winter sports: Alpine skiing, snowboarding, and simulated cross-country skiing. J Int Soc Sports Nutr. 2026;23(1):2722536.', '42690225', '10.1080/15502783.2026.2722536'),
  src('Stöggl TL și colab. Alpine Skiing as Winter-Time High-Intensity Training. Med Sci Sports Exerc. 2017;49(9):1859-1867.', '28398944', '10.1249/MSS.0000000000001289'),
  src('Mears SA, Shirreffs SM. Voluntary water intake during and following moderate exercise in the cold. Int J Sport Nutr Exerc Metab. 2014;24(1):47-58.', '24762424', '10.1123/ijsnem.2013-0034'),
  src('Vitale JA și colab. Rates of insufficiency and deficiency of vitamin D levels in elite professional male and female skiers: A chronobiologic approach. Chronobiol Int. 2018;35(4):441-449.', '29231753', '10.1080/07420528.2017.1410828'),
  src('Webb AR, Kline L, Holick MF. Influence of season and latitude on the cutaneous synthesis of vitamin D3. J Clin Endocrinol Metab. 1988;67(2):373-8.', '2839537', '10.1210/jcem-67-2-373'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'vitamina-d-iarna-scade-mentii', title: 'Vitamina D iarna: de ce scade și cum o menții', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-vitamina-d-iarna-scade-mentii.jpg?v=1792665296', summary: 'De ce scade nivelul în lunile reci și ce doză indică eticheta.' },
  { handle: 'baton-proteic-inainte-antrenament-idee-buna', title: 'Baton proteic înainte de antrenament: e o idee bună?', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-baton-proteic-inainte-antrenament-idee-buna-din-sedinta-foto-batoane-prime-fiole-energy-fat-burning-1.jpg?v=1793885799', summary: 'Cu cât timp înainte de efort îl mănânci și ce tolerează stomacul.' },
]);

const META = {
  handle: 'suplimente-pentru-schi-si-snowboard',
  title: 'Suplimente pentru schi și snowboard: ce are rost iarna',
  seoTitle: 'Suplimente pentru schi și snowboard: ce are rost',
  seoDesc: 'Suplimente pentru schi și snowboard: gustarea din buzunar, setea la frig, vitamina D iarna cu mențiunile ei autorizate și ce nu are rost pe pârtie.',
  summary: 'Pentru schi și snowboard ai nevoie de foarte puține suplimente: o gustare cu proteine și carbohidrați în buzunar, lichide băute regulat, pentru că la frig setea scade, și vitamina D în lunile de iarnă, în doza de pe etichetă. Pre-workout-urile și băuturile pentru efort nu au rost la o zi obișnuită pe pârtie.',
  keyword: 'suplimente pentru schi',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-schi-snowboard'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru schi?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['crampe', 'energie rapid', 'sursă de energie', 'cel mai bun', 'febră', 'delicious bar', 'altitudin', 'imunit', 'răcel', 'arde', 'soluțiile carbohidra', 'prime d3'], ['energie', 'cramp', 'imunit', 'accident']);
