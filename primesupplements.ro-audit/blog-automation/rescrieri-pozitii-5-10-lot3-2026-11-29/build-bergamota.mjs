// Rescrierea articolului bergamota-este-se-foloseste-suplimente (29.11.2026), pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 842 afișări, poziția 8,5, 6 clicuri. Căutări: „ce este bergamota” (137, 10,5), „bergamot” (107, 10,5),
// „bergamota” (65, 10,2), „bergamota fruct” (63, 7,8), „bergamotă” (49, 7,8), „bergamotă ce este” (32, 8,2), „citrus bergamot” (21, 13,6).
// Fapte de produs: corpul vechi + descrierea produsului citrus-bergamot (Admin GraphQL, citită pe 29.11; .js dădea 429).
// Bergamota NU are mențiuni de sănătate autorizate în UE: fără colesterol, glicemie, inimă sau alt efect.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, A, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'citrus-bergamot', title: 'Extract de bergamotă Citrus Bergamot – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_CITRUSBERGAMOT_80cabs_front.jpg?v=1749666739' };

const META = {
  handle: 'bergamota-este-se-foloseste-suplimente',
  id: 'gid://shopify/Article/1025496416631',
  title: 'Bergamota: ce este, cum arată fructul și la ce se folosește',
  seoTitle: 'Ce este bergamota: fructul, ceaiul Earl Grey și uleiul',
  seoDesc: 'Ce este bergamota (Citrus bergamia): fructul citric din Calabria, gustul lui, aroma din ceaiul Earl Grey, uleiul esențial și soarele, plus suplimentul.',
  summary: 'Bergamota (Citrus bergamia) este un fruct citric amar-acrișor, crescut mai ales în Calabria, în sudul Italiei. Nu se mănâncă precum portocala: din coaja ei se obține uleiul esențial folosit în parfumuri și în aroma ceaiului Earl Grey. Vezi cum arată fructul, de ce uleiul pe piele cere atenție la soare și ce conține suplimentul Citrus Bergamot.',
  keyword: 'bergamota',
  imageAlt: 'Flacon Citrus Bergamot Prime Health lângă fructe de bergamotă proaspete, unul tăiat în jumătate',
};

const SHORT = [
  'Bergamota (Citrus bergamia) este un fruct citric, considerat un hibrid de portocală amară și lămâie, crescut mai ales în Calabria, în sudul Italiei.',
  'Are gust amar și acru, așa că nu se mănâncă precum portocala; se folosește pentru coajă, ulei esențial, suc și arome, de exemplu în ceaiul Earl Grey.',
  'Uleiul esențial conține bergapten, un compus care, pe pielea expusă la soare sau la solar, poate provoca reacții fototoxice.',
  'Suplimentul Citrus Bergamot are 500 mg de extract apos uscat din fruct, 38% polifenoli, 1 capsulă pe zi; bergamota nu are mențiuni de sănătate autorizate în UE.',
];

const BODY = `<p><strong>Bergamota este fructul arborelui Citrus bergamia, un citric de mărimea unei portocale, cu coaja galben-verzuie și gust amar-acrișor, crescut mai ales în Calabria, în sudul Italiei.</strong> Nu se mănâncă la fel ca portocala. Este cunoscută pentru uleiul esențial din coajă, folosit în parfumuri, cosmetice și în aroma ceaiului Earl Grey. În suplimente apare ca extract uscat din fruct, în capsule.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este-bergamota">Ce este bergamota</a></li>
  <li><a href="#bergamota-fruct">Bergamota fruct: cum arată, ce gust are și unde crește</a></li>
  <li><a href="#la-ce-se-foloseste">La ce se folosește bergamota</a></li>
  <li><a href="#ulei-esential">Uleiul esențial de bergamotă și soarele</a></li>
  <li><a href="#citrus-bergamot">Citrus Bergamot: ce conține suplimentul</a></li>
  <li><a href="#ce-au-masurat-cercetatorii">Ce au măsurat cercetătorii</a></li>
  <li><a href="#cine-intreaba-medicul">Cine întreabă medicul înainte</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este-bergamota">Ce este bergamota</h2>
<p>Bergamota, numită științific <em>Citrus bergamia</em> Risso et Poiteau, este o plantă din familia Rutaceae, aceeași cu a lămâiului și a portocalului. O recenzie a Universității din Messina o descrie ca pe un hibrid între portocala amară și lămâie, o plantă endemică pentru regiunea Calabria, iar fructul este folosit în primul rând pentru extragerea uleiului esențial, întrebuințat în parfumuri, cosmetice, alimente și dulciuri (${pubmed('25784877', 'Navarra și colab., 2015')}).</p>
<p>În engleză fructul se numește <em>bergamot</em> sau <em>bergamot orange</em>. Tot „bergamot” se numește în engleză și o plantă de grădină din genul <em>Monarda</em>, fără legătură cu fructul citric.</p>

<h2 id="bergamota-fruct">Bergamota fruct: cum arată, ce gust are și unde crește</h2>
<p>Fructul de bergamotă seamănă cu o portocală mică sau cu o lămâie rotundă. Coaja este groasă și parfumată, verde când fructul e necopt și galbenă la maturitate. Miezul este verzui-gălbui, zemos, cu gust acru și amar.</p>
${table(['Ce compari', 'Bergamotă', 'Portocală', 'Lămâie'], [
  ['Denumire științifică', '<em>Citrus bergamia</em>', '<em>Citrus sinensis</em>', '<em>Citrus limon</em>'],
  ['Gust', 'amar și acru', 'dulce, ușor acrișor', 'acru'],
  ['Se mănâncă proaspătă', 'rar; mai ales suc, coajă, dulceață', 'da', 'mai ales suc și coajă'],
  ['Folosire principală', 'ulei esențial din coajă, arome', 'fruct proaspăt, suc', 'suc, coajă, gătit'],
  ['Unde crește', 'mai ales Calabria (sudul Italiei)', 'zone mediteraneene și tropicale', 'zone mediteraneene și tropicale'],
])}
<p>Bergamota are nevoie de climă blândă, fără îngheț, de aceea cultura este concentrată pe coasta provinciei Reggio Calabria. Recoltarea are loc în general iarna.</p>
<p>Fructul proaspăt ajunge rar în magazinele din România. Dacă îl găsești, îl folosești ca pe o lămâie: coaja rasă în prăjituri, sucul în dressinguri.</p>

<h2 id="la-ce-se-foloseste">La ce se folosește bergamota</h2>
<p>Bergamota se folosește mai mult pentru aromă decât ca aliment, iar fiecare parte a fructului ajunge în alt produs.</p>
${table(['Forma', 'Din ce parte a fructului', 'Unde o întâlnești'], [
  ['Ulei esențial', 'coaja, prin presare la rece', 'parfumuri, cosmetice, aromaterapie'],
  ['Aromă de bergamotă', 'ulei sau extract din coajă', 'ceai Earl Grey, dulciuri, băuturi'],
  ['Suc', 'miezul fructului', 'băuturi, gătit, materie primă pentru extracte'],
  ['Extract apos uscat', 'fructul, extras cu apă, apoi uscat', 'suplimente în capsule, cum este Citrus Bergamot'],
])}
<p><strong>În ceaiul Earl Grey</strong>, ceaiul negru este aromatizat cu ulei sau aromă de bergamotă; de aici vine mirosul lui floral-citric. Cantitatea dintr-o cană este mică și nedeclarată.</p>
<p><strong>În parfumerie</strong>, uleiul de bergamotă este o notă de vârf frecventă, mai ales în apele de colonie. Pentru alte arome din bucătărie, vezi ghidul despre <a href="/blogs/news/scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta">scorțișoara Ceylon și Cassia</a>.</p>

<h2 id="ulei-esential">Uleiul esențial de bergamotă și soarele</h2>
<p>Uleiul esențial de bergamotă conține furocumarine, în principal bergapten (5-metoxipsoralen). Pe piele, combinat cu lumina ultravioletă, acesta poate provoca reacții fototoxice. Dermatologii de la Universitatea din Graz au descris doi pacienți cu bășici pe piele apărute la 48–72 de ore după contactul cu ulei de bergamotă pentru aromaterapie și expunerea ulterioară la UV; unul dintre ei nu atinsese uleiul, ci îl inhalase evaporat în saună, înainte de solar (${pubmed('11511848', 'Kaddu și colab., 2001')}). Autorii notează că, din acest motiv, uleiul a fost restricționat sau interzis în cosmetice în majoritatea țărilor.</p>
<p>Fototoxicitatea diferă de la un ulei la altul. Un institut ceh a testat uleiuri de bergamotă din patru surse comerciale: doar două probe au avut potențial de fotoactivare, iar autorii arată că rezultatele de laborator se pot transfera la oameni doar într-o măsură limitată (${pubmed('17669618', 'Kejlová și colab., 2007')}).</p>
<ul>
  <li>Nu aplici ulei esențial de bergamotă nediluat pe piele.</li>
  <li>După un cosmetic cu bergamotă, eviți soarele puternic și solarul, dacă eticheta nu scrie „fără bergapten”.</li>
  <li>Uleiul esențial nu este un aliment și nu se ia pe cale orală după rețete de pe internet.</li>
</ul>
<p>Suplimentul Citrus Bergamot nu conține ulei esențial, ci extract apos uscat din fruct.</p>

<h2 id="citrus-bergamot">Citrus Bergamot: ce conține suplimentul</h2>
<p>Citrus Bergamot este suplimentul alimentar Prime Supplements cu extract de bergamotă, din gama Prime Health. Cantitățile de mai jos sunt pentru o capsulă, adică doza zilnică.</p>
${table(['Element', 'Ce declară eticheta'], [
  ['Planta și partea folosită', 'bergamotă (<em>Citrus bergamia</em>), fruct'],
  ['Extract pe capsulă', '500 mg extract Bergamonte®, extract apos uscat din fruct'],
  ['Standardizare', '38% polifenoli: neoeriocitrină, naringină, neohesperidină, melitidină, brutieridină'],
  ['Capsulă', 'vegetală, din hidroxipropilmetilceluloză (HPMC), 139 mg'],
  ['Agent de încărcare', 'făină de orez, 100 mg'],
  ['Ambalaj', '80 de capsule, cantitate netă 59,12 g'],
  ['Doza', '1 capsulă pe zi, sau cum recomandă consultantul de specialitate'],
  ['Notificare', 'S.N.P.M.A.P.S 17021/2024'],
])}
<p>La 500 mg de extract și 38% polifenoli, o capsulă aduce aproximativ 190 mg de polifenoli (calcul aproximativ, făcut din standardizare, nu o valoare declarată separat). Un flacon ajunge pentru 80 de zile la doza de pe etichetă.</p>
<p>Eticheta nu cere un moment anume al zilei și nu leagă capsula de masă. Sportivii cu care lucrăm o iau la aceeași oră, de obicei la micul dejun, și nu încep mai multe suplimente noi în aceeași săptămână. Nu depășești doza recomandată pentru consumul zilnic. La fel procedăm și cu alte capsule, de exemplu cu <a href="/blogs/news/cand-se-ia-coenzima-q10-dimineata-masa-grasimi">coenzima Q10</a>.</p>

${productBox(P, '500 mg extract apos uscat din fruct de bergamotă, standardizat la 38% polifenoli, în capsulă vegetală; 1 capsulă pe zi, 80 de capsule.', 'Vezi produsul')}

<h2 id="ce-au-masurat-cercetatorii">Ce au măsurat cercetătorii</h2>
<p>Bergamota nu are nicio mențiune de sănătate autorizată în UE, așa că nu îi atribuim niciun efect. Lucrările publicate descriu mai ales ce conține fructul.</p>
<p>O analiză a sucului de bergamotă din fructe recoltate în Calabria a identificat aproximativ 20 de compuși. Principalii flavonoizi au fost naringina (167,5 mg/l), neohesperidina (123,9 mg/l) și neoeriocitrina (73,3 mg/l); în suc au apărut și furocumarinele bergapten (9,0 mg/l) și bergamotină (18,2 mg/l) (${pubmed('18830151', 'Gardana și colab., 2008')}). Trei dintre acești flavonoizi sunt numiți și pe eticheta Citrus Bergamot.</p>
<p>O recenzie sistematică din 2017 a găsit doar zece studii clinice cu bergamotă folosită singură: șase cu uleiul esențial în aromaterapie, trei cu fracția polifenolică din suc și unul la persoane cu psoriazis. Autorii notează că studiile au avut puțini participanți și calitate scăzută și că nu se pot trage concluzii definitive despre eficiență și siguranță; ei cer studii mari și riguroase (${pubmed('27747942', 'Mannucci și colab., 2017')}).</p>
<p>În lucrările clinice, fracția polifenolică din bergamotă apare sub denumirile BPF sau BPE Complex (BPF and/or BPE Complex by H&amp;AD). Extractul din Citrus Bergamot este Bergamonte®, marcă înregistrată a HP Ingredients Corp., pe care îl folosim sub licență de marcă.</p>
<p>Compoziția fructului este bine descrisă, dar asta nu înseamnă un efect dovedit; tratezi suplimentul ca pe un extract din plante cu conținut declarat.</p>

<h2 id="cine-intreaba-medicul">Cine întreabă medicul înainte</h2>
<p>Conform etichetei, Citrus Bergamot este destinat adulților și nu se consumă de către copii, femei însărcinate sau care alăptează fără avizul medicului de specialitate, nici de către persoanele cu sensibilitate la oricare dintre ingrediente.</p>
<p>Discuți cu medicul sau cu farmacistul înainte să începi dacă:</p>
<ul>
  <li>iei medicamente, oricare ar fi ele; extractele din plante pot interacționa cu medicamentele, iar doar medicul îți poate evalua situația;</li>
  <li>ai o afecțiune diagnosticată; spune-i medicului ce suplimente iei;</li>
  <li>ai avut reacții la citrice sau la vreun ingredient din listă (extract de bergamotă, HPMC, făină de orez).</li>
</ul>
<p>Un supliment nu înlocuiește tratamentul recomandat de medic. La fel procedăm și cu <a href="/blogs/news/picolinat-crom-cand-se-ia-doza">picolinatul de crom</a>.</p>

${productBox(P, 'Trei ingrediente: extract de bergamotă 500 mg, capsulă vegetală și făină de orez. Flaconul de 80 de capsule ajunge pentru 80 de zile.', 'Comandă Citrus Bergamot')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este bergamota?</h3>
<p>Un fruct citric (<em>Citrus bergamia</em>), considerat un hibrid de portocală amară și lămâie, crescut mai ales în Calabria. Este cunoscut pentru uleiul esențial din coajă, folosit în parfumuri și în ceaiul Earl Grey.</p>
<h3>Bergamota se poate mânca?</h3>
<p>Da, dar rar ca fruct proaspăt, pentru că e amară și acră. Se folosesc mai ales sucul, coaja rasă, coaja confiată și dulceața.</p>
<h3>Ce gust are bergamota?</h3>
<p>Miezul este acru și amar. Coaja are un miros floral-citric intens, cel din ceaiul Earl Grey.</p>
<h3>Ceaiul Earl Grey conține bergamotă?</h3>
<p>Da. Earl Grey este ceai negru aromatizat cu ulei sau aromă de bergamotă.</p>
<h3>Este periculos uleiul esențial de bergamotă pe piele?</h3>
<p>Poate fi, dacă pielea este expusă apoi la soare sau la solar, din cauza bergaptenului. Nu îl aplici nediluat.</p>
<h3>Citrus Bergamot conține ulei esențial?</h3>
<p>Nu. Capsula conține 500 mg de extract apos uscat din fruct, standardizat la 38% polifenoli, plus capsula vegetală și 100 mg făină de orez. Doza este 1 capsulă pe zi.</p>

<p>Alte extracte din plante, vitamine și tincturi găsești în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = [
  { cite: 'Navarra M, Mannucci C, Delbò M, Calapai G. Citrus bergamia essential oil: from basic research to clinical application. Front Pharmacol. 2015;6:36.', pmid: '25784877', doi: '10.3389/fphar.2015.00036' },
  { cite: 'Kaddu S, Kerl H, Wolf P. Accidental bullous phototoxic reactions to bergamot aromatherapy oil. J Am Acad Dermatol. 2001;45(3):458-61.', pmid: '11511848', doi: '10.1067/mjd.2001.116226' },
  { cite: 'Kejlová K, Jírová D, Bendová H și colab. Phototoxicity of bergamot oil assessed by in vitro techniques in combination with human patch tests. Toxicol In Vitro. 2007;21(7):1298-303.', pmid: '17669618', doi: '10.1016/j.tiv.2007.05.016' },
  { cite: 'Gardana C, Nalin F, Simonetti P. Evaluation of flavonoids and furanocoumarins from Citrus bergamia (Bergamot) juice and identification of new compounds. Molecules. 2008;13(9):2220-8.', pmid: '18830151', doi: '10.3390/molecules13092220' },
  { cite: 'Mannucci C, Navarra M, Calapai F și colab. Clinical Pharmacology of Citrus bergamia: A Systematic Review. Phytother Res. 2017;31(1):27-39.', pmid: '27747942', doi: '10.1002/ptr.5734' },
  { cite: 'Regulamentul (UE) nr. 432/2012 al Comisiei – lista mențiunilor de sănătate permise pentru alimente (bergamota nu figurează în listă).', url: 'https://eur-lex.europa.eu/eli/reg/2012/432/oj', label: 'EUR-Lex' },
];

const RELATED = [
  { handle: 'scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta', title: 'Scorțișoară Ceylon vs Cassia: diferențe și care e mai bună', img: A + 'blog-scortisoara-ieftina-vs-ceylon-diferenta-pret-2026-1773330171270_f2635227-4f73-4608-bfba-90729d76a990.png?v=1792125219', summary: 'Ce diferențiază cele două scorțișoare și cum o recunoști pe cea de Ceylon pe etichetă.' },
  { handle: 'cand-se-ia-coenzima-q10-dimineata-masa-grasimi', title: 'Când se ia coenzima Q10: dimineața, cu masa și cu grăsimi', img: A + 'blog-cand-se-ia-coenzima-q10-dimineata-masa-grasimi.jpg?v=1792383054', summary: 'Cum alegi momentul zilei pentru coenzima Q10 și ce citești pe etichetă.' },
  { handle: 'picolinat-crom-cand-se-ia-doza', title: 'Picolinat de crom: când se ia și ce doză', img: A + 'blog-picolinat-crom-cand-se-ia-doza.jpg?v=1792667287', summary: 'Când se ia picolinatul de crom și ce doză indică eticheta.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['energ', 'recuper', 'refacer', 'perform', 'imunit', 'furnizor', 'colesterol', 'glicemi', 'inim', 'lipid', 'antioxid', 'inflama', 'cardi', 'beneficii', 'previn']);
