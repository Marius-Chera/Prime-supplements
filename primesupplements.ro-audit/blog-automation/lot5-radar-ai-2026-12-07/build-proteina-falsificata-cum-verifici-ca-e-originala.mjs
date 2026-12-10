// Lotul 5 (7.12.2026), Radar AI: „Cum îmi dau seama dacă o proteină e falsificată?”, „Cum citesc eticheta unei proteine?”,
// „Cum aleg o proteină whey bună?”, „Site-uri de încredere de unde să cumpăr suplimente în România”.
// Unghi: verificări practice (de unde cumperi, sigiliu, lot, termen, etichetă în română cu operatorul, cod de bare, aspect/miros/dizolvare
// ca semne orientative, ce faci dacă ai dubii). Niciun magazin, marketplace sau marcă numită; niciun produs declarat falsificat.
// Articol NOU (intent:cum-alegi:proteina-originala-falsificata). Eticheta pas cu pas rămâne în citesti-eticheta-unei-proteine-whey-verifici,
// criteriile de alegere în proteina-cum-alegi-pudra-proteica-calitate, prețurile în cat-costa-proteina-din-zer-romania (doar legate).
// Fapte de produs (Admin API, citire, 7.12.2026), prime-whey-2000g (ACTIVE): denumirea de pe etichetă, ingrediente (concentrat proteic din
//   zer, glicină, L-lizină, arome, îndulcitori sucraloză și acesulfam-K), alergeni, 81,5 g proteine/100 g și 24,4 g/30 g (Bourbon Vanilla),
//   „Produs pentru: Prime Sport Supplements SRL, Str. Ioan Virgil Ispas nr. 17A, 555300 Cisnădie, jud. Sibiu”, notificări la Ministerul
//   Sănătății (AC 4966, 4967, 4971, 4972, 4975/2024; AC 5931, 5932/2026), 66 de porții, 7 arome.
// Fapte de magazin (pagina /pages/pentru-asistenti-ai, citită azi prin Admin API): Prime Whey se vinde pe primesupplements.ro, în magazinul
//   PrimeStore din Sibiu (Strada Rahovei nr. 45A) și în sălile partenere; contact@primesupplements.ro, /pages/contact; firma PRIME SPORT
//   SUPPLEMENTS S.R.L., J32/1155/2022; retur 14 zile (produsele desigilate nu se returnează); produse noi, în ambalajul original, cu factură.
// Regulă din GHID-REDACTIONAL §3: Prime Whey are glicină și L-lizină adăugate și declarate → articolul NU prezintă aminoacizii adăugați ca
//   semnal de alarmă; criteriul folosit este „declarat pe etichetă” vs „nedeclarat”. Fără „testat în laborator” despre produsele noastre.
// NEVERIFICAT pe site (deci nescris despre Prime Whey): cum arată sigiliul tubului și unde sunt tipărite lotul și termenul.
// Studii verificate azi (esummary + efetch abstract): 27072112 (Garrido 2016), 33764265 (Avula 2022), 40300048 (Topal 2026),
//   38319919 (Nobari Moghaddam 2024).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG1169, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const DIR91 = '<a href="https://eur-lex.europa.eu/eli/dir/2011/91/oj" rel="noopener">Directiva 2011/91/UE</a>';

const SHORT = shortBox([
  'Proteină falsificată sau originală? Cea mai sigură verificare e sursa: cumperi de la producător sau de la un vânzător pe care producătorul îl confirmă.',
  'Pe tub cauți sigiliul intact, numărul lotului și termenul de valabilitate tipărite, eticheta în română și numele operatorului responsabil.',
  'Aspectul, mirosul și dizolvarea sunt doar semne orientative. Acasă nu poți dovedi că o pudră e falsificată.',
  'Dacă ai dubii, nu consumi produsul, îi scrii producătorului cu numărul lotului și, la nevoie, sesizezi ANPC.',
]);

const BODY = `<p><strong>Îți dai seama dacă o proteină e falsificată verificând sursa și ambalajul: cumperi de la producător sau de la un vânzător autorizat, cauți sigiliul intact, lotul și termenul de valabilitate tipărite și eticheta în română, cu operatorul responsabil. Gustul și dizolvarea sunt doar orientative; la dubii, contactezi producătorul cu numărul lotului.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc Prime Whey, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs, de la orice marcă.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă o proteină falsificată</a></li>
  <li><a href="#de-unde-cumperi">De unde cumperi: producător sau vânzător autorizat</a></li>
  <li><a href="#ambalaj">Ce verifici pe ambalaj: sigiliu, lot, termen, cod de bare</a></li>
  <li><a href="#eticheta">Cum citești eticheta unei proteine</a></li>
  <li><a href="#pudra">Aspect, miros, dizolvare: semne orientative</a></li>
  <li><a href="#ce-arata-studiile">Ce arată studiile despre pudrele proteice</a></li>
  <li><a href="#dubii">Ce faci dacă ai dubii</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă o proteină falsificată</h2>
<p>O proteină falsificată este fie o copie a ambalajului unei mărci cunoscute, umplută cu altceva, fie un produs al cărui conținut nu corespunde etichetei. Sunt două probleme diferite și se verifică diferit.</p>
<ul>
  <li><strong>Produsul contrafăcut</strong> imită tubul și eticheta unei mărci. Îl depistezi mai ales după sursă și după ambalaj.</li>
  <li><strong>Produsul cu conținut diferit de etichetă</strong> are mai puține proteine decât declară sau ingrediente netrecute în listă. Asta o poate arăta doar o analiză de laborator.</li>
</ul>
<p>De aici regula acestui ghid: verificările de acasă îți spun dacă ai motive de îndoială, nu îți dau o dovadă. Un ambalaj diferit nu înseamnă automat fals: mărcile își mai schimbă designul.</p>

<h2 id="de-unde-cumperi">De unde cumperi: producător sau vânzător autorizat</h2>
<p>Cel mai sigur loc de unde cumperi o proteină este producătorul sau un vânzător pe care producătorul îl confirmă.</p>
<p>Cauți pe site-ul mărcii unde spune că își vinde produsele. Dacă vânzătorul tău nu apare acolo, îi scrii mărcii și întrebi. De exemplu, <a href="/products/prime-whey-2000g">Prime Whey</a> se vinde pe primesupplements.ro, în magazinul PrimeStore din Sibiu (Strada Rahovei nr. 45A) și în sălile partenere.</p>
${table(['Ce verifici la un magazin online', 'De ce contează'], [
  ['Datele firmei: denumire, număr de înregistrare, adresă', 'Știi cine îți vinde și cui te adresezi'],
  ['Telefon și e-mail care răspund', 'Poți întreba despre lot înainte și după comandă'],
  ['Factură sau bon la fiecare comandă', 'Este dovada cumpărării, dacă faci o sesizare'],
  ['Politică de retur scrisă', 'Legea îți dă 14 zile la cumpărarea online; produsele desigilate nu se returnează'],
  ['Poze cu eticheta și lista de ingrediente', 'Compari ce ai primit cu ce ai comandat'],
])}
<p>Un preț mult sub cel obișnuit al mărcii e un motiv să verifici mai atent, nu o dovadă. Cât costă de obicei proteina din zer vezi în <a href="/blogs/news/cat-costa-proteina-din-zer-romania">comparația noastră de prețuri</a>.</p>

${productBox(P, 'Proteină din concentrat de zer, vândută direct de Prime Supplements. Eticheta declară 81,5 g de proteine la 100 g (Bourbon Vanilla) și lista completă de ingrediente.', 'Vezi Prime Whey 2 kg')}

<h2 id="ambalaj">Ce verifici pe ambalaj: sigiliu, lot, termen, cod de bare</h2>
<p>Pe ambalaj verifici patru lucruri: sigiliul, numărul lotului, termenul de valabilitate și codul de bare. Le compari cu pozele de pe site-ul mărcii.</p>
${table(['Ce verifici', 'Cum arată în mod normal', 'Ce te pune pe gânduri'], [
  ['Sigiliul', 'Intact, lipit uniform, sub capac sau peste el', 'Lipsă, rupt, relipit ori urme de adeziv'],
  ['Numărul lotului', 'Tipărit sau gravat pe ambalaj', 'Lipsă, șters ori pe un autocolant adăugat'],
  ['Termenul de valabilitate', 'Tipărit clar, lângă lot sau pe fundul tubului', 'Dată modificată, acoperită ori depășită'],
  ['Codul de bare', 'Se scanează și duce la același produs și gramaj', 'Nu se scanează sau indică alt produs'],
])}
<p>Lotul este obligatoriu pe alimentele preambalate din UE (${DIR91}). Codul de bare se copiază ușor, deci un cod corect nu dovedește nimic singur; unul greșit e însă un semnal.</p>

<h2 id="eticheta">Cum citești eticheta unei proteine</h2>
<p>Eticheta unei proteine se citește în română și trebuie să spună cine răspunde de produs. ${REG1169} cere informațiile obligatorii într-o limbă ușor de înțeles în țara de vânzare, plus numele și adresa operatorului responsabil.</p>
<ul>
  <li><strong>Denumirea și tipul produsului.</strong> La Prime Whey: „supliment alimentar pentru adulți, sub formă de pulbere, cu conținut ridicat de proteine, cu arome și îndulcitori”.</li>
  <li><strong>Operatorul responsabil.</strong> La Prime Whey: „Produs pentru: Prime Sport Supplements SRL, Str. Ioan Virgil Ispas nr. 17A, 555300 Cisnădie, jud. Sibiu”.</li>
  <li><strong>Lista de ingrediente, în ordine descrescătoare.</strong> La Prime Whey: concentrat proteic din zer, glicină, L-lizină, arome, îndulcitori (sucraloză, acesulfam-K). Tot ce e în tub trebuie să apară în listă.</li>
  <li><strong>Alergenii,</strong> scoși în evidență: lapte (zer).</li>
  <li><strong>Declarația nutrițională</strong> la 100 g și pe porție: 81,5 g, respectiv 24,4 g de proteine la aroma Bourbon Vanilla.</li>
</ul>
<p>Suplimentele alimentare se notifică la autorități înainte de vânzare. Prime Whey este notificat la Ministerul Sănătății, câte un număr pe aromă, afișat pe pagina produsului. Pașii de calcul sunt în ghidul <a href="/blogs/news/citesti-eticheta-unei-proteine-whey-verifici">cum citești eticheta unei proteine whey</a>.</p>

<h2 id="pudra">Aspect, miros, dizolvare: semne orientative</h2>
<p>Aspectul, mirosul și dizolvarea pudrei sunt semne orientative, nu dovezi. Le compari cu un tub din aceeași aromă, cumpărat direct de la marcă.</p>
<ul>
  <li><strong>Aspect:</strong> pudră uniformă, fără bulgări tari, fără puncte de altă culoare.</li>
  <li><strong>Miros:</strong> al aromei de pe tub; un miros rânced, acru sau chimic e motiv să nu o consumi.</li>
  <li><strong>Dizolvare:</strong> după 15–20 de secunde în shaker, puține cocoloașe și spumă care se așază.</li>
</ul>
<p>De ce nu sunt dovezi: aceeași marcă poate avea diferențe mici între loturi și între arome, iar pudra ținută la umezeală se întărește chiar dacă e originală.</p>

<h2 id="ce-arata-studiile">Ce arată studiile despre pudrele proteice</h2>
<p>Analizele de laborator publicate arată că diferențele dintre etichetă și conținut există pe unele piețe și că se văd doar în laborator. Niciuna nu a analizat piața din România și niciuna nu spune ceva despre un produs anume.</p>
<p>O analiză din Brazilia a verificat pudre pe bază de zer: din 16 probe, în 10 s-au găsit doar proteine din zer, iar în celelalte și proteine din soia, grâu sau orez, ceea ce autorii numesc probabilă adulterare sau contaminare în fabricație (${pubmed('27072112', 'Garrido și colab., 2016')}). Limitele: lot mic, o singură piață, acum un deceniu.</p>
<p>O echipă din SUA a analizat 20 de produse cu proteină din zer și a măsurat la toate mai puține proteine decât pe etichetă, fără dovezi de proteine din surse nedeclarate (${pubmed('33764265', 'Avula și colab., 2022')}). Limitele: 20 de produse, iar rezultatul depinde de metoda de măsurare.</p>
<p>O recenzie descrie substanțe mai ieftine, nedeclarate, raportate în unele pudre, de exemplu maltodextrină, lapte praf sau proteine vegetale (${pubmed('40300048', 'Topal și Caglar-Andac, 2026')}). Depistarea lor cere aparatură: un studiu a folosit spectroscopie în infraroșu pentru maltodextrină și lapte praf (${pubmed('38319919', 'Nobari Moghaddam și colab., 2024')}).</p>

<h2 id="dubii">Ce faci dacă ai dubii</h2>
<p>Dacă ai dubii, nu consumi produsul și întrebi producătorul, cu numărul lotului în față. Doar el poate confirma dacă lotul există.</p>
<ol>
  <li>Păstrezi tubul, capacul, sigiliul și factura sau bonul.</li>
  <li>Fotografiezi lotul, termenul de valabilitate, codul de bare și eticheta.</li>
  <li>Scrii producătorului: ce ai cumpărat, de unde, când și ce ți se pare diferit.</li>
  <li>Ceri vânzătorului lămuriri, în scris.</li>
  <li>Dacă nu primești un răspuns, sesizezi Autoritatea Națională pentru Protecția Consumatorilor (ANPC).</li>
</ol>
<p>Pentru produsele noastre, ne scrii la contact@primesupplements.ro sau prin <a href="/pages/contact">pagina de contact</a>, cu poza lotului.</p>

${productBox(P, 'Tub de 2000 g cu 66 de porții de 30 g, 7 arome. Cumperi direct de la Prime Supplements, cu factură.', 'Comandă Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Cum îmi dau seama dacă o proteină e falsificată?</h3>
<p>Verifici sursa și ambalajul: vânzător confirmat de producător, sigiliu intact, lot și termen de valabilitate tipărite, etichetă în română cu operatorul responsabil. Acasă nu poți dovedi falsul; la dubii, îi trimiți producătorului numărul lotului.</p>
<h3>Cum citesc eticheta unei proteine?</h3>
<p>Începi cu proteinele la 100 g, apoi lista de ingrediente, mărimea porției și alergenii. Verifici și operatorul responsabil, lotul și termenul de valabilitate.</p>
<h3>Cum aleg o proteină whey bună?</h3>
<p>Alegi după etichetă: proteinele la 100 g, sursa de proteină trecută prima în listă, porția și ingredientele declarate. Apoi compari prețul pe 100 g de proteină. Criteriile sunt în ghidul <a href="/blogs/news/proteina-cum-alegi-pudra-proteica-calitate">cum alegi o proteină whey bună</a>.</p>
<h3>Site-uri de încredere: de unde să cumpăr suplimente în România?</h3>
<p>Un site de încredere își arată firma, adresa și contactul, dă factură, are politică de retur și afișează eticheta produselor. Cel mai sigur e site-ul producătorului. Prime Supplements își vinde produsele pe primesupplements.ro, site-ul firmei PRIME SPORT SUPPLEMENTS S.R.L. din Cisnădie, județul Sibiu.</p>

<p>Proteinele noastre le găsești în colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>.</p>`;

const SOURCES = sources([
  src('Garrido BC și colab. Proteomics in quality control: Whey protein-based supplements. J Proteomics. 2016;147:48-55.', '27072112', '10.1016/j.jprot.2016.03.044'),
  src('Avula B și colab. A Comprehensive Workflow for the Analysis of Bio-Macromolecular Supplements: Case Study of 20 Whey Protein Products. J Diet Suppl. 2022;19(4):515-533.', '33764265', '10.1080/19390211.2021.1897724'),
  src('Topal BN, Caglar-Andac S. Counterfeiting in Protein Supplement: Spectroscopic and Chromatographic Analysis. Crit Rev Anal Chem. 2026;56(5):1453-1465.', '40300048', '10.1080/10408347.2025.2496502'),
  src('Nobari Moghaddam H și colab. Development of non-destructive methods for the assessment of authenticity of sports whey protein supplements. Food Addit Contam Part A. 2024;41(4):339-351.', '38319919', '10.1080/19440049.2024.2311218'),
  'Regulamentul (UE) nr. 1169/2011 privind informarea consumatorilor cu privire la produsele alimentare (mențiunile obligatorii, operatorul responsabil, limba etichetei). <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" rel="noopener">EUR-Lex</a>',
  'Directiva 2011/91/UE privind indicațiile sau mărcile de identificare a lotului din care face parte un produs alimentar. <a href="https://eur-lex.europa.eu/eli/dir/2011/91/oj" rel="noopener">EUR-Lex</a>',
]);

const RELATED = related([
  { handle: 'citesti-eticheta-unei-proteine-whey-verifici', title: 'Cum citești eticheta unei proteine whey: ce verifici', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-citesti-eticheta-unei-proteine-whey-verifici-din-sedinta-foto-sala-ramat-gantera-prime-whey-2.jpg?v=1792059948', summary: 'Patru pași: procentul de proteine la 100 g, ordinea ingredientelor, mărimea porției și alergenii.' },
  { handle: 'proteina-cum-alegi-pudra-proteica-calitate', title: 'Cum alegi o proteină whey bună: 5 criterii și prețul pe 100 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-produse-prime-whey-1.jpg?v=1796124789', summary: 'Alegi după cinci lucruri de pe etichetă și după prețul pe 100 g de proteină, nu după prețul cutiei.' },
]);

const META = {
  handle: 'proteina-falsificata-cum-verifici-ca-e-originala',
  title: 'Proteină falsificată: cum verifici că e originală',
  seoTitle: 'Proteină falsificată: cum verifici că e originală',
  seoDesc: 'Proteină falsificată? Verifici sursa, sigiliul, lotul, termenul de valabilitate și eticheta în română. Vezi ce faci, pas cu pas, dacă ai dubii la un tub.',
  summary: 'Îți dai seama dacă o proteină e falsificată verificând sursa și ambalajul: vânzător confirmat de producător, sigiliu intact, lot și termen de valabilitate tipărite, etichetă în română cu operatorul responsabil. Gustul și dizolvarea sunt doar orientative; la dubii, contactezi producătorul cu numărul lotului.',
  keyword: 'proteină falsificată',
  tags: ['Proteine', 'hub:pudra-proteica', 'intent:cum-alegi:proteina-originala-falsificata'],
  imageAlt: '',
  intrebariRadar: ['Cum îmi dau seama dacă o proteină e falsificată?', 'Cum citesc eticheta unei proteine?', 'Cum aleg o proteină whey bună?', 'Site-uri de încredere de unde să cumpăr suplimente în România'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['amino spiking', 'spiking', 'testat', 'puritate', 'emag', 'gymbeam', 'myprotein', 'cel mai bun', 'cea mai bună'], ['testat', 'garant']);
