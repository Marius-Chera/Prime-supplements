// Rescrierea articolului ashwagandha-ksm-66-beneficii (29.11.2026), aprobată de proprietar („Da, următoarele 5”).
// Problema: textul vechi era construit în jurul „vitalității”, cortizolului, stresului, somnului și „beneficiilor Omega 3”; ashwagandha nu are nicio mențiune autorizată în UE.
// Unghi nou: ce este planta și extractul KSM-66®, ce scrie pe eticheta Prime Supplements, cum se ia, cât timp se ia (redirect de la ashwagandha-in-cat-timp-face-efect),
// cine nu o ia, statutul în UE și ce s-a măsurat în studii, fără promisiuni.
// Anti-canibalizare: eticheta pe larg și studiile de forță (Wankhede, Ziegenfuss, Verma) rămân în /blogs/news/ashwagandha-ce-este-eticheta; aici doar link intern.
// Fapte de produs: Admin API 29.11 (descriere, custom.ingrediente, custom.detalii_produs, prime.beneficii, reviews 5.0 / 2).
// Studii verificate cu esummary + efetch pe 29.11: 42356302, 28829155, 41454545, 42367407, 41830041.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'ashwagandha-ksm-66', title: 'Ashwagandha KSM-66® – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_ASHWAGANDHA_80cabs_front.jpg?v=1794828861' };

const META = {
  handle: 'ashwagandha-ksm-66-beneficii',
  id: 'gid://shopify/Article/1024231080311',
  title: 'Ashwagandha KSM-66: ce este, cum se ia și ce spun studiile',
  seoTitle: 'Ashwagandha KSM-66: ce este, cum se ia și ce spun studiile',
  seoDesc: 'Ashwagandha KSM-66: ce este extractul din rădăcină, ce scrie pe eticheta Prime Supplements, cum se ia, cât timp și cine discută întâi cu medicul.',
  summary: 'Ashwagandha KSM-66 este un extract din rădăcina plantei Withania somnifera, standardizat la 5% withanolide. La Prime Supplements, o capsulă are 500 mg de extract și se ia cu sau fără alimente, în doza de pe etichetă; în UE, planta nu are nicio mențiune de sănătate autorizată.',
  keyword: 'ashwagandha ksm-66',
  imageAlt: 'Flacon generic cu capsule de ashwagandha pe o masă albă, lângă gantere și o saltea de exerciții',
};

const SHORT = [
  'Ashwagandha KSM-66 este un extract din rădăcina plantei Withania somnifera, standardizat la 5% withanolide.',
  'Eticheta Prime Supplements: 500 mg de extract într-o capsulă vegetală, o porție = o capsulă, 80 de capsule în flacon.',
  'În UE nu există nicio mențiune de sănătate autorizată pentru ashwagandha, deci nu îi promitem niciun efect.',
  'Nu e pentru sarcină, alăptare sau copii; cu afecțiuni ale tiroidei, ficatului, boli autoimune sau medicamente, discuți întâi cu medicul.',
];

const BODY = `<p><strong>Ashwagandha KSM-66 este un extract uscat din rădăcina plantei Withania somnifera, standardizat la 5% withanolide, iar la Prime Supplements o capsulă conține 500 mg din acest extract.</strong> Se ia cu sau fără alimente, în doza zilnică de pe etichetă, fără să o depășești. În UE, ashwagandha nu are nicio mențiune de sănătate autorizată, așa că mai jos găsești ce este, cum se ia, cât timp și cine trebuie să întrebe medicul înainte.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este-ashwagandha-ksm-66">Ce este ashwagandha KSM-66</a></li>
  <li><a href="#eticheta">Ce scrie pe eticheta Prime Supplements</a></li>
  <li><a href="#cum-se-ia">Cum se ia ashwagandha KSM-66</a></li>
  <li><a href="#cat-timp">Cât timp se ia</a></li>
  <li><a href="#cine-nu">Cine nu ia ashwagandha fără avizul medicului</a></li>
  <li><a href="#statut-ue">Ce statut are ashwagandha în UE</a></li>
  <li><a href="#ce-s-a-studiat">Ce s-a măsurat în studii</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este-ashwagandha-ksm-66">Ce este ashwagandha KSM-66</h2>
<p>Ashwagandha este denumirea uzuală a plantei Withania somnifera, un arbust mic din familia solanaceelor, aceeași familie cu roșia și cartoful.</p>
<p>KSM-66® este marca înregistrată a unui extract obținut doar din rădăcină, nu și din frunze. Marca KSM-66 Ashwagandha® aparține companiei Ixoreal Biomed Inc., iar Prime Supplements o folosește sub licență, în baza unui acord de licență de marcă semnat în 2024. Conform datelor produsului, extractul este obținut fără alcool sau solvenți chimici.</p>
<p>„Standardizat la 5% withanolide” înseamnă că fiecare lot de extract are aceeași concentrație din compușii caracteristici ai rădăcinii, withanolidele. La 500 mg de extract, asta înseamnă circa 25 mg de withanolide pe capsulă (calcul aproximativ, nu o cantitate separată de pe etichetă).</p>

<h2 id="eticheta">Ce scrie pe eticheta Prime Supplements</h2>
<p>Pe eticheta Ashwagandha KSM-66 citești cantitatea de extract pe capsulă, standardizarea, partea plantei și ce mai conține capsula:</p>
${table(['Ce verifici', 'Ashwagandha KSM-66® – 80 capsule'], [
  ['Extract pe capsulă', '500 mg extract KSM-66® din rădăcină de Withania somnifera'],
  ['Standardizare', '5% withanolide (circa 25 mg pe capsulă, calcul aproximativ)'],
  ['Porție', 'o capsulă'],
  ['Capsule în flacon', '80 (80 de porții)'],
  ['Capsula', 'vegetală, din celuloză, fără agenți de încărcare'],
  ['Mod de administrare', 'cu sau fără alimente, în doza zilnică de pe etichetă'],
  ['Atenționări', 'nu depăși doza zilnică; nu lăsa la îndemâna copiilor; consultă medicul în sarcină, alăptare, afecțiuni sau tratament medicamentos'],
  ['Marcă', 'KSM-66 Ashwagandha®, marcă înregistrată a Ixoreal Biomed Inc., folosită sub licență'],
])}
<p>Despre cum compari două produse cu ashwagandha (rădăcină sau frunze, extract sau pulbere, procentul de withanolide) am scris pe larg în ghidul <a href="/blogs/news/ashwagandha-ce-este-eticheta">Ashwagandha: ce este și cum citești eticheta</a>.</p>

${productBox(P, 'Extract KSM-66® din rădăcină, 500 mg pe capsulă, standardizat la 5% withanolide, în capsule vegetale din celuloză. 80 de capsule în flacon.', 'Vezi produsul')}

<h2 id="cum-se-ia">Cum se ia ashwagandha KSM-66</h2>
<p>Ashwagandha KSM-66 se ia ca orice capsulă: cu un pahar de apă, cu sau fără alimente, în doza zilnică de pe etichetă. O porție înseamnă o capsulă de 500 mg, iar doza zilnică recomandată nu se depășește.</p>
<ul>
  <li><strong>Cu sau fără mâncare:</strong> eticheta permite ambele variante. Mulți o iau la aceeași masă în fiecare zi, ca să nu o uite.</li>
  <li><strong>Momentul din zi:</strong> pagina produsului nu indică o oră anume, deci alegi un moment pe care îl poți păstra constant.</li>
  <li><strong>Cu alte suplimente:</strong> citești eticheta fiecăruia. Dacă mai folosești un produs cu ashwagandha, aduni cantitățile de extract din ambele.</li>
</ul>
<p>La sportivii cu care lucrăm, recomandăm să nu adune mai multe extracte din plante deodată fără aviz medical, la fel ca la <a href="/blogs/news/bergamota-este-se-foloseste-suplimente">extractul de bergamotă</a> din aceeași gamă.</p>

<h2 id="cat-timp">Cât timp se ia ashwagandha</h2>
<p>Cât timp se ia ashwagandha depinde de doza de pe etichetă și de avizul medicului, nu de o promisiune de efect. La o porție pe zi, adică o capsulă, flaconul de 80 de capsule ajunge 80 de zile (calcul aproximativ).</p>
<p>Eticheta nu fixează o durată minimă sau maximă. Pentru comparație, studiul pe adulți cu valori tiroidiene modificate a durat 8 săptămâni (${pubmed('28829155', 'Sharma și colab., 2018')}), iar multe dintre studiile din aceeași meta-analiză au fost la fel de scurte (${pubmed('42356302', 'Li și colab., 2026')}). Folosirea pe mai multe luni o discuți cu medicul.</p>
<p>Ce urmărești cât timp o iei: o recenzie a cazurilor de afectare a ficatului arată că problema a apărut de obicei după câteva săptămâni de folosire (${pubmed('42367407', 'McIntyre și colab., 2026')}). Dacă observi piele sau ochi îngălbeniți, urină închisă la culoare sau mâncărime persistentă, oprești produsul și mergi la medic.</p>

<h2 id="cine-nu">Cine nu ia ashwagandha fără avizul medicului</h2>
<p>Ashwagandha este un extract de plantă cu activitate biologică, deci nu e pentru oricine. Produsul este destinat adulților, iar eticheta cere avizul medicului în caz de sarcină, alăptare, afecțiuni sau tratament medicamentos.</p>
<ul>
  <li><strong>Sarcină și alăptare:</strong> o recenzie despre siguranța ashwagandha consideră femeile însărcinate un grup cu risc și cere avertismente mai clare pe etichete (${pubmed('41454545', 'Li și colab., 2025')}). Nu o lua fără medic.</li>
  <li><strong>Afecțiuni ale tiroidei:</strong> într-un studiu dublu-orb pe 50 de adulți cu TSH crescut, 600 mg pe zi de extract din rădăcină, timp de 8 săptămâni, au schimbat valorile TSH, T3 și T4 față de placebo (${pubmed('28829155', 'Sharma și colab., 2018')}). Dacă ai o boală a tiroidei sau iei tratament pentru ea, discută cu medicul.</li>
  <li><strong>Boli autoimune:</strong> aceeași recenzie analizează și efectele asupra sistemului imunitar (${pubmed('41454545', 'Li și colab., 2025')}). Dacă ai o boală autoimună sau un tratament care acționează asupra imunității, întrebi medicul înainte.</li>
  <li><strong>Afecțiuni ale ficatului sau rinichilor:</strong> recenzia McIntyre a strâns 25 de pacienți din 13 publicații; cei mai mulți și-au revenit după oprire, dar au existat un transplant și trei decese la persoane cu ciroză preexistentă (${pubmed('42367407', 'McIntyre și colab., 2026')}).</li>
  <li><strong>Medicamente și copii:</strong> orice tratament cronic se discută cu medicul înainte; produsul este destinat adulților.</li>
</ul>

<h2 id="statut-ue">Ce statut are ashwagandha în UE</h2>
<p>În UE, ashwagandha nu are nicio mențiune de sănătate autorizată: lista oficială din ${REG} nu conține nicio frază despre ce face planta în organism.</p>
<p>Ashwagandha se vinde ca supliment alimentar, nu ca medicament; o recenzie din 2026 notează că Agenția Europeană a Medicamentului nu o consideră medicament (${pubmed('41830041', 'Winther, 2026')}). Pentru siguranță, recenzia ${pubmed('41454545', 'Li și colab., 2025')} recomandă avertismente mai clare pe etichete.</p>
<p>Unele autorități naționale de siguranță alimentară din UE au publicat evaluări de risc pentru ashwagandha, deci merită să verifici avertismentele autorității din țara ta. Produsele Prime Supplements sunt notificate la autoritățile competente din România.</p>

<h2 id="ce-s-a-studiat">Ce s-a măsurat în studii</h2>
<p>Lucrările despre ashwagandha sunt mici, scurte și folosesc extracte și doze diferite (${pubmed('42356302', 'Li și colab., 2026')}), deci nu se transformă în promisiuni pentru un produs anume. Descriem doar ce au măsurat.</p>
<p>O meta-analiză din 2026 a reunit 13 studii randomizate cu 599 de participanți, mai ales tineri și sportivi, care au comparat ashwagandha cu un placebo la teste obiective de efort (${pubmed('42356302', 'Li și colab., 2026')}). Diferența medie a fost în favoarea extractului, dar intervalul de predicție a inclus zero, adică un studiu nou poate să nu găsească nicio diferență. Datele au fost mai consecvente la testele de anduranță aerobă, iar la forță au rămas incerte.</p>
<p>Aceeași meta-analiză notează că 500–600 mg de extract pe zi a fost intervalul cel mai des folosit și cere studii mai mari, cu extracte standardizate și cu urmărirea efectelor adverse (${pubmed('42356302', 'Li și colab., 2026')}).</p>
${table(['Lucrare', 'Ce a analizat', 'Limita principală'], [
  ['Li și colab., 2026 (meta-analiză)', '13 studii, 599 de participanți, teste de efort', 'studii mici, extracte diferite, interval de predicție care include zero'],
  ['Sharma și colab., 2018', '50 de adulți cu TSH crescut, 600 mg/zi, 8 săptămâni', 'un singur centru, durată scurtă'],
  ['McIntyre și colab., 2026', '25 de cazuri de afectare a ficatului, 13 publicații', 'serii de cazuri, nu arată cât de des apare'],
  ['Li și colab., 2025 (recenzie)', 'sarcină, tiroidă, sistem imunitar, ficat', 'recenzie narativă'],
])}
<p>Concluzia: nu există o mențiune autorizată în UE, iar eticheta nu îți spune ce vei simți tu. Ashwagandha KSM-66 are pe pagina produsului nota 5 din 5, din 2 recenzii.</p>

${productBox(P, 'Două ingrediente: extract KSM-66® din rădăcină și capsulă vegetală. O porție = o capsulă, 80 de porții în flacon. Livrare gratuită la comenzi peste 300 de lei.', 'Comandă Ashwagandha KSM-66')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Câte capsule de ashwagandha KSM-66 pe zi?</h3>
<p>Doza zilnică de pe eticheta flaconului; o porție înseamnă o capsulă de 500 mg de extract. Nu depăși doza zilnică recomandată și adună extractul din toate produsele cu ashwagandha pe care le iei.</p>
<h3>Cât timp se ia ashwagandha?</h3>
<p>Eticheta nu fixează o durată. La o capsulă pe zi, un flacon ajunge 80 de zile (calcul aproximativ); pentru folosirea pe mai multe luni, discută cu medicul.</p>
<h3>Ashwagandha se ia cu mâncare sau pe stomacul gol?</h3>
<p>Ambele variante sunt permise: eticheta spune „cu sau fără alimente”. Alege un moment pe care îl poți păstra constant.</p>
<h3>Cine nu are voie să ia ashwagandha?</h3>
<p>Copiii, femeile însărcinate sau care alăptează nu o iau fără medic. Cu afecțiuni ale tiroidei, ficatului sau rinichilor, boli autoimune ori tratament medicamentos, discuți întâi cu medicul.</p>
<h3>Ashwagandha are mențiuni de sănătate autorizate în UE?</h3>
<p>Nu. Regulamentul (UE) nr. 432/2012 nu conține nicio mențiune pentru ashwagandha, deci niciun produs nu are voie să-i promită un efect.</p>

<p>Mai multe produse găsești în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = [
  { cite: 'Li X, Li H, Yao S, Hou Y, Chi A. Effects of Withania somnifera (Ashwagandha) Supplementation on Exercise Performance: A Systematic Review and Three-Level Meta-Analysis. Nutrients. 2026;18(12):1915.', pmid: '42356302', doi: '10.3390/nu18121915' },
  { cite: 'Sharma AK, Basu I, Singh S. Efficacy and Safety of Ashwagandha Root Extract in Subclinical Hypothyroid Patients: A Double-Blind, Randomized Placebo-Controlled Trial. J Altern Complement Med. 2018;24(3):243-248.', pmid: '28829155', doi: '10.1089/acm.2017.0183' },
  { cite: 'Li L, Zhang X, Hao J și colab. Evaluating the Safety of Ashwagandha as a Food Additive: A Focus on Reproductive, Thyroid, and Immune System Effects. Phytother Res. 2026;40(8):4862-4879 (online 2025).', pmid: '41454545', doi: '10.1002/ptr.70157' },
  { cite: 'McIntyre D, Nguyen P, Kim Y, Meyer B, Salloum M. Ashwagandha (Withania somnifera)-Associated Liver Injury: A Scoping Review of Clinical Characteristics and Safety Considerations. Cureus. 2026;18(5):e109764.', pmid: '42367407', doi: '10.7759/cureus.109764' },
  { cite: 'Winther K. The Clinical Implications of Ashwagandha (Withania somnifera L.) with a Special Reference to Side Effects – A Review. Nutrients. 2026;18(5):871.', pmid: '41830041', doi: '10.3390/nu18050871' },
  REG_SRC,
];

const RELATED = [
  { handle: 'ashwagandha-ce-este-eticheta', title: 'Ashwagandha: ce este și cum citești eticheta', img: A + 'blog-ashwagandha-ce-este-eticheta.jpg?v=1795496632', summary: 'Ce înseamnă KSM-66® și 5% withanolide pe etichetă și cum compari două produse.' },
  { handle: 'bergamota-este-se-foloseste-suplimente', title: 'Bergamotă: ce este și cum se folosește în suplimente', img: A + 'blog-bergamota-este-se-foloseste-suplimente.jpg?v=1794571445', summary: 'Fructul citric Citrus bergamia și extractul uscat din capsule.' },
  { handle: 'magneziu-sportivi-cat-iei-eticheta', title: 'Magneziul la sportivi: cât iei și ce verifici pe etichetă', img: A + 'blog-magneziu-sportivi-cat-iei-eticheta.jpg?v=1792695730', summary: 'Cum citești forma de magneziu, doza și procentul din VNR.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['stres', 'somn', 'cortizol', 'vitalit', 'energie', 'recuper', 'refacere', 'rezultat', 'beneficii', 'face efect', 'sursă de', 'relax', 'anxiet', 'calm']);
