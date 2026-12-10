// Lotul 7 (10.12.2026), extinderea a doua, nr. 73: articol NOU „Aminoacizi pentru energie” (BRIEF.md).
// Căutări (Google România): „aminoacizi pentru energie”, „aminoacizi energie” – puse ca întrebări <h3> în FAQ.
// Dubluri verificate (Admin API + live, 10.12.2026): handle-ul nu există. aminoacizi-esentiali-ce-sunt, bcaa-ce-sunt-si-beneficii,
//   aminoacizi-esentiali-dozaj, eaa-zilele-pauza-iei-nu (publicate) nu tratează „energia”: explică ce sunt, raportul, momentul.
//   Aici e unghiul din handle: aminoacizii NU au mențiuni autorizate pentru energie; de unde vine energia la efort; ce scrie pe etichete.
//   bcaa-in-timpul-antrenamentului (nr. 70 din lot) și suplimente-pentru-energie-la-sala (nr. 43) sunt nepublicate: nelegate.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   eaa-aminoacizi-esentiali (310): 5350 mg din 8 aminoacizi esențiali / porție de 6 g (2 măsuri); 21,4 kcal, 5,4 g proteine (ca aminoacizi
//     liberi), 0,00 g carbohidrați; 83 de porții; 1–3 porții pe zi, între mese, cu 30–45 min înainte de antrenament sau imediat după;
//     nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare; conține fenilalanină; cafeina nu e în lista de ingrediente.
//   recovery-bcaa-500g (40): BCAA 4:1:1, 7100 mg / porție de 8 g (4733,4 mg L-leucină, 1183,3 mg L-izoleucină, 1183,3 mg L-valină);
//     vitamina B6 1,5 mg (106% VNR); 28,2 kcal, 7,1 g proteine (ca aminoacizi liberi), 0,0 g carbohidrați; 62 de porții; 2–4 porții pe zi;
//     nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare; cafeina nu e în lista de ingrediente.
//   cluster-bomb-1000g (145): 19,9 g carbohidrați, 91,5 kcal, 2400 mg aminoacizi esențiali / porție de 30 g; cafeina nu apare în listă.
//   nitrox (pagina produsului, citită azi): 200 mg cafeină / porție de 20 g.
// Mențiuni (text oficial RO, citit azi de pe publications.europa.eu/resource/celex/32012R0432): cuvântul „aminoacizi” apare doar la folat
//   („sinteza normală a aminoacizilor”) și la molibden; leucina, BCAA, EAA, cafeina nu apar. „Vitamina B6 contribuie la metabolismul
//   energetic normal”; „Vitamina B6 contribuie la reducerea oboselii și extenuării”; „Proteinele contribuie la creșterea masei musculare”.
// Studii verificate azi cu esummary + efetch (rezumat citit): 15212749 (Tarnopolsky 2004), 16365097 (Newsholme și Blomstrand 2006),
//   28852372 (Wolfe 2017), 37800468 (Ferrando 2023), 24791914 (Jeukendrup 2014).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const EAA = { handle: 'eaa-aminoacizi-esentiali', title: 'Aminoacizi esențiali EAA – tub de 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_EAA_Blueberry_500g_front_69ace7f5-a663-4032-97c8-c94138efaa5a.jpg?v=1794828862' };
const BCAA = { handle: 'recovery-bcaa-500g', title: 'Aminoacizi Recovery BCAA 4:1:1 – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_RECOVERYBCAA_Cherry_500g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  'Aminoacizii (EAA, BCAA) nu au nicio mențiune de sănătate autorizată în UE, nici pentru energie, nici pentru oboseală.',
  'La produsele noastre, o porție are 21–28 kcal și nicio cafeină în lista de ingrediente: nu este nici „combustibil”, nici stimulent.',
  'La efort, energia vine mai ales din carbohidrați și grăsimi; aminoacizii acoperă doar câteva procente.',
  'Mențiunile despre „metabolism energetic normal” aparțin vitaminelor, de exemplu vitaminei B6.',
]);

const BODY = `<p><strong>Căutarea „aminoacizi pentru energie” are un răspuns scurt: aminoacizii nu sunt un supliment pentru energie. În UE, nici aminoacizii esențiali (EAA), nici BCAA nu au vreo mențiune de sănătate autorizată, deci nimeni nu le poate promite energie sau mai puțină oboseală. La produsele noastre, o porție aduce 21–28 kcal, iar cafeina nu apare în lista de ingrediente. Energia din antrenament vine mai ales din carbohidrați și grăsimi.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv aminoacizi. Tocmai de aceea spunem limpede ce nu pot promite; exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Aminoacizi pentru energie: ce aduce, de fapt, o porție</a></li>
  <li><a href="#lege">Ce spune legislația UE</a></li>
  <li><a href="#de-unde">De unde vine energia la antrenament</a></li>
  <li><a href="#oboseala">BCAA și „oboseala centrală”: o ipoteză</a></li>
  <li><a href="#b6">Vitamina B6: singura parte cu mențiune despre energie</a></li>
  <li><a href="#la-ce">La ce folosesc, atunci, aminoacizii</a></li>
  <li><a href="#ce-alegi">Ce alegi dacă, de fapt, cauți energie</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Aminoacizi pentru energie: ce aduce, de fapt, o porție</h2>
<p>O porție de aminoacizi aduce câteva grame de aminoacizi liberi, foarte puține calorii și niciun stimulent. Tabelul pune alături etichetele noastre și, pentru comparație, o băutură cu carbohidrați.</p>
${table(['Produs (o porție)', 'Aminoacizi', 'Calorii', 'Carbohidrați', 'Cafeină'], [
  ['EAA aminoacizi esențiali, 6 g', '5350 mg (8 aminoacizi esențiali)', '21,4 kcal', '0,00 g', 'nu apare în lista de ingrediente'],
  ['Recovery BCAA 4:1:1, 8 g', '7100 mg BCAA', '28,2 kcal', '0,0 g', 'nu apare în lista de ingrediente'],
  ['Cluster Bomb, 30 g', '2400 mg aminoacizi esențiali', '91,5 kcal', '19,9 g', 'nu apare în lista de ingrediente'],
])}
<p>Senzația de „energie” dintr-un pre-workout vine de la cafeină: <a href="/products/nitrox">Nitrox 3D</a>, de exemplu, are 200 mg pe porția de 20 g. În produsele din tabel, cafeina lipsește din lista de ingrediente.</p>

${productBox(EAA, 'Opt aminoacizi esențiali, 5350 mg pe porția de 6 g (2 măsuri), din care 1070 mg L-leucină. 21,4 kcal și 0,00 g carbohidrați pe porție; 83 de porții în tub. Conține fenilalanină.', 'Vezi EAA')}

<h2 id="lege">Ce spune legislația UE</h2>
<p>În lista mențiunilor de sănătate permise în UE nu există nicio mențiune pentru aminoacizii esențiali, pentru BCAA sau pentru leucină. Am căutat în textul românesc al ${REG}: cuvântul „aminoacizi” apare doar în mențiuni ale altor nutrienți, de exemplu la folat, care „contribuie la sinteza normală a aminoacizilor”.</p>
<p>Consecința este simplă: o etichetă de EAA sau BCAA nu are voie să promită energie, rezistență, concentrare sau mai puțină oboseală. Noi nu promitem niciunul dintre aceste efecte.</p>
<p>Proteinele au mențiuni autorizate, dar ele privesc mușchii, nu energia: „Proteinele contribuie la creșterea masei musculare” și „la menținerea masei musculare”, pentru alimentele care sunt cel puțin o sursă de proteine.</p>

<h2 id="de-unde">De unde vine energia la antrenament</h2>
<p>La efort, energia vine mai ales din carbohidrați și grăsimi, iar aminoacizii au o contribuție mică. O recenzie despre necesarul de proteine la sportivii de anduranță notează că oxidarea aminoacizilor acoperă doar 1–6% din costul energetic total al efortului (${pubmed('15212749', 'Tarnopolsky, 2004')}).</p>
<p>Aceeași recenzie adaugă un detaliu util: un aport mic de energie sau de carbohidrați crește oxidarea aminoacizilor. Cu alte cuvinte, dacă mănânci prea puțin, corpul arde mai mulți aminoacizi. Soluția este mâncarea, nu încă o măsură de pudră.</p>
<p>Pentru eforturile lungi, recomandările vorbesc despre carbohidrați, nu despre aminoacizi: la aproximativ o oră ajung cantități mici, iar la 2–3 ore se ajunge la circa 60 g pe oră (${pubmed('24791914', 'Jeukendrup, 2014')}).</p>

<h2 id="oboseala">BCAA și „oboseala centrală”: o ipoteză</h2>
<p>Ideea că BCAA „dau energie” vine dintr-o ipoteză despre oboseala resimțită la eforturi lungi, nu dintr-o mențiune autorizată. Ipoteza spune așa: triptofanul intră în creier pe același transportor ca BCAA; din triptofan se formează serotonină, legată de senzația de oboseală; mai mulți BCAA în sânge ar lăsa mai puțin triptofan să treacă (${pubmed('16365097', 'Newsholme și Blomstrand, 2006')}).</p>
<p>Este o teorie, descrisă ca atare chiar de autorii ei, și privește efortul de anduranță. S-a studiat, dar rezultatele nu au dus la o mențiune autorizată în UE. De aceea nu scriem pe niciun produs că reduce oboseala prin BCAA.</p>

<h2 id="b6">Vitamina B6: singura parte cu mențiune despre energie</h2>
<p>Dacă pe un produs cu aminoacizi vezi cuvintele „energie” sau „oboseală”, uită-te la vitamine: mențiunea le aparține lor, nu aminoacizilor. În ${REG} scrie:</p>
<ul>
  <li>„Vitamina B6 contribuie la metabolismul energetic normal.”</li>
  <li>„Vitamina B6 contribuie la reducerea oboselii și extenuării.”</li>
</ul>
<p><a href="/products/recovery-bcaa-500g">Recovery BCAA</a> conține 1,5 mg de vitamina B6 pe porție, adică 106% din valoarea nutrițională de referință, deci condiția de cantitate este îndeplinită. Mențiunea descrie o funcție normală a organismului, pe care o acoperă și o alimentație variată; nu înseamnă un plus de energie la antrenament.</p>

<h2 id="la-ce">La ce folosesc, atunci, aminoacizii</h2>
<p>Aminoacizii sunt material de construcție pentru proteine, nu combustibil. Aminoacizii esențiali sunt cei pe care corpul nu îi poate produce și îi ia din mâncare; lista lor este în <a href="/blogs/news/aminoacizi-esentiali-ce-sunt">aminoacizi esențiali: ce sunt</a>.</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă notează că aminoacizii esențiali în formă liberă cresc repede nivelul lor din sânge și stimulează sinteza proteinelor musculare (${pubmed('37800468', 'Ferrando și colab., 2023')}); mai mulți autori declară legături cu producători. Despre BCAA luați singuri, o recenzie conchide că afirmația că ar produce un răspuns anabolic la oameni nu este justificată (${pubmed('28852372', 'Wolfe, 2017')}). Detalii în <a href="/blogs/news/bcaa-ce-sunt-si-beneficii">BCAA: ce este și ce fac</a>.</p>
<p>Niciuna dintre aceste lucrări nu vorbește despre energie. Dacă mănânci destule proteine, un supliment de aminoacizi este o alegere de comoditate și de gust.</p>

<h2 id="ce-alegi">Ce alegi dacă, de fapt, cauți energie</h2>
<p>Dacă ai nevoie de energie la antrenament, pornești de la masă și somn, apoi alegi produsul după ce conține, nu după cuvântul de pe ambalaj.</p>
<ol>
  <li><strong>Masa de dinainte:</strong> o masă normală, cu carbohidrați și proteine, mâncată din timp.</li>
  <li><strong>Sesiuni lungi:</strong> o băutură cu carbohidrați. <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați și 2400 mg de aminoacizi esențiali pe porția de 30 g.</li>
  <li><strong>Stimulent:</strong> cafeina, care nu are nicio mențiune de sănătate autorizată în UE. Citești doza pe etichetă și aduni cafeaua din aceeași zi; formulele sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</li>
  <li><strong>Aminoacizi:</strong> dacă îi vrei pentru aportul de aminoacizi, urmezi eticheta. <a href="/products/eaa-aminoacizi-esentiali">EAA</a>: 2 măsuri (aproximativ 6 g) în apă, de 1–3 ori pe zi, între mese, cu 30–45 de minute înainte de antrenament sau imediat după. <a href="/products/recovery-bcaa-500g">Recovery BCAA</a>: 8 g, de 2–4 ori pe zi.</li>
</ol>
<p>Ambele etichete spun că produsele nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare; EAA conține fenilalanină. Momentul îl găsești în <a href="/blogs/news/aminoacizi-esentiali-dozaj">când se iau EAA</a>, iar gama în colecția <a href="/collections/aminoacizi">Aminoacizi</a>. Dacă ești obosit zilnic, nu doar la sală, mergi la medicul de familie.</p>

${productBox(BCAA, 'BCAA 4:1:1: 7100 mg pe porția de 8 g, din care 4733,4 mg L-leucină, plus 1,5 mg vitamina B6 (106% VNR). 28,2 kcal și 0,0 g carbohidrați pe porție; 62 de porții în tub.', 'Vezi Recovery BCAA')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Aminoacizi pentru energie: funcționează?</h3>
<p>Nu există o mențiune de sănătate autorizată în UE care să lege aminoacizii de energie. La produsele noastre, o porție are 21–28 kcal și nicio cafeină în lista de ingrediente, iar la efort aminoacizii acoperă doar 1–6% din energia consumată (${pubmed('15212749', 'Tarnopolsky, 2004')}).</p>
<h3>Aminoacizi energie: ce scrie, de fapt, pe etichetă?</h3>
<p>Cantitatea de aminoacizi, caloriile și modul de administrare. La EAA: 5350 mg, 21,4 kcal și 0,00 g carbohidrați pe porție. Cuvântul „energie” apare doar ca valoare energetică în tabelul nutrițional.</p>
<h3>BCAA îți dau energie la antrenament?</h3>
<p>Nu ca un stimulent și nu ca un combustibil. Există o ipoteză despre BCAA și oboseala resimțită la eforturi lungi, dar ea nu a dus la o mențiune autorizată în UE, deci nu o promitem.</p>
<h3>Au cafeină aminoacizii EAA și BCAA?</h3>
<p>La produsele noastre, cafeina nu apare în lista de ingrediente a EAA și nici a Recovery BCAA. La orice alt produs, verifici lista de ingrediente.</p>
<h3>Ce iau pentru energie înainte de sală, dacă nu aminoacizi?</h3>
<p>O masă normală, cu carbohidrați, mâncată din timp. La sesiuni lungi, o băutură cu carbohidrați. Cafeina este un stimulent, fără mențiuni autorizate; o folosești doar în doza de pe etichetă.</p>`;

const SOURCES = sources([
  src('Tarnopolsky M. Protein requirements for endurance athletes. Nutrition. 2004;20(7-8):662-8.', '15212749', '10.1016/j.nut.2004.04.008'),
  src('Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. Sports Med. 2014;44 Suppl 1:S25-33.', '24791914', '10.1007/s40279-014-0148-z'),
  src('Newsholme EA, Blomstrand E. Branched-chain amino acids and central fatigue. J Nutr. 2006;136(1 Suppl):274S-6S.', '16365097', '10.1093/jn/136.1.274S'),
  src('Ferrando AA și colab. International Society of Sports Nutrition Position Stand: Effects of essential amino acid supplementation on exercise and performance. J Int Soc Sports Nutr. 2023;20(1):2263409.', '37800468', '10.1080/15502783.2023.2263409'),
  src('Wolfe RR. Branched-chain amino acids and muscle protein synthesis in humans: myth or reality? J Int Soc Sports Nutr. 2017;14:30.', '28852372', '10.1186/s12970-017-0184-9'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'aminoacizi-esentiali-ce-sunt', title: 'Aminoacizi esențiali (EAA): ce sunt, lista celor 9 și alimente', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-aminoacizi-eaa-aminoacizi-esentiali-how-to-1778477544241.png?v=1792128221', summary: 'Cei nouă aminoacizi pe care corpul nu îi poate produce și alimentele în care îi găsești.' },
  { handle: 'bcaa-ce-sunt-si-beneficii', title: 'BCAA: ce este, ce fac aminoacizii ramificați și efecte secundare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-bcaa-ce-este-recovery-bcaa-500g-complete-beginner-1781343293087.png?v=1781429414', summary: 'Leucina, izoleucina și valina: ce sunt, ce spun datele și cine nu ar trebui să îi ia.' },
]);

const META = {
  handle: 'aminoacizi-pentru-energie',
  title: 'Aminoacizi pentru energie: ce pot promite și ce nu',
  seoTitle: 'Aminoacizi pentru energie: ce pot promite și ce nu',
  seoDesc: 'Aminoacizi pentru energie: EAA și BCAA nu au mențiuni autorizate în UE. Câte calorii are o porție, de unde vine energia la efort și ce alegi de fapt.',
  summary: 'Aminoacizii (EAA, BCAA) nu sunt un supliment pentru energie: în UE nu au nicio mențiune de sănătate autorizată, la produsele noastre o porție are 21–28 kcal și nicio cafeină în lista de ingrediente, iar la efort aminoacizii acoperă doar câteva procente din energia consumată. Mențiunile despre metabolismul energetic normal aparțin vitaminelor, de exemplu vitaminei B6.',
  keyword: 'aminoacizi pentru energie',
  tags: ['Aminoacizi', 'hub:aminoacizi', 'intent:mituri:aminoacizi-pentru-energie'],
  imageAlt: '',
  intrebariRadar: ['aminoacizi pentru energie', 'aminoacizi energie'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'sursă de energie', 'energie rapidă', 'energie de durată', 'mai energic', 'plin de energie', 'energie garantat', 'oboseală cronică', 'crampe', 'refacere rapidă', 'recuperare rapidă', 'rezultate maxime'], ['cel mai bun', 'garant', 'mai energic']);
