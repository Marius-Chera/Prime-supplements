// Grupul „retenția de apă” (29.11.2026): 3 articole NOI în jurul `ceai-diuretic-sfatul-medicului-cauze-retentie-apa` (doar legat, nemodificat).
// Propunerea și datele din Search Console: seo/RETENTIE-APA-ARTICOLE-2026-11-29.md. Marius: „Da, varianta strictă” (29.11):
//   plantele din Water Out NU primesc efecte (mențiunile lor sunt „în așteptare” în UE); mențiuni doar pentru potasiu, magneziu, vitamina C
//   (Reg. 432/2012), unde doza zilnică trece de 15% VNR. Marius (29.11): Water Out capsule și tinctura „foarte mult în față” → ambele
//   casete de produs în fiecare articol, în prima jumătate, plus link cu ancora numelui.
// Fapte de produs (Admin API, 29.11.2026, metafield-urile custom.ingrediente / custom.detalii_produs):
//   water-out-120-caps: 3 capsule = 375 mg potasiu (18,8% VNR), 75 mg magneziu (20% VNR), 80 mg vitamina C (100% VNR), 2000 mg extracte
//     din 8 plante (păpădie 400, mesteacăn 300, sparanghel 300, ceai verde 300, coada-calului 200, frasin 200, ortosifon 200,
//     Citrus aurantium 100 cu 6 mg sinefrine); nu sub 18 ani, sarcină/alăptare, sensibili la stimulente; nu pe stomacul gol.
//   water-out-500-ml: tinctură 1:6, 8 plante, 30% alcool v/v; macheta avizată IBA (aviz SNPMAPS 17093/26.02.2024, confirmat de Marius pe sticlă 29.11): o linguriță diluată în 100 ml apă de 3–4 ori pe zi, pe stomacul gol, cure de 3 luni + 30 de zile pauză; nu copii sub 12 ani, sarcină/alăptare, alergie la componente, cine are alcoolul interzis/limitat. (Corectat 29.11: înainte scria greșit 5 ml o dată pe zi, dimineața.)
//   potassium-complex-80-caps: 3 capsule = 324 mg potasiu (16,2% VNR), 240 mg magneziu (63,9% VNR), la masă.
// Studii verificate azi cu get_article_metadata (PubMed): 25154702, 24416202, 26702122, 28657601, 19678785 (diuretice naturale);
//   23939641, 3699002, 10755663, 33878207 (picioare umflate); 23558162, 24366578, 10751219, 23312287 (sare).
// Poze din Shopify Files (POZE-SEDINTE-FOTO.md; sportiva din cadrele hila_1119 = ședința Ana Savici): prosop-4, thermo-core-water-out-1/2,
//   sportiva-instant-oats-prime-health-1, produse-potassium-complex-l-carnitina-1 (fără persoane).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, figure, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../lot4-articole-noi-2026-11-28/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WO_CAPS = { handle: 'water-out-120-caps', title: 'Water Out – 120 capsule cu extracte din plante', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_WATEROUT_120caps_front.jpg?v=1794828861' };
const WO_TINC = { handle: 'water-out-500-ml', title: 'Water Out – tinctură din plante, 500 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_WATEROUT_500ml_front.jpg?v=1794828908' };
const POT = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };
const WO_CAPS_LINE = 'Extracte din 8 plante (păpădie, mesteacăn, sparanghel, coada-calului, ortosifon și altele), plus 375 mg de potasiu, 75 mg de magneziu și 80 mg de vitamina C la 3 capsule. Conține ceai verde și sinefrină: nu se ia sub 18 ani, în sarcină sau alăptare.';
const WO_TINC_LINE = 'Tinctură din 8 plante (coada-calului, mesteacăn, ienupăr, păpădie, urzică, brusture, sânziene, afin): o linguriță diluată în apă, de 3–4 ori pe zi. Fără stimulente declarate, dar cu 30% alcool.';
const IMG = {
  central: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-sfatul-medicului-cauze-retentie-apa-solutii-2026-1773324963902_ac1338e8-9502-4cd2-8827-13162981689e.png?v=1792124657',
  potasiu: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-suplimente-potasiu-alimentatie-calatorii-2026-1776206864825_3b7f8204-c1e4-47d5-ab4b-931df9112d77.png?v=1795904631',
  forme: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-water-out-capsule-tinctura-forma-alegi.jpg?v=1794573045',
  wo1: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-thermo-core-water-out-1.jpg?v=1794335673',
  wo2: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-thermo-core-water-out-2.jpg?v=1794335673',
  prosop: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-shaker-prime-prosop-4.jpg?v=1794335673',
  banca: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-sportiva-instant-oats-prime-health-1.jpg?v=1794343796',
  potFoto: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-produse-potassium-complex-l-carnitina-1.jpg?v=1794336094',
};
const R_CENTRAL = { handle: 'ceai-diuretic-sfatul-medicului-cauze-retentie-apa', title: 'Ceai diuretic: ce plante se folosesc și când mergi la medic', img: IMG.central, summary: 'Păpădie, mesteacăn, coada-calului: ce sunt plantele din ceaiurile diuretice și ce știm despre ele.' };
const R_POT = { handle: 'potasiu-si-retentia-de-apa', title: 'Potasiul și apa din corp: ce face și cât îți trebuie', img: IMG.potasiu, summary: 'Cât potasiu îți trebuie pe zi, din ce alimente îl iei și cine întreabă medicul înainte de un supliment.' };
const R_FORME = { handle: 'water-out-capsule-tinctura-forma-alegi', title: 'Water Out capsule sau tinctură: ce formă alegi', img: IMG.forme, summary: 'Două rețete diferite: plante, minerale, stimulente și alcool, comparate pe etichetă.' };
const SRC_EFSA_NA = 'EFSA Panel on Nutrition, Novel Foods and Food Allergens. Dietary reference values for sodium. EFSA Journal. 2019;17(9):5778. <a href="https://doi.org/10.2903/j.efsa.2019.5778" rel="noopener">doi:10.2903/j.efsa.2019.5778</a>';
const SRC_WHO_NA = 'Organizația Mondială a Sănătății. Guideline: Sodium intake for adults and children. Geneva, 2012. <a href="https://www.who.int/publications/i/item/9789241504836" rel="noopener">who.int</a>';
const FORB = ['elimină apa', 'scapi de apă', 'dezumfl', 'slăb', 'kilogram', 'cântar', 'arde'];
const META_FORB = ['slăb', 'elimin', 'garant', 'dezumfl'];
const boxCaps = () => productBox(WO_CAPS, WO_CAPS_LINE, 'Vezi Water Out capsule');
const boxTinc = () => productBox(WO_TINC, WO_TINC_LINE, 'Vezi Water Out tinctură');

// ───────────────────────── 1. Diuretice naturale: alimente și băuturi ─────────────────────────
{
const SHORT = shortBox([
  'Diuretice naturale se numesc alimentele și băuturile care cresc puțin și pentru scurt timp cantitatea de urină: cafeaua și ceaiul (prin cofeină), alcoolul tare și legumele și fructele foarte bogate în apă.',
  'Efectul e mic: într-o <a href="#cafea-ceai">meta-analiză</a>, cofeina a crescut urina în medie cu 109 ml, iar în timpul efortului diferența a dispărut.',
  'Plantele din ceaiurile diuretice (păpădie, mesteacăn, coada-calului) au <a href="#plante">studii puține și mici</a> și nicio mențiune de sănătate autorizată în UE.',
  'Umflarea care nu trece, apare brusc sau doar la un picior se discută cu medicul, nu se rezolvă cu alimente.',
]);
const BODY = `<p><strong>Diureticele naturale sunt alimente și băuturi care cresc puțin, pentru câteva ore, cantitatea de urină: cafeaua și ceaiul, prin cofeină, alcoolul tare și unele legume și fructe foarte bogate în apă.</strong> Efectul e mic și trece repede, pentru că la un om sănătos rinichii reglează singuri apa din corp. Diureticele propriu-zise sunt medicamente și se iau doar la recomandarea medicului. Despre plantele din ceaiuri am scris separat, în ghidul despre <a href="/blogs/news/ceai-diuretic-sfatul-medicului-cauze-retentie-apa">ceaiul diuretic</a>.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „efect diuretic”</a></li>
  <li><a href="#cafea-ceai">Cafeaua și ceaiul: cât de diuretice sunt</a></li>
  <li><a href="#alcool">Alcoolul: efect scurt, nu o soluție</a></li>
  <li><a href="#apa">Apa și celelalte băuturi</a></li>
  <li><a href="#alimente">Alimente bogate în apă și potasiu</a></li>
  <li><a href="#plante">Plantele și suplimentele cu plante</a></li>
  <li><a href="#medic">Când mergi la medic</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „efect diuretic”</h2>
<p>Un efect diuretic înseamnă că, după ce mănânci sau bei ceva, faci mai multă urină decât ai fi făcut după aceeași cantitate de apă simplă. Contează diferența față de apă, nu faptul că mergi la toaletă: orice lichid băut ajunge, în mare parte, tot în urină.</p>
<p>Oamenii caută „diuretice naturale” mai ales când se simt umflați după o masă sărată, după zile cu mulți carbohidrați, înainte de menstruație sau după o zi lungă pe scaun. Aceste senzații trec de obicei singure în 1–3 zile. Le-am explicat pe rând în articolele despre <a href="/blogs/news/sarea-si-retentia-de-apa-cat-sodiu">sare și retenția de apă</a> și despre <a href="/blogs/news/picioare-umflate-seara-cauze-cand-mergi-la-medic">picioarele umflate seara</a>.</p>

<h2 id="cafea-ceai">Cafeaua și ceaiul: cât de diuretice sunt</h2>
<p>Cofeina este cel mai cunoscut diuretic din alimentație, dar efectul ei e mai mic decât se crede. O meta-analiză a 16 studii pe adulți sănătoși (doza mediană de cofeină: 300 mg) a găsit în medie 109 ml de urină în plus față de băuturile fără cofeină; în timpul efortului fizic diferența a dispărut, iar femeile au fost mai sensibile decât bărbații (${pubmed('25154702', 'Zhang și colab., 2015')}).</p>
<p>Într-un alt studiu, 50 de bărbați obișnuiți cu cafeaua au băut timp de 3 zile fie 4 căni de 200 ml de cafea, fie aceeași cantitate de apă. Apa totală din corp și urina din 24 de ore au fost practic la fel: 2.409 ml față de 2.428 ml (${pubmed('24416202', 'Killer și colab., 2014')}). Limita: au participat doar bărbați care beau deja cafea zilnic.</p>
<p>Concluzia practică: 2–4 cafele pe zi nu te deshidratează și nici nu „scot apa” din corp.</p>

<h2 id="alcool">Alcoolul: efect scurt, nu o soluție</h2>
<p>Alcoolul crește urina pentru scurt timp, mai ales băuturile tari. Într-un studiu randomizat pe bărbați vârstnici, o cantitate moderată de alcool (30 g) din vin sau din spirtoase a crescut urina în primele 4 ore, dar nu și pe 24 de ore; berea nu a avut efect față de varianta fără alcool (${pubmed('28657601', 'Polhuis și colab., 2017')}).</p>
<p>Alcoolul nu e o metodă de a scăpa de senzația de umflare: a doua zi mulți se simt mai umflați, din cauza mâncării sărate de lângă băutură și a somnului mai slab.</p>

<h2 id="apa">Apa și celelalte băuturi</h2>
<p>Un studiu cu 72 de bărbați a comparat 13 băuturi, câte 1 litru fiecare. Cafeaua, ceaiul cald și rece, cola, berea, sucul de portocale și apa minerală au produs aceeași cantitate de urină ca apa plată în 4 ore; laptele și soluția de rehidratare au fost reținute mai mult (${pubmed('26702122', 'Maughan și colab., 2016')}).</p>
<p>Partea neașteptată: cine bea puțină apă se simte adesea mai umflat. Când bei constant, peste zi, corpul nu mai are motiv să economisească apa. Idei simple găsești în articolul <a href="/blogs/news/bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza">cum bei mai multă apă</a>.</p>

${boxCaps()}

<h2 id="alimente">Alimente bogate în apă și potasiu</h2>
<p>Alimentele numite des „diuretice naturale” au în comun două lucruri: multă apă și mult potasiu, cu puțin sodiu. Nu au efecte puternice, dar sunt o alegere bună în locul mâncării procesate și sărate.</p>
${table(['Aliment', 'Ce aduce', 'Cum îl folosești'], [
  ['Castravete, țelină, salată verde', 'aproximativ 95% apă, foarte puține calorii', 'la fiecare masă, în loc de murături'],
  ['Pepene roșu, căpșuni, citrice', 'peste 90% apă la pepene și căpșuni', 'gustare, mai ales vara'],
  ['Roșii, sparanghel', 'apă și potasiu', 'salate, garnituri la proteină'],
  ['Cartofi, fasole, linte, banane', 'mult potasiu', 'ca garnitură, gătite cu puțină sare'],
  ['Apă, ceai neîndulcit', 'lichide fără calorii', '1,5–2,5 litri pe zi, după sete, efort și căldură'],
])}
<p>Potasiul și sodiul lucrează împreună în echilibrul apei din corp; cât potasiu îți trebuie pe zi și din ce alimente îl iei am explicat în ghidul despre <a href="/blogs/news/potasiu-si-retentia-de-apa">potasiu și apa din corp</a>. La sportivii cu care lucrez, prima schimbare e aproape mereu aceeași: două porții de legume în plus pe zi și mai puțină mâncare gata preparată.</p>

<h2 id="plante">Plantele și suplimentele cu plante</h2>
<p>Păpădia, mesteacănul, coada-calului, ortosifonul sau ienupărul se folosesc tradițional în ceaiuri pentru urinare. Studiile pe oameni sunt puține și mici. De exemplu, într-un studiu pilot cu 17 voluntari, un extract din frunze de păpădie a crescut frecvența urinării după prima doză, iar a treia doză nu a mai schimbat nimic (${pubmed('19678785', 'Clare și colab., 2009')}). Fără grup de control, rezultatul nu poate fi generalizat.</p>
<p>Cel mai bun studiu pe care l-am găsit e pe coada-calului: 36 de bărbați sănătoși au luat, pe rând, câte 4 zile, 900 mg pe zi de extract uscat standardizat, placebo sau un diuretic medicament (hidroclorotiazidă 25 mg). Extractul a crescut urina mai mult decât placebo, la un nivel apropiat de medicament, fără schimbări importante ale electroliților (${pubmed('24723963', 'Carneiro și colab., 2014')}). Limitele: puțini participanți, doar bărbați, doar 4 zile, iar rezultatul ține de extractul și doza din studiu.</p>
<p>În UE, plantele nu au nicio mențiune de sănătate autorizată; cererile sunt încă în evaluare. De aceea nu le atribuim efecte. Tabelul complet cu plantele și ce s-a studiat la fiecare e în ghidul despre <a href="/blogs/news/ceai-diuretic-sfatul-medicului-cauze-retentie-apa">ceaiul diuretic</a>.</p>
<p>La Prime Supplements, plantele acestea se găsesc în <a href="/products/water-out-120-caps">Water Out capsule</a> și în <a href="/products/water-out-500-ml">Water Out tinctură din plante</a>. Sunt rețete diferite; diferențele sunt explicate în <a href="/blogs/news/water-out-capsule-tinctura-forma-alegi">Water Out capsule sau tinctură</a>.</p>
<ul>
  <li><strong>Capsulele</strong> au extracte din 8 plante (inclusiv sparanghel, 300 mg la 3 capsule) și minerale. La 3 capsule aduc 375 mg de potasiu (18,8% VNR), 75 mg de magneziu (20% VNR) și 80 mg de vitamina C. Potasiul contribuie la funcționarea normală a sistemului muscular, iar magneziul contribuie la echilibrul electrolitic (${REG}).</li>
  <li><strong>Tinctura</strong> are 8 plante, în extract 1:6, și se ia de 3–4 ori pe zi. Nu are minerale declarate și conține 30% alcool.</li>
</ul>

${figure(IMG.wo2, 'Sportivă în echipament Prime Supplements care ține în față flacoanele Water Out și Thermo Core, în sală', 'Water Out capsule, la ședința foto Prime Supplements din sală.')}

${boxTinc()}

<h2 id="medic">Când mergi la medic</h2>
<p>Alimentele și băuturile nu rezolvă umflarea care are o cauză medicală. Mergi la medic dacă:</p>
<ul>
  <li>umflarea apare brusc sau doar la un picior, mai ales cu durere, roșeață sau căldură;</li>
  <li>ai dificultăți de respirație sau te sufoci când stai întins;</li>
  <li>urma degetului rămâne în piele și umflarea nu trece peste noapte;</li>
  <li>iei medicamente pentru tensiune, inimă sau rinichi, inclusiv diuretice prescrise, și vrei să încerci un supliment cu plante sau cu potasiu.</li>
</ul>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care sunt cele mai puternice diuretice naturale?</h3>
<p>Dintre alimente și băuturi, cofeina și alcoolul tare au efectul cel mai clar, dar și acesta e mic și durează câteva ore. Nu există un aliment cu efect puternic și nici nu e de dorit: diureticele puternice sunt medicamente și se iau doar cu rețetă.</p>
<h3>Cafeaua deshidratează?</h3>
<p>Nu la cantități obișnuite. Într-un <a href="#cafea-ceai">studiu</a>, 4 căni pe zi au hidratat la fel ca apa, iar în meta-analize diferența medie a fost de aproximativ 109 ml de urină.</p>
<h3>Ce alimente au efect diuretic?</h3>
<p>Cele bogate în apă și potasiu: castravetele, țelina, pepenele, căpșunile, roșiile, sparanghelul, cartofii și leguminoasele. Efectul lor vine mai ales din apă și din faptul că înlocuiesc mâncarea sărată.</p>
<h3>Pot lua un supliment cu plante diuretice în fiecare zi?</h3>
<p>Doar în doza de pe etichetă și dacă nu ai o contraindicație. Water Out capsule nu se iau sub 18 ani, în sarcină, în alăptare sau dacă ești sensibil la stimulente; tinctura conține alcool. Dacă iei medicamente, întreabă întâi medicul.</p>
<h3>Ajută dacă beau mai puțină apă când mă simt umflat?</h3>
<p>Nu. Lipsa de apă nu reduce senzația de umflare. Bea constant în timpul zilei și redu sarea din mâncare.</p>

<p>Toate produsele din gama Prime Health, cu doza de pe etichetă, sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;
const SOURCES = sources([
  src('Zhang Y, Coca A, Casa DJ și colab. Caffeine and diuresis during rest and exercise: A meta-analysis. J Sci Med Sport. 2015;18(5):569-74.', '25154702', '10.1016/j.jsams.2014.07.017'),
  src('Killer SC, Blannin AK, Jeukendrup AE. No evidence of dehydration with moderate daily coffee intake: a counterbalanced cross-over study in a free-living population. PLoS One. 2014;9(1):e84154.', '24416202', '10.1371/journal.pone.0084154'),
  src('Polhuis KCMM și colab. The Diuretic Action of Weak and Strong Alcoholic Beverages in Elderly Men: A Randomized Diet-Controlled Crossover Trial. Nutrients. 2017;9(7):660.', '28657601', '10.3390/nu9070660'),
  src('Maughan RJ și colab. A randomized trial to assess the potential of different beverages to affect hydration status: development of a beverage hydration index. Am J Clin Nutr. 2016;103(3):717-23.', '26702122', '10.3945/ajcn.115.114769'),
  src('Carneiro DM și colab. Randomized, Double-Blind Clinical Trial to Assess the Acute Diuretic Effect of Equisetum arvense (Field Horsetail) in Healthy Volunteers. Evid Based Complement Alternat Med. 2014;2014:760683.', '24723963', '10.1155/2014/760683'),
  src('Clare BA, Conroy RS, Spelman K. The diuretic effect in human subjects of an extract of Taraxacum officinale folium over a single day. J Altern Complement Med. 2009;15(8):929-34.', '19678785', '10.1089/acm.2008.0152'),
  SRC_REG432,
]);
const META = {
  handle: 'diuretice-naturale-alimente-bauturi',
  title: 'Diuretice naturale: alimente și băuturi, ce spun studiile',
  seoTitle: 'Diuretice naturale: alimente și băuturi cu efect diuretic',
  seoDesc: 'Diuretice naturale: cât de diuretice sunt cafeaua, ceaiul și alcoolul, ce alimente au multă apă și potasiu, ce știm despre plante și când mergi la medic.',
  summary: 'Diuretice naturale se numesc alimentele și băuturile care cresc puțin și pentru scurt timp cantitatea de urină: cafeaua și ceaiul, alcoolul tare și legumele bogate în apă. Efectul e mic, iar umflarea care nu trece se discută cu medicul.',
  keyword: 'diuretice naturale',
  imageAlt: 'Diuretice naturale și hidratare: sportivă cu prosopul pe umăr și shakerul Prime Supplements în mână, după antrenament',
  image: IMG.prosop,
  tags: ['Sănătate', 'hub:prime-health', 'intent:ce-este:diuretice-naturale'],
};
write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, related([R_CENTRAL, R_FORME])], FORB, META_FORB);
}

// ───────────────────────── 2. Picioare umflate seara ─────────────────────────
{
const SHORT = shortBox([
  'Picioarele umflate seara sunt de obicei lichid adunat în țesuturi după multe ore în picioare sau pe scaun, la căldură ori după un zbor lung; dispar peste noapte.',
  'Mersul și mișcarea gleznelor pornesc „pompa” mușchilor gambei: într-un <a href="#de-ce">studiu</a>, piciorul s-a umflat de aproape două ori mai mult într-o zi de birou fără mișcare decât într-o zi cu mers.',
  'Mergi la medic dacă umflarea e bruscă, doar la un picior, dureroasă sau cu lipsă de aer, dacă nu trece peste noapte sau dacă ești însărcinată.',
  'Niciun supliment nu are o mențiune autorizată pentru picioare umflate; la medicamente, întrebi medicul.',
]);
const BODY = `<p><strong>Picioarele umflate seara sunt, de cele mai multe ori, lichid adunat în țesuturile din jurul gleznelor după multe ore în picioare sau pe scaun, la căldură ori după un zbor lung, și dispar peste noapte.</strong> Medicul trebuie să vadă umflarea care apare brusc, e doar la un picior, doare sau vine cu lipsă de aer. Mai jos sunt cauzele obișnuite, ce poți face acasă și semnele de alarmă. Pentru senzația generală de apă reținută și ceaiurile din plante, citește ghidul despre <a href="/blogs/news/ceai-diuretic-sfatul-medicului-cauze-retentie-apa">ceaiul diuretic și cauzele retenției de apă</a>.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#de-ce">De ce se umflă picioarele seara</a></li>
  <li><a href="#cauze">Cauze obișnuite, care trec singure</a></li>
  <li><a href="#ce-faci">Ce poți face acasă</a></li>
  <li><a href="#semne">Semnele pentru care mergi la medic</a></li>
  <li><a href="#suplimente">Suplimentele și picioarele umflate</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="de-ce">De ce se umflă picioarele seara</h2>
<p>Edemul (umflarea) este lichid adunat în spațiul dintre celule, atunci când din vasele mici iese mai mult lichid decât poate duce înapoi sistemul limfatic (${pubmed('23939641', 'Trayes și colab., 2013')}). Ziua, gravitația împinge sângele și lichidele spre picioare. Mușchii gambei, când merg, funcționează ca o pompă care le trimite înapoi spre inimă.</p>
<p>Când stai nemișcat, pompa nu mai lucrează. Într-un studiu, 7 persoane sănătoase au lucrat 8 ore pe scaun, fără să-și miște picioarele: în primele 4 ore, laba piciorului s-a umflat cu 3,5%, față de 2,2% într-o zi de lucru cu mers din când în când (${pubmed('3699002', 'Winkel și Jørgensen, 1986')}). Studiul e mic și vechi, dar mecanismul e cel pe care îl vezi seara, la șosete.</p>

<h2 id="cauze">Cauze obișnuite, care trec singure</h2>
${table(['Cauză', 'Ce se întâmplă', 'Ce observi'], [
  ['Multe ore pe scaun sau în picioare', 'pompa gambei lucrează puțin', 'urma șosetei seara, dimineața dispare'],
  ['Căldura', 'vasele de sânge se dilată', 'mai ales vara, la ambele picioare'],
  ['Zbor sau drum lung cu mașina', 'ore fără mișcare, cu genunchii îndoiți', 'glezne umflate la coborâre'],
  ['Masă foarte sărată', 'corpul păstrează temporar apă', '1–2 zile, apoi revine'],
  ['Ciclul menstrual', 'variații hormonale', 'în zilele dinainte și din prima zi'],
  ['Sarcina', 'mai mult volum de sânge, presiune pe vene', 'umflare treptată, mai ales seara'],
])}
<p>Toate acestea afectează de obicei ambele picioare la fel și se ameliorează după somn sau după ce ridici picioarele. Despre sare și cât sodiu e prea mult am scris pe larg în <a href="/blogs/news/sarea-si-retentia-de-apa-cat-sodiu">sarea și retenția de apă</a>.</p>

${figure(IMG.banca, 'Sportivă în echipament alb, așezată pe o bancă de sală, lângă un tub de Instant Oats și un flacon Prime Health', 'Pauzele cu mișcare contează: statul mult pe scaun lasă pompa gambei fără lucru.')}

<h2 id="ce-faci">Ce poți face acasă</h2>
<ul>
  <li><strong>Pauze de mers:</strong> ridică-te la 30–60 de minute și mergi 2–3 minute.</li>
  <li><strong>Exerciții pe scaun:</strong> ridică vârfurile și călcâiele de 10–20 de ori, rotește gleznele. Într-un studiu, simpla mișcare permisă de un scaun de birou basculant a scăzut volumul gambei cu 0,7% în 30 de minute, în timp ce cu scaunul blocat volumul a crescut cu 1,2% (${pubmed('10755663', 'Stranden, 2000')}).</li>
  <li><strong>Picioarele ridicate:</strong> seara, 15–20 de minute cu picioarele deasupra nivelului inimii.</li>
  <li><strong>Mai puțină sare:</strong> mai ales seara, la cină (mezeluri, brânzeturi sărate, mâncare gata preparată).</li>
  <li><strong>Apă constant:</strong> nu bea mai puțin ca să „nu se adune apă”; lipsa lichidelor nu ajută.</li>
  <li><strong>Ciorapi de compresie la zboruri lungi:</strong> o recenzie Cochrane a 12 studii, cu 2.918 pasageri pe zboruri de peste 5 ore, a găsit mai puțină umflare la cei cu ciorapi de compresie (dovezi de certitudine scăzută) și mai puține tromboze fără simptome: 3 cazuri față de 47 (${pubmed('33878207', 'Clarke și colab., 2021')}). Gradul de compresie potrivit ți-l spune medicul sau farmacistul.</li>
  <li><strong>Antrenamentul:</strong> mersul, bicicleta și exercițiile pentru gambe pun pompa la lucru. Sportivii mei care stau la birou își fac pauzele de mers chiar și în zilele fără sală.</li>
</ul>

<h2 id="semne">Semnele pentru care mergi la medic</h2>
<p>Unele umflături nu sunt „de la oboseală”. Mergi la medic, iar în primele trei situații de urgență, dacă:</p>
<ul>
  <li>un singur picior e umflat, dureros, roșu sau cald (poate fi o tromboză);</li>
  <li>ai dificultăți de respirație, tuse sau nu poți sta întins;</li>
  <li>ești însărcinată și umflarea apare brusc, la față sau la mâini, sau ai dureri de cap;</li>
  <li>umflarea nu trece peste noapte, iar urma degetului rămâne în piele;</li>
  <li>umflarea e la ambele picioare și durează de săptămâni, cu pielea care se închide la culoare (poate fi insuficiență venoasă);</li>
  <li>a apărut după un medicament nou: unele medicamente pentru tensiune, antiinflamatoarele sau tratamentele hormonale pot da umflare; nu le opri singur, discută cu medicul.</li>
</ul>
<p>Recenzia din American Family Physician amintește că edemul cronic al unui picior sau al ambelor indică des o problemă a venelor și că apneea în somn poate da umflare la ambele picioare (${pubmed('23939641', 'Trayes și colab., 2013')}). Asta se lămurește doar la consult.</p>

<h2 id="suplimente">Suplimentele și picioarele umflate</h2>
<p>Niciun supliment alimentar nu are în UE o mențiune autorizată pentru picioare umflate, edem sau retenția de apă, iar un supliment nu înlocuiește consultul. Dacă folosești <a href="/products/water-out-120-caps">Water Out capsule</a> sau <a href="/products/water-out-500-ml">Water Out tinctură din plante</a>, le iei pentru ce conțin, după etichetă, nu ca remediu pentru umflare:</p>
<ul>
  <li>capsulele au extracte din 8 plante folosite tradițional (păpădie, mesteacăn, coada-calului, ortosifon și altele) și, la 3 capsule, 375 mg de potasiu și 75 mg de magneziu. Potasiul contribuie la funcționarea normală a sistemului muscular, iar magneziul contribuie la echilibrul electrolitic (${REG});</li>
  <li>tinctura are 8 plante, se ia câte o linguriță diluată de 3–4 ori pe zi și conține 30% alcool.</li>
</ul>
<p>Dacă ești însărcinată, iei medicamente pentru tensiune, inimă sau rinichi ori ai o boală cronică, spune-i medicului înainte de orice supliment cu plante sau cu potasiu.</p>

${boxCaps()}

${boxTinc()}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>De ce mi se umflă picioarele seara?</h3>
<p>Cel mai des din cauza orelor petrecute pe scaun sau în picioare, fără mișcare: lichidul se adună la glezne prin gravitație. Căldura, sarea și ciclul menstrual pot accentua umflarea.</p>
<h3>Când e grav să ai picioarele umflate?</h3>
<p>Când un singur picior e umflat și dureros, când ai lipsă de aer, când umflarea apare brusc în sarcină sau când nu trece peste noapte. Atunci mergi la medic, la nevoie de urgență.</p>
<h3>Ajută să ridic picioarele?</h3>
<p>Da, pentru umflarea obișnuită de seară: 15–20 de minute cu picioarele deasupra nivelului inimii ajută lichidul să se întoarcă. Mersul și exercițiile pentru gambe ajută și ele.</p>
<h3>Ce supliment iau pentru picioare umflate?</h3>
<p>Niciun supliment nu are o mențiune autorizată pentru asta. Cauza o lămurești cu medicul; un supliment cu plante sau cu potasiu se ia doar după etichetă și cu acordul medicului dacă iei tratament.</p>
<h3>Picioarele umflate după zbor sunt normale?</h3>
<p>O ușoară umflare a gleznelor după un zbor lung e frecventă și trece în câteva ore. Un picior umflat și dureros după zbor trebuie văzut de medic.</p>

<p>Produsele din gama Prime Health, cu atenționările de pe etichetă, sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;
const SOURCES = sources([
  'Trayes KP, Studdiford JS, Pickle S, Tully AS. Edema: diagnosis and management. Am Fam Physician. 2013;88(2):102-10. <a href="https://pubmed.ncbi.nlm.nih.gov/23939641/" rel="noopener">PubMed 23939641</a>',
  src('Winkel J, Jørgensen K. Swelling of the foot, its vascular volume and systemic hemoconcentration during long-term constrained sitting. Eur J Appl Physiol Occup Physiol. 1986;55(2):162-6.', '3699002', '10.1007/BF00714999'),
  src('Stranden E. Dynamic leg volume changes when sitting in a locked and free floating tilt office chair. Ergonomics. 2000;43(3):421-33.', '10755663', '10.1080/001401300184503'),
  src('Clarke MJ, Broderick C, Hopewell S și colab. Compression stockings for preventing deep vein thrombosis in airline passengers. Cochrane Database Syst Rev. 2021;4(4):CD004002.', '33878207', '10.1002/14651858.CD004002.pub4'),
  SRC_REG432,
]);
const META = {
  handle: 'picioare-umflate-seara-cauze-cand-mergi-la-medic',
  title: 'Picioare umflate seara: cauze obișnuite și când mergi la medic',
  seoTitle: 'Picioare umflate seara: cauze și când mergi la medic',
  seoDesc: 'Picioare umflate seara: de ce se adună lichid la glezne, cauzele obișnuite, ce faci acasă (mers, picioare ridicate) și semnele pentru care mergi la medic.',
  summary: 'Picioarele umflate seara sunt de obicei lichid adunat la glezne după multe ore pe scaun sau în picioare, la căldură ori după un zbor, și dispar peste noapte. Umflarea bruscă, doar la un picior sau cu lipsă de aer se vede la medic.',
  keyword: 'picioare umflate',
  imageAlt: 'Picioare umflate și retenția de apă: sportivă în echipament Prime Supplements care întinde spre cameră flacoanele Water Out și Thermo Core',
  image: IMG.wo1,
  tags: ['Sănătate', 'hub:prime-health', 'intent:cauze:picioare-umflate'],
};
write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, related([R_CENTRAL, R_POT])], FORB, META_FORB);
}

// ───────────────────────── 3. Sarea și retenția de apă ─────────────────────────
{
const SHORT = shortBox([
  'Sarea și retenția de apă sunt legate pe termen scurt: după o masă foarte sărată îți e sete, bei mai mult, iar corpul păstrează temporar apă până elimină sodiul în plus, de obicei în 1–2 zile.',
  'OMS recomandă sub 5 g de sare pe zi (2 g de sodiu); media mondială era de aproximativ 10 g, iar Europa de Est e printre regiunile cu cel mai mare consum.',
  'Cea mai mare parte a sării vine din pâine, mezeluri, brânzeturi, murături și mâncare gata preparată, nu din solniță.',
  'Sportivii care transpiră mult nu taie sarea de tot; cine are tensiune mare sau boli de rinichi își stabilește sarea cu medicul.',
]);
const BODY = `<p><strong>Sarea și retenția de apă sunt legate mai ales pe termen scurt: sodiul din sare atrage apă, așa că după o masă foarte sărată corpul păstrează temporar mai mult lichid, până elimină surplusul prin rinichi, de obicei în una-două zile.</strong> Organizația Mondială a Sănătății recomandă adulților sub 5 g de sare pe zi, adică sub 2 g de sodiu. Mai jos: cât înseamnă asta în farfurie, unde se ascunde sarea și ce au arătat măsurătorile. Pentru ceaiurile din plante și cauzele medicale ale retenției, citește ghidul despre <a href="/blogs/news/ceai-diuretic-sfatul-medicului-cauze-retentie-apa">ceaiul diuretic</a>.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cum-functioneaza">Cum ține sarea apa în corp</a></li>
  <li><a href="#cat">Cât sodiu e prea mult</a></li>
  <li><a href="#unde">Unde se ascunde sarea</a></li>
  <li><a href="#potasiu">Sodiu și potasiu: echilibrul</a></li>
  <li><a href="#sportivi">Sarea la sportivi</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cum-functioneaza">Cum ține sarea apa în corp</h2>
<p>Apa urmează sodiul. Când mănânci sărat, crește concentrația de sodiu din sânge, îți e sete și bei, iar rinichii elimină sodiul în plus în orele și zilele următoare. Până atunci, o parte din apă rămâne în corp, de aici senzația de „umflat” după o pizza sau o cină cu mezeluri.</p>
<p>Lucrurile sunt mai complicate decât „sare = apă reținută”. Într-un studiu controlat, 32 de bărbați sănătoși au primit timp de câteva zile între 50 și 550 mmol de sare pe zi: volumul de plasmă a crescut cu până la 315 ml, dar apa totală din corp și greutatea nu au crescut (${pubmed('10751219', 'Heer și colab., 2000')}). Iar în simulările de zboruri spațiale, la bărbați cu sare fixă (12, 9 și 6 g pe zi, luni la rând), sodiul din corp a variat în cicluri de o săptămână și mai lungi, fără schimbări paralele ale greutății sau ale apei din afara celulelor (${pubmed('23312287', 'Rakova și colab., 2013')}).</p>
<p>Pe scurt: la un om sănătos, corpul se reglează. Senzația de umflare după o masă sărată e reală, dar trecătoare.</p>

<h2 id="cat">Cât sodiu e prea mult</h2>
<p>OMS recomandă sub 2 g de sodiu pe zi, adică sub 5 g de sare (o linguriță rasă), iar EFSA consideră 2 g de sodiu pe zi un aport sigur și adecvat pentru adulți. În 2010, media mondială era de 3,95 g de sodiu pe zi, aproximativ 10 g de sare, iar Europa de Est și Asia Centrală erau peste 4,2 g de sodiu (${pubmed('24366578', 'Powles și colab., 2013')}).</p>
${table(['Valoare', 'Cât înseamnă', 'Sursa'], [
  ['Sare, recomandare pentru adulți', 'sub 5 g pe zi', 'OMS, 2012'],
  ['Sodiu, aport sigur și adecvat', '2 g pe zi', 'EFSA, 2019'],
  ['Consum mediu mondial (2010)', '3,95 g sodiu ≈ 10 g sare pe zi', 'Powles și colab., 2013'],
  ['Calcul de pe etichetă', 'sodiu × 2,5 = sare', 'Reg. (UE) 1169/2011'],
  ['Mult / puțin pe etichetă', 'peste 1,5 g sare la 100 g = mult; sub 0,3 g = puțin', 'regula semaforului'],
])}
<p>De ce contează pe termen lung: o recenzie Cochrane a 34 de studii randomizate, cu 3.230 de participanți, a arătat că reducerea sării cu aproximativ 4,4 g pe zi, timp de cel puțin 4 săptămâni, a scăzut tensiunea sistolică în medie cu 4,18 mmHg (${pubmed('23558162', 'He și colab., 2013')}). Tensiunea mare e o problemă medicală; dacă o ai, cât de mult reduci sarea stabilești cu medicul.</p>

<h2 id="unde">Unde se ascunde sarea</h2>
<p>Cea mai mare parte a sării nu vine din solniță, ci din alimentele gata făcute. Cele mai mari surse în alimentația obișnuită:</p>
<ul>
  <li>pâinea și produsele de patiserie (puțină sare la 100 g, dar mâncate des);</li>
  <li>mezelurile, cârnații, bacon-ul, peștele afumat;</li>
  <li>brânzeturile sărate (telemea, cașcaval), măslinele, murăturile;</li>
  <li>supele la plic, cuburile de supă, sosurile, ketchupul;</li>
  <li>chipsurile, covrigeii, alunele sărate și mâncarea de tip fast-food.</li>
</ul>
<p>Ce faci practic: citești rândul „sare” din tabelul nutrițional, gătești acasă mai des, pui sarea la final, în loc de la început, și folosești ierburi, usturoi și lămâie pentru gust. În 2–3 săptămâni gustul se obișnuiește cu mai puțină sare.</p>

${figure(IMG.potFoto, 'Flacoanele de capsule Potassium Complex și L-Carnitine de la Prime Supplements, așezate pe un aparat de forță', 'Potassium Complex, la ședința foto Prime Supplements din sală.')}

<h2 id="potasiu">Sodiu și potasiu: echilibrul</h2>
<p>Sodiul domină lichidul din afara celulelor, potasiul pe cel din interior. Alimentația modernă are de obicei prea mult sodiu și prea puțin potasiu, iar soluția e aceeași în ambele direcții: mai multe legume, fructe și leguminoase, mai puțină mâncare procesată. Necesarul de potasiu (3.500 mg pe zi, după EFSA) și sursele lui sunt explicate în ghidul despre <a href="/blogs/news/potasiu-si-retentia-de-apa">potasiu și apa din corp</a>.</p>
<p>Potasiul are mențiuni de sănătate autorizate în UE: contribuie la menținerea tensiunii arteriale normale, la funcționarea normală a sistemului nervos și a sistemului muscular (${REG}). Pe un supliment, ele se folosesc doar dacă doza zilnică aduce cel puțin 300 mg de potasiu (15% VNR). Dintre produsele noastre, trec pragul:</p>
<ul>
  <li><a href="/products/potassium-complex-80-caps">Potassium Complex</a>: 324 mg de potasiu și 240 mg de magneziu la 3 capsule;</li>
  <li><a href="/products/water-out-120-caps">Water Out capsule</a>: 375 mg de potasiu, 75 mg de magneziu și 80 mg de vitamina C la 3 capsule, plus extracte din 8 plante (păpădie, mesteacăn, sparanghel, coada-calului și altele), fără efecte autorizate pentru plante;</li>
  <li><a href="/products/water-out-500-ml">Water Out tinctură</a> are aceleași tipuri de plante, dar nu are potasiu declarat.</li>
</ul>
<p>Alege unul singur, nu le combina pe toate. Cine are boli de rinichi sau ia medicamente care cresc potasiul (inhibitori ECA, sartani, spironolactonă) întreabă medicul înainte.</p>

${boxCaps()}

${boxTinc()}

<h2 id="sportivi">Sarea la sportivi</h2>
<p>Prin transpirație pierzi mai ales sodiu. La antrenamente lungi, la căldură, nu tăia sarea de tot: o masă normală după antrenament și o băutură cu electroliți la efort de peste 90 de minute sunt suficiente; detalii în <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamente de peste 90 de minute</a>. La concursurile de culturism vedem des greșeala inversă: sportivi care scot sarea complet cu câteva zile înainte și se simt mai plați și mai slabi pe scenă, nu mai „uscați”. Sarea se ajustează treptat, nu se elimină.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Sarea reține apa în corp?</h3>
<p>Pe termen scurt, da: după o masă foarte sărată corpul păstrează temporar lichid până elimină sodiul în plus, de obicei în 1–2 zile. La un om sănătos, nivelul se reglează singur.</p>
<h3>Câtă sare pe zi e normal?</h3>
<p>OMS recomandă adulților sub 5 g de sare pe zi, adică sub 2 g de sodiu, din toate sursele, inclusiv pâinea și mâncarea gata preparată.</p>
<h3>Cum transform sodiul de pe etichetă în sare?</h3>
<p>Înmulțești sodiul cu 2,5. De exemplu, 0,4 g de sodiu la 100 g înseamnă 1 g de sare la 100 g. Pe etichetele din UE scrie direct „sare”.</p>
<h3>Ajută potasiul dacă mănânc sărat?</h3>
<p>Un aport bun de potasiu, mai ales din legume și fructe, face parte dintr-o alimentație echilibrată. Potasiul contribuie la menținerea tensiunii arteriale normale; nu „anulează” însă o masă foarte sărată.</p>
<h3>E periculoasă sarea foarte puțină?</h3>
<p>Pentru majoritatea adulților sănătoși, ținta de sub 5 g pe zi e sigură. Sportivii care transpiră mult și persoanele cu anumite afecțiuni sau tratamente au nevoi diferite; acestea se discută cu medicul.</p>

<p>Mineralele și produsele Prime Health, cu doza de pe etichetă, sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;
const SOURCES = sources([
  src('Heer M, Baisch F, Kropp J, Gerzer R, Drummer C. High dietary sodium chloride consumption may not induce body fluid retention in humans. Am J Physiol Renal Physiol. 2000;278(4):F585-95.', '10751219', '10.1152/ajprenal.2000.278.4.F585'),
  src('Rakova N și colab. Long-term space flight simulation reveals infradian rhythmicity in human Na(+) balance. Cell Metab. 2013;17(1):125-31.', '23312287', '10.1016/j.cmet.2012.11.013'),
  src('Powles J și colab. Global, regional and national sodium intakes in 1990 and 2010: a systematic analysis of 24 h urinary sodium excretion and dietary surveys worldwide. BMJ Open. 2013;3(12):e003733.', '24366578', '10.1136/bmjopen-2013-003733'),
  src('He FJ, Li J, Macgregor GA. Effect of longer term modest salt reduction on blood pressure: Cochrane systematic review and meta-analysis of randomised trials. BMJ. 2013;346:f1325.', '23558162', '10.1136/bmj.f1325'),
  SRC_WHO_NA,
  SRC_EFSA_NA,
  SRC_REG432,
]);
const META = {
  handle: 'sarea-si-retentia-de-apa-cat-sodiu',
  title: 'Sarea și retenția de apă: cât sodiu e prea mult',
  seoTitle: 'Sarea și retenția de apă: cât sodiu e prea mult pe zi',
  seoDesc: 'Sarea și retenția de apă: cum ține sodiul apa în corp, cât e prea mult (OMS: sub 5 g de sare pe zi), unde se ascunde sarea și ce rol are potasiul.',
  summary: 'Sarea și retenția de apă sunt legate pe termen scurt: după o masă sărată corpul păstrează temporar apă până rinichii scot sodiul în plus. OMS recomandă sub 5 g de sare pe zi; cea mai mare parte vine din alimentele gata făcute.',
  keyword: 'sarea si retentia de apa',
  imageAlt: 'Sarea și retenția de apă: flacoanele Potassium Complex și L-Carnitine de la Prime Supplements pe un aparat de forță',
  image: IMG.potFoto,
  tags: ['Sănătate', 'hub:prime-health', 'intent:cauze:sare-retentie-apa'],
};
write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, related([R_CENTRAL, R_POT])], FORB, META_FORB);
}
