// Rescrierea articolului cum-combini-aminoacizii-esentiali (29.11.2026, lotul 3), aprobată de proprietar („Da, ultimele 7”).
// Problema: textul vechi promitea „recuperare”, „refacere”, „rezultate maxime”, „energie” pentru EAA/BCAA, care nu au mențiuni autorizate în UE.
// Unghi nou: EAA vs BCAA pe scurt, de ce proteina completă și EAA conțin deja BCAA, dacă are sens să le combini (spus cinstit, pe studii),
// cum citești leucina pe etichetă și cum se iau după etichetă.
// Anti-canibalizare: diferența pe larg rămâne în /bcaa-vs-eaa, lista celor 9 în /aminoacizi-esentiali-ce-sunt, momentul EAA în /aminoacizi-esentiali-dozaj,
// BCAA în /bcaa-ce-sunt-si-beneficii și /bcaa-doza-si-cand-se-iau, leucina în /leucina-aminoacidul-cheie-muschi. Aici doar linkuri.
// /eaa-zilele-pauza-iei-nu e programat pentru 29.11 09:00 (404 la scriere): fără link.
// Fapte de produs: Admin API 29.11 (eaa-aminoacizi-esentiali, recovery-bcaa-500g, prime-whey-2000g: descriere și metafield-uri custom.*).
// Studii verificate cu esummary + efetch pe 29.11: 28852372, 28638350, 27053525, 22451437, 28642676.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const EAA = { handle: 'eaa-aminoacizi-esentiali', title: 'Aminoacizi esențiali EAA – tub de 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_EAA_Blueberry_500g_front_69ace7f5-a663-4032-97c8-c94138efaa5a.jpg?v=1794828862' };
const BCAA = { handle: 'recovery-bcaa-500g', title: 'Aminoacizi Recovery BCAA 4:1:1 – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_RECOVERYBCAA_Cherry_500g_front.jpg?v=1794828908' };

const META = {
  handle: 'cum-combini-aminoacizii-esentiali',
  id: 'gid://shopify/Article/1023573852535',
  title: 'Cum combini EAA cu BCAA: are sens și ce scrie pe etichetă',
  seoTitle: 'Cum combini EAA cu BCAA: are sens și ce scrie pe etichetă',
  seoDesc: 'Cum combini EAA cu BCAA: ce conține fiecare, de ce proteina completă are deja BCAA, cât de multă leucină e pe porție și cum le iei după etichetă.',
  summary: 'EAA conțin aminoacizii esențiali, iar BCAA doar trei dintre ei (leucina, izoleucina și valina), deci un EAA sau o proteină completă conține deja BCAA. Le poți lua în aceeași zi, fiecare în doza de pe etichetă, dar studiile nu arată un câștig clar din combinație.',
  keyword: 'cum combini eaa cu bcaa',
  imageAlt: 'Grafice pe hârtie și pe o tabletă lângă un pahar gradat cu capsule colorate',
};

const SHORT = [
  'EAA sunt aminoacizii esențiali (EAA de la Prime Supplements are opt, fără histidină); BCAA sunt doar trei: leucina, izoleucina și valina.',
  'O porție de EAA are deja 2729 mg de BCAA, iar o proteină completă, ca Prime Whey, îi conține pe toți nouă.',
  `Le poți lua în aceeași zi, fiecare în doza de pe etichetă, dar în comparația directă EAA au egalat sau depășit BCAA (${pubmed('27053525', 'Moberg și colab., 2016')}).`,
  'Pe etichetă compari leucina: 1070 mg la EAA (6 g), 4733,4 mg la Recovery BCAA (8 g). În UE, EAA și BCAA nu au mențiuni autorizate.',
];

const BODY = `<p><strong>Cum combini EAA cu BCAA: pe scurt, nu e nevoie să le combini, pentru că EAA conțin deja cei trei BCAA, iar o proteină completă îi conține pe toți aminoacizii esențiali.</strong> Dacă le folosești pe amândouă, fiecare rămâne la doza de pe etichetă. Mai jos: ce conține fiecare, ce s-a măsurat și cum citești leucina pe porție.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#eaa-si-bcaa">EAA și BCAA: ce conține fiecare</a></li>
  <li><a href="#bcaa-in-proteina">De ce proteina completă și EAA conțin deja BCAA</a></li>
  <li><a href="#are-sens">Are sens să combini EAA cu BCAA?</a></li>
  <li><a href="#eticheta">Cum citești eticheta: leucina pe porție</a></li>
  <li><a href="#cum-combini">Cum combini EAA cu BCAA după etichetă</a></li>
  <li><a href="#statut-ue">Ce spune UE și cine nu le ia</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="eaa-si-bcaa">EAA și BCAA: ce conține fiecare</h2>
<p>EAA sunt cei nouă aminoacizi esențiali, pe care corpul nu îi produce și îi iei din alimente. BCAA (aminoacizi cu catenă ramificată) sunt doar trei dintre ei: leucina, izoleucina și valina.</p>
<p>Lista completă e în ghidul <a href="/blogs/news/aminoacizi-esentiali-ce-sunt">Aminoacizi esențiali (EAA): ce sunt, lista celor 9 și alimente</a>, iar comparația pe larg în <a href="/blogs/news/bcaa-vs-eaa">BCAA vs EAA</a>. Aici ne ocupăm doar de combinație.</p>
${table(['Ce compari', 'EAA (Prime Supplements)', 'Recovery BCAA 4:1:1', 'Prime Whey (proteină din zer)'], [
  ['Ce conține', '8 aminoacizi esențiali (fără histidină)', '3 aminoacizi: leucină, izoleucină, valină', 'proteină completă, cu toți aminoacizii esențiali'],
  ['Porția de pe etichetă', '6 g (2 măsuri)', '8 g (aproximativ 2 măsuri)', '30 g (o măsură)'],
  ['Aminoacizi pe porție', '5350 mg, din care 2729 mg BCAA', '7100 mg BCAA', 'în jur de 24 g de proteine (24,4 g la Bourbon Vanilla)'],
  ['Leucină pe porție', '1070 mg', '4733,4 mg', 'în profilul de aminoacizi tipărit pe lateralul tubului'],
  ['Porții pe zi (etichetă)', '1–3', '2–4', '1–4, în funcție de necesarul proteic'],
])}

<h2 id="bcaa-in-proteina">De ce proteina completă și EAA conțin deja BCAA</h2>
<p>O proteină completă (zer, ouă, carne) conține toți cei nouă aminoacizi esențiali, deci și cei trei BCAA. La EAA de la Prime Supplements, BCAA însumează 2729 mg din porția de 6 g, adică aproximativ jumătate: 1070 mg L-leucină, 856 mg L-valină și 803 mg L-izoleucină.</p>
<p>Prime Whey are în jur de 24 g de proteine la o porție de 30 g, iar profilul complet de aminoacizi e tipărit pe tub. Pentru proteine există mențiuni autorizate: proteinele contribuie la creșterea masei musculare și la menținerea masei musculare (${REG}). Condiția e îndeplinită la Prime Whey, cu 81,5 g de proteine la 100 g (Bourbon Vanilla). Cum verifici o etichetă de proteină afli din ghidul <a href="/blogs/news/citesti-eticheta-unei-proteine-whey-verifici">Cum citești eticheta unei proteine whey</a>.</p>

${productBox(EAA, 'Opt aminoacizi esențiali, 5350 mg pe porție de 6 g, din care 1070 mg L-leucină. Tub de 500 g, 83 de porții, patru arome.', 'Vezi produsul')}

<h2 id="are-sens">Are sens să combini EAA cu BCAA?</h2>
<p>Pentru cei mai mulți, nu: dacă iei deja EAA sau o proteină completă, BCAA adăugați aduc în principal mai multă leucină, iar în comparația directă EAA au egalat sau depășit BCAA (${pubmed('27053525', 'Moberg și colab., 2016')}).</p>
<p>O recenzie explică de ce: mușchii sunt făcuți din toți aminoacizii esențiali, iar BCAA singuri nu aduc materialul pentru o sinteză proteică susținută (${pubmed('28852372', 'Wolfe, 2017')}).</p>
<p>Într-un studiu pe 10 bărbați antrenați, 5,6 g de BCAA băuți imediat după un antrenament de forță au crescut sinteza proteinelor miofibrilare cu 22% față de un placebo, în următoarele 4 ore (${pubmed('28638350', 'Jackman și colab., 2017')}). Comparația a fost doar cu placebo, nu cu EAA sau proteină.</p>
<p>Comparația directă a făcut-o un studiu pe 8 sportivi, care au primit pe rând placebo, leucină, BCAA sau EAA în timpul antrenamentului de forță (${pubmed('27053525', 'Moberg și colab., 2016')}). La 90 de minute, semnalele măsurate în mușchi au fost cele mai mari după EAA; la 180 de minute, diferența dintre EAA și BCAA dispăruse.</p>
<p>Un studiu pe 24 de bărbați a comparat 25 g de proteină din zer cu 6,25 g de zer plus leucină sau plus alți aminoacizi esențiali (${pubmed('22451437', 'Churchward-Venne și colab., 2012')}). Primele 3 ore au arătat aceeași creștere a sintezei proteinelor musculare; la 3–5 ore, doar proteina din zer a menținut-o.</p>
<p>Concluzia noastră, ca antrenori: prioritatea e proteina totală din zi. EAA sau BCAA sunt o băutură aromată pentru antrenament, nu un înlocuitor al proteinelor. Lucrările de mai sus sunt mici, scurte și măsoară semnale din mușchi, nu ce vezi în oglindă.</p>

<h2 id="eticheta">Cum citești eticheta: leucina pe porție</h2>
<p>Pe eticheta unui produs cu aminoacizi te uiți întâi la leucină, cel mai ușor de comparat între produse, apoi la total, la porție și la restul ingredientelor.</p>
<ul>
  <li><strong>Leucina pe porție:</strong> 1070 mg la EAA (6 g) și 4733,4 mg la Recovery BCAA (8 g). Poziția ISSN despre proteine pomenește 700–3000 mg de leucină pe porția de proteine (${pubmed('28642676', 'Jäger și colab., 2017')}).</li>
  <li><strong>Raportul BCAA:</strong> 4:1:1 înseamnă patru părți de leucină la una de izoleucină și una de valină. Detalii în <a href="/blogs/news/bcaa-doza-si-cand-se-iau">BCAA: doza corectă, pragul de leucină și când se iau</a>.</li>
  <li><strong>Câți aminoacizi esențiali:</strong> un EAA poate avea opt sau nouă; la EAA de la Prime Supplements histidina nu e în formulă.</li>
  <li><strong>Ce mai conține:</strong> Recovery BCAA are și 1,5 mg de vitamina B6 pe porție (106% din VNR). Ambele au 0,0 g zaharuri și sunt îndulcite cu sucraloză și acesulfam de potasiu.</li>
</ul>
<p>Despre leucină în alimente și în suplimente găsești mai multe în <a href="/blogs/news/leucina-aminoacidul-cheie-muschi">Leucina: ce este, în ce alimente se găsește și cum o iei</a>.</p>

<h2 id="cum-combini">Cum combini EAA cu BCAA după etichetă</h2>
<p>Cum combini EAA cu BCAA: fiecare produs își păstrează doza și momentul de pe eticheta lui. Nu există o schemă de combinare testată.</p>
${table(['Produs', 'Doza de pe etichetă', 'Momentul de pe etichetă', 'Cât ține tubul'], [
  ['EAA, 500 g', '2 măsuri (aproximativ 6 g) în apă, de 1–3 ori pe zi', 'între mese, cu 30–45 de minute înainte de antrenament sau imediat după', '27–83 de zile'],
  ['Recovery BCAA 4:1:1, 500 g', '8 g (aproximativ 2 măsuri) în apă, de 2–4 ori pe zi', 'înainte, în timpul sau după antrenament ori oricând în timpul zilei', '15–31 de zile (calcul aproximativ)'],
])}
<ul>
  <li><strong>Dacă le iei pe amândouă:</strong> le poți bea la momente diferite, fiecare în limita de pe etichetă. O porție din fiecare înseamnă 5803,4 mg de leucină (calcul aproximativ), mai mult decât intervalul din poziția ISSN de mai sus.</li>
  <li><strong>Cu proteina și cu alte suplimente:</strong> le iei separat, fiecare după eticheta lui. Combinațiile cu glutamină și creatină sunt în <a href="/blogs/news/cum-combini-bcaa">Cum combini BCAA cu glutamină și creatină</a>, iar momentul pentru EAA în <a href="/blogs/news/aminoacizi-esentiali-dozaj">Când se iau EAA</a>.</li>
</ul>
<p>La sportivii cu care lucrăm recomandăm întâi calculul proteinei pe zi și abia apoi, dacă vor, un singur produs cu aminoacizi, ales după gust și etichetă.</p>

<h2 id="statut-ue">Ce spune UE și cine nu le ia</h2>
<p>În UE, EAA și BCAA nu au nicio mențiune de sănătate autorizată: lista din ${REG} nu conține nicio frază despre ce fac aminoacizii liberi în organism. Nu le promitem niciun efect, separat sau combinate.</p>
<p>Mențiunile de aici sunt la alți nutrienți. Vitamina B6 contribuie la metabolismul normal al proteinelor și al glicogenului, iar Recovery BCAA aduce 1,5 mg pe porție, adică 106% din VNR. La Prime Whey se aplică mențiunea proteinelor, de mai sus.</p>
<p>Nu iau aceste produse copiii și femeile însărcinate sau care alăptează, conform etichetei. EAA conține fenilalanină. Cu afecțiuni ale ficatului, rinichilor, boli metabolice sau tratament, discută întâi cu medicul. Mai multe despre efectele secundare găsești în <a href="/blogs/news/bcaa-ce-sunt-si-beneficii">BCAA: ce este și ce efecte secundare are</a>.</p>

${productBox(BCAA, 'BCAA 4:1:1, 7100 mg pe porție de 8 g, din care 4733,4 mg L-leucină, plus 1,5 mg vitamina B6. Tub de 500 g, 62 de porții. Livrare gratuită la comenzi peste 300 de lei.', 'Comandă Recovery BCAA')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Se pot lua EAA și BCAA împreună?</h3>
<p>Da, în aceeași zi, fiecare în doza de pe eticheta lui. Nu e însă nevoie: o porție de EAA are deja 2729 mg de BCAA, iar ${pubmed('27053525', 'Moberg și colab., 2016')} nu au găsit o diferență între EAA și BCAA la 180 de minute.</p>
<h3>Ce e mai bine, EAA sau BCAA?</h3>
<p>EAA aduce opt aminoacizi esențiali, BCAA doar trei, cu mai multă leucină pe porție. Recenzia ${pubmed('28852372', 'Wolfe, 2017')} amintește că BCAA singuri nu țin locul proteinelor complete.</p>
<h3>Dacă iau proteină whey, mai am nevoie de BCAA?</h3>
<p>De regulă nu, pentru că proteina din zer conține toți aminoacizii esențiali, deci și BCAA. Prime Whey are în jur de 24 g de proteine la o porție de 30 g, iar profilul de aminoacizi e pe tub.</p>
<h3>EAA și BCAA au mențiuni de sănătate în UE?</h3>
<p>Nu. Regulamentul (UE) nr. 432/2012 nu conține nicio mențiune pentru EAA sau BCAA, deci niciun produs nu are voie să le promită un efect.</p>

<p>Mai multe produse găsești în colecția <a href="/collections/aminoacizi">aminoacizi</a>.</p>`;

const SOURCES = [
  { cite: 'Wolfe RR. Branched-chain amino acids and muscle protein synthesis in humans: myth or reality? J Int Soc Sports Nutr. 2017;14:30.', pmid: '28852372', doi: '10.1186/s12970-017-0184-9' },
  { cite: 'Jackman SR, Witard OC, Philp A și colab. Branched-Chain Amino Acid Ingestion Stimulates Muscle Myofibrillar Protein Synthesis following Resistance Exercise in Humans. Front Physiol. 2017;8:390.', pmid: '28638350', doi: '10.3389/fphys.2017.00390' },
  { cite: 'Moberg M, Apró W, Ekblom B și colab. Activation of mTORC1 by leucine is potentiated by branched-chain amino acids and even more so by essential amino acids following resistance exercise. Am J Physiol Cell Physiol. 2016;310(11):C874-84.', pmid: '27053525', doi: '10.1152/ajpcell.00374.2015' },
  { cite: 'Churchward-Venne TA, Burd NA, Mitchell CJ și colab. Supplementation of a suboptimal protein dose with leucine or essential amino acids: effects on myofibrillar protein synthesis at rest and following resistance exercise in men. J Physiol. 2012;590(11):2751-65.', pmid: '22451437', doi: '10.1113/jphysiol.2012.228833' },
  { cite: 'Jäger R, Kerksick CM, Campbell BI și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', pmid: '28642676', doi: '10.1186/s12970-017-0177-8' },
  REG_SRC,
];

const RELATED = [
  { handle: 'aminoacizi-esentiali-ce-sunt', title: 'Aminoacizi esențiali (EAA): ce sunt, lista celor 9 și alimente', img: A + 'blog-aminoacizi-eaa-aminoacizi-esentiali-how-to-1778477544241.png?v=1792128221', summary: 'Cei nouă aminoacizi esențiali și alimentele în care îi găsești.' },
  { handle: 'bcaa-ce-sunt-si-beneficii', title: 'BCAA: ce este, ce fac aminoacizii ramificați și efecte secundare', img: A + 'blog-bcaa-ce-este-recovery-bcaa-500g-complete-beginner-1781343293087.png?v=1781429414', summary: 'Ce sunt, cum se iau și cine nu le ia.' },
  { handle: 'leucina-aminoacidul-cheie-muschi', title: 'Leucina: ce este, în ce alimente se găsește și cum o iei', img: A + 'blog-leucina-aminoacidul-cheie-muschi.jpg?v=1792728425', summary: 'Leucina în alimente și pe eticheta unui supliment, cu tabel.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['recuper', 'refacere', 'energie', 'rezultat', 'beneficii', 'face efect', 'sursă de', 'stres', 'somn', 'oboseal', 'catabol', 'insulin', 'glicemi']);
