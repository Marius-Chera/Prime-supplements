// Lotul 8 (10.12.2026), nr. 13: mers-pe-jos-beneficii-ce-arata-studiile.
// Căutări: mers pe jos beneficii · mers pe jos calorii · mers pe jos km oră. „Beneficii” = ce arată studiile, cu limite; fără promisiuni.
// Dubluri verificate (Admin API, 10.12): handle inexistent; niciun articol cu „mers”, „pași” sau „plimbare” în titlu.
//   Perechea din lot 8 (nr. 12, 10000 de pași) tratează numărul de pași și conversia în km/kcal; aici: viteza, durata pe săptămână,
//   studiile despre mers (mortalitate, factori de risc cardiovascular, viteza de mers). Nu se leagă între ele (nr. 12 nu e în loturile 5–7).
// Cifre de energie: compendiul de activități 2024 (pacompendium.com, categoria Walking, citit 10.12.2026): 17152 mers 2,0–2,4 mph = 2,8 MET;
//   17190 mers 2,8–3,4 mph, moderat = 3,8 MET; 17200 mers 3,5–3,9 mph, alert = 4,8 MET; 17220 mers 4,0–4,4 mph (6,4–7,1 km/h) = 5,5 MET.
//   Conversii proprii mph → km/h (× 1,609): 3,2–3,9; 4,5–5,5; 5,6–6,3; 6,4–7,1. kcal/oră la 70 kg = MET × 70 (calcul aproximativ).
//   Doza din Kelly 2014 (11,25 MET-ore/săptămână) ÷ 3,8 MET ≈ 3 ore/săptămână ≈ 25 de minute pe zi (calcul propriu).
// Fapte de produs (Admin API în citire, 10.12.2026; ACTIVE, cu stoc):
//   prime-whey-1000g (465): 30 g cu 150–200 ml apă sau lapte, 1–4 porții/zi; 24,4 g proteine, 120,6 kcal (Blueberry Vanilla).
//   baton-proteic-caramel-sarat (29): aliment, 55 g, 20 g proteine, 209 kcal, 20,96 g carbohidrați (4,80 g zaharuri, 16,16 g polioli);
//     consumul excesiv poate avea efecte laxative; păstrare max. 25 °C, ferit de soare și de îngheț; alergeni: lapte, soia, grâu, orz.
// Mențiuni (Reg. 432/2012): proteinele (menținerea masei musculare).
// Studii verificate azi cu esummary + efetch (rezumat citit): 25344355 (Kelly 2014: 14 studii pentru mers, 280.000 participanți;
//   la 11,25 MET-ore/săpt. risc de deces cu 11% mai mic; cel mai mare efect în intervalul de doză cel mai mic), 25579505 (Murtagh 2015:
//   32 de articole, RCT ≥ 4 săpt., inactivi; VO2 +3,04 ml/kg/min, TA sistolică −3,58, diastolică −1,54 mmHg, talie −1,51 cm; lipidele
//   neschimbate), 39133765 (Liu 2024: 13 studii, 530.841 participanți; cei mai rapizi vs cei mai lenți HR 0,57; −6% la fiecare 0,1 m/s),
//   38242596 (Herrmann 2024, compendiul).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };
const BAR = { handle: 'baton-proteic-caramel-sarat', title: 'Baton proteic caramel sărat, 55 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_BATONPROTEIC_saltycaramel_front.jpg?v=1794828861' };
const COMP = pubmed('38242596', 'Herrmann și colab., 2024');

const SHORT = shortBox([
  `Mers pe jos regulat: este activitatea cu cele mai multe date; în studiile care urmăresc oameni ani la rând, cei care merg regulat au avut un risc de deces mai mic (${pubmed('25344355', 'Kelly și colab., 2014')}).`,
  `În studiile controlate, câteva săptămâni de mers au crescut capacitatea aerobă și au scăzut puțin tensiunea arterială la persoane inactive (${pubmed('25579505', 'Murtagh și colab., 2015')}).`,
  'La 5 km/h mergi în ritm moderat; un adult de 70 kg consumă aproximativ 266 kcal pe oră la acest ritm (calcul din compendiul de activități).',
  'Pentru mers nu ai nevoie de suplimente; contează încălțămintea, apa și mesele obișnuite.',
]);

const BODY = `<p><strong>Mersul pe jos are beneficii măsurate în studii: cei care merg regulat au avut un risc de deces din orice cauză mai mic, iar câteva săptămâni de mers au crescut capacitatea aerobă și au scăzut puțin tensiunea arterială. Un ritm de 5 km/h este mers moderat și consumă la 70 kg în jur de 266 kcal pe oră.</strong> Surse: ${pubmed('25344355', 'Kelly și colab., 2014')}; ${pubmed('25579505', 'Murtagh și colab., 2015')}.</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente. Cifrele de calorii sunt calcule făcute de noi din tabelele publicate; la masă dăm exemple cu produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-arata-studiile">Mersul pe jos: ce arată studiile</a></li>
  <li><a href="#viteza">Câți km pe oră și câte calorii</a></li>
  <li><a href="#mers-alert">Mersul alert: contează viteza?</a></li>
  <li><a href="#cat-timp">Cât să mergi pe săptămână</a></li>
  <li><a href="#ce-mananci">Ce mănânci și ce bei</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-arata-studiile">Mersul pe jos: ce arată studiile</h2>
<p>Mersul pe jos este legat, în studiile mari, de un risc mai mic de deces și de mici îmbunătățiri ale tensiunii și ale capacității aerobe (${pubmed('25579505', 'Murtagh și colab., 2015')}). Cifrele de mai jos spun și cât de mare a fost efectul.</p>
<p><strong>Studii pe termen lung.</strong> O meta-analiză a adunat 14 studii despre mers, cu aproximativ 280.000 de participanți sănătoși la început. La o doză de 11,25 MET-ore pe săptămână, mersul s-a asociat cu un risc de deces din orice cauză cu 11% mai mic, după ce autorii au ținut cont de restul activității fizice. Cel mai mare câștig a apărut la trecerea de la foarte puțin mers la puțin mers (${pubmed('25344355', 'Kelly și colab., 2014')}).</p>
<p><strong>Studii controlate.</strong> O meta-analiză a 32 de articole despre programe de mers de cel puțin 4 săptămâni, la persoane inactive, comparate cu grupuri fără exerciții, a găsit o capacitate aerobă mai mare cu 3,04 ml/kg/min, tensiunea sistolică mai mică cu 3,58 mmHg și cea diastolică cu 1,54 mmHg, plus o talie mai mică cu 1,51 cm. Lipidele din sânge nu s-au schimbat (${pubmed('25579505', 'Murtagh și colab., 2015')}).</p>
<p><strong>Limitele.</strong> Studiile pe termen lung arată asocieri, nu cauze (${pubmed('25344355', 'Kelly și colab., 2014')}): cine merge mult poate avea și alte obiceiuri diferite. Efectele din cele controlate sunt medii, pe grupuri; la tine pot fi mai mari sau mai mici. Mersul nu înlocuiește tratamentele: dacă ai tensiune mare sau altă afecțiune, discuți programul cu medicul.</p>

${productBox(BAR, 'Aliment, nu supliment: un baton de 55 g are 20 g de proteine și 209 kcal. Conține polioli: consumul excesiv poate avea efecte laxative. Alergeni: lapte, soia, grâu, orz.', 'Vezi batonul')}

<h2 id="viteza">Câți km pe oră și câte calorii</h2>
<p>Mersul moderat înseamnă aproximativ 4,5–5,5 km pe oră, iar mersul alert 5,6–7 km pe oră. Caloriile cresc odată cu viteza, iar compendiul de activități fizice dă costul fiecărui ritm în MET, unde 1 MET este aproximativ ce consumi stând (${COMP}).</p>
${table(['Ritmul', 'Viteza', 'MET (compendiul 2024)', 'kcal pe oră la 70 kg'], [
  ['lent', 'aprox. 3,2–3,9 km/h', '2,8', 'aprox. 196'],
  ['moderat', 'aprox. 4,5–5,5 km/h', '3,8', 'aprox. 266'],
  ['alert', 'aprox. 5,6–6,3 km/h', '4,8', 'aprox. 336'],
  ['foarte alert', 'aprox. 6,4–7,1 km/h', '5,5', 'aprox. 385'],
])}
<p>Calcul aproximativ: MET × greutatea în kg, pentru o oră, pe teren plan. Vitezele din compendiu sunt în mile pe oră; le-am transformat în km/h. Valorile sunt medii pentru adulți de 19–59 de ani; urcușul și rucsacul ridică mult cifra (${COMP}).</p>
<p>Un reper fără ceas: la mers moderat poți vorbi în propoziții întregi, la mers alert vorbești mai scurt, iar la foarte alert abia mai poți vorbi.</p>

<h2 id="mers-alert">Mersul alert: contează viteza?</h2>
<p>Viteza contează în studii: oamenii care merg mai repede au avut un risc mai mic de deces decât cei care merg încet. O meta-analiză cu 13 studii și 530.841 de participanți a găsit, la cei mai rapizi față de cei mai lenți, un risc cu 43% mai mic; fiecare 0,1 m/s în plus s-a asociat cu 6% mai puțin risc (${pubmed('39133765', 'Liu și colab., 2024')}).</p>
<p>Limita e importantă: viteza de mers este și un semn al stării de sănătate. Cine e bolnav merge mai încet, deci meta-analiza nu dovedește că grăbirea pasului schimbă riscul (${pubmed('39133765', 'Liu și colab., 2024')}). Practic, un mers alert de 20–30 de minute pe zi e un obiectiv rezonabil pentru un adult sănătos, adăugat treptat.</p>
<ul>
  <li><strong>Începi din ce faci acum</strong>, cu 10 minute în plus pe zi, și crești în câteva săptămâni.</li>
  <li><strong>Încălzești primele 5 minute</strong> în ritm lent, apoi accelerezi.</li>
  <li><strong>Pe munte</strong> ritmul e altul și contează mâncarea din rucsac: vezi <a href="/blogs/news/suplimente-pentru-drumetii-si-munte">ce iei cu tine pe munte</a>.</li>
</ul>

<h2 id="cat-timp">Cât să mergi pe săptămână</h2>
<p>Doza folosită ca reper în meta-analiza despre mers, 11,25 MET-ore pe săptămână, înseamnă cam 3 ore de mers moderat pe săptămână, adică în jur de 25 de minute pe zi (${pubmed('25344355', 'Kelly și colab., 2014')}). Calculul nostru: 11,25 împărțit la 3,8 MET, valoarea mersului moderat din compendiu.</p>
${table(['Cât mergi', 'Pe săptămână', 'Ce poți face concret'], [
  ['15 minute pe zi', 'aprox. 1,75 ore', 'drumul până la stație și înapoi'],
  ['25 de minute pe zi', 'aprox. 3 ore', 'o plimbare după prânz sau după cină'],
  ['45 de minute pe zi', 'aprox. 5,25 ore', 'mersul la birou pe jos, dus-întors'],
])}
<p>Nu trebuie să fie o singură plimbare: și bucățile de 10 minute se adună. Dacă vrei să numeri pașii, tura de 25 de minute în ritm moderat înseamnă aproximativ 2500 de pași, la circa 100 de pași pe minut (calcul aproximativ).</p>

<h2 id="ce-mananci">Ce mănânci și ce bei</h2>
<p>Pentru mers nu ai nevoie de suplimente: mesele obișnuite, apa și încălțămintea comodă sunt suficiente. Proteinele contează pentru toată lumea, nu doar pentru sportivi, mai ales odată cu vârsta.</p>
<ul>
  <li><strong>Apa:</strong> la plimbările scurte bei înainte și după; vara și la ture de peste o oră iei o sticlă cu tine.</li>
  <li><strong>Gustarea:</strong> la ture lungi, ceva ușor de cărat. Un <a href="/products/baton-proteic-caramel-sarat">baton proteic caramel sărat</a> are 20 g de proteine și 209 kcal; ține-l ferit de soare și de îngheț, iar dacă mănânci mai multe, poliolii pot avea efecte laxative. Celelalte arome sunt în colecția <a href="/collections/batoane-proteice">Batoane proteice</a>.</li>
  <li><strong>Proteinele din zi:</strong> împărțite în 3–4 mese. Dacă nu ajungi la necesar din mâncare, o porție de <a href="/products/prime-whey-1000g">Prime Whey</a> are 24,4 g de proteine (aroma Blueberry Vanilla). Din ${REG}: „Proteinele contribuie la menținerea masei musculare”.</li>
</ul>
<p>Mai multe despre momentul shake-ului, în articolul <a href="/blogs/news/cand-se-ia-proteina">când se ia proteina</a>, iar despre batoane, în <a href="/blogs/news/baton-proteic-dupa-antrenament">ce conține un baton proteic</a>.</p>

${productBox(WHEY, 'Proteină din zer: 24,4 g de proteine și 120,6 kcal la porția de 30 g (aroma Blueberry Vanilla), cu 150–200 ml de apă sau lapte.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce beneficii are mersul pe jos?</h3>
<p>Cei care merg regulat au avut un risc de deces din orice cauză mai mic, iar programele de câteva săptămâni au crescut capacitatea aerobă și au scăzut puțin tensiunea arterială la persoane inactive (${pubmed('25579505', 'Murtagh și colab., 2015')}). Sunt efecte medii, pe grupuri, nu promisiuni pentru fiecare.</p>
<h3>Câte calorii consumi la o oră de mers pe jos?</h3>
<p>La 70 kg, aproximativ 196 kcal pe oră la mers lent, 266 la mers moderat și 336 la mers alert. Este un calcul din valorile medii ale compendiului de activități; greutatea, urcușul și rucsacul schimbă cifra.</p>
<h3>Câți km faci într-o oră de mers pe jos?</h3>
<p>Aproximativ 4,5–5,5 km la mers moderat și 5,6–7 km la mers alert. Sub 4 km pe oră este mers lent, de plimbare.</p>
<h3>Cât trebuie să mergi pe jos pe zi?</h3>
<p>Un reper de pornire este în jur de 25 de minute de mers moderat pe zi, adică cam 3 ore pe săptămână. Și mai puțin contează, mai ales dacă pornești de la aproape zero.</p>
<h3>Mersul pe jos e la fel de bun ca alergarea?</h3>
<p>Sunt eforturi diferite: alergarea consumă mai mult în același timp, mersul se poate face zilnic, de aproape oricine, fără echipament special. Alegi ce poți face constant.</p>`;

const SOURCES = sources([
  src('Kelly P și colab. Systematic review and meta-analysis of reduction in all-cause mortality from walking and cycling and shape of dose response relationship. Int J Behav Nutr Phys Act. 2014;11:132.', '25344355', '10.1186/s12966-014-0132-x'),
  src('Murtagh EM și colab. The effect of walking on risk factors for cardiovascular disease: an updated systematic review and meta-analysis of randomised control trials. Prev Med. 2015;72:34-43.', '25579505', '10.1016/j.ypmed.2014.12.041'),
  src('Liu Y și colab. Dose-response association between walking speed and all-cause mortality: A systematic review and meta-analysis of cohort studies. J Sports Sci. 2024;42(14):1313-1322.', '39133765', '10.1080/02640414.2024.2390302'),
  src('Herrmann SD și colab. 2024 Adult Compendium of Physical Activities: A third update of the energy costs of human activities. J Sport Health Sci. 2024;13(1):6-12.', '38242596', '10.1016/j.jshs.2023.10.010'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'baton-proteic-dupa-antrenament', title: 'Baton proteic după antrenament: ce conține și când îl mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-6-9-baton-proteic-caramel-sarat-seasonal-1779953480336.png?v=1795908214', summary: 'Ce are un baton de 55 g și ce verifici pe etichetă: zaharuri, polioli, alergeni.' },
  { handle: 'suplimente-pentru-drumetii-si-munte', title: 'Suplimente pentru drumeții și munte: ce iei în rucsac', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-lot7-suplimente-pentru-drumetii-si-munte.jpg?v=1796918481', summary: 'Mâncare și apă înainte de suplimente: ce cari pe o tură de o zi.' },
]);

const META = {
  handle: 'mers-pe-jos-beneficii-ce-arata-studiile',
  title: 'Mers pe jos: beneficii după studii, viteză și calorii',
  seoTitle: 'Mers pe jos: beneficii, km pe oră și calorii',
  seoDesc: 'Mers pe jos: ce beneficii au găsit studiile, câți km faci pe oră, câte calorii consumi după ritm și cât să mergi pe săptămână. Cu cifre și limite.',
  summary: 'Mersul pe jos are beneficii măsurate în studii: cei care merg regulat au avut un risc de deces mai mic, iar programele de câteva săptămâni au crescut capacitatea aerobă și au scăzut puțin tensiunea. La 5 km/h mergi moderat și consumi, la 70 kg, în jur de 266 kcal pe oră.',
  keyword: 'mers pe jos',
  tags: ['Batoane proteice', 'hub:batoane-proteice', 'intent:altele:mers-pe-jos'],
  imageAlt: 'Două persoane care merg alert pe o alee de parc toamna, în pantofi sport',
  intrebariRadar: ['Ce beneficii are mersul pe jos?', 'Câte calorii consumi la o oră de mers pe jos?', 'Câți km faci într-o oră de mers pe jos?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'energie', 'sursă de', 'arde', 'vindec'], ['garantat', 'slăb', 'energie', 'arde']);
