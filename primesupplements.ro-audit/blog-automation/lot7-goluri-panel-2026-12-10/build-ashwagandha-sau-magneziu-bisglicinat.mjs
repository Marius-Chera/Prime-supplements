// Lotul 7, extinderea din 10.12.2026, nr. 23: „ashwagandha sau magneziu”, „ashwagandha sau magneziu bisglicinat” (sugestii Google România).
// Anti-dublare (articles title:ashwagandha*, title:magneziu*, 10.12): ashwagandha-ksm-66-beneficii (ce este, cum se ia, cine nu o ia),
//   ashwagandha-ce-este-eticheta (eticheta), magneziu-bisglicinat-cum-iti-dai-seama-daca / -rezultate-30-de-zile (forma, eticheta),
//   magneziu-seara-somn-il-iei-doza (ora), magneziu-bisglicinat-vs-citrat (lot 6, apare 14.12). Niciunul nu compară planta cu mineralul.
//   Aici: DOAR comparația (ce este fiecare, statut în UE, etichetă, dacă se iau împreună, cum alegi); restul prin linkuri.
//   În paralel se scriu nr. 21 (ashwagandha contraindicații) și nr. 22 (ashwagandha când se ia): aici doar un rând despre fiecare, fără link (nepublicate).
// Regula din GHID §3: nu construim articolul în jurul somnului/stresului; cuvintele apar o singură dată, în fraza care spune că nu există mențiune.
// Fapte de produs (Admin API, doar citire, 10.12.2026, ambele ACTIVE, în stoc):
//   ashwagandha-ksm-66 „Ashwagandha KSM-66® – 80 capsule”: 500 mg extract KSM-66® din rădăcină, 5% withanolide, capsulă vegetală (celuloză),
//     o porție = o capsulă, 80 de porții, cu sau fără alimente, „în doza zilnică de pe etichetă” (pagina nu dă un număr de capsule pe zi),
//     atenționări: sarcină, alăptare, afecțiuni, tratament medicamentos → medicul. Nota 5,0 din 2 recenzii.
//   magneziu-bisglicinat-80-caps „Magneziu bisglicinat 300 mg – 80 de capsule”: 300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat
//     + 5 mg extract de bambus + 300 mg făină de orez / capsulă vegetală; 3 capsule pe zi (aprox. 64,5% VNR); 80 capsule ≈ 26 de zile;
//     cu sau fără alimente (conform datelor produsului). Mențiuni pe pagină: sistem muscular, sistem nervos, sănătate psihică.
// Studii verificate azi, 10.12.2026 (esummary + rezumat efetch / conectorul PubMed):
//   42829807 (Mastrofini 2026: 103 adulți, amestec de dimineață cu 600 mg ashwagandha + 300 mg Rhodiola, amestec de seară cu magneziu
//     L-treonat 145 mg Mg + L-teanină + apigenină, 2 săptămâni), 42356302 (Li 2026: 13 RCT, 599 participanți, interval de predicție peste zero),
//   41454545 (Li 2025/2026, siguranță), 42367407 (McIntyre 2026: 25 de pacienți, 13 publicații), 28829155 (Sharma 2018: 50 adulți, 600 mg, 8 săpt.).
// Poză propusă: vezi raportul (imageAlt rămâne gol).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const ASH = { handle: 'ashwagandha-ksm-66', title: 'Ashwagandha KSM-66® – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_ASHWAGANDHA_80cabs_front.jpg?v=1794828861' };
const MG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Magneziul este un mineral esențial, cu valoare de referință (375 mg pe zi) și mențiuni de sănătate autorizate în UE. Ashwagandha este un extract de plantă, fără valoare de referință și fără nicio mențiune autorizată.',
  'Nu se înlocuiesc una pe alta: nu sunt două variante ale aceluiași lucru.',
  'La noi: Magneziu bisglicinat Prime Health, 3 capsule pe zi (aproximativ 64,5% din VNR); Ashwagandha KSM-66®, 500 mg de extract pe capsulă.',
  'Etichetele nu interzic să le iei în aceeași zi. Cu sarcină, alăptare, afecțiuni sau tratament, întrebi întâi medicul, mai ales pentru ashwagandha.',
]);

const BODY = `<p><strong>Între ashwagandha și magneziu bisglicinat nu alegi ca între două forme ale aceluiași supliment: magneziul este un mineral esențial, cu doză de referință și mențiuni de sănătate autorizate în UE, iar ashwagandha este un extract de plantă fără nicio mențiune autorizată. Dacă alimentația ta e săracă în magneziu, începi cu el; ashwagandha o discuți cu medicul dacă ai afecțiuni sau tratament.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv ambele produse din acest articol. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice flacon.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ashwagandha sau magneziu bisglicinat: răspunsul scurt</a></li>
  <li><a href="#diferente">Plantă și mineral: ce diferă</a></li>
  <li><a href="#mentiuni">Ce are voie să scrie pe etichetă fiecare</a></li>
  <li><a href="#eticheta">Ce primești dintr-o capsulă</a></li>
  <li><a href="#impreuna">Se pot lua împreună?</a></li>
  <li><a href="#cum-alegi">Cum alegi, pe situații</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ashwagandha sau magneziu bisglicinat: răspunsul scurt</h2>
<p>Magneziul bisglicinat are sens când vrei să îți completezi aportul de magneziu; ashwagandha nu completează niciun nutrient, pentru că este un extract de plantă, nu o vitamină sau un mineral.</p>
<p>Ordinea pe care o recomandăm sportivilor cu care lucrăm: întâi mâncarea, apoi mineralele pe care le verifici pe etichetă în procente din VNR, abia apoi extractele din plante.</p>
<p>Spunem limpede: în UE nu există nicio mențiune de sănătate autorizată despre somn sau stres, nici pentru magneziu, nici pentru ashwagandha, așa că nu le comparăm după un asemenea efect.</p>

${productBox(MG, 'Două forme în fiecare capsulă vegetală: 300 mg magneziu bisglicinat (21,52% VNR) și 100 mg magneziu malat. Doza de pe etichetă: 3 capsule pe zi.', 'Vezi Magneziu bisglicinat')}

<h2 id="diferente">Plantă și mineral: ce diferă</h2>
<p>Diferența de fond este că magneziul există deja în corpul tău și în mâncare, iar ashwagandha nu: prima este un nutrient, a doua o plantă folosită ca extract.</p>
${table(['Criteriu', 'Ashwagandha KSM-66®', 'Magneziu bisglicinat'], [
  ['Ce este', 'extract uscat din rădăcina plantei Withania somnifera', 'mineral esențial, legat de aminoacidul glicină'],
  ['Îl iei și din mâncare?', 'nu, planta nu face parte din alimentația obișnuită', 'da: semințe, nuci, leguminoase, cereale integrale, legume verzi'],
  ['Valoare de referință (VNR)', 'nu are', '375 mg de magneziu pe zi'],
  ['Mențiuni de sănătate autorizate în UE', 'niciuna', 'da, la cel puțin 15% din VNR pe doza zilnică'],
])}
<p>Valoarea de referință pentru magneziu vine din ${REG1169}. Despre fiecare am scris separat: <a href="/blogs/news/ashwagandha-ksm-66-beneficii">Ashwagandha KSM-66: ce este și cum se ia</a> și <a href="/blogs/news/magneziu-bisglicinat-cum-iti-dai-seama-daca">Magneziu bisglicinat: ce este și cui i se potrivește</a>.</p>

<h2 id="mentiuni">Ce are voie să scrie pe etichetă fiecare</h2>
<p>Pe un magneziu pot apărea mențiuni de sănătate oficiale; pe o ashwagandha, niciuna. Lista permisă este în ${REG} și ține de nutrient, nu de marcă.</p>
<p>Pentru magneziu, textele oficiale sunt, printre altele: „Magneziul contribuie la reducerea oboselii și extenuării”, „Magneziul contribuie la funcționarea normală a sistemului nervos” și „Magneziul contribuie la funcționarea normală a sistemului muscular”. Condiția: doza zilnică să aducă cel puțin 15% din VNR. La <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat Prime Health</a>, 3 capsule pe zi aduc aproximativ 64,5% din VNR, deci condiția e îndeplinită.</p>
<p>Pentru ashwagandha, lista nu conține nicio frază. Ce există sunt studii, cu limite: o meta-analiză a 13 studii randomizate, cu 599 de participanți, a găsit în medie rezultate mai bune la teste de efort față de placebo, dar intervalul de predicție a inclus zero, adică un studiu nou poate să nu găsească nicio diferență (${pubmed('42356302', 'Li și colab., 2026')}).</p>

<h2 id="eticheta">Ce primești dintr-o capsulă</h2>
<p>Cele două flacoane au același număr de capsule, dar se citesc diferit: la magneziu cauți procentul din VNR, la ashwagandha miligramele de extract și standardizarea.</p>
${table(['Ce scrie pe etichetă', 'Ashwagandha KSM-66® – 80 capsule', 'Magneziu bisglicinat 300 mg – 80 de capsule'], [
  ['Per capsulă', '500 mg extract KSM-66® din rădăcină, standardizat la 5% withanolide', '300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat'],
  ['Doza', 'doza zilnică de pe etichetă; o porție = o capsulă', '3 capsule pe zi sau cum recomandă specialistul'],
  ['Cu sau fără mâncare', 'cu sau fără alimente', 'cu sau fără alimente (conform datelor produsului)'],
  ['Cât ține flaconul', '80 de porții', 'aproximativ 26 de zile'],
  ['Atenționări', 'nu depăși doza; medicul în sarcină, alăptare, afecțiuni, tratament', 'nu depăși 3 capsule pe zi; aceleași situații'],
])}
<p>Atenție la „300 mg”: este masa compusului, nu magneziul propriu-zis. Cum citești rând cu rând o astfel de etichetă am arătat în ghidul <a href="/blogs/news/magneziu-bisglicinat-rezultate-30-de-zile">Magneziu bisglicinat: cum îl iei și ce scrie pe etichetă</a>.</p>

<h2 id="impreuna">Se pot lua împreună?</h2>
<p>Etichetele celor două produse nu interzic să le iei în aceeași zi: sunt ingrediente diferite, fiecare cu doza lui. Ce nu faci este să depășești doza vreuneia sau să aduni mai multe produse cu același ingredient.</p>
<p>Studiile care le testează împreună sunt puține. Unul recent, pe 103 adulți activi, a comparat două săptămâni cu un amestec de dimineață (600 mg ashwagandha și 300 mg Rhodiola rosea), un amestec de seară (magneziu L-treonat, cu 145 mg de magneziu, L-teanină și apigenină), ambele sau placebo; schimbările din chestionare au apărut mai ales în grupul cu amestecul de dimineață, nu la cei care le-au luat pe amândouă (${pubmed('42829807', 'Mastrofini și colab., 2026')}). Limitele: produse cu mai multe ingrediente, altă formă de magneziu și doar 14 zile.</p>
<p>Ce verifici înainte de a le combina:</p>
<ul>
  <li><strong>Tratamente și afecțiuni.</strong> Ambele etichete cer avizul medicului. La ashwagandha lista e mai lungă: o recenzie de siguranță numește ca grupuri cu risc femeile însărcinate, persoanele cu boli de tiroidă și pe cele cu ficatul sau rinichii afectați (${pubmed('41454545', 'Li și colab., 2025')}).</li>
  <li><strong>Tiroida.</strong> Într-un studiu pe 50 de adulți cu TSH crescut, 600 mg de extract pe zi, timp de 8 săptămâni, au modificat TSH, T3 și T4 față de placebo (${pubmed('28829155', 'Sharma și colab., 2018')}). Cu o boală de tiroidă, nu o iei fără medic.</li>
  <li><strong>Ficatul.</strong> O recenzie a strâns 25 de pacienți cu afectare hepatică pusă pe seama ashwagandha, apărută de regulă după câteva săptămâni; cei mai mulți și-au revenit după oprire (${pubmed('42367407', 'McIntyre și colab., 2026')}).</li>
</ul>
<p>Ora din zi nu e fixată pe niciuna dintre etichete. Pentru magneziu, detaliile sunt în articolul <a href="/blogs/news/magneziu-seara-somn-il-iei-doza">Magneziu seara sau dimineața</a>.</p>

<h2 id="cum-alegi">Cum alegi, pe situații</h2>
<p>Alegi după ce îți lipsește și după situația ta medicală, nu după ce e la modă.</p>
${table(['Situația ta', 'De unde începi', 'De ce'], [
  ['Mănânci rar semințe, nuci, leguminoase, cereale integrale', 'magneziu', 'completezi un nutrient cu valoare de referință'],
  ['Vrei un extract de ashwagandha cu standardizare declarată', 'Ashwagandha KSM-66®', '500 mg extract din rădăcină, 5% withanolide'],
  ['Ești însărcinată sau alăptezi', 'niciunul fără medic', 'atenționarea de pe ambele etichete'],
  ['Ai o boală de tiroidă, de ficat sau una autoimună', 'fără ashwagandha până vorbești cu medicul', 'grupuri cu risc în recenziile de siguranță'],
])}
<p>Dacă vrei să compari două forme de magneziu între ele, vezi <a href="/blogs/news/magneziu-bisglicinat-vs-citrat">Magneziu bisglicinat sau citrat</a>. Restul gamei este în colecția <a href="/collections/prime-health">Prime Health</a>.</p>

${productBox(ASH, 'Extract KSM-66® din rădăcină, 500 mg pe capsulă, standardizat la 5% withanolide, în capsule vegetale din celuloză. 80 de capsule în flacon.', 'Vezi Ashwagandha KSM-66')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ashwagandha sau magneziu?</h3>
<p>Nu sunt variante ale aceluiași supliment. Magneziul este un mineral esențial, cu valoare de referință și mențiuni autorizate în UE; ashwagandha este un extract de plantă fără nicio mențiune autorizată.</p>
<h3>Ashwagandha sau magneziu bisglicinat?</h3>
<p>Magneziul bisglicinat completează aportul de magneziu: la produsul nostru, 3 capsule pe zi aduc aproximativ 64,5% din VNR. <a href="/products/ashwagandha-ksm-66">Ashwagandha KSM-66®</a> aduce 500 mg de extract pe capsulă și nu acoperă niciun necesar.</p>
<h3>Se pot lua ashwagandha și magneziu împreună?</h3>
<p>Etichetele nu interzic asta, fiecare în doza lui. Dacă ai o afecțiune, iei medicamente, ești însărcinată sau alăptezi, întrebi medicul înainte, mai ales pentru ashwagandha.</p>
<h3>Care dintre ele are mențiuni de sănătate autorizate?</h3>
<p>Doar magneziul. De exemplu: „Magneziul contribuie la reducerea oboselii și extenuării”, cu condiția ca doza zilnică să aducă cel puțin 15% din VNR. Pentru ashwagandha, Regulamentul (UE) nr. 432/2012 nu conține nicio mențiune.</p>
<h3>Când se iau, dimineața sau seara?</h3>
<p>Niciuna dintre etichete nu impune o oră; amândouă se pot lua cu sau fără alimente. Alege un moment pe care îl poți păstra zilnic.</p>`;

const SOURCES = sources([
  src('Li X, Li H, Yao S, Hou Y, Chi A. Effects of Withania somnifera (Ashwagandha) Supplementation on Exercise Performance: A Systematic Review and Three-Level Meta-Analysis. Nutrients. 2026;18(12):1915.', '42356302', '10.3390/nu18121915'),
  src('Mastrofini GF și colab. Modulating stress and sleep through a multi-compound dietary supplement: a randomized, double-blind, placebo-controlled trial. J Int Soc Sports Nutr. 2026;23(1):2740227.', '42829807', '10.1080/15502783.2026.2740227'),
  src('Li L și colab. Evaluating the Safety of Ashwagandha as a Food Additive: A Focus on Reproductive, Thyroid, and Immune System Effects. Phytother Res. 2026;40(8):4862-4879 (online 2025).', '41454545', '10.1002/ptr.70157'),
  src('McIntyre D și colab. Ashwagandha (Withania somnifera)-Associated Liver Injury: A Scoping Review of Clinical Characteristics and Safety Considerations. Cureus. 2026;18(5):e109764.', '42367407', '10.7759/cureus.109764'),
  src('Sharma AK, Basu I, Singh S. Efficacy and Safety of Ashwagandha Root Extract in Subclinical Hypothyroid Patients: A Double-Blind, Randomized Placebo-Controlled Trial. J Altern Complement Med. 2018;24(3):243-248.', '28829155', '10.1089/acm.2017.0183'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'ashwagandha-ksm-66-beneficii', title: 'Ashwagandha KSM-66: ce este, cum se ia și ce spun studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ashwagandha-ksm-66-bucatarie-16x9.jpg?v=1795907034', summary: 'Extractul din rădăcină, eticheta, cum se ia și cine întreabă medicul.' },
  { handle: 'magneziu-bisglicinat-cum-iti-dai-seama-daca', title: 'Magneziu bisglicinat: ce este, cum îl iei și cui i se potrivește', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cum-iti-dai-seama-daca-magneziul-bisglicinat-este-bun-pentru-tine-1773403893180_d8fa5520-dd4e-4ae6-8995-bfb62c2ad031.png?v=1794568598', summary: 'Magneziu legat de glicină: ce înseamnă și cum citești doza.' },
]);

const META = {
  handle: 'ashwagandha-sau-magneziu-bisglicinat',
  title: 'Ashwagandha sau magneziu bisglicinat: diferențe și cum alegi',
  seoTitle: 'Ashwagandha sau magneziu bisglicinat: ce alegi',
  seoDesc: 'Ashwagandha sau magneziu bisglicinat: una e plantă, celălalt mineral cu mențiuni autorizate. Ce scrie pe etichete, dacă se iau împreună și cum alegi.',
  summary: 'Ashwagandha și magneziul bisglicinat nu sunt variante ale aceluiași supliment: magneziul este un mineral esențial, cu valoare de referință și mențiuni autorizate în UE, iar ashwagandha este un extract de plantă fără nicio mențiune autorizată. Alegi după alimentație și după situația medicală; etichetele nu interzic să le iei în aceeași zi.',
  keyword: 'ashwagandha sau magneziu bisglicinat',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:comparatie:ashwagandha-sau-magneziu-bisglicinat'],
  imageAlt: '',
  intrebariRadar: ['Ashwagandha sau magneziu?', 'Ashwagandha sau magneziu bisglicinat?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'relax', 'anxiet', 'cortizol', 'calm', 'adormi', 'adaptogen', 'vitalit', 'face efect'], ['somn', 'stres', 'relax', 'beneficii']);
