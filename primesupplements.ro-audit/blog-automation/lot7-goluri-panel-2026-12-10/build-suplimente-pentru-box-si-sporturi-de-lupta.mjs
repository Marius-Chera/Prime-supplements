// Lotul 7 (10.12.2026), nr. 8: articol NOU „Suplimente pentru box și sporturi de luptă” (seo/RADAR-AI-GOLURI-PANEL-2026-12-10.md).
// Întrebare din afara panelului: „Ce suplimente recomanzi pentru sporturi de luptă (box, MMA)?”.
// Handle verificat azi prin Admin API: nu există. Articole apropiate (doar legate): izolat-proteic-din-zer-cum-alegi, ce-este-creatina,
//   creatina-si-retentia-de-apa, cata-proteina-trebuie-zi-calcul-greutate-obiectiv, antrenamente-peste-90-minute-carbohidrati-hidratare, bcaa-vs-eaa.
// REGULA TEMEI (BRIEF lot 7): nimic despre scăderea rapidă în greutate, pierderea de lichide pentru categorie, saună sau diuretice.
//   Doar alimentație, hidratare, proteine, creatină, carbohidrați. Din recenzia 41901059 se folosește exclusiv constatarea despre aportul de
//   energie și carbohidrați; partea despre perioada dinaintea competiției NU se preia.
// Fără cluburi, ligi, federații sau sportivi reali. Fără prețuri.
// Fapte de produs (Admin API, metafield-uri custom.*, 10.12.2026; toate ACTIVE și cu stoc):
//   prime-whey-2000g (stoc 624): 24,4 g proteine, 1,3 g carbohidrați, 2,0 g grăsimi / 30 g (Bourbon Vanilla); 66 porții; 1–4 porții pe zi.
//   pure-isolate-2000g (stoc 378): 23,5 g proteine, 0,26 g carbohidrați, 0,26 g grăsimi / 27 g; 74 de porții.
//   creatina-creapure (stoc 136): un ingredient, porție 5 g, 3–5 g pe zi; nu se recomandă sub 18 ani, în sarcină și alăptare.
//   eaa-aminoacizi-esentiali (stoc 310): 5350 mg din 8 aminoacizi esențiali / 6 g (fără histidină), 1–3 porții pe zi; nu se administrează copiilor.
//   cluster-bomb-1000g (stoc 145): 30 g în 300–400 ml apă: 19,9 g carbohidrați, sodiu 366 mg, potasiu 369 mg, 2400 mg creatină monohidrată,
//     2400 mg EAA, 2400 mg L-citrulină; fără cafeină în lista de ingrediente.
// Mențiuni: formulările citite azi din textul consolidat al Reg. 432/2012 (EUR-Lex, versiunea 17.05.2021): creatină, proteine, glucide după efort.
//   Cafeina, EAA și BCAA nu au mențiuni autorizate.
// Studii verificate azi (esummary + efetch, rezumat citit): 25358529 (Chaabène 2015), 41901059 (Herrero Barceló 2026),
//   35807770 (Vicente-Salar 2022), 37800468 (Ferrando 2023, recitit).
//   Din bibliotecă (SURSE-PUBMED.md): 28642676 (Jäger 2017), 28615996 (Kreider 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  'În box și în sporturile de luptă, baza este mâncarea: destule calorii, carbohidrați pentru antrenamente și proteine în fiecare zi.',
  'Mențiuni autorizate în UE au proteinele și creatina monohidrată (3 g pe zi); EAA și cafeina nu au.',
  `O recenzie a 55 de studii pe sportivi de luptă a găsit dovezi solide doar pentru cafeină; pentru creatină cere studii în plus (${pubmed('35807770', 'Vicente-Salar și colab., 2022')}).`,
  'Creatina și proteinele noastre sunt pentru adulți; sub 18 ani, mâncarea vine întâi.',
]);

const BODY = `<p><strong>Sunt puține suplimente pentru box și sporturi de luptă care au rost: o proteină din zer sau un izolat, dacă nu ajungi la proteine din mâncare, creatina monohidrată, 3–5 g pe zi, pentru eforturile scurte și repetate, și carbohidrați la antrenamentele lungi. Aminoacizii esențiali sunt opționali. Mâncarea, apa și somnul rămân pe primul loc.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce suplimente au rost în sporturile de luptă: răspunsul scurt</a></li>
  <li><a href="#efort">Ce cere corpului un meci de box</a></li>
  <li><a href="#proteine">Proteinele: zer sau izolat</a></li>
  <li><a href="#creatina">Creatina la box: ce se știe</a></li>
  <li><a href="#carbohidrati">Carbohidrații și apa la antrenament</a></li>
  <li><a href="#eaa">Aminoacizii esențiali și cafeina</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce suplimente au rost în sporturile de luptă: răspunsul scurt</h2>
<p>În box, kickbox, MMA, judo sau lupte au rost suplimentele care completează mâncarea: proteine, creatină și carbohidrați.</p>
${table(['Supliment', 'Mențiune autorizată în UE', 'Când are rost'], [
  ['Proteină din zer sau izolat', 'da: creșterea și menținerea masei musculare', 'când nu ajungi la proteine din mâncare'],
  ['Creatină monohidrată', 'da, la 3 g pe zi: eforturi succesive, scurte, de mare intensitate', 'zilnic, la adulții care se antrenează intens'],
  ['Carbohidrați la efort și după', 'da, după efort, la 4 g pe kilogram', 'la antrenamente lungi sau două pe zi'],
  ['Aminoacizi esențiali (EAA)', 'nu', 'opțional; adaugă puțin peste o proteină completă'],
  ['Cafeină', 'nu', 'studiată la doze mari; citești eticheta'],
])}

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 66 de porții, 7 arome. Proteinele contribuie la creșterea și menținerea masei musculare.', 'Vezi Prime Whey')}

<h2 id="efort">Ce cere corpului un meci de box</h2>
<p>Un meci de box cere reprize scurte de efort foarte intens, cu pauze scurte între ele, pe un fond bun de rezistență. O recenzie despre boxul amator descrie boxerii de nivel înalt ca având o condiție cardiorespiratorie ridicată, putere anaerobă mare și forță și putere bine dezvoltate în brațe și în picioare (${pubmed('25358529', 'Chaabène și colab., 2015')}).</p>
<p>De aici vine ordinea din articol: proteine pentru forță și putere, creatină pentru reprizele intense repetate, calorii și carbohidrați pentru volumul de antrenament.</p>
<p>Problema cea mai des întâlnită este alta. O recenzie sistematică a 23 de studii pe sportivi din box, karate, kickbox, jiu-jitsu, taekwondo, judo, muay thai și MMA a găsit că majoritatea, bărbați și femei, aveau un aport de energie și de carbohidrați sub recomandările oficiale (${pubmed('41901059', 'Herrero Barceló și colab., 2026')}). Înainte de orice pudră, verifici dacă mănânci destul pentru cât te antrenezi.</p>

<h2 id="proteine">Proteinele: zer sau izolat</h2>
<p>Un sportiv de luptă are nevoie de aproximativ 1,4–2,0 g de proteine pe kilogram pe zi, în porții de 20–40 g, cât recomandă Societatea Internațională de Nutriție Sportivă pentru cei care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}). La 70 kg, asta înseamnă 98–140 g pe zi, cele mai multe din carne, pește, ouă și lactate.</p>
<p>Pudra acoperă diferența. Proteinele contribuie la creșterea și la menținerea masei musculare (${REG}). Între cele două pudre ale noastre, diferența se vede pe etichetă:</p>
${table(['Pe porție, conform etichetei', 'Prime Whey (30 g)', 'Pure Isolate (27 g)'], [
  ['Proteine', '24,4 g', '23,5 g'],
  ['Carbohidrați', '1,3 g', '0,26 g'],
  ['Grăsimi', '2,0 g', '0,26 g'],
  ['Porții în ambalajul de 2 kg', '66', '74'],
])}
<p><a href="/products/prime-whey-2000g">Prime Whey</a> este concentrat din zer, iar <a href="/products/pure-isolate-2000g">Pure Isolate</a> este izolat microfiltrat, cu mai puține grăsimi și mai puțini carbohidrați pe porție. Valorile Prime Whey sunt pentru aroma Bourbon Vanilla. Cum alegi între ele am explicat în <a href="/blogs/news/izolat-proteic-din-zer-cum-alegi">izolat proteic din zer: cum alegi</a>, iar calculul pe greutatea ta este în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>. Toate pudrele sunt în colecția <a href="/collections/pudra-proteica">Pudre proteice</a>.</p>

<h2 id="creatina">Creatina la box: ce se știe</h2>
<p>Creatina are mențiunea cea mai potrivită cu efortul din ring: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}), la un consum zilnic de 3 g.</p>
<p>Studiile făcute chiar pe sportivi de luptă sunt însă puține. O recenzie sistematică cu 55 de studii randomizate conchide că, pentru creatină, e nevoie de cercetări suplimentare înainte de a vorbi despre un efect dovedit în aceste sporturi (${pubmed('35807770', 'Vicente-Salar și colab., 2022')}).</p>
<p>Despre siguranță, poziția aceleiași societăți notează că suplimentarea a fost bine tolerată la persoane sănătoase, pe termen scurt și lung (${pubmed('28615996', 'Kreider și colab., 2017')}).</p>
<p>Practic: 3–5 g pe zi, în fiecare zi, la ora care îți e comodă. La <a href="/products/creatina-creapure">Creatina Creapure®</a>, porția este de 5 g, iar eticheta cere să bei suficiente lichide peste zi și nu recomandă produsul sub 18 ani. Greutatea poate urca puțin, prin apa reținută în mușchi; dacă concurezi pe categorii, discută cu antrenorul înainte să începi. Detalii în <a href="/blogs/news/creatina-si-retentia-de-apa">creatina și retenția de apă</a> și în <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>

<h2 id="carbohidrati">Carbohidrații și apa la antrenament</h2>
<p>Carbohidrații contează la antrenamentele lungi și în zilele cu două antrenamente; cei mai mulți vin din mâncare. Legea europeană are o mențiune pentru perioada de după efort: „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată” (${REG}), la 4 g de glucide pe kilogram, din toate sursele, în primele 4–6 ore.</p>
<p>La o ședință de peste o oră, poți bea carbohidrați în timpul ei. O porție de 30 g de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a>, amestecată cu 300–400 ml de apă, are 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu; cafeina nu apare în lista de ingrediente. Are și 2400 mg de creatină monohidrată pe porție: dacă iei și creatină separat, aduni cantitățile.</p>
<p>Apa rămâne băutura de bază: bei peste zi și la fiecare pauză dintre reprize. Cantitățile pe oră sunt în articolul <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamente de peste 90 de minute</a>.</p>

<h2 id="eaa">Aminoacizii esențiali și cafeina</h2>
<p>Aminoacizii esențiali și cafeina nu au mențiuni de sănătate autorizate în UE, deci spunem doar ce conțin produsele și ce s-a măsurat.</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă despre EAA notează că, în repaus, sinteza proteinelor musculare a fost stimulată de doze mici, de 1,5–3,0 g (${pubmed('37800468', 'Ferrando și colab., 2023')}). Limita: mai mulți autori declară legături cu producători de aminoacizi. O porție de 6 g de <a href="/products/eaa-aminoacizi-esentiali">EAA</a> are 5350 mg din opt aminoacizi esențiali; eticheta indică 1–3 porții pe zi. Dacă mănânci destulă proteină completă, EAA adaugă puțin; diferența față de BCAA este în <a href="/blogs/news/bcaa-vs-eaa">BCAA vs EAA</a>.</p>
<p>Cafeina a fost singurul supliment cu dovezi solide în recenzia pe sporturi de luptă, la 5–10 mg pe kilogram (${pubmed('35807770', 'Vicente-Salar și colab., 2022')}). Sunt doze mari, folosite în studii, nu o recomandare. Dacă iei un pre-workout, urmezi doza de pe eticheta lui și aduni cafeaua din restul zilei.</p>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). Dacă ești legitimat și poți fi chemat la control doping, întreabă medicul sportiv înainte de orice supliment nou.</p>

${productBox(CREA, 'Un singur ingredient: creatină monohidrată Creapure®. Porție de 5 g, doza zilnică de pe etichetă 3–5 g; tub de 300 g sau 500 g. Pentru adulți.', 'Vezi Creatina Creapure')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru sporturi de luptă (box, MMA)?</h3>
<p>Pentru un adult care face box sau MMA recomandăm o proteină din zer sau un izolat, dacă nu ajunge la proteine din mâncare, și creatină monohidrată, 3–5 g pe zi. La antrenamentele lungi are rost o băutură cu carbohidrați. Aminoacizii esențiali sunt opționali, iar mâncarea suficientă rămâne pe primul loc.</p>
<h3>Ce suplimente iau boxerii?</h3>
<p>De obicei proteină din zer și creatină, uneori carbohidrați de băut la antrenament. Mențiuni autorizate în UE au doar proteinele, creatina și carbohidrații, în condițiile de cantitate din regulament.</p>
<h3>Este bună creatina la box?</h3>
<p>Mențiunea autorizată în UE se referă la eforturi succesive, scurte, de mare intensitate, la 3 g pe zi, ceea ce se potrivește cu reprizele de box. Studiile făcute direct pe sportivi de luptă sunt puține, iar o recenzie cere cercetări în plus (${pubmed('35807770', 'Vicente-Salar și colab., 2022')}). Creatina noastră nu se recomandă sub 18 ani.</p>
<h3>Proteină din zer sau izolat pentru sporturile de luptă?</h3>
<p>Ambele aduc în jur de 24 g de proteine pe porție. Pure Isolate are 0,26 g de grăsimi și 0,26 g de carbohidrați pe porție, față de 2,0 g și 1,3 g la Prime Whey; alegi după gust, toleranță și restul meselor.</p>
`;

const SOURCES = sources([
  src('Chaabène H și colab. Amateur boxing: physical and physiological attributes. Sports Med. 2015;45(3):337-52.', '25358529', '10.1007/s40279-014-0274-7'),
  src('Herrero Barceló JF și colab. Body Composition and Dietary Intake of Combat Sports Athletes: A Systematic Review. Nutrients. 2026;18(6):884.', '41901059', '10.3390/nu18060884'),
  src('Vicente-Salar N și colab. Nutritional Ergogenic Aids in Combat Sports: A Systematic Review and Meta-Analysis. Nutrients. 2022;14(13):2588.', '35807770', '10.3390/nu14132588'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  src('Ferrando AA și colab. International Society of Sports Nutrition Position Stand: Effects of essential amino acid supplementation on exercise and performance. J Int Soc Sports Nutr. 2023;20(1):2263409.', '37800468', '10.1080/15502783.2023.2263409'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'izolat-proteic-din-zer-cum-alegi', title: 'Izolat proteic din zer: cum alegi unul bun, în 5 verificări', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/prime-pure-isolate-2kg-salted-caramel-bucatarie-1.jpg?v=1796648132', summary: 'Cinci verificări pe etichetă.' },
  { handle: 'ce-este-creatina', title: 'Ce este creatina: la ce ajută, beneficii, doză și mituri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ce-este-creatina.jpg?v=1794568247', summary: 'Creatina monohidrată, 3–5 g pe zi.' },
]);

const META = {
  handle: 'suplimente-pentru-box-si-sporturi-de-lupta',
  title: 'Suplimente pentru box și sporturi de luptă: ce are rost',
  seoTitle: 'Suplimente pentru box și sporturi de luptă: ce alegi',
  seoDesc: 'Suplimente pentru box, MMA și alte sporturi de luptă: proteine, creatină și carbohidrați, ce mențiuni autorizate au în UE și ce arată studiile.',
  summary: 'Suplimentele pentru box și sporturi de luptă care au rost sunt o proteină din zer sau un izolat, când nu ajungi la proteine din mâncare, creatina monohidrată, 3–5 g pe zi, și carbohidrați la antrenamentele lungi. Aminoacizii esențiali sunt opționali; mâncarea suficientă, apa și somnul rămân pe primul loc.',
  keyword: 'suplimente pentru box',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-box-sporturi-de-lupta'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru sporturi de luptă (box, MMA)?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['saun', 'diuretic', 'deshidrat', 'cântar', 'weight cut', 'tăiere', 'scădere', 'scăder', 'kilograme în minus', 'cramp', 'febr', 'doms', 'sursă de carbohidr', 'sursă de energ', 'cel mai bun', 'testat'], ['greutate', 'reface', 'energie']);
