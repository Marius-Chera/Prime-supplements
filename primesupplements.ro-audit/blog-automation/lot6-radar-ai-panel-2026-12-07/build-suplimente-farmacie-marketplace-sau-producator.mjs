// Lotul 6 (7.12.2026), Radar AI – panel complet, N9: articol NOU „Suplimente din farmacie, marketplace sau de la producător”.
// Întrebările din Radar (2): prima e pusă exact în FAQ; a doua conține numele unui marketplace și e reformulată minim, fără nume
//   („Cumpăr suplimente de pe un marketplace sau direct de la producător?”), și în FAQ, și în META.intrebariRadar (regula „niciun nume
//   de concurent, magazin, farmacie sau marketplace”; la fel s-a procedat în lotul 5).
// Unghi (diferit de magazin-online-suplimente-cum-alegi-unul-de-incredere, lot 5, publicat): compară CANALELE (farmacie, magazin de
//   nutriție sportivă, marketplace, producător) la gamă, consiliere, cine e vânzătorul, trasabilitate și retur. NU reia lista de
//   verificat a unui magazin (firmă, recenzii, plată, preț); trimite la articolul existent pentru ea. Fără prețuri (link spre cat-costa…).
// Afirmațiile despre farmacii și marketplace-uri sunt generale și prudente („de regulă”); nu am verificat gama niciunei farmacii sau
//   platforme și nu numim niciuna. Nu afirmăm nicăieri unde se mai vând produsele noastre în afara canalelor de pe /pages/despre-noi.
// Fapte despre magazin (citite azi, 7.12.2026): /pages/despre-noi și /pages/pentru-asistenti-ai (online, PrimeStore Sibiu – Strada Rahovei
//   nr. 45A, săli partenere; produse noi, în ambalajul original, cu factură fiscală), /policies/refund-policy (14 zile; produsele sigilate
//   desigilate sunt exceptate), /pages/politica-de-livrare (curier, 1–3 zile lucrătoare). Pragul de transport gratuit NU e pomenit (fără sume în lei).
// Fapte de produs (Admin API, doar citire, 7.12.2026):
//   prime-whey-2000g ACTIVE: 66 de porții de 30 g, 24,4 g proteine/porție (Bourbon Vanilla), 1–4 porții pe zi.
//   vitamina-d3-k2 ACTIVE („Vitamina D3 + K2 – 80 capsule”): 100 µg (4000 UI) D3 + 100 µg K2 (MK-7) pe capsulă, o capsulă o dată la 2 zile,
//     conține soia (natto); atenționare: „dacă urmezi un tratament anticoagulant, discută cu medicul”. Numărul notificării NU e folosit
//     (același număr apare pe pagina magneziului bisglicinat – contradicție semnalată în raport).
//   creatina-creapure ACTIVE: porție 5 g, doza zilnică recomandată 3–5 g.
// Legislație citită azi (7.12.2026) în browser, în română:
//   legislatie.just.ro/Public/DetaliiDocument/240324 – Legea nr. 56/2021, forma consolidată: art. 1(5) (nu se aplică medicamentelor),
//     art. 3(1) (certificat de notificare), art. 4 (numai preambalat), art. 7(1)-(2) (denumirea; fără proprietăți de prevenire/tratare a bolilor).
//   EUR-Lex: Directiva 2002/46/CE art. 2(a); Reg. (UE) 2022/2065 art. 30(1) și (7) (trasabilitatea comercianților pe platforme);
//     Directiva 2011/83/UE art. 9(1) (14 zile la contractele la distanță); Reg. (UE) 432/2012 (rândurile vitamina D, proteine, creatină).
// PubMed (din biblioteca SURSE-PUBMED.md, reverificate azi cu esummary): 28642676 (Jäger 2017), 28698222 (Morton 2018), 28615996 (Kreider 2017).
// Mențiuni de sănătate (Reg. 432/2012, formularea oficială): proteinele – creșterea masei musculare; creatina – 3 g/zi; vitamina D – sistemul osos.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const W = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const D = { handle: 'vitamina-d3-k2', title: 'Vitamina D3 + K2 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_D3_K2_80cabs_front.jpg?v=1795913995' };

const eur = (eli, text) => `<a href="https://eur-lex.europa.eu/eli/${eli}/oj" rel="noopener">${text}</a>`;
const DIR46 = eur('dir/2002/46', 'Directiva 2002/46/CE');
const DSA = eur('reg/2022/2065', 'Regulamentul (UE) 2022/2065');
const DIR83 = eur('dir/2011/83', 'Directiva 2011/83/UE');
const L56_URL = 'https://legislatie.just.ro/Public/DetaliiDocument/240324';
const L56 = `<a href="${L56_URL}" rel="noopener">Legea nr. 56/2021</a>`;

const SHORT = shortBox([
  'Suplimente din farmacie sau din magazin de sport: legal, este același tip de produs oriunde îl cumperi, un aliment notificat, nu un medicament.',
  'Farmacia are farmacistul lângă tine. Magazinul de nutriție sportivă are gama pentru sală: proteine, creatină, aminoacizi.',
  'Pe un marketplace, primul lucru de verificat este cine vinde produsul, nu doar marca de pe cutie.',
  'La producător ai pagina completă a produsului și un singur interlocutor pentru lot, termen și retur.',
]);

const BODY = `<p><strong>Suplimentele din farmacie și cele din magazinele de nutriție sportivă intră sub aceeași lege: sunt alimente notificate, nu medicamente. Diferă gama, consilierea și cine răspunde de vânzare. Farmacia ajută la întrebări despre tratamente, magazinul de sport la proteine și creatină, iar la producător ai eticheta completă și un singur interlocutor.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care își vinde propriile suplimente, deci suntem parte interesată. De aceea articolul nu numește nicio farmacie și niciun marketplace și îți dă criterii pe care le poți verifica singur.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#comparatie">Farmacie, magazin de sport, marketplace, producător: comparația</a></li>
  <li><a href="#aceeasi-lege">Aceeași lege pe toate canalele</a></li>
  <li><a href="#farmacie">Farmacia: când are sens</a></li>
  <li><a href="#magazin-sport">Magazinul de nutriție sportivă: ce găsești în plus</a></li>
  <li><a href="#marketplace">Marketplace: verifică cine e vânzătorul</a></li>
  <li><a href="#producator">Direct de la producător: ce câștigi</a></li>
  <li><a href="#cum-alegi">Cum alegi canalul, în patru întrebări</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="comparatie">Farmacie, magazin de sport, marketplace sau producător: comparația</h2>
<p>Cele patru canale vând același tip de produs, dar diferă la gamă, la sfatul pe care îl primești și la cine răspunde dacă apare o problemă. Tabelul descrie situația obișnuită.</p>
${table(['Canal', 'Gama obișnuită', 'Sfatul pe care îl primești', 'Cine îți vinde', 'Ce verifici'], [
  ['O farmacie', 'vitamine, minerale, produse generale', 'farmacistul, inclusiv despre tratamente', 'farmacia', 'doza pe porție și avertismentele'],
  ['Un magazin de nutriție sportivă', 'proteine, creatină, aminoacizi, pre-workout', 'personal care cunoaște produsele pentru sală', 'magazinul', 'eticheta completă, în română'],
  ['Un marketplace', 'foarte largă, de la mulți vânzători', 'de regulă doar pagina produsului', 'platforma sau un comerciant terț', 'numele și adresa vânzătorului'],
  ['Producătorul', 'doar gama proprie', 'echipa care a făcut eticheta', 'firma care răspunde de produs', 'lotul, termenul, notificarea'],
])}

${productBox(W, 'Proteină din zer cumpărată direct de la marcă: eticheta completă pe pagina produsului, 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 66 de porții.', 'Vezi produsul')}

<h2 id="aceeasi-lege">Aceeași lege pe toate canalele</h2>
<p>Un supliment alimentar are aceleași obligații legale indiferent unde e vândut: este un produs alimentar care completează regimul alimentar (${DIR46}, articolul 2), nu un medicament. Faptul că stă pe raftul unei farmacii nu îi schimbă categoria.</p>
<ul>
  <li><strong>Notificarea.</strong> În România se pune pe piață doar pe baza certificatului de notificare (${L56}, articolul 3).</li>
  <li><strong>Ambalajul.</strong> Se vinde consumatorului numai preambalat (articolul 4). La vrac sau la plicuri fără etichetă nu ai ce verifica.</li>
  <li><strong>Ce nu are voie să promită.</strong> Eticheta și reclama nu pot atribui suplimentelor proprietăți de prevenire sau de tratare a bolilor (articolul 7). Regula e aceeași în farmacie, în magazin și online.</li>
</ul>
<p>Lista de verificat a unui magazin (firmă, recenzii, plată, livrare) este în ghidul <a href="/blogs/news/magazin-online-suplimente-cum-alegi-unul-de-incredere">cum alegi un magazin online de suplimente de încredere</a>.</p>

<h2 id="farmacie">Farmacia: când are sens</h2>
<p>Farmacia are sens când iei medicamente sau ai o afecțiune și vrei să întrebi un specialist înainte de a adăuga un supliment. Farmacistul îți poate spune dacă merită să discuți întâi cu medicul.</p>
<p>Un exemplu de pe eticheta noastră: <a href="/products/vitamina-d3-k2">Vitamina D3 + K2</a> are 100 µg (4000 UI) de vitamina D3 și 100 µg de vitamina K2 pe capsulă, iar la atenționări scrie că, dacă urmezi un tratament anticoagulant, discuți cu medicul. Vitamina D contribuie la menținerea sănătății sistemului osos (${REG}), dar o asemenea atenționare se lămurește cu un specialist. Avertismentul e pe etichetă oriunde ai cumpăra produsul.</p>
<p>Limita obișnuită a farmaciei, pentru cine merge la sală: gama de proteine la kilogram, creatină sau pre-workout este de regulă mică.</p>

<h2 id="magazin-sport">Magazinul de nutriție sportivă: ce găsești în plus</h2>
<p>Un magazin de nutriție sportivă are produsele și ambalajele gândite pentru antrenament: proteine la 1–2 kg, creatină pudră, aminoacizi, carbohidrați. Aici contează cantitățile pe porție.</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă recomandă 1,4–2,0 g de proteine pe kilogram pe zi celor care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}), iar o meta-analiză pe 49 de studii și 1.863 de participanți nu a găsit câștiguri suplimentare peste aproximativ 1,6 g/kg pe zi (${pubmed('28698222', 'Morton și colab., 2018')}). Proteinele contribuie la creșterea masei musculare (${REG}); un tub de <a href="/products/prime-whey-2000g">Prime Whey 2 kg</a> are 66 de porții de 30 g.</p>
<p>La creatină, forma monohidrat este cea mai studiată (${pubmed('28615996', 'Kreider și colab., 2017')}). Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate; efectul benefic se obține la un consum zilnic de 3 g de creatină (${REG}). Ce îți trebuie de fapt la început am scris în <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">suplimente pentru sală: ce îți trebuie la început</a>.</p>

<h2 id="marketplace">Marketplace: verifică cine e vânzătorul</h2>
<p>Pe un marketplace, același produs poate fi vândut de platformă, de producător sau de un comerciant terț, așa că primul lucru de verificat este vânzătorul. Marca de pe cutie îți spune cine a făcut produsul, nu cine ți-l trimite.</p>
<p>Ai un sprijin legal: platformele online care permit contracte la distanță trebuie să obțină de la comercianți numele, adresa, telefonul, e-mailul și numărul din registrul comerțului și să afișeze numele, adresa și numărul de înregistrare acolo unde e prezentat produsul (${DSA}, articolul 30). Caută rubrica „vândut de”.</p>
<ul>
  <li>Dacă vânzătorul este chiar producătorul sau un distribuitor pe care producătorul îl confirmă, ești în aceeași situație ca la magazinul lui.</li>
  <li>Dacă este un terț necunoscut, verifică la primire sigiliul, lotul, termenul și eticheta în română.</li>
  <li>Întreabă cine primește returul: platforma sau comerciantul.</li>
</ul>
<p>Prețurile se compară pe gramul de proteină sau pe porție, nu pe cutie; metoda este în analiza <a href="/blogs/news/cat-costa-proteina-din-zer-romania">cât costă proteina din zer în România</a>.</p>

<h2 id="producator">Direct de la producător: ce câștigi</h2>
<p>Direct de la producător câștigi informația completă și un singur interlocutor: firma care a pus eticheta este și cea care îți trimite produsul.</p>
<p>La Prime Supplements, pagina fiecărui produs are ingredientele, tabelul nutrițional, atenționările și notificarea. Produsele se găsesc pe primesupplements.ro, în magazinul PrimeStore din Sibiu (Strada Rahovei nr. 45A) și în sălile partenere; sunt noi, în ambalajul original, cu factură fiscală (pagina <a href="/pages/despre-noi">Despre noi</a>). Livrarea se face prin curier, de obicei în 1–3 zile lucrătoare.</p>
<p>Returul funcționează la fel pe orice canal online: la contractele la distanță ai 14 zile să te retragi (${DIR83}, articolul 9). În politica noastră de retur, produsele sigilate care au fost desigilate sunt exceptate, din motive de igienă. Într-un magazin fizic, regula celor 14 zile pentru contractele la distanță nu se aplică, așa că întrebi înainte.</p>

${productBox(D, 'Exemplu de etichetă cu atenționări clare: 100 µg (4000 UI) vitamina D3 și 100 µg vitamina K2 (MK-7) pe capsulă, o capsulă o dată la 2 zile. Conține soia.', 'Vezi produsul')}

<h2 id="cum-alegi">Cum alegi canalul, în patru întrebări</h2>
<p>Canalul potrivit depinde de ce cumperi și de câtă informație îți trebuie:</p>
<ol>
  <li><strong>Iei medicamente sau ai o afecțiune?</strong> Întreabă întâi medicul sau farmacistul, oriunde ai cumpăra apoi.</li>
  <li><strong>Cumperi pentru sală?</strong> Caută gama și formatele unui magazin de nutriție sportivă sau ale unui producător.</li>
  <li><strong>Știi cine îți vinde?</strong> Dacă nu găsești firma și adresa vânzătorului, alege alt canal.</li>
  <li><strong>Poți citi eticheta înainte de plată?</strong> Ingredientele, doza și atenționările trebuie să fie vizibile înainte de comandă.</li>
</ol>
<p>Gama noastră este în colecția <a href="/collections/suplimente-sala">Suplimente de sală</a>.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Suplimente din farmacie sau din magazin de nutriție sportivă?</h3>
<p>Legal, sunt același tip de produs: alimente notificate, nu medicamente. Alege farmacia când vrei sfatul farmacistului despre un tratament și magazinul de nutriție sportivă când cauți proteine, creatină sau aminoacizi în formate pentru sală.</p>
<h3>Cumpăr suplimente de pe un marketplace sau direct de la producător?</h3>
<p>Direct de la producător ai eticheta completă și un singur interlocutor pentru lot, termen și retur. Pe un marketplace poți compara mai multe mărci, dar verifică întâi cine este vânzătorul: platforma, producătorul sau un comerciant terț.</p>
<h3>Sunt suplimentele din farmacie medicamente?</h3>
<p>Nu. Un supliment alimentar rămâne un produs alimentar, oriunde ar fi vândut, iar eticheta lui nu poate promite prevenirea sau tratarea unei boli. Medicamentele au alt regim legal.</p>
<h3>Cum aflu cine vinde un supliment pe un marketplace?</h3>
<p>Platforma este obligată să afișeze numele, adresa și numărul de înregistrare al comerciantului acolo unde e prezentat produsul. Caută rubrica „vândut de”.</p>
<h3>Pot returna un supliment cumpărat online?</h3>
<p>La cumpărăturile online ai 14 zile să te retragi din contract. Citește însă politica de retur a vânzătorului: produsele sigilate care au fost desigilate sunt de regulă exceptate, din motive de igienă.</p>`;

const SOURCES = sources([
  `Legea nr. 56/2021 privind suplimentele alimentare, forma consolidată (articolele 1, 3, 4 și 7). <a href="${L56_URL}" rel="noopener">Portal Legislativ</a>`,
  'Directiva 2002/46/CE referitoare la apropierea legislațiilor statelor membre privind suplimentele alimentare (articolul 2). <a href="https://eur-lex.europa.eu/eli/dir/2002/46/oj" rel="noopener">EUR-Lex</a>',
  'Regulamentul (UE) 2022/2065 privind o piață unică pentru serviciile digitale (articolul 30, trasabilitatea comercianților). <a href="https://eur-lex.europa.eu/eli/reg/2022/2065/oj" rel="noopener">EUR-Lex</a>',
  'Directiva 2011/83/UE privind drepturile consumatorilor (articolul 9, dreptul de retragere). <a href="https://eur-lex.europa.eu/eli/dir/2011/83/oj" rel="noopener">EUR-Lex</a>',
  SRC_REG432,
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
]).replace('textul oficial al legislației UE', 'textul oficial al legislației (EUR-Lex, Portal Legislativ)');

const RELATED = related([
  { handle: 'magazin-online-suplimente-cum-alegi-unul-de-incredere', title: 'Magazin online de suplimente: cum alegi unul de încredere', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-cuplu-prime-whey-1.jpg?v=1796648356', summary: 'Lista de verificat înainte de comandă: firmă, etichetă, retur, plată și livrare.' },
  { handle: 'suplimente-pentru-sala-ce-iti-trebuie-la-inceput', title: 'Suplimente pentru sală: ce îți trebuie de fapt la început', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-4.jpg?v=1795896000', summary: 'Proteina din zer și creatina; restul depinde de alimentație.' },
]);

const META = {
  handle: 'suplimente-farmacie-marketplace-sau-producator',
  title: 'Suplimente din farmacie, marketplace sau de la producător',
  seoTitle: 'Suplimente din farmacie sau din magazin de sport?',
  seoDesc: 'Suplimente din farmacie sau din magazin de nutriție sportivă, de pe un marketplace sau de la producător: ce diferă la gamă, sfat, vânzător și retur.',
  summary: 'Suplimentele din farmacie și cele din magazinele de nutriție sportivă intră sub aceeași lege: sunt alimente notificate, nu medicamente. Diferă gama, consilierea și cine răspunde de vânzare; pe un marketplace verifici întâi cine este vânzătorul, iar la producător ai eticheta completă și un singur interlocutor.',
  keyword: 'suplimente din farmacie',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:comparatie:farmacie-marketplace-producator'],
  imageAlt: '',
  intrebariRadar: [
    'Suplimente din farmacie sau din magazin de nutriție sportivă?',
    'Cumpăr suplimente de pe un marketplace sau direct de la producător?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['gymbeam', 'myprotein', 'emag', 'catena', 'dona', 'sensiblu', 'help net', 'dr. max', 'fssc', 'renar', 'testat', 'amazon', ' lei ', ' lei.', ' lei,', ' ron '], ['cel mai bun', 'garantat', 'emag']);
