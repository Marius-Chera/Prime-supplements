// Rescrierea articolului magneziu-seara-somn-il-iei-doza (28.11.2026), pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 2.011 afișări, poziția 7,7, 16 clicuri. Căutări: „cand se ia magneziu seara sau dimineata” (28, poz. 34),
// „magneziu pentru somn” (19, 53), „magneziu seara” (18, 26), „cand se ia magneziu dimineata sau seara” (13, 40), „magneziu bisglicinat seara” (9, 9).
// Concluzie: articolul nu răspundea direct la „seara sau dimineața” → H2 nou, răspuns în primul paragraf, titlu pe căutare. Fără promisiuni despre somn.
// Fapte de produs: textul vechi (eticheta Magneziu bisglicinat Prime Health). Studii verificate cu esummary + efetch pe 28.11.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1749666723' };

const META = {
  handle: 'magneziu-seara-somn-il-iei-doza',
  id: 'gid://shopify/Article/1025275134327',
  title: 'Magneziu seara sau dimineața: când se ia și ce doză',
  seoTitle: 'Magneziu seara sau dimineața? Când se ia și ce doză',
  seoDesc: 'Magneziu seara sau dimineața? Când se ia magneziul, cu sau fără mâncare, ce doză urmezi de pe etichetă și ce spune UE despre magneziu și somn.',
  summary: 'Magneziul se poate lua și seara, și dimineața: eticheta nu fixează o oră, iar ce contează este doza zilnică luată constant. Mulți îl iau seara, cu cina, pentru că e ușor de ținut minte; cine are stomacul sensibil îl ia cu mâncare. În UE nu există o mențiune de sănătate pentru magneziu și somn.',
  keyword: 'magneziu seara',
  imageAlt: 'Flacon Magneziu Bisglicinat Prime Health pe noptieră, lângă un pahar cu apă, o carte și capsule într-un bol mic',
};

const SHORT = [
  'Magneziul se poate lua seara sau dimineața: eticheta nu fixează o oră, iar constanța contează mai mult decât momentul.',
  'Seara, cu cina, e varianta cea mai ușor de ținut minte; dimineața merge dacă atunci iei și celelalte suplimente.',
  'Doza de pe eticheta Magneziu bisglicinat Prime Health: 3 capsule pe zi, cu sau fără mâncare.',
  'În UE nu există o mențiune de sănătate pentru magneziu și somn, deci nu promitem că adormi mai repede.',
];

const BODY = `<p><strong>Magneziul se poate lua și seara, și dimineața: eticheta nu fixează o oră, iar ce contează este să iei doza zilnică în fiecare zi.</strong> Mulți îl iau seara, cu cina sau cu 1–2 ore înainte de culcare, pentru că e momentul cel mai ușor de ținut minte. Dacă ai stomacul sensibil, ia-l cu mâncare. Despre somn, legislația UE nu permite o promisiune, așa că îl tratăm ca pe o parte a rutinei, nu ca pe un „somnifer”.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#seara-sau-dimineata">Magneziu seara sau dimineața: ce alegi</a></li>
  <li><a href="#cand-il-iei">Când se ia magneziul seara</a></li>
  <li><a href="#ce-spune-uniunea-europeana">Magneziu și somn: ce spune UE și ce arată studiile</a></li>
  <li><a href="#ce-doza">Ce doză alegi</a></li>
  <li><a href="#cum-folosesti">Cum folosești Magneziu bisglicinat</a></li>
  <li><a href="#rutina-de-seara">Rutina de seară: ce contează pentru somn</a></li>
  <li><a href="#cui-nu-se-potriveste">Cui nu i se potrivește</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="seara-sau-dimineata">Magneziu seara sau dimineața: ce alegi</h2>
<p>Magneziul seara sau dimineața dă aceeași doză zilnică; diferă doar cât de ușor îți este să-l iei constant. Eticheta Magneziu bisglicinat Prime Health spune 3 capsule pe zi, cu sau fără alimente, fără o oră anume.</p>
${table(['Momentul', 'Când are sens', 'La ce fii atent'], [
  ['Dimineața, la micul dejun', 'iei atunci și alte suplimente, de exemplu vitamina D3 cu K2', 'nu pe stomacul gol, dacă ești sensibil'],
  ['Împărțit: 1 capsulă dimineața, 2 seara', 'tolerezi mai bine dozele mai mici', 'totalul zilei rămâne 3 capsule'],
  ['Seara, cu cina', 'e cel mai ușor de ținut minte; stomacul e protejat de mâncare', 'varianta recomandată pentru stomac sensibil'],
  ['Cu 1–2 ore înainte de culcare', 'se leagă de rutina de seară', 'să nu bei prea multă apă chiar înainte de somn'],
])}
<p>Dacă iei și vitamina D3 cu K2, le poți lua la aceeași masă: am explicat separat <a href="/blogs/news/cand-se-ia-vitamina-d3-k2">când se ia vitamina D3 cu K2</a>, unde masa cu grăsimi contează mai mult decât ora.</p>

<h2 id="cand-il-iei">Când se ia magneziul seara</h2>
<p>Seara, magneziul se ia de obicei cu cina sau cu 1–2 ore înainte de culcare, cu un pahar de apă. De ce îl iau atât de mulți seara? Pentru că cina e cea mai regulată masă a zilei, iar flaconul stă lângă celelalte lucruri de seară. Alegerea orei este una practică, nu o regulă științifică.</p>
<p>După un antrenament de seară, îl poți lua cu masa de după sală. Verifică doar ce ai luat deja în ziua respectivă, ca să nu dublezi doza din greșeală.</p>

<h2 id="ce-spune-uniunea-europeana">Magneziu și somn: ce spune UE și ce arată studiile</h2>
<p>Pentru magneziu, UE a autorizat mai multe mențiuni de sănătate, dar niciuna despre somn. Mențiunile permise sunt, printre altele: magneziul contribuie la reducerea oboselii și a extenuării, la funcționarea normală a sistemului nervos, la funcționarea normală a mușchilor și la funcții psihologice normale (${REG}). Ele se pot folosi doar dacă doza zilnică aduce cel puțin 15% din valoarea de referință, adică 56,25 mg de magneziu.</p>
<p>Cercetarea despre somn este slabă. O meta-analiză din 2021 a găsit doar 3 studii controlate, pe 151 de vârstnici cu insomnie, toate cu risc moderat sau mare de erori; autorii concluzionează că dovezile nu sunt suficiente pentru recomandări ferme (${pubmed('33865376', 'Mah și Pitre, 2021')}). O recenzie sistematică din 2023, pe 9 studii și 7.582 de persoane, a găsit o asociere în studiile observaționale, dar rezultate contradictorii în studiile controlate (${pubmed('35184264', 'Arab și colab., 2023')}).</p>
<p>Concluzia cinstită: magneziul seara e o alegere practică de rutină. Dacă dormi prost de mai multe săptămâni, un supliment nu e soluția; vorbește cu medicul.</p>

<h2 id="ce-doza">Ce doză alegi</h2>
<p>Doza o urmezi de pe ambalaj, nu o stabilești după părerea cuiva de pe internet. Eticheta indică 3 capsule pe zi, iar flaconul conține 80 de capsule, adică aproximativ 26 de zile la această doză.</p>
<p>Pentru context, valoarea nutrițională de referință (VNR) pentru adulți este de 375 mg de magneziu pe zi. Eticheta declară, pentru magneziul bisglicinat, 21,52% din VNR per capsulă, adică aproximativ 64,5% la cele 3 capsule. Nu depăși 3 capsule pe zi. Dacă mai iei și alte suplimente cu magneziu, inclusiv multivitamine sau băuturi cu electroliți, întreabă medicul înainte să le combini.</p>
<p>Un efect frecvent la doze mari de săruri de magneziu este tranzitul accelerat. Dacă observi disconfort digestiv, nu crește doza: ia-o cu mâncare sau împarte capsulele între dimineață și seară.</p>

${productBox(P, 'Magneziu bisglicinat (300 mg) și magneziu malat (100 mg) în capsule, din gama Prime Health; flacon cu 80 de capsule, 3 capsule pe zi.', 'Vezi produsul')}

<h2 id="cum-folosesti">Cum folosești Magneziu bisglicinat</h2>
<p>Magneziul bisglicinat al Prime Health combină două forme: magneziu bisglicinat (300 mg) și magneziu malat (100 mg), conform listei de ingrediente (cantități de sare de magneziu, nu de magneziu elementar), plus 5 mg de extract din părți aeriene de bambus (<em>Bambusa vulgaris</em>), cu 70% siliciu. Agentul de încărcare este făina de orez.</p>
<p>Bisglicinatul este o formă în care magneziul e legat de glicină. Într-un studiu mic, pe 12 pacienți cu rezecție intestinală, absorbția a fost asemănătoare cu a oxidului de magneziu la nivelul întregului grup, dar mai bună la cei 4 pacienți care absorbeau cel mai slab oxidul, iar forma chelată a fost mai bine tolerată (${pubmed('7815675', 'Schuette și colab., 1994')}).</p>
<ul>
  <li>O doză pe zi (3 capsule), la aceeași oră sau împărțită, conform ambalajului.</li>
  <li>Cu un pahar cu apă, cu sau fără mâncare.</li>
  <li>Constant, zi de zi, fără să iei doza de două ori dacă ai uitat o zi.</li>
  <li>Separat de medicamente, dacă medicul ți-a indicat intervale între ele.</li>
</ul>
<p>Produsul are nota 4,71 din 5, din 7 recenzii. Livrarea este gratuită la comenzile peste 300 de lei. Pentru prima lună de folosire, citește <a href="/blogs/news/magneziu-bisglicinat-rezultate-30-de-zile">magneziu bisglicinat: primele 30 de zile</a>, iar despre necesarul la sală, <a href="/blogs/news/magneziu-sportivi-cat-iei-eticheta">magneziul la sportivi</a>.</p>

<h2 id="rutina-de-seara">Rutina de seară: ce contează pentru somn</h2>
<p>Dacă vrei să dormi mai bine, contează în primul rând obiceiurile de seară; un supliment nu le înlocuiește. Iată ce propunem sportivilor cu care lucrăm:</p>
<ul>
  <li>Cofeina: o eviți în ultimele ore ale zilei, inclusiv pre-workout-ul la antrenamentele de seară.</li>
  <li>Ora de culcare constantă, inclusiv în weekend.</li>
  <li>Ecranele oprite cu 30–60 de minute înainte, camera răcoroasă și întunecată.</li>
  <li>Antrenamentul intens, terminat cu 2–3 ore înainte de somn, dacă observi că te activează.</li>
  <li>Cina cu proteine și carbohidrați, fără exces de grăsimi.</li>
</ul>

<h2 id="cui-nu-se-potriveste">Cui nu i se potrivește</h2>
<p>Persoanele cu afecțiuni ale rinichilor trebuie să ceară sfatul medicului înainte, pentru că rinichii elimină excesul de magneziu. La fel, dacă iei antibiotice, medicamente pentru oase sau pentru tensiune, întreabă medicul sau farmacistul despre intervalele dintre doze. Dacă bănuiești un deficit, citește <a href="/blogs/news/semne-deficit-magneziu-sa-urmaresti">semnele de deficit de magneziu</a> și fă analizele recomandate de medic.</p>

${productBox(P, 'Flacon cu 80 de capsule, formulă cu două forme de magneziu din gama Prime Health. 3 capsule pe zi, seara sau dimineața.', 'Comandă Magneziu bisglicinat')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Când se ia magneziul, seara sau dimineața?</h3>
<p>Oricând îți e mai ușor să-l iei constant: eticheta nu fixează o oră. Mulți îl iau seara, cu cina; dacă iei celelalte suplimente dimineața, îl poți lua și atunci.</p>
<h3>Se poate lua magneziul seara, înainte de culcare?</h3>
<p>Da, cu 1–2 ore înainte de culcare sau la cină, cu un pahar de apă. Capsulele Prime Health se pot lua cu sau fără alimente, în doza de pe ambalaj.</p>
<h3>Cât magneziu iei pe zi?</h3>
<p>Doza de pe etichetă: 3 capsule pe zi, cu 21,52% din valoarea nutrițională de referință per capsulă pentru magneziul bisglicinat. Dacă mai iei și alte suplimente cu magneziu, întreabă medicul.</p>
<h3>Magneziul ajută la somn?</h3>
<p>Nu există o mențiune de sănătate autorizată în UE pentru magneziu și somn, iar recenziile științifice spun că dovezile sunt slabe. Îl poți lua seara, ca parte dintr-o rutină stabilă, dar obiceiurile de seară contează în primul rând.</p>
<h3>Magneziul bisglicinat se ia pe stomacul gol?</h3>
<p>Poate fi luat cu sau fără alimente. Dacă ai stomac sensibil, ia-l cu cina și cu un pahar de apă.</p>
<h3>Pot împărți capsulele între dimineață și seară?</h3>
<p>Da, de exemplu o capsulă dimineața și două seara, cât timp totalul zilei rămâne 3 capsule.</p>

<p>Mai multe produse găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și Minerale</a>.</p>`;

const SOURCES = [
  { cite: 'Mah J, Pitre T. Oral magnesium supplementation for insomnia in older adults: a Systematic Review & Meta-Analysis. BMC Complement Med Ther. 2021;21(1):125.', pmid: '33865376', doi: '10.1186/s12906-021-03297-z' },
  { cite: 'Arab A, Rafie N, Amani R și colab. The Role of Magnesium in Sleep Health: a Systematic Review of Available Literature. Biol Trace Elem Res. 2023;201(1):121-128.', pmid: '35184264', doi: '10.1007/s12011-022-03162-1' },
  { cite: 'Schuette SA, Lashner BA, Janghorbani M. Bioavailability of magnesium diglycinate vs magnesium oxide in patients with ileal resection. JPEN J Parenter Enteral Nutr. 1994;18(5):430-5.', pmid: '7815675', doi: '10.1177/0148607194018005430' },
  REG_SRC,
];

const RELATED = [
  { handle: 'magneziu-bisglicinat-cum-iti-dai-seama-daca', title: 'Magneziu bisglicinat: cui i se potrivește', img: A + 'blog-cum-iti-dai-seama-daca-magneziul-bisglicinat-este-bun-pentru-tine-1773403893180_d8fa5520-dd4e-4ae6-8995-bfb62c2ad031.png?v=1773404469', summary: 'Cum îți dai seama dacă forma bisglicinat e potrivită pentru tine.' },
  { handle: 'zinc-magneziu-seara-combinatia-zma-explicata', title: 'Zinc și magneziu seara: combinația ZMA explicată', img: A + 'blog-zinc-magneziu-seara-combinatia-zma-explicata.jpg?v=1795237476', summary: 'Ce conține ZMA, când se ia și ce spune UE despre zinc și magneziu.' },
  { handle: 'cand-se-ia-vitamina-d3-k2', title: 'Când se ia vitamina D3 cu K2: dimineața sau seara, la ce masă', img: A + 'blog-cand-se-ia-vitamina-d3-k2.jpg?v=1794568401', summary: 'La o masă cu grăsimi, o capsulă la 2 zile: ce contează mai mult decât ora.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['somnifer', 'adormi', 'relax', 'stres', 'anxiet', 'crampe']);
