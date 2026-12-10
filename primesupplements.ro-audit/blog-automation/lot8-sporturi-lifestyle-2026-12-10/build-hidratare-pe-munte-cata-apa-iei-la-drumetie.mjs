// Lotul 8 (10.12.2026), nr. 8: articol NOU „Hidratare pe munte: câtă apă iei la o drumeție” (BRIEF.md lot 8; reguli loturile 5 și 7).
// Căutări Google RO: hiking · drumeție ce iei. Unghi: câtă apă, electroliți la căldură, iarna.
//   NU repetă lista de gustări din `suplimente-pentru-drumetii-si-munte` (lotul 7, nr. 86): trimite acolo cu link.
// Dublură verificată (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „hidratare pe munte” / „drumeție” în titlu
//   în afară de lotul 7 (`electroliti-si-hidratare-la-sala` e nepublicat și nu e din loturile 5–7 → nu se leagă).
// Siguranța înaintea suplimentelor: Salvamont 0SALVAMONT (0725 826 668) și 112; răul de altitudine doar „cobori și ceri ajutor”.
// Fără trasee, vârfuri, cabane sau mărci de echipament. Cifrele de litri pe oră sunt calcule de exemplu, nu recomandări din memorie.
// Fapte de produs (Admin API în citire, 10.12.2026; ACTIVE, cu stoc):
//   potassium-complex-80-caps (109): 3 capsule = 324 mg potasiu + 240 mg magneziu; la masă; nu sub 18 ani, sarcină, alăptare. Fără sodiu.
//   cluster-bomb-1000g (145): 30 g în 300–400 ml apă: 19,9 g carbohidrați, 91,5 kcal, sodiu 366 mg, potasiu 369 mg; 2400 mg creatină;
//     pentru adulți. Mențiunea soluțiilor carbohidrați-electroliți NU i se atribuie (osmolalitate nedeclarată).
// Mențiuni (Reg. 432/2012): potasiul și magneziul contribuie la funcționarea normală a sistemului muscular.
// Studii (bibliotecă SURSE-PUBMED.md, rezumate citite): 17277604 (Sawka 2007), 16026174 (Ainslie 2005), 24762424 (Mears 2014),
//   28316971 (Hew-Butler 2017), 28332116 (Baker 2017), 18156662 (Montain 2007).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const POT = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-produse-potassium-complex-l-carnitina-1.jpg?v=1794336094' };
const CLUSTER = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };

const SHORT = shortBox([
  'Câtă apă iei pe munte se calculează, nu se ghicește: te cântărești înainte și după o tură de probă și afli cât pierzi pe oră.',
  `Reperul general este să nu pierzi peste 2% din greutatea corpului prin transpirație (${pubmed('17277604', 'Sawka și colab., 2007')}).`,
  `Iarna ți-e mai puțin sete, dar pierzi apă oricum: la 0 °C, voluntarii au băut în medie 0,5 litri față de 0,8 litri la 25 °C (${pubmed('24762424', 'Mears și Shirreffs, 2014')}).`,
  'Dacă apar amețeli, confuzie sau frisoane, te oprești, cobori și suni la 112 sau 0SALVAMONT.',
]);

const BODY = `<p><strong>O hidratare pe munte corectă înseamnă să cari apă cât pierzi tu prin transpirație, nu un număr fix de litri. Afli cât pierzi cântărindu-te înainte și după o tură de probă; reperul general este să nu pierzi peste 2% din greutate. Vara adaugi mâncare sărată, iarna bei cald, chiar dacă nu ți-e sete.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; pe munte, însă, apa și echipamentul vin înaintea oricărui produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Câtă apă iei la o drumeție: răspunsul scurt</a></li>
  <li><a href="#calcul">Cum afli cât pierzi tu</a></li>
  <li><a href="#vara">Vara: apă, sare și electroliți</a></li>
  <li><a href="#iarna">Iarna: setea e mai mică, nevoia nu</a></li>
  <li><a href="#prea-multa">Prea multă apă și semnele de alarmă</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Câtă apă iei la o drumeție: răspunsul scurt</h2>
<p>Iei apă pentru toată durata turei, plus o rezervă, pentru că izvoarele de pe hartă pot fi seci vara sau înghețate iarna. Cantitatea exactă depinde de căldură, de urcare, de rucsac și de cât transpiri tu.</p>
${table(['Situația', 'Ce faci', 'De reținut'], [
  ['tură scurtă, răcoare', 'apa pentru toată tura + o rezervă mică', 'bei câteva înghițituri la fiecare pauză'],
  ['tură lungă, vară', 'apa calculată pe oră + mâncare sărată', 'transpirația duce și sodiu, nu doar apă'],
  ['iarnă, frig', 'băutură caldă în termos + apă', 'setea scade la frig, nevoia de apă nu'],
  ['urcare lungă, susținută', 'apă și, eventual, o băutură cu carbohidrați', 'are rost când nu poți mânca din mers'],
  ['amețeli, confuzie, frisoane', 'te oprești, cobori, ceri ajutor', '112 sau 0SALVAMONT (0725 826 668)'],
])}
<p>Ce mănânci pe traseu și ce gustări merită cărate este în articolul separat despre <a href="/blogs/news/suplimente-pentru-drumetii-si-munte">ce iei în rucsac pe munte</a>. Aici vorbim doar despre apă.</p>

${productBox(POT, 'Capsule cu 324 mg de potasiu și 240 mg de magneziu la doza zilnică de 3 capsule, luate de preferat la masă, acasă. Nu aduc sodiu și nu țin locul apei. Nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Vezi Potassium Complex')}

<h2 id="calcul">Cum afli cât pierzi tu</h2>
<p>Cea mai sigură metodă este cântarul: diferența de greutate dinainte și de după efort arată câtă apă ai pierdut. O recenzie despre transpirație la sportivi descrie exact această metodă și arată că ritmul transpirației variază mult cu intensitatea, căldura, obișnuința cu căldura, mărimea corpului și sexul (${pubmed('28332116', 'Baker, 2017')}).</p>
<p>Pașii, pe o tură de probă de 2–3 ore, pe vreme asemănătoare cu cea pe care o plănuiești:</p>
<ol>
  <li>Te cântărești dimineața, fără haine, după toaletă.</li>
  <li>Notezi câtă apă bei pe traseu.</li>
  <li>Te cântărești la întoarcere, tot fără haine.</li>
  <li>Calculezi: kilogramele pierdute plus litrii băuți, împărțite la numărul de ore.</li>
</ol>
<p>Exemplu de calcul: ai 70 kg, mergi 3 ore, bei 1 litru și cântărești la final 69 kg. Ai pierdut aproximativ 2 litri, deci în jur de 0,7 litri pe oră. Pentru o tură de 6 ore în aceleași condiții îți trebuie cam 4 litri, nu 1. Reperul: nu lăsa pierderea să treacă de 2% din greutate, adică 1,4 kg la 70 kg (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<p>Recenzia despre mersul pe munte notează că deshidratarea însoțește des acest tip de efort și că drumeții mai în vârstă par mai expuși (${pubmed('16026174', 'Ainslie și colab., 2005')}).</p>

<h2 id="vara">Vara: apă, sare și electroliți</h2>
<p>Vara, transpirația duce și sare, deci apa simplă trebuie însoțită de mâncare sărată. Într-un studiu cu 7 ore de efort la căldură, transpirația a avut în medie 863 µg de sodiu pe mililitru, adică aproximativ 0,86 g de sodiu la fiecare litru, plus 222 µg de potasiu pe mililitru (${pubmed('18156662', 'Montain și colab., 2007')}). La o pierdere de 4 litri, asta înseamnă câteva grame de sodiu.</p>
<ul>
  <li><strong>Pe traseu:</strong> pâine, brânză, covrigi, nuci sărate. Mănânci câte puțin la fiecare pauză.</li>
  <li><strong>Băutura cu carbohidrați și săruri:</strong> are rost la urcările lungi și susținute. O porție de 30 g de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a>, în 300–400 ml de apă, are 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu. Conține și 2400 mg de creatină și este pentru adulți.</li>
  <li><strong>Capsulele de potasiu și magneziu:</strong> <a href="/products/potassium-complex-80-caps">Potassium Complex</a> se ia acasă, la masă. Potasiul și magneziul contribuie la funcționarea normală a sistemului muscular (${REG}), dar capsulele nu au sodiu, deci nu înlocuiesc sarea de pe traseu.</li>
</ul>
<p>Mai multe despre săruri, pe înțeles: <a href="/blogs/news/electroliti-ce-sunt-cand-se-iau">electroliți: ce sunt și când se iau</a> și <a href="/blogs/news/potasiu-si-retentia-de-apa">potasiul și apa din corp</a>. Băuturile cu carbohidrați pentru efort lung sunt în colecția <a href="/collections/suplimente-intra-workout">Intra-workout</a>.</p>

<h2 id="iarna">Iarna: setea e mai mică, nevoia nu</h2>
<p>Iarna bei mai puțin pentru că ți-e mai puțin sete, nu pentru că ai nevoie de mai puțină apă. Într-un studiu cu 10 bărbați care au pedalat o oră la 0 °C și la 25 °C, la frig au băut în medie 0,5 litri față de 0,8 litri, au eliminat mai multă urină și au ajuns la o pierdere de greutate asemănătoare (${pubmed('24762424', 'Mears și Shirreffs, 2014')}).</p>
<ul>
  <li><strong>Termosul:</strong> ceai cald sau apă caldă. O băutură caldă se bea mai ușor la frig.</li>
  <li><strong>Sticla de apă:</strong> o ții în rucsac, cu dopul în jos, ca să nu înghețe întâi gâtul sticlei.</li>
  <li><strong>Pauzele:</strong> bei la fiecare oprire, pe program, nu după sete.</li>
  <li><strong>Echipamentul:</strong> straturi uscate, mănuși de rezervă și ceva de mâncat. Apa nu ține de cald.</li>
</ul>
<p>Pe zăpadă și gheață, informează-te despre condiții înainte de plecare și renunță dacă vremea se strică. Echipamentul și decizia de a te întoarce contează mai mult decât orice băutură.</p>

<h2 id="prea-multa">Prea multă apă și semnele de alarmă</h2>
<p>Și prea multă apă face rău: hiponatremia asociată efortului apare cel mai des când bei mult peste senzația de sete, la eforturi lungi (${pubmed('28316971', 'Hew-Butler și colab., 2017')}). De aceea nu forțezi litri în plus „ca să fie”, ci bei cât ai calculat și mănânci sărat.</p>
<p>Semnele de alarmă pe munte, indiferent de cauză: amețeli, confuzie, greață puternică, dureri de cap care nu trec, frisoane sau mers nesigur. Te oprești, te încălzești, cobori dacă ești la altitudine și ceri ajutor la 112 sau la Salvamont, 0SALVAMONT (0725 826 668). Niciun supliment nu rezolvă o astfel de situație.</p>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(CLUSTER, 'Pudră de amestecat cu apă: 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu în porția de 30 g. Conține și 2400 mg de creatină monohidrată. Pentru adulți, la urcări lungi și susținute.', 'Vezi Cluster Bomb')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Câtă apă iei la o drumeție?</h3>
<p>Cât pierzi tu pe oră, înmulțit cu numărul de ore, plus o rezervă. Afli cât pierzi cântărindu-te înainte și după o tură de probă. Vara iese mai mult decât în zilele răcoroase.</p>
<h3>Ce iei cu tine la o drumeție pe munte?</h3>
<p>Apă calculată pentru toată tura, mâncare sărată, gustări dense, straturi de haine, frontală și telefon încărcat. Lista de gustări este în articolul despre ce iei în rucsac pe munte.</p>
<h3>Ai nevoie de electroliți pe munte?</h3>
<p>La o tură obișnuită, apa și mâncarea sărată ajung. O băutură cu carbohidrați și săruri are rost la urcări lungi, susținute, pe căldură, când nu poți mânca din mers.</p>
<h3>Câtă apă bei iarna pe munte?</h3>
<p>Aproape la fel de multă ca vara, chiar dacă ți-e mai puțin sete. La frig setea scade, dar pierderea de apă rămâne (${pubmed('24762424', 'Mears și Shirreffs, 2014')}); bei cald, din termos, la fiecare pauză.</p>`;

const SOURCES = sources([
  src('Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  src('Baker LB. Sweating Rate and Sweat Sodium Concentration in Athletes: A Review of Methodology and Intra/Interindividual Variability. Sports Med. 2017;47(Suppl 1):111-128.', '28332116', '10.1007/s40279-017-0691-5'),
  src('Ainslie PN și colab. Physiological and metabolic aspects of very prolonged exercise with particular reference to hill walking. Sports Med. 2005;35(7):619-47.', '16026174', '10.2165/00007256-200535070-00006'),
  src('Montain SJ, Cheuvront SN, Lukaski HC. Sweat mineral-element responses during 7 h of exercise-heat stress. Int J Sport Nutr Exerc Metab. 2007;17(6):574-82.', '18156662', '10.1123/ijsnem.17.6.574'),
  src('Mears SA, Shirreffs SM. Voluntary water intake during and following moderate exercise in the cold. Int J Sport Nutr Exerc Metab. 2014;24(1):47-58.', '24762424', '10.1123/ijsnem.2013-0034'),
  src('Hew-Butler T, Loi V, Pani A, Rosner MH. Exercise-Associated Hyponatremia: 2017 Update. Front Med (Lausanne). 2017;4:21.', '28316971', '10.3389/fmed.2017.00021'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-pentru-drumetii-si-munte', title: 'Suplimente pentru drumeții și munte: ce iei în rucsac', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-lot7-suplimente-pentru-drumetii-si-munte.jpg?v=1796918481', summary: 'Gustări dense pentru rucsac și de ce suplimentele au un rol mic.' },
  { handle: 'potasiu-si-retentia-de-apa', title: 'Potasiul și apa din corp: ce face și cât îți trebuie', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-suplimente-potasiu-alimentatie-calatorii-2026-1776206864825_3b7f8204-c1e4-47d5-ab4b-931df9112d77.png?v=1795904631', summary: 'Ce face potasiul și de unde îl iei din mâncare.' },
]);

const META = {
  handle: 'hidratare-pe-munte-cata-apa-iei-la-drumetie',
  title: 'Hidratare pe munte: câtă apă iei la o drumeție',
  seoTitle: 'Hidratare pe munte: câtă apă iei la drumeție',
  seoDesc: 'Hidratare pe munte: cum calculezi câtă apă iei la o drumeție, ce faci vara cu sarea și electroliții, cum bei iarna și când te oprești și ceri ajutor.',
  summary: 'Pe munte cari apă cât pierzi tu prin transpirație, nu un număr fix de litri: afli cât pierzi cântărindu-te înainte și după o tură de probă și încerci să nu pierzi peste 2% din greutate. Vara adaugi mâncare sărată, iarna bei cald, chiar dacă ți-e mai puțin sete.',
  keyword: 'hidratare pe munte',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ghid:hidratare-pe-munte'],
  imageAlt: 'Drumeț cu rucsac care bea apă dintr-o sticlă pe o potecă de munte, cu creste înverzite în fundal, vara',
  intrebariRadar: ['Câtă apă iei la o drumeție?', 'Ce iei cu tine la o drumeție pe munte?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'energie rapid', 'sursă de carbohidr', 'sursă de energ', 'cel mai bun', 'aclimatiz', 'soluțiile carbohidra'], ['cramp', 'energie', 'altitudine']);
