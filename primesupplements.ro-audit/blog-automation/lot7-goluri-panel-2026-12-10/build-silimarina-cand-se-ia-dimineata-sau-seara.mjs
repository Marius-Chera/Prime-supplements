// Lotul 7, extinderea din 10.12.2026, articolul 18: „silimarina când se ia dimineața sau seara”.
// Unghi îngust: doar momentul (ora, masa, ce faci dacă uiți). Prospectul, modul de administrare pe larg și contraindicațiile rămân
//   în articolul 2 (silimarina-prospect-mod-de-administrare-contraindicatii, scris în paralel; linkul dă 404 până la publicare).
// Dubluri verificate azi (Admin API): cele 3 articole vechi cu „silimarină” în titlu sunt toate nepublicate (isPublished:false)
//   și au alt unghi (dozaj din studii, „detox”); nu le legăm. Handle-ul nu există.
// Fapte de produs: silimarina-80-caps (ACTIVE, stoc 66), Admin API 10.12.2026: 440 mg extract din semințe de armurariu
//   (Silybum marianum), standardizat la 80% silimarină = 352 mg; 1 capsulă pe zi, preferabil în timpul sau după masă; 80 de capsule
//   (76 g) = 80 de zile; capsulă din gelatină; maltodextrină, săruri de magneziu ale acizilor grași, dioxid de siliciu;
//   nu se recomandă sub 18 ani, în sarcină sau alăptare; fabricat în UE. Eticheta NU precizează ora din zi.
// Plantă fără mențiuni de sănătate autorizate: niciun efect promis, nimic despre ficat ca promisiune.
// PMID-uri verificate azi (esummary + rezumat citit): 17913795 (Wen 2008), 23835761 (Zhu 2013), 30080294 (Abenavoli 2018) și
//   16164374 (Kidd 2005, fără DOI), ultimele două și în SURSE-PUBMED.md.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'silimarina-80-caps', title: 'Extract de silimarină – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH4.png?v=1794828955' };

const SHORT = shortBox([
  'Silimarina se ia cum scrie pe eticheta produsului. La extractul nostru: 1 capsulă pe zi, preferabil în timpul sau după masă.',
  'Eticheta nu alege între dimineață și seară. Contează masa, nu ora: iei capsula la o masă pe care o ai zilnic.',
  'Studiile de farmacocinetică arată că silimarina se absoarbe și se elimină repede; niciunul dintre cele citate nu a comparat dimineața cu seara.',
  'Dacă ai uitat o capsulă, continui a doua zi cu una singură. Doza zilnică de pe etichetă nu se depășește.',
]);

const BODY = `<p><strong>Silimarina când se ia? La momentul scris pe eticheta produsului. La extractul nostru de silimarină, eticheta spune: 1 capsulă pe zi, preferabil în timpul sau după masă. Nu precizează dimineața sau seara, așa că alegi masa pe care o ai în fiecare zi. Contează să fie la masă și să nu depășești doza.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc extractul nostru de silimarină, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cand-se-ia">Silimarina: când se ia, dimineața sau seara</a></li>
  <li><a href="#masa">De ce „în timpul sau după masă”</a></li>
  <li><a href="#cum-alegi">Dimineața, la prânz sau seara: cum alegi</a></li>
  <li><a href="#capsula">Ce are o capsulă</a></li>
  <li><a href="#studii">Ce arată studiile despre absorbție</a></li>
  <li><a href="#greseli">Ce nu faci și când întrebi medicul</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cand-se-ia">Silimarina: când se ia, dimineața sau seara</h2>
<p>Silimarina se poate lua fie dimineața, fie seara: eticheta extractului nostru nu impune o oră, ci o legătură cu masa. Textul exact este „1 capsulă pe zi, preferabil în timpul sau după masă”.</p>
<p>Din această frază reies trei reguli simple:</p>
<ul>
  <li><strong>O capsulă pe zi.</strong> Nu două, nu una dimineața și una seara.</li>
  <li><strong>La masă sau imediat după.</strong> Nu pe stomacul gol, dacă poți alege.</li>
  <li><strong>Ora rămâne la alegerea ta.</strong> Eticheta nu spune dimineața, la prânz sau seara.</li>
</ul>
<p>Suplimentele alimentare nu au prospect, ca medicamentele; au etichetă. Dacă ai silimarină de la alt producător, citește eticheta acelui produs: concentrația și numărul de capsule pe zi pot fi diferite, iar atunci și împărțirea pe mese se schimbă.</p>

<h2 id="masa">De ce „în timpul sau după masă”</h2>
<p>Eticheta leagă silimarina de masă, nu de ceas, iar noi urmăm eticheta. „Preferabil” arată că este o recomandare, nu o interdicție.</p>
<p>Există și un câștig practic. O capsulă legată de o masă fixă se uită mai greu decât una legată de o oră.</p>
<p>Ce înseamnă concret:</p>
<ul>
  <li><strong>„În timpul mesei”:</strong> iei capsula cu apă, în timp ce mănânci.</li>
  <li><strong>„După masă”:</strong> o iei imediat ce ai terminat, tot cu apă.</li>
</ul>

${productBox(P, 'Per capsulă: 440 mg extract din semințe de armurariu (Silybum marianum), din care 352 mg silimarină. 1 capsulă pe zi, preferabil în timpul sau după masă.', 'Vezi extractul de silimarină')}

<h2 id="cum-alegi">Dimineața, la prânz sau seara: cum alegi</h2>
<p>Alegi masa pe care o ai zilnic, la o oră cât de cât fixă. Tabelul de mai jos este un ghid de organizare, nu o ierarhie: nicio variantă nu este prezentată pe etichetă ca fiind mai bună.</p>
${table(['Momentul', 'Cui i se potrivește', 'La ce ești atent'], [
  ['Dimineața, la micul dejun', 'celor care mănâncă dimineața în fiecare zi și își iau atunci și celelalte capsule', 'să fie o masă adevărată, nu doar o cafea'],
  ['La prânz', 'celor care sar peste micul dejun sau mănâncă prima dată la prânz', 'ține flaconul la birou sau în geantă, altfel îl uiți acasă'],
  ['Seara, la cină', 'celor cu program neregulat peste zi, dar cu cină acasă', 'dacă iei seara medicamente, întreabă farmacistul dacă le poți lua la aceeași masă'],
])}
<p>Odată aleasă masa, păstreaz-o. Dacă într-o zi mănânci la altă oră, iei capsula la masa aceea; regula rămâne „o capsulă pe zi, la masă”.</p>
<p>La fel ne organizăm și celelalte capsule din gamă. De exemplu, <a href="/blogs/news/coenzima-q10-rezultate">coenzima Q10</a> are pe etichetă o capsulă pe zi, după masă, deci se poate așeza la aceeași masă. Altele au alt regim: la <a href="/blogs/news/nac-600-mg-cum-sa-combini-n-acetilcisteina">NAC</a>, recomandarea este de preferat pe stomacul gol. De aceea citești fiecare etichetă în parte.</p>

<h2 id="capsula">Ce are o capsulă</h2>
<p>O capsulă din <a href="/products/silimarina-80-caps">extractul nostru de silimarină</a> conține 440 mg de extract din semințe de armurariu, standardizat la 80% silimarină, adică 352 mg de silimarină. Armurariul (Silybum marianum) este cunoscut și ca ciulinul laptelui.</p>
${table(['Ce scrie pe etichetă', 'Valoare'], [
  ['Extract din semințe de armurariu (Silybum marianum)', '440 mg per capsulă'],
  ['din care silimarină (standardizare 80%)', '352 mg per capsulă'],
  ['Doza zilnică', '1 capsulă, preferabil în timpul sau după masă'],
  ['Capsule în flacon', '80 (greutate netă 76 g), adică 80 de zile'],
  ['Învelișul capsulei', 'gelatină (cu oxid de zinc); nu este potrivit pentru vegani'],
  ['Alte ingrediente', 'maltodextrină, săruri de magneziu ale acizilor grași, dioxid de siliciu'],
  ['Alergeni', 'unitatea procesează și lapte, ou, soia, grâu, pește'],
])}
<p>Silimarina nu este o singură substanță. Este un amestec de compuși numiți flavonolignani, dintre care silibina este componenta principală (${pubmed('30080294', 'Abenavoli și colab., 2018')}). Standardizarea de 80% îți spune cât din extract este acest amestec.</p>
<p>Modul de administrare pe larg și contraindicațiile sunt în ghidul <a href="/blogs/news/silimarina-prospect-mod-de-administrare-contraindicatii">silimarină: prospect, mod de administrare și contraindicații</a>.</p>

<h2 id="studii">Ce arată studiile despre absorbție</h2>
<p>Studiile de farmacocinetică arată că, luată pe gură, silimarina se absoarbe repede și se elimină repede. Niciunul dintre studiile citate aici nu a comparat capsula de dimineață cu cea de seară, deci din ele nu poți scoate o „oră potrivită”.</p>
<p>Într-un studiu pe 3 voluntari sănătoși, după o doză unică de 600 mg de extract standardizat, compușii din silimarină au atins vârful în sânge la 1–3 ore și au avut timpi de înjumătățire scurți: 1–3 ore pentru forma liberă și 3–8 ore pentru formele conjugate (${pubmed('17913795', 'Wen și colab., 2008')}). Studiul este foarte mic.</p>
<p>Un alt studiu, pe voluntari sănătoși, a dat capsule de extract în doze unice de 175, 350 și 525 mg, apoi câte o capsulă de trei ori pe zi, timp de 28 de zile. Toți cei șase flavonolignani urmăriți s-au absorbit și s-au eliminat repede, proporțional cu doza (${pubmed('23835761', 'Zhu și colab., 2013')}).</p>
<p>Silibina, ca alte flavonoide, se absoarbe slab, motiv pentru care s-au studiat și forme legate de fosfolipide (${pubmed('16164374', 'Kidd și Head, 2005')}). Capsula noastră conține extract standardizat simplu, nu o astfel de formă.</p>
<p>Ce nu arată aceste studii: un efect. În UE, silimarina și armurariul nu au nicio mențiune de sănătate autorizată; lista celor permise este în ${REG}. Recenzia citată mai sus conchide că este nevoie de mai multe studii clinice bine făcute (${pubmed('30080294', 'Abenavoli și colab., 2018')}). Pe scurt: s-a studiat, iar rezultatele nu au dus la o mențiune autorizată.</p>

<h2 id="greseli">Ce nu faci și când întrebi medicul</h2>
<p>Greșelile obișnuite țin de doză, nu de oră: capsule dublate, produse adunate, atenționări sărite. Lista de mai jos vine din etichetă.</p>
<ul>
  <li><strong>Nu dublezi.</strong> Dacă ai uitat o zi, continui a doua zi cu o capsulă. Eticheta cere să nu depășești doza recomandată pentru consumul zilnic.</li>
  <li><strong>Nu aduni produse.</strong> Dacă iei deja alt supliment cu silimarină sau armurariu, întreabă medicul sau farmacistul înainte să le combini.</li>
  <li><strong>Respecți atenționările.</strong> Produsul nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor însărcinate sau care alăptează.</li>
  <li><strong>Întrebi medicul înainte</strong> dacă ai o afecțiune, dacă iei un tratament medicamentos sau dacă urmează o intervenție chirurgicală.</li>
  <li><strong>Păstrezi flaconul corect:</strong> la loc răcoros, ferit de lumină, umiditate și căldură excesivă, nu la îndemâna copiilor mici.</li>
</ul>
<p>Un flacon de 80 de capsule ajunge 80 de zile. Eticheta nu stabilește o durată; dacă vrei să o iei mai mult timp, discută cu medicul. Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(P, 'Extract din semințe de armurariu standardizat la 80% silimarină: 352 mg pe capsulă, 80 de capsule pentru 80 de zile. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă extractul de silimarină')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Silimarina când se ia dimineața sau seara?</h3>
<p>Oricare dintre ele, cu condiția să fie la masă. Eticheta extractului nostru spune „1 capsulă pe zi, preferabil în timpul sau după masă” și nu precizează ora. Alege masa pe care o ai zilnic.</p>
<h3>Silimarina se ia înainte sau după masă?</h3>
<p>În timpul mesei sau după, conform etichetei noastre. Iei capsula cu apă, în timp ce mănânci sau imediat ce ai terminat.</p>
<h3>Se poate lua silimarina pe stomacul gol?</h3>
<p>Eticheta noastră recomandă masa, nu stomacul gol, și urmăm eticheta. Dacă dimineața nu mănânci, mută capsula la prânz sau la cină.</p>
<h3>Câte capsule de silimarină se iau pe zi?</h3>
<p>La produsul nostru, una: 440 mg de extract, din care 352 mg silimarină. Doza zilnică nu se depășește. Alte produse au alte concentrații, deci numărul de capsule de pe eticheta lor poate fi diferit.</p>
<h3>Ce fac dacă am uitat să iau silimarina?</h3>
<p>Continui a doua zi cu o singură capsulă, la masa obișnuită. Nu iei două ca să recuperezi.</p>

<p>Alte capsule cu vitamine, minerale și extracte găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Wen Z și colab. Pharmacokinetics and metabolic profile of free, conjugated, and total silymarin flavonolignans in human plasma after oral administration of milk thistle extract. Drug Metab Dispos. 2008;36(1):65-72.', '17913795', '10.1124/dmd.107.017566'),
  src('Zhu HJ și colab. An assessment of pharmacokinetics and antioxidant activity of free silymarin flavonolignans in healthy volunteers: a dose escalation study. Drug Metab Dispos. 2013;41(9):1679-85.', '23835761', '10.1124/dmd.113.052423'),
  src('Abenavoli L și colab. Milk thistle (Silybum marianum): A concise overview on its chemistry, pharmacological, and nutraceutical uses in liver diseases. Phytother Res. 2018;32(11):2202-2213.', '30080294', '10.1002/ptr.6171'),
  'Kidd P, Head K. A review of the bioavailability and clinical efficacy of milk thistle phytosome: a silybin-phosphatidylcholine complex (Siliphos). Altern Med Rev. 2005;10(3):193-203. <a href="https://pubmed.ncbi.nlm.nih.gov/16164374/" rel="noopener">PubMed 16164374</a>',
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'coenzima-q10-rezultate', title: 'Coenzima Q10: ce este, cum se ia și ce spun studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-rezultate-coenzima-q10-asteptari-vs-realitate-1773534790553_7db34232-6d19-4f38-8874-eb6005fda67a.png?v=1792130203', summary: 'Altă capsulă care se ia o dată pe zi, după masă, conform etichetei.' },
  { handle: 'nac-600-mg-cum-sa-combini-n-acetilcisteina', title: 'Cum combini NAC 600 mg cu vitamina C și seleniu', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cum-sa-combini-n-acetilcisteina-suplimente-stivuire-2026-1776129059603.png?v=1792125769', summary: 'Un supliment cu alt regim: de preferat pe stomacul gol.' },
]);

const META = {
  handle: 'silimarina-cand-se-ia-dimineata-sau-seara',
  title: 'Silimarina când se ia, dimineața sau seara? Ce scrie pe etichetă',
  seoTitle: 'Silimarina: când se ia, dimineața sau seara?',
  seoDesc: 'Silimarina, când se ia, dimineața sau seara: eticheta cere 1 capsulă pe zi, în timpul sau după masă, fără o oră anume. Vezi cum alegi masa și ce eviți.',
  summary: 'Silimarina se ia după etichetă: la extractul nostru, 1 capsulă pe zi, preferabil în timpul sau după masă. Eticheta nu alege între dimineață și seară, deci iei capsula la o masă pe care o ai zilnic și nu depășești doza.',
  keyword: 'silimarina când se ia dimineața sau seara',
  tags: ['Sănătate', 'hub:vitamine-si-minerale', 'intent:dozaj-si-cand-se-ia:silimarina-dimineata-sau-seara'],
  imageAlt: '',
  intrebariRadar: ['silimarina când se ia dimineața sau seara'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['antiinflamator', 'ajută la', 'susține', 'protej', 'hepatoprotect', 'regenere', 'curăț'],
  ['antiinflamator', 'ajută', 'efect', 'beneficii', 'sănătos', 'ficat']);
