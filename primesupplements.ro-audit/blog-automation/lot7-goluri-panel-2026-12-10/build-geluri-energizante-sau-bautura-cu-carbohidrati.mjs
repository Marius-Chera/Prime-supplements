// Lotul 7 (10.12.2026), extindere, nr. 35: articol NOU „Geluri energizante sau băutură cu carbohidrați”.
// Căutare (sugestii Google România): „geluri energizante pentru sportivi”.
// Dublură verificată (Admin API + 404 live, 10.12): handle-ul nu există; niciun articol cu „gel” în titlu. Articolele apropiate rămân doar legate:
//   intra-workout-doza-carbohidrati-antrenament (grame pe oră, diluție), antrenamente-peste-90-minute-carbohidrati-hidratare (completarea din mâncare),
//   cluster-insulin-bomb-zilele-cardio-forta (ghid de produs), carbohidrati-intra-workout-rezultate (jurnal 90 de zile; nelegat aici).
//   Unghiul de aici: FORMA (gel, băutură, baton), nu doza. „Izotonic/hipertonic” rămâne pentru nr. 34 din lot, electroliții pentru nr. 33.
// NU vindem geluri: descrise neutru, fără mărci; fără cifre „tipice” pe plic (nu am o sursă verificată pentru ele).
// Fapte de produs (Admin API în citire, 10.12.2026): cluster-bomb-1000g ACTIVE, stoc 145 (3 arome disponibile): porție 30 g cu 300–400 ml apă,
//   băută pe parcursul antrenamentului; 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal, sodiu 366 mg, potasiu 369 mg (18,5% VNR), sare 0,92 g,
//   2400 mg creatină monohidrată, 2400 mg EAA, 2400 mg L-citrulină; 33 de porții; cafeina nu apare în lista de ingrediente; „pentru adulți”.
// Mențiuni: text oficial RO citit azi din Reg. 432/2012 (publications.europa.eu/resource/celex/32012R0432; eur-lex nu răspunde la curl):
//   „Soluțiile carbohidrați-electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” – doar informație generală,
//   NU pentru Cluster Bomb (osmolalitatea nu e declarată; la 300 ml sodiul ≈ 1220 mg/L, peste 1150 mg/L).
// Studii verificate azi cu esummary + efetch (rezumat citit): 20404763 (Pfeiffer 2010, gel vs băutură), 20404762 (Pfeiffer 2010, baton vs băutură),
//   19910651 (Pfeiffer 2009, toleranța la geluri, alergare 16 km). Din bibliotecă (SURSE-PUBMED.md): 24791914 (Jeukendrup 2014), 24791919 (de Oliveira 2014),
//   17277604 (Sawka 2007, ACSM).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };

const SHORT = shortBox([
  'Gelul și băutura cu carbohidrați au același rol: aduc carbohidrați în timpul unui efort lung. Diferă forma, nu principiul.',
  `Într-un ${pubmed('20404763', 'studiu pe opt cicliști')}, carbohidrații din gel au fost folosiți de organism la fel ca aceiași carbohidrați dintr-o băutură.`,
  'Gelul e ușor de cărat, dar se ia cu apă. Băutura aduce carbohidrații și lichidul în același bidon.',
  'Prime Supplements nu vinde geluri. În gamă există o pudră pentru băutură: Cluster Bomb, cu 19,9 g de carbohidrați la porția de 30 g.',
]);

const BODY = `<p><strong>Gelurile energizante pentru sportivi și băutura cu carbohidrați fac același lucru: îți dau carbohidrați în timpul unui efort lung. Într-o comparație directă pe opt cicliști, organismul a folosit carbohidrații din gel la fel ca pe cei din băutură. Alegi după sport: gelul se cară ușor la alergare, băutura aduce și lichide, la sală sau pe bicicletă.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Nu vindem geluri energizante, așa că le descriem neutru, fără mărci. Vindem o pudră pentru băutura de antrenament și o folosim ca exemplu, pentru că îi cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Geluri energizante sau băutură cu carbohidrați: răspunsul scurt</a></li>
  <li><a href="#ce-sunt">Ce sunt gelurile energizante pentru sportivi</a></li>
  <li><a href="#studii">Gel, băutură sau baton: ce arată studiile</a></li>
  <li><a href="#stomac">Cum le tolerează stomacul</a></li>
  <li><a href="#cat">Câți carbohidrați pe oră și când nu ai nevoie de nimic</a></li>
  <li><a href="#cluster">Ce avem noi: băutura cu Cluster Bomb</a></li>
  <li><a href="#cum-alegi">Cum alegi, pe sporturi</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Geluri energizante sau băutură cu carbohidrați: răspunsul scurt</h2>
<p>Alegi forma pe care o poți căra și pe care o tolerează stomacul tău; din punctul de vedere al carbohidraților, gelul și băutura sunt echivalente când aduc aceeași cantitate. Diferențele sunt practice.</p>
${table(['', 'Gel energizant', 'Băutură cu carbohidrați'], [
  ['Forma', 'pastă semilichidă, în plic', 'pudră dizolvată în apă, în bidon sau shaker'],
  ['Lichidul', 'separat: se ia cu apă', 'inclus: bei carbohidrații odată cu apa'],
  ['Cum îl cari', 'în buzunar sau la brâu', 'ai nevoie de bidon'],
  ['Ce verifici pe etichetă', 'grame de carbohidrați pe plic, tipul lor, cafeina, alergenii', 'grame de carbohidrați pe porție, câtă apă se pune, sodiul'],
  ['La Prime Supplements', 'nu vindem geluri', 'Cluster Bomb, pudră intra-workout'],
])}

${productBox(CB, 'Pudră pentru băutura de antrenament: 19,9 g de carbohidrați din dextrină ciclică la porția de 30 g, amestecată cu 300–400 ml de apă. Trei arome, 33 de porții.', 'Vezi Cluster Bomb')}

<h2 id="ce-sunt">Ce sunt gelurile energizante pentru sportivi</h2>
<p>Gelurile energizante sunt plicuri mici cu o pastă semilichidă, concentrată în carbohidrați, făcute pentru a fi luate în timpul efortului lung. Li se mai spune geluri cu carbohidrați.</p>
<p>Carbohidrații diferă de la un produs la altul: glucoză, polimeri de glucoză, fructoză sau amestecuri. Unele geluri pot avea și sodiu sau cafeină. Cantitatea de carbohidrați pe plic, tipul lor și restul ingredientelor se citesc pe etichetă, la fiecare produs.</p>
<p>Comun tuturor: gelul nu aduce lichid, deci se ia cu apă, și este o doză fixă.</p>

<h2 id="studii">Gel, băutură sau baton: ce arată studiile</h2>
<p>Comparațiile directe între forme au găsit că organismul folosește carbohidrații la fel, indiferent dacă vin ca gel, ca băutură sau ca baton, atunci când cantitatea și tipul lor sunt aceleași.</p>
<p>Opt cicliști bine antrenați au pedalat câte 180 de minute, o dată cu gel și apă simplă, o dată cu aceiași carbohidrați dizolvați în băutură. Cantitatea de lichid a fost egală în ambele zile. Rata maximă la care au fost folosiți carbohidrații ingerați a fost practic identică: 1,44 g pe minut la gel și 1,42 g pe minut la băutură (${pubmed('20404763', 'Pfeiffer și colab., 2010')}).</p>
<p>Aceeași echipă a comparat, tot pe opt sportivi, un baton cu o băutură. Ratele medii și maxime au fost asemănătoare (${pubmed('20404762', 'Pfeiffer și colab., 2010')}).</p>
<p>Limitele: câte opt oameni, în laborator, pe bicicletă, cu un amestec de glucoză și fructoză. Nu s-a măsurat timpul dintr-o cursă și nu s-a testat dextrina ciclică din produsul nostru.</p>

<h2 id="stomac">Cum le tolerează stomacul</h2>
<p>Cei mai mulți sportivi tolerează bine gelurile, dar nu toți, așa că orice gel sau băutură se încearcă la antrenament, nu prima dată în ziua cursei.</p>
<p>În două studii pe alergători de anduranță (34 și 48 de persoane), participanții au luat geluri la o alergare de 16 km. Notele pentru simptomele digestive au fost în general mici, dar aproximativ 10–20% dintre alergători au raportat probleme serioase; autorii recomandă strategii individuale (${pubmed('19910651', 'Pfeiffer și colab., 2009')}).</p>
<p>O analiză despre problemele digestive la sportivi leagă simptomele de fibre, grăsimi, proteine și fructoză luate în preajma efortului (${pubmed('24791919', 'de Oliveira și colab., 2014')}). Practic: gelul se ia cu apă, iar băutura se bea treptat.</p>

<h2 id="cat">Câți carbohidrați pe oră și când nu ai nevoie de nimic</h2>
<p>La un efort de până la o oră nu ai nevoie nici de gel, nici de băutură cu carbohidrați; apa ajunge. Carbohidrații din timpul efortului încep să conteze pe măsură ce durata crește.</p>
<p>O sinteză a recomandărilor le leagă de durată: cantități mici la eforturi de aproximativ o oră, până la 60 g pe oră la 2–3 ore și în jur de 90 g pe oră la eforturile foarte lungi, din amestecuri de carbohidrați (${pubmed('24791914', 'Jeukendrup, 2014')}). Un singur tip de carbohidrat este folosit până la aproximativ 60 g pe oră.</p>
<p>Lichidele se socotesc separat: poziția Colegiului American de Medicină Sportivă recomandă să eviți pierderi de peste 2% din greutatea corporală (${pubmed('17277604', 'Sawka și colab., 2007')}). Calculul pe grame și diluția sunt în ghidul <a href="/blogs/news/intra-workout-doza-carbohidrati-antrenament">doza de carbohidrați intra-workout</a>.</p>

<h2 id="cluster">Ce avem noi: băutura cu Cluster Bomb</h2>
<p>Prime Supplements nu are geluri în gamă; are o pudră din care îți faci băutura de antrenament, <a href="/products/cluster-bomb-1000g">Cluster Bomb</a>. Iată ce scrie pe etichetă.</p>
${table(['Ce scrie pe etichetă', 'Valoare'], [
  ['Porție', '30 g, amestecată cu 300–400 ml de apă'],
  ['Când se bea', 'treptat, pe parcursul antrenamentului'],
  ['Carbohidrați pe porție', '19,9 g, din care 0,44 g zaharuri (dextrină ciclică Cluster Dextrin™)'],
  ['Valoare energetică', '91,5 kcal'],
  ['Sodiu și potasiu', '366 mg sodiu, 369 mg potasiu (18,5% VNR)'],
  ['Alte ingrediente', '2400 mg creatină monohidrată, 2400 mg aminoacizi esențiali, 2400 mg L-citrulină'],
  ['Cafeină', 'nu apare în lista de ingrediente'],
  ['Porții în tub', '33 (1 kg)'],
])}
<p>O porție are 19,9 g de carbohidrați, deci la o tură de 2–3 ore restul îl completezi din mâncare, cum am scris în articolul despre <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamentele de peste 90 de minute</a>. Porția conține și 2400 mg de creatină: o aduni cu creatina din alte produse luate în aceeași zi. Iar produsul este pentru adulți.</p>
<p>În UE există o mențiune autorizată pentru băuturile de efort: „Soluțiile carbohidrați-electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” (${REG}). Ea cere condiții stricte de calorii, sodiu și osmolalitate. Eticheta Cluster Bomb nu declară osmolalitatea, așa că nu folosim mențiunea pentru produs.</p>

<h2 id="cum-alegi">Cum alegi, pe sporturi</h2>
<p>Alegi forma după cât de ușor poți bea în sportul tău.</p>
<ul>
  <li><strong>Alergare lungă, curse:</strong> gelul se cară cel mai ușor; îl iei la punctele cu apă.</li>
  <li><strong>Ciclism:</strong> ai suport de bidon, deci băutura e comodă.</li>
  <li><strong>Sală, antrenamente lungi cu greutăți:</strong> shakerul stă lângă tine și bei între serii. Vezi și <a href="/blogs/news/cluster-insulin-bomb-zilele-cardio-forta">cum folosești Cluster Bomb în zilele de cardio și de forță</a>.</li>
  <li><strong>Înot, sporturi de echipă:</strong> bei în pauze; un bidon e mai practic decât un plic.</li>
  <li><strong>Efort sub o oră:</strong> apă.</li>
</ul>
<p>Alte pudre pentru băut în timpul antrenamentului găsești în colecția <a href="/collections/suplimente-intra-workout">Intra-workout</a>.</p>

${productBox(CB, 'O porție de 30 g cu 300–400 ml de apă, băută treptat în timpul antrenamentului. Fără cafeină în lista de ingrediente. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă Cluster Bomb')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce sunt gelurile energizante pentru sportivi?</h3>
<p>Sunt plicuri cu o pastă semilichidă, concentrată în carbohidrați, luate în timpul eforturilor lungi, cu apă. Cantitatea și tipul carbohidraților diferă de la un produs la altul, deci le citești pe etichetă. Prime Supplements nu vinde geluri.</p>
<h3>Geluri energizante sau băutură cu carbohidrați: ce alegi?</h3>
<p>Pe cea pe care o tolerezi. Într-un studiu pe opt cicliști, carbohidrații din gel și din băutură au fost folosiți la fel (${pubmed('20404763', 'Pfeiffer și colab., 2010')}). Gelul e mai ușor de cărat, băutura aduce și lichidul.</p>
<h3>Când se ia un gel energizant?</h3>
<p>În timpul eforturilor lungi, după indicațiile de pe eticheta lui. La eforturi de până la o oră, apa este de obicei suficientă (${pubmed('24791914', 'Jeukendrup, 2014')}).</p>
<h3>Gelurile energizante se iau cu apă?</h3>
<p>Da. Gelul nu aduce lichid; în ${pubmed('20404763', 'studiul care l-a comparat cu băutura')}, sportivii l-au luat cu apă simplă, în aceeași cantitate totală de lichid.</p>
<h3>Vinde Prime Supplements geluri energizante?</h3>
<p>Nu. În gamă există Cluster Bomb, o pudră din care faci o băutură de antrenament: o porție de 30 g are 19,9 g de carbohidrați și se amestecă cu 300–400 ml de apă.</p>`;

const SOURCES = sources([
  src('Pfeiffer B și colab. CHO oxidation from a CHO gel compared with a drink during exercise. Med Sci Sports Exerc. 2010;42(11):2038-45.', '20404763', '10.1249/MSS.0b013e3181e0efe6'),
  src('Pfeiffer B și colab. Oxidation of solid versus liquid CHO sources during exercise. Med Sci Sports Exerc. 2010;42(11):2030-7.', '20404762', '10.1249/MSS.0b013e3181e0efc9'),
  src('Pfeiffer B și colab. The effect of carbohydrate gels on gastrointestinal tolerance during a 16-km run. Int J Sport Nutr Exerc Metab. 2009;19(5):485-503.', '19910651', '10.1123/ijsnem.19.5.485'),
  src('Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. Sports Med. 2014;44 Suppl 1:S25-33.', '24791914', '10.1007/s40279-014-0148-z'),
  src('de Oliveira EP, Burini RC, Jeukendrup A. Gastrointestinal complaints during exercise: prevalence, etiology, and nutritional recommendations. Sports Med. 2014;44 Suppl 1:S79-85.', '24791919', '10.1007/s40279-014-0153-2'),
  src('American College of Sports Medicine; Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'intra-workout-doza-carbohidrati-antrenament', title: 'Doza de carbohidrați intra-workout: câte grame pe oră', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cluster-bomb-sedinta-foto-sala-16x9.jpg?v=1795908881', summary: 'Câți carbohidrați pe oră, în ce diluție și de la ce durată a efortului.' },
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Ce bei și ce mănânci când efortul trece de o oră și jumătate.' },
]);

const META = {
  handle: 'geluri-energizante-sau-bautura-cu-carbohidrati',
  title: 'Geluri energizante sau băutură cu carbohidrați: ce alegi',
  seoTitle: 'Geluri energizante pentru sportivi sau băutură: ce alegi',
  seoDesc: 'Geluri energizante pentru sportivi sau băutură cu carbohidrați: ce sunt, ce arată studiile, cum le tolerează stomacul și cum alegi după sport.',
  summary: 'Gelurile energizante și băutura cu carbohidrați au același rol: aduc carbohidrați în timpul unui efort lung, iar studiile arată că organismul îi folosește la fel. Gelul se cară ușor și se ia cu apă; băutura aduce și lichidul. Prime Supplements nu vinde geluri, ci o pudră pentru băutură, Cluster Bomb.',
  keyword: 'geluri energizante pentru sportivi',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:comparatie:geluri-energizante-vs-bautura-cu-carbohidrati'],
  imageAlt: '',
  intrebariRadar: ['Ce sunt gelurile energizante pentru sportivi?', 'Geluri energizante sau băutură cu carbohidrați: ce alegi?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['energie rapidă', 'sursă de energie', 'sursă de carbohidrați', 'boost', 'cel mai bun', 'refacere'], ['energie rapidă', 'performanț', 'rezisten']);
