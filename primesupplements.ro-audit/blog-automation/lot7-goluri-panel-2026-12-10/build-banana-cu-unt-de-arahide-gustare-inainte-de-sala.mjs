// Lotul 7 (10.12.2026), extindere, nr. 37: articol NOU „Banană cu unt de arahide: gustare înainte de sală”.
// Căutare (sugestii Google România): „banană cu unt de arahide beneficii”. „Beneficii” = ce mențiuni sunt autorizate și ce arată studiile, cu limite.
// Dublură verificată (Admin API + citirea articolelor live, 10.12): handle-ul nu există; niciun articol cu „banan” sau „gustare” în titlu.
//   unt-de-arahide-beneficii-sportivi tratează untul singur (valori, mențiuni, studii pe arahide); ce-mananci-inainte-si-dupa-antrenament (lot 5,
//   încă nepublicat: 404 azi, deci NU e legat) pomenește banana doar ca exemplu. Unghiul de aici: combinația, cu cifre, și momentul față de sală.
// Fapte de produs (Admin API în citire, 10.12.2026): unt-de-arahide ACTIVE, stoc 18; 100% unt de arahide din arahide prăjite; la 100 g: 2406 kJ /
//   581 kcal, 46 g grăsimi (6,1 g saturate), 26 g proteine, 12 g glucide (6,4 g zaharuri), 7 g fibre, 0 g sare; „sursă de proteine și bogat în fibre”
//   (pagina produsului); fără zahăr adăugat, fără sare, fără ulei de palmier; se amestecă înainte de folosire; borcan de sticlă 600 g; conține arahide.
// Banana: USDA FoodData Central, „Bananas, raw”, SR Legacy, FDC ID 173944 (citit azi prin api.nal.usda.gov): la 100 g 89 kcal, 22,84 g carbohidrați
//   (prin diferență, cu tot cu 2,6 g fibre), 12,23 g zaharuri, 1,09 g proteine, 0,33 g grăsimi, 358 mg potasiu; o banană medie = 118 g fără coajă.
// Calcule proprii (marcate „calcul aproximativ”): banană 118 g = 105 kcal, 27,0 g carbohidrați (din care 3,1 g fibre), 14,4 g zaharuri, 1,3 g proteine,
//   0,4 g grăsimi, 422 mg potasiu; unt de arahide 16 g = 93 kcal, 7,4 g grăsimi, 4,2 g proteine, 1,9 g glucide, 1,1 g fibre (aceeași lingură de 16 g
//   ca în unt-de-arahide-beneficii-sportivi); total ≈ 198 kcal, 5,5 g proteine, 7,8 g grăsimi, ≈ 26 g carbohidrați fără fibre, ≈ 4 g fibre.
//   Cu 32 g de unt: ≈ 291 kcal, 9,6 g proteine, 15,1 g grăsimi.
// Mențiuni (text oficial RO citit azi din Reg. 432/2012, publications.europa.eu/resource/celex/32012R0432): „Proteinele contribuie la menținerea
//   masei musculare” (untul e sursă de proteine); „Potasiul contribuie la funcționarea normală a sistemului muscular” – redată doar ca informație
//   despre nutrient (banana: 358 mg/100 g = 17,9% din VNR de 2000 mg, calcul din datele USDA, nu de pe o etichetă).
// Studii verificate azi cu esummary + efetch (rezumat citit): 22616015 (Nieman 2012, banane vs băutură 6% la 75 km ciclism; finanțare Dole).
//   Din bibliotecă / verificate în loturile anterioare: 42516258 (Moon 2026), 24791919 (de Oliveira 2014), 28642676 (Jäger 2017),
//   28919842 (Kerksick 2017, verificat 7.12 cu text integral).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const PB = { handle: 'unt-de-arahide', title: 'Unt de arahide Prime Health, 600 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_UNTDEARAHIDE_600g_front.jpg?v=1794828908' };
const USDA = '<a href="https://fdc.nal.usda.gov/" rel="noopener">USDA FoodData Central</a>';

const SHORT = shortBox([
  'O banană medie (118 g) cu o lingură de 16 g de unt de arahide are aproximativ 198 kcal, 26 g de carbohidrați, 4 g de fibre, 5,5 g de proteine și 7,8 g de grăsimi (calcul aproximativ).',
  'Ca gustare înainte de sală se potrivește cu aproximativ o oră înainte; dacă ai doar 30 de minute, mănânci banana simplă.',
  'Proteinele sunt puține (5,5 g): gustarea nu înlocuiește masa cu proteine de după antrenament.',
]);

const BODY = `<p><strong>O banană cu unt de arahide este o gustare simplă înainte de sală: o banană medie (118 g) și o lingură de 16 g de unt de arahide au împreună aproximativ 198 kcal, 26 g de carbohidrați, 4 g de fibre, 5,5 g de proteine și 7,8 g de grăsimi. O mănânci cu aproximativ o oră înainte de antrenament.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu. Cifrele pentru untul de arahide sunt de pe borcanul nostru, din gama Prime Health; cele pentru banană sunt din baza de date oficială ${USDA}. Calculele pe porție sunt ale noastre și sunt aproximative.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-contine">Banană cu unt de arahide: ce conține gustarea</a></li>
  <li><a href="#beneficii">Banană cu unt de arahide: beneficii, după etichetă și regulile UE</a></li>
  <li><a href="#studii">Ce arată studiile și ce nu</a></li>
  <li><a href="#cand">Cu cât timp înainte de sală o mănânci</a></li>
  <li><a href="#cum-o-faci">Cum o pregătești și cât unt pui</a></li>
  <li><a href="#cui-nu">Când nu e alegerea potrivită</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-contine">Banană cu unt de arahide: ce conține gustarea</h2>
<p>Gustarea are în jur de 200 kcal, cu carbohidrați din banană și grăsimi din untul de arahide. Banana crudă are, la 100 g, 89 kcal, 22,84 g de carbohidrați (cu tot cu 2,6 g de fibre), 12,23 g de zaharuri, 1,09 g de proteine și 358 mg de potasiu; o banană medie cântărește 118 g fără coajă (${USDA}, „Bananas, raw”, FDC ID 173944).</p>
<p>Pentru <a href="/products/unt-de-arahide">untul de arahide Prime Health</a>, eticheta dă la 100 g: 581 kcal, 46 g de grăsimi, 26 g de proteine, 12 g de glucide și 7 g de fibre. Eticheta nu definește o lingură; am socotit 16 g.</p>
${table(['Calcul aproximativ', 'Banană medie, 118 g', 'Unt de arahide, 16 g', 'Împreună'], [
  ['Calorii', '≈ 105 kcal', '≈ 93 kcal', '≈ 198 kcal'],
  ['Carbohidrați (fără fibre)', '≈ 23,9 g', '≈ 1,9 g', '≈ 26 g'],
  ['– din care zaharuri', '≈ 14,4 g', '≈ 1,0 g', '≈ 15,4 g'],
  ['Fibre', '≈ 3,1 g', '≈ 1,1 g', '≈ 4,2 g'],
  ['Proteine', '≈ 1,3 g', '≈ 4,2 g', '≈ 5,5 g'],
  ['Grăsimi', '≈ 0,4 g', '≈ 7,4 g', '≈ 7,8 g'],
])}
<p>Zaharurile din tabel sunt cele prezente natural în banană și în arahide; untul nostru nu are zahăr adăugat. Baza americană raportează carbohidrații cu tot cu fibre, așa că le-am scăzut, ca să semene cu o etichetă din UE.</p>

${productBox(PB, '100% unt de arahide din arahide prăjite: 26 g de proteine și 7 g de fibre la 100 g, fără zahăr adăugat, fără sare. Borcan de sticlă de 600 g. Conține arahide.', 'Vezi untul de arahide')}

<h2 id="beneficii">Banană cu unt de arahide: beneficii, după etichetă și regulile UE</h2>
<p>Beneficiile care se pot spune corect despre această gustare țin de nutrienții ei, nu de combinație: untul de arahide este sursă de proteine și bogat în fibre, iar banana aduce carbohidrați și potasiu.</p>
<ul>
  <li><strong>Proteinele.</strong> Untul de arahide Prime Health este sursă de proteine, deci i se aplică mențiunea autorizată „Proteinele contribuie la menținerea masei musculare” (${REG}). O lingură aduce însă doar 4,2 g; efectul ține de totalul de proteine din zi.</li>
  <li><strong>Fibrele.</strong> Cu 7 g la 100 g, untul este bogat în fibre; gustarea întreagă are aproximativ 4 g.</li>
  <li><strong>Potasiul.</strong> Banana are 358 mg la 100 g, adică 17,9% din valoarea de referință de 2000 mg (${REG1169}; calcul aproximativ). Mențiunea autorizată pentru acest mineral este „Potasiul contribuie la funcționarea normală a sistemului muscular”.</li>
</ul>
<p>Combinația ca atare nu are nicio mențiune autorizată: este mâncare obișnuită, ușor de cântărit.</p>

<h2 id="studii">Ce arată studiile și ce nu</h2>
<p>Nu am găsit niciun studiu care să fi testat exact o banană cu unt de arahide mâncată înainte de sală; există studii despre fiecare aliment în parte, în alte situații.</p>
<p>Despre banane: 14 cicliști antrenați au făcut două probe de 75 km, o dată cu banane, o dată cu o băutură cu 6% carbohidrați, luate în timpul efortului. Timpul și glicemia nu au diferit între cele două (${pubmed('22616015', 'Nieman și colab., 2012')}). Limitele: lot mic, ciclism de anduranță, banane mâncate în timpul efortului, iar studiul a fost finanțat de un producător de banane.</p>
<p>Despre untul de arahide: 17 adulți de 30–55 de ani au făcut 16 săptămâni de antrenament combinat și au primit după fiecare ședință un smoothie cu unt de arahide sau unul cu aceleași calorii, fără arahide. Masa slabă a crescut cu 4% în ambele grupuri, fără diferență între ele (${pubmed('42516258', 'Moon și colab., 2026')}).</p>
<p>Pe scurt: gustarea e bună pentru că îți place și o tolerezi, nu pentru un efect special.</p>

<h2 id="cand">Cu cât timp înainte de sală o mănânci</h2>
<p>O banană cu o lingură de unt de arahide se potrivește cu aproximativ o oră înainte de antrenament. Regula practică de antrenor: cu cât ai mai puțin timp până la sală, cu atât pui mai puțin unt.</p>
<p>Motivul este digestia. O analiză despre problemele digestive la sportivi leagă simptomele de grăsimile, fibrele și proteinele mâncate aproape de efort (${pubmed('24791919', 'de Oliveira și colab., 2014')}).</p>
${table(['Cât timp ai', 'Ce mănânci', 'Calcul aproximativ'], [
  ['2 ore sau mai mult', 'banană, 2 linguri de unt de arahide (32 g), pe o felie de pâine', '≈ 291 kcal fără pâine, 9,6 g proteine'],
  ['Aproximativ o oră', 'banană cu o lingură de unt de arahide (16 g)', '≈ 198 kcal, 5,5 g proteine'],
  ['30 de minute', 'banana simplă', '≈ 105 kcal, 0,4 g grăsimi'],
])}
<p>La antrenamentul cu greutăți nu ai nevoie de o încărcare mare cu carbohidrați. Poziția Societății Internaționale de Nutriție Sportivă păstrează mesele bogate în carbohidrați, 1–4 g pe kg corp, pentru orele dinaintea eforturilor intense de peste 90 de minute și notează că forța scade glicogenul mai puțin decât anduranța (${pubmed('28919842', 'Kerksick și colab., 2017')}). Dacă vrei ceva și mai ușor de digerat, vezi <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">crema de orez înainte de antrenament</a>.</p>

<h2 id="cum-o-faci">Cum o pregătești și cât unt pui</h2>
<p>Amesteci untul de arahide în borcan, cum cere eticheta, cântărești o lingură și o întinzi pe banana tăiată în lung sau în felii.</p>
<ul>
  <li><strong>Cântărește untul.</strong> O lingură cu vârf poate trece de 20 g; diferența se vede în calorii.</li>
  <li><strong>Vrei mai multe proteine?</strong> Gustarea are 5,5 g, iar recomandarea pentru cei care se antrenează este de 20–40 g pe masă (${pubmed('28642676', 'Jäger și colab., 2017')}). Adaugi un iaurt sau păstrezi proteinele pentru masa de după.</li>
</ul>
<p>Valorile complete și mențiunile sunt în articolul <a href="/blogs/news/unt-de-arahide-beneficii-sportivi">unt de arahide: proteine și valori la 100 g</a>, iar restul alimentelor din gamă în colecția <a href="/collections/prime-health">Prime Health</a>.</p>

<h2 id="cui-nu">Când nu e alegerea potrivită</h2>
<p>Gustarea nu este pentru persoanele alergice la arahide și nu se potrivește chiar înainte de un efort intens, dacă stomacul tău reacționează la grăsimi.</p>
<ul>
  <li><strong>Alergie la arahide:</strong> untul conține arahide. Nu îl folosi și discută cu medicul.</li>
  <li><strong>Diabet sau o dietă prescrisă:</strong> banana are aproximativ 14 g de zaharuri; porțiile le stabilești cu medicul sau cu dieteticianul.</li>
</ul>

${productBox(PB, 'Un singur ingredient pe etichetă, 581 kcal și 26 g de proteine la 100 g. Se amestecă înainte de folosire. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă untul de arahide')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce beneficii are banana cu unt de arahide?</h3>
<p>Aduce carbohidrați și potasiu din banană și proteine, fibre și grăsimi din untul de arahide. Mențiunile autorizate în UE țin de nutrienți: proteinele contribuie la menținerea masei musculare, iar potasiul la funcționarea normală a sistemului muscular. Combinația în sine nu are o mențiune.</p>
<h3>Câte calorii are o banană cu unt de arahide?</h3>
<p>Aproximativ 198 kcal pentru o banană medie de 118 g și o lingură de 16 g de unt de arahide (calcul aproximativ). Cu două linguri, aproximativ 291 kcal.</p>
<h3>Banană cu unt de arahide înainte sau după antrenament?</h3>
<p>Merge în ambele momente. Înainte, cu aproximativ o oră, cu o singură lingură de unt. După antrenament are prea puține proteine singură (5,5 g), deci o completezi cu o sursă de proteine.</p>
<h3>Banana cu unt de arahide îngrașă?</h3>
<p>Nu ea în sine; contează totalul de calorii din zi. Untul de arahide este dens în calorii, 581 kcal la 100 g, așa că îl cântărești.</p>`;

const SOURCES = sources([
  'U.S. Department of Agriculture, Agricultural Research Service. FoodData Central: Bananas, raw (SR Legacy, FDC ID 173944). <a href="https://fdc.nal.usda.gov/" rel="noopener">fdc.nal.usda.gov</a>',
  src('Nieman DC și colab. Bananas as an energy source during exercise: a metabolomics approach. PLoS One. 2012;7(5):e37479.', '22616015', '10.1371/journal.pone.0037479'),
  src('Moon Z și colab. Concurrent Exercise Training Adaptations Over 16 Weeks in Sedentary, Middle-Aged Adults With and Without Post-Exercise Peanut Butter Consumption. Int J Exerc Sci. 2026;19(2):2013.', '42516258', '10.70252/IJES2026213'),
  src('de Oliveira EP, Burini RC, Jeukendrup A. Gastrointestinal complaints during exercise: prevalence, etiology, and nutritional recommendations. Sports Med. 2014;44 Suppl 1:S79-85.', '24791919', '10.1007/s40279-014-0153-2'),
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'unt-de-arahide-beneficii-sportivi', title: 'Unt de arahide: beneficii, proteine și valori la 100 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-3-6-9-unt-de-arahide-supplements-for-1780040479477.png?v=1792130831', summary: 'Ce scrie pe eticheta untului de arahide și cât contează proteinele lui.' },
  { handle: 'crema-orez-inainte-antrenament-cand-cat-mananci', title: 'Crema de orez înainte de antrenament: când și cât mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-crema-orez-inainte-antrenament-cand-cat-mananci.jpg?v=1792059886', summary: 'O porție de 45 g cu 30 de minute până la 3 ore înainte de sală.' },
]);

const META = {
  handle: 'banana-cu-unt-de-arahide-gustare-inainte-de-sala',
  title: 'Banană cu unt de arahide înainte de sală: calorii și când',
  seoTitle: 'Banană cu unt de arahide: beneficii, calorii și când',
  seoDesc: 'Banană cu unt de arahide: beneficii după regulile UE, calorii și proteine pe porție, cu cât timp înainte de sală o mănânci și când nu se potrivește.',
  summary: 'O banană medie (118 g) cu o lingură de 16 g de unt de arahide are aproximativ 198 kcal, 26 g de carbohidrați, 4 g de fibre, 5,5 g de proteine și 7,8 g de grăsimi. Se potrivește ca gustare cu aproximativ o oră înainte de sală; cu doar 30 de minute înainte, mănânci banana simplă.',
  keyword: 'banană cu unt de arahide',
  tags: ['Alimente', 'hub:prime-health', 'intent:dozaj-si-cand-se-ia:banana-cu-unt-de-arahide-inainte-de-sala'],
  imageAlt: '',
  intrebariRadar: ['Ce beneficii are banana cu unt de arahide?', 'Câte calorii are o banană cu unt de arahide?', 'Banană cu unt de arahide înainte sau după antrenament?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['sursă de energie', 'energie rapidă', 'energie de durată', 'sursă de carbohidrați', 'crampe', 'grăsimi sănătoase', 'sațietate', 'cel mai bun'], ['energie', 'crampe', 'refacere']);
