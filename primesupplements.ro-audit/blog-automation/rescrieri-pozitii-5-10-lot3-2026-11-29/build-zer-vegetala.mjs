// Rescrierea articolului proteina-din-zer-vs-vegetala (29.11.2026), lotul 3, pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 555 afișări, poziția 7,4, 15 clicuri. Căutări: „proteina vegetala pentru masa musculara” (0|30|15,7),
// „ce proteină vegetală pudră are un conținut ridicat de proteine?” (0|13|16,9), „ce proteină vegetală pudră are puțin zahăr
// și puțini carbohidrați?” (0|12|7,1), „cele mai bune proteine din zer” (0|10|43,6).
// Concluzie: titlul începe cu „Proteina vegetală pentru masă musculară”, răspuns direct (da, dacă totalul de proteine e suficient;
// zerul are mai mulți aminoacizi esențiali pe gram), câte un H2 + FAQ pentru fiecare dintre celelalte trei căutări.
// Prime Supplements nu vinde acum pudră vegetală (verificat în /products.json pe 29.11), deci casetele de produs sunt Prime Whey și Pure Isolate.
// Fapte de produs: corpul vechi (Prime Whey) + Admin GraphQL productByIdentifier (descriptionHtml, 29.11; .js a dat 429).
// Prime Whey: 24,4 g proteine din 120,9 kcal (Bourbon Vanilla) ≈ 81% din calorii; Pure Isolate: 23,5 g din 97,3 kcal ≈ 97%
// → ambele îndeplinesc condiția „bogat în proteine” (≥20% din energie), deci mențiunile de masă musculară se pot folosi.
// Studii verificate cu esummary + efetch pe 29.11: 30167963 Gorissen 2018, 28382889 Mathai 2017, 25628520 Babault 2015,
// 33599941 Hevia-Larraín 2021, 29722584 Messina 2018, 33670701 Lim 2021.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const bk = JSON.parse(fs.readFileSync(path.join(dir, '../../backups/blog-pozitii-5-10-lot3-2026-11-29/proteina-din-zer-vs-vegetala.json'), 'utf8'));
const PW = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMEWHEY_TOFFEEchocolate2000g_front.jpg?v=1749666702' };
const PI = { handle: 'pure-isolate-2000g', title: 'Izolat proteic din zer Pure Isolate – 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMEPUREISOLATE_bourbonvanilla_2000g_front.jpg?v=1794828905' };

const META = {
  handle: 'proteina-din-zer-vs-vegetala',
  id: bk.id,
  title: 'Proteina vegetală pentru masă musculară vs proteina din zer',
  seoTitle: 'Proteina vegetală pentru masă musculară vs zer: ce alegi',
  seoDesc: 'Proteina vegetală pentru masă musculară merge, dacă iei destulă. Ce arată studiile față de zer, aminoacizii esențiali și ce pudră are zahăr puțin.',
  summary: 'Proteina vegetală pentru masă musculară funcționează, dacă totalul de proteine din zi este suficient: în studiile pe termen lung, mazărea și soia au dat rezultate apropiate de zer. Zerul are însă mai mulți aminoacizi esențiali pe gram, iar la pudrele vegetale contează să alegi un izolat și să citești eticheta.',
  keyword: 'proteina vegetala',
  imageAlt: bk.image.altText, // alt-ul imaginii principale rămâne cel actual
};

const SHORT = [
  'Proteina vegetală pentru masă musculară merge: mazărea și soia au dat rezultate apropiate de zer, la un aport suficient de proteine.',
  'Zerul are mai mulți aminoacizi esențiali pe gram (43% din proteină), iar multe plante au mai puțină lizină și metionină.',
  'La o pudră vegetală cauți izolat (mazăre, soia), multe grame de proteine la 100 g și puține zaharuri pe etichetă.',
  'Dacă tolerezi lactatele, un izolat din zer ca Pure Isolate are 23,5 g de proteine și 0,26 g de carbohidrați per porție.',
];

const BODY = `<p><strong>Proteina vegetală pentru masă musculară este o alegere bună, dacă iei destulă: la un aport total suficient de proteine, mazărea și soia au dat rezultate apropiate de zer.</strong> Diferența e de calitate pe gram. Zerul are mai mulți aminoacizi esențiali, iar multe plante au mai puțină lizină și metionină. De aceea, la o pudră vegetală alegi un izolat, combini surse și citești eticheta.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#proteina-vegetala-masa-musculara">Proteina vegetală pentru masă musculară: ce arată studiile</a></li>
  <li><a href="#calitatea-proteinei">Calitatea proteinei: DIAAS, aminoacizi esențiali și leucină</a></li>
  <li><a href="#zer-vs-vegetala-tabel">Proteina din zer vs vegetală, în tabel</a></li>
  <li><a href="#pudra-vegetala-eticheta">Pudra vegetală: proteine multe, zahăr puțin</a></li>
  <li><a href="#cele-mai-bune-proteine-din-zer">Cele mai bune proteine din zer: ce verifici</a></li>
  <li><a href="#ce-alegi">Ce alegi, după situația ta</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="proteina-vegetala-masa-musculara">Proteina vegetală pentru masă musculară: ce arată studiile</h2>
<p>Patru lucrări au comparat proteina din plante cu cea animală, la oameni care făceau antrenament de forță.</p>
<ul>
  <li><strong>Mazăre vs zer.</strong> 161 de bărbați de 18–35 de ani s-au antrenat 12 săptămâni și au luat de două ori pe zi câte 25 g de proteină din mazăre, zer sau placebo. Bicepsul s-a îngroșat în toate grupurile. La cei mai slabi la început, mazărea a dat mai mult decât placebo, iar între mazăre și zer nu a ieșit nicio diferență (${pubmed('25628520', 'Babault și colab., 2015')}).</li>
  <li><strong>Vegani vs omnivori.</strong> 19 tineri vegani și 19 omnivori s-au antrenat 12 săptămâni, aduși la 1,6 g de proteine pe kg pe zi: veganii cu izolat de soia, omnivorii cu zer. Masa slabă a picioarelor a crescut cu 1,2 kg în ambele grupuri, fără diferențe la forță (${pubmed('33599941', 'Hevia-Larraín și colab., 2021')}).</li>
  <li><strong>Soia vs proteine animale.</strong> O meta-analiză cu 9 studii și 266 de participanți a găsit câștiguri asemănătoare de forță și de masă slabă cu soia și cu zerul (${pubmed('29722584', 'Messina și colab., 2018')}).</li>
  <li><strong>Plante vs animale, pe ansamblu.</strong> O meta-analiză cu 16 studii nu a găsit diferențe la masa slabă absolută sau la forță. Proteina animală a avut un mic avantaj la procentul de masă slabă, iar la adulții sub 50 de ani a adus în medie cu 0,41 kg mai multă masă slabă (${pubmed('33670701', 'Lim și colab., 2021')}).</li>
</ul>
<p>Pe scurt: cantitatea contează mai mult decât sursa. Proteinele contribuie la creșterea masei musculare și la menținerea ei, indiferent dacă vin din zer sau din plante (${REG}). La sportivii cu care lucrăm, veganii progresează bine când își ating necesarul zilnic; calculul îl găsești în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.</p>

<h2 id="calitatea-proteinei">Calitatea proteinei: DIAAS, aminoacizi esențiali și leucină</h2>
<p><strong>DIAAS</strong> (scorul aminoacizilor esențiali digerabili) măsoară cât din fiecare aminoacid esențial este digerat până la capătul intestinului subțire. Într-o comparație făcută pe porci, digestibilitatea majorității aminoacizilor esențiali a fost mai mare la izolatul și la concentratul din zer decât la concentratul de mazăre și la izolatul de soia. Autorii arată că vechiul scor PDCAAS poate supraestima calitatea proteinelor din mazăre și soia (${pubmed('28382889', 'Mathai și colab., 2017')}).</p>
<p><strong>Aminoacizii esențiali.</strong> O analiză de laborator a comparat pudre proteice din plante cu proteine animale (${pubmed('30167963', 'Gorissen și colab., 2018')}). Aminoacizii esențiali au reprezentat 43% din proteina din zer, dar doar 21–22% la ovăz, lupin și grâu. Leucina a variat între plante de la 5,1% (cânepă) la 13,5% (porumb), iar lizina și metionina au fost mai scăzute. Aceeași lucrare arată că un amestec de mai multe proteine vegetale se poate apropia de profilul proteinelor animale.</p>
<p>De aici sfatul clasic: combini mazăre cu orez sau iei o porție ceva mai mare de pudră vegetală.</p>

<h2 id="zer-vs-vegetala-tabel">Proteina din zer vs vegetală, în tabel</h2>
<p>Cifrele din analiza de laborator de mai sus, ca procent din proteină:</p>
${table(['Proteina', 'Aminoacizi esențiali', 'Observații'], [
  ['Zer', '43%', 'cel mai mare conținut din analiză'],
  ['Lapte', '39%', 'leucină 9,0%'],
  ['Mușchiul uman (referință)', '38%', 'leucină 7,6%'],
  ['Ou', '32%', 'leucină 7,0%'],
  ['Grâu', '22%', 'proteină vegetală'],
  ['Ovăz, lupin', '21%', 'proteine vegetale'],
  ['Plante, în medie', '–', 'metionină 1,0% și lizină 3,6%, față de 2,5% și 7,0% la proteinele animale'],
])}

${productBox(PI, 'Izolat proteic din zer microfiltrat: 23,5 g de proteine per porție de 27 g (87 g la 100 g), doar 0,26 g de carbohidrați și 0,26 g de grăsimi, 74 de porții și 7 arome.', 'Vezi Pure Isolate')}

<h2 id="pudra-vegetala-eticheta">Pudra vegetală: proteine multe, zahăr puțin</h2>
<p>Ce proteină vegetală pudră are multe proteine și puțin zahăr? Răspunsul e pe eticheta fiecărui produs. Verifici:</p>
<ol>
  <li><strong>Forma: izolat, nu făină.</strong> Izolatele de mazăre sau soia sunt concentrate în proteine; făinurile au mai mulți carbohidrați și fibre.</li>
  <li><strong>Proteinele la 100 g.</strong> Compari coloana de 100 g, nu porția.</li>
  <li><strong>Carbohidrații și zaharurile.</strong> Ca reper, Pure Isolate are 0,96 g de carbohidrați și 0,96 g de zaharuri la 100 g. Cu cât cifrele sunt mai mici, cu atât mai bine pentru o dietă cu puțini carbohidrați.</li>
  <li><strong>Amestecul de surse.</strong> Mazăre plus orez completează profilul de aminoacizi.</li>
  <li><strong>Profilul de aminoacizi.</strong> Caută leucina, lizina și metionina pe etichetă.</li>
</ol>
<p>Același mod de citire a etichetei, aplicat la zer, îl găsești pas cu pas în <a href="/blogs/news/citesti-eticheta-unei-proteine-whey-verifici">cum citești eticheta unei proteine whey</a>. Prime Supplements nu are acum o pudră vegetală în gamă.</p>

<h2 id="cele-mai-bune-proteine-din-zer">Cele mai bune proteine din zer: ce verifici</h2>
<p>„Cea mai bună” proteină din zer are multe proteine pe porție, ingrediente clare și o aromă pe care o bei zilnic cu plăcere.</p>
<ul>
  <li><strong>Izolat sau concentrat.</strong> Izolatul are mai multe proteine și mai puțini carbohidrați; concentratul e mai accesibil. Detalii în <a href="/blogs/news/izolat-vs-concentrat-proteic">izolat vs concentrat proteic</a>.</li>
  <li><strong>Procentul de proteine din calorii.</strong> Prime Whey are 24,4 g de proteine din 120,9 kcal (Bourbon Vanilla), adică în jur de 81% din calorii. Pure Isolate are 23,5 g din 97,3 kcal, în jur de 97% (calcul aproximativ: grame × 4 kcal).</li>
  <li><strong>Lista de ingrediente.</strong> La Prime Whey: concentrat proteic din zer, glicină, L-lizină, arome și îndulcitori.</li>
  <li><strong>Prețul pe gram de proteină, nu pe cutie.</strong> Am comparat 50 de produse în <a href="/blogs/news/cat-costa-proteina-din-zer-romania">cât costă proteina din zer în România</a>.</li>
</ul>
<p>Ambele produse sunt bogate în proteine, deci li se aplică mențiunile autorizate în UE: proteinele contribuie la creșterea masei musculare și proteinele contribuie la menținerea masei musculare (${REG}).</p>

${productBox(PW, 'Concentrat proteic din zer cu glicină și L-lizină: în jur de 24 g de proteine per porție de 30 g, 66 de porții și 7 arome.', 'Vezi Prime Whey')}

<h2 id="ce-alegi">Ce alegi, după situația ta</h2>
<ul>
  <li><strong>Ești vegan sau nu tolerezi laptele:</strong> un izolat vegetal sau un amestec mazăre–orez, cu atenție la totalul zilei.</li>
  <li><strong>Vrei cele mai multe proteine pe porție:</strong> un izolat din zer, cum e Pure Isolate.</li>
  <li><strong>Vrei un preț mai mic:</strong> un concentrat din zer, cum e Prime Whey, 1–4 porții pe zi după necesar.</li>
  <li><strong>Ai intoleranță la lactoză:</strong> întrebi medicul și citești <a href="/blogs/news/izolat-proteic-intoleranta-lactoza-trebuie-sa-stii">izolat proteic și intoleranța la lactoză</a>.</li>
</ul>
<p>Momentul shake-ului contează mai puțin decât totalul zilei (<a href="/blogs/news/cand-se-ia-proteina">când se ia proteina</a>).</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Proteina vegetală este bună pentru masă musculară?</h3>
<p>Da, dacă iei destulă. La 1,6 g de proteine pe kg pe zi, veganii cu soia și omnivorii cu zer au câștigat la fel, 1,2 kg de masă slabă la picioare în 12 săptămâni (${pubmed('33599941', 'Hevia-Larraín și colab., 2021')}).</p>
<h3>Ce proteină vegetală pudră are un conținut ridicat de proteine?</h3>
<p>Izolatele, de regulă cele de mazăre și de soia, nu făinurile. Compari gramele de proteine la 100 g de pe etichetă și alegi produsul cu cifra cea mai mare.</p>
<h3>Ce proteină vegetală pudră are puțin zahăr și puțini carbohidrați?</h3>
<p>Tot un izolat fără zahăr adăugat. Verifici rândurile „carbohidrați” și „din care zaharuri” la 100 g și alegi cifrele cele mai mici.</p>
<h3>Care sunt cele mai bune proteine din zer?</h3>
<p>Cele cu multe proteine pe porție și ingrediente clare. Un izolat ca Pure Isolate are 23,5 g de proteine în 27 g; un concentrat ca Prime Whey are în jur de 24 g în 30 g.</p>
<h3>Pot combina proteina din zer cu cea vegetală?</h3>
<p>Da. Un amestec de proteine animale și vegetale se poate apropia de profilul de aminoacizi al proteinelor animale (${pubmed('30167963', 'Gorissen și colab., 2018')}).</p>

<p>Toate pudrele noastre le găsești în colecția <a href="/collections/pudra-proteica">Pudre proteice</a>.</p>`;

const SOURCES = [
  { cite: 'Gorissen SHM, Crombag JJR, Senden JMG și colab. Protein content and amino acid composition of commercially available plant-based protein isolates. Amino Acids. 2018;50(12):1685-1695.', pmid: '30167963', doi: '10.1007/s00726-018-2640-5' },
  { cite: 'Mathai JK, Liu Y, Stein HH. Values for digestible indispensable amino acid scores (DIAAS) for some dairy and plant proteins may better describe protein quality than values calculated using the concept for protein digestibility-corrected amino acid scores (PDCAAS). Br J Nutr. 2017;117(4):490-499.', pmid: '28382889', doi: '10.1017/S0007114517000125' },
  { cite: 'Babault N, Païzis C, Deley G și colab. Pea proteins oral supplementation promotes muscle thickness gains during resistance training: a double-blind, randomized, Placebo-controlled clinical trial vs. Whey protein. J Int Soc Sports Nutr. 2015;12(1):3.', pmid: '25628520', doi: '10.1186/s12970-014-0064-5' },
  { cite: 'Hevia-Larraín V, Gualano B, Longobardi I și colab. High-Protein Plant-Based Diet Versus a Protein-Matched Omnivorous Diet to Support Resistance Training Adaptations: A Comparison Between Habitual Vegans and Omnivores. Sports Med. 2021;51(6):1317-1330.', pmid: '33599941', doi: '10.1007/s40279-021-01434-9' },
  { cite: 'Messina M, Lynch H, Dickinson JM, Reed KE. No Difference Between the Effects of Supplementing With Soy Protein Versus Animal Protein on Gains in Muscle Mass and Strength in Response to Resistance Exercise. Int J Sport Nutr Exerc Metab. 2018;28(6):674-685.', pmid: '29722584', doi: '10.1123/ijsnem.2018-0071' },
  { cite: 'Lim MT, Pan BJ, Toh DWK, Sutanto CN, Kim JE. Animal Protein versus Plant Protein in Supporting Lean Mass and Muscle Strength: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. Nutrients. 2021;13(2):661.', pmid: '33670701', doi: '10.3390/nu13020661' },
  REG_SRC,
];

const RELATED = [
  { handle: 'izolat-vs-concentrat-proteic', title: 'Izolat vs concentrat proteic: merită diferența de preț?', img: A + 'blog-izolat-vs-concentrat-proteic.jpg?v=1794568498', summary: 'Ce câștigi la izolat față de concentrat, pe etichetă și pe gram de proteină.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: A + 'blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Calculul pe kilogram și cât din necesar acoperi din mâncare și din shake.' },
  { handle: 'izolat-proteic-intoleranta-lactoza-trebuie-sa-stii', title: 'Izolat proteic și intoleranța la lactoză: ce trebuie să știi', img: A + 'blog-izolat-proteic-intoleranta-lactoza-trebuie-sa-stii.jpg?v=1792383000', summary: 'Cât contează lactoza din pudră și ce întrebi medicul.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['slab', 'ard', 'energ', 'recuper', 'refacer', 'perform', 'imunit', 'furnizor', 'previn', 'anabolic', 'fabric']);
