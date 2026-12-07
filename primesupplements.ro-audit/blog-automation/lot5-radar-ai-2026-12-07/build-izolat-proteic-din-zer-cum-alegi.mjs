// Lotul 5 (7.12.2026), Radar AI: articol NOU „Izolat proteic din zer: cum alegi unul bun”.
// Unghi: ghidul de alegere a unui izolat (criterii de etichetă). Nu repetă: definiția (izolat-proteic-beneficii),
//   comparația cifră cu cifră (izolat-vs-concentrat-proteic), lactoza (izolat-proteic-intoleranta-lactoza-trebuie-sa-stii),
//   prețurile (cat-costa-proteina-din-zer-romania) – toate doar legate.
// Fapte de produs, Admin API 7.12.2026 (descriptionHtml + custom.beneficii_cheie / ingrediente / detalii_produs):
//   pure-isolate-2000g (ACTIVE), singura mărime: 2 kg, 74 de porții de 27 g; 23,5 g proteine / 27 g, 87,0 g / 100 g;
//   carbohidrați 0,96 g / 100 g (din care zaharuri 0,96 g), grăsimi 0,96 g / 100 g, 360,4 kcal / 100 g, 97,3 kcal / porție;
//   Digezyme® 40,5 mg / porție; ingrediente: izolat proteic microfiltrat din zer, cacao (ciocolată), arome, Digezyme®,
//   îndulcitori (sucraloză, acesulfam de potasiu), colorant carmin (căpșuni); alergeni: lapte (zer); 7 arome.
//   Pagina are UN SINGUR tabel nutrițional (nu pe arome). Eticheta nu declară lactoza.
//   prime-whey-2000g (ACTIVE): 30 g → 24,4 g proteine (Bourbon Vanilla), 66 de porții; 81,5 g proteine, 6,6 g grăsimi și
//   4,4 g carbohidrați la 100 g sunt cifrele publicate în articolul izolat-vs-concentrat-proteic.
// Magazin: /pages/pentru-asistenti-ai (Cargus, 1–3 zile lucrătoare, gratuit peste 300 RON, retur 14 zile, PrimeStore Sibiu).
// Mențiune: „Proteinele contribuie la creșterea masei musculare” (Reg. 432/2012).
// PMID verificate azi (esummary + efetch abstract): 31480653 (Castro 2019, nou). Din bibliotecă, reverificate cu esummary:
//   28642676 (Jäger 2017), 28698222 (Morton 2018), 20404262 (Shaukat 2010).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'pure-isolate-2000g', title: 'Izolat proteic din zer Pure Isolate – 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMEPUREISOLATE_bourbonvanilla_2000g_front.jpg?v=1794828905' };

const SHORT = shortBox([
  'Un izolat proteic din zer se alege după etichetă: proteinele la 100 g, primul ingredient, grăsimile și zaharurile la 100 g, porția și numărul de porții.',
  'Pe primul loc în lista de ingrediente trebuie să scrie izolat proteic din zer, nu un amestec în care izolatul apare al doilea sau al treilea.',
  'Exemplu de citire: Pure Isolate are 87,0 g de proteine, 0,96 g de grăsimi și 0,96 g de zaharuri la 100 g; cutia de 2 kg are 74 de porții de 27 g.',
  'Izolatul merită față de concentrat când vrei mai multe proteine și mai puține grăsimi și zaharuri pe porție. Totalul de proteine din zi contează mai mult decât forma.',
]);

const BODY = `<p><strong>Un izolat proteic din zer bun se alege după etichetă: proteinele la 100 g, izolatul pe primul loc în lista de ingrediente, grăsimile și zaharurile la 100 g, porția în grame și numărul de porții din ambalaj. Izolatul merită față de concentrat când vrei mai multe proteine și mai puține grăsimi și zaharuri pe porție.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv un izolat proteic din zer. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice izolat.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este izolatul proteic din zer</a></li>
  <li><a href="#criterii">Cum alegi un izolat proteic din zer: 5 verificări pe etichetă</a></li>
  <li><a href="#lactoza">Lactoză, grăsimi și zaharuri: ce poți afla din tabel</a></li>
  <li><a href="#izolat-sau-concentrat">Proteină whey concentrat sau izolat: când merită izolatul</a></li>
  <li><a href="#ambalaj">Izolat proteic din zer la 2 kg: porții și cât ține</a></li>
  <li><a href="#cum-folosesti">Cum folosești Pure Isolate</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este izolatul proteic din zer</h2>
<p>Izolatul proteic din zer este proteina din zerul laptelui, filtrată suplimentar, astfel încât în pudră rămân mai multe proteine și mai puține grăsimi și zaharuri decât la concentrat.</p>
<p>Rămâne un produs din lapte: alergenul declarat este laptele. Definiția pe larg și ce scrie pe eticheta noastră sunt în ghidul <a href="/blogs/news/izolat-proteic-beneficii">izolat proteic din zer: ce este și ce scrie pe etichetă</a>. Aici ne ocupăm de alegere.</p>

<h2 id="criterii">Cum alegi un izolat proteic din zer: 5 verificări pe etichetă</h2>
<p>Alegi un izolat proteic din zer citind cinci lucruri de pe etichetă, în ordinea de mai jos. Toate sunt în tabelul nutrițional și în lista de ingrediente, nu pe fața cutiei.</p>
${table(['Ce verifici', 'Ce cauți', 'Exemplu: Pure Isolate'], [
  ['1. Proteine la 100 g', 'cifra din coloana „la 100 g”, nu doar cea pe porție; așa compari corect două pudre cu porții diferite', '87,0 g'],
  ['2. Primul ingredient', 'izolat proteic din zer pe primul loc; ingredientele se scriu în ordinea descrescătoare a cantității', 'izolat proteic microfiltrat din zer'],
  ['3. Grăsimi și zaharuri la 100 g', 'cu cât filtrarea e mai avansată, cu atât cifrele sunt mai mici', '0,96 g grăsimi, 0,96 g zaharuri'],
  ['4. Porția în grame', 'câte grame are porția și câte proteine aduce', '27 g → 23,5 g proteine, 97,3 kcal'],
  ['5. Numărul de porții', 'gramajul împărțit la porție; așa afli cât ține ambalajul', '74 de porții în 2 kg'],
])}
<p>Două capcane apar des: „isolate” pe față, dar concentrat pe primul loc în listă, și o porție mare, care umflă cifra „pe porție”. De aceea te uiți întâi la 100 g.</p>
<p>La <a href="/products/pure-isolate-2000g">Pure Isolate</a>, după izolat urmează arome, complexul enzimatic Digezyme® (40,5 mg pe porție), îndulcitori (sucraloză, acesulfam de potasiu), cacao la aroma de ciocolată și colorant carmin la aroma de căpșuni.</p>

${productBox(P, 'Izolat proteic microfiltrat din zer: 87,0 g de proteine la 100 g, 23,5 g pe porția de 27 g, 0,96 g de grăsimi și 0,96 g de zaharuri la 100 g. Cutie de 2 kg, 74 de porții, 7 arome.', 'Vezi Pure Isolate')}

<h2 id="lactoza">Lactoză, grăsimi și zaharuri: ce poți afla din tabel</h2>
<p>Lactoza este zahărul din lapte, deci intră în rândul „din care zaharuri” al tabelului nutrițional; cantitatea de lactoză nu poate fi mai mare decât cifra de la zaharuri.</p>
<p>Eticheta Pure Isolate nu declară lactoza. Declară 0,96 g de zaharuri la 100 g, adică 0,26 g pe porția de 27 g. Asta nu înseamnă „fără lactoză”: eticheta nu o spune.</p>
<p>Ca reper: o recenzie sistematică a concluzionat că majoritatea adulților cu intoleranță la lactoză tolerează 12–15 g de lactoză odată, cât într-o cană de lapte (${pubmed('20404262', 'Shaukat și colab., 2010')}). Toleranța diferă de la om la om, iar alergia la proteinele din lapte este altceva. Detaliile sunt în articolul despre <a href="/blogs/news/izolat-proteic-intoleranta-lactoza-trebuie-sa-stii">izolatul proteic și intoleranța la lactoză</a>.</p>

<h2 id="izolat-sau-concentrat">Proteină whey concentrat sau izolat: când merită izolatul</h2>
<p>Izolatul merită când vrei cât mai multe proteine cu cât mai puține grăsimi și zaharuri pe porție; concentratul rămâne o alegere bună dacă tolerezi lactatele și te uiți la buget. Ambele sunt proteine din zer și au aceeași mențiune autorizată în UE: „Proteinele contribuie la creșterea masei musculare” (${REG}).</p>
${table(['La 100 g de pudră', 'Pure Isolate (izolat)', 'Prime Whey 2 kg (concentrat, Bourbon Vanilla)'], [
  ['Proteine', '87,0 g', '81,5 g'],
  ['Grăsimi', '0,96 g', '6,6 g'],
  ['Carbohidrați', '0,96 g', '4,4 g'],
  ['Porția de pe etichetă', '27 g → 23,5 g proteine', '30 g → 24,4 g proteine'],
])}
<p>Forma nu ține locul cantității. O meta-analiză pe 8 studii randomizate și 246 de sportivi a comparat concentratul, izolatul și hidrolizatul din zer cu un placebo cu aceleași calorii și nu a găsit un efect semnificativ asupra masei fără grăsime la niciuna dintre forme; autorii notează că analiza are limite importante (${pubmed('31480653', 'Castro și colab., 2019')}).</p>
<p>O altă meta-analiză, pe 49 de studii și 1.863 de participanți, a găsit că suplimentele proteice adaugă câștiguri mici la antrenamentul de forță, iar peste aproximativ 1,6 g de proteine pe kilogram pe zi câștigul nu a mai crescut (${pubmed('28698222', 'Morton și colab., 2018')}). Întâi atingi totalul zilnic, apoi alegi forma. Comparația completă este în <a href="/blogs/news/izolat-vs-concentrat-proteic">izolat vs concentrat proteic</a>.</p>

<h2 id="ambalaj">Izolat proteic din zer la 2 kg: porții și cât ține</h2>
<p>Un izolat de 2 kg se judecă după numărul de porții și după proteinele totale din cutie, nu după greutatea pudrei. La noi, izolatul există doar la 2 kg.</p>
<ul>
  <li><strong>Porții:</strong> 74 de porții de 27 g. La o porție pe zi ține 74 de zile; la două porții, 37 de zile.</li>
  <li><strong>Proteine totale:</strong> aproximativ 1,74 kg de proteine în cutie (calcul aproximativ: 2000 g × 87,0 %).</li>
  <li><strong>Prețul corect de comparat:</strong> prețul cutiei împărțit la numărul de porții sau la gramele de proteine din cutie.</li>
</ul>
<p>Cifrele de preț de pe piață sunt în analiza <a href="/blogs/news/cat-costa-proteina-din-zer-romania">cât costă proteina din zer în România</a>.</p>

<h2 id="cum-folosesti">Cum folosești Pure Isolate</h2>
<p>Pure Isolate se ia câte o porție de 27 g, amestecată cu apă sau lapte, după antrenament sau pe parcursul zilei, conform etichetei. Laptele adaugă propriile calorii, zaharuri și lactoză.</p>
<p>Poziția oficială a International Society of Sports Nutrition vorbește despre porții de 20–40 g de proteine, repartizate la 3–4 ore, într-un total de 1,4–2,0 g/kg pe zi pentru majoritatea celor care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}). O porție de <a href="/products/pure-isolate-2000g">izolat proteic Pure Isolate</a> aduce 23,5 g.</p>
<p>Cui nu i se potrivește: persoanelor cu alergie la proteinele din lapte. În sarcină, alăptare, afecțiuni sau tratament medicamentos, întrebi medicul înainte.</p>

${productBox(P, 'Izolat proteic din zer, cutie de 2 kg cu 74 de porții de 27 g, în 7 arome. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă Pure Isolate')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce izolat proteic din zer îmi recomanzi?</h3>
<p>Unul care trece cele cinci verificări: proteine multe la 100 g, izolat pe primul loc în listă, grăsimi și zaharuri puține, porție și număr de porții clare. Din gama noastră, acesta este Pure Isolate: 87,0 g de proteine la 100 g și 23,5 g pe porția de 27 g.</p>
<h3>Izolat proteic din zer 2 kg, ce recomanzi?</h3>
<p>La 2 kg, uită-te la numărul de porții și la proteinele totale din cutie. Pure Isolate de 2 kg are 74 de porții de 27 g și aproximativ 1,74 kg de proteine (calcul aproximativ). Ambalajul mare are sens dacă știi deja aroma și îl folosești zilnic.</p>
<h3>Ce este izolatul proteic din zer?</h3>
<p>Este proteina din zerul laptelui, filtrată suplimentar, cu mai multe proteine și mai puține grăsimi și zaharuri decât concentratul. Laptele rămâne alergen declarat.</p>
<h3>Proteină whey concentrat sau izolat, ce să aleg?</h3>
<p>Izolat, dacă vrei mai multe proteine și mai puține grăsimi și zaharuri pe porție. Concentrat, dacă tolerezi bine lactatele și contează bugetul. Totalul de proteine din zi cântărește mai mult decât forma (${pubmed('28698222', 'Morton și colab., 2018')}).</p>
<h3>De unde cumpăr izolat proteic din zer online în România?</h3>
<p>Dintr-un magazin care arată pe pagina produsului tabelul nutrițional și lista de ingrediente. Pure Isolate se comandă pe primesupplements.ro, cu livrare în toată România, de obicei în 1–3 zile lucrătoare, gratuită la comenzile de peste 300 de lei. Îl găsești și în magazinul PrimeStore din Sibiu.</p>

<p>Toate pudrele noastre din zer, concentrat și izolat, sunt în colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>.</p>`;

const SOURCES = sources([
  src('Castro LHA și colab. Comparative Meta-Analysis of the Effect of Concentrated, Hydrolyzed, and Isolated Whey Protein Supplementation on Body Composition of Physical Activity Practitioners. Nutrients. 2019;11(9):2047.', '31480653', '10.3390/nu11092047'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Shaukat A și colab. Systematic review: effective management strategies for lactose intolerance. Ann Intern Med. 2010;152(12):797-803.', '20404262', '10.7326/0003-4819-152-12-201006150-00241'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'izolat-vs-concentrat-proteic', title: 'Izolat vs concentrat proteic: merită diferența de preț?', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-izolat-vs-concentrat-proteic.jpg?v=1794568498', summary: 'Pure Isolate și Prime Whey, cifră cu cifră: proteine, grăsimi, zaharuri și porții.' },
  { handle: 'izolat-proteic-intoleranta-lactoza-trebuie-sa-stii', title: 'Izolat proteic și intoleranța la lactoză: ce trebuie să știi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-izolat-proteic-intoleranta-lactoza-trebuie-sa-stii.jpg?v=1792383000', summary: 'Ce arată eticheta despre lactoză și când întrebi medicul înainte de prima porție.' },
]);

const META = {
  handle: 'izolat-proteic-din-zer-cum-alegi',
  title: 'Izolat proteic din zer: cum alegi unul bun, în 5 verificări',
  seoTitle: 'Izolat proteic din zer: cum alegi unul bun',
  seoDesc: 'Izolat proteic din zer: cum alegi după proteine la 100 g, primul ingredient, grăsimi, zaharuri și porții. Când merită izolatul față de concentrat.',
  summary: 'Un izolat proteic din zer se alege după etichetă: proteinele la 100 g, izolatul pe primul loc în lista de ingrediente, grăsimile și zaharurile la 100 g, porția și numărul de porții. Izolatul merită față de concentrat când vrei mai multe proteine și mai puține grăsimi și zaharuri pe porție.',
  keyword: 'izolat proteic din zer',
  tags: ['Proteine', 'hub:pudra-proteica', 'intent:cum-alegi:izolat-proteic'],
  imageAlt: '',
  intrebariRadar: [
    'Ce izolat proteic din zer îmi recomanzi?',
    'Izolat proteic din zer 2 kg, ce recomanzi?',
    'Ce este izolatul proteic din zer?',
    'Proteină whey concentrat sau izolat, ce să aleg?',
    'De unde cumpăr izolat proteic din zer online în România?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'nr. 1', 'gama prime '], ['cel mai bun']);
