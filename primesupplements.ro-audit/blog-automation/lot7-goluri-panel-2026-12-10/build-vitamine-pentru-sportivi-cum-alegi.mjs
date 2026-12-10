// Lotul 7 (10.12.2026), extinderea a doua, nr. 62: articol NOU „Vitamine pentru sportivi: cum alegi”.
// Căutări (Google România): „cele mai bune vitamine pentru sportivi”, „complex vitamine pentru sportivi” – puse ca întrebări <h3> în FAQ.
//   Superlativul din căutare apare doar ca întrebare / „cum alegi”, niciodată despre produsele noastre.
// Dubluri verificate (Admin API, doar citire, 10.12.2026): handle liber. Publicate, apropiate, fiecare pe un singur nutrient sau produs
//   (legate, nu repetate): vitamina-c-sportivi-doza-ce-spune-ue, multivitamine-plicuri-alegi-formula-zilnica,
//   vitamina-d-imunitate-ce-spune-ue, vitamina-d-functia-musculara-sportivi, multivitamine-efecte-secundare. Nepublicate, în acest folder,
//   citite integral: suplimente-pentru-imunitate-ce-mentiuni-sunt-autorizate (mențiunea „sistem imunitar”, 10 nutrienți) și
//   suplimente-pentru-oboseala-ce-mentiuni-sunt-autorizate (mențiunea „oboseală și extenuare”, 9 nutrienți) – NU sunt dublate și NU sunt
//   legate (ar da 404). Unghiul de aici: mențiunile legate de EFORT (metabolism energetic, proteine și glicogen, globule roșii, sistem
//   muscular, stres oxidativ), complex sau capsule separate, și limitele superioare (B6, D) puse lângă etichetele noastre.
// Fapte de produs (pagina publică + Admin API, 10.12.2026; toate ACTIVE, cu stoc):
//   daily-vitamin-formula (stoc 83): „supliment alimentar pentru adulți”; un plic (5 tablete + 1 capsulă) pe zi, în timpul mesei, de
//     preferință dimineața; „Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.”; capsula are înveliș din gelatină.
//     Per plic: vitamina A 400 µg (50% VNR), C 650 mg (812,5%), D3 5 µg (100%), E 6 mg (50%), B1 18,6 mg (1691%), B2 18,6 mg (1329%),
//     niacină 93 mg (581%), acid pantotenic 93 mg (1550%), B6 19,6 mg (1400%), acid folic 370 µg (185%), biotină 305 µg (610%),
//     B12 23 µg (920%); minerale: potasiu 375 mg, calciu 320 mg, magneziu 30 mg (8%), fier 7 mg, zinc 2,5 mg, iod 50 µg, crom 60 µg,
//     seleniu 30 µg.
//   vitamina-d3-k2 (stoc 902): 100 µg (4000 UI) D3 + 100 µg K2 MK-7 (133% VNR) pe capsulă; o capsulă o dată la 2 zile, de preferat la o
//     masă care conține grăsimi; alergen: soia; „Nu se consumă de către copii, femeile însărcinate sau care alăptează, fără avizul
//     medicului.”; anticoagulante → medic; „nu combina produsul cu alte suplimente cu vitamina D fără avizul medicului”.
//   vitamin-c-1000-80-caps (stoc 106): 1000 mg acid ascorbic (1250% VNR); o capsulă pe zi, de preferat în timpul mesei; pentru adulți.
//   zinc-citrate-80-caps: 40 mg zinc pe capsulă (400% VNR) – peste limita superioară EFSA de 25 mg/zi, spus deschis în text.
// CONSTATARE NOUĂ, spusă deschis în text și de raportat: un plic Daily Vitamin Formula are 19,6 mg de vitamina B6, peste limita
//   superioară stabilită de EFSA în 2023 pentru adulți, 12 mg/zi (PMID 37207271).
// Mențiuni (Reg. 432/2012, text RO citit azi de pe publications.europa.eu, CELEX 32012R0432), formulare exactă:
//   „Tiamina contribuie la metabolismul energetic normal”; „Riboflavina contribuie la metabolismul energetic normal”;
//   „Vitamina B6 contribuie la metabolismul normal al proteinelor și al glicogenilor”; „Vitamina B12 contribuie la formarea normală a
//   globulelor roșii”; „Vitamina C contribuie la menținerea funcționării normale a sistemului imunitar în timpul exercițiilor fizice
//   intense și după acestea” (aport zilnic de 200 mg, în plus față de aportul zilnic recomandat); „Vitamina D contribuie la menținerea
//   funcției normale a sistemului muscular”; „Vitamina E contribuie la protejarea celulelor împotriva stresului oxidativ”.
//   Condiția pentru toate (fără cea de efort a vitaminei C): „cel puțin o sursă de…”, adică minimum 15% din VNR.
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit):
//   17240780 (Woolf și Manore 2006): efortul poate crește necesarul de riboflavină și B6; date limitate la folat și B12; sportivii cu
//     diete sărace, care restricționează caloriile sau elimină grupe de alimente, ar trebui să ia în calcul un multivitamin/mineral.
//   29540367 (Maughan 2018, consens CIO): evaluare nutrițională completă înainte de suplimente; una dintre categorii: corectarea
//     deficitelor de micronutrienți.
//   24492839 (Paulsen 2014): 54 de tineri, 1000 mg vitamina C + 235 mg vitamina E pe zi sau placebo, 11 săptămâni de antrenament de
//     anduranță; VO2max a crescut la fel (8%); markerii adaptării celulare din mușchi au crescut doar la placebo; autorii: prudență.
//   25277808 (Farrokhyar 2015): 23 de studii, 2.313 sportivi; 56% cu vitamina D sub 32 ng/ml; risc mai mare iarna și primăvara
//     (RR 1,85) și la sporturile de sală (RR 1,19).
//   37207271 (EFSA 2023, B6): limita superioară 12 mg/zi la adulți; efect critic: neuropatia periferică; populația UE nu depășește limita,
//     cu excepția celor care iau regulat suplimente cu doze mari de B6.
//   37560437 (EFSA 2023, D): limita superioară 100 µg/zi la adulți.
//   Citite azi, NEFOLOSITE (ca să rămână 6 surse și textul în limită): 18175748 (Gomez-Cabrera 2008), 29368183 (Owens 2018),
//     29211007 (Blumberg 2017), 25441954 (Dawson-Hughes 2015, din bibliotecă).
// NEVERIFICAT, lăsat pe dinafară: limitele superioare EFSA pentru niacină, acid folic și vitamina A; conținutul de vitamine al alimentelor.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DVF = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };
const D3 = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1795913995' };

const SHORT = shortBox([
  'Nu există „cele mai bune vitamine pentru sportivi”: alegi după ce lipsește din farfurie și din analize, nu după sport.',
  'Mențiunile autorizate în UE legate de efort privesc vitaminele B (metabolism energetic, proteine și glicogen), vitamina C și vitamina D.',
  'Un complex acoperă multe vitamine în cantități mici și medii; capsulele separate aduc mult dintr-una singură. Nu le dubla.',
  'Mai mult nu înseamnă mai bine: la vitamina B6 și la vitamina D există limite superioare, iar unele produse, inclusiv ale noastre, ajung la ele sau le depășesc.',
]);

const BODY = `<p><strong>Vitaminele pentru sportivi se aleg după ce lipsește din alimentație, nu după sport: un complex cu vitaminele B, C, D și E în cantități declarate pe etichetă, dacă mănânci puțin sau restrictiv, ori o singură vitamină, de exemplu D iarna, dacă analizele o cer. Verifici procentul din valoarea de referință și limitele superioare.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile vitamine și minerale. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră, inclusiv acolo unde o doză trece de o limită superioară.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#care">Care sunt cele mai bune vitamine pentru sportivi</a></li>
  <li><a href="#nevoie">Au nevoie sportivii de mai multe vitamine?</a></li>
  <li><a href="#complex">Complex de vitamine sau capsule separate</a></li>
  <li><a href="#limite">Limitele superioare: unde te oprești</a></li>
  <li><a href="#vitamina-d">Vitamina D: cazul aparte al sportivilor de sală</a></li>
  <li><a href="#cum-iei">Cum iei produsele, după etichetă</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="care">Care sunt cele mai bune vitamine pentru sportivi</h2>
<p>Nu există o vitamină „cea mai bună” pentru sportivi; există vitamine cu roluri recunoscute oficial în procese de care depinde efortul. Tabelul redă mențiunile de sănătate autorizate în UE, în formularea din ${REG}, și cantitățile de pe etichetele noastre.</p>
${table(['Vitamina', 'Mențiunea autorizată (text oficial)', 'Pe etichetele noastre'], [
  ['B1 (tiamină)', '„Tiamina contribuie la metabolismul energetic normal”', 'Daily Vitamin Formula: 18,6 mg (1691% VNR)'],
  ['B2 (riboflavină)', '„Riboflavina contribuie la metabolismul energetic normal”', 'Daily Vitamin Formula: 18,6 mg (1329% VNR)'],
  ['B6', '„Vitamina B6 contribuie la metabolismul normal al proteinelor și al glicogenilor”', 'Daily Vitamin Formula: 19,6 mg (1400% VNR)'],
  ['B12', '„Vitamina B12 contribuie la formarea normală a globulelor roșii”', 'Daily Vitamin Formula: 23 µg (920% VNR)'],
  ['C', '„Vitamina C contribuie la menținerea funcționării normale a sistemului imunitar în timpul exercițiilor fizice intense și după acestea”', 'Vitamina C 1000 mg: 1000 mg pe capsulă; Daily Vitamin Formula: 650 mg'],
  ['D', '„Vitamina D contribuie la menținerea funcției normale a sistemului muscular”', 'Vitamina D3 + K2: 100 µg pe capsulă; Daily Vitamin Formula: 5 µg (100% VNR)'],
  ['E', '„Vitamina E contribuie la protejarea celulelor împotriva stresului oxidativ”', 'Daily Vitamin Formula: 6 mg (50% VNR)'],
])}
<p>Două condiții fac parte din mențiuni. Prima: doza zilnică trebuie să aducă minimum 15% din valoarea nutrițională de referință (VNR) din ${REG1169}. A doua, doar la vitamina C și efort: efectul se obține la un consum zilnic de 200 mg, în plus față de aportul zilnic recomandat.</p>
<p>„Funcție normală” nu înseamnă mai multă forță sau rezistență. Mențiunile despre <a href="/blogs/news/vitamina-d-imunitate-ce-spune-ue">sistemul imunitar</a> le-am tratat separat.</p>

${productBox(DVF, 'Supliment alimentar pentru adulți: un plic pe zi, cu 12 vitamine și 8 minerale declarate pe etichetă. Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.', 'Vezi Daily Vitamin Formula')}

<h2 id="nevoie">Au nevoie sportivii de mai multe vitamine?</h2>
<p>Uneori: cine mănâncă suficient și variat își acoperă, de regulă, vitaminele din mâncare. O recenzie despre vitaminele B și efort a concluzionat că exercițiul poate crește necesarul de riboflavină și de vitamina B6, în timp ce pentru folat și B12 datele sunt limitate (${pubmed('17240780', 'Woolf și Manore, 2006')}).</p>
<p>Aceeași recenzie spune cui i se potrivește un multivitamin: sportivilor cu alimentație săracă, mai ales celor care își restrâng caloriile sau elimină grupe întregi de alimente. În practică: diete cu puține calorii, diete fără carne sau lactate, mese sărite.</p>
<p>Consensul Comitetului Internațional Olimpic cere o evaluare nutrițională completă înainte de orice supliment și trece corectarea deficitelor de micronutrienți printre folosirile justificate (${pubmed('29540367', 'Maughan și colab., 2018')}).</p>

<h2 id="complex">Complex de vitamine sau capsule separate</h2>
<p>Un complex de vitamine pentru sportivi are rost când vrei acoperire largă; capsulele separate, când îți lipsește un singur nutrient, confirmat de medic.</p>
<ul>
  <li><strong>Complexul:</strong> un plic de <a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a> are 12 vitamine și 8 minerale. Vitaminele B și C sunt mult peste VNR, vitaminele A și E, la 50%, iar vitamina D, la 100% (5 µg).</li>
  <li><strong>Capsulele separate:</strong> o capsulă de <a href="/products/vitamin-c-1000-80-caps">Vitamina C 1000 mg</a> are 1250% din VNR, iar una de <a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a> are 100 µg de vitamina D3, de 20 de ori cantitatea din plic (calcul).</li>
</ul>
<p>Greșeala frecventă este să le iei pe toate: plicul și capsula de vitamina C, în aceeași zi, fac 1650 mg (calcul). Cum compari două formule este în ghidul <a href="/blogs/news/multivitamine-plicuri-alegi-formula-zilnica">multivitamine în plicuri</a>.</p>

<h2 id="limite">Limitele superioare: unde te oprești</h2>
<p>La vitamine, mai mult nu înseamnă mai bine: pentru unele există un nivel maxim tolerabil, stabilit de Autoritatea Europeană pentru Siguranța Alimentară (EFSA). Spunem deschis unde stau produsele noastre.</p>
<ul>
  <li><strong>Vitamina B6.</strong> În 2023, EFSA a stabilit pentru adulți o limită superioară de 12 mg pe zi, pornind de la neuropatia periferică apărută la aporturi mari (${pubmed('37207271', 'EFSA, 2023')}). Un plic de Daily Vitamin Formula are 19,6 mg, deci este peste această limită. Nu îl combina cu alte produse cu B6 și discută cu medicul dacă vrei să îl iei mult timp.</li>
  <li><strong>Vitamina D.</strong> Limita superioară pentru adulți este de 100 µg pe zi, din toate sursele (${pubmed('37560437', 'EFSA, 2023')}). O capsulă de Vitamina D3 + K2 are exact 100 µg; de aceea doza de pe etichetă este o capsulă o dată la 2 zile.</li>
  <li><strong>Vitaminele C și E în doze mari.</strong> Într-un studiu pe 54 de tineri, 1000 mg de vitamina C și 235 mg de vitamina E pe zi, timp de 11 săptămâni de antrenament de anduranță, nu au schimbat creșterea VO2max, dar au atenuat markeri ai adaptării celulare din mușchi (${pubmed('24492839', 'Paulsen și colab., 2014')}). Detalii despre doză, în <a href="/blogs/news/vitamina-c-sportivi-doza-ce-spune-ue">vitamina C pentru sportivi</a>.</li>
</ul>
<p>Zincul nu este vitamină, dar se cumpără des împreună cu ele: capsula noastră de citrat de zinc are 40 mg, peste limita superioară EFSA de 25 mg pe zi. Detalii, în <a href="/blogs/news/zinc-citrat-dozaj-optim-zinc-imunitate-evaluare">doza zilnică de zinc</a>.</p>

<h2 id="vitamina-d">Vitamina D: cazul aparte al sportivilor de sală</h2>
<p>Vitamina D lipsește des la sportivi, mai ales iarna și la cei care se antrenează în sală. O meta-analiză a 23 de studii, cu 2.313 sportivi, a găsit niveluri insuficiente la 56% dintre ei; riscul a fost mai mare iarna și primăvara și la sporturile de interior (${pubmed('25277808', 'Farrokhyar și colab., 2015')}).</p>
<p>Nivelul de 25(OH)D îl cere și îl interpretează medicul. Ce se știe despre mușchi am rezumat în <a href="/blogs/news/vitamina-d-functia-musculara-sportivi">vitamina D și funcția musculară la sportivi</a>.</p>

<h2 id="cum-iei">Cum iei produsele, după etichetă</h2>
<p>Fiecare produs se ia în doza de pe eticheta lui; nutrienții care apar în două produse se adună.</p>
<ul>
  <li><strong>Daily Vitamin Formula:</strong> un plic pe zi (5 tablete și o capsulă), în timpul mesei, de preferință dimineața.</li>
  <li><strong>Vitamina D3 + K2:</strong> o capsulă o dată la 2 zile, de preferat la o masă care conține grăsimi. Conține soia; dacă urmezi un tratament anticoagulant, discută cu medicul.</li>
  <li><strong>Vitamina C 1000 mg:</strong> o capsulă pe zi, de preferat în timpul mesei.</li>
</ul>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). Restul gamei este în colecția <a href="/collections/vitamine-si-minerale">vitamine și minerale</a>.</p>

${productBox(D3, 'O capsulă are 100 µg (4000 UI) de vitamina D3 și 100 µg de vitamina K2 MK-7. Doza de pe etichetă: o capsulă o dată la 2 zile. Conține soia. Copiii și femeile însărcinate sau care alăptează, doar cu avizul medicului.', 'Vezi Vitamina D3 + K2')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care sunt cele mai bune vitamine pentru sportivi?</h3>
<p>Cele care îți lipsesc. Mențiunile autorizate în UE legate de efort privesc vitaminele B, vitamina C și vitamina D. Dacă mănânci variat și suficient, s-ar putea să nu ai nevoie de niciun supliment.</p>
<h3>Ce complex de vitamine pentru sportivi alegi?</h3>
<p>Unul care declară cantitatea și procentul din VNR pentru fiecare vitamină. Verifică vitamina B6 și vitamina D față de limitele superioare și nu îl dubla cu capsule separate.</p>
<h3>Pot lua multivitamine și vitamina D în aceeași zi?</h3>
<p>Doar cu avizul medicului, dacă vorbim de produsele noastre: pagina Vitaminei D3 + K2 cere să nu o combini cu alte suplimente cu vitamina D, iar plicul mai aduce 5 µg.</p>
<h3>Vitamina C în doze mari: are rost la antrenament?</h3>
<p>Mențiunea autorizată pentru efort intens cere doar 200 mg în plus față de aportul zilnic recomandat. Un studiu cu 1000 mg pe zi, împreună cu vitamina E (${pubmed('24492839', 'Paulsen și colab., 2014')}), nu a găsit un avantaj la testele de performanță.</p>`;

const SOURCES = sources([
  src('Woolf K, Manore MM. B-vitamins and exercise: does exercise alter requirements? Int J Sport Nutr Exerc Metab. 2006;16(5):453-84.', '17240780', '10.1123/ijsnem.16.5.453'),
  src('Maughan RJ și colab. IOC consensus statement: dietary supplements and the high-performance athlete. Br J Sports Med. 2018;52(7):439-455.', '29540367', '10.1136/bjsports-2018-099027'),
  src('Paulsen G și colab. Vitamin C and E supplementation hampers cellular adaptation to endurance training in humans: a double-blind, randomised, controlled trial. J Physiol. 2014;592(8):1887-901.', '24492839', '10.1113/jphysiol.2013.267419'),
  src('Farrokhyar F și colab. Prevalence of vitamin D inadequacy in athletes: a systematic-review and meta-analysis. Sports Med. 2015;45(3):365-78.', '25277808', '10.1007/s40279-014-0267-6'),
  src('EFSA Panel on Nutrition, Novel Foods and Food Allergens. Scientific opinion on the tolerable upper intake level for vitamin B6. EFSA J. 2023;21(5):e08006.', '37207271', '10.2903/j.efsa.2023.8006'),
  src('EFSA Panel on Nutrition, Novel Foods and Food Allergens. Scientific opinion on the tolerable upper intake level for vitamin D, including the derivation of a conversion factor for calcidiol monohydrate. EFSA J. 2023;21(8):e08145.', '37560437', '10.2903/j.efsa.2023.8145'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'multivitamine-plicuri-alegi-formula-zilnica', title: 'Multivitamine în plicuri: cum alegi o formulă zilnică', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-multivitamine-plicuri-alegi-formula-zilnica-din-sedinta-foto-produse-prime-health-instant-oats-gantera-2.jpg?v=1793885801', summary: 'Compari cantitatea și procentul din VNR pentru fiecare nutrient, forma și alergenii.' },
  { handle: 'vitamina-c-sportivi-doza-ce-spune-ue', title: 'Vitamina C pentru sportivi: doza, momentul și ce spune UE', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-vitamina-c-sportivi-doza-ce-spune-ue.jpg?v=1792123819', summary: 'Mențiunea pentru efort intens și condiția de 200 mg în plus.' },
]);

const META = {
  handle: 'vitamine-pentru-sportivi-cum-alegi',
  title: 'Vitamine pentru sportivi: cum alegi complexul după etichetă',
  seoTitle: 'Vitamine pentru sportivi: cum alegi după etichetă',
  seoDesc: 'Vitamine pentru sportivi: ce mențiuni sunt autorizate în UE, când alegi un complex și când o singură vitamină, plus limitele superioare la B6 și D.',
  summary: 'Vitaminele pentru sportivi se aleg după ce lipsește din alimentație, nu după sport: un complex cu vitaminele B, C, D și E, dacă mănânci puțin sau restrictiv, ori o singură vitamină, dacă analizele o cer. Verifici procentul din VNR și limitele superioare pentru vitamina B6 și vitamina D.',
  keyword: 'vitamine pentru sportivi',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:cum-alegi:vitamine-pentru-sportivi'],
  imageAlt: '',
  intrebariRadar: ['Care sunt cele mai bune vitamine pentru sportivi?', 'Ce complex de vitamine pentru sportivi alegi?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], [' lei', 'sursă de energie', 'energie rapidă', 'cel mai bun complex', 'imunitate mai', 'întărește'], ['garantat', 'cele mai bune', 'cel mai bun', 'energie', 'imunitate']);
