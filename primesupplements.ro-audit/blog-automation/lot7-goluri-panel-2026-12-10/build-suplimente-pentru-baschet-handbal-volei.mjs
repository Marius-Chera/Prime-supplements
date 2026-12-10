// Lotul 7 (10.12.2026), nr. 82: articol NOU „Suplimente pentru baschet, handbal și volei” (BRIEF.md, extinderea a doua).
// Întrebare pentru asistenții AI: „Ce suplimente recomanzi pentru baschet, handbal sau volei?”.
// Handle verificat azi prin Admin API: nu există; niciun articol cu „baschet”, „handbal” sau „volei” în titlu.
// Unghi: sporturi de sală cu sărituri repetate, sprinturi de câțiva metri și, la handbal, contact; fiecare sport cu studiul lui.
//   Diferit de articolul despre fotbal (teren mare, 90 de minute): aici contează săritura și kilogramul în plus, iar la baschet
//   spunem deschis că nu avem un studiu pe adulți pentru creatină.
// Fără cluburi, competiții, federații sau sportivi reali (numele echipei universitare din rezumatul 21941005 nu se preia). Fără prețuri.
// Fapte de produs (Admin API, metafield-uri custom.*, 10.12.2026; toate ACTIVE și cu stoc):
//   creatina-creapure (stoc 134): un ingredient, porție 5 g, 3–5 g pe zi, suficiente lichide; nu se recomandă persoanelor cu vârsta
//     sub 18 ani, femeilor în perioada de sarcină și alăptare.
//   prime-whey-2000g (stoc 624): 24,4 g proteine / 30 g (Bourbon Vanilla), 66 porții, 1–4 porții pe zi; nu se recomandă copiilor
//     și femeilor în perioada de sarcină sau alăptare.
//   cluster-bomb-1000g (stoc 145): 30 g în 300–400 ml apă: 19,9 g carbohidrați, sodiu 366 mg, potasiu 369 mg, 2400 mg creatină
//     monohidrată; cafeina nu apare în lista de ingrediente. Mențiunea pentru soluții carbohidrați-electroliți nu i se atribuie.
// Mențiuni: text oficial RO citit azi din Reg. 432/2012 (publications.europa.eu/resource/celex/32012R0432, limba ro) și din
//   Reg. (UE) 2015/7: creatină, proteine, glucide după efort.
// Studii verificate azi (esummary + efetch, rezumat citit): 11828245 (Izquierdo 2002, handbal), 21941005 (Lamontagne-Lacasse 2011, volei),
//   39203909 (Arnaoutis 2024, handbal), 37892559 (Nowaczyk 2023, baschet), 36834047 (García-Sánchez 2023, handbal).
//   Citite azi, dar nefolosite: 35966022 (Vargas-Molina 2022: baschet sub 16 ani, fără placebo), 34905181 (Davis 2022), 40431449 (Chen 2025, cafeină la volei).
//   Din bibliotecă (SURSE-PUBMED.md): 28642676 (Jäger 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const SHORT = shortBox([
  'Baschetul, handbalul și voleiul cer sărituri și sprinturi scurte, repetate; de aici vine locul creatinei pe listă.',
  `La handbal și volei există studii controlate cu creatină (${pubmed('11828245', 'Izquierdo și colab., 2002')}; ${pubmed('21941005', 'Lamontagne-Lacasse și colab., 2011')}); la baschet, pe adulți, nu am găsit unul pe care să ne bazăm.`,
  `În studiul pe handbal (${pubmed('11828245', 'Izquierdo și colab., 2002')}), greutatea a urcat cu 0,6 kg în cinci zile de doze mari; la un sport cu sărituri, merită știut.`,
  'Înainte de pudre: 39 de handbaliști de elită mâncau, în medie, doar 2,8 g de carbohidrați pe kilogram pe zi.',
]);

const BODY = `<p><strong>Ca suplimente pentru baschet, handbal și volei au rost trei lucruri: creatina monohidrată, 3–5 g pe zi, pentru săriturile și sprinturile repetate, o proteină din zer când mâncarea nu acoperă necesarul și carbohidrați în zilele cu meciuri sau cu două antrenamente. Datele pe aceste sporturi sunt din grupuri mici și nu spun același lucru pentru toate trei.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce suplimente au rost la baschet, handbal și volei: răspunsul scurt</a></li>
  <li><a href="#trei-sporturi">Trei sporturi de sală, trei profiluri de efort</a></li>
  <li><a href="#creatina">Creatina: ce au măsurat studiile la handbal și volei</a></li>
  <li><a href="#greutate">Creatina, kilogramul în plus și săritura</a></li>
  <li><a href="#mancare">Mâncarea vine înaintea pudrelor</a></li>
  <li><a href="#proteine">Proteinele: câte îți trebuie</a></li>
  <li><a href="#bautura">Băutura de antrenament, juniori și control doping</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce suplimente au rost la baschet, handbal și volei: răspunsul scurt</h2>
<p>La sporturile de sală cu mingea au rost suplimentele legate de efortul exploziv repetat și de volumul de antrenament, nu cele pentru anduranță lungă.</p>
${table(['Supliment', 'Baschet', 'Handbal', 'Volei'], [
  ['Creatină monohidrată', 'fără studiu pe adulți citat aici', 'studiu controlat: forță și sprinturi repetate', 'studiu controlat: sărituri repetate la blocaj'],
  ['Proteină din zer', 'dacă nu ajungi din mâncare', 'dacă nu ajungi din mâncare', 'dacă nu ajungi din mâncare'],
  ['Carbohidrați de băut', 'meciuri dese, două antrenamente pe zi', 'la fel', 'turnee cu mai multe meciuri pe zi'],
])}

${productBox(CREA, 'Creatină monohidrată Creapure®, fără arome sau îndulcitori. Eticheta indică 3–5 g pe zi și suficiente lichide; nu se recomandă persoanelor cu vârsta sub 18 ani.', 'Vezi Creatina Creapure')}

<h2 id="trei-sporturi">Trei sporturi de sală, trei profiluri de efort</h2>
<p>Cele trei sporturi au în comun terenul mic și efortul în rafale, dar diferă prin contact și prin numărul de sărituri. La handbal, o recenzie sistematică a 17 studii, cu 1175 de jucători, a găsit o medie de aproximativ 3,7 km alergați pe meci. Pivoții au avut mult mai mult contact fizic decât interii și extremele, iar extremele au făcut cele mai multe contraatacuri (${pubmed('36834047', 'García-Sánchez și colab., 2023')}).</p>
<p>La volei nu există contact, dar blocajul și atacul înseamnă sărituri maxime repetate, cu pauze scurte. Baschetul le combină: sărituri, schimbări de direcție și contact sub panou.</p>

<h2 id="creatina">Creatina: ce au măsurat studiile la handbal și volei</h2>
<p>Creatina are cele mai multe date dintre suplimentele încercate la aceste sporturi, dar pe grupuri mici. Mențiunea autorizată spune: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}), la un consum zilnic de 3 g, pentru adulții care fac efort de mare intensitate.</p>
<p><strong>Handbal.</strong> La 19 handbaliști antrenați, cinci zile cu 20 g pe zi au crescut forța la semigenuflexiune cu 11% și numărul de repetări până la oboseală, iar primii 5 metri din șase sprinturi repetate de 15 m au fost parcurși cu 3% mai repede. Forța maximă la împins din culcat și alergarea de rezistență nu s-au schimbat (${pubmed('11828245', 'Izquierdo și colab., 2002')}).</p>
<p><strong>Volei.</strong> La voleibaliști de nivel universitar, patru săptămâni de creatină nu au dat un rezultat clar la săritura maximă de atac. La zece serii de câte zece sărituri de blocaj, înălțimea a fost cu 2,8% mai bună în seriile 3–6, efect descris de autori ca „probabil benefic”. Din 12 jucători, au rămas în analiză doar opt (${pubmed('21941005', 'Lamontagne-Lacasse și colab., 2011')}).</p>
<p><strong>Baschet.</strong> Nu am găsit un studiu controlat cu creatină pe baschetbaliști adulți pe care să ne bazăm, așa că nu promitem nimic în plus față de mențiunea de mai sus.</p>
<p>Dozele de început din studiile de mai sus sunt de câteva ori peste cele de pe etichetă. La <a href="/products/creatina-creapure">Creatina Creapure®</a>, doza zilnică este de 3–5 g, fără fază de încărcare obligatorie. Cum o iei, pas cu pas: <a href="/blogs/news/cum-se-ia-creatina">câte grame de creatină pe zi</a>.</p>

<h2 id="greutate">Creatina, kilogramul în plus și săritura</h2>
<p>Creatina poate urca puțin greutatea, iar la un sport în care îți ridici corpul de pe sol de zeci de ori pe meci, asta merită urmărit. În studiul pe handbaliști, greutatea medie a crescut de la 79,4 la 80 kg după cele cinci zile de doze mari (${pubmed('11828245', 'Izquierdo și colab., 2002')}); săritura măsurată după efort nu a avut de suferit.</p>
<p>Practic: începi în perioada de pregătire, nu în săptămâna unui meci important, și îți notezi greutatea. De unde vine apa în plus am explicat în <a href="/blogs/news/creatina-si-retentia-de-apa">creatina și retenția de apă</a>. Toate formatele sunt în colecția <a href="/collections/creatina">Creatină</a>.</p>

<h2 id="mancare">Mâncarea vine înaintea pudrelor</h2>
<p>Cea mai frecventă problemă la jucătorii de sală nu este lipsa unui supliment, ci farfuria. La 39 de handbaliști de elită, aportul mediu a fost de 2,8 g de carbohidrați și 1,51 g de proteine pe kilogram pe zi, iar autorii îl descriu ca inadecvat (${pubmed('39203909', 'Arnaoutis și colab., 2024')}). Datele vin dintr-o singură zi de jurnal alimentar.</p>
<p>La baschet, o recenzie sistematică a 72 de lucrări, cu 2581 de participanți, a găsit obiceiuri alimentare și de hidratare slabe, larg răspândite, și prea puține studii bune pentru recomandări specifice acestui sport (${pubmed('37892559', 'Nowaczyk și colab., 2023')}).</p>
<p>Când ai meci azi și mâine, carbohidrații de după contează. Mențiunea autorizată: „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată” (${REG}), la 4 g de glucide pe kilogram, din toate sursele, în primele 4–6 ore. Detalii în <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament</a>.</p>

<h2 id="proteine">Proteinele: câte îți trebuie</h2>
<p>Un jucător care se antrenează aproape zilnic are nevoie de aproximativ 1,4–2,0 g de proteine pe kilogram pe zi, în porții de 20–40 g (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
<p>O porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine la aroma Bourbon Vanilla. Proteinele contribuie la creșterea masei musculare și la menținerea ei (${REG}). O folosești când o masă rămâne fără carne, ouă sau lactate, nu peste o dietă care are deja destule.</p>

<h2 id="bautura">Băutura de antrenament, juniori și control doping</h2>
<p>La un antrenament de o oră în sală, apa ajunge; o băutură cu carbohidrați are rost la ședințele lungi sau când ai două într-o zi. O porție de 30 g de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a>, în 300–400 ml de apă, are 19,9 g de carbohidrați, 366 mg de sodiu și 2400 mg de creatină monohidrată. Dacă iei și creatină separat, aduni cantitățile.</p>
<p>La juniori, mesele, apa și somnul vin întâi: Prime Whey nu se recomandă copiilor, iar creatina nu se recomandă sub 18 ani. Dacă ești legitimat, întreabă medicul echipei înainte de orice supliment nou.</p>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(WHEY, 'Proteină din zer pentru zilele în care mâncarea nu ajunge: 24,4 g de proteine la 30 g de pudră (Bourbon Vanilla), 66 de porții în ambalajul de 2 kg.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru baschet, handbal sau volei?</h3>
<p>Pentru un adult recomandăm creatină monohidrată, 3–5 g pe zi, o proteină din zer dacă nu ajunge la proteine din mâncare și carbohidrați de băut la antrenamentele lungi sau la turnee.</p>
<h3>Este bună creatina pentru baschet?</h3>
<p>Mențiunea autorizată în UE, pentru eforturi succesive, scurte, de mare intensitate, la 3 g pe zi, se potrivește cu jocul. Un studiu controlat pe baschetbaliști adulți nu am găsit; cele citate aici sunt pe handbal și volei.</p>
<h3>Crește creatina detenta la volei?</h3>
<p>Într-un studiu mic, săritura maximă de atac nu s-a schimbat clar, dar înălțimea la săriturile de blocaj repetate a fost cu 2,8% mai bună în seriile din mijloc (${pubmed('21941005', 'Lamontagne-Lacasse și colab., 2011')}). Rezultatul vine de la opt jucători.</p>
<h3>Ce suplimente iau handbaliștii?</h3>
<p>Nu avem o statistică. Știm ce s-a măsurat: la handbal, cinci zile de creatină în doze mari au îmbunătățit forța picioarelor și primii metri ai sprinturilor repetate, dar nu și alergarea de rezistență (${pubmed('11828245', 'Izquierdo și colab., 2002')}).</p>`;

const SOURCES = sources([
  src('Izquierdo M și colab. Effects of creatine supplementation on muscle power, endurance, and sprint performance. Med Sci Sports Exerc. 2002;34(2):332-43.', '11828245', '10.1097/00005768-200202000-00023'),
  src('Lamontagne-Lacasse M și colab. Effect of creatine supplementation on jumping performance in elite volleyball players. Int J Sports Physiol Perform. 2011;6(4):525-33.', '21941005', '10.1123/ijspp.6.4.525'),
  src('García-Sánchez C și colab. Physical Demands during Official Competitions in Elite Handball: A Systematic Review. Int J Environ Res Public Health. 2023;20(4):3353.', '36834047', '10.3390/ijerph20043353'),
  src('Arnaoutis G și colab. Dietary Intake, Body Composition, and Nutritional Knowledge of Elite Handball Players. Nutrients. 2024;16(16):2773.', '39203909', '10.3390/nu16162773'),
  src('Nowaczyk PM și colab. Practical Application and Methodological Considerations on the Basics of Sports Nutrition in Basketball: A Comprehensive Systematic Review of Observational and Interventional Studies. Nutrients. 2023;15(20):4484.', '37892559', '10.3390/nu15204484'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cum-se-ia-creatina', title: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', summary: 'Doza zilnică, cu sau fără încărcare.' },
  { handle: 'carbohidrati-dupa-antrenament-refacerea-glicogenului', title: 'Carbohidrați după antrenament: cât și când mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-carbohidrati-dupa-antrenament-refacerea-glicogenului-din-sedinta-foto-sala-cluster-3.jpg?v=1795348942', summary: 'Când contează masa de după efort.' },
]);

const META = {
  handle: 'suplimente-pentru-baschet-handbal-volei',
  title: 'Suplimente pentru baschet, handbal și volei: ce are rost',
  seoTitle: 'Suplimente pentru baschet, handbal și volei: ce alegi',
  seoDesc: 'Suplimente pentru baschet, handbal și volei: ce arată studiile cu creatină la sărituri și sprinturi, câte proteine îți trebuie și când bei carbohidrați.',
  summary: 'Pentru baschet, handbal și volei au rost creatina monohidrată, 3–5 g pe zi, pentru săriturile și sprinturile repetate, o proteină din zer când mâncarea nu acoperă necesarul și carbohidrați în zilele cu meciuri sau cu două antrenamente. Studiile făcute pe aceste sporturi sunt mici: există date pe handbal și volei, dar nu și un studiu controlat pe baschetbaliști adulți.',
  keyword: 'suplimente pentru baschet',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-baschet-handbal-volei'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru baschet, handbal sau volei?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'doms', 'energie rapid', 'sursă de carbohidr', 'sursă de energ', 'cel mai bun', 'testat', 'nba', 'euroliga', 'sherbrooke'], ['cramp', 'reface', 'energie']);
