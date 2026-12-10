// Lotul 5 (7.12.2026), Radar AI: „Proteina whey îngrașă?”, „Câte calorii are o porție de proteină whey?”, „Când se ia proteina whey?”.
// Unghi: greutatea depinde de bilanțul caloric al zilei, nu de un aliment. Fără nicio promisiune legată de greutate; singura mențiune
// de sănătate e cea pentru proteine din Reg. 432/2012. Articol NOU (intent:mituri:whey-ingrasa-calorii); gainerul are articolul lui
// (gainerul-te-ingrasa-surplus-caloric-sau-grasime, intent:mituri:gainer-ingrasa), doar legat.
// Fapte de produs (Admin API, citire, 7.12.2026):
//   prime-whey-2000g (ACTIVE): Bourbon Vanilla, 30 g = 505,4 kJ / 120,9 kcal, grăsimi 2,0 g (saturate 1,1), carbohidrați 1,3 g (zaharuri 1,3),
//     fibre 0, proteine 24,4 g, sare 0,13 g; la 100 g: 403,0 kcal, 81,5 g proteine. Celelalte arome: 23,7–24,4 g proteine/porție. 66 de porții.
//   prime-whey-1000g (ACTIVE): Blueberry Vanilla, 30 g = 504,0 kJ / 120,6 kcal, grăsimi 2,0, carbohidrați 1,3, proteine 24,4 g, sare 0,12 g;
//     la 100 g: 401,9 kcal, 81,3 g proteine. 33 de porții. Mod de administrare (ambele): 30 g cu 150–200 ml apă sau lapte, 1–4 porții/zi.
//   Pagina produsului NU are tabelul fiecărei arome (doar Bourbon Vanilla la 2 kg și Blueberry Vanilla la 1 kg) → articolul spune asta.
// Lapte (USDA FoodData Central, Foundation Foods, citit azi prin API, la 100 g): integral 3,25% (FDC 746782) 60 kcal, 3,27 g proteine,
//   3,2 g grăsimi, 4,63 g carbohidrați; 2% (FDC 746778) 50 kcal, 3,36 / 1,9 / 4,9; degresat (FDC 746776) 34 kcal, 3,43 / 0,08 / 4,92.
//   Calcul la 200 g (≈ 200 ml, aproximativ): 120 / 100 / 68 kcal și 6,5 / 6,7 / 6,9 g proteine. Fără link (ghidul permite doar PubMed, doi, EUR-Lex).
// Calcule proprii (marcate „calcul aproximativ”): 24,4×4 + 1,3×4 + 2,0×9 = 120,8 kcal (factorii din Reg. 1169/2011, anexa XIV);
//   120,9 / 2000 kcal (consumul de referință, anexa XIII) ≈ 6%; exemplu 75 kg × 1,6 g/kg = 120 g proteine.
// Studii verificate azi (esummary + efetch abstract): 22215165 (Bray 2012). Verificat și nefolosit (lungime): 24834017 (Antonio 2014).
// Din biblioteca SURSE-PUBMED.md: 28698222 (Morton 2018), 28642676 (Jäger 2017), 24299050 (Schoenfeld 2013).
// Respins: 22434603 (Hall 2012, consens despre bilanțul energetic) – nu are rezumat pe PubMed, deci nu l-am putut citi.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const P1 = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };

const SHORT = shortBox([
  'Proteina whey nu îngrașă prin ea însăși: este un aliment cu calorii. Greutatea crește când mănânci, în total, mai multe calorii decât consumi.',
  'O porție de 30 g de Prime Whey are 120,9 kcal și 24,4 g de proteine (aroma Bourbon Vanilla, tubul de 2 kg), conform etichetei.',
  'Cu apă rămân caloriile pudrei. Cu 200 ml de lapte se adaugă aproximativ 70–120 kcal, după tipul de lapte.',
  'Porția se trece în totalul zilei, ca orice aliment. Eticheta recomandă 1–4 porții pe zi, în funcție de necesarul proteic.',
]);

const BODY = `<p><strong>Proteina whey nu îngrașă prin ea însăși: greutatea crește doar când totalul caloriilor din zi depășește ce consumi, indiferent din ce aliment vin. O porție de 30 g de Prime Whey are 120,9 kcal și 24,4 g de proteine (aroma Bourbon Vanilla), conform etichetei. Făcută cu lapte, are mai multe calorii.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc Prime Whey, pentru că îi cunoaștem eticheta cifră cu cifră; același calcul îl poți face pe orice proteină din zer.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Proteina whey îngrașă? Răspunsul scurt</a></li>
  <li><a href="#calorii-portie">Câte calorii are o porție de proteină whey</a></li>
  <li><a href="#apa-sau-lapte">Cu apă sau cu lapte: cât se schimbă caloriile</a></li>
  <li><a href="#totalul-zilei">Unde pui porția în totalul zilei</a></li>
  <li><a href="#ce-arata-studiile">Ce arată studiile despre proteine și greutate</a></li>
  <li><a href="#cand-se-ia">Când se ia proteina whey și cum o folosești</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Proteina whey îngrașă? Răspunsul scurt</h2>
<p>Nu, proteina whey nu îngrașă mai mult decât orice alt aliment cu aceleași calorii. Corpul nu ține evidența pe alimente, ci pe totalul zilei: dacă mănânci mai mult decât consumi, greutatea urcă; dacă mănânci cât consumi, rămâne pe loc.</p>
<p>Un shake este mâncare în formă lichidă și se adună cu restul meselor. Două situații în care oamenii dau vina pe pudră:</p>
<ul>
  <li><strong>Shake-ul vine peste mesele obișnuite.</strong> Dacă mâncai deja cât consumai și adaugi două porții pe zi, ai adăugat aproximativ 240 kcal în fiecare zi.</li>
  <li><strong>Shake-ul e făcut cu lapte, banană și unt de arahide.</strong> Caloriile vin mai ales din ce pui lângă pudră, nu din pudră.</li>
</ul>
<p>Proteina din zer nu are nici efectul opus: nu scade greutatea nimănui. Din ${REG}: „Proteinele contribuie la creșterea masei musculare” și „Proteinele contribuie la menținerea masei musculare”.</p>

<h2 id="calorii-portie">Câte calorii are o porție de proteină whey</h2>
<p>O porție de 30 g de Prime Whey are aproximativ 120 kcal: 120,9 kcal la aroma Bourbon Vanilla (tubul de 2 kg) și 120,6 kcal la Blueberry Vanilla (tubul de 1 kg).</p>
${table(['Per porție de 30 g', 'Prime Whey 2 kg, Bourbon Vanilla', 'Prime Whey 1 kg, Blueberry Vanilla'], [
  ['Valoare energetică', '505,4 kJ / 120,9 kcal', '504,0 kJ / 120,6 kcal'],
  ['Proteine', '24,4 g', '24,4 g'],
  ['Carbohidrați (din care zaharuri)', '1,3 g (1,3 g)', '1,3 g (1,3 g)'],
  ['Grăsimi (din care saturate)', '2,0 g (1,1 g)', '2,0 g (1,1 g)'],
  ['Sare', '0,13 g', '0,12 g'],
  ['La 100 g de pudră', '403,0 kcal, 81,5 g proteine', '401,9 kcal, 81,3 g proteine'],
])}
<p>Celelalte arome au tabelul lor, tipărit pe lateralul tubului, cu valori apropiate: între 23,7 și 24,4 g de proteine pe porție. Pagina produsului afișează tabelul complet doar pentru aceste două arome; pentru a ta, citești tubul.</p>
<p>De unde vin caloriile? Aproape toate din proteine. După factorii de conversie din ${REG1169} (4 kcal pe gramul de proteine sau de carbohidrați, 9 kcal pe gramul de grăsimi), cele 24,4 g de proteine dau aproximativ 98 kcal din cele 120,9 (calcul aproximativ).</p>
<p>Cum citești restul tabelului am explicat în ghidul <a href="/blogs/news/citesti-eticheta-unei-proteine-whey-verifici">cum citești eticheta unei proteine whey</a>.</p>

${productBox(P, 'Concentrat proteic din zer: 24,4 g de proteine și 120,9 kcal în porția de 30 g (Bourbon Vanilla). Tub de 2000 g, 66 de porții, 7 arome.', 'Vezi Prime Whey 2 kg')}

<h2 id="apa-sau-lapte">Cu apă sau cu lapte: cât se schimbă caloriile</h2>
<p>Cu apă, shake-ul are exact caloriile pudrei; cu lapte, se adaugă caloriile laptelui. Eticheta Prime Whey permite ambele variante.</p>
${table(['Shake (calcul aproximativ)', 'Calorii', 'Proteine'], [
  ['30 g Prime Whey + 200 ml apă', '120,9 kcal', '24,4 g'],
  ['30 g Prime Whey + 200 ml lapte degresat', 'aprox. 189 kcal', 'aprox. 31 g'],
  ['30 g Prime Whey + 200 ml lapte cu 2% grăsime', 'aprox. 221 kcal', 'aprox. 31 g'],
  ['30 g Prime Whey + 200 ml lapte integral (3,25% grăsime)', 'aprox. 241 kcal', 'aprox. 31 g'],
])}
<p>Valorile laptelui sunt cele din baza de date USDA FoodData Central, la 100 g: 34 kcal laptele degresat, 50 kcal cel cu 2% grăsime și 60 kcal cel integral, cu 3,3–3,4 g de proteine fiecare. Am socotit 200 ml ca aproximativ 200 g; cifra exactă o iei de pe cartonul tău.</p>
<p>Laptele integral dublează, practic, caloriile shake-ului. Comparația pe larg e în articolul <a href="/blogs/news/shake-proteic-apa-lapte-diferente-alegi">lapte proteic sau shake cu apă</a>.</p>

<h2 id="totalul-zilei">Unde pui porția în totalul zilei</h2>
<p>Porția de whey se trece în totalul zilei ca orice aliment: 120,9 kcal și 24,4 g de proteine. Față de consumul de referință al unui adult, de 2000 kcal pe zi (${REG1169}), o porție cu apă înseamnă aproximativ 6% din calorii.</p>
<ul>
  <li><strong>Vrei să îți menții greutatea:</strong> shake-ul înlocuiește o gustare sau completează o masă săracă în proteine.</li>
  <li><strong>Vrei să crești în greutate:</strong> shake-ul vine peste mese, eventual cu lapte. Dacă ținta e un surplus mare, vezi și <a href="/blogs/news/gainerul-te-ingrasa-surplus-caloric-sau-grasime">ce face un gainer</a>.</li>
  <li><strong>Mănânci mai puțin decât consumi:</strong> faci shake-ul cu apă și îl numeri la calorii.</li>
</ul>
<p>Exemplu de calcul (aproximativ, pentru 75 kg): la 1,6 g de proteine pe kilogram ai nevoie de 120 g pe zi. O porție de <a href="/products/prime-whey-2000g">Prime Whey 2 kg</a> acoperă 24,4 g, adică o cincime; restul vine din mâncare. Ținta ta o calculezi în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>
<p>Eticheta recomandă 1–4 porții pe zi; patru porții înseamnă aproximativ 484 kcal. La sportivii cu care lucrăm, una sau două sunt de obicei suficiente, pentru că mesele rămân baza.</p>

<h2 id="ce-arata-studiile">Ce arată studiile despre proteine și greutate</h2>
<p>Grăsimea corporală urmează surplusul de calorii, nu procentul de proteine din dietă (${pubmed('22215165', 'Bray și colab., 2012')}).</p>
<p>Într-un studiu controlat, 25 de adulți sănătoși au fost hrăniți 8 săptămâni cu aproximativ 954 kcal pe zi peste necesar, cu 5%, 15% sau 25% din energie din proteine. Grăsimea corporală a crescut asemănător în toate cele trei grupuri, iar autorii conchid că surplusul de calorii a explicat creșterea grăsimii (${pubmed('22215165', 'Bray și colab., 2012')}). Limitele: lot mic, condiții de laborator, supraalimentare impusă.</p>
<p>O meta-analiză cu 49 de studii și 1.863 de participanți a găsit că suplimentarea cu proteine adaugă câștiguri mici de forță și masă slabă la antrenamentul cu greutăți, fără câștig suplimentar peste aproximativ 1,6 g/kg pe zi (${pubmed('28698222', 'Morton și colab., 2018')}). Poziția ISSN recomandă 1,4–2,0 g/kg pe zi pentru cei care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>

<h2 id="cand-se-ia">Când se ia proteina whey și cum o folosești</h2>
<p>Proteina whey se ia când îți e comod: după antrenament, între mese sau dimineața. O meta-analiză a găsit că, odată ce totalul de proteine din zi e același, momentul nu a mai contat pentru forță și masă musculară (${pubmed('24299050', 'Schoenfeld și colab., 2013')}).</p>
<ul>
  <li><strong>Porție:</strong> o măsură (30 g) în 150–200 ml de apă sau lapte, agitată în shaker.</li>
  <li><strong>Câte pe zi:</strong> 1–4 porții, în funcție de necesarul proteic; nu depăși 4.</li>
  <li><strong>Cât ține un tub:</strong> 66 de porții la 2 kg și 33 de porții la <a href="/products/prime-whey-1000g">Prime Whey 1 kg</a>.</li>
  <li><strong>Cui nu i se potrivește:</strong> conține lapte (zer); eticheta nu îl recomandă copiilor și femeilor în perioada de sarcină sau alăptare.</li>
</ul>
<p>Detaliile despre moment sunt în ghidul <a href="/blogs/news/cand-se-ia-proteina">când se ia proteina</a>.</p>

${productBox(P, 'Tub de 2000 g cu 66 de porții de 30 g, 7 arome. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Proteina whey îngrașă?</h3>
<p>Nu prin ea însăși. Greutatea crește când totalul caloriilor din zi depășește ce consumi, indiferent de aliment. O porție de 30 g de Prime Whey are 120,9 kcal (Bourbon Vanilla), pe care le socotești la totalul zilei.</p>
<h3>Câte calorii are o porție de proteină whey?</h3>
<p>La Prime Whey, porția de 30 g are 120,9 kcal și 24,4 g de proteine (Bourbon Vanilla, 2 kg) sau 120,6 kcal (Blueberry Vanilla, 1 kg). Celelalte arome au valori apropiate, tipărite pe tub.</p>
<h3>Când se ia proteina whey?</h3>
<p>Când îți e comod: după antrenament, între mese sau dimineața. Totalul de proteine din zi contează mai mult decât ora. Eticheta Prime Whey recomandă 1–4 porții pe zi, în funcție de necesarul proteic.</p>
<h3>Proteina whey se ia cu apă sau cu lapte?</h3>
<p>Cu oricare. Cu apă rămân cele aproximativ 120 kcal ale pudrei; cu 200 ml de lapte ajungi la aproximativ 190–240 kcal, după tipul de lapte (calcul aproximativ).</p>

<p>Toate formatele și celelalte pudre le găsești în colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>.</p>`;

const SOURCES = sources([
  src('Bray GA și colab. Effect of dietary protein content on weight gain, energy expenditure, and body composition during overeating: a randomized controlled trial. JAMA. 2012;307(1):47-55.', '22215165', '10.1001/jama.2011.1918'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Schoenfeld BJ și colab. The effect of protein timing on muscle strength and hypertrophy: a meta-analysis. J Int Soc Sports Nutr. 2013;10(1):53.', '24299050', '10.1186/1550-2783-10-53'),
  SRC_REG432,
  'Regulamentul (UE) nr. 1169/2011 privind informarea consumatorilor cu privire la produsele alimentare (anexa XIII, consumul de referință de 2000 kcal; anexa XIV, factorii de conversie pentru calculul energiei). <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" rel="noopener">EUR-Lex</a>',
]);

const RELATED = related([
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta în g/kg și împarți pe 3–5 mese; pudra acoperă doar diferența.' },
  { handle: 'shake-proteic-apa-lapte-diferente-alegi', title: 'Lapte proteic sau shake cu apă: diferențe și ce alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-shake-proteic-apa-lapte-diferente-alegi-din-sedinta-foto-exterior-shaker-prime-1.jpg?v=1793885812', summary: 'Cu apă, shake-ul are doar valorile pudrei; cu lapte adaugă proteine și calorii din lapte.' },
]);

const META = {
  handle: 'proteina-whey-ingrasa-calorii-pe-portie',
  title: 'Proteina whey îngrașă? Câte calorii are o porție',
  seoTitle: 'Proteina whey îngrașă? Câte calorii are o porție',
  seoDesc: 'Proteina whey îngrașă? Doar dacă depășești caloriile zilei. O porție de Prime Whey are 120,9 kcal și 24,4 g de proteine; vezi calculul cu apă și cu lapte.',
  summary: 'Proteina whey nu îngrașă prin ea însăși: greutatea crește doar când totalul caloriilor din zi depășește ce consumi. O porție de 30 g de Prime Whey are 120,9 kcal și 24,4 g de proteine (Bourbon Vanilla), iar cu 200 ml de lapte ajunge la aproximativ 190–240 kcal.',
  keyword: 'proteina whey îngrașă',
  tags: ['Proteine', 'hub:pudra-proteica', 'intent:mituri:whey-ingrasa-calorii'],
  imageAlt: '',
  intrebariRadar: ['Proteina whey îngrașă?', 'Câte calorii are o porție de proteină whey?', 'Când se ia proteina whey?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['slăbe', 'slabi', 'arde', 'topește', 'metabolism'], ['slăb', 'arde', 'mușchi']);
