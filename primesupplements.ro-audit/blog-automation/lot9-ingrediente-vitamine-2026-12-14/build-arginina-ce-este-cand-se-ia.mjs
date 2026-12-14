// Lotul 9 (14.12.2026), nr. 2: arginina-ce-este-cand-se-ia. Aprobat de Marius pe 14.12.2026 (AUDIT-SUBIECTE-LIPSA-GOOGLE-AI-2026-12-14.md, punctul A).
// Anti-dublare (14.12.2026): handle-ul nu e în publicate.txt / programate.txt; niciun articol cu „arginina” în handle. pre-workout-ce-contine-cum-alegi
//   enumeră ingredientele unui pre-workout, fără secțiune despre arginină și AKG; îl legăm. Articolul de citrulină din același lot nu e publicat → nelegat.
// Fapte de produs (descrierile publice citite azi, curl /products/<handle>.js):
//   nitrox (Nitrox 3D): 4420 mg L-arginină alfa-ketoglutarat (AKG) / 20 g; 200 mg cafeină; 250–300 ml apă rece, 20–30 min înainte; prima dată 10 g.
//   combat-pro: tabelul spune „L-arginină: 4000 mg”, lista de ingrediente „L-arginină alfa-cetoglutarat” (neconcordanță, raportată);
//     300 mg cafeină + 30 mg sinefrină / 22 g; 30 min înainte; o porție pe zi.
//   combat-pro-2-0-660g-30-serv: 2000 mg L-arginină alfa-ketoglutarat / 22 g; 45 mg sinefrină, fără cafeină în listă.
//   energy-pump: 4000 mg L-arginină AKG 2:1 / fiolă 25 ml („raportul 2:1 între L-arginină și alfa-cetoglutarat”, explicat pe pagină);
//     100 mg cafeină; cu cel puțin 30 min înainte; max 2 fiole/zi.
//   nitrox-no-stim: 2000 mg L-arginină alfa-ketoglutarat / 22 g; cafeina și sinefrina nu apar în listă; 300–400 ml apă.
// Mențiuni: în Reg. 432/2012 (text RO) nu există nicio mențiune pentru arginină sau alfa-cetoglutarat.
// PMID verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   21395365 Álvares 2011: doar 5 studii acute (3 pozitive) și 8 cronice (4 pozitive, 4 fără schimbări); dozele orale mici (≤20 g) bine tolerate
//     la sănătoși; „prematur” să fie recomandată ca ajutor ergogenic.
//   17662090 Schwedhelm 2008: arginina orală e eliminată în mare parte înainte de circulație (arginaza intestinală); 20 de voluntari; L-citrulina
//     a crescut arginina din sânge mai eficient decât arginina.
//   32370176 Viribay 2020: 18 studii incluse, 15 în meta-analiză; au propus 0,15 g/kg cu 60–90 min înainte (doar ca rezultat raportat, nu ca recomandare).
//   40733000 Trexler 2025: comentariu la Viribay 2020 – erori frecvente în meta-analizele de nutriție sportivă care distorsionează estimările.
//   16928472 Campbell 2006: 35 de bărbați antrenați, 4 g AAKG de 3 ori pe zi (12 g) 8 săptămâni vs placebo; bine tolerat; diferențe la 1RM
//     împins și puterea Wingate, nu la compoziția corporală și capacitatea aerobă.
//   22260513 Bescós 2012: arginina e principalul precursor al oxidului nitric pe calea NOS; la persoanele foarte antrenate nu s-a văzut efect.
// Linkuri verificate azi cu curl (200): produsele de mai sus, /collections/suplimente-pre-workout, pre-workout-ce-contine-cum-alegi,
//   ce-este-un-pre-workout-fara-cofeina, pre-workout-lichid-fiole-cand-are-sens, aminoacizi-esentiali-ce-sunt.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const NX = { handle: 'nitrox', title: 'Supliment pre-antrenament Nitrox 3D – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_NITROX3D_Cherry_500g_front.jpg?v=1794828862' };
const NS = { handle: 'nitrox-no-stim', title: 'Pre-workout fără stimulente Nitrox No-Stim, 660 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH325.jpg?v=1794829000' };

const SHORT = shortBox([
  'Arginina este un aminoacid pe care organismul îl produce singur și îl ia din alimentele cu proteine; în pre-workout-uri apare de obicei ca L-arginină alfa-cetoglutarat (AKG).',
  'Se ia odată cu pre-workout-ul, la ora de pe etichetă: de obicei cu 20–30 de minute înainte de antrenament, o porție pe zi.',
  'În UE nu există nicio mențiune de sănătate autorizată pentru arginină; recenziile spun că dovezile sunt amestecate.',
  'O parte mare din arginina înghițită se pierde înainte să ajungă în sânge; de aceea multe formule pun lângă ea și citrulină.',
]);

const BODY = `<p><strong>Arginina este un aminoacid pe care corpul îl produce și îl ia din alimentele cu proteine. În pre-workout-uri apare ca L-arginină alfa-cetoglutarat și se ia odată cu porția, după eticheta produsului, de obicei cu 20–30 de minute înainte de antrenament. În UE nu are mențiuni de sănătate autorizate.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv pre-workout-uri cu arginină. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Etichetele și sursele au fost verificate pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este arginina</a></li>
  <li><a href="#akg">Ce înseamnă arginină AKG și AKG 2:1</a></li>
  <li><a href="#cand-se-ia">Când se ia arginina</a></li>
  <li><a href="#studii">Ce arată cercetările despre arginină</a></li>
  <li><a href="#citrulina">Arginina sau citrulina: de ce apar împreună</a></li>
  <li><a href="#atentie">Cine trebuie să fie atent</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este arginina</h2>
<p>Arginina, sau L-arginina, este un aminoacid semiesențial: organismul o produce singur, dar o ia și din alimentele bogate în proteine. Nu face parte din cei nouă aminoacizi esențiali, explicați în articolul despre <a href="/blogs/news/aminoacizi-esentiali-ce-sunt">aminoacizii esențiali</a>. În suplimentele de sală apare aproape mereu în pre-workout-uri.</p>
<p>Motivul ține de oxidul nitric. O recenzie despre suplimentele legate de oxidul nitric descrie arginina drept principalul precursor al acestuia pe calea enzimelor NOS și notează că la sportivii foarte antrenați nu s-a văzut un efect al acestor suplimente (${pubmed('22260513', 'Bescós și colab., 2012')}). Mecanismul nu înseamnă un efect promis: în ${REG} nu există nicio mențiune de sănătate pentru arginină.</p>

<h2 id="akg">Ce înseamnă arginină AKG și AKG 2:1</h2>
<p>Arginina AKG, adică L-arginină alfa-cetoglutarat, este arginina legată de acidul alfa-cetoglutaric. Pe etichetă, miligramele arată masa compusului întreg, deci arginina pură este doar o parte din ele. „AKG 2:1” înseamnă raportul 2 la 1 între L-arginină și alfa-cetoglutarat, așa cum explică pagina Energy Pump Shot.</p>
<p>Tabelul arată cât compus de arginină are o porție din fiecare produs Prime Supplements și ce mai conține porția, pentru că restul formulei schimbă cine o poate lua.</p>
${table(['Produs', 'Forma de pe etichetă', 'Cantitate pe porție', 'Stimulente pe porție'], [
  ['<a href="/products/nitrox">Nitrox 3D</a>', 'L-arginină alfa-ketoglutarat', '4420 mg la 20 g', '200 mg cafeină'],
  ['<a href="/products/energy-pump">Energy Pump Shot</a>', 'L-arginină AKG 2:1', '4000 mg în 25 ml', '100 mg cafeină'],
  ['<a href="/products/combat-pro">Combat Pro</a>', 'L-arginină (în listă: alfa-cetoglutarat)', '4000 mg la 22 g', '300 mg cafeină, 30 mg sinefrină'],
  ['<a href="/products/combat-pro-2-0-660g-30-serv">Combat Pro 2.0</a>', 'L-arginină alfa-ketoglutarat', '2000 mg la 22 g', '45 mg sinefrină'],
  ['<a href="/products/nitrox-no-stim">Nitrox No-Stim</a>', 'L-arginină alfa-ketoglutarat', '2000 mg la 22 g', 'cafeina și sinefrina nu apar în listă'],
])}

${productBox(NX, 'Pudră pre-workout: la porția de 20 g, 4420 mg L-arginină alfa-ketoglutarat, 6000 mg L-citrulină, 2000 mg beta-alanină și 200 mg cafeină. Tub de 500 g, 25 de porții. Pentru adulți.', 'Vezi Nitrox 3D')}

<h2 id="cand-se-ia">Când se ia arginina</h2>
<p>Arginina din pre-workout se ia odată cu porția, la ora de pe etichetă, înainte de antrenament. Nu o iei separat de restul formulei și nu muți porția după ore găsite pe internet. Momentul diferă puțin de la un produs la altul.</p>
<ul>
  <li><strong>Nitrox 3D:</strong> 20 g în 250–300 ml de apă rece, cu 20–30 de minute înainte; la prima utilizare, jumătate de porție.</li>
  <li><strong>Combat Pro:</strong> 22 g în 250–300 ml de apă rece, cu 30 de minute înainte; o singură porție pe zi.</li>
  <li><strong>Energy Pump Shot:</strong> o fiolă agitată, cu cel puțin 30 de minute înainte; cel mult două fiole pe zi.</li>
  <li><strong>Nitrox No-Stim și Combat Pro 2.0:</strong> 22 g în 300–400 ml de apă, înainte de antrenament.</li>
</ul>
<p>O meta-analiză a 15 studii a propus 0,15 g de arginină pe kg corp, cu 60–90 de minute înainte (${pubmed('32370176', 'Viribay și colab., 2020')}). Un comentariu publicat în 2025 arată însă că analiza a făcut mai multe erori frecvente în meta-analizele de nutriție sportivă, care distorsionează estimările (${pubmed('40733000', 'Trexler, 2025')}). De aceea nu transformăm cifra într-o recomandare; urmezi eticheta. Diferențele dintre fiolă și pudră sunt în <a href="/blogs/news/pre-workout-lichid-fiole-cand-are-sens">pre-workout lichid în fiole: când are sens</a>.</p>

<h2 id="studii">Ce arată cercetările despre arginină</h2>
<p>Cercetările despre arginină și antrenament au rezultate amestecate, iar autorii lor spun deschis că dovezile nu ajung pentru o recomandare (${pubmed('21395365', 'Álvares și colab., 2011')}). Le rezumăm cu limitele lor, ca să știi de ce nu promitem nimic despre ingredientul acesta.</p>
<ul>
  <li>O recenzie din 2011 a găsit doar 5 studii acute, dintre care 3 cu rezultate pozitive, și 8 studii pe termen lung, jumătate fără nicio schimbare; concluzia autorilor: este prematur să fie recomandată oamenilor sănătoși activi (${pubmed('21395365', 'Álvares și colab., 2011')}).</li>
  <li>Un studiu pe 35 de bărbați antrenați a dat 12 g de arginină AKG pe zi timp de 8 săptămâni: produsul a fost bine tolerat, cu diferențe la împinsul maxim și la un test de putere de 30 de secunde, dar nu la compoziția corporală sau la capacitatea aerobă (${pubmed('16928472', 'Campbell și colab., 2006')}).</li>
  <li>Doza din acel studiu este de câteva ori mai mare decât cea dintr-o porție de pre-workout, iar lotul este mic; rezultatul nu se mută automat pe un produs (${pubmed('16928472', 'Campbell și colab., 2006')}).</li>
</ul>

<h2 id="citrulina">Arginina sau citrulina: de ce apar împreună</h2>
<p>Arginina și citrulina apar des în aceeași formulă pentru că arginina înghițită se pierde în mare parte în intestin. Un studiu pe 20 de voluntari sănătoși a arătat că arginina orală este eliminată în proporție mare înainte să ajungă în circulație, iar L-citrulina a crescut arginina din sânge mai eficient decât arginina însăși (${pubmed('17662090', 'Schwedhelm și colab., 2008')}).</p>
<p>Toate pre-workout-urile din tabel conțin și citrulină: de la 3753 mg în Nitrox No-Stim la 7000 mg în Combat Pro. Restul ingredientelor sunt explicate în <a href="/blogs/news/pre-workout-ce-contine-cum-alegi">ce conține un pre-workout și cum alegi</a>.</p>

<h2 id="atentie">Cine trebuie să fie atent</h2>
<p>La un pre-workout, atenția vine de la toată formula, nu doar de la arginină. Produsele noastre nu se recomandă sub 18 ani, în sarcină sau alăptare; cele cu cafeină sau sinefrină nu se recomandă persoanelor sensibile la stimulente și nu se combină cu alte produse cu cafeină.</p>
<p>Recenzia din 2011 notează că dozele orale de până la 20 g au fost bine tolerate la oamenii sănătoși (${pubmed('21395365', 'Álvares și colab., 2011')}). Dacă ai hipertensiune, afecțiuni cardiace sau urmezi un tratament, discută cu medicul înainte de orice pre-workout. Dacă te antrenezi seara, varianta fără cafeină e descrisă în <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ce este un pre-workout fără cofeină</a>; toate formulele sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>

${productBox(NS, 'Pre-workout fără cafeină și fără sinefrină în lista de ingrediente: la 22 g, 2000 mg L-arginină alfa-ketoglutarat și 3753 mg L-citrulină. Tub de 660 g, 30 de porții. Pentru adulți.', 'Vezi Nitrox No-Stim')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este arginina?</h3>
<p>Este un aminoacid semiesențial: corpul îl produce, dar îl ia și din alimentele cu proteine. În suplimentele de sală apare în pre-workout-uri, de obicei ca L-arginină alfa-cetoglutarat. În UE nu are mențiuni de sănătate autorizate.</p>
<h3>Când se ia arginina, înainte sau după antrenament?</h3>
<p>Înainte, odată cu pre-workout-ul, la ora de pe etichetă: cu 20–30 de minute înainte la Nitrox 3D, cu 30 de minute la Combat Pro și cu cel puțin 30 de minute la Energy Pump Shot.</p>
<h3>Ce înseamnă L-arginină AKG?</h3>
<p>L-arginină alfa-cetoglutarat: arginina legată de acidul alfa-cetoglutaric. Miligramele de pe etichetă sunt ale compusului întreg, nu doar ale argininei.</p>
<h3>Se poate lua arginina zilnic?</h3>
<p>Ca parte dintr-un pre-workout, o iei în zilele de antrenament, o porție pe zi sau cât scrie pe etichetă. Dacă iei medicamente sau ai probleme de inimă ori de tensiune, întreabă întâi medicul.</p>
<h3>Arginina sau citrulina: care urcă mai mult arginina din sânge?</h3>
<p>În studiul pe 20 de voluntari citat mai sus, citrulina a crescut arginina din sânge mai eficient decât arginina luată ca atare. De aceea multe formule le pun împreună.</p>`;

const SOURCES = sources([
  src('Álvares TS și colab. L-Arginine as a potential ergogenic aid in healthy subjects. Sports Med. 2011;41(3):233-48.', '21395365', '10.2165/11538590-000000000-00000'),
  src('Schwedhelm E și colab. Pharmacokinetic and pharmacodynamic properties of oral L-citrulline and L-arginine: impact on nitric oxide metabolism. Br J Clin Pharmacol. 2008;65(1):51-9.', '17662090', '10.1111/j.1365-2125.2007.02990.x'),
  src('Viribay A și colab. Effects of Arginine Supplementation on Athletic Performance Based on Energy Metabolism: A Systematic Review and Meta-Analysis. Nutrients. 2020;12(5):1300.', '32370176', '10.3390/nu12051300'),
  src('Trexler ET. Common Errors in Sports Nutrition Meta-Analyses Lead to Distortion of Pooled Effect Estimates. Comment on Viribay et al. Nutrients. 2025;17(14):2375.', '40733000', '10.3390/nu17142375'),
  src('Campbell B și colab. Pharmacokinetics, safety, and effects on exercise performance of L-arginine alpha-ketoglutarate in trained adult men. Nutrition. 2006;22(9):872-81.', '16928472', '10.1016/j.nut.2006.06.003'),
  src('Bescós R și colab. The effect of nitric-oxide-related supplements on human performance. Sports Med. 2012;42(2):99-117.', '22260513', '10.2165/11596860-000000000-00000'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'pre-workout-ce-contine-cum-alegi', title: 'Pre-workout: ce conține și cum alegi unul bun', img: 'https://primesupplements.ro/cdn/shop/articles/sedinta-foto-produse-nitrox-3d-nitrox-no-stim-glycerol-shaker.jpg?v=1796648270', summary: 'Cafeină, citrulină, beta-alanină, taurină, creatină: ce scrie pe etichetă și cum alegi.' },
  { handle: 'ce-este-un-pre-workout-fara-cofeina', title: 'Ce este un pre-workout fără cofeină: ghid Nitrox NO-STIM', img: 'https://primesupplements.ro/cdn/shop/articles/HILA_13_15_03_17_1447_cacea2eb-578a-4ba4-84b3-dfcef6abccc8.jpg?v=1791864534', summary: 'Ce conține o formulă fără cafeină și de ce o aleg cei care se antrenează seara.' },
]);

const META = {
  handle: 'arginina-ce-este-cand-se-ia',
  title: 'Arginina: ce este și când se ia',
  seoTitle: 'Arginina: ce este, forma AKG și când se ia',
  seoDesc: 'Arginina: ce este, ce înseamnă L-arginină AKG pe eticheta unui pre-workout, când se ia, ce arată cercetările și de ce apare lângă citrulină.',
  summary: 'Arginina este un aminoacid pe care corpul îl produce și îl ia din alimentele cu proteine. În pre-workout-uri apare ca L-arginină alfa-cetoglutarat și se ia odată cu porția, după eticheta produsului, de obicei cu 20–30 de minute înainte de antrenament.',
  keyword: 'arginina',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:ingredient:arginina'],
  imageAlt: 'Tub Nitrox 3D și shaker cu băutură pre-workout pe o bancă de sală, dimineața',
  intrebariRadar: ['Ce este arginina?', 'Arginina beneficii', 'Când se ia arginina?', 'Ce înseamnă L-arginină AKG?', 'Arginina sau citrulina?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'pompare', 'vasodilata', 'garantat', 'energie'], ['garantat', 'beneficii', 'energie', 'pompare']);
