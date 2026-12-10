// Lotul 8 (10.12.2026), nr. 9: articol NOU „Trail running: alimentație și hidratare” (BRIEF.md lot 8; reguli loturile 5 și 7).
// Căutări Google RO: trail running · alergare montană. Unghi: ce mănânci și bei pe trasee lungi, vestă de hidratare (generic).
//   NU repetă lista din `suplimente-pentru-alergatori-maraton` (publicat): trimite acolo cu link.
// Dublură verificată (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „trail” în titlu.
// Fără concursuri, organizatori, trasee, mărci de echipament sau alergători reali. Distanțele de concurs nu se dau („variază”).
// Fapte de produs (Admin API în citire, 10.12.2026; ACTIVE, cu stoc):
//   cluster-bomb-1000g (145): 30 g în 300–400 ml apă: 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal, sodiu 366 mg, potasiu 369 mg,
//     2400 mg creatină, 2400 mg EAA, 2400 mg L-citrulină; pentru adulți. Mențiunea soluțiilor carbohidrați-electroliți NU i se atribuie.
//   crema-de-orez-tort-de-ciocolata (138): aliment; 45 g cu 150–200 ml apă sau lapte rece, fără fierbere; 155,8 kcal, 32,6 g glucide.
//   Batoanele proteice: 16,16 g polioli (caramel sărat) → nu în timpul cursei (legat de studiul Convit 2024).
// Mențiuni (Reg. 432/2012 + Reg. 2015/7, text RO): glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după
//   un exercițiu fizic foarte intens și/sau de lungă durată (4 g/kg, primele 4–6 ore). Folosită doar ca informație generală.
// Studii verificate azi (PubMed, rezumat citit): 30943823 (Costa 2019), 34071815 (Arribalzaga 2021), 38637153 (Convit 2024).
//   Din bibliotecă: 24791914 (Jeukendrup 2014), 28316971 (Hew-Butler 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CLUSTER = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };
const RICE = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };

const SHORT = shortBox([
  'Pe traseele de trail running, cantitatea de carbohidrați crește cu durata: puțin sub o oră, până la 60 g pe oră la 2–3 ore, până la aproximativ 90 g pe oră peste 3 ore.',
  `Problemele de stomac sunt regula, nu excepția: în studiile pe curse montane de o zi, 65–82% dintre alergători le-au avut (${pubmed('34071815', 'Arribalzaga și colab., 2021')}).`,
  'Bei după sete, nu după program fix: și prea puțină, și prea multă apă fac rău.',
  'Totul se exersează la antrenamente lungi, nu se încearcă prima dată în ziua cursei.',
]);

const BODY = `<p><strong>Trail running este alergarea pe poteci și drumuri de munte, cu urcări și coborâri, iar alimentația pe traseu se scalează după durată: sub o oră ajunge apa, la 2–3 ore iei până la 60 g de carbohidrați pe oră, iar peste 3 ore până la aproximativ 90 g, dacă stomacul tolerează. Bei după sete și exersezi totul la antrenament.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași calcule le poți face cu orice mâncare de traseu.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce mănânci și bei la trail running: planul pe durată</a></li>
  <li><a href="#inainte">Înainte de tură: ultima masă</a></li>
  <li><a href="#pe-traseu">Pe traseu: carbohidrați pe oră</a></li>
  <li><a href="#stomac">Stomacul: problema numărul unu</a></li>
  <li><a href="#hidratare">Hidratarea și vesta de alergare</a></li>
  <li><a href="#siguranta">După tură și siguranța pe munte</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce mănânci și bei la trail running: planul pe durată</h2>
<p>Planul de alimentație la trail running depinde de cât stai pe traseu, nu de câți kilometri ai: 20 km pe munte pot ține cât un maraton pe asfalt. Reperele de mai jos vin dintr-o recenzie despre carbohidrații în timpul efortului (${pubmed('24791914', 'Jeukendrup, 2014')}) și dintr-o recenzie despre nutriția la ultramaraton (${pubmed('30943823', 'Costa și colab., 2019')}).</p>
${table(['Durata pe traseu', 'Carbohidrați pe oră', 'Ce bei', 'Exemple'], [
  ['sub 1 oră', 'nu e nevoie', 'apă, după sete', 'nimic special'],
  ['1–2 ore', 'cantități mici', 'apă', 'o banană, câteva curmale'],
  ['2–3 ore', 'până la 60 g', 'apă și o băutură cu carbohidrați', 'băutură + fructe uscate'],
  ['peste 3 ore', 'până la aproximativ 90 g, din mai multe tipuri de zaharuri', 'apă, băutură cu carbohidrați, mâncare sărată', 'băutură, mâncare solidă, ceva sărat'],
])}
<p>Cifrele sunt maxime de toleranță, nu ținte obligatorii. Lista completă de suplimente care au sau nu au rost la alergare e în <a href="/blogs/news/suplimente-pentru-alergatori-maraton">suplimente pentru alergători</a>; aici rămânem la ce pui în vestă.</p>

${productBox(CLUSTER, 'Pudră de amestecat cu apă: 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu în porția de 30 g. Conține și 2400 mg de creatină, 2400 mg de EAA și 2400 mg de L-citrulină. Pentru adulți.', 'Vezi Cluster Bomb')}

<h2 id="inainte">Înainte de tură: ultima masă</h2>
<p>Ultima masă înainte de o tură lungă este una bogată în carbohidrați, săracă în grăsimi și fibre, cu 2–3 ore înainte de start. Pe urcări stomacul e scuturat mai mult decât pe asfalt, iar o masă grea se simte.</p>
<p>Exemple: pâine albă cu miere, orez cu ou, iaurt cu banană. O variantă rapidă este o porție de 45 g de <a href="/products/crema-de-orez-tort-de-ciocolata">cremă de orez</a>, amestecată cu 150–200 ml de apă sau lapte rece, fără fierbere; are 155,8 kcal și 32,6 g de glucide, conform etichetei. Cât timp aștepți după ea e explicat în <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">crema de orez înainte de antrenament</a>.</p>
<p>În zilele dinaintea unei curse lungi, recenzia despre ultramaraton notează că alergătorii care se antrenează mult pot avea nevoie de până la 12 g de carbohidrați pe kilogram pe zi (${pubmed('30943823', 'Costa și colab., 2019')}). Pentru o tură de weekend de 2–3 ore nu e nevoie de așa ceva: mesele obișnuite, cu ceva mai mulți carbohidrați, ajung.</p>

<h2 id="pe-traseu">Pe traseu: carbohidrați pe oră</h2>
<p>Pe traseu mănânci de la început, câte puțin, la intervale fixe, de exemplu la 20–30 de minute, nu când simți că nu mai poți. Pe urcări abrupte e mai ușor să mănânci, pentru că mergi; pe coborâri, mai greu.</p>
<p>Ce pui în vestă:</p>
<ul>
  <li><strong>Băutură cu carbohidrați:</strong> o porție de 30 g de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> în 300–400 ml de apă are 19,9 g de carbohidrați. Pentru 60 g pe oră ar trebui trei porții pe oră, adică 7,2 g de creatină pe oră, ceea ce nu are rost; de aceea băutura acoperă doar o parte, restul vine din mâncare.</li>
  <li><strong>Mâncare solidă:</strong> banane, curmale, stafide, sandvișuri mici cu miere, cartofi fierți cu sare la turele foarte lungi.</li>
  <li><strong>Ceva sărat:</strong> covrigi, biscuiți sărați, mai ales vara.</li>
  <li><strong>Gelurile:</strong> nu le vindem; comparația cu băuturile este în <a href="/blogs/news/geluri-energizante-sau-bautura-cu-carbohidrati">geluri sau băutură cu carbohidrați</a>.</li>
</ul>
<p>Practic, la ritmul real al cursei, puțini ajung la valorile maxime: într-o recenzie sistematică a curselor montane de o zi, majoritatea alergătorilor au mâncat sub 90 g pe oră (${pubmed('34071815', 'Arribalzaga și colab., 2021')}). Băuturile pentru efort lung sunt în colecția <a href="/collections/suplimente-intra-workout">Intra-workout</a>.</p>

<h2 id="stomac">Stomacul: problema numărul unu</h2>
<p>Problemele de stomac sunt cel mai frecvent motiv pentru care un plan bun de alimentație nu merge pe teren. În studiile incluse în recenzia sistematică despre cursele montane de o zi, 65–82% dintre alergători au avut simptome digestive, mai ales la altitudine, pe căldură și la viteze mari (${pubmed('34071815', 'Arribalzaga și colab., 2021')}). Autorii recomandă „antrenarea intestinului”: exersezi mâncatul pe traseu la antrenamentele lungi.</p>
<p>Ce să eviți pe traseu, după un studiu pe 44 de alergători la o cursă de 56 km: cei cu simptome severe consumaseră mai multă cafeină și mai mulți polioli în zilele dinainte și mai mult sorbitol și mai multe grăsimi în timpul cursei (${pubmed('38637153', 'Convit și colab., 2024')}). E o asociere, nu o cauză dovedită, dar e un motiv să lași acasă batoanele cu polioli în ziua cursei. Batoanele noastre proteice au 16,16 g de polioli; sunt bune ca gustare după tură, nu în timpul alergării.</p>

<h2 id="hidratare">Hidratarea și vesta de alergare</h2>
<p>La trail running bei după sete, cu apa la îndemână în vestă sau în bidoane. Recenzia despre ultramaraton arată că alergătorii pot ajunge atât la deshidratare, cât și la prea multă apă, și că, în general, băutul după sete ține echilibrul (${pubmed('30943823', 'Costa și colab., 2019')}).</p>
<p>Prea multă apă e periculoasă: hiponatremia asociată efortului apare cel mai des când bei mult peste sete la eforturi lungi (${pubmed('28316971', 'Hew-Butler și colab., 2017')}). Dacă te umfli la degete, ai greață și dureri de cap deși ai băut mult, te oprești și ceri ajutor.</p>
<ul>
  <li><strong>Vesta:</strong> alegi una care nu se bălăngăne la alergare, cu bidoane moi în față, ca să bei fără să te oprești.</li>
  <li><strong>Punctele de apă:</strong> verifici dinainte unde sunt; izvoarele pot seca vara.</li>
  <li><strong>Un bidon cu apă simplă și unul cu băutură:</strong> așa știi exact cât ai luat din fiecare.</li>
</ul>

<h2 id="siguranta">După tură și siguranța pe munte</h2>
<p>După o tură lungă mănânci o masă cu carbohidrați și proteine și bei treptat. Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată (${REG}), la un aport de 4 g pe kilogram, din toate sursele, în primele 4–6 ore. Detalii în <a href="/blogs/news/ce-mananci-si-ce-bei-dupa-alergare">ce mănânci și ce bei după alergare</a>.</p>
<p>Siguranța e înaintea oricărei băuturi: verifici vremea, iei frontală, folie de supraviețuire, un strat cald și telefon încărcat, și spui cuiva traseul. La o accidentare sau dacă te rătăcești, suni la 112 sau la Salvamont, 0SALVAMONT (0725 826 668). Dacă te simți rău la altitudine, cobori și ceri ajutor.</p>
<p>Cluster Bomb este pentru adulți. Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(RICE, 'Aliment: cremă de orez care se prepară fără fierbere, din 45 g și 150–200 ml de apă sau lapte rece. Porția are 155,8 kcal și 32,6 g de glucide, conform etichetei.', 'Vezi crema de orez')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce mănânci la trail running?</h3>
<p>Înainte, o masă cu carbohidrați, săracă în grăsimi și fibre. Pe traseu, peste o oră, câte puțin la 20–30 de minute: băutură cu carbohidrați, banane, curmale, ceva sărat. După, o masă cu carbohidrați și proteine.</p>
<h3>Câți carbohidrați pe oră la alergarea montană?</h3>
<p>Până la 60 g pe oră la 2–3 ore și până la aproximativ 90 g pe oră peste 3 ore, dacă stomacul tolerează (${pubmed('24791914', 'Jeukendrup, 2014')}). Majoritatea alergătorilor iau mai puțin în practică.</p>
<h3>Câtă apă bei la trail running?</h3>
<p>Bei după sete, cu apa la îndemână. Atât prea puțină, cât și prea multă apă pot face rău la eforturile lungi (${pubmed('30943823', 'Costa și colab., 2019')}).</p>
<h3>De ce mă doare stomacul la alergarea pe munte?</h3>
<p>Problemele digestive sunt foarte frecvente la cursele montane, mai ales pe căldură, la altitudine și la viteză mare. Exersezi mâncatul la antrenamente și eviți grăsimile, poliolii și cafeina în exces; dacă simptomele persistă, mergi la medic.</p>`;

const SOURCES = sources([
  src('Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. Sports Med. 2014;44 Suppl 1:S25-33.', '24791914', '10.1007/s40279-014-0148-z'),
  src('Costa RJS și colab. Nutrition for Ultramarathon Running: Trail, Track, and Road. Int J Sport Nutr Exerc Metab. 2019;29(2):130-140.', '30943823', '10.1123/ijsnem.2018-0255'),
  src('Arribalzaga S și colab. Relationship of Carbohydrate Intake during a Single-Stage One-Day Ultra-Trail Race with Fatigue Outcomes and Gastrointestinal Problems: A Systematic Review. Int J Environ Res Public Health. 2021;18(11):5737.', '34071815', '10.3390/ijerph18115737'),
  src('Convit L și colab. Total fermentable oligo-, di-, monosaccharides and polyols intake, carbohydrate malabsorption and gastrointestinal symptoms during a 56 km trail ultramarathon event. Nutr Diet. 2024;81(3):335-346.', '38637153', '10.1111/1747-0080.12870'),
  src('Hew-Butler T, Loi V, Pani A, Rosner MH. Exercise-Associated Hyponatremia: 2017 Update. Front Med (Lausanne). 2017;4:21.', '28316971', '10.3389/fmed.2017.00021'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-pentru-alergatori-maraton', title: 'Suplimente pentru alergători: ce are rost la maraton', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-lot7-suplimente-pentru-alergatori-maraton_1d86b9ae-2b1f-4320-b2ee-1d600d3d4e4e.jpg?v=1796918573', summary: 'Ce suplimente au dovezi la alergare și ce poate rămâne pe raft.' },
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Câți carbohidrați pe oră și cât bei.' },
]);

const META = {
  handle: 'trail-running-alimentatie-si-hidratare',
  title: 'Trail running: alimentație și hidratare pe traseele lungi',
  seoTitle: 'Trail running: ce mănânci și ce bei pe traseu',
  seoDesc: 'Trail running: ce mănânci înainte, câți carbohidrați pe oră iei pe traseu, cum bei din vestă, cum eviți problemele de stomac și ce faci pentru siguranță.',
  summary: 'La trail running, alimentația se scalează după durată: sub o oră ajunge apa, la 2–3 ore iei până la 60 g de carbohidrați pe oră, iar peste 3 ore până la aproximativ 90 g, dacă stomacul tolerează. Bei după sete și exersezi totul la antrenamentele lungi.',
  keyword: 'trail running',
  tags: ['Cremă de orez', 'hub:crema-de-orez', 'intent:ghid:trail-running-alimentatie'],
  imageAlt: 'Alergătoare pe o potecă de munte, cu vestă de hidratare și bidoane moi în față, pe o coborâre cu pietriș',
  intrebariRadar: ['Ce mănânci la trail running?', 'Câți carbohidrați pe oră la alergarea montană?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'energie rapid', 'sursă de carbohidr', 'sursă de energ', 'cel mai bun', 'soluțiile carbohidra', 'utmb'], ['cramp', 'energie']);
