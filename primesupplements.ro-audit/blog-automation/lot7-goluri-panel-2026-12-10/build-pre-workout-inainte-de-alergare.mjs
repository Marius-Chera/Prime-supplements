// Lotul 7 (10.12.2026), extinderea a doua, nr. 75: articol NOU. Căutare Google: „pre workout alergare”.
// Handle verificat azi în Admin API: nu există. Unghi: DOAR alergarea – doza de cafeină raportată la greutate (mg/kg, calcul din etichete),
//   stomacul în alergare, ce formulă pentru ce tip de alergare. Articolul-pereche nr. 76 (pre-workout-inainte-de-meci-fotbal) are alte secțiuni
//   (ora meciului, emoții, pauză, juniori) și nu repetă tabelul de aici.
// Anti-dublură (citite azi): suplimente-pentru-alergatori-maraton (lot 7: carbohidrați, electroliți, creatină la alergători – doar legat),
//   pre-workout-ce-contine-cum-alegi (lot 5, programat 13.12: ingredientele și dozele unui pre-workout – doar legat),
//   ce-este-un-pre-workout-fara-cofeina, arzatoare-de-grasimi-efecte-secundare (efectele cafeinei + sinefrinei), suplimente-pentru-energie-la-sala (lot 7),
//   suplimente-pentru-somn-la-sportivi (lot 7: ora cafeinei). Niciunul nu răspunde la „pre-workout înainte de alergare”.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   nitrox (Nitrox 3D, stoc 156; 500 g, 25 porții de 20 g): cafeină 200 mg, L-citrulină 6000 mg, tri-creatină citrat 2000 mg, beta-alanină 2000 mg;
//     250–300 ml apă rece, cu 20–30 min înainte; prima dată 10 g. Etichetă: „Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate
//     (200 mg cafeină/porție).” Pagina: nu sub 18 ani, sarcină, alăptare, sensibili la cafeină; nu cu cafea, energizante, alte produse cu cafeină.
//   nitrox-no-stim (stoc 80; 660 g, 30 porții de 22 g): cafeina și sinefrina nu apar în listă; L-citrulină 3753 mg, creatină monohidrată 2200 mg,
//     beta-alanină 1000 mg, sodiu 106 mg, potasiu 130 mg, 36,3 kcal; 300–400 ml apă. „Nu se recomandă persoanelor cu vârsta sub 18 ani și femeilor
//     în perioada de sarcină sau alăptare.” „Conține citicolină: nu este destinat consumului de către copii.”
//   energy-pump (Energy Pump Shot, stoc 368; fiolă 25 ml): cafeină 100 mg, DL-malat de L-citrulină 4000 mg, L-arginină AKG 4000 mg, beta-alanină 3000 mg,
//     0 g carbohidrați, 20,7 kcal; cu cel puțin 30 min înainte; cel mult 2 fiole/zi. „Conținut ridicat de cafeină. Nu se recomandă pentru copii sau
//     femeile însărcinate sau care alăptează (400 mg/100 ml; 100 mg cafeină/porție de 25 ml).” Eticheta pomenește furnicăturile de la beta-alanină.
//   combat-pro (stoc 97): 300 mg cafeină + 30 mg sinefrină / 22 g; o porție pe zi. Doar pomenit în tabel, cu link.
//   cluster-bomb-1000g (stoc 145): 19,9 g carbohidrați / 30 g; cafeina nu apare în lista de ingrediente. Doar pomenit, cu link.
// Mențiuni: textul RO al Reg. 432/2012 citit azi (publications.europa.eu/resource/celex/32012R0432): 0 apariții pentru cafeină/cofeină.
//   Nicio mențiune de sănătate nu e atribuită vreunui produs în acest articol.
// Studii verificate azi (esummary + rezumat citit): 36615805 (Wang 2022), 29876876 (Southward 2018), 33388079 (Guest 2021, recitit),
//   24791919 (de Oliveira 2014), 28605236 (Verster 2018, recitit), 24235903 (Drake 2013).
// Calculele mg/kg din tabel: doza de pe etichetă împărțită la greutate, rotunjit la o zecimală (100/60=1,7; 100/75=1,3; 100/90=1,1;
//   200/60=3,3; 200/75=2,7; 200/90=2,2; 300/60=5,0; 300/75=4,0; 300/90=3,3).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const SHOT = { handle: 'energy-pump', title: 'Energy Pump Shot – pre-workout lichid, fiole de 25 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_ENERGY_PUMP_wild_berries_25_ml_front_f144eb46-1c28-4634-be86-ebd144059a75.jpg?v=1794828908' };
const NOSTIM = { handle: 'nitrox-no-stim', title: 'Pre-workout fără stimulente Nitrox No-Stim, 660 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH325.jpg?v=1794829000' };

const SHORT = shortBox([
  'Pre-workout-ul nu este necesar la alergare; dacă îl folosești, contează cafeina pe porție, raportată la greutatea ta, și stomacul.',
  `În studiile pe alergători s-au folosit 3–9 mg de cafeină pe kilogram (${pubmed('36615805', 'Wang și colab., 2022')}); sunt doze de studiu, nu recomandări, iar cafeina nu are mențiuni de sănătate autorizate în UE.`,
  'Pe etichetele noastre: Energy Pump Shot 100 mg pe fiolă, Nitrox 3D 200 mg pe porție, Nitrox No-Stim fără cafeină în lista de ingrediente.',
  'Nimic nou în ziua cursei: orice produs se încearcă întâi la antrenament.',
]);

const BODY = `<p><strong>Poți lua un pre-workout înainte de alergare, dar nu este necesar. Dacă alegi unul, verifică două lucruri: câtă cafeină are porția raportat la greutatea ta și cum îl tolerează stomacul în mișcare. La alergările ușoare ajung apa și masa de dinainte. În UE, cafeina nu are nicio mențiune de sănătate autorizată.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile pre-workout-uri. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta; aceleași calcule le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Se ia pre-workout înainte de alergare?</a></li>
  <li><a href="#cafeina">Cafeina la alergători: ce doze au folosit studiile</a></li>
  <li><a href="#mg-kg">Câți mg/kg înseamnă porția de pe etichetă</a></li>
  <li><a href="#stomac">Stomacul în alergare: lichid, moment, formă</a></li>
  <li><a href="#restul">Restul ingredientelor, la alergare</a></li>
  <li><a href="#tipuri">Ce alegi după tipul de alergare</a></li>
  <li><a href="#cine-nu">Cine nu ia un pre-workout cu cafeină</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Se ia pre-workout înainte de alergare?</h2>
<p>Se poate lua, dar pre-workout-urile sunt gândite pentru sala de forță. La alergare te interesează cafeina și cum stă băutura în stomac, nu senzația de „pompare”.</p>
<p>La o alergare ușoară, un pre-workout nu schimbă nimic important. Are rost să te gândești la el la intervale, tempo și curse, dacă tolerezi cafeina. Ce mănânci și ce bei pe distanțe lungi găsești în ghidul <a href="/blogs/news/suplimente-pentru-alergatori-maraton">suplimente pentru alergători</a>.</p>

${productBox(SHOT, 'Pre-workout lichid: 100 mg de cafeină pe fiola de 25 ml, fără pudră și fără shaker. Conținut ridicat de cafeină; nu se recomandă pentru copii sau femeile însărcinate sau care alăptează.', 'Vezi Energy Pump Shot')}

<h2 id="cafeina">Cafeina la alergători: ce doze au folosit studiile</h2>
<p>Studiile pe alergători au folosit între 3 și 9 mg de cafeină pe kilogram de greutate; acestea sunt doze de studiu, nu recomandări. O meta-analiză a 21 de studii, cu 254 de alergători în total, a găsit că timpul până la epuizare a fost mai lung cu cafeină decât cu placebo, iar timpul la probele contra cronometru a fost puțin mai bun, cu un efect mic (${pubmed('36615805', 'Wang și colab., 2022')}). Aproape toți participanții au fost bărbați.</p>
<p>O altă meta-analiză, pe 46 de studii de anduranță, a descris efectul cafeinei în doze de 3–6 mg/kg ca „mic, dar evident”; în două studii, timpul cu cafeină a fost mai slab decât cu placebo (${pubmed('29876876', 'Southward și colab., 2018')}).</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă (ISSN) adaugă că răspunsul diferă mult de la om la om și că dozele de 9 mg/kg au venit cu multe efecte nedorite (${pubmed('33388079', 'Guest și colab., 2021')}).</p>
<p>Acestea nu sunt mențiuni de sănătate. În ${REG} cafeina nu apare deloc, așa că o etichetă nu are voie să promită un efect.</p>

<h2 id="mg-kg">Câți mg/kg înseamnă porția de pe etichetă</h2>
<p>Împarți cafeina de pe etichetă la greutatea ta și afli unde te afli față de cele 3–9 mg/kg. Calculul este al nostru, din cifrele de pe etichete.</p>
${table(['Produs', 'Cafeină pe porție (etichetă)', 'La 60 kg', 'La 75 kg', 'La 90 kg'], [
  ['<a href="/products/energy-pump">Energy Pump Shot</a>, fiolă de 25 ml', '100 mg', '1,7 mg/kg', '1,3 mg/kg', '1,1 mg/kg'],
  ['<a href="/products/nitrox">Nitrox 3D</a>, 20 g', '200 mg', '3,3 mg/kg', '2,7 mg/kg', '2,2 mg/kg'],
  ['<a href="/products/combat-pro">Combat Pro</a>, 22 g', '300 mg, plus 30 mg sinefrină', '5,0 mg/kg', '4,0 mg/kg', '3,3 mg/kg'],
  ['<a href="/products/nitrox-no-stim">Nitrox No-Stim</a>, 22 g', 'cafeina nu apare în lista de ingrediente', '–', '–', '–'],
])}
<p>O fiolă este sub dozele folosite în majoritatea studiilor. Nu mărești porția ca să „ajungi” la o doză de studiu: eticheta fixează porția și numărul de porții pe zi. Aduni și cafeina din restul zilei: reperul Autorității Europene pentru Siguranța Alimentară (EFSA) pentru adultul sănătos este de 400 mg pe zi, din toate sursele (${pubmed('28605236', 'Verster și Koenig, 2018')}).</p>
<p>La alergare nu recomandăm formulele cu sinefrină: pulsul este deja ridicat mult timp.</p>

<h2 id="stomac">Stomacul în alergare: lichid, moment, formă</h2>
<p>La alergare, stomacul decide de cele mai multe ori dacă un pre-workout merge sau nu. O recenzie estimează că 30–50% dintre sportivii de anduranță au probleme gastrointestinale în timpul efortului (${pubmed('24791919', 'de Oliveira și colab., 2014')}).</p>
<ul>
  <li><strong>Volumul.</strong> O porție de pudră se bea cu 250–300 ml de apă (Nitrox 3D) sau 300–400 ml (Nitrox No-Stim). O fiolă are 25 ml.</li>
  <li><strong>Momentul.</strong> Etichetele noastre spun cu 20–30 de minute înainte (Nitrox 3D) sau cu cel puțin 30 de minute înainte (Energy Pump Shot).</li>
  <li><strong>Prima dată.</strong> Jumătate de porție, la o alergare ușoară; eticheta Nitrox 3D spune la fel: prima dată 10 g. Pe stomacul gol, cafeina se simte mai tare.</li>
</ul>

<h2 id="restul">Restul ingredientelor, la alergare</h2>
<p>Niciun ingredient obișnuit dintr-un pre-workout nu are o mențiune de sănătate autorizată în UE pentru alergare.</p>
<ul>
  <li><strong>Beta-alanina</strong> dă furnicături pe piele, lucru scris și pe eticheta Energy Pump Shot (3000 mg pe fiolă). Dacă te deranjează în alergare, alegi o formulă cu mai puțină beta-alanină.</li>
  <li><strong>Creatina</strong> apare în Nitrox 3D (2000 mg tri-creatină citrat) și în Nitrox No-Stim (2200 mg creatină monohidrată). Mențiunea autorizată pentru creatină cere 3 g pe zi și privește eforturile scurte, repetate, de mare intensitate, nu alergarea de durată.</li>
  <li><strong>Carbohidrații</strong> lipsesc aproape cu totul: o fiolă are 0 g, iar o porție de Nitrox No-Stim are 2,0 g. Un pre-workout nu ține loc de băutura cu carbohidrați de la alergările lungi, cum este <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> (19,9 g pe porție). Cantitățile pe oră sunt în ghidul <a href="/blogs/news/intra-workout-doza-carbohidrati-antrenament">doza de carbohidrați intra-workout</a>.</li>
</ul>
<p>Ingredientele, pe rând, sunt în <a href="/blogs/news/pre-workout-ce-contine-cum-alegi">pre-workout: ce conține și cum alegi</a>.</p>

<h2 id="tipuri">Ce alegi după tipul de alergare</h2>
<p>Alegi după cât de grea este alergarea și după ora ei.</p>
<ol>
  <li><strong>Alergare ușoară, de refacere:</strong> apă. Nu ai nevoie de pre-workout.</li>
  <li><strong>Intervale sau tempo, dimineața ori la prânz:</strong> dacă tolerezi cafeina, o formulă cu doza mică sau medie, încercată înainte la un antrenament ușor.</li>
  <li><strong>Alergare lungă:</strong> contează mâncarea, apa și carbohidrații de pe traseu.</li>
  <li><strong>Alergare de seară:</strong> o formulă fără cafeină în lista de ingrediente. Într-un studiu, 400 mg de cafeină luate chiar și cu 6 ore înainte de culcare au redus somnul (${pubmed('24235903', 'Drake și colab., 2013')}).</li>
  <li><strong>Ziua cursei:</strong> doar ce ai încercat deja de câteva ori la antrenament, în aceeași doză și la același interval.</li>
</ol>
<p>Despre formulele fără cafeină am scris în <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ce este un pre-workout fără cofeină</a>.</p>

<h2 id="cine-nu">Cine nu ia un pre-workout cu cafeină</h2>
<p>Nu iau pre-workout cu cafeină copiii și adolescenții, femeile însărcinate sau care alăptează și persoanele sensibile la cafeină. Etichetele noastre, exact:</p>
<ul>
  <li>Energy Pump Shot: „Conținut ridicat de cafeină. Nu se recomandă pentru copii sau femeile însărcinate sau care alăptează (400 mg/100 ml; 100 mg cafeină/porție de 25 ml).”</li>
  <li>Nitrox 3D: „Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate (200 mg cafeină/porție).” Pagina produsului adaugă persoanele sub 18 ani și pe cele sensibile la cafeină.</li>
  <li>Nitrox No-Stim: „Nu se recomandă persoanelor cu vârsta sub 18 ani și femeilor în perioada de sarcină sau alăptare.”</li>
</ul>
<p>Dacă ai tensiune mare, o problemă de inimă sau iei un tratament, întrebi medicul înainte de orice produs cu cafeină. Palpitațiile, amețeala sau durerea în piept înseamnă oprire și consult medical. Efectele nedorite sunt descrise în <a href="/blogs/news/arzatoare-de-grasimi-efecte-secundare">suplimente cu cafeină și sinefrină: efecte secundare</a>.</p>

${productBox(NOSTIM, 'Pre-workout fără cafeină și fără sinefrină în lista de ingrediente, pentru alergările de seară. Tub de 660 g, 30 de porții. Nu se recomandă persoanelor sub 18 ani.', 'Vezi Nitrox No-Stim')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Pre workout alergare: se ia sau nu?</h3>
<p>Se poate lua, dar nu este necesar. La alergările ușoare ajung apa și masa de dinainte. La antrenamentele grele și la curse, încerci întâi doza la un antrenament obișnuit.</p>
<h3>Cu cât timp înainte de alergare se ia un pre-workout?</h3>
<p>Cât scrie pe etichetă: la Nitrox 3D, cu 20–30 de minute înainte; la Energy Pump Shot, cu cel puțin 30 de minute înainte. În studiile cu cafeină, cel mai folosit moment a fost cu 60 de minute înainte de efort (${pubmed('33388079', 'Guest și colab., 2021')}).</p>
<h3>Câtă cafeină înainte de alergare?</h3>
<p>Nu există o doză recomandată oficial. Studiile au folosit 3–9 mg/kg (${pubmed('36615805', 'Wang și colab., 2022')}). Rămâi la porția de pe etichetă și sub 400 mg pe zi din toate sursele.</p>
<h3>Ce pre-workout aleg pentru alergarea de seară?</h3>
<p>Unul fără cafeină și fără sinefrină în lista de ingrediente. Verifici lista, nu doar numele produsului.</p>

<p>Toate formulele, cu și fără cafeină, sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>`;

const SOURCES = sources([
  src('Wang Z și colab. Effects of Caffeine Intake on Endurance Running Performance and Time to Exhaustion: A Systematic Review and Meta-Analysis. Nutrients. 2022;15(1):148.', '36615805', '10.3390/nu15010148'),
  src('Southward K și colab. The Effect of Acute Caffeine Ingestion on Endurance Performance: A Systematic Review and Meta-Analysis. Sports Med. 2018;48(8):1913-1928.', '29876876', '10.1007/s40279-018-0939-8'),
  src('Guest NS și colab. International society of sports nutrition position stand: caffeine and exercise performance. J Int Soc Sports Nutr. 2021;18(1):1.', '33388079', '10.1186/s12970-020-00383-4'),
  src('de Oliveira EP și colab. Gastrointestinal complaints during exercise: prevalence, etiology, and nutritional recommendations. Sports Med. 2014;44 Suppl 1:S79-85.', '24791919', '10.1007/s40279-014-0153-2'),
  src('Verster JC, Koenig J. Caffeine intake and its sources: A review of national representative studies. Crit Rev Food Sci Nutr. 2018;58(8):1250-1259.', '28605236', '10.1080/10408398.2016.1247252'),
  src('Drake C și colab. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. J Clin Sleep Med. 2013;9(11):1195-200.', '24235903', '10.5664/jcsm.3170'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ce-este-un-pre-workout-fara-cofeina', title: 'Ce este un pre-workout fără cofeină: ghid Nitrox NO-STIM', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/HILA_13_15_03_17_1447_cacea2eb-578a-4ba4-84b3-dfcef6abccc8.jpg?v=1791864534', summary: 'Ce rămâne într-o formulă fără cafeină și fără sinefrină și cui i se potrivește.' },
  { handle: 'intra-workout-doza-carbohidrati-antrenament', title: 'Doza de carbohidrați intra-workout: câte grame pe oră', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cluster-bomb-sedinta-foto-sala-16x9.jpg?v=1795908881', summary: 'Sub 45 de minute nu e nevoie; de la o oră de efort intens, 30–60 g pe oră, într-o soluție de 6–8%.' },
]);

const META = {
  handle: 'pre-workout-inainte-de-alergare',
  title: 'Pre-workout înainte de alergare: se ia, cât și când',
  seoTitle: 'Pre-workout înainte de alergare: se ia, cât și când',
  seoDesc: 'Pre-workout înainte de alergare: câtă cafeină are porția raportat la greutatea ta, ce doze au folosit studiile, stomacul în alergare și ce alegi seara.',
  summary: 'Un pre-workout se poate lua înainte de alergare, dar nu este necesar. Contează cafeina pe porție raportată la greutate (studiile pe alergători au folosit 3–9 mg/kg, ca doze de studiu) și toleranța stomacului; la alergările ușoare ajunge apa, iar seara se alege o formulă fără cafeină.',
  keyword: 'pre-workout înainte de alergare',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:cum-se-foloseste:pre-workout-alergare'],
  imageAlt: '',
  intrebariRadar: [
    'pre workout alergare',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'energie rapidă', 'rezistență garantat', 'îmbunătățește performanța', 'crește performanța'], ['cel mai bun', 'performanță']);
