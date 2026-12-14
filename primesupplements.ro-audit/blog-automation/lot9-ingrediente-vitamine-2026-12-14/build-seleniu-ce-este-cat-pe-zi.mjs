// Lotul 9 (14.12.2026), nr. 12: seleniu-ce-este-cat-pe-zi.
// Anti-dublare (14.12.2026): handle-ul nu e în publicate.txt / programate.txt; niciun articol cu „seleniu” în handle.
// Fapte de produs (curl https://primesupplements.ro/products/daily-vitamin-formula.js, 14.12.2026): seleniu 30 µg (54,5% VNR) pe plic,
//   din L-selenometionină (tableta 3); un plic pe zi, la masă, de preferință dimineața; nu se recomandă copiilor și în sarcină/alăptare.
// VNR seleniu = 55 µg (Reg. 1169/2011 anexa XIII, RO, citit azi).
// Mențiuni (Reg. 432/2012, RO, citit azi, cuvânt cu cuvânt): „Seleniul contribuie la funcționarea normală a sistemului imunitar”,
//   „Seleniul contribuie la funcționarea normală a glandei tiroide”, „Seleniul contribuie la protejarea celulelor împotriva stresului
//   oxidativ”, „Seleniul contribuie la menținerea sănătății părului”, „Seleniul contribuie la menținerea sănătății unghiilor”,
//   „Seleniul contribuie la spermatogeneza normală”. Condiția (≥15% VNR) e îndeplinită: 54,5%.
// Studii / avize verificate azi, 14.12.2026 (esummary + efetch):
//   42087966 EFSA 2014, DRV seleniu: aport adecvat (AI) 70 µg/zi la adulți; 85 µg/zi în alăptare; AI-ul femeilor se aplică și în sarcină;
//     15 µg (1–3 ani) până la 70 µg (15–17 ani) la copii.
//   36698500 EFSA 2023, UL seleniu: 255 µg/zi la adulți (inclusiv sarcină și alăptare); LOAEL 330 µg/zi din studiul SELECT; criteriul
//     critic = alopecia; adulții depășesc rar UL, cu excepția consumatorilor regulați de suplimente cu doze mari sau de nuci braziliene.
//   18258628 Thomson 2008: 59 de adulți din Noua Zeelandă, 12 săptămâni; 2 nuci braziliene/zi au adus în medie 53 µg Se (20–84 µg);
//     seleniul din plasmă +64,2% (nuci) vs +61,0% (100 µg selenometionină) vs +7,6% (placebo).
//   22381456 Rayman 2012: legătură în formă de U cu statusul; suplimentarea ajută doar dacă aportul e insuficient; cei cu status
//     adecvat-ridicat nu ar trebui să ia suplimente cu seleniu (pot crește riscul de diabet de tip 2). Nu preluăm textul despre boli.
//   2484510 Clausen 1988: 200 µg Se/zi ca selenit, selenat, L-selenometionină sau drojdie, 3 luni; forma organică (L-selenometionina)
//     a fost considerată mai biodisponibilă decât selenitul și selenatul.
// Linkuri verificate azi (200): /products/daily-vitamin-formula, /collections/vitamine-si-minerale,
//   /blogs/news/multivitamine-plicuri-alegi-formula-zilnica, /blogs/news/multivitamine-efecte-secundare.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DVF = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };

const SHORT = shortBox([
  'Seleniul este un mineral de care ai nevoie în cantități foarte mici, măsurate în micrograme (µg).',
  'EFSA a stabilit pentru adulți un aport adecvat de 70 µg pe zi și o limită superioară de 255 µg pe zi.',
  'Nucile braziliene au foarte mult seleniu, dar cantitatea variază mult de la o nucă la alta; câteva pe zi pot urca aportul repede.',
  'Un plic Daily Vitamin Formula are 30 µg de seleniu din L-selenometionină (54,5% din VNR).',
]);

const BODY = `<p><strong>Seleniul este un mineral esențial, de care corpul are nevoie în cantități de ordinul microgramelor. Pentru adulți, EFSA a stabilit un aport adecvat de 70 µg pe zi și o limită superioară de 255 µg pe zi. Îl iei din pește, ouă, carne, cereale și nuci braziliene; suplimentul are sens doar dacă aportul tău e mic.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplul de produs este Daily Vitamin Formula, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Cifrele au fost verificate pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este seleniul și ce face?</a></li>
  <li><a href="#cat-pe-zi">Cât seleniu pe zi îți trebuie?</a></li>
  <li><a href="#alimente">Din ce alimente iei seleniu</a></li>
  <li><a href="#prea-mult">Când e prea mult seleniu</a></li>
  <li><a href="#forma">Ce formă de seleniu e în suplimente</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este seleniul și ce face?</h2>
<p>Seleniul este un oligoelement: un mineral esențial de care ai nevoie zilnic, dar în cantități foarte mici. Corpul îl încorporează în selenoproteine, proteine care participă, printre altele, la producția hormonului tiroidian activ și la apărarea celulelor.</p>
<p>Mențiunile autorizate în UE pentru seleniu, cuvânt cu cuvânt din ${REG}:</p>
<ul>
  <li>„Seleniul contribuie la funcționarea normală a sistemului imunitar.”</li>
  <li>„Seleniul contribuie la funcționarea normală a glandei tiroide.”</li>
  <li>„Seleniul contribuie la protejarea celulelor împotriva stresului oxidativ.”</li>
  <li>„Seleniul contribuie la menținerea sănătății părului” și „la menținerea sănătății unghiilor”.</li>
  <li>„Seleniul contribuie la spermatogeneza normală.”</li>
</ul>
<p>Mențiunile descriu rolul seleniului când aportul e normal. Nu înseamnă că mai mult seleniu aduce mai mult din fiecare efect.</p>

<h2 id="cat-pe-zi">Cât seleniu pe zi îți trebuie?</h2>
<p>Un adult are nevoie de aproximativ 70 µg de seleniu pe zi, valoarea aportului adecvat stabilită de EFSA, iar o femeie care alăptează de 85 µg. Pe etichetele din UE, procentul se calculează la o valoare de referință de 55 µg, conform ${REG1169}.</p>
${table(['Grup', 'Aport adecvat EFSA (pe zi)', 'Limita superioară EFSA (pe zi)'], [
  ['Adulți', `70 µg (${pubmed('42087966', 'EFSA, 2014')})`, `255 µg (${pubmed('36698500', 'EFSA, 2023')})`],
  ['Sarcină', '70 µg, ca la femeile adulte', '255 µg'],
  ['Alăptare', '85 µg', '255 µg'],
  ['Copii 1–3 ani', '15 µg', 'separată, mai mică; suplimente doar cu medicul'],
  ['Adolescenți 15–17 ani', '70 µg', 'separată; suplimente doar cu medicul'],
])}
<p>EFSA a stabilit în 2014 aportul adecvat de 70 µg pe zi pentru adulți, pornind de la nivelul la care o proteină din sânge, selenoproteina P, nu mai crește; recenzia studiilor nu a găsit beneficii în plus peste acest nivel (${pubmed('42087966', 'EFSA, 2014')}).</p>

${productBox(DVF, 'Un plic pe zi, la masă, de preferință dimineața: 30 µg de seleniu din L-selenometionină (54,5% VNR), alături de 11 alte vitamine și 7 minerale. Nu se recomandă copiilor și în sarcină sau alăptare.', 'Vezi Daily Vitamin Formula')}

<h2 id="alimente">Din ce alimente iei seleniu?</h2>
<p>Seleniul vine mai ales din pește și fructe de mare, ouă, carne, organe, cereale și nuci braziliene. Cantitatea din plante depinde mult de solul pe care au crescut, de aceea aportul diferă între țări și chiar între loturile aceluiași aliment.</p>
<p>Nucile braziliene sunt cazul extrem. Într-un studiu pe 59 de adulți, 2 nuci pe zi, timp de 12 săptămâni, au adus în medie 53 µg de seleniu, cu variații între 20 și 84 µg, și au crescut seleniul din sânge la fel de mult ca 100 µg de selenometionină (${pubmed('18258628', 'Thomson și colab., 2008')}). Concluzia practică: câteva nuci pe zi ajung, iar un pumn zilnic, pe lângă un supliment, te poate apropia de limită.</p>
<p>La sportivi nu există o recomandare separată de seleniu. Cine mănâncă variat, cu pește, ouă și cereale, are de obicei un aport apropiat de necesar; o dietă foarte restrictivă schimbă socoteala.</p>

<h2 id="prea-mult">Când e prea mult seleniu?</h2>
<p>Prea mult seleniu înseamnă un aport care depășește constant 255 µg pe zi, limita superioară stabilită de EFSA în 2023 pentru adulți, inclusiv în sarcină și alăptare. Primul semn urmărit de EFSA a fost căderea părului, observată la 330 µg pe zi într-un studiu mare (${pubmed('36698500', 'EFSA, 2023')}).</p>
<p>Același aviz spune că adulții depășesc rar limita din mâncare; excepțiile sunt cei care iau regulat suplimente cu doze mari de seleniu și cei care mănâncă des nuci braziliene. La copii, suplimentele cu seleniu se folosesc cu prudență, după nevoia fiecăruia.</p>
<p>O recenzie despre seleniu descrie o relație în formă de U: suplimentarea ajută doar dacă aportul e insuficient, iar cei cu un status deja adecvat sau ridicat nu ar trebui să ia suplimente cu seleniu, pentru că riscul de diabet de tip 2 ar putea crește (${pubmed('22381456', 'Rayman, 2012')}). De aceea nu adunăm mai multe produse cu seleniu „ca să fie”.</p>

<h2 id="forma">Ce formă de seleniu e în suplimente?</h2>
<p>În suplimente seleniul apare ca selenit sau selenat de sodiu (forme anorganice) sau ca L-selenometionină și drojdie cu seleniu (forme organice). Pe etichetă cauți forma și, mai ales, câte micrograme de seleniu aduce doza zilnică.</p>
<p>Într-un studiu din 1988 pe adulți sănătoși, 200 µg de seleniu pe zi, timp de trei luni, sub patru forme, au arătat că L-selenometionina a ridicat seleniul din sânge constant, iar autorii au considerat-o mai biodisponibilă decât selenitul și selenatul (${pubmed('2484510', 'Clausen și Nielsen, 1988')}). E un studiu vechi și mic; limitele lui țin de metodele de atunci.</p>
<p>Daily Vitamin Formula are 30 µg de seleniu din L-selenometionină pe plic, adică 54,5% din valoarea de referință. Cu o dietă obișnuită, plicul nu te apropie de 255 µg; dacă mai iei un supliment separat cu seleniu, adună cifrele. Cum citești restul etichetei: <a href="/blogs/news/multivitamine-plicuri-alegi-formula-zilnica">multivitamine în plicuri</a>. Alte produse găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

${productBox(DVF, 'Daily Vitamin Formula de la Prime Supplements: 30 de plicuri, fiecare cu 5 tablete și o capsulă; seleniu, zinc, iod, fier, calciu și vitamine într-o singură porție pe zi.', 'Comandă Daily Vitamin Formula')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Cât seleniu pe zi are nevoie un adult?</h3>
<p>Aproximativ 70 µg pe zi, aportul adecvat stabilit de EFSA pentru adulți. În alăptare, 85 µg. Limita superioară pentru adulți este 255 µg pe zi.</p>
<h3>Câte nuci braziliene pe zi pentru seleniu?</h3>
<p>Puține. În testul descris mai sus, 2 nuci pe zi au adus în medie 53 µg de seleniu, dar cantitatea a variat între 20 și 84 µg. Dacă iei și un supliment cu seleniu, nu le combina fără socoteală.</p>
<h3>Ce face seleniul în corp?</h3>
<p>Seleniul contribuie la funcționarea normală a sistemului imunitar și a glandei tiroide și la protejarea celulelor împotriva stresului oxidativ. Sunt mențiuni autorizate în UE, valabile la un aport normal.</p>
<h3>Pot lua seleniu dacă am o problemă cu tiroida?</h3>
<p>Întreabă întâi medicul endocrinolog. Afecțiunile tiroidei și tratamentele lor cer o decizie medicală, nu un supliment ales singur.</p>`;

const SOURCES = sources([
  src('EFSA Panel on Dietetic Products, Nutrition and Allergies (NDA). Scientific Opinion on Dietary Reference Values for selenium. EFSA J. 2014;12(10):3846.', '42087966', '10.2903/j.efsa.2014.3846'),
  src('EFSA Panel on Nutrition, Novel Foods and Food Allergens (NDA). Scientific opinion on the tolerable upper intake level for selenium. EFSA J. 2023;21(1):e07704.', '36698500', '10.2903/j.efsa.2023.7704'),
  src('Thomson CD și colab. Brazil nuts: an effective way to improve selenium status. Am J Clin Nutr. 2008;87(2):379-84.', '18258628', '10.1093/ajcn/87.2.379'),
  src('Rayman MP. Selenium and human health. Lancet. 2012;379(9822):1256-68.', '22381456', '10.1016/S0140-6736(11)61452-9'),
  src('Clausen J, Nielsen SA. Comparison of whole blood selenium values and erythrocyte glutathione peroxidase activities of normal individuals on supplementation with selenate, selenite, L-selenomethionine, and high selenium yeast. Biol Trace Elem Res. 1988;15:125-38.', '2484510', '10.1007/BF02990131'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'multivitamine-plicuri-alegi-formula-zilnica', title: 'Multivitamine în plicuri: cum alegi formula zilnică', img: 'https://primesupplements.ro/cdn/shop/articles/blog-multivitamine-plicuri-alegi-formula-zilnica-din-sedinta-foto-produse-prime-health-instant-oats-gantera-2.jpg?v=1793885801', summary: 'Ce verifici pe etichetă și cum citești %VNR la o multivitamină.' },
  { handle: 'multivitamine-efecte-secundare', title: 'Multivitamine: efecte secundare normale și semne de alarmă', img: 'https://primesupplements.ro/cdn/shop/articles/blog-magneziu-glicinat-daily-vitamin-formula-natural-vs-1779433359051.png?v=1796935039', summary: 'Reacții normale și semne de alarmă la multivitamine, plus ce aduc plicurile zilnice.' },
]);

const META = {
  handle: 'seleniu-ce-este-cat-pe-zi',
  title: 'Seleniu: ce este, din ce alimente îl iei și cât pe zi',
  seoTitle: 'Seleniu: ce este, din ce alimente îl iei și cât pe zi',
  seoDesc: 'Seleniu: ce este, ce mențiuni are în UE, cât pe zi (70 µg aport adecvat, maximum 255 µg), câte nuci braziliene ajung și ce formă e în suplimente.',
  summary: 'Seleniul este un mineral esențial de care ai nevoie în micrograme. EFSA recomandă adulților un aport adecvat de 70 µg pe zi și o limită superioară de 255 µg; nucile braziliene au mult seleniu, iar suplimentul are sens doar dacă aportul tău e mic.',
  keyword: 'seleniu',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ce-este:seleniu-cat-pe-zi'],
  imageAlt: 'Nuci braziliene, ouă și plicuri Daily Vitamin Formula pe o masă de bucătărie',
  intrebariRadar: ['Cât seleniu pe zi?', 'Seleniu ce este'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'previne', 'cancer'], ['garantat', 'cel mai bun']);
