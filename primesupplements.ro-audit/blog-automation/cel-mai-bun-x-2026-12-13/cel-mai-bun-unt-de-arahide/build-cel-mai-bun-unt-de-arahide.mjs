// 13.12.2026 – articol NOU #5 din seria „cel mai bun X” (BRIEF.md din folderul-părinte). Model: cea-mai-buna-creatina-2026-12-13.
// Unghi: criteriile după care alegi un unt de arahide (eticheta cu un singur ingredient) + costul pe 100 g, pe 30 g și pe
//   100 g de proteine + pentru cine (inclusiv față de shake-ul proteic). NU repetă unt-de-arahide-beneficii-sportivi
//   (valorile la 100 g) și unt-arahide-migdale-caju-comparatie-nutritionala (comparația nutrițională) – doar le leagă.
// Fapte de produs: /products/<handle>.js + Admin API (ACTIVE, stoc), citite pe 13.12.2026:
//   unt-de-arahide (16 buc.): 45 lei / 600 g (prețul tăiat de 50 lei NU se folosește); 100% unt de arahide din arahide prăjite;
//     fără zahăr adăugat, sare, ulei de palmier, conservanți; la 100 g: 581 kcal, 46 g grăsimi (6,1 g saturate), 26 g proteine,
//     12 g glucide (6,4 g zaharuri), 7 g fibre, 0 g sare; borcan de sticlă; aliment, nu supliment.
//   unt-de-migdale (DOAR 2 buc. în stoc): 92 lei / 600 g; 100% unt de migdale; la 100 g: 567 kcal, 49 g grăsimi (3,7 g saturate),
//     21,2 g proteine, 9,5 g glucide (3,9 g zaharuri), 3 g fibre, 0 g sare.
//   unt-de-caju: stoc 0 → exclus din tabel (doar pomenit că face parte din gamă).
//   Porția de 30 g NU e pe etichetă: calcul aproximativ, marcat ca atare.
// PMID verificate azi (get_article_metadata, rezumat citit): 26787930 (Arya 2016), 42516258 (Moon 2026), 12119580 (Alper & Mattes 2002),
//   33429724 (Cox 2021, reactivitate încrucișată arahide – fructe cu coajă).
// Poza principală: nu există poză de ședință cu unturile (POZE-SEDINTE-FOTO.md). Folosim cadrul cel mai apropiat ca temă,
//   din aceeași gamă Prime Health și din contextul micului dejun: sedinta-foto-sala-sportiva-instant-oats-prime-health-1.jpg
//   (NU packshot). Textul alternativ descrie ce se vede, fără să pretindă că apare untul.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const g = v => v.toFixed(1).replace('.', ',').replace(',0', '') + ' g';
const AR = { pret: 45, total: 600, kcal: 581, prot: 26, fib: 7, sat: 6.1 };
const MI = { pret: 92, total: 600, kcal: 567, prot: 21.2, fib: 3, sat: 3.7 };
const per100 = x => x.pret / x.total * 100;
const per30 = x => x.pret / x.total * 30;
const per100p = x => x.pret / (x.total * x.prot / 100) * 100;

const A = { handle: 'unt-de-arahide', title: 'Unt de arahide Prime Health, 600 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_UNTDEARAHIDE_600g_front.jpg?v=1794828908' };
const M = { handle: 'unt-de-migdale', title: 'Unt de migdale Prime Health, 600 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_UNTDEMIGDALE_600g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  `Cel mai bun unt de arahide are un singur ingredient pe etichetă: arahide. Fără zahăr adăugat, fără sare, fără ulei de palmier și fără conservanți.`,
  `Untul nostru are 26 g de proteine și 7 g de fibre la 100 g, conform etichetei; arahidele conțin toți cei 20 de aminoacizi, cu arginina în cea mai mare cantitate (${pubmed('26787930', 'Arya și colab., 2016')}).`,
  `Are însă 581 kcal la 100 g, așa că porția se cântărește; într-un studiu, arahidele mâncate în locul altor grăsimi au lăsat caloriile și greutatea neschimbate (${pubmed('12119580', 'Alper și Mattes, 2002')}).`,
  `La prețurile din ${DATA}, untul de arahide costă ${lei(per100(AR))} la 100 g, adică ${lei(per30(AR))} pentru o porție de 30 g (calcul aproximativ).`,
]);

const BODY = `<p><strong>Cel mai bun unt de arahide este cel din 100% arahide, fără zahăr adăugat, sare, ulei de palmier sau conservanți, cu proteinele și fibrele scrise clar pe etichetă. Între două unturi corecte, diferența o fac textura, borcanul și prețul la 100 g.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile unturi din gama Prime Health. Avem un interes în subiect, așa că în tabelele de mai jos sunt doar produsele noastre aflate acum în stoc, cu prețul calculat la vedere, iar afirmațiile despre nutriție au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cel mai bun unt de arahide”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă 100 g, o porție și 100 g de proteine</a></li>
  <li><a href="#proteina">Câte proteine îți dă untul de arahide, de fapt</a></li>
  <li><a href="#pentru-cine">Pentru cine e potrivit și cine îl evită</a></li>
  <li><a href="#mentiune">Ce poți aștepta: mențiunile autorizate în UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cel mai bun unt de arahide”</h2>
<p>„Cel mai bun unt de arahide” este o pastă din arahide prăjite și măcinate, la care lista de ingrediente are un singur rând. Tot ce apare în plus (zahăr, sare, uleiuri vegetale, emulgatori) schimbă gustul și cifrele, nu calitatea arahidelor.</p>
<p>Arahidele au o compoziție bogată: o recenzie despre arahide ca aliment notează proteine, fibre, compuși fenolici, vitamine și minerale, toți cei 20 de aminoacizi și arginina în cea mai mare cantitate; prăjirea crește concentrația unora dintre acești compuși (${pubmed('26787930', 'Arya și colab., 2016')}). Recenzia descrie arahidele în general, nu un produs anume.</p>
<p>Untul de arahide Prime Health are pe etichetă „100% unt de arahide (din arahide prăjite), fără adaosuri”: fără zahăr adăugat, fără sare, fără ulei de palmier și fără conservanți. Conține zaharuri prezente în mod natural (6,4 g la 100 g). Valorile complete la 100 g și rolul lor în dieta unui sportiv sunt în <a href="/blogs/news/unt-de-arahide-beneficii-sportivi">unt de arahide: beneficii, proteine și valori la 100 g</a>.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>Un singur ingredient.</strong> Pe etichetă scrie doar arahide (sau „100% unt de arahide”).</li>
  <li><strong>Fără sare adăugată.</strong> La untul nostru, sarea este 0 g la 100 g. Dacă îți place sărat, adaugi tu, cât vrei.</li>
  <li><strong>Proteinele și fibrele la 100 g.</strong> Untul nostru are 26 g de proteine și 7 g de fibre: este sursă de proteine și bogat în fibre, conform declarației nutriționale.</li>
  <li><strong>Separarea uleiului e normală.</strong> Fără emulgatori, uleiul natural se ridică la suprafață; amesteci untul înainte de folosire, cum scrie pe borcan.</li>
  <li><strong>Prețul la 100 g, nu pe borcan.</strong></li>
</ol>
<p>Dacă te gândești la alt unt din nuci, comparația nutrițională dintre arahide, migdale și caju este în <a href="/blogs/news/unt-arahide-migdale-caju-comparatie-nutritionala">unt de arahide, migdale sau caju</a>.</p>

${productBox(A, 'Un singur ingredient: 100% unt de arahide, din arahide prăjite. 26 g de proteine și 7 g de fibre la 100 g, fără zahăr adăugat, fără sare, borcan de sticlă de 600 g.', 'Vezi untul de arahide')}

<h2 id="cost">Cât costă 100 g, o porție și 100 g de proteine</h2>
<p>Untul de arahide costă la 100 g cam jumătate cât untul de migdale. Calculul e la prețurile din ${DATA}; prețul actual este cel de pe pagina produsului. Porția de 30 g nu e scrisă pe etichetă, este un calcul aproximativ pentru o porție cântărită.</p>
${table(['Produs', 'Preț', 'Cost la 100 g', 'Cost pe 30 g', 'Proteine în 30 g', 'Cost pe 100 g proteine'], [
  ['<a href="/products/unt-de-arahide">Unt de arahide, 600 g</a>', `${AR.pret} lei`, lei(per100(AR)), lei(per30(AR)), g(AR.prot * 0.3), lei(per100p(AR))],
  ['<a href="/products/unt-de-migdale">Unt de migdale, 600 g</a>', `${MI.pret} lei`, lei(per100(MI)), lei(per30(MI)), g(MI.prot * 0.3), lei(per100p(MI))],
])}
<p>Cum citești tabelul: 30 g de unt de arahide au aproximativ ${Math.round(AR.kcal * 0.3)} kcal, iar 30 g de unt de migdale aproximativ ${Math.round(MI.kcal * 0.3)} kcal (calcul din valorile la 100 g). Untul de migdale are mai puține grăsimi saturate (3,7 g față de 6,1 g la 100 g), dar mai puține proteine și fibre. Untul de caju din aceeași gamă nu este momentan în stoc. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

<h2 id="proteina">Câte proteine îți dă untul de arahide, de fapt</h2>
<p>Untul de arahide este sursă de proteine, dar vine la pachet cu multe grăsimi și calorii: în 30 g ai cam 7,8 g de proteine și 174 kcal. O porție de Prime Whey are 24,4 g de proteine la 120,9 kcal.</p>
<p>Un studiu randomizat din 2026 a urmărit 17 adulți de 30–55 de ani, timp de 16 săptămâni de antrenament combinat, care au primit după fiecare antrenament fie un smoothie cu unt de arahide, fie unul cu aceleași calorii, fără arahide. Masa slabă a crescut cu aproximativ 4% în ambele grupuri, iar forța și capacitatea aerobă s-au îmbunătățit la fel; untul de arahide nici nu a ajutat în plus, nici nu a încurcat (${pubmed('42516258', 'Moon și colab., 2026')}). Limita: grup foarte mic.</p>
<p>Caloriile contează mai mult decât gramele de proteine. Într-un studiu cu 15 adulți care au primit în jur de 505 kcal pe zi din arahide, cei lăsați să mănânce liber au compensat 66% din calorii prin mai puțină altă mâncare; când arahidele au înlocuit alte grăsimi din dietă, caloriile și greutatea au rămas la fel (${pubmed('12119580', 'Alper și Mattes, 2002')}). Limita: arahide întregi, nu unt, și un grup mic. Practic: pui untul în locul altei grăsimi, nu peste ea.</p>
<p>Dacă îți lipsesc proteinele, compari mai degrabă pudrele din zer, în <a href="/blogs/news/cea-mai-buna-proteina-whey">cea mai bună proteină whey</a>.</p>

${productBox(M, 'Un singur ingredient: 100% unt de migdale, din migdale prăjite. 21,2 g de proteine la 100 g și 3,7 g de grăsimi saturate, fără zahăr adăugat și fără sare, borcan de 600 g.', 'Vezi untul de migdale')}

<h2 id="pentru-cine">Pentru cine e potrivit și cine îl evită</h2>
${table(['Dacă vrei…', 'Alegi', 'De ce'], [
  ['cele mai multe proteine și fibre la cel mai mic preț', '<a href="/products/unt-de-arahide">unt de arahide</a>', `26 g proteine și 7 g fibre la 100 g, ${lei(per100(AR))} la 100 g`],
  ['mai puține grăsimi saturate sau alt gust', '<a href="/products/unt-de-migdale">unt de migdale</a>', '3,7 g grăsimi saturate la 100 g'],
  ['proteine fără multe calorii', '<a href="/products/prime-whey-2000g">Prime Whey</a>', '24,4 g proteine la 120,9 kcal'],
])}
<p>La sportivii cu care lucrăm, untul de arahide intră cel mai des la micul dejun: o linguriță cântărită în ovăz, în <a href="/blogs/news/crema-de-orez-ce-este-la-ce-foloseste">crema de orez</a>, pe pâine sau într-un shake.</p>
<p><strong>Cine îl evită:</strong> persoanele alergice la arahide. Arahidele sunt leguminoase, iar migdalele și caju sunt fructe cu coajă, dar la persoanele cu teren alergic pot exista alergii la ambele grupe; o recenzie despre reactivitatea încrucișată discută tocmai riscul alergiei la arahide și la fructe cu coajă în același timp (${pubmed('33429724', 'Cox și colab., 2021')}). Dacă ai alergie la una dintre ele, nu treci la cealaltă fără să vorbești cu medicul alergolog.</p>

<h2 id="mentiune">Ce poți aștepta: mențiunile autorizate în UE</h2>
<p>Untul de arahide este un aliment, nu un supliment alimentar. Fiind sursă de proteine, poate purta mențiunea autorizată: proteinele contribuie la menținerea masei musculare (${REG}). Condiția este ca cel puțin 12% din calorii să vină din proteine; la untul nostru, aproximativ 18%.</p>
<p>„Bogat în fibre” înseamnă cel puțin 6 g de fibre la 100 g, iar untul de arahide are 7 g. Mai mult de atât nu promitem: niciun unt nu „arde” calorii și nu face mușchi de unul singur. Este importantă o alimentație variată și echilibrată și un stil de viață sănătos.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun unt de arahide?</h3>
<p>Cel cu un singur ingredient, arahide, fără zahăr adăugat, sare sau ulei de palmier. Untul nostru are 26 g de proteine și 7 g de fibre la 100 g și costă ${lei(per100(AR))} la 100 g, la prețurile din ${DATA}.</p>
<h3>Cât unt de arahide pe zi poți mânca?</h3>
<p>Cât încape în caloriile tale: 30 g au aproximativ 174 kcal. Când îl pui în locul altor grăsimi, nu adaugi calorii în plus (${pubmed('12119580', 'Alper și Mattes, 2002')}).</p>
<h3>Untul de arahide sau untul de migdale e mai bun?</h3>
<p>Untul de arahide are mai multe proteine și fibre și costă cam jumătate; untul de migdale are mai puține grăsimi saturate. Alegi după gust, buget și eventuale alergii.</p>
<h3>Untul de arahide înlocuiește proteina whey?</h3>
<p>Nu: 30 g de unt de arahide au 7,8 g de proteine și 174 kcal, iar o porție de Prime Whey are 24,4 g de proteine la 120,9 kcal. Untul e un aliment cu proteine, pudra e o porție de proteine.</p>

<p>Unturile și celelalte alimente sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = sources([
  src('Arya SS, Salve AR, Chauhan S. Peanuts as functional food: a review. J Food Sci Technol. 2016;53(1):31-41.', '26787930', '10.1007/s13197-015-2007-9'),
  src('Moon Z și colab. Concurrent Exercise Training Adaptations Over 16 Weeks in Sedentary, Middle-Aged Adults With and Without Post-Exercise Peanut Butter Consumption. Int J Exerc Sci. 2026;19(2):2013.', '42516258', '10.70252/IJES2026213'),
  src('Alper CM, Mattes RD. Effects of chronic peanut consumption on energy balance and hedonics. Int J Obes Relat Metab Disord. 2002;26(8):1129-37.', '12119580', '10.1038/sj.ijo.0802050'),
  src('Cox AL, Eigenmann PA, Sicherer SH. Clinical Relevance of Cross-Reactivity in Food Allergy. J Allergy Clin Immunol Pract. 2021;9(1):82-99.', '33429724', '10.1016/j.jaip.2020.09.030'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'unt-de-arahide-beneficii-sportivi', title: 'Unt de arahide: beneficii, proteine și valori la 100 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-3-6-9-unt-de-arahide-supplements-for-1780040479477.png?v=1792130831', summary: 'Valorile nutriționale la 100 g și cum folosești untul de arahide în dieta unui sportiv.' },
  { handle: 'unt-arahide-migdale-caju-comparatie-nutritionala', title: 'Unt de arahide, migdale sau caju: comparație nutrițională', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-unt-arahide-migdale-caju-comparatie-nutritionala-din-sedinta-foto-plaja-prime-bar-2.jpg?v=1793885810', summary: 'Proteine, grăsimi, fibre și calorii: cum diferă cele trei unturi din nuci.' },
]);

const META = {
  handle: 'cel-mai-bun-unt-de-arahide',
  title: 'Cel mai bun unt de arahide: ingrediente, proteine și cost',
  seoTitle: 'Cel mai bun unt de arahide: ingrediente, proteine și cost',
  seoDesc: 'Cel mai bun unt de arahide are un singur ingredient: arahide. Ce verifici pe etichetă, cât costă 100 g și o porție și cum se compară cu untul de migdale.',
  summary: 'Cel mai bun unt de arahide are un singur ingredient, arahide, fără zahăr adăugat, sare sau ulei de palmier. Mai jos vezi criteriile, costul la 100 g, pe porție și pe 100 g de proteine și comparația cu untul de migdale.',
  keyword: 'cel mai bun unt de arahide',
  tags: ['Alimente', 'hub:prime-health', 'intent:cel-mai-bun:unt-de-arahide'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-sportiva-instant-oats-prime-health-1.jpg?v=1794343796',
  imageAlt: 'Sportivă în echipament alb pe o bancă din sala de forță, cu un tub de Instant Oats și un flacon Prime Health alături, la ședința foto Prime Supplements',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['nr. 1', 'fără gluten', 'puritate', 'energie', 'testat', 'sursă bună', 'sursă excelentă'], ['ieftin', 'beneficii']);
