// 13.12.2026 (GEO 100): în HTML s-a adăugat direct, după paragraful standard din „Surse”, paragraful „Limitele dovezilor”. Dacă rulezi din nou build-ul, adaugă-l la loc (textul e în cel-mai-bun-gainer.html) și pune înapoi id-ul în meta.json.
// 13.12.2026 – articol NOU #3 din seria „cel mai bun X” (BRIEF.md din folderul-părinte). Model: cea-mai-buna-creatina-2026-12-13.
// Unghi: criteriile după care compari gainerele (procentul de proteină, costul pe gramul de proteină, ce mai conține)
//   + costul pe porție și pe zi + pentru cine. NU repetă gainer-cu-proteina-sau-gainer-cu-zahar-cum-alegi,
//   gainer-ce-este-cum-functioneaza-cine-are-nevoie, cum-iei-gainerul-doza-moment-cu-ce-il-combini,
//   gainer-vs-whey-care-te-ajuta-sa-iei-in-greutate – doar le leagă.
// Regula fixă din GHID-REDACTIONAL pentru gainer: „gainer cu 40% proteină”, 39,7 g proteine și 41,4 g carbohidrați la 100 g,
//   27,8 g la porția de 70 g, 1,19 kg proteine în 3 kg, trei surse din lapte, 1750 mg creatină, 700 mg L-glutamină,
//   BCAA, Digezyme®; „nu un gainer pe bază de zahăr ieftin”; gainerele obișnuite au de regulă 15–25% proteine;
//   interzis „fără zahăr”/„zahăr redus” → „7,3 g zaharuri pe porție, carbohidrații vin din maltodextrină”; fără concurenți.
// Fapte de produs: /products/emperor-mass_3000g.js + Admin API (ACTIVE, 104 buc. în stoc), citite pe 13.12.2026:
//   390 lei, 42 porții × 70 g, 250,8 kcal, 27,8 g proteine, 29,0 g carbohidrați (7,3 g zaharuri), 2,6 g grăsimi pe porție;
//   2 porții pe zi (dimineața și după antrenament), 2 măsuri cu 300–400 ml apă sau lapte.
//   prime-whey-2000g 390 lei, 81,5 g proteine/100 g → pentru comparația costului pe gramul de proteină.
// PMID verificate azi (get_article_metadata, rezumat citit): 31247944 (Iraki 2019), 31482093 (Slater 2019),
//   28642676 (Jäger 2017, ISSN), 28615996 (Kreider 2017, ISSN creatină).
// Poza principală: ședința foto Constanța (sedinta-foto-plaja-nitrox-3d-emperor-mass-recovery-bcaa-1.jpg), NU packshot.
//   (Varianta -2 a fost folosită pe 12.12 la retete-cu-gainer; -1 ultima dată pe 2.11.)
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const EM = { pret: 390, portii: 42, total: 3000, p100: 39.7 };
const W2 = { pret: 390, portii: 66, total: 2000, p100: 81.5 };
const perPortie = x => x.pret / x.portii;
const per100p = x => x.pret / (x.total * x.p100 / 100) * 100;

const E = { handle: 'emperor-mass_3000g', title: 'Gainer Emperor Mass – 40% proteină, 3 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMEEMPERORMASS_chocolate_3000g_front.jpg?v=1794828860' };

const SHORT = shortBox([
  `Cel mai bun gainer este cel cu multă proteină în fiecare porție, nu doar calorii: Emperor Mass are 39,7 g de proteine la 100 g, în timp ce gainerele obișnuite au de regulă 15–25%.`,
  `Compari prețul pe gramul de proteină, nu pe kilogramul de pudră: la prețurile din ${DATA}, 100 g de proteine din Emperor Mass costă ${lei(per100p(EM))}.`,
  `Pentru masă musculară, o recenzie recomandă un surplus de aproximativ 10–20% din calorii și 1,6–2,2 g de proteine pe kilogram corp pe zi (${pubmed('31247944', 'Iraki și colab., 2019')}).`,
  `Gainerul are sens când nu reușești să mănânci destul din mese; surplusul exact necesar nu se cunoaște (${pubmed('31482093', 'Slater și colab., 2019')}).`,
]);

const BODY = `<p><strong>Cel mai bun gainer este cel care îți aduce caloriile în plus împreună cu destulă proteină, nu doar maltodextrină cu aromă. Când compari două gainere, te uiți la procentul de proteină, la costul pe 100 g de proteine și la ce mai conține porția, nu la mărimea pungii.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriul gainer, Emperor Mass. Avem un interes în subiect, așa că în tabelele de mai jos sunt doar produsele noastre, cu prețul pe porție calculat la vedere, iar afirmațiile despre nutriție au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cel mai bun gainer”</a></li>
  <li><a href="#criterii">Cele 4 criterii după care compari gainerele</a></li>
  <li><a href="#cost">Cât costă porția, ziua și 100 g de proteine</a></li>
  <li><a href="#cate-calorii">Câte calorii în plus îți trebuie</a></li>
  <li><a href="#pentru-cine">Pentru cine este gainerul și pentru cine nu</a></li>
  <li><a href="#mentiune">Ce poți aștepta: mențiunile autorizate în UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cel mai bun gainer”</h2>
<p>„Cel mai bun gainer” este un amestec de proteine și carbohidrați care te ajută să ajungi la caloriile zilnice atunci când mesele nu îți ajung, fără ca porția să fie în mare parte zahăr. Un gainer bun are proteina și carbohidrații în proporții apropiate și eticheta scrisă complet.</p>
<p>Gainerele obișnuite au de regulă 15–25% proteine, restul fiind în mare parte carbohidrați. Emperor Mass este un gainer cu 40% proteină: 39,7 g de proteine și 41,4 g de carbohidrați la 100 g, adică 1,19 kg de proteine în ambalajul de 3 kg, cât într-un whey de 1,5 kg. Diferența dintre cele două tipuri e explicată în <a href="/blogs/news/gainer-cu-proteina-sau-gainer-cu-zahar-cum-alegi">gainer cu proteină sau gainer cu zahăr</a>.</p>
<p>De ce contează proteina din gainer: o recenzie despre alimentația culturiștilor naturali în perioada de masă recomandă 1,6–2,2 g de proteine pe kilogram corp pe zi, cu 0,40–0,55 g pe kilogram la fiecare masă, iar restul caloriilor din carbohidrați, cel puțin 3–5 g pe kilogram (${pubmed('31247944', 'Iraki și colab., 2019')}). Un gainer cu 15% proteine îți umple caloriile, dar te lasă să cauți proteina din altă parte.</p>

<h2 id="criterii">Cele 4 criterii după care compari gainerele</h2>
<ol>
  <li><strong>Procentul de proteină.</strong> Îl afli din tabelul nutrițional, la 100 g. Sub 25% înseamnă un gainer construit în jurul carbohidraților.</li>
  <li><strong>Proteina pe porție și sursele ei.</strong> La Emperor Mass: 27,8 g în porția de 70 g, din concentrat proteic ultrafiltrat din zer, cazeinat de calciu și proteină totală din lapte.</li>
  <li><strong>Zaharurile și sursa carbohidraților.</strong> Emperor Mass are 7,3 g zaharuri pe porție; carbohidrații vin din maltodextrină.</li>
  <li><strong>Prețul pe gramul de proteină.</strong> Un gainer mai ieftin pe kilogram poate ieși mai scump pe proteină, pentru că plătești mai mult carbohidrat.</li>
</ol>
<p>Pe lângă proteine și carbohidrați, porția de Emperor Mass are 1750 mg de creatină monohidrată, 700 mg de L-glutamină, 350 mg de taurină, 343 mg de BCAA 4:1:1 și Digezyme®. Ce aduce fiecare și ce nu este explicat în <a href="/blogs/news/gainer-cu-creatina-si-glutamina-ce-aduc-in-plus">gainer cu creatină și glutamină</a>.</p>

${productBox(E, 'Gainer cu 40% proteină: 27,8 g de proteine și 29,0 g de carbohidrați în porția de 70 g (250,8 kcal), 1750 mg creatină pe porție, 42 de porții, Chocolate sau Strawberry.', 'Vezi Emperor Mass')}

<h2 id="cost">Cât costă porția, ziua și 100 g de proteine</h2>
<p>Cifra care compară corect un gainer cu altul (și cu o proteină simplă) este costul pe 100 g de proteine. Mai jos e calculat la prețurile din ${DATA}, din valorile de pe etichetă; prețul actual este cel de pe pagina produsului.</p>
${table(['Produs', 'Porție', 'Proteine pe porție', 'Preț', 'Cost pe porție', 'Cost pe 100 g proteine'], [
  ['<a href="/products/emperor-mass_3000g">Emperor Mass, 3 kg</a>', '70 g (250,8 kcal)', '27,8 g', `${EM.pret} lei`, lei(perPortie(EM)), lei(per100p(EM))],
  ['<a href="/products/prime-whey-2000g">Prime Whey, 2 kg</a> (doar proteină)', '30 g (120,9 kcal)', '24,4 g', `${W2.pret} lei`, lei(perPortie(W2)), lei(per100p(W2))],
])}
<p>Eticheta Emperor Mass recomandă de preferință 2 porții pe zi, dimineața la trezire și imediat după antrenament. Asta înseamnă ${lei(perPortie(EM) * 2)} pe zi, 501,6 kcal, 55,6 g de proteine și 3,5 g de creatină, iar ambalajul de 3 kg ține 21 de zile; la o porție pe zi, 42 de zile.</p>
<p>Cum citești comparația: dacă îți lipsesc doar proteinele, Prime Whey este mai ieftin pe gramul de proteină. Dacă îți lipsesc și caloriile, gainerul le aduce pe amândouă într-un singur shake. Diferența practică e explicată în <a href="/blogs/news/gainer-vs-whey-care-te-ajuta-sa-iei-in-greutate">gainer sau whey</a>, iar toate pudrele noastre sunt comparate în <a href="/blogs/news/cea-mai-buna-proteina-whey">cea mai bună proteină whey</a>. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

<h2 id="cate-calorii">Câte calorii în plus îți trebuie</h2>
<p>Surplusul caloric potrivit pentru masă musculară nu se cunoaște exact. O recenzie din 2019 arată că recomandările din manuale nu au fost validate la oamenii care se antrenează cu greutăți și că, practic, problema celor care trebuie să mănânce mai mult este sațietatea (${pubmed('31482093', 'Slater și colab., 2019')}).</p>
<p>Recenzia despre perioada de masă propune un surplus de aproximativ 10–20% și o creștere în greutate de 0,25–0,5% din greutatea corporală pe săptămână, pentru începători și intermediari; avansații ar trebui să fie mai prudenți (${pubmed('31247944', 'Iraki și colab., 2019')}). Pentru un om de 70 kg care mănâncă 2.500 kcal, asta înseamnă 250–500 kcal în plus și 0,18–0,35 kg pe săptămână (calcul aproximativ).</p>
<ul>
  <li>O porție de Emperor Mass (250,8 kcal) acoperă capătul de jos al surplusului.</li>
  <li>Două porții (501,6 kcal) acoperă capătul de sus, fără laptele adăugat.</li>
  <li>Dacă iei mai mult de 0,5% pe săptămână, reduci la o porție.</li>
</ul>
<p>Cum împarți porțiile în zi și cu ce le combini afli în <a href="/blogs/news/cum-iei-gainerul-doza-moment-cu-ce-il-combini">cum iei gainerul</a>.</p>

<h2 id="pentru-cine">Pentru cine este gainerul și pentru cine nu</h2>
${table(['Situația ta', 'Ce alegi', 'De ce'], [
  ['îți e greu să mănânci destul și nu iei în greutate', '<a href="/products/emperor-mass_3000g">Emperor Mass</a>, 1–2 porții pe zi', '250,8 kcal și 27,8 g de proteine într-un shake'],
  ['iei în greutate ușor și îți lipsesc doar proteinele', '<a href="/products/prime-whey-2000g">Prime Whey</a>', '120,9 kcal și 24,4 g de proteine pe porție'],
  ['ești într-o perioadă cu deficit caloric', 'nu un gainer', 'gainerul adaugă calorii, nu le scade'],
])}
<p>La sportivii cu care lucrăm, gainerul ajută mai ales pe cei slabi, care se satură repede. Dacă ai diabet sau altă afecțiune, discută cu medicul înainte, pentru că porția are 29,0 g de carbohidrați.</p>

<h2 id="mentiune">Ce poți aștepta: mențiunile autorizate în UE</h2>
<p>Pentru Emperor Mass se pot folosi două tipuri de mențiuni autorizate (${REG}). Proteinele contribuie la creșterea masei musculare și la menținerea masei musculare. Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate; efectul se obține la 3 g de creatină pe zi, iar cele 2 porții recomandate aduc 3,5 g.</p>
<p>Pentru L-glutamină, taurină și BCAA nu există mențiuni de sănătate autorizate în UE, așa că nu le promitem niciun efect. Poziția ISSN despre creatină consideră suplimentarea bine tolerată la persoanele sănătoase, în dozele studiate (${pubmed('28615996', 'Kreider și colab., 2017')}).</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun gainer pentru masă musculară?</h3>
<p>Un gainer cu multă proteină pe porție, nu doar carbohidrați, cu eticheta completă și cu un cost pe gramul de proteină rezonabil. Emperor Mass are 40% proteină, adică 27,8 g în porția de 70 g.</p>
<h3>Câte porții de gainer pe zi?</h3>
<p>Eticheta Emperor Mass recomandă de preferință 2 porții pe zi, dimineața și după antrenament. Dacă iei în greutate mai repede de 0,5% pe săptămână, rămâi la o porție (${pubmed('31247944', 'Iraki și colab., 2019')}).</p>
<h3>Gainerul îngrașă?</h3>
<p>Gainerul adaugă calorii; dacă totalul din zi depășește mult ce consumi, crește și grăsimea, nu doar masa musculară. De aceea urmărești greutatea săptămânal și ajustezi porțiile.</p>
<h3>Merită gainerul în loc de proteina whey?</h3>
<p>Doar dacă îți lipsesc și caloriile, nu numai proteinele. Pe gramul de proteină, Prime Whey costă ${lei(per100p(W2))} la 100 g, față de ${lei(per100p(EM))} la Emperor Mass, dar gainerul aduce și carbohidrați și creatină.</p>
<h3>Cu ce amesteci gainerul?</h3>
<p>Eticheta recomandă 2 măsuri (70 g) cu 300–400 ml de apă sau lapte. Cu lapte adaugi caloriile și proteinele laptelui.</p>

<p>Gainerul și toate pudrele proteice sunt în colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>.</p>`;

const SOURCES = sources([
  src('Iraki J și colab. Nutrition Recommendations for Bodybuilders in the Off-Season: A Narrative Review. Sports (Basel). 2019;7(7):154.', '31247944', '10.3390/sports7070154'),
  src('Slater GJ și colab. Is an Energy Surplus Required to Maximize Skeletal Muscle Hypertrophy Associated With Resistance Training. Front Nutr. 2019;6:131.', '31482093', '10.3389/fnut.2019.00131'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'gainer-cu-proteina-sau-gainer-cu-zahar-cum-alegi', title: 'Gainer cu proteină sau gainer cu zahăr: cum alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-gainer-cu-proteina-sau-gainer-cu-zahar.jpg?v=1792709344', summary: 'De ce procentul de proteină și prețul pe gramul de proteină contează mai mult decât prețul pe kilogram.' },
  { handle: 'gainer-vs-whey-care-te-ajuta-sa-iei-in-greutate', title: 'Gainer sau whey: care te ajută să iei în greutate', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-gainer-vs-whey-care-te-ajuta-sa-iei-in-greutate-din-sedinta-foto-exterior-prime-whey-2.jpg?v=1794114123', summary: 'Când îți lipsesc doar proteinele și când îți lipsesc și caloriile: diferența practică dintre gainer și whey.' },
]);

const META = {
  handle: 'cel-mai-bun-gainer',
  title: 'Cel mai bun gainer: proteină, cost pe porție și pentru cine',
  seoTitle: 'Cel mai bun gainer: proteină, cost pe porție și pentru cine',
  seoDesc: 'Cel mai bun gainer are multă proteină, nu doar calorii. Criteriile după care compari, costul pe porție și pe 100 g de proteine și pentru cine merită.',
  summary: 'Cel mai bun gainer îți aduce caloriile în plus împreună cu destulă proteină, nu doar carbohidrați. Mai jos vezi criteriile după care compari gainerele, costul pe porție și pe 100 g de proteine și pentru cine are sens.',
  keyword: 'cel mai bun gainer',
  tags: ['Gainer', 'hub:pudra-proteica', 'intent:cel-mai-bun:gainer'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-plaja-nitrox-3d-emperor-mass-recovery-bcaa-1.jpg?v=1792070499',
  imageAlt: 'Gainerul Emperor Mass de 3 kg între Nitrox 3D și Recovery BCAA, pe o masă galbenă la plajă, la ședința foto Prime Supplements',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['nr. 1', 'fără zahăr', 'zahăr redus', 'puritate', 'energie', 'testat'], ['ieftin']);
