// Lotul 9 (14.12.2026), nr. 19: creatina-jeleuri-sau-pudra.
// Anti-dublare (14.12.2026): handle liber (publicate.txt, programate.txt). Articole apropiate, citite azi și doar legate, nu repetate:
//   creatina-pastile-sau-praf (pastile vs praf vs plicuri, dozaj, „cum alegi formatul”) și plicuri-creatina-ready-to-go (cum folosești plicurile).
//   Unghiul de aici: jeleurile (gumele) cu creatină – cât creatină ajunge la doză, stabilitatea creatinei în produse umede, zahăr/îndulcitori,
//   ce s-a testat cu jeleuri. Prime Supplements NU vinde jeleuri cu creatină (spus deschis).
// Fapte de produs (curl .js, citit 14.12.2026):
//   creatina-monohidrat-micronized-300g-fara-aroma: 100% creatină monohidrată, micronizată, fără aromă; 60 de porții de 5 g (½ măsură);
//     5 g în 300–500 ml apă; încărcare pe etichetă kg/3 g pe zi 5–15 zile, apoi ½–1½ măsuri; nu copiilor, sarcină, alăptare.
//   creatine-ready-to-go-plicuri-prime-supplements: plic efervescent de 10 g = 5000 mg creatină monohidrat + 200 mg vitamina C (250% VNR);
//     ingrediente: creatină monohidrată, maltodextrină, acid citric, bicarbonat de sodiu, acid ascorbic, arome, carbonat de magneziu,
//     sucraloză, acesulfam-K, carmin; 200–300 ml apă, se bea imediat; 1 plic/zi, cu 30–60 min înainte de antrenament; după 8 săptămâni,
//     pauză de 2–3 săptămâni (conform ambalajului); arome Blue Moon, Pink Madness; plic sau cutie de 25.
// Mențiune (reg432_claims_ro.txt, cuvânt cu cuvânt): „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice
//   de scurtă durată și de mare intensitate”; condiția: aport zilnic de 3 g; informarea: „efectul benefic se obține în condițiile unui consum
//   zilnic de 3 g de creatină”.
// Studii verificate azi, 14.12.2026 (pm.mjs, rezumat citit):
//   41900512 Pereira 2026: 32 de sportive de volei pe plajă, 10 săptămâni, 5 g/zi creatină monohidrată în jeleuri (n=17) vs grup de control
//     (n=15, fără placebo); săritura și schimbarea de direcție s-au îmbunătățit în grupul cu creatină; masa slabă, masa musculară, greutatea,
//     timpul de reacție fără diferențe; jeleurile au fost donate de un producător, autori cu legături declarate cu industria.
//   19635041 Uzzan 2009: degradarea creatinei în creatinină (fără activitate biologică) în soluții cu glicerol, pH 4, depinde de activitatea
//     apei și de temperatură (4, 23, 35 °C); în formă cristalină creatina e foarte stabilă cât timp nu se umezește (deliquescență).
//   12916907 Ganguly 2003: soluție din pudre efervescente: 90% degradare în 45 de zile la 25 °C, 80% la frigider.
//   8828669 Hultman 1996 (bibliotecă, recitit): 31 de bărbați; 20 g/zi 6 zile → creatina din mușchi ~+20%, menținută cu 2 g/zi; 3 g/zi
//     ajung la același nivel în ~28 de zile.
//   33557850 Antonio 2021 (bibliotecă): faza de încărcare nu e obligatorie; 3–5 g/zi sau 0,1 g/kg/zi; alte forme vs monohidrat.
// Linkuri verificate azi cu curl (200): ambele produse, /collections/creatina, creatina-pastile-sau-praf, plicuri-creatina-ready-to-go,
//   in-cat-timp-face-efect-creatina, cum-se-ia-creatina.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const MICRO = { handle: 'creatina-monohidrat-micronized-300g-fara-aroma', title: 'Creatină monohidrată micronizată fără aromă, 300 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINE300g1.jpg?v=1794828954' };
const RTG = { handle: 'creatine-ready-to-go-plicuri-prime-supplements', title: 'Creatină Ready To Go – plicuri efervescente 10 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINEBLUE1.jpg?v=1794828957' };

const SHORT = shortBox([
  'Creatina din jeleuri este aceeași creatină monohidrată ca în pudră; diferă cantitatea pe bucată, prețul pe gram și ce mai conține jeleul.',
  'Mențiunea autorizată în UE cere 3 g de creatină pe zi; la jeleuri numeri câte bucăți fac 3 g.',
  'Creatina este foarte stabilă ca pudră uscată; în produse umede și acide se poate transforma treptat în creatinină.',
  'Prime Supplements nu vinde jeleuri cu creatină: avem pudră micronizată și plicuri efervescente de 5 g.',
]);

const BODY = `<p><strong>Creatina jeleuri sau pudră: ambele conțin, de regulă, creatină monohidrată, iar efectul depinde de doza zilnică, nu de formă. Pudra îți dă 3–5 g dintr-o lingură, fără zahăr, și este creatină uscată, stabilă. La jeleuri, ca să ajungi la 3 g pe zi, verifici pe etichetă câtă creatină are o bucată și câte bucăți îți trebuie.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Nu vindem jeleuri cu creatină, doar pudră și plicuri, deci avem un interes declarat; de aceea îți spunem și unde jeleurile au sens. Verificat pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#diferenta">Creatina jeleuri sau pudră: care e diferența?</a></li>
  <li><a href="#cate-bucati">Câte jeleuri fac 3 g de creatină?</a></li>
  <li><a href="#stabilitate">Ce se întâmplă cu creatina într-un jeleu</a></li>
  <li><a href="#studii">Ce s-a testat cu jeleuri</a></li>
  <li><a href="#cum-alegi">Cum alegi forma potrivită</a></li>
  <li><a href="#cum-folosesti">Cum folosești pudra și plicurile Prime Supplements</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="diferenta">Creatina jeleuri sau pudră: care e diferența?</h2>
<p>Diferența dintre creatina din jeleuri și cea din pudră ține de doză, de ce mai conține produsul și de cât de stabilă rămâne creatina până o consumi. Molecula este aceeași. Mențiunea autorizată în UE se aplică doar dacă produsul îți dă 3 g de creatină pe zi, indiferent de formă.</p>
${table(['Criteriu', 'Pudră', 'Jeleuri', 'Plic efervescent'], [
  ['Creatină pe porție', '5 g într-o porție de 5 g (pudra micronizată)', 'depinde de produs: citești pe etichetă cât are o bucată', '5 g într-un plic de 10 g (Ready To Go)'],
  ['Ce mai conține', 'nimic, un singur ingredient', 'de obicei zahăr sau îndulcitori, gelatină sau pectină, arome', 'maltodextrină, acizi, îndulcitori, arome, vitamina C'],
  ['Stabilitate', 'pudră uscată, stabilă', 'produs umed, acid: creatina se poate degrada în timp', 'stabilă în plic; se bea imediat după dizolvare'],
  ['Comoditate', 'măsori cu lingura', 'mesteci câteva bucăți', 'torni plicul în apă'],
])}

${productBox(MICRO, 'Un singur ingredient: creatină monohidrată micronizată, fără aromă. O porție de 5 g (½ măsură) are 5000 mg de creatină; tubul de 300 g are 60 de porții. Se amestecă în 300–500 ml de apă sau în shake-ul proteic.', 'Vezi creatina micronizată')}

<h2 id="cate-bucati">Câte jeleuri fac 3 g de creatină?</h2>
<p>Câte jeleuri fac 3 g de creatină depinde de produs, de aceea calculul îl faci tu, pe etichetă: împarți 3 g la cantitatea de creatină dintr-o bucată. Dacă un jeleu ar avea 1 g, ți-ar trebui 3 bucăți pe zi; dacă are 0,5 g, 6 bucăți (exemple de calcul, nu valori ale unui produs anume).</p>
<p>Uită-te la rândul „creatină monohidrată” din tabelul nutrițional, nu la greutatea jeleului: un jeleu cântărește mai mult decât creatina din el. Mențiunea din ${REG} este: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, iar efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină. Dacă produsul nu ajunge la 3 g pe zi la doza de pe etichetă, mențiunea nu i se aplică.</p>
<p>Adună și ce aduc bucățile în plus. Dacă un jeleu are zahăr, câteva bucăți pe zi înseamnă câteva grame de zahăr în fiecare zi; dacă are îndulcitori sau polioli, îi vezi tot în lista de ingrediente.</p>

<h2 id="stabilitate">Ce se întâmplă cu creatina într-un jeleu</h2>
<p>Creatina este foarte stabilă ca pudră uscată, dar în medii umede și acide se transformă treptat în creatinină, care nu mai are activitatea creatinei. Un jeleu este exact un astfel de mediu: are apă, acizi și stă luni întregi pe raft, uneori la căldură.</p>
<p>Un studiu de laborator a urmărit creatina în amestecuri de glicerol și soluție cu pH 4, la 4, 23 și 35 °C: degradarea a depins de cantitatea de apă disponibilă și de temperatură, iar în formă cristalină creatina a rămas foarte stabilă cât timp nu s-a umezit (${pubmed('19635041', 'Uzzan și colab., 2009')}). Nu a testat jeleuri din comerț, dar explică de ce contează cum e făcut produsul și cum îl păstrezi.</p>
<p>Același lucru se vede la soluții: creatina dintr-o pudră efervescentă dizolvată în apă s-a degradat în proporție de 90% în 45 de zile la temperatura camerei (${pubmed('12916907', 'Ganguly și colab., 2003')}). De aceea plicurile se beau imediat după dizolvare, nu se pregătesc dinainte.</p>

<h2 id="studii">Ce s-a testat cu jeleuri</h2>
<p>Studiile cu creatină în jeleuri sunt foarte puține. Un studiu randomizat pe 32 de jucătoare de volei pe plajă a dat 5 g de creatină monohidrată pe zi sub formă de jeleuri, timp de 10 săptămâni, și a comparat-o cu un grup de control (${pubmed('41900512', 'Pereira și colab., 2026')}).</p>
<ul>
  <li>Grupul cu creatină a avut săritura mai înaltă și schimbări de direcție mai rapide; masa slabă, masa musculară și timpul de reacție nu au diferit (${pubmed('41900512', 'Pereira și colab., 2026')}).</li>
  <li>Limitele: lot mic, grup de control fără placebo, jeleuri donate de un producător și autori cu legături declarate cu industria suplimentelor.</li>
</ul>
<p>Ce știm sigur vine din studiile cu pudră. Cu 20 g pe zi timp de 6 zile, creatina din mușchi a crescut cu circa 20%, iar cu 3 g pe zi s-a ajuns la același nivel în aproximativ 28 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}). Încărcarea nu este obligatorie, iar dozele obișnuite sunt 3–5 g pe zi (${pubmed('33557850', 'Antonio și colab., 2021')}). Cronologia completă este în articolul <a href="/blogs/news/in-cat-timp-face-efect-creatina">în cât timp își face efectul creatina</a>.</p>

<h2 id="cum-alegi">Cum alegi forma potrivită</h2>
<p>Alegi forma pe care o iei în fiecare zi, la doza de 3–5 g, pentru că regularitatea contează mai mult decât formatul. Pudra este cea mai simplă și fără adaosuri, plicul este bun pentru drum, iar jeleurile au sens doar dacă eticheta arată clar câtă creatină ai la porția zilnică.</p>
<ul>
  <li><strong>Vrei cel mai simplu produs:</strong> pudră cu un singur ingredient, în apă sau în shake.</li>
  <li><strong>Te antrenezi departe de casă:</strong> plicuri gata dozate.</li>
  <li><strong>Iei în considerare jeleuri:</strong> verifici creatina pe bucată, câte bucăți fac 3 g, zahărul și data de expirare; le păstrezi la rece și uscat.</li>
  <li><strong>Ai sub 18 ani, ești însărcinată sau alăptezi:</strong> etichetele noastre nu recomandă creatina; discută cu medicul.</li>
</ul>
<p>Comparația dintre pastile, praf și plicuri, cu greșelile de dozaj, este în articolul <a href="/blogs/news/creatina-pastile-sau-praf">creatina pastile sau praf</a>, iar tabelul pe kilograme, în <a href="/blogs/news/cum-se-ia-creatina">câte grame de creatină pe zi</a>.</p>

<h2 id="cum-folosesti">Cum folosești pudra și plicurile Prime Supplements</h2>
<p>Pudra micronizată se ia câte 5 g pe zi (½ măsură) în 300–500 ml de apă, iar plicul Ready To Go se dizolvă în 200–300 ml de apă și se bea imediat, un plic pe zi. Ambele îți dau 5 g de creatină, peste pragul de 3 g din mențiunea autorizată.</p>
<ul>
  <li><strong><a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">Creatina monohidrată micronizată</a>:</strong> eticheta descrie și o încărcare opțională, greutatea în kg împărțită la 3, în grame pe zi, 5–15 zile; apoi ½–1½ măsuri pe zi.</li>
  <li><strong><a href="/products/creatine-ready-to-go-plicuri-prime-supplements">Creatine Ready To Go</a>:</strong> 5000 mg de creatină și 200 mg de vitamina C pe plic, cu 30–60 de minute înainte de antrenament; după 8 săptămâni, ambalajul recomandă o pauză de 2–3 săptămâni. Ghidul complet este în <a href="/blogs/news/plicuri-creatina-ready-to-go">plicurile Ready To Go</a>.</li>
</ul>
<p>Toate formatele sunt în colecția <a href="/collections/creatina">Creatină</a>.</p>

${productBox(RTG, 'Plic efervescent de 10 g cu 5000 mg de creatină monohidrată și 200 mg de vitamina C; se dizolvă în 200–300 ml de apă și se bea imediat. Arome Blue Moon și Pink Madness, la plic sau în cutie de 25.', 'Vezi plicurile Ready To Go')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Creatină jeleuri sau pudră?</h3>
<p>Pudra, dacă vrei cel mai simplu produs și 3–5 g fără adaosuri. Jeleurile pot fi o alegere dacă eticheta arată clar câtă creatină are o bucată și ajungi la 3 g pe zi. Prime Supplements nu vinde jeleuri cu creatină.</p>
<h3>Funcționează creatina din jeleuri?</h3>
<p>Creatina este aceeași, deci contează doza zilnică și cât de bine s-a păstrat în produs. Există puține studii cu jeleuri; unul, pe 32 de sportive, a folosit 5 g pe zi (${pubmed('41900512', 'Pereira și colab., 2026')}).</p>
<h3>Câte jeleuri de creatină iei pe zi?</h3>
<p>Atâtea cât să ajungi la 3 g de creatină, după cantitatea de pe etichetă. Împarți 3 g la creatina dintr-o bucată.</p>
<h3>Creatina se strică în jeleuri?</h3>
<p>Se poate degrada în timp, pentru că jeleul este umed și acid, iar creatina se transformă în creatinină în astfel de condiții. Ca pudră uscată, creatina este foarte stabilă.</p>
<h3>Pot amesteca pudra de creatină în suc sau shake?</h3>
<p>Da, o bei imediat după ce o amesteci. Nu păstra creatina dizolvată ore sau zile.</p>`;

const SOURCES = sources([
  src('Pereira F și colab. Effects of Creatine Monohydrate Gummies on Performance and Body Composition in Female Beach Volleyball Athletes. J Funct Morphol Kinesiol. 2026;11(1):105.', '41900512', '10.3390/jfmk11010105'),
  src('Uzzan M și colab. Effect of water activity and temperature on the stability of creatine during storage. Drug Dev Ind Pharm. 2009;35(8):1003-8.', '19635041', '10.1080/03639040902755197'),
  src('Ganguly S și colab. Evaluation of the stability of creatine in solution prepared from effervescent creatine formulations. AAPS PharmSciTech. 2003;4(2):E25.', '12916907', '10.1208/pt040225'),
  src('Hultman E și colab. Muscle creatine loading in men. J Appl Physiol. 1996;81(1):232-7.', '8828669', '10.1152/jappl.1996.81.1.232'),
  src('Antonio J și colab. Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show? J Int Soc Sports Nutr. 2021;18(1):13.', '33557850', '10.1186/s12970-021-00412-w'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'creatina-pastile-sau-praf', title: 'Creatina pastile, praf sau plicuri: ce formă să alegi', img: 'https://primesupplements.ro/cdn/shop/articles/blog-creatine-pastile-creatine-ready-to-go-plicuri-1778910056836.png?v=1792106091', summary: 'Pastile, praf sau plicuri: compară formatele de creatină monohidrată și greșelile de dozaj.' },
  { handle: 'in-cat-timp-face-efect-creatina', title: 'În cât timp își face efectul creatina? 6 sau 28 de zile', img: 'https://primesupplements.ro/cdn/shop/articles/blog-in-cat-timp-face-efect-creatina.jpg?v=1796398725', summary: 'Rezerva din mușchi crește în circa 6 zile cu încărcare sau în 28 de zile cu 3 g pe zi.' },
]);

const META = {
  handle: 'creatina-jeleuri-sau-pudra',
  title: 'Creatina jeleuri sau pudră: ce diferă și ce verifici',
  seoTitle: 'Creatina jeleuri sau pudră: ce diferă și ce verifici',
  seoDesc: 'Creatina jeleuri sau pudră: aceeași moleculă, dar diferă doza pe bucată, zahărul și stabilitatea. Câte jeleuri fac 3 g și ce s-a testat până acum.',
  summary: 'Creatina din jeleuri și cea din pudră sunt, de regulă, aceeași creatină monohidrată. Contează să ajungi la 3 g pe zi: la pudră dintr-o lingură, la jeleuri după cât are o bucată; ca pudră uscată, creatina este și mai stabilă.',
  keyword: 'creatina jeleuri sau pudra',
  tags: ['Creatină', 'hub:creatina', 'intent:comparatie:creatina-jeleuri-pudra'],
  imageAlt: 'Tub de creatină micronizată și un plic Creatine Ready To Go lângă un shaker cu apă pe banca de sală',
  intrebariRadar: ['creatină jeleuri sau pudră?', 'Funcționează creatina din jeleuri?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'create®', 'bear balanced'], ['garantat', 'cel mai bun']);
