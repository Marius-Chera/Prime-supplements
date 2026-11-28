// Rescrierea articolului glutamina-beneficii (29.11.2026), aprobată de proprietar („Da, primele 5”).
// Problema: textul vechi era construit în jurul „beneficiilor pentru recuperare și imunitate”; glutamina nu are nicio mențiune autorizată în UE.
// Unghi nou: ce este L-glutamina, din ce alimente o iei, ce spune UE, cum citești eticheta Recovery Glutamin Kyowa®, porția, combinații, studii fără promisiuni.
// Anti-canibalizare: „când se ia” rămâne în /blogs/news/cand-se-ia-glutamina (rescris 13.11); aici doar link intern spre el.
// Fapte de produs: Admin API 29.11 (descriere + custom.ingrediente/detalii_produs, reviews.rating 5.0 / 3). Studii verificate cu esummary + efetch pe 29.11.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'recovery-glutamin', title: 'L-glutamină Recovery Glutamin Kyowa® – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_RECOVERYGLUTAMIN_blueberry_500g_front.jpg?v=1794828908' };

const META = {
  handle: 'glutamina-beneficii',
  id: 'gid://shopify/Article/1024227770743',
  title: 'Glutamina: ce este, cum se ia și ce spune UE',
  seoTitle: 'Glutamina: ce este, cum se ia și ce spune UE',
  seoDesc: 'Glutamina (L-glutamina): ce este, din ce alimente o iei, cum citești eticheta Recovery Glutamin Kyowa®, porția zilnică și ce spune UE despre mențiuni.',
  summary: 'Glutamina (L-glutamina) este un aminoacid neesențial, pe care organismul îl produce singur și pe care îl iei și din proteinele din alimente. În UE nu are nicio mențiune de sănătate autorizată, așa că la un supliment contează ce scrie pe etichetă: la Recovery Glutamin, 4000 mg de L-glutamină Kyowa® într-o porție, o porție pe zi, în 200 ml de apă.',
  keyword: 'glutamina',
  imageAlt: 'Tub alb cu etichetă albastră Recovery Glutamin Kyowa, pe o suprafață albă, în lumină naturală',
};

const SHORT = [
  'Glutamina este un aminoacid neesențial: organismul o produce singur, iar din mâncare o iei odată cu proteinele.',
  'În UE nu există nicio mențiune de sănătate autorizată pentru glutamină, deci nu îi promitem niciun efect.',
  'Eticheta Recovery Glutamin: 4000 mg de L-glutamină Kyowa® într-o măsură, amestecată cu 200 ml de apă, o porție pe zi.',
  'Se poate lua în aceeași zi cu creatina și cu proteina din zer; fiecare produs se dozează după eticheta lui.',
];

const BODY = `<p><strong>Glutamina (L-glutamina) este un aminoacid neesențial, adică unul pe care organismul îl produce singur, și îl iei zilnic din proteinele din carne, pește, ouă, lactate și leguminoase.</strong> Ca supliment, glutamina se ia ca pudră dizolvată în apă, în porția de pe etichetă. Pentru glutamină nu există mențiuni de sănătate autorizate în UE, așa că mai jos găsești ce este, ce scrie pe ambalaj și cum o folosești corect.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este-glutamina">Ce este glutamina</a></li>
  <li><a href="#din-ce-alimente">Din ce alimente iei glutamină</a></li>
  <li><a href="#ce-spune-ue">Ce spune UE despre glutamină</a></li>
  <li><a href="#eticheta">Cum citești eticheta Recovery Glutamin Kyowa®</a></li>
  <li><a href="#cum-se-ia">Cum se ia glutamina: porția de pe etichetă</a></li>
  <li><a href="#combinatii">Glutamina cu creatină și proteină</a></li>
  <li><a href="#ce-spun-studiile">Ce spun studiile despre glutamina din suplimente</a></li>
  <li><a href="#medicul">Cine discută cu medicul înainte</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este-glutamina">Ce este glutamina</h2>
<p>Glutamina este cel mai abundent aminoacid din corpul uman, iar mai multe organe o produc și o eliberează, printre ele mușchii scheletici (${pubmed('30360490', 'Cruzat și colab., 2018')}). Este „neesențială” pentru că nu depinzi strict de mâncare ca s-o ai, spre deosebire de cei nouă aminoacizi esențiali.</p>
<p>În literatura de nutriție sportivă apare și ca aminoacid „condiționat esențial”, adică unul de care organismul poate avea nevoie în cantități mai mari în anumite situații (${pubmed('30999561', 'Coqueiro și colab., 2019')}). Pe eticheta unui supliment o găsești ca L-glutamină, forma care se află și în proteinele din alimente.</p>

<h2 id="din-ce-alimente">Din ce alimente iei glutamină</h2>
<p>Glutamina vine din aproape orice aliment cu proteine, pentru că este unul dintre aminoacizii care formează proteinele. Cine mănâncă suficiente proteine primește deci glutamină în fiecare zi, fără să se gândească la ea.</p>
<ul>
  <li>Carne de pui, vită, porc și pește.</li>
  <li>Ouă, brânză de vaci, iaurt și alte lactate.</li>
  <li>Leguminoase: fasole, linte, năut, soia.</li>
  <li>Proteina din zer, în care glutamina face parte din profilul natural de aminoacizi.</li>
</ul>
<p>O recenzie despre glutamina la sportivi notează că mulți dintre ei au deja un aport mare de glutamină, pentru că mănâncă multe proteine și folosesc pudre proteice (${pubmed('18806122', 'Gleeson, 2008')}). De aceea, la sportivii cu care lucrăm, verificăm întâi câte proteine mănâncă pe zi și abia apoi discutăm despre suplimente. Am explicat calculul în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.</p>

<h2 id="ce-spune-ue">Ce spune UE despre glutamină</h2>
<p>În UE, glutamina nu are nicio mențiune de sănătate autorizată: lista oficială din ${REG} nu conține nicio frază despre ce face glutamina în organism. Prin urmare, un producător nu are voie să scrie pe ambalaj, în reclame sau pe site că glutamina are un anumit efect asupra corpului.</p>
<p>Ce poți afla legal despre un supliment cu glutamină sunt faptele de pe etichetă: cantitatea pe porție, ingredientele, doza zilnică recomandată, alergenii și atenționările.</p>
<p>Pentru comparație, alte produse din aceeași rutină au mențiuni autorizate, cu condiții clare. Proteinele contribuie la creșterea masei musculare, iar creatina crește performanța fizică în eforturi succesive, de scurtă durată și de mare intensitate, efectul benefic obținându-se la un consum zilnic de 3 g de creatină (${REG}).</p>

<h2 id="eticheta">Cum citești eticheta Recovery Glutamin Kyowa®</h2>
<p>Pe eticheta Recovery Glutamin citești patru lucruri: cantitatea de L-glutamină pe porție, mărimea porției, numărul de porții și ce ingrediente se adaugă la variantele aromate. Tabelul de mai jos le pune față în față, cu cifrele de pe ambalaj.</p>
${table(['Ce verifici', 'Simplu (fără aromă)', 'Raspberry (zmeură)'], [
  ['L-glutamină Kyowa® pe porție', '4000 mg', '4000 mg'],
  ['Mărimea porției (o măsură)', '4 g', '5 g'],
  ['Porții în tubul de 500 g', '125', '100'],
  ['Alte ingrediente', 'niciunul', 'maltodextrină, acid citric, arome, sucraloză, acesulfam de potasiu, carmin'],
  ['Valoare energetică pe porție', 'nedeclarată (un singur ingredient)', '18,1 kcal; 0,54 g carbohidrați, din care 0,04 g zaharuri'],
  ['Alergeni (urme)', 'lapte, ou, soia, gluten', 'lapte, ou, soia, gluten'],
])}
<p>Kyowa® este marca ingredientului: pe tub, glutamina apare ca „glutamină Kyowa®”, lângă logo-ul Kyowa Quality, marcă înregistrată.</p>
<p>Un detaliu care derutează: la Raspberry, tabelul nutrițional arată 4 g de proteine pe porție, „ca aminoacizi liberi”. Asta e chiar glutamina, numărată ca proteină, nu o proteină adăugată.</p>

<h2 id="cum-se-ia">Cum se ia glutamina: porția de pe etichetă</h2>
<p>Glutamina se ia după modul de folosire de pe ambalaj: la Recovery Glutamin, o măsură amestecată cu 200 ml de apă, o singură porție pe zi. Nu depăși doza recomandată pentru consumul zilnic.</p>
<ul>
  <li>Pui o măsură (4 g la Simplu, 5 g la Raspberry) într-un pahar sau shaker.</li>
  <li>Adaugi 200 ml de apă rece și amesteci până se dizolvă.</li>
  <li>O bei imediat; nu o pregăti cu ore înainte.</li>
</ul>
<p>Un tub de varianta Simplu ajunge 125 de zile la o porție pe zi, iar unul de Raspberry, 100 de zile. Eticheta nu fixează o oră anume; despre momentele practice din zi am scris separat în ghidul <a href="/blogs/news/cand-se-ia-glutamina">când se ia glutamina</a>.</p>

${productBox(P, 'L-glutamină Kyowa® pudră, tub de 500 g: 4000 mg pe porție, varianta Simplu cu un singur ingredient sau patru arome. O porție pe zi, în 200 ml de apă.', 'Vezi produsul')}

<h2 id="combinatii">Glutamina cu creatină și proteină</h2>
<p>Glutamina se poate lua în aceeași zi cu creatina și cu proteina din zer, iar fiecare produs se dozează după eticheta lui. Varianta Simplu, fără aromă, se poate amesteca și în același shake, pentru că nu schimbă gustul.</p>
<p>Cu creatina, combinația e comodă: <a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">creatina monohidrată micronizată</a> are tot un singur ingredient, 5 g pe porție, iar eticheta ei aduce mai mult decât cele 3 g zilnice din condiția mențiunii autorizate. Detaliile sunt în <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>.</p>
<p>Cu proteina, ține cont că pudra proteică aduce deja glutamină din zer. O porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are în jur de 24 g de proteine, conform declarației nutriționale. Glutamina pudră nu înlocuiește proteinele din mese, pentru că e un singur aminoacid.</p>

<h2 id="ce-spun-studiile">Ce spun studiile despre glutamina din suplimente</h2>
<p>Studiile pe oameni sănătoși, bine hrăniți, nu au găsit efecte clare ale glutaminei din suplimente, în acord cu lipsa unei mențiuni autorizate (${pubmed('18806122', 'Gleeson, 2008')}). Principalele lucrări, pe scurt:</p>
<ul>
  <li>Un studiu dublu-orb pe 31 de tineri, cu 6 săptămâni de antrenament de forță, a comparat glutamina cu un placebo: forța, masa slabă și degradarea proteinelor din mușchi nu au diferit între grupuri (${pubmed('11822473', 'Candow și colab., 2001')}).</li>
  <li>O recenzie a 55 de studii a găsit modificări ale unor markeri de laborator, dar fără creșterea performanței fizice (${pubmed('30999561', 'Coqueiro și colab., 2019')}).</li>
  <li>Recenzia despre dozele folosite la sportivi conchide că motivele des invocate pentru suplimentare au primit puțin sprijin din studii controlate pe oameni sănătoși (${pubmed('18806122', 'Gleeson, 2008')}).</li>
</ul>
<p>Despre siguranță, o evaluare de risc a considerat dovezile solide pentru lipsa efectelor adverse la adulții sănătoși până la 14 g de glutamină pe zi (${pubmed('18325648', 'Shao și Hathcock, 2008')}). Porția de pe eticheta Recovery Glutamin are 4 g, mult sub acest nivel.</p>

<h2 id="medicul">Cine discută cu medicul înainte</h2>
<p>Eticheta spune clar că produsul nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare. Dacă ai o afecțiune, mai ales a rinichilor sau a ficatului, ori urmezi un tratament medicamentos, discută cu medicul înainte să iei glutamină.</p>
<p>Recovery Glutamin are nota 5 din 5, din 3 recenzii. Este un produs Prime Supplements, fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP), iar livrarea este gratuită la comenzile peste 300 de lei.</p>

${productBox(P, 'Tub de 500 g cu L-glutamină Kyowa®: 125 de porții la varianta Simplu, 100 la Raspberry. O măsură în 200 ml de apă, o dată pe zi.', 'Comandă Recovery Glutamin')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este L-glutamina?</h3>
<p>L-glutamina este un aminoacid neesențial, cel mai abundent din corpul uman. Organismul o produce singur, iar din alimentație o iei din proteinele din carne, pește, ouă, lactate și leguminoase.</p>
<h3>Câtă glutamină pe zi scrie pe etichetă?</h3>
<p>O porție pe zi: o măsură amestecată cu 200 ml de apă, cu 4000 mg de L-glutamină Kyowa®. Nu depăși doza zilnică recomandată.</p>
<h3>Glutamina are mențiuni de sănătate autorizate în UE?</h3>
<p>Nu. Regulamentul (UE) nr. 432/2012 nu conține nicio mențiune de sănătate pentru glutamină, deci niciun produs nu are voie să-i promită un efect. Ce poți compara între produse sunt cantitatea pe porție și ingredientele.</p>
<h3>Pot lua glutamina împreună cu creatina?</h3>
<p>Da, în aceeași zi sau chiar în același shake, fiecare dozată după eticheta ei. Varianta Simplu a glutaminei și creatina micronizată sunt amândouă fără aromă.</p>
<h3>Glutamina e același lucru cu glutamatul?</h3>
<p>Nu. Sunt molecule înrudite, dar diferite: glutamatul monosodic e potențiator de gust, iar pe eticheta suplimentului apare L-glutamina.</p>

<p>Mai multe produse găsești în colecția <a href="/collections/aminoacizi">Aminoacizi</a>.</p>`;

const SOURCES = [
  { cite: 'Cruzat V, Macedo Rogero M, Noel Keane K și colab. Glutamine: Metabolism and Immune Function, Supplementation and Clinical Translation. Nutrients. 2018;10(11):1564.', pmid: '30360490', doi: '10.3390/nu10111564' },
  { cite: 'Gleeson M. Dosing and efficacy of glutamine supplementation in human exercise and sport training. J Nutr. 2008;138(10):2045S-2049S.', pmid: '18806122', doi: '10.1093/jn/138.10.2045S' },
  { cite: 'Candow DG, Chilibeck PD, Burke DG și colab. Effect of glutamine supplementation combined with resistance training in young adults. Eur J Appl Physiol. 2001;86(2):142-9.', pmid: '11822473', doi: '10.1007/s00421-001-0523-y' },
  { cite: 'Coqueiro AY, Rogero MM, Tirapegui J. Glutamine as an Anti-Fatigue Amino Acid in Sports Nutrition. Nutrients. 2019;11(4):863.', pmid: '30999561', doi: '10.3390/nu11040863' },
  { cite: 'Shao A, Hathcock JN. Risk assessment for the amino acids taurine, L-glutamine and L-arginine. Regul Toxicol Pharmacol. 2008;50(3):376-99.', pmid: '18325648', doi: '10.1016/j.yrtph.2008.01.004' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cand-se-ia-glutamina', title: 'Când se ia glutamina: dimineața, seara sau după antrenament', img: A + 'blog-cand-se-ia-glutamina.jpg?v=1794568320', summary: 'O porție pe zi, în 200 ml de apă: momentele practice din zi și cum nu uiți doza.' },
  { handle: 'cum-se-ia-creatina', title: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina', img: A + 'blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', summary: 'Doza zilnică de 3–5 g, faza de încărcare opțională și cum amesteci pudra.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: A + 'blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Calculul pe kilogram, după obiectiv, și cât acoperă pudra proteică.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['refacere', 'recuper', 'imun', 'somn', 'stres', 'energie', 'rezultat', 'beneficii', 'face efect', 'sursă de']);
