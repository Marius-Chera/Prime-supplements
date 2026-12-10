// Lotul 7, extinderea a doua din 10.12.2026, nr. 92: articol NOU „electroliți după saună” (sugestii Google România).
// Anti-dublare (verificat 10.12.2026, articles title:saun* → gol; title:electroli* → doar ciorna ascunsă electroliti-si-hidratare-la-sala,
//   nepublicată, neprogramată). În lotul 7: electroliti-ce-sunt-cand-se-iau (definiție, antrenament), izotonic-sau-hipertonic-ce-inseamna,
//   potasiu-cand-se-ia-cine-nu-il-ia, potasiu-sau-magneziu-diferenta. Publicate: sarea-si-retentia-de-apa-cat-sodiu,
//   magneziu-sportivi-necesar-pierderi-prin-transpiratie, potasiu-si-retentia-de-apa. Niciunul nu vorbește despre saună.
//   Aici DOAR sauna: cât pierzi (studii), ce bei și ce mănânci după, când are rost un produs, cine întreabă medicul.
//   Regulă: NIMIC despre saună pentru scăderea în greutate; cântarul de după saună = apă care se bea la loc.
//   Handle verificat: articles handle:… gol, URL 404.
// Fapte de produs (Admin API, doar citire, 10.12.2026):
//   potassium-complex-80-caps (ACTIVE, stoc 109): 324 mg potasiu (16,2% VNR) + 240 mg magneziu (63,9% VNR) la 3 capsule/zi, de preferat în
//     timpul mesei; citrați; FĂRĂ sodiu în lista de ingrediente; nu sub 18 ani, sarcină, alăptare.
//   cluster-bomb-1000g (ACTIVE, stoc 145): porție 30 g cu 300–400 ml apă, „consumată pe parcursul antrenamentului”; sodiu 366 mg, potasiu
//     369 mg (18,5% VNR), clorură 483 mg, 19,9 g carbohidrați, 2400 mg creatină.
// Mențiuni: text oficial RO al Reg. 432/2012 citit azi (publications.europa.eu/resource/celex/32012R0432, limba ro):
//   „Potasiul contribuie la funcționarea normală a sistemului muscular”, „Magneziul contribuie la echilibrul electrolitic”
//   (condiția de 15% VNR îndeplinită: 16,2% și 63,9%). Mențiunile pentru soluțiile carbohidrați-electroliți NU se folosesc.
// PMID-uri verificate azi, 10.12.2026 (efetch rezumat): 30800676 (Podstawski 2019: 45 de bărbați, 4 × 10 min la 90–91 °C, −0,65 kg),
//   25614882 (Podstawski 2014: 674 de studenți, 2 × 10 min; pierdere mai mare la IMC mare), 3218897 (Ahonen și Nousiainen 1988; fără DOI),
//   11165553 (Hannuksela și Ellahham 2001: contraindicații, alcool), 18156662 (Montain 2007: sodiu 863, potasiu 222, calciu 16 µg/ml,
//   magneziu 1265 ng/ml în transpirație, la efort în căldură), 8897383 (Shirreffs 1996), 22150427 (Shirreffs și Sawka 2011).
// Calcule proprii (marcate în text): 0,65 L × 863 mg/L ≈ 560 mg sodiu ≈ 1,4 g sare (× 2,5); 0,65 × 222 ≈ 144 mg potasiu;
//   0,65 × 1,265 ≈ 0,8 mg magneziu. Compoziția vine dintr-un studiu de efort în căldură, nu din saună → spus în text.
// NEVERIFICABIL (nefolosit): compoziția transpirației măsurată chiar în saună; litri pe oră în saună.
// Poză propusă: sedinta-foto-sala-shaker-prime-prosop-4.jpg (Ana Savici, sală, prosop pe umăr și shaker).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const K = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };

const SHORT = shortBox([
  'La saună pierzi mai ales apă. Într-un studiu, patru reprize de câte 10 minute au însemnat în medie 0,65 kg pe cântar, adică apă.',
  'Odată cu apa pleacă și electroliți, în primul rând sodiu. Potasiul și magneziul se pierd în cantități mult mai mici.',
  'După o ședință obișnuită, apa și o masă normală, cu sare, pun de regulă la loc ce ai pierdut.',
  'Dacă ai probleme de inimă sau de tensiune ori iei tratament, întrebi medicul înainte de saună.',
]);

const BODY = `<p><strong>După saună ai nevoie în primul rând de apă. Prin transpirație pierzi și electroliți, mai ales sodiu, dar după o ședință obișnuită îi pui la loc cu apă și o masă normală, cu sare. Un produs cu electroliți are rost după reprize multe sau când sauna vine după un antrenament lung. Cu probleme de inimă sau tensiune, întrebi întâi medicul.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv capsule cu potasiu și magneziu. Exemplele folosesc etichetele noastre, pentru că le cunoaștem cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Electroliți după saună: ai nevoie de ei?</a></li>
  <li><a href="#cat-pierzi">Cât pierzi la saună, în studii</a></li>
  <li><a href="#ce-electroliti">Ce electroliți pleacă odată cu transpirația</a></li>
  <li><a href="#ce-bei">Ce bei și ce mănânci după saună</a></li>
  <li><a href="#cand-produs">Când are rost un produs cu electroliți</a></li>
  <li><a href="#medic">Cine întreabă medicul înainte</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Electroliți după saună: ai nevoie de ei?</h2>
<p>După o ședință obișnuită de saună, de regulă nu ai nevoie de un produs special: bei apă și mănânci normal. Electroliții sunt mineralele cu sarcină electrică din lichidele corpului, iar mâncarea și sarea îi aduc zilnic.</p>
<p>Ce sunt și când contează la sport am explicat în <a href="/blogs/news/electroliti-ce-sunt-cand-se-iau">Electroliți: ce sunt și când se iau</a>.</p>
<p>Un lucru de lămurit de la început: ce arată cântarul în minus după saună este apă. O bei la loc în orele următoare, și așa trebuie.</p>

${productBox(K, 'Capsule cu potasiu și magneziu, pentru fiecare zi: 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR) la 3 capsule, de preferat în timpul mesei. Nu conțin sodiu.', 'Vezi Potassium Complex')}

<h2 id="cat-pierzi">Cât pierzi la saună, în studii</h2>
<p>În studiile pe adulți tineri, câteva reprize de saună uscată au însemnat câteva sute de grame de apă pierdute, cu diferențe mari de la o persoană la alta.</p>
${table(['Studiul', 'Cine și cum', 'Ce a găsit'], [
  [pubmed('30800676', 'Podstawski și colab., 2019'), '45 de bărbați tineri, supraponderali; 4 reprize de 10 minute la 90–91 °C, cu pauze de 5 minute', 'în medie 0,65 kg mai puțin pe cântar după cele 60 de minute'],
  [pubmed('25614882', 'Podstawski și colab., 2014'), '674 de studenți; 2 reprize de 10 minute, cu o pauză de 5 minute', 'pierderea a crescut odată cu indicele de masă corporală; autorii cer atenție la lichide'],
  [pubmed('3218897', 'Ahonen și Nousiainen, 1988'), 'articol de sinteză despre saună și lichidele corpului', 'pierderea nu este de obicei severă, dar se înlocuiește cât mai devreme'],
])}
<p>Limitele: participanți tineri, saună uscată, protocoale fixe. Cifra ta o afli cântărindu-te înainte și după: diferența este aproape toată apă.</p>

<h2 id="ce-electroliti">Ce electroliți pleacă odată cu transpirația</h2>
<p>Transpirația conține mai ales sodiu, mult mai puțin potasiu și foarte puțin calciu și magneziu.</p>
<p>Nu am găsit un studiu care să fi măsurat mineralele din transpirație chiar în saună, așa că folosim unul de efort în căldură, pe 7 persoane: sodiu aproximativ 863 mg pe litru de transpirație, potasiu 222 mg, calciu 16 mg și magneziu în jur de 1,3 mg (${pubmed('18156662', 'Montain și colab., 2007')}).</p>
<p>Un calcul orientativ, cu aceste valori și cu cei 0,65 litri din studiul de saună: aproximativ 560 mg de sodiu, cât în 1,4 g de sare, în jur de 144 mg de potasiu și sub 1 mg de magneziu. Sunt cifre orientative: compoziția transpirației diferă mult între oameni.</p>
<p>De aici vine și ordinea: întâi apa, apoi sodiul din mâncare. Despre magneziu am scris separat în <a href="/blogs/news/magneziu-sportivi-necesar-pierderi-prin-transpiratie">Magneziu la sportivi: necesar și pierderi prin transpirație</a>.</p>

<h2 id="ce-bei">Ce bei și ce mănânci după saună</h2>
<p>După saună bei apă, în mai multe reprize, și mănânci o masă obișnuită, care are deja sare. Pentru cei mai mulți oameni, atât ajunge.</p>
<ol>
  <li><strong>Bei și între reprize.</strong> Sinteza despre saună și lichidele corpului recomandă înlocuirea pierderii cu doze mici de lichid, repetate des, chiar în timpul băii (${pubmed('3218897', 'Ahonen și Nousiainen, 1988')}).</li>
  <li><strong>Bei ceva mai mult decât ai pierdut.</strong> Într-un studiu pe 12 bărbați deshidratați prin efort, echilibrul s-a refăcut doar cu un volum mai mare decât cel pierdut, iar fără destul sodiu o bună parte din apă s-a eliminat prin urină (${pubmed('8897383', 'Shirreffs și colab., 1996')}). Era efort, nu saună.</li>
  <li><strong>Mănânci normal.</strong> Când nu te grăbești, apa și sodiul se pot înlocui prin mâncarea și băutura obișnuite (${pubmed('22150427', 'Shirreffs și Sawka, 2011')}). O supă sau o masă gătită aduc sodiul.</li>
  <li><strong>Fără alcool.</strong> O recenzie despre riscurile saunei notează că alcoolul băut la saună crește riscul de hipotensiune și de tulburări de ritm și trebuie evitat (${pubmed('11165553', 'Hannuksela și Ellahham, 2001')}).</li>
</ol>
<p>Cât sodiu aduce mâncarea de zi cu zi găsești în <a href="/blogs/news/sarea-si-retentia-de-apa-cat-sodiu">Sarea: cât sodiu e prea mult</a>.</p>

<h2 id="cand-produs">Când are rost un produs cu electroliți</h2>
<p>Un produs cu electroliți are rost când pierderea e mare sau când nu urmează curând o masă; după 10–15 minute de saună, nu.</p>
${table(['Situația ta', 'Ce ajunge de regulă', 'Are rost un produs?'], [
  ['O repriză scurtă, apoi cină', 'apă și masa', 'nu'],
  ['Mai multe reprize, transpirație abundentă', 'apă, în reprize, și o masă cu sare', 'poate, dacă masa întârzie'],
  ['Saună imediat după un antrenament lung', 'lichide încă dinainte de saună', 'da, băutura de la antrenament'],
  ['Tratament pentru inimă, tensiune sau rinichi', 'ce îți spune medicul', 'doar cu acordul lui'],
])}
<p>Ce avem noi și ce nu. <a href="/products/potassium-complex-80-caps">Potassium Complex</a> aduce potasiu și magneziu, dar nu sodiu, adică tocmai mineralul pe care îl pierzi cel mai mult. Este un supliment de luat zilnic, la masă. Potasiul contribuie la funcționarea normală a sistemului muscular, iar magneziul contribuie la echilibrul electrolitic (${REG}).</p>
<p><a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are sodiu (366 mg pe porție), potasiu (369 mg) și clorură, dar și 19,9 g de carbohidrați și creatină. Eticheta îl indică pe parcursul antrenamentului; dacă faci saună după sală, îl bei la sală, nu în saună.</p>
<p>Când se iau capsulele și cine nu le ia este în <a href="/blogs/news/potasiu-cand-se-ia-cine-nu-il-ia">Potasiu: când se ia și cine nu îl ia</a>, iar comparația dintre cele două minerale în <a href="/blogs/news/potasiu-sau-magneziu-diferenta">Potasiu sau magneziu</a>. Alte minerale sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

<h2 id="medic">Cine întreabă medicul înainte</h2>
<p>Persoanele cu probleme de inimă sau de tensiune întreabă medicul înainte de saună și înainte de orice supliment cu potasiu; restul adulților sănătoși o suportă de regulă bine.</p>
<ul>
  <li><strong>Inimă.</strong> Recenzia din 2001 trece printre contraindicațiile saunei angina instabilă, infarctul recent și stenoza aortică severă (${pubmed('11165553', 'Hannuksela și Ellahham, 2001')}).</li>
  <li><strong>Tensiune și tratamente.</strong> Dacă iei medicamente pentru tensiune, diuretice sau un tratament care reține potasiul, atât sauna, cât și capsulele cu potasiu se discută cu medicul.</li>
  <li><strong>Rinichi.</strong> Cu o afecțiune renală nu iei potasiu din suplimente fără acordul medicului.</li>
  <li><strong>Sarcină, alăptare, sub 18 ani.</strong> Potassium Complex nu se recomandă, conform etichetei.</li>
</ul>
<p>Dacă amețești, ți se face rău sau ai palpitații, ieși din saună, te răcorești și bei apă. Dacă nu trece repede, ceri ajutor medical.</p>

${productBox(K, 'Flacon cu 80 de capsule, cât pentru aproximativ 26 de zile: 3 capsule pe zi, de preferat în timpul mesei. Nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Comandă Potassium Complex')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Electroliți după saună: sunt necesari?</h3>
<p>După o ședință obișnuită, de regulă nu. Apa și o masă normală, cu sare, înlocuiesc ce ai pierdut (${pubmed('22150427', 'Shirreffs și Sawka, 2011')}). Un produs are rost după reprize multe sau când sauna vine după un antrenament lung.</p>
<h3>Ce bei după saună?</h3>
<p>Apă, în mai multe reprize, începând chiar din pauze, apoi o masă normală, cu sare. Fără alcool.</p>
<h3>Câtă apă pierzi la saună?</h3>
<p>Diferă mult. La 45 de bărbați, patru reprize de câte 10 minute au însemnat în medie 0,65 kg (${pubmed('30800676', 'Podstawski și colab., 2019')}). Te poți cântări înainte și după.</p>
<h3>Poți lua potasiu și magneziu după saună?</h3>
<p>Le poți lua în ziua aceea, la masă, în doza de pe etichetă: 3 capsule de Potassium Complex. Nu înlocuiesc apa și nu aduc sodiu, mineralul pierdut cel mai mult prin transpirație.</p>
<h3>Cine nu ar trebui să intre la saună fără acordul medicului?</h3>
<p>Persoanele cu probleme de inimă sau de tensiune și cele care iau tratament pentru ele. O recenzie numește drept contraindicații angina instabilă, infarctul recent și stenoza aortică severă (${pubmed('11165553', 'Hannuksela și Ellahham, 2001')}).</p>`;

const SOURCES = sources([
  src('Podstawski R, Borysławski K, Clark CCT, Choszcz D, Finn KJ, Gronek P. Correlations between Repeated Use of Dry Sauna for 4 x 10 Minutes, Physiological Parameters, Anthropometric Features, and Body Composition in Young Sedentary and Overweight Men: Health Implications. Biomed Res Int. 2019;2019:7535140.', '30800676', '10.1155/2019/7535140'),
  src('Podstawski R, Boraczyński T, Boraczyński M, Choszcz D, Mańkowski S, Markowski P. Sauna-induced body mass loss in young sedentary women and men. ScientificWorldJournal. 2014;2014:307421.', '25614882', '10.1155/2014/307421'),
  'Ahonen E, Nousiainen U. The sauna and body fluid balance. Ann Clin Res. 1988;20(4):257-61. <a href="https://pubmed.ncbi.nlm.nih.gov/3218897/" rel="noopener">PubMed 3218897</a>',
  src('Hannuksela ML, Ellahham S. Benefits and risks of sauna bathing. Am J Med. 2001;110(2):118-26.', '11165553', '10.1016/s0002-9343(00)00671-9'),
  src('Montain SJ, Cheuvront SN, Lukaski HC. Sweat mineral-element responses during 7 h of exercise-heat stress. Int J Sport Nutr Exerc Metab. 2007;17(6):574-82.', '18156662', '10.1123/ijsnem.17.6.574'),
  src('Shirreffs SM, Taylor AJ, Leiper JB, Maughan RJ. Post-exercise rehydration in man: effects of volume consumed and drink sodium content. Med Sci Sports Exerc. 1996;28(10):1260-71.', '8897383', '10.1097/00005768-199610000-00009'),
  src('Shirreffs SM, Sawka MN. Fluid and electrolyte needs for training, competition, and recovery. J Sports Sci. 2011;29 Suppl 1:S39-46.', '22150427', '10.1080/02640414.2011.614269'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'sarea-si-retentia-de-apa-cat-sodiu', title: 'Sarea și retenția de apă: cât sodiu e prea mult', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-produse-potassium-complex-l-carnitina-1.jpg?v=1795906083', summary: 'Cât sodiu aduce mâncarea de zi cu zi și care este limita recomandată.' },
  { handle: 'magneziu-sportivi-necesar-pierderi-prin-transpiratie', title: 'Magneziu sportivi: necesar și pierderi prin transpirație', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-sportivi-necesar-pierderi-prin-transpiratie-din-sedinta-foto-sala-antrenament-biceps-gantera-1.jpg?v=1795755853', summary: 'Cât magneziu pierzi la efort și ce arată studiile.' },
]);

const META = {
  handle: 'electroliti-dupa-sauna',
  title: 'Electroliți după saună: ce pierzi și ce bei după',
  seoTitle: 'Electroliți după saună: ai nevoie? Ce pierzi și ce bei',
  seoDesc: 'Electroliți după saună: pierzi mai ales apă și sodiu. Vezi cifrele din studii, ce bei și ce mănânci după saună și cine întreabă medicul înainte.',
  summary: 'După saună ai nevoie în primul rând de apă; prin transpirație pierzi și electroliți, mai ales sodiu, pe care o masă normală, cu sare, îi pune de regulă la loc. Un produs cu electroliți are rost după reprize multe sau când sauna vine după un antrenament lung. Persoanele cu probleme de inimă sau de tensiune întreabă medicul înainte.',
  keyword: 'electroliți după saună',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:cand-se-ia:electroliti-dupa-sauna'],
  imageAlt: '',
  intrebariRadar: ['Electroliți după saună: sunt necesari?', 'Ce bei după saună?', 'Câtă apă pierzi la saună?', 'Poți lua potasiu și magneziu după saună?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'cramp', 'umfl', 'beneficii', 'toxin', 'calorii', 'kilograme în minus', 'topește', 'arde', 'grăsime', 'dai jos', 'scazi în greutate', 'scădere în greutate', 'relax', 'refacere'], ['cramp', 'beneficii', 'greutate', 'kilogram', 'toxin']);
