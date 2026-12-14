// Lotul 9 (14.12.2026), nr. 8: paducel-si-hibiscus-ce-sunt. Aprobat de Marius pe 14.12.2026.
// Reguli: pentru Cardio Calm DOAR textul din macheta avizului IBA 17091, cuvânt cu cuvânt, cu „SNPMAPS nr. 17091 din 26.02.2024”,
//   ca o singură listă atribuită avizului (textul transmis în directiva lotului, citit azi din scanul original):
//   Păducel – „susține activitatea cardiacă, susține sănătatea inimii, susține oxigenarea sângelui și circulația periferică”;
//   „Susține sănătatea inimii și circulația sanguină”; „Ajută la inducerea unui somn sănătos, calmează stările de tensiune nervoasă,
//   iritabilitate, încordare”. Hibiscus – „Vitalizează organismul, fiind util în caz de oboseală fizică și mentală”.
//   NIMIC despre tensiunea arterială / hipertensiune (nici din studii). Păducelul și hibiscusul nu apar în Reg. 432/2012
//   (reg432_claims_ro.txt verificat azi: 0 rânduri).
// Anti-dublare (14.12.2026): handle liber (publicate.txt, programate.txt); niciun articol despre păducel sau hibiscus.
// Fapte de produs (curl /products/cardio-calm-500-ml.js, 14.12.2026): tinctură 1:6 în soluție hidroetanolică (alcool/apă 34/66),
//   30% v/v alcool; păducel (Crataegus monogyna) flori, frunze 15%; coada-șoricelului părți aeriene 15%; vâsc frunze 15%; hibiscus
//   (Hibiscus sabdariffa) flori 15%; salvie părți aeriene 15%; leurdă părți aeriene 15%; valeriană rădăcină 10%; o linguriță diluată
//   în 100 ml apă, de 3–4 ori pe zi, pe stomacul gol; cure de 3 luni + 30 de zile pauză; contraindicații: copii sub 12 ani, sarcină,
//   alăptare, alergie la componente, persoane cărora le e interzis sau limitat alcoolul; notificare SNPMAPS nr. 17091/2024.
// Surse verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   37788786 Cui 2024: genul Crataegus (Rosaceae), peste 1000 de specii, mai ales în zona temperată nordică; 337 de compuși
//     identificați în ultimul deceniu (flavonoide, lignani, acizi grași și organici, terpenoide); lipsesc studiile care leagă
//     utilizările tradiționale de cele farmacologice.
//   16752934 Daniele 2006: recenzie sistematică, 24 de studii, date de la 5577 de pacienți, 160–1800 mg/zi, 3–24 de săptămâni,
//     monopreparate; reacții adverse în general ușoare–moderate (amețeli, digestive, dureri de cap, palpitații); nicio interacțiune
//     raportată, dar folosirea nesupravegheată poate crea probleme mai ales cu alte medicamente; sunt necesare studii suplimentare.
//   29597091 Riaz 2018: Hibiscus sabdariffa (roselle), familia Malvaceae; caliciile, bogate în polifenoli (mai ales antociani),
//     polizaharide și acizi organici; e nevoie de cercetare bună și de standardizare internațională pentru controlul calității.
//   16106391 Ali 2005: caliciile se folosesc pentru băuturi reci și calde; conțin acid ascorbic; LD50 al extractului din calicii
//     la șobolan peste 5000 mg/kg; un singur raport: doze excesive, perioade lungi, efect nociv asupra testiculelor la șobolan.
// Linkuri verificate azi cu curl (200): /products/cardio-calm-500-ml, /collections/prime-health,
//   water-out-capsule-tinctura-forma-alegi, suplimente-pentru-somn-la-sportivi.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CARDIO = { handle: 'cardio-calm-500-ml', title: 'Tinctură din plante Cardio Calm – 500 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CARDIOCALM_500ml_front.jpg?v=1794828861' };
const AVIZ = 'produs notificat IBA București – SNPMAPS nr. 17091 din 26.02.2024';

const SHORT = shortBox([
  'Păducelul (Crataegus monogyna) este un arbust din familia trandafirului; în tincturi se folosesc florile și frunzele.',
  'Hibiscusul din suplimente este Hibiscus sabdariffa (roselle), plantă din ale cărei calicii se fac și ceaiuri.',
  'În tinctura Cardio Calm, fiecare reprezintă 15% din amestecul de 7 plante; afirmațiile despre produs vin doar din macheta avizului nr. 17091.',
  'Tinctura are 30% v/v alcool și nu se folosește la copii sub 12 ani, în sarcină și în alăptare; dacă iei medicamente pentru inimă, întrebi medicul.',
]);

const BODY = `<p><strong>Păducelul și hibiscusul sunt două plante folosite în ceaiuri și tincturi: păducelul (Crataegus monogyna) este un arbust ale cărui flori și frunze se usucă, iar hibiscusul (Hibiscus sabdariffa) este planta din ale cărei calicii se fac ceaiuri și băuturi reci. Niciuna nu are mențiuni de sănătate în lista generală a UE.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv tinctura Cardio Calm din gama Prime Health, cu păducel și hibiscus. Avem deci un interes în subiect: despre produs citez doar macheta avizului, iar despre plante doar lucrări publicate. Verificat pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#paducel">Ce este păducelul?</a></li>
  <li><a href="#hibiscus">Ce este hibiscusul?</a></li>
  <li><a href="#aviz">Ce scrie în avizul Cardio Calm</a></li>
  <li><a href="#compozitie">Ce conține tinctura Cardio Calm</a></li>
  <li><a href="#siguranta">Cine nu ar trebui să o folosească?</a></li>
  <li><a href="#limite">Limitele dovezilor</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="paducel">Ce este păducelul?</h2>
<p>Păducelul este un arbust din genul Crataegus, din familia trandafirului (Rosaceae), răspândit în Europa, Asia și America. În tincturi și ceaiuri se folosesc florile, frunzele sau fructele; în Cardio Calm sunt florile și frunzele de Crataegus monogyna.</p>
<p>O recenzie amplă a genului Crataegus numără peste 1000 de specii, mai ales în zona temperată nordică, și 337 de compuși identificați doar în ultimul deceniu, printre care flavonoide, lignani și acizi organici (${pubmed('37788786', 'Cui și colab., 2024')}). Aceeași lucrare spune deschis că lipsesc studiile care să lege utilizările tradiționale de efectele măsurate în laborator.</p>

<h2 id="hibiscus">Ce este hibiscusul?</h2>
<p>Hibiscusul din suplimente și ceaiuri este Hibiscus sabdariffa, numit și roselle, o plantă din familia Malvaceae. Pe etichetă cauți denumirea botanică, pentru că „hibiscus” se numesc mai multe plante; din Hibiscus sabdariffa se folosesc mai ales caliciile florii.</p>
<p>Caliciile sunt bogate în polifenoli, mai ales antociani, plus polizaharide și acizi organici, după o recenzie din 2018 care cere și o standardizare internațională a extractelor (${pubmed('29597091', 'Riaz și Chopra, 2018')}). O recenzie mai veche notează că din calicii se fac băuturi reci și calde și că acestea conțin acid ascorbic; la șobolan, doza letală medie a extractului a fost peste 5000 mg/kg (${pubmed('16106391', 'Ali și colab., 2005')}).</p>

<h2 id="aviz">Ce scrie în avizul Cardio Calm</h2>
<p>Cardio Calm este ${AVIZ}, iar singurele afirmații pe care le facem despre produs sunt cele din macheta avizată, cuvânt cu cuvânt. Păducelul și hibiscusul nu apar în lista de mențiuni de sănătate din ${REG}, așa că nu adăugăm nimic peste textul avizului.</p>
<p>Macheta avizului SNPMAPS nr. 17091 din 26.02.2024 menționează, pentru cele două plante:</p>
<ul>
  <li><strong>Păducel:</strong> „susține activitatea cardiacă, susține sănătatea inimii, susține oxigenarea sângelui și circulația periferică”; „Susține sănătatea inimii și circulația sanguină”; „Ajută la inducerea unui somn sănătos, calmează stările de tensiune nervoasă, iritabilitate, încordare”.</li>
  <li><strong>Hibiscus:</strong> „Vitalizează organismul, fiind util în caz de oboseală fizică și mentală”.</li>
</ul>
<p>Textul acesta se referă la produsul notificat, <a href="/products/cardio-calm-500-ml">Cardio Calm</a>, în doza de pe etichetă, nu la orice ceai sau capsulă cu păducel ori hibiscus.</p>

${productBox(CARDIO, 'Tinctură 1:6 din 7 plante, cu păducel și hibiscus câte 15% din amestec și 30% v/v alcool. O linguriță diluată în 100 ml de apă, de 3–4 ori pe zi, pe stomacul gol. Produs notificat IBA București – SNPMAPS nr. 17091 din 26.02.2024.', 'Vezi eticheta Cardio Calm')}

<h2 id="compozitie">Ce conține tinctura Cardio Calm</h2>
<p>Cardio Calm este o tinctură 1:6, adică un extract din 7 plante într-o soluție de alcool și apă, cu 30% v/v alcool. Păducelul și hibiscusul au câte 15% din amestec, iar eticheta nu declară miligrame de extract pe linguriță, doar procentele plantelor.</p>
${table(['Plantă', 'Denumire botanică', 'Parte folosită', 'Procent din amestec'], [
  ['Păducel', 'Crataegus monogyna', 'flori, frunze', '15%'],
  ['Coada-șoricelului', 'Achillea millefolium', 'părți aeriene', '15%'],
  ['Vâsc', 'Viscum album', 'frunze', '15%'],
  ['Hibiscus', 'Hibiscus sabdariffa', 'flori', '15%'],
  ['Salvie', 'Salvia officinalis', 'părți aeriene', '15%'],
  ['Leurdă', 'Allium ursinum', 'părți aeriene', '15%'],
  ['Valeriană', 'Valeriana officinalis', 'rădăcină', '10%'],
])}
<p>Conform etichetei, iei o linguriță de tinctură diluată în 100 ml de apă (jumătate de pahar), de 3–4 ori pe zi, pe stomacul gol. Pentru întreținere, eticheta recomandă cure de 3 luni, urmate de o pauză de 30 de zile. Cum diferă o tinctură de capsule am explicat în <a href="/blogs/news/water-out-capsule-tinctura-forma-alegi">capsule sau tinctură</a>.</p>

<h2 id="siguranta">Cine nu ar trebui să o folosească?</h2>
<p>Cardio Calm nu se folosește la copii sub 12 ani, în sarcină, în alăptare, în caz de alergie la oricare dintre plante și de către persoanele cărora le este interzis sau limitat consumul de alcool. Dacă ai o boală de inimă sau iei medicamente pentru inimă, întrebi medicul înainte.</p>
<p>O recenzie sistematică a siguranței păducelului a analizat 24 de studii cu date de la 5577 de pacienți, cu doze de 160–1800 mg pe zi timp de 3–24 de săptămâni (${pubmed('16752934', 'Daniele și colab., 2006')}). Reacțiile adverse au fost în general ușoare sau moderate, cele mai dese fiind amețelile, problemele digestive, durerile de cap și palpitațiile. Nu s-au raportat interacțiuni, dar autorii avertizează că folosirea fără supraveghere poate crea probleme, mai ales lângă alte medicamente.</p>
<p>Tinctura conține valeriană, iar eticheta cere 3–4 lingurițe pe zi; dacă vrei să înțelegi ce spun etichetele despre somn, am scris separat despre <a href="/blogs/news/suplimente-pentru-somn-la-sportivi">suplimentele pentru somn la sportivi</a>.</p>

<h2 id="limite">Limitele dovezilor</h2>
<p>Dovezile despre păducel și hibiscus sunt limitate: multe lucrări sunt pe animale sau în laborator, iar studiile pe oameni cu păducel au folosit extracte cu o singură plantă, în doze declarate în miligrame (${pubmed('16752934', 'Daniele și colab., 2006')}). O tinctură cu 7 plante nu se poate compara direct cu ele.</p>
<p>Recenzia despre hibiscus cere studii mai bune și un „amprentaj” standard al extractelor pentru controlul calității (${pubmed('29597091', 'Riaz și Chopra, 2018')}), iar cea despre păducel spune că multe specii folosite tradițional nici nu au fost studiate (${pubmed('37788786', 'Cui și colab., 2024')}). Un singur raport pe șobolani a găsit efecte nocive la doze excesive de hibiscus luate perioade lungi (${pubmed('16106391', 'Ali și colab., 2005')}), motiv în plus să respecți doza și pauza de 30 de zile. Restul tincturilor 1:6 sunt în colecția <a href="/collections/prime-health">Prime Health</a>.</p>

${productBox(CARDIO, 'Flacon de 500 ml cu tinctură din 7 plante; cure de 3 luni, urmate de 30 de zile de pauză. Conține alcool (30% v/v): nu se folosește la copii sub 12 ani, în sarcină, alăptare sau de către cei cărora le este interzis alcoolul.', 'Vezi Cardio Calm')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este păducelul?</h3>
<p>Este un arbust din genul Crataegus, din familia trandafirului. În ceaiuri și tincturi se folosesc florile, frunzele sau fructele, de obicei de la Crataegus monogyna.</p>
<h3>Din ce parte a hibiscusului se fac ceaiurile?</h3>
<p>Mai ales din caliciile florii de Hibiscus sabdariffa, din care se prepară băuturi calde și reci. În Cardio Calm, eticheta trece florile de hibiscus.</p>
<h3>Ce spune avizul Cardio Calm despre păducel și hibiscus?</h3>
<p>Pentru păducel, macheta avizului SNPMAPS nr. 17091 vorbește despre activitatea cardiacă, circulație și somn, iar pentru hibiscus despre oboseala fizică și mentală. Textul exact este în secțiunea despre aviz.</p>
<h3>Cum se ia Cardio Calm?</h3>
<p>O linguriță diluată în 100 ml de apă, de 3–4 ori pe zi, pe stomacul gol, în cure de 3 luni urmate de 30 de zile de pauză.</p>
<h3>Pot lua Cardio Calm dacă iau medicamente pentru inimă?</h3>
<p>Doar după ce întrebi medicul. Tinctura conține păducel și alte 6 plante, plus 30% v/v alcool.</p>`;

const SOURCES = sources([
  src('Cui M și colab. Traditional uses, phytochemistry, pharmacology, and safety concerns of hawthorn (Crataegus genus): A comprehensive review. J Ethnopharmacol. 2024;319(Pt 2):117229.', '37788786', '10.1016/j.jep.2023.117229'),
  src('Daniele C și colab. Adverse-event profile of Crataegus spp.: a systematic review. Drug Saf. 2006;29(6):523-35.', '16752934', '10.2165/00002018-200629060-00005'),
  src('Riaz G, Chopra R. A review on phytochemistry and therapeutic uses of Hibiscus sabdariffa L. Biomed Pharmacother. 2018;102:575-586.', '29597091', '10.1016/j.biopha.2018.03.023'),
  src('Ali BH și colab. Phytochemical, pharmacological and toxicological aspects of Hibiscus sabdariffa L.: a review. Phytother Res. 2005;19(5):369-75.', '16106391', '10.1002/ptr.1628'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'water-out-capsule-tinctura-forma-alegi', title: 'Water Out capsule sau tinctură: ce formă alegi', img: 'https://primesupplements.ro/cdn/shop/articles/blog-water-out-capsule-tinctura-forma-alegi.jpg?v=1794573045', summary: 'Ce diferă între capsule și tinctura 1:6: plante, alcool, mod de folosire.' },
  { handle: 'suplimente-pentru-somn-la-sportivi', title: 'Suplimente pentru somn la sportivi: ce spune eticheta', img: 'https://primesupplements.ro/cdn/shop/articles/blog-lot7-suplimente-pentru-somn-la-sportivi.jpg?v=1796918367', summary: 'Ce mențiuni există în UE pentru somn și ce scrie pe etichete.' },
]);

const META = {
  handle: 'paducel-si-hibiscus-ce-sunt',
  title: 'Păducel și hibiscus: ce sunt și ce scrie în avizul Cardio Calm',
  seoTitle: 'Păducel și hibiscus: ce sunt, ce spune avizul tincturii',
  seoDesc: 'Păducel și hibiscus: ce plante sunt, ce compuși au, ce scrie în avizul tincturii Cardio Calm (nr. 17091), cum se ia și cine nu ar trebui să o folosească.',
  summary: 'Păducelul (Crataegus monogyna) și hibiscusul (Hibiscus sabdariffa) sunt plante folosite în ceaiuri și tincturi. În Cardio Calm au câte 15% din amestecul de 7 plante, iar afirmațiile despre produs vin doar din macheta avizului SNPMAPS nr. 17091.',
  keyword: 'paducel si hibiscus',
  tags: ['Sănătate', 'hub:prime-health', 'intent:ingredient:paducel-hibiscus-ce-sunt'],
  imageAlt: 'Flori de păducel și calicii uscate de hibiscus lângă un flacon de tinctură Cardio Calm',
  intrebariRadar: ['paducel ce este', 'hibiscus ceai ce este', 'Ce spune avizul Cardio Calm despre păducel și hibiscus?', 'paducel si hibiscus tinctura'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['arterial', 'hipertens', 'tensiunea', 'colesterol', 'slăbi', ' lei', 'cel mai bun', 'insuficiență cardiacă'],
  ['arterial', 'hipertens', 'tensiune', 'garantat']);
