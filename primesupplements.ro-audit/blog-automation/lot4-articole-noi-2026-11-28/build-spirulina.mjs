// Lotul 4 (28.11.2026): RESCRIERE pe aceeași adresă a articolului prospect-spirulina-cum-sa-alegi-spirulina-de, pentru căutarea
// „cea mai bună spirulină” (273 de afișări), fără canibalizare: articolul vechi cea-mai-buna-spirulina-de-pe-piata-ce-iau-expertii-detoxifiere-calatorii
// (detox) e nepublicat, cu redirect 301 spre această adresă (verificat cu curl 28.11). Precedent: 13.11, spirulina-beneficii-doza-optima.
// Unghiul „studii / cât durează cura” rămâne în adevarul-despre-spirulina-90-zile-spirulina-evaluare-studii (doar legat).
// Scos din textul vechi: detoxifiere, „protecție împotriva stresului oxidativ”, „recuperare sportivă”, antiinflamator, „Am slăbit cu spirulina?”,
//   energie, culoarea/mirosul ca dovadă de puritate. Adresa, data publicării și imaginea principală rămân aceleași.
//   Backup: backups/blog-lot4-2026-11-28/prospect-spirulina-cum-sa-alegi-spirulina-de.inainte.html.
// Fapte de produs: spirulina-80-caps (ACTIVE), custom.detalii_produs citit din Admin API 28.11.2026.
// Mențiuni: spirulina nu are mențiuni de sănătate autorizate în UE (nu apare în Reg. 432/2012).
// Studii (din SURSE-PUBMED.md, rezumate recitite azi cu efetch): 21793723 Marles 2011, 32133854 Grosshagauer 2020,
//   37317149 Rhoades 2023, 36720046 Maddiboyina 2023.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'spirulina-80-caps', title: 'Spirulină Prime Supplements – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH5_1d54c4ef-a75d-49ff-8bb8-1df829824dae.png?v=1794828955' };
const REG915 = '<a href="https://eur-lex.europa.eu/eli/reg/2023/915/oj" rel="noopener">Regulamentul (UE) 2023/915</a>';

const SHORT = shortBox([
  'Cea mai bună spirulină nu se recunoaște după culoare sau preț, ci după analize: metale grele, microcistine și microbiologie, pe fiecare lot.',
  'Spirulina e un supliment alimentar, nu un medicament, așa că nu are prospect; informațiile obligatorii sunt pe etichetă.',
  'Spirulina nu are mențiuni de sănătate autorizate în UE. Orice promisiune de pe un ambalaj sau dintr-o reclamă e, în UE, nepermisă.',
  'Nu se recomandă sub 18 ani, în sarcină și alăptare. Dacă ai o boală a tiroidei, o boală autoimună sau iei anticoagulante, întreabă medicul.',
]);

const BODY = `<p><strong>Cea mai bună spirulină este cea care are analize de laborator pentru metale grele și microcistine pe fiecare lot, o doză clară pe porție și o etichetă completă.</strong> Spirulina este un supliment alimentar, nu un medicament: nu are prospect, ci etichetă, și nu are nicio mențiune de sănătate autorizată în UE. Mai jos îți arăt ce verifici înainte să cumperi și cine nu ar trebui să o ia.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este spirulina și de ce contează puritatea</a></li>
  <li><a href="#cum-alegi">Cea mai bună spirulină: cum o alegi în 5 pași</a></li>
  <li><a href="#capsule-sau-pudra">Capsule sau pudră: ce diferă</a></li>
  <li><a href="#prospect">Prospectul spirulinei: ce scrie de fapt pe etichetă</a></li>
  <li><a href="#contraindicatii">Contraindicații: cine nu ar trebui să ia spirulină</a></li>
  <li><a href="#cum-iei">Cum iei Spirulina Prime Supplements</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este spirulina și de ce contează puritatea</h2>
<p>Spirulina este o cianobacterie (numită popular „algă albastru-verde”), uscată și măcinată în pulbere. O recenzie din 2023 descrie compoziția spirulinei Spirulina platensis: 55–70% proteine, 15–25% carbohidrați și 5–8% acizi grași, plus pigmenți precum ficocianina și clorofila (${pubmed('36720046', 'Maddiboyina și colab., 2023')}). E o recenzie narativă, nu un studiu clinic, așa că o folosesc doar pentru compoziție.</p>
<p>Pune cifrele în context: 2 capsule de 600 mg înseamnă 1,2 g de spirulină pe zi, deci mai puțin de 1 g de proteine. Spirulina nu înlocuiește mâncarea și nici o pudră de proteină.</p>
<p>Puritatea contează pentru că spirulina se cultivă des în bazine deschise, unde pot ajunge alte cianobacterii, bacterii sau metale din apă. O analiză a cercetătorilor din Viena atrage atenția că se știe încă puțin despre toxinele, metalele grele, pesticidele și hidrocarburile din produsele cu spirulină, deși unele analize au găsit niveluri mari, și cere un control mai atent pentru cine o ia zilnic (${pubmed('32133854', 'Grosshagauer și colab., 2020')}).</p>

<h2 id="cum-alegi">Cea mai bună spirulină: cum o alegi în 5 pași</h2>
<p>Iată ce verific eu, în ordinea în care contează:</p>
<ol>
  <li><strong>Analize pe lot pentru metale grele.</strong> În UE, plumbul, cadmiul și mercurul din suplimentele alimentare au limite maxime stabilite prin ${REG915}. Un producător serios testează fiecare lot și îți poate spune rezultatul.</li>
  <li><strong>Analize pentru microcistine.</strong> Microcistinele sunt toxine produse de alte cianobacterii care pot contamina culturile. Un studiu grecesc a testat 5 produse din magazine (2 suplimente și 3 alimente cu spirulină) și a găsit microcistine în toate, la niveluri care puteau duce la depășirea limitei zilnice recomandate (${pubmed('37317149', 'Rhoades și colab., 2023')}). Limitele lui: doar 5 produse, dintr-o singură piață, deci nu spune nimic despre alte mărci, ci doar de ce testul contează.</li>
  <li><strong>Microbiologie.</strong> Același studiu a găsit în produse și bacterii potențial periculoase, precum Bacillus cereus (${pubmed('37317149', 'Rhoades și colab., 2023')}). Întreabă dacă lotul are buletin microbiologic.</li>
  <li><strong>Doza clară pe porție.</strong> Pe etichetă trebuie să scrie câte miligrame de spirulină are o capsulă și o porție, nu doar „extract” sau „complex”.</li>
  <li><strong>Unde și cum e produsă.</strong> Caută producția în UE, într-o unitate certificată (de exemplu ISO și HACCP), și date de lot și de expirare tipărite clar.</li>
</ol>
<p>Ce nu te ajută să alegi: culoarea, mirosul, „100% natural”, „premium” sau promisiunile pentru organism. Pigmentul verde-închis e normal la orice spirulină și nu spune nimic despre metale grele sau toxine.</p>
${table(['Ce verifici', 'De ce contează', 'Unde găsești'], [
  ['Metale grele (plumb, cadmiu, mercur)', 'au limite maxime legale în UE', 'buletinul de analiză al lotului'],
  ['Microcistine', 'pot apărea din culturile contaminate', 'buletinul de analiză al lotului'],
  ['Microbiologie', 'bacterii din bazinele deschise', 'buletinul de analiză al lotului'],
  ['Doza pe capsulă și pe porție', 'știi exact cât iei', 'eticheta'],
  ['Atenționări și alergeni', 'cine nu are voie să o ia', 'eticheta'],
  ['Tipul capsulei', 'gelatina nu e potrivită pentru vegani', 'eticheta'],
])}
<p>O evaluare de siguranță a Farmacopeei SUA a analizat studiile pe oameni și pe animale, sursele oficiale și 31 de raportări de reacții adverse și a dat speciilor Spirulina maxima și Spirulina platensis clasa A de siguranță (${pubmed('21793723', 'Marles și colab., 2011')}). Limita: evaluarea se referă la ingredientul de calitate controlată, iar comitetul spune că o poate revizui când apar date noi. Asta e încă un motiv pentru care analizele lotului contează mai mult decât marca.</p>

${productBox(P, '600 mg pulbere de spirulină (Spirulina platensis) pe capsulă, 1200 mg pe porția de 2 capsule, 40 de porții. Flacon de 80 de capsule (58,4 g).', 'Vezi Spirulina Prime Supplements')}

<h2 id="capsule-sau-pudra">Capsule sau pudră: ce diferă</h2>
<p>Aceeași spirulină poate veni în capsule sau pudră. Diferențele sunt practice:</p>
<ul>
  <li><strong>Capsulele</strong> îți dau o doză exactă (aici 600 mg pe capsulă) și nu simți gustul, care la spirulină e puternic.</li>
  <li><strong>Pudra</strong> e mai ieftină pe gram și o poți pune în shake, dar doza depinde de lingurița ta, iar gustul se simte.</li>
</ul>
<p>Indiferent de formă, compari aceleași lucruri: mg de spirulină pe porție, numărul de porții și analizele lotului.</p>

<h2 id="prospect">Prospectul spirulinei: ce scrie de fapt pe etichetă</h2>
<p>Mulți caută „prospect spirulina”, dar prospectul e documentul medicamentelor. Spirulina este un supliment alimentar, iar informațiile obligatorii sunt pe etichetă, după ${REG1169}: denumirea, ingredientele, cantitatea pe porție, modul de administrare, atenționările, alergenii, lotul și data de expirare.</p>
<p>La fel de important e ce nu poate scrie. În UE, un aliment sau un supliment poate folosi doar mențiunile de sănătate din ${REG}. Spirulina nu are nicio mențiune autorizată acolo. Deci promisiunile de „curățare” a organismului, de imunitate sau de greutate de pe un ambalaj de spirulină sunt mențiuni nepermise, nu informații. Ce arată totuși cercetările despre spirulină, cu limitele lor, am adunat în <a href="/blogs/news/adevarul-despre-spirulina-90-zile-spirulina-evaluare-studii">adevărul despre spirulină</a>.</p>
<p>Încă o capcană: spirulina e promovată des ca sursă de vitamina B12. Recenzia din 2020 notează exact această promovare (${pubmed('32133854', 'Grosshagauer și colab., 2020')}); o mare parte din „B12” din spirulină e o formă inactivă la om, așa că nu te baza pe ea pentru B12.</p>

<h2 id="contraindicatii">Contraindicații: cine nu ar trebui să ia spirulină</h2>
<p>Atenționările de pe eticheta Spirulinei Prime Supplements sunt clare:</p>
<ul>
  <li><strong>Sub 18 ani:</strong> nu se recomandă.</li>
  <li><strong>Sarcină și alăptare:</strong> nu se recomandă.</li>
  <li><strong>Vegani:</strong> capsula e din gelatină (cu oxid de zinc), deci produsul nu e potrivit pentru vegani.</li>
  <li><strong>Alergeni:</strong> e produs într-o unitate care procesează și lapte, ou, soia, grâu și pește.</li>
</ul>
<p>Pe lângă etichetă, întreabă medicul înainte dacă ai o boală a tiroidei, o boală autoimună, fenilcetonurie sau dacă iei anticoagulante ori alte medicamente zilnic. Ce efecte sunt normale și ce sunt semne de alarmă la suplimente în general am scris în ghidul despre <a href="/blogs/news/multivitamine-efecte-secundare">efectele secundare ale multivitaminelor</a>.</p>

<h2 id="cum-iei">Cum iei Spirulina Prime Supplements</h2>
<p>Se iau 2 capsule pe zi, preferabil în timpul sau după masă, cu apă. Nu depăși doza recomandată pentru consumul zilnic.</p>
${table(['Ce scrie pe etichetă', 'Valoare'], [
  ['Spirulină per capsulă', '600 mg pulbere de spirulină (Spirulina platensis)'],
  ['Porție', '2 capsule = 1200 mg spirulină'],
  ['Porții în flacon', '40'],
  ['Capsule în flacon', '80 (greutate netă 58,4 g)'],
  ['Capsulă', 'gelatină, cu oxid de zinc'],
  ['Mod de administrare', '2 capsule pe zi, în timpul sau după masă'],
  ['Producție', 'în UE, într-o unitate certificată ISO și HACCP'],
  ['Păstrare', 'loc răcoros, ferit de lumină, umiditate și căldură'],
])}
${productBox(P, 'Spirulină în capsule, 2 pe zi, 40 de porții. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă Spirulina Prime Supplements')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cea mai bună spirulină?</h3>
<p>Cea care are analize pe lot pentru metale grele, microcistine și microbiologie, o doză clară pe porție și o etichetă completă. Culoarea și prețul nu spun nimic despre puritate.</p>
<h3>Spirulina are prospect?</h3>
<p>Nu. Spirulina este un supliment alimentar, nu un medicament, așa că informațiile (doză, atenționări, alergeni) sunt pe etichetă.</p>
<h3>Care sunt contraindicațiile spirulinei?</h3>
<p>Eticheta Spirulinei Prime Supplements spune că nu se recomandă sub 18 ani, în sarcină și alăptare. Dacă ai o boală a tiroidei, o boală autoimună sau iei anticoagulante, întreabă medicul înainte.</p>
<h3>Câte capsule de spirulină se iau pe zi?</h3>
<p>La Spirulina Prime Supplements, 2 capsule pe zi (1200 mg), în timpul sau după masă. Alte produse au alte doze, așa că urmezi eticheta produsului tău.</p>
<h3>Spirulina e potrivită pentru vegani?</h3>
<p>Pulberea de spirulină nu e de origine animală, dar capsula Spirulinei Prime Supplements e din gelatină, deci produsul nu e potrivit pentru vegani.</p>
<h3>Are spirulina mențiuni de sănătate aprobate?</h3>
<p>Nu. Spirulina nu apare în lista mențiunilor de sănătate autorizate în UE (${REG}).</p>

<p>Alte vitamine, minerale și suplimente zilnice găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Maddiboyina B și colab. Food and drug industry applications of microalgae Spirulina platensis: A review. J Basic Microbiol. 2023;63(6):573-583.', '36720046', '10.1002/jobm.202200704'),
  src('Grosshagauer S, Kraemer K, Somoza V. The True Value of Spirulina. J Agric Food Chem. 2020;68(14):4109-4115.', '32133854', '10.1021/acs.jafc.9b08251'),
  src('Rhoades J și colab. Microbiota and Cyanotoxin Content of Retail Spirulina Supplements and Spirulina Supplemented Foods. Microorganisms. 2023;11(5):1175.', '37317149', '10.3390/microorganisms11051175'),
  src('Marles RJ și colab. United States pharmacopeia safety evaluation of spirulina. Crit Rev Food Sci Nutr. 2011;51(7):593-604.', '21793723', '10.1080/10408391003721719'),
  'Regulamentul (UE) 2023/915 al Comisiei privind nivelurile maxime pentru anumiți contaminanți din alimente. <a href="https://eur-lex.europa.eu/eli/reg/2023/915/oj" rel="noopener">EUR-Lex</a>',
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'adevarul-despre-spirulina-90-zile-spirulina-evaluare-studii', title: 'Adevărul despre spirulină: ce arată studiile și cât durează cura', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-90-zile-spirulina-evaluare-studii-2026-1784194868676.png?v=1786787406', summary: 'Ce spun lucrările despre spirulină, cu limitele lor, și cât ține un flacon.' },
  { handle: 'multivitamine-efecte-secundare', title: 'Multivitamine: efecte secundare normale și semne de alarmă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-glicinat-daily-vitamin-formula-natural-vs-1779433359051.png?v=1779519011', summary: 'Ce e normal după un supliment zilnic și când te oprești.' },
]);

const META = {
  handle: 'prospect-spirulina-cum-sa-alegi-spirulina-de',
  id: 'gid://shopify/Article/1024246317431',
  title: 'Cea mai bună spirulină: cum o alegi și ce scrie în prospect',
  seoTitle: 'Cea mai bună spirulină: cum o alegi și ce scrie în prospect',
  seoDesc: 'Cum alegi cea mai bună spirulină: analize pentru metale grele și microcistine, capsule sau pudră, ce scrie în prospect și cine nu ar trebui să o ia.',
  summary: 'Cea mai bună spirulină este cea cu analize pe lot pentru metale grele și microcistine, doză clară pe porție și etichetă completă. Spirulina e un supliment alimentar, nu un medicament, deci nu are prospect, ci etichetă, și nu are mențiuni de sănătate autorizate în UE. Nu se recomandă sub 18 ani, în sarcină și alăptare.',
  keyword: 'cea mai buna spirulina',
  imageAlt: 'prospect spirulina - Secretele Purității Spirulinei: Cum să Alegi un Supliment de Calitate în 2026',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['energi', 'antiinflam', 'oxidativ', 'recuperare', 'refacere', 'elimin'], ['detox', 'energi', 'slăb']);
