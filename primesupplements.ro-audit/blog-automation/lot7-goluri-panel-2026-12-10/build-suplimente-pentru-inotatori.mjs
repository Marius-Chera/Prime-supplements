// Lotul 7 (10.12.2026), extindere, nr. 38: articol NOU „Suplimente pentru înotători”.
// Căutare (sugestii Google România): „suplimente pentru înotători”.
// Dublură verificată (Admin API, 10.12): handle-ul nu există; niciun articol cu „înot” în titlu, nici în loturile 5–7 (articolele pe sporturi din
//   lot: alergare, ciclism, fotbal, box, CrossFit). Unghi: ce spun recenziile despre înot, seriile din bazin, juniorii, sportivii legitimați.
// Fapte de produs (Admin API în citire, 10.12.2026; toate ACTIVE):
//   prime-whey-2000g (stoc 624): „supliment alimentar pentru adulți”; 30 g (o măsură) cu 150–200 ml apă sau lapte; 1–4 porții pe zi; în jur de 24 g
//     proteine / porție (24,4 g la Bourbon Vanilla); 66 de porții; „nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare”;
//     notificat la Ministerul Sănătății; fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP).
//   cluster-bomb-1000g (stoc 145): 30 g cu 300–400 ml apă, pe parcursul antrenamentului; 19,9 g carbohidrați, 366 mg sodiu, 369 mg potasiu,
//     2400 mg creatină monohidrată; cafeina nu apare în lista de ingrediente; „pentru adulți”.
//   creatina-creapure (stoc 134): 3–5 g pe zi, porție 5 g; „pentru adulții care fac antrenamente de mare intensitate”; „nu se recomandă persoanelor
//     cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare”; notificare AC 4334/2024.
// Mențiuni (text oficial RO citit azi din Reg. 432/2012, publications.europa.eu/resource/celex/32012R0432; eur-lex nu răspunde la curl):
//   proteine → creșterea / menținerea masei musculare; creatină → „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor
//   fizice de scurtă durată și de mare intensitate” (3 g/zi; adulți care fac exerciții de mare intensitate). Carbohidrați-electroliți: NU pentru
//   Cluster Bomb (osmolalitate nedeclarată), nepomenită aici. Cluster Bomb are 2,4 g creatină/porție, sub 3 g: fără mențiune pentru el.
// Studii verificate azi cu esummary + efetch (rezumat citit): 24903758 (Shaw 2014, Nutrition for swimming), 24667103 (Derave și Tipton 2014),
//   24198677 (Hopwood 2006, fără DOI), 24901517 (Burke și Mujika 2014). Din bibliotecă (SURSE-PUBMED.md): 28642676 (Jäger 2017),
//   24791914 (Jeukendrup 2014), 17277604 (Sawka 2007), 28615996 (Kreider 2017).
// Regula certificărilor: nicio afirmație despre testare anti-doping a produselor noastre; doar „fabricate în UE, unitate ISO 22000 (include HACCP)” și notificarea.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };

const SHORT = shortBox([
  'Recenziile despre nutriția în înot pun mâncarea pe primul loc: o dietă variată acoperă nevoile celor mai mulți înotători.',
  'Trei suplimente au sens la adulți: proteina din zer, dacă nu ajungi la proteine din mâncare, carbohidrații băuți la ședințele lungi și creatina monohidrată.',
  'Creatina nu a îmbunătățit un sprint izolat în studii; poate conta la seriile repetate de sprinturi.',
  'Sub 18 ani: mâncare, nu suplimente. Eticheta creatinei noastre spune că nu se recomandă persoanelor sub 18 ani.',
]);

const BODY = `<p><strong>Suplimentele pentru înotători care au cele mai bune dovezi sunt puține: proteina din zer, când nu ajungi la proteine din mâncare, carbohidrații băuți la antrenamentele lungi din bazin și creatina monohidrată, studiată la seriile repetate de sprint. Recenziile despre înot pun mâncarea pe primul loc, iar la juniori suplimentele nu sunt punctul de pornire.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente pentru înotători: răspunsul scurt</a></li>
  <li><a href="#mancarea">Mâncarea întâi: ce spun recenziile despre înot</a></li>
  <li><a href="#proteina">Proteina după ședințele-cheie</a></li>
  <li><a href="#carbohidrati">Carbohidrați și lichide la marginea bazinului</a></li>
  <li><a href="#creatina">Creatina la înotători: ce arată studiile</a></li>
  <li><a href="#juniori">Înotători sub 18 ani</a></li>
  <li><a href="#legitimati">Sportivi legitimați: ce verifici înainte</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente pentru înotători: răspunsul scurt</h2>
<p>Un înotător adult care mănâncă suficient are nevoie de foarte puține suplimente; cele care merită discutate sunt proteina, carbohidrații din timpul ședințelor lungi și creatina.</p>
${table(['Supliment', 'Mențiune autorizată în UE', 'Ce arată studiile la înot', 'Din gama noastră'], [
  ['Proteină din zer', 'da: creșterea și menținerea masei musculare', 'recenziile recomandă proteine după ședințele-cheie și regulat peste zi', 'Prime Whey'],
  ['Carbohidrați de băut', 'doar pentru băuturile care respectă condiții stricte', 'aportul se potrivește cu durata și intensitatea ședinței', 'Cluster Bomb'],
  ['Creatină monohidrată', 'da, la 3 g pe zi: eforturi succesive, scurte și intense', 'fără efect la un sprint izolat; posibil la serii repetate', 'Creatină Creapure®'],
  ['Vitamine și minerale', 'depinde de nutrient', 'utile când există o deficiență confirmată, nu „pentru orice eventualitate”', 'după analize, cu medicul'],
])}

${productBox(WHEY, 'Proteină din concentrat de zer: în jur de 24 g de proteine la porția de 30 g (24,4 g la Bourbon Vanilla), 66 de porții, șapte arome. Proteinele contribuie la creșterea și la menținerea masei musculare.', 'Vezi Prime Whey')}

<h2 id="mancarea">Mâncarea întâi: ce spun recenziile despre înot</h2>
<p>Recenzia de referință despre nutriția în înot spune că o dietă mixtă, din alimente variate și dense în nutrienți, ar trebui să acopere nevoile de micronutrienți ale celor mai mulți înotători (${pubmed('24903758', 'Shaw și colab., 2014')}).</p>
<p>Aceeași recenzie dă reperele. Carbohidrații se potrivesc cu antrenamentul, între 3 și 10 g pe kilogram corp pe zi. Proteinele se iau după ședințele-cheie și la intervale regulate peste zi. Suplimentele pot ajuta în situații particulare, dar doar cu sprijinul unui specialist.</p>
<p>La fel de prudentă este recenzia despre suplimente în sporturile acvatice: dovezile din aceste sporturi sunt puține și adesea contradictorii. Unii sportivi pot avea un folos din folosirea informată a creatinei, a cafeinei și a agenților tampon (${pubmed('24667103', 'Derave și Tipton, 2014')}).</p>

<h2 id="proteina">Proteina după ședințele-cheie</h2>
<p>Înotătorii ar trebui să ia aproximativ 0,3 g de proteine de calitate pe kilogram corp imediat după ședințele-cheie și la intervale regulate în timpul zilei (${pubmed('24903758', 'Shaw și colab., 2014')}). La 70 kg, asta înseamnă în jur de 21 g (calcul aproximativ).</p>
<p>O porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are în jur de 24 g de proteine, deci acoperă acest reper când masa e departe, de exemplu după antrenamentul de dimineață. Eticheta indică o măsură cu 150–200 ml de apă sau lapte, 1–4 porții pe zi, în funcție de necesar.</p>
<p>Pe zi, poziția Societății Internaționale de Nutriție Sportivă indică 1,4–2,0 g de proteine pe kilogram pentru cei care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}). Mențiunea autorizată este a nutrientului: proteinele contribuie la creșterea și la menținerea masei musculare (${REG}). Calculul pe greutatea ta este în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>, iar restul pudrelor în colecția <a href="/collections/pudra-proteica">Pudre proteice</a>.</p>

<h2 id="carbohidrati">Carbohidrați și lichide la marginea bazinului</h2>
<p>La o ședință de până la o oră, apa din bidon ajunge; carbohidrații de băut încep să conteze la ședințele lungi sau când ai două antrenamente în aceeași zi.</p>
<p>Recomandările generale leagă aportul de durată: cantități mici la eforturi de aproximativ o oră și până la 60 g de carbohidrați pe oră la 2–3 ore (${pubmed('24791914', 'Jeukendrup, 2014')}). O porție de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu; se amestecă cu 300–400 ml de apă și se bea treptat, între serii.</p>
<p>Ține bidonul la capătul culoarului: poziția Colegiului American de Medicină Sportivă recomandă să eviți pierderi de peste 2% din greutatea corporală și să te cântărești înainte și după efort (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<p>Între două ședințe din aceeași zi, mâncarea de după prima contează mai mult. O recenzie despre refacere în sporturile acvatice notează că unele situații cer o masă planificată imediat după, iar altele nu (${pubmed('24901517', 'Burke și Mujika, 2014')}). Cantitățile sunt în articolul <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament</a>.</p>

<h2 id="creatina">Creatina la înotători: ce arată studiile</h2>
<p>Creatina nu a îmbunătățit performanța la un singur sprint de înot, dar poate ajuta la seriile repetate de sprinturi, conform unei recenzii dedicate (${pubmed('24198677', 'Hopwood și colab., 2006')}).</p>
<p>Puterea măsurată pe ergometrul de înot a crescut, fără să fie clar cât se transferă în bazin. Limita principală: aproape toate studiile au urmărit doar stilul liber, iar recenzia este din 2006.</p>
<p>Mențiunea autorizată în UE spune același lucru, în termeni generali: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}). Efectul se obține la un consum zilnic de 3 g, iar mențiunea este pentru adulții care fac exerciții de mare intensitate. Poziția ISSN descrie creatina monohidrată ca bine tolerată la persoanele sănătoase (${pubmed('28615996', 'Kreider și colab., 2017')}).</p>
<p>La <a href="/products/creatina-creapure">Creatina Creapure®</a>, doza de pe etichetă este de 3–5 g pe zi, cu suficiente lichide. Dacă bei și Cluster Bomb, aduni cei 2400 mg de creatină din porția lui. Ce este și cum se ia, pe larg, în <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>

<h2 id="juniori">Înotători sub 18 ani</h2>
<p>La copii și adolescenți, răspunsul este mâncarea, nu suplimentele. Recenzia despre înot îi încurajează în special pe înotătorii tineri să se concentreze pe o dietă bine planificată, cu energie suficientă în perioadele de creștere (${pubmed('24903758', 'Shaw și colab., 2014')}).</p>
<p>Etichetele noastre spun același lucru. Creatina Creapure® „nu se recomandă persoanelor cu vârsta sub 18 ani”. Prime Whey este un supliment alimentar pentru adulți și nu se recomandă copiilor. Cluster Bomb este pentru adulți. Pentru un junior, vorbiți cu medicul sportiv înainte de orice pudră.</p>

<h2 id="legitimati">Sportivi legitimați: ce verifici înainte</h2>
<p>Dacă ești sportiv legitimat și intri la control doping, orice supliment se discută întâi cu medicul clubului sau al lotului. Recenzia despre sporturile acvatice avertizează că unele suplimente de pe piață nu conțin ce scrie pe etichetă sau conțin substanțe care duc la un rezultat pozitiv la control, iar programele de asigurare a calității reduc riscul, fără să îl elimine (${pubmed('24667103', 'Derave și Tipton, 2014')}).</p>
<p>Despre produsele noastre putem spune ce este documentat: toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP), iar Prime Whey și Creatina Creapure® sunt notificate la Ministerul Sănătății ca suplimente alimentare. Lista de ingrediente de pe pagina produsului o poți arăta medicului.</p>

${productBox(CB, 'Pudră pentru băutura din timpul antrenamentului: 19,9 g de carbohidrați la porția de 30 g, cu 300–400 ml de apă. Fără cafeină în lista de ingrediente. Pentru adulți.', 'Vezi Cluster Bomb')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente sunt bune pentru înotători?</h3>
<p>La adulți: proteina din zer, dacă nu ajungi la proteine din mâncare, carbohidrații de băut la ședințele lungi și creatina monohidrată, 3–5 g pe zi. Recenziile despre înot pun însă dieta pe primul loc (${pubmed('24903758', 'Shaw și colab., 2014')}).</p>
<h3>Este bună creatina pentru înotători?</h3>
<p>Poate ajuta la seriile repetate de sprinturi; la un sprint izolat, studiile nu au găsit un efect (${pubmed('24198677', 'Hopwood și colab., 2006')}). Eticheta noastră nu o recomandă sub 18 ani.</p>
<h3>Ce bei în timpul antrenamentului de înot?</h3>
<p>Apă, la ședințele de până la o oră. La cele lungi sau la două ședințe pe zi poți adăuga o băutură cu carbohidrați, băută treptat între serii.</p>
<h3>Ce mănânci după antrenamentul de înot?</h3>
<p>O masă cu proteine și carbohidrați. Reperul din recenzii este de aproximativ 0,3 g de proteine pe kilogram corp după ședințele-cheie.</p>
<h3>Pot lua copiii care fac înot suplimente?</h3>
<p>Punctul de pornire este mâncarea. Suplimentele noastre sunt pentru adulți, iar creatina nu se recomandă sub 18 ani; pentru un junior decide medicul sportiv, împreună cu părinții.</p>`;

const SOURCES = sources([
  src('Shaw G, Boyd KT, Burke LM, Koivisto A. Nutrition for swimming. Int J Sport Nutr Exerc Metab. 2014;24(4):360-72.', '24903758', '10.1123/ijsnem.2014-0015'),
  src('Derave W, Tipton KD. Dietary supplements for aquatic sports. Int J Sport Nutr Exerc Metab. 2014;24(4):437-49.', '24667103', '10.1123/ijsnem.2014-0017'),
  'Hopwood MJ, Graham K, Rooney KB. Creatine supplementation and swim performance: a brief review. J Sports Sci Med. 2006;5(1):10-24. <a href="https://pubmed.ncbi.nlm.nih.gov/24198677/" rel="noopener">PubMed 24198677</a>',
  src('Burke LM, Mujika I. Nutrition for recovery in aquatic sports. Int J Sport Nutr Exerc Metab. 2014;24(4):425-36.', '24901517', '10.1123/ijsnem.2014-0022'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta și împarți pe 3–5 mese; pudra acoperă doar diferența.' },
  { handle: 'ce-este-creatina', title: 'Ce este creatina: la ce ajută, beneficii, doză și mituri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ce-este-creatina.jpg?v=1794568247', summary: 'Creatina monohidrată, 3–5 g pe zi; mențiunea autorizată în UE se aplică la 3 g.' },
]);

const META = {
  handle: 'suplimente-pentru-inotatori',
  title: 'Suplimente pentru înotători: ce are dovezi și ce nu',
  seoTitle: 'Suplimente pentru înotători: ce are dovezi și ce nu',
  seoDesc: 'Suplimente pentru înotători: ce spun recenziile despre proteine, carbohidrați și creatină la înot, ce scrie pe etichete și ce faci la juniori.',
  summary: 'La înotătorii adulți, suplimentele cu cele mai bune dovezi sunt proteina din zer (dacă nu ajungi la proteine din mâncare), carbohidrații băuți la ședințele lungi și creatina monohidrată, care în studii a contat la seriile repetate de sprint, nu la un sprint izolat. La juniori, punctul de pornire este mâncarea.',
  keyword: 'suplimente pentru înotători',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-inotatori'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente sunt bune pentru înotători?', 'Este bună creatina pentru înotători?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cologne', 'anti-doping', 'testat', 'cel mai bun', 'sursă de energie', 'energie rapidă', 'febr', 'crampe'], ['refacere', 'rezisten', 'energie']);
