// Lotul 7 (10.12.2026), extindere, nr. 21: „ashwagandha contraindicații” · „ashwagandha prospect” · „ashwagandha ksm 66 contraindicații”.
// SUPRAPUNERE PARȚIALĂ (de decis la publicare): ashwagandha-ksm-66-beneficii are secțiunea „Cine nu ia ashwagandha fără avizul medicului”
//   (5 puncte) și o întrebare în FAQ; ashwagandha-ce-este-eticheta are „Siguranță: cui nu i se potrivește”. Niciunul nu răspunde la
//   „prospect” și nu redă atenționările etichetei cuvânt cu cuvânt. Aici: textul etichetei, tabel pe situații, reacțiile ușoare
//   raportate, semnele la care oprești, „KSM-66 are alte contraindicații?”, ce îi spui medicului. Studiile de forță, eticheta pe larg,
//   statutul în UE și „cât timp” rămân în cele două articole existente (doar legate).
// Fapte de produs (Admin API, doar citire, 10.12.2026): ashwagandha-ksm-66 „Ashwagandha KSM-66® – 80 capsule”, ACTIVE, stoc 406.
//   500 mg extract KSM-66® din rădăcină (Withania somnifera), 5% withanolide; capsulă vegetală (celuloză), fără agenți de încărcare;
//   80 de capsule, o porție = o capsulă; cu sau fără alimente, „în doza zilnică de pe etichetă”; destinat adulților.
//   Atenționări pe pagină: „A nu se depăși doza zilnică recomandată. A nu se lăsa la îndemâna și la vederea copiilor mici. Consultați
//   medicul înainte de utilizare în caz de sarcină, alăptare, afecțiuni sau tratament medicamentos.” Aviz IBA (SNPMAPS) nr. 17013/18.01.2024.
//   NEVERIFICABIL: numărul de capsule pe zi nu apare pe pagina produsului (doar „doza zilnică de pe etichetă”) → nu scriu o cifră.
// Lista de cuvinte interzise nu conține „beneficii”: apare doar în handle-ul articolului existent ashwagandha-ksm-66-beneficii (link).
// Mențiuni: ashwagandha nu are nicio mențiune autorizată (Reg. 432/2012); niciun efect promis, niciun cuvânt despre somn/stres ca efect.
// Studii verificate azi, 10.12.2026 (esummary + efetch rezumat): 41502355 (Kumar 2026), 41454545 (Li 2025), 42367407 (McIntyre 2026),
//   31991029 (Björnsson 2020), 32201301 (Tandon și Yadav 2020), 28829155 (Sharma 2018).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'ashwagandha-ksm-66', title: 'Ashwagandha KSM-66® – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_ASHWAGANDHA_80cabs_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Eticheta noastră cere acordul medicului în caz de sarcină, alăptare, afecțiuni sau tratament medicamentos; produsul este pentru adulți.',
  'Recenziile de siguranță numesc patru grupuri cu risc: femeile însărcinate, persoanele cu boli de tiroidă, de ficat și de rinichi.',
  'Piele sau ochi îngălbeniți, urină închisă la culoare ori mâncărime persistentă: oprești capsulele și mergi la medic.',
  'Ashwagandha este supliment alimentar: are etichetă, nu prospect, și nicio mențiune de sănătate autorizată în UE.',
]);

const BODY = `<p><strong>Ashwagandha nu se ia fără acordul medicului în sarcină, în alăptare, dacă ai o afecțiune (mai ales a tiroidei, a ficatului sau a rinichilor) ori dacă urmezi un tratament medicamentos, și nu este pentru copii. Acestea sunt contraindicațiile de pe eticheta noastră și din recenziile de siguranță publicate.</strong> Fiind supliment alimentar, ashwagandha nu are prospect.</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv Ashwagandha KSM-66 în capsule. Atenționările de mai jos sunt cele de pe eticheta noastră, pentru că o cunoaștem cuvânt cu cuvânt; pe alt flacon, citești eticheta lui.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ashwagandha: contraindicații, pe scurt</a></li>
  <li><a href="#prospect">Ashwagandha nu are prospect: ce scrie pe etichetă</a></li>
  <li><a href="#grupuri">Cine întreabă medicul și de ce</a></li>
  <li><a href="#ficat">Semnele la care oprești capsulele</a></li>
  <li><a href="#reactii">Reacții ușoare raportate în studii</a></li>
  <li><a href="#ksm-66">Ashwagandha KSM-66: are alte contraindicații?</a></li>
  <li><a href="#medic">Ce îi spui medicului sau farmacistului</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ashwagandha: contraindicații, pe scurt</h2>
<p>Contraindicațiile la ashwagandha țin de cine ești și de ce mai iei, nu de marca de pe flacon. Tabelul pune la un loc ce scrie pe eticheta noastră și ce au găsit recenziile de siguranță.</p>
${table(['Situația ta', 'Ce faci', 'De unde vine regula'], [
  ['Ești însărcinată sau alăptezi', 'nu o iei fără acordul medicului', 'eticheta; recenzia Li și colab., 2025'],
  ['Ai o boală a tiroidei sau iei tratament pentru ea', 'întrebi endocrinologul înainte', 'studiul Sharma și colab., 2018'],
  ['Ai o boală de ficat sau de rinichi', 'nu o iei fără acordul medicului', 'recenziile McIntyre 2026 și Li 2025'],
  ['Ai o boală autoimună', 'întrebi medicul înainte', 'recenzia Li și colab., 2025'],
  ['Iei zilnic orice medicament', 'întrebi medicul sau farmacistul', 'eticheta: „tratament medicamentos”'],
  ['Ai sub 18 ani', 'nu este pentru tine', 'produsul este destinat adulților'],
])}

${productBox(P, 'Extract KSM-66® din rădăcină, 500 mg pe capsulă, standardizat la 5% withanolide. Capsulă vegetală. Citește atenționările înainte de a comanda.', 'Vezi eticheta Ashwagandha KSM-66')}

<h2 id="prospect">Ashwagandha nu are prospect: ce scrie pe etichetă</h2>
<p>Ashwagandha din capsule este supliment alimentar, nu medicament, deci nu are prospect; atenționările stau pe etichetă. Cine caută „ashwagandha prospect” caută, de fapt, aceste trei propoziții de pe flaconul nostru:</p>
<ul>
  <li>„A nu se depăși doza zilnică recomandată.”</li>
  <li>„A nu se lăsa la îndemâna și la vederea copiilor mici.”</li>
  <li>„Consultați medicul înainte de utilizare în caz de sarcină, alăptare, afecțiuni sau tratament medicamentos.”</li>
</ul>
<p>Restul etichetei descrie conținutul: 500 mg de extract KSM-66® din rădăcină de Withania somnifera pe capsulă, standardizat la 5% withanolide, capsulă vegetală din celuloză, 80 de capsule. Se ia cu sau fără alimente, în doza zilnică de pe etichetă.</p>
<p>Cum citești restul rândurilor am arătat în ghidul <a href="/blogs/news/ashwagandha-ce-este-eticheta">Ashwagandha: ce este și cum citești eticheta</a>.</p>

<h2 id="grupuri">Cine întreabă medicul și de ce</h2>
<p>Medicul trebuie întrebat de patru grupuri în primul rând: femeile însărcinate, persoanele cu boli de tiroidă și cele cu boli de ficat sau de rinichi. Așa le numește o recenzie de siguranță, care cere și avertismente mai clare pe etichete (${pubmed('41454545', 'Li și colab., 2025')}).</p>
<ul>
  <li><strong>Sarcină și alăptare.</strong> Eticheta noastră cere acordul medicului, iar recenzia de mai sus trece femeile însărcinate printre grupurile cu risc. Fără medic, nu.</li>
  <li><strong>Tiroidă.</strong> Într-un studiu dublu-orb pe 50 de adulți cu TSH crescut, 600 mg de extract din rădăcină pe zi, timp de 8 săptămâni, au modificat valorile TSH, T3 și T4 față de placebo (${pubmed('28829155', 'Sharma și colab., 2018')}). Pentru cine are deja un tratament de tiroidă, o schimbare a analizelor nu e un detaliu.</li>
  <li><strong>Ficat și rinichi.</strong> Persoanele cu boală hepatică cronică avansată ar trebui sfătuite să evite ashwagandha, conchide o recenzie a cazurilor publicate (${pubmed('42367407', 'McIntyre și colab., 2026')}).</li>
  <li><strong>Boli autoimune.</strong> Aceeași recenzie de siguranță analizează efectele asupra sistemului imunitar (${pubmed('41454545', 'Li și colab., 2025')}); cu o boală autoimună sau un tratament care acționează asupra imunității, întrebi medicul.</li>
  <li><strong>Medicamente.</strong> O altă recenzie vorbește despre persoane cu risc crescut de reacții adverse și despre interacțiuni cu medicamente prescrise, mai ales la folosire îndelungată sau în exces (${pubmed('41502355', 'Kumar și colab., 2026')}).</li>
</ul>
<p>Detaliile pe fiecare grup, cu aceleași surse, sunt în articolul <a href="/blogs/news/ashwagandha-ksm-66-beneficii">Ashwagandha KSM-66: ce este, cum se ia și ce spun studiile</a>.</p>

<h2 id="ficat">Semnele la care oprești capsulele</h2>
<p>Oprești ashwagandha și mergi la medic dacă apar piele sau ochi îngălbeniți, urină închisă la culoare, mâncărime persistentă, greață sau disconfort abdominal care nu trece. Sunt semne care pot arăta o problemă a ficatului, ca în cazurile publicate.</p>
<p>O serie din Islanda și SUA a descris 5 persoane la care icterul a apărut după 2–12 săptămâni de folosire; la patru dintre ele analizele ficatului s-au normalizat în 1–5 luni (${pubmed('31991029', 'Björnsson și colab., 2020')}). O recenzie mai nouă a strâns 25 de pacienți din 13 publicații: cei mai mulți și-au revenit după oprire, dar au existat un transplant și trei decese la persoane cu ciroză (${pubmed('42367407', 'McIntyre și colab., 2026')}).</p>
<p>Limita acestor date: sunt cazuri raportate, nu studii care să arate cât de des apare problema. Regula practică rămâne simplă. Nu aștepți „să treacă”, nu crești doza și îi arăți medicului flaconul.</p>

<h2 id="reactii">Reacții ușoare raportate în studii</h2>
<p>Cele mai frecvente reacții din studiile pe oameni au fost ușoare și trecătoare: somnolență, disconfort în capul pieptului și scaune moi. Așa le rezumă o recenzie a 30 de studii clinice, care nu a găsit evenimente adverse grave (${pubmed('32201301', 'Tandon și Yadav, 2020')}).</p>
<p>Ce faci cu această informație:</p>
<ul>
  <li>dacă te simți moleșit după capsulă, nu conduce și nu lucra cu utilaje până nu știi cum reacționezi;</li>
  <li>dacă te deranjează stomacul, ia capsula la masă; eticheta permite și cu, și fără alimente;</li>
  <li>dacă o reacție persistă, oprești produsul și întrebi medicul sau farmacistul.</li>
</ul>

<h2 id="ksm-66">Ashwagandha KSM-66: are alte contraindicații?</h2>
<p>Nu: KSM-66® este un extract din rădăcina aceleiași plante, iar atenționările de pe eticheta noastră sunt cele valabile pentru ashwagandha în general. Nu cunoaștem date care să scutească un extract anume de ele.</p>
<p>Ce diferă de la un produs la altul este cât iei, nu cui i se adresează avertismentele. O capsulă de-a noastră are 500 mg de extract. Dacă mai folosești un produs cu ashwagandha, aduni cantitățile, pentru că recenziile leagă reacțiile adverse mai ales de folosirea îndelungată sau în exces (${pubmed('41502355', 'Kumar și colab., 2026')}).</p>
<p>În UE, lista din ${REG} nu conține nicio mențiune de sănătate pentru ashwagandha. Nu îi promitem niciun efect.</p>

<h2 id="medic">Ce îi spui medicului sau farmacistului</h2>
<p>Ca să primești un răspuns util, mergi la medic sau la farmacist cu datele de pe etichetă, nu doar cu numele plantei.</p>
<ul>
  <li>denumirea exactă: extract din rădăcină de Withania somnifera, 500 mg pe capsulă, 5% withanolide;</li>
  <li>câte capsule vrei să iei pe zi și de când;</li>
  <li>toate medicamentele și suplimentele pe care le iei, inclusiv cele „naturale”;</li>
  <li>afecțiunile cunoscute și analizele recente, mai ales de tiroidă și de ficat.</li>
</ul>
<p>La sportivii cu care lucrăm, recomandăm să nu adune mai multe extracte din plante deodată fără aviz medical. Dacă primești acordul, <a href="/products/ashwagandha-ksm-66">Ashwagandha KSM-66</a> se ia în doza zilnică de pe etichetă, fără să o depășești. Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(P, '80 de capsule vegetale, doar extract KSM-66® și capsulă din celuloză. Supliment alimentar pentru adulți. Livrare gratuită la comenzile de peste 300 de lei.', 'Vezi Ashwagandha KSM-66')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ashwagandha: ce contraindicații are?</h3>
<p>Nu se ia fără acordul medicului în sarcină, alăptare, cu afecțiuni sau cu tratament medicamentos, conform etichetei noastre, și nu este pentru copii. Recenziile de siguranță insistă pe bolile de tiroidă, de ficat și de rinichi.</p>
<h3>Ashwagandha prospect: unde îl găsesc?</h3>
<p>Nu există prospect, pentru că ashwagandha din capsule este supliment alimentar, nu medicament. Informațiile sunt pe etichetă și pe pagina produsului: cantitatea de extract, modul de administrare și atenționările.</p>
<h3>Ashwagandha KSM 66: ce contraindicații are?</h3>
<p>Aceleași ca orice extract de ashwagandha: sarcina, alăptarea, afecțiunile și tratamentele medicamentoase se discută întâi cu medicul. KSM-66® spune din ce parte a plantei vine extractul și cum e standardizat, nu schimbă atenționările.</p>
<h3>Pot lua ashwagandha dacă am probleme cu tiroida?</h3>
<p>Doar cu acordul endocrinologului. Într-un studiu pe 50 de adulți, extractul a modificat valorile TSH, T3 și T4 în 8 săptămâni (${pubmed('28829155', 'Sharma și colab., 2018')}).</p>

<p>Celelalte extracte din plante sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = sources([
  src('Li L și colab. Evaluating the Safety of Ashwagandha as a Food Additive: A Focus on Reproductive, Thyroid, and Immune System Effects. Phytother Res. 2026;40(8):4862-4879 (online 2025).', '41454545', '10.1002/ptr.70157'),
  src('Kumar A și colab. Potential Adverse Effects of Ashwagandha: A Critical Review of Preclinical and Clinical Evidence. Phytother Res. 2026;40(8):4913-4931.', '41502355', '10.1002/ptr.70158'),
  src('McIntyre D și colab. Ashwagandha (Withania somnifera)-Associated Liver Injury: A Scoping Review of Clinical Characteristics and Safety Considerations. Cureus. 2026;18(5):e109764.', '42367407', '10.7759/cureus.109764'),
  src('Björnsson HK și colab. Ashwagandha-induced liver injury: A case series from Iceland and the US Drug-Induced Liver Injury Network. Liver Int. 2020;40(4):825-829.', '31991029', '10.1111/liv.14393'),
  src('Tandon N, Yadav SS. Safety and clinical effectiveness of Withania Somnifera (Linn.) Dunal root in human ailments. J Ethnopharmacol. 2020;255:112768.', '32201301', '10.1016/j.jep.2020.112768'),
  src('Sharma AK, Basu I, Singh S. Efficacy and Safety of Ashwagandha Root Extract in Subclinical Hypothyroid Patients: A Double-Blind, Randomized Placebo-Controlled Trial. J Altern Complement Med. 2018;24(3):243-248.', '28829155', '10.1089/acm.2017.0183'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ashwagandha-ksm-66-beneficii', title: 'Ashwagandha KSM-66: ce este, cum se ia și ce spun studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ashwagandha-ksm-66-bucatarie-16x9.jpg?v=1795907034', summary: 'Extractul din rădăcină, eticheta, cât timp se ia și statutul în UE.' },
  { handle: 'ashwagandha-ce-este-eticheta', title: 'Ashwagandha: ce este și cum citești eticheta', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ashwagandha-ce-este-eticheta.jpg?v=1795496632', summary: 'Ce înseamnă KSM-66® și 5% withanolide și cum compari două produse.' },
]);

const META = {
  handle: 'ashwagandha-contraindicatii-cine-nu-o-ia',
  title: 'Ashwagandha: contraindicații și cine nu ar trebui să o ia',
  seoTitle: 'Ashwagandha: contraindicații și cine nu o ia',
  seoDesc: 'Ashwagandha, contraindicații: ce scrie pe etichetă despre sarcină, alăptare și tratamente, cine întreabă medicul și la ce semne oprești capsulele.',
  summary: 'Ashwagandha nu se ia fără acordul medicului în sarcină, alăptare, cu afecțiuni (mai ales ale tiroidei, ficatului sau rinichilor) ori cu tratament medicamentos și nu este pentru copii. Este supliment alimentar: are etichetă, nu prospect, iar la semne precum pielea îngălbenită oprești capsulele și mergi la medic.',
  keyword: 'ashwagandha contraindicații',
  tags: ['Sănătate', 'hub:prime-health', 'intent:efecte-secundare:ashwagandha-contraindicatii'],
  imageAlt: '',
  intrebariRadar: ['Ashwagandha: ce contraindicații are?', 'Ashwagandha prospect: unde îl găsesc?', 'Ashwagandha KSM 66: ce contraindicații are?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['cel mai bun', 'stres', 'cortizol', 'relax', 'anxiet', 'vitalit', 'face efect', 'ajută la', 'susține', 'adaptogen', 'calmea'],
  ['somn', 'stres', 'relax', 'beneficii', 'efect']);
