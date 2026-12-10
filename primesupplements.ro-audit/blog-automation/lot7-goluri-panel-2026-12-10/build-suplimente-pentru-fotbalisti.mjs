// Lotul 7 (10.12.2026), nr. 7: articol NOU „Suplimente pentru fotbaliști” (seo/RADAR-AI-GOLURI-PANEL-2026-12-10.md).
// Întrebări din afara panelului: „Ce suplimente recomanzi pentru fotbaliști?”, „Este bună creatina pentru fotbaliști?”.
// Handle verificat azi prin Admin API: nu există. Articole apropiate (doar legate, nu repetate): ce-este-creatina, creatina-si-retentia-de-apa,
//   antrenamente-peste-90-minute-carbohidrati-hidratare, carbohidrati-dupa-antrenament-refacerea-glicogenului, cata-proteina-trebuie-zi-calcul-greutate-obiectiv,
//   magneziu-sportivi-necesar-pierderi-prin-transpiratie. Unghiul de aici: sportul de echipă cu sprinturi repetate, zi de meci, juniori.
// Fără cluburi, ligi, federații sau sportivi reali. Fără prețuri.
// Fapte de produs (Admin API, metafield-uri custom.*, 10.12.2026; toate ACTIVE și cu stoc):
//   creatina-creapure (stoc 136): un singur ingredient, porție 5 g, 3–5 g pe zi, tub 300 g (60 porții) / 500 g (100 porții);
//     atenționare: nu se recomandă persoanelor sub 18 ani, în sarcină și alăptare.
//   creatina-monohidrat-micronized-300g-fara-aroma (stoc 183): 5000 mg / porție de 5 g, 60 de porții; nu se recomandă copiilor.
//   prime-whey-2000g (stoc 624): 24,4 g proteine / 30 g (Bourbon Vanilla), 66 porții, 1–4 porții pe zi; nu se recomandă copiilor.
//   cluster-bomb-1000g (stoc 145): porție 30 g în 300–400 ml apă: 19,9 g carbohidrați (0,44 g zaharuri), sodiu 366 mg, potasiu 369 mg,
//     2400 mg creatină monohidrată, 2400 mg EAA, 2400 mg L-citrulină; 33 de porții; fără cafeină în lista de ingrediente.
//     Pagina produsului NU folosește mențiunea pentru soluții carbohidrați-electroliți, deci nici articolul nu i-o atribuie.
//   magneziu-bisglicinat-80-caps (stoc 721): 3 capsule pe zi = aproximativ 64,5% VNR; mențiunile de pe pagină (sistem muscular, sistem nervos).
// Mențiuni: formulările citite azi din textul consolidat al Reg. 432/2012 (EUR-Lex, versiunea 17.05.2021): creatină, proteine,
//   soluții carbohidrați-electroliți (cu condițiile de compoziție), glucide după efort (4 g/kg), magneziu.
// Studii verificate azi (esummary + efetch, rezumat citit): 30935142 (Mielgo-Ayuso 2019), 42826085 (Ashtary-Larky 2026),
//   39519564 (Pueyo 2024), 28919844 (Ranchordas 2017), 26509366 (Deminice 2016, recitit).
//   Din bibliotecă (SURSE-PUBMED.md): 28642676 (Jäger 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const SHORT = shortBox([
  'La fotbal, baza este mâncarea: carbohidrați în jurul meciului, proteine zilnic și lichide după cât transpiri.',
  'Creatina monohidrată are mențiune autorizată în UE la 3 g pe zi, pentru eforturi scurte, repetate, de mare intensitate; studiile pe fotbaliști sunt încă neconcludente.',
  'La dozele mari de încărcare, greutatea poate urca cu aproximativ 1 kg; cu 3–5 g pe zi nu ai nevoie de încărcare.',
  'Creatina noastră nu se recomandă sub 18 ani; la juniori, mâncarea vine întâi.',
]);

const BODY = `<p><strong>Suplimentele pentru fotbaliști care au rost sunt puține: creatina monohidrată, 3–5 g pe zi, pentru sprinturile repetate, o proteină din zer, dacă nu ajungi la proteine din mâncare, și o băutură cu carbohidrați și săruri la meciuri sau antrenamente lungi. Magneziul are rost doar când mănânci puțin din alimentele care îl conțin.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce suplimente au rost la fotbal: răspunsul scurt</a></li>
  <li><a href="#creatina">Creatina pentru fotbaliști: ce arată studiile</a></li>
  <li><a href="#cum-iei-creatina">Cum iei creatina la fotbal și ce se întâmplă cu greutatea</a></li>
  <li><a href="#carbohidrati">Carbohidrații: înainte, la pauză și după meci</a></li>
  <li><a href="#proteine">Proteinele: câte îți trebuie</a></li>
  <li><a href="#hidratare">Lichide, săruri și magneziu</a></li>
  <li><a href="#juniori">Juniori și jucători legitimați</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce suplimente au rost la fotbal: răspunsul scurt</h2>
<p>La fotbal au rost suplimentele care acoperă ce cere jocul: sprinturi scurte repetate timp de 90 de minute, rezerve de carbohidrați și multă transpirație.</p>
${table(['Supliment', 'Mențiune autorizată în UE', 'Când are rost la fotbal'], [
  ['Creatină monohidrată', 'da, la 3 g pe zi: eforturi succesive, scurte, de mare intensitate', 'zilnic, la adulții care se antrenează intens'],
  ['Proteină din zer', 'da: creșterea și menținerea masei musculare', 'când nu ajungi la proteine din mâncare'],
  ['Băutură cu carbohidrați și săruri', 'da, doar cu o anumită compoziție', 'la meci și la antrenamente lungi'],
  ['Carbohidrați după efort', 'da, la 4 g pe kilogram', 'când următorul meci vine repede'],
  ['Magneziu', 'da: sistem muscular, sistem nervos', 'când aportul din mâncare e mic'],
])}

${productBox(CREA, 'Un singur ingredient: creatină monohidrată Creapure®. Porție de 5 g, doza zilnică de pe etichetă 3–5 g; tub de 300 g sau 500 g. Pentru adulți.', 'Vezi Creatina Creapure')}

<h2 id="creatina">Creatina pentru fotbaliști: ce arată studiile</h2>
<p>Creatina este bună pentru fotbaliștii adulți la partea de eforturi scurte, repetate, de mare intensitate; pe teste făcute chiar cu fotbaliști, dovezile sunt amestecate. Mențiunea autorizată spune: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}), la un consum zilnic de 3 g.</p>
<p>O meta-analiză a 9 studii randomizate, dublu-orb, pe fotbaliști a găsit un efect clar la testele de putere anaerobă, mai ales la testul Wingate pe bicicletă. La testele aerobe nu a apărut niciun efect, iar la forță, săritură și sprint unic diferența nu a fost semnificativă (${pubmed('30935142', 'Mielgo-Ayuso și colab., 2019')}).</p>
<p>O recenzie sistematică mai nouă, cu 41 de studii pe fotbaliști, este și mai prudentă: unele au raportat rezultate favorabile la sprinturi repetate, putere anaerobă și forță, dar autorii consideră dovezile de certitudine foarte scăzută (${pubmed('42826085', 'Ashtary-Larky și colab., 2026')}). Mai mulți autori declară legături cu producători de creatină.</p>
<p>Creatina nu ține loc de antrenament. Pe larg: <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>

<h2 id="cum-iei-creatina">Cum iei creatina la fotbal și ce se întâmplă cu greutatea</h2>
<p>Creatina se ia zilnic, 3–5 g, și în zilele fără antrenament; ora nu contează, contează să nu sari zile. La <a href="/products/creatina-creapure">Creatina Creapure®</a>, porția este de 5 g, iar eticheta cere să bei suficiente lichide peste zi.</p>
<p>Pentru un fotbalist contează și greutatea. La 13 fotbaliști sub 20 de ani, o săptămână cu o doză mare, de 0,3 g pe kilogram pe zi, a crescut apa din corp cu 2,3 litri și greutatea cu 1,0 kg față de placebo (${pubmed('26509366', 'Deminice și colab., 2016')}). Studiul e mic, iar doza e de câteva ori peste cea de pe etichetă; la 3–5 g pe zi nu ai nevoie de încărcare. Detalii în <a href="/blogs/news/creatina-si-retentia-de-apa">creatina și retenția de apă</a>.</p>
<p>Alternativa este <a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">creatina monohidrată micronizată de 300 g</a>, cu 5000 mg pe porția de 5 g. Toate formatele sunt în colecția <a href="/collections/creatina">Creatină</a>.</p>

<h2 id="carbohidrati">Carbohidrații: înainte, la pauză și după meci</h2>
<p>Un meci consumă mult din rezervele de carbohidrați ale mușchilor, iar cei mai mulți vin din mâncare: orez, paste, cartofi, pâine, fructe. O recenzie sistematică a 61 de articole recomandă 6–8 g pe kilogram în ziua dinaintea meciului, o masă cu 1–3 g pe kilogram cu 3–4 ore înainte și 30–60 g pe oră în timpul jocului (${pubmed('39519564', 'Pueyo și colab., 2024')}).</p>
<p>Două mențiuni din ${REG} sunt utile aici:</p>
<ul>
  <li>„Soluțiile carbohidrați-electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite”, doar pentru băuturile cu 80–350 kcal pe litru din carbohidrați și 460–1150 mg de sodiu pe litru, cu osmolalitate de 200–330 mOsm/kg.</li>
  <li>„Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată”, la 4 g de glucide pe kilogram, din toate sursele, în primele 4–6 ore după efort.</li>
</ul>
<p>O porție de 30 g de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a>, amestecată cu 300–400 ml de apă, are 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu; cafeina nu apare în lista de ingrediente. Pe pagina lui nu folosim mențiunea pentru soluții carbohidrați-electroliți. Are și 2400 mg de creatină monohidrată pe porție: dacă iei și creatină separat, aduni cantitățile.</p>
<p>Vezi și <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament</a>.</p>

<h2 id="proteine">Proteinele: câte îți trebuie</h2>
<p>Un fotbalist are nevoie de aproximativ 1,4–2,0 g de proteine pe kilogram pe zi, în porții de 20–40 g, cât recomandă Societatea Internațională de Nutriție Sportivă pentru cei care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}). Pentru perioadele cu meciuri dese, un ghid de nutriție pentru fotbal indică peste 1,5 g pe kilogram pe zi, împărțite în mai multe mese de 20–40 g (${pubmed('28919844', 'Ranchordas și colab., 2017')}).</p>
<p>Pudra acoperă doar diferența față de mâncare: o porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine la aroma Bourbon Vanilla, iar eticheta permite 1–4 porții pe zi. Proteinele contribuie la creșterea și la menținerea masei musculare (${REG}). Calculul pe greutatea ta este în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>

<h2 id="hidratare">Lichide, săruri și magneziu</h2>
<p>Cât bei depinde de cât transpiri; te cântărești înainte și după meci ca să afli. Ghidul pentru fotbal citat mai sus indică să bei în prima oră cel puțin 150% din greutatea pierdută, cu săruri adăugate (${pubmed('28919844', 'Ranchordas și colab., 2017')}). Dacă ai pierdut 1 kg, bei aproximativ 1,5 litri.</p>
<p>Magneziul are rost dacă mănânci rar nuci, semințe și leguminoase. Magneziul contribuie la funcționarea normală a sistemului muscular (${REG}). La <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat</a>, doza de pe etichetă este de 3 capsule pe zi, adică aproximativ 64,5% din valoarea nutrițională de referință. Mai multe în <a href="/blogs/news/magneziu-sportivi-necesar-pierderi-prin-transpiratie">magneziu la sportivi</a>.</p>

<h2 id="juniori">Juniori și jucători legitimați</h2>
<p>La juniori, suplimentele nu sunt primul pas: mesele regulate, somnul și apa vin întâi. Etichetele noastre sunt clare: Creatina Creapure® nu se recomandă persoanelor sub 18 ani, iar creatina micronizată și Prime Whey nu se recomandă copiilor. Sub 18 ani, orice supliment se discută cu părinții și cu medicul.</p>
<p>Dacă ești legitimat și poți fi chemat la control doping, întreabă medicul echipei înainte de orice supliment nou.</p>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 66 de porții, 7 arome. Proteinele contribuie la creșterea și menținerea masei musculare.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru fotbaliști?</h3>
<p>Pentru un fotbalist adult recomandăm creatină monohidrată, 3–5 g pe zi, o proteină din zer dacă nu ajunge la proteine din mâncare și o băutură cu carbohidrați și săruri la meciuri și antrenamente lungi. Mâncarea, somnul și hidratarea rămân pe primul loc.</p>
<h3>Este bună creatina pentru fotbaliști?</h3>
<p>Da, pentru adulți, la eforturile scurte, repetate, de mare intensitate, cu 3 g pe zi. Pe fotbaliști, o meta-analiză a găsit efect la puterea anaerobă, dar nu la testele aerobe (${pubmed('30935142', 'Mielgo-Ayuso și colab., 2019')}), iar o recenzie mai nouă consideră dovezile încă neconcludente (${pubmed('42826085', 'Ashtary-Larky și colab., 2026')}). Creatina noastră nu se recomandă sub 18 ani.</p>
<h3>Câtă creatină ia un fotbalist pe zi și când?</h3>
<p>3–5 g pe zi, cât scrie pe eticheta Creatinei Creapure®; mențiunea autorizată în UE se aplică la 3 g. O iei zilnic, la ora care îți e comodă, de exemplu în shake-ul proteic.</p>
<h3>Ce bea un fotbalist la pauză?</h3>
<p>Apă sau o băutură cu carbohidrați și săruri. Recomandările pentru fotbal indică 30–60 g de carbohidrați pe oră de joc (${pubmed('39519564', 'Pueyo și colab., 2024')}); o porție de Cluster Bomb are 19,9 g.</p>`;

const SOURCES = sources([
  src('Mielgo-Ayuso J și colab. Effects of Creatine Supplementation on Athletic Performance in Soccer Players: A Systematic Review and Meta-Analysis. Nutrients. 2019;11(4):757.', '30935142', '10.3390/nu11040757'),
  src('Ashtary-Larky D și colab. Creatine supplementation in soccer players: a systematic review. J Int Soc Sports Nutr. 2026;23(sup1):2735569.', '42826085', '10.1080/15502783.2026.2735569'),
  src('Deminice R și colab. Creatine Supplementation Increases Total Body Water in Soccer Players: a Deuterium Oxide Dilution Study. Int J Sports Med. 2016;37(2):149-53.', '26509366', '10.1055/s-0035-1559690'),
  src('Pueyo M și colab. Influence of Carbohydrate Intake on Different Parameters of Soccer Players’ Performance: Systematic Review. Nutrients. 2024;16(21):3731.', '39519564', '10.3390/nu16213731'),
  src('Ranchordas MK și colab. Practical nutritional recovery strategies for elite soccer players when limited time separates repeated matches. J Int Soc Sports Nutr. 2017;14:35.', '28919844', '10.1186/s12970-017-0193-8'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ce-este-creatina', title: 'Ce este creatina: la ce ajută, beneficii, doză și mituri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ce-este-creatina.jpg?v=1794568247', summary: 'Creatina monohidrată, 3–5 g pe zi.' },
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Carbohidrați pe oră și lichide după transpirație.' },
]);

const META = {
  handle: 'suplimente-pentru-fotbalisti',
  title: 'Suplimente pentru fotbaliști: ce are rost și creatina la fotbal',
  seoTitle: 'Suplimente pentru fotbaliști: creatină, proteine, lichide',
  seoDesc: 'Suplimente pentru fotbaliști: ce arată studiile despre creatină la fotbal, câte proteine și carbohidrați îți trebuie, ce bei la meci și ce e la juniori.',
  summary: 'Suplimentele pentru fotbaliști care au rost sunt creatina monohidrată, 3–5 g pe zi, o proteină din zer când nu ajungi la proteine din mâncare și o băutură cu carbohidrați și săruri la meciuri și antrenamente lungi. Creatina are mențiune autorizată în UE pentru eforturi scurte, repetate, de mare intensitate; studiile pe fotbaliști sunt încă neconcludente.',
  keyword: 'suplimente pentru fotbaliști',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-fotbalisti'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru fotbaliști?', 'Este bună creatina pentru fotbaliști?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'doms', 'energie rapid', 'sursă de carbohidr', 'sursă de energ', 'cel mai bun', 'testat', 'uefa', 'fifa', 'champions'], ['cramp', 'reface', 'energie']);
