// Lotul 6 (7.12.2026), N20 – articol NOU pentru panelul Radarului AI: crema-de-orez-ce-este-la-ce-foloseste.
// Întrebare din panel: „Ce este crema de orez și la ce folosește?”.
// Anti-canibalizare: handle-ul nu există (Admin API, 7.12). Cele mai apropiate, publicate, doar legate, nu repetate:
//   cum-se-prepara-crema-de-orez (proporții, pași, cocoloașe; are un h2 scurt „Ce este crema de orez” și o listă „Când poți consuma”),
//   cum-alegi-crema-de-orez (pregelatinizare, criterii), crema-orez-inainte-antrenament-cand-cat-mananci (moment și cantitate),
//   crema-orez-gluten-ce-scrie-pe-eticheta, crema-orez-glicemia-inseamna-indicele-glicemic, retete-crema-orez-6-idei-dulci-proteice.
//   Aici: definiția, ce conține, la ce folosește și ce NU este. Fără pași de preparare și fără criterii de alegere.
//   Ciorna ascunsă crema-de-orez-ce-este-cum-se-prepara (isPublished false) NU a fost folosită ca text; handle-ul ei nu e atins.
// Fapte de produs (Admin API, doar citire, 7.12.2026, ACTIVE):
//   crema-de-orez-fara-aroma: aliment (nu supliment), „produs sub formă de pulbere, pe bază de făină de orez pregelatinizată, cu conținut
//     ridicat de carbohidrați”; ingredient unic făină de orez pregelatinizată (100%); 1 kg, 22 de porții de 45 g (1 măsură); 45 g cu
//     150–200 ml apă sau lapte rece; per 45 g: 158,8 kcal, 0,3 g grăsimi, 35,1 g glucide (0,3 g zaharuri), 0,7 g fibre, 3,6 g proteine,
//     0,0 g sare; fără arome, îndulcitori, zaharuri adăugate; poate conține urme de lapte, ou, soia, grâu, pește.
//   crema-de-orez-tort-de-ciocolata (din build-ul lotului 5, verificat 7.12): per 45 g: 155,8 kcal, 32,6 g glucide (0,3 g zaharuri),
//     4,2 g proteine, 1,4 g fibre, 0,65 g grăsimi.
// Mențiuni de sănătate: NICIUNA (carbohidrații nu au aici o mențiune aplicabilă; 3,6 g proteine din 158,8 kcal = 9% din energie, sub
//   pragul de 12% pentru „sursă de proteine”, deci nu se scrie).
// Studii: din biblioteca SURSE-PUBMED.md – 28919842 (Kerksick 2017; cifrele 1–4 g/kg și observația despre glicogen la forță sunt cele
//   verificate pe textul integral în build-ul lotului 5), 21660838 (Burke 2011), 35215506 (Henselmans 2022). Rezumatele 35215506 și
//   21660838 recitite azi, 7.12.2026 (efetch).
// Linkuri interne verificate azi (200): toate cele din text.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG1169, productBox, table, shortBox, sources, src, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-fara-aroma', title: 'Cremă de orez Prime Creamy Rice – fără aromă, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/3_7135988a-8c3d-41e7-893e-64e6da544bab.jpg?v=1794828955' };

const SHORT = shortBox([
  'Ce este crema de orez: o pudră din făină de orez pregelatinizată, care se leagă cu apă sau lapte rece, fără fierbere.',
  'Este un aliment cu mulți carbohidrați, nu un supliment alimentar: 35,1 g de glucide și 158,8 kcal la porția de 45 g (fără aromă).',
  'Folosește ca masă rapidă cu carbohidrați: la micul dejun, înainte de antrenament, după antrenament lângă proteine sau ca bază de rețete.',
  'Are puține proteine (3,6 g pe porție), deci nu ține loc de pudră proteică.',
]);

const BODY = `<p><strong>Crema de orez este o pudră fină din făină de orez pregelatinizată, care se amestecă cu apă sau lapte rece și devine un terci cremos, fără fierbere. Este un aliment bogat în carbohidrați, cu puține grăsimi, și folosește ca masă rapidă: la micul dejun, înainte sau după antrenament ori ca bază pentru rețete dulci.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propria cremă de orez. Exemplele folosesc Prime Creamy Rice, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași rânduri le poți citi pe orice cremă de orez.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este crema de orez</a></li>
  <li><a href="#ce-contine">Ce conține o porție</a></li>
  <li><a href="#la-ce-foloseste">La ce folosește crema de orez</a></li>
  <li><a href="#cine-o-foloseste">Cine o folosește și de ce</a></li>
  <li><a href="#ce-nu-este">Ce nu este crema de orez</a></li>
  <li><a href="#cine-e-atent">Cine citește eticheta cu atenție</a></li>
  <li><a href="#de-unde-incepi">De unde începi</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este crema de orez</h2>
<p>Crema de orez este făină de orez pregelatinizată, vândută ca pudră instant. Numele vine din engleză, de la „cream of rice”, și descrie rezultatul din bol: un terci fin, cu textură de budincă.</p>
<p>„Pregelatinizată” înseamnă că amidonul din orez a fost deja gătit și apoi uscat. De aceea pudra se leagă direct cu lichidul rece, iar făina de orez obișnuită trebuie fiartă. Diferența e explicată pe larg în ghidul <a href="/blogs/news/cum-alegi-crema-de-orez">cum alegi crema de orez</a>.</p>
<p>La <a href="/products/crema-de-orez-fara-aroma">Prime Creamy Rice fără aromă</a>, lista de ingrediente are un singur rând: făină de orez pregelatinizată (100%). Variantele cu aromă au în plus arome și îndulcitori, trecuți pe etichetă.</p>

<h2 id="ce-contine">Ce conține o porție</h2>
<p>O porție de cremă de orez conține aproape numai carbohidrați din amidon: 35,1 g de glucide din 45 g de pudră, la varianta fără aromă. Grăsimile, zaharurile și sarea sunt aproape de zero.</p>
${table(['La 45 g de pudră (1 măsură)', 'Fără aromă', 'Tort de ciocolată'], [
  ['Valoare energetică', '158,8 kcal', '155,8 kcal'],
  ['Glucide', '35,1 g', '32,6 g'],
  ['– din care zaharuri', '0,3 g', '0,3 g'],
  ['Proteine', '3,6 g', '4,2 g'],
  ['Grăsimi', '0,3 g', '0,65 g'],
  ['Fibre', '0,7 g', '1,4 g'],
])}
<p>Cifrele sunt din declarația nutrițională de pe pagina fiecărui produs și se referă la pudră. Dacă o prepari cu lapte, se adaugă valorile laptelui. Un tub de 1 kg are 22 de porții.</p>
<p>Varianta fără aromă nu are zaharuri adăugate; cele 0,3 g sunt zaharuri prezente în mod natural în orez.</p>

${productBox(RICE, 'Un singur ingredient: făină de orez pregelatinizată (100%). 22 de porții de 45 g, fără arome și fără îndulcitori, conform etichetei.', 'Vezi crema de orez')}

<h2 id="la-ce-foloseste">La ce folosește crema de orez</h2>
<p>Crema de orez folosește ca masă cu carbohidrați care se face în două minute și se mănâncă ușor. Nu are un rol pe care orezul fiert nu îl are; avantajul ei este viteza și faptul că porția e cântărită cu măsura.</p>
${table(['Situație', 'Cum o folosești', 'Citește mai departe'], [
  ['Mic dejun', 'cu lapte sau iaurt și fructe, când nu ai timp de gătit', '<a href="/blogs/news/crema-de-orez-dimineata">crema de orez dimineața</a>'],
  ['Înainte de antrenament', 'masă ușoară cu carbohidrați, cu puține grăsimi și fibre', '<a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">când și cât mănânci</a>'],
  ['După antrenament', 'lângă o porție de proteine: lapte, iaurt sau pudră proteică', '<a href="/blogs/news/cum-se-prepara-crema-de-orez">cum o prepari</a>'],
  ['Rețete', 'bază pentru budinci, clătite sau deserturi proteice', '<a href="/blogs/news/retete-crema-orez-6-idei-dulci-proteice">6 rețete fără foc</a>'],
])}
<p>Cât de mult contează carbohidrații dinaintea sălii? O recenzie sistematică a 49 de studii a găsit că, la antrenamentele cu până la 10 seturi pe grupă musculară făcute după o masă obișnuită, un aport mai mare de carbohidrați probabil nu schimbă performanța; la volume mai mari sau pe nemâncate ar putea ajuta (${pubmed('35215506', 'Henselmans și colab., 2022')}). Autorii cer studii mai bine controlate.</p>
<p>La eforturile lungi, tabloul e altul. Poziția Societății Internaționale de Nutriție Sportivă notează că, de obicei, se recomandă 1–4 g de carbohidrați pe kg corp în orele dinaintea eforturilor intense de peste 90 de minute (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>

<h2 id="cine-o-foloseste">Cine o folosește și de ce</h2>
<p>Crema de orez e folosită mai ales de oamenii care se antrenează și au nevoie de mulți carbohidrați, dar și de oricine vrea un mic dejun rapid. Motivele sunt practice, nu spectaculoase.</p>
<ul>
  <li><strong>Culturiștii și cei care fac sală.</strong> În perioadele cu multe calorii, orezul fiert de cinci ori pe zi obosește. Aceeași cantitate de carbohidrați se bea sau se mănâncă mai ușor sub formă de cremă.</li>
  <li><strong>Sportivii de anduranță.</strong> Necesarul de carbohidrați crește odată cu durata și intensitatea efortului (${pubmed('21660838', 'Burke și colab., 2011')}), iar o masă simplă, cunoscută, e mai ușor de repetat înaintea curselor.</li>
  <li><strong>Cei care se antrenează dimineața devreme.</strong> Nu aprinzi aragazul: pui pudra, lichidul rece și amesteci.</li>
  <li><strong>Cei care vor să știe exact ce mănâncă.</strong> O măsură înseamnă 45 g, iar valorile sunt pe etichetă.</li>
</ul>

<h2 id="ce-nu-este">Ce nu este crema de orez</h2>
<p>Crema de orez nu este supliment alimentar și nu este pudră proteică. Pe pagina produsului nostru scrie limpede: aliment, cu certificat de conformitate.</p>
<ul>
  <li><strong>Nu aduce multe proteine.</strong> Porția are 3,6 g (fără aromă). Dacă vrei o masă completă, adaugi o porție de pudră proteică, lapte sau iaurt.</li>
  <li><strong>Nu are mențiuni de sănătate.</strong> Este mâncare: carbohidrați din orez, într-o formă comodă.</li>
  <li><strong>Nu înlocuiește o alimentație variată.</strong> Legumele, fructele, carnea, peștele și ouăle rămân baza.</li>
  <li><strong>Nu e „mai bună” decât orezul fiert.</strong> Alegi între ele după timp și după cum le tolerezi.</li>
</ul>

<h2 id="cine-e-atent">Cine citește eticheta cu atenție</h2>
<p>Eticheta se citește cu atenție mai ales dacă ai o alergie, boală celiacă sau diabet. Orezul nu conține gluten, dar pe tubul Prime Creamy Rice scrie că poate conține urme de lapte, ou, soia, grâu și pește.</p>
<p>${REG1169} cere declararea alergenilor, inclusiv a cerealelor cu gluten. Din cauza urmelor de grâu, nu o recomandăm ca produs fără gluten; detalii în articolul <a href="/blogs/news/crema-orez-gluten-ce-scrie-pe-eticheta">crema de orez și glutenul</a>.</p>
<p>Dacă ai diabet sau îți urmărești glicemia, discuți porția cu medicul. Ce scrie și ce nu scrie pe etichetă despre asta am explicat în <a href="/blogs/news/crema-orez-glicemia-inseamna-indicele-glicemic">crema de orez și indicele glicemic</a>.</p>

<h2 id="de-unde-incepi">De unde începi</h2>
<p>Începi cu o porție de 45 g și cu varianta care se potrivește felului în care mănânci. Fără aromă, dacă vrei să-i dai singur gustul sau s-o pui în shake; cu aromă, dacă o mănânci simplă.</p>
<p>Proporțiile și pașii sunt în ghidul <a href="/blogs/news/cum-se-prepara-crema-de-orez">cum se prepară crema de orez</a>. Toate articolele despre ea sunt adunate în <a href="/pages/ghid-crema-de-orez">ghidul complet</a>, iar aromele sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>

${productBox(RICE, 'Cremă de orez instant, fără zaharuri adăugate: 158,8 kcal și 35,1 g de glucide la porția de 45 g. Poate conține urme de lapte, ou, soia, grâu și pește.', 'Vezi Prime Creamy Rice')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este crema de orez și la ce folosește?</h3>
<p>Crema de orez este o pudră din făină de orez pregelatinizată, care se leagă cu apă sau lapte rece, fără fierbere. Folosește ca masă rapidă cu carbohidrați: la micul dejun, înainte de antrenament, după antrenament lângă o sursă de proteine sau ca bază pentru rețete.</p>
<h3>Crema de orez este supliment alimentar?</h3>
<p>Nu. Prime Creamy Rice este încadrată ca aliment, nu ca supliment alimentar. Varianta fără aromă are un singur ingredient, făina de orez pregelatinizată.</p>
<h3>Câte calorii are crema de orez?</h3>
<p>O porție de 45 g de <a href="/products/crema-de-orez-fara-aroma">Prime Creamy Rice fără aromă</a> are 158,8 kcal, adică 352,8 kcal la 100 g de pudră. Varianta tort de ciocolată are 155,8 kcal la aceeași porție. Dacă folosești lapte, adaugi caloriile lui.</p>
<h3>Crema de orez are proteine?</h3>
<p>Puține: 3,6 g la porția de 45 g, la varianta fără aromă. Este un aliment cu carbohidrați, așa că proteinele le aduci din lapte, iaurt, ouă sau pudră proteică.</p>
<h3>Crema de orez se fierbe?</h3>
<p>Crema de orez instant nu se fierbe, pentru că amidonul e deja pregelatinizat. Se amestecă 45 g cu 150–200 ml de apă sau lapte rece; pașii sunt în ghidul de preparare.</p>
<h3>Crema de orez este același lucru cu făina de orez?</h3>
<p>Nu chiar. Ambele vin din orez, dar crema de orez instant e făină pregelatinizată, cu amidonul deja gătit și uscat. Făina de orez obișnuită trebuie fiartă înainte s-o mănânci.</p>`;

const SOURCES = sources([
  src('Henselmans M și colab. The Effect of Carbohydrate Intake on Strength and Resistance Training Performance: A Systematic Review. Nutrients. 2022;14(4):856.', '35215506', '10.3390/nu14040856'),
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  src('Burke LM și colab. Carbohydrates for training and competition. J Sports Sci. 2011;29 Suppl 1:S17-27.', '21660838', '10.1080/02640414.2011.585473'),
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'cum-se-prepara-crema-de-orez', title: 'Cum se prepară crema de orez: proporții, pași, greșeli', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-7.jpg?v=1796135732', summary: 'Crema de orez instant se prepară fără foc: 45 g de pudră și 150–200 ml de lichid rece.' },
  { handle: 'crema-orez-inainte-antrenament-cand-cat-mananci', title: 'Crema de orez înainte de antrenament: când și cât mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-crema-orez-inainte-antrenament-cand-cat-mananci.jpg?v=1792059886', summary: 'Cu cât timp înainte și câte porții.' },
]);

const META = {
  handle: 'crema-de-orez-ce-este-la-ce-foloseste',
  title: 'Ce este crema de orez și la ce folosește',
  seoTitle: 'Ce este crema de orez și la ce folosește',
  seoDesc: 'Ce este crema de orez: făină de orez pregelatinizată, fără fierbere. Ce conține o porție de 45 g, la ce folosește, cine o mănâncă și ce nu este.',
  summary: 'Crema de orez este o pudră din făină de orez pregelatinizată, care se leagă cu apă sau lapte rece, fără fierbere. Este un aliment bogat în carbohidrați (35,1 g la 45 g) și folosește ca masă rapidă la micul dejun, înainte sau după antrenament ori ca bază de rețete.',
  keyword: 'ce este crema de orez',
  tags: ['Cremă de orez', 'hub:crema-de-orez', 'intent:ce-este/beneficii:crema-de-orez-la-ce-foloseste'],
  imageAlt: '',
  intrebariRadar: ['Ce este crema de orez și la ce folosește?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['energie', 'fără gluten.', 'cel mai bun', 'absorbție rapid', 'digestie ușoară', 'sursă de carbohidrați'], ['energie', 'mușchi', 'fără gluten']);
