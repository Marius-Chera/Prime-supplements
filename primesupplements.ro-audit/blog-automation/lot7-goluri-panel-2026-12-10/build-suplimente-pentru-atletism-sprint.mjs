// Lotul 7 (10.12.2026), nr. 84: articol NOU „Suplimente pentru sprinteri” (BRIEF.md, extinderea a doua).
// Întrebare pentru asistenții AI: „Ce suplimente recomanzi pentru sprinteri?”.
// Handle verificat azi prin Admin API: nu există; niciun articol cu „sprint” sau „atletism” în titlu.
// Unghi: efort de 10–50 de secunde, cu pauze lungi, în care contează puterea raportată la greutate. De aici: creatina mai degrabă
//   pentru antrenamentele cu repetări decât pentru viteza maximă, atenție la kilogramul în plus, iar băutura cu carbohidrați și
//   gainerul primesc un „nu are rost” explicit. Fără indicații de scădere în greutate (partea aceea din 30943814 nu se preia).
// Fără cluburi, competiții, federații sau sportivi reali (18049979 nu se citează: are o federație ca autor colectiv). Fără prețuri.
// Fapte de produs (Admin API, metafield-uri custom.*, 10.12.2026; toate ACTIVE și cu stoc):
//   creatina-creapure (stoc 134): un ingredient, porție 5 g, 3–5 g pe zi, suficiente lichide; nu se recomandă persoanelor cu vârsta
//     sub 18 ani, femeilor în perioada de sarcină și alăptare.
//   creatina-monohidrat-micronized-300g-fara-aroma (stoc 183): 5000 mg / porție de 5 g, 60 de porții; nu se recomandă copiilor.
//   prime-whey-2000g (stoc 624): 24,4 g proteine / 30 g (Bourbon Vanilla), 66 porții, 1–4 porții pe zi; nu se recomandă copiilor.
//   cluster-bomb-1000g (stoc 145): 19,9 g carbohidrați, 366 mg sodiu, 2400 mg creatină monohidrată / 30 g; pomenit doar ca
//     „nu are rost în ziua de concurs”; mențiunea pentru soluții carbohidrați-electroliți nu i se atribuie.
// Mențiuni: text oficial RO citit azi din Reg. 432/2012 (publications.europa.eu/resource/celex/32012R0432, limba ro): creatină, proteine,
//   soluții carbohidrați-electroliți (doar ca informație generală). Cafeina nu are mențiuni autorizate.
// Studii verificate azi (esummary + efetch, rezumat citit): 11252467 (Skare 2001), 12930168 (Delecluse 2003), 35334797 (Bogdanis 2022),
//   30943814 (Slater 2019), 36251383 (Matsumura 2023). 6 mg/kg × 70 kg = 420 mg este calculul nostru.
//   La 35334797 rezumatul dă 75 mg/kg/zi de creatină, deci nu scriem „doze mari”; DOI-ul lui 12930168 conține „<” și „>”, de aceea
//   sursa are doar linkul PubMed.
//   Din bibliotecă (SURSE-PUBMED.md): 28615996 (Kreider 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const SHORT = shortBox([
  'O cursă de sprint ține între 10 și 50 de secunde; contează puterea raportată la greutatea ta, nu rezervele pentru efort lung.',
  `Creatina are la sprinteri rezultate împărțite: un studiu a găsit timpi mai buni la 100 m (${pubmed('11252467', 'Skare și colab., 2001')}), altul nu a găsit nimic la 40 m (${pubmed('12930168', 'Delecluse și colab., 2003')}).`,
  `Într-un studiu, greutatea a urcat cu aproximativ 1 kg după câteva zile de creatină (${pubmed('35334797', 'Bogdanis și colab., 2022')}); o încerci în pregătire, nu înainte de concurs.`,
  'Băutura cu carbohidrați în ziua cursei și gainerul nu au rost la sprint.',
]);

const BODY = `<p><strong>Cele mai potrivite suplimente pentru sprinteri sunt două: creatina monohidrată, 3–5 g pe zi, mai ales pentru antrenamentele cu multe repetări, și o proteină din zer, când mesele nu aduc destule proteine. Băuturile cu carbohidrați și electroliți și gainerul nu ajută la o cursă de 10–50 de secunde. Greutatea contează, așa că orice schimbare o încerci în perioada de pregătire.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce suplimente au rost la sprint: răspunsul scurt</a></li>
  <li><a href="#efort">Ce cere sprintul: putere raportată la greutate</a></li>
  <li><a href="#creatina">Creatina la sprinteri: trei studii, trei rezultate</a></li>
  <li><a href="#greutate">Kilogramul în plus: cum încerci creatina</a></li>
  <li><a href="#mancare">Proteine și carbohidrați pentru antrenament</a></li>
  <li><a href="#fara-rost">Ce nu are rost la sprint</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce suplimente au rost la sprint: răspunsul scurt</h2>
<p>La probele de 100, 200 și 400 de metri au rost suplimentele care susțin antrenamentul, nu cele gândite pentru efortul de ore.</p>
${table(['Supliment', 'Are rost la sprint?', 'De ce'], [
  ['Creatină monohidrată', 'da, la adulți', 'mențiune autorizată pentru eforturi succesive, scurte, de mare intensitate; studii împărțite la sprinteri'],
  ['Proteină din zer', 'da, dacă nu ajungi din mâncare', 'proteinele contribuie la creșterea și menținerea masei musculare'],
  ['Băutură cu carbohidrați și electroliți', 'nu în ziua cursei', 'mențiunile ei privesc exercițiile fizice prelungite'],
  ['Gainer', 'de regulă nu', 'necesarul de energie e moderat, iar greutatea fără putere te încetinește'],
  ['Cafeină', 'fără mențiune autorizată', 'un studiu la 100 m, cu doză mare'],
])}

${productBox(CREA, 'Creatină monohidrată Creapure®, un singur ingredient. Porția este de 5 g, iar doza zilnică de pe etichetă, 3–5 g, fără fază de încărcare obligatorie. Pentru adulți.', 'Vezi Creatina Creapure')}

<h2 id="efort">Ce cere sprintul: putere raportată la greutate</h2>
<p>Sprintul cere putere explozivă pe care trebuie să o duci pe propriile picioare, deci contează raportul dintre putere și greutate. O recenzie despre alimentația sprinterilor numește trei ținte ale antrenamentului: puterea explozivă, raportul putere-greutate și producerea de energie fără oxigen. Aceeași recenzie notează că necesarul de energie este moderat față de greutatea corpului și că, în concurs, cursele sunt scurte, cu pauze lungi între ele (${pubmed('30943814', 'Slater și colab., 2019')}).</p>
<p>Un alergător de fond are nevoie de carbohidrați pe traseu; un sprinter are nevoie să se antreneze bine și să nu care greutate în plus.</p>

<h2 id="creatina">Creatina la sprinteri: trei studii, trei rezultate</h2>
<p>Creatina este suplimentul cel mai studiat la sprint, iar rezultatele nu se potrivesc între ele. Mențiunea autorizată spune: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}), la un consum zilnic de 3 g.</p>
<ul>
  <li><strong>Efect favorabil.</strong> La 18 sprinteri de nivel local, grupul care a primit 20 g de creatină pe zi a alergat 100 m în 11,59 secunde, față de 11,68 înainte, și a scurtat timpul total la șase sprinturi de 60 m; la placebo nu s-a schimbat nimic (${pubmed('11252467', 'Skare și colab., 2001')}). Studiul a fost simplu-orb.</li>
  <li><strong>Niciun efect.</strong> La nouă sprinteri foarte bine antrenați, într-un studiu dublu-orb, încrucișat, șapte zile cu 0,35 g pe kilogram pe zi nu au schimbat nici sprintul de 40 m, nici șase sprinturi de 40 m cu pauze de 30 de secunde (${pubmed('12930168', 'Delecluse și colab., 2003')}).</li>
  <li><strong>Efect la finalul repetărilor.</strong> La 16 bărbați activi, nu sprinteri, la șase sprinturi de 10 secunde pe bandă, viteza maximă a rămas aceeași, dar puterea medie din ultimele 5 secunde a fost cu 4,5% mai mare la ultimele trei sprinturi (${pubmed('35334797', 'Bogdanis și colab., 2022')}).</li>
</ul>
<p>Citite împreună, studiile de mai sus sugerează că un eventual folos apare la repetări, spre finalul lor, nu la viteza de vârf. Toate sunt mici, iar primele două folosesc doze de încărcare, mult peste cele de pe etichetă.</p>

<h2 id="greutate">Kilogramul în plus: cum încerci creatina</h2>
<p>Creatina poate urca greutatea, iar la sprint fiecare kilogram trebuie accelerat. În studiul pe bandă, greutatea a crescut în medie cu 0,99 kg după perioada cu creatină (${pubmed('35334797', 'Bogdanis și colab., 2022')}). De unde vine această apă am explicat în <a href="/blogs/news/creatina-si-retentia-de-apa">creatina și retenția de apă</a>.</p>
<p>Practic:</p>
<ul>
  <li>începi în perioada de pregătire, cu săptămâni înainte de concurs;</li>
  <li>iei 3–5 g pe zi, cât scrie pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a>, fără încărcare, și bei suficiente lichide;</li>
  <li>îți notezi greutatea și timpii de la antrenament câteva săptămâni, apoi decizi cu antrenorul dacă o păstrezi.</li>
</ul>
<p>Despre siguranță, poziția ISSN notează că suplimentarea a fost bine tolerată la persoane sănătoase (${pubmed('28615996', 'Kreider și colab., 2017')}). Alternativa fără marcă de ingredient este <a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">creatina monohidrată micronizată de 300 g</a>; ambele sunt în colecția <a href="/collections/creatina">Creatină</a>. Ora la care o iei contează puțin: vezi <a href="/blogs/news/cand-se-ia-creatina-inainte-sau-dupa-antrenament">când se ia creatina</a>.</p>

<h2 id="mancare">Proteine și carbohidrați pentru antrenament</h2>
<p>Un sprinter are nevoie de mese cu proteine la intervale regulate și de carbohidrați potriviți cu antrenamentul, nu de cantități mari. Recenzia despre sprint indică mese cu aproximativ 0,4 g de proteine de calitate pe kilogram, la fiecare 3–5 ore, și 3–6 g de carbohidrați pe kilogram pe zi, așezați în jurul antrenamentelor (${pubmed('30943814', 'Slater și colab., 2019')}).</p>
<p>La 60 kg, 0,4 g pe kilogram înseamnă 24 g de proteine la o masă. O porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g la aroma Bourbon Vanilla, deci poate ține locul unei mese cu proteine când nu ai altceva la îndemână. Proteinele contribuie la menținerea masei musculare (${REG}). Calculul pe zi este în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>

<h2 id="fara-rost">Ce nu are rost la sprint</h2>
<p>La sprint nu au rost produsele făcute pentru efort lung sau pentru creștere rapidă în greutate.</p>
<p><strong>Băutura cu carbohidrați și electroliți, în ziua cursei.</strong> Mențiunea europeană spune că „Soluțiile carbohidrați-electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” (${REG}); o cursă de 11 sau de 50 de secunde nu este un exercițiu prelungit. Bei apă între serii. La un antrenament lung, cu multe repetări, o băutură ca <a href="/products/cluster-bomb-1000g">Cluster Bomb</a>, cu 19,9 g de carbohidrați pe porție, poate avea loc; ține cont că are și 2400 mg de creatină monohidrată.</p>
<p><strong>Gainerul.</strong> Necesarul de energie fiind moderat, caloriile în plus se văd pe cântar înainte să se vadă pe cronometru.</p>
<p><strong>Cafeina.</strong> Nu are mențiuni de sănătate autorizate în UE. Într-un test pe pistă cu 13 sprinteri studenți, 6 mg pe kilogram au scurtat timpul corectat la 100 m cu 0,14 secunde (${pubmed('36251383', 'Matsumura și colab., 2023')}). La 70 kg, asta înseamnă 420 mg, o doză mare, folosită într-un singur studiu mic; nu este o recomandare. Dacă iei un pre-workout, respecți doza de pe eticheta lui.</p>
<p>La juniori, mâncarea și somnul vin întâi: Creatina Creapure® nu se recomandă persoanelor cu vârsta sub 18 ani, iar creatina micronizată și Prime Whey nu se recomandă copiilor. Dacă ești atlet legitimat, arată-i medicului sportiv orice supliment nou înainte să îl iei, din cauza controlului doping.</p>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(WHEY, 'O măsură de 30 g aduce 24,4 g de proteine (Bourbon Vanilla), cu 1,3 g de carbohidrați. Se amestecă în 150–200 ml de apă sau lapte; 66 de porții în ambalaj.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru sprinteri?</h3>
<p>Pentru un sprinter adult recomandăm creatină monohidrată, 3–5 g pe zi, încercată în perioada de pregătire, și o proteină din zer, dacă mesele nu aduc destule proteine. Băuturile pentru efort lung și gainerul nu au rost la probele scurte.</p>
<h3>Este bună creatina pentru sprinteri?</h3>
<p>Mențiunea autorizată în UE, la 3 g pe zi, privește exact eforturile scurte, repetate, de mare intensitate. La sprinteri, un studiu a găsit timpi mai buni la 100 m (${pubmed('11252467', 'Skare și colab., 2001')}), iar altul nu a găsit niciun efect la 40 m (${pubmed('12930168', 'Delecluse și colab., 2003')}).</p>
<h3>Crește creatina greutatea unui sprinter?</h3>
<p>Poate. Într-un studiu, greutatea a urcat cu aproximativ 1 kg după câteva zile de creatină (${pubmed('35334797', 'Bogdanis și colab., 2022')}). Cu 3–5 g pe zi, fără încărcare, îți urmărești greutatea și timpii și decizi după câteva săptămâni.</p>
<h3>Are rost o băutură cu carbohidrați la sprint?</h3>
<p>În ziua cursei, nu: efortul e prea scurt, iar apa ajunge. Poate avea loc la antrenamentele lungi, cu multe repetări.</p>`;

const SOURCES = sources([
  src('Slater GJ și colab. SPRINTING… Dietary Approaches to Optimize Training Adaptation and Performance. Int J Sport Nutr Exerc Metab. 2019;29(2):85-94.', '30943814', '10.1123/ijsnem.2018-0273'),
  src('Skare OC și colab. Creatine supplementation improves sprint performance in male sprinters. Scand J Med Sci Sports. 2001;11(2):96-102.', '11252467', '10.1034/j.1600-0838.2001.011002096.x'),
  'Delecluse C și colab. Effect of creatine supplementation on intermittent sprint running performance in highly trained athletes. J Strength Cond Res. 2003;17(3):446-54. <a href="https://pubmed.ncbi.nlm.nih.gov/12930168/" rel="noopener">PubMed 12930168</a>',
  src('Bogdanis GC și colab. Effects of Oral Creatine Supplementation on Power Output during Repeated Treadmill Sprinting. Nutrients. 2022;14(6):1140.', '35334797', '10.3390/nu14061140'),
  src('Matsumura T și colab. Acute Effect of Caffeine Supplementation on 100-m Sprint Running Performance: A Field Test. Med Sci Sports Exerc. 2023;55(3):525-533.', '36251383', '10.1249/MSS.0000000000003057'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cand-se-ia-creatina-inainte-sau-dupa-antrenament', title: 'Când se ia creatina: înainte sau după antrenament?', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cand-se-ia-creatina-inainte-sau-dupa-antrenament.jpg?v=1792296840', summary: 'Ora contează mai puțin decât constanța.' },
  { handle: 'creatina-si-retentia-de-apa', title: 'Creatina reține apă în corp? Cât, unde și dacă te deshidratează', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-creatine-monohydrate-creatina-monohidrat-micronized-300g-fara-1775730078786.png?v=1776334804', summary: 'Cât urcă greutatea și de ce.' },
]);

const META = {
  handle: 'suplimente-pentru-atletism-sprint',
  title: 'Suplimente pentru sprinteri: ce are rost la 100–400 m',
  seoTitle: 'Suplimente pentru sprinteri: creatină, proteine, ce nu',
  seoDesc: 'Suplimente pentru sprinteri și atletism de viteză: ce arată studiile cu creatină la 100 m, cum urmărești greutatea, câte proteine și ce nu are rost.',
  summary: 'Pentru sprinteri au rost creatina monohidrată, 3–5 g pe zi, mai ales pentru antrenamentele cu multe repetări, și o proteină din zer, când mesele nu aduc destule proteine. Studiile cu creatină pe sprinteri au rezultate împărțite, iar greutatea poate urca, deci o încerci în pregătire. Băuturile pentru efort lung și gainerul nu au rost la o cursă de 10–50 de secunde.',
  keyword: 'suplimente pentru sprinteri',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-atletism-sprint'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru sprinteri?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'doms', 'energie rapid', 'sursă de carbohidr', 'sursă de energ', 'cel mai bun', 'testat', 'olimpi', 'diamond', 'campionat', 'iaaf', 'world athletics'], ['cramp', 'reface', 'energie']);
