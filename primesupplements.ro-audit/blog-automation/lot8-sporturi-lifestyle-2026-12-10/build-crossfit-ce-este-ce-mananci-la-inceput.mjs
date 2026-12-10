// Lotul 8 (10.12.2026), nr. 1: articol NOU „Ce este CrossFit și ce mănânci când începi”.
// Căutări Google RO: „crossfit ce este”, „crossfit sport”.
// Dubluri verificate (Admin API, 10.12.2026): handle-ul nu există; singurul articol cu „crossfit” în titlu e suplimente-pentru-crossfit
//   (lot 7, programat 13.12) – doar legat, lista lui de suplimente nu se repetă. Unghiul de aici: ce este, cum arată prima lună, ce mănânci.
// CrossFit® este marcă înregistrată: numele apare doar ca denumire a tipului de antrenament; notă explicită sub primul paragraf.
//   Fără săli, cluburi, competiții, sportivi sau organizatori numiți.
// Fapte de produs (Admin API, doar citire, 10.12.2026; ACTIVE, cu stoc):
//   prime-whey-1000g (465): 30 g cu 150–200 ml apă sau lapte, 1–4 porții/zi; Blueberry Vanilla: 24,4 g proteine, 120,6 kcal, 1,3 g carbohidrați / 30 g;
//     33 de porții; alergen lapte; nu se recomandă copiilor, în sarcină sau alăptare.
//   crema-de-orez-tort-de-ciocolata (138): aliment; 45 g cu 150–200 ml apă sau lapte rece; 155,8 kcal, 32,6 g glucide, 4,2 g proteine / 45 g;
//     22 de porții; poate conține urme de lapte, ou, soia, grâu, pește.
// Mențiuni (Reg. 432/2012): „Proteinele contribuie la creșterea masei musculare” / „la menținerea masei musculare”.
// Studii verificate azi cu esummary + efetch (rezumat citit): 29484512 (Claudino 2018: 31 de articole în recenzie, 4 în meta-analiză, doar 2 cu nivel
//   înalt de dovezi; fără rezultate semnificative în meta-analiză; date preliminare: sentiment de comunitate, satisfacție, motivație),
//   33322981 (Rodríguez 2022: 25 de studii, 12.079 de practicanți, prevalența medie a accidentărilor 35,3%, 0,2–18,9 la 1000 de ore; umăr 26%,
//   coloană 24%, genunchi 18%; similar cu haltere și powerlifting; lipsa supravegherii antrenorului printre factorii de risc),
//   40471841 (Martinho 2025: 49 de studii; carbohidrații sub recomandări, proteinele adecvate; dietele bogate în carbohidrați au avut efect pozitiv),
//   28642676 (Jäger 2017, bibliotecă: 1,4–2,0 g/kg/zi, 20–40 g la 3–4 ore).
// Calcul propriu (marcat în text): 70 kg × 1,4–2,0 = 98–140 g proteine pe zi.
// Poza propusă: sedinta-foto-sala-franghii-cluster-1.jpg (imageAlt mai jos).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };
const RICE = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };

const SHORT = shortBox([
  'CrossFit este un tip de antrenament funcțional de intensitate mare, care combină exerciții cu greutăți, exerciții cu propriul corp și efort cardio în aceeași sesiune.',
  'La început contează tehnica, un antrenor care te corectează și 2–3 antrenamente pe săptămână, nu greutatea de pe bară.',
  'Mâncarea de bază: proteine la fiecare masă și destui carbohidrați în zilele de antrenament.',
  'O pudră proteică sau crema de orez doar te ajută să ajungi la cifrele zilei când mesele nu ajung.',
]);

const BODY = `<p><strong>Ce este CrossFit: un antrenament funcțional de intensitate mare, care pune în aceeași sesiune exerciții cu greutăți, exerciții cu propriul corp și efort cardio, de obicei în grup și contra cronometru. La început mănânci simplu: proteine la fiecare masă, carbohidrați înainte de antrenament și apă; suplimentele vin abia după.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sportivi. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceeași masă o faci și din mâncare obișnuită. CrossFit® este marcă înregistrată a deținătorului ei; aici folosim numele doar ca denumire a tipului de antrenament, fără nicio legătură cu marca.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este CrossFit, pe scurt</a></li>
  <li><a href="#prima-luna">Cum arată prima lună</a></li>
  <li><a href="#ce-spun-studiile">Ce spun studiile despre acest antrenament</a></li>
  <li><a href="#ce-mananci">Ce mănânci când începi</a></li>
  <li><a href="#zi-de-antrenament">O zi de antrenament, masă cu masă</a></li>
  <li><a href="#suplimente">Suplimentele: când au rost la început</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este CrossFit, pe scurt</h2>
<p>CrossFit este un stil de antrenament în care fiecare sesiune amestecă forța, gimnastica de bază și efortul cardio, la intensitate mare și cu pauze scurte. Literatura științifică îl încadrează în antrenamentul funcțional de mare intensitate.</p>
<p>O oră tipică are trei părți: încălzire și mobilitate, o parte de forță sau de tehnică (de exemplu genuflexiuni sau smulgeri cu bara goală) și antrenamentul zilei, numit WOD, scurt și intens. Exercițiile se repetă în combinații mereu diferite: tracțiuni, flotări, sărituri pe cutie, vâslit, alergare, ridicări cu bara, kettlebell.</p>
${table(['Element', 'Ce înseamnă pentru un începător'], [
  ['Sesiunea', 'aproximativ o oră, cu încălzire, tehnică și antrenamentul zilei'],
  ['Antrenamentul zilei (WOD)', 'de obicei 5–20 de minute de efort intens, contra cronometru sau pe număr de repetări'],
  ['Exercițiile', 'cu greutăți, cu propriul corp și cardio, adaptate nivelului tău'],
  ['Frecvența la început', '2–3 sesiuni pe săptămână, cu zile de pauză între ele'],
  ['Ce contează primul', 'tehnica, apoi volumul, abia apoi greutatea'],
])}

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine și 120,6 kcal în porția de 30 g (Blueberry Vanilla), conform etichetei. Se amestecă în 150–200 ml de apă sau lapte. 33 de porții.', 'Vezi Prime Whey')}

<h2 id="prima-luna">Cum arată prima lună</h2>
<p>Prima lună de CrossFit înseamnă tehnică, greutăți mici și 2–3 antrenamente pe săptămână. Toate exercițiile se pot scala: bara goală în loc de bara încărcată, tracțiuni cu bandă elastică, sărituri pe o cutie mai joasă.</p>
<ul>
  <li><strong>Săptămâna 1–2:</strong> înveți mișcările de bază și ritmul unei ore de antrenament. Febra musculară din primele zile e obișnuită.</li>
  <li><strong>Săptămâna 3–4:</strong> crești puțin volumul, dar nu concurezi cu cei de lângă tine. Scrii ce ai făcut, ca să vezi progresul.</li>
  <li><strong>Între antrenamente:</strong> măcar o zi de pauză, mers pe jos și somn suficient.</li>
</ul>
<p>Recomandăm o clasă cu antrenor care te corectează. La sportivii cu care lucrăm vedem des aceeași greșeală: prea multă greutate prea devreme, din dorința de a ține pasul cu grupul.</p>

<h2 id="ce-spun-studiile">Ce spun studiile despre acest antrenament</h2>
<p>Studiile despre CrossFit sunt încă puține și, în mare parte, de calitate slabă. O recenzie sistematică a inclus 31 de articole, dar doar două aveau un nivel înalt de dovezi; în meta-analiză nu au ieșit rezultate semnificative, iar datele preliminare legau acest antrenament de mai mult sentiment de comunitate, satisfacție și motivație (${pubmed('29484512', 'Claudino și colab., 2018')}).</p>
<p>La accidentări, o recenzie cu 25 de studii și 12.079 de practicanți a găsit o prevalență medie de 35,3% și între 0,2 și 18,9 accidentări la 1000 de ore de antrenament, comparabil cu haltere și powerlifting. Cel mai des au fost afectați umărul (26%), coloana (24%) și genunchiul (18%); lipsa supravegherii unui antrenor a apărut printre factorii de risc (${pubmed('33322981', 'Rodríguez și colab., 2022')}). Limita: autorii spun că studiile nu permit concluzii ferme.</p>

<h2 id="ce-mananci">Ce mănânci când începi</h2>
<p>Când începi CrossFit, mănânci ca orice om activ: trei mese principale, proteine la fiecare masă, carbohidrați în zilele de antrenament, legume, fructe și apă. Nu ai nevoie de o dietă specială.</p>
<p>O recenzie din 2025 a 49 de studii a găsit că practicanții mănâncă de obicei mai puțini carbohidrați decât se recomandă sportivilor, deși ajung la proteine, iar dietele bogate în carbohidrați au avut un efect pozitiv asupra performanței (${pubmed('40471841', 'Martinho și colab., 2025')}). Practic: nu tăia pâinea, orezul, cartofii sau fructele în zilele cu antrenament.</p>
<p>La proteine, poziția Societății Internaționale de Nutriție Sportivă recomandă 1,4–2,0 g pe kg corp pe zi celor care se antrenează, în porții de 20–40 g, la 3–4 ore (${pubmed('28642676', 'Jäger și colab., 2017')}). La 70 kg, asta înseamnă 98–140 g de proteine pe zi (calcul aproximativ). Calculul pe greutatea ta este în articolul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.</p>

<h2 id="zi-de-antrenament">O zi de antrenament, masă cu masă</h2>
<p>O zi cu antrenament seara are trei mese obișnuite și o gustare cu 1–2 ore înainte de sesiune. Exemplul de mai jos e pentru un adult de aproximativ 70 kg; cantitățile se ajustează după foame și greutate.</p>
<ul>
  <li><strong>Mic dejun:</strong> ouă sau iaurt grecesc, pâine sau fulgi de ovăz, un fruct.</li>
  <li><strong>Prânz:</strong> carne, pește sau leguminoase, orez sau cartofi, legume.</li>
  <li><strong>Gustarea dinainte (16–17):</strong> ceva ușor de digerat, de exemplu o porție de 45 g de <a href="/products/crema-de-orez-tort-de-ciocolata">cremă de orez Prime Creamy Rice</a>, care are 32,6 g de glucide și 155,8 kcal, conform etichetei.</li>
  <li><strong>Cina, după antrenament:</strong> o masă completă, cu 20–40 g de proteine. Dacă ajungi târziu acasă, un shake de <a href="/products/prime-whey-1000g">Prime Whey</a> cu lapte ține locul proteinelor până la masă.</li>
</ul>
<p>Detalii despre gustarea dinainte și masa de după sunt în ghidul <a href="/blogs/news/ce-mananci-inainte-si-dupa-antrenament">ce mănânci înainte și după antrenament</a>. Crema de orez este un aliment, nu un supliment; toate aromele sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>

<h2 id="suplimente">Suplimentele: când au rost la început</h2>
<p>La început, niciun supliment nu e obligatoriu; o pudră proteică are rost doar când mesele nu îți aduc proteinele zilei. Din ${REG}: „Proteinele contribuie la creșterea masei musculare” și „Proteinele contribuie la menținerea masei musculare”.</p>
<p>O porție de <a href="/products/prime-whey-1000g">Prime Whey</a> de 30 g are 24,4 g de proteine (Blueberry Vanilla), iar eticheta permite 1–4 porții pe zi. Ce alte suplimente au sens după primele luni, inclusiv creatina, este în articolul <a href="/blogs/news/suplimente-pentru-crossfit">suplimente pentru CrossFit</a>. Lista de bază pentru oricine începe este și în colecția <a href="/collections/suplimente-pentru-incepatori">Suplimente pentru începători</a>.</p>

${productBox(RICE, 'Aliment din făină de orez pregelatinizată: 32,6 g de glucide, 4,2 g de proteine și 155,8 kcal în porția de 45 g, conform etichetei. Se prepară cu 150–200 ml de apă sau lapte rece, fără fierbere.', 'Vezi crema de orez')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este CrossFit?</h3>
<p>Este un tip de antrenament funcțional de intensitate mare, care combină exerciții cu greutăți, exerciții cu propriul corp și efort cardio în aceeași sesiune. Se face de obicei în grup, cu un antrenor, iar exercițiile se schimbă de la o zi la alta.</p>
<h3>CrossFit este un sport?</h3>
<p>Este în primul rând o metodă de antrenament, pe care cei mai mulți o fac pentru formă fizică și sănătate. Există și concursuri, dar nu ai nevoie de ele ca să te antrenezi așa.</p>
<h3>Poate începe oricine CrossFit?</h3>
<p>Un adult sănătos poate începe, pentru că exercițiile se adaptează nivelului fiecăruia. Dacă ai o problemă de inimă, de articulații sau de spate ori o accidentare veche, discută întâi cu medicul și spune-i antrenorului.</p>
<h3>Ce mănânci înainte de primul antrenament de CrossFit?</h3>
<p>O masă obișnuită cu 2–3 ore înainte sau o gustare ușoară, cu carbohidrați, cu 1–2 ore înainte. Evită mesele grele și foarte grase chiar înainte de antrenament.</p>
<h3>Ai nevoie de proteină pudră când începi CrossFit?</h3>
<p>Nu neapărat. O pudră proteică are rost doar dacă mesele nu îți aduc necesarul de proteine din zi; altfel e doar o variantă comodă.</p>`;

const SOURCES = sources([
  src('Claudino JG și colab. CrossFit Overview: Systematic Review and Meta-analysis. Sports Med Open. 2018;4(1):11.', '29484512', '10.1186/s40798-018-0124-5'),
  src('Ángel Rodríguez M și colab. Injury in CrossFit®: A Systematic Review of Epidemiology and Risk Factors. Phys Sportsmed. 2022;50(1):3-10.', '33322981', '10.1080/00913847.2020.1864675'),
  src('Martinho DV și colab. Nutrition in CrossFit® – scientific evidence and practical perspectives: a systematic scoping review. J Int Soc Sports Nutr. 2025;22(1):2509674.', '40471841', '10.1080/15502783.2025.2509674'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-pentru-crossfit', title: 'Suplimente pentru CrossFit: ce are sens și ce arată studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-franghii-cluster-shaker-2.jpg?v=1796918141', summary: 'Creatină, proteină, carbohidrați la sesiuni lungi și pre-workout opțional.' },
  { handle: 'suplimente-pentru-sala-ce-iti-trebuie-la-inceput', title: 'Suplimente pentru sală: ce îți trebuie de fapt la început', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-4.jpg?v=1795896000', summary: 'Puține suplimente au rost la început: proteină din zer și creatină monohidrată.' },
]);

const META = {
  handle: 'crossfit-ce-este-ce-mananci-la-inceput',
  title: 'Ce este CrossFit și ce mănânci când începi',
  seoTitle: 'Ce este CrossFit și ce mănânci când începi',
  seoDesc: 'Ce este CrossFit: antrenament funcțional intens cu greutăți, gimnastică și cardio. Cum arată prima lună, ce mănânci la început și când are rost o proteină.',
  summary: 'CrossFit este un antrenament funcțional de intensitate mare, care combină exerciții cu greutăți, exerciții cu propriul corp și efort cardio în aceeași sesiune. La început mănânci simplu: proteine la fiecare masă, carbohidrați în zilele de antrenament și apă; suplimentele vin abia după.',
  keyword: 'ce este CrossFit',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:ghid:crossfit-ce-este-alimentatie-incepatori'],
  imageAlt: 'Sportivă care lucrează cu frânghiile de antrenament într-o sală de forță, cu un tub de Cluster Bomb pe un suport alături',
  intrebariRadar: ['Ce este CrossFit?', 'CrossFit este un sport?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'arzător', ' lei', 'refacere', 'energie', 'sursă de', 'fără gluten'], ['garantat', 'refacere', 'energie']);
