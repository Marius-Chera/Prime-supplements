// Lotul 7 (10.12.2026), extinderea a doua, nr. 91: suplimente-pentru-yoga-si-pilates.
// Întrebare obligatorie în FAQ (pusă exact): „Ce suplimente recomanzi pentru yoga și pilates?” + 3 variante firești.
// Regula articolelor pe sporturi: pornește de la ce cere activitatea (intensitate mică, mobilitate) și spune cinstit că e nevoie de foarte
//   puțin și că mâncarea obișnuită ajunge de cele mai multe ori. Creatina, pre-workout-ul și băuturile cu carbohidrați: „nu au rost aici”.
//   Fără nicio mențiune despre relaxare, stres, somn, flexibilitate sau articulații (nu există mențiuni autorizate pentru ele).
// Anti-dublare (Admin API, doar citire, 10.12.2026): handle liber; singurul articol cu „yoga” în titlu este unul nepublicat despre tricouri.
//   Legate, nu repetate: magneziu-seara-somn-il-iei-doza (publicat), cata-proteina-trebuie-zi-calcul-greutate-obiectiv (publicat),
//   vitamina-d3-k2-cum-alegi (lot 6, programat 18.12, 404 până atunci), ce-mananci-inainte-si-dupa-antrenament (lot 5, programat 11.12),
//   electroliti-ce-sunt-cand-se-iau (lot 7, nepublicat).
// Fapte de produs (paginile publice, citite 10.12.2026; stoc din Admin API):
//   magneziu-bisglicinat-80-caps (stoc 721): 300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat / capsulă; 3 capsule pe zi
//     (≈64,5% VNR), „sau cum îți recomandă specialistul”; 80 de capsule ≈ 26 de zile; capsulă vegetală.
//   vitamina-d3-k2 (stoc 902): 100 µg (4000 UI) D3 + 100 µg K2 MK-7 (133% VNR) / capsulă; o capsulă o dată la 2 zile, de preferat la o masă
//     cu grăsimi; 80 de capsule = 160 de zile; conține soia (natto); „a nu se consuma de către copii, femeile însărcinate sau care alăptează,
//     fără avizul medicului”; cu tratament anticoagulant, discuți cu medicul.
//   prime-whey-1000g (stoc 465): 30 g cu 150–200 ml apă sau lapte; 24,4 g proteine, 120,6 kcal (Blueberry Vanilla); „nu se recomandă copiilor
//     și femeilor în perioada de sarcină sau alăptare”; conține lapte.
//   creatina-creapure: pe pagină, „pentru adulții care fac antrenamente de mare intensitate” (folosit ca argument că nu e pentru yoga).
// Mențiuni (Reg. 432/2012, text RO citit azi pe publications.europa.eu/resource/celex/32012R0432, cuvânt cu cuvânt):
//   „Magneziul contribuie la funcționarea normală a sistemului muscular”; „Magneziul contribuie la reducerea oboselii și extenuării”;
//   „Vitamina D contribuie la menținerea funcției normale a sistemului muscular”; „Vitamina D contribuie la menținerea sănătății sistemului
//   osos”; „Proteinele contribuie la menținerea masei musculare”.
//   CONTRADICȚIE pe site: pagina vitamina-d3-k2 scrie „Vitamina D contribuie la menținerea funcției musculare normale”, alt text decât cel
//   oficial; aici e folosit textul oficial.
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit integral):
//   27433961 (Larson-Meyer 2016: 17 studii; sesiunile complete de yoga, în medie 3,3 MET, 2,9 fără o valoare extremă; cele mai multe
//     posturi și sesiuni = intensitate ușoară, sub 3 MET),
//   33992270 (de Souza Andrade 2021: 18 femei sănătoase; pilates pe saltea 1,93 kcal/min, pe reformer 2,59 kcal/min; solicitare
//     cardiovasculară mică). Calcul propriu: 60 de minute ≈ 116, respectiv ≈ 155 kcal.
//   Verificat azi, nefolosit: 32507133 (10 participanți, estimare indirectă a consumului).
//   Din biblioteca SURSE-PUBMED.md, recitite azi (efetch): 2839537 (Webb 1988: la Boston, 42,2° N, din noiembrie până în februarie
//     pielea expusă la soare nu a produs previtamina D3; la 52° N perioada ține din octombrie până în martie), 21646368 (Holick 2011: 25(OH)D ca prim test la pacienții cu risc; dovezi insuficiente pentru screening la cei fără risc),
//     26166051 (Volpe 2015: rezumatul spune doar că articolul acoperă necesarul, evaluarea statusului și aportul; textul a fost formulat
//     în consecință, fără „evaluarea e dificilă”).
//   Cifrele de proteine (0,8 g/kg sedentar; 1,2–1,6 g/kg la mișcare regulată) sunt cele din articolul nostru publicat
//     cata-proteina-trebuie-zi-calcul-greutate-obiectiv (rezumat citit azi în Admin API), cu trimitere la el, nu dintr-un studiu citit azi.
// Linkuri verificate azi cu curl (200): produsele, /collections/vitamine-si-minerale, cele două articole publicate.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const MG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };
const D3 = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1795913995' };

const SHORT = shortBox([
  'Yoga și pilatesul sunt, de cele mai multe ori, efort de intensitate mică: consumul de calorii este modest, iar mâncarea obișnuită ajunge.',
  'Niciun supliment nu este necesar pentru ele. Proteina, magneziul și vitamina D au rost doar dacă lipsesc din alimentație sau din analize.',
  'Creatina, pre-workout-ul și băuturile cu carbohidrați sunt gândite pentru efort intens; aici nu au rost.',
  'În sarcină și alăptare, citește atenționările de pe etichetă și întreabă medicul.',
]);

const BODY = `<p><strong>Suplimente pentru yoga și pilates nu îți trebuie, de cele mai multe ori, deloc: efortul are intensitate mică, iar mâncarea obișnuită și apa ajung. Au rost doar completările pentru ce lipsește din alimentație: proteine, dacă mănânci puține, magneziu, dacă aportul e mic, și vitamina D, mai ales iarna, după analize.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Tocmai de aceea spunem deschis când nu ai nevoie de ele. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce suplimente au rost la yoga și pilates</a></li>
  <li><a href="#ce-cere">Ce cer yoga și pilatesul: intensitate mică</a></li>
  <li><a href="#proteine">Proteinele: din farfurie, de obicei</a></li>
  <li><a href="#magneziu">Magneziul: ce mențiuni are și când îl iei</a></li>
  <li><a href="#vitamina-d">Vitamina D: întâi analiza</a></li>
  <li><a href="#ce-nu-are-rost">Ce nu are rost: creatină, pre-workout, carbohidrați în băutură</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce suplimente au rost la yoga și pilates</h2>
<p>La yoga și pilates au rost doar suplimentele care acoperă o lipsă din alimentație, nu unele „pentru yoga”. Activitatea în sine nu cere nimic în plus față de o zi obișnuită.</p>
${table(['Supliment', 'Are rost la yoga și pilates?', 'Ce scrie pe eticheta Prime Supplements'], [
  ['Proteină din zer', 'doar dacă mesele tale au puține proteine', 'Prime Whey: 24,4 g de proteine la 30 g (Blueberry Vanilla)'],
  ['Magneziu', 'doar dacă aportul din mâncare e mic', 'Magneziu bisglicinat: 3 capsule pe zi, aproximativ 64,5% din VNR'],
  ['Vitamina D', 'mai ales iarna, de preferat după analize', 'Vitamina D3 + K2: o capsulă o dată la 2 zile (4000 UI D3)'],
  ['Creatină', 'nu: este gândită pentru efort scurt și intens', 'pe etichetă: pentru adulții care fac antrenamente de mare intensitate'],
  ['Pre-workout, carbohidrați în băutură', 'nu: consumul unei ședințe este mic', 'nu le recomandăm aici'],
])}

${productBox(MG, 'O capsulă are 300 mg de magneziu bisglicinat și 100 mg de magneziu malat. Doza de pe etichetă: 3 capsule pe zi, aproximativ 64,5% din VNR pentru magneziu. Capsulă vegetală.', 'Vezi magneziul bisglicinat')}

<h2 id="ce-cere">Ce cer yoga și pilatesul: intensitate mică</h2>
<p>Yoga și pilatesul cer mobilitate, control și răbdare, la o intensitate de obicei mică. O recenzie sistematică a 17 studii a găsit că ședințele complete de yoga au în medie 3,3 MET și că majoritatea posturilor și a ședințelor intră la intensitate ușoară, sub 3 MET; doar câteva secvențe, cum este salutul soarelui făcut în ritm susținut, ajung la intensitate moderată sau mare (${pubmed('27433961', 'Larson-Meyer, 2016')}).</p>
<p>La pilates, un studiu pe 18 femei sănătoase a măsurat 1,93 kcal pe minut pe saltea și 2,59 kcal pe minut pe aparatul reformer, cu solicitare cardiovasculară mică (${pubmed('33992270', 'de Souza Andrade și colab., 2021')}). La acest ritm, o oră ar însemna aproximativ 116, respectiv 155 kcal (calcul din cifrele studiului). Este un singur studiu, pe un lot mic.</p>
<p>Ce înseamnă pentru farfurie: o ședință nu îți golește rezervele. Nu ai ce „reface” cu pudre; mănânci normal și bei apă.</p>

<h2 id="proteine">Proteinele: din farfurie, de obicei</h2>
<p>Proteinele pentru yoga și pilates vin, de obicei, din mâncare: ouă, lactate, carne, pește, leguminoase. Necesarul unui om care se mișcă ușor este mult sub cel al unui sportiv de forță; în ghidul nostru, reperul este de aproximativ 0,8 g pe kg corp pe zi pentru o persoană sedentară și 1,2–1,6 g/kg pentru cine se mișcă regulat. Calculul este în articolul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>
<p>O pudră are rost doar când mesele nu ajung: mănânci puțin, sari peste micul dejun sau ai o dietă cu puține surse de proteine. O porție de 30 g de <a href="/products/prime-whey-1000g">Prime Whey</a> are 24,4 g de proteine la aroma Blueberry Vanilla. Din ${REG}: „Proteinele contribuie la menținerea masei musculare”.</p>
<p>Atenție la etichetă: Prime Whey conține lapte și nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare. Dacă faci yoga prenatală, despre alimentație discuți cu medicul.</p>

<h2 id="magneziu">Magneziul: ce mențiuni are și când îl iei</h2>
<p>Magneziul are rost la yoga și pilates doar dacă mănânci puține alimente bogate în el, cum sunt semințele, nucile, leguminoasele și cerealele integrale. Mențiunile autorizate în UE sunt: „Magneziul contribuie la funcționarea normală a sistemului muscular” și „Magneziul contribuie la reducerea oboselii și extenuării” (${REG}). Nu există mențiuni autorizate despre mobilitate.</p>
<p>O recenzie despre magneziu la sportivi discută necesarul, aportul din alimentație și felul în care se evaluează nivelul din organism (${pubmed('26166051', 'Volpe, 2015')}). Pentru cineva care face efort ușor, punctul de plecare rămâne farfuria.</p>
<p>Pe eticheta <a href="/products/magneziu-bisglicinat-80-caps">Magneziului bisglicinat</a>: 3 capsule pe zi, sau cum îți recomandă specialistul, fără a depăși doza. Ora nu este fixată de etichetă; detalii în articolul <a href="/blogs/news/magneziu-seara-somn-il-iei-doza">magneziu seara sau dimineața</a>. Restul gamei este în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

<h2 id="vitamina-d">Vitamina D: întâi analiza</h2>
<p>Vitamina D nu are legătură cu yoga sau pilatesul în sine, ci cu sezonul: dacă practici în sală, iarna, pielea produce puțină. Un studiu clasic a arătat că la 42° latitudine nordică pielea nu produce vitamina D3 din noiembrie până în februarie (${pubmed('2839537', 'Webb și colab., 1988')}); România se află mai la nord de atât.</p>
<p>Un ghid de practică recomandă dozarea 25(OH)D din sânge la persoanele cu risc de deficit, nu la toată lumea (${pubmed('21646368', 'Holick și colab., 2011')}). Întreabă medicul dacă analiza are rost la tine. Din ${REG}: „Vitamina D contribuie la menținerea funcției normale a sistemului muscular” și „Vitamina D contribuie la menținerea sănătății sistemului osos”.</p>
<p><a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a> are 100 µg (4000 UI) de D3 și 100 µg de K2 pe capsulă, la o capsulă o dată la 2 zile, de preferat la o masă cu grăsimi. Eticheta spune să nu fie consumată de copii și de femeile însărcinate sau care alăptează fără avizul medicului; cu tratament anticoagulant, discuți întâi cu medicul. Cum citești o astfel de etichetă: <a href="/blogs/news/vitamina-d3-k2-cum-alegi">vitamina D3 + K2, cum alegi</a>.</p>

<h2 id="ce-nu-are-rost">Ce nu are rost: creatină, pre-workout, carbohidrați în băutură</h2>
<p>Creatina, pre-workout-ul și băuturile cu carbohidrați nu au rost pentru yoga și pilates, pentru că sunt gândite pentru alt fel de efort.</p>
<ul>
  <li><strong>Creatina:</strong> mențiunea autorizată se referă la eforturi succesive, scurte și de mare intensitate. Dacă faci și antrenament cu greutăți, o iei pentru acela, nu pentru saltea.</li>
  <li><strong>Pre-workout:</strong> cafeina nu are mențiuni de sănătate autorizate în UE, iar o ședință liniștită nu cere stimulente.</li>
  <li><strong>Carbohidrați și săruri în băutură:</strong> la o oră de efort ușor, apa ajunge. Într-o sală încălzită transpiri mai mult; bei apă înainte și după. Ce sunt sărurile minerale, în <a href="/blogs/news/electroliti-ce-sunt-cand-se-iau">electroliți: ce sunt și când se iau</a>.</li>
</ul>

${productBox(D3, 'O capsulă are 100 µg (4000 UI) de vitamina D3 și 100 µg de vitamina K2 MK-7. Doza de pe etichetă: o capsulă o dată la 2 zile. Conține soia. Nu în sarcină sau alăptare fără avizul medicului.', 'Vezi vitamina D3 + K2')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru yoga și pilates?</h3>
<p>De cele mai multe ori, niciunul: efortul are intensitate mică, iar mâncarea obișnuită și apa ajung. Proteina, magneziul și vitamina D au rost doar când lipsesc din alimentație sau, la vitamina D, când analiza o arată.</p>
<h3>Ai nevoie de proteine dacă faci doar yoga?</h3>
<p>Ai nevoie de proteine ca orice adult, dar le iei de obicei din mâncare. O pudră proteică are rost doar dacă mesele tale nu acoperă necesarul.</p>
<h3>Se ia magneziu dacă faci pilates?</h3>
<p>Doar dacă aportul din mâncare este mic. Pilatesul nu crește vizibil nevoia de magneziu, iar mențiunile autorizate privesc sistemul muscular și reducerea oboselii, nu mobilitatea.</p>
<h3>Ce mănânci înainte de yoga sau pilates?</h3>
<p>O masă obișnuită, luată din timp, ca să nu faci exercițiile cu stomacul plin; apă la îndemână. Reperele pentru mese sunt în articolul <a href="/blogs/news/ce-mananci-inainte-si-dupa-antrenament">ce mănânci înainte și după antrenament</a>.</p>`;

const SOURCES = sources([
  src('Larson-Meyer DE. A Systematic Review of the Energy Cost and Metabolic Intensity of Yoga. Med Sci Sports Exerc. 2016;48(8):1558-69.', '27433961', '10.1249/MSS.0000000000000922'),
  src('de Souza Andrade L și colab. What is the exercise intensity of Pilates? An analysis of the energy expenditure, blood lactate, and intensity of apparatus and mat Pilates sessions. J Bodyw Mov Ther. 2021;26:36-42.', '33992270', '10.1016/j.jbmt.2020.12.007'),
  src('Volpe SL. Magnesium and the Athlete. Curr Sports Med Rep. 2015;14(4):279-83.', '26166051', '10.1249/JSR.0000000000000178'),
  src('Webb AR și colab. Influence of season and latitude on the cutaneous synthesis of vitamin D3. J Clin Endocrinol Metab. 1988;67(2):373-8.', '2839537', '10.1210/jcem-67-2-373'),
  src('Holick MF și colab. Evaluation, treatment, and prevention of vitamin D deficiency: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2011;96(7):1911-30.', '21646368', '10.1210/jc.2011-0385'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'magneziu-seara-somn-il-iei-doza', title: 'Magneziu seara sau dimineața: când se ia și ce doză', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-seara-somn-il-iei-doza.jpg?v=1792059753', summary: 'Eticheta nu fixează o oră; contează doza zilnică luată constant.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta și împarți pe 3–5 mese.' },
]);

const META = {
  handle: 'suplimente-pentru-yoga-si-pilates',
  title: 'Suplimente pentru yoga și pilates: ai nevoie de ele?',
  seoTitle: 'Suplimente pentru yoga și pilates: ai nevoie de ele?',
  seoDesc: 'Suplimente pentru yoga și pilates: de cele mai multe ori, niciunul. Când au rost proteina, magneziul și vitamina D și de ce creatina nu se potrivește.',
  summary: 'Pentru yoga și pilates nu ai nevoie, de cele mai multe ori, de niciun supliment: efortul are intensitate mică, iar mâncarea obișnuită și apa ajung. Proteina, magneziul și vitamina D au rost doar dacă lipsesc din alimentație sau, la vitamina D, dacă analiza o arată.',
  keyword: 'suplimente pentru yoga și pilates',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-yoga-pilates'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru yoga și pilates?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'arzător', ' lei', 'stres', 'relax', 'anxiet', 'dureri', 'flexibilit', 'articula', 'somn mai', 'calm'], ['garantat', 'cel mai bun']);
