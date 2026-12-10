// Lotul 7, extinderea din 10.12.2026, articolul 17: „turmeric contraindicații”, „curcumina contraindicații”.
// Unghi îngust: atenționările de pe eticheta noastră, cuvânt cu cuvânt, și situațiile în care întrebi medicul sau farmacistul.
//   Nu enumeră boli pe care produsul le-ar „ajuta”. „Ce este și cum se ia” rămâne în articolul 1
//   (turmeric-cu-piperina-ce-este-cum-se-ia, scris în paralel; linkul dă 404 până la publicare).
// Dubluri verificate azi (Admin API): niciun articol cu „turmeric” sau „curcum” în titlu; handle-ul nu există.
// Fapte de produs: turmeric-extract-80-caps (ACTIVE, stoc 26), Admin API 10.12.2026. Atenționările citate exact din descriere și din
//   custom.detalii_produs: „nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează”; „A nu se depăși doza
//   zilnică recomandată. A nu se lăsa la îndemâna și la vederea copiilor mici. Consultați medicul înainte de utilizare în caz de
//   sarcină, alăptare, afecțiuni sau tratament medicamentos.”; alergeni: unitate care procesează lapte, ou, soia, gluten, pește;
//   capsulă din gelatină. 400 mg extract (380 mg curcuminoide), 5 mg piperină, o capsulă pe zi, preferabil în timpul mesei.
// PMID-uri verificate azi (esummary + rezumat citit): 1815977 (Bano 1991), 22725836 (Volak 2013), 36252717 (Halegoua-DeMarzio 2023),
//   32656820 (Lombardi 2021), 28074653 (Nelson 2017).
// De știut la publicare: secțiunea „ficat” redă rapoarte de caz reale (SUA, Italia); e informație de siguranță, nu mențiune de sănătate.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'turmeric-extract-80-caps', title: 'Extract de turmeric cu piperină – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_TURMERIC_80caps_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Eticheta extractului nostru de turmeric cu piperină: nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează.',
  'Întrebi medicul înainte dacă ai o afecțiune sau iei un tratament medicamentos, inclusiv anticoagulante, și înaintea unei intervenții chirurgicale.',
  `Piperina a schimbat, într-un studiu mic (${pubmed('1815977', 'Bano și colab., 1991')}), nivelurile din sânge ale unor medicamente; de aceea farmacistul trebuie să știe ce iei.`,
  'Un supliment alimentar nu are prospect. Atenționările sunt pe etichetă, iar doza zilnică nu se depășește.',
]);

const BODY = `<p><strong>Turmeric contraindicații: la capsule, sunt cele de pe eticheta produsului. La extractul nostru de turmeric cu piperină, eticheta spune că nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează. Dacă ai o afecțiune, iei un tratament medicamentos sau urmează o operație, întrebi medicul înainte.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Redăm atenționările de pe eticheta extractului nostru de turmeric cu piperină, pentru că o cunoaștem cuvânt cu cuvânt; pe orice alt produs, citești eticheta lui.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#eticheta">Turmeric contraindicații: ce scrie pe eticheta noastră</a></li>
  <li><a href="#cine-nu">Cine nu îl ia și cine întreabă întâi medicul</a></li>
  <li><a href="#curcumina">Curcumina: contraindicațiile sunt aceleași</a></li>
  <li><a href="#medicamente">Piperina și medicamentele: ce s-a studiat</a></li>
  <li><a href="#ficat">Ce s-a raportat despre ficat</a></li>
  <li><a href="#corect">Cum îl iei corect, dacă nu ești în situațiile de mai sus</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="eticheta">Turmeric contraindicații: ce scrie pe eticheta noastră</h2>
<p>Un supliment alimentar nu are prospect și nici o rubrică numită „contraindicații”; are atenționări pe etichetă. La <a href="/products/turmeric-extract-80-caps">extractul nostru de turmeric cu piperină</a>, ele sunt următoarele, redate întocmai:</p>
<ul>
  <li>„Nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează.”</li>
  <li>„A nu se depăși doza zilnică recomandată.” Doza este o capsulă pe zi, preferabil în timpul mesei.</li>
  <li>„A nu se lăsa la îndemâna și la vederea copiilor mici.”</li>
  <li>„Consultați medicul înainte de utilizare în caz de sarcină, alăptare, afecțiuni sau tratament medicamentos.”</li>
</ul>
<p>La acestea se adaugă două informații din lista de ingrediente. Capsula este din gelatină, deci nu este potrivită pentru vegetarieni sau vegani. Produsul este fabricat într-o unitate care procesează și lapte, ou, soia, gluten și pește, lucru important dacă ai o alergie.</p>

<h2 id="cine-nu">Cine nu îl ia și cine întreabă întâi medicul</h2>
<p>Nu iau produsul cei numiți pe etichetă: minorii, femeile însărcinate și cele care alăptează. Toți cei cu o afecțiune sau cu un tratament întreabă întâi medicul sau farmacistul.</p>
${table(['Situația ta', 'Ce faci', 'De unde vine regula'], [
  ['Ai sub 18 ani', 'nu îl iei', 'etichetă'],
  ['Ești însărcinată sau alăptezi', 'nu îl iei', 'etichetă'],
  ['Iei un tratament medicamentos, inclusiv anticoagulante', 'întrebi medicul sau farmacistul înainte', 'etichetă („tratament medicamentos”)'],
  ['Ai o afecțiune diagnosticată', 'întrebi medicul înainte', 'etichetă („afecțiuni”)'],
  ['Urmează o intervenție chirurgicală', 'spui medicului ce suplimente iei', 'prudență; medicul decide'],
  ['Ești vegetarian sau vegan', 'nu ți se potrivește: capsulă din gelatină', 'lista de ingrediente'],
  ['Ai alergie la lapte, ou, soia, gluten sau pește', 'ții cont că unitatea procesează și acești alergeni', 'etichetă (alergeni)'],
  ['Iei deja alt produs cu turmeric sau curcumină', 'nu le aduni fără să întrebi', 'etichetă („a nu se depăși doza”)'],
])}
<p>Nu facem o listă de boli. Nu noi stabilim dacă un supliment se potrivește cu diagnosticul tău sau cu medicamentele tale; asta o face medicul care te cunoaște.</p>

${productBox(P, 'Supliment alimentar pentru adulți: 380 mg curcuminoide și 5 mg piperină per capsulă, o capsulă pe zi. Nu se recomandă sub 18 ani, în sarcină sau alăptare.', 'Vezi eticheta completă')}

<h2 id="curcumina">Curcumina: contraindicațiile sunt aceleași</h2>
<p>Curcumina este un compus din rădăcina de turmeric, deci atenționările unui produs cu curcumină sunt tot cele de pe eticheta lui. Diferă concentrația, nu regula.</p>
<p>Capsula noastră conține 400 mg de extract din rădăcină de turmeric (Curcuma longa L.), standardizat la 95% curcuminoide, adică 380 mg de curcuminoide, grupul din care face parte curcumina. Un extract este mult mai concentrat decât condimentul din bucătărie.</p>
<p>Dacă pe alt produs scrie „curcumină” și nu „turmeric”, verifici aceleași lucruri: câte miligrame pe porție, ce alte ingrediente are, pentru cine nu se recomandă. Ce este fiecare termen am explicat în ghidul <a href="/blogs/news/turmeric-cu-piperina-ce-este-cum-se-ia">turmeric cu piperină: ce este și cum se ia</a>.</p>

<h2 id="medicamente">Piperina și medicamentele: ce s-a studiat</h2>
<p>Piperina, compusul din piperul negru, a fost studiată pentru felul în care schimbă absorbția altor substanțe, inclusiv a unor medicamente. Rezultatele diferă de la o lucrare la alta.</p>
<p>Într-un studiu încrucișat, cu câte 6 voluntari sănătoși pe grup, 20 mg de piperină pe zi, timp de 7 zile, au dus la concentrații maxime și la expuneri mai mari pentru propranolol și teofilină, două medicamente (${pubmed('1815977', 'Bano și colab., 1991')}). Studiul este mic și vechi, iar doza de piperină e de patru ori mai mare decât cele 5 mg dintr-o capsulă de-a noastră.</p>
<p>Un alt studiu, randomizat și controlat cu placebo, pe 8 voluntari sănătoși, a dat un preparat cu 4 g de curcuminoide și 24 mg de piperină înaintea a trei medicamente de test (midazolam, flurbiprofen, paracetamol). Nu a găsit schimbări semnificative ale nivelurilor acestora, iar autorii au conchis că o interacțiune importantă este puțin probabilă la folosirea pe termen scurt (${pubmed('22725836', 'Volak și colab., 2013')}). Limitele: doar trei medicamente, două zile, opt oameni.</p>
<p>Ce reții: datele sunt puține, pe grupuri mici, și nu acoperă medicamentul tău. Dacă iei orice tratament, cu atât mai mult unul la care doza contează mult, cum sunt anticoagulantele, medicul sau farmacistul trebuie să știe de capsulă înainte să o începi.</p>

<h2 id="ficat">Ce s-a raportat despre ficat</h2>
<p>Sistemele de supraveghere au consemnat cazuri rare de afectare a ficatului la persoane care luau suplimente cu turmeric.</p>
<p>O rețea americană de monitorizare a descris 10 cazuri înregistrate între 2004 și 2022; analiza chimică a confirmat turmericul în toate cele 7 produse testate, iar 3 conțineau și piperină. Intervalul până la apariție a fost de 1 până la 4 luni, iar 7 dintre pacienți aveau aceeași variantă genetică (${pubmed('36252717', 'Halegoua-DeMarzio și colab., 2023')}).</p>
<p>În Italia, o analiză a descris 7 cazuri raportate în Toscana până în septembrie 2019, asociate cu formule cu biodisponibilitate mare și doze mari de curcuminoide; în majoritatea cazurilor, situația s-a ameliorat după oprirea produsului (${pubmed('32656820', 'Lombardi și colab., 2021')}).</p>
<p>Limitele sunt importante: sunt rapoarte de caz, nu arată cât de des se întâmplă și nu spun nimic despre un produs anume. Ce faci practic: respecți doza, nu aduni mai multe produse cu turmeric și, dacă ai o afecțiune a ficatului, întrebi medicul înainte. Dacă apare ceva neobișnuit după ce ai început capsulele, le oprești și mergi la medic.</p>

<h2 id="corect">Cum îl iei corect, dacă nu ești în situațiile de mai sus</h2>
<p>Dacă ești adult și nu te regăsești în tabelul de mai sus, iei o capsulă pe zi, preferabil în timpul mesei, și nu depășești doza. Un flacon de 80 de capsule ajunge 80 de zile.</p>
<ul>
  <li>Ia capsula cu apă, la aceeași masă în fiecare zi.</li>
  <li>Dacă ai uitat o zi, continui cu o capsulă; nu dublezi.</li>
  <li>La orice control medical, spune ce suplimente iei.</li>
</ul>
<p>Nu aștepta de la capsulă un efect anume. În UE, turmericul nu are nicio mențiune de sănătate autorizată (lista celor permise este în ${REG}), iar o recenzie care numără peste 120 de studii clinice cu curcuminoide notează că niciun studiu dublu-orb, controlat cu placebo, nu a avut succes (${pubmed('28074653', 'Nelson și colab., 2017')}).</p>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). De ce un supliment are etichetă, nu prospect, am explicat și în ghidul despre <a href="/blogs/news/prospect-spirulina-cum-sa-alegi-spirulina-de">spirulină și „prospectul” ei</a>; cum procedezi când iei anticoagulante am arătat în articolul despre <a href="/blogs/news/vitamine-b12-90-zile-vitamina-d3-k2">vitamina D3+K2 și B12</a>.</p>

${productBox(P, 'Extract de turmeric standardizat la 95% curcuminoide, cu piperină, pentru adulți. Citește atenționările înainte de comandă. Livrare gratuită la comenzile de peste 300 de lei.', 'Vezi extractul de turmeric')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Turmeric contraindicații: cine nu îl ia?</h3>
<p>Conform etichetei noastre, persoanele sub 18 ani, femeile însărcinate și cele care alăptează. Cine are o afecțiune sau ia un tratament medicamentos consultă medicul înainte de utilizare.</p>
<h3>Curcumina contraindicații: sunt aceleași ca la turmeric?</h3>
<p>Da, pentru că curcumina este un compus din turmeric. Valabile sunt atenționările de pe eticheta produsului pe care îl ai; la un extract concentrat, ele contează mai mult decât la condimentul din mâncare.</p>
<h3>Pot lua turmeric cu piperină dacă iau anticoagulante?</h3>
<p>Nu fără acordul medicului. Eticheta cere să consulți medicul în caz de tratament medicamentos, iar la anticoagulante doza se urmărește atent. Spune-i medicului exact ce conține capsula: 380 mg curcuminoide și 5 mg piperină.</p>
<h3>Turmericul se poate lua în sarcină sau alăptare?</h3>
<p>Eticheta noastră spune că produsul nu se recomandă femeilor însărcinate sau care alăptează. Turmericul folosit ca simplu condiment în mâncare este alt subiect, pe care îl discuți cu medicul care îți urmărește sarcina.</p>

<p>Alte capsule cu vitamine, minerale și extracte găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Bano G și colab. Effect of piperine on bioavailability and pharmacokinetics of propranolol and theophylline in healthy volunteers. Eur J Clin Pharmacol. 1991;41(6):615-7.', '1815977', '10.1007/BF00314996'),
  src('Volak LP și colab. Effect of a herbal extract containing curcumin and piperine on midazolam, flurbiprofen and paracetamol (acetaminophen) pharmacokinetics in healthy volunteers. Br J Clin Pharmacol. 2013;75(2):450-62.', '22725836', '10.1111/j.1365-2125.2012.04364.x'),
  src('Halegoua-DeMarzio D și colab. Liver Injury Associated with Turmeric – A Growing Problem: Ten Cases from the Drug-Induced Liver Injury Network [DILIN]. Am J Med. 2023;136(2):200-206.', '36252717', '10.1016/j.amjmed.2022.09.026'),
  src('Lombardi N și colab. Acute liver injury following turmeric use in Tuscany: An analysis of the Italian Phytovigilance database and systematic review of case reports. Br J Clin Pharmacol. 2021;87(3):741-753.', '32656820', '10.1111/bcp.14460'),
  src('Nelson KM și colab. The Essential Medicinal Chemistry of Curcumin. J Med Chem. 2017;60(5):1620-1637.', '28074653', '10.1021/acs.jmedchem.6b00975'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'prospect-spirulina-cum-sa-alegi-spirulina-de', title: 'Cea mai bună spirulină: cum o alegi și ce scrie în prospect', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cum-sa-alegi-spirulina-de-calitate-2026-1779009665492.png?v=1795901291', summary: 'De ce un supliment are etichetă, nu prospect, și ce cauți pe ea.' },
  { handle: 'vitamine-b12-90-zile-vitamina-d3-k2', title: 'Vitamina D3+K2 și B12: cum le iei și ce scrie pe etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/barbat-normal-care-e-preocupat-sa-fie-sanatos-intre-30-40-ani-si-ia-pastile-pentru-sanatate-d3-k2-dar-sa-nu-fie-flaconul-in-poza-si-sa-iti-transmita-gandul-de-healthy_eb4801ab-174b-4fb4-90a5-7a29e08b18dc.png?v=1791864665', summary: 'Un alt caz în care cine ia anticoagulante vorbește întâi cu medicul.' },
]);

const META = {
  handle: 'turmeric-contraindicatii-cine-nu-il-ia',
  title: 'Turmeric contraindicații: cine nu îl ia, după etichetă',
  seoTitle: 'Turmeric: contraindicații și cine nu îl ia',
  seoDesc: 'Turmeric, contraindicații: atenționările de pe etichetă, cine nu ia capsulele (sub 18 ani, sarcină, alăptare) și când întrebi medicul sau farmacistul.',
  summary: 'Contraindicațiile turmericului în capsule sunt atenționările de pe etichetă: extractul nostru cu piperină nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează. Cine are o afecțiune sau ia un tratament medicamentos întreabă medicul înainte.',
  keyword: 'turmeric contraindicații',
  tags: ['Sănătate', 'hub:vitamine-si-minerale', 'intent:altele:turmeric-contraindicatii'],
  imageAlt: '',
  intrebariRadar: ['turmeric contraindicații', 'curcumina contraindicații'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['antiinflamator', 'ajută la', 'subțiaz', 'imunit', 'articulații', 'dureri', 'hepatit', 'deces'],
  ['antiinflamator', 'ajută', 'efect', 'beneficii', 'sănătos', 'ficat']);
