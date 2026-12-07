// Lotul 5 (7.12.2026), articol NOU pentru Radarul AI: ce-mananci-inainte-si-dupa-antrenament.
// Întrebări Radar: „Ce să mănânc înainte de antrenament?”, „Ce să mănânc după antrenament?”, „Cremă de orez sau ovăz înainte de
// antrenament?”, „Batoane proteice sau shake de proteine după sală?”, „Câtă proteină îmi trebuie pe zi dacă merg la sală?”.
// Anti-canibalizare: handle-ul nu există (Admin API + 404 live, 7.12). Articolele înguste rămân separate și sunt doar legate:
//   crema-orez-inainte-antrenament-cand-cat-mananci, carbohidrati-dupa-antrenament-refacerea-glicogenului, cand-se-ia-proteina,
//   cata-proteina-trebuie-zi-calcul-greutate-obiectiv, baton-proteic-dupa-antrenament (toate publicate, 200 live, 7.12).
// Fapte de produs (Admin API, doar citire, 7.12.2026, toate ACTIVE):
//   crema-de-orez-tort-de-ciocolata: aliment; 45 g (1 măsură) cu 150–200 ml apă sau lapte rece, fără fierbere; 22 de porții/kg;
//     per 45 g: 155,8 kcal, 32,6 g glucide (0,3 g zaharuri), 4,2 g proteine, 1,4 g fibre, 0,65 g grăsimi; urme de lapte, ou, soia, grâu, pește.
//   prime-whey-2000g: 30 g (o măsură) cu 150–200 ml apă sau lapte; 1–4 porții/zi; Bourbon Vanilla: 24,4 g proteine, 120,9 kcal,
//     1,3 g carbohidrați, 2,0 g grăsimi per 30 g; celelalte arome 23,7–24,4 g; 66 de porții; alergen lapte.
//   baton-proteic-caramel-sarat: 55 g, 20 g proteine, 209 kcal, 20,96 g carbohidrați (4,80 g zaharuri, 16,16 g polioli), 6,6 g grăsimi;
//     sirop de maltitol (consumul excesiv poate avea efecte laxative); alergeni lapte, soia, grâu, orz.
//     Intervalul 209–258 kcal pentru cele 4 arome: din articolul baton-proteic-dupa-antrenament (verificat 29.11.2026).
// Mențiuni de sănătate: DOAR proteinele (Reg. 432/2012: „Proteinele contribuie la creșterea masei musculare” / „… la menținerea masei
//   musculare”); condiția „sursă de proteine” (≥12% din energie): Prime Whey 24,4 g × 4 = 97,6 kcal din 120,9 (81%); baton 80/209 (38%).
//   Mențiunea pentru carbohidrați (refacerea funcției musculare, Reg. 2015/7) NU e folosită: condițiile (4 g/kg în primele 4 ore după un
//   efort foarte intens sau de lungă durată) nu se aplică unui antrenament obișnuit și nu le-am putut verifica pe textul oficial azi.
// Studii verificate azi, 7.12.2026 (efetch rezumat; esummary pentru 28919842 și 23360586): 28919842 (Kerksick 2017, ISSN nutrient timing;
//   + textul integral PMC5596471 pentru: 1–4 g/kg în orele dinaintea eforturilor ≥70% VO2max de peste 90 min; scăderile de glicogen la
//   forță sunt modeste față de anduranță), 28642676 (Jäger 2017, ISSN protein), 23360586 (Aragon & Schoenfeld 2013; + text integral
//   PMC3577439 pentru: mesele dinainte și de după la cel mult ~3–4 ore distanță, antrenament de 45–90 min; 5–6 ore la mese mari),
//   28070459 (Schoenfeld 2017, PeerJ), 24299050 (Schoenfeld 2013, meta-analiză), 17277604 (Sawka 2007, ACSM hidratare).
// Scos intenționat: cifra „1–4 g/kg cu 1–4 ore înainte” atribuită ACSM (nu apare în rezumatul 26891166; vezi și build-crema-orez-inainte).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-tort-de-ciocolata', title: 'Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/7.jpg?v=1794828956' };
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const SHORT = shortBox([
  'Ce mănânci înainte de antrenament: o masă cu carbohidrați și proteine cu 2–4 ore înainte sau o gustare ușoară în ultima oră.',
  'După antrenament: o masă cu 20–40 g de proteine și carbohidrați, în următoarele ore.',
  'Totalul zilei contează mai mult decât minutul: 1,4–2,0 g de proteine pe kg corp pe zi.',
  'Mâncarea obișnuită e pe primul loc; crema de orez, shake-ul și batonul proteic sunt variante comode.',
]);

const BODY = `<p><strong>Înainte de antrenament mănânci o masă obișnuită cu carbohidrați și 20–40 g de proteine cu 2–4 ore înainte sau o gustare ușoară, cu puține grăsimi și fibre, cu 30–60 de minute înainte. După antrenament mănânci din nou proteine și carbohidrați în următoarele ore. Cel mai mult contează totalul de proteine și de calorii din zi, nu minutul exact.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sportivi. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași mese le faci din mâncare obișnuită.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#inainte">Ce mănânci înainte de antrenament</a></li>
  <li><a href="#mese-pe-ore">Exemple de mese pe ore, înainte și după</a></li>
  <li><a href="#dupa">Ce mănânci după antrenament</a></li>
  <li><a href="#fereastra-anabolica">„Fereastra anabolică”: cât de mult contează</a></li>
  <li><a href="#hidratare">Câtă apă bei la antrenament</a></li>
  <li><a href="#totalul-zilei">Ce contează mai mult: totalul zilei</a></li>
  <li><a href="#variante-comode">Cremă de orez, shake sau baton: când sunt utile</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="inainte">Ce mănânci înainte de antrenament</h2>
<p>Înainte de antrenament mănânci carbohidrați ușor de digerat și o porție de proteine, iar porția scade pe măsură ce te apropii de sală. Cu 2–4 ore înainte încape o masă completă; în ultima oră, doar o gustare mică, fără alimente grase.</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă (ISSN) notează că, de obicei, se recomandă mese bogate în carbohidrați, 1–4 g pe kg corp, în orele dinaintea eforturilor intense de peste 90 de minute. Antrenamentul cu greutăți scade glicogenul din mușchi mai puțin decât anduranța (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
<p>Pentru o oră de sală e mai simplu: dacă ai mâncat normal în ultimele 3–4 ore, nu ai nevoie de o masă specială. La sportivii cu care lucrăm pornim de la 0,5–1 g de carbohidrați pe kg corp în ultimele 1–2 ore (regulă din experiența noastră). Detalii în ghidul despre <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">crema de orez înainte de antrenament</a>.</p>

<h2 id="mese-pe-ore">Exemple de mese pe ore, înainte și după</h2>
<p>Cu cât ai mai puțin timp până la antrenament, cu atât masa e mai mică, mai simplă și mai săracă în grăsimi.</p>
${table(['Moment', 'Din mâncare obișnuită', 'Varianta comodă'], [
  ['Cu 3 ore înainte', 'masă completă: orez, cartofi sau paste, cu pui, pește sau ouă și legume', '2 porții de Prime Creamy Rice (90 g) cu lapte, plus o porție de Prime Whey (30 g)'],
  ['Cu 1 oră înainte', 'o banană cu iaurt sau pâine cu miere și puțină brânză slabă', '1 porție de Prime Creamy Rice (45 g) cu 150–200 ml de apă sau lapte'],
  ['Cu 30 de minute înainte', 'o banană; nimic, dacă ai mâncat în ultimele 2–3 ore', '1 porție de Prime Creamy Rice (45 g) cu 200 ml de apă, mai fluidă'],
  ['După antrenament', 'în 1–2 ore: carne, pește sau ouă, cu orez sau cartofi și legume', 'un shake de Prime Whey (30 g) sau un baton proteic de 55 g'],
])}

${productBox(RICE, 'Cremă de orez instant: 45 g (1 măsură) cu 150–200 ml de apă sau lapte rece, fără fierbere. O porție are 32,6 g de glucide, conform etichetei.', 'Vezi crema de orez')}

<h2 id="dupa">Ce mănânci după antrenament</h2>
<p>După antrenament mănânci o masă cu 20–40 g de proteine și cu carbohidrați, în următoarele ore. ISSN scrie că proteinele de calitate mâncate imediat după efort sau până la 2 ore după stimulează puternic sinteza proteinelor musculare și recomandă 20–40 g pe masă, adică 0,25–0,40 g pe kg corp (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
<p>Carbohidrații de după sunt urgenți într-un singur caz: când ai mai puțin de 4 ore până la următorul efort. Atunci ISSN vorbește despre aproximativ 1,2 g de carbohidrați pe kg corp pe oră (${pubmed('28919842', 'Kerksick și colab., 2017')}). Altfel, mesele obișnuite ajung; vezi articolul despre <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrații după antrenament</a>.</p>

<h2 id="fereastra-anabolica">„Fereastra anabolică”: cât de mult contează</h2>
<p>„Fereastra anabolică” de 30 de minute nu se confirmă în forma ei strictă: intervalul util pentru proteine este de câteva ore, iar ideea pornește de la antrenamente făcute pe nemâncate (${pubmed('23360586', 'Aragon și Schoenfeld, 2013')}).</p>
<ul>
  <li><strong>Înainte sau după, același rezultat.</strong> Un studiu pe 21 de bărbați antrenați a comparat 25 g de proteine băute imediat înainte cu 25 g imediat după antrenament, 10 săptămâni. Rezultatele au fost asemănătoare; limita e grupul mic (${pubmed('28070459', 'Schoenfeld și colab., 2017')}).</li>
  <li><strong>Totalul bate momentul.</strong> O meta-analiză cu 23 de studii și 525 de participanți nu a mai găsit un efect al momentului asupra masei musculare după ajustarea pentru celelalte variabile; totalul de proteine a fost cel mai puternic predictor (${pubmed('24299050', 'Schoenfeld și colab., 2013')}).</li>
  <li><strong>Regula practică.</strong> Masa dinainte și cea de după să nu fie la mai mult de 3–4 ore una de alta, la un antrenament de 45–90 de minute. Dacă ultima masă a fost cu peste 3–4 ore înainte de sală, cel puțin 25 g de proteine cât mai curând după au sens (${pubmed('23360586', 'Aragon și Schoenfeld, 2013')}). Vezi și <a href="/blogs/news/cand-se-ia-proteina">când se ia proteina</a>.</li>
</ul>

<h2 id="hidratare">Câtă apă bei la antrenament</h2>
<p>Scopul este să începi antrenamentul hidratat și să nu pierzi prin transpirație peste 2% din greutatea corpului, spune poziția Colegiului American de Medicină Sportivă (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<p>Practic: bei apă la mese și în orele dinainte, apoi după cât transpiri. Cântarul de dinainte și de după antrenament îți arată cât ai pierdut. Pentru o oră de sală, apa este de obicei suficientă.</p>

<h2 id="totalul-zilei">Ce contează mai mult: totalul zilei</h2>
<p>Cel mai mult contează câte proteine și câte calorii mănânci într-o zi întreagă; momentul meselor vine după. ISSN pune pe primul loc totalul zilnic de proteine, în porții la aproximativ 3 ore (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
<p>Ținta: 1,4–2,0 g de proteine pe kg corp pe zi sunt suficiente pentru majoritatea celor care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}). La 75 kg înseamnă 105–150 g pe zi (calcul aproximativ). Calculul complet e în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>
<p>Din ${REG}: „Proteinele contribuie la creșterea masei musculare” și „Proteinele contribuie la menținerea masei musculare”.</p>

<h2 id="variante-comode">Cremă de orez, shake sau baton: când sunt utile</h2>
<p>Produsele sunt utile când mâncarea obișnuită nu încape în program: dimineața devreme sau între serviciu și sală.</p>
<ul>
  <li><a href="/products/crema-de-orez-tort-de-ciocolata">Prime Creamy Rice, tort de ciocolată</a>: 45 g au 155,8 kcal, 32,6 g glucide și 4,2 g proteine. Poate conține urme de lapte, ou, soia, grâu și pește.</li>
  <li><a href="/products/prime-whey-2000g">Prime Whey</a>, Bourbon Vanilla: 30 g au 120,9 kcal și 24,4 g proteine. Supliment alimentar din zer (lapte), 1–4 porții pe zi.</li>
  <li><a href="/products/baton-proteic-caramel-sarat">Baton proteic caramel sărat</a>: 55 g au 209 kcal și 20 g proteine. Conține sirop de maltitol; consumul excesiv poate avea efecte laxative.</li>
</ul>
<p>Aromele sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine la porția de 30 g (Bourbon Vanilla), conform etichetei. 66 de porții în tub.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce să mănânc înainte de antrenament?</h3>
<p>O masă obișnuită cu carbohidrați și proteine cu 2–4 ore înainte, de exemplu orez cu pui și legume. Dacă ai doar 30–60 de minute, alegi o gustare mică: o banană sau o porție de cremă de orez.</p>
<h3>Ce să mănânc după antrenament?</h3>
<p>O masă cu 20–40 g de proteine și cu carbohidrați, în următoarele ore: carne, pește sau ouă cu orez, cartofi sau paste. Te grăbești doar dacă te-ai antrenat pe nemâncate sau ai al doilea antrenament în aceeași zi.</p>
<h3>Cremă de orez sau ovăz înainte de antrenament?</h3>
<p>Ambele sunt cereale cu mulți carbohidrați; alegi după timp și după cum le tolerezi. Prime Creamy Rice are 1,4 g de fibre și 0,65 g de grăsimi la porția de 45 g (tort de ciocolată), deci se potrivește când ai sub o oră. Ovăzul are de regulă mai multe fibre și merge mai bine cu 2–3 ore înainte.</p>
<h3>Batoane proteice sau shake de proteine după sală?</h3>
<p>Ambele aduc 20–24 g de proteine pe porție, deci alegi după situație. Shake-ul de Prime Whey are 24,4 g de proteine la 30 g (Bourbon Vanilla). Batoanele proteice Prime Supplements au 20 g de proteine și 209–258 kcal la 55 g, după aromă. Comparația e în articolul despre <a href="/blogs/news/baton-proteic-dupa-antrenament">batonul proteic după antrenament</a>.</p>
<h3>Câtă proteină îmi trebuie pe zi dacă merg la sală?</h3>
<p>Între 1,4 și 2,0 g de proteine pe kg corp pe zi, după poziția ISSN (${pubmed('28642676', 'Jäger și colab., 2017')}). La 75 kg înseamnă 105–150 g pe zi (calcul aproximativ).</p>`;

const SOURCES = sources([
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Aragon AA, Schoenfeld BJ. Nutrient timing revisited: is there a post-exercise anabolic window? J Int Soc Sports Nutr. 2013;10(1):5.', '23360586', '10.1186/1550-2783-10-5'),
  src('Schoenfeld BJ și colab. Pre- versus post-exercise protein intake has similar effects on muscular adaptations. PeerJ. 2017;5:e2825.', '28070459', '10.7717/peerj.2825'),
  src('Schoenfeld BJ, Aragon AA, Krieger JW. The effect of protein timing on muscle strength and hypertrophy: a meta-analysis. J Int Soc Sports Nutr. 2013;10(1):53.', '24299050', '10.1186/1550-2783-10-53'),
  src('American College of Sports Medicine; Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'crema-orez-inainte-antrenament-cand-cat-mananci', title: 'Crema de orez înainte de antrenament: când și cât mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-crema-orez-inainte-antrenament-cand-cat-mananci.jpg?v=1792059886', summary: 'Cu cât timp înainte și câte porții.' },
  { handle: 'cand-se-ia-proteina', title: 'Când se ia proteina: înainte sau după antrenament? Ce contează', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-whey-isolate-proteina-prime-whey-go-protein-timing-1775824267307.png?v=1792129206', summary: 'Înainte sau după sală: ce contează.' },
]);

const META = {
  handle: 'ce-mananci-inainte-si-dupa-antrenament',
  title: 'Ce mănânci înainte și după antrenament: ghid practic',
  seoTitle: 'Ce mănânci înainte și după antrenament: mese pe ore',
  seoDesc: 'Ce mănânci înainte și după antrenament: exemple de mese cu 3 ore, 1 oră și 30 de minute înainte, ce mănânci după, câtă apă bei și ce arată studiile.',
  summary: 'Înainte de antrenament mănânci o masă cu carbohidrați și proteine cu 2–4 ore înainte sau o gustare ușoară cu 30–60 de minute înainte; după antrenament, o masă cu 20–40 g de proteine și carbohidrați în următoarele ore. Totalul de proteine și calorii din zi contează mai mult decât minutul exact.',
  keyword: 'ce mănânci înainte și după antrenament',
  tags: ['Cremă de orez', 'hub:crema-de-orez', 'intent:dozaj-si-cand-se-ia:mese-inainte-dupa-antrenament'],
  imageAlt: '',
  intrebariRadar: [
    'Ce să mănânc înainte de antrenament?',
    'Ce să mănânc după antrenament?',
    'Cremă de orez sau ovăz înainte de antrenament?',
    'Batoane proteice sau shake de proteine după sală?',
    'Câtă proteină îmi trebuie pe zi dacă merg la sală?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['energie', 'refacere rapid', 'sursă de', 'fără gluten', 'cel mai bun', 'rezultate maxime', 'somn'], ['energie', 'refacere', 'mușchi']);
