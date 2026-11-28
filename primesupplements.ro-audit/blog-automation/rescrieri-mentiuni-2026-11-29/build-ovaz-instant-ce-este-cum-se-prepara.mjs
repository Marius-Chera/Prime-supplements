// Rescrierea articolului ovaz-instant-secrete-nutritie-crema-ovaz-energie (29.11.2026, lotul 3, aprobat de Marius: „Da, ultimele 7”).
// Handle NOU: ovaz-instant-ce-este-cum-se-prepara (vechiul handle promitea „energie”), cu 301 de pe cel vechi.
// Problema veche: „energie constantă / de durată”, „sațietate prelungită”, „glucoza eliberată treptat”, „refacere rapidă a glicogenului”,
// „îmbunătățește tranzitul”, „te ajută să mănânci mai puțin”, „fără zahăr”, tabel „supermarket vs. profesional”, 3 casete de reclamă.
// Unghi nou: ce este crema de ovăz instant Instant Oat Cream, ce scrie pe etichetă, cum o prepari (apă fierbinte/lapte, proteină în bol),
// idei de bol, ovăz instant vs fulgi (procesare, textură, timp; fără promisiuni glicemice).
// Anti-canibalizare: cum-alegi-ovazul-instant (cum citești/compari etichete) și ovaz-si-balonare-reactii-digestive (digestie) au link;
// cand-se-consuma-ovazul-instant NU e publicat (301 spre produs) – fără link.
// Fapte de produs: descriptionHtml + custom.ingrediente / custom.detalii_produs / custom.faq_produs / prime.pagina_vizuala ale
// instant-oat-cream-800g-25-serv și poza frontală a tubului (Shopify), citite pe 29.11.2026. Shopify NU are tabelul nutrițional
// transcris (pagina_vizuala.de_verificat) și nu declară beta-glucanul → nicio cifră nutrițională pe porție și mențiunea UE pentru
// beta-glucan doar ca informație generală, spus explicit că nu se aplică produsului. Neconcordanță raportată: poza tubului = 20 SERVINGS,
// FAQ-ul produsului și handle-ul = 25 de porții → articolul nu dă numărul de porții.
// Mențiunea UE folosită: proteinele – masa musculară, DOAR la Prime Whey adăugat (24,4 g proteine / 30 g, valori din build-crema-de-orez-dimineata).
// Studii verificate cu esummary + efetch pe 29.11.2026.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'instant-oat-cream-800g-25-serv', title: 'Instant Oat Cream – cremă de ovăz, 800 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_INSTANTOATS_CookieCream_800g_front.jpg?v=1794828956' };

const META = {
  handle: 'ovaz-instant-ce-este-cum-se-prepara',
  oldHandle: 'ovaz-instant-secrete-nutritie-crema-ovaz-energie',
  id: 'gid://shopify/Article/1023603081591',
  title: 'Ovăz instant: ce este, cum îl prepari și ce scrie pe etichetă',
  seoTitle: 'Ovăz instant: ce este și cum îl prepari corect',
  seoDesc: 'Ovăz instant pe înțelesul tuturor: ce este crema de ovăz, ce scrie pe etichetă, cum o prepari cu apă sau lapte, cu proteină în bol, și cum diferă de fulgi.',
  summary: 'Ovăzul instant este ovăz măcinat fin, ca o făină, care se hidratează în 1–3 minute cu apă fierbinte sau lapte, fără fierbere. Crema de ovăz Instant Oat Cream are ca prim ingredient făina de ovăz, cu cacao și îndulcitori; o completezi cu proteină și fructe.',
  keyword: 'ovaz instant',
  imageAlt: 'Bol cu cremă de ovăz cu fructe de pădure, migdale și fulgi de ovăz pe o masă gri',
};

const SHORT = [
  'Ovăzul instant este ovăz măcinat fin, ca o făină, care se hidratează în 1–3 minute cu apă fierbinte sau lapte, fără fierbere.',
  'Instant Oat Cream are pe etichetă: făină de ovăz, cacao cu conținut redus de grăsime, arome și îndulcitori (sucraloză, acesulfam-K); tub de 800 g, două arome.',
  'Crema de ovăz singură are puține proteine; la micul dejun adaugi în bol o porție de proteină din zer, de exemplu 30 g de Prime Whey (24,4 g de proteine).',
  'Față de fulgii mari, ovăzul instant e mai fin și gata mai repede; diferența e de comoditate și textură.',
];

const BODY = `<p><strong>Ovăzul instant este ovăz măcinat fin, ca o făină, care se prepară fără fierbere: torni apă fierbinte sau lapte peste pudră, amesteci și aștepți 1–3 minute până se leagă într-o cremă.</strong> Crema de ovăz Instant Oat Cream de la Prime Supplements are ca prim ingredient făina de ovăz, la care se adaugă cacao, arome și îndulcitori.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este ovăzul instant</a></li>
  <li><a href="#eticheta">Ce scrie pe eticheta Instant Oat Cream</a></li>
  <li><a href="#preparare">Cum prepari crema de ovăz instant</a></li>
  <li><a href="#cu-proteina">Crema de ovăz cu proteină în bol</a></li>
  <li><a href="#idei">3 idei de bol cu ovăz instant</a></li>
  <li><a href="#instant-vs-fulgi">Ovăz instant vs fulgi de ovăz clasici</a></li>
  <li><a href="#beta-glucan">Beta-glucanul din ovăz: ce spune UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este ovăzul instant</h2>
<p>Ovăzul instant este ovăz transformat într-o pulbere fină, care absoarbe repede lichidul și devine cremă fără să stea pe foc. Bucățile mici se hidratează în câteva minute; fulgii groși au nevoie de fierbere.</p>
<p>În magazine îl găsești în două forme: fulgi foarte subțiri, numiți și „quick oats”, și cremă de ovăz sub formă de pudră, de obicei aromată. Instant Oat Cream este din a doua categorie: o pudră pe bază de făină de ovăz, cu gust de ciocolată sau de biscuiți, gata în bol în 1–3 minute.</p>

<h2 id="eticheta">Ce scrie pe eticheta Instant Oat Cream</h2>
<p>Eticheta Instant Oat Cream declară patru ingrediente: făină de ovăz, cacao cu conținut redus de grăsime, arome și îndulcitori (sucraloză și acesulfam-K). Tubul are 800 g și există în două arome: ciocolată (Chocolate Cream) și biscuiți (Cookie Cream).</p>
${table(['Ce verifici', 'Ce scrie la Instant Oat Cream'], [
  ['Primul ingredient', 'făină de ovăz'],
  ['Alte ingrediente', 'cacao cu conținut redus de grăsime, arome'],
  ['Îndulcire', 'sucraloză și acesulfam-K; pe fața tubului scrie „No added sugar” (fără zaharuri adăugate)'],
  ['Cantitate', 'tub de 800 g'],
  ['Arome', 'ciocolată (Chocolate Cream) și biscuiți (Cookie Cream)'],
  ['Preparare', 'apă fierbinte sau lapte, 1–3 minute de hidratare, fără fierbere'],
  ['Alergeni', 'conține ovăz (cereală cu gluten)'],
])}
<p>Tabelul nutrițional complet (kcal, glucide, din care zaharuri, fibre, proteine și grăsimi pe 100 g și pe porție) e tipărit pe eticheta tubului, pentru fiecare aromă. Pașii pentru a compara două creme de ovăz sunt în ghidul <a href="/blogs/news/cum-alegi-ovazul-instant">cum alegi ovăzul instant</a>. „Fără zaharuri adăugate” nu înseamnă zero zaharuri: cele din ovăz rămân pe rândul „din care zaharuri”.</p>

${productBox(P, 'Cremă de ovăz instant din făină de ovăz, cu cacao și îndulcitori, fără zaharuri adăugate. Tub de 800 g, în aromele ciocolată și biscuiți; se prepară cu apă fierbinte sau lapte.', 'Vezi produsul')}

<h2 id="preparare">Cum prepari crema de ovăz instant</h2>
<p>Crema de ovăz instant se prepară în trei pași: pudra în bol, lichid fierbinte sau lapte peste ea, apoi 1–3 minute de așteptare și încă o amestecare. Nu ai nevoie de oală și nici de fierbere.</p>
<ol>
  <li>Pui pudra în bol; porția recomandată e pe eticheta tubului.</li>
  <li>Torni apă fierbinte sau lapte, puțin câte puțin, și amesteci până nu mai rămân cocoloașe.</li>
  <li>Lași bolul 1–3 minute să se hidrateze, apoi mai amesteci o dată.</li>
</ol>
<p>Consistența o reglezi din lichid: cu mai puțin lichid iese densă, ca o budincă; cu mai mult, fluidă, aproape de băut. Crema se îngroașă cât stă; dacă a ieșit prea groasă, mai adaugi 30–50 ml de lapte. Cu lapte, aduni și valorile laptelui la cele de pe etichetă.</p>

<h2 id="cu-proteina">Crema de ovăz cu proteină în bol</h2>
<p>Ca să ai un mic dejun cu proteine, adaugi în bol o porție de proteină din zer după ce crema s-a hidratat. Dacă torni pudra proteică direct în lichidul fierbinte, face cocoloașe.</p>
<ul>
  <li>Dizolvi separat o măsură de <a href="/products/prime-whey-2000g">Prime Whey</a> (30 g, cu 24,4 g de proteine la aroma Bourbon Vanilla) în 40–50 ml de apă sau lapte rece.</li>
  <li>O torni peste crema călduță și amesteci până se omogenizează.</li>
</ul>
<p>Proteinele contribuie la creșterea și la menținerea masei musculare (${REG}); mențiunea se referă la proteina din zer adăugată, nu la crema de ovăz. Poziția Societății Internaționale de Nutriție Sportivă (ISSN) recomandă 1,4–2,0 g de proteine pe kilogram corp pe zi pentru majoritatea celor care se antrenează și 20–40 g pe masă, la intervale de 3–4 ore (${pubmed('28642676', 'Jäger și colab., 2017')}). Ca să-ți calculezi ținta, vezi ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>
<p>La sportivii cu care lucrăm vedem des un bol mare de ovăz cu miere și fructe, aproape fără proteine; proteina adăugată contează la totalul zilei.</p>

<h2 id="idei">3 idei de bol cu ovăz instant</h2>
<p>Toate ideile pornesc de la crema de ovăz preparată și se fac în 3–5 minute.</p>
${table(['Ideea', 'Ce pui în bol', 'Când se potrivește'], [
  ['Bol de ciocolată cu proteină', 'aroma ciocolată + 30 g Prime Whey cu ciocolată + fructe de pădure', 'micul dejun de zi cu zi'],
  ['Biscuiți și banană', 'aroma biscuiți + ½ banană feliată + o linguriță de unt de arahide', 'când vrei un bol mai consistent'],
  ['Shake de băut', 'cremă mai fluidă + Prime Whey + 250–300 ml lapte, în shaker', 'când ești pe fugă'],
])}
<p>Dacă în primele zile cu mai mult ovăz simți balonare, citește ghidul <a href="/blogs/news/ovaz-si-balonare-reactii-digestive">ovăz și balonare: reacții normale vs. semne de alarmă</a>.</p>

<h2 id="instant-vs-fulgi">Ovăz instant vs fulgi de ovăz clasici</h2>
<p>Ovăzul instant și fulgii clasici vin din același bob de ovăz; diferă procesarea, textura și timpul de preparare. Alegerea ține de cât timp ai dimineața și de ce textură îți place.</p>
${table(['Criteriu', 'Ovăz instant (cremă de ovăz)', 'Fulgi de ovăz clasici'], [
  ['Procesare', 'măcinat fin, ca o făină', 'bob aplatizat în fulgi întregi'],
  ['Preparare', 'apă fierbinte sau lapte, 1–3 minute', 'fierbere 5–10 minute sau înmuiere peste noapte'],
  ['Textură', 'cremă fină, fără bucăți', 'terci cu bobul simțit'],
  ['Indice glicemic măsurat (recenzia Tosh și Chu)', '75 la ovăzul instant', '53 la fulgii mari'],
])}
<p>Procesarea schimbă felul în care corpul digeră ovăzul. O recenzie sistematică a adunat 72 de măsurători și a găsit un indice glicemic de 75 la ovăzul instant și 71 la fulgii rapizi, față de 53 la fulgii mari și 55 la ovăzul tăiat (steel-cut); autorii pun diferența pe seama particulelor mai mici și a amidonului mai gelatinizat (${pubmed('26330200', 'Tosh și Chu, 2015')}). Limita: s-a măsurat ovăzul singur, nu într-o masă cu proteine și grăsimi.</p>
<p>Tabelele internaționale, cu peste 2.480 de alimente, arată și ele variante cu indice glicemic mare și mic la cerealele de mic dejun (${pubmed('18835944', 'Atkinson și colab., 2008')}). Pe scurt: ovăzul instant e mai rapid de preparat, nu o variantă „mai lentă” decât fulgii.</p>

<h2 id="beta-glucan">Beta-glucanul din ovăz: ce spune UE</h2>
<p>Beta-glucanul este o fibră solubilă care se găsește în mod natural în bobul de ovăz și care face terciul vâscos. Pentru beta-glucanul din ovăz, ${REG} are o mențiune autorizată legată de nivelul colesterolului din sânge, dar ea se poate folosi doar pentru alimentele care aduc cel puțin 1 g de beta-glucan din ovăz pe porție, iar efectul se obține la 3 g pe zi.</p>
<p>Eticheta Instant Oat Cream nu declară cantitatea de beta-glucan, așa că mențiunea nu se aplică acestui produs și nu o folosim pentru el. Ca informație generală: o meta-analiză pe 58 de studii randomizate, cu 3.974 de participanți, a folosit o doză mediană de 3,5 g de beta-glucan din ovăz pe zi, timp de cel puțin 3 săptămâni (${pubmed('27724985', 'Ho și colab., 2016')}), cu diferențe mari între studii.</p>
<p>Despre gluten: o meta-analiză pe 28 de studii nu a găsit efecte ale ovăzului pur, necontaminat, la persoanele cu boală celiacă, cu dovezi de calitate scăzută (${pubmed('28431885', 'Pinto-Sánchez și colab., 2017')}). Instant Oat Cream nu e etichetat „fără gluten”, deci nu e potrivit pentru dieta fără gluten.</p>

${productBox(P, 'Ciocolată sau biscuiți, tub de 800 g, gata în 1–3 minute.', 'Comandă Instant Oat Cream')}

<p>Livrarea este gratuită la comenzile de peste 300 de lei.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Cum se prepară crema de ovăz instant?</h3>
<p>Pui pudra în bol, torni apă fierbinte sau lapte, amesteci și lași 1–3 minute să se hidrateze. Apoi mai amesteci o dată și adaugi fructe sau proteină.</p>
<h3>Ovăzul instant e la fel de bun ca fulgii de ovăz?</h3>
<p>Vine din același bob, dar e procesat mai fin și se prepară mai repede. Diferența e de comoditate și textură, nu de „mai sănătos”.</p>
<h3>Pot pune proteină în ovăzul instant?</h3>
<p>Da. Dizolvi proteina separat în puțin lichid rece și o amesteci în crema deja hidratată, ca să nu facă cocoloașe; 30 g de Prime Whey aduc 24,4 g de proteine.</p>
<h3>Ovăzul instant conține gluten?</h3>
<p>Ovăzul e în lista cerealelor care conțin gluten din legislația UE. Instant Oat Cream nu e etichetat „fără gluten”; dacă ai boală celiacă, discută cu medicul și alege doar produse certificate.</p>

<p>Alte produse pentru mesele de zi cu zi găsești în colecția <a href="/collections/alimente-sanatoase">alimente sănătoase</a>.</p>`;

const SOURCES = [
  { cite: 'Tosh SM, Chu Y. Systematic review of the effect of processing of whole-grain oat cereals on glycaemic response. Br J Nutr. 2015;114(8):1256-62.', pmid: '26330200', doi: '10.1017/S0007114515002895' },
  { cite: 'Atkinson FS, Foster-Powell K, Brand-Miller JC. International tables of glycemic index and glycemic load values: 2008. Diabetes Care. 2008;31(12):2281-3.', pmid: '18835944', doi: '10.2337/dc08-1239' },
  { cite: 'Ho HV, Sievenpiper JL, Zurbau A și colab. The effect of oat β-glucan on LDL-cholesterol, non-HDL-cholesterol and apoB for CVD risk reduction: a systematic review and meta-analysis of randomised-controlled trials. Br J Nutr. 2016;116(8):1369-1382.', pmid: '27724985', doi: '10.1017/S000711451600341X' },
  { cite: 'Pinto-Sánchez MI, Causada-Calo N, Bercik P și colab. Safety of Adding Oats to a Gluten-Free Diet for Patients With Celiac Disease: Systematic Review and Meta-analysis of Clinical and Observational Studies. Gastroenterology. 2017;153(2):395-409.e3.', pmid: '28431885', doi: '10.1053/j.gastro.2017.04.009' },
  { cite: 'Jäger R, Kerksick CM, Campbell BI și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', pmid: '28642676', doi: '10.1186/s12970-017-0177-8' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cum-alegi-ovazul-instant', title: 'Cum alegi ovăzul instant: diferențe ieftin vs. premium', img: A + 'blog-instant-oat-cream-800g-25-serv-healthy-eating-for-busy-people-1779345897971.png?v=1792126562', summary: 'Ce citești pe etichetă: ingrediente, zahăr adăugat, fibre și proteine pe porție, mod de preparare.' },
  { handle: 'ovaz-si-balonare-reactii-digestive', title: 'Ovăz și balonare: reacții normale vs. semne de alarmă', img: A + 'blog-instant-oat-cream-800g-25-serv-gut-healthy-food-choices-1778998859947.png?v=1779084611', summary: 'Ce e normal în primele zile cu mai mult ovăz și când e cazul să mergi la medic.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: A + 'blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Ținta pe kilogram, după obiectiv, împărțită pe 3–5 mese.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['energi', 'refacer', 'somn', 'sursă de', 'rezultat', 'face efect', 'fără gluten', 'sățio', 'sățiet', 'sătul', 'digest', 'prime ', 'recuper', 'glicemi', 'colesterol', 'beneficii', 'fără zahăr']);
