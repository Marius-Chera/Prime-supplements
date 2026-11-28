// Rescrierea articolului scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta (28.11.2026), pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 2.170 afișări, poziția 5,6, 31 de clicuri. Căutări: „scortisoara ceylon” (62, 24,3), „care scortisoara este mai buna” (57, 8,3),
// „scortisoara ceylon vs cassia” (55, 4,1), „scortisoara cassia sau ceylon” (54, 5,0), „care este cea mai buna scortisoara” (44, 7,9),
// „cumarina din scortisoara” (36, 7,8), „diferenta dintre scortisoara si scortisoara ceylon” (34, 2,8), „cea mai buna scortisoara ceylon” (22, 8,0).
// Fapte de produs: pagina scortisoara-ceylon-bio-200g (citită pe 28.11). Pentru scorțișoară nu există mențiuni de sănătate în UE: doar condiment.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, A, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'scortisoara-ceylon-bio-200g', title: 'Scorțișoară de Ceylon pudră bio – 200 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_SCORTISOARADECELYON_200g_front.jpg?v=1749666729' };
const REG_AROME = '<a href="https://eur-lex.europa.eu/eli/reg/2008/1334/oj" rel="noopener">Regulamentul (CE) nr. 1334/2008</a>';

const META = {
  handle: 'scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta',
  id: 'gid://shopify/Article/1023305089399',
  title: 'Scorțișoară Ceylon vs Cassia: diferențe și care e mai bună',
  seoTitle: 'Scorțișoară Ceylon vs Cassia: care e mai bună și de ce',
  seoDesc: 'Scorțișoară Ceylon sau Cassia? Diferențele de cumarină, gust și aspect, câtă Cassia poți mânca pe zi după limita EFSA și cum recunoști Ceylon pe etichetă.',
  summary: 'Scorțișoara Ceylon (Cinnamomum verum) și Cassia diferă mai ales prin cumarină: Ceylon are doar urme, iar Cassia, cea din majoritatea magazinelor, poate avea câteva grame pe kilogram. Pentru consum zilnic, Ceylon este alegerea mai prudentă; o recunoști după denumirea de pe etichetă, culoarea deschisă și bețișoarele subțiri, rulate în straturi.',
  keyword: 'scortisoara ceylon',
  imageAlt: 'Scorțișoară Ceylon vs Cassia: două grămezi de bețișoare de scorțișoară, unele groase și altele subțiri, cu o frunză verde, pe fundal alb',
};

const SHORT = [
  'Diferența principală dintre Ceylon și Cassia este cumarina: Ceylon are doar urme, Cassia poate avea 2–7 g pe kilogram.',
  'Doza zilnică tolerabilă de cumarină este 0,1 mg pe kilogram corp (EFSA); o linguriță de Cassia o poate depăși la un adult de 60 kg.',
  'Pentru consum zilnic, Ceylon (Cinnamomum verum) este alegerea mai prudentă; o recunoști după eticheta cu denumirea exactă.',
  'Ceylon are gust fin, ușor dulce, culoare deschisă și bețișoare subțiri, rulate în multe straturi.',
];

const BODY = `<p><strong>Scorțișoara Ceylon (Cinnamomum verum) și scorțișoara Cassia diferă mai ales prin cumarină: Ceylon conține doar urme, iar Cassia, cea vândută în majoritatea magazinelor, poate avea câteva grame de cumarină pe kilogram.</strong> De aceea, dacă folosești scorțișoară zilnic, Ceylon este alegerea mai prudentă. Pe lângă asta, Ceylon are un gust mai fin și mai dulce, o culoare mai deschisă și un preț mai mare, din cauza recoltării manuale.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ceylon-vs-cassia">Scorțișoară Ceylon vs Cassia: diferențele</a></li>
  <li><a href="#cumarina">Cumarina din scorțișoară: ce este și cât e prea mult</a></li>
  <li><a href="#care-e-mai-buna">Care scorțișoară este mai bună</a></li>
  <li><a href="#cum-recunosti">Cum recunoști scorțișoara Ceylon</a></li>
  <li><a href="#in-bucatarie">Scorțișoara Ceylon în bucătărie</a></li>
  <li><a href="#bio">Ce înseamnă mențiunea „bio”</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ceylon-vs-cassia">Scorțișoară Ceylon vs Cassia: diferențele</h2>
<p>Scorțișoara Ceylon este scoarța interioară a arborelui <em>Cinnamomum verum</em> („scorțișoara adevărată”), originar din Sri Lanka. Sub numele de Cassia se vând alte specii, mai ales <em>Cinnamomum cassia</em>, <em>C. burmannii</em> și <em>C. loureiroi</em>, din China, Indonezia și Vietnam.</p>
${table(['Ce compari', 'Scorțișoară Ceylon', 'Scorțișoară Cassia'], [
  ['Specia', '<em>Cinnamomum verum</em> (<em>C. zeylanicum</em>)', '<em>C. cassia</em>, <em>C. burmannii</em>, <em>C. loureiroi</em>'],
  ['Cumarină', 'doar urme', 'de obicei 2.650–7.017 mg/kg în pudrele testate'],
  ['Gust', 'fin, ușor dulce, floral', 'puternic, iute, lemnos'],
  ['Culoarea pudrei', 'brun-roșcat deschis', 'maro închis'],
  ['Bețișoarele', 'subțiri, rulate în multe straturi, se rup ușor', 'groase, un singur strat tare, ca o țeavă'],
  ['Preț', 'mai mare (recoltare manuală)', 'mai mic'],
  ['Unde o găsești', 'magazine specializate, marcată explicit „Ceylon”', 'majoritatea supermarketurilor, ca „scorțișoară”'],
])}
<p>Cifrele de cumarină vin din analize de laborator. Un studiu din SUA pe scoarțe autentificate a găsit că <em>C. verum</em> conține doar urme de cumarină, în timp ce toate cele trei specii de Cassia au cantități mari; cumarina a apărut în toate probele de scorțișoară cumpărate din magazine (${pubmed('23627682', 'Wang și colab., 2013')}). În Cehia, 60 de probe de scorțișoară măcinată din 12 mărci au avut în medie între 2.650 și 7.017 mg de cumarină pe kilogram, iar proba de Ceylon adusă direct din Sri Lanka nu a avut deloc (${pubmed('22761548', 'Blahová și Svobodová, 2012')}).</p>

<h2 id="cumarina">Cumarina din scorțișoară: ce este și cât e prea mult</h2>
<p>Cumarina este un compus aromatic natural, prezent în cantități mari în Cassia. În doze mari poate afecta ficatul la persoanele sensibile. Autoritatea Europeană pentru Siguranța Alimentară a stabilit o doză zilnică tolerabilă de 0,1 mg de cumarină pe kilogram corp, valoare confirmată și de analiza datelor pe oameni a institutului german BfR (${pubmed('20024932', 'Abraham și colab., 2010')}). Aceeași analiză notează că marii consumatori de Cassia pot ajunge la această limită.</p>
${table(['Persoana', 'Limita zilnică de cumarină', 'Cassia care o atinge (la 3.000 mg/kg)'], [
  ['Adult de 80 kg', '8 mg', 'aproximativ 2,7 g (puțin peste o linguriță)'],
  ['Adult de 60 kg', '6 mg', 'aproximativ 2 g (sub o linguriță)'],
  ['Copil de 20 kg', '2 mg', 'aproximativ 0,7 g (un sfert de linguriță)'],
])}
<p>Calculul este aproximativ: o linguriță rasă de pudră are în jur de 2,5 g, iar cumarina din Cassia variază mult de la un lot la altul. Pentru Ceylon, la urmele de cumarină găsite în analize, aceeași linguriță rămâne mult sub limită.</p>
<p>În UE, ${REG_AROME} stabilește cantități maxime de cumarină în alimentele care conțin scorțișoară: 50 mg/kg în produsele de patiserie tradiționale sau de sezon, 20 mg/kg în cerealele pentru micul dejun, 15 mg/kg în produsele de patiserie fină și 5 mg/kg în deserturi. Pentru condimentul vândut ca atare nu există o limită, de aceea contează ce alegi.</p>
<p>Dacă iei anticoagulante sau alte medicamente metabolizate de ficat, ori ai o afecțiune hepatică, discută cu medicul înainte să consumi regulat cantități mai mari de scorțișoară.</p>

${productBox(P, 'Scorțișoară de Ceylon măcinată, din agricultură ecologică, un singur ingredient, pungă de 200 g din hârtie kraft, din gama Prime Health.', 'Vezi produsul')}

<h2 id="care-e-mai-buna">Care scorțișoară este mai bună</h2>
<p>Care scorțișoară este mai bună depinde de cât folosești. Pentru consum zilnic, în terci de ovăz, cafea sau shake-uri, scorțișoara Ceylon este alegerea mai bună, pentru că aduce mult mai puțină cumarină. Pentru o prăjitură ocazională, Cassia nu e o problemă, iar gustul ei puternic e chiar căutat în unele rețete.</p>
<ul>
  <li><strong>Folosești scorțișoară zilnic sau gătești pentru copii:</strong> alege Ceylon.</li>
  <li><strong>Vrei gust fin, ușor dulce, în deserturi și cafea:</strong> Ceylon.</li>
  <li><strong>Vrei gust iute în preparate sărate, ocazional:</strong> Cassia merge, în cantități mici.</li>
</ul>
<p>Poate ai citit și despre „beneficiile” scorțișoarei Ceylon. O recenzie sistematică din 2013 a strâns 70 de lucrări, aproape toate de laborator și pe animale; autorii notează că datele pe oameni sunt puține și că sunt necesare studii controlate (${pubmed('24148965', 'Ranasinghe și colab., 2013')}). Pentru scorțișoară nu există mențiuni de sănătate autorizate în UE, așa că o tratăm doar ca pe un condiment.</p>

<h2 id="cum-recunosti">Cum recunoști scorțișoara Ceylon</h2>
<p>În supermarketuri, majoritatea produselor marcate simplu „scorțișoară” sunt Cassia. Ca să cumperi Ceylon, verifică trei lucruri:</p>
<ol>
  <li><strong>Denumirea de pe etichetă:</strong> „scorțișoară de Ceylon” sau <em>Cinnamomum verum</em> / <em>C. zeylanicum</em>. Dacă scrie doar „scorțișoară”, cel mai probabil este Cassia.</li>
  <li><strong>Culoarea:</strong> pudra de Ceylon este brun-roșcat deschisă; Cassia e maro închis.</li>
  <li><strong>Bețișoarele:</strong> la Ceylon sunt subțiri, rulate în multe straturi fine, ca un trabuc, și se sfărâmă ușor; la Cassia sunt un singur strat gros și tare.</li>
</ol>
<p>Prețul singur nu este un criteriu sigur. Mirosul ajută și el: Ceylon miroase subtil și dulceag, nu înțepător.</p>

<h2 id="in-bucatarie">Scorțișoara Ceylon în bucătărie</h2>
<p>Scorțișoara Ceylon se folosește pentru gust, în cantitățile mici din rețete: de la un vârf de cuțit până la o linguriță. O poți pune în terciul de ovăz, în iaurt, în cafea sau ceai, în clătite și în preparatele cu mere sau dovleac. Merge și în rețete sărate, cum ar fi tocănițele sau marinadele de inspirație orientală.</p>
<p>Sportivii cu care lucrăm o pun des în deserturile proteice, unde aroma ei ușor dulce face ca rețeta să ceară mai puțin zahăr adăugat. Idei găsești în <a href="/blogs/news/retete-crema-orez-6-idei-dulci-proteice">rețetele cu cremă de orez</a> și în <a href="/blogs/news/retete-rapide-proteina-whey-micul-dejun">rețetele cu proteină whey pentru micul dejun</a>.</p>
<p>La 100 g, pudra de Ceylon Prime Health are 247 kcal și 54,3 g de fibre, conform etichetei; la o linguriță (aproximativ 2,5 g) asta înseamnă circa 6 kcal și 1,4 g de fibre (calcul aproximativ).</p>

<h2 id="bio">Ce înseamnă mențiunea „bio”</h2>
<p>În UE, mențiunile „bio” și „ecologic” sunt protejate și apar pe etichetă împreună cu codul organismului de control. Condimentele bio nu pot fi tratate cu radiații ionizante; în producția convențională, un condiment iradiat trebuie etichetat ca „iradiat”. Păstrează punga într-un loc răcoros, ferit de lumină, umiditate și căldură; pudra își păstrează aroma aproximativ 6–12 luni după deschidere.</p>

${productBox(P, 'Un singur ingredient: scorțișoară de Ceylon pudră bio. Pungă de 200 g, pentru terci de ovăz, iaurt, cafea și deserturi.', 'Comandă Scorțișoara de Ceylon')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este diferența dintre scorțișoara Ceylon și Cassia?</h3>
<p>Principala diferență este cumarina: Ceylon are doar urme, iar Cassia poate avea câteva grame pe kilogram. Ceylon are și gust mai fin, culoare mai deschisă și bețișoare subțiri, rulate în straturi.</p>
<h3>Care scorțișoară este mai bună?</h3>
<p>Pentru consum zilnic, scorțișoara Ceylon, pentru că aduce mult mai puțină cumarină. Cassia rămâne potrivită ocazional, în cantități mici.</p>
<h3>Ce este cumarina din scorțișoară?</h3>
<p>Un compus aromatic natural, prezent mai ales în Cassia. Doza zilnică tolerabilă este 0,1 mg pe kilogram corp, adică 6 mg pentru un adult de 60 kg.</p>
<h3>Câtă scorțișoară pot mânca pe zi?</h3>
<p>Din Cassia, sub o linguriță pe zi la un adult de 60 kg, ca să rămâi sub limita de cumarină. Ceylon, la cantitățile din rețete (până la o linguriță), aduce mult mai puțină cumarină.</p>
<h3>Este sigură scorțișoara Ceylon pentru copii?</h3>
<p>În cantitățile mici folosite în mâncare, Ceylon aduce mult mai puțină cumarină decât Cassia, ceea ce contează la copii, pentru că au greutate mică. Pentru copiii cu afecțiuni sau alergii, întreabă medicul pediatru.</p>
<h3>Unde găsesc scorțișoară Ceylon?</h3>
<p>Rar în supermarket, de obicei ca bețișoare. Pudra de Ceylon se găsește mai ales în magazinele specializate; verifică denumirea exactă pe etichetă.</p>

<p>Mai multe produse din această categorie găsești în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = [
  { cite: 'Wang YH, Avula B, Nanayakkara NP și colab. Cassia cinnamon as a source of coumarin in cinnamon-flavored food and food supplements in the United States. J Agric Food Chem. 2013;61(18):4470-6.', pmid: '23627682', doi: '10.1021/jf4005862' },
  { cite: 'Blahová J, Svobodová Z. Assessment of coumarin levels in ground cinnamon available in the Czech retail market. ScientificWorldJournal. 2012;2012:263851.', pmid: '22761548', doi: '10.1100/2012/263851' },
  { cite: 'Abraham K, Wöhrlin F, Lindtner O și colab. Toxicology and risk assessment of coumarin: focus on human data. Mol Nutr Food Res. 2010;54(2):228-39.', pmid: '20024932', doi: '10.1002/mnfr.200900281' },
  { cite: 'Ranasinghe P, Pigera S, Premakumara GA și colab. Medicinal properties of „true” cinnamon (Cinnamomum zeylanicum): a systematic review. BMC Complement Altern Med. 2013;13:275.', pmid: '24148965', doi: '10.1186/1472-6882-13-275' },
  { cite: 'Regulamentul (CE) nr. 1334/2008 privind aromele și anumite ingrediente alimentare cu proprietăți aromatizante, anexa III (cumarina).', url: 'https://eur-lex.europa.eu/eli/reg/2008/1334/oj', label: 'EUR-Lex' },
];

const RELATED = [
  { handle: 'retete-crema-orez-6-idei-dulci-proteice', title: 'Rețete cu cremă de orez: 6 idei dulci și proteice, fără foc', img: A + 'blog-retete-crema-orez-6-idei-dulci-proteice.jpg?v=1792296778', summary: 'Șase deserturi proteice rapide, unde scorțișoara Ceylon se potrivește bine.' },
  { handle: 'retete-rapide-proteina-whey-micul-dejun', title: 'Rețete cu proteină whey pentru micul dejun: 5 idei rapide', img: A + 'blog-retete-rapide-proteina-whey-micul-dejun.jpg?v=1792296723', summary: 'Cinci mic-dejunuri cu proteină whey, gata în câteva minute.' },
  { handle: 'bauturi-fara-zahar-indulcite-stevia-trebuie-sa-stii', title: 'Băuturi fără zahăr îndulcite cu stevia: ce trebuie să știi', img: A + 'blog-bauturi-fara-zahar-indulcite-stevia-trebuie-sa-stii.jpg?v=1792667533', summary: 'Ce înseamnă „fără zahăr” pe etichetă și cum citești îndulcitorii.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['glicemi', 'diabet', 'colesterol', 'inflama', 'antioxid', 'aurul']);
