// Lotul 9 (14.12.2026), nr. 3: sinefrina-ce-este-doza-cine-nu-o-ia. Aprobat de Marius pe 14.12.2026.
// SENSIBIL: fără slăbit, „arde grăsimi”, metabolism, termogen, arzător, grăsime. Doar: ce este, doza de pe etichetă, asocierea cu
//   cafeina, cine nu o ia, ce spun EFSA și BfR. Nu se leagă colecția arzator-de-grasimi; Fat Burning Booster nu e pomenit deloc.
// Anti-dublare (14.12.2026): handle liber (publicate.txt, programate.txt). Niciun articol cu „sinefrina” în handle. Există
//   water-out-capsule-tinctura-forma-alegi (secțiunea „Ceaiul verde și sinefrina”), legat o dată, fără să repetăm comparația.
// Fapte de produs (curl /products/<handle>.js, 14.12.2026):
//   thermo-core-120-caps: 45 mg sinefrină per porție de 3 capsule; 49 mg cafeină din extractul de ceai verde (8% cafeină); 225 mg
//     bioflavonoide din Citrus aurantium; 40 de porții; numărul de porții pe zi „conform etichetei” (pagina nu-l dă); nu pe stomacul
//     gol; nu sub 18 ani, sarcină, alăptare, sensibili la cafeină/stimulenți; hipertensiune, afecțiuni cardiace, tratament → medic;
//     nu se combină cu alte surse de cafeină sau sinefrină.
//   combat-pro: 30 mg sinefrină + 300 mg cafeină anhidră per porție de 22 g, 30 min înainte de antrenament, o porție pe zi.
//   combat-pro-2-0-660g-30-serv: 45 mg sinefrină per porție de 22 g; cafeina nu apare în lista de ingrediente; „nu este un produs
//     fără stimulente”; nu se combină cu cafea sau alte produse cu cafeină/sinefrină/stimulente.
//   water-out-120-caps: 100 mg extract de Citrus aurantium (6% sinefrine) = 6 mg sinefrină per porție de 3 capsule; nu declară cafeină.
//   ATENȚIE (pentru raport): Fat Burning Booster și Energy Pump NU au sinefrină în lista de ingrediente (brief-ul/auditul le listează greșit).
// Mențiuni: sinefrina și cafeina nu apar în Reg. 432/2012 (reg432_claims_ro.txt, verificat azi) → zero mențiuni.
// Surse verificate azi, 14.12.2026 (esummary + efetch, rezumat citit integral):
//   28271601 Bakhiya 2017 (BfR, Mol Nutr Food Res): efecte cardiovasculare la doze mari, mai ales cu cafeină și efort; până la
//     6,7 mg sinefrină/zi (mediana din alimentele obișnuite în Germania) e presupusă un aport sigur din suplimente.
//   28058460 Bakhyia 2017 (BfR, Bundesgesundheitsblatt): studii pe animale (tensiune, aritmii) amplificate de cafeină și efort; studii
//     pe oameni sănătoși care arată efecte cardiovasculare; cazuri raportate (hipertensiune, aritmii, infarct) cu suplimente cu sinefrină
//     și cafeină; aportul din suplimente să nu depășească mediana din alimentele obișnuite.
//   22991491 Stohs 2012: >20 de studii, ~360 de persoane, 10–53 mg/zi sinefrină, adesea cu 132–528 mg cafeină; fără creșteri
//     semnificative de puls/tensiune; sunt necesare studii mai lungi; autorii declară interese concurente.
//   16164886 Haller 2005: 10 adulți sănătoși, doză unică: 46,9 mg sinefrină singură fără efect pe tensiune; produsul cu mai multe
//     ingrediente (5,5 mg sinefrină + cafeină și alți stimulenți) a crescut tensiunea cu 9,6/9,1 mmHg la 2 ore.
//   26948284 Shara 2016: 18 adulți sănătoși, 49 mg sinefrină, fără modificări de EKG, puls, tensiune sistolică; Stohs coautor.
//   EFSA cafeină 2015 (doi:10.2903/j.efsa.2015.4102), pagina-temă EFSA citită azi: opinia a analizat și combinația cu p-sinefrina,
//     dar nu dă o valoare sigură pentru ea; doze unice de cafeină până la 200 mg, până la 400 mg/zi la adulții sănătoși.
// Linkuri verificate azi cu curl (200): produsele de mai sus, /collections/suplimente-pre-workout, water-out-capsule-tinctura-forma-alegi,
//   ce-este-un-pre-workout-fara-cofeina, extractul-ceai-verde-suplimente-este-egcg, pre-workout-ce-contine-cum-alegi.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const EFSA = '<a href="https://doi.org/10.2903/j.efsa.2015.4102" rel="noopener">EFSA, 2015</a>';
const THERMO = { handle: 'thermo-core-120-caps', title: 'Thermo Core – 120 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_THERMOCORE_fatburner_120caps_front.jpg?v=1794828861' };
const COMBAT2 = { handle: 'combat-pro-2-0-660g-30-serv', title: 'Pre-antrenament Combat Pro 2.0 – 660 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_24.jpg?v=1794829000' };

const SHORT = shortBox([
  'Sinefrina (p-sinefrina) este o substanță din coaja și fructul portocalului amar (Citrus aurantium), folosită în unele suplimente pentru sportivi.',
  'Pe etichetele noastre: 45 mg pe porție la Thermo Core și la Combat Pro 2.0, 30 mg la Combat Pro (cu 300 mg de cafeină), 6 mg la Water Out capsule.',
  'Institutul german pentru evaluarea riscurilor (BfR) consideră sigur din suplimente până la 6,7 mg pe zi; EFSA nu a stabilit o valoare.',
  'Nu o iei dacă ai afecțiuni ale inimii, tensiune mare, ești însărcinată, alăptezi, ai sub 18 ani sau iei medicamente fără acordul medicului.',
]);

const BODY = `<p><strong>Sinefrina este un alcaloid din portocalul amar (Citrus aurantium) care apare în unele pre-workout-uri și capsule cu extracte din plante. Doza este cea de pe etichetă, nu se combină cu alte surse de stimulente, iar cine are afecțiuni cardiace, tensiune mare, sarcină sau ia medicamente nu o folosește fără acordul medicului.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, unele dintre ele cu sinefrină. Avem deci un interes în subiect și tocmai de aceea îți dăm cifrele de pe etichete lângă evaluarea autorităților. Verificat pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este sinefrina?</a></li>
  <li><a href="#doza-eticheta">Câtă sinefrină scrie pe etichetă?</a></li>
  <li><a href="#bfr-efsa">Ce spun BfR și EFSA despre sinefrină</a></li>
  <li><a href="#cafeina">Sinefrina împreună cu cafeina</a></li>
  <li><a href="#studii">Ce au măsurat studiile pe oameni</a></li>
  <li><a href="#cine-nu">Cine nu ar trebui să ia sinefrină?</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este sinefrina?</h2>
<p>Sinefrina este o substanță naturală din citrice, cea mai cunoscută fiind p-sinefrina din fructul de portocal amar (Citrus aurantium). Are o structură înrudită cu a altor amine care acționează asupra inimii și vaselor, motiv pentru care autoritățile din Europa o privesc cu prudență în suplimente.</p>
<p>În suplimente apare de obicei ca extract de Citrus aurantium standardizat la un procent de sinefrină, sau ca sinefrină declarată separat. Un raport al BfR o descrie ca derivat de feniletilamină cu efect simpatomimetic, adăugat adesea în produse pentru sportivi, de multe ori împreună cu cafeina (${pubmed('28058460', 'Bakhyia și colab., 2017')}). Sinefrina nu apare în lista mențiunilor de sănătate permise din ${REG}, așa că nu îți promitem niciun efect.</p>

<h2 id="doza-eticheta">Câtă sinefrină scrie pe etichetă?</h2>
<p>Pe etichetele produselor Prime Supplements, sinefrina variază de la 6 mg la 45 mg pe porție, iar unele produse au și cafeină. Tabelul arată cifrele de pe paginile produselor, citite pe 14 decembrie 2026.</p>
${table(['Produs', 'Sinefrină pe porție', 'Cafeină pe porție', 'Ce mai cere eticheta'], [
  ['Thermo Core (3 capsule)', '45 mg', '49 mg, din extractul de ceai verde', 'nu pe stomacul gol; fără alte surse de cafeină sau sinefrină'],
  ['Combat Pro 2.0 (22 g)', '45 mg', 'nu apare în lista de ingrediente', 'nu este un produs fără stimulente; fără cafea în aceeași zi'],
  ['Combat Pro (22 g)', '30 mg', '300 mg cafeină anhidră', 'o singură porție pe zi, cu 30 de minute înainte de antrenament'],
  ['Water Out capsule (3 capsule)', '6 mg, din 100 mg extract de Citrus aurantium', 'nu declară', 'nu pe stomacul gol; fără alte produse cu ceai verde'],
  ['Reper BfR pentru suplimente', 'până la 6,7 mg pe zi', '–', 'aport presupus sigur, egal cu mediana din alimentele obișnuite'],
])}
<p>La <a href="/products/thermo-core-120-caps">Thermo Core</a> o porție înseamnă 3 capsule, iar la <a href="/products/combat-pro">Combat Pro</a> eticheta spune clar: o porție pe zi. Diferențele dintre capsulele și tinctura Water Out sunt explicate în <a href="/blogs/news/water-out-capsule-tinctura-forma-alegi">Water Out capsule sau tinctură</a>.</p>

${productBox(THERMO, 'Capsule cu L-carnitină, extract de ceai verde și 45 mg de sinefrină pe porția de 3 capsule; 49 mg de cafeină din ceaiul verde. Nu se ia pe stomacul gol și nu se combină cu alte surse de cafeină sau sinefrină. Nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Vezi eticheta Thermo Core')}

<h2 id="bfr-efsa">Ce spun BfR și EFSA despre sinefrină</h2>
<p>BfR, institutul german pentru evaluarea riscurilor, consideră că aportul de sinefrină din suplimente nu ar trebui să depășească ce primește un om obișnuit din alimente, adică 6,7 mg pe zi (${pubmed('28271601', 'Bakhiya și colab., 2017')}). EFSA nu a stabilit o cantitate sigură pentru sinefrină.</p>
<p>Evaluarea BfR a găsit efecte asupra inimii și vaselor la doze mari, mai ales în combinație cu cafeina și cu efortul fizic, și cere ca doza zilnică din suplimente să rămână la mediana din alimentele obișnuite (${pubmed('28058460', 'Bakhyia și colab., 2017')}). Îți spunem deschis: 30–45 mg pe porție, cât au trei dintre produsele noastre, înseamnă mult peste acest reper prudent.</p>
<p>EFSA a analizat în opinia sa despre cafeină și combinația cu p-sinefrina, dar pagina oficială nu dă o valoare sigură pentru ea (${EFSA}). Pentru cafeină singură, EFSA consideră fără probleme de siguranță dozele unice de până la 200 mg și până la 400 mg pe zi la adulții sănătoși, cu excepția gravidelor.</p>

<h2 id="cafeina">Sinefrina împreună cu cafeina</h2>
<p>Combinația cu cafeina cere cea mai multă atenție, pentru că exact ea apare în rapoartele autorităților. Practic: nu iei două produse cu sinefrină în aceeași zi și nu adaugi cafea sau băuturi energizante peste un produs care are deja cafeină.</p>
<p>Un studiu dublu-orb pe 10 adulți sănătoși a comparat 46,9 mg de sinefrină singură cu un supliment cu mai mulți stimulenți, inclusiv cafeină, și doar 5,5 mg de sinefrină (${pubmed('16164886', 'Haller și colab., 2005')}). Sinefrina singură nu a schimbat tensiunea, iar produsul combinat a crescut-o cu 9,6/9,1 mmHg la 2 ore; autorii au pus efectul pe seama cafeinei și a celorlalți stimulenți.</p>
<ul>
  <li><strong>Combat Pro:</strong> 30 mg de sinefrină și 300 mg de cafeină în aceeași porție, adică trei sferturi din reperul EFSA de 400 mg pe zi doar din pre-workout.</li>
  <li><strong>Thermo Core:</strong> 45 mg de sinefrină și 49 mg de cafeină pe porție; cafeaua de dimineață se adună la total.</li>
  <li><strong>Combat Pro 2.0:</strong> fără cafeină în lista de ingrediente, dar cu 45 mg de sinefrină; nu e o alegere „fără stimulente”. Formulele fără cafeină și fără sinefrină sunt descrise în <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">pre-workout fără cofeină</a>.</li>
</ul>

<h2 id="studii">Ce au măsurat studiile pe oameni</h2>
<p>Studiile pe oameni cu sinefrină sunt puține, mici și scurte, iar o parte sunt semnate de autori cu interese declarate (${pubmed('22991491', 'Stohs și colab., 2012')}). Asta e limita principală a dovezilor: lipsesc studiile lungi, la sportivi, cu doza de pe etichetă luată zilnic cu cafeină și antrenament.</p>
<p>O recenzie a adunat peste 20 de studii cu aproximativ 360 de persoane care au luat 10–53 mg de sinefrină pe zi, adesea cu 132–528 mg de cafeină, timp de până la 12 săptămâni, fără creșteri semnificative ale pulsului sau tensiunii (${pubmed('22991491', 'Stohs și colab., 2012')}). Autorii cer ei înșiși studii mai lungi.</p>
<p>Un studiu încrucișat pe 18 adulți sănătoși, cu 49 mg de sinefrină o singură dată, nu a găsit schimbări de electrocardiogramă, puls sau tensiune sistolică în 8 ore (${pubmed('26948284', 'Shara și colab., 2016')}). Este o singură doză, fără cafeină adăugată și fără efort, deci nu spune ce se întâmplă la antrenament.</p>

<h2 id="cine-nu">Cine nu ar trebui să ia sinefrină?</h2>
<p>Sinefrina nu este pentru persoanele cu afecțiuni ale inimii, cu tensiune arterială mare, pentru femeile însărcinate sau care alăptează, pentru cei sub 18 ani și pentru cei sensibili la stimulente. Dacă iei orice medicament, întrebi medicul înainte, cu eticheta produsului în mână.</p>
<ul>
  <li>Ai palpitații, amețeli sau dureri în piept după un produs cu sinefrină: te oprești și mergi la medic.</li>
  <li>Te antrenezi la căldură sau foarte intens: BfR leagă riscul tocmai de combinația cu efortul fizic.</li>
  </ul>
<p>Dacă vrei un pre-workout fără sinefrină, compară formulele din colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a> după ingredientele declarate, cum explicăm în <a href="/blogs/news/pre-workout-ce-contine-cum-alegi">ce conține un pre-workout</a>.</p>

${productBox(COMBAT2, 'Pre-workout pudră, 22 g pe porție: cafeina nu apare în lista de ingrediente, dar are 45 mg de sinefrină, deci nu este un produs fără stimulente. Nu se combină cu cafea sau alte produse cu stimulente. Nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Vezi eticheta Combat Pro 2.0')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este sinefrina?</h3>
<p>Este un alcaloid natural din citrice, mai ales din portocalul amar (Citrus aurantium). În suplimente apare ca extract standardizat sau declarată separat, în miligrame pe porție. Nu are mențiuni de sănătate autorizate în UE.</p>
<h3>Câtă sinefrină pe zi este considerată sigură?</h3>
<p>BfR consideră sigur din suplimente până la 6,7 mg pe zi, cât primește un om din alimentele obișnuite. EFSA nu a stabilit o valoare. Respecți oricum doza de pe etichetă și nu combini produse cu sinefrină.</p>
<h3>Sinefrina se poate lua cu cafea?</h3>
<p>Nu e o idee bună: autoritățile leagă riscurile tocmai de combinația sinefrină, cafeină și efort. Etichetele produselor noastre cu sinefrină cer să nu le combini cu alte surse de cafeină.</p>
<h3>Cine nu are voie să ia sinefrină?</h3>
<p>Persoanele cu afecțiuni cardiace, tensiune mare, femeile însărcinate sau care alăptează, cei sub 18 ani și cei sensibili la stimulente. Dacă iei medicamente, întrebi medicul înainte.</p>
<h3>Combat Pro 2.0 este un pre-workout fără stimulente?</h3>
<p>Nu. Cafeina nu apare în lista lui de ingrediente, dar are 45 mg de sinefrină pe porție, iar sinefrina este un stimulent. Pagina produsului o spune explicit.</p>`;

const SOURCES = sources([
  src('Bakhiya N și colab. Phytochemical compounds in sport nutrition: Synephrine and hydroxycitric acid (HCA) as examples for evaluation of possible health risks. Mol Nutr Food Res. 2017;61(6).', '28271601', '10.1002/mnfr.201601020'),
  src('Bakhyia N și colab. [Risk assessment of synephrine in dietary supplements]. Bundesgesundheitsblatt Gesundheitsforschung Gesundheitsschutz. 2017;60(3):323-331.', '28058460', '10.1007/s00103-016-2506-5'),
  src('Stohs SJ și colab. A review of the human clinical studies involving Citrus aurantium (bitter orange) extract and its primary protoalkaloid p-synephrine. Int J Med Sci. 2012;9(7):527-38.', '22991491', '10.7150/ijms.4446'),
  src('Haller CA și colab. Hemodynamic effects of ephedra-free weight-loss supplements in humans. Am J Med. 2005;118(9):998-1003.', '16164886', '10.1016/j.amjmed.2005.02.034'),
  src('Shara M și colab. Cardiovascular Safety of Oral p-Synephrine (Bitter Orange) in Healthy Subjects: A Randomized Placebo-Controlled Cross-over Clinical Trial. Phytother Res. 2016;30(5):842-7.', '26948284', '10.1002/ptr.5590'),
  'EFSA Panel on Dietetic Products, Nutrition and Allergies. Scientific Opinion on the safety of caffeine. EFSA Journal. 2015;13(5):4102. <a href="https://doi.org/10.2903/j.efsa.2015.4102" rel="noopener">doi:10.2903/j.efsa.2015.4102</a>',
]);

const RELATED = related([
  { handle: 'extractul-ceai-verde-suplimente-este-egcg', title: 'Extract ceai verde în suplimente: ce este EGCG', img: 'https://primesupplements.ro/cdn/shop/articles/blog-extractul-ceai-verde-suplimente-este-egcg-din-sedinta-foto-sala-thermo-core-1.jpg?v=1795928693', summary: 'Ce înseamnă EGCG, ce scrie pe eticheta Thermo Core și limitele de siguranță din UE.' },
  { handle: 'pre-workout-ce-contine-cum-alegi', title: 'Pre-workout: ce conține și cum alegi unul bun', img: 'https://primesupplements.ro/cdn/shop/articles/sedinta-foto-produse-nitrox-3d-nitrox-no-stim-glycerol-shaker.jpg?v=1796648270', summary: 'Cafeină, citrulină, beta-alanină, creatină: ce conține un pre-workout și cum citești eticheta.' },
]);

const META = {
  handle: 'sinefrina-ce-este-doza-cine-nu-o-ia',
  title: 'Sinefrina: ce este, ce doză scrie pe etichetă și cine nu o ia',
  seoTitle: 'Sinefrina: ce este, doza de pe etichetă, cine nu o ia',
  seoDesc: 'Sinefrina din portocalul amar: câte mg scriu pe etichetă, de ce contează combinația cu cafeina, ce spun BfR și EFSA și cine nu ar trebui să o ia.',
  summary: 'Sinefrina este un alcaloid din portocalul amar (Citrus aurantium) folosit în unele pre-workout-uri și capsule. Doza este cea de pe etichetă, nu se combină cu alte stimulente, iar BfR consideră sigur din suplimente până la 6,7 mg pe zi.',
  keyword: 'sinefrina',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:ingredient:sinefrina-ce-este'],
  imageAlt: 'Capsule Thermo Core pe o bancă de sală, lângă o sticlă de apă și un prosop',
  intrebariRadar: ['sinefrina ce este', 'sinefrina pareri', 'sinefrina doza', 'Cine nu are voie să ia sinefrină?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['slăbi', 'grăsim', 'metabolism', 'termogen', 'arzător', 'arzator', 'fat burning', 'cel mai bun', ' lei', 'greutate', 'energie', 'performanț'],
  ['slăbi', 'grăsim', 'metabolism', 'arzător', 'garantat']);
