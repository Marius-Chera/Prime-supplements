// Lotul 7 (10.12.2026), extindere, nr. 41: articol NOU „Pregătire pentru semimaraton: alimentație și hidratare” (BRIEF.md, tabelul extinderii).
// Căutări (Google România): „pregătire pentru semimaraton”, „antrenament pentru semimaraton” – puse ca întrebări <h3> în FAQ.
// Fără planuri de antrenament, fără curse, cluburi sau sportivi reali: articolul acoperă doar mâncarea și lichidele.
// Dubluri verificate (Admin API + live, 10.12.2026): handle-ul nu există. Articole apropiate, doar legate, nu repetate:
//   antrenamente-peste-90-minute-carbohidrati-hidratare (tabelul cu grame pe durată, ce conține Cluster Bomb, 400–800 ml/oră),
//   intra-workout-doza-carbohidrati-antrenament (grame pe oră, diluția de 6–8%), crema-orez-inainte-antrenament-cand-cat-mananci,
//   suplimente-pentru-alergatori-maraton (nr. 5 din lot, articolul mare; 404 până la publicare).
//   Unghiul de aici: cronologia (săptămânile de pregătire → ultimele două zile → dimineața → cursa → după), nu calculul pe oră.
// Fapte de produs (Admin API, doar citire, 10.12.2026; ACTIVE, cu stoc):
//   cluster-bomb-1000g (145): porție 30 g în 300–400 ml apă, băută pe parcursul antrenamentului; 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal,
//     sodiu 366 mg, potasiu 369 mg (18,5% VNR), 2400 mg creatină monohidrată, 2400 mg EAA, 2400 mg L-citrulină; cafeina nu apare în ingrediente.
//   crema-de-orez-tort-de-ciocolata (139): aliment; 45 g cu 150–200 ml apă sau lapte rece, fără fierbere; 32,6 g glucide, 1,4 g fibre, 0,65 g grăsimi / 45 g;
//     poate conține urme de lapte, ou, soia, grâu, pește. Geluri NU vindem: sunt descrise neutru, fără mărci.
// Mențiune (text oficial RO, Reg. 432/2012 consolidat, citit azi pe EUR-Lex în browser): „Soluțiile carbohidrați – electroliți contribuie la menținerea
//   rezistenței la efort în timpul exercițiilor fizice prelungite”; condiții: 80–350 kcal/l din carbohidrați, sodiu 460–1150 mg/l, osmolalitate 200–330 mOsm/kg.
//   Prezentată ca informație generală; NU pentru Cluster Bomb (osmolalitatea nu e declarată pe etichetă). În text e scrisă cu cratimă, ca în articolul nr. 5.
// Studii verificate azi cu esummary + efetch (rezumat citit): 30747558 (Burke 2019), 21660838 (Burke 2011), 28332114 (Jeukendrup 2017),
//   17277604 (Sawka 2007), 28919842 (Kerksick 2017; + text integral PMC5596471: ≥ 8 g/kg/zi cu volum redus de antrenament; 1–4 g/kg în orele
//   dinaintea eforturilor ≥ 70% VO2max de peste 90 de minute), 24791919 (de Oliveira 2014; + text integral PMC4008808: 30–90% dintre alergătorii
//   de distanță; evită alimentele bogate în fibre în ziua sau zilele dinaintea competiției, „pe baza unor cercetări limitate”).
//   Renunțat: 26102445 (consensul despre hiponatremie) și 26891166 (Thomas 2016) nu au rezumat pe PubMed; nicio cifră din ele.
// Calcule proprii, marcate în text: 8 g/kg la 70 kg = 560 g; 2 porții de cremă de orez = 65,2 g glucide; 2% din 70 kg = 1,4 kg.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };
const RICE = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };

const SHORT = shortBox([
  'În săptămânile de pregătire testezi la alergările lungi exact ce vei mânca și bea în ziua cursei.',
  'În ultimele două zile pui carbohidrații în centrul fiecărei mese și reduci fibrele.',
  'În dimineața cursei: o masă cunoscută, bogată în carbohidrați, cu câteva ore înainte de start.',
  'În cursă, dacă alergi peste o oră: 30–60 g de carbohidrați pe oră și apă după cât transpiri.',
]);

const BODY = `<p><strong>Într-o pregătire pentru semimaraton, momentele care contează la alimentație și hidratare sunt trei: mai mulți carbohidrați în ultimele două zile, o masă cunoscută, bogată în carbohidrați, cu câteva ore înainte de start și, dacă alergi peste o oră, 30–60 g de carbohidrați pe oră în cursă, cu apă după cât transpiri. Tot ce folosești în ziua cursei testezi dinainte, la alergările lungi.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sportivi. Nu dăm aici planuri de antrenament, doar partea de mâncare și lichide; exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#plan">Pregătire pentru semimaraton: planul de alimentație pe scurt</a></li>
  <li><a href="#saptamani">În săptămânile de pregătire: antrenezi și stomacul</a></li>
  <li><a href="#ultimele-zile">Ultimele două zile: mai mulți carbohidrați, mai puține fibre</a></li>
  <li><a href="#dimineata">Dimineața cursei: ultima masă și apa</a></li>
  <li><a href="#in-cursa">În cursă: carbohidrați și lichide</a></li>
  <li><a href="#dupa-sosire">După sosire</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="plan">Pregătire pentru semimaraton: planul de alimentație pe scurt</h2>
<p>Planul de alimentație pentru un semimaraton (21,1 km) se așază pe o linie a timpului, de la alergările lungi până la masa de după cursă.</p>
${table(['Moment', 'Ce faci', 'De ce'], [
  ['Săptămânile de pregătire', 'bei și mănânci la alergările lungi ce vei folosi în cursă', 'stomacul se obișnuiește, iar tu afli ce tolerezi'],
  ['Ultimele două zile', 'carbohidrați la fiecare masă, mai puține fibre și grăsimi', 'pornești cu rezervele de glicogen pline'],
  ['Dimineața cursei', 'masă cunoscută, bogată în carbohidrați, cu câteva ore înainte', 'timp pentru digestie'],
  ['În cursă', '30–60 g de carbohidrați pe oră, dacă alergi peste o oră; apă', 'efortul lung consumă rezervele și apa'],
  ['După sosire', 'apă, mâncare sărată, carbohidrați și proteine', 'pui la loc ce ai pierdut'],
])}

${productBox(CB, 'Băutură pentru timpul efortului: porția de 30 g are 19,9 g de carbohidrați și 366 mg de sodiu, conform etichetei. Se amestecă în 300–400 ml de apă.', 'Vezi Cluster Bomb')}

<h2 id="saptamani">În săptămânile de pregătire: antrenezi și stomacul</h2>
<p>În săptămânile de pregătire, alergările lungi sunt și repetiția pentru mâncare și băutură. O recenzie arată că golirea stomacului și confortul digestiv se pot „antrena” și că o alimentație bogată în carbohidrați crește capacitatea intestinului de a-i absorbi în timpul efortului (${pubmed('28332114', 'Jeukendrup, 2017')}).</p>
<p>Motivul practic: problemele digestive sunt frecvente la alergare. O analiză estimează că 30–90% dintre alergătorii de distanță au avut neplăceri intestinale legate de efort, în funcție de cum au fost numărate (${pubmed('24791919', 'de Oliveira și colab., 2014')}).</p>
<ul>
  <li>Alegi din timp băutura sau gelurile și le folosești la fiecare alergare lungă.</li>
  <li>Notezi ce ai mâncat înainte și cum te-ai simțit.</li>
  <li>Te cântărești înainte și după, ca să afli cât transpiri.</li>
</ul>
<p>Regula care rezultă: nimic nou în ziua cursei.</p>

<h2 id="ultimele-zile">Ultimele două zile: mai mulți carbohidrați, mai puține fibre</h2>
<p>În ultimele două zile crești carbohidrații din farfurie, ca să pornești cu glicogenul plin. Societatea Internațională de Nutriție Sportivă notează că rezervele de glicogen se umplu la maximum cu o alimentație bogată în carbohidrați, de 8–12 g pe kilogram pe zi (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
<p>La 70 kg, 8 g pe kilogram înseamnă 560 g de carbohidrați pe zi (calcul aproximativ). Este o cifră pentru sportivi cu volum mare; pentru un prim semimaraton nu trebuie să numeri gramele. Ajunge ca orezul, pastele, cartofii, pâinea sau fructele să fie în centrul fiecărei mese, iar porțiile de salate, leguminoase și prăjeli să scadă.</p>
<p>Fibrele au un motiv separat: aceeași analiză despre problemele digestive recomandă evitarea alimentelor bogate în fibre în ziua sau zilele dinaintea competiției, cu precizarea că sfatul se bazează pe cercetări limitate (${pubmed('24791919', 'de Oliveira și colab., 2014')}). O recenzie dedicată alergătorilor de distanță, care include semimaratonul, pune la baza strategiei de cursă tocmai mesele bogate în carbohidrați din orele și zilele dinainte (${pubmed('30747558', 'Burke și colab., 2019')}).</p>

<h2 id="dimineata">Dimineața cursei: ultima masă și apa</h2>
<p>În dimineața cursei mănânci, cu câteva ore înainte de start, o masă pe care ai mai mâncat-o înaintea alergărilor lungi. Pentru eforturile intense de peste 90 de minute se recomandă de obicei mese sau gustări cu 1–4 g de carbohidrați pe kilogram, în orele dinainte (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
<p>Exemple: pâine albă cu miere și o banană, orez cu puțin iaurt sau două porții de <a href="/products/crema-de-orez-tort-de-ciocolata">cremă de orez Prime Creamy Rice</a>. Două porții (90 g) au 65,2 g de glucide (calcul aproximativ, din 32,6 g pe porție) și se prepară fără fierbere, câte 45 g cu 150–200 ml de apă sau lapte rece. Porția de 45 g are 1,4 g de fibre și 0,65 g de grăsimi, conform etichetei. Cât și când, în <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">crema de orez înainte de antrenament</a>.</p>
<p>Cu apa începi din timp. Colegiul American de Medicină Sportivă recomandă ca hidratarea dinainte să înceapă cu cel puțin câteva ore înainte de efort, ca lichidul să se absoarbă și urina să revină la normal (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>

<h2 id="in-cursa">În cursă: carbohidrați și lichide</h2>
<p>În cursă, carbohidrații contează dacă alergi mai mult de aproximativ o oră, iar ținta obișnuită este de 30–60 g pe oră. O recenzie a recomandărilor pentru sportivi arată că la eforturile intense de circa o oră ajung cantități mici, iar cele de până la 90 g pe oră privesc probele de peste două ore și jumătate (${pubmed('21660838', 'Burke și colab., 2011')}).</p>
<ul>
  <li><strong>Băutură:</strong> o porție de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați, din Cluster Dextrin™, în 300–400 ml de apă. Eticheta indică o porție pe antrenament, deci restul vine din altă parte. Porția are și 2400 mg de creatină monohidrată.</li>
  <li><strong>Geluri:</strong> noi nu vindem geluri. Dacă le folosești, citești pe plic gramele de carbohidrați și le bei cu apă.</li>
  <li><strong>Mâncare:</strong> bucăți mici de banană sau curmale, dacă le-ai testat.</li>
</ul>
<p>Pentru băuturile de efort există o mențiune autorizată în UE: „Soluțiile carbohidrați-electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” (${REG}). Se aplică doar băuturilor cu 80–350 kcal pe litru din carbohidrați, 460–1150 mg de sodiu pe litru și osmolalitatea între 200 și 330 mOsm/kg. Pentru Cluster Bomb nu o folosim, fiindcă eticheta nu declară osmolalitatea.</p>
<p>La lichide, reperul este să nu pierzi peste 2% din greutate, adică 1,4 kg la 70 kg (calcul aproximativ), după un plan făcut pe transpirația ta (${pubmed('17277604', 'Sawka și colab., 2007')}). Nu bei cât de mult poți, ci cât ai stabilit la alergările lungi. Calculul pe oră este în <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamente de peste 90 de minute</a>, iar diluția în <a href="/blogs/news/intra-workout-doza-carbohidrati-antrenament">doza de carbohidrați pe oră</a>.</p>

<h2 id="dupa-sosire">După sosire</h2>
<p>După sosire bei apă treptat și mănânci, în următoarele ore, o masă sărată cu carbohidrați și proteine. Scopul este înlocuirea lichidelor și a electroliților pierduți (${pubmed('17277604', 'Sawka și colab., 2007')}); graba ține doar de cât de repede alergi din nou.</p>
<p>Ce nu îți trebuie pentru un semimaraton: creatina și aminoacizii nu schimbă nimic în ziua cursei. Unde își au locul am scris în <a href="/blogs/news/suplimente-pentru-alergatori-maraton">suplimente pentru alergători</a>. Alte băuturi pentru timpul efortului sunt în colecția <a href="/collections/suplimente-intra-workout">Intra-workout</a>.</p>

${productBox(RICE, 'Cremă de orez instant, fără fierbere: 45 g cu 150–200 ml de apă sau lapte rece. O porție are 32,6 g de glucide și 1,4 g de fibre, conform etichetei.', 'Vezi crema de orez')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Pregătire pentru semimaraton: ce mănânci în ultima săptămână?</h3>
<p>Mănânci ca de obicei până cu două zile înainte. În ultimele două zile pui carbohidrații în centrul fiecărei mese și reduci fibrele și grăsimile. Nu încerci alimente noi.</p>
<h3>Antrenament pentru semimaraton: ce mănânci și ce bei la alergările lungi?</h3>
<p>Exact ce vei folosi în cursă: aceeași masă de dinainte, aceeași băutură sau aceleași geluri. Stomacul se obișnuiește cu ele (${pubmed('28332114', 'Jeukendrup, 2017')}). Planul de alergare îl faci cu un antrenor; aici vorbim doar despre mâncare și lichide.</p>
<h3>Ai nevoie de geluri la semimaraton?</h3>
<p>Nu neapărat de geluri, dar de carbohidrați, da, dacă alergi mai mult de o oră: 30–60 g pe oră, din băutură, geluri sau mâncare (${pubmed('21660838', 'Burke și colab., 2011')}).</p>
<h3>Ce mănânci în dimineața semimaratonului?</h3>
<p>O masă cunoscută, bogată în carbohidrați și săracă în fibre și grăsimi, cu câteva ore înainte de start: pâine albă cu miere, orez sau cremă de orez.</p>
<h3>Câtă apă bei la semimaraton?</h3>
<p>Nu există o cifră pentru toți. Afli cât transpiri cântărindu-te înainte și după alergările lungi și bei cât să nu pierzi peste 2% din greutate.</p>
`;

const SOURCES = sources([
  src('Burke LM, Jeukendrup AE, Jones AM, Mooses M. Contemporary Nutrition Strategies to Optimize Performance in Distance Runners and Race Walkers. Int J Sport Nutr Exerc Metab. 2019;29(2):117-129.', '30747558', '10.1123/ijsnem.2019-0004'),
  src('Burke LM și colab. Carbohydrates for training and competition. J Sports Sci. 2011;29 Suppl 1:S17-27.', '21660838', '10.1080/02640414.2011.585473'),
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  src('Jeukendrup AE. Training the Gut for Athletes. Sports Med. 2017;47(Suppl 1):101-110.', '28332114', '10.1007/s40279-017-0690-6'),
  src('de Oliveira EP, Burini RC, Jeukendrup A. Gastrointestinal complaints during exercise: prevalence, etiology, and nutritional recommendations. Sports Med. 2014;44 Suppl 1:S79-85.', '24791919', '10.1007/s40279-014-0153-2'),
  src('American College of Sports Medicine; Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Aproximativ 30–60 g de carbohidrați pe oră și lichide după transpirație.' },
  { handle: 'intra-workout-doza-carbohidrati-antrenament', title: 'Doza de carbohidrați intra-workout: câte grame pe oră', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cluster-bomb-sedinta-foto-sala-16x9.jpg?v=1795908881', summary: 'Câte grame pe oră, după durata efortului, și în câtă apă diluezi.' },
]);

const META = {
  handle: 'pregatire-semimaraton-alimentatie-hidratare',
  title: 'Pregătire pentru semimaraton: alimentație și hidratare',
  seoTitle: 'Pregătire pentru semimaraton: ce mănânci și ce bei',
  seoDesc: 'Pregătire pentru semimaraton: ce mănânci în ultimele zile și în dimineața cursei, câți carbohidrați și câtă apă iei pe traseu și ce testezi dinainte.',
  summary: 'În pregătirea pentru semimaraton, alimentația are trei momente: mai mulți carbohidrați în ultimele două zile, o masă cunoscută, bogată în carbohidrați, cu câteva ore înainte de start și, dacă alergi peste o oră, 30–60 g de carbohidrați pe oră în cursă, cu apă după cât transpiri. Tot ce folosești în ziua cursei testezi dinainte, la alergările lungi.',
  keyword: 'pregătire pentru semimaraton',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:ghid:pregatire-semimaraton-alimentatie-hidratare'],
  imageAlt: '',
  intrebariRadar: ['Pregătire pentru semimaraton: ce mănânci în ultima săptămână?', 'Antrenament pentru semimaraton: ce mănânci și ce bei la alergările lungi?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['crampe', 'energie', 'sursă de', 'refacere', 'febr', 'accelereaz', 'cel mai bun', 'fără gluten', 'cafein', 'somn'], ['reface', 'energie', 'cramp']);
