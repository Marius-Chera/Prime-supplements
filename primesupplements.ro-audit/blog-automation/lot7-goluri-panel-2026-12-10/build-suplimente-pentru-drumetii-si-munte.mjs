// Lotul 7 (10.12.2026), extinderea a doua, nr. 86: articol NOU „Suplimente și gustări pentru drumeții și munte”.
// Întrebare obligatorie în FAQ: „Ce iei cu tine pe munte: suplimente și gustări pentru drumeții?” + 3 variante.
// Dublură verificată (Admin API + 404 live, 10.12): handle-ul nu există; niciun articol cu „munte”, „drumeți” sau „rucsac” în titlu.
// Unghi: ce cere drumeția (ore multe la intensitate mică, rucsac, frig la opriri, altitudine moderată) → mâncare de rucsac, nu listă de suplimente.
//   Articolul-pereche nr. 87 (schi și snowboard) tratează frigul, setea și vitamina D iarna; aici: deficitul de energie, calorii pe gram cărat, apa.
// Fără trasee, vârfuri, cabane sau stațiuni reale. Răul de altitudine: doar „problemă medicală, nu de supliment”; niciun produs prezentat ca tratament.
// Fapte de produs (Admin API în citire, 10.12.2026; toate ACTIVE):
//   baton-proteic-caramel-sarat (stoc 29) și baton-proteic-capsuni (16): 55 g, 20 g proteine, 209 kcal (383 kcal/100 g), 6,6 g grăsimi,
//     20,96 g carbohidrați, din care 4,80 g zaharuri și 16,16 g polioli; „consumul excesiv poate cauza efecte laxative”; păstrare la maximum 25 °C,
//     ferit de lumina directă a soarelui și de îngheț; alergeni: lapte, soia, grâu, orz; poate conține urme de nuci și arahide.
//   baton-proteic-cocos-si-caramel (24): 55 g, 20 g proteine, 258 kcal (470 kcal/100 g), 9,28 g grăsimi, 27,40 g carbohidrați (14,75 g zaharuri, 11 g polioli).
//   baton-proteic-ciocolata-fructe-de-padure: STOC 0 → pomenit cu link, fără casetă, fără valori.
//   unt-de-arahide (18): aliment; 100 g = 581 kcal, 46 g grăsimi, 26 g proteine, 12 g glucide, 7 g fibre, 0 g sare; un singur ingredient; borcan de sticlă 600 g.
//     Calcul propriu: 15 g ≈ 87 kcal și 3,9 g proteine.
//   prime-whey-go (157; în stoc doar cutiile de 15 plicuri, la 4 arome; plicul la bucată are stoc 0 azi): plic 30 g, 82 g proteine la 100 g
//     (calcul: ≈ 24,6 g la plic), cu apă sau lapte; valorile complete „pe eticheta produsului” → nicio altă cifră folosită.
//   cluster-bomb-1000g (145): 30 g cu 300–400 ml apă; 19,9 g carbohidrați, 91,5 kcal, sodiu 366 mg, potasiu 369 mg; 2400 mg creatină; pentru adulți.
// Mențiuni (text oficial RO citit azi din Reg. 432/2012, publications.europa.eu/resource/celex/32012R0432): „Proteinele contribuie la menținerea
//   masei musculare”. Mențiunea soluțiilor carbohidrați-electroliți NU se folosește (nu se atribuie produsului Cluster Bomb).
// Studii verificate azi cu esummary + efetch (rezumat citit): 11744658 (Ainslie 2002, 13 persoane, 12 km), 12571136 (Ainslie 2003, 16 bărbați, 21 km),
//   16026174 (Ainslie 2005, recenzie), 31691928 (Stellingwerff 2019, altitudine 1600–2400 m). Din bibliotecă (SURSE-PUBMED.md): 17277604 (Sawka 2007).
//   Conversii proprii: 5,6 MJ ≈ 1340 kcal; 14,5 MJ ≈ 3470 kcal.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const BAR = { handle: 'baton-proteic-caramel-sarat', title: 'Baton proteic caramel sărat, 55 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_BATONPROTEIC_saltycaramel_front.jpg?v=1794828861' };
const PB = { handle: 'unt-de-arahide', title: 'Unt de arahide Prime Health, 600 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_UNTDEARAHIDE_600g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  'Pe munte iei mâncare, nu o listă de suplimente pentru drumeții: o tură de o zi consumă mult mai multă energie decât mănânci de obicei pe traseu.',
  'În rucsac contează caloriile pe gram cărat: batoane, unt de arahide, pâine, fructe uscate, plus apă.',
  `Într-un studiu, drumeții care au mâncat puțin au avut echilibru și reacții mai slabe și și-au menținut mai greu temperatura (${pubmed('12571136', 'Ainslie și colab., 2003')}).`,
  'Pre-workout, creatină sau produse „pentru altitudine” nu au rost la o tură obișnuită.',
]);

const BODY = `<p><strong>Pe munte iei în primul rând mâncare și apă: gustări dense, ușor de cărat, cum sunt batoanele proteice, untul de arahide pe pâine și fructele uscate. O drumeție de o zi înseamnă multe ore la intensitate mică, cu rucsac, iar măsurătorile făcute pe drumeți arată că se mănâncă mult mai puțin decât se consumă. Suplimentele propriu-zise au un rol mic.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce iei cu tine pe munte: răspunsul scurt</a></li>
  <li><a href="#ce-cere-muntele">Ce cere o zi pe munte</a></li>
  <li><a href="#rucsacul">Rucsacul: calorii pe gram cărat</a></li>
  <li><a href="#apa">Apa și băutura cu carbohidrați</a></li>
  <li><a href="#mai-multe-zile">Turele de mai multe zile</a></li>
  <li><a href="#ce-nu-are-rost">Altitudinea și ce nu are rost</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce iei cu tine pe munte: răspunsul scurt</h2>
<p>Iei gustări pe care le poți mânca din mers, la fiecare oră sau două, și suficientă apă; valorile de mai jos sunt cele de pe etichetele noastre.</p>
${table(['Gustare', 'Cantitate', 'Energie', 'Proteine', 'În rucsac'], [
  ['Baton proteic caramel sărat sau căpșuni', '55 g', '209 kcal', '20 g', 'ferit de soare direct și de îngheț'],
  ['Baton proteic cocos și caramel', '55 g', '258 kcal', '20 g', 'cel mai dens dintre batoane'],
  ['Unt de arahide', '15 g (o lingură rasă)', 'aprox. 87 kcal', 'aprox. 3,9 g', 'întins pe pâine de acasă sau mutat într-o cutie mică'],
  ['Prime Whey Go', 'plic de 30 g', 'vezi eticheta', 'aprox. 24,6 g', 'pentru seara, la turele de mai multe zile'],
  ['Cluster Bomb', '30 g în 300–400 ml apă', '91,5 kcal', 'nu e sursă de proteine', 'doar la urcări lungi, susținute'],
])}
<p>Cifrele pentru untul de arahide și pentru plic sunt calcule din valorile la 100 g. Batoanele sunt alimente, nu suplimente; toate aromele sunt în colecția <a href="/collections/batoane-proteice">Batoane proteice</a>.</p>

${productBox(BAR, 'Baton de 55 g cu 20 g de proteine și 209 kcal. Conține polioli: consumul excesiv poate cauza efecte laxative. Alergeni: lapte, soia, grâu, orz.', 'Vezi batonul')}

<h2 id="ce-cere-muntele">Ce cere o zi pe munte</h2>
<p>O zi pe munte cere multă energie, întinsă pe multe ore: într-un studiu pe 13 persoane, la o drumeție de 12 km pe teren montan, consumul a fost de aproximativ 3.470 kcal, iar micul dejun și prânzul au adus în jur de 1.340 kcal (${pubmed('11744658', 'Ainslie și colab., 2002')}).</p>
<p>Corpul acoperă diferența din grăsimi, iar glicemia a rămas stabilă în acel studiu. Asta nu înseamnă că poți merge fără mâncare. Când 16 bărbați au făcut o drumeție de 21 km fie cu 616 kcal, fie cu 3.019 kcal, cei cu mâncare puțină au avut timpi de reacție mai lenți, echilibru mai slab și și-au menținut mai greu temperatura corpului (${pubmed('12571136', 'Ainslie și colab., 2003')}).</p>
<p>Pe munte, echilibrul și atenția țin de siguranță, nu de performanță. Recenzia acelorași autori leagă aportul insuficient de energie de oboseală și de un risc mai mare de accidentare și de hipotermie, mai ales pe vreme rea (${pubmed('16026174', 'Ainslie și colab., 2005')}).</p>
<p>În primul studiu, temperatura corpului a scăzut cu aproximativ 1 °C în timpul unei opriri de 30 de minute pentru prânz (${pubmed('11744658', 'Ainslie și colab., 2002')}). De aici regula practică: pauze scurte și dese, cu ceva de mâncat, și un strat în plus pus înainte să te oprești.</p>

<h2 id="rucsacul">Rucsacul: calorii pe gram cărat</h2>
<p>În rucsac, fiecare gram se cară, deci alegi mâncare cu multă energie la greutate mică și care nu se strică. Untul de arahide are 581 kcal la 100 g, batonul cocos și caramel 470 kcal la 100 g, iar celelalte batoane 383 kcal la 100 g.</p>
<ul>
  <li><strong>Batoanele proteice.</strong> Un <a href="/products/baton-proteic-caramel-sarat">baton caramel sărat</a> sau <a href="/products/baton-proteic-capsuni">căpșuni</a> are 20,96 g de carbohidrați, din care 16,16 g polioli; cel cu <a href="/products/baton-proteic-cocos-si-caramel">cocos și caramel</a> are 27,40 g de carbohidrați, din care 14,75 g zaharuri. Eticheta avertizează că un consum excesiv poate cauza efecte laxative, așa că nu mânca trei la rând pe traseu. Aroma <a href="/products/baton-proteic-ciocolata-fructe-de-padure">ciocolată și fructe de pădure</a> nu este în stoc acum.</li>
  <li><strong>Păstrarea.</strong> Pe etichetă scrie maximum 25 °C, ferit de lumina directă a soarelui și de îngheț. Vara ții batonul în mijlocul rucsacului; iarna, într-un buzunar interior.</li>
  <li><strong>Untul de arahide.</strong> <a href="/products/unt-de-arahide">Untul de arahide</a> are un singur ingredient și 26 g de proteine la 100 g. Borcanul de sticlă de 600 g e greu: întinde-l pe pâine de acasă sau mută câteva linguri într-o cutie mică. Conține arahide, deci întreabă înainte să împarți cu grupul.</li>
  <li><strong>Restul.</strong> Pâine, brânză tare, fructe uscate, nuci și ceva sărat: untul de arahide nu are sare.</li>
</ul>
<p>Proteinele contribuie la menținerea masei musculare (${REG}), dar pe traseu contează mai mult energia totală. Detalii despre fiecare: <a href="/blogs/news/baton-proteic-dupa-antrenament">ce conține un baton proteic</a> și <a href="/blogs/news/unt-de-arahide-beneficii-sportivi">untul de arahide la 100 g</a>.</p>

<h2 id="apa">Apa și băutura cu carbohidrați</h2>
<p>La o drumeție obișnuită ai nevoie de apă și de mâncare sărată, nu de o băutură specială. Recenzia despre mersul pe munte notează că deshidratarea însoțește des această activitate și că drumeții mai în vârstă par mai expuși (${pubmed('16026174', 'Ainslie și colab., 2005')}). Reperul general este să eviți pierderi de peste 2% din greutatea corporală (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<p>O băutură cu carbohidrați are sens la urcările lungi și susținute sau la alergarea montană, când nu poți mânca din mers. O porție de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu și se amestecă cu 300–400 ml de apă. Conține și 2400 mg de creatină și este pentru adulți. Mai multe în <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamente de peste 90 de minute</a>.</p>

<h2 id="mai-multe-zile">Turele de mai multe zile</h2>
<p>La turele de mai multe zile, mesele de seară sunt adesea sărace în proteine, iar un plic e mai ușor de cărat decât o cutie.</p>
<p><a href="/products/prime-whey-go">Prime Whey Go</a> este proteina noastră din zer în plic de 30 g, cu 82 g de proteine la 100 g de pudră; se amestecă cu apă sau lapte. Nu îl iei pe traseu în locul mâncării: îl bei seara sau dimineața, lângă o masă. Azi sunt în stoc cutiile cu 15 plicuri, nu și plicul la bucată. Este supliment alimentar, deci pentru copiii din grup rămâne mâncarea.</p>

<h2 id="ce-nu-are-rost">Altitudinea și ce nu are rost</h2>
<p>La altitudinile drumețiilor obișnuite nu există un supliment „pentru altitudine” care să merite cărat. O recenzie despre nutriție la 1.600–2.400 m, scrisă pentru sportivii care se antrenează acolo, pune accentul pe energie suficientă și pe fier, care se verifică prin analize, cu medicul; pentru antioxidanți recomandă alimentele, nu suplimentele în doze mari (${pubmed('31691928', 'Stellingwerff și colab., 2019')}).</p>
<p>Răul de altitudine este o problemă medicală, nu una de supliment: niciun produs de-al nostru nu este pentru el.</p>
<ul>
  <li><strong>Pre-workout cu cafeină:</strong> nu ai ce face cu el la un efort de multe ore, la intensitate mică.</li>
  <li><strong>Creatina:</strong> mențiunea autorizată privește eforturile scurte, repetate, de mare intensitate; drumeția nu este așa ceva. Dacă o iei oricum zilnic, nu trebuie să o cari pe traseu.</li>
  <li><strong>Vitamine „pentru munte”:</strong> o zi sau două pe munte nu schimbă necesarul.</li>
</ul>

${productBox(PB, 'Aliment cu un singur ingredient: 100% unt de arahide. La 100 g: 581 kcal, 26 g de proteine, 7 g de fibre, 0 g sare. Conține arahide.', 'Vezi untul de arahide')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce iei cu tine pe munte: suplimente și gustări pentru drumeții?</h3>
<p>Apă și gustări dense, ușor de mâncat din mers: batoane proteice, pâine cu unt de arahide, fructe uscate, nuci, ceva sărat. Suplimentele au un rol mic: un plic de proteină pentru seară, la turele de mai multe zile, și o băutură cu carbohidrați doar la urcările lungi și susținute.</p>
<h3>Ce mănânci pe munte la o drumeție de o zi?</h3>
<p>Un mic dejun consistent, apoi câte o gustare la fiecare oră sau două, fără să aștepți foamea. Într-un studiu, drumeții au consumat aproximativ 3.470 kcal la 12 km și au mâncat în jur de 1.340 kcal (${pubmed('11744658', 'Ainslie și colab., 2002')}).</p>
<h3>Sunt bune batoanele proteice la drumeții?</h3>
<p>Da, ca gustare: un baton de 55 g are 20 g de proteine și 209–258 kcal, după aromă. Nu mânca mai multe la rând, pentru că poliolii pot avea efecte laxative, și ferește-le de soare și de îngheț.</p>
<h3>Ai nevoie de electroliți pe munte?</h3>
<p>La o drumeție obișnuită, apa și mâncarea sărată ajung. O băutură cu carbohidrați și săruri minerale are sens la efort lung și susținut, cu transpirație multă. Dacă ai amețeli, confuzie sau frisoane, te oprești și ceri ajutor.</p>`;

const SOURCES = sources([
  src('Ainslie PN și colab. Physiological and metabolic responses to a hill walk. J Appl Physiol (1985). 2002;92(1):179-87.', '11744658', '10.1152/jappl.2002.92.1.179'),
  src('Ainslie PN și colab. Physiological, metabolic, and performance implications of a prolonged hill walk: influence of energy intake. J Appl Physiol (1985). 2003;94(3):1075-83.', '12571136', '10.1152/japplphysiol.00683.2002'),
  src('Ainslie PN și colab. Physiological and metabolic aspects of very prolonged exercise with particular reference to hill walking. Sports Med. 2005;35(7):619-47.', '16026174', '10.2165/00007256-200535070-00006'),
  src('Stellingwerff T și colab. Nutrition and Altitude: Strategies to Enhance Adaptation, Improve Performance and Maintain Health: A Narrative Review. Sports Med. 2019;49(Suppl 2):169-184.', '31691928', '10.1007/s40279-019-01159-w'),
  src('Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'baton-proteic-dupa-antrenament', title: 'Baton proteic după antrenament: ce conține și când îl mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-6-9-baton-proteic-caramel-sarat-seasonal-1779953480336.png?v=1795908214', summary: 'Ce are un baton de 55 g și ce verifici pe etichetă: zaharuri, polioli, alergeni.' },
  { handle: 'unt-de-arahide-beneficii-sportivi', title: 'Unt de arahide: beneficii, proteine și valori la 100 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-3-6-9-unt-de-arahide-supplements-for-1780040479477.png?v=1792130831', summary: 'Valorile de pe borcan și de ce merită cântărită porția.' },
]);

const META = {
  handle: 'suplimente-pentru-drumetii-si-munte',
  title: 'Suplimente pentru drumeții și munte: ce iei în rucsac',
  seoTitle: 'Ce iei pe munte: gustări și suplimente pentru drumeții',
  seoDesc: 'Ce iei pe munte la o drumeție: gustări dense pentru rucsac, câtă energie consumi, ce bei și de ce suplimentele au un rol mic. Cu valori de pe etichete.',
  summary: 'Pe munte iei în primul rând mâncare și apă: gustări dense, ușor de cărat, cum sunt batoanele proteice, pâinea cu unt de arahide și fructele uscate. Studiile pe drumeți arată că se mănâncă mult mai puțin decât se consumă, iar mâncarea puțină a mers cu echilibru și reacții mai slabe. Suplimentele propriu-zise au un rol mic.',
  keyword: 'suplimente pentru drumeții',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-drumetii-munte'],
  imageAlt: '',
  intrebariRadar: ['Ce iei cu tine pe munte: suplimente și gustări pentru drumeții?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['crampe', 'energie rapid', 'sursă de energie', 'cel mai bun', 'febr', 'delicious bar', 'aclimatiz', 'arde', 'soluțiile carbohidra'], ['energie rapid', 'cramp', 'altitudine']);
