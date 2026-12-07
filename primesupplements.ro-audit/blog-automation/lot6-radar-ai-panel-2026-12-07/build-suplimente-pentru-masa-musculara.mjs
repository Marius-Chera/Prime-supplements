// Lotul 6 (7.12.2026), articol NOU pentru panelul Radarului AI, tema N14: suplimente-pentru-masa-musculara.
// Întrebare Radar: „Ce suplimente să iau pentru masă musculară?”.
// Anti-canibalizare: handle-ul nu există (Admin API, 7.12.2026). Articolele apropiate rămân separate și sunt doar legate:
//   gainer-pentru-masa-musculara (doar Emperor Mass), gainer-sau-proteina (comparație), suplimente-pentru-sala-ce-iti-trebuie-la-inceput
//   (începători: ordinea antrenament/mâncare/somn, plan pe 3 luni, opționale). Aici: sinteza pe obiectiv (surplus, ordinea după dovezi,
//   cifrele din meta-analiză, suma creatinei din mai multe produse), fără planul pentru începători și fără lista de opționale.
// Fapte de produs (Admin API, doar citire, 7.12.2026, toate ACTIVE):
//   prime-whey-2000g: 30 g (o măsură) cu 150–200 ml apă sau lapte, 1–4 porții/zi; Bourbon Vanilla 24,4 g proteine, 120,9 kcal; 66 de porții; lapte.
//   creatina-creapure: un ingredient, creatină monohidrată micronizată (Creapure®); 3–5 g/zi; 300 g (60 porții) / 500 g (100 porții);
//     nu se recomandă sub 18 ani, în sarcină și alăptare.
//   emperor-mass_3000g: 70 g (2 măsuri) cu 300–400 ml apă sau lapte, de preferință 2 porții/zi; per 70 g: 250,8 kcal, 27,8 g proteine,
//     29,0 g carbohidrați (7,3 g zaharuri), 1750 mg creatină monohidrată; 42 de porții; lapte. 2 porții = 3500 mg creatină (calcul).
//   pachet-starter-forta-prime-whey-2kg-creatina-creapure: ACTIVE în Admin, pagina 200, dar `available: false` în .js azi (fără stoc);
//     legat o singură dată, fără preț.
// Mențiuni (Reg. 432/2012), exact ca pe paginile produselor: „Proteinele contribuie la creșterea masei musculare”; creatina (3 g/zi).
// Studii verificate azi, 7.12.2026 (efetch, rezumat citit): 28698222 (Morton 2018: 49 studii, 1.863 participanți, +0,30 kg masă fără
//   grăsime, prag 1,62 g/kg/zi, efect mai mare la cei antrenați), 28642676 (Jäger 2017: 1,4–2,0 g/kg/zi), 29497353 (Schoenfeld & Aragon
//   2018: 0,4 g/kg pe masă, minimum 4 mese, 1,6–2,2 g/kg/zi), 31247944 (Iraki 2019: surplus ~10–20%, +0,25–0,5%/săpt., creatină 3–5 g),
//   31482093 (Slater 2019: surplusul exact necesar nu se cunoaște), 28615996 (Kreider 2017), 8828669 (Hultman 1996: 31 de bărbați,
//   20 g/zi × 6 zile ≈ +20%; 3 g/zi ajunge la același nivel în 28 de zile), 28852372 (Wolfe 2017, BCAA), 11822473 (Candow 2001: 31 de
//   tineri, 6 săptămâni, glutamină vs placebo, fără diferență).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  'Pentru masă musculară, două suplimente au cele mai multe dovezi: proteina, când nu ajungi la necesar din mâncare, și creatina monohidrată, 3–5 g pe zi.',
  'Gainerul vine al treilea și doar dacă nu reușești să mănânci destule calorii.',
  'Fără surplus caloric și antrenament progresiv, niciun supliment nu adaugă masă musculară.',
  'BCAA și glutamina adaugă puțin dacă mănânci deja destulă proteină completă.',
]);

const BODY = `<p><strong>Pentru masă musculară, suplimentele cu cele mai multe dovezi sunt două: proteina din zer, când nu ajungi din mâncare la 1,6–2,2 g de proteine pe kg corp pe zi, și creatina monohidrată, 3–5 g pe zi. Un gainer are sens doar dacă nu reușești să mănânci destule calorii. Toate vin după antrenamentul progresiv și surplusul caloric.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceeași ordine o poți aplica pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ordinea">Ce suplimente iei pentru masă musculară și în ce ordine</a></li>
  <li><a href="#surplus">De ce surplusul caloric vine înaintea suplimentelor</a></li>
  <li><a href="#proteina">Proteina: cât adaugă, de fapt</a></li>
  <li><a href="#creatina">Creatina monohidrată: doza și răbdarea</a></li>
  <li><a href="#gainer">Gainerul: când are sens și când nu</a></li>
  <li><a href="#ce-nu-adauga">Ce adaugă puțin: BCAA și glutamina</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ordinea">Ce suplimente iei pentru masă musculară și în ce ordine</h2>
<p>Pentru masă musculară iei, în ordine, proteină, creatină monohidrată și, doar dacă îți lipsesc caloriile, un gainer. Ordinea urmează cantitatea de dovezi, nu popularitatea produselor.</p>
${table(['Loc', 'Supliment', 'Când are sens', 'Doza de pe eticheta Prime Supplements'], [
  ['1', 'Proteină din zer', 'când mâncarea nu acoperă 1,6–2,2 g de proteine pe kg corp pe zi', 'Prime Whey: 30 g pudră (24,4 g proteine la Bourbon Vanilla), 1–4 porții pe zi'],
  ['2', 'Creatină monohidrată', 'la adulții care fac antrenamente de mare intensitate', 'Creatină Creapure®: 3–5 g pe zi'],
  ['3', 'Gainer', 'când nu poți mânca destule calorii din mese', 'Emperor Mass: 70 g (27,8 g proteine, 29,0 g carbohidrați), de preferință 2 porții pe zi'],
  ['–', 'BCAA, glutamină', 'adaugă puțin dacă ai deja destulă proteină completă', 'nu sunt necesare pentru acest obiectiv'],
])}
<p>Dacă ești la primele luni de sală, pornește de la ghidul <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">suplimente pentru sală: ce îți trebuie la început</a>. Aici mergem mai departe, pe obiectivul de masă.</p>

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine la porția de 30 g (Bourbon Vanilla), conform etichetei. 66 de porții în tub. Conține lapte.', 'Vezi Prime Whey')}

<h2 id="surplus">De ce surplusul caloric vine înaintea suplimentelor</h2>
<p>Masa musculară crește când te antrenezi progresiv și mănânci puțin peste necesar; suplimentele doar te ajută să ajungi la cifre. O recenzie despre surplusul energetic notează că mărimea exactă a surplusului necesar nu se cunoaște și că estimările uzuale nu au fost validate pe oameni care fac antrenament cu greutăți (${pubmed('31482093', 'Slater și colab., 2019')}).</p>
<p>Ca punct de pornire, o recenzie pentru culturiștii aflați în perioada de masă propune un surplus de aproximativ 10–20% și o creștere în greutate de 0,25–0,5% pe săptămână, mai prudent la avansați (${pubmed('31247944', 'Iraki și colab., 2019')}). La 80 kg, asta înseamnă 0,2–0,4 kg pe săptămână (calcul aproximativ).</p>
<ul>
  <li><strong>Cântarul urcă prea repede:</strong> surplusul e prea mare; scazi puțin caloriile.</li>
  <li><strong>Cântarul stă pe loc 2–3 săptămâni:</strong> adaugi o gustare sau o porție de carbohidrați.</li>
  <li><strong>Greutățile din jurnal nu cresc:</strong> verifici întâi antrenamentul și somnul.</li>
</ul>

<h2 id="proteina">Proteina: cât adaugă, de fapt</h2>
<p>Suplimentele cu proteine adaugă puțin, dar măsurabil, peste antrenament. O meta-analiză a 49 de studii randomizate, cu 1.863 de participanți, a găsit în medie 0,30 kg de masă fără grăsime în plus față de antrenamentul fără supliment; efectul a fost mai mare la cei deja antrenați și s-a oprit în jur de 1,62 g/kg pe zi (${pubmed('28698222', 'Morton și colab., 2018')}). Limita: studiile au durate și protocoale diferite.</p>
<p>Din ${REG}: „Proteinele contribuie la creșterea masei musculare”.</p>
<p>Cum împarți totalul: o recenzie propune 0,4 g de proteine pe kg corp la o masă, în cel puțin 4 mese, ca să ajungi la minimum 1,6 g/kg pe zi; limita de sus citată este 2,2 g/kg (${pubmed('29497353', 'Schoenfeld și Aragon, 2018')}). La 80 kg: 128–176 g pe zi, adică aproximativ 32 g la fiecare dintre cele 4 mese, la pragul de jos (calcul aproximativ).</p>
<p>O porție de <a href="/products/prime-whey-2000g">Prime Whey</a> acoperă diferența dintre ce mănânci și ținta ta. Calculul pe greutate e în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>, iar celelalte pudre sunt în colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>.</p>

<h2 id="creatina">Creatina monohidrată: doza și răbdarea</h2>
<p>Creatina monohidrată se ia zilnic, 3–5 g, iar rezervele din mușchi se umplu în câteva săptămâni, fără fază de încărcare. Într-un studiu pe 31 de bărbați, 3 g pe zi au ridicat creatina din mușchi cu aproximativ 20% în 28 de zile, același nivel la care 20 g pe zi ajungeau în 6 zile (${pubmed('8828669', 'Hultman și colab., 1996')}).</p>
<p>Mențiunea autorizată în UE: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate.” Efectul benefic se obține la un consum zilnic de 3 g, la adulții care fac exerciții de mare intensitate (${REG}). Mențiunea vorbește despre performanță, nu despre kilograme de mușchi.</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă descrie creatina ca fiind bine tolerată la persoanele sănătoase (${pubmed('28615996', 'Kreider și colab., 2017')}). Pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a>: 3–5 g pe zi, cu suficiente lichide; nu se recomandă sub 18 ani, în sarcină și în perioada de alăptare.</p>
<p>Proteina și creatina se pot lua împreună, în același shake. Le găsești și la un loc, în <a href="/products/pachet-starter-forta-prime-whey-2kg-creatina-creapure">Pachetul Starter Forță</a>.</p>

<h2 id="gainer">Gainerul: când are sens și când nu</h2>
<p>Gainerul are sens când nu reușești să mănânci destule calorii din mese; dacă le poți mânca, nu ai nevoie de el. Este mâncare lichidă: proteine și carbohidrați într-un shake.</p>
<p><a href="/products/emperor-mass_3000g">Emperor Mass</a> are, la porția de 70 g, 250,8 kcal, 27,8 g de proteine și 29,0 g de carbohidrați, din care 7,3 g zaharuri. Eticheta recomandă de preferință 2 porții pe zi, cu 300–400 ml de apă sau lapte.</p>
<p>Atenție la suma creatinei: o porție de Emperor Mass are 1750 mg de creatină monohidrată, deci 2 porții aduc 3500 mg. Dacă iei și creatină separat, adună cantitățile și nu depăși doza zilnică de pe etichete.</p>
<p>Cum îl folosești pas cu pas: <a href="/blogs/news/gainer-pentru-masa-musculara">gainer pentru masă musculară</a>. Dacă eziți între cele două pudre: <a href="/blogs/news/gainer-sau-proteina">gainer sau proteină whey</a>.</p>

<h2 id="ce-nu-adauga">Ce adaugă puțin: BCAA și glutamina</h2>
<p>BCAA și glutamina adaugă puțin pentru masa musculară dacă mănânci deja destulă proteină completă. În UE, niciunul nu are o mențiune de sănătate autorizată.</p>
<ul>
  <li><strong>BCAA:</strong> o recenzie conchide că BCAA luați singuri nu susțin un răspuns anabolic la oameni, pentru că lipsesc ceilalți aminoacizi esențiali (${pubmed('28852372', 'Wolfe, 2017')}).</li>
  <li><strong>Glutamină:</strong> un studiu pe 31 de tineri, 6 săptămâni de antrenament cu greutăți, nu a găsit diferențe de forță sau de masă slabă între glutamină și placebo (${pubmed('11822473', 'Candow și colab., 2001')}). Limita: grup mic, durată scurtă.</li>
</ul>
<p>Nu sunt produse greșite; doar că, pentru acest obiectiv, banii lucrează mai bine în mâncare, proteină și creatină.</p>

${productBox(CREA, 'Un singur ingredient: creatină monohidrată Creapure®, fără arome sau îndulcitori. 3–5 g pe zi; tub de 300 g (60 de porții) sau de 500 g (100 de porții).', 'Vezi creatina Creapure®')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente să iau pentru masă musculară?</h3>
<p>Două, în această ordine: o proteină din zer, dacă nu ajungi din mâncare la 1,6–2,2 g de proteine pe kg corp pe zi, și creatină monohidrată, 3–5 g pe zi. Un gainer se adaugă doar când nu poți mânca destule calorii. Toate presupun antrenament progresiv și un mic surplus caloric.</p>
<h3>Gainer sau proteină pentru masă musculară?</h3>
<p>Proteină, dacă îți atingi caloriile din mâncare și îți lipsesc doar proteinele. Gainer, dacă îți lipsesc și caloriile. O porție de Prime Whey are 120,9 kcal (Bourbon Vanilla), una de Emperor Mass are 250,8 kcal.</p>
<h3>Pot lua creatina împreună cu proteina?</h3>
<p>Da, le poți amesteca în același shake. Creatina se ia zilnic, inclusiv în zilele fără antrenament, iar proteina după cât îți lipsește din mâncare.</p>
<h3>Câtă proteină pe zi îmi trebuie pentru masă musculară?</h3>
<p>Recenziile citate indică 1,6–2,2 g pe kg corp pe zi, împărțite în cel puțin 4 mese (${pubmed('29497353', 'Schoenfeld și Aragon, 2018')}). La 80 kg înseamnă 128–176 g pe zi (calcul aproximativ).</p>
<h3>În cât timp se vede masa musculară?</h3>
<p>Nu există un calendar sigur. Reperul din literatură pentru perioada de masă este o creștere în greutate de 0,25–0,5% pe săptămână; urmărești cântarul și jurnalul de antrenament pe luni, nu pe zile.</p>`;

const SOURCES = sources([
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  src('Schoenfeld BJ, Aragon AA. How much protein can the body use in a single meal for muscle-building? Implications for daily protein distribution. J Int Soc Sports Nutr. 2018;15:10.', '29497353', '10.1186/s12970-018-0215-1'),
  src('Iraki J și colab. Nutrition Recommendations for Bodybuilders in the Off-Season: A Narrative Review. Sports (Basel). 2019;7(7):154.', '31247944', '10.3390/sports7070154'),
  src('Slater GJ și colab. Is an Energy Surplus Required to Maximize Skeletal Muscle Hypertrophy Associated With Resistance Training. Front Nutr. 2019;6:131.', '31482093', '10.3389/fnut.2019.00131'),
  src('Hultman E și colab. Muscle creatine loading in men. J Appl Physiol. 1996;81(1):232-7.', '8828669', '10.1152/jappl.1996.81.1.232'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  src('Wolfe RR. Branched-chain amino acids and muscle protein synthesis in humans: myth or reality? J Int Soc Sports Nutr. 2017;14:30.', '28852372', '10.1186/s12970-017-0184-9'),
  src('Candow DG și colab. Effect of glutamine supplementation combined with resistance training in young adults. Eur J Appl Physiol. 2001;86(2):142-9.', '11822473', '10.1007/s00421-001-0523-y'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'gainer-pentru-masa-musculara', title: 'Gainer pentru masă musculară: cum îl folosești corect', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/HILA_13_14_11_25_1107_34d98369-c74f-45e2-8d04-d7d701835eed.jpg?v=1791866287', summary: 'Câte porții, când și cu ce îl amesteci.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Calculul pe greutate, pas cu pas.' },
]);

const META = {
  handle: 'suplimente-pentru-masa-musculara',
  title: 'Suplimente pentru masă musculară: ce are dovezi și în ce ordine',
  seoTitle: 'Suplimente pentru masă musculară: ce iei și în ce ordine',
  seoDesc: 'Suplimente pentru masă musculară, în ordinea dovezilor: proteină din zer, creatină monohidrată 3–5 g pe zi și gainer doar dacă îți lipsesc caloriile.',
  summary: 'Pentru masă musculară, suplimentele cu cele mai multe dovezi sunt proteina din zer, când nu ajungi din mâncare la 1,6–2,2 g de proteine pe kg corp pe zi, și creatina monohidrată, 3–5 g pe zi. Un gainer are sens doar dacă nu reușești să mănânci destule calorii; toate vin după antrenamentul progresiv și surplusul caloric.',
  keyword: 'suplimente masă musculară',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:cum-alegi:suplimente-masa-musculara'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente să iau pentru masă musculară?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'rezultate maxime', 'lei', 'rapid'], ['garantat', 'rapid']);
