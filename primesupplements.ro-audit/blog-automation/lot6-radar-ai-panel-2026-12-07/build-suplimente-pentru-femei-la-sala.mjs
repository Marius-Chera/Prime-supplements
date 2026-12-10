// Lotul 6 (7.12.2026), articol NOU pentru panelul Radarului AI, tema N15: suplimente-pentru-femei-la-sala.
// Întrebare Radar: „Ce suplimente sunt bune pentru femeile care merg la sală?”.
// Anti-canibalizare: handle-ul nu există (Admin API, 7.12.2026). Articolele apropiate rămân separate și sunt doar legate:
//   proteina-whey-femei-mituri-folosesti (mituri whey), creatina-femei-beneficii-doza-mituri (mituri creatină),
//   suplimente-pentru-sala-ce-iti-trebuie-la-inceput (începători). Aici: sinteza pe public (ce intră pe listă și în ce ordine, poziția
//   ISSN pentru sportive, vitamina D, magneziu, fier, sarcină și alăptare), fără secțiunile de mituri.
// Reguli speciale respectate: fără promisiuni legate de greutate sau de aspect; la sarcină și alăptare trimitem la medic și cităm
//   atenționările de pe etichete; mențiuni autorizate doar pentru produse ACTIVE (proteine, creatină, vitamina D, magneziu).
//   FIER: nu există azi niciun produs activ cu fier în magazin (căutare în Admin API, 7.12.2026) → nicio mențiune de sănătate pentru
//   fier; doar ce arată recenzia și trimiterea la medic și analize.
// Fapte de produs (Admin API, doar citire, 7.12.2026, toate ACTIVE):
//   prime-whey-1000g: 30 g cu 150–200 ml apă sau lapte, 1–4 porții/zi; Blueberry Vanilla 24,4 g proteine, 120,6 kcal; 33 de porții;
//     lapte; etichetă: nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.
//   creatina-creapure: 3–5 g/zi; nu se recomandă sub 18 ani, femeilor în perioada de sarcină și alăptare.
//   vitamina-d3-k2: o capsulă = 100 µg (4000 UI) D3 + 100 µg K2 (MK-7 din natto, soia); o capsulă o dată la 2 zile, la o masă cu
//     grăsimi; 80 de capsule; a nu se consuma de copii, femei însărcinate sau care alăptează fără avizul medicului; anticoagulante → medic;
//     nu se combină cu alte suplimente cu vitamina D fără avizul medicului.
//   magneziu-bisglicinat-80-caps: per capsulă 300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat; 3 capsule/zi
//     (aprox. 64,5% VNR); 80 de capsule ≈ 26 de zile.
// Mențiuni (Reg. 432/2012), exact ca pe paginile produselor: proteinele (menținerea masei musculare; menținerea sănătății sistemului
//   osos), creatina (3 g/zi), vitamina D (menținerea funcției normale a sistemului muscular; menținerea sănătății sistemului osos),
//   magneziul (funcționarea normală a sistemului muscular).
// Studii verificate azi, 7.12.2026 (efetch, rezumat citit): 37221858 (Sims 2023, poziția ISSN pentru sportive: aport energetic adecvat
//   pe primul loc; 1,4–2,2 g/kg/zi proteine, la 3–4 ore; 0,32–0,38 g/kg în jurul efortului; dovezi puține pentru suplimentare specifică
//   sexului; cafeina, fierul și creatina au cele mai multe dovezi; creatină 3–5 g/zi), 33800439 (Smith-Ryan 2021: rezerve proprii cu
//   70–80% mai mici; pare eficientă pentru forță și performanță înainte de menopauză), 31055680 (Sim 2019: deficit de fier la ~15–35%
//   din grupurile de sportive, 5–11% la sportivi), 17172008 (Nielsen & Lukaski 2006: sub 220 mg/zi la sportive → risc de deficit;
//   fără câștig de performanță la aport adecvat), 2839537 (Webb 1988: Boston 42° N, noiembrie–februarie), 21646368 (Holick 2011).
// Latitudinea României (aprox. 44–48° N) e geografie generală, nu cifră din studiu.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };
const MAG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Nu există suplimente pentru femei, separate: la sală au sens aceleași produse ca pentru oricine se antrenează, în doze raportate la greutate.',
  'Primele două: proteină din zer, dacă nu ajungi la necesar din mâncare, și creatină monohidrată, 3–5 g pe zi.',
  'Vitamina D și magneziul intră pe listă după alimentație și, ideal, după analize; fierul doar la recomandarea medicului.',
  'În sarcină și în perioada de alăptare, orice supliment se discută întâi cu medicul.',
]);

const BODY = `<p><strong>Pentru femeile care merg la sală au sens aceleași suplimente ca pentru oricine se antrenează: o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare, și creatina monohidrată, 3–5 g pe zi. Vitamina D și magneziul intră pe listă după alimentație și analize, iar fierul se ia doar la recomandarea medicului.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-are-sens">Ce suplimente au sens pentru femeile care merg la sală</a></li>
  <li><a href="#mancarea">Mâncarea suficientă vine înaintea suplimentelor</a></li>
  <li><a href="#proteina">Proteina: cât îți trebuie</a></li>
  <li><a href="#creatina">Creatina: ce arată studiile la femei</a></li>
  <li><a href="#vitamina-d-magneziu">Vitamina D și magneziul: după alimentație și analize</a></li>
  <li><a href="#fier">Fierul: doar cu analize și cu medicul</a></li>
  <li><a href="#sarcina-alaptare">Sarcină și alăptare: ce scrie pe etichete</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-are-sens">Ce suplimente au sens pentru femeile care merg la sală</h2>
<p>Au sens puține suplimente: proteina și creatina pentru antrenament, apoi vitamina D și magneziul, dacă alimentația nu le acoperă. Poziția Societății Internaționale de Nutriție Sportivă (ISSN) despre sportive notează că dovezile pentru o suplimentare diferită la femei sunt puține (${pubmed('37221858', 'Sims și colab., 2023')}).</p>
${table(['Supliment', 'Când are sens', 'Doza de pe eticheta Prime Supplements', 'Sarcină și alăptare (etichetă)'], [
  ['Proteină din zer', 'când mâncarea nu acoperă necesarul de proteine', 'Prime Whey: 30 g pudră, 1–4 porții pe zi', 'nu se recomandă'],
  ['Creatină monohidrată', 'la adultele care fac antrenamente de mare intensitate', 'Creatină Creapure®: 3–5 g pe zi', 'nu se recomandă'],
  ['Vitamina D3 + K2', 'iarna sau când stai puțin la soare, ideal după o analiză', 'o capsulă (100 µg D3) o dată la 2 zile', 'doar cu avizul medicului'],
  ['Magneziu', 'când alimentația e săracă în magneziu', 'Magneziu bisglicinat: 3 capsule pe zi', 'întreabă medicul'],
  ['Fier', 'doar la recomandarea medicului, după analize', 'nu avem un produs cu fier', 'decide medicul'],
])}

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine la porția de 30 g (Blueberry Vanilla), conform etichetei. 33 de porții în tub. Conține lapte.', 'Vezi Prime Whey 1 kg')}

<h2 id="mancarea">Mâncarea suficientă vine înaintea suplimentelor</h2>
<p>Înaintea oricărui supliment contează să mănânci destul pentru cât te antrenezi. ISSN pune pe primul loc, la toate sportivele, un aport de energie care acoperă necesarul, cu mesele așezate în jurul antrenamentului (${pubmed('37221858', 'Sims și colab., 2023')}).</p>
<ul>
  <li><strong>Mese regulate:</strong> proteine la fiecare masă, la 3–4 ore.</li>
  <li><strong>Carbohidrați în jurul antrenamentului:</strong> nu îi scoate din zilele de sală.</li>
  <li><strong>Jurnal simplu:</strong> notezi greutățile din antrenament; dacă scad săptămâni la rând, verifici întâi mâncarea și somnul.</li>
</ul>
<p>Dacă ești la primele luni de sală, ordinea completă e în ghidul <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">suplimente pentru sală: ce îți trebuie la început</a>.</p>

<h2 id="proteina">Proteina: cât îți trebuie</h2>
<p>O femeie care se antrenează are nevoie de 1,4–2,2 g de proteine pe kg corp pe zi, împărțite la 3–4 ore, după poziția ISSN pentru sportive; în jurul antrenamentului, o porție de 0,32–0,38 g/kg (${pubmed('37221858', 'Sims și colab., 2023')}).</p>
<p>La 60 kg, asta înseamnă 84–132 g de proteine pe zi și 19–23 g la masa de lângă antrenament (calcul aproximativ). O porție de <a href="/products/prime-whey-1000g">Prime Whey</a> are 24,4 g de proteine și 120,6 kcal (Blueberry Vanilla), deci acoperă o astfel de masă când nu ai timp de gătit.</p>
<p>Din ${REG}: „Proteinele contribuie la menținerea masei musculare” și „Proteinele contribuie la menținerea sănătății sistemului osos”.</p>
<p>Pudra e aceeași pentru femei și bărbați; diferă doar necesarul, care ține de greutate. Miturile sunt lămurite în articolul <a href="/blogs/news/proteina-whey-femei-mituri-folosesti">proteina whey pentru femei</a>.</p>

<h2 id="creatina">Creatina: ce arată studiile la femei</h2>
<p>Creatina monohidrată este, alături de cafeină și fier, printre suplimentele cu cele mai multe dovezi la femei, iar doza recomandată de ISSN este de 3–5 g pe zi (${pubmed('37221858', 'Sims și colab., 2023')}).</p>
<p>O recenzie despre creatină la femei notează că rezervele proprii sunt cu 70–80% mai mici decât la bărbați și că suplimentarea pare eficientă pentru forță și performanță la efort înainte de menopauză (${pubmed('33800439', 'Smith-Ryan și colab., 2021')}). Limita: studiile pe femei sunt mai puține decât cele pe bărbați.</p>
<p>Mențiunea autorizată în UE: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate.” Efectul benefic se obține la un consum zilnic de 3 g, la adulții care fac exerciții de mare intensitate (${REG}).</p>
<p>Pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a>: 3–5 g pe zi, cu suficiente lichide. Doză și mituri, în articolul <a href="/blogs/news/creatina-femei-beneficii-doza-mituri">creatina pentru femei</a>.</p>

<h2 id="vitamina-d-magneziu">Vitamina D și magneziul: după alimentație și analize</h2>
<p>Vitamina D și magneziul au sens când alimentația sau soarele nu le acoperă, nu ca reflex.</p>
<ul>
  <li><strong>Vitamina D:</strong> la Boston (42° N), pielea nu a produs vitamina D din noiembrie până în februarie (${pubmed('2839537', 'Webb și colab., 1988')}); România se află și mai la nord. Ghidul Societății de Endocrinologie recomandă analiza 25(OH)D la persoanele cu risc de deficit (${pubmed('21646368', 'Holick și colab., 2011')}). „Vitamina D contribuie la menținerea funcției normale a sistemului muscular” și „Vitamina D contribuie la menținerea sănătății sistemului osos” (${REG}).</li>
  <li><strong>Magneziu:</strong> o recenzie notează că un aport sub 220 mg pe zi la sportive poate duce la deficit și că suplimentarea nu a crescut performanța la cei cu aport adecvat (${pubmed('17172008', 'Nielsen și Lukaski, 2006')}). „Magneziul contribuie la funcționarea normală a sistemului muscular” (${REG}).</li>
</ul>
<p>Pe etichete: <a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a> are 100 µg (4000 UI) de D3 pe capsulă și se ia o capsulă o dată la 2 zile, la o masă cu grăsimi; nu o combina cu alte suplimente cu vitamina D fără avizul medicului. <a href="/products/magneziu-bisglicinat-80-caps">Magneziul bisglicinat</a> se ia 3 capsule pe zi, adică aproximativ 64,5% din valoarea nutrițională de referință. Ambele sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>

<h2 id="fier">Fierul: doar cu analize și cu medicul</h2>
<p>Fierul nu se ia din proprie inițiativă: se ia doar dacă analizele arată un deficit și medicul îl recomandă. O recenzie despre fier la sportivi notează că deficitul apare la aproximativ 15–35% dintre sportivele din grupurile studiate, față de 5–11% dintre sportivi (${pubmed('31055680', 'Sim și colab., 2019')}).</p>
<p>Dacă te antrenezi mult și vrei să știi unde ești, cere medicului analizele potrivite. Prime Supplements nu are un supliment cu fier, așa că aici nu avem nimic de vândut: doar sfatul de a nu ghici doza.</p>

<h2 id="sarcina-alaptare">Sarcină și alăptare: ce scrie pe etichete</h2>
<p>În sarcină și în perioada de alăptare nu începi și nu continui niciun supliment fără acordul medicului. Etichetele noastre spun același lucru:</p>
<ul>
  <li><strong>Prime Whey:</strong> nu se recomandă femeilor în perioada de sarcină sau alăptare.</li>
  <li><strong>Creatină Creapure®:</strong> nu se recomandă femeilor în perioada de sarcină și alăptare.</li>
  <li><strong>Vitamina D3 + K2:</strong> a nu se consuma de către femeile însărcinate sau care alăptează fără avizul medicului.</li>
</ul>
<p>Necesarul din aceste perioade îl stabilește medicul care te urmărește, nu un articol de blog.</p>

${productBox(MAG, 'Două forme de magneziu pe capsulă: 300 mg magneziu bisglicinat și 100 mg magneziu malat. 3 capsule pe zi; 80 de capsule în flacon.', 'Vezi magneziul bisglicinat')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente sunt bune pentru femeile care merg la sală?</h3>
<p>Aceleași ca pentru oricine se antrenează: o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare, și creatină monohidrată, 3–5 g pe zi. Vitamina D și magneziul se adaugă după alimentație și analize, iar fierul doar la recomandarea medicului.</p>
<h3>Există suplimente speciale pentru femei?</h3>
<p>Nu neapărat. Poziția ISSN notează că dovezile pentru o suplimentare specifică femeilor sunt puține (${pubmed('37221858', 'Sims și colab., 2023')}). Contează ingredientul și doza de pe etichetă, nu culoarea ambalajului.</p>
<h3>Câtă proteină pe zi îi trebuie unei femei care merge la sală?</h3>
<p>Între 1,4 și 2,2 g pe kg corp pe zi, după poziția ISSN pentru sportive. La 60 kg înseamnă 84–132 g pe zi (calcul aproximativ), din mâncare și, la nevoie, dintr-o porție de pudră proteică.</p>
<h3>Pot lua suplimente de sală în sarcină sau când alăptez?</h3>
<p>Doar cu acordul medicului. Etichetele Prime Whey și Creatină Creapure® nu le recomandă în sarcină și alăptare, iar Vitamina D3 + K2 se ia în aceste perioade numai cu avizul medicului.</p>
<h3>Trebuie să iau fier dacă merg la sală?</h3>
<p>Nu din proprie inițiativă. Fierul se ia doar dacă analizele arată un deficit și medicul îl recomandă, în doza stabilită de el.</p>`;

const SOURCES = sources([
  src('Sims ST și colab. International society of sports nutrition position stand: nutritional concerns of the female athlete. J Int Soc Sports Nutr. 2023;20(1):2204066.', '37221858', '10.1080/15502783.2023.2204066'),
  src('Smith-Ryan AE și colab. Creatine Supplementation in Women’s Health: A Lifespan Perspective. Nutrients. 2021;13(3):877.', '33800439', '10.3390/nu13030877'),
  src('Sim M și colab. Iron considerations for the athlete: a narrative review. Eur J Appl Physiol. 2019;119(7):1463-1478.', '31055680', '10.1007/s00421-019-04157-y'),
  'Nielsen FH, Lukaski HC. Update on the relationship between magnesium and exercise. Magnes Res. 2006;19(3):180-9. <a href="https://pubmed.ncbi.nlm.nih.gov/17172008/" rel="noopener">PubMed 17172008</a>',
  src('Webb AR, Kline L, Holick MF. Influence of season and latitude on the cutaneous synthesis of vitamin D3. J Clin Endocrinol Metab. 1988;67(2):373-8.', '2839537', '10.1210/jcem-67-2-373'),
  src('Holick MF și colab. Evaluation, treatment, and prevention of vitamin D deficiency: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2011;96(7):1911-30.', '21646368', '10.1210/jc.2011-0385'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'proteina-whey-femei-mituri-folosesti', title: 'Proteina whey pentru femei: mituri și cum o folosești', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-proteina-whey-femei-mituri-folosesti-din-sedinta-foto-sala-kettlebell-prime-whey.jpg?v=1793885804', summary: 'Patru mituri și calculul pe greutate.' },
  { handle: 'creatina-femei-beneficii-doza-mituri', title: 'Creatina pentru femei: beneficii, doză și mituri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-creatina-femei-beneficii-doza-mituri-din-sedinta-foto-sala-ramat-gantera-prime-whey-1.jpg?v=1793885806', summary: 'Doza, miturile și cine nu o ia.' },
]);

const META = {
  handle: 'suplimente-pentru-femei-la-sala',
  title: 'Suplimente pentru femeile care merg la sală: ce are sens',
  seoTitle: 'Suplimente pentru femei la sală: ce are sens și ce nu',
  seoDesc: 'Suplimente pentru femeile care merg la sală: proteină, creatină 3–5 g pe zi, vitamina D și magneziu după analize, fier doar cu medicul. Doze din etichetă.',
  summary: 'Pentru femeile care merg la sală au sens aceleași suplimente ca pentru oricine se antrenează: o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare, și creatina monohidrată, 3–5 g pe zi. Vitamina D și magneziul intră pe listă după alimentație și analize, iar fierul se ia doar la recomandarea medicului.',
  keyword: 'suplimente pentru femei la sală',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-femei-sala'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente sunt bune pentru femeile care merg la sală?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['tonifi', 'kilograme în minus', 'siluet', 'arzător', 'cel mai bun', 'oboseal', 'hormon', ' lei'], ['garantat', 'tonifi', 'siluet']);
