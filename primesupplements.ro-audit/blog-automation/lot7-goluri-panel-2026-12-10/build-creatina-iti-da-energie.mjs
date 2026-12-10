// Lotul 7 (10.12.2026), extinderea a doua, nr. 72: articol NOU „Creatina îți dă energie?” (BRIEF.md).
// Căutări (Google România): „creatina îți dă energie”, „creatina pentru energie” – puse ca întrebări <h3> în FAQ.
// Dubluri verificate (Admin API + live, 10.12.2026): handle-ul nu există. ce-este-creatina (publicat) nu explică „energia”;
//   suplimente-pentru-energie-la-sala (nr. 43 din lot, nepublicat, nelegat) are un singur paragraf despre creatină. Aici e unghiul din
//   handle: ce înseamnă „energie” la creatină = sistemul fosfocreatinei, fără promisiunea că „te simți energic”.
//   la-ce-ajuta-creatina-mentiunea-autorizata este nepublicat și redirecționat (301) spre ce-este-creatina: nelegat.
// Fapte de produs (Admin API, doar citire, 10.12.2026; ACTIVE, cu stoc):
//   creatina-creapure (134): creatină monohidrată micronizată (Creapure®), un singur ingredient, fără arome, îndulcitori sau coloranți;
//     porție 5 g; doza zilnică 3–5 g; lichide suficiente; nu sub 18 ani, sarcină, alăptare.
//   creatina-monohidrat-micronized-300g-fara-aroma (183): 5000 mg / porție de 5 g (½ măsură), 60 de porții, 300–500 ml apă (pagina produsului).
//   nitrox (pagina produsului, citită azi): 200 mg cafeină / porție de 20 g. cluster-bomb-1000g: 2400 mg creatină monohidrată / porție de 30 g.
//   nitrox-no-stim (pagina produsului): 2200 mg creatină monohidrată / porție de 22 g; cafeina și sinefrina nu apar în lista de ingrediente.
// Mențiune (text oficial RO, citit azi de pe publications.europa.eu/resource/celex/32012R0432): „Creatina crește performanța fizică în
//   eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”; aport zilnic de 3 g; adulți care efectuează
//   exerciții fizice de mare intensitate. Cafeina/cofeina nu apare în regulament. Mențiunile cu „metabolism energetic normal” aparțin
//   unor vitamine și minerale, nu creatinei.
// Studii verificate azi cu esummary + efetch (rezumat citit): 11547894 (Gastin 2001), 1327657 (Harris 1992), 8504634 (Greenhaff 1993),
//   8828669 (Hultman 1996), 17430086 (Brosnan 2007), 36877404 (Fernández-Landa 2023).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const MICRO = { handle: 'creatina-monohidrat-micronized-300g-fara-aroma', title: 'Creatină monohidrată micronizată fără aromă, 300 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINE300g1.jpg?v=1794828954' };

const SHORT = shortBox([
  'Creatina nu este un stimulent: nu are cafeină și nu o „simți” după o doză.',
  '„Energia” ei este fosfocreatina, rezerva din care mușchiul reface ATP în eforturile de câteva secunde.',
  'Mențiunea autorizată în UE vorbește despre performanță în eforturi scurte, de mare intensitate, la 3 g pe zi.',
  'Pentru somn puțin, oboseală sau anduranță, creatina nu este răspunsul.',
]);

const BODY = `<p><strong>Creatina nu îți dă energie așa cum ți-o dă o cafea: nu este un stimulent și nu conține cafeină. În mușchi, sub formă de fosfocreatină, este rezerva din care se reface rapid ATP-ul în eforturile de câteva secunde. Mențiunea autorizată în UE vorbește despre performanță în eforturi scurte, de mare intensitate, la un consum zilnic de 3 g.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv creatină. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Creatina îți dă energie? Depinde ce înțelegi prin energie</a></li>
  <li><a href="#fosfocreatina">Sistemul fosfocreatinei, pe înțelesul tuturor</a></li>
  <li><a href="#supliment">Ce schimbă suplimentul în mușchi</a></li>
  <li><a href="#mentiune">Ce spune mențiunea autorizată în UE</a></li>
  <li><a href="#ce-nu-face">Ce nu face creatina</a></li>
  <li><a href="#cum-o-iei">Cum o iei, dacă asta cauți</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Creatina îți dă energie? Depinde ce înțelegi prin energie</h2>
<p>Creatina dă „energie” într-un singur sens: mărește rezerva din care mușchiul își reface combustibilul în eforturile foarte scurte. În celelalte sensuri ale cuvântului, răspunsul este nu.</p>
${table(['Ce înțelegi prin „energie”', 'De unde vine', 'Are legătură cu creatina?'], [
  ['Să te simți treaz și cu chef', 'somn, mâncare; cafeina este un stimulent', 'nu: creatina nu este stimulent'],
  ['Calorii', 'carbohidrați, grăsimi, proteine', 'nu: creatina nu se ia pentru calorii'],
  ['Putere pentru câteva secunde de efort maxim', 'ATP și fosfocreatină din mușchi', 'da: aici lucrează creatina'],
  ['Să ții un ritm constant 40 de minute', 'mai ales sistemul aerob', 'puțin: studiile nu arată un câștig la anduranță'],
  ['„Metabolism energetic normal” de pe etichete', 'mențiuni ale unor vitamine și minerale', 'nu: creatina nu are această mențiune'],
])}

${productBox(CREA, 'Un singur ingredient: creatină monohidrată micronizată (Creapure®), fără arome, îndulcitori sau coloranți. Porție de 5 g; doza zilnică recomandată pe etichetă: 3–5 g de creatină.', 'Vezi Creatina Creapure®')}

<h2 id="fosfocreatina">Sistemul fosfocreatinei, pe înțelesul tuturor</h2>
<p>Fosfocreatina este rezerva din care mușchiul reface cel mai repede ATP-ul, molecula pe care o consumă direct la fiecare contracție. Mușchiul are trei căi de a obține ATP, care lucrează împreună (${pubmed('11547894', 'Gastin, 2001')}):</p>
<ol>
  <li><strong>Fosfagenii:</strong> ATP-ul deja stocat și fosfocreatina. Calea cea mai rapidă, dar cu o rezervă mică.</li>
  <li><strong>Glicoliza:</strong> descompunerea carbohidraților fără oxigen, cu formare de acid lactic.</li>
  <li><strong>Sistemul aerob:</strong> arderea carbohidraților și a grăsimilor cu oxigen. Capacitate foarte mare, dar livrare mai lentă.</li>
</ol>
<p>Căile fără oxigen refac ATP-ul în ritm mare, însă sunt limitate de câtă energie pot elibera într-o singură repriză de efort intens. Aceeași recenzie arată că toate trei contribuie în aproape orice efort și că, la un efort maxim, partea aerobă o egalează pe cea anaerobă undeva între un minut și două, probabil în jurul a 75 de secunde.</p>
<p>De aici vine legătura dintre creatină și „energie”: creatina și fosfocreatina funcționează ca o rezervă pentru refacerea ATP-ului (${pubmed('17430086', 'Brosnan și Brosnan, 2007')}). Un sprint, un set greu de genuflexiuni sau o săritură se sprijină mult pe ea. O oră de mers pe bandă, aproape deloc.</p>

<h2 id="supliment">Ce schimbă suplimentul în mușchi</h2>
<p>Suplimentul mărește rezerva de creatină din mușchi; nu adaugă ATP și nu stimulează nimic. Într-un studiu clasic, 5 g de creatină monohidrată luate de patru–șase ori pe zi au crescut creatina totală din mușchiul coapsei la 17 persoane. Aproximativ 20% sau mai mult din creatina reținută s-a regăsit ca fosfocreatină, iar conținutul de ATP al mușchiului nu s-a schimbat (${pubmed('1327657', 'Harris și colab., 1992')}).</p>
<p>Rezerva se umple și fără doze mari: într-un studiu pe 31 de bărbați, 3 g pe zi au crescut creatina totală din mușchi cu aproximativ 20% în 28 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}). Cât durează, pe zile, am detaliat în <a href="/blogs/news/in-cat-timp-face-efect-creatina">în cât timp își face efectul creatina</a>.</p>
<p>Ce înseamnă asta la efort a fost măsurat pe un grup mic. Doisprezece voluntari au făcut cinci reprize de câte 30 de contracții maxime ale coapsei, cu un minut de pauză între ele. După cinci zile cu 20 g de creatină pe zi, forța de vârf a fost mai mare spre finalul primei reprize și pe parcursul reprizelor a doua și a treia; în grupul placebo nu s-a schimbat nimic (${pubmed('8504634', 'Greenhaff și colab., 1993')}). Limitele: șase oameni pe grup și o doză de încărcare, de patru ori porția de pe eticheta noastră.</p>

<h2 id="mentiune">Ce spune mențiunea autorizată în UE</h2>
<p>Mențiunea de sănătate autorizată pentru creatină nu conține cuvântul „energie”. Textul oficial din ${REG} este: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”.</p>
<p>Condițiile fac parte din mențiune. Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină, iar mențiunea privește adulții care efectuează exerciții fizice de mare intensitate. „Eforturi succesive” înseamnă seturi, sprinturi sau reprize repetate, cu pauze între ele: exact situația în care fosfocreatina se consumă și se reface.</p>
<p>De aceea, „creatină pentru energie” scris pe o etichetă ar fi o promisiune pe care legea nu o acoperă. Mențiunile cu „metabolism energetic normal” există, dar aparțin unor vitamine și minerale, nu creatinei.</p>

<h2 id="ce-nu-face">Ce nu face creatina</h2>
<p>Creatina nu te trezește, nu ține loc de somn și nu se simte după prima doză. Sunt trei confuzii pe care le auzim des.</p>
<ul>
  <li><strong>Nu este cafeină.</strong> <a href="/products/creatina-creapure">Creatina Creapure®</a> are un singur ingredient. Senzația de „energie” dintr-un pre-workout vine de la cafeină: <a href="/products/nitrox">Nitrox 3D</a>, de exemplu, are 200 mg pe porție. Cafeina este un stimulent și nu are nicio mențiune de sănătate autorizată în UE.</li>
  <li><strong>Nu lucrează pe loc.</strong> Contează rezerva construită în zile și săptămâni, nu doza de dinaintea antrenamentului. O poți lua și seara.</li>
  <li><strong>Nu este pentru anduranță.</strong> O meta-analiză cu 13 studii pe sportivi antrenați a concluzionat că suplimentarea cu creatină monohidrată a fost ineficientă pentru performanța de anduranță (${pubmed('36877404', 'Fernández-Landa și colab., 2023')}).</li>
</ul>
<p>Dacă ești obosit în fiecare zi, nu doar la antrenament, nu cauți un supliment. Verifici somnul și mâncarea, iar dacă oboseala nu trece, mergi la medicul de familie.</p>

<h2 id="cum-o-iei">Cum o iei, dacă asta cauți</h2>
<p>Creatina se ia zilnic, 3–5 g, la orice oră, pentru că efectul ține de rezerva din mușchi, nu de moment.</p>
<ul>
  <li><a href="/products/creatina-creapure">Creatina Creapure®</a>: porție de 5 g de pulbere, doza zilnică de pe etichetă 3–5 g de creatină, în apă sau în shake.</li>
  <li><a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">Creatina monohidrată micronizată</a>: 5000 mg pe porția de 5 g, în 300–500 ml de apă.</li>
  <li>Aduni creatina din toate produsele: o porție de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 2400 mg, iar una de <a href="/products/nitrox-no-stim">Nitrox No-Stim</a>, 2200 mg.</li>
</ul>
<p>Eticheta cere lichide suficiente pe parcursul zilei și nu recomandă creatina sub 18 ani, în sarcină și în perioada de alăptare; cu o afecțiune sau un tratament, întrebi medicul. Dozele pe greutate sunt în <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>, combinația cu stimulentele în <a href="/blogs/news/pre-workout-cu-creatina">pre-workout cu creatină</a>, iar toate formatele în colecția <a href="/collections/creatina">Creatină</a>.</p>

${productBox(MICRO, 'Creatină monohidrată, fără aromă: 5000 mg pe porția de 5 g, 60 de porții în tub. Se amestecă în 300–500 ml de apă.', 'Vezi creatina micronizată')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Creatina îți dă energie?</h3>
<p>Nu în sensul de stimulent. Creatina mărește rezerva de fosfocreatină din mușchi, din care se reface ATP-ul în eforturile de câteva secunde. Nu te face mai treaz și nu înlocuiește somnul sau mâncarea.</p>
<h3>Creatina pentru energie: are rost?</h3>
<p>Are rost pentru eforturi scurte, repetate, de mare intensitate: mențiunea autorizată în UE vorbește despre performanța fizică în astfel de eforturi, la un consum zilnic de 3 g. Pentru oboseală sau pentru un ritm constant de durată, nu.</p>
<h3>Creatina te ține treaz ca o cafea?</h3>
<p>Nu. Creatina monohidrată nu este un stimulent, iar produsele noastre cu un singur ingredient nu conțin cafeină. De aceea o poți lua la orice oră.</p>
<h3>Simți ceva după prima doză de creatină?</h3>
<p>De obicei nu. La 3 g pe zi, rezerva din mușchi a crescut cu aproximativ 20% abia în 28 de zile, într-un studiu pe 31 de bărbați (${pubmed('8828669', 'Hultman și colab., 1996')}).</p>
<h3>Pot lua creatină seara, fără să-mi strice somnul?</h3>
<p>Eticheta nu fixează o oră, iar creatina monohidrată nu este un stimulent. Alegi momentul pe care îl poți respecta zilnic; detalii în <a href="/blogs/news/cand-se-ia-creatina-inainte-sau-dupa-antrenament">când se ia creatina</a>.</p>`;

const SOURCES = sources([
  src('Gastin PB. Energy system interaction and relative contribution during maximal exercise. Sports Med. 2001;31(10):725-41.', '11547894', '10.2165/00007256-200131100-00003'),
  src('Brosnan JT, Brosnan ME. Creatine: endogenous metabolite, dietary, and therapeutic supplement. Annu Rev Nutr. 2007;27:241-61.', '17430086', '10.1146/annurev.nutr.27.061406.093621'),
  src('Harris RC, Söderlund K, Hultman E. Elevation of creatine in resting and exercised muscle of normal subjects by creatine supplementation. Clin Sci (Lond). 1992;83(3):367-74.', '1327657', '10.1042/cs0830367'),
  src('Hultman E și colab. Muscle creatine loading in men. J Appl Physiol. 1996;81(1):232-7.', '8828669', '10.1152/jappl.1996.81.1.232'),
  src('Greenhaff PL și colab. Influence of oral creatine supplementation of muscle torque during repeated bouts of maximal voluntary exercise in man. Clin Sci (Lond). 1993;84(5):565-71.', '8504634', '10.1042/cs0840565'),
  src('Fernández-Landa J și colab. Effects of Creatine Monohydrate on Endurance Performance in a Trained Population: A Systematic Review and Meta-analysis. Sports Med. 2023;53(5):1017-1027.', '36877404', '10.1007/s40279-023-01823-2'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ce-este-creatina', title: 'Ce este creatina: la ce ajută, beneficii, doză și mituri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ce-este-creatina.jpg?v=1794568247', summary: 'Ce este creatina, ce spune mențiunea autorizată în UE și cum se ia: 3–5 g pe zi.' },
  { handle: 'in-cat-timp-face-efect-creatina', title: 'În cât timp își face efectul creatina: 6 zile sau 4 săptămâni', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-in-cat-timp-face-efect-creatina.jpg?v=1796398725', summary: 'Circa 6 zile cu încărcare de 20 g pe zi și circa 28 de zile cu 3 g pe zi.' },
]);

const META = {
  handle: 'creatina-iti-da-energie',
  title: 'Creatina îți dă energie? Ce face, de fapt, în mușchi',
  seoTitle: 'Creatina îți dă energie? Ce face, de fapt, în mușchi',
  seoDesc: 'Creatina îți dă energie? Nu ca un stimulent. Ce este fosfocreatina, ce schimbă suplimentul în mușchi, ce spune mențiunea autorizată în UE și cum o iei.',
  summary: 'Creatina nu dă energie în sensul unui stimulent: nu conține cafeină și nu se simte după o doză. În mușchi, sub formă de fosfocreatină, este rezerva din care se reface rapid ATP-ul în eforturile de câteva secunde; mențiunea autorizată în UE vorbește despre performanța în eforturi scurte, de mare intensitate, la 3 g pe zi.',
  keyword: 'creatina îți dă energie',
  tags: ['Creatină', 'hub:creatina', 'intent:ce-este/beneficii:creatina-energie-fosfocreatina'],
  imageAlt: '',
  intrebariRadar: ['creatina îți dă energie', 'creatina pentru energie'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'sursă de energie', 'energie rapidă', 'energie de durată', 'mai energic', 'plin de energie', 'energie garantat', 'oboseală cronică', 'crampe', 'rezultate maxime', 'puritate'], ['cel mai bun', 'garant', 'mai energic']);
