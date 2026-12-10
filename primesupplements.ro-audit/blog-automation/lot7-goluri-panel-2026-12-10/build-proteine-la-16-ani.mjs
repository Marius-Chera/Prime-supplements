// Lotul 7 (10.12.2026), extindere, nr. 51: articol NOU „Proteine la 16 ani”.
// Căutări (Google România): „proteine la 16 ani”, „necesar proteine adolescenți” – puse ca întrebări <h3> în FAQ.
// Unghi îngust: DOAR proteinele (câte grame, din ce mâncare, ce scrie pe eticheta pudrei). Tabloul general al suplimentelor la minori
//   este în articolul nr. 10, suplimente-pentru-adolescenti-sportivi (scris în paralel, 404 până la publicare) – legat, nu repetat.
// REGULA PENTRU ADOLESCENȚI (brief): ton prudent; mâncarea întâi; suplimentele doar cu acordul părinților și, la nevoie, al medicului;
//   atenționările de vârstă citate exact. Nu stabilim doze de pudră pentru minori. Nicio mențiune de sănătate folosită ca argument pentru
//   minori (de aceea articolul nu citează Reg. 432/2012). Caseta produsului există (structura obligatorie), dar are textul etichetei și
//   butonul „Citește eticheta”, nu „Cumpără”.
// Dubluri verificate (Admin API, citire, 10.12.2026): handle liber (404); niciun articol publicat cu „16”, „adolescen*” sau „copii” în titlu.
//   Apropiate, din alt unghi: cata-proteina-trebuie-zi-calcul-greutate-obiectiv (adulți), proteine-dupa-30-de-ani.
// Fapte de produs (Admin API + pagina publică, 10.12.2026): prime-whey-1000g, ACTIVE, stoc 465.
//   Denumire pe etichetă: „supliment alimentar pentru adulți, sub formă de pulbere, cu arome și îndulcitori”.
//   Atenționare: „Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.” (eticheta NU dă o vârstă în ani)
//   Porție 30 g: 24,4 g proteine, 120,6 kcal (Blueberry Vanilla); 1–4 porții pe zi pentru adulți; ingrediente: concentrat proteic din zer,
//   glicină, L-lizină, arome, îndulcitori (sucraloză, acesulfam-K); alergen: lapte; unitate care procesează ou, soia, grâu.
//   unt-de-arahide: 26 g proteine la 100 g (rezumatul articolului unt-de-arahide-beneficii-sportivi, citit azi).
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit):
//   23475076 (Aerenhouts 2013: 60 de adolescenți sprinteri urmăriți 2 ani; aport mediu 1,4–1,6 g/kg/zi; pentru bilanț azotat pozitiv
//     1,46 g/kg/zi la fete și 1,35 la băieți; ~1,5 g/kg/zi suficient și în vârful de creștere; aportul nu trebuie crescut atunci),
//   24668620 (Desbrow 2014, poziția Sports Dietitians Australia: nevoile se acoperă din alimente de bază, nu din suplimente; proteine și
//     carbohidrați de calitate repartizați pe zi, mai ales după antrenament),
//   28748643 (Whitehouse și Lawlis 2017: 87 de sportivi de 13–18 ani; 60% foloseau suplimente proteice; antrenorii le-au propus în 50%
//     din cazuri; cel mai des răspuns la „ce riscuri au” a fost „nu știu”, 22%; studiu-pilot, chestionar).
//   Din biblioteca SURSE-PUBMED.md: 28642676 (Jäger 2017: 1,4–2,0 g/kg/zi la adulții care se antrenează).
// NEVERIFICAT, lăsat pe dinafară: valorile de referință EFSA pentru adolescenți (site-ul EFSA și Wiley blochează citirea automată);
//   gramele de proteine din ouă, carne, lactate (nu sunt pe site-ul nostru); orice legătură între proteine și creșterea în înălțime.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };

const SHORT = shortBox([
  'Proteine la 16 ani: întâi din mâncare, adică ouă, lactate, carne, pește, leguminoase, la fiecare masă.',
  `Un studiu pe adolescenți sprinteri a găsit că aproximativ 1,5 g de proteine pe kg corp pe zi au fost suficiente, chiar și în perioada de creștere rapidă (${pubmed('23475076', 'Aerenhouts și colab., 2013')}).`,
  'Prime Whey este, pe etichetă, un „supliment alimentar pentru adulți”, iar atenționarea spune: „Nu se recomandă copiilor”.',
  'O pudră proteică la un minor se hotărăște cu părinții și, la nevoie, cu medicul. Noi nu dăm doze pentru minori.',
]);

const BODY = `<p><strong>La 16 ani, proteinele se iau întâi din mâncare: ouă, lactate, carne, pește și leguminoase. Un studiu pe adolescenți sprinteri a găsit că aproximativ 1,5 g de proteine pe kilogram corp pe zi au fost suficiente, chiar și în perioada de creștere rapidă. Pudra proteică este un supliment pentru adulți; la un minor o hotărăsc părinții și medicul.</strong> Sursa cifrei: ${pubmed('23475076', 'Aerenhouts și colab., 2013')}.</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Articolul este pentru adolescenți și pentru părinții lor. Atenționările de vârstă sunt citate exact cum apar pe pagina produsului nostru; aceleași rânduri le poți căuta pe orice etichetă.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#necesar">Necesar de proteine la adolescenți: câte grame pe zi</a></li>
  <li><a href="#din-mancare">De unde iei proteinele la 16 ani</a></li>
  <li><a href="#pudra">Pudra proteică la 16 ani: ce scrie pe etichetă</a></li>
  <li><a href="#cine-decide">Cine propune pudra și cine decide</a></li>
  <li><a href="#greseli">Trei greșeli frecvente</a></li>
  <li><a href="#parinti">Pentru părinți: ce verificați</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="necesar">Necesar de proteine la adolescenți: câte grame pe zi</h2>
<p>Pentru un adolescent care face sport, reperul cel mai apropiat din studii este de aproximativ 1,5 g de proteine pe kilogram corp pe zi. Vine dintr-un studiu belgian care a urmărit doi ani 60 de adolescenți sprinteri și a măsurat bilanțul de azot din urină (${pubmed('23475076', 'Aerenhouts și colab., 2013')}).</p>
<p>Ce au găsit autorii:</p>
<ul>
  <li>Adolescenții mâncau, în medie, între 1,4 și 1,6 g de proteine pe kg corp pe zi, din alimentația obișnuită.</li>
  <li>Pentru un bilanț pozitiv a fost nevoie de 1,46 g/kg pe zi la fete și de 1,35 g/kg pe zi la băieți.</li>
  <li>Rezultatul nu a diferit în timpul puseului de creștere față de perioada de după. Concluzia autorilor: aportul de proteine nu trebuie mărit în perioadele de creștere rapidă.</li>
</ul>
${table(['Greutate', 'Băieți (1,35 g/kg)', 'Fete (1,46 g/kg)'], [
  ['50 kg', 'aprox. 68 g pe zi', 'aprox. 73 g pe zi'],
  ['60 kg', 'aprox. 81 g pe zi', 'aprox. 88 g pe zi'],
  ['70 kg', 'aprox. 95 g pe zi', 'aprox. 102 g pe zi'],
  ['80 kg', 'aprox. 108 g pe zi', 'aprox. 117 g pe zi'],
])}
<p>Limitele: sunt 60 de sprinteri, nu adolescenți care fac forță la sală, iar tabelul este calculul nostru pe cifrele din studiu, nu o rețetă. Pentru comparație, la adulții care se antrenează, poziția unei societăți internaționale de nutriție sportivă dă 1,4–2,0 g/kg pe zi (${pubmed('28642676', 'Jäger și colab., 2017')}). Calculul pentru adulți este în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>

${productBox(P, 'Pe etichetă: „supliment alimentar pentru adulți”. Atenționare: „Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.” La un minor, se discută întâi cu părinții și cu medicul.', 'Citește eticheta')}

<h2 id="din-mancare">De unde iei proteinele la 16 ani</h2>
<p>La 16 ani, proteinele se iau din mese obișnuite, nu din suplimente. Aceasta este poziția asociației dieteticienilor sportivi din Australia: nevoile adolescenților sportivi se acoperă din alimente de bază, cu proteine și carbohidrați de calitate repartizați pe toată ziua, mai ales după antrenament (${pubmed('24668620', 'Desbrow și colab., 2014')}).</p>
<p>Practic, pui un aliment bogat în proteine la fiecare masă și gustare:</p>
<ul>
  <li><strong>Dimineața:</strong> ouă, iaurt, brânză de vaci sau lapte, lângă pâine ori cereale.</li>
  <li><strong>La prânz și seara:</strong> carne, pește sau leguminoase (fasole, linte, năut), cu orez, cartofi sau paste și legume.</li>
  <li><strong>După sală:</strong> o masă normală sau o gustare, de exemplu un sandviș cu ou ori un iaurt cu fructe.</li>
  <li><strong>Gustări:</strong> lactate, nuci, <a href="/products/unt-de-arahide">unt de arahide</a> pe pâine. Untul de arahide Prime Health este un aliment cu 26 g de proteine la 100 g; detalii în articolul <a href="/blogs/news/unt-de-arahide-beneficii-sportivi">unt de arahide: proteine și valori la 100 g</a>.</li>
</ul>
<p>Dacă sari des peste mese sau mănânci puțin, problema nu se rezolvă cu o pudră. Se rezolvă cu mese.</p>

<h2 id="pudra">Pudra proteică la 16 ani: ce scrie pe etichetă</h2>
<p>O pudră proteică este un supliment alimentar pentru adulți, deci la 16 ani nu se ia din proprie inițiativă. Pe pagina <a href="/products/prime-whey-1000g">Prime Whey</a>, denumirea de pe etichetă este „supliment alimentar pentru adulți, sub formă de pulbere, cu arome și îndulcitori”, iar atenționarea spune: „Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.”</p>
<p>Eticheta nu dă o vârstă în ani. Noi o citim prudent: până la 18 ani, pudra nu se folosește fără acordul părinților și fără o discuție cu medicul.</p>
<p>Ca să știi despre ce vorbești cu ei, iată ce conține produsul, conform etichetei:</p>
<ul>
  <li><strong>O porție de 30 g</strong> are 24,4 g de proteine și 120,6 kcal (aroma Blueberry Vanilla).</li>
  <li><strong>Ingrediente:</strong> concentrat proteic din zer, glicină, L-lizină, arome, îndulcitori (sucraloză, acesulfam-K).</li>
  <li><strong>Alergeni:</strong> lapte (zer); produsul este fabricat într-o unitate care procesează și ou, soia, grâu.</li>
  <li><strong>Doza de pe etichetă</strong> (1–4 porții pe zi) este scrisă pentru adulți. Nu o împărți după ureche pentru un minor.</li>
</ul>
<p>Cum se citesc rândurile acestea, pas cu pas, este în ghidul <a href="/blogs/news/citesti-eticheta-unei-proteine-whey-verifici">cum citești eticheta unei proteine whey</a>. Celelalte pudre, tot pentru adulți, sunt în colecția <a href="/collections/pudra-proteica">Pudre proteice</a>.</p>

<h2 id="cine-decide">Cine propune pudra și cine decide</h2>
<p>De obicei, pudra o propune antrenorul sau un coleg de sală, dar decizia este a părinților. Un studiu-pilot australian a întrebat 87 de sportivi de 13–18 ani: 60% foloseau suplimente proteice, iar în jumătate din cazuri ideea venise de la antrenor (${pubmed('28748643', 'Whitehouse și Lawlis, 2017')}).</p>
<p>Întrebați ce riscuri au aceste produse, cel mai des răspuns a fost „nu știu”. Este un chestionar mic, dintr-un singur oraș, dar arată bine problema: mulți adolescenți iau pudră fără să fi citit eticheta. De aceea prima discuție se poartă acasă, cu eticheta în față.</p>

<h2 id="greseli">Trei greșeli frecvente</h2>
<p>Cele mai dese greșeli la 16 ani sunt înlocuirea meselor cu shake-uri, ideea că „mai mult e mai bine” și copierea dozelor de adult.</p>
<ol>
  <li><strong>Shake în loc de masă.</strong> O masă aduce și carbohidrați, fibre, vitamine și minerale; o pudră aduce aproape numai proteine.</li>
  <li><strong>Mai multe proteine în perioada de creștere.</strong> În studiul pe sprinteri, necesarul nu a fost mai mare în puseul de creștere (${pubmed('23475076', 'Aerenhouts și colab., 2013')}).</li>
  <li><strong>Dozele de pe internet.</strong> Sunt calculate pentru adulți. Tabloul complet, cu ce scrie despre vârstă pe fiecare tip de produs, este în articolul <a href="/blogs/news/suplimente-pentru-adolescenti-sportivi">suplimente pentru adolescenți sportivi</a>.</li>
</ol>

<h2 id="parinti">Pentru părinți: ce verificați</h2>
<p>Înainte de orice pudră, verificați trei lucruri: ce mănâncă adolescentul într-o zi obișnuită, ce scrie pe etichetă despre vârstă și ce spune medicul.</p>
<ul>
  <li><strong>Mesele.</strong> Notați trei zile ce mănâncă. De multe ori lipsește micul dejun sau gustarea de după antrenament, nu pudra.</li>
  <li><strong>Eticheta.</strong> Căutați „adulți”, „copiilor”, „sub 18 ani”, lista de alergeni și îndulcitorii.</li>
  <li><strong>Medicul.</strong> Medicul de familie sau un medic de medicină sportivă poate spune dacă o porție de pudră are rost și în ce cantitate. Întrebați mai ales dacă există o afecțiune, o alergie la lapte sau un tratament.</li>
</ul>

${productBox(P, 'Concentrat proteic din zer; 24,4 g de proteine în porția de 30 g (Blueberry Vanilla), conform etichetei. Supliment alimentar pentru adulți; eticheta nu îl recomandă copiilor.', 'Vezi eticheta Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Proteine la 16 ani: de câte ai nevoie?</h3>
<p>Reperul cel mai apropiat din studii este de aproximativ 1,5 g pe kilogram corp pe zi, găsit la adolescenți sprinteri (${pubmed('23475076', 'Aerenhouts și colab., 2013')}). La 60 kg, înseamnă în jur de 80–90 g pe zi, din mâncare. Cifra este un reper dintr-un singur studiu, nu o recomandare medicală.</p>
<h3>Necesar proteine adolescenți: câte grame pe zi?</h3>
<p>În studiul pe 60 de adolescenți sprinteri (${pubmed('23475076', 'Aerenhouts și colab., 2013')}), bilanțul a fost pozitiv la 1,35 g/kg pe zi la băieți și la 1,46 g/kg pe zi la fete. Necesarul nu a crescut în perioada de creștere rapidă. Pentru un adolescent care nu face sport de performanță, întrebați medicul de familie.</p>
<h3>Pot lua proteină whey la 16 ani?</h3>
<p>Prime Whey este, conform etichetei, un supliment alimentar pentru adulți, iar atenționarea spune că nu se recomandă copiilor. La 16 ani nu se ia din proprie inițiativă: întâi revizuiești mesele, apoi părinții întreabă medicul.</p>
<h3>De la ce vârstă poți lua proteine pudră?</h3>
<p>Eticheta Prime Whey vorbește despre adulți și nu dă o vârstă în ani. Noi o citim prudent: de la 18 ani îți alegi singur pudra; până atunci, hotărăsc părinții, cu avizul medicului.</p>
<h3>Ce mănânci după sală la 16 ani, în loc de shake?</h3>
<p>O masă obișnuită cu proteine și carbohidrați: de exemplu carne sau ouă cu orez ori cartofi, sau un iaurt cu fructe și pâine, plus apă. Nu este nevoie de produse speciale.</p>`;

const SOURCES = sources([
  src('Aerenhouts D și colab. Influence of growth rate on nitrogen balance in adolescent sprint athletes. Int J Sport Nutr Exerc Metab. 2013;23(4):409-17.', '23475076', '10.1123/ijsnem.23.4.409'),
  src('Desbrow B și colab. Sports Dietitians Australia position statement: sports nutrition for the adolescent athlete. Int J Sport Nutr Exerc Metab. 2014;24(5):570-84.', '24668620', '10.1123/ijsnem.2014-0031'),
  src('Whitehouse G, Lawlis T. Protein supplements and adolescent athletes: A pilot study investigating the risk knowledge, motivations and prevalence of use. Nutr Diet. 2017;74(5):509-515.', '28748643', '10.1111/1747-0080.12367'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
]);

const RELATED = related([
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Calculul pentru adulți: ținta pe kg și împărțirea pe mese.' },
  { handle: 'citesti-eticheta-unei-proteine-whey-verifici', title: 'Cum citești eticheta unei proteine whey: ce verifici', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-citesti-eticheta-unei-proteine-whey-verifici-din-sedinta-foto-sala-ramat-gantera-prime-whey-2.jpg?v=1792059948', summary: 'Procentul de proteine, ingredientele, porția și alergenii.' },
]);

const META = {
  handle: 'proteine-la-16-ani',
  title: 'Proteine la 16 ani: câte grame pe zi și ce scrie pe etichetă',
  seoTitle: 'Proteine la 16 ani: necesar pe zi și ce spune eticheta',
  seoDesc: 'Proteine la 16 ani: necesarul la adolescenți din studii (circa 1,5 g/kg pe zi), din ce mâncare îl iei și ce scrie pe eticheta unei pudre pentru adulți.',
  summary: 'La 16 ani, proteinele se iau întâi din mâncare. Un studiu pe adolescenți sprinteri a găsit că aproximativ 1,5 g de proteine pe kilogram corp pe zi au fost suficiente, chiar și în perioada de creștere rapidă. Pudra proteică este un supliment pentru adulți; la un minor o hotărăsc părinții și medicul.',
  keyword: 'proteine la 16 ani',
  tags: ['Proteine', 'hub:pudra-proteica', 'intent:public-tinta:proteine-la-16-ani'],
  imageAlt: '',
  intrebariRadar: ['proteine la 16 ani', 'necesar proteine adolescenți'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'masă musculară', 'masa musculară', 'înălțime', 'cumpără'], ['garantat', 'masă musculară', 'cel mai bun']);
