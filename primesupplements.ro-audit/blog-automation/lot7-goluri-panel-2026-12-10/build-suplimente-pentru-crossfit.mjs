// Lotul 7 (10.12.2026), articolul nr. 9: suplimente-pentru-crossfit.
// Întrebare obligatorie în FAQ: „Ce suplimente recomanzi pentru CrossFit?”.
// CrossFit® este marcă înregistrată: numele apare doar ca denumire a tipului de antrenament (plus titlurile studiilor citate);
//   nicio afiliere sugerată, notă explicită sub primul paragraf.
// Anti-canibalizare: handle-ul nu există (Admin API, 10.12.2026); niciun articol cu „crossfit” în titlu. Articole apropiate, doar legate:
//   dextrina-ciclica-vs-maltodextrina (publicat), suplimente-recuperare-dupa-antrenament (publicat 10.12),
//   pre-workout-ce-contine-cum-alegi (lot 5, programat 13.12), ce-mananci-inainte-si-dupa-antrenament (lot 5, programat 11.12).
//   Unghiul de aici: ce cere acest tip de antrenament și ce au găsit studiile făcute chiar pe el.
// Fapte de produs (paginile publice ale produselor, citite 10.12.2026; toate ACTIVE și cu stoc în Admin API):
//   creatina-creapure: un singur ingredient, porție 5 g, doza zilnică 3–5 g; 300 g = 60 de porții, 500 g = 100 de porții;
//     „Nu se recomandă persoanelor sub 18 ani și femeilor în perioada de sarcină și alăptare.”
//   prime-whey-1000g: 30 g cu 150–200 ml apă sau lapte, 1–4 porții/zi; 24,4 g proteine și 120,6 kcal (Blueberry Vanilla); 33 de porții.
//   cluster-bomb-1000g: 30 g în 300–400 ml apă, pe parcursul antrenamentului; 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal,
//     2400 mg creatină monohidrată, 2400 mg EAA, 2400 mg L-citrulină, potasiu 369 mg, sodiu 366 mg; fără cafeină; 33 de porții; „pentru adulți”.
//   nitrox-no-stim: 22 g (2 măsuri) în 300–400 ml apă; 3753 mg L-citrulină, 2200 mg creatină monohidrată, 1000 mg beta-alanină,
//     200 mg citicolină; fără cafeină și sinefrină; 30 de porții; nu se recomandă sub 18 ani, în sarcină sau alăptare.
//   combat-pro (500 g, 22 de porții): 22 g în 250–300 ml apă rece, cu 30 de minute înainte, o singură porție pe zi; 300 mg cafeină,
//     30 mg sinefrină, 7000 mg L-citrulină, 4000 mg beta-alanină; nu se combină cu alte produse cu cafeină sau sinefrină.
// Mențiuni (Reg. 432/2012), în formularea de pe paginile produselor: creatina (3 g/zi), proteinele (creșterea și menținerea masei musculare).
//   Mențiunea pentru soluțiile de carbohidrați-electroliți NU e folosită: nu am putut verifica dacă Cluster Bomb îndeplinește condițiile
//   (osmolalitate, sodiu pe litru), iar pagina produsului nu o folosește. Cafeina nu are mențiuni autorizate.
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit): 33513565 (de Souza 2021: efort intens, anaerob și aerob, oboseală
//   și markeri de leziune musculară; studiile de nutriție de calitate moderată până la foarte slabă), 33051114 (Dos Santos Quaresma 2021:
//   219 identificate, 14 eligibile; doar bicarbonatul de sodiu a îmbunătățit performanța), 42796953 (Xiao 2026: 7 studii, 103 participanți,
//   13 femei; efect mic al cafeinei, g = 0,13), 38390927 (Grijota 2024: 21 de bărbați, 30 g Cluster Dextrin® vs placebo, două WOD-uri de
//   20 de minute: fără efecte metabolice sau de performanță). Din biblioteca SURSE-PUBMED.md: 28615996 (Kreider 2017), 28642676 (Jäger 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const CLUSTER = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };

const SHORT = shortBox([
  'Antrenamentul de tip CrossFit combină forță, gimnastică și efort cardio la intensitate mare; studiile de nutriție făcute pe el sunt puține și mici.',
  'Primele două suplimente cu sens: creatină monohidrată, 3–5 g pe zi, și o proteină din zer, dacă nu ajungi la necesar din mâncare.',
  'Carbohidrații în băutură au rost la sesiuni lungi sau la două antrenamente pe zi; un pre-workout este opțional.',
  'Adună creatina și cafeina din toate produsele pe care le iei în aceeași zi.',
]);

const BODY = `<p><strong>Pentru antrenamentele de tip CrossFit au sens puține suplimente: creatina monohidrată, 3–5 g pe zi, și o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare. O băutură cu carbohidrați are rost la sesiunile lungi, iar un pre-workout este opțional. Studiile făcute direct pe acest tip de antrenament sunt puține.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. CrossFit® este marcă înregistrată a deținătorului ei; aici folosim numele doar ca denumire a tipului de antrenament, fără nicio legătură cu marca.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-are-sens">Ce suplimente au sens pentru CrossFit</a></li>
  <li><a href="#ce-cere-antrenamentul">Ce cere acest tip de antrenament</a></li>
  <li><a href="#creatina">Creatina: suplimentul cu mențiune pentru efort scurt și intens</a></li>
  <li><a href="#proteina">Proteina: totalul zilei contează</a></li>
  <li><a href="#carbohidrati">Carbohidrați în timpul antrenamentului: când au rost</a></li>
  <li><a href="#pre-workout">Pre-workout: cu sau fără cafeină</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-are-sens">Ce suplimente au sens pentru CrossFit</h2>
<p>Suplimentele pentru CrossFit care au sens sunt creatina și proteina; carbohidrații în băutură și pre-workout-ul depind de cât durează sesiunea și de cum tolerezi cafeina. Toate vin după mâncare, apă și somn.</p>
${table(['Supliment', 'Când are sens', 'Ce scrie pe eticheta Prime Supplements'], [
  ['Creatină monohidrată', 'zilnic, la adulții care fac efort scurt și intens, repetat', 'Creatină Creapure®: 3–5 g pe zi, cu suficiente lichide'],
  ['Proteină din zer', 'când mâncarea nu acoperă necesarul de proteine', 'Prime Whey: 30 g pudră, 1–4 porții pe zi'],
  ['Carbohidrați în băutură', 'sesiuni lungi, două antrenamente pe zi, concursuri', 'Cluster Bomb: 30 g în 300–400 ml de apă, pe parcursul antrenamentului'],
  ['Pre-workout fără cafeină', 'antrenamente de seară sau dacă nu tolerezi cafeina', 'Nitrox No-Stim: 22 g în 300–400 ml de apă'],
  ['Pre-workout cu cafeină', 'opțional, la adulții care tolerează cafeina', 'Combat Pro: o singură porție de 22 g pe zi (300 mg cafeină)'],
])}

${productBox(CREA, 'Un singur ingredient: creatină monohidrată micronizată Creapure®. Porție de 5 g; doza zilnică recomandată pe etichetă: 3–5 g. Nu se recomandă sub 18 ani.', 'Vezi creatina Creapure®')}

<h2 id="ce-cere-antrenamentul">Ce cere acest tip de antrenament</h2>
<p>Un antrenament de tip CrossFit cere în aceeași sesiune forță, putere și rezistență, cu pauze scurte. O recenzie sistematică îl descrie ca efort de mare intensitate, cu solicitare anaerobă și aerobă, urmat de oboseală musculară și de creșterea markerilor de leziune musculară (${pubmed('33513565', 'de Souza și colab., 2021')}).</p>
<p>Aceeași recenzie notează că studiile despre alimentație și suplimente la acești sportivi sunt de calitate moderată până la foarte slabă și nu permit concluzii ferme. Altă recenzie a găsit 14 studii clinice eligibile din 219 identificate; dintre intervențiile testate, doar bicarbonatul de sodiu a îmbunătățit performanța (${pubmed('33051114', 'Dos Santos Quaresma și colab., 2021')}).</p>

<h2 id="creatina">Creatina: suplimentul cu mențiune pentru efort scurt și intens</h2>
<p>Creatina este singurul supliment de pe listă cu o mențiune de sănătate autorizată în UE care descrie chiar acest fel de efort: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate.” Efectul benefic se obține la un consum zilnic de 3 g, la adulții care fac exerciții de mare intensitate (${REG}).</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă (ISSN) notează că suplimentarea cu creatină monohidrată a fost bine tolerată la persoane sănătoase, pe termen scurt și lung (${pubmed('28615996', 'Kreider și colab., 2017')}).</p>
<p>Pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a>: o porție de 5 g, doza zilnică recomandată de 3–5 g, cu suficiente lichide pe parcursul zilei. O iei zilnic, și în zilele fără antrenament.</p>
<p><strong>Adună creatina din toate produsele.</strong> O porție de Cluster Bomb are 2400 mg de creatină, iar una de Nitrox No-Stim are 2200 mg. Dacă le folosești în aceeași zi, ai deja 4,6 g din ele (calcul din etichete) și nu mai adaugi o porție întreagă din tub. Formele de creatină sunt comparate în articolul <a href="/blogs/news/creatina-monohidrat-sau-alte-forme">creatină monohidrat sau alte forme</a>.</p>

<h2 id="proteina">Proteina: totalul zilei contează</h2>
<p>La proteine contează totalul zilei, nu minutul în care bei shake-ul. Poziția ISSN recomandă 1,4–2,0 g de proteine pe kg corp pe zi pentru majoritatea celor care se antrenează, în porții de 20–40 g, la 3–4 ore (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
<p>La 75 kg, asta înseamnă 105–150 g de proteine pe zi (calcul aproximativ). O porție de <a href="/products/prime-whey-1000g">Prime Whey</a> are 24,4 g de proteine și 120,6 kcal la aroma Blueberry Vanilla, conform etichetei.</p>
<p>Din ${REG}: „Proteinele contribuie la creșterea masei musculare” și „Proteinele contribuie la menținerea masei musculare”. Celelalte variante sunt în colecția <a href="/collections/pudra-proteica">Proteine</a>.</p>

<h2 id="carbohidrati">Carbohidrați în timpul antrenamentului: când au rost</h2>
<p>O băutură cu carbohidrați în timpul antrenamentului are rost la sesiuni lungi sau la două antrenamente în aceeași zi, nu la un WOD de 20 de minute făcut după o masă normală.</p>
<p>Un studiu încrucișat, dublu-orb, pe 21 de bărbați care practicau acest tip de antrenament a comparat 30 g de Cluster Dextrin® cu un placebo în timpul a două WOD-uri consecutive de câte 20 de minute. Autorii nu au găsit efecte metabolice sau de performanță și cer cercetări suplimentare (${pubmed('38390927', 'Grijota și colab., 2024')}). Limita: un singur studiu, mic.</p>
<p><a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați și 91,5 kcal la porția de 30 g, plus 369 mg de potasiu și 366 mg de sodiu, conform etichetei. Porția se amestecă în 300–400 ml de apă și se bea treptat. Cafeina nu apare în lista de ingrediente.</p>
<p>Ce este dextrina ciclică, pe larg, în articolul <a href="/blogs/news/dextrina-ciclica-vs-maltodextrina">dextrina ciclică și diferența față de maltodextrină</a>.</p>

<h2 id="pre-workout">Pre-workout: cu sau fără cafeină</h2>
<p>Un pre-workout nu este necesar pentru CrossFit; dacă îl folosești, alege după cafeina de pe etichetă și după ora antrenamentului. Cafeina nu are mențiuni de sănătate autorizate în UE.</p>
<p>O meta-analiză din 2026 a adunat 7 studii încrucișate, cu 103 participanți, dintre care 13 femei, și a găsit un efect mic al cafeinei luate înainte de astfel de antrenamente; autorii cer interpretare prudentă, din cauza numărului mic de studii (${pubmed('42796953', 'Xiao și colab., 2026')}).</p>
<ul>
  <li><strong><a href="/products/nitrox-no-stim">Nitrox No-Stim</a>:</strong> fără cafeină și fără sinefrină în lista de ingrediente; o porție de 22 g are 3753 mg de L-citrulină, 2200 mg de creatină monohidrată și 1000 mg de beta-alanină. Eticheta nu îl recomandă sub 18 ani.</li>
  <li><strong><a href="/products/combat-pro">Combat Pro</a>:</strong> 300 mg de cafeină și 30 mg de sinefrină la porția de 22 g. Eticheta cere o singură porție pe zi și să nu îl combini cu alte produse cu cafeină sau sinefrină.</li>
</ul>
<p>Toate formulele sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>, iar ingredientele sunt explicate în ghidul <a href="/blogs/news/pre-workout-ce-contine-cum-alegi">pre-workout: ce conține și cum alegi</a>.</p>

${productBox(CLUSTER, 'Băutură pentru timpul antrenamentului: 19,9 g de carbohidrați, 2400 mg de creatină monohidrată și 2400 mg de aminoacizi esențiali la porția de 30 g. Fără cafeină. 33 de porții.', 'Vezi Cluster Bomb')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru CrossFit?</h3>
<p>Creatină monohidrată, 3–5 g pe zi, și o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare. La sesiuni lungi sau la două antrenamente pe zi poți adăuga o băutură cu carbohidrați, iar pre-workout-ul rămâne opțional.</p>
<h3>Se ia creatină la CrossFit?</h3>
<p>Da, dacă ești adult și faci efort scurt, intens și repetat. Mențiunea autorizată în UE se aplică la 3 g de creatină pe zi, iar eticheta Creatinei Creapure® indică 3–5 g pe zi. Socotește și creatina din pre-workout sau din băutura din timpul antrenamentului.</p>
<h3>Ce bei în timpul unui antrenament de tip CrossFit?</h3>
<p>La o sesiune scurtă, apă. La sesiuni de peste o oră sau la mai multe probe în aceeași zi poți folosi o băutură cu carbohidrați și săruri minerale, de exemplu o porție de 30 g de Cluster Bomb în 300–400 ml de apă, băută treptat.</p>
<h3>Ai nevoie de pre-workout pentru CrossFit?</h3>
<p>Nu, este o alegere. Seara sau dacă nu tolerezi cafeina, alege o formulă fără cafeină; la una cu cafeină, respectă porția de pe etichetă și adună cafeaua din aceeași zi.</p>
<h3>Proteina se ia înainte sau după antrenamentul de tip CrossFit?</h3>
<p>Când îți e mai comod. Poziția ISSN notează că momentul ține de toleranța fiecăruia și că important este totalul de proteine din zi, împărțit în porții de 20–40 g. Detalii despre mese, în articolul <a href="/blogs/news/ce-mananci-inainte-si-dupa-antrenament">ce mănânci înainte și după antrenament</a>.</p>`;

const SOURCES = sources([
  src('de Souza RAS și colab. A Systematic Review of CrossFit® Workouts and Dietary and Supplementation Interventions to Guide Nutritional Strategies and Future Research in CrossFit®. Int J Sport Nutr Exerc Metab. 2021;31(2):187-205.', '33513565', '10.1123/ijsnem.2020-0223'),
  src('Dos Santos Quaresma MVL și colab. Effects of diet interventions, dietary supplements, and performance-enhancing substances on the performance of CrossFit-trained individuals: A systematic review of clinical studies. Nutrition. 2021;82:110994.', '33051114', '10.1016/j.nut.2020.110994'),
  src('Xiao J și colab. Effects of Acute Caffeine Supplementation on Performance and Physiological Responses in CrossFit: A Systematic Review and Three-Level Meta-Analysis. Nutrients. 2026;18(18):2969.', '42796953', '10.3390/nu18182969'),
  src('Grijota FJ și colab. Acute Effects of 30 g Cyclodextrin Intake during CrossFit® Training on Performance and Fatigue. J Funct Morphol Kinesiol. 2024;9(1):27.', '38390927', '10.3390/jfmk9010027'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'dextrina-ciclica-vs-maltodextrina', title: 'Dextrina ciclică: ce este și diferența față de maltodextrină', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/hila_1119_154251_3490_24109f2c-4cae-4646-b02f-0b503c8f48b3.jpg?v=1791866874', summary: 'Ce este, cum diferă de maltodextrină și ce au găsit studiile.' },
  { handle: 'suplimente-recuperare-dupa-antrenament', title: 'Suplimente pentru recuperare după antrenament: ce are dovezi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-plaja-recovery-shaker-masura-1.jpg?v=1796655156', summary: 'Proteină, carbohidrați, creatină și ce nu are mențiuni în UE.' },
]);

const META = {
  handle: 'suplimente-pentru-crossfit',
  title: 'Suplimente pentru CrossFit: ce are sens și ce arată studiile',
  seoTitle: 'Suplimente pentru CrossFit: ce are sens și ce nu',
  seoDesc: 'Suplimente pentru CrossFit: creatină 3–5 g pe zi, proteină din zer, carbohidrați la sesiuni lungi și pre-workout opțional. Doze de pe etichetă și studii.',
  summary: 'Pentru antrenamentele de tip CrossFit au sens puține suplimente: creatina monohidrată, 3–5 g pe zi, și o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare. O băutură cu carbohidrați are rost la sesiunile lungi, iar un pre-workout este opțional.',
  keyword: 'suplimente CrossFit',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-crossfit'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru CrossFit?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'arzător', ' lei', 'refacere', 'energie', 'sursă de'], ['garantat', 'refacere', 'energie']);
