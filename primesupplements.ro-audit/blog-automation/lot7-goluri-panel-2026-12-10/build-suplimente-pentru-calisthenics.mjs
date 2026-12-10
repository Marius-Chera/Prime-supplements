// Lotul 7 (10.12.2026), extinderea a doua, nr. 90: suplimente-pentru-calisthenics.
// Întrebare obligatorie în FAQ (pusă exact): „Ce suplimente recomanzi pentru calisthenics?” + 3 variante firești.
// Regula articolelor pe sporturi: pornește de la ce cere activitatea (greutatea corpului, raport forță/greutate). Unghi propriu, diferit de
//   powerlifting (nr. 89) și CrossFit (nr. 9): proteina este pe primul loc, creatina vine cu o discuție cinstită despre kilogramul în plus,
//   gainerul și pre-workout-ul au rar rost; „magneziul” de pe mâini este cretă, nu supliment.
// Anti-dublare (Admin API, doar citire, 10.12.2026): handle liber; niciun articol cu „calisthenics” în titlu. Legate, nu repetate:
//   suplimente-pentru-sala-ce-iti-trebuie-la-inceput (publicat), cata-proteina-trebuie-zi-calcul-greutate-obiectiv (publicat),
//   gainer-pentru-masa-musculara (publicat), suplimente-pentru-powerlifting-si-haltere (lot 7, scris azi, 404 până la publicare).
//   magneziu-lichid-sau-creta-pentru-sala-diferenta (nr. 66, lot 7, apărut în folder în timpul scrierii; 404 până la publicare) – legat o dată.
// Fapte de produs (paginile publice, citite 10.12.2026; stoc din Admin API):
//   prime-whey-1000g (stoc 465): 30 g cu 150–200 ml apă sau lapte, 1–4 porții/zi; Blueberry Vanilla: 24,4 g proteine, 120,6 kcal,
//     1,3 g carbohidrați, 2,0 g grăsimi la 30 g; 33 de porții; conține lapte; nu se recomandă copiilor, în sarcină sau alăptare.
//   creatina-creapure (stoc 134, doar tubul de 300 g; 500 g are stoc 0): un ingredient; porție 5 g; 3–5 g/zi, cu suficiente lichide;
//     300 g = 60 de porții; nu se recomandă sub 18 ani, în sarcină și alăptare.
// Mențiuni (Reg. 432/2012, text RO citit azi pe publications.europa.eu/resource/celex/32012R0432): „Proteinele contribuie la creșterea masei
//   musculare”; „Proteinele contribuie la menținerea masei musculare”; „Creatina crește performanța fizică în eforturi succesive din timpul
//   exercițiilor fizice de scurtă durată și de mare intensitate” (3 g/zi).
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit integral):
//   26176615 (Sanchez-Moreno 2016: 25 de bărbați antrenați; numărul de tracțiuni corelat negativ cu masa corporală r = −0,55, cu masa
//     slabă r = −0,51 și cu masa grasă r = −0,52; fără DOI în PubMed),
//   28244782 (Sanchez-Martinez 2017: 14 practicanți de street workout; masă grasă mică, dezvoltare musculară mare, mai ales brațe și trunchi),
//   29466268 (Kotarsky 2018: 23 de bărbați, 4 săptămâni, 3 zile/săpt.; flotări progresive vs împins din culcat; 1RM a crescut în ambele grupuri).
//   Din biblioteca SURSE-PUBMED.md, recitite azi (efetch): 14636103 (Kutz 2003: 17 bărbați activi, 4 săptămâni, 30 g apoi 15 g/zi;
//     90,42 → 92,12 kg, procentul de grăsime neschimbat, apa crescută), 8828669 (Hultman 1996: 31 de bărbați; 3 g/zi aduc aceeași creștere
//     de ~20% în 28 de zile). Din bibliotecă, fără recitire: 28642676 (Jäger 2017).
// Linkuri verificate azi cu curl (200): produsele, /collections/pudra-proteica, cele trei articole publicate. 404 până la publicare:
//   suplimente-pentru-powerlifting-si-haltere.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  'La calisthenics ridici propriul corp, deci contează raportul dintre forță și greutate, nu kilogramele de pe bară.',
  'Primul supliment cu sens este o proteină din zer, doar dacă mâncarea nu acoperă necesarul de proteine.',
  'Creatina, 3–5 g pe zi, se potrivește cu seriile scurte și grele, dar poate aduce cam un kilogram de apă; hotărăști după obiectiv.',
  'Gainerul și pre-workout-ul au rar rost; „magneziul” de pe mâini este cretă, nu supliment.',
]);

const BODY = `<p><strong>Ca suplimente pentru calisthenics ai nevoie de puține lucruri: o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare, și, opțional, creatină monohidrată, 3–5 g pe zi. Pentru că ridici propriul corp, fiecare kilogram contează: creatina poate adăuga puțină greutate, iar un gainer are rar rost.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-are-sens">Ce suplimente au sens la calisthenics</a></li>
  <li><a href="#ce-cere">Ce cere antrenamentul cu greutatea corpului</a></li>
  <li><a href="#proteina">Proteina: mușchi fără kilograme inutile</a></li>
  <li><a href="#creatina">Creatina: ajutor la seriile grele, cu un kilogram în plus</a></li>
  <li><a href="#ce-nu-are-rost">Ce are rar rost: gainer, pre-workout, „magneziu” pe mâini</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-are-sens">Ce suplimente au sens la calisthenics</h2>
<p>La calisthenics au sens proteina, când lipsește din mâncare, și creatina, dacă accepți o mică diferență pe cântarul de acasă. Lista este scurtă, pentru că sarcina este propriul corp.</p>
${table(['Supliment', 'Cum se potrivește cu greutatea corpului', 'Ce scrie pe eticheta Prime Supplements'], [
  ['Proteină din zer', 'multe proteine la puține calorii; doar dacă mâncarea nu ajunge', 'Prime Whey: 24,4 g de proteine și 120,6 kcal la 30 g (Blueberry Vanilla)'],
  ['Creatină monohidrată', 'utilă la serii scurte și grele; poate adăuga apă în corp', 'Creatină Creapure®: 3–5 g pe zi, cu suficiente lichide'],
  ['Gainer', 'rar: caloriile în plus înseamnă kilograme de ridicat', 'îl folosești doar dacă nu reușești să mănânci destul'],
  ['Pre-workout', 'opțional; antrenamentul de tehnică nu îl cere', 'alegi după cafeina de pe etichetă'],
])}

${productBox(WHEY, 'Concentrat proteic din zer: 24,4 g de proteine și 120,6 kcal la porția de 30 g (aroma Blueberry Vanilla). 1–4 porții pe zi, după câte proteine ai deja din mese. Conține lapte.', 'Vezi Prime Whey 1 kg')}

<h2 id="ce-cere">Ce cere antrenamentul cu greutatea corpului</h2>
<p>Calisthenics cere forță raportată la greutatea ta: tracțiuni, flotări, împins la paralele și poziții statice în care îți ții tot corpul. Nu adaugi discuri; schimbi pârghia și varianta exercițiului.</p>
<p>Greutatea corporală se vede direct în rezultat. Un studiu pe 25 de bărbați antrenați a găsit că numărul de tracțiuni scade odată cu masa corporală (corelație r = −0,55) și cu masa grasă (r = −0,52) (${pubmed('26176615', 'Sanchez-Moreno și colab., 2016')}). Este o corelație pe un lot mic, nu o regulă pentru fiecare om.</p>
<p>O descriere a 14 practicanți de street workout arată același tablou: masă grasă mică și dezvoltare musculară mare, mai ales la brațe și trunchi (${pubmed('28244782', 'Sanchez-Martinez și colab., 2017')}). De aici vine logica suplimentelor: mușchi da, balast nu.</p>

<h2 id="proteina">Proteina: mușchi fără kilograme inutile</h2>
<p>Proteina este primul supliment la care te gândești la calisthenics, dar numai ca să completezi mesele. Antrenamentul cu greutatea corpului dezvoltă forța ca orice antrenament cu rezistență: într-un studiu pe 23 de bărbați, 4 săptămâni de flotări cu variante tot mai grele au crescut forța maximă la împinsul din culcat; ea a crescut și în grupul care s-a antrenat clasic, cu bara (${pubmed('29466268', 'Kotarsky și colab., 2018')}).</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă recomandă 1,4–2,0 g de proteine pe kg corp pe zi pentru cei care se antrenează, în porții de 20–40 g (${pubmed('28642676', 'Jäger și colab., 2017')}). La 70 kg, asta înseamnă 98–140 g pe zi (calcul aproximativ). Calculul pentru greutatea ta este în articolul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>
<p>O porție de 30 g de <a href="/products/prime-whey-1000g">Prime Whey</a> are 24,4 g de proteine, 1,3 g de carbohidrați și 2,0 g de grăsimi la aroma Blueberry Vanilla, conform etichetei: multe proteine, puține calorii pe lângă. Din ${REG}: „Proteinele contribuie la creșterea masei musculare” și „Proteinele contribuie la menținerea masei musculare”. Celelalte variante sunt în colecția <a href="/collections/pudra-proteica">Proteine</a>.</p>

<h2 id="creatina">Creatina: ajutor la seriile grele, cu un kilogram în plus</h2>
<p>Creatina se potrivește cu seriile scurte și grele din calisthenics, dar vine cu un compromis: poate crește puțin greutatea corporală. Mențiunea autorizată în UE spune: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, la un consum zilnic de 3 g, la adulții care fac exerciții de mare intensitate (${REG}).</p>
<p>Partea cu greutatea: într-un studiu pe 17 bărbați activi, 4 săptămâni de creatină în doze mari (30 g, apoi 15 g pe zi) au dus greutatea medie de la 90,4 la 92,1 kg; procentul de grăsime a rămas neschimbat, iar apa din corp a crescut (${pubmed('14636103', 'Kutz și Gunter, 2003')}). Dozele de acolo sunt mult peste cele de pe etichetă.</p>
<p>Nu ai nevoie de o fază de încărcare: un studiu clasic a arătat că 3 g pe zi aduc creatina din mușchi la același nivel în aproximativ 28 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}). Pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a> scrie 3–5 g pe zi, cu suficiente lichide.</p>
<p>Cum hotărăști: dacă lucrezi tracțiuni cu greutate adăugată și serii grele, creatina are sens. Dacă obiectivul tău sunt pozițiile statice, unde fiecare kilogram se simte, încearc-o o lună și compară. Nu avem date despre cum afectează ea aceste poziții; nu am găsit lucrări făcute direct pe ele.</p>

<h2 id="ce-nu-are-rost">Ce are rar rost: gainer, pre-workout, „magneziu” pe mâini</h2>
<p>Gainerul, pre-workout-ul și alte pudre au rar rost la calisthenics, pentru că nu rezolvă ce cere sportul.</p>
<ul>
  <li><strong>Gainer:</strong> aduce calorii, deci greutate. Are sens doar dacă ești sub greutatea dorită și nu reușești să mănânci destul; vezi <a href="/blogs/news/gainer-pentru-masa-musculara">cum se folosește un gainer</a>.</li>
  <li><strong>Pre-workout:</strong> opțional. Cafeina nu are mențiuni de sănătate autorizate în UE, iar exercițiile de echilibru și tehnică cer mai ales odihnă și răbdare.</li>
  <li><strong>„Magneziul” de pe mâini:</strong> praful alb pentru priză este cretă de sală, nu un supliment alimentar. Nu îl vindem și nu se înghite; diferența, în <a href="/blogs/news/magneziu-lichid-sau-creta-pentru-sala-diferenta">magneziu lichid sau cretă pentru sală</a>.</li>
</ul>
<p>Dacă treci la bară și discuri, lista arată altfel; am scris-o în <a href="/blogs/news/suplimente-pentru-powerlifting-si-haltere">suplimente pentru powerlifting și haltere</a>. Pentru primele luni de antrenament, vezi <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">ce îți trebuie de fapt la început</a>.</p>

${productBox(CREA, 'Un singur ingredient: creatină monohidrată micronizată Creapure®. Porție de 5 g; doza zilnică de pe etichetă: 3–5 g, cu suficiente lichide. Nu se recomandă sub 18 ani.', 'Vezi creatina Creapure®')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru calisthenics?</h3>
<p>O proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare, și, opțional, creatină monohidrată, 3–5 g pe zi. Gainerul și pre-workout-ul au rar rost, pentru că la calisthenics ridici propriul corp.</p>
<h3>Creatina te face mai greu la tracțiuni?</h3>
<p>Poate adăuga puțină greutate, mai ales apă. Într-un studiu cu doze mari, greutatea medie a crescut cu 1,7 kg în 4 săptămâni, fără schimbarea procentului de grăsime (${pubmed('14636103', 'Kutz și Gunter, 2003')}). La 3–5 g pe zi, urmărește singur cum te simți la bară.</p>
<h3>Câtă proteină îți trebuie dacă faci calisthenics?</h3>
<p>Poziția ISSN indică 1,4–2,0 g pe kg corp pe zi pentru cei care se antrenează. Întâi aduni proteinele din mese; pudra acoperă doar diferența.</p>
<h3>Ai nevoie de suplimente ca să înveți tracțiuni sau flotări?</h3>
<p>Nu. La început contează programul, repetarea și somnul. Un supliment are sens abia când mâncarea obișnuită nu îți acoperă proteinele.</p>`;

const SOURCES = sources([
  'Sanchez-Moreno M și colab. Determinant factors of pull-up performance in trained athletes. J Sports Med Phys Fitness. 2016;56(7-8):825-33. <a href="https://pubmed.ncbi.nlm.nih.gov/26176615/" rel="noopener">PubMed 26176615</a>',
  src('Sanchez-Martinez J și colab. Morphological characteristics of Street Workout practitioners. Nutr Hosp. 2017;34(1):122-127.', '28244782', '10.20960/nh.987'),
  src('Kotarsky CJ și colab. Effect of Progressive Calisthenic Push-up Training on Muscle Strength and Thickness. J Strength Cond Res. 2018;32(3):651-659.', '29466268', '10.1519/JSC.0000000000002345'),
  'Kutz MR, Gunter MJ. Creatine monohydrate supplementation on body weight and percent body fat. J Strength Cond Res. 2003;17(4):817-21. <a href="https://pubmed.ncbi.nlm.nih.gov/14636103/" rel="noopener">PubMed 14636103</a>',
  src('Hultman E și colab. Muscle creatine loading in men. J Appl Physiol. 1996;81(1):232-7.', '8828669', '10.1152/jappl.1996.81.1.232'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta și împarți pe 3–5 mese.' },
  { handle: 'suplimente-pentru-sala-ce-iti-trebuie-la-inceput', title: 'Suplimente pentru sală: ce îți trebuie de fapt la început', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-4.jpg?v=1795896000', summary: 'O proteină din zer și creatina monohidrată; restul depinde de alimentație.' },
]);

const META = {
  handle: 'suplimente-pentru-calisthenics',
  title: 'Suplimente pentru calisthenics: ce are sens și ce nu',
  seoTitle: 'Suplimente pentru calisthenics: ce are sens și ce nu',
  seoDesc: 'Suplimente pentru calisthenics: proteină din zer la nevoie, creatină 3–5 g opțional. De ce contează greutatea corpului și de ce gainerul are rar rost.',
  summary: 'Pentru calisthenics ai nevoie de puține suplimente: o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare, și, opțional, creatină monohidrată, 3–5 g pe zi. Pentru că ridici propriul corp, creatina poate adăuga puțină greutate, iar un gainer are rar rost.',
  keyword: 'suplimente pentru calisthenics',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-calisthenics'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru calisthenics?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'arzător', ' lei', 'îngraș', 'dopaj', 'steroi'], ['garantat', 'cel mai bun']);
