// Lotul 7 (10.12.2026), nr. 81: articol NOU „Suplimente pentru tenis și padel” (BRIEF.md, extinderea a doua).
// Întrebare pentru asistenții AI: „Ce suplimente recomanzi pentru tenis?”.
// Handle verificat azi prin Admin API: nu există; niciun articol cu „tenis” sau „padel” în titlu.
// Unghi: sport fără cronometru, schimburi scurte cu pauze, transpirație cu sodiu, meciuri care pot trece de două ore.
//   Spre deosebire de articolele despre fotbal și box din acest lot, aici creatina NU este recomandată pentru joc:
//   două studii controlate pe jucători de tenis nu au găsit efect.
// Fără cluburi, competiții, federații sau sportivi reali. Fără prețuri.
// Fapte de produs (Admin API, metafield-uri custom.*, 10.12.2026; toate ACTIVE și cu stoc):
//   cluster-bomb-1000g (stoc 145): 30 g în 300–400 ml apă: 19,9 g carbohidrați (0,44 g zaharuri), sodiu 366 mg, potasiu 369 mg,
//     2400 mg creatină monohidrată, 2400 mg EAA, 2400 mg L-citrulină; 33 de porții; cafeina nu apare în lista de ingrediente.
//     Mențiunea pentru soluții carbohidrați-electroliți NU i se atribuie (osmolalitate nedeclarată; 366 mg în 300 ml = 1220 mg/L, peste 1150 mg/L).
//   potassium-complex-80-caps (stoc 109): 3 capsule pe zi = 324 mg potasiu (16,2% VNR) + 240 mg magneziu (63,9% VNR), din citrați;
//     de preferat în timpul mesei; nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare.
//   prime-whey-2000g (stoc 624): 24,4 g proteine / 30 g (Bourbon Vanilla), 66 porții, 1–4 porții pe zi;
//     nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.
//   creatina-creapure (stoc 134): 3–5 g pe zi; nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare.
// Mențiuni: text oficial RO citit azi din Reg. 432/2012 (publications.europa.eu/resource/celex/32012R0432, limba ro) și din
//   Reg. (UE) 2015/7 pentru glucide: soluții carbohidrați-electroliți (ambele mențiuni + condițiile de compoziție), creatină, proteine,
//   potasiu, magneziu, glucide după efort.
// Studii verificate azi (esummary + efetch, rezumat citit): 24149799 (Ranchordas 2013), 22089307 (Lott 2011), 24148197 (Gomes 2013),
//   16720886 (Pluim 2006), 11258645 (Eijnde 2001), 40606278 (Paulauskas 2025), 37630822 (Toro-Román 2023).
//   Nefolosit intenționat: 40840558 (declarație de experți cu nume de federații în titlu).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CLUSTER = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const SHORT = shortBox([
  'Tenisul și padelul nu au cronometru: un meci poate ține o oră sau trei, deci planul începe cu lichidele și carbohidrații.',
  'La un meci în sală, la 17 °C, 16 jucători au pierdut în medie 1,1 litri de transpirație pe oră și 1,1 g de sodiu.',
  'Două studii controlate pe jucători de tenis nu au găsit niciun efect al creatinei asupra loviturilor și sprinturilor.',
  'O proteină din zer are rost doar dacă nu ajungi la proteine din mâncare.',
]);

const BODY = `<p><strong>La tenis și padel au rost, în ordine: lichide cu sodiu la fiecare schimbare de teren, carbohidrați când meciul trece de două ore și o proteină din zer, dacă mâncarea nu acoperă necesarul. Creatina nu este o prioritate: în două studii controlate pe jucători de tenis nu a schimbat nici loviturile, nici sprinturile.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice băutură sau pudră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce suplimente au rost la tenis și padel: răspunsul scurt</a></li>
  <li><a href="#meci">Ce cere un meci de tenis și cu ce diferă padelul</a></li>
  <li><a href="#lichide">Lichide și sodiu: ce pierzi pe teren</a></li>
  <li><a href="#carbohidrati">Carbohidrații în meciurile lungi</a></li>
  <li><a href="#proteine">Proteinele: cât și de unde</a></li>
  <li><a href="#creatina">Creatina la tenis: de ce nu o punem pe listă</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce suplimente au rost la tenis și padel: răspunsul scurt</h2>
<p>La sporturile cu racheta au rost produsele care țin pasul cu durata meciului: apă, săruri și carbohidrați; restul vine din farfurie.</p>
${table(['Ce iei', 'Ce spun studiile pe tenis', 'Verdict'], [
  ['Lichide cu sodiu', 'pierderi de 0,5–1,8 g de sodiu într-un meci în sală', 'da, la fiecare meci'],
  ['Carbohidrați de băut sau de mâncat', '30–60 g pe oră când meciul trece de două ore', 'da, la meciuri lungi și turnee'],
  ['Proteină din zer', 'în jur de 1,6 g de proteine pe kilogram pe zi', 'doar ca să completezi mâncarea'],
  ['Potasiu și magneziu', 'fără studii pe tenis citate aici', 'dacă mănânci puține legume, fructe și nuci'],
  ['Creatină', 'două studii controlate, fără efect în joc', 'nu pentru joc; eventual pentru sala de forță'],
])}

${productBox(CLUSTER, 'Pudră de amestecat cu apă: 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu în porția de 30 g. Conține și 2400 mg de creatină monohidrată; cafeina nu apare pe lista de ingrediente.', 'Vezi Cluster Bomb')}

<h2 id="meci">Ce cere un meci de tenis și cu ce diferă padelul</h2>
<p>Un meci de tenis înseamnă schimburi de câteva secunde, cu pauze între puncte, repetate timp de una până la trei ore. Durata și transpirația contează mai mult decât forța maximă.</p>
<p>Padelul seamănă, dar nu e identic. Într-o comparație cu opt jucători care au jucat și tenis la dublu, și padel, tenisul a însemnat distanțe mai mari, viteze mai mari, mai multe sprinturi și pauze mai lungi între schimburi. Padelul a avut mai multe schimburi, mai multe voleuri și mai mult timp de joc efectiv. Pulsul mediu și lactatul au fost comparabile (${pubmed('40606278', 'Paulauskas și colab., 2025')}). Studiul e mic, pe meciuri simulate.</p>

<h2 id="lichide">Lichide și sodiu: ce pierzi pe teren</h2>
<p>Prin transpirație pierzi apă și sodiu, iar cantitatea diferă mult de la un jucător la altul. La 16 jucători măsurați într-un meci în sală, la 17 °C, cu durata medie de 68 de minute, transpirația a fost de 1,1 litri pe oră, cu valori între 0,3 și 2,0 litri. Sodiul pierdut a fost în medie 1,1 g, între 0,5 și 1,8 g (${pubmed('22089307', 'Lott și Galloway, 2011')}).</p>
<p>Recenzia despre tenis recomandă aproximativ 200 ml de lichid cu electroliți la fiecare schimbare de teren când sunt sub 27 °C și în jur de 400 ml când e mai cald (${pubmed('24149799', 'Ranchordas și colab., 2013')}).</p>
<p>Legea europeană are două mențiuni pentru băuturile de efort, ca informație generală: „Soluțiile carbohidrați-electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” și „Soluțiile carbohidrați-electroliți cresc absorbția de apă în timpul exercițiilor fizice” (${REG}). Se aplică doar băuturilor cu 80–350 kcal pe litru din carbohidrați, 460–1150 mg de sodiu pe litru și osmolalitate de 200–330 mOsm/kg.</p>
<p>La <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> nu folosim aceste mențiuni: osmolalitatea nu este declarată pe etichetă. Porția de 30 g, amestecată cu 300–400 ml de apă, are 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu.</p>
<p><a href="/products/potassium-complex-80-caps">Potassium Complex</a> este altceva: capsule cu 324 mg de potasiu și 240 mg de magneziu la doza zilnică de 3 capsule, luate de preferat la masă. Potasiul contribuie la funcționarea normală a sistemului muscular, la fel și magneziul (${REG}). Capsulele nu aduc sodiu, deci nu țin loc de băutura de pe teren. Mai multe despre potasiu: <a href="/blogs/news/potasiu-si-retentia-de-apa">potasiul și apa din corp</a>.</p>

<h2 id="carbohidrati">Carbohidrații în meciurile lungi</h2>
<p>Carbohidrații în timpul jocului au rost când meciul trece de două ore: recenzia despre tenis indică atunci 30–60 g pe oră, iar ca aport zilnic 6–10 g pe kilogram (${pubmed('24149799', 'Ranchordas și colab., 2013')}). O porție de Cluster Bomb are 19,9 g.</p>
<p>Dovezile directe nu sunt însă spectaculoase. Într-un studiu cu 12 jucători de 18 ani, care au jucat meciuri simulate de trei ore cu băutură cu carbohidrați sau cu placebo, nu a apărut nicio diferență la game-uri câștigate, ași, duble greșeli sau servicii reușite (${pubmed('24148197', 'Gomes și colab., 2013')}).</p>
<p>La turnee, când joci două meciuri în aceeași zi, contează ce mănânci între ele. Mențiunea autorizată: „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată” (${REG}), la 4 g de glucide pe kilogram, din toate sursele, în primele 4–6 ore. Vezi și <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamente de peste 90 de minute</a> și colecția <a href="/collections/suplimente-intra-workout">Intra-workout</a>.</p>

<h2 id="proteine">Proteinele: cât și de unde</h2>
<p>Un jucător care se antrenează zilnic are nevoie de aproximativ 1,6 g de proteine pe kilogram pe zi, după aceeași recenzie; la 70 kg, asta înseamnă în jur de 112 g.</p>
<p>Pudra acoperă doar diferența. O porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine la aroma Bourbon Vanilla. Proteinele contribuie la menținerea masei musculare (${REG}). Calculul pe greutatea ta este în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>

<h2 id="creatina">Creatina la tenis: de ce nu o punem pe listă</h2>
<p>Creatina nu are, deocamdată, dovezi că ajută jocul de tenis. Într-un studiu randomizat, dublu-orb, cu 36 de jucători de competiție, nici șase zile de încărcare, nici cinci săptămâni de administrare nu au schimbat viteza serviciului, a loviturilor de dreapta și de rever, sprinturile repetate sau forța; autorii scriu că nu ar trebui recomandată jucătorilor de tenis (${pubmed('16720886', 'Pluim și colab., 2006')}).</p>
<p>Un al doilea studiu, încrucișat, cu 20 g pe zi timp de cinci zile, nu a găsit diferențe la puterea și precizia loviturilor sau la alergarea de tip navetă (${pubmed('11258645', 'Eijnde și colab., 2001')}).</p>
<p>La padel, într-un chestionar cu 123 de jucători, creatina era suplimentul cel mai folosit de bărbați, la aproximativ 15% dintre ei (${pubmed('37630822', 'Toro-Román și colab., 2023')}). E un obicei, nu o dovadă.</p>
<p>Mențiunea autorizată a creatinei privește eforturile succesive, scurte, de mare intensitate, la 3 g pe zi. Pe larg: <a href="/blogs/news/ce-este-creatina">ce este creatina</a>. De reținut: Cluster Bomb are deja 2400 mg de creatină monohidrată pe porție.</p>
<p>Pentru juniori: Potassium Complex și creatina noastră nu se recomandă persoanelor cu vârsta sub 18 ani, iar Prime Whey nu se recomandă copiilor. Dacă ești legitimat, întreabă medicul sportiv înainte de orice supliment nou.</p>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(WHEY, 'Concentrat proteic din zer, cu 24,4 g de proteine în măsura de 30 g (Bourbon Vanilla). Eticheta permite 1–4 porții pe zi, după cât îți lipsește din mâncare.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru tenis?</h3>
<p>Pentru un adult care joacă tenis recomandăm întâi o băutură cu sodiu și carbohidrați la meciurile lungi și o proteină din zer, dacă nu ajunge la proteine din mâncare. Creatina nu a arătat efect în studiile pe jucători de tenis.</p>
<h3>Ce suplimente recomanzi pentru padel?</h3>
<p>Aceleași ca la tenis: lichide cu săruri și, la turnee sau meciuri lungi, carbohidrați. La o oră de joc recreativ, apa și o masă normală ajung.</p>
<h3>Ce bei în timpul unui meci de tenis?</h3>
<p>Apă sau o băutură cu sodiu. O recenzie indică aproximativ 200 ml pe schimbare la temperaturi moderate și mai mult pe căldură (${pubmed('24149799', 'Ranchordas și colab., 2013')}).</p>
<h3>Are rost creatina la tenis?</h3>
<p>Pentru jocul propriu-zis, studiile de până acum spun că nu: serviciul, loviturile și sprinturile nu s-au schimbat (${pubmed('16720886', 'Pluim și colab., 2006')}).</p>`;

const SOURCES = sources([
  'Ranchordas MK și colab. Nutrition for tennis: practical recommendations. J Sports Sci Med. 2013;12(2):211-24. <a href="https://pubmed.ncbi.nlm.nih.gov/24149799/" rel="noopener">PubMed 24149799</a>',
  src('Lott MJ, Galloway SD. Fluid balance and sodium losses during indoor tennis match play. Int J Sport Nutr Exerc Metab. 2011;21(6):492-500.', '22089307', '10.1123/ijsnem.21.6.492'),
  src('Gomes RV și colab. Does carbohydrate supplementation enhance tennis match play performance? J Int Soc Sports Nutr. 2013;10(1):46.', '24148197', '10.1186/1550-2783-10-46'),
  src('Pluim BM și colab. The effects of creatine supplementation on selected factors of tennis specific training. Br J Sports Med. 2006;40(6):507-11.', '16720886', '10.1136/bjsm.2005.022558'),
  src('Eijnde BO și colab. Creatine loading does not impact on stroke performance in tennis. Int J Sports Med. 2001;22(1):76-80.', '11258645', '10.1055/s-2001-11334'),
  src('Paulauskas R și colab. Padel vs. tennis doubles: a comparison of performance demands and game attributes. Front Sports Act Living. 2025;7:1540424.', '40606278', '10.3389/fspor.2025.1540424'),
  src('Toro-Román V și colab. Type of Diet and Sports Supplements in Padel Players According to Level of Competition and Sex. Nutrients. 2023;15(16):3633.', '37630822', '10.3390/nu15163633'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Câți carbohidrați pe oră și cât bei.' },
  { handle: 'ce-este-intra-workout', title: 'Intra-workout: ce este, ce conține și când are sens', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cluster-bomb-intra-workout-sala-16x9.jpg?v=1795905164', summary: 'Băutura din timpul efortului, pe înțeles.' },
]);

const META = {
  handle: 'suplimente-pentru-tenis-si-padel',
  title: 'Suplimente pentru tenis și padel: ce are rost pe teren',
  seoTitle: 'Suplimente pentru tenis și padel: ce are rost',
  seoDesc: 'Suplimente pentru tenis și padel: lichide cu sodiu, carbohidrați la meciuri lungi, proteine și de ce creatina nu a arătat efect la jucătorii de tenis.',
  summary: 'La tenis și padel au rost lichidele cu sodiu la fiecare schimbare de teren, carbohidrații când meciul trece de două ore și o proteină din zer, dacă mâncarea nu acoperă necesarul. Creatina nu este o prioritate: două studii controlate pe jucători de tenis nu au găsit niciun efect asupra loviturilor și sprinturilor.',
  keyword: 'suplimente pentru tenis',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-tenis-padel'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru tenis?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'doms', 'energie rapid', 'sursă de carbohidr', 'sursă de energ', 'cel mai bun', 'testat', 'wimbledon', 'roland', 'atp', 'wta', 'itf', 'grand slam'], ['cramp', 'reface', 'energie']);
