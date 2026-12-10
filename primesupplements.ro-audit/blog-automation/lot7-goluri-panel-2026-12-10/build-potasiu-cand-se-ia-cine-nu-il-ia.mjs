// Lotul 7, extinderea din 10.12.2026, nr. 31: „potasiu când se ia” · „potasiu contraindicații” (sugestii Google România).
// Anti-dublare: potasiu-si-retentia-de-apa (publicat, rescris 29.11) acoperă ce face potasiul, necesarul EFSA, alimentele și „apa reținută”,
//   plus o listă scurtă „cine discută cu medicul”. Aici doar unghiul îngust: MOMENTUL (la masă, dimineața/seara, antrenament), atenționările
//   de pe etichetă cuvânt cu cuvânt și cine întreabă medicul; necesarul și alimentele rămân acolo (doar link). Handle verificat: 404 pe 10.12.
// Fapte de produs (Admin API, doar citire, 10.12.2026): potassium-complex-80-caps, ACTIVE, stoc 109. Per 3 capsule: 324 mg potasiu
//   (16,2% VNR, din citrat de potasiu) + 240 mg magneziu (63,9% VNR, din citrat de magneziu); VNR 2000 mg / 375 mg; „3 capsule pe zi, de
//   preferat în timpul mesei; a nu se depăși doza recomandată pentru consumul zilnic”; „nu se recomandă persoanelor cu vârsta sub 18 ani,
//   femeilor în perioada de sarcină și alăptare”; capsulă din gelatină; 80 capsule ≈ 26 de zile.
//   cluster-bomb-1000g, ACTIVE, stoc 145: 369 mg potasiu (18,5% VNR) și 366 mg sodiu pe porția de 30 g.
// Mențiuni: text oficial RO al Reg. 432/2012 citit azi (publications.europa.eu/resource/celex/32012R0432, limba ro):
//   „Potasiul contribuie la funcționarea normală a sistemului nervos” / „…a sistemului muscular” / „…la menținerea tensiunii arteriale
//   normale”. Condiția (sursă de potasiu, 15% VNR = 300 mg) e îndeplinită: 324 mg la 3 capsule.
// PMID-uri verificate azi, 10.12.2026 (esummary + efetch rezumat): 27756725 (Palmer și Clegg 2016), 25047526 (Ben Salem 2014),
//   31838902 (Greer 2020), 23558164 (Aburto 2013).
// NEFOLOSIT: valoarea EFSA de 3.500 mg/zi (site-ul EFSA blochează citirea automată azi; rămâne în articolul existent, verificat 29.11);
//   15295051 (Palmer, NEJM 2004) nu are rezumat pe PubMed, deci nu l-am citat.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };

const SHORT = shortBox([
  'Potasiul din supliment se ia la masă, în doza de pe etichetă. La Potassium Complex: 3 capsule pe zi, de preferat în timpul mesei.',
  'Eticheta nu fixează o oră. Dimineața sau seara, înainte sau după antrenament: contează doza zilnică, luată constant.',
  'Eticheta nu recomandă produsul persoanelor sub 18 ani și femeilor în perioada de sarcină și alăptare.',
  'Ai probleme renale sau iei medicamente care rețin potasiul? Întreabă medicul înainte de orice supliment cu potasiu.',
]);

const BODY = `<p><strong>Potasiul din suplimente se ia la masă, în doza zilnică de pe etichetă; ora nu contează. La Potassium Complex, eticheta spune 3 capsule pe zi, de preferat în timpul mesei. Nu îl iau fără acordul medicului persoanele cu probleme renale, cele cu tratamente care rețin potasiul, minorii și femeile însărcinate sau care alăptează.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv un produs cu potasiu și magneziu. Exemplele folosesc eticheta lui, pentru că o cunoaștem cifră cu cifră; aceleași verificări le poți face pe orice flacon.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cand-se-ia">Potasiu: când se ia</a></li>
  <li><a href="#dimineata-sau-seara">Dimineața sau seara, înainte sau după antrenament</a></li>
  <li><a href="#cat">Cât potasiu aduce un supliment</a></li>
  <li><a href="#contraindicatii">Potasiu, contraindicații: ce scrie pe etichetă</a></li>
  <li><a href="#medicul">Cine întreabă medicul înainte</a></li>
  <li><a href="#surse-de-potasiu">Ce aduni: toate sursele de potasiu din zi</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cand-se-ia">Potasiu: când se ia</h2>
<p>Potasiul din capsule se ia în timpul mesei, cu un pahar de apă, în doza scrisă pe etichetă. La <a href="/products/potassium-complex-80-caps">Potassium Complex</a>, modul de administrare este: „3 capsule pe zi, de preferat în timpul mesei”.</p>
<p>Eticheta cere totalul de 3 capsule pe zi și nu spune la ce masă. Le poți lua la aceeași masă sau împărțite la mesele zilei. La sportivii cu care lucrăm, regula simplă este să legi capsulele de o masă pe care nu o sari niciodată.</p>
<p>De ce la masă? Corpul primește oricum potasiu odată cu mâncarea și știe ce să facă cu el. O sinteză de fiziologie descrie mecanismul: rinichii își ajustează eliminarea după cât potasiu primesc, iar insulina, care crește după masă, are un rol important în distribuția potasiului între sânge și celule (${pubmed('27756725', 'Palmer și Clegg, 2016')}).</p>

${productBox(P, 'Potasiu din citrat de potasiu și magneziu din citrat de magneziu: 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR) la 3 capsule pe zi, conform etichetei.', 'Vezi Potassium Complex')}

<h2 id="dimineata-sau-seara">Dimineața sau seara, înainte sau după antrenament</h2>
<p>Nu există o oră a zilei scrisă pe etichetă pentru potasiu, deci alegi momentul care îți e comod: dimineața, la prânz sau seara, cu mâncare.</p>
${table(['Întrebarea ta', 'Ce scrie pe etichetă', 'Ce faci practic'], [
  ['Dimineața sau seara?', 'nu fixează o oră', 'alegi masa pe care o ai zilnic, la aceeași oră'],
  ['Pe stomacul gol?', '„de preferat în timpul mesei”', 'le iei cu mâncare și apă'],
  ['Înainte sau după antrenament?', 'nu leagă doza de antrenament', 'le iei la masa de dinainte sau de după, cum îți vine mai ușor'],
  ['Toate trei odată sau pe rând?', '3 capsule pe zi', 'ambele variante respectă eticheta'],
  ['În zilele fără antrenament?', 'doza este zilnică', 'aceeași doză, la masă'],
])}
<p>Capsulele nu se iau „la nevoie”, în timpul efortului. Pentru antrenamentele lungi există băuturi cu minerale, despre care am scris în <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">ghidul pentru antrenamentele de peste 90 de minute</a>.</p>

<h2 id="cat">Cât potasiu aduce un supliment</h2>
<p>Un supliment aduce doar o parte mică din potasiul zilei; restul vine din mâncare. Pe etichetă cauți miligramele de potasiu la doza zilnică și procentul din VNR (valoarea nutrițională de referință), care pentru potasiu este 2.000 mg (${REG1169}).</p>
<ul>
  <li><strong>Potassium Complex:</strong> 324 mg de potasiu la 3 capsule, adică 16,2% din VNR, plus 240 mg de magneziu (63,9% din VNR).</li>
  <li><strong>Forma:</strong> citrat de potasiu și citrat de magneziu, în capsule din gelatină.</li>
  <li><strong>Cât ține flaconul:</strong> 80 de capsule, aproximativ 26 de zile.</li>
</ul>
<p>La această doză, produsul trece de pragul de 15% din VNR și poate purta mențiunile autorizate pentru potasiu din ${REG}: „Potasiul contribuie la funcționarea normală a sistemului muscular” și „Potasiul contribuie la funcționarea normală a sistemului nervos”. Mai mult decât scrie pe etichetă nu înseamnă mai bine. Cât potasiu îți trebuie pe zi din toate sursele și din ce alimente îl iei am explicat în articolul <a href="/blogs/news/potasiu-si-retentia-de-apa">Potasiul și apa din corp</a>.</p>

<h2 id="contraindicatii">Potasiu, contraindicații: ce scrie pe etichetă</h2>
<p>Un supliment alimentar nu are prospect și nici „contraindicații” în sens medical; are atenționări pe etichetă, pe care le redăm exact. La Potassium Complex ele sunt:</p>
<ul>
  <li>„Nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare.”</li>
  <li>„A nu se depăși doza recomandată pentru consumul zilnic.”</li>
  <li>„A nu se lăsa la îndemâna și la vederea copiilor mici.”</li>
  <li>Alergeni: produs într-o unitate care procesează și lapte, ou, soia, grâu, pește.</li>
</ul>
<p>Pagina produsului mai adaugă: consultați medicul înainte de utilizare în caz de sarcină, alăptare, afecțiuni sau tratament medicamentos. Capsula este din gelatină, deci produsul nu se potrivește vegetarienilor.</p>

<h2 id="medicul">Cine întreabă medicul înainte</h2>
<p>Dacă ai probleme renale sau iei un tratament care reține potasiul, întreabă medicul înainte de orice supliment cu potasiu. Rinichii sunt cei care elimină potasiul în plus, iar unele medicamente le reduc această capacitate.</p>
<p>O recenzie despre medicamente și potasiu arată că hiperkaliemia (potasiu peste 5,0 mmol/L în sânge) poate să nu dea niciun simptom, dar poate fi și gravă. Cel mai important mecanism este reducerea eliminării prin rinichi (${pubmed('25047526', 'Ben Salem și colab., 2014')}). Recenzia enumeră, printre altele:</p>
<ul>
  <li>inhibitorii enzimei de conversie și sartanii, folosiți des pentru tensiune și inimă;</li>
  <li>diureticele care economisesc potasiul și antagoniștii de aldosteron (de exemplu spironolactona);</li>
  <li>antiinflamatoarele nesteroidiene (AINS), luate des sau pe termen lung;</li>
  <li>beta-blocantele, heparina, trimetoprimul și unele medicamente date după transplant;</li>
  <li>produsele care conțin ele însele potasiu.</li>
</ul>
<p>Lista nu este completă și nu te ajută să decizi singur. Dacă iei orice medicament zilnic, arată-i medicului sau farmacistului eticheta suplimentului. Tot medicul decide și dacă ai potasiul mare la analize, o boală de inimă sau diabet.</p>
<p>Pentru restul adulților, o meta-analiză făcută pentru Organizația Mondială a Sănătății (22 de studii randomizate, 1.606 participanți) nu a găsit efecte adverse semnificative ale unui aport mai mare de potasiu asupra funcției renale. Autorii își limitează concluzia la persoanele care elimină normal potasiul (${pubmed('23558164', 'Aburto și colab., 2013')}).</p>

<h2 id="surse-de-potasiu">Ce aduni: toate sursele de potasiu din zi</h2>
<p>Înainte să iei un supliment, aduni potasiul din toate produsele pe care le folosești în aceeași zi. Trei surse scapă des din vedere:</p>
<ul>
  <li><strong>Sarea cu sodiu redus.</strong> De obicei conține clorură de potasiu. O sinteză despre aceste înlocuitoare notează riscul posibil de hiperkaliemie la persoanele cu boli care reduc eliminarea potasiului, cum este boala cronică de rinichi, și faptul că dovezile sunt încă insuficiente (${pubmed('31838902', 'Greer și colab., 2020')}).</li>
  <li><strong>Băuturile de antrenament.</strong> O porție de 30 g de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 369 mg de potasiu (18,5% din VNR), conform etichetei.</li>
  <li><strong>Alte capsule cu minerale</strong> sau multiminerale care au potasiu pe listă.</li>
</ul>
<p>Celelalte minerale le găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

${productBox(P, 'Flacon cu 80 de capsule: 3 capsule pe zi, de preferat în timpul mesei. Nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Vezi eticheta completă')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Potasiu când se ia?</h3>
<p>La masă, în doza zilnică de pe etichetă. La Potassium Complex: 3 capsule pe zi, de preferat în timpul mesei. Eticheta nu fixează o oră, deci alegi masa pe care o ai în fiecare zi.</p>
<h3>Potasiu contraindicații: cine nu îl ia?</h3>
<p>Eticheta nu recomandă produsul persoanelor sub 18 ani și femeilor în perioada de sarcină și alăptare. Persoanele cu probleme renale sau cu tratamente care rețin potasiul întreabă medicul înainte (${pubmed('25047526', 'Ben Salem și colab., 2014')}).</p>
<h3>Potasiul se ia dimineața sau seara?</h3>
<p>Oricând, cu mâncare. Eticheta cere 3 capsule pe zi și nu leagă doza de o oră sau de antrenament. Constanța contează mai mult decât momentul.</p>
<h3>Se poate lua potasiu împreună cu magneziu?</h3>
<p>Da, Potassium Complex le are pe amândouă în aceeași capsulă: 324 mg de potasiu și 240 mg de magneziu la 3 capsule. Dacă iei și alt supliment cu magneziu, aduni cantitățile de pe etichete.</p>
<h3>Pot lua mai mult de 3 capsule pe zi?</h3>
<p>Nu. Eticheta spune limpede să nu depășești doza recomandată pentru consumul zilnic. Dacă ai impresia că ai nevoie de mai mult potasiu, întâi verifici alimentația, apoi întrebi medicul.</p>`;

const SOURCES = sources([
  src('Palmer BF, Clegg DJ. Physiology and pathophysiology of potassium homeostasis. Adv Physiol Educ. 2016;40(4):480-490.', '27756725', '10.1152/advan.00121.2016'),
  src('Ben Salem C, Badreddine A, Fathallah N, Slim R, Hmouda H. Drug-induced hyperkalemia. Drug Saf. 2014;37(9):677-92.', '25047526', '10.1007/s40264-014-0196-1'),
  src('Greer RC și colab. Potassium-Enriched Salt Substitutes as a Means to Lower Blood Pressure: Benefits and Risks. Hypertension. 2020;75(2):266-274.', '31838902', '10.1161/HYPERTENSIONAHA.119.13241'),
  src('Aburto NJ și colab. Effect of increased potassium intake on cardiovascular risk factors and disease: systematic review and meta-analyses. BMJ. 2013;346:f1378.', '23558164', '10.1136/bmj.f1378'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'potasiu-si-retentia-de-apa', title: 'Potasiul și apa din corp: ce face și cât îți trebuie', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-suplimente-potasiu-alimentatie-calatorii-2026-1776206864825_3b7f8204-c1e4-47d5-ab4b-931df9112d77.png?v=1795904631', summary: 'Ce face potasiul, cât îți trebuie pe zi și din ce alimente îl iei.' },
  { handle: 'sarea-si-retentia-de-apa-cat-sodiu', title: 'Sarea și retenția de apă: cât sodiu e prea mult', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-produse-potassium-complex-l-carnitina-1.jpg?v=1795906083', summary: 'Cât sodiu e prea mult și cum se leagă de potasiu.' },
]);

const META = {
  handle: 'potasiu-cand-se-ia-cine-nu-il-ia',
  title: 'Potasiu: când se ia și cine nu îl ia fără acordul medicului',
  seoTitle: 'Potasiu: când se ia, contraindicații, cine nu îl ia',
  seoDesc: 'Potasiu: când se ia (la masă, în doza de pe etichetă), ce atenționări are eticheta și cine întreabă medicul: probleme renale, tratamente, sarcină.',
  summary: 'Potasiul din suplimente se ia la masă, în doza zilnică de pe etichetă; ora nu contează. La Potassium Complex eticheta spune 3 capsule pe zi, de preferat în timpul mesei. Persoanele cu probleme renale sau cu tratamente care rețin potasiul întreabă medicul; eticheta nu recomandă produsul sub 18 ani, în sarcină și alăptare.',
  keyword: 'potasiu când se ia',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:dozaj-si-cand-se-ia:potasiu-contraindicatii'],
  imageAlt: '',
  intrebariRadar: ['Potasiu când se ia?', 'Potasiu contraindicații: cine nu îl ia?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'elimină apa', 'umfl', 'diuretic natural', 'cramp', 'beneficii', 'rezultate', 'sursă de energie'], ['cramp', 'umfl', 'beneficii', 'tensiun']);
