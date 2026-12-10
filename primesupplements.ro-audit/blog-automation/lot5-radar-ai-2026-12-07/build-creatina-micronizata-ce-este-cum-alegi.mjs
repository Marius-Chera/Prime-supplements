// Lotul 5 (7.12.2026), Radar AI: articol NOU „Creatină micronizată: ce este și cum o alegi”.
// Unghi: ce înseamnă micronizarea, ce schimbă (dizolvarea, nu efectul), ce verifici pe etichetă, doza din mențiunea UE,
//   diferența față de Creapure®, prețul pe porție (fără lei). Nu repetă: cum-alegi-creatina, creapure-vs-creatina-monohidrata-obisnuita,
//   cum-se-ia-creatina, ce-este-creatina, creatina-fara-aroma-amesteci-fara-cocoloase – doar legate.
// Fapte de produs, Admin API 7.12.2026 (descriptionHtml + custom.beneficii_cheie / ingrediente / detalii_produs):
//   creatina-monohidrat-micronized-300g-fara-aroma (ACTIVE): creatină monohidrată (100%), un singur ingredient; „Micronized”,
//   „Unflavoured” pe fața tubului; 300 g, 60 de porții de 5 g (½ măsură = 5 g), 5000 mg / porție; 5 g în 300–500 ml de apă;
//   etichetă: încărcare 1½–3 măsuri/zi (5–15 zile), formula greutate (kg)/3, menținere ½–1½ măsuri/zi (6–8 săptămâni);
//   poate conține urme de lapte, ou, soia, gluten; nu se recomandă copiilor, în sarcină sau alăptare.
//   creatina-creapure (ACTIVE): creatină monohidrată micronizată (Creapure®), singurul ingredient; „made of Creapure®”;
//   porție 5 g, doza zilnică 3–5 g; tub de 300 g (60 porții) sau 500 g (100 porții). La 7.12 varianta de 500 g apare
//   indisponibilă (availableForSale false) – stocul nu se pomenește în articol.
//   Pe niciuna dintre pagini nu apare un număr „mesh” → nu dăm cifre mesh / microni.
// Mențiune (Reg. 432/2012), formularea de pe paginile produselor: „Creatina crește performanța fizică în eforturi succesive din timpul
//   exercițiilor fizice de scurtă durată și de mare intensitate.” Condiție: 3 g/zi; adulți care fac exerciții de mare intensitate.
// PMID verificate azi (esummary + efetch abstract): 41599726 (Albagachiev 2026, nou), 21424716 (Jäger 2011, nou), 35268011 (Kreider 2022, nou).
//   Din bibliotecă, reverificate cu esummary: 8828669 (Hultman 1996), 33557850 (Antonio 2021), 17430086 (Brosnan 2007).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'creatina-monohidrat-micronized-300g-fara-aroma', title: 'Creatină monohidrată micronizată fără aromă, 300 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINE300g1.jpg?v=1794828954' };
const C = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  'Creatina micronizată este creatină monohidrată măcinată în particule mai fine. Molecula, doza și mențiunea UE sunt aceleași.',
  'Micronizarea schimbă felul în care pulberea se amestecă în lichid, nu câtă creatină primești pe porție.',
  'Pe etichetă cauți: creatină monohidrată ca singur ingredient, gramele de creatină pe porție și numărul de porții.',
  'Doza din mențiunea autorizată în UE este de 3 g de creatină pe zi. „Preț bun” înseamnă preț mic pe porție, nu pe tub.',
]);

const BODY = `<p><strong>Creatina micronizată este creatină monohidrată măcinată în particule mai fine. Substanța și doza rămân aceleași; se schimbă cât de ușor se amestecă pulberea în lichid. O alegi după etichetă: creatină monohidrată ca singur ingredient, gramele de creatină pe porție, numărul de porții și doza zilnică recomandată.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv două creatine monohidrate micronizate. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice creatină.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este creatina micronizată</a></li>
  <li><a href="#ce-schimba">Creatină micronizată sau nemicronizată: ce se schimbă</a></li>
  <li><a href="#eticheta">Cum alegi o creatină micronizată: ce verifici pe etichetă</a></li>
  <li><a href="#doza">Câtă creatină pe zi: doza din mențiunea UE</a></li>
  <li><a href="#creapure">Creatină micronizată și Creapure®: care e diferența</a></li>
  <li><a href="#pret">Creatină micronizată la preț bun: cum calculezi</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este creatina micronizată</h2>
<p>Creatina micronizată este creatină monohidrată trecută printr-un proces fizic de măcinare, din care rezultă o pulbere cu particule mai mici. „Micronizată” descrie forma pulberii, nu un alt tip de creatină.</p>
<p>Creatina este un compus pe care corpul îl produce din aminoacizii glicină, arginină și metionină și pe care îl ia din carne și pește; în mușchi funcționează, împreună cu fosfocreatina, ca rezervă pentru refacerea ATP-ului (${pubmed('17430086', 'Brosnan și Brosnan, 2007')}). Pe larg, în ghidul <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>
<p>Unii producători trec pe etichetă și un număr „mesh”. Termenul vine de la sita prin care trece pulberea: cu cât numărul e mai mare, cu atât ochiurile sitei sunt mai mici și pulberea mai fină. Pe tuburile noastre nu apare un număr mesh, doar cuvântul „Micronized”.</p>

<h2 id="ce-schimba">Creatină micronizată sau nemicronizată: ce se schimbă</h2>
<p>Între creatina micronizată și cea nemicronizată se schimbă cât de repede și cât de uniform se amestecă pulberea în lichid; cantitatea de creatină din porție și doza rămân aceleași.</p>
<p>Creatina monohidrată are o solubilitate moderată, de 13 g la litru la 25 °C. O recenzie din 2026 enumeră micronizarea printre metodele fizice prin care se poate mări viteza de dizolvare (${pubmed('41599726', 'Albagachiev și colab., 2026')}). Calcul aproximativ: în 300 ml de apă la temperatura camerei se dizolvă complet în jur de 4 g, în 500 ml în jur de 6,5 g. La 5 g în 300 ml poate rămâne puțină pulbere în suspensie; agiți și bei.</p>
<p>Despre efect: o analiză a formelor de creatină arată că monohidratul nu se degradează în digestia normală și că aproape 99 % din creatina înghițită este fie preluată de mușchi, fie eliminată prin urină (${pubmed('21424716', 'Jäger și colab., 2011')}). O recenzie din 2022 conchide că monohidratul rămâne singura formă cu dovezi solide de biodisponibilitate, eficacitate și siguranță (${pubmed('35268011', 'Kreider și colab., 2022')}). Limita: aceste lucrări compară forme chimice de creatină, nu granulații; nu am găsit în ele nicio dovadă că granulația ar schimba efectul.</p>
${table(['', 'Micronizată', 'Nemicronizată'], [
  ['Substanța', 'creatină monohidrată', 'creatină monohidrată'],
  ['Particule', 'mai fine', 'mai mari'],
  ['În pahar', 'se amestecă mai repede și mai uniform', 'se amestecă mai greu; cere mai multă agitare'],
  ['Creatină pe porție', 'cea de pe etichetă', 'cea de pe etichetă'],
  ['Mențiunea UE și doza', '3 g pe zi', '3 g pe zi'],
])}
<p>Cum amesteci pulberea fără să se adune la fund am arătat în <a href="/blogs/news/creatina-fara-aroma-amesteci-fara-cocoloase">creatina fără aromă: cum o amesteci fără cocoloașe</a>.</p>

${productBox(P, 'Creatină monohidrată (100%), pulbere micronizată, un singur ingredient. 5000 mg de creatină monohidrată pe porția de 5 g, 60 de porții, măsură inclusă.', 'Vezi creatina micronizată')}

<h2 id="eticheta">Cum alegi o creatină micronizată: ce verifici pe etichetă</h2>
<p>O creatină micronizată se alege după patru lucruri de pe etichetă: ingredientul, gramele de creatină pe porție, numărul de porții și doza recomandată.</p>
<ul>
  <li><strong>Ingredientul:</strong> „creatină monohidrată”, ideal singurul din listă. Cu arome sau îndulcitori, porția are mai puțină creatină decât cântărește.</li>
  <li><strong>Creatina pe porție:</strong> în grame sau miligrame, nu „amestec” fără cantități.</li>
  <li><strong>Porțiile:</strong> gramajul tubului împărțit la porție.</li>
  <li><strong>Doza și atenționările:</strong> doza zilnică, cui nu i se recomandă, alergenii.</li>
</ul>
${table(['Ce scrie pe etichetă', 'Creatină monohidrată micronizată, 300 g', 'Creatină Creapure® monohidrată'], [
  ['Ingredient', 'creatină monohidrată (100%)', 'creatină monohidrată micronizată (Creapure®)'],
  ['Creatină pe porție', '5000 mg la 5 g (½ măsură)', 'porție de 5 g de pulbere'],
  ['Porții', '60', '60 (tubul de 300 g) sau 100 (tubul de 500 g)'],
  ['Doza de pe etichetă', 'încărcare și menținere, după greutate', '3–5 g de creatină pe zi'],
  ['Arome, îndulcitori', 'nu', 'nu'],
])}
<p>La <a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">creatina monohidrată micronizată de 300 g</a>, eticheta mai spune că produsul poate conține urme de lapte, ou, soia și gluten. Lista completă de criterii este în <a href="/blogs/news/cum-alegi-creatina">cum alegi creatina</a>.</p>

<h2 id="doza">Câtă creatină pe zi: doza din mențiunea UE</h2>
<p>Doza din mențiunea de sănătate autorizată în UE este de 3 g de creatină pe zi. Textul oficial: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”; efectul benefic se obține la un consum zilnic de 3 g, iar mențiunea se adresează adulților care fac exerciții fizice de mare intensitate (${REG}).</p>
<p>Etichetele noastre: Creatina Creapure® recomandă 3–5 g pe zi. Tubul de 300 g descrie o fază de încărcare (greutatea corporală în kilograme împărțită la 3, în grame pe zi, în primele 5–15 zile) și o perioadă de menținere de ½–1½ măsuri pe zi.</p>
<p>Încărcarea nu este obligatorie. Într-un studiu pe 31 de bărbați, 20 g pe zi timp de 6 zile au crescut creatina din mușchi cu aproximativ 20 %, iar 3 g pe zi au dus la același nivel în circa 28 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}). O recenzie din 2021 dă ca doze uzuale 3–5 g pe zi (${pubmed('33557850', 'Antonio și colab., 2021')}). Nu depăși doza de pe etichetă; calculul pe greutate este în <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>.</p>

<h2 id="creapure">Creatină micronizată și Creapure®: care e diferența</h2>
<p>Creapure® este o marcă înregistrată de creatină monohidrată, produsă în Germania; „micronizată” este o proprietate a pulberii. Cele două nu se exclud: <a href="/products/creatina-creapure">Creatina Creapure®</a> a noastră este tot micronizată.</p>
<p>Un tub declară marca ingredientului („made of Creapure®”), celălalt doar „creatină monohidrată (100%)”. Molecula, porția de 5 g și mențiunea UE sunt aceleași. Nu există o mențiune autorizată care să spună că o marcă acționează mai bine decât alta. Comparația pe larg: <a href="/blogs/news/creapure-vs-creatina-monohidrata-obisnuita">Creapure® vs creatină monohidrată obișnuită</a>.</p>

<h2 id="pret">Creatină micronizată la preț bun: cum calculezi</h2>
<p>O creatină micronizată are preț bun când costă puțin pe porția de creatină, nu pe tub. Faci două împărțiri:</p>
<ul>
  <li><strong>Prețul pe porție</strong> = prețul tubului ÷ numărul de porții. Compari doar porții cu aceeași cantitate de creatină.</li>
  <li><strong>Prețul la 100 g de creatină</strong> = prețul tubului ÷ gramaj × 100. Are sens doar la produse cu un singur ingredient.</li>
</ul>
<p>Exemplu de durată: un tub de 300 g are 60 de porții de 5 g. La 5 g pe zi ține 60 de zile; la 3 g pe zi, 100 de zile.</p>

${productBox(C, 'Creatină monohidrată micronizată (Creapure®), singurul ingredient. Porție de 5 g, doza zilnică recomandată 3–5 g; tub de 300 g (60 de porții) sau 500 g (100 de porții).', 'Vezi Creatina Creapure®')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Cum găsești creatină micronizată la preț bun?</h3>
<p>Împarte prețul tubului la numărul de porții și compară doar produse cu aceeași cantitate de creatină pe porție și cu un singur ingredient. Un tub cu preț mai mic, dar cu porții mai puține, poate ieși mai scump pe gramul de creatină.</p>
<h3>Creatină micronizată sau nemicronizată?</h3>
<p>Micronizată, dacă vrei să se amestece mai ușor în apă sau în shake. Substanța este aceeași creatină monohidrată, cu aceeași doză și aceeași mențiune UE.</p>
<h3>Ce creatină îmi recomanzi să cumpăr în România?</h3>
<p>O creatină monohidrată cu un singur ingredient și cu gramele de creatină scrise clar pe porție. Din gama noastră: creatina monohidrată micronizată fără aromă, 300 g, sau Creatina Creapure®, dacă vrei marca ingredientului declarată pe tub.</p>
<h3>Ce este creatina monohidrat?</h3>
<p>Este forma de creatină cea mai studiată și cea mai folosită în suplimente (${pubmed('21424716', 'Jäger și colab., 2011')}). Corpul produce creatină și singur și o ia din carne și pește.</p>
<h3>Câtă creatină să iau pe zi?</h3>
<p>3 g pe zi este doza din mențiunea autorizată în UE; etichetele obișnuite recomandă 3–5 g pe zi. Urmezi eticheta și nu depășești doza recomandată. Dacă ai o afecțiune sau iei tratament, întrebi medicul înainte.</p>

<p>Toate formatele, inclusiv plicurile, sunt în colecția <a href="/collections/creatina">Creatină</a>.</p>`;

const SOURCES = sources([
  src('Albagachiev SA și colab. State of the Art and Development Trends in Obtaining Fast-Dissolving Forms of Creatine Monohydrate. Pharmaceuticals (Basel). 2026;19(1):128.', '41599726', '10.3390/ph19010128'),
  src('Jäger R și colab. Analysis of the efficacy, safety, and regulatory status of novel forms of creatine. Amino Acids. 2011;40(5):1369-83.', '21424716', '10.1007/s00726-011-0874-6'),
  src('Kreider RB, Jäger R, Purpura M. Bioavailability, Efficacy, Safety, and Regulatory Status of Creatine and Related Compounds: A Critical Review. Nutrients. 2022;14(5):1035.', '35268011', '10.3390/nu14051035'),
  src('Hultman E și colab. Muscle creatine loading in men. J Appl Physiol. 1996;81(1):232-7.', '8828669', '10.1152/jappl.1996.81.1.232'),
  src('Antonio J și colab. Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show? J Int Soc Sports Nutr. 2021;18(1):13.', '33557850', '10.1186/s12970-021-00412-w'),
  src('Brosnan JT, Brosnan ME. Creatine: endogenous metabolite, dietary, and therapeutic supplement. Annu Rev Nutr. 2007;27:241-61.', '17430086', '10.1146/annurev.nutr.27.061406.093621'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'creapure-vs-creatina-monohidrata-obisnuita', title: 'Creapure® vs creatină monohidrată obișnuită: ce diferă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-creapure-vs-creatina-monohidrata-obisnuita.jpg?v=1792123883', summary: 'Aceeași moleculă, etichete diferite: ingredientul declarat, doza, porțiile și alergenii.' },
  { handle: 'cum-se-ia-creatina', title: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', summary: 'De obicei 3–5 g pe zi; faza de încărcare este opțională și se calculează după greutate.' },
]);

const META = {
  handle: 'creatina-micronizata-ce-este-cum-alegi',
  title: 'Creatină micronizată: ce este și cum o alegi după etichetă',
  seoTitle: 'Creatină micronizată: ce este și cum o alegi',
  seoDesc: 'Creatină micronizată: ce înseamnă micronizarea, ce schimbă față de cea nemicronizată, ce verifici pe etichetă, doza de 3 g pe zi și prețul pe porție.',
  summary: 'Creatina micronizată este creatină monohidrată măcinată în particule mai fine: se amestecă mai ușor în lichid, dar substanța, doza și mențiunea UE (3 g pe zi) rămân aceleași. O alegi după etichetă: creatină monohidrată ca singur ingredient, gramele de creatină pe porție și numărul de porții.',
  keyword: 'creatină micronizată',
  tags: ['Creatină', 'hub:creatina', 'intent:cum-alegi:creatina-micronizata'],
  imageAlt: '',
  intrebariRadar: [
    'Creatină micronizată la preț bun',
    'Creatină micronizată sau nemicronizată?',
    'Ce creatină îmi recomanzi să cumpăr în România?',
    'Ce este creatina monohidrat?',
    'Câtă creatină să iau pe zi?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'nr. 1', 'gama prime ', 'puritate', 'cologne', 'testat', 'alzchem', 'absorb'], ['cel mai bun', 'ieftin']);
