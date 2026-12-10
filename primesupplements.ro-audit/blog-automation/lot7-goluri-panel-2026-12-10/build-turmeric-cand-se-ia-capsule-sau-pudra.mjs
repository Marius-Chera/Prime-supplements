// Lotul 7, extinderea din 10.12.2026, articolul 16: „turmeric când se ia”, „turmeric capsule”, „turmeric pudră”.
// Unghi îngust: momentul (masa, ora) și capsule față de pudră. „Ce este, de ce cu piperină” rămâne în articolul 1
//   (turmeric-cu-piperina-ce-este-cum-se-ia, scris în paralel; linkul dă 404 până la publicare).
// Dubluri verificate azi (Admin API): niciun articol cu „turmeric” sau „curcum” în titlu; handle-ul nu există.
// Fapte de produs: turmeric-extract-80-caps (ACTIVE, stoc 26), Admin API 10.12.2026: 400 mg extract (95% curcuminoide = 380 mg),
//   5,3 mg extract de piper negru (5 mg piperină); o capsulă pe zi, preferabil în timpul mesei; 80 de capsule = 80 de zile;
//   capsulă din gelatină, maltodextrină; nu se recomandă sub 18 ani, în sarcină sau alăptare; a nu se depăși doza zilnică.
//   Eticheta NU precizează ora din zi: articolul nu inventează una.
// Plantă fără mențiuni de sănătate autorizate: niciun efect promis.
// PMID-uri verificate azi (esummary + rezumat citit): 17044766 (Tayyem 2006), 28074653 (Nelson 2017),
//   9619120 (Shoba 1998) și 17999464 (Anand 2007), ultimele două și în SURSE-PUBMED.md.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'turmeric-extract-80-caps', title: 'Extract de turmeric cu piperină – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_TURMERIC_80caps_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Turmeric când se ia: în capsule, cum scrie pe etichetă. La extractul nostru: o capsulă pe zi, preferabil în timpul mesei.',
  'Eticheta nu precizează ora. Dimineața sau seara, alegi masa pe care nu o sari, ca să nu uiți capsula.',
  'Turmericul pudră este condiment, adică aliment: nu are doză zilnică pe etichetă și se folosește la gătit.',
  'Capsula are un conținut declarat (380 mg curcuminoide și 5 mg piperină); pudra are puțină curcumină, în cantitate variabilă.',
]);

const BODY = `<p><strong>Turmericul în capsule se ia după eticheta produsului: la extractul nostru de turmeric cu piperină, o capsulă pe zi, preferabil în timpul mesei. Ora nu este precizată, deci alegi masa la care îți e ușor să îți amintești zilnic. Turmericul pudră este condiment: se folosește în mâncare și nu are o doză zilnică pe etichetă.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc extractul nostru de turmeric cu piperină, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cand-se-ia">Turmeric: când se ia, după etichetă</a></li>
  <li><a href="#dimineata-sau-seara">Dimineața sau seara: ce alegi</a></li>
  <li><a href="#capsule">Turmeric capsule: ce are o capsulă</a></li>
  <li><a href="#pudra">Turmeric pudră: condimentul din bucătărie</a></li>
  <li><a href="#capsule-sau-pudra">Capsule sau pudră: comparația</a></li>
  <li><a href="#cat-timp">Cât ține un flacon și ce nu faci</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cand-se-ia">Turmeric: când se ia, după etichetă</h2>
<p>Turmericul în capsule se ia la momentul scris pe eticheta produsului pe care îl ai. La <a href="/products/turmeric-extract-80-caps">extractul nostru de turmeric cu piperină</a>, eticheta spune: o capsulă pe zi, preferabil în timpul mesei.</p>
<p>Trei lucruri reies din această frază:</p>
<ul>
  <li><strong>O dată pe zi.</strong> Nu se împarte în mai multe prize și nu se dublează.</li>
  <li><strong>La masă.</strong> „Preferabil” înseamnă recomandare, nu obligație, dar noi urmăm eticheta: capsula cu apă, în timpul mesei.</li>
  <li><strong>Fără oră impusă.</strong> Eticheta nu spune dimineața, la prânz sau seara.</li>
</ul>
<p>Suplimentele alimentare nu au prospect, ca medicamentele. Tot ce trebuie să știi despre mod de administrare și atenționări este pe etichetă și pe pagina produsului. Dacă ai alt produs cu turmeric, citește eticheta lui: doza și momentul pot fi diferite.</p>

<h2 id="dimineata-sau-seara">Dimineața sau seara: ce alegi</h2>
<p>Pentru că eticheta nu precizează ora, poți lua capsula la orice masă din zi. Criteriul practic este consecvența: o masă pe care o ai zilnic, la aceeași oră, ca să nu uiți capsula și să nu o iei de două ori.</p>
${table(['Masa', 'Cui i se potrivește', 'La ce ești atent'], [
  ['Micul dejun', 'celor care mănâncă dimineața în fiecare zi și își iau atunci și celelalte suplimente', 'să fie o masă, nu doar o cafea'],
  ['Prânzul', 'celor care sar peste micul dejun', 'ține flaconul unde mănânci, altfel îl uiți'],
  ['Cina', 'celor cu program neregulat peste zi', 'dacă iei seara medicamente, întreabă farmacistul dacă le poți lua împreună'],
])}
<p>Dacă ai uitat o zi, continui a doua zi cu o capsulă. Nu iei două ca să recuperezi: eticheta cere să nu depășești doza zilnică recomandată.</p>
<p>Cum ne organizăm noi capsulele pe mese am descris și în articolul despre <a href="/blogs/news/coenzima-q10-si-omega-3">omega-3 și coenzima Q10 la aceeași masă</a>.</p>

${productBox(P, 'O capsulă pe zi, preferabil în timpul mesei. Per capsulă: 400 mg extract din rădăcină de turmeric, din care 380 mg curcuminoide, și 5 mg piperină.', 'Vezi extractul de turmeric')}

<h2 id="capsule">Turmeric capsule: ce are o capsulă</h2>
<p>O capsulă de turmeric conține fie pudră de rădăcină, fie extract; diferența se vede în lista de ingrediente și în cantitățile declarate. Capsula noastră conține extract standardizat, nu pudră.</p>
${table(['Ce scrie pe etichetă', 'Valoare per capsulă'], [
  ['Extract din rădăcină de turmeric (Curcuma longa L.)', '400 mg'],
  ['din care curcuminoide (standardizare 95%)', '380 mg'],
  ['Extract din fructe de piper negru (Piper nigrum)', '5,3 mg'],
  ['din care piperină (standardizare 95%)', '5 mg'],
  ['Învelișul capsulei', 'gelatină (cu oxid de zinc); nu e potrivit pentru vegetarieni sau vegani'],
  ['Agent de încărcare', 'maltodextrină'],
  ['Doza zilnică', 'o capsulă, preferabil în timpul mesei'],
])}
<p>Piperina, compusul din piperul negru, este în capsulă pentru că s-a studiat cum schimbă absorbția curcuminei. Curcumina se absoarbe slab, se metabolizează repede și se elimină repede (${pubmed('17999464', 'Anand și colab., 2007')}). Într-un studiu mic, la voluntari sănătoși, 2 g de curcumină luată singură au dat niveluri în sânge foarte mici sau nedetectabile, iar cu 20 mg de piperină biodisponibilitatea a crescut cu 2000% (${pubmed('9619120', 'Shoba și colab., 1998')}). Dozele din studiu diferă de cele dintr-o capsulă, iar mai mult compus în sânge nu înseamnă un efect dovedit.</p>
<p>Explicația completă este în ghidul <a href="/blogs/news/turmeric-cu-piperina-ce-este-cum-se-ia">turmeric cu piperină: ce este și cum se ia</a>.</p>

<h2 id="pudra">Turmeric pudră: condimentul din bucătărie</h2>
<p>Turmericul pudră este rădăcina plantei Curcuma longa, uscată și măcinată, adică un condiment. Fiind aliment, nu are doză zilnică recomandată pe etichetă: îl pui în mâncare, după gust.</p>
<p>Cât din pudră este curcumină? Un studiu a analizat 28 de produse vândute drept pudră de turmeric sau curry. Pudra de turmeric simplă avea în medie 3,14% curcumină din greutate, iar amestecurile de curry aveau cantități mici și foarte variabile (${pubmed('17044766', 'Tayyem și colab., 2006')}).</p>
<p>Două observații practice de la noi din bucătărie: pudra pătează ușor (blat, linguri de lemn, haine) și are un gust amărui dacă pui prea multă. Niciuna nu ține de sănătate, dar contează când alegi forma.</p>
<p>Pudra din bucătărie nu este un supliment mai slab. Este alt produs, cu alt rost: dă culoare și gust mâncării.</p>

<h2 id="capsule-sau-pudra">Capsule sau pudră: comparația</h2>
<p>Capsulele și pudra vin din aceeași plantă, dar diferă prin concentrație, prin cât de exact știi ce iei și prin felul în care le folosești. Tabelul le pune față în față.</p>
${table(['Criteriu', 'Capsule cu extract (exemplul nostru)', 'Pudră (condiment)'], [
  ['Ce este', 'supliment alimentar', 'aliment, condiment'],
  ['Curcuminoide', '380 mg declarați pe capsulă', 'nedeclarat; în studiu, în medie 3,14% curcumină'],
  ['Piperină', '5 mg pe capsulă', 'nu conține; unii adaugă piper la gătit'],
  ['Doză pe etichetă', 'o capsulă pe zi, la masă', 'nu există; după gust'],
  ['Atenționări pe etichetă', 'nu sub 18 ani, nu în sarcină sau alăptare', 'cele obișnuite pentru un aliment'],
  ['Gust și culoare', 'fără gust; nu pătează', 'gust amărui; pătează'],
])}
<p>Un calcul aproximativ arată distanța dintre ele: la media de 3,14%, 380 mg de curcumină ar însemna în jur de 12 g de pudră. E orientativ, pentru că studiul (${pubmed('17044766', 'Tayyem și colab., 2006')}) a măsurat doar curcumina, iar eticheta noastră declară toate curcuminoidele.</p>
<p>Nici capsula, nici pudra nu vin cu promisiuni. În UE, turmericul nu are nicio mențiune de sănătate autorizată; lista celor permise este în ${REG}. O recenzie numără peste 120 de studii clinice cu curcuminoide și notează că niciun studiu dublu-orb, controlat cu placebo, nu a avut succes (${pubmed('28074653', 'Nelson și colab., 2017')}). S-a studiat mult, iar rezultatele nu au dus la o mențiune autorizată.</p>

<h2 id="cat-timp">Cât ține un flacon și ce nu faci</h2>
<p>Un flacon de 80 de capsule ajunge 80 de zile, la o capsulă pe zi. Eticheta nu stabilește o durată a „curei”; stabilește doza zilnică, pe care nu o depășești.</p>
<ul>
  <li><strong>Nu aduna produse.</strong> Dacă iei deja alt supliment cu turmeric sau curcumină, nu le combina fără să întrebi medicul sau farmacistul.</li>
  <li><strong>Respectă atenționările.</strong> Produsul nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează.</li>
  <li><strong>Întreabă medicul înainte</strong> dacă iei un tratament (inclusiv anticoagulante), dacă ai o afecțiune sau dacă urmează o intervenție chirurgicală.</li>
  <li><strong>Păstrare:</strong> la loc răcoros, ferit de lumină, umiditate și căldură excesivă; nu la îndemâna copiilor mici.</li>
  <li><strong>Dacă apare ceva neobișnuit,</strong> oprești produsul și vorbești cu medicul.</li>
</ul>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). Aceeași logică, „întâi eticheta”, o găsești și în ghidul despre <a href="/blogs/news/ashwagandha-ksm-66-beneficii">ashwagandha KSM-66</a>, altă plantă fără mențiuni autorizate.</p>

${productBox(P, 'Extract de turmeric standardizat la 95% curcuminoide, cu piperină. Flaconul de 80 de capsule ajunge 80 de zile. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă extractul de turmeric')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Turmeric când se ia?</h3>
<p>La momentul de pe eticheta produsului. La extractul nostru de turmeric cu piperină: o capsulă pe zi, preferabil în timpul mesei. Ora nu e precizată, așa că alegi masa pe care o ai zilnic.</p>
<h3>Turmeric capsule: câte pe zi?</h3>
<p>La produsul nostru, una singură. Capsula are 400 mg de extract, din care 380 mg curcuminoide, plus 5 mg piperină, iar doza zilnică nu se depășește. Alte produse pot avea altă doză, deci citești eticheta lor.</p>
<h3>Turmeric pudră sau capsule?</h3>
<p>Pudra este condiment și se folosește la gătit, fără doză pe etichetă. Capsula cu extract este supliment alimentar, cu un conținut declarat de curcuminoide și cu atenționări. Alegi după ce cauți: gust și culoare în mâncare sau o cantitate cunoscută, luată o dată pe zi.</p>
<h3>Turmericul se ia înainte sau după masă?</h3>
<p>Eticheta noastră spune „preferabil în timpul mesei”. Iei capsula cu apă, în timp ce mănânci, la orice masă din zi.</p>
<h3>Se poate lua turmeric pe stomacul gol?</h3>
<p>Eticheta noastră recomandă masa, nu stomacul gol, și urmăm eticheta. Dacă ai un stomac sensibil sau iei medicamente dimineața, întreabă medicul sau farmacistul.</p>

<p>Alte capsule cu vitamine, minerale și extracte găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Tayyem RF și colab. Curcumin content of turmeric and curry powders. Nutr Cancer. 2006;55(2):126-31.', '17044766', '10.1207/s15327914nc5502_2'),
  src('Shoba G și colab. Influence of piperine on the pharmacokinetics of curcumin in animals and human volunteers. Planta Med. 1998;64(4):353-6.', '9619120', '10.1055/s-2006-957450'),
  src('Anand P și colab. Bioavailability of curcumin: problems and promises. Mol Pharm. 2007;4(6):807-18.', '17999464', '10.1021/mp700113r'),
  src('Nelson KM și colab. The Essential Medicinal Chemistry of Curcumin. J Med Chem. 2017;60(5):1620-1637.', '28074653', '10.1021/acs.jmedchem.6b00975'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'coenzima-q10-si-omega-3', title: 'Omega-3 și coenzima Q10 împreună: se iau la aceeași masă?', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-beneficii-omega-3-coenzima-q10-80-caps-how-1783859021999.png?v=1792125987', summary: 'Cum așezi capsulele pe mesele din zi, după etichetă.' },
  { handle: 'ashwagandha-ksm-66-beneficii', title: 'Ashwagandha KSM-66: ce este, cum se ia și ce spun studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ashwagandha-ksm-66-bucatarie-16x9.jpg?v=1795907034', summary: 'Alt extract din plante: ce scrie pe etichetă și cum se ia.' },
]);

const META = {
  handle: 'turmeric-cand-se-ia-capsule-sau-pudra',
  title: 'Turmeric când se ia și ce alegi: capsule sau pudră',
  seoTitle: 'Turmeric: când se ia, capsule sau pudră',
  seoDesc: 'Turmeric, când se ia: o capsulă pe zi, în timpul mesei, conform etichetei. Vezi ce are o capsulă cu extract, ce este turmericul pudră și cum le compari.',
  summary: 'Turmericul în capsule se ia după etichetă: la extractul nostru cu piperină, o capsulă pe zi, preferabil în timpul mesei, fără o oră impusă. Turmericul pudră este condiment, fără doză zilnică pe etichetă.',
  keyword: 'turmeric când se ia',
  tags: ['Sănătate', 'hub:vitamine-si-minerale', 'intent:dozaj-si-cand-se-ia:turmeric-capsule-sau-pudra'],
  imageAlt: '',
  intrebariRadar: ['turmeric când se ia', 'turmeric capsule', 'turmeric pudră'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['antiinflamator', 'ajută la', 'subțiaz', 'imunit', 'articulații', 'dureri'],
  ['antiinflamator', 'ajută', 'efect', 'beneficii', 'sănătos']);
