// Lotul 7 (10.12.2026), nr. 14 din BRIEF.md: articol NOU „suplimente pentru somn la sportivi”. TEMĂ SENSIBILĂ.
// Întrebare obligatorie (Radar AI): „Ce suplimente recomanzi sportivilor pentru somn?”.
// Handle verificat azi în Admin API: nu există (articles query gol; URL public 404).
// Unghi (anti-dublare, citit azi integral): magneziu-seara-somn-il-iei-doza (ora la care iei magneziul, doza, o listă scurtă „rutina de seară”).
//   Aici: ce mențiuni există în lege, CAFEINA din pre-workout (mg pe porție de pe etichetele noastre + la ce oră), antrenamentul de seară,
//   igiena somnului la sportivi. Magneziul și ashwagandha: doar ce spune eticheta, cu link spre articolele lor.
// Regulă aplicată: nimic despre „somn mai bun”, insomnie, relaxare, adormit mai repede ca efect al vreunui produs. Magneziul: doar mențiunile
//   oficiale. Ashwagandha: plantă fără mențiuni; studiul e pomenit doar ca „s-a studiat…, rezultatele nu au dus la o mențiune autorizată în UE”.
// LEGISLAȚIE citită azi pe EUR-Lex, text consolidat RO 17.05.2021 (CELEX 02012R0432-20210517), cuvânt cu cuvânt:
//   „Magneziul contribuie la reducerea oboselii și extenuării” · „Magneziul contribuie la funcționarea normală a sistemului nervos”
//   „Melatonina contribuie la reducerea timpului necesar pentru a adormi” (produse cu 1 mg de melatonină pe porție; efectul la 1 mg înainte de culcare).
//   În textul RO nu apar deloc: cafeină/cofeină, sinefrină, ashwagandha/Withania (0 apariții).
//   Melatonina e pomenită o singură dată, ca fapt de lege; Prime Supplements NU are produs cu melatonină (de scos dacă sesiunea principală preferă).
// Fapte de produs (Admin API, doar citire, 10.12.2026, toate ACTIVE, toate cu stoc):
//   combat-pro: 300 mg cafeină anhidră + 30 mg sinefrină / porție de 22 g; 1 porție/zi, cu 30 min înainte de antrenament.
//   nitrox (Nitrox 3D): 200 mg cafeină / porție de 20 g; cu 20–30 min înainte; prima dată jumătate de porție.
//   energy-pump: 100 mg cafeină / fiolă de 25 ml; cel mult 2 fiole/zi; cu cel puțin 30 min înainte.
//   combat-pro-2-0-660g-30-serv: cafeina nu apare în lista de ingrediente; 45 mg sinefrină / porție de 22 g („nu este un produs fără stimulente”).
//   nitrox-no-stim (stoc 80): nici cafeină, nici sinefrină în lista de ingrediente; porție 22 g în 300–400 ml apă; 30 de porții; nu sub 18 ani,
//     sarcină, alăptare; conține citicolină (nu pentru copii).
//   magneziu-bisglicinat-80-caps (stoc 721): 300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat / capsulă; 3 capsule/zi (≈64,5% VNR);
//     cu sau fără alimente; ~26 de zile. Pagina folosește mențiunile sistem muscular / sistem nervos / sănătate psihică.
//   ashwagandha-ksm-66 (stoc 406): 500 mg extract KSM-66® din rădăcină, 5% withanolide / capsulă; cu sau fără alimente; „doza zilnică de pe etichetă”
//     (pagina nu dă un număr de capsule → articolul nu dă); medic în sarcină, alăptare, afecțiuni, tratament.
//   Reperul de 400 mg cafeină/zi (EFSA) e preluat de pe pagina produsului Energy Pump Shot, nu dintr-o sursă citită azi.
// Studii verificate azi (esummary + rezumat): 24235903 (Drake 2013), 36870101 (Gardiner 2023), 30374942 (Stutz 2019), 33144349 (Walsh 2021),
//   34559859 (Cheah 2021). Din SURSE-PUBMED.md: 33865376 (Mah și Pitre 2021).
// Linkuri verificate azi cu curl (200): toate produsele, /collections/suplimente-pre-workout, cele 4 articole legate.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const NS = { handle: 'nitrox-no-stim', title: 'Pre-workout fără stimulente Nitrox No-Stim, 660 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH325.jpg?v=1794829000' };
const MG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Suplimente pentru somn la sportivi: niciun produs Prime Supplements nu are o mențiune de sănătate autorizată în UE despre somn. Nu vindem un supliment „de somn”.',
  'Primul lucru de verificat este cafeina: un pre-workout de-al nostru are între 100 și 300 mg pe porție, după produs.',
  'La antrenamentele de după-amiază și de seară, alegi un pre-workout fără cafeină și fără sinefrină.',
  'Magneziul are mențiuni despre oboseală și sistemul nervos, nu despre somn; ashwagandha este o plantă fără mențiuni autorizate.',
]);

const BODY = `<p><strong>Sportivilor nu le recomandăm un supliment „pentru somn”: niciun produs de-al nostru nu are o mențiune de sănătate autorizată în UE despre somn. Contează mai mult ora la care iei cafeina din pre-workout, o oră de culcare constantă și antrenamentul intens terminat cu peste o oră înainte de culcare. Magneziul și ashwagandha se aleg după etichetă.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente pentru somn la sportivi: răspunsul scurt</a></li>
  <li><a href="#cafeina">Cafeina din pre-workout: câtă este pe porție</a></li>
  <li><a href="#ora">La ce oră iei pre-workout-ul cu cafeină</a></li>
  <li><a href="#antrenament-seara">Antrenamentul de seară</a></li>
  <li><a href="#igiena-somnului">Igiena somnului la sportivi</a></li>
  <li><a href="#magneziu-ashwagandha">Magneziu și ashwagandha: ce spune eticheta</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente pentru somn la sportivi: răspunsul scurt</h2>
<p>Suplimentele pentru somn la sportivi sunt, în mare parte, o problemă de etichetă: în UE, un produs poate vorbi despre somn doar dacă are o mențiune autorizată în ${REG}, iar ingredientele din gama noastră nu au una.</p>
${table(['Ingredient', 'Ce spune legea UE', 'La Prime Supplements'], [
  ['Magneziu', '„Magneziul contribuie la reducerea oboselii și extenuării”; „Magneziul contribuie la funcționarea normală a sistemului nervos”. Nicio mențiune despre somn.', 'Magneziu bisglicinat, 3 capsule pe zi'],
  ['Ashwagandha', 'plantă fără nicio mențiune de sănătate autorizată', 'Ashwagandha KSM-66®, 500 mg extract pe capsulă'],
  ['Cafeină', 'nu apare în lista mențiunilor autorizate', 'în trei pre-workout-uri, 100–300 mg pe porție'],
  ['Melatonină', '„Melatonina contribuie la reducerea timpului necesar pentru a adormi”, la 1 mg înainte de culcare', 'nu avem un produs cu melatonină'],
])}
<p>Răspunsul nostru de antrenori este altul: întâi scoți din seară ce te ține treaz. Pentru antrenamentele târzii, asta înseamnă un pre-workout fără cafeină, cum este <a href="/products/nitrox-no-stim">Nitrox No-Stim</a>.</p>

${productBox(NS, 'Pre-workout fără cafeină și fără sinefrină în lista de ingrediente. Per porție de 22 g: 4000 mg BCAA 2:1:1, 3753 mg L-citrulină, 2200 mg creatină monohidrată. 30 de porții, aromă Ice Blueberry.', 'Vezi Nitrox No-Stim')}

<h2 id="cafeina">Cafeina din pre-workout: câtă este pe porție</h2>
<p>Un pre-workout Prime Supplements are, după produs, 0, 100, 200 sau 300 mg de cafeină pe porție. Cifra este pe etichetă și e primul lucru pe care îl citești dacă te antrenezi după-amiaza.</p>
${table(['Produs', 'Cafeină pe porție', 'Alte stimulente', 'Porție'], [
  ['Combat Pro', '300 mg', '30 mg sinefrină', '22 g, o porție pe zi'],
  ['Nitrox 3D', '200 mg', 'nu', '20 g; prima dată, jumătate de porție'],
  ['Energy Pump Shot', '100 mg', 'nu', 'fiolă de 25 ml, cel mult două pe zi'],
  ['Combat Pro 2.0', 'nu apare în lista de ingrediente', '45 mg sinefrină', '22 g'],
  ['Nitrox No-Stim', 'nu apare în lista de ingrediente', 'nu', '22 g'],
])}
<p><a href="/products/combat-pro-2-0-660g-30-serv">Combat Pro 2.0</a> nu are cafeină, dar are sinefrină, o substanță cu efect stimulant, deci nu este un produs fără stimulente. Iar cafeina se adună: etichetele <a href="/products/combat-pro">Combat Pro</a>, <a href="/products/nitrox">Nitrox 3D</a> și <a href="/products/energy-pump">Energy Pump Shot</a> cer să nu le combini cu cafea, băuturi energizante sau alte produse cu cafeină.</p>

<h2 id="ora">La ce oră iei pre-workout-ul cu cafeină</h2>
<p>Pre-workout-ul cu cafeină se ia dimineața sau cel târziu la prânz; după-amiaza și seara, cafeina ajunge prea aproape de ora de culcare.</p>
<p>Într-un studiu, voluntarii au primit 400 mg de cafeină chiar la culcare, cu 3 ore sau cu 6 ore înainte. În toate cele trei situații somnul a fost perturbat semnificativ față de placebo, iar autorii recomandă evitarea cafeinei în cantitate mare cu minimum 6 ore înainte de culcare (${pubmed('24235903', 'Drake și colab., 2013')}). Limita: o singură doză, mare.</p>
<p>Într-o meta-analiză a 24 de studii, cafeina a scurtat somnul total cu 45 de minute, în medie. Ca somnul total să nu scadă, autorii calculează că o cafea de 250 ml (107 mg de cafeină) ar trebui băută cu cel puțin 8,8 ore înainte de culcare, iar o porție obișnuită de pre-workout (217,5 mg) cu cel puțin 13,2 ore înainte (${pubmed('36870101', 'Gardiner și colab., 2023')}). Sunt medii; sensibilitatea diferă de la om la om.</p>
<p>Tradus pentru cineva care se culcă la 23:00 (calcul aproximativ):</p>
<ul>
  <li>antrenament dimineața: un pre-workout cu cafeină încape în program;</li>
  <li>antrenament la prânz: porția cea mai mică de cafeină;</li>
  <li>antrenament după 16:00: fără cafeină și fără sinefrină.</li>
</ul>
<p>Vezi și <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">Ce este un pre-workout fără cofeină</a>. Toate formulele sunt în colecția <a href="/collections/suplimente-pre-workout">Suplimente pre-workout</a>.</p>

<h2 id="antrenament-seara">Antrenamentul de seară</h2>
<p>Antrenamentul de seară, în sine, nu strică somnul; contează cât de intens este și cât de aproape de culcare se termină. O meta-analiză a 23 de studii pe adulți sănătoși nu a susținut ideea că efortul de seară afectează negativ somnul. Excepția: efortul intens terminat cu cel mult o oră înainte de culcare, după care somnul poate avea de suferit (${pubmed('30374942', 'Stutz și colab., 2019')}).</p>
<p>Practic, lasă mai mult de o oră între ultima serie grea și pat.</p>

<h2 id="igiena-somnului">Igiena somnului la sportivi</h2>
<p>Igiena somnului înseamnă obiceiurile care îți protejează orele de somn, iar la sportivi ele se lovesc de program: antrenamente târzii, deplasări, competiții. Un consens al experților notează că sportivii de performanță dorm adesea sub 7 ore pe noapte și recomandă o abordare individuală (${pubmed('33144349', 'Walsh și colab., 2021')}).</p>
${table(['Obicei', 'Ce faci concret'], [
  ['Ora de culcare', 'aceeași, cu o abatere de cel mult o oră, inclusiv în weekend'],
  ['Cafeina', 'ultima porție dimineața sau la prânz; socotești și cafeaua, nu doar pre-workout-ul'],
  ['Antrenamentul greu', 'terminat cu mai mult de o oră înainte de culcare'],
  ['Camera', 'întunecată, răcoroasă, fără telefon în pat'],
])}
<p>Dacă dormi prost de câteva săptămâni, deși ai pus toate acestea la punct, mergi la medic.</p>

<h2 id="magneziu-ashwagandha">Magneziu și ashwagandha: ce spune eticheta</h2>
<p>Despre magneziu și ashwagandha suntem întrebați cel mai des, iar la niciunul eticheta nu are voie să promită ceva legat de somn.</p>
<p><strong>Magneziul.</strong> Mențiunile autorizate sunt cele din tabelul de mai sus: oboseală și extenuare, sistem nervos. <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat</a> are 300 mg de magneziu bisglicinat (21,52% VNR) și 100 mg de magneziu malat pe capsulă. Doza de pe etichetă este de 3 capsule pe zi, adică aproximativ 64,5% din VNR, cu sau fără alimente. Eticheta nu fixează o oră.</p>
<p>Legătura dintre magneziu și somn s-a studiat puțin: o meta-analiză a găsit doar 3 studii controlate, pe 151 de adulți în vârstă, cu dovezi de calitate scăzută (${pubmed('33865376', 'Mah și Pitre, 2021')}). Detalii în <a href="/blogs/news/magneziu-seara-somn-il-iei-doza">Magneziu seara sau dimineața: când se ia și ce doză</a>.</p>
<p><strong>Ashwagandha.</strong> Este o plantă, Withania somnifera, din care se folosește extractul de rădăcină. <a href="/products/ashwagandha-ksm-66">Ashwagandha KSM-66®</a> are 500 mg de extract pe capsulă, standardizat la 5% withanolide, și se ia cu sau fără alimente, în doza de pe etichetă. Planta s-a studiat în legătură cu somnul: o meta-analiză a adunat 5 studii randomizate, cu 400 de participanți (${pubmed('34559859', 'Cheah și colab., 2021')}). Rezultatele nu au dus la o mențiune autorizată în UE, iar autorii notează că datele de siguranță pe termen lung sunt limitate.</p>
<p>Consultă medicul înainte dacă ești însărcinată, alăptezi, ai o afecțiune sau iei medicamente. Standardizarea este explicată în <a href="/blogs/news/ashwagandha-ce-este-eticheta">Ashwagandha: ce este și cum citești eticheta</a>.</p>

${productBox(MG, 'Două forme de magneziu în fiecare capsulă vegetală: 300 mg magneziu bisglicinat (21,52% VNR) și 100 mg magneziu malat. Doza de pe etichetă: 3 capsule pe zi. Magneziul contribuie la reducerea oboselii și extenuării.', 'Vezi Magneziu bisglicinat')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi sportivilor pentru somn?</h3>
<p>Niciunul ca supliment „de somn”: produsele noastre nu au o mențiune autorizată în UE despre somn. Recomandăm să muți cafeina dimineața, să alegi un pre-workout fără cafeină la antrenamentele târzii și să ții o oră de culcare constantă. Magneziul are mențiuni despre oboseală și sistemul nervos, iar ashwagandha nu are nicio mențiune.</p>
<h3>Cu câte ore înainte de culcare se ia un pre-workout cu cafeină?</h3>
<p>Cât mai devreme în zi. Un studiu a găsit somnul perturbat și când 400 mg de cafeină au fost luate cu 6 ore înainte de culcare (${pubmed('24235903', 'Drake și colab., 2013')}). O meta-analiză calculează, pentru o porție de 217,5 mg, cel puțin 13,2 ore (${pubmed('36870101', 'Gardiner și colab., 2023')}).</p>
<h3>Pot lua pre-workout seara?</h3>
<p>Unul cu cafeină sau cu sinefrină, nu. La Nitrox No-Stim, nici cafeina, nici sinefrina nu apar în lista de ingrediente.</p>
<h3>Ashwagandha se ia dimineața sau seara?</h3>
<p>Eticheta nu fixează un moment al zilei: capsulele se iau cu sau fără alimente, în doza zilnică de pe etichetă. Planta nu are mențiuni de sănătate autorizate în UE.</p>`;

const SOURCES = sources([
  src('Drake C, Roehrs T, Shambroom J, Roth T. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. J Clin Sleep Med. 2013;9(11):1195-200.', '24235903', '10.5664/jcsm.3170'),
  src('Gardiner C și colab. The effect of caffeine on subsequent sleep: A systematic review and meta-analysis. Sleep Med Rev. 2023;69:101764.', '36870101', '10.1016/j.smrv.2023.101764'),
  src('Stutz J, Eiholzer R, Spengler CM. Effects of Evening Exercise on Sleep in Healthy Participants: A Systematic Review and Meta-Analysis. Sports Med. 2019;49(2):269-287.', '30374942', '10.1007/s40279-018-1015-0'),
  src('Walsh NP și colab. Sleep and the athlete: narrative review and 2021 expert consensus recommendations. Br J Sports Med. 2021 (publicat online în 2020).', '33144349', '10.1136/bjsports-2020-102025'),
  src('Mah J, Pitre T. Oral magnesium supplementation for insomnia in older adults: a Systematic Review & Meta-Analysis. BMC Complement Med Ther. 2021;21(1):125.', '33865376', '10.1186/s12906-021-03297-z'),
  src('Cheah KL și colab. Effect of Ashwagandha (Withania somnifera) extract on sleep: A systematic review and meta-analysis. PLoS One. 2021;16(9):e0257843.', '34559859', '10.1371/journal.pone.0257843'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'magneziu-seara-somn-il-iei-doza', title: 'Magneziu seara sau dimineața: când se ia și ce doză', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-seara-somn-il-iei-doza.jpg?v=1792059753', summary: 'Eticheta nu fixează o oră; ce contează este doza zilnică.' },
  { handle: 'ce-este-un-pre-workout-fara-cofeina', title: 'Ce este un pre-workout fără cofeină: ghid Nitrox NO-STIM', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/HILA_13_15_03_17_1447_cacea2eb-578a-4ba4-84b3-dfcef6abccc8.jpg?v=1791864534', summary: 'Ce conține o formulă fără cafeină și fără sinefrină.' },
]);

const META = {
  handle: 'suplimente-pentru-somn-la-sportivi',
  title: 'Suplimente pentru somn la sportivi: ce are mențiune în UE',
  seoTitle: 'Suplimente pentru somn la sportivi: ce spune eticheta',
  seoDesc: 'Suplimente pentru somn la sportivi: ce mențiuni există în UE, câtă cafeină are un pre-workout pe porție, la ce oră îl iei și ce obiceiuri contează.',
  summary: 'Sportivilor nu le recomandăm un supliment „pentru somn”: niciun produs Prime Supplements nu are o mențiune autorizată în UE despre somn. Contează ora la care iei cafeina din pre-workout (100–300 mg pe porție, după produs), o oră de culcare constantă și un pre-workout fără cafeină la antrenamentele târzii.',
  keyword: 'suplimente pentru somn sportivi',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-somn-sportivi'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi sportivilor pentru somn?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['somn mai bun', 'insomnie', 'relax', 'anxiet', 'stres', 'calmant', 'adormi mai repede', 'dormi mai bine', 'somn odihnitor', 'somn profund', 'cel mai bun', 'te ajută să'], ['somn mai bun', 'adormi', 'relax', 'stres', 'insomni']);
