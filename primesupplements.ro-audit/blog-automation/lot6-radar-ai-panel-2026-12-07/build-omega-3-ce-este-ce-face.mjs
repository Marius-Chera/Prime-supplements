// Lotul 6 (7.12.2026), N18 din seo/RADAR-AI-PANEL-ACOPERIRE-2026-12-07.md: articol NOU, doar DEFINIȚIA: ce este omega-3, ALA/EPA/DHA, surse
//   (pește, alge, plante), mențiunile autorizate cu condițiile lor de cantitate. Întrebare din Radar: „Ce este omega-3 și ce face?”.
// Handle verificat azi în Admin API: nu există.
// Nu dublează (citite azi integral): epa-dha-explicate-cat-omega-3-trebuie-zi (doza, câte capsule, citirea etichetei) și
//   omega-3-sportivi-epa-dha-doza (sportivi, doză). Pentru doză și moment articolul doar trimite cu link la ele.
// Fapte de produs (Admin API, doar citire, 7.12.2026): omega-3 ACTIVE, „Omega-3 din ulei de pește – 80 de capsule”: ulei de pește concentrat,
//   180 mg EPA + 120 mg DHA (300 mg) + 3 mg vitamina E (acetat de DL-alfa-tocoferil) pe capsulă, capsule gelatinoase moi, 112 g, alergen pește.
//   Pagina NU spune câte capsule pe zi („doza zilnică de pe etichetă”) → articolul nu dă un număr de capsule.
//   pachet-rutina-zilnica-omega-3-magneziu-vitamina-c ACTIVE (Omega-3 + magneziu bisglicinat 300 mg + vitamina C 1000 mg, câte 80 de capsule). Fără prețuri.
//   Prime Supplements NU are un produs din ulei de alge: secțiunea „pește sau alge” explică diferența fără să recomande vreun produs.
// Legislație citită azi pe EUR-Lex (RO): Reg. 432/2012 – „EPA și DHA contribuie la funcția normală a inimii” (250 mg EPA și DHA pe zi),
//   „DHA contribuie la menținerea funcției normale a creierului” și „DHA contribuie la menținerea vederii normale” (250 mg DHA pe zi; minimum 40 mg DHA
//   la 100 g și 100 kcal), „AAL contribuie la menținerea concentrațiilor normale ale colesterolului din sânge” (2 g AAL pe zi);
//   Reg. 1924/2006 anexa – SURSĂ DE ACIZI GRAȘI OMEGA 3 (0,3 g ALA sau 40 mg EPA+DHA la 100 g și 100 kcal). Mențiunile adăugate ulterior
//   (Reg. 536/2013) nu au fost citite azi și nu sunt folosite.
// Studii: verificate azi (esummary + rezumat): 16188209 (Burdge și Calder 2005), 18589030 (Arterburn 2008), 24261532 (Lane 2014);
//   din biblioteca SURSE-PUBMED.md: 12848287 (Visioli 2003).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'omega-3', title: 'Omega-3 din ulei de pește – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_OMEGA_80caps_front.jpg?v=1794828908' };
const PACK = { handle: 'pachet-rutina-zilnica-omega-3-magneziu-vitamina-c', title: 'Pachet Rutina Zilnică: Omega-3 + Magneziu + Vitamina C', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/pachet-rutina-zilnica-21.jpg?v=1792359452' };
const REG1924 = '<a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">Regulamentul (CE) nr. 1924/2006</a>';

const SHORT = shortBox([
  'Omega-3 este o familie de acizi grași polinesaturați. Cei trei importanți în alimentație sunt ALA, EPA și DHA.',
  'ALA vine din plante (in, nuci), iar EPA și DHA din pește gras, ulei de pește și ulei de alge.',
  'Mențiunea autorizată în UE: EPA și DHA contribuie la funcția normală a inimii, la un consum zilnic de 250 mg de EPA și DHA.',
  'Omega-3 de la Prime Supplements este din ulei de pește: 180 mg EPA și 120 mg DHA pe capsulă.',
]);

const BODY = `<p><strong>Omega-3 este o familie de acizi grași polinesaturați, dintre care trei contează în alimentație: ALA, din plante, și EPA și DHA, din pește gras, ulei de pește și alge. Corpul nu poate produce ALA și transformă foarte puțin din el în EPA și DHA. În UE, EPA și DHA au o mențiune autorizată: contribuie la funcția normală a inimii.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriul supliment cu omega-3 din ulei de pește. Exemplele folosesc produsul nostru, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este omega-3</a></li>
  <li><a href="#ala-epa-dha">ALA, EPA și DHA: cei trei acizi grași omega-3</a></li>
  <li><a href="#surse">Din ce surse vine omega-3</a></li>
  <li><a href="#ce-face">Ce face omega-3: mențiunile autorizate și condițiile lor</a></li>
  <li><a href="#peste-sau-alge">Ulei de pește sau alge</a></li>
  <li><a href="#eticheta">Cum arată definiția pe o etichetă</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este omega-3</h2>
<p>Omega-3 nu este o singură substanță, ci numele unei familii de grăsimi: acizi grași polinesaturați care au prima legătură dublă la al treilea atom de carbon, numărat de la capătul lanțului. De aici vine cifra 3; în lucrările științifice apar și ca „n-3”.</p>
<p>De aceea „omega-3” scris mare pe un ambalaj nu spune despre care acid gras e vorba, iar uleiul de pește este doar sursa: acizii grași omega-3 sunt o parte din el.</p>

<h2 id="ala-epa-dha">ALA, EPA și DHA: cei trei acizi grași omega-3</h2>
<p>Cei trei acizi grași omega-3 din alimentație sunt ALA (acidul alfa-linolenic), EPA (acidul eicosapentaenoic) și DHA (acidul docosahexaenoic). Diferă prin lungimea lanțului și prin alimentele din care vin.</p>
${table(['Acid gras', 'Lanț', 'De unde vine', 'Ce trebuie să știi'], [
  ['ALA (acid alfa-linolenic; în textele UE, AAL)', '18 atomi de carbon', 'plante: semințe de in, nuci, uleiuri din semințe', 'este punctul de plecare din care corpul poate face EPA și DHA, dar în cantități mici'],
  ['EPA (acid eicosapentaenoic)', '20 de atomi de carbon', 'pește gras, ulei de pește, unele uleiuri de alge', 'se declară pe etichetă în mg, separat de DHA'],
  ['DHA (acid docosahexaenoic)', '22 de atomi de carbon', 'pește gras, ulei de pește, ulei de alge', 'are mențiuni autorizate proprii, la 250 mg de DHA pe zi'],
])}
<p>Cât ALA devine EPA și DHA? Puțin. O recenzie a studiilor pe adulți arată că transformarea în EPA există, dar este limitată la bărbați, iar transformarea mai departe în DHA este foarte mică; la femei, conversia este mai mare (${pubmed('16188209', 'Burdge și Calder, 2005')}). De aceea ALA din nuci și EPA și DHA din pește nu se înlocuiesc unul pe altul gram la gram.</p>

${productBox(P, 'Capsule gelatinoase moi cu ulei de pește concentrat: 180 mg EPA, 120 mg DHA și 3 mg vitamina E pe capsulă. Conține pește.', 'Vezi Omega-3')}

<h2 id="surse">Din ce surse vine omega-3</h2>
<p>Omega-3 vine din trei locuri: plante (ALA), pește și fructe de mare (EPA și DHA) și microalge (DHA, uneori și EPA). Suplimentele doar concentrează uleiul din ultimele două.</p>
<ul>
  <li><strong>Pește gras:</strong> somon, macrou, sardine, hering. Aduce EPA și DHA gata formați, alături de proteine.</li>
  <li><strong>Ulei de pește:</strong> uleiul extras din pește, pus în capsule.</li>
  <li><strong>Microalge:</strong> peștele nu fabrică singur cea mai mare parte din EPA și DHA, ci îi adună din hrană; la baza lanțului stau microalgele. Uleiul de alge sare peste pește.</li>
  <li><strong>Plante:</strong> semințele de in, nucile și uleiurile lor aduc ALA, nu EPA sau DHA.</li>
</ul>
<p>Într-un studiu pe voluntari sănătoși, 100 g de somon pe zi, timp de 6 săptămâni, au crescut EPA și DHA din plasmă mai mult decât capsulele, iar la capsule creșterea a urmat liniar doza (${pubmed('12848287', 'Visioli și colab., 2003')}). Mâncarea rămâne baza; capsula completează când peștele gras lipsește din meniu.</p>

<h2 id="ce-face">Ce face omega-3: mențiunile autorizate și condițiile lor</h2>
<p>Ce „face” omega-3 se poate spune, legal, doar prin mențiunile de sănătate autorizate în UE, iar fiecare este legată de un anumit acid gras și de o cantitate zilnică. Formulările de mai jos sunt cele din ${REG}.</p>
${table(['Acid gras', 'Mențiunea autorizată', 'Condiția de cantitate'], [
  ['EPA și DHA', '„EPA și DHA contribuie la funcția normală a inimii”', 'efectul benefic se obține la un consum zilnic de 250 mg de EPA și DHA'],
  ['DHA', '„DHA contribuie la menținerea funcției normale a creierului”', 'consum zilnic de 250 mg de DHA; produsul are cel puțin 40 mg de DHA la 100 g și 100 kcal'],
  ['DHA', '„DHA contribuie la menținerea vederii normale”', 'consum zilnic de 250 mg de DHA; aceeași condiție de conținut'],
  ['ALA (AAL)', '„AAL contribuie la menținerea concentrațiilor normale ale colesterolului din sânge”', 'consum zilnic de 2 g de AAL'],
])}
<p>Cantitatea contează la fel de mult ca fraza. Un aliment poate purta mențiunea despre inimă doar dacă este cel puțin „sursă de acizi grași omega-3”, adică are minimum 40 mg de EPA și DHA la 100 g și la 100 kcal (${REG1924}). Iar mențiunile pentru DHA cer 250 mg de DHA pe zi, nu de EPA și DHA la un loc.</p>

<h2 id="peste-sau-alge">Ulei de pește sau alge</h2>
<p>Uleiul de pește și uleiul de alge aduc aceiași acizi grași, DHA și, în funcție de produs, EPA; diferă sursa, nu molecula. Alegerea ține de dietă, de alergii și de ce scrie pe etichetă.</p>
<p>Într-un studiu pe 32 de adulți sănătoși, 600 mg de DHA pe zi din capsule cu ulei de alge au crescut DHA din sânge la fel ca aceeași cantitate din somon gătit, după 2 săptămâni (${pubmed('18589030', 'Arterburn și colab., 2008')}). O recenzie a surselor vegetariene a găsit trei studii în care uleiul de microalge a crescut DHA din sânge și șapte în care ALA din uleiuri de nuci și semințe nu a fost transformat în DHA (${pubmed('24261532', 'Lane și colab., 2014')}). Studiile sunt puține și scurte, iar cele mai multe măsoară DHA, nu EPA.</p>
<p>Spus deschis: <a href="/products/omega-3">produsul nostru</a> este din ulei de pește, în capsule gelatinoase moi, deci conține pește și nu se potrivește vegetarienilor, veganilor sau celor cu alergie la pește. Prime Supplements nu are un supliment din ulei de alge. Dacă eviți peștele, citești eticheta unui ulei de alge la fel ca pe a unuia de pește: câte mg de DHA și câte de EPA are doza zilnică.</p>

<h2 id="eticheta">Cum arată definiția pe o etichetă</h2>
<p>Pe o etichetă, definiția de mai sus se reduce la trei rânduri: sursa uleiului, miligramele de EPA și miligramele de DHA.</p>
<p>Pe eticheta <a href="/products/omega-3">Omega-3 din ulei de pește</a> de la Prime Supplements: ulei de pește concentrat, 180 mg EPA și 120 mg DHA pe capsulă, adică 300 mg împreună, plus 3 mg de vitamina E. Suma trece de cei 250 mg din mențiunea despre inimă; cei 120 mg de DHA dintr-o capsulă sunt sub cei 250 mg ceruți de mențiunile pentru DHA, de aceea nu le folosim. Câte capsule iei și când am explicat în <a href="/blogs/news/epa-dha-explicate-cat-omega-3-trebuie-zi">EPA și DHA pe zi: cât omega-3 îți trebuie</a> și în <a href="/blogs/news/omega-3-sportivi-epa-dha-doza">omega-3 pentru sportivi</a>.</p>

${productBox(PACK, 'Omega-3 din ulei de pește, magneziu bisglicinat 300 mg și vitamina C 1000 mg, câte 80 de capsule; fiecare se ia după doza de pe propria etichetă.', 'Vezi pachetul')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este omega-3 și ce face?</h3>
<p>Omega-3 este o familie de acizi grași polinesaturați: ALA din plante, EPA și DHA din pește și alge. Potrivit mențiunii autorizate în UE, EPA și DHA contribuie la funcția normală a inimii, la un consum zilnic de 250 mg de EPA și DHA. DHA are mențiuni separate pentru creier și vedere, la 250 mg de DHA pe zi.</p>
<h3>Omega-3 din ulei de pește sau din alge?</h3>
<p>Ambele aduc DHA, iar într-un studiu pe 32 de adulți au crescut la fel DHA din sânge (${pubmed('18589030', 'Arterburn și colab., 2008')}). Uleiul de alge se potrivește celor care nu mănâncă pește; verifici pe etichetă dacă are și EPA. Omega-3 de la Prime Supplements este din ulei de pește și conține pește.</p>
<h3>Care este diferența dintre ALA, EPA și DHA?</h3>
<p>ALA are lanțul cel mai scurt și vine din plante; EPA și DHA au lanț lung și vin din pește și alge. Corpul transformă doar puțin ALA în EPA și foarte puțin în DHA (${pubmed('16188209', 'Burdge și Calder, 2005')}).</p>
<h3>Ce alimente conțin omega-3?</h3>
<p>Peștele gras (somon, macrou, sardine, hering) conține EPA și DHA. Semințele de in și nucile conțin ALA.</p>

<p>Alte produse din aceeași categorie găsești în colecția <a href="/collections/vitamine-si-minerale">vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Burdge GC, Calder PC. Conversion of alpha-linolenic acid to longer-chain polyunsaturated fatty acids in human adults. Reprod Nutr Dev. 2005;45(5):581-97.', '16188209', '10.1051/rnd:2005047'),
  src('Arterburn LM și colab. Algal-oil capsules and cooked salmon: nutritionally equivalent sources of docosahexaenoic acid. J Am Diet Assoc. 2008;108(7):1204-9.', '18589030', '10.1016/j.jada.2008.04.020'),
  src('Lane K și colab. Bioavailability and potential uses of vegetarian sources of omega-3 fatty acids: a review of the literature. Crit Rev Food Sci Nutr. 2014;54(5):572-9.', '24261532', '10.1080/10408398.2011.596292'),
  src('Visioli F și colab. Dietary intake of fish vs. formulations leads to higher plasma concentrations of n-3 fatty acids. Lipids. 2003;38(4):415-8.', '12848287', '10.1007/s11745-003-1077-x'),
  SRC_REG432,
  'Regulamentul (CE) nr. 1924/2006 privind mențiunile nutriționale și de sănătate înscrise pe produsele alimentare (anexa: „sursă de acizi grași omega-3”). <a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">EUR-Lex</a>',
]);

const RELATED = related([
  { handle: 'epa-dha-explicate-cat-omega-3-trebuie-zi', title: 'EPA și DHA pe zi: cât Omega-3 îți trebuie și câte capsule iei', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-epa-dha-explicate-cat-omega-3-trebuie-zi.jpg?v=1792123760', summary: 'Cei 250 mg din mențiunea UE și cum afli câte capsule îi acoperă.' },
  { handle: 'omega-3-sportivi-epa-dha-doza', title: 'Omega-3 pentru sportivi: EPA, DHA și doza de pe etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-sportivi-epa-dha-doza-din-sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-1.jpg?v=1793885797', summary: 'Ce înseamnă omega-3 pentru cine se antrenează și cum citești doza de pe etichetă.' },
]);

const META = {
  handle: 'omega-3-ce-este-ce-face',
  title: 'Omega-3: ce este, ce face și din ce surse vine (pește, alge)',
  seoTitle: 'Omega-3: ce este, ce face și din ce surse vine',
  seoDesc: 'Omega 3, ce este: ALA, EPA și DHA explicate, sursele (pește gras, ulei de pește, alge) și mențiunile autorizate în UE, cu cantitățile zilnice cerute.',
  summary: 'Omega-3 este o familie de acizi grași polinesaturați: ALA din plante, EPA și DHA din pește gras, ulei de pește și alge. În UE, mențiunea autorizată spune că EPA și DHA contribuie la funcția normală a inimii, la un consum zilnic de 250 mg de EPA și DHA.',
  keyword: 'omega-3',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ce-este:omega-3'],
  imageAlt: '',
  intrebariRadar: [
    'Ce este omega-3 și ce face?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'inflama', 'omega-3 prime'], ['cel mai bun']);
