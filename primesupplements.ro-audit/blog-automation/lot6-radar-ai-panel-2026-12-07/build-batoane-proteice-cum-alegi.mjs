// Lotul 6 (7.12.2026), N5 din seo/RADAR-AI-PANEL-ACOPERIRE-2026-12-07.md: articol NOU „cum alegi un baton proteic după etichetă”.
// Întrebări din Radar: „Ce batoane proteice sunt bune și nu au mult zahăr?”, „Batoane proteice cu 20 g de proteină”,
//   „De unde cumpăr batoane proteice în România?”. Handle verificat azi în Admin API: nu există.
// Nu dublează: baton-proteic-ciocolata-comparatie-nutritionala (baton vs ciocolată, studii), batoane-proteice-pentru-refacere (după antrenament),
//   gustari-proteice-birou-idei-sub-250-kcal. Ciorna ascunsă batoane-proteice-ghid-comparatie a fost doar citită (handle nefolosit, nimic copiat).
// Fapte de produs (Admin API, doar citire, 7.12.2026; toate ACTIVE): baton-proteic-capsuni și baton-proteic-caramel-sarat: 55 g, 20 g proteine,
//   209 kcal, 4,80 g zaharuri (8,72 g/100 g), 16,16 g polioli (29,39 g/100 g); baton-proteic-cocos-si-caramel: 258 kcal, 14,75 g zaharuri
//   (26,82 g/100 g), 11 g polioli (20 g/100 g); baton-proteic-ciocolata-fructe-de-padure: 246 kcal, 12,93 g zaharuri (23,52 g/100 g), 11 g polioli.
//   Toate: „cu zahăr și îndulcitor” (sirop de maltitol), matrice proteică din zer, peptide de colagen, soia, lapte praf integral.
//   NU se scrie „fără zahăr”. Procentul din energie dat de proteine: 38% (căpșuni) și 31% (cocos) sunt de pe paginile produselor.
//   Nefolosit: carbohidrații per baton la ciocolată și fructe de pădure (pagina dă 20,96 g per baton, dar 46,52 g/100 g – nu se potrivesc).
// Legislație citită azi pe EUR-Lex (RO): Reg. 1924/2006 anexa (SURSĂ DE PROTEINE 12%, BOGAT ÎN PROTEINE 20% din energie; FĂRĂ ZAHARURI ≤ 0,5 g/100 g;
//   CONȚINUT REDUS DE ZAHARURI ≤ 5 g/100 g la solide); Reg. 1169/2011 anexa III pct. 2.2 și 2.4 (mențiunea „cu zahăr (zaharuri) și îndulcitor(i)”,
//   peste 10% polioli adăugați → „Consumul excesiv poate cauza efecte laxative”); Reg. 432/2012 (mențiunile pentru proteine).
// Fapte despre magazin: /pages/pentru-asistenti-ai (PrimeStore Sibiu, săli partenere, Cargus 1–3 zile lucrătoare). Fără prețuri.
// Studii: 28710145 (Lenhart și Chey 2017 – verificat azi, esummary + rezumat); din biblioteca SURSE-PUBMED.md: 28642676 (Jäger 2017),
//   17077058 (Williams 2006).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'baton-proteic-capsuni', title: 'Baton proteic căpșuni', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_BATONPROTEIC_strawberry_front.jpg?v=1794828862' };
const MIX = { handle: 'pachet-mix-9-batoane-proteice', title: 'Pachet Mix 9 batoane proteice: căpșuni, caramel sărat, cocos', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/pachet-mix-9-batoane-proteice.jpg?v=1792319697' };
const REG1924 = '<a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">Regulamentul (CE) nr. 1924/2006</a>';

const SHORT = shortBox([
  'Citești patru rânduri: proteinele pe baton, „din care zaharuri”, „din care polioli” și caloriile.',
  'Batoanele Prime Supplements au 20 g de proteine la 55 g. Căpșuni și caramel sărat au 4,80 g de zaharuri pe baton; cocos și caramel are 14,75 g.',
  'Mai puțin zahăr înseamnă de obicei mai mulți polioli: 16,16 g la aromele cu 4,80 g de zaharuri, 11 g la celelalte două.',
  'Batoanele noastre sunt „cu zahăr și îndulcitor”. Niciunul nu este „fără zahăr”.',
]);

const BODY = `<p><strong>Batoanele proteice se aleg după etichetă, nu după ambalaj: câte grame de proteine are un baton, câte zaharuri și câți polioli ascunde rândul de carbohidrați, câte calorii aduce și din ce surse vin proteinele. Un baton cu puțin zahăr are aproape mereu polioli în loc, iar asta contează pentru stomac.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile batoane proteice. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice baton.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#eticheta">Ce citești pe eticheta unui baton proteic</a></li>
  <li><a href="#proteine">Câte proteine: ce înseamnă 20 g pe baton</a></li>
  <li><a href="#zaharuri">Zaharuri: ce înseamnă „nu are mult zahăr”</a></li>
  <li><a href="#polioli">Polioli: prețul plătit pentru mai puțin zahăr</a></li>
  <li><a href="#arome">Cele patru arome ale noastre, pe aceleași rânduri</a></li>
  <li><a href="#de-unde">De unde cumperi batoane proteice în România</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="eticheta">Ce citești pe eticheta unui baton proteic</h2>
<p>Pe eticheta unui baton proteic citești cinci lucruri: gramajul, proteinele, zaharurile, poliolii și lista de ingrediente. Restul ține de gust.</p>
${table(['Rândul de pe etichetă', 'Ce cauți', 'De ce contează'], [
  ['Gramajul batonului', 'cât cântărește un baton (de exemplu 55 g)', 'aceleași 20 g de proteine pot veni cu calorii foarte diferite'],
  ['Proteine', 'grame pe baton și la 100 g', 'la 100 g compari corect produse cu gramaje diferite'],
  ['Carbohidrați, din care zaharuri', 'grame la 100 g', 'pragurile legale pentru „conținut redus de zaharuri” se calculează la 100 g'],
  ['Carbohidrați, din care polioli', 'grame pe baton', 'în cantitate mare pot deranja stomacul'],
  ['Lista de ingrediente și alergenii', 'sursele de proteine, siropurile, laptele, soia, glutenul', 'apar în ordinea descrescătoare a cantității'],
])}
<p>Dacă vrei comparația dintre un baton și un desert obișnuit, ea este făcută separat, în <a href="/blogs/news/baton-proteic-ciocolata-comparatie-nutritionala">baton proteic sau ciocolată: comparație nutrițională</a>. Aici rămânem la alegerea între batoane.</p>

<h2 id="proteine">Câte proteine: ce înseamnă 20 g pe baton</h2>
<p>Un baton cu 20 g de proteine acoperă capătul de jos al unei porții de proteine pentru cine se antrenează. Poziția Societății Internaționale de Nutriție Sportivă vorbește despre porții de 20–40 g, în cadrul a 1,4–2,0 g de proteine pe kilogram corp pe zi (${pubmed('28642676', 'Jäger și colab., 2017')}). Un studiu mic, pe 23 de femei, a găsit că un baton cu mai multe proteine și fibre a fost urmat de un prânz cu 5% mai puține calorii decât un baton bogat în grăsimi și zahăr (${pubmed('17077058', 'Williams și colab., 2006')}); studiul e scurt și nu separă proteinele de fibre.</p>
<ul>
  <li><strong>Cât din calorii vin din proteine.</strong> Potrivit ${REG1924}, „bogat în proteine” se poate scrie doar dacă proteinele dau cel puțin 20% din valoarea energetică, iar „sursă de proteine” de la 12%. La <a href="/products/baton-proteic-capsuni">batonul proteic căpșuni</a>, proteinele dau 38% din energie.</li>
  <li><strong>Din ce surse vin.</strong> Batoanele noastre folosesc o matrice din concentrat proteic din zer, peptide de colagen, izolat proteic din soia și lapte praf integral. Eticheta nu spune proporția dintre ele, așa că nu o ghicim nici noi.</li>
</ul>
<p>Mențiunile autorizate în UE sunt legate de nutrient, nu de baton. Din ${REG}: „Proteinele contribuie la creșterea masei musculare” și „Proteinele contribuie la menținerea masei musculare”. Câte proteine îți trebuie pe zi calculezi în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi: calcul pe greutate și obiectiv</a>.</p>

${productBox(P, 'Un baton de 55 g: 20 g de proteine, 209 kcal, 4,80 g zaharuri și 16,16 g polioli. Baton cu zahăr și îndulcitor; la bucată sau cutie de 12.', 'Vezi batonul proteic căpșuni')}

<h2 id="zaharuri">Zaharuri: ce înseamnă „nu are mult zahăr”</h2>
<p>„Nu are mult zahăr” nu este o expresie legală; legea definește doar două praguri, ambele la 100 g. Potrivit ${REG1924}, „fără zaharuri” înseamnă cel mult 0,5 g de zaharuri la 100 g, iar „conținut redus de zaharuri” cel mult 5 g la 100 g, la alimentele solide.</p>
<p>Aplică pragurile pe orice baton. Aromele noastre cu cele mai puține zaharuri, căpșuni și <a href="/products/baton-proteic-caramel-sarat">caramel sărat</a>, au 8,72 g la 100 g, adică 4,80 g pe baton. Sunt peste pragul de 5 g la 100 g, de aceea nu le numim „cu conținut redus de zaharuri” și cu atât mai puțin „fără zahăr”. Denumirea lor corectă este „baton proteic cu zahăr și îndulcitor”, mențiune cerută de ${REG1169} când un produs are și zahăr adăugat, și îndulcitor.</p>

<h2 id="polioli">Polioli: prețul plătit pentru mai puțin zahăr</h2>
<p>Poliolii sunt îndulcitorii care înlocuiesc o parte din zahăr; pe etichetă apar la „din care polioli”, iar în lista de ingrediente ca maltitol, sorbitol, xilitol sau eritritol. Legal, ei nu se numără la zaharuri, așa că un baton poate avea puține zaharuri și mulți polioli.</p>
<p>O analiză sistematică a 79 de lucrări a găsit că poliolii pot da, în funcție de doză, flatulență, disconfort abdominal și efect laxativ, atât la oameni sănătoși, cât și la cei cu colon iritabil, iar absorbția lor scade când sunt consumați mai mulți împreună (${pubmed('28710145', 'Lenhart și Chey, 2017')}). Toleranța diferă de la om la om.</p>
<p>De aceea ${REG1169} cere, la alimentele cu peste 10% polioli adăugați, avertismentul „Consumul excesiv poate cauza efecte laxative”. Îl găsești și pe batoanele noastre, îndulcite cu sirop de maltitol. Dacă ai stomacul sensibil, începe cu un baton pe zi.</p>

<h2 id="arome">Cele patru arome ale noastre, pe aceleași rânduri</h2>
<p>Toate cele patru batoane Prime Supplements (gama Delicious Bar) au 55 g și 20 g de proteine; diferă la calorii, zaharuri și polioli. Cifrele sunt cele de pe paginile produselor; dacă eticheta de pe ambalaj diferă, ea are prioritate.</p>
${table(['Aromă (baton de 55 g)', 'Proteine', 'Energie', 'Zaharuri pe baton', 'Zaharuri la 100 g', 'Polioli pe baton'], [
  ['<a href="/products/baton-proteic-capsuni">Căpșuni</a>', '20 g', '209 kcal', '4,80 g', '8,72 g', '16,16 g'],
  ['<a href="/products/baton-proteic-caramel-sarat">Caramel sărat</a>', '20 g', '209 kcal', '4,80 g', '8,72 g', '16,16 g'],
  ['<a href="/products/baton-proteic-ciocolata-fructe-de-padure">Ciocolată și fructe de pădure</a>', '20 g', '246 kcal', '12,93 g', '23,52 g', '11 g'],
  ['<a href="/products/baton-proteic-cocos-si-caramel">Cocos și caramel</a>', '20 g', '258 kcal', '14,75 g', '26,82 g', '11 g'],
])}
<ul>
  <li><strong>Vrei cât mai puține zaharuri și calorii:</strong> căpșuni sau caramel sărat, cu prețul celor mai mulți polioli.</li>
  <li><strong>Tolerezi greu îndulcitorii:</strong> cocos și caramel sau ciocolată și fructe de pădure au cu aproximativ 5 g mai puțini polioli, dar cu 8–10 g mai multe zaharuri.</li>
</ul>

<h2 id="de-unde">De unde cumperi batoane proteice în România</h2>
<p>Batoane proteice găsești în magazinele online de suplimente, în supermarketuri și la recepția sălilor; oriunde le cumperi, caută întâi eticheta completă, cu valori nutriționale, ingrediente și alergeni.</p>
<p>Batoanele Prime Supplements se comandă din colecția <a href="/collections/batoane-proteice">batoane proteice</a> de pe primesupplements.ro, la bucată sau în cutie de 12, cu livrare prin curier în toată România, de obicei în 1–3 zile lucrătoare. Le găsești și în magazinul nostru fizic PrimeStore din Sibiu (Strada Rahovei nr. 45A) și la recepția sălilor partenere.</p>

${productBox(MIX, 'Nouă batoane de 55 g, câte trei din aromele căpșuni, caramel sărat și cocos cu caramel: le poți compara pe rând, cu eticheta în față.', 'Vezi pachetul mix')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce batoane proteice sunt bune și nu au mult zahăr?</h3>
<p>Cele la care eticheta arată multe proteine și puține zaharuri la 100 g, cu polioli pe care îi tolerezi. Ca reper legal, „conținut redus de zaharuri” înseamnă cel mult 5 g la 100 g. Batoanele noastre căpșuni și caramel sărat au 8,72 g de zaharuri la 100 g (4,80 g pe baton) și 16,16 g de polioli pe baton.</p>
<h3>Batoane proteice cu 20 g de proteină: ce verifici pe etichetă?</h3>
<p>Gramajul batonului și caloriile, pentru că 20 g de proteine pot veni într-un baton de 55 g sau într-unul mult mai mare. Toate cele patru batoane Prime Supplements au 20 g de proteine la 55 g, adică 36 g la 100 g, și între 209 și 258 kcal.</p>
<h3>De unde cumpăr batoane proteice în România?</h3>
<p>Din magazine online de suplimente, supermarketuri și săli. Batoanele Prime Supplements se comandă de pe primesupplements.ro, cu livrare în toată România, și se găsesc în magazinul PrimeStore din Sibiu și în sălile partenere.</p>
<h3>Câtă proteină are un baton proteic?</h3>
<p>Diferă de la un produs la altul, de aceea citești rândul „proteine” pe baton și la 100 g. Batoanele noastre au 20 g la 55 g; reperul din nutriția sportivă este o porție de 20–40 g (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
<h3>Există batoane proteice fără zahăr?</h3>
<p>„Fără zaharuri” se poate scrie doar la cel mult 0,5 g de zaharuri la 100 g. Batoanele noastre nu intră aici: sunt batoane cu zahăr și îndulcitor, cu 4,80–14,75 g de zaharuri pe baton, în funcție de aromă.</p>
`;

const SOURCES = sources([
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Lenhart A, Chey WD. A Systematic Review of the Effects of Polyols on Gastrointestinal Health and Irritable Bowel Syndrome. Adv Nutr. 2017;8(4):587-596.', '28710145', '10.3945/an.117.015560'),
  'Regulamentul (CE) nr. 1924/2006 privind mențiunile nutriționale și de sănătate înscrise pe produsele alimentare (anexa: „sursă de proteine”, „bogat în proteine”, „fără zaharuri”, „conținut redus de zaharuri”). <a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">EUR-Lex</a>',
  'Williams G și colab. High protein high fibre snack bars reduce food intake and improve short term glucose and insulin profiles compared with high fat snack bars. Asia Pac J Clin Nutr. 2006;15(4):443-50. <a href="https://pubmed.ncbi.nlm.nih.gov/17077058/" rel="noopener">PubMed 17077058</a>',
  SRC_REG432,
  'Regulamentul (UE) nr. 1169/2011 privind informarea consumatorilor cu privire la produsele alimentare (anexa III: mențiunile pentru îndulcitori și polioli). <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" rel="noopener">EUR-Lex</a>',
]);

const RELATED = related([
  { handle: 'baton-proteic-ciocolata-comparatie-nutritionala', title: 'Baton proteic sau ciocolată: comparație nutrițională', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-baton-proteic-ciocolata-comparatie-nutritionala-din-sedinta-foto-batoane-prime-fiole-energy-fat-burning-1.jpg?v=1796187880', summary: 'Proteine, calorii, zaharuri și polioli, puse alături la 100 g.' },
  { handle: 'gustari-proteice-birou-idei-sub-250-kcal', title: 'Gustări proteice pentru birou: idei sub 250 de kcal', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-gustari-proteice-birou-idei-sub-250-kcal.jpg?v=1792210038', summary: 'Gustări ușor de dus la birou, cu caloriile și proteinele cunoscute.' },
]);

const META = {
  handle: 'batoane-proteice-cum-alegi',
  title: 'Batoane proteice: cum alegi după proteine, zaharuri și polioli',
  seoTitle: 'Batoane proteice: cum alegi după proteine și zaharuri',
  seoDesc: 'Batoane proteice: ce citești pe etichetă. Proteine pe baton și la 100 g, zaharuri, polioli, calorii și cifrele celor patru arome Prime Supplements.',
  summary: 'Un baton proteic se alege după etichetă: proteine pe baton și la 100 g, zaharuri, polioli și calorii. Batoanele Prime Supplements au 20 g de proteine la 55 g și 4,80–14,75 g de zaharuri pe baton, în funcție de aromă; sunt batoane cu zahăr și îndulcitor.',
  keyword: 'batoane proteice',
  tags: ['Batoane proteice', 'hub:batoane-proteice', 'intent:cum-alegi:batoane-proteice-eticheta'],
  imageAlt: '',
  intrebariRadar: [
    'Ce batoane proteice sunt bune și nu au mult zahăr?',
    'Batoane proteice cu 20 g de proteină',
    'De unde cumpăr batoane proteice în România?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['prime delicious', 'cel mai bun', ' lei'], ['fără zahăr', 'cel mai bun']);
