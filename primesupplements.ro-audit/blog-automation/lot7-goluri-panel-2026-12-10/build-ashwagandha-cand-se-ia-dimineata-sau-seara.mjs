// Lotul 7 (10.12.2026), extindere, nr. 22: „ashwagandha când se ia” · „ashwagandha când se bea” (sugestii Google România).
// Anti-dublare: ashwagandha-ksm-66-beneficii are doar un punct („Momentul din zi: pagina produsului nu indică o oră anume”) și o
//   întrebare „cu mâncare sau pe stomacul gol”; ashwagandha-ce-este-eticheta la fel, pe scurt. Aici: ora, masa, cu ce se înghite,
//   cum au dat-o studiile (schema de administrare, NU rezultatele), zilele de antrenament, capsula uitată. „Cât timp”, „cine nu o ia”
//   și studiile de forță rămân în articolele existente (doar legate). ashwagandha-in-cat-timp-face-efect e redirecționat (301) spre
//   ashwagandha-ksm-66-beneficii și e nepublicat în Admin: nelegat.
// Lista de cuvinte interzise nu conține „beneficii”: apare doar în handle-ul articolului existent ashwagandha-ksm-66-beneficii (link).
// Regulă de ton (GHID §3): articolul NU leagă ora de somn, stres, relaxare sau performanță; spune deschis că planta nu are mențiuni.
// Fapte de produs (Admin API, doar citire, 10.12.2026): ashwagandha-ksm-66 „Ashwagandha KSM-66® – 80 capsule”, ACTIVE, stoc 406.
//   500 mg extract KSM-66® din rădăcină, 5% withanolide; capsulă vegetală (celuloză); 80 de capsule, o porție = o capsulă;
//   „cu sau fără alimente, în doza zilnică de pe etichetă”; fără oră indicată. Atenționări: medic în sarcină, alăptare, afecțiuni,
//   tratament medicamentos. NEVERIFICABIL: numărul de capsule pe zi nu apare pe pagina produsului → nu scriu o cifră.
// Studii verificate azi, 10.12.2026 (esummary + efetch rezumat): 26609282 (Wankhede 2015: 300 mg de două ori pe zi, 8 săptămâni),
//   38988644 (Verma 2023: capsule de 300 mg de două ori pe zi, 8 săptămâni), 28829155 (Sharma 2018: 600 mg pe zi, 8 săptămâni),
//   42356302 (Li 2026: 13 studii, 599 participanți, 500–600 mg/zi intervalul cel mai des susținut), 32201301 (Tandon și Yadav 2020:
//   reacții ușoare: somnolență, disconfort epigastric, scaune moi). Rezumatele nu compară dimineața cu seara.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'ashwagandha-ksm-66', title: 'Ashwagandha KSM-66® – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_ASHWAGANDHA_80cabs_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Eticheta noastră nu indică o oră: capsulele se iau cu sau fără alimente, în doza zilnică de pe etichetă.',
  'Alege un moment pe care îl poți păstra zilnic, de pildă aceeași masă; regularitatea contează mai mult decât ora.',
  'Studiile au dat extractul zilnic, o dată sau de două ori pe zi, timp de 8 săptămâni; niciunul dintre cele citate nu compară dimineața cu seara.',
  'Capsula se înghite cu apă. Ashwagandha nu are mențiuni de sănătate autorizate în UE, deci ora nu se alege după un efect promis.',
]);

const BODY = `<p><strong>Ashwagandha se ia o dată pe zi sau împărțită în două prize, la ora pe care o poți păstra constant: eticheta noastră nu indică dimineața sau seara și permite administrarea cu sau fără alimente. Capsula se înghite cu apă. Studiile citate mai jos au dat extractul zilnic, timp de 8 săptămâni, și nu au comparat momentele zilei.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv Ashwagandha KSM-66 în capsule. Exemplele folosesc produsul nostru, pentru că îi cunoaștem eticheta cifră cu cifră; pe alt flacon, citești eticheta lui.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ashwagandha: când se ia, pe scurt</a></li>
  <li><a href="#eticheta">Ce scrie pe etichetă despre administrare</a></li>
  <li><a href="#dimineata-seara">Dimineața sau seara: cum au dat-o studiile</a></li>
  <li><a href="#masa">Înainte sau după masă și cu ce se bea</a></li>
  <li><a href="#antrenament">În zilele de antrenament</a></li>
  <li><a href="#uitat">Dacă ai uitat o capsulă și cât timp o iei</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ashwagandha: când se ia, pe scurt</h2>
<p>Ashwagandha se ia zilnic, la un moment fix ales de tine, pentru că nici eticheta, nici studiile nu arată o oră „corectă”. Tabelul rezumă situațiile cele mai întâlnite.</p>
${table(['Situația ta', 'Când o iei', 'De ce'], [
  ['Vrei să nu o uiți', 'la aceeași masă în fiecare zi', 'obiceiul legat de o masă se ține cel mai ușor'],
  ['Ai stomacul sensibil', 'în timpul mesei sau imediat după', 'eticheta permite și cu alimente'],
  ['Te simți moleșit după capsulă', 'seara; nu conduci până nu știi cum reacționezi', 'somnolența apare printre reacțiile ușoare raportate'],
  ['Iei și alte capsule', 'împreună cu ele, dacă etichetele lor permit', 'un singur moment pe zi e mai ușor de respectat'],
  ['Urmezi un tratament medicamentos', 'doar după ce întrebi medicul', 'atenționarea de pe etichetă'],
])}
<p>Înainte de „când”, verifică „dacă”: eticheta cere acordul medicului în caz de sarcină, alăptare, afecțiuni sau tratament medicamentos. Cine nu ar trebui să o ia fără medic am explicat în articolul <a href="/blogs/news/ashwagandha-ksm-66-beneficii">Ashwagandha KSM-66: ce este, cum se ia și ce spun studiile</a>.</p>

${productBox(P, 'Extract KSM-66® din rădăcină, 500 mg pe capsulă, standardizat la 5% withanolide. Capsulă vegetală; se ia cu sau fără alimente, în doza zilnică de pe etichetă.', 'Vezi Ashwagandha KSM-66')}

<h2 id="eticheta">Ce scrie pe etichetă despre administrare</h2>
<p>Eticheta Ashwagandha KSM-66 spune două lucruri despre administrare: cu sau fără alimente și fără să depășești doza zilnică recomandată. Nu spune nici „dimineața”, nici „seara”, nici „înainte de culcare”.</p>
${table(['Rândul de pe etichetă', 'Ashwagandha KSM-66® – 80 capsule'], [
  ['Ce conține o capsulă', '500 mg extract KSM-66® din rădăcină de Withania somnifera, 5% withanolide'],
  ['Porție', 'o capsulă'],
  ['Mod de administrare', 'cu sau fără alimente, în doza zilnică de pe etichetă'],
  ['Ora din zi', 'nu este indicată'],
  ['Limita', 'a nu se depăși doza zilnică recomandată'],
  ['Capsula', 'vegetală, din celuloză, fără agenți de încărcare'],
  ['Flaconul', '80 de capsule (80 de porții)'],
])}
<p>Dacă eticheta nu impune o oră, alegerea e a ta. Ce înseamnă fiecare rând, de la KSM-66® la procentul de withanolide, e în ghidul <a href="/blogs/news/ashwagandha-ce-este-eticheta">Ashwagandha: ce este și cum citești eticheta</a>.</p>

<h2 id="dimineata-seara">Dimineața sau seara: cum au dat-o studiile</h2>
<p>Studiile clinice nu răspund la întrebarea „dimineața sau seara”: au dat extractul zilnic, o dată sau de două ori pe zi, fără să compare momentele zilei. Ne uităm aici doar la schema de administrare, nu la rezultate.</p>
<ul>
  <li><strong>De două ori pe zi, 8 săptămâni.</strong> Într-un studiu pe 57 de bărbați tineri care făceau antrenament de forță, participanții au luat 300 mg de extract din rădăcină de două ori pe zi (${pubmed('26609282', 'Wankhede și colab., 2015')}).</li>
  <li><strong>Tot de două ori pe zi.</strong> Un studiu pe 80 de bărbați și femei a folosit capsule de 300 mg de extract standardizat din rădăcină, de două ori pe zi, tot 8 săptămâni (${pubmed('38988644', 'Verma și colab., 2023')}).</li>
  <li><strong>600 mg pe zi.</strong> Studiul pe 50 de adulți cu TSH crescut a dat 600 mg de extract din rădăcină zilnic, 8 săptămâni (${pubmed('28829155', 'Sharma și colab., 2018')}).</li>
</ul>
<p>O meta-analiză a 13 studii randomizate, cu 599 de participanți, notează că 500–600 mg de extract pe zi a fost intervalul cel mai des susținut de date și cere studii mai mari, cu extracte standardizate (${pubmed('42356302', 'Li și colab., 2026')}). Nici ea nu analizează ora administrării.</p>
<p>Două lucruri de reținut. Primul: dozele din studii nu sunt doza de pe eticheta noastră; pe aceea o citești pe flacon. Al doilea: pe internet, ora este legată adesea de efecte pe care planta nu are voie să le promită. În UE, lista din ${REG} nu conține nicio mențiune de sănătate pentru ashwagandha, așa că nu alegem ora după un efect.</p>

<h2 id="masa">Înainte sau după masă și cu ce se bea</h2>
<p>Ashwagandha în capsule se poate lua înainte de masă, în timpul ei sau după: eticheta spune „cu sau fără alimente”. Capsula se înghite întreagă, cu un pahar de apă.</p>
<p>Întrebarea „când se bea” vine de la pulberea de rădăcină, care se amestecă în lichide. Noi vindem doar capsule cu extract, deci nu ai nimic de preparat și nu simți gustul plantei.</p>
<p>Dacă ai stomacul sensibil, începe cu varianta la masă. O recenzie a 30 de studii clinice trece disconfortul în capul pieptului și scaunele moi printre reacțiile ușoare raportate mai des, alături de somnolență (${pubmed('32201301', 'Tandon și Yadav, 2020')}).</p>
<p>Medicamentele sunt altă discuție: cu un tratament zilnic, întrebi medicul sau farmacistul înainte, inclusiv despre ora la care iei fiecare.</p>

<h2 id="antrenament">În zilele de antrenament</h2>
<p>Ashwagandha nu se programează în jurul antrenamentului: nu este un pre-workout, iar eticheta nu pomenește nicio „fereastră” înainte sau după sală. În studiile cu oameni care se antrenau, extractul s-a luat zilnic, 8 săptămâni, nu doar în zilele de sală (${pubmed('26609282', 'Wankhede și colab., 2015')}).</p>
<p>Practic, o iei la aceeași oră și în zilele de antrenament, și în cele de pauză. La sportivii cu care lucrăm, recomandăm să fie legată de o masă fixă, nu de ora de sală, care se schimbă de la o zi la alta.</p>
<p>Dacă înainte de antrenament iei un produs cu mai multe ingrediente, citește-i eticheta: unele conțin deja extracte din plante. Nu aduna mai multe extracte fără aviz medical.</p>

<h2 id="uitat">Dacă ai uitat o capsulă și cât timp o iei</h2>
<p>Dacă ai uitat o capsulă, o iei pe următoarea la ora obișnuită; nu dublezi, pentru că eticheta cere să nu depășești doza zilnică recomandată.</p>
<p>Eticheta nu fixează o durată minimă sau maximă. La o capsulă pe zi, flaconul de 80 de capsule ajunge 80 de zile (calcul aproximativ). Folosirea pe mai multe luni o discuți cu medicul; detaliile sunt în secțiunea „Cât timp se ia” din articolul despre KSM-66 legat mai sus.</p>
<p>Dacă obișnuiești să iei seara și <a href="/blogs/news/magneziu-bisglicinat-rezultate-30-de-zile">magneziul bisglicinat</a>, le poți pune în același moment, fiecare în doza de pe eticheta lui. Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(P, '80 de capsule vegetale, doar extract KSM-66® și capsulă din celuloză. O porție = o capsulă. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă Ashwagandha KSM-66')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ashwagandha: când se ia?</h3>
<p>Zilnic, la o oră pe care o poți păstra constant. Eticheta noastră nu indică dimineața sau seara și permite administrarea cu sau fără alimente, în doza zilnică de pe etichetă.</p>
<h3>Ashwagandha: când se bea?</h3>
<p>Capsulele se înghit cu un pahar de apă, oricând în zi, la momentul ales de tine. „Se bea” se potrivește pulberii de rădăcină amestecate în lichide; noi vindem doar capsule cu extract.</p>
<h3>Ashwagandha se ia dimineața sau seara?</h3>
<p>Eticheta nu alege între ele, iar studiile citate nu au comparat momentele zilei. Dacă te simți moleșit după capsulă, mut-o seara; altfel, păstrează ora care îți e mai comodă.</p>
<h3>Ashwagandha se ia înainte sau după masă?</h3>
<p>Ambele variante sunt permise: eticheta spune „cu sau fără alimente”. Cu stomacul sensibil, ia capsula în timpul mesei sau imediat după.</p>
<h3>Pot lua ashwagandha în fiecare zi?</h3>
<p>În studii s-a luat zilnic, de obicei 8 săptămâni (${pubmed('42356302', 'Li și colab., 2026')}). Eticheta nu fixează o durată; nu depăși doza zilnică, iar folosirea pe mai multe luni o discuți cu medicul.</p>

<p>Celelalte extracte din plante și vitaminele din aceeași gamă sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = sources([
  src('Wankhede S și colab. Examining the effect of Withania somnifera supplementation on muscle strength and recovery: a randomized controlled trial. J Int Soc Sports Nutr. 2015;12:43.', '26609282', '10.1186/s12970-015-0104-9'),
  src('Verma N și colab. Effects of Ashwagandha (Withania somnifera) standardized root extract on physical endurance and VO2max in healthy adults performing resistance training: An eight-week, prospective, randomized, double-blind, placebo-controlled study. F1000Res. 2023;12:335.', '38988644', '10.12688/f1000research.130932.2'),
  src('Sharma AK, Basu I, Singh S. Efficacy and Safety of Ashwagandha Root Extract in Subclinical Hypothyroid Patients: A Double-Blind, Randomized Placebo-Controlled Trial. J Altern Complement Med. 2018;24(3):243-248.', '28829155', '10.1089/acm.2017.0183'),
  src('Li X și colab. Effects of Withania somnifera (Ashwagandha) Supplementation on Exercise Performance: A Systematic Review and Three-Level Meta-Analysis. Nutrients. 2026;18(12):1915.', '42356302', '10.3390/nu18121915'),
  src('Tandon N, Yadav SS. Safety and clinical effectiveness of Withania Somnifera (Linn.) Dunal root in human ailments. J Ethnopharmacol. 2020;255:112768.', '32201301', '10.1016/j.jep.2020.112768'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ashwagandha-ksm-66-beneficii', title: 'Ashwagandha KSM-66: ce este, cum se ia și ce spun studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ashwagandha-ksm-66-bucatarie-16x9.jpg?v=1795907034', summary: 'Extractul din rădăcină, cât timp se ia și cine întreabă medicul.' },
  { handle: 'ashwagandha-ce-este-eticheta', title: 'Ashwagandha: ce este și cum citești eticheta', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ashwagandha-ce-este-eticheta.jpg?v=1795496632', summary: 'Ce înseamnă KSM-66® și 5% withanolide și cum compari două produse.' },
]);

const META = {
  handle: 'ashwagandha-cand-se-ia-dimineata-sau-seara',
  title: 'Ashwagandha: când se ia, dimineața sau seara, la ce masă',
  seoTitle: 'Ashwagandha: când se ia, dimineața sau seara',
  seoDesc: 'Ashwagandha: când se ia. Ce scrie pe etichetă despre oră și masă, cum au dat-o studiile, cu ce se înghite capsula și ce faci dacă ai uitat una.',
  summary: 'Ashwagandha se ia zilnic, la o oră pe care o poți păstra constant: eticheta Prime Supplements nu indică dimineața sau seara și permite administrarea cu sau fără alimente. Capsula se înghite cu apă, iar studiile citate au dat extractul o dată sau de două ori pe zi, fără să compare momentele zilei.',
  keyword: 'ashwagandha când se ia',
  tags: ['Sănătate', 'hub:prime-health', 'intent:cand-se-ia:ashwagandha'],
  imageAlt: '',
  intrebariRadar: ['Ashwagandha: când se ia?', 'Ashwagandha: când se bea?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['cel mai bun', 'stres', 'cortizol', 'relax', 'anxiet', 'vitalit', 'face efect', 'ajută la', 'susține', 'adaptogen', 'adorm', 'insomni', 'odihn'],
  ['somn', 'stres', 'relax', 'beneficii', 'efect', 'culcare']);
