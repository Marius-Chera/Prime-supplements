// Lotul 7, extinderea din 10.12.2026, nr. 34: „izotonic ce înseamnă” · „izotonic sau hipertonic” (sugestii Google România).
// Anti-dublare: dextrina-ciclica-vs-maltodextrina (pomenește presiunea osmotică a dextrinei), intra-workout-doza-carbohidrati-antrenament
//   (soluție de 6–8%), antrenamente-peste-90-minute-carbohidrati-hidratare, apa-de-cocos-intra-workout, electroliti-ce-sunt-cand-se-iau
//   (nr. 33, scris azi). Niciunul nu definește izotonic / hipotonic / hipertonic. Aici doar: ce înseamnă termenii, ce arată studiile
//   care îi compară, cum citești eticheta. Handle verificat: 404 pe 10.12.
//   ATENȚIE: ciorna ascunsă electroliti-si-hidratare-la-sala (13.10.2026, nepublicată, neprogramată) promite în rezumat „ce înseamnă
//   de fapt «izotonic» pe etichetă” – nu e dublură după regula din brief, dar nu trebuie publicată lângă acesta.
// Fapte de produs (Admin API, doar citire, 10.12.2026): cluster-bomb-1000g, ACTIVE, stoc 145. Porție 30 g cu 300–400 ml apă, băută pe
//   parcursul antrenamentului; 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal, sodiu 366 mg, potasiu 369 mg (18,5% VNR), clorură
//   483 mg; primul ingredient Cluster Dextrin™ (dextrină ciclică puternic ramificată); 33 de porții; arome Pineapple, Raspberry,
//   Strawberry & Kiwi. Eticheta NU declară osmolalitatea → nu numim produsul izotonic, hipotonic sau hipertonic.
//   Calcule: 19,9 g ÷ 400 ml = 5,0 g/100 ml; 19,9 g ÷ 300 ml = 6,6 g/100 ml; 19,9 × 4 kcal = 79,6 kcal → 199–265 kcal/L din
//   carbohidrați; sodiu 366 mg ÷ 0,4 L = 915 mg/L, ÷ 0,3 L = 1220 mg/L.
// Mențiuni: text oficial RO al Reg. 432/2012 citit azi (publications.europa.eu/resource/celex/32012R0432, limba ro) – cele două
//   mențiuni pentru „soluțiile carbohidrați-electroliți”, cu condiția de osmolalitate 200–330 mOsm/kg apă. NU se aplică la Cluster Bomb
//   (osmolalitate nedeclarată; sodiu peste 1150 mg/L la 300 ml). Pentru produs: doar potasiu – sistem muscular (369 mg = 18,5% VNR).
// PMID-uri verificate azi, 10.12.2026 (efetch rezumat): 34716905 (Rowlands 2022), 7473216 (Vist și Maughan 1995), 26702122 (Maughan
//   2016); din bibliotecă, recitite azi: 15900642 (Takii 2005), 24791914 (Jeukendrup 2014).
//   PMID 7473233, găsit inițial pentru Vist și Maughan, era alt articol – corect este 7473216.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };

const SHORT = shortBox([
  'Izotonic înseamnă o băutură cu aproximativ aceeași concentrație de particule dizolvate ca sângele. Hipertonic înseamnă mai concentrată, hipotonic mai diluată.',
  'Concentrația se măsoară prin osmolalitate (mOsm/kg). Pe etichetă apare rar, așa că te uiți la gramele de carbohidrați la 100 ml.',
  `Pentru hidratarea din timpul efortului, într-o ${pubmed('34716905', 'meta-analiză')} au ieșit cel mai bine băuturile hipotonice; între izotonice și hipertonice diferența nu a fost clară.`,
  'Aceeași pudră poate da o băutură mai diluată sau mai concentrată, după câtă apă pui.',
]);

const BODY = `<p><strong>Izotonic sau hipertonic: izotonic înseamnă că o băutură are aproximativ aceeași concentrație de particule dizolvate ca sângele. O băutură hipertonică este mai concentrată, iar una hipotonică este mai diluată. Diferența contează în timpul efortului: o băutură mai concentrată aduce mai mulți carbohidrați, dar iese mai încet din stomac, iar pentru hidratare au ieșit mai bine băuturile mai diluate.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv o pudră pentru băutura de antrenament. Exemplele folosesc eticheta ei, pentru că o cunoaștem cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Izotonic: ce înseamnă</a></li>
  <li><a href="#izotonic-sau-hipertonic">Izotonic sau hipertonic: diferențele</a></li>
  <li><a href="#studii">Ce arată studiile care le compară</a></li>
  <li><a href="#eticheta">Cum îți dai seama de pe etichetă</a></li>
  <li><a href="#cluster-bomb">Exemplu: o porție de Cluster Bomb</a></li>
  <li><a href="#cand-alegi">Când alegi fiecare tip</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Izotonic: ce înseamnă</h2>
<p>Izotonic înseamnă „cu aceeași tonicitate”: băutura are cam tot atâtea particule dizolvate la un kilogram de apă cât are sângele. Particulele sunt zaharurile, sărurile minerale și tot ce se mai dizolvă în ea.</p>
<p>Măsura se numește osmolalitate și se exprimă în miliosmoli pe kilogram (mOsm/kg). O meta-analiză despre băuturile pentru sportivi a folosit aceste praguri: hipotonic sub 275 mOsm/kg, izotonic între 275 și 300 mOsm/kg, hipertonic peste 300 mOsm/kg (${pubmed('34716905', 'Rowlands și colab., 2022')}).</p>
<p>Contează numărul de particule, nu greutatea lor: 10 g de glucoză dau mai multe particule decât 10 g dintr-un carbohidrat cu molecule mari.</p>

<h2 id="izotonic-sau-hipertonic">Izotonic sau hipertonic: diferențele</h2>
<p>Diferența dintre izotonic și hipertonic este câtă substanță dizolvată are băutura față de sânge și, de aici, ce primești mai repede: apa sau carbohidrații.</p>
${table(['Tip', 'Osmolalitate (praguri din meta-analiză)', 'Ce înseamnă practic', 'Exemple generale'], [
  ['Hipotonic', 'sub 275 mOsm/kg', 'mai diluat decât sângele; accentul e pe apă', 'apă, băuturi de antrenament diluate'],
  ['Izotonic', '275–300 mOsm/kg', 'apropiat de sânge', 'multe băuturi pentru sportivi, în diluția de pe etichetă'],
  ['Hipertonic', 'peste 300 mOsm/kg', 'mai concentrat decât sângele; accentul e pe carbohidrați', 'sucuri de fructe, băuturi răcoritoare cu zahăr, pudre puse în prea puțină apă'],
])}
<p>Exemplele sunt orientative: osmolalitatea reală o știe doar cine a măsurat-o.</p>

<h2 id="studii">Ce arată studiile care le compară</h2>
<p>Pentru hidratarea din timpul efortului, cel mai bine au ieșit băuturile hipotonice, nu cele izotonice; băuturile foarte concentrate rămân mai mult în stomac.</p>
<ul>
  <li><strong>Meta-analiză, 28 de studii.</strong> La efort continuu, băuturile hipotonice cu carbohidrați și electroliți au păstrat cel mai bine volumul plasmei: foarte probabil mai bine decât cele izotonice și probabil mai bine decât cele hipertonice și decât apa. Între izotonice și hipertonice, diferența nu a fost clară (${pubmed('34716905', 'Rowlands și colab., 2022')}). Limite: diferențele sunt mici, de 1–2 puncte procentuale, iar autorul principal a primit anterior finanțare de la producători de băuturi.</li>
  <li><strong>Golirea stomacului, 6 bărbați.</strong> O soluție concentrată de glucoză (188 g/L, 1.300 mOsm/kg) a avut nevoie de 130 de minute ca jumătate din ea să părăsească stomacul. Aceeași cantitate de carbohidrați, din polimeri de glucoză (237 mOsm/kg), a avut nevoie de 64 de minute. Autorii au concluzionat că și osmolalitatea, și cantitatea de carbohidrați contează, dar cantitatea contează mai mult (${pubmed('7473216', 'Vist și Maughan, 1995')}). Limita: 6 participanți, în repaus.</li>
  <li><strong>Dextrina ciclică, 10 voluntari.</strong> Într-un studiu cu ultrasunete, soluțiile de carbohidrați cu 59–160 mOsm au părăsit stomacul mai repede, iar o băutură cu 10% dextrină ciclică, ajustată la 150 mOsm, a trecut mai repede decât una cu dextrină obișnuită, la 269 mOsm (${pubmed('15900642', 'Takii și colab., 2005')}). Limite: 10 participanți, în repaus; autori de la producătorul ingredientului.</li>
  <li><strong>În repaus, 72 de bărbați.</strong> Când nu faci efort, o băutură pentru sportivi nu a ținut apa în corp mai bine decât apa plată, la 4 ore după ce a fost băută (${pubmed('26702122', 'Maughan și colab., 2016')}).</li>
</ul>
<p>Cum se compară dextrina ciclică cu alți carbohidrați am explicat în articolul <a href="/blogs/news/dextrina-ciclica-vs-maltodextrina">Dextrina ciclică: ce este și diferența față de maltodextrină</a>.</p>

${productBox(CB, 'Pudră pentru băutura de antrenament, cu Cluster Dextrin™ ca prim ingredient: 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu pe porția de 30 g. Se amestecă cu 300–400 ml de apă.', 'Vezi Cluster Bomb')}

<h2 id="eticheta">Cum îți dai seama de pe etichetă</h2>
<p>Osmolalitatea apare rar pe etichetă, așa că te orientezi după trei lucruri: gramele de carbohidrați la 100 ml de băutură gata preparată, tipul carbohidratului și câtă apă cere modul de preparare.</p>
<ul>
  <li><strong>Carbohidrați la 100 ml.</strong> Împarți gramele de carbohidrați din porție la mililitrii de apă și înmulțești cu 100. Cu cât cifra e mai mare, cu atât băutura e mai concentrată.</li>
  <li><strong>Tipul carbohidratului.</strong> Zaharurile simple (glucoză, fructoză, zaharoză) dau multe particule la același gramaj. Polimerii de glucoză și dextrinele dau mai puține.</li>
  <li><strong>Apa.</strong> Aceeași pudră în jumătate din apa recomandată dă o băutură de două ori mai concentrată.</li>
</ul>
<p>În UE, cele două mențiuni de sănătate pentru aceste băuturi cer și o osmolalitate anume. Formulările oficiale sunt: „Soluțiile carbohidrați-electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” și „Soluțiile carbohidrați-electroliți cresc absorbția de apă în timpul exercițiilor fizice” (${REG}). Condițiile: 80–350 kcal/L din carbohidrați, sodiu între 460 și 1.150 mg/L și o osmolalitate de 200–330 mOsm/kg. Intervalul acoperă deci mai ales băuturi hipotonice și izotonice.</p>

<h2 id="cluster-bomb">Exemplu: o porție de Cluster Bomb</h2>
<p>Eticheta <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> nu declară osmolalitatea, așa că nu îl numim izotonic, hipotonic sau hipertonic. Putem calcula doar concentrația, din cifrele de pe etichetă.</p>
${table(['Cum prepari porția de 30 g', 'Carbohidrați la 100 ml (calcul)', 'Sodiu pe litru (calcul)'], [
  ['cu 400 ml de apă', 'aproximativ 5,0 g', 'aproximativ 915 mg/L'],
  ['cu 300 ml de apă', 'aproximativ 6,6 g', 'aproximativ 1.220 mg/L'],
])}
<p>Din cele 19,9 g de carbohidrați ai porției, doar 0,44 g sunt zaharuri; restul vine în principal din dextrina ciclică. La numărul de particule contribuie și sărurile minerale, aminoacizii, creatina și L-citrulina, de aceea nu estimăm osmolalitatea din calcule.</p>
<p>Nici mențiunile pentru soluțiile carbohidrați-electroliți nu le folosim la acest produs: osmolalitatea nu e declarată, iar la 300 ml sodiul trece de limita de 1.150 mg/L. Mențiunea pe care produsul o îndeplinește ține de potasiu: potasiul contribuie la funcționarea normală a sistemului muscular, iar porția are 369 mg, adică 18,5% din VNR.</p>

<h2 id="cand-alegi">Când alegi fiecare tip</h2>
<p>Alegi după ce îți trebuie mai mult în momentul respectiv: apă sau carbohidrați.</p>
${table(['Situația', 'Ce se potrivește', 'De ce'], [
  ['O oră de sală, sală răcoroasă', 'apă', 'pierderile sunt mici; mesele acoperă restul'],
  ['Efort de peste o oră, transpirație multă', 'băutură mai diluată (hipotonică), cu sodiu', 'în meta-analiză a păstrat cel mai bine volumul plasmei'],
  ['Efort foarte lung, ai nevoie de mulți carbohidrați', 'băutură mai concentrată, plus apă separat', 'aduce carbohidrați, dar iese mai încet din stomac'],
  ['Vrei o băutură mai ușoară', '400 ml de apă la porție, nu 300', 'capătul de sus al intervalului de pe etichetă'],
])}
<p>Câți carbohidrați îți trebuie depinde de durată: după ghidurile rezumate de o sinteză, la efort de 2–3 ore se recomandă până la 60 g pe oră, iar la aproximativ o oră ajung cantități mici (${pubmed('24791914', 'Jeukendrup, 2014')}). Calculul pe grame și pe ore este în articolul <a href="/blogs/news/intra-workout-doza-carbohidrati-antrenament">Doza de carbohidrați intra-workout</a>.</p>
<p>Cât bei la efort lung am calculat în <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">Antrenamente de peste 90 de minute</a>. Celelalte băuturi de antrenament sunt în colecția <a href="/collections/suplimente-intra-workout">Intra-workout</a>.</p>

${productBox(CB, 'Tub de 1 kg, 33 de porții de 30 g. Aromele Pineapple, Raspberry și Strawberry & Kiwi. Porția se bea treptat, pe parcursul antrenamentului.', 'Vezi eticheta Cluster Bomb')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Izotonic: ce înseamnă?</h3>
<p>Că băutura are aproximativ aceeași concentrație de particule dizolvate ca sângele. Într-o meta-analiză despre băuturile pentru sportivi, pragul a fost 275–300 mOsm/kg (${pubmed('34716905', 'Rowlands și colab., 2022')}).</p>
<h3>Izotonic sau hipertonic?</h3>
<p>Pentru hidratare în timpul efortului, niciuna nu a ieșit clar în față într-o meta-analiză pe 28 de studii; cel mai bine au ieșit băuturile hipotonice (${pubmed('34716905', 'Rowlands și colab., 2022')}). O băutură hipertonică aduce mai mulți carbohidrați, dar iese mai încet din stomac.</p>
<h3>Ce înseamnă hipotonic?</h3>
<p>O băutură mai diluată decât sângele, sub 275 mOsm/kg în aceeași ${pubmed('34716905', 'meta-analiză')}. Apa plată este exemplul cel mai simplu.</p>
<h3>Cluster Bomb este izotonic?</h3>
<p>Nu putem spune: eticheta nu declară osmolalitatea. Știm doar concentrația: aproximativ 5,0–6,6 g de carbohidrați la 100 ml, după câtă apă pui (calcul din cifrele de pe etichetă).</p>
<h3>Pot face băutura mai concentrată?</h3>
<p>Rămâi în intervalul de pe etichetă, 300–400 ml de apă la porția de 30 g. Carbohidrații în plus îi completezi din mâncare.</p>`;

const SOURCES = sources([
  src('Rowlands DS, Kopetschny BH, Badenhorst CE. The Hydrating Effects of Hypertonic, Isotonic and Hypotonic Sports Drinks and Waters on Central Hydration During Continuous Exercise: A Systematic Meta-Analysis and Perspective. Sports Med. 2022;52(2):349-375.', '34716905', '10.1007/s40279-021-01558-y'),
  src('Vist GE, Maughan RJ. The effect of osmolality and carbohydrate content on the rate of gastric emptying of liquids in man. J Physiol. 1995;486(Pt 2):523-31.', '7473216', '10.1113/jphysiol.1995.sp020831'),
  src('Takii H și colab. Fluids containing a highly branched cyclic dextrin influence the gastric emptying rate. Int J Sports Med. 2005;26(4):314-9.', '15900642', '10.1055/s-2004-820999'),
  src('Maughan RJ și colab. A randomized trial to assess the potential of different beverages to affect hydration status: development of a beverage hydration index. Am J Clin Nutr. 2016;103(3):717-23.', '26702122', '10.3945/ajcn.115.114769'),
  src('Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. Sports Med. 2014;44 Suppl 1:S25-33.', '24791914', '10.1007/s40279-014-0148-z'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'dextrina-ciclica-vs-maltodextrina', title: 'Dextrina ciclică: ce este și diferența față de maltodextrină', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/hila_1119_154251_3490_24109f2c-4cae-4646-b02f-0b503c8f48b3.jpg?v=1791866874', summary: 'Ce este dextrina ciclică și prin ce diferă de maltodextrină.' },
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Ce bei și ce mănânci când antrenamentul trece de o oră și jumătate.' },
]);

const META = {
  handle: 'izotonic-sau-hipertonic-ce-inseamna',
  title: 'Izotonic sau hipertonic: ce înseamnă și ce băutură alegi',
  seoTitle: 'Izotonic sau hipertonic: ce înseamnă și cum alegi',
  seoDesc: 'Izotonic: ce înseamnă, prin ce diferă de hipertonic și hipotonic, ce arată studiile despre băuturile de antrenament și cum citești eticheta.',
  summary: 'Izotonic înseamnă că o băutură are aproximativ aceeași concentrație de particule dizolvate ca sângele; hipertonic înseamnă mai concentrată, hipotonic mai diluată. Pentru hidratarea din timpul efortului, într-o meta-analiză au ieșit cel mai bine băuturile hipotonice; pe etichetă te orientezi după gramele de carbohidrați la 100 ml de băutură preparată.',
  keyword: 'izotonic sau hipertonic',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:comparatie:izotonic-vs-hipertonic'],
  imageAlt: '',
  intrebariRadar: ['Izotonic: ce înseamnă?', 'Izotonic sau hipertonic?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'cramp', 'umfl', 'beneficii', 'rezultate', 'sursă de energie', 'energie rapidă', 'băutură izotonică prime'], ['cramp', 'beneficii', 'energie', 'performanț']);
