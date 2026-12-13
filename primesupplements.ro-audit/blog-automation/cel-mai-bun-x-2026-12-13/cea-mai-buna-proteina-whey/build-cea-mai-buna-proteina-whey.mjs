// 13.12.2026 – articol NOU #1 din seria „cel mai bun X” (BRIEF.md din folderul-părinte). Model: cea-mai-buna-creatina-2026-12-13.
// Unghi: criteriile + costul pe porție și pe 100 g de proteine, la prețurile din 13.12.2026. NU repetă
//   proteina-cum-alegi-pudra-proteica-calitate (5 criterii de etichetă), citesti-eticheta-unei-proteine-whey-verifici,
//   proteina-whey-1-kg-sau-2-kg-cum-alegi, izolat-vs-concentrat-proteic – doar le leagă.
// Fapte de produs: /products/<handle>.js + Admin API (status ACTIVE, stoc), citite pe 13.12.2026:
//   prime-whey-1000g 215 lei, 33 porții × 30 g, 24,4 g proteine/porție (Blueberry Vanilla), 81,3 g/100 g;
//   prime-whey-2000g 390 lei, 66 porții × 30 g, 24,4 g/porție (Bourbon Vanilla), 81,5 g/100 g;
//   prime-whey-go 10 lei/plic de 30 g (cutia de 15 = 150 lei), 82 g proteine/100 g → 24,6 g/plic (calcul);
//   pure-isolate-2000g 510 lei, 74 porții × 27 g, 23,5 g/porție, 87,0 g/100 g.
//   Prime Whey Go: aromele Chocolate Coconut și Bourbon Vanilla fără stoc pe 13.12 (celelalte au stoc).
// PMID verificate azi (get_article_metadata, rezumat citit): 28698222 (Morton 2018), 28642676 (Jäger 2017, ISSN),
//   29497353 (Schoenfeld & Aragon 2018), 25757896 (Devries & Phillips 2015).
// Poza principală: ședința foto Evo Gym (sedinta-foto-sala-sportiv-prime-whey-2.jpg), NU packshot.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
// [preț lei, porții, g proteine pe porție, g pudră total, g proteine la 100 g]
const W1 = { pret: 215, portii: 33, prot: 24.4, total: 1000, p100: 81.3 };
const W2 = { pret: 390, portii: 66, prot: 24.4, total: 2000, p100: 81.5 };
const GO = { pret: 10, portii: 1, prot: 24.6, total: 30, p100: 82 };
const PI = { pret: 510, portii: 74, prot: 23.5, total: 2000, p100: 87.0 };
const perPortie = x => lei(x.pret / x.portii);
const per100p = x => lei(x.pret / (x.total * x.p100 / 100) * 100);

const P2 = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const PI_P = { handle: 'pure-isolate-2000g', title: 'Izolat proteic din zer Pure Isolate – 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMEPUREISOLATE_bourbonvanilla_2000g_front.jpg?v=1794828905' };

const SHORT = shortBox([
  `Cea mai bună proteină whey este cea care îți dă cele mai multe grame de proteine pe porție, la un preț pe 100 g de proteine pe care îl poți plăti lunar, într-o aromă pe care o bei cu plăcere.`,
  `Zerul este una dintre proteinele cu cea mai mare calitate, datorită conținutului de aminoacizi esențiali și leucină și digestiei rapide (${pubmed('25757896', 'Devries și Phillips, 2015')}).`,
  `Porțiile folosite de obicei au 20–40 g de proteine, iar totalul zilnic recomandat celor care se antrenează este de 1,4–2,0 g pe kilogram corp (${pubmed('28642676', 'Jäger și colab., 2017')}).`,
  `La prețurile din ${DATA}, 100 g de proteine costă între ${per100p(W2)} (Prime Whey 2 kg) și ${per100p(GO)} (plicul Prime Whey Go).`,
]);

const BODY = `<p><strong>Cea mai bună proteină whey este o pudră din zer cu proteinele scrise clar pe porție, cu lista de ingrediente completă și cu un cost pe 100 g de proteine rezonabil. Între două proteine corecte, diferența o fac formatul (tub mare, tub mic sau plic), tipul (concentrat sau izolat) și aroma.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile pudre proteice. Avem un interes în subiect, așa că în tabelele de mai jos sunt doar produsele noastre, cu prețul pe porție calculat la vedere, iar afirmațiile despre proteine au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cea mai bună proteină whey”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă porția: proteinele noastre comparate</a></li>
  <li><a href="#cata-proteina">Câtă proteină îți trebuie, de fapt</a></li>
  <li><a href="#pentru-cine">Care se potrivește, după cum te antrenezi</a></li>
  <li><a href="#mentiune">Ce poți aștepta: mențiunile autorizate în UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cea mai bună proteină whey”</h2>
<p>„Cea mai bună proteină whey” nu este o marcă anume, ci o pudră care trece câteva verificări simple: grame de proteine pe porție, ingrediente și cost pe gramul de proteină.</p>
<p>Zerul pornește cu un avantaj: o recenzie despre proteine și masa musculară îl descrie ca una dintre proteinele cu cea mai mare calitate, datorită conținutului mare de aminoacizi esențiali și de leucină și digestiei rapide; în comparațiile directe, a stimulat sinteza proteinelor din mușchi mai mult decât cazeina și soia (${pubmed('25757896', 'Devries și Phillips, 2015')}). Între pudrele din zer compari deci cifrele de pe etichetă.</p>
<p>O meta-analiză cu 49 de studii randomizate și 1.863 de participanți a găsit că suplimentele proteice, luate în timpul unui program de antrenament cu greutăți de cel puțin 6 săptămâni, au adus în medie 2,49 kg în plus la forța maximă și 0,30 kg în plus de masă slabă; peste un total de aproximativ 1,6 g de proteine pe kilogram corp pe zi, câștigul nu a mai crescut (${pubmed('28698222', 'Morton și colab., 2018')}). Limita: efectul mediu este mic.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>Grame de proteine pe porție.</strong> Te uiți în tabelul nutrițional, la coloana „pe porție”, nu la procentul din titlu. La Prime Whey sunt 24,4 g la porția de 30 g, iar la Pure Isolate 23,5 g la porția de 27 g.</li>
  <li><strong>Tipul de proteină.</strong> Concentratul are puțin mai mulți carbohidrați și grăsimi decât izolatul, care costă mai mult. Detalii în <a href="/blogs/news/izolat-vs-concentrat-proteic">izolat vs concentrat proteic</a>.</li>
  <li><strong>Lista de ingrediente completă.</strong> Pe etichetă trebuie să găsești sursa proteinei, aromele, îndulcitorii și alergenii. La Prime Whey: concentrat proteic din zer, glicină, L-lizină, arome și îndulcitori (sucraloză, acesulfam-K).</li>
  <li><strong>Aroma.</strong> Cum alegi după arome și îndulcitori afli în <a href="/blogs/news/proteina-whey-gust-arome-cum-alegi">proteină whey cu gust bun</a>.</li>
  <li><strong>Costul pe 100 g de proteine.</strong> Împarți prețul la gramele de proteine din tot ambalajul.</li>
</ol>
<p>Fiecare criteriu de etichetă e luat pe rând în <a href="/blogs/news/proteina-cum-alegi-pudra-proteica-calitate">cum alegi o proteină whey bună</a>. Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000.</p>

${productBox(P2, `Concentrat proteic din zer, 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 66 de porții, 7 arome. Cel mai mic cost pe 100 g de proteine din gama noastră.`, 'Vezi Prime Whey 2 kg')}

<h2 id="cost">Cât costă porția: proteinele noastre comparate</h2>
<p>Costul pe 100 g de proteine este cifra care compară corect un tub mare, un tub mic și un plic. Mai jos e calculat la prețurile din ${DATA}, din gramele de proteine declarate pe etichetă; prețul actual este cel de pe pagina produsului.</p>
${table(['Produs', 'Proteine pe porție', 'Porții', 'Preț', 'Cost pe porție', 'Cost pe 100 g proteine'], [
  ['<a href="/products/prime-whey-2000g">Prime Whey, 2 kg</a>', '24,4 g în 30 g', String(W2.portii), `${W2.pret} lei`, perPortie(W2), per100p(W2)],
  ['<a href="/products/prime-whey-1000g">Prime Whey, 1 kg</a>', '24,4 g în 30 g', String(W1.portii), `${W1.pret} lei`, perPortie(W1), per100p(W1)],
  ['<a href="/products/pure-isolate-2000g">Pure Isolate (izolat), 2 kg</a>', '23,5 g în 27 g', String(PI.portii), `${PI.pret} lei`, perPortie(PI), per100p(PI)],
  ['<a href="/products/prime-whey-go">Prime Whey Go, plic de 30 g</a>', '≈ 24,6 g în 30 g (calcul din 82 g la 100 g)', '1 (sau cutie de 15)', `${GO.pret} lei / plic`, perPortie(GO), per100p(GO)],
])}
<p>La Prime Whey am folosit aroma cu valoarea de pe pagina produsului; celelalte arome au 23,7–24,4 g de proteine pe porție. Cutia cu 15 plicuri Prime Whey Go costă 150 de lei. Livrarea este gratuită la comenzile de peste 300 de lei.</p>
<p>Câte zile ține fiecare tub afli în <a href="/blogs/news/proteina-whey-1-kg-sau-2-kg-cum-alegi">proteină whey de 1 kg sau de 2 kg</a>.</p>

<h2 id="cata-proteina">Câtă proteină îți trebuie, de fapt</h2>
<p>Pentru cei care se antrenează, totalul zilnic contează mai mult decât marca pudrei. Poziția Societății Internaționale de Nutriție Sportivă (ISSN) recomandă 1,4–2,0 g de proteine pe kilogram corp pe zi pentru majoritatea celor care se antrenează și porții de 20–40 g, distribuite la 3–4 ore (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
<p>O altă analiză propune 0,4 g pe kilogram la fiecare masă, în cel puțin patru mese, pentru un total de 1,6–2,2 g pe kilogram pe zi (${pubmed('29497353', 'Schoenfeld și Aragon, 2018')}). Pentru un om de 80 kg, asta înseamnă aproximativ 32 g de proteine pe masă și 128–176 g pe zi (calcul aproximativ). O porție de Prime Whey acoperă cam 24 g, deci shake-ul completează mesele, nu le înlocuiește.</p>
<p>Eticheta Prime Whey recomandă 1–4 porții pe zi, în funcție de necesarul proteic; nu depăși 4.</p>

<h2 id="pentru-cine">Care se potrivește, după cum te antrenezi</h2>
${table(['Dacă vrei…', 'Alegi', 'De ce'], [
  ['cel mai mic cost pe 100 g de proteine', '<a href="/products/prime-whey-2000g">Prime Whey 2 kg</a>', `${per100p(W2)} la 100 g de proteine, 66 de porții`],
  ['să încerci o aromă sau să iei proteină doar în zilele de sală', '<a href="/products/prime-whey-1000g">Prime Whey 1 kg</a>', '33 de porții, aceleași 7 arome ca la tubul mare'],
  ['mai puțini carbohidrați, grăsimi și zaharuri pe porție', '<a href="/products/pure-isolate-2000g">Pure Isolate</a>', '0,26 g carbohidrați și 0,26 g grăsimi la porția de 27 g'],
  ['porția gata măsurată, în geantă', '<a href="/products/prime-whey-go">Prime Whey Go</a>', 'plic de 30 g, fără măsură și fără tub'],
])}
<p>La sportivii cu care lucrăm, alegerea obișnuită este tubul de 2 kg acasă și câteva plicuri pentru drum. Dacă ai intoleranță la lactoză sau o alergie la proteinele din lapte, discută întâi cu medicul.</p>

${productBox(PI_P, 'Izolat proteic din zer microfiltrat: 23,5 g de proteine la porția de 27 g, 97,3 kcal, 74 de porții, cu Digezyme®. Alternativa noastră cu mai puțini carbohidrați și grăsimi.', 'Vezi Pure Isolate')}

<h2 id="mentiune">Ce poți aștepta: mențiunile autorizate în UE</h2>
<p>Singurele promisiuni pe care le poate face o proteină whey în UE sunt mențiunile de sănătate autorizate pentru proteine: proteinele contribuie la creșterea masei musculare, la menținerea masei musculare și la menținerea sănătății sistemului osos (${REG}). Condiția este ca alimentul să fie cel puțin „sursă de proteine” (minimum 12% din calorii din proteine); Prime Whey are peste 80%.</p>
<p>Mențiunile sunt aceleași pentru orice proteină din zer, indiferent de marcă sau de preț; rezultatul depinde de antrenament și de totalul de proteine, nu de pudra în sine.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cea mai bună proteină whey?</h3>
<p>Cea cu cele mai multe grame de proteine pe porție, cu ingredientele scrise complet și cu un cost pe 100 g de proteine pe care îl poți susține. Zerul este o proteină de calitate mare (${pubmed('25757896', 'Devries și Phillips, 2015')}); între pudrele din zer alegi după format, tip și aromă.</p>
<h3>Câte grame de proteină whey pe zi?</h3>
<p>Cât îți lipsește până la totalul zilnic, de obicei o porție sau două. Recomandarea ISSN este de 1,4–2,0 g de proteine pe kilogram corp pe zi, din mâncare și suplimente la un loc (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
<h3>Merită proteina whey de 2 kg în loc de 1 kg?</h3>
<p>Merită dacă iei proteină zilnic și îți place aroma: la prețurile din ${DATA}, porția costă ${perPortie(W2)} la 2 kg față de ${perPortie(W1)} la 1 kg. Dacă abia începi sau vrei o aromă nouă, tubul de 1 kg e mai sigur.</p>
<h3>Izolatul proteic este mai bun decât concentratul?</h3>
<p>Nu este „mai bun”, ci diferit: are mai puțini carbohidrați, grăsimi și zaharuri pe porție și costă mai mult pe gramul de proteină. La Pure Isolate, 100 g de proteine costă ${per100p(PI)}, față de ${per100p(W2)} la Prime Whey 2 kg.</p>

<p>Toate pudrele sunt în colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>.</p>`;

const SOURCES = sources([
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Schoenfeld BJ, Aragon AA. How much protein can the body use in a single meal for muscle-building? Implications for daily protein distribution. J Int Soc Sports Nutr. 2018;15:10.', '29497353', '10.1186/s12970-018-0215-1'),
  src('Devries MC, Phillips SM. Supplemental protein in support of muscle mass and health: advantage whey. J Food Sci. 2015;80 Suppl 1:A8-A15.', '25757896', '10.1111/1750-3841.12802'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'proteina-cum-alegi-pudra-proteica-calitate', title: 'Cum alegi o proteină whey bună: 5 criterii și prețul pe 100 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-produse-prime-whey-1.jpg?v=1796124789', summary: 'Cele cinci verificări de pe etichetă, pe rând: proteine pe porție, ingrediente, îndulcitori, alergeni și prețul pe 100 g.' },
  { handle: 'izolat-vs-concentrat-proteic', title: 'Izolat vs concentrat proteic: merită diferența de preț?', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-izolat-vs-concentrat-proteic.jpg?v=1794568498', summary: 'Ce diferă între izolat și concentrat: proteine, carbohidrați, lactoză și cost pe gramul de proteină.' },
]);

const META = {
  handle: 'cea-mai-buna-proteina-whey',
  title: 'Cea mai bună proteină whey: criterii și cost pe porție',
  seoTitle: 'Cea mai bună proteină whey: criterii și cost pe porție',
  seoDesc: 'Cea mai bună proteină whey: grame de proteine pe porție, ingrediente clare și costul pe 100 g de proteine, calculat la vedere la pudrele noastre.',
  summary: 'Cea mai bună proteină whey are proteinele scrise clar pe porție, ingredientele complete și un cost pe 100 g de proteine pe care îl poți susține. Mai jos compari pudrele noastre, cu prețul pe porție calculat la vedere.',
  keyword: 'cea mai bună proteină whey',
  tags: ['Proteine', 'hub:pudra-proteica', 'intent:cel-mai-bun:proteina-whey'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-sportiv-prime-whey-2.jpg?v=1794336094',
  imageAlt: 'Sportiv în maiou alb ținând un tub de Prime Whey în sala de forță, la ședința foto Prime Supplements de la Evo Gym',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['nr. 1', 'amino spiking', 'puritate', 'energie', 'testat'], ['ieftin']);
