// Rescrierea articolului potasiu-si-retentia-de-apa (29.11.2026), aprobată de Marius („Da, primele 5”).
// Problema: textul vechi lega potasiul de reducerea retenției de apă (efect fără mențiune autorizată), plus CTA-uri de tip
// „rezultate de top”, poză cu talia măsurată și un link spre BCAA „pentru refacere”.
// Unghi nou: potasiul și apa din corp explicate corect – ce face potasiul (doar mențiunile din Reg. 432/2012), surse alimentare,
// valorile EFSA, de unde vine senzația de „apă reținută” (sare, carbohidrați, ciclu, antrenament) fără promisiuni, cine vorbește cu medicul.
// Handle, data publicării și imaginea rămân; se schimbă doar textul alternativ al imaginii (avea „rezultate de top”).
// Fapte de produs: Potassium Complex (potassium-complex-80-caps), metafield-urile custom.ingrediente / custom.detalii_produs, citite pe 29.11.
// 324 mg potasiu = 16,2% VNR (peste pragul de 15%) → mențiunile pentru potasiu sunt permise la doza de 3 capsule.
// Studii verificate cu esummary + efetch pe 29.11.2026: 27756725, 23558164, 5475323, 21845193, 17277604.
// Water Out (extracte din plante) nu e menționat: numele lui sugerează exact efectul pe care articolul nu are voie să-l promită.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };
const EFSA_K = '<a href="https://doi.org/10.2903/j.efsa.2016.4592" rel="noopener">EFSA, 2016</a>';
const EFSA_NA = '<a href="https://doi.org/10.2903/j.efsa.2019.5778" rel="noopener">EFSA, 2019</a>';

const META = {
  handle: 'potasiu-si-retentia-de-apa',
  id: 'gid://shopify/Article/1023640207735',
  title: 'Potasiul și apa din corp: ce face și cât îți trebuie',
  seoTitle: 'Potasiul și apa din corp: ce face, cât îți trebuie',
  seoDesc: 'Potasiul și apa din corp: ce face potasiul, cât îți trebuie pe zi după EFSA, din ce alimente îl iei și de unde vine senzația de apă reținută.',
  summary: 'Potasiul este un mineral care, împreună cu sodiul, ține în echilibru apa din interiorul și din afara celulelor. Adulții au nevoie de aproximativ 3.500 mg pe zi, după EFSA, mai ales din legume, fructe și leguminoase. Senzația de apă reținută vine de obicei din sare, carbohidrați, ciclu sau antrenament, iar niciun supliment nu are voie să promită că o elimină.',
  keyword: 'potasiul și apa din corp',
  imageAlt: 'Flacon alb de capsule lângă o jumătate de avocado, o banană și un pahar cu apă, pe o masă luminoasă',
};

const SHORT = [
  'Potasiul și apa din corp sunt legate: potasiul este principalul mineral din interiorul celulelor, iar sodiul, din afara lor.',
  'Adulții au nevoie de aproximativ 3.500 mg de potasiu pe zi (valoarea EFSA), mai ales din legume, fructe, leguminoase și lactate.',
  'Senzația de „apă reținută” vine de obicei din sare, carbohidrați, ciclul menstrual sau un antrenament nou și trece de la sine.',
  'Nicio mențiune autorizată în UE nu leagă potasiul de eliminarea apei; cine are boli de rinichi sau ia anumite medicamente vorbește cu medicul înainte.',
];

const BODY = `<p><strong>Potasiul este un mineral care, împreună cu sodiul, ține în echilibru apa din interiorul și din afara celulelor: potasiul domină în celule, sodiul în lichidul din jurul lor, iar rinichii ajustează zilnic cât elimină din fiecare.</strong> Un adult are nevoie de aproximativ 3.500 mg de potasiu pe zi, luate în primul rând din mâncare. Senzația de „apă reținută” are de obicei alte cauze, pe care le explicăm mai jos, și nu se rezolvă cu o pastilă.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-face-potasiul">Ce face potasiul în organism</a></li>
  <li><a href="#potasiul-si-apa">Potasiul și apa din corp: cum funcționează echilibrul</a></li>
  <li><a href="#cat-potasiu">Cât potasiu îți trebuie pe zi</a></li>
  <li><a href="#alimente">Din ce alimente iei potasiu</a></li>
  <li><a href="#apa-retinuta">De unde vine senzația de „apă reținută”</a></li>
  <li><a href="#medicul">Cine discută cu medicul înainte</a></li>
  <li><a href="#cum-folosesti">Cum folosești Potassium Complex</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-face-potasiul">Ce face potasiul în organism</h2>
<p>Potasiul este un electrolit, adică un mineral care, dizolvat în apă, conduce curentul electric. Aproape tot potasiul stă în celule, iar diferența dintre interior și exterior permite transmiterea impulsurilor în nervi și mușchi.</p>
<p>În UE, potasiul are trei mențiuni de sănătate autorizate (${REG}):</p>
<ul>
  <li>Potasiul contribuie la funcționarea normală a sistemului nervos.</li>
  <li>Potasiul contribuie la funcționarea normală a sistemului muscular.</li>
  <li>Potasiul contribuie la menținerea tensiunii arteriale normale.</li>
</ul>
<p>Pe un supliment, aceste mențiuni se pot folosi doar dacă doza zilnică aduce cel puțin 15% din valoarea nutrițională de referință (VNR) de 2.000 mg, adică minimum 300 mg de potasiu. Nu există nicio mențiune autorizată despre potasiu și eliminarea apei, a „umflăturii” sau a kilogramelor.</p>

<h2 id="potasiul-si-apa">Potasiul și apa din corp: cum funcționează echilibrul</h2>
<p>Apa urmează mineralele: unde e mai mult sodiu, acolo se adună apă, iar potasiul ține apa în interiorul celulelor. Rinichii păstrează acest echilibru și elimină mai mult sau mai puțin potasiu în funcție de cât mănânci, iar insulina și adrenalina mută potasiul între sânge și celule (${pubmed('27756725', 'Palmer și Clegg, 2016')}).</p>
<p>La un om sănătos, sistemul se reglează singur de la o zi la alta, așa că un aport mai mare de potasiu nu „trage” apa din corp.</p>
<p>Legătura cu tensiunea arterială a fost studiată mult. O meta-analiză făcută pentru Organizația Mondială a Sănătății a inclus 22 de studii randomizate, cu 1.606 participanți: un aport mai mare de potasiu a scăzut tensiunea sistolică în medie cu 3,49 mmHg, efect văzut la persoanele cu hipertensiune, nu și la cele cu tensiune normală (${pubmed('23558164', 'Aburto și colab., 2013')}). Hipertensiunea rămâne o afecțiune de care se ocupă medicul.</p>

<h2 id="cat-potasiu">Cât potasiu îți trebuie pe zi</h2>
<p>EFSA, autoritatea europeană pentru siguranța alimentară, a stabilit pentru adulți un aport adecvat de 3.500 mg de potasiu pe zi (${EFSA_K}). Pentru sodiu, EFSA consideră sigur și adecvat un aport de 2.000 mg pe zi, adică aproximativ 5 g de sare (${EFSA_NA}).</p>
${table(['Valoare', 'Cât înseamnă', 'De unde vine'], [
  ['Potasiu, aport adecvat pentru adulți', '3.500 mg pe zi', 'EFSA, 2016'],
  ['Potasiu, aport adecvat în alăptare', '4.000 mg pe zi', 'EFSA, 2016'],
  ['VNR pentru potasiu (eticheta suplimentelor)', '2.000 mg pe zi', 'Reg. (UE) 1169/2011'],
  ['Sodiu, aport sigur și adecvat', '2.000 mg pe zi (circa 5 g de sare)', 'EFSA, 2019'],
  ['Potassium Complex, 3 capsule', '324 mg potasiu (16,2% VNR)', 'eticheta produsului'],
])}
<p>Un supliment acoperă doar o parte din necesar; restul vine din farfurie.</p>

<h2 id="alimente">Din ce alimente iei potasiu</h2>
<p>Cea mai mare parte a potasiului vine din alimente vegetale puțin procesate: cartofi, spanac, roșii, fasole, linte, banane, caise uscate și avocado, plus iaurt și lapte. Mâncarea procesată aduce de obicei mult sodiu și puțin potasiu.</p>
<p>La sportivii cu care lucrăm vedem des același tipar: multă proteină și orez, puține legume. Recomandăm întâi două porții de legume pe zi în plus și abia apoi un supliment.</p>

${productBox(P, 'Potasiu din citrat de potasiu și magneziu din citrat de magneziu, în capsule: 324 mg de potasiu și 240 mg de magneziu la doza zilnică de 3 capsule, conform etichetei.', 'Vezi produsul')}

<h2 id="apa-retinuta">De unde vine senzația de „apă reținută”</h2>
<p>Senzația de corp „umflat” sau cântarul care urcă peste noapte cu 1–2 kg vin aproape mereu din cauze obișnuite, care trec singure în câteva zile:</p>
<ul>
  <li><strong>Sarea.</strong> După o masă foarte sărată îți e sete, bei mai mult, iar corpul păstrează temporar o parte din apă până elimină sodiul în plus.</li>
  <li><strong>Carbohidrații.</strong> Glicogenul din mușchi se depozitează împreună cu apă: un studiu clasic a măsurat că apa totală din corp crește când crește glicogenul muscular (${pubmed('5475323', 'Olsson și Saltin, 1970')}). Studiul e vechi și mic, dar explică de ce cântarul urcă după o zi cu mai mulți carbohidrați.</li>
  <li><strong>Ciclul menstrual.</strong> Într-un studiu pe 62 de femei, urmărite timp de un an (765 de cicluri), senzația de apă reținută a fost cea mai mare în prima zi a menstruației și cea mai mică la mijlocul fazei foliculare (${pubmed('21845193', 'White și colab., 2011')}).</li>
  <li><strong>Antrenamentul.</strong> După un antrenament nou sau mult mai greu, mușchii lucrați rețin temporar lichid; la începutul unui program, cântarul nu spune toată povestea.</li>
  <li><strong>Căldura, statul mult pe scaun, zborurile lungi.</strong> Gleznele se pot umfla seara și revin peste noapte.</li>
</ul>
<p>Ce faci practic: gătești cu mai puțină sare, bei apă constant în timpul zilei și îți compari greutatea pe medii săptămânale, nu de la o zi la alta. Dacă vrei idei pentru hidratare, citește <a href="/blogs/news/bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza">cum bei mai multă apă</a>.</p>
<p>Altceva este umflarea reală: picioare care rămân umflate și păstrează urma degetului, umflare bruscă, doar la un picior, ori însoțită de lipsă de aer. Acestea nu sunt „apă de la sare” și trebuie văzute de medic.</p>

<h2 id="transpiratie">Potasiul, transpirația și antrenamentul</h2>
<p>Prin transpirație pierzi apă și electroliți, mai ales sodiu și, în cantități mai mici, potasiu. Poziția Colegiului American de Medicină Sportivă recomandă să nu pierzi prin transpirație mai mult de 2% din greutate și să-ți estimezi pierderile cântărindu-te înainte și după antrenament, pentru că ritmul transpirației diferă mult de la om la om (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<p>La antrenamentele obișnuite de forță, apa și mesele normale acoperă pierderile. La efort lung, la căldură, contează și băutura cu carbohidrați și electroliți; am explicat separat <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">ce bei la antrenamentele de peste 90 de minute</a> și <a href="/blogs/news/magneziu-sportivi-necesar-pierderi-prin-transpiratie">cât magneziu pierd sportivii prin transpirație</a>.</p>

<h2 id="medicul">Cine discută cu medicul înainte</h2>
<p>Potasiul în exces este periculos pentru inimă, iar rinichii sunt cei care îl elimină. De aceea, întreabă medicul înainte de orice supliment cu potasiu dacă:</p>
<ul>
  <li>ai o boală de rinichi sau potasiul mare la analize;</li>
  <li>iei inhibitori ECA (nume terminat de obicei în „-pril”), sartani sau diuretice care economisesc potasiul, de exemplu spironolactonă;</li>
  <li>iei des antiinflamatoare (AINS);</li>
  <li>folosești sare cu sodiu redus, care conține de obicei clorură de potasiu;</li>
  <li>ai diabet sau o afecțiune cardiacă.</li>
</ul>
<p>Eticheta Potassium Complex mai spune că produsul nu se recomandă persoanelor sub 18 ani, femeilor însărcinate și celor care alăptează.</p>

<h2 id="cum-folosesti">Cum folosești Potassium Complex</h2>
<p>Potassium Complex conține citrat de potasiu și citrat de magneziu, în capsule din gelatină. Conform etichetei, doza zilnică este de 3 capsule, de preferat în timpul mesei, iar flaconul de 80 de capsule ajunge pentru aproximativ 26 de zile (calcul: 80 ÷ 3).</p>
<ul>
  <li>324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR) la 3 capsule.</li>
  <li>La această doză: potasiul contribuie la funcționarea normală a sistemului muscular și a sistemului nervos; magneziul contribuie la echilibrul electrolitic (${REG}).</li>
  <li>Capsula e din gelatină, deci produsul nu e potrivit pentru vegetarieni.</li>
</ul>
<p>Produsul are nota 5 din 5, dintr-o recenzie. Livrarea este gratuită la comenzile peste 300 de lei.</p>

${productBox(P, 'Flacon cu 80 de capsule de la Prime Supplements: 3 capsule pe zi, la masă, cu 324 mg de potasiu și 240 mg de magneziu.', 'Comandă Potassium Complex')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Potasiul elimină apa din corp?</h3>
<p>Nu există o mențiune de sănătate autorizată în UE pentru potasiu și eliminarea apei. La un om sănătos, rinichii reglează singuri apa și mineralele, iar potasiul are rol în funcționarea mușchilor, a sistemului nervos și în menținerea tensiunii arteriale normale.</p>
<h3>Cât potasiu trebuie să iei pe zi?</h3>
<p>EFSA recomandă pentru adulți un aport adecvat de 3.500 mg pe zi, din toate sursele. Cea mai mare parte vine din alimente; un supliment se ia doar în doza de pe etichetă.</p>
<h3>De ce mă simt umflat după o masă sărată?</h3>
<p>Sodiul în plus face corpul să păstreze temporar apă până îl elimină, de obicei în una-două zile. Bea apă constant, gătește cu mai puțină sare și compară greutatea pe medii săptămânale.</p>
<h3>Cine nu ar trebui să ia suplimente cu potasiu fără medic?</h3>
<p>Persoanele cu boli de rinichi și cele care iau medicamente care cresc potasiul, plus copiii și femeile însărcinate sau care alăptează. Ele discută întâi cu medicul.</p>

<p>Mai multe produse găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și Minerale</a>.</p>`;

const SOURCES = [
  { cite: 'Palmer BF, Clegg DJ. Physiology and pathophysiology of potassium homeostasis. Adv Physiol Educ. 2016;40(4):480-490.', pmid: '27756725', doi: '10.1152/advan.00121.2016' },
  { cite: 'Aburto NJ, Hanson S, Gutierrez H și colab. Effect of increased potassium intake on cardiovascular risk factors and disease: systematic review and meta-analyses. BMJ. 2013;346:f1378.', pmid: '23558164', doi: '10.1136/bmj.f1378' },
  { cite: 'Olsson KE, Saltin B. Variation in total body water with muscle glycogen changes in man. Acta Physiol Scand. 1970;80(1):11-8.', pmid: '5475323', doi: '10.1111/j.1748-1716.1970.tb04764.x' },
  { cite: 'White CP, Hitchcock CL, Vigna YM, Prior JC. Fluid Retention over the Menstrual Cycle: 1-Year Data from the Prospective Ovulation Cohort. Obstet Gynecol Int. 2011;2011:138451.', pmid: '21845193', doi: '10.1155/2011/138451' },
  { cite: 'American College of Sports Medicine; Sawka MN, Burke LM, Eichner ER și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', pmid: '17277604', doi: '10.1249/mss.0b013e31802ca597' },
  { cite: 'EFSA Panel on Dietetic Products, Nutrition and Allergies. Dietary reference values for potassium. EFSA Journal. 2016;14(10):4592.', url: 'https://doi.org/10.2903/j.efsa.2016.4592', label: 'doi:10.2903/j.efsa.2016.4592' },
  { cite: 'EFSA Panel on Nutrition, Novel Foods and Food Allergens. Dietary reference values for sodium. EFSA Journal. 2019;17(9):5778.', url: 'https://doi.org/10.2903/j.efsa.2019.5778', label: 'doi:10.2903/j.efsa.2019.5778' },
  REG_SRC,
];

const RELATED = [
  { handle: 'bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza', title: 'Cum bei mai multă apă: 7 trucuri care chiar funcționează', img: A + 'blog-bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza.jpg?v=1792210104', summary: 'Sticla la vedere, ore fixe și gust natural: obiceiuri simple pentru hidratare.' },
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: A + 'blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Ce bei și ce mănânci când antrenamentul trece de o oră și jumătate.' },
  { handle: 'magneziu-sportivi-necesar-pierderi-prin-transpiratie', title: 'Magneziu sportivi: necesar și pierderi prin transpirație', img: A + 'blog-magneziu-sportivi-necesar-pierderi-prin-transpiratie-din-sedinta-foto-sala-antrenament-biceps-gantera-1.jpg?v=1795755853', summary: 'Cât magneziu îți trebuie dacă te antrenezi și cât pierzi prin transpirație.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['elimină', 'umfl', 'drenaj', 'diuretic', 'slab', 'kilogram', 'energie', 'sursă de', 'refacere', 'rezultat', 'beneficii']);
