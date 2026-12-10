// Lotul 8 (10.12.2026), nr. 16: „Ce greutate de kettlebell alegi”. Căutări Google RO: kettlebell 16 kg · 12 kg · 8 kg · kettlebell swing.
// Dublură verificată (Admin API, 10.12): handle-ul nu există; niciun articol cu „kettlebell” în titlu. Nu vindem kettlebell-uri (spus în text).
// Unghi: ce greutate iei la început (cu limite), cum arată o sesiune acasă, proteinele din zi. Fără mărci de echipament, săli sau sportivi reali.
// Fapte de produs (Admin API + /products/<handle>.js, 10.12.2026; ACTIVE, cu stoc):
//   prime-whey-1000g (stoc 465): 33 de porții de 30 g, 150–200 ml apă sau lapte, 1–4 porții/zi; 24,4 g proteine și 120,6 kcal/porție (Blueberry Vanilla);
//     ingrediente: concentrat proteic din zer, glicină, L-lizină, arome, îndulcitori; alergen lapte; supliment pentru adulți.
//   creatina-creapure (stoc 134): porție 5 g, 3–5 g/zi; nu sub 18 ani, sarcină, alăptare (doar pomenită cu link, fără casetă).
// Mențiuni (Reg. 432/2012, formularea de pe pagina produsului): „Proteinele contribuie la creșterea masei musculare” / „la menținerea masei musculare”;
//   creatina: eforturi succesive, scurte, de mare intensitate, la 3 g/zi.
// Studii verificate azi (esummary + rezumat citit cu efetch): 22580981 (Lake și Lauder 2012: 21 de bărbați, 6 săptămâni, 2 sesiuni/săpt., 12 × 30 s swing /
//   30 s pauză, 12 kg sub 70 kg sau 16 kg peste 70 kg; 1RM genuflexiune +9,8%, săritura +19,8%, fără diferență față de grupul cu genuflexiuni cu săritură),
//   20300022 (Farrar 2010: 10 bărbați, 16 kg, 12 min, 265 ± 68 de swinguri, 86,8% din pulsul maxim, 65,3% din VO2max),
//   21107513 (Jay 2011: 40 de adulți, 85% femei, 8 săptămâni, 3 sesiuni/săpt.; forța extensorilor trunchiului a crescut, fitnessul aerob nu),
//   31497302 (Meigh 2019: 99 de publicații; efecte de obicei foarte mici până la mici, încredere scăzută).
//   Din bibliotecă (SURSE-PUBMED.md): 28698222 (Morton 2018).
// Reperele 8/12/16 kg pentru femei/bărbați sunt sfat practic de antrenor, marcat ca atare; doar regula 12/16 kg din Lake 2012 vine din studiu (bărbați).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };

const SHORT = shortBox([
  'Ce greutate de kettlebell alegi depinde de exercițiu: la swing (balans) poți lua mai mult decât la ridicările peste cap.',
  `Reper de început: femeile 8 kg, bărbații 12–16 kg pentru swing. Într-un studiu pe bărbați s-a lucrat cu 12 kg sub 70 kg corp și cu 16 kg peste (${pubmed('22580981', 'Lake și Lauder, 2012')}).`,
  'Tehnica decide greutatea: dacă spatele se rotunjește sau brațele trag, greutatea e prea mare.',
  'Proteinele din zi contează mai mult decât shake-ul de după sesiune.',
]);

const BODY = `<p><strong>Ce greutate de kettlebell alegi la început: pentru swing, un reper practic este 8 kg pentru femei și 12–16 kg pentru bărbați; pentru exercițiile peste cap, de obicei o treaptă mai jos. Reperul se ajustează după tehnică, nu după orgoliu: dacă nu poți face 10 repetări curate, greutatea este prea mare.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente pentru sală, nu echipament. Nu vindem kettlebell-uri; exemplele de alimentație folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-greutate">Ce greutate alegi: 8, 12 sau 16 kg</a></li>
  <li><a href="#ce-este-swing">Ce este swingul și ce au măsurat studiile</a></li>
  <li><a href="#acasa">Antrenament cu kettlebell acasă: o sesiune de început</a></li>
  <li><a href="#cand-cresti">Când treci la greutatea următoare</a></li>
  <li><a href="#proteine">Ce mănânci și câte proteine îți trebuie</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-greutate">Ce greutate alegi: 8, 12 sau 16 kg</h2>
<p>Greutatea potrivită pentru început este cea cu care faci 10 repetări corecte, cu spatele drept, și ți-ar mai rămâne 2–3 în rezervă. Tabelul de mai jos este reperul pe care îl folosim la începători; nu este o regulă măsurată, ci un punct de plecare.</p>
${table(['Exercițiu', 'Femei, început', 'Bărbați, început', 'De ce'], [
  ['Swing cu două mâini', '8 kg (12 kg cu experiență de sală)', '12–16 kg', 'mișcarea vine din șolduri, deci duci mai mult'],
  ['Genuflexiune cu kettlebell la piept', '8 kg', '12–16 kg', 'ții greutatea în fața corpului'],
  ['Ramat cu o mână', '8 kg', '12–16 kg', 'lucrează spatele, cu sprijin pe bancă'],
  ['Împins peste cap cu o mână', '4–6 kg', '8–12 kg', 'umerii sunt mai slabi decât șoldurile'],
  ['Ridicare turcească (get-up)', '4–6 kg sau fără greutate', '8 kg', 'învățarea mișcării vine înaintea greutății'],
])}
<p>Singura regulă de greutate măsurată pe care am găsit-o vine dintr-un studiu pe 21 de bărbați tineri: cei sub 70 kg au lucrat swing cu 12 kg, iar cei peste 70 kg cu 16 kg (${pubmed('22580981', 'Lake și Lauder, 2012')}). Pentru femei nu am găsit o regulă la fel de clară, de aceea dăm doar reperul practic.</p>
<p>Dacă iei un singur kettlebell pentru acasă, alege-l după swing, nu după împins: îl vei folosi cel mai des. Pentru exercițiile peste cap poți lucra cu o gantera mai ușoară, până crești în forță.</p>

${productBox(WHEY, 'Proteină din zer: 24,4 g de proteine în porția de 30 g (aroma Blueberry Vanilla), 33 de porții în tubul de 1 kg. Se amestecă cu 150–200 ml de apă sau lapte.', 'Vezi Prime Whey')}

<h2 id="ce-este-swing">Ce este swingul și ce au măsurat studiile</h2>
<p>Swingul este exercițiul de bază cu kettlebell: balansezi greutatea între picioare și o împingi în față până la nivelul pieptului, din extensia șoldurilor. Brațele doar țin mânerul; forța vine din fese și din spatele coapselor.</p>
<ul>
  <li><strong>Forță.</strong> În studiul de mai sus, după 6 săptămâni cu două sesiuni pe săptămână (12 reprize de 30 de secunde de swing, cu 30 de secunde pauză), forța maximă la genuflexiune a crescut cu 9,8%, iar înălțimea săriturii cu 19,8%, la fel ca în grupul care a făcut genuflexiuni cu săritură (${pubmed('22580981', 'Lake și Lauder, 2012')}).</li>
  <li><strong>Puls.</strong> Zece bărbați au făcut cât mai multe swinguri în 12 minute, cu 16 kg: în medie 265. Pulsul a ajuns la 86,8% din maxim, iar consumul de oxigen la 65,3% din maxim (${pubmed('20300022', 'Farrar și colab., 2010')}). Pulsul mare nu înseamnă automat un efort aerob la fel de mare.</li>
  <li><strong>Adulți care lucrează.</strong> Un studiu randomizat pe 40 de adulți, 85% femei, cu 3 sesiuni pe săptămână timp de 8 săptămâni, a găsit forță mai mare la mușchii spatelui, dar fără schimbări la condiția fizică aerobă (${pubmed('21107513', 'Jay și colab., 2011')}).</li>
</ul>
<p>Limita trebuie spusă: o recenzie care a strâns 99 de publicații despre kettlebell a găsit efecte de obicei foarte mici până la mici și studii puține, cu grupuri mici (${pubmed('31497302', 'Meigh și colab., 2019')}). Kettlebell-ul este un instrument bun și practic, nu unul magic.</p>

<h2 id="acasa">Antrenament cu kettlebell acasă: o sesiune de început</h2>
<p>O sesiune de început acasă durează 20–30 de minute și are 4–5 exerciții, de 2–3 ori pe săptămână, cu o zi liberă între ele. Ai nevoie de un singur kettlebell, de 2 metri liberi în jur și de o podea care nu alunecă.</p>
<ol>
  <li>Încălzire: 5 minute de mers pe loc, rotiri de șold, 10 genuflexiuni fără greutate.</li>
  <li>Deadlift cu kettlebell (ridicare de la sol): 3 serii de 10, ca să înveți mișcarea din șold.</li>
  <li>Swing cu două mâini: 5 serii de 10–15, cu pauză până respiri normal.</li>
  <li>Genuflexiune cu kettlebell la piept: 3 serii de 8–10.</li>
  <li>Ramat cu o mână: 3 serii de 8–10 pe fiecare parte.</li>
  <li>Plank: 3 × 20–30 de secunde.</li>
</ol>
<p>Dacă ai dureri de spate, o accidentare recentă sau ești în sarcină, întreabă medicul înainte. Oprești seria când tehnica se strică, nu când nu mai poți deloc.</p>

<h2 id="cand-cresti">Când treci la greutatea următoare</h2>
<p>Treci la greutatea următoare când faci toate seriile din program cu tehnică curată și ți-ar mai rămâne cel puțin 3 repetări în fiecare serie. La kettlebell, salturile sunt mari: de la 8 la 12 kg înseamnă 50% în plus, așa că urci întâi numărul de repetări, apoi greutatea.</p>
<ul>
  <li>Swing: de la 10 la 20 de repetări pe serie, apoi greutatea următoare, revenind la 10.</li>
  <li>Exercițiile peste cap: rămâi mai mult pe aceeași greutate; umerii se adaptează mai încet.</li>
  <li>Al doilea kettlebell, mai greu, are sens după 6–8 săptămâni de lucru constant.</li>
</ul>

<h2 id="proteine">Ce mănânci și câte proteine îți trebuie</h2>
<p>La antrenamentul cu kettlebell nu ai nevoie de o dietă specială: contează proteinele și caloriile din toată ziua. O meta-analiză pe 49 de studii a găsit că suplimentele de proteine au adăugat câștiguri mici la forță și masă musculară, iar peste aproximativ 1,6 g/kg pe zi nu s-a mai văzut un câștig în plus (${pubmed('28698222', 'Morton și colab., 2018')}).</p>
<p>Calcul aproximativ pentru o persoană de 70 kg: 1,6 × 70 = 112 g de proteine pe zi, din 3–4 mese. O porție de <a href="/products/prime-whey-1000g">Prime Whey</a> aduce 24,4 g și 120,6 kcal (aroma Blueberry Vanilla), deci acoperă doar o parte. Proteinele contribuie la creșterea masei musculare și la menținerea ei (${REG}).</p>
<p>Dacă te antrenezi la sală pe lângă kettlebell, creatina este al doilea supliment cu sens: mențiunea autorizată privește eforturile succesive, scurte, de mare intensitate, la 3 g pe zi. Detalii în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">cum calculezi proteina pe zi</a> și <a href="/blogs/news/suplimente-pentru-forta">suplimente pentru forță</a>. Toate aromele de proteină sunt în colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>.</p>

${productBox(WHEY, 'Concentrat proteic din zer, cu glicină și L-lizină adăugate; conține lapte. Eticheta recomandă 1–4 porții pe zi, după necesarul de proteine. Pentru adulți.', 'Comandă Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce greutate de kettlebell alegi ca femeie începătoare?</h3>
<p>De obicei 8 kg pentru swing și genuflexiune, și 4–6 kg pentru exercițiile peste cap. Dacă ai deja experiență de sală, poți începe swingul cu 12 kg. Reperul este practic, nu o regulă măsurată.</p>
<h3>Kettlebell de 16 kg: e bun pentru început?</h3>
<p>Pentru un bărbat cu peste 70 kg, 16 kg este o greutate obișnuită de început la swing; așa s-a lucrat și într-un studiu pe bărbați tineri (${pubmed('22580981', 'Lake și Lauder, 2012')}). Pentru împins peste cap, 16 kg este de obicei prea mult la început.</p>
<h3>Kettlebell de 12 kg sau de 8 kg?</h3>
<p>Alegi 12 kg dacă faci 15 swinguri curate cu 8 kg fără efort mare. Dacă cumperi unul singur și ești la început, pentru femei 8 kg este alegerea mai sigură, iar pentru bărbați 12 kg.</p>
<h3>De câte ori pe săptămână faci kettlebell swing?</h3>
<p>De 2–3 ori pe săptămână, cu o zi liberă între sesiuni, este suficient la început. Un studiu a văzut creșteri de forță cu doar 2 sesiuni pe săptămână, timp de 6 săptămâni (${pubmed('22580981', 'Lake și Lauder, 2012')}).</p>
<h3>Ai nevoie de proteină dacă te antrenezi cu kettlebell acasă?</h3>
<p>Nu neapărat: dacă mesele îți acoperă necesarul, pudra nu e obligatorie. Ea ajută doar când nu ajungi la ținta zilnică din mâncare.</p>`;

const SOURCES = sources([
  src('Lake JP, Lauder MA. Kettlebell swing training improves maximal and explosive strength. J Strength Cond Res. 2012;26(8):2228-33.', '22580981', '10.1519/JSC.0b013e31825c2c9b'),
  src('Farrar RE și colab. Oxygen cost of kettlebell swings. J Strength Cond Res. 2010;24(4):1034-6.', '20300022', '10.1519/JSC.0b013e3181d15516'),
  src('Jay K și colab. Kettlebell training for musculoskeletal and cardiovascular health: a randomized controlled trial. Scand J Work Environ Health. 2011;37(3):196-203.', '21107513', '10.5271/sjweh.3136'),
  src('Meigh NJ și colab. Kettlebell training in clinical practice: a scoping review. BMC Sports Sci Med Rehabil. 2019;11:19.', '31497302', '10.1186/s13102-019-0130-z'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta, împarți pe 3–5 mese, iar pudra acoperă doar diferența.' },
  { handle: 'cand-se-ia-proteina', title: 'Când se ia proteina: înainte sau după antrenament? Ce contează', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-whey-isolate-proteina-prime-whey-go-protein-timing-1775824267307.png?v=1792129206', summary: 'Totalul de proteine din zi contează mai mult decât minutul exact.' },
]);

const META = {
  handle: 'antrenament-cu-kettlebell-ce-greutate-alegi',
  title: 'Ce greutate de kettlebell alegi: 8, 12 sau 16 kg la început',
  seoTitle: 'Ce greutate de kettlebell alegi: 8, 12 sau 16 kg',
  seoDesc: 'Ce greutate de kettlebell alegi la început: repere de 8, 12 și 16 kg pentru femei și bărbați, o sesiune acasă, când crești greutatea și câte proteine iei.',
  summary: 'Pentru swing, un reper practic de început este 8 kg pentru femei și 12–16 kg pentru bărbați; pentru exercițiile peste cap, o treaptă mai jos. Greutatea corectă este cea cu care faci 10 repetări curate, cu spatele drept.',
  keyword: 'ce greutate de kettlebell',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:cum-alegi:kettlebell-greutate'],
  imageAlt: 'Sportivă în sala de forță ridicând o greutate ținută cu ambele mâini între picioare, în poziție de genuflexiune largă, lângă saci de antrenament și un tub de cremă de ovăz Instant Oat Cream',
  intrebariRadar: ['kettlebell 16 kg', 'kettlebell 12 kg', 'kettlebell 8 kg', 'kettlebell swing', 'Ce greutate de kettlebell aleg ca începător?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'energie rapid', 'sursă de', ' lei', 'arde', 'tonifi'], ['slăb', 'arde', 'garantat']);
