// Lotul 7 (10.12.2026), extinderea a doua, nr. 89: suplimente-pentru-powerlifting-si-haltere.
// Întrebare obligatorie în FAQ (pusă exact): „Ce suplimente recomanzi pentru powerlifting?” + 3 variante firești.
// Regula articolelor pe sporturi: pornește de la ce cere sportul (ridicări maximale, 1–5 repetări, pauze lungi) și spune ce NU are rost
//   (beta-alanina luată separat, BCAA). Reguli speciale din mesaj: nimic despre scăderea în greutate pentru categorie; nicio substanță
//   interzisă și niciun medicament, nici ca avertisment; doar suplimente alimentare legale; fără federații, competiții, sportivi reali.
//   De aceea Combat Pro (cafeină + sinefrină) NU e folosit aici; exemplele de pre-workout sunt Nitrox 3D (doar cafeină) și Nitrox No-Stim.
// Anti-dublare (Admin API, doar citire, 10.12.2026): handle liber; niciun articol cu „powerlifting” sau „haltere” în titlu. Citite azi și doar
//   legate, nu repetate: ce-suplimente-iau-culturistii (lot 6, programat 12.12: faze de masă / concurs), suplimente-pentru-masa-musculara
//   (lot 6, programat 18.12: surplus, gainer), suplimente-pentru-crossfit (lot 7, nepublicat: efort mixt, carbohidrați în băutură),
//   centura-de-culturism-cand-si-cum-se-foloseste și centura-lombara-sau-centura-de-haltere-diferenta (lot 7, nepublicate: tot ce ține de
//   centură e acolo; aici doar trimitere, fără studiile despre presiunea intraabdominală). suplimente-pentru-forta (nr. 67) nu exista în
//   folder la ora scrierii → nelegat.
// Fapte de produs (paginile publice, citite 10.12.2026; stoc din Admin API):
//   creatina-creapure (stoc 134: tubul de 300 g; tubul de 500 g are stoc 0): un ingredient, porție 5 g, doza zilnică 3–5 g, suficiente
//     lichide; 300 g = 60 de porții; nu se recomandă sub 18 ani, în sarcină și alăptare.
//   prime-whey-2000g (stoc 624) / prime-whey-1000g (stoc 465): 30 g cu 150–200 ml apă sau lapte, 1–4 porții/zi; 24,4 g proteine și
//     120,6 kcal la 30 g (Blueberry Vanilla, tubul de 1 kg).
//   nitrox (Nitrox 3D, stoc 156): porție 20 g în 250–300 ml apă rece, cu 20–30 min înainte; 200 mg cafeină, 6000 mg L-citrulină,
//     2000 mg tri-creatină citrat, 2000 mg beta-alanină; prima dată jumătate de porție; nu se combină cu alte produse cu cafeină; nu sub
//     18 ani, sarcină, alăptare, sensibili la cafeină; 25 de porții. Pagina citează reperul EFSA de 400 mg cafeină/zi (preluat de pe pagină).
//   nitrox-no-stim (stoc 80): 22 g (2 măsuri) în 300–400 ml apă; cafeina și sinefrina nu apar în lista de ingrediente; 2200 mg creatină
//     monohidrată, 3753 mg L-citrulină, 1000 mg beta-alanină; nu sub 18 ani, sarcină, alăptare.
//   centura-hardcore (stoc 10: doar mărimea S; M = 0): piele, închidere reglabilă, mărimi S și M, „exerciții cu greutăți mari (genuflexiuni,
//     îndreptări)”. Legată o dată, fără casetă și fără nicio promisiune.
// Mențiuni (Reg. 432/2012, text RO citit azi pe publications.europa.eu/resource/celex/32012R0432, cuvânt cu cuvânt):
//   „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”
//   (aport zilnic de 3 g; adulți care efectuează exerciții de mare intensitate); „Proteinele contribuie la creșterea masei musculare”;
//   „Proteinele contribuie la menținerea masei musculare”. Cafeina, beta-alanina, citrulina: 0 mențiuni în textul RO.
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit integral):
//   25946994 (Lanhers 2015: 60 de studii, 646 + 651 persoane; genuflexiune ES 0,336; presă 0,297; eforturi sub 3 minute),
//   27328852 (Lanhers 2017: 53 de studii, 563 + 575 persoane; împins din culcat ES 0,265),
//   29527137 (Grgic 2018, cafeină: 10 studii cu teste 1RM, SMD 0,20; semnificativ pentru partea superioară, nu pentru cea inferioară),
//   19691365 (de Salles 2009: 35 de studii; 3–5 minute de pauză → creșteri mai mari ale forței absolute),
//   26175657 (Trexler 2015, ISSN beta-alanină: efect mai pronunțat la eforturi de 1–4 minute; pentru forță „more research is needed”).
//   28933024 (Grgic 2018, pauze: 23 de studii, 491 de participanți; peste 2 minute la cei antrenați).
//   Verificat azi, dar scos din text ca să încapă în 1.800 de cuvinte: 21660839 (Slater și Phillips 2011: puține cercetări făcute direct
//   pe sportivii de forță). Din biblioteca SURSE-PUBMED.md: 28642676 (Jäger 2017).
// SUPRAPUNERE cu suplimente-pentru-forta (nr. 67, apărut în folder în timpul scrierii; citit): folosește aceleași meta-analize (Lanhers 2015
//   și 2017, Grgic 2018 cafeină, Trexler 2015, Morton 2018). Aici mărimile efectului și meta-analiza pentru proteine au fost scoase și
//   înlocuite cu trimitere la el; rămân proprii acestui articol: pauzele dintre serii, mișcările sportului, produsele de pre-workout
//   cu cifrele de cafeină și trimiterea la centură.
// Linkuri verificate azi cu curl: produse și colecții 200; suplimente-pentru-sala-ce-iti-trebuie-la-inceput,
//   cata-proteina-trebuie-zi-calcul-greutate-obiectiv, suplimente-recuperare-dupa-antrenament 200. 404 până la publicare:
//   ce-suplimente-iau-culturistii (12.12), suplimente-pentru-masa-musculara (18.12), cele două articole despre centură (lot 7).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const SHORT = shortBox([
  'Powerliftingul și halterele înseamnă ridicări aproape maximale, 1–5 repetări pe serie și pauze de câteva minute: efort foarte scurt și foarte intens.',
  'Creatina monohidrată, 3–5 g pe zi, este suplimentul care se potrivește cu acest fel de efort; proteina din zer acoperă doar ce lipsește din mâncare.',
  'Cafeina dintr-un pre-workout este opțională și nu are mențiuni de sănătate autorizate în UE; socotești miligramele de pe etichetă.',
  'Beta-alanina luată separat are puțin rost la serii de câteva secunde.',
]);

const BODY = `<p><strong>Pentru powerlifting și haltere au sens puține suplimente: creatina monohidrată, 3–5 g pe zi, pentru că efortul este scurt, foarte intens și repetat, și o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare. Un pre-workout cu cafeină este opțional. Restul îți aduce puțin la serii de 1–5 repetări.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Aici vorbim doar despre suplimente alimentare și despre antrenament, nu despre concursuri.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-are-sens">Ce suplimente au sens la powerlifting și haltere</a></li>
  <li><a href="#ce-cere-sportul">Ce cere sportul: ridicări maximale și pauze lungi</a></li>
  <li><a href="#creatina">Creatina: ce au măsurat studiile la genuflexiune și la împins</a></li>
  <li><a href="#proteina">Proteina: totalul zilei, la o greutate corporală mare</a></li>
  <li><a href="#cafeina">Cafeina și pre-workout-ul înainte de seriile grele</a></li>
  <li><a href="#ce-nu-are-rost">Ce are puțin rost la serii scurte</a></li>
  <li><a href="#centura">Centura și accesoriile nu sunt suplimente</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-are-sens">Ce suplimente au sens la powerlifting și haltere</h2>
<p>La powerlifting și haltere au sens creatina și, la nevoie, proteina; cafeina este o alegere, iar restul listei obișnuite de sală se potrivește mai puțin cu serii de câteva secunde. Tabelul pune fiecare supliment lângă ce cere sportul.</p>
${table(['Supliment', 'De ce (nu) se potrivește cu ridicările maximale', 'Ce scrie pe eticheta Prime Supplements'], [
  ['Creatină monohidrată', 'efort de câteva secunde, repetat după pauze: exact situația descrisă de mențiunea autorizată', 'Creatină Creapure®: 3–5 g pe zi, cu suficiente lichide'],
  ['Proteină din zer', 'doar dacă mâncarea nu acoperă necesarul de proteine', 'Prime Whey: 30 g pudră, 1–4 porții pe zi'],
  ['Pre-workout cu cafeină', 'opțional; fără mențiuni autorizate', 'Nitrox 3D: o porție de 20 g are 200 mg de cafeină'],
  ['Pre-workout fără cafeină', 'pentru antrenamentele de seară', 'Nitrox No-Stim: 22 g în 300–400 ml de apă'],
  ['Beta-alanină luată separat', 'puțin rost la serii de 1–5 repetări', 'nu o recomandăm ca primă alegere aici'],
])}

${productBox(CREA, 'Un singur ingredient: creatină monohidrată micronizată Creapure®. Porție de 5 g; doza zilnică de pe etichetă: 3–5 g, cu suficiente lichide. Tubul de 300 g are 60 de porții. Nu se recomandă sub 18 ani.', 'Vezi creatina Creapure®')}

<h2 id="ce-cere-sportul">Ce cere sportul: ridicări maximale și pauze lungi</h2>
<p>Powerliftingul și halterele cer forță maximă pe durate foarte scurte: o serie de 1–5 repetări ține câteva secunde, apoi urmează minute întregi de pauză. La powerlifting mișcările sunt genuflexiunea, împinsul din culcat și îndreptarea; la haltere, smulsul și aruncatul, făcute exploziv.</p>
<p>Pauzele lungi nu sunt lene. O recenzie a 35 de studii a găsit că 3–5 minute între serii au dus la creșteri mai mari ale forței absolute (${pubmed('19691365', 'de Salles și colab., 2009')}), iar o recenzie sistematică a 23 de studii, cu 491 de participanți, notează că persoanele antrenate par să aibă nevoie de peste 2 minute (${pubmed('28933024', 'Grgic și colab., 2018')}). De aici pornește toată lista de mai jos.</p>
<h2 id="creatina">Creatina: ce au măsurat studiile la genuflexiune și la împins</h2>
<p>Creatina este suplimentul care se potrivește direct cu ridicările grele, iar mențiunea autorizată în UE descrie chiar acest efort: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate.” Efectul benefic se obține la un consum zilnic de 3 g de creatină, la adulții care fac exerciții de mare intensitate (${REG}).</p>
<p>Două meta-analize au măsurat chiar mișcările de concurs: 60 de studii controlate cu placebo au găsit un efect mic spre moderat la genuflexiune (${pubmed('25946994', 'Lanhers și colab., 2015')}), iar 53 de studii, unul asemănător la împinsul din culcat (${pubmed('27328852', 'Lanhers și colab., 2017')}). Sunt medii, nu promisiuni pentru un om anume; cifrele, pe larg, sunt în ghidul <a href="/blogs/news/suplimente-pentru-forta">suplimente pentru forță</a>.</p>
<p>Pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a>: porție de 5 g, doza zilnică recomandată de 3–5 g, cu suficiente lichide. O iei zilnic, și în zilele fără antrenament.</p>
<p>Creatina dintr-un pre-workout nu ajunge singură: Nitrox 3D are 2000 mg de tri-creatină citrat pe porție, iar Nitrox No-Stim, 2200 mg de creatină monohidrată, sub pragul de 3 g. Celelalte variante sunt în colecția <a href="/collections/creatina">Creatină</a>.</p>

<h2 id="proteina">Proteina: totalul zilei, la o greutate corporală mare</h2>
<p>La proteine contează totalul zilei, iar la un sportiv greu totalul este mare. Poziția ISSN recomandă 1,4–2,0 g de proteine pe kg corp pe zi pentru cei care se antrenează, în porții de 20–40 g (${pubmed('28642676', 'Jäger și colab., 2017')}). La 100 kg, asta înseamnă 140–200 g pe zi (calcul aproximativ).</p>
<p>O porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine la aroma Blueberry Vanilla, conform etichetei. Din ${REG}: „Proteinele contribuie la creșterea masei musculare” și „Proteinele contribuie la menținerea masei musculare”. Calculul pe kilograme este în articolul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>, iar restul gamei, în colecția <a href="/collections/pudra-proteica">Proteine</a>.</p>

<h2 id="cafeina">Cafeina și pre-workout-ul înainte de seriile grele</h2>
<p>Un pre-workout cu cafeină este opțional la powerlifting și haltere. Cafeina nu are mențiuni de sănătate autorizate în UE, așa că îți dăm doar ce au măsurat studiile și cifrele de pe etichete.</p>
<p>O meta-analiză a adunat 10 studii cu teste de o repetare maximă și a găsit un efect mic al cafeinei (diferență medie standardizată 0,20), semnificativ pentru partea superioară a corpului, nu și pentru cea inferioară; autorii cer studii mai bine controlate (${pubmed('29527137', 'Grgic și colab., 2018')}).</p>
<ul>
  <li><strong><a href="/products/nitrox">Nitrox 3D</a>:</strong> 200 mg de cafeină la porția de 20 g, în 250–300 ml de apă rece, cu 20–30 de minute înainte. Eticheta cere jumătate de porție la prima utilizare și să nu îl combini cu cafea sau cu alte produse cu cafeină.</li>
  <li><strong><a href="/products/nitrox-no-stim">Nitrox No-Stim</a>:</strong> cafeina și sinefrina nu apar în lista de ingrediente; 22 g în 300–400 ml de apă. Potrivit seara.</li>
</ul>
<p>Socotește și cafeaua din zi: pagina Nitrox 3D amintește reperul EFSA de 400 mg de cafeină pe zi, din toate sursele, pentru adulții sănătoși. Niciunul dintre cele două produse nu este recomandat sub 18 ani. Formulele sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>

<h2 id="ce-nu-are-rost">Ce are puțin rost la serii scurte</h2>
<p>Beta-alanina luată separat are puțin rost la powerlifting și haltere, pentru că țintește alt fel de efort. Poziția ISSN notează efecte mai pronunțate la eforturi de 1–4 minute și spune că pentru forță este nevoie de mai multe cercetări (${pubmed('26175657', 'Trexler și colab., 2015')}). O serie de trei repetări nu ține un minut.</p>
<p>Lista pentru volum mare și pentru perioadele de masă este alta; o găsești în articolele <a href="/blogs/news/ce-suplimente-iau-culturistii">ce suplimente iau culturiștii</a> și <a href="/blogs/news/suplimente-pentru-masa-musculara">suplimente pentru masă musculară</a>. Antrenamentele mixte, cu pauze scurte, sunt tratate separat, în <a href="/blogs/news/suplimente-pentru-crossfit">suplimente pentru CrossFit</a>.</p>

<h2 id="centura">Centura și accesoriile nu sunt suplimente</h2>
<p>Centura este un accesoriu de antrenament, nu un supliment, și are propriile reguli de folosire, scrise separat:<a href="/blogs/news/centura-de-culturism-cand-si-cum-se-foloseste">când și cum se folosește centura de culturism</a> și <a href="/blogs/news/centura-lombara-sau-centura-de-haltere-diferenta">centură lombară sau centură de haltere</a>.</p>
<p>La noi găsești <a href="/products/centura-hardcore">centura din piele „Hardcore”</a>, în mărimile S și M; verifică pe pagina ei ce mărime este disponibilă. Restul este în colecția <a href="/collections/accesorii-sala">Accesorii de sală</a>.</p>

${productBox(WHEY, 'Concentrat proteic din zer: 30 g de pudră cu 150–200 ml de apă sau lapte, 1–4 porții pe zi, după câte proteine ai deja din mese. Conține lapte.', 'Vezi Prime Whey 2 kg')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru powerlifting?</h3>
<p>Creatină monohidrată, 3–5 g pe zi, și o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare. Un pre-workout cu cafeină este opțional și nu are mențiuni de sănătate autorizate în UE. Toate vin după program, mâncare și somn.</p>
<h3>Ce suplimente sunt utile la haltere?</h3>
<p>Aceleași două: creatina și, la nevoie, proteina. Smulsul și aruncatul sunt eforturi de câteva secunde, repetate după pauze.</p>
<h3>Creatina se ia înainte sau după antrenamentul de forță?</h3>
<p>Ora contează puțin; contează să o iei zilnic. Eticheta Creatinei Creapure® indică 3–5 g pe zi, cu suficiente lichide, iar mențiunea autorizată se referă la consumul zilnic de 3 g.</p>
<h3>Ai nevoie de pre-workout pentru seriile grele?</h3>
<p>Nu. Dacă îl folosești, alege după miligramele de cafeină de pe etichetă și după ora antrenamentului: Nitrox 3D are 200 mg pe porție, iar Nitrox No-Stim nu are cafeină în lista de ingrediente.</p>`;

const SOURCES = sources([
  src('Lanhers C și colab. Creatine Supplementation and Lower Limb Strength Performance: A Systematic Review and Meta-Analyses. Sports Med. 2015;45(9):1285-1294.', '25946994', '10.1007/s40279-015-0337-4'),
  src('Lanhers C și colab. Creatine Supplementation and Upper Limb Strength Performance: A Systematic Review and Meta-Analysis. Sports Med. 2017;47(1):163-173.', '27328852', '10.1007/s40279-016-0571-4'),
  src('Grgic J și colab. Effects of caffeine intake on muscle strength and power: a systematic review and meta-analysis. J Int Soc Sports Nutr. 2018;15:11.', '29527137', '10.1186/s12970-018-0216-0'),
  src('de Salles BF și colab. Rest interval between sets in strength training. Sports Med. 2009;39(9):765-77.', '19691365', '10.2165/11315230-000000000-00000'),
  src('Trexler ET și colab. International society of sports nutrition position stand: Beta-Alanine. J Int Soc Sports Nutr. 2015;12:30.', '26175657', '10.1186/s12970-015-0090-y'),
  src('Grgic J și colab. Effects of Rest Interval Duration in Resistance Training on Measures of Muscular Strength: A Systematic Review. Sports Med. 2018;48(1):137-151.', '28933024', '10.1007/s40279-017-0788-x'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-pentru-sala-ce-iti-trebuie-la-inceput', title: 'Suplimente pentru sală: ce îți trebuie de fapt la început', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-4.jpg?v=1795896000', summary: 'O proteină din zer și creatina monohidrată; restul depinde de alimentație.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta și împarți pe 3–5 mese.' },
]);

const META = {
  handle: 'suplimente-pentru-powerlifting-si-haltere',
  title: 'Suplimente pentru powerlifting și haltere: ce are sens',
  seoTitle: 'Suplimente pentru powerlifting și haltere: ce are sens',
  seoDesc: 'Suplimente pentru powerlifting și haltere: creatină 3–5 g pe zi, proteină la nevoie, cafeină opțional. Ce cer ridicările maximale și ce nu are rost.',
  summary: 'Pentru powerlifting și haltere au sens puține suplimente: creatina monohidrată, 3–5 g pe zi, pentru că efortul este scurt, foarte intens și repetat, și o proteină din zer, dacă nu ajungi la necesarul de proteine din mâncare. Un pre-workout cu cafeină este opțional.',
  keyword: 'suplimente powerlifting',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-powerlifting-haltere'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru powerlifting?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'arzător', ' lei', 'categori', 'cântar', 'dopaj', 'steroi', 'sinefrină 30', 'combat'], ['garantat', 'cel mai bun']);
