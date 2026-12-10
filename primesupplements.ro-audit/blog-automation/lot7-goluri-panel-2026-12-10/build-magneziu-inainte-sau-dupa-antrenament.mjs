// Lotul 7, extinderea a doua din 10.12.2026, nr. 65: „magneziu înainte de antrenament” · „magneziu după sală” (sugestii Google România).
// Anti-dublare (Admin API + curl, 10.12): handle 404. magneziu-seara-somn-il-iei-doza (publicat) compară seara cu dimineața și vorbește
//   despre somn; magneziu-sportivi-cat-iei-eticheta (doza și eticheta); magneziu-sportivi-necesar-pierderi-prin-transpiratie (necesar,
//   transpirație); suplimente-post-antrenament-ce-iei-dupa-sala (lot 7, nepublicat) exclude explicit magneziul. Niciunul nu răspunde la
//   „înainte sau după antrenament”. Aici doar unghiul din handle: momentul față de antrenament, masa, împărțirea dozei, ce scrie pe etichete.
// Fapte de produs (Admin API, doar citire, 10.12.2026, toate ACTIVE):
//   magneziu-bisglicinat-80-caps (stoc 721): 300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat pe capsulă vegetală; 3 capsule/zi
//     „sau cum îți recomandă specialistul” (aprox. 64,5% VNR); „conform datelor produsului, capsulele se pot lua cu sau fără alimente”; ~26 de zile.
//     Eticheta nu fixează o oră și nu leagă doza de antrenament.
//   magnesium-citrate-80-caps (stoc 35): 2 capsule/zi = 450 mg (120% VNR), preferabil în timpul mesei; nu sub 18 ani, sarcină, alăptare.
//   potassium-complex-80-caps (stoc 109): 3 capsule/zi = 324 mg potasiu + 240 mg magneziu (63,9% VNR), de preferat în timpul mesei.
// Mențiuni: text oficial RO al Reg. 432/2012 citit azi (publications.europa.eu/resource/celex/32012R0432, limba ro): „Magneziul contribuie la
//   metabolismul energetic normal”, „…la reducerea oboselii și extenuării”, „…la funcționarea normală a sistemului muscular”,
//   „…la echilibrul electrolitic”, „…la sinteza normală a proteinelor”.
// PMID-uri verificate azi, 10.12.2026 (efetch rezumat): 11756061 (Sabatier 2002: 10 femei, apă minerală; absorbție 45,7% singură, 52,3% cu masă),
//   1864954 (Fine 1991: absorbția fracționată scade de la 65% la 11% când doza crește), 29123461 (Schuchardt și Hahn 2017: doze mici repetate,
//   forma contează mai puțin decât se crede), 38970118 (Tarsitano 2024: 4 studii; sugestia „capsule, cu 2 ore înainte”), 32956536 (Garrison,
//   Cochrane 2020: efecte digestive la 11–37% față de 10–14% la control). Din bibliotecă: 17172008 (Nielsen și Lukaski 2006).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const MG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Magneziul nu are un efect pe care să îl simți în antrenamentul de după: contează doza zilnică, luată constant, nu ceasul.',
  'Etichetele noastre nu leagă doza de antrenament; Citratul de magneziu și Potassium Complex se iau de preferat în timpul mesei.',
  'Cel mai simplu: la o masă, nu pe stomacul gol chiar înainte de sală.',
  'Poți împărți capsulele pe parcursul zilei; în studii (' + pubmed('29123461', 'Schuchardt și Hahn, 2017') + '), dozele mici se absorb proporțional mai bine decât una mare.',
]);

const BODY = `<p><strong>Magneziu înainte sau după antrenament? Se poate lua oricând: nu este un pre-workout, iar eticheta nu fixează un moment. Contează doza zilnică, luată constant, de preferat la o masă. Dacă ai stomacul sensibil, nu îl lua pe stomacul gol chiar înainte de sală; după antrenament, cu mâncarea, este varianta cea mai comodă.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv trei produse cu magneziu. Exemplele folosesc etichetele noastre, pentru că le cunoaștem cifră cu cifră; aceleași verificări le poți face pe orice flacon.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Magneziu înainte sau după antrenament: răspunsul scurt</a></li>
  <li><a href="#inainte">Magneziu înainte de antrenament: ce se întâmplă de fapt</a></li>
  <li><a href="#dupa">Magneziu după sală: de ce e varianta comodă</a></li>
  <li><a href="#absorbtie">Ce contează pentru absorbție: masa și împărțirea dozei</a></li>
  <li><a href="#eticheta">Ce scrie pe etichetele noastre</a></li>
  <li><a href="#program">Cum îl potrivești cu programul tău</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Magneziu înainte sau după antrenament: răspunsul scurt</h2>
<p>Alegi momentul care te ajută să nu sari zile, pentru că magneziul lucrează prin aportul de zi cu zi, nu prin capsula luată cu o oră înainte de sală.</p>
<p>Mențiunile autorizate de ${REG} descriu roluri pe termen lung: magneziul contribuie la funcționarea normală a sistemului muscular, la metabolismul energetic normal și la reducerea oboselii și extenuării. Niciuna nu vorbește despre un efect imediat, la antrenamentul din aceeași zi.</p>
${table(['Moment', 'Când se potrivește', 'La ce ești atent'], [
  ['Înainte de antrenament', 'dacă masa de dinainte e momentul tău fix', 'nu pe stomacul gol, chiar înainte de efort'],
  ['După antrenament', 'dacă mănânci după sală', 'zilele fără antrenament: îl iei la aceeași masă'],
  ['Seara, la cină', 'dacă seara ții minte cel mai ușor', 'fără legătură cu antrenamentul'],
  ['Împărțit în două', 'dacă ai stomacul sensibil', 'fără să depășești doza zilnică de pe etichetă'],
])}

${productBox(MG, 'Magneziu bisglicinat și magneziu malat în capsule vegetale: 3 capsule pe zi, aproximativ 64,5% din VNR. Eticheta nu leagă doza de antrenament; alegi momentul care îți e comod.', 'Vezi Magneziu bisglicinat')}

<h2 id="inainte">Magneziu înainte de antrenament: ce se întâmplă de fapt</h2>
<p>Luat înainte de antrenament, magneziul nu îți schimbă sesiunea din acea zi: nu este un stimulent și nu are un efect acut dovedit asupra forței sau a rezistenței.</p>
<p>O sinteză despre magneziu și efort estimează că efortul intens poate crește necesarul cu 10–20% și arată că suplimentarea nu a îmbunătățit performanța la cei cu un aport adecvat (${pubmed('17172008', 'Nielsen și Lukaski, 2006')}). Cu alte cuvinte, magneziul contează când îți lipsește, pe termen lung.</p>
<p>Există și o recomandare punctuală: o recenzie sistematică din 2024 despre magneziu și durerea musculară sugerează capsule luate cu două ore înainte de antrenament (${pubmed('38970118', 'Tarsitano și colab., 2024')}). Se sprijină însă pe doar patru studii eligibile, cu sporturi și doze diferite, deci este o ipoteză de lucru, nu o regulă.</p>
<p>Motivul practic de prudență este stomacul. În studiile adunate de o recenzie Cochrane, magneziul oral a venit mai ales cu efecte digestive, de exemplu diaree, la 11–37% dintre participanți, față de 10–14% în grupurile de control (${pubmed('32956536', 'Garrison și colab., 2020')}). Dacă știi că ești sensibil, nu testa asta înainte de genuflexiuni.</p>

<h2 id="dupa">Magneziu după sală: de ce e varianta comodă</h2>
<p>După sală, magneziul se potrivește bine pentru că de obicei urmează o masă, iar o capsulă luată cu mâncarea este mai ușor de tolerat și de ținut minte.</p>
<p>Nu există însă o „fereastră” după antrenament pentru magneziu. Nici pentru proteină sau creatină momentul nu este decisiv, cum am arătat în <a href="/blogs/news/cand-se-ia-proteina">când se ia proteina</a> și în <a href="/blogs/news/cand-se-ia-creatina-inainte-sau-dupa-antrenament">când se ia creatina</a>. În zilele fără antrenament îl iei la aceeași masă.</p>
<p>Dacă te antrenezi seara și cina vine după, ajungi de fapt la varianta „magneziu seara”, despre care am scris separat: <a href="/blogs/news/magneziu-seara-somn-il-iei-doza">magneziu seara sau dimineața</a>. În UE nu există o mențiune autorizată pentru magneziu și somn.</p>

<h2 id="absorbtie">Ce contează pentru absorbție: masa și împărțirea dozei</h2>
<p>Pentru absorbție contează mai mult cât magneziu iei o dată și dacă îl iei cu mâncare decât ora față de antrenament.</p>
<ul>
  <li><strong>Cu mâncare.</strong> Într-un studiu pe 10 femei sănătoase, magneziul dintr-o apă minerală s-a absorbit în proporție de 45,7% când apa a fost băută singură și de 52,3% când a fost băută la masă (${pubmed('11756061', 'Sabatier și colab., 2002')}). Studiul este mic și a folosit apă minerală, nu capsule.</li>
  <li><strong>Doze mai mici, repetate.</strong> Într-un studiu clasic, proporția absorbită a scăzut de la 65% la doza cea mai mică la 11% la cea mai mare (${pubmed('1864954', 'Fine și colab., 1991')}). O recenzie conchide că magneziul se absoarbe proporțional mai bine în mai multe doze mici pe parcursul zilei decât într-una mare și că forma sării contează mai puțin decât se crede (${pubmed('29123461', 'Schuchardt și Hahn, 2017')}).</li>
  <li><strong>Alte minerale.</strong> Aceeași recenzie arată că dozele mari de alte minerale, luate în același timp, pot reduce absorbția magneziului.</li>
</ul>
<p>Concluzia practică: o capsulă la fiecare masă este cel puțin la fel de bună ca toate odată, înainte sau după sală.</p>

<h2 id="eticheta">Ce scrie pe etichetele noastre</h2>
<p>Niciuna dintre etichetele noastre nu leagă magneziul de antrenament; ele dau doza zilnică și, la două produse, recomandarea de a-l lua la masă.</p>
${table(['Produs', 'Doza de pe etichetă', 'Magneziu la doza zilnică', 'Cum se ia'], [
  ['Magneziu bisglicinat Prime Health', '3 capsule pe zi', 'aproximativ 64,5% din VNR', 'cu sau fără alimente'],
  ['Citrat de magneziu', '2 capsule pe zi', '450 mg (120% VNR)', 'preferabil în timpul mesei'],
  ['Potassium Complex', '3 capsule pe zi', '240 mg (63,9% VNR), plus 324 mg potasiu', 'de preferat în timpul mesei'],
])}
<p>La <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat</a>, cele 3 capsule se pot împărți între mese. <a href="/products/magnesium-citrate-80-caps">Citratul de magneziu</a> și <a href="/products/potassium-complex-80-caps">Potassium Complex</a> nu se recomandă sub 18 ani, în sarcină și alăptare. Nu depăși doza zilnică de pe etichetă și nu aduna două produse cu magneziu fără să faci socoteala. Cum citești forma și procentul din VNR am explicat în <a href="/blogs/news/magneziu-sportivi-cat-iei-eticheta">magneziul la sportivi: cât iei</a>.</p>

<h2 id="program">Cum îl potrivești cu programul tău</h2>
<p>Îl legi de o masă pe care o ai în fiecare zi, inclusiv în zilele de pauză; antrenamentul nu trebuie să fie reperul.</p>
${table(['Programul tău', 'Variantă simplă'], [
  ['Te antrenezi dimineața, pe stomacul gol', 'la micul dejun de după sală'],
  ['Te antrenezi la prânz sau după-amiaza', 'la masa de după antrenament sau la cină'],
  ['Te antrenezi seara', 'la cina de după sală'],
  ['Ai stomacul sensibil', 'câte o capsulă la mese diferite'],
  ['Iei și un pre-workout', 'magneziul la altă masă; verifici dacă pre-workout-ul conține deja magneziu'],
  ['Ai probleme renale, ești însărcinată sau alăptezi', 'doar cu acordul medicului'],
])}
<p>Alte produse din aceeași gamă sunt în colecția <a href="/collections/prime-health">Prime Health</a>. Cât magneziu se pierde prin transpirație și când are rost un supliment am explicat în <a href="/blogs/news/magneziu-sportivi-necesar-pierderi-prin-transpiratie">magneziu sportivi: necesar și pierderi prin transpirație</a>.</p>

${productBox(MG, 'Flacon cu 80 de capsule vegetale, aproximativ 26 de zile la 3 capsule pe zi. Magneziul contribuie la funcționarea normală a sistemului muscular și a sistemului nervos.', 'Vezi Magneziu bisglicinat')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Magneziu înainte de antrenament: are rost?</h3>
<p>Poți să îl iei înainte, dar nu aștepta un efect în acea sesiune: magneziul nu este un stimulent, iar mențiunile lui autorizate descriu roluri care țin de aportul zilnic. Dacă ai stomacul sensibil, ia-l cu o masă, nu chiar înainte de efort.</p>
<h3>Magneziu după sală: când îl iei?</h3>
<p>La masa de după antrenament, dacă ai una; altfel la cină. Nu există o fereastră de timp după efort în care magneziul trebuie luat. În zilele de pauză îl iei la aceeași masă.</p>
<h3>Se ia magneziul pe stomacul gol înainte de sală?</h3>
<p>La Magneziu bisglicinat, capsulele se pot lua cu sau fără alimente; la Citratul de magneziu și la Potassium Complex, eticheta spune de preferat în timpul mesei. Înainte de un antrenament greu, varianta prudentă este cu mâncare.</p>
<h3>Magneziul îți dă energie la antrenament?</h3>
<p>Nu în sensul unui pre-workout. Formularea oficială este „Magneziul contribuie la metabolismul energetic normal” și „la reducerea oboselii și extenuării”; ea se referă la un aport zilnic suficient, nu la un efect imediat.</p>
<h3>Pot lua magneziul împreună cu proteina sau creatina după antrenament?</h3>
<p>Da, sunt produse diferite, fiecare cu doza de pe eticheta ei. Urmărește doar totalul de magneziu din toate suplimentele pe care le iei într-o zi.</p>`;

const SOURCES = sources([
  `Nielsen FH, Lukaski HC. Update on the relationship between magnesium and exercise. Magnes Res. 2006;19(3):180-9. <a href="https://pubmed.ncbi.nlm.nih.gov/17172008/" rel="noopener">PubMed 17172008</a>`,
  src('Sabatier M și colab. Meal effect on magnesium bioavailability from mineral water in healthy women. Am J Clin Nutr. 2002;75(1):65-71.', '11756061', '10.1093/ajcn/75.1.65'),
  src('Fine KD și colab. Intestinal absorption of magnesium from food and supplements. J Clin Invest. 1991;88(2):396-402.', '1864954', '10.1172/JCI115317'),
  src('Schuchardt JP, Hahn A. Intestinal Absorption and Factors Influencing Bioavailability of Magnesium – An Update. Curr Nutr Food Sci. 2017;13(4):260-278.', '29123461', '10.2174/1573401313666170427162740'),
  src('Tarsitano MG și colab. Effects of magnesium supplementation on muscle soreness in different type of physical activities: a systematic review. J Transl Med. 2024;22(1):629.', '38970118', '10.1186/s12967-024-05434-x'),
  src('Garrison SR și colab. Magnesium for skeletal muscle cramps. Cochrane Database Syst Rev. 2020;9(9):CD009402.', '32956536', '10.1002/14651858.CD009402.pub3'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'magneziu-seara-somn-il-iei-doza', title: 'Magneziu seara sau dimineața: când se ia și ce doză', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-seara-somn-il-iei-doza.jpg?v=1792059753', summary: 'Eticheta nu fixează o oră; ce contează este doza zilnică, luată constant.' },
  { handle: 'magneziu-sportivi-cat-iei-eticheta', title: 'Magneziul la sportivi: cât iei și ce verifici pe etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-sportivi-cat-iei-eticheta.jpg?v=1792695730', summary: 'Cum citești forma de magneziu, doza și procentul din VNR.' },
]);

const META = {
  handle: 'magneziu-inainte-sau-dupa-antrenament',
  title: 'Magneziu înainte sau după antrenament: când îl iei',
  seoTitle: 'Magneziu înainte sau după antrenament: când îl iei',
  seoDesc: 'Magneziu înainte de antrenament sau după sală? Eticheta nu fixează un moment: contează doza zilnică luată la masă. Vezi ce arată studiile despre absorbție.',
  summary: 'Magneziul se poate lua și înainte, și după antrenament: nu este un pre-workout, iar eticheta nu fixează un moment. Contează doza zilnică, luată constant, de preferat la o masă; cine are stomacul sensibil evită să îl ia pe stomacul gol chiar înainte de sală.',
  keyword: 'magneziu înainte sau după antrenament',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:dozaj-si-cand-se-ia:magneziu-inainte-sau-dupa-antrenament'],
  imageAlt: '',
  intrebariRadar: ['Magneziu înainte de antrenament: are rost?', 'Magneziu după sală: când îl iei?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'scapi de', 'scapă de', 'previn', 'relax', 'adormi', 'beneficii', 'accelereaz', ' lei'], ['scapi', 'previn', 'cel mai bun', 'cramp', 'somn']);
