// Lotul 6 (7.12.2026), articol NOU pentru panelul Radarului AI, tema N10: ce-suplimente-iau-culturistii.
// Întrebări Radar: „Ce suplimente iau culturiștii profesioniști?”, „Ce suplimente recomandă antrenorii de culturism?”.
// Anti-canibalizare: handle-ul nu există (Admin API, 7.12.2026). Cel mai apropiat: suplimente-pentru-sala-ce-iti-trebuie-la-inceput
//   (începători: două suplimente, opționale, plan pe 3 luni). Aici: nivel avansat, pe faze (masă, pregătire de concurs, săptămâna de
//   concurs), cu cifrele din recenziile despre culturiști; articolul pentru începători e doar legat.
// Reguli speciale respectate: doar suplimente alimentare legale; nicio substanță interzisă, niciun medicament. Marius Chera apare doar
//   în caseta AUTHOR și prin linkul /pages/autor-marius-chera; singura frază atribuită lui e întrebarea citată de pe /pages/despre-noi
//   („ce suplimente le-aș da, fără compromis, sportivilor pe care îi pregătesc pentru scenă?”, citită azi). Niciun sportiv numit.
//   Sursa Hackett 2013 (PMID 22990567) a fost verificată și NU e folosită: rezumatul vorbește despre substanțe interzise.
// Fapte de produs (Admin API, doar citire, 7.12.2026, toate ACTIVE):
//   prime-whey-2000g: 30 g, 24,4 g proteine (Bourbon Vanilla), 1–4 porții/zi, 66 de porții; lapte.
//   creatina-creapure: creatină monohidrată micronizată (Creapure®), 3–5 g/zi; nu se recomandă sub 18 ani, în sarcină și alăptare.
//   crema-de-orez-fara-aroma: aliment; un ingredient (făină de orez pregelatinizată 100%); 45 g: 158,8 kcal, 35,1 g glucide, 3,6 g proteine.
//   cluster-bomb-1000g: 30 g cu 300–400 ml apă, în timpul antrenamentului; 19,9 g carbohidrați, 2400 mg EAA, 2400 mg creatină
//     monohidrată, 2400 mg L-citrulină; cafeina nu apare în lista de ingrediente.
//   eaa-aminoacizi-esentiali: 6 g (2 măsuri) = 5350 mg, opt aminoacizi esențiali (fără histidină), 1070 mg L-leucină; 1–3 porții/zi.
//   recovery-glutamin: 4000 mg L-glutamină Kyowa® per porție; o porție pe zi.
// Mențiuni (Reg. 432/2012): proteinele (creșterea / menținerea masei musculare), creatina (3 g/zi). Cafeina, beta-alanina, citrulina,
//   EAA, BCAA și glutamina nu au mențiuni autorizate: apar doar ca „ce notează recenziile”, fără efect promis și fără doze de cafeină.
// Studii verificate azi, 7.12.2026 (efetch, rezumat citit): 31247944 (Iraki 2019, perioada de masă: surplus ~10–20%, +0,25–0,5%/săpt.,
//   1,6–2,2 g/kg proteine, 0,40–0,55 g/kg pe masă, 3–6 mese, ≥3–5 g/kg carbohidrați, creatină 3–5 g/zi, cafeină, beta-alanină 3–5 g,
//   citrulină malat 8 g „might yield”), 24864135 (Helms 2014, pregătirea de concurs: 2,3–3,1 g/kg masă slabă proteine, 3–6 mese,
//   0,4–0,5 g/kg înainte și după antrenament; creatină monohidrată, cafeină, beta-alanină; deshidratarea și manipularea electroliților
//   pot fi periculoase), 34120635 (Escalante 2021, săptămâna de concurs: puține dovezi pentru practicile uzuale), 28852372 (Wolfe 2017),
//   18806122 (Gleeson 2008, glutamină), 28642676 (Jäger 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  'Culturiștii folosesc puține suplimente alimentare cu dovezi: proteină din zer, creatină monohidrată și carbohidrați ușor de digerat.',
  'Lista rămâne aceeași tot anul; se schimbă cantitățile, de la perioada de masă la pregătirea de concurs.',
  'Un antrenor de culturism pornește de la mâncare și de la doza de pe etichetă, nu de la numărul de produse.',
  'În săptămâna de concurs nu se introduce nimic nou.',
]);

const BODY = `<p><strong>Culturiștii folosesc în primul rând suplimente alimentare simple: proteină din zer, creatină monohidrată și carbohidrați ușor de digerat, la care unii adaugă aminoacizi esențiali, vitamine și minerale. Recenziile științifice despre culturism pun pe listă puține produse. Diferența față de un amator stă în disciplină: cantitățile se calculează pe kilogram corp și se schimbă de la o fază la alta.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, fondat de un antrenor de culturism, care vinde propriile suplimente. Vorbim doar despre suplimente alimentare. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-iau">Ce suplimente iau culturiștii</a></li>
  <li><a href="#masa">Ce se folosește în perioada de masă</a></li>
  <li><a href="#definire">Ce se schimbă în pregătirea de concurs</a></li>
  <li><a href="#saptamana-concurs">Săptămâna de concurs: nimic nou</a></li>
  <li><a href="#antrenor">Ce recomandă un antrenor de culturism</a></li>
  <li><a href="#putine-dovezi">Ce are puține dovezi: BCAA și glutamina</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-iau">Ce suplimente iau culturiștii</h2>
<p>Culturiștii iau, de regulă, proteină din zer, creatină monohidrată și carbohidrați ușor de digerat în jurul antrenamentului. Lista suplimentelor alimentare cu dovezi nu se lungește odată cu nivelul; crește doar rigoarea cu care sunt folosite.</p>
${table(['Supliment sau aliment', 'Ce notează recenziile despre culturism', 'Exemplu de pe eticheta Prime Supplements'], [
  ['Proteină din zer', 'ajută la atingerea necesarului de proteine, împărțit în 3–6 mese', 'Prime Whey: 30 g pudră, 24,4 g proteine (Bourbon Vanilla), 1–4 porții pe zi'],
  ['Creatină monohidrată', '3–5 g pe zi; apare și la masă, și în pregătirea de concurs', 'Creatină Creapure®: 3–5 g pe zi'],
  ['Carbohidrați ușor de digerat', 'cel puțin 3–5 g de carbohidrați pe kg corp pe zi, în perioada de masă', 'Prime Creamy Rice fără aromă: 45 g, 35,1 g glucide'],
  ['Băutură pentru timpul antrenamentului', 'carbohidrații acoperă cerințele de energie ale antrenamentului cu greutăți', 'Cluster Bomb: 30 g, 19,9 g carbohidrați, cu 300–400 ml de apă'],
  ['Aminoacizi esențiali', 'nu apar printre suplimentele reținute de recenzii; rămân opționali', 'EAA: 6 g, 5350 mg din opt aminoacizi esențiali'],
])}
<p>Dacă ești la început, lista e și mai scurtă: vezi <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">suplimente pentru sală: ce îți trebuie la început</a>.</p>

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine la porția de 30 g (Bourbon Vanilla), conform etichetei. 66 de porții în tub. Conține lapte.', 'Vezi Prime Whey')}

<h2 id="masa">Ce se folosește în perioada de masă</h2>
<p>În perioada de masă, suplimentele au un singur rol: te ajută să mănânci destul. O recenzie pentru culturiștii aflați între sezoane propune un surplus caloric de aproximativ 10–20% și o creștere în greutate de 0,25–0,5% pe săptămână, mai prudentă la avansați (${pubmed('31247944', 'Iraki și colab., 2019')}).</p>
<ul>
  <li><strong>Proteine:</strong> 1,6–2,2 g pe kg corp pe zi, câte 0,40–0,55 g/kg la o masă, în 3–6 mese. La 90 kg: 144–198 g pe zi (calcul aproximativ).</li>
  <li><strong>Carbohidrați:</strong> cel puțin 3–5 g pe kg corp pe zi. O porție de <a href="/products/crema-de-orez-fara-aroma">Prime Creamy Rice fără aromă</a> are 35,1 g de glucide și 158,8 kcal și se prepară fără fierbere.</li>
  <li><strong>Creatină monohidrată:</strong> 3–5 g pe zi.</li>
</ul>
<p>Aceeași recenzie notează că și cafeina, beta-alanina și citrulina malat ar putea avea efecte utile pentru culturiști. În UE, niciuna nu are o mențiune de sănătate autorizată, așa că nu promitem nimic în dreptul lor.</p>
<p>Din ${REG}: „Proteinele contribuie la creșterea masei musculare”.</p>

<h2 id="definire">Ce se schimbă în pregătirea de concurs</h2>
<p>În pregătirea de concurs, caloriile scad treptat, iar proteinele urcă, pentru ca masa musculară să fie păstrată. O recenzie despre pregătirea culturiștilor naturali recomandă 2,3–3,1 g de proteine pe kg de masă slabă pe zi, în 3–6 mese, cu 0,4–0,5 g/kg înainte și după antrenament (${pubmed('24864135', 'Helms și colab., 2014')}).</p>
<p>La 80 kg de masă slabă, asta înseamnă 184–248 g de proteine pe zi (calcul aproximativ). Aici pudra proteică e cea mai practică: multe proteine, puține calorii. Din ${REG}: „Proteinele contribuie la menținerea masei musculare”.</p>
<p>Dintre suplimentele populare, recenzia reține creatina monohidrată, cafeina și beta-alanina ca având efecte relevante în această fază; despre celelalte spune că nu au sau că mai trebuie studiate. Creatina rămâne deci pe listă tot anul.</p>
<p>Mențiunea autorizată în UE: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate.” Efectul benefic se obține la un consum zilnic de 3 g, la adulții care fac exerciții de mare intensitate (${REG}). Pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a>: 3–5 g pe zi, cu suficiente lichide.</p>

<h2 id="saptamana-concurs">Săptămâna de concurs: nimic nou</h2>
<p>În săptămâna de concurs nu se adaugă suplimente noi; se păstrează ce a fost deja testat în pregătire. O recenzie despre ultima săptămână dinaintea concursului notează că practicile obișnuite au foarte puține dovezi (${pubmed('34120635', 'Escalante și colab., 2021')}).</p>
<p>Recenzia despre pregătirea de concurs avertizează că deshidratarea și manipularea electroliților din ultimele zile pot fi periculoase și s-ar putea să nu îmbunătățească aspectul; încărcarea cu carbohidrați, dacă se face, se repetă dinainte și se evaluează individual (${pubmed('24864135', 'Helms și colab., 2014')}).</p>
<p>Practic: orice produs nou se încearcă în afara sezonului, niciodată în ultimele zile. Deciziile din această săptămână se iau împreună cu antrenorul și, la nevoie, cu medicul.</p>

<h2 id="antrenor">Ce recomandă un antrenor de culturism</h2>
<p>Un antrenor de culturism recomandă puține suplimente și pornește de la mâncare: întâi planul alimentar, apoi produsele care acoperă ce lipsește. Prime Supplements a pornit de la o întrebare pe care fondatorul, antrenorul de culturism <a href="/pages/autor-marius-chera">Marius Chera</a>, și-o punea: „ce suplimente le-aș da, fără compromis, sportivilor pe care îi pregătesc pentru scenă?”.</p>
<p>Criteriile după care sunt făcute formulele noastre le poți aplica oricărui produs:</p>
<ul>
  <li><strong>Ingrediente cu rol clar</strong> și cât mai puțini excipienți.</li>
  <li><strong>Doze pe care le citești pe etichetă</strong>, per porție, nu amestecuri fără cantități.</li>
  <li><strong>Ingrediente cu marcă verificabilă</strong>, de exemplu Creapure® la creatină sau Cluster Dextrin™ în <a href="/products/cluster-bomb-1000g">Cluster Bomb</a>.</li>
  <li><strong>Un gust pe care îl poți bea zilnic</strong>, pentru că un supliment luat neregulat nu ajută.</li>
</ul>
<p>Atenție la suma dozelor: o porție de Cluster Bomb are deja 2400 mg de creatină monohidrată și 2400 mg de L-citrulină. Dacă iei și creatină separat, adună cantitățile. Când are sens o astfel de băutură: <a href="/blogs/news/ce-este-intra-workout">ce este intra-workout</a>. Toată gama e în colecția <a href="/collections/suplimente-sala">Suplimente de sală</a>.</p>

<h2 id="putine-dovezi">Ce are puține dovezi: BCAA și glutamina</h2>
<p>BCAA și glutamina sunt populare în culturism, dar studiile le susțin slab la cei care mănâncă destulă proteină. Niciunul nu are o mențiune de sănătate autorizată în UE.</p>
<ul>
  <li><strong>BCAA:</strong> o recenzie conchide că BCAA luați singuri nu susțin un răspuns anabolic la oameni, pentru că lipsesc ceilalți aminoacizi esențiali (${pubmed('28852372', 'Wolfe, 2017')}). De aceea, cine vrea aminoacizi alege mai degrabă <a href="/products/eaa-aminoacizi-esentiali">EAA</a>: 5350 mg din opt aminoacizi esențiali la porția de 6 g, dintre care 1070 mg L-leucină.</li>
  <li><strong>Glutamină:</strong> sportivii primesc deja multă glutamină din proteine, iar motivele obișnuite pentru suplimentare au primit puțin sprijin în studiile controlate pe oameni sănătoși, bine hrăniți (${pubmed('18806122', 'Gleeson, 2008')}). <a href="/products/recovery-glutamin">Recovery Glutamin</a> are 4000 mg de L-glutamină Kyowa® pe porție, o porție pe zi; o alegi din preferință, nu ca piesă obligatorie.</li>
</ul>

${productBox(CREA, 'Un singur ingredient: creatină monohidrată Creapure®, fără arome sau îndulcitori. 3–5 g pe zi; tub de 300 g (60 de porții) sau de 500 g (100 de porții).', 'Vezi creatina Creapure®')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente iau culturiștii profesioniști?</h3>
<p>Ca suplimente alimentare, aceleași produse de bază: proteină din zer, creatină monohidrată, carbohidrați ușor de digerat și, opțional, aminoacizi esențiali, vitamine și minerale. Recenziile despre culturism rețin puține suplimente cu dovezi. La nivel înalt diferă precizia: cantitățile se calculează pe kilogram corp și se ajustează pe faze.</p>
<h3>Ce suplimente recomandă antrenorii de culturism?</h3>
<p>Puține, și abia după ce planul alimentar e pus la punct: o proteină din zer pentru necesarul de proteine, creatină monohidrată 3–5 g pe zi și carbohidrați ușor de digerat în jurul antrenamentului. Restul se adaugă doar cu un motiv clar și cu doza citită pe etichetă.</p>
<h3>Câtă proteină mănâncă un culturist pe zi?</h3>
<p>Recenziile indică 1,6–2,2 g pe kg corp pe zi în perioada de masă (${pubmed('31247944', 'Iraki și colab., 2019')}) și 2,3–3,1 g pe kg de masă slabă în pregătirea de concurs (${pubmed('24864135', 'Helms și colab., 2014')}). Pentru majoritatea celor care se antrenează ajung 1,4–2,0 g/kg (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
<h3>Culturiștii iau creatină tot anul?</h3>
<p>Creatina monohidrată apare atât în recomandările pentru perioada de masă, cât și în cele pentru pregătirea de concurs. Doza de pe eticheta noastră este de 3–5 g pe zi, la adulți.</p>
<h3>Au nevoie culturiștii de BCAA?</h3>
<p>Nu neapărat. Dacă necesarul de proteine e acoperit din mâncare și din pudră proteică, BCAA adaugă puțin, pentru că proteina completă îi conține deja.</p>`;

const SOURCES = sources([
  src('Iraki J și colab. Nutrition Recommendations for Bodybuilders in the Off-Season: A Narrative Review. Sports (Basel). 2019;7(7):154.', '31247944', '10.3390/sports7070154'),
  src('Helms ER, Aragon AA, Fitschen PJ. Evidence-based recommendations for natural bodybuilding contest preparation: nutrition and supplementation. J Int Soc Sports Nutr. 2014;11:20.', '24864135', '10.1186/1550-2783-11-20'),
  src('Escalante G și colab. Peak week recommendations for bodybuilders: an evidence based approach. BMC Sports Sci Med Rehabil. 2021;13(1):68.', '34120635', '10.1186/s13102-021-00296-y'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Wolfe RR. Branched-chain amino acids and muscle protein synthesis in humans: myth or reality? J Int Soc Sports Nutr. 2017;14:30.', '28852372', '10.1186/s12970-017-0184-9'),
  src('Gleeson M. Dosing and efficacy of glutamine supplementation in human exercise and sport training. J Nutr. 2008;138(10):2045S-2049S.', '18806122', '10.1093/jn/138.10.2045S'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-pentru-sala-ce-iti-trebuie-la-inceput', title: 'Suplimente pentru sală: ce îți trebuie de fapt la început', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-4.jpg?v=1795896000', summary: 'Lista scurtă pentru primele luni de sală.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Calculul pe greutate, pas cu pas.' },
]);

const META = {
  handle: 'ce-suplimente-iau-culturistii',
  title: 'Ce suplimente iau culturiștii și ce recomandă un antrenor',
  seoTitle: 'Ce suplimente iau culturiștii: masă și concurs',
  seoDesc: 'Ce suplimente iau culturiștii, pe faze: proteină din zer, creatină monohidrată și carbohidrați, cu cifrele din recenzii și dozele de pe etichetă.',
  summary: 'Culturiștii folosesc în primul rând suplimente alimentare simple: proteină din zer, creatină monohidrată și carbohidrați ușor de digerat, la care unii adaugă aminoacizi esențiali, vitamine și minerale. Lista rămâne aceeași tot anul; se schimbă cantitățile, de la perioada de masă la pregătirea de concurs.',
  keyword: 'suplimente culturism',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-culturisti'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente iau culturiștii profesioniști?', 'Ce suplimente recomandă antrenorii de culturism?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'steroi', 'anaboliz', 'dopa', 'hormon', 'diuretic', 'medicament ', 'ifbb pro', 'nutriționist', ' lei'], ['garantat', 'steroi']);
