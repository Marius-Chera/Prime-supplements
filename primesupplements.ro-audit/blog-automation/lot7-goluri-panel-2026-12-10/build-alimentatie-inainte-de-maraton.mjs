// Lotul 7 (10.12.2026), extinderea a doua, nr. 57: articol NOU „Alimentație înainte de maraton”.
// Căutare (sugestii Google România), pusă ca <h3> în FAQ: „alimentație înainte de maraton”.
// Dubluri verificate (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „maraton” în titlu. Articole apropiate din lot (nepublicate):
//   suplimente-pentru-alergatori-maraton (nr. 5: suplimente, electroliți, creatină; legat, 404 până la publicare),
//   pregatire-semimaraton-alimentatie-hidratare (nr. 41: linia timpului la 21 km; legat, 404 până la publicare).
//   Unghiul de aici, ca să nu le repete: DOAR încărcarea cu carbohidrați din ultimele 2–3 zile (câte grame pe kilogram, tabel pe greutăți, cum arată
//   în farfurie, ce scoți), cina și micul dejun dinaintea startului. Fără secțiuni despre suplimente; cursa propriu-zisă e doar trimisă cu link.
// Fără curse, cluburi sau sportivi reali; fără meniuri medicale; fără prețuri; fără planuri de antrenament.
// Fapte de produs (Admin API în citire, metafield-uri custom.*, 10.12.2026; ACTIVE, cu stoc):
//   crema-de-orez-tort-de-ciocolata (stoc 139): aliment; 45 g (1 măsură) cu 150–200 ml apă sau lapte rece, fără fierbere; per 45 g: 155,8 kcal,
//     32,6 g glucide, 1,4 g fibre, 0,65 g grăsimi, 4,2 g proteine, 0,15 g sare; poate conține urme de lapte, ou, soia, grâu, pește.
//   cluster-bomb-1000g (stoc 145): supliment alimentar; 30 g cu 300–400 ml apă, pe parcursul antrenamentului; 19,9 g carbohidrați, sodiu 366 mg,
//     potasiu 369 mg, 2400 mg creatină monohidrată; cafeina nu apare în ingrediente. Fără mențiunea pentru soluții carbohidrați-electroliți.
// Studii verificate azi cu efetch (rezumat citit): 42828472 (Jones 2026), 28919842 (Kerksick 2017; + text integral PMC5596471: fără fază de golire,
//   volum redus 3–4 zile și 8–10 g/kg/zi 1–3 zile; 1–4 g/kg în orele dinaintea eforturilor intense de peste 90 de minute), 21916794 (Jeukendrup 2011),
//   30747558 (Burke 2019), 23579229 (Stellingwerff 2013), 17277604 (Sawka 2007).
// Calcule proprii, marcate în text: 8 și 10 g/kg la 60/70/80 kg; 1–4 g/kg la 70 kg = 70–280 g; 3 porții de cremă de orez = 97,8 g glucide.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };

const SHORT = shortBox([
  'Alimentație înainte de maraton: încărcarea cu carbohidrați ține 36–48 de ore, nu o săptămână, cu peste 8 g pe kilogram corp pe zi.',
  'Nu ai nevoie de faza de „golire”: reduci antrenamentul și crești carbohidrații.',
  'Mai puține fibre, grăsimi și proteine în ultimele mese; nimic nou.',
  'Micul dejun: 1–4 g de carbohidrați pe kilogram, cu câteva ore înainte de start.',
]);

const BODY = `<p><strong>Alimentația înainte de maraton înseamnă, în ultimele 36–48 de ore, peste 8 g de carbohidrați pe kilogram corp pe zi, cu antrenament redus, apoi un mic dejun cunoscut, cu 1–4 g de carbohidrați pe kilogram, cu câteva ore înainte de start. În aceste zile scad fibrele și grăsimile și nu încerci niciun aliment nou.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sportivi. Articolul este despre mâncare și mese, nu despre suplimente și nici despre planul de alergare; exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Alimentația înainte de maraton: răspunsul scurt</a></li>
  <li><a href="#de-ce">De ce se face încărcarea cu carbohidrați</a></li>
  <li><a href="#cat">Câți carbohidrați și câte zile</a></li>
  <li><a href="#farfurie">Cum arată farfuria în ultimele două zile</a></li>
  <li><a href="#cina">Cina din seara dinainte</a></li>
  <li><a href="#mic-dejun">Micul dejun din dimineața cursei</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Alimentația înainte de maraton: răspunsul scurt</h2>
<p>Înainte de maraton mănânci mai mulți carbohidrați decât de obicei timp de două zile, apoi un mic dejun ușor de digerat. Restul săptămânii rămâne normal.</p>
${table(['Moment', 'Ce faci', 'Reper din studii'], [
  ['Cu 3–7 zile înainte', 'mese obișnuite; antrenamentul scade', 'fără fază de „golire”'],
  ['Ultimele 36–48 de ore', 'carbohidrați la fiecare masă și gustare', 'peste 8 g pe kilogram pe zi'],
  ['Seara dinainte', 'cină obișnuită ca mărime, mâncată devreme', 'puține fibre și grăsimi'],
  ['Dimineața cursei', 'mic dejun cunoscut, bogat în carbohidrați', '1–4 g pe kilogram, cu câteva ore înainte'],
])}

${productBox(RICE, 'Aliment din făină de orez pregelatinizată: 32,6 g de glucide, 1,4 g de fibre și 0,65 g de grăsimi în porția de 45 g. Se prepară fără fierbere, cu 150–200 ml de apă sau lapte rece.', 'Vezi crema de orez')}

<h2 id="de-ce">De ce se face încărcarea cu carbohidrați</h2>
<p>Încărcarea cu carbohidrați se face pentru că glicogenul din mușchi nu ajunge, de regulă, pentru toată distanța. Un comentariu despre nutriția la maraton notează că glicogenul muscular este un factor limitant chiar și la un maraton alergat în două ore, așa că aportul de carbohidrați devine o prioritate (${pubmed('23579229', 'Stellingwerff, 2013')}).</p>
<p>O recenzie dedicată alergătorilor de distanță pune la baza strategiei de cursă mesele bogate în carbohidrați din orele și zilele dinainte, cu scopul de a depozita glicogen cât pentru nevoile probei (${pubmed('30747558', 'Burke și colab., 2019')}). Aceeași recenzie cere un plan personal, exersat dinainte.</p>

<h2 id="cat">Câți carbohidrați și câte zile</h2>
<p>Pentru a crește semnificativ rezervele de glicogen, sportivii ar trebui să mănânce peste 8 g de carbohidrați pe kilogram corp pe zi, timp de 36–48 de ore înainte de competiție. Este concluzia unei recenzii sistematice cu meta-analiză din 2026, care a adunat 63 de studii cu biopsii musculare, cu 641 de participanți (${pubmed('42828472', 'Jones și colab., 2026')}).</p>
<p>Autorii adaugă o limită: rezultatele au variat mult de la un studiu la altul, iar cifra optimă rămâne incertă. Societatea Internațională de Nutriție Sportivă dă un interval apropiat, de 8–12 g pe kilogram pe zi, pentru umplerea la maximum a rezervelor (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
${table(['Greutate', '8 g pe kilogram pe zi', '10 g pe kilogram pe zi'], [
  ['60 kg', '480 g', '600 g'],
  ['70 kg', '560 g', '700 g'],
  ['80 kg', '640 g', '800 g'],
])}
<p>Cifrele din tabel sunt calcule aproximative și par mari pentru că sunt mari: fără gustări între mese nu ajungi la ele.</p>
<p>Vestea bună este că vechiul protocol cu zile de „golire”, fără carbohidrați, nu mai este necesar. Poziția aceleiași societăți descrie varianta simplă: reduci volumul de antrenament 3–4 zile și mănânci foarte mulți carbohidrați în ultimele 1–3 zile (${pubmed('28919842', 'Kerksick și colab., 2017')}). O recenzie despre sporturile de anduranță spune același lucru: rezervele mari de la start nu cer neapărat protocolul clasic de supracompensare (${pubmed('21916794', 'Jeukendrup, 2011')}).</p>

<h2 id="farfurie">Cum arată farfuria în ultimele două zile</h2>
<p>În ultimele două zile, carbohidrații ocupă cea mai mare parte din farfurie, iar restul se micșorează.</p>
<ul>
  <li><strong>Crești:</strong> orez alb, paste, cartofi fierți sau copți, pâine albă, covrigi, banane, miere, gem, suc de fructe.</li>
  <li><strong>Păstrezi, în porții mici:</strong> carne slabă, pește, ouă, iaurt.</li>
  <li><strong>Scazi:</strong> prăjeli, sosuri grase, salate mari, fasole, linte, varză, cereale integrale.</li>
</ul>
<p>Motivul pentru ultima linie: problemele digestive sunt frecvente la cursele lungi și pot fi legate de aportul de fibre, grăsimi și proteine, pe lângă băuturile prea concentrate (${pubmed('21916794', 'Jeukendrup, 2011')}).</p>
<p>Gustările fac diferența. O porție de 45 g de <a href="/products/crema-de-orez-tort-de-ciocolata">cremă de orez Prime Creamy Rice</a> are 32,6 g de glucide, 1,4 g de fibre și 0,65 g de grăsimi și se prepară cu apă sau lapte rece, fără fierbere. Trei porții pe zi, puse între mese, adaugă 97,8 g de glucide (calcul aproximativ). Varianta fără aromă și celelalte gusturi sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>

<h2 id="cina">Cina din seara dinainte</h2>
<p>Cina din seara dinainte este o masă obișnuită ca mărime, bogată în carbohidrați, mâncată devreme. Nu ea umple rezervele, ci cele două zile dinainte, deci nu are rost să mănânci până la refuz.</p>
<p>Alegi ceva ce ai mâncat de multe ori înaintea alergărilor lungi: paste cu sos simplu de roșii, orez cu pui, cartofi copți cu pește alb. Fără mâncăruri picante, fără restaurante noi, fără alcool.</p>
<p>La apă, regula este tot moderația. Colegiul American de Medicină Sportivă recomandă ca hidratarea să înceapă cu cel puțin câteva ore înainte de efort, pe lângă mesele și lichidele obișnuite (${pubmed('17277604', 'Sawka și colab., 2007')}). Recenzia despre anduranță amintește că, în probele lungi, au fost raportate cazuri de hiponatremie la concurenții mai lenți care au băut foarte multă apă (${pubmed('21916794', 'Jeukendrup, 2011')}). Bei după planul făcut la alergările lungi, nu „cât mai mult”.</p>

<h2 id="mic-dejun">Micul dejun din dimineața cursei</h2>
<p>În dimineața cursei mănânci, cu câteva ore înainte de start, un mic dejun bogat în carbohidrați pe care l-ai mai încercat. Pentru eforturile intense de peste 90 de minute se recomandă de obicei 1–4 g de carbohidrați pe kilogram, în orele dinainte (${pubmed('28919842', 'Kerksick și colab., 2017')}). La 70 kg, asta înseamnă 70–280 g (calcul aproximativ); cu cât masa e mai aproape de start, cu atât e mai mică.</p>
<p>Exemple: pâine albă cu miere și o banană, orez cu lapte sau două porții de <a href="/products/crema-de-orez-tort-de-ciocolata">cremă de orez</a>, care se pot pregăti și într-o cameră de hotel, doar cu apă rece. Cât și când, în <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">crema de orez înainte de antrenament</a>.</p>
<p>De la start încolo începe altă discuție: în cele mai lungi curse, aportul din timpul efortului urcă până la 75–90 g de carbohidrați pe oră (${pubmed('30747558', 'Burke și colab., 2019')}), din geluri, băutură sau mâncare. Noi nu vindem geluri. O porție de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați și 366 mg de sodiu în 300–400 ml de apă și conține și 2400 mg de creatină monohidrată; eticheta indică o porție pe antrenament. Calculul pe oră este în <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamente de peste 90 de minute</a>, iar suplimentele care au rost la alergare sunt în <a href="/blogs/news/suplimente-pentru-alergatori-maraton">suplimente pentru alergători</a>. Pentru 21 km, vezi <a href="/blogs/news/pregatire-semimaraton-alimentatie-hidratare">pregătirea pentru semimaraton</a>.</p>

${productBox(CB, 'Băutură pentru timpul efortului: 19,9 g de carbohidrați din Cluster Dextrin™, 366 mg de sodiu și 369 mg de potasiu în porția de 30 g, plus 2400 mg de creatină monohidrată. Pentru adulți.', 'Vezi Cluster Bomb')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Alimentație înainte de maraton: ce mănânci în ultimele zile?</h3>
<p>Mese obișnuite până cu două zile înainte. În ultimele 36–48 de ore, carbohidrați la fiecare masă și gustare, peste 8 g pe kilogram corp pe zi (${pubmed('42828472', 'Jones și colab., 2026')}), cu mai puține fibre și grăsimi. Nimic nou.</p>
<h3>Cu câte zile înainte de maraton începi încărcarea cu carbohidrați?</h3>
<p>Cu aproximativ două zile înainte. Faza de „golire” din protocoalele vechi nu mai este considerată necesară; ajunge să reduci antrenamentul și să crești carbohidrații.</p>
<h3>Ce mănânci în seara dinaintea maratonului?</h3>
<p>O cină cunoscută, de mărime obișnuită, bogată în carbohidrați și săracă în grăsimi și fibre: paste cu sos de roșii, orez cu pui sau cartofi copți. O mănânci devreme.</p>
<h3>Ce mănânci în dimineața maratonului?</h3>
<p>Un mic dejun încercat la alergările lungi, cu 1–4 g de carbohidrați pe kilogram, cu câteva ore înainte de start: pâine albă cu miere, banană, orez cu lapte sau cremă de orez.</p>
<h3>Ce nu mănânci înainte de maraton?</h3>
<p>Alimente noi, mâncăruri grase sau picante, porții mari de legume crude, leguminoase și cereale integrale. Fibrele și grăsimile sunt printre cauzele posibile ale problemelor digestive din cursă (${pubmed('21916794', 'Jeukendrup, 2011')}).</p>`;

const SOURCES = sources([
  src('Jones RO și colab. Dietary Carbohydrate Intake and Skeletal Muscle Glycogen: A Systematic Review and Meta-Analysis to Determine Optimal Carbohydrate Loading Strategies. Scand J Med Sci Sports. 2026;36(10):e70379.', '42828472', '10.1111/sms.70379'),
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  src('Jeukendrup AE. Nutrition for endurance sports: marathon, triathlon, and road cycling. J Sports Sci. 2011;29 Suppl 1:S91-9.', '21916794', '10.1080/02640414.2011.610348'),
  src('Burke LM, Jeukendrup AE, Jones AM, Mooses M. Contemporary Nutrition Strategies to Optimize Performance in Distance Runners and Race Walkers. Int J Sport Nutr Exerc Metab. 2019;29(2):117-129.', '30747558', '10.1123/ijsnem.2019-0004'),
  src('Stellingwerff T. Contemporary nutrition approaches to optimize elite marathon performance. Int J Sports Physiol Perform. 2013;8(5):573-8.', '23579229', '10.1123/ijspp.8.5.573'),
  src('American College of Sports Medicine; Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
]);

const RELATED = related([
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Aproximativ 30–60 g de carbohidrați pe oră și lichide după transpirație.' },
  { handle: 'crema-orez-inainte-antrenament-cand-cat-mananci', title: 'Crema de orez înainte de antrenament: când și cât mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-crema-orez-inainte-antrenament-cand-cat-mananci.jpg?v=1792059886', summary: 'O porție când ai puțin timp, două porții plus proteine când ai 2–3 ore.' },
]);

const META = {
  handle: 'alimentatie-inainte-de-maraton',
  title: 'Alimentație înainte de maraton: ce mănânci în ultimele zile',
  seoTitle: 'Alimentație înainte de maraton: ultimele 2 zile și startul',
  seoDesc: 'Alimentație înainte de maraton: câți carbohidrați pe kilogram în ultimele două zile, ce scoți din farfurie, cina dinainte și micul dejun din ziua cursei.',
  summary: 'Înainte de maraton mănânci, în ultimele 36–48 de ore, peste 8 g de carbohidrați pe kilogram corp pe zi, cu antrenament redus, fără faza de „golire” din protocoalele vechi. În dimineața cursei, un mic dejun cunoscut, cu 1–4 g de carbohidrați pe kilogram, cu câteva ore înainte de start. Scad fibrele și grăsimile și nu încerci nimic nou.',
  keyword: 'alimentație înainte de maraton',
  tags: ['Cremă de orez', 'hub:crema-de-orez', 'intent:ghid:alimentatie-inainte-de-maraton'],
  imageAlt: '',
  intrebariRadar: ['Alimentație înainte de maraton: ce mănânci în ultimele zile?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'energie rapid', 'cel mai bun', 'testat', 'boston', 'berlin', 'meniu', 'zidul'], ['cramp', 'reface', 'energie']);
