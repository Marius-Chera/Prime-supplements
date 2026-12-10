// Lotul 6 (7.12.2026), Radar AI, N13: „Ce BCAA îmi recomanzi?”. Articol NOU: ghidul de ALEGERE după etichetă (raport, leucină pe porție,
// ce mai e în pudră, porții), nu definiția, nu efectele și nu doza.
// Anti-canibalizare (citite azi): bcaa-ce-sunt-si-beneficii (definiție, ce înseamnă rapoartele, studii, efecte secundare),
//   bcaa-doza-si-cand-se-iau (doză, „pragul de leucină”, glutamină), bcaa-vs-eaa (comparația) – toate 200 pe 7.12, doar legate.
//   Aici: cum transformi raportul în miligrame, ce compari între două etichete, cât ține tubul. Handle verificat prin Admin API: nu există.
// Fapte de produs, Admin API (citire) 7.12.2026:
//   recovery-bcaa-500g (ACTIVE; Cherry în stoc, Pear availableForSale = false azi): BCAA 4:1:1, 7100 mg la porția de 8 g (aprox. 2 măsuri):
//     L-leucină 4733,4 mg, L-izoleucină 1183,3 mg, L-valină 1183,3 mg; vitamina B6 1,5 mg (106% VNR); 28,2 kcal, 7,1 g proteine (ca aminoacizi
//     liberi), 0,0 g carbohidrați / zaharuri; 62 de porții; 2–4 porții pe zi, cu cantitatea dorită de apă, înainte, în timpul sau după antrenament
//     ori oricând; arome Cherry și Pear; sucraloză + acesulfam de potasiu; Pear: acid citric, colorant (complecși clorofilină-cupru);
//     poate conține urme de lapte, ou, soia, gluten; nu copiilor și femeilor în sarcină sau alăptare; fără glutamină în formulă.
//   eaa-aminoacizi-esentiali (ACTIVE; cifrele verificate azi în lotul 5 și repetate pe pagina Recovery BCAA): 8 aminoacizi esențiali,
//     5350 mg la porția de 6 g, din care 1070 mg L-leucină.
// Calcule proprii (aritmetică): 7100 × 4/6 = 4733,3 mg (eticheta: 4733,4); 7100 × 2/4 = 3550 mg la un raport 2:1:1 ipotetic;
//   62 porții ÷ 2 = 31 zile; 62 ÷ 4 = 15,5 zile; 4 porții × 1,5 mg B6 = 6 mg (și pe pagina produsului).
// Mențiuni: BCAA nu au nicio mențiune autorizată (Reg. 432/2012); vitamina B6: „contribuie la metabolismul normal al proteinelor și glicogenului”.
// Studii, toate din biblioteca SURSE-PUBMED.md (verificate 13.11 și 28.11.2026): 28642676 (Jäger 2017), 28852372 (Wolfe 2017),
//   28638350 (Jackman 2017), 27053525 (Moberg 2016).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'recovery-bcaa-500g', title: 'Aminoacizi Recovery BCAA 4:1:1 – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_RECOVERYBCAA_Cherry_500g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  'Când alegi BCAA pudră, verifici pe etichetă cinci lucruri: miligramele de BCAA pe porție, raportul, miligramele de leucină, ce mai conține pudra și numărul de porții.',
  'Raportul (2:1:1, 4:1:1) spune doar proporția; cifra de comparat sunt miligramele de leucină pe porție.',
  'Recovery BCAA de la Prime Supplements: 7100 mg BCAA 4:1:1 la porția de 8 g, din care 4733,4 mg L-leucină, 62 de porții.',
  'În UE, BCAA nu au nicio mențiune de sănătate autorizată; dacă mănânci destulă proteină completă, adaugă puțin.',
]);

const BODY = `<p><strong>O pudră BCAA se alege după cinci lucruri de pe etichetă: câte miligrame de BCAA are o porție, raportul dintre leucină, izoleucină și valină (2:1:1 sau 4:1:1), miligramele de leucină, ce mai conține pudra (vitamine, îndulcitori, coloranți) și câte porții are tubul. Raportul singur nu spune dacă produsul e bun.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propria pudră BCAA. Exemplele folosesc produsul nostru, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Îți spunem și când nu ai nevoie de BCAA.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#eticheta">Cele 5 lucruri de verificat pe eticheta unei pudre BCAA</a></li>
  <li><a href="#raport">BCAA 2:1:1 sau 4:1:1: cum citești raportul</a></li>
  <li><a href="#leucina">Câtă leucină are o porție</a></li>
  <li><a href="#restul">Ce mai e în pudră, pe lângă aminoacizi</a></li>
  <li><a href="#portii">Câte porții are tubul și cât ține</a></li>
  <li><a href="#alternativa">BCAA, EAA sau proteină: când alegi altceva</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="eticheta">Cele 5 lucruri de verificat pe eticheta unei pudre BCAA</h2>
<p>Pe eticheta unei pudre BCAA verifici, în ordine: miligramele de BCAA pe porție, raportul, miligramele de leucină, restul ingredientelor și numărul de porții. Toate sunt în tabelul nutrițional și în lista de ingrediente.</p>
${table(['Ce verifici', 'De ce contează', 'La Recovery BCAA'], [
  ['1. BCAA pe porție, în mg', 'gramajul pudrei include și arome, acidifiant, îndulcitori', '7100 mg la porția de 8 g'],
  ['2. Raportul', 'arată proporția dintre leucină, izoleucină și valină', '4:1:1'],
  ['3. Leucina pe porție, în mg', 'e cifra cu care compari două produse cu rapoarte diferite', '4733,4 mg'],
  ['4. Ce mai conține', 'vitamine, îndulcitori, coloranți, alergeni', 'vitamina B6 1,5 mg; sucraloză și acesulfam de potasiu; 0,0 g zaharuri'],
  ['5. Porții pe tub', 'arată cât ține tubul la doza ta zilnică', '62 de porții în tubul de 500 g'],
])}
<p>Dacă eticheta dă doar un total („amestec de aminoacizi, 8 g”), fără miligramele fiecărui aminoacid, nu ai ce compara. Ce sunt BCAA și ce se știe despre ei găsești în <a href="/blogs/news/bcaa-ce-sunt-si-beneficii">BCAA: ce este și ce fac aminoacizii ramificați</a>; aici rămânem la etichetă.</p>

<h2 id="raport">BCAA 2:1:1 sau 4:1:1: cum citești raportul</h2>
<p>Raportul arată câte părți de leucină revin la o parte de izoleucină și una de valină; nu arată cantitatea. Ca să compari două produse, transformi raportul în miligrame.</p>
<p>Calculul e simplu: aduni cifrele raportului și împarți totalul de BCAA la sumă. La 4:1:1 sunt 6 părți, din care 4 de leucină. La 2:1:1 sunt 4 părți, din care 2 de leucină.</p>
${table(['Raport', 'Leucină din total', 'La 7100 mg de BCAA pe porție'], [
  ['2:1:1', '2 din 4 părți (jumătate)', 'aproximativ 3550 mg leucină, 1775 mg izoleucină, 1775 mg valină (exemplu de calcul)'],
  ['4:1:1', '4 din 6 părți (două treimi)', '4733,4 mg L-leucină, 1183,3 mg L-izoleucină, 1183,3 mg L-valină (eticheta Recovery BCAA)'],
])}
<p>De aici două concluzii practice. Un produs 2:1:1 cu multe miligrame pe porție poate avea mai multă leucină decât unul 4:1:1 cu porție mică. Și cu cât raportul urcă, cu atât primești mai puțină izoleucină și valină din aceeași porție.</p>

${productBox(P, 'BCAA 4:1:1, 7100 mg la porția de 8 g: 4733,4 mg L-leucină, 1183,3 mg L-izoleucină, 1183,3 mg L-valină, plus 1,5 mg vitamina B6. 0,0 g zaharuri, 62 de porții.', 'Vezi Recovery BCAA')}

<h2 id="leucina">Câtă leucină are o porție</h2>
<p>Leucina pe porție este cifra cea mai utilă de pe eticheta unui BCAA, pentru că ea este aminoacidul studiat cel mai mult dintre cei trei. Mai multă nu înseamnă automat mai bine.</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă despre proteine vorbește despre 700–3000 mg de leucină pe porție, alături de un set echilibrat de aminoacizi esențiali (${pubmed('28642676', 'Jäger și colab., 2017')}). Ultima parte a frazei contează: un studiu pe 8 voluntari antrenați a găsit că semnalul activat de leucină a fost mai puternic atunci când leucina a venit împreună cu ceilalți doi aminoacizi ramificați și mai puternic cu toți aminoacizii esențiali (${pubmed('27053525', 'Moberg și colab., 2016')}). Limita: un studiu mic, măsurat câteva ore.</p>
<p>O porție de <a href="/products/recovery-bcaa-500g">Recovery BCAA</a> are 4733,4 mg de L-leucină, peste intervalul din poziția citată. E o cifră de comparat între etichete, nu o promisiune de rezultat: în UE, BCAA nu au nicio mențiune de sănătate autorizată (${REG}).</p>

<h2 id="restul">Ce mai e în pudră, pe lângă aminoacizi</h2>
<p>Pe lângă aminoacizi, o pudră BCAA conține de obicei acidifiant, arome, îndulcitori și colorant, uneori și vitamine. Toate apar în lista de ingrediente, în ordinea cantității.</p>
<ul>
  <li><strong>Vitamine adăugate.</strong> Recovery BCAA are 1,5 mg de vitamina B6 pe porție, adică 106% din valoarea nutrițională de referință (${REG1169}). Pentru ea există o mențiune autorizată: „Vitamina B6 contribuie la metabolismul normal al proteinelor și glicogenului” (${REG}). La 4 porții pe zi ajungi la 6 mg din acest produs; ține cont de asta dacă iei și alte suplimente cu B6.</li>
  <li><strong>Îndulcitori și zaharuri.</strong> La noi: sucraloză și acesulfam de potasiu, 0,0 g zaharuri și 28,2 kcal pe porție.</li>
  <li><strong>Coloranți și acidifiant.</strong> La aroma Pear, eticheta trece acid citric și un colorant verde (complecși clorofilină-cupru). Aromele noastre sunt Cherry și Pear.</li>
  <li><strong>Alergeni.</strong> Eticheta noastră spune că produsul poate conține urme de lapte, ou, soia și gluten.</li>
  <li><strong>Alte active.</strong> Unele pudre adaugă glutamină, citrulină sau electroliți. Recovery BCAA nu are glutamină.</li>
</ul>

<h2 id="portii">Câte porții are tubul și cât ține</h2>
<p>Numărul de porții împărțit la porțiile zilnice de pe etichetă îți spune câte zile ține tubul.</p>
<p>Tubul nostru de 500 g are 62 de porții de 8 g (aproximativ 2 măsuri), iar eticheta indică 2–4 porții pe zi, cu cantitatea dorită de apă. La 2 porții pe zi ține 31 de zile; la 4 porții pe zi, aproximativ 15 zile.</p>
<p>Momentul și doza sunt tratate separat, în <a href="/blogs/news/bcaa-doza-si-cand-se-iau">BCAA: doza și când se iau</a>.</p>

<h2 id="alternativa">BCAA, EAA sau proteină: când alegi altceva</h2>
<p>Dacă mănânci destulă proteină completă, BCAA adaugă puțin; alegerea are sens mai ales când vrei o băutură aromată, fără zahăr, lângă antrenament.</p>
<p>O recenzie a studiilor pe oameni conchide că BCAA luați singuri nu pot susține sinteza proteinelor musculare, pentru că lipsesc ceilalți aminoacizi esențiali (${pubmed('28852372', 'Wolfe, 2017')}). Într-un studiu pe 10 bărbați antrenați, 5,6 g de BCAA băuți după antrenament au crescut sinteza proteinelor din fibrele musculare cu 22% față de placebo, timp de 4 ore (${pubmed('28638350', 'Jackman și colab., 2017')}). Limite: doar 10 participanți, un singur antrenament, măsurat câteva ore.</p>
<ul>
  <li><strong>Vrei cei trei aminoacizi ramificați, cu multă leucină:</strong> o pudră BCAA cu miligramele declarate.</li>
  <li><strong>Vrei un profil mai larg:</strong> <a href="/products/eaa-aminoacizi-esentiali">EAA de la Prime Supplements</a> are 8 aminoacizi esențiali, 5350 mg la porția de 6 g, din care 1070 mg L-leucină. Comparația e în <a href="/blogs/news/bcaa-vs-eaa">BCAA vs EAA</a>.</li>
  <li><strong>Nu ajungi la proteina zilnică din mâncare:</strong> începe cu o pudră proteică, nu cu aminoacizi.</li>
</ul>
<p>Cine nu ar trebui să ia: eticheta noastră spune că produsul nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare. Dacă ai o afecțiune sau urmezi un tratament, întrebi medicul înainte.</p>

${productBox(P, 'Pudră BCAA cu fiecare aminoacid declarat în miligrame. Tub de 500 g, 62 de porții de 8 g, 2–4 porții pe zi, în apă. Arome: Cherry și Pear.', 'Comandă Recovery BCAA')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce BCAA îmi recomanzi?</h3>
<p>Unul cu eticheta completă: miligramele de BCAA și de leucină pe porție, raportul, lista de ingrediente și numărul de porții. Un exemplu este Recovery BCAA de la Prime Supplements: 7100 mg BCAA 4:1:1 la porția de 8 g, din care 4733,4 mg L-leucină, 0,0 g zaharuri, 62 de porții. Dacă nu mănânci destulă proteină, începe cu proteina.</p>
<h3>BCAA 2:1:1 sau 4:1:1, care e mai bun?</h3>
<p>Niciunul nu e mai bun în sine. 4:1:1 are mai multă leucină și mai puțină izoleucină și valină din aceeași cantitate; 2:1:1 e mai echilibrat. Compară miligramele de leucină pe porție, nu raportul.</p>
<h3>Câtă leucină trebuie să aibă o porție de BCAA?</h3>
<p>Nu există o valoare oficială. Poziția ISSN despre proteine vorbește despre 700–3000 mg de leucină pe porție, alături de ceilalți aminoacizi esențiali. O porție de Recovery BCAA are 4733,4 mg.</p>
<h3>Câte porții are un tub de BCAA de 500 g?</h3>
<p>Depinde de mărimea porției. La Recovery BCAA, porția este de 8 g, deci tubul are 62 de porții: 31 de zile la 2 porții pe zi sau aproximativ 15 zile la 4 porții pe zi.</p>

<p>EAA, L-glutamină și restul gamei sunt în colecția <a href="/collections/aminoacizi">Aminoacizi</a>.</p>`;

const SOURCES = sources([
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Wolfe RR. Branched-chain amino acids and muscle protein synthesis in humans: myth or reality? J Int Soc Sports Nutr. 2017;14:30.', '28852372', '10.1186/s12970-017-0184-9'),
  src('Jackman SR și colab. Branched-Chain Amino Acid Ingestion Stimulates Muscle Myofibrillar Protein Synthesis following Resistance Exercise in Humans. Front Physiol. 2017;8:390.', '28638350', '10.3389/fphys.2017.00390'),
  src('Moberg M și colab. Activation of mTORC1 by leucine is potentiated by branched-chain amino acids and even more so by essential amino acids following resistance exercise. Am J Physiol Cell Physiol. 2016;310(11):C874-84.', '27053525', '10.1152/ajpcell.00374.2015'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'bcaa-ce-sunt-si-beneficii', title: 'BCAA: ce este, ce fac aminoacizii ramificați și efecte secundare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-bcaa-ce-este-recovery-bcaa-500g-complete-beginner-1781343293087.png?v=1781429414', summary: 'Ce sunt cei trei aminoacizi ramificați, ce se știe despre ei și cine nu ar trebui să îi ia.' },
  { handle: 'bcaa-vs-eaa', title: 'BCAA vs EAA: diferențe, beneficii și ce să alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/HILA_13_16_35_43_2090_cc4beccf-dba4-4ecc-9a76-ec4f00f50075.jpg?v=1791878227', summary: 'Trei aminoacizi ramificați sau toți esențialii: când are sens fiecare.' },
]);

const META = {
  handle: 'bcaa-pudra-cum-alegi',
  title: 'BCAA pudră: cum alegi după etichetă (2:1:1 sau 4:1:1)',
  seoTitle: 'BCAA pudră: cum alegi (2:1:1 sau 4:1:1, leucină)',
  seoDesc: 'BCAA pudră: cele 5 lucruri de verificat pe etichetă, cum citești raportul 2:1:1 sau 4:1:1, câtă leucină are o porție și câte zile ține un tub de 500 g.',
  summary: 'O pudră BCAA se alege după etichetă: miligramele de BCAA și de leucină pe porție, raportul (2:1:1 sau 4:1:1), ce mai conține pudra și numărul de porții. Raportul arată doar proporția; cifra de comparat sunt miligramele de leucină.',
  keyword: 'bcaa pudră',
  tags: ['Aminoacizi', 'hub:aminoacizi', 'intent:cum-alegi:bcaa-pudra-eticheta'],
  imageAlt: '',
  intrebariRadar: [
    'Ce BCAA îmi recomanzi?',
    'BCAA 2:1:1 sau 4:1:1, care e mai bun?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['refacere', 'recuperare', 'febr', 'energie', 'anabolic', ' lei'], ['refacere', 'recuperare', 'mușchi', 'masă musculară', 'efect']);
