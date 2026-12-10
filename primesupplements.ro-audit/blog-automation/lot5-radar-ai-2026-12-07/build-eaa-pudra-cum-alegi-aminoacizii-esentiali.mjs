// Lotul 5 (7.12.2026), Radar AI: „Ce aminoacizi EAA sunt buni și se găsesc în România?”, „Aminoacizi esențiali EAA pudră, ce recomanzi?”,
// „Ce sunt aminoacizii esențiali EAA?”, „Când se iau aminoacizii EAA?”. Articol NOU: ghidul de ALEGERE (eticheta), nu definiția și nu doza.
// Anti-canibalizare: definiția rămâne în aminoacizi-esentiali-ce-sunt, momentul/doza în aminoacizi-esentiali-dozaj, comparația în bcaa-vs-eaa
//   (toate 200 pe 7.12, doar legate). Eticheta intent:cum-alegi:eaa-pudra-eticheta nu există pe alt articol (verificat prin Admin API).
// Fapte de produs: eaa-aminoacizi-esentiali (ACTIVE), Admin API 7.12.2026: tub 500 g, 83 de porții de aproximativ 6 g (2 măsuri),
//   5350 mg EAA pe porție din OPT aminoacizi (histidina NU este în formulă): L-leucină 1070, L-valină 856, L-izoleucină 803, L-lizină HCl 749,
//   L-fenilalanină 700, L-treonină 589, L-metionină 375, L-triptofan 214 mg; 21,4 kcal, 5,4 g proteine (ca aminoacizi liberi), 0,00 g carbohidrați;
//   îndulcitori sucraloză + acesulfam de potasiu; arome Peach Ice Tea, Blueberry, Strawberry & Kiwi, Tropical; 1–3 porții pe zi, între mese,
//   cu 30–45 min înainte de antrenament sau imediat după; nu copiilor, în sarcină sau alăptare; conține fenilalanină;
//   notificări Ministerul Sănătății AC 4332, 4870, 4973, 4974/2024. BCAA din porție = 1070 + 856 + 803 = 2729 mg (și pe pagina produsului).
// Mențiuni: EAA nu au nicio mențiune autorizată (Reg. 432/2012); mențiunea pentru proteine e citată doar despre alimentele cu proteine.
// Studii: verificat azi (esummary + efetch abstract) 37800468 (Ferrando 2023, poziția ISSN despre EAA) și 22451437 (Churchward-Venne 2012);
//   din biblioteca SURSE-PUBMED.md: 28642676 (Jäger 2017), 18535123 (Fujita 2009).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'eaa-aminoacizi-esentiali', title: 'Aminoacizi esențiali EAA – tub de 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_EAA_Blueberry_500g_front_69ace7f5-a663-4032-97c8-c94138efaa5a.jpg?v=1794828862' };

const SHORT = shortBox([
  'EAA pudră înseamnă aminoacizi esențiali (sunt 9 în total) sub formă de pulbere. Pe etichetă verifici cinci lucruri: câți dintre cei 9 aminoacizi esențiali are, gramele de EAA și de leucină pe porție, cantitatea fiecărui aminoacid, îndulcitorii și aromele, porțiile din cutie.',
  'EAA de la Prime Supplements are 5350 mg de aminoacizi esențiali pe porția de 6 g, din care 1070 mg L-leucină, și 83 de porții.',
  'Dacă mănânci destulă proteină completă, EAA adaugă puțin.',
  'În UE, EAA nu au nicio mențiune de sănătate autorizată.',
]);

const BODY = `<p><strong>O pudră EAA bună se alege după cinci lucruri de pe etichetă: câți dintre cei 9 aminoacizi esențiali conține, câte grame de EAA și de leucină are o porție, dacă fiecare aminoacid are cantitatea declarată, ce îndulcitori și arome folosește și câte porții are cutia. Dacă mănânci deja destulă proteină completă, EAA adaugă puțin.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propria pudră EAA. Exemplele folosesc produsul nostru, pentru că îi cunoaștem eticheta cifră cu cifră, inclusiv ce nu are; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-sunt">Ce sunt aminoacizii esențiali EAA, pe scurt</a></li>
  <li><a href="#eticheta">Cele 5 lucruri de verificat pe eticheta unei pudre EAA</a></li>
  <li><a href="#leucina">Câte grame de EAA și de leucină pe porție</a></li>
  <li><a href="#proteina">EAA sau proteină completă</a></li>
  <li><a href="#cui">Cui îi folosesc de fapt EAA</a></li>
  <li><a href="#cand">Când se iau aminoacizii EAA</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-sunt">Ce sunt aminoacizii esențiali EAA, pe scurt</h2>
<p>Aminoacizii esențiali (EAA, din engleză „essential amino acids”) sunt cei nouă aminoacizi pe care corpul nu îi poate produce și pe care îi iei din proteinele din mâncare: histidina, izoleucina, leucina, lizina, metionina, fenilalanina, treonina, triptofanul și valina. Un supliment EAA îi aduce în formă liberă, ca pudră care se dizolvă în apă.</p>
<p>Lista lor și alimentele în care se găsesc sunt în ghidul <a href="/blogs/news/aminoacizi-esentiali-ce-sunt">aminoacizi esențiali: ce sunt</a>. În UE, EAA nu au nicio mențiune de sănătate autorizată (${REG}), deci eticheta unui produs corect nu promite nimic.</p>

<h2 id="eticheta">Cele 5 lucruri de verificat pe eticheta unei pudre EAA</h2>
<p>Pe eticheta unei pudre EAA verifici, în ordine: numărul de aminoacizi esențiali, gramele de EAA și de leucină pe porție, cantitatea declarată pentru fiecare aminoacid, îndulcitorii și aromele și numărul de porții.</p>
${table(['Ce verifici', 'De ce contează', 'La EAA de la Prime Supplements'], [
  ['1. Câți dintre cei 9 aminoacizi esențiali', 'unele formule îi au pe toți 9, altele 8', '8 din 9 (detalii sub tabel)'],
  ['2. Gramele de EAA și de leucină pe porție', 'sunt cifrele cu care compari două produse', '5350 mg EAA la porția de 6 g, din care 1070 mg L-leucină'],
  ['3. Cantitatea fiecărui aminoacid', 'un amestec cu un singur total nu îți arată proporțiile', 'toți cei 8 au miligramele declarate (vezi mai jos)'],
  ['4. Îndulcitori și arome', 'arată dacă pudra are zahăr și ce îndulcitori folosește', 'sucraloză și acesulfam de potasiu; 0,00 g zaharuri; 4 arome'],
  ['5. Porții pe cutie', 'arată cât ține cutia la doza ta zilnică', '83 de porții în tubul de 500 g'],
])}
<p>Proporțiile declarate pe tubul nostru, per porție de 6 g: L-leucină 1070 mg, L-valină 856 mg, L-izoleucină 803 mg, L-lizină HCl 749 mg, L-fenilalanină 700 mg, L-treonină 589 mg, L-metionină 375 mg și L-triptofan 214 mg. Cei trei aminoacizi ramificați (BCAA) însumează 2729 mg, aproximativ jumătate din amestec.</p>
<p><a href="/products/eaa-aminoacizi-esentiali">EAA de la Prime Supplements</a> are opt din cei nouă aminoacizi esențiali: histidina nu este în formulă, iar pe aceasta o iei ușor din alimentația obișnuită (carne, ouă, lactate).</p>

${productBox(P, 'Opt aminoacizi esențiali, 5350 mg pe porția de 6 g, din care 1070 mg L-leucină. 0,00 g zaharuri, 21,4 kcal pe porție. Tub de 500 g, 83 de porții, 4 arome.', 'Vezi EAA pudră')}

<h2 id="leucina">Câte grame de EAA și de leucină pe porție</h2>
<p>Cifrele care contează pe o etichetă EAA sunt gramele de aminoacizi esențiali și gramele de leucină dintr-o porție, nu gramajul pudrei.</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă (ISSN) despre EAA notează că, în repaus, sinteza proteinelor musculare a fost stimulată în studii de doze relativ mici, de 1,5–3,0 g de EAA, și că răspunsul pare să se plafoneze în jur de 15–18 g (${pubmed('37800468', 'Ferrando și colab., 2023')}). Limita: mai mulți autori declară legături cu producători de aminoacizi.</p>
<p>Pentru leucină, poziția ISSN despre proteine vorbește despre 700–3000 mg pe porție, alături de un set echilibrat de aminoacizi esențiali (${pubmed('28642676', 'Jäger și colab., 2017')}). Ca reper: o porție din pudra noastră are 5350 mg de EAA și 1070 mg de L-leucină, iar eticheta permite 1–3 porții pe zi. Sunt cifre de comparat, nu promisiuni de rezultat.</p>

<h2 id="proteina">EAA sau proteină completă</h2>
<p>O proteină completă, din mâncare sau din pudră proteică, aduce toți cei nouă aminoacizi esențiali plus pe cei neesențiali; o pudră EAA aduce doar esențialii, în câteva grame, aproape fără calorii. Dacă poți alege una singură, proteina completă acoperă mai mult.</p>
<p>Un studiu pe 24 de bărbați a comparat, după antrenamentul cu greutăți, 25 g de proteină din zer cu 6,25 g de zer completate cu leucină sau cu ceilalți aminoacizi esențiali. În primele 3 ore, răspunsul a fost asemănător; la 3–5 ore, doar doza întreagă de zer a mai ținut sinteza proteinelor musculare peste nivelul de repaus (${pubmed('22451437', 'Churchward-Venne și colab., 2012')}). Limite: un singur antrenament, doar bărbați, câteva ore.</p>
<p>Pentru alimentele cu proteine există și o mențiune autorizată în UE: „Proteinele contribuie la creșterea masei musculare” (${REG}). Pentru EAA ca atare nu există. Găsești pudrele noastre în colecția <a href="/collections/pudra-proteica">pudră proteică</a>, iar diferența față de cei trei aminoacizi ramificați în <a href="/blogs/news/bcaa-vs-eaa">BCAA vs EAA</a>.</p>

<h2 id="cui">Cui îi folosesc de fapt EAA</h2>
<p>EAA au sens pentru cine nu poate pune o masă cu proteine lângă antrenament și vrea o băutură ușoară, cu puține calorii. Dacă mănânci la fiecare masă carne, pește, ouă sau lactate, ori bei deja un shake proteic, nu ai nevoie și de EAA.</p>
<ul>
  <li><strong>Te antrenezi dimineața devreme, pe stomacul gol</strong>, și o masă nu îți cade bine înainte: o porție are 21,4 kcal și 0,00 g carbohidrați.</li>
  <li><strong>Ai mese cu puțină proteină</strong> în unele zile; vezi și <a href="/blogs/news/eaa-vegetarieni-completezi-aminoacizii">EAA pentru vegetarieni</a>.</li>
  <li><strong>Ești în deficit caloric:</strong> poziția ISSN notează că necesarul de aminoacizi esențiali crește în deficit caloric (${pubmed('37800468', 'Ferrando și colab., 2023')}); baza rămâne tot proteina din mâncare.</li>
</ul>
<p>Cine nu ar trebui să ia: eticheta noastră spune că produsul nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare și că produsul conține fenilalanină. Dacă ai o afecțiune sau urmezi un tratament, întrebi medicul înainte.</p>

<h2 id="cand">Când se iau aminoacizii EAA</h2>
<p>EAA se iau după eticheta produsului; la al nostru, 2 măsuri (aproximativ 6 g) în apă, de 1–3 ori pe zi, între mese, cu 30–45 de minute înainte de antrenament sau imediat după. La 3 porții pe zi, tubul ajunge aproximativ 27 de zile; la o porție pe zi, 83 de zile.</p>
<p>Momentul exact contează mai puțin decât pare. Un studiu pe 22 de tineri a comparat EAA cu carbohidrați, băute cu o oră înainte de antrenament, cu nimic: sinteza proteinelor musculare de după efort a crescut la fel în ambele grupuri (${pubmed('18535123', 'Fujita și colab., 2009')}). Recomandăm momentul pe care îl poți ține zilnic; detalii în <a href="/blogs/news/aminoacizi-esentiali-dozaj">când se iau EAA</a>.</p>

${productBox(P, 'Pudră EAA cu cantitatea fiecărui aminoacid declarată pe tub: 5350 mg pe porție, 1–3 porții pe zi. Arome: Peach Ice Tea, Blueberry, Strawberry & Kiwi, Tropical.', 'Comandă EAA')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce sunt aminoacizii esențiali EAA?</h3>
<p>Sunt cei nouă aminoacizi pe care corpul nu îi produce și pe care îi iei din proteinele din mâncare. Un supliment EAA îi aduce în formă liberă, de obicei ca pudră aromată. În UE nu au mențiuni de sănătate autorizate.</p>
<h3>Ce aminoacizi EAA sunt buni și se găsesc în România?</h3>
<p>Buni sunt cei cu etichetă completă: numărul de aminoacizi esențiali, miligramele fiecăruia, gramele de EAA și de leucină pe porție și numărul de porții. Un exemplu vândut în România este EAA de la Prime Supplements: 8 aminoacizi esențiali, 5350 mg pe porția de 6 g, 83 de porții, produs notificat la Ministerul Sănătății ca supliment alimentar.</p>
<h3>Aminoacizi esențiali EAA pudră, ce recomanzi?</h3>
<p>Recomandăm o pudră cu fiecare aminoacid declarat în miligrame, cu leucina trecută separat și fără zahăr. Dacă nu mănânci destulă proteină, începe cu o proteină completă.</p>
<h3>Când se iau aminoacizii EAA?</h3>
<p>După eticheta produsului. La EAA de la Prime Supplements: între mese, cu 30–45 de minute înainte de antrenament sau imediat după, de 1–3 ori pe zi. Alege momentul pe care îl poți ține zilnic.</p>
<h3>De unde cumpăr EAA în România?</h3>
<p>De pe primesupplements.ro: <a href="/products/eaa-aminoacizi-esentiali">Aminoacizi esențiali EAA</a>, tub de 500 g cu 83 de porții, în mai multe arome. Livrăm prin curier în toată România, de obicei în 24–72 de ore (1–3 zile lucrătoare). Înainte de comandă, verifică pe pagina produsului miligramele fiecărui aminoacid pe porție.</p>

<p>BCAA, L-glutamină și restul gamei sunt în colecția <a href="/collections/aminoacizi">Aminoacizi</a>.</p>`;

const SOURCES = sources([
  src('Ferrando AA și colab. International Society of Sports Nutrition Position Stand: Effects of essential amino acid supplementation on exercise and performance. J Int Soc Sports Nutr. 2023;20(1):2263409.', '37800468', '10.1080/15502783.2023.2263409'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Churchward-Venne TA și colab. Supplementation of a suboptimal protein dose with leucine or essential amino acids: effects on myofibrillar protein synthesis at rest and following resistance exercise in men. J Physiol. 2012;590(11):2751-65.', '22451437', '10.1113/jphysiol.2012.228833'),
  src('Fujita S și colab. Essential amino acid and carbohydrate ingestion before resistance exercise does not enhance postexercise muscle protein synthesis. J Appl Physiol. 2009;106(5):1730-9.', '18535123', '10.1152/japplphysiol.90395.2008'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'aminoacizi-esentiali-dozaj', title: 'Când se iau EAA: înainte, în timpul sau după antrenament', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-aminoacizi-suplimente-eaa-aminoacizi-esentiali-supplements-for-1780734717555.png?v=1780821009', summary: 'Ce scrie pe etichetă despre moment și doză.' },
  { handle: 'bcaa-vs-eaa', title: 'BCAA vs EAA: diferențe, beneficii și ce să alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/HILA_13_16_35_43_2090_cc4beccf-dba4-4ecc-9a76-ec4f00f50075.jpg?v=1791878227', summary: 'Trei aminoacizi ramificați sau toți esențialii: când are sens fiecare.' },
]);

const META = {
  handle: 'eaa-pudra-cum-alegi-aminoacizii-esentiali',
  title: 'EAA pudră: cum alegi aminoacizii esențiali',
  seoTitle: 'EAA pudră: cum alegi aminoacizii esențiali',
  seoDesc: 'EAA pudră: cele 5 lucruri de verificat pe etichetă, câtă leucină are o porție, EAA sau proteină completă, cui îi folosesc și când se iau aminoacizii.',
  summary: 'O pudră EAA se alege după etichetă: câți dintre cei 9 aminoacizi esențiali are, gramele de EAA și de leucină pe porție, cantitatea declarată a fiecărui aminoacid, îndulcitorii și numărul de porții. Dacă mănânci destulă proteină completă, EAA adaugă puțin.',
  keyword: 'eaa pudră',
  tags: ['Aminoacizi', 'hub:aminoacizi', 'intent:cum-alegi:eaa-pudra-eticheta'],
  imageAlt: '',
  intrebariRadar: [
    'Ce aminoacizi EAA sunt buni și se găsesc în România?',
    'Aminoacizi esențiali EAA pudră, ce recomanzi?',
    'Ce sunt aminoacizii esențiali EAA?',
    'Când se iau aminoacizii EAA?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['refacere', 'recuperare', 'febr', 'energie', 'anabolic'], ['refacere', 'recuperare', 'mușchi', 'masă musculară', 'efect']);
