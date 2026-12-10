// Lotul 7, extinderea din 10.12.2026, articolul 15: „turmeric sau curcuma este același lucru”, „curcuma sau curcumina”.
// Unghi îngust: doar numele (plantă, condiment, compus, extract). „Ce este și cum se ia” rămâne în articolul 1
//   (turmeric-cu-piperina-ce-este-cum-se-ia, scris în paralel; linkul dă 404 până la publicare).
// Dubluri verificate azi (Admin API): niciun articol cu „turmeric” sau „curcum” în titlu; handle-ul nu există.
// Fapte de produs: turmeric-extract-80-caps (ACTIVE, stoc 26), Admin API 10.12.2026: 400 mg extract din rădăcină de turmeric
//   (Curcuma longa L., 95% curcuminoide) = 380 mg curcuminoide; 5,3 mg extract de piper negru (95% piperină) = 5 mg piperină;
//   o capsulă pe zi, preferabil în timpul mesei; 80 de capsule; nu se recomandă sub 18 ani, în sarcină sau alăptare; capsulă din gelatină.
// Plantă fără mențiuni de sănătate autorizate: niciun efect promis; studiile doar ca „s-a studiat…”.
// PMID-uri verificate azi (esummary + rezumat citit): 17044766 (Tayyem 2006), 28074653 (Nelson 2017), 22725836 (Volak 2013),
//   9619120 (Shoba 1998, și în SURSE-PUBMED.md).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'turmeric-extract-80-caps', title: 'Extract de turmeric cu piperină – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_TURMERIC_80caps_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Turmeric și curcuma sunt două nume pentru aceeași plantă, Curcuma longa, și pentru condimentul galben făcut din rădăcina ei.',
  'Curcumina nu este planta, ci un compus din rădăcină. Împreună cu alți doi compuși înrudiți formează grupul numit curcuminoide.',
  `Pudra de turmeric analizată într-un studiu avea în medie 3,14% curcumină (${pubmed('17044766', 'Tayyem și colab., 2006')}); un extract standardizat la 95% curcuminoide este altceva decât condimentul.`,
  'Turmericul nu are mențiuni de sănătate autorizate în UE. Pe etichetă cauți denumirea latină, standardizarea și miligramele pe capsulă.',
]);

const BODY = `<p><strong>Da, turmeric sau curcuma este același lucru: două nume pentru planta Curcuma longa și pentru condimentul galben obținut din rădăcina ei. Curcumina este altceva: un compus din această rădăcină, cel care îi dă culoarea. Pe un supliment, diferența care contează este între pudra de rădăcină și extractul standardizat în curcuminoide.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc extractul nostru de turmeric cu piperină, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#acelasi-lucru">Turmeric sau curcuma: este același lucru</a></li>
  <li><a href="#curcuma-sau-curcumina">Curcuma sau curcumina: planta și compusul</a></li>
  <li><a href="#extract-standardizat">Ce înseamnă „95% curcuminoide” pe etichetă</a></li>
  <li><a href="#piperina">De ce apare piperina lângă turmeric</a></li>
  <li><a href="#studii">Ce s-a studiat și ce spune legea</a></li>
  <li><a href="#eticheta">Cum citești eticheta, oricum s-ar numi produsul</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="acelasi-lucru">Turmeric sau curcuma: este același lucru</h2>
<p>Turmeric și curcuma numesc aceeași plantă, Curcuma longa, din familia ghimbirului, și același condiment galben făcut din rădăcina ei uscată și măcinată. „Curcuma” vine din denumirea latină a plantei, iar „turmeric” este numele sub care condimentul a intrat la noi din engleză.</p>
<p>De aceea, pe un borcan de condiment poți găsi oricare dintre cele două nume, iar conținutul este același. Pe un supliment alimentar, denumirea care nu lasă loc de interpretări este cea latină, trecută în lista de ingrediente. Pe eticheta noastră scrie „extract din rădăcină de turmeric (Curcuma longa L.)”.</p>
<p>Dacă vezi „curcuma” pe un produs și „turmeric” pe altul, nu ai două plante diferite. Ai două obiceiuri de etichetare. Ce le poate deosebi cu adevărat este forma: pudră de rădăcină sau extract.</p>

<h2 id="curcuma-sau-curcumina">Curcuma sau curcumina: planta și compusul</h2>
<p>Curcuma este planta, iar curcumina este un compus din rădăcina ei, pigmentul care dă culoarea galbenă. Cele două cuvinte seamănă, dar nu se pot înlocui unul cu altul.</p>
<p>Curcumina face parte dintr-un grup de trei compuși înrudiți, numiți curcuminoide: curcumina, demetoxicurcumina și bisdemetoxicurcumina (${pubmed('22725836', 'Volak și colab., 2013')}). Când o etichetă spune „curcuminoide”, se referă la toți trei, nu doar la curcumină.</p>
<p>Cât din rădăcină este curcumină? Puțin. Un studiu care a analizat 28 de produse vândute drept pudră de turmeric sau curry a găsit, în pudra de turmeric simplă, în medie 3,14% curcumină din greutate, iar în amestecurile de curry cantități mici și foarte variabile (${pubmed('17044766', 'Tayyem și colab., 2006')}). O recenzie de chimie farmaceutică dă pentru curcumină o pondere de până la aproximativ 5% din turmeric (${pubmed('28074653', 'Nelson și colab., 2017')}).</p>
${table(['Cuvântul', 'Ce este', 'Unde îl întâlnești'], [
  ['Turmeric', 'planta Curcuma longa și condimentul din rădăcina ei', 'borcane de condimente, etichete de suplimente'],
  ['Curcuma', 'același lucru; numele vine din denumirea latină', 'borcane de condimente, denumirea latină din lista de ingrediente'],
  ['Curcumină', 'un compus din rădăcină, pigmentul galben', 'articole, studii, unele etichete'],
  ['Curcuminoide', 'grupul de trei compuși din care face parte curcumina', 'standardizarea extractelor („95% curcuminoide”)'],
  ['Extract de turmeric', 'rădăcină concentrată, cu un conținut declarat de curcuminoide', 'suplimente alimentare în capsule'],
])}

${productBox(P, 'Per capsulă: 400 mg extract din rădăcină de turmeric (Curcuma longa L.), din care 380 mg curcuminoide, plus 5 mg piperină. O capsulă pe zi, preferabil în timpul mesei.', 'Vezi extractul de turmeric')}

<h2 id="extract-standardizat">Ce înseamnă „95% curcuminoide” pe etichetă</h2>
<p>„Standardizat la 95% curcuminoide” înseamnă că producătorul declară cât din extract este format din curcuminoide: 95 de părți din 100. Este o cifră despre compoziție, nu o promisiune despre efect.</p>
<p>La <a href="/products/turmeric-extract-80-caps">extractul nostru de turmeric cu piperină</a>, o capsulă are 400 mg de extract din rădăcină de turmeric, din care 380 mg curcuminoide. Socoteala e simplă: 400 mg × 95% = 380 mg.</p>
<p>Ca să vezi diferența față de condiment, iată un calcul aproximativ. La media de 3,14% curcumină din studiul de mai sus, 380 mg ar însemna în jur de 12 g de pudră de turmeric. Comparația e orientativă: studiul a măsurat doar curcumina, iar eticheta noastră declară curcuminoidele în total, deci cifrele nu se suprapun perfect.</p>
<p>Concluzia practică: o linguriță de condiment în mâncare și o capsulă de extract nu sunt același produs, chiar dacă pe amândouă scrie „turmeric” sau „curcuma”. Una este aliment, cealaltă este supliment alimentar, cu doză zilnică și atenționări pe etichetă.</p>

<h2 id="piperina">De ce apare piperina lângă turmeric</h2>
<p>Piperina este un compus din piperul negru și apare lângă turmeric pentru că s-a studiat cum schimbă absorbția curcuminei. Capsula noastră are 5,3 mg de extract din fructe de piper negru, standardizat la 95% piperină, adică 5 mg de piperină.</p>
<p>Studiul de la care a pornit combinația este vechi și mic: la voluntari sănătoși, după 2 g de curcumină luată singură, nivelurile din sânge au fost foarte mici sau nedetectabile, iar cu 20 mg de piperină biodisponibilitatea a crescut cu 2000% (${pubmed('9619120', 'Shoba și colab., 1998')}). Limitele: doze diferite de cele dintr-o capsulă obișnuită și o măsurătoare de câteva ore. Mai mult compus în sânge nu înseamnă un efect dovedit.</p>
<p>Explicația pe larg, cu tot ce scrie pe etichetă și cum se ia, este în ghidul <a href="/blogs/news/turmeric-cu-piperina-ce-este-cum-se-ia">turmeric cu piperină: ce este și cum se ia</a>.</p>

<h2 id="studii">Ce s-a studiat și ce spune legea</h2>
<p>În Uniunea Europeană, turmericul, curcuma și curcumina nu au nicio mențiune de sănătate autorizată, deci un supliment cu turmeric nu are voie să promită un efect. Lista mențiunilor permise este în ${REG}, iar turmericul nu apare acolo.</p>
<p>Cercetare există, și multă. Recenzia citată mai sus numără peste 120 de studii clinice cu curcuminoide și notează că niciun studiu dublu-orb, controlat cu placebo, nu a avut succes, iar curcumina este descrisă ca un compus instabil, care ajunge greu în sânge (${pubmed('28074653', 'Nelson și colab., 2017')}). Pe scurt: s-a studiat mult, iar rezultatele nu au dus la o mențiune autorizată în UE.</p>
<p>De aceea, în acest articol nu găsești „la ce e bun”. Găsești ce este, cum se numește corect și ce scrie pe etichetă. Aceeași regulă o aplicăm și altor plante, de exemplu în ghidul despre <a href="/blogs/news/alpinia-galanga-beneficii">Alpinia galanga, o rudă din familia ghimbirului</a>.</p>

<h2 id="eticheta">Cum citești eticheta, oricum s-ar numi produsul</h2>
<p>Indiferent dacă pe ambalaj scrie turmeric, curcuma sau curcumină, eticheta se citește în aceiași pași. Îi folosim și noi când comparăm două produse.</p>
<ul>
  <li><strong>Denumirea latină:</strong> Curcuma longa. Dacă lipsește, nu știi sigur ce plantă este.</li>
  <li><strong>Partea de plantă și forma:</strong> pudră de rădăcină sau extract din rădăcină.</li>
  <li><strong>Standardizarea:</strong> procentul de curcuminoide și miligramele care rezultă pe capsulă.</li>
  <li><strong>Ce mai conține:</strong> piperină (cât), învelișul capsulei, agenții de încărcare. La noi: capsulă din gelatină, deci nu e potrivită pentru vegetarieni sau vegani, și maltodextrină.</li>
  <li><strong>Doza zilnică:</strong> la noi, o capsulă pe zi, preferabil în timpul mesei; nu se depășește.</li>
  <li><strong>Atenționările:</strong> eticheta noastră spune că produsul nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează.</li>
</ul>
<p>Întreabă medicul sau farmacistul înainte dacă iei un tratament (inclusiv anticoagulante), dacă ai o afecțiune sau dacă ai programată o intervenție chirurgicală. Cum deosebești două condimente cu nume apropiate am arătat și în articolul <a href="/blogs/news/scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta">scorțișoară Ceylon vs Cassia</a>.</p>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP), iar extractul de turmeric este notificat ca supliment alimentar.</p>

${productBox(P, 'Extract din rădăcină de turmeric standardizat la 95% curcuminoide, cu 5 mg piperină per capsulă. Flaconul de 80 de capsule ajunge 80 de zile. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă extractul de turmeric')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Turmeric sau curcuma este același lucru?</h3>
<p>Da. Sunt două nume pentru aceeași plantă, Curcuma longa, și pentru condimentul galben din rădăcina ei. Pe etichetă, denumirea latină îți confirmă că este vorba despre aceeași plantă.</p>
<h3>Curcuma sau curcumina?</h3>
<p>Curcuma este planta, curcumina este un compus din rădăcina ei. Pudra de turmeric analizată într-un studiu avea în medie 3,14% curcumină (${pubmed('17044766', 'Tayyem și colab., 2006')}), deci cele două cuvinte nu înseamnă aceeași cantitate.</p>
<h3>Ce sunt curcuminoidele?</h3>
<p>Un grup de trei compuși înrudiți din rădăcina de turmeric: curcumina, demetoxicurcumina și bisdemetoxicurcumina. Extractele se standardizează de obicei în curcuminoide; al nostru are 95%, adică 380 mg pe capsulă.</p>
<h3>Turmericul din bucătărie este același cu cel din capsule?</h3>
<p>Planta este aceeași, forma nu. Condimentul este rădăcină măcinată, iar capsula noastră conține extract concentrat, cu un conținut declarat de curcuminoide, plus piperină. Capsula are doză zilnică și atenționări pe etichetă.</p>
<h3>Curry și turmeric sunt același lucru?</h3>
<p>Nu. Curry este un amestec de condimente în care turmericul este doar unul dintre ingrediente. În studiul citat, pudrele de curry aveau cantități mici și foarte variabile de curcumină (${pubmed('17044766', 'Tayyem și colab., 2006')}).</p>

<p>Alte capsule cu vitamine, minerale și extracte găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Tayyem RF și colab. Curcumin content of turmeric and curry powders. Nutr Cancer. 2006;55(2):126-31.', '17044766', '10.1207/s15327914nc5502_2'),
  src('Nelson KM și colab. The Essential Medicinal Chemistry of Curcumin. J Med Chem. 2017;60(5):1620-1637.', '28074653', '10.1021/acs.jmedchem.6b00975'),
  src('Volak LP și colab. Effect of a herbal extract containing curcumin and piperine on midazolam, flurbiprofen and paracetamol (acetaminophen) pharmacokinetics in healthy volunteers. Br J Clin Pharmacol. 2013;75(2):450-62.', '22725836', '10.1111/j.1365-2125.2012.04364.x'),
  src('Shoba G și colab. Influence of piperine on the pharmacokinetics of curcumin in animals and human volunteers. Planta Med. 1998;64(4):353-6.', '9619120', '10.1055/s-2006-957450'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta', title: 'Scorțișoară Ceylon vs Cassia: diferențe și care e mai bună', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-scortisoara-ieftina-vs-ceylon-diferenta-pret-2026-1773330171270_f2635227-4f73-4608-bfba-90729d76a990.png?v=1792125219', summary: 'Două condimente cu același nume pe raft: cum le deosebești după etichetă.' },
  { handle: 'alpinia-galanga-beneficii', title: 'Alpinia galanga (galangal): ce este și ce scrie pe etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-secrete-eficienta-pre-workout-fara-cafeina-2026-1776133857371.png?v=1792130082', summary: 'O altă plantă din familia ghimbirului, explicată doar prin etichetă.' },
]);

const META = {
  handle: 'turmeric-sau-curcuma-este-acelasi-lucru',
  title: 'Turmeric sau curcuma: este același lucru? Dar curcumina?',
  seoTitle: 'Turmeric sau curcuma: este același lucru? Și curcumina',
  seoDesc: 'Turmeric sau curcuma este același lucru: aceeași plantă, Curcuma longa. Vezi ce este curcumina, ce sunt curcuminoidele și cum citești eticheta.',
  summary: 'Turmeric și curcuma sunt două nume pentru aceeași plantă, Curcuma longa, și pentru condimentul din rădăcina ei. Curcumina este un compus din rădăcină; pe un supliment contează dacă ai pudră sau extract standardizat în curcuminoide.',
  keyword: 'turmeric sau curcuma este același lucru',
  tags: ['Sănătate', 'hub:vitamine-si-minerale', 'intent:comparatie:turmeric-sau-curcuma'],
  imageAlt: '',
  intrebariRadar: ['turmeric sau curcuma este același lucru', 'curcuma sau curcumina'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['antiinflamator', 'ajută la', 'subțiaz', 'imunit', 'articulații', 'dureri'],
  ['antiinflamator', 'ajută', 'efect', 'beneficii', 'sănătos']);
