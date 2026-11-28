// Lotul 4 (28.11.2026), articol NOU pentru „suplimente sala” (191 de afișări în 28 de zile; Google arăta homepage-ul pe 28–31,
// seo/CAUTARI-FARA-CONTINUT-2026-11-25.md rândul 3). Fără canibalizare: niciun articol publicat nu răspunde „ce suplimente iei la sală”;
// colecția /collections/suplimente-sala rămâne pagina de cumpărare (o legăm de 2 ori), articolul e ghidul informativ de început.
// Fapte de produs (Admin API, 28.11.2026): prime-whey-2000g (~24 g proteine / 30 g, 66 porții), creatina-creapure (3–5 g/zi, 100% Creapure®),
//   crema-de-orez-fara-aroma (45 g/porție, făină de orez pregelatinizată), vitamina-d3-k2 (100 µg D3 o dată la 2 zile), omega-3 (180 EPA + 120 DHA).
// Mențiuni (Reg. 432/2012, textul folosit în articolele din 16.11): proteine (creșterea masei musculare), creatină (3 g/zi, adulți, efort
//   intens), vitamina D (funcția musculară). Fără mențiuni pentru crema de orez, BCAA, pre-workout.
// Studii verificate azi cu esummary/efetch: 28698222 (Morton 2018), 28642676 (Jäger 2017), 28615996 (Kreider 2017), 28852372 (Wolfe 2017).
// Poză principală: sedinta-foto-sala-crema-de-orez-4.jpg (Mihai Diaconu); în text: sedinta-foto-sala-produse-prime-whey-1.jpg (fără persoane).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, figure, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const FOTO = 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-produse-prime-whey-1.jpg?v=1794336094';

const SHORT = shortBox([
  'La început îți trebuie puține suplimente pentru sală: antrenamentul constant, mâncarea suficientă și somnul contează mai mult.',
  'Primele două suplimente care au sens pentru cei mai mulți: o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare, și creatina monohidrată, 3–5 g pe zi.',
  'Opționale, după caz: carbohidrați ușor de mâncat înainte de antrenament (crema de orez), vitamina D iarna, omega-3 dacă nu mănânci pește.',
  'Nu ai nevoie la început de arzătoare de grăsimi, de BCAA dacă mănânci destulă proteină și nici de un raft întreg de produse.',
]);

const BODY = `<p><strong>Suplimentele pentru sală de care are nevoie un începător sunt puține: o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare, și creatina monohidrată, 3–5 g pe zi.</strong> Restul (carbohidrați înainte de antrenament, vitamina D, omega-3) depind de alimentația ta. Antrenamentul, mâncarea și somnul rămân pe primul loc; suplimentele de sală doar completează.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ordinea">Ordinea corectă: ce contează înaintea suplimentelor</a></li>
  <li><a href="#proteina">Proteina din zer: primul supliment care are sens</a></li>
  <li><a href="#creatina">Creatina monohidrată: al doilea</a></li>
  <li><a href="#optionale">Suplimente opționale, după alimentația ta</a></li>
  <li><a href="#nu-ai-nevoie">Ce nu îți trebuie la început</a></li>
  <li><a href="#plan">Un plan simplu pentru primele 3 luni</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ordinea">Ordinea corectă: ce contează înaintea suplimentelor</h2>
<p>La sală, rezultatele vin din antrenament progresiv, mâncare suficientă și somn; niciun supliment nu repară lipsa lor. Sunt în culturism din 2009 și asta le spun tuturor celor care vin la mine cu o listă de produse.</p>
<p>Înainte să cumperi ceva, verifică trei lucruri:</p>
<ul>
  <li><strong>Antrenamentul:</strong> mergi la sală de cel puțin 3 ori pe săptămână și crești treptat greutățile sau repetările.</li>
  <li><strong>Mâncarea:</strong> știi aproximativ câte calorii și câte proteine mănânci pe zi.</li>
  <li><strong>Somnul:</strong> dormi suficient și la ore cât de cât regulate.</li>
</ul>
<p>Abia când acestea merg, un supliment are ce să completeze. Tabelul de mai jos arată ordinea în care le-aș alege, de la cel mai util la cel mai puțin necesar pentru un începător.</p>
${table(['Supliment', 'Când are sens', 'Doza de pe eticheta Prime Supplements'], [
  ['Proteină din zer', 'când nu ajungi la necesarul de proteine din mâncare', '30 g pudră ≈ 24 g proteine, 1–4 porții pe zi'],
  ['Creatină monohidrată', 'pentru adulții care fac antrenamente intense', '3–5 g pe zi'],
  ['Cremă de orez', 'când ai nevoie de carbohidrați rapizi înainte de antrenament', '45 g pe porție'],
  ['Vitamina D3', 'iarna sau când stai puțin la soare', 'o capsulă de 100 µg o dată la 2 zile (D3 + K2)'],
  ['Omega-3', 'dacă nu mănânci pește gras', '180 mg EPA + 120 mg DHA pe capsulă'],
])}

<h2 id="proteina">Proteina din zer: primul supliment care are sens</h2>
<p>Proteina din zer este o mâncare în formă de pudră, nu un produs magic: te ajută să ajungi la necesarul de proteine din zi când mâncarea nu ajunge. În UE, mențiunea autorizată spune: „Proteinele contribuie la creșterea masei musculare” (${REG}).</p>
<p>Cât îți trebuie? Poziția Societății Internaționale de Nutriție Sportivă recomandă 1,4–2,0 g de proteine pe kilogram corp pe zi pentru cei care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}). O meta-analiză a 49 de studii randomizate, cu 1.863 de participanți, a găsit că suplimentele cu proteine au crescut masa fără grăsime la antrenamentul cu greutăți, iar beneficiul s-a oprit în jur de 1,6 g/kg pe zi (${pubmed('28698222', 'Morton și colab., 2018')}). Limita: peste acest prag, diferențele erau mici și incerte.</p>
<p>Exemplu: la 75 kg, 1,6 g/kg înseamnă în jur de 120 g de proteine pe zi. Dacă din mâncare ajungi la 90 g, o porție de Prime Whey (30 g pudră, în jur de 24 g de proteine) acoperă aproape toată diferența. Calculul pas cu pas e în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.</p>
<p>Momentul contează mai puțin decât totalul zilei; cel mai practic e după antrenament sau între mese. Am explicat pe larg în articolul <a href="/blogs/news/cand-se-ia-proteina">când se ia proteina</a>.</p>

${productBox(WHEY, 'Proteină din concentrat de zer, în jur de 24 g de proteine la o porție de 30 g, 66 de porții în tubul de 2 kg, 7 arome. Conține lapte.', 'Vezi Prime Whey')}

<h2 id="creatina">Creatina monohidrată: al doilea</h2>
<p>Creatina monohidrată este cel mai studiat supliment pentru sală și are o mențiune autorizată în UE: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate.” Efectul benefic apare la un consum zilnic de 3 g, iar mențiunea se adresează adulților care fac exerciții fizice de mare intensitate (${REG}).</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă din 2017 descrie creatina monohidrată ca forma cu cele mai multe studii și o consideră sigură la adulții sănătoși, la dozele obișnuite (${pubmed('28615996', 'Kreider și colab., 2017')}). Limita: evaluarea vorbește despre persoane sănătoase; dacă ai o afecțiune renală sau iei tratament, întreabă medicul.</p>
<ul>
  <li><strong>Doza:</strong> 3–5 g pe zi, în fiecare zi, inclusiv în zilele fără antrenament.</li>
  <li><strong>Momentul:</strong> oricând, cu apă sau în shake-ul de proteină.</li>
  <li><strong>Lichide:</strong> eticheta cere să bei suficiente lichide pe parcursul zilei.</li>
</ul>
<p>Detalii despre doză, încărcare și mituri găsești în ghidul <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>

${figure(FOTO, 'Tuburi de Prime Whey în mai multe arome, așezate pe băncile din sala de forță', 'Prime Whey la ședința foto Prime Supplements din sală.')}

<h2 id="optionale">Suplimente opționale, după alimentația ta</h2>
<p>Suplimentele opționale au sens doar dacă îți lipsește ceva anume din alimentație. Nu le cumpăra pe toate odată.</p>
<ul>
  <li><strong>Carbohidrați înainte de antrenament:</strong> dacă te antrenezi dimineața sau la 2–3 ore după ultima masă, o porție de <a href="/collections/crema-de-orez">cremă de orez</a> (45 g) se prepară fără foc, cu apă sau lapte rece. Cât și când o mănânci, în ghidul <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">crema de orez înainte de antrenament</a>.</li>
  <li><strong>Vitamina D:</strong> iarna, în România, mulți ajung la valori mici. Vitamina D contribuie la menținerea funcției musculare normale (${REG}). Doza o stabilești cu medicul, ideal după o analiză.</li>
  <li><strong>Omega-3:</strong> dacă nu mănânci pește gras de 1–2 ori pe săptămână. O capsulă Omega-3 Prime Supplements are 180 mg EPA și 120 mg DHA.</li>
</ul>

<h2 id="nu-ai-nevoie">Ce nu îți trebuie la început</h2>
<p>La început nu ai nevoie de arzătoare de grăsimi, de BCAA dacă mănânci destulă proteină, de „boostere” sau de un pre-workout zilnic. Banii îi pui mai bine în mâncare.</p>
<ul>
  <li><strong>BCAA:</strong> o recenzie despre BCAA și sinteza proteinelor musculare la oameni conchide că BCAA luați singuri nu susțin un răspuns anabolic, pentru că lipsesc ceilalți aminoacizi esențiali (${pubmed('28852372', 'Wolfe, 2017')}). Dacă iei deja proteină completă, BCAA nu adaugă mare lucru.</li>
  <li><strong>Pre-workout:</strong> e opțional. Dacă îl încerci, citește câtă cofeină are o porție, nu-l lua seara și adună cafeaua din restul zilei.</li>
  <li><strong>Arzătoare de grăsimi:</strong> nu sunt un punct de pornire. Compoziția corporală se schimbă din calorii, antrenament și răbdare.</li>
</ul>

<h2 id="plan">Un plan simplu pentru primele 3 luni</h2>
<p>Un plan simplu de suplimente pentru primele 3 luni de sală arată așa:</p>
${table(['Perioadă', 'Ce faci', 'Suplimente'], [
  ['Săptămânile 1–4', 'înveți exercițiile, notezi greutățile, îți afli necesarul de proteine', 'niciunul obligatoriu; proteina doar dacă nu ajungi la necesar'],
  ['Săptămânile 5–8', 'crești treptat greutățile, mănânci constant', 'proteină din zer după nevoie + creatină 3–5 g pe zi'],
  ['Săptămânile 9–12', 'verifici progresul în jurnalul de antrenament', 'aceleași; adaugi cremă de orez sau vitamina D doar dacă ai motiv'],
])}
<p>Dacă ai o afecțiune, iei medicamente, ești însărcinată sau alăptezi, discută cu medicul înainte de orice supliment. Produsele pentru sală din gama noastră sunt pentru adulți.</p>

${productBox(CREA, 'Un singur ingredient: creatină monohidrată Creapure®, fără arome sau îndulcitori. 3–5 g pe zi; tub de 300 g (60 de porții) sau 500 g (100 de porții).', 'Vezi creatina Creapure®')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente să iau la sală ca începător?</h3>
<p>Pentru cei mai mulți, două: o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare, și creatină monohidrată, 3–5 g pe zi. Restul depinde de alimentația ta.</p>
<h3>Am nevoie de suplimente ca să cresc masa musculară?</h3>
<p>Nu neapărat. Masa musculară vine din antrenament progresiv, proteine și calorii suficiente. Suplimentele te ajută să ajungi mai ușor la necesar.</p>
<h3>Când iau proteina și creatina?</h3>
<p>Proteina, cel mai practic după antrenament sau între mese. Creatina, oricând în zi, în fiecare zi; o poți pune chiar în shake-ul de proteină.</p>
<h3>Pot lua suplimente de sală sub 18 ani?</h3>
<p>Produsele Prime Supplements pentru sală sunt pentru adulți; creatina nu se recomandă sub 18 ani. Un adolescent își acoperă necesarul din mâncare, cu sfatul medicului.</p>
<h3>Merită un pre-workout la început?</h3>
<p>Nu e necesar. Dacă vrei să încerci, alege unul cu cofeina declarată pe porție, începe cu jumătate de doză și nu-l lua seara.</p>

<p>Toate produsele pentru antrenament, cu doza fiecăruia pe etichetă, le găsești în colecția <a href="/collections/suplimente-sala">Suplimente de sală</a>.</p>`;

const SOURCES = sources([
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  src('Wolfe RR. Branched-chain amino acids and muscle protein synthesis in humans: myth or reality? J Int Soc Sports Nutr. 2017;14:30.', '28852372', '10.1186/s12970-017-0184-9'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ce-este-creatina', title: 'Ce este creatina: definiție, surse, doză și mituri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ce-este-creatina.jpg?v=1794568247', summary: 'De unde vine creatina, cât iei pe zi și ce spune mențiunea autorizată în UE.' },
  { handle: 'crema-orez-inainte-antrenament-cand-cat-mananci', title: 'Crema de orez înainte de antrenament: când și cât mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-crema-orez-inainte-antrenament-cand-cat-mananci.jpg?v=1792059886', summary: 'Cu cât timp înainte și câte porții, în funcție de greutatea ta.' },
]);

const META = {
  handle: 'suplimente-pentru-sala-ce-iti-trebuie-la-inceput',
  title: 'Suplimente pentru sală: ce îți trebuie de fapt la început',
  seoTitle: 'Suplimente pentru sală: ce îți trebuie la început',
  seoDesc: 'Suplimente pentru sală la început: proteina din zer și creatina, când au sens cele opționale, ce nu-ți trebuie și un plan simplu pentru primele 3 luni.',
  summary: 'Suplimentele pentru sală de care are nevoie un începător sunt puține: o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare, și creatina monohidrată, 3–5 g pe zi. Restul depinde de alimentație; antrenamentul, mâncarea și somnul rămân pe primul loc.',
  keyword: 'suplimente pentru sala',
  imageAlt: 'Suplimente pentru sală: sportiv în sala de forță care ține pe biceps un tub de cremă de orez Prime Creamy Rice',
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-crema-de-orez-4.jpg?v=1794335673',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:cum-alegi:suplimente-sala-incepatori'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['sursă de energie', 'energie rapidă'], ['slăb', 'garant']);
