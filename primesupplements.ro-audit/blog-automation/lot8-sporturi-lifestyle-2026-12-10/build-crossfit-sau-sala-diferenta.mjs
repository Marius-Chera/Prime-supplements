// Lotul 8 (10.12.2026), nr. 2: articol NOU „CrossFit sau sală: diferențe de antrenament și de alimentație”.
// Căutări Google RO: „crossfit sau sală”, „crossfit vs fitness”.
// Dubluri verificate (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „crossfit sau” / „vs fitness” în titlu.
//   Articole apropiate, doar legate: suplimente-pentru-crossfit (lot 7), suplimente-pentru-masa-musculara (lot 6), creatina-monohidrat-sau-alte-forme (lot 6).
//   Unghiul de aici: comparația dintre cele două feluri de antrenament și ce schimbă fiecare în farfurie.
// CrossFit® este marcă înregistrată: numele apare doar ca denumire a tipului de antrenament; notă sub primul paragraf. LesMills® din titlul unui
//   studiu NU se pomenește în text (marcă străină); studiul e descris ca „un program de clase de fitness pe muzică”.
// Fapte de produs (Admin API / pagina publică, 10.12.2026; ACTIVE, cu stoc):
//   creatina-creapure (134): un singur ingredient, porție 5 g, 3–5 g pe zi, cu suficiente lichide; nu sub 18 ani, sarcină, alăptare.
//   prime-whey-1000g (465): 30 g cu 150–200 ml apă sau lapte; 24,4 g proteine, 120,6 kcal (Blueberry Vanilla); 1–4 porții/zi; 33 de porții.
// Mențiuni (Reg. 432/2012): creatina – eforturi succesive, scurtă durată, mare intensitate, 3 g/zi, adulți; proteinele – creșterea masei musculare.
// Studii verificate azi cu esummary + efetch (rezumat citit): 34437368 (Hollerbach 2021: 85 de studenți, 8 săptămâni, 2 ori pe săptămână,
//   CrossFit vs. greutăți tradiționale – ambele au crescut rezistența musculară, fără diferențe între grupuri), 33555670 (Hamdouni 2022: sedentari,
//   16 săptămâni, 5 sesiuni/săptămână, trei programe randomizate – CrossFit și antrenamentul tradițional recomandate pentru forță; viteza a crescut la
//   CrossFit abia la 16 săptămâni, la antrenamentul tradițional deloc), 37046275 (Serafim 2023: 28 de studii; antrenamentul de forță tradițional
//   cel mai sigur, strongman cel mai puțin; incidența 0,21–18,9 la 1000 de ore), 40471841 (Martinho 2025: carbohidrați sub recomandări, dietele
//   bogate în carbohidrați au avut efect pozitiv). Din bibliotecă: 28615996 (Kreider 2017).
// Poza propusă: sedinta-foto-sala-antrenament-presa-piept-1.jpg (imageAlt mai jos).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };

const SHORT = shortBox([
  'CrossFit amestecă forța, gimnastica și cardio în sesiuni scurte și intense, în grup; sala clasică lucrează pe grupe musculare, cu pauze lungi și progres măsurat pe kilograme.',
  'În comparațiile directe pe începători, ambele au crescut forța și rezistența musculară.',
  'La CrossFit ai nevoie de mai mulți carbohidrați în zilele de antrenament; la sală, totalul de proteine și caloriile zilei cântăresc cel mai mult.',
  'Creatina și proteina din zer au același rost în ambele.',
]);

const BODY = `<p><strong>CrossFit sau sală: diferența principală este formatul. CrossFit înseamnă sesiuni scurte și intense, în grup, care amestecă forța, gimnastica și cardio; sala clasică înseamnă exerciții pe grupe musculare, cu pauze lungi și progres în kilograme. Ambele cresc forța; alimentația diferă mai ales la carbohidrați.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. CrossFit® este marcă înregistrată a deținătorului ei; aici folosim numele doar ca denumire a tipului de antrenament, fără nicio legătură cu marca.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#diferente">Diferențele dintre CrossFit și sală</a></li>
  <li><a href="#rezultate">Ce au găsit studiile care le compară</a></li>
  <li><a href="#siguranta">Accidentările: ce știm</a></li>
  <li><a href="#alimentatie">Alimentația: ce se schimbă</a></li>
  <li><a href="#suplimente">Suplimentele: aceleași două</a></li>
  <li><a href="#cum-alegi">Cum alegi între ele</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="diferente">Diferențele dintre CrossFit și sală</h2>
<p>CrossFit și sala clasică diferă prin felul în care e construit antrenamentul: CrossFit urmărește formă fizică generală, sala clasică urmărește mai ales forța și masa musculară, pe rând, grupă cu grupă.</p>
${table(['', 'CrossFit', 'Sală clasică (forță, culturism)'], [
  ['Durata efortului intens', 'antrenamentul zilei durează de obicei 5–20 de minute', 'serii de 30–60 de secunde, cu pauze de 1–3 minute'],
  ['Exercițiile', 'cu greutăți, cu propriul corp și cardio, în aceeași sesiune', 'pe grupe musculare, cu greutăți libere și aparate'],
  ['Cum progresezi', 'timp mai bun, mai multe repetări, mișcări noi', 'mai multe kilograme sau repetări la același exercițiu'],
  ['Cu cine', 'în grup, cu antrenor la fiecare sesiune', 'de obicei singur sau cu un antrenor personal'],
  ['Programul', 'se schimbă aproape zilnic', 'același plan câteva săptămâni la rând'],
  ['Pulsul', 'ridicat aproape toată sesiunea', 'crește în serii, scade în pauze'],
])}
<p>Ce suplimente au rost la acest tip de antrenament, pe larg, în articolul despre <a href="/blogs/news/suplimente-pentru-crossfit">suplimente pentru CrossFit</a>, care pornește tot de la ce cere efortul.</p>

${productBox(CREA, 'Un singur ingredient: creatină monohidrată micronizată Creapure®. Porție de 5 g; doza zilnică de pe etichetă: 3–5 g, cu suficiente lichide. Nu se recomandă sub 18 ani.', 'Vezi creatina Creapure®')}

<h2 id="rezultate">Ce au găsit studiile care le compară</h2>
<p>Studiile care compară direct CrossFit cu sala clasică sunt puține și mici, iar ce au găsit este că ambele funcționează la începători. Un studiu pe 85 de studenți, cu două antrenamente pe săptămână timp de 8 săptămâni, a comparat o clasă de CrossFit cu una de greutăți tradiționale: ambele grupuri au făcut mai multe flotări și genuflexiuni la final, fără diferențe între ele (${pubmed('34437368', 'Hollerbach și colab., 2021')}).</p>
<p>Alt studiu a împărțit aleatoriu persoane sedentare în trei programe, cu 5 sesiuni pe săptămână timp de 16 săptămâni. Forța a crescut la fiecare 8 săptămâni atât la CrossFit, cât și la antrenamentul tradițional; viteza a crescut la CrossFit abia la final, iar la antrenamentul tradițional nu s-a schimbat (${pubmed('33555670', 'Hamdouni și colab., 2022')}). Limita: grupuri mici, oameni neantrenați, fără date despre masa musculară la sportivi avansați.</p>

<h2 id="siguranta">Accidentările: ce știm</h2>
<p>La accidentări, antrenamentul clasic de forță a ieșit cel mai sigur într-o recenzie sistematică a 28 de studii, iar strongman cel mai puțin sigur; incidența raportată în studii a variat între 0,21 și 18,9 accidentări la 1000 de ore (${pubmed('37046275', 'Serafim și colab., 2023')}). Autorii notează că puține studii au fost de calitate bună, deci concluzia se generalizează greu.</p>
<p>Practic, riscul scade în ambele cazuri cu tehnică învățată corect, greutăți crescute treptat și un antrenor care te corectează. La CrossFit, atenție mai ales la exercițiile tehnice făcute obosit, la final de sesiune.</p>

<h2 id="alimentatie">Alimentația: ce se schimbă</h2>
<p>Alimentația diferă mai ales la carbohidrați: CrossFit cere mai mulți, pentru că sesiunea e intensă de la un capăt la altul, în timp ce la sală totalul de proteine și caloriile zilei cântăresc cel mai mult.</p>
<p>O recenzie din 2025 a 49 de studii a găsit că practicanții de CrossFit mănâncă de obicei mai puțini carbohidrați decât se recomandă sportivilor, iar dietele bogate în carbohidrați au avut un efect pozitiv asupra performanței (${pubmed('40471841', 'Martinho și colab., 2025')}). Concret: în zilele cu antrenament, pâine, orez, cartofi, paste sau fructe la fiecare masă, plus o gustare cu 1–2 ore înainte.</p>
<ul>
  <li><strong>La CrossFit:</strong> carbohidrați la mesele dinaintea antrenamentului, proteine la fiecare masă, apă în timpul sesiunii.</li>
  <li><strong>La sală, pentru masă musculară:</strong> un mic surplus de calorii și proteine suficiente; detalii în <a href="/blogs/news/suplimente-pentru-masa-musculara">suplimente pentru masă musculară</a>.</li>
  <li><strong>La amândouă:</strong> proteinele zilei împărțite în 3–5 mese, de câte 20–40 g.</li>
</ul>

<h2 id="suplimente">Suplimentele: aceleași două</h2>
<p>Suplimentele cu sens sunt aceleași la CrossFit și la sală: creatina monohidrată și o proteină din zer, când mâncarea nu ajunge. Ce se schimbă e doar contextul.</p>
<p><strong>Creatina</strong> are o mențiune autorizată în UE care descrie chiar efortul din ambele: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, la un consum zilnic de 3 g, la adulții care fac exerciții de mare intensitate (${REG}). Poziția Societății Internaționale de Nutriție Sportivă notează că creatina monohidrată a fost bine tolerată la persoane sănătoase (${pubmed('28615996', 'Kreider și colab., 2017')}). Pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a>: 3–5 g pe zi, zilnic, și în zilele fără antrenament. Formele de creatină sunt comparate în <a href="/blogs/news/creatina-monohidrat-sau-alte-forme">creatină monohidrat sau alte forme</a>.</p>
<p><strong>Proteina din zer</strong> completează mesele. O porție de 30 g de <a href="/products/prime-whey-1000g">Prime Whey</a> are 24,4 g de proteine și 120,6 kcal (Blueberry Vanilla), conform etichetei. „Proteinele contribuie la creșterea masei musculare” (${REG}). Toate variantele de creatină sunt în colecția <a href="/collections/creatina">Creatină</a>.</p>

<h2 id="cum-alegi">Cum alegi între ele</h2>
<p>Alegi antrenamentul la care mergi constant: pentru cei mai mulți oameni, regularitatea contează mai mult decât formatul.</p>
<ul>
  <li><strong>CrossFit</strong> se potrivește dacă îți place grupul, varietatea și un antrenor care îți spune ce faci în fiecare zi.</li>
  <li><strong>Sala clasică</strong> se potrivește dacă vrei masă musculară sau forță maximă, un program fix și ritmul tău.</li>
  <li><strong>Amândouă:</strong> mulți fac 2 sesiuni de forță la sală și 1–2 de CrossFit pe săptămână; păstrează măcar o zi de pauză completă.</li>
</ul>

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine în porția de 30 g (Blueberry Vanilla), conform etichetei. Se amestecă în 150–200 ml de apă sau lapte; 1–4 porții pe zi.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>CrossFit sau sală: ce e mai bine?</h3>
<p>Niciunul nu e mai bun pentru toată lumea. Pentru formă fizică generală și varietate, CrossFit; pentru masă musculară și forță maximă, sala clasică. Într-un studiu pe 85 de studenți, ambele au crescut rezistența musculară, fără diferențe între ele (${pubmed('34437368', 'Hollerbach și colab., 2021')}).</p>
<h3>CrossFit vs fitness: care e diferența?</h3>
<p>„Fitness” înseamnă în general antrenament la sală, pe aparate și cu greutăți, în ritmul tău. CrossFit este un format anume, cu sesiuni scurte și intense, în grup, care amestecă forța, gimnastica și cardio.</p>
<h3>Pui masă musculară la CrossFit?</h3>
<p>Da, mai ales la început, dacă mănânci suficiente proteine și calorii. Pentru creștere maximă de masă musculară, un program de sală clasic, cu progres pe fiecare grupă, este mai direct.</p>
<h3>Se mănâncă diferit la CrossFit față de sală?</h3>
<p>Diferența principală e la carbohidrați: la CrossFit ai nevoie de mai mulți în zilele de antrenament. Proteinele zilei și apa rămân la fel de importante în ambele.</p>
<h3>Creatina are rost și la CrossFit, și la sală?</h3>
<p>Da. Mențiunea autorizată în UE se referă la eforturi scurte, intense și repetate, adică exact ce faci în ambele, la 3 g pe zi. Pe eticheta Creatinei Creapure® doza este 3–5 g pe zi.</p>`;

const SOURCES = sources([
  src('Hollerbach BS și colab. Muscular Strength, Power, and Endurance Adaptations after Two Different University Fitness Classes. Sports (Basel). 2021;9(8):107.', '34437368', '10.3390/sports9080107'),
  src('Hamdouni H și colab. Effect of three fitness programs on strength, speed, flexibility and muscle power on sedentary subjects. J Sports Med Phys Fitness. 2022;62(1):25-38.', '33555670', '10.23736/S0022-4707.21.12086-9'),
  src('Serafim TT și colab. Which resistance training is safest to practice? A systematic review. J Orthop Surg Res. 2023;18(1):296.', '37046275', '10.1186/s13018-023-03781-x'),
  src('Martinho DV și colab. Nutrition in CrossFit® – scientific evidence and practical perspectives: a systematic scoping review. J Int Soc Sports Nutr. 2025;22(1):2509674.', '40471841', '10.1080/15502783.2025.2509674'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-pentru-forta', title: 'Suplimente pentru forță: ce are dovezi și ce nu', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-kettlebell-prime-whey_f89447f1-d502-459f-8f8d-355f57bd2c30.jpg?v=1796917958', summary: 'Creatina și proteina au cele mai multe dovezi; restul adaugă puțin peste un program bun.' },
  { handle: 'suplimente-pentru-masa-musculara', title: 'Suplimente pentru masă musculară: ce are dovezi și în ce ordine', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-sportiv-prime-whey-3.jpg?v=1796654831', summary: 'Proteina din zer și creatina monohidrată, după antrenament progresiv și surplus caloric.' },
]);

const META = {
  handle: 'crossfit-sau-sala-diferenta',
  title: 'CrossFit sau sală: diferențe de antrenament și de alimentație',
  seoTitle: 'CrossFit sau sală: diferențe și ce mănânci',
  seoDesc: 'CrossFit sau sală: cum diferă antrenamentul, ce au găsit studiile care le compară, ce schimbi în alimentație și de ce creatina și proteina rămân aceleași.',
  summary: 'Diferența dintre CrossFit și sală este formatul: CrossFit înseamnă sesiuni scurte și intense, în grup, cu forță, gimnastică și cardio, iar sala clasică înseamnă exerciții pe grupe musculare, cu pauze lungi și progres în kilograme. Ambele cresc forța; la CrossFit ai nevoie de mai mulți carbohidrați în zilele de antrenament.',
  keyword: 'CrossFit sau sală',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:comparatie:crossfit-sau-sala'],
  imageAlt: 'Sportiv care face împins la aparatul pentru piept, într-o sală de forță cu aparate și gantere',
  intrebariRadar: ['CrossFit sau sală: ce e mai bine?', 'CrossFit vs fitness: care e diferența?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'arzător', ' lei', 'refacere', 'energie', 'sursă de', 'fără gluten'], ['garantat', 'refacere', 'energie']);
