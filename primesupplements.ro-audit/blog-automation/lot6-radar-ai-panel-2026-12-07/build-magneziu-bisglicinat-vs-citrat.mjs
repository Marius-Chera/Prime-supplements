// Lotul 6 (7.12.2026), C1 din seo/RADAR-AI-PANEL-ACOPERIRE-2026-12-07.md §4: RESCRIERE de la zero pe handle-ul EXISTENT
// magneziu-bisglicinat-vs-citrat (ciornă ascunsă din 13.10.2026, gid://shopify/Article/1025257275767, niciodată publicată, fără imagine).
// Întrebarea din panel: „Magneziu bisglicinat sau citrat?”.
// De ce era ciornă: una dintre cele 12 „Suggested new articles” din applied/blog-consolidation-summary.md (rândul 59), create ca ciorne
//   pe 13.10; publicarea a rămas la decizia D27 din SETARI-VANZARI-2026-10-16.md (rândul 666: „magneziu-bisglicinat-vs-citrat după D6”).
//   Nu există decizie a proprietarului împotriva temei. URL-ul dă 404 fără redirect (7.12); pe 29.11 doar un link intern spre el a fost
//   mutat spre magneziu-bisglicinat-cum-iti-dai-seama-daca (JURNAL.md rândul 2841) – de refăcut după publicare.
// Ce s-a scos din ciorna veche: citările „(Sursa [n])”, limita EFSA de 250 mg/zi (neverificată azi pe textul oficial), cifrele din
//   textul integral Pajuelo neaflate în rezumat (AUC), tonul „pentru somn”, linkul EUR-Lex vechi, lipsa structurii din brief.
// Anti-dublare: magneziu-bisglicinat-rezultate-30-de-zile are deja secțiunea „bisglicinat, oxid sau citrat: ce spun studiile” și citirea
//   etichetei; magneziu-bisglicinat-cum-iti-dai-seama-daca explică forma. Aici: alegerea practică între CELE DOUĂ produse (doză, capsule,
//   masă, toleranță, situații), cu studiile doar pe scurt și link spre celelalte.
// Fapte de produs (Admin API, doar citire, 7.12.2026, ambele ACTIVE):
//   magneziu-bisglicinat-80-caps „Magneziu bisglicinat 300 mg – 80 de capsule”: per capsulă 300 mg magneziu bisglicinat (21,52% VNR) +
//     100 mg magneziu malat + 5 mg extract de bambus + 300 mg făină de orez; capsulă vegetală; 3 capsule/zi (64,56% VNR, calcul);
//     80 capsule ≈ 26 de zile; cu sau fără alimente („conform datelor produsului”); gama Prime Health.
//     Mențiuni pe pagină: sistem muscular, sistem nervos, sănătate psihică.
//   magnesium-citrate-80-caps „Citrat de magneziu – 80 capsule”: complex de magneziu (citrat + carbonat) 1095 mg/capsulă, din care
//     225 mg magneziu (60% VNR); 2 capsule/zi = 450 mg (120% VNR); 40 de porții; preferabil în timpul mesei; capsulă din gelatină;
//     nu sub 18 ani, sarcină, alăptare. Mențiuni pe pagină: oboseală și extenuare, sistem nervos, sinteza proteinelor.
//   VNR magneziu 375 mg (pagina produsului; Reg. 1169/2011). 242 mg = 375 × 64,56% (calcul, marcat ca atare în text).
// NEFOLOSIT (contradicție pe site): numărul notificării la bisglicinat – descrierea spune „C.R.S.P. Cluj, AC nr. 4637/2024”,
//   metafield-urile spun „AC 4820 din 04.09.2024”.
// Studii verificate azi, 7.12.2026 (efetch rezumat): 34111673 (Pardo 2021, și în SURSE-PUBMED.md), 14596323 (Walker 2003),
//   39770988 (Pajuelo 2024; + text integral PMC11677548 pentru doza unică de 375 mg, „stomach heaviness” la bisglicinat și tranzit
//   accelerat la citrat, finanțare de la producătorul formei microîncapsulate), 40918053 (Schuster 2025; + PMC12412596 pentru
//   893 mg bisglicinat = 125 mg magneziu pe capsulă, 2 capsule cu 30–60 min înainte de culcare, 93% fără efecte adverse).
//   Din bibliotecă: 7815675 (Schuette 1994), 17172008 (Nielsen și Lukaski 2006).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const BG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };
const CIT = { handle: 'magnesium-citrate-80-caps', title: 'Citrat de magneziu – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNESIUM_80caps_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Bisglicinatul și citratul sunt amândouă forme organice de magneziu; niciuna nu iese clar câștigătoare.',
  'Citratul are mai multe date despre absorbție; bisglicinatul se alege mai ales pentru toleranța digestivă.',
  'Compari produsele după magneziul pe zi și procentul din VNR, nu după miligramele compusului.',
  'La noi: Magneziu bisglicinat Prime Health aduce 64,56% din VNR la 3 capsule pe zi, Citratul de magneziu 120% din VNR la 2 capsule pe zi.',
]);

const BODY = `<p><strong>Între magneziu bisglicinat și citrat nu există un câștigător clar: amândouă sunt forme organice, absorbite mai bine decât oxidul. Citratul are mai multe date despre absorbție și, de obicei, mai mult magneziu pe capsulă. Bisglicinatul se alege mai ales când citratul îți deranjează stomacul. Contează cât magneziu primești pe zi și cum îl tolerezi.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv ambele forme de magneziu din acest articol. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice flacon.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Magneziu bisglicinat sau citrat: răspunsul scurt</a></li>
  <li><a href="#diferente">Ce diferă între bisglicinat și citrat</a></li>
  <li><a href="#eticheta">Cât magneziu primești pe zi din fiecare</a></li>
  <li><a href="#studii">Ce arată studiile care le compară</a></li>
  <li><a href="#toleranta">Stomacul: unde se simte diferența</a></li>
  <li><a href="#cum-alegi">Cum alegi, pe situații</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Magneziu bisglicinat sau citrat: răspunsul scurt</h2>
<p>Alegi citratul dacă vrei mai mult magneziu în mai puține capsule și îl tolerezi bine; alegi bisglicinatul dacă ai stomacul sensibil sau vrei o doză mai mică, împărțită în mai multe capsule.</p>
<p>O recenzie sistematică pe 14 studii a concluzionat că formele organice par mai biodisponibile decât cele anorganice și că toate suplimentele de magneziu pot menține nivelurile normale la persoanele sănătoase, fără deficit (${pubmed('34111673', 'Pardo și colab., 2021')}).</p>

${productBox(BG, 'Două forme în fiecare capsulă vegetală: 300 mg magneziu bisglicinat (21,52% VNR) și 100 mg magneziu malat. Doza de pe etichetă: 3 capsule pe zi.', 'Vezi Magneziu bisglicinat')}

<h2 id="diferente">Ce diferă între bisglicinat și citrat</h2>
<p>Diferența ține de ce este legat magneziul: de aminoacidul glicină la bisglicinat, de acidul citric la citrat. De aici vin deosebirile de mărime a capsulei, de doză și de toleranță.</p>
${table(['Criteriu', 'Magneziu bisglicinat', 'Citrat de magneziu'], [
  ['Ce este', 'magneziu legat de glicină (chelat)', 'sarea magneziului cu acidul citric'],
  ['Date despre absorbție', 'puține studii directe; unul mic, pe 12 pacienți', 'cele mai mari valori în sânge într-un studiu de 60 de zile'],
  ['Neplăcerea raportată mai des', 'senzație de greutate în stomac', 'tranzit intestinal accelerat'],
  ['În produsul nostru', 'cu magneziu malat, capsulă vegetală', 'cu carbonat de magneziu, capsulă din gelatină'],
])}
<p>Ce este forma chelată și cui i se potrivește am explicat separat, în articolul <a href="/blogs/news/magneziu-bisglicinat-cum-iti-dai-seama-daca">Magneziu bisglicinat: ce este și cum îl iei</a>.</p>

<h2 id="eticheta">Cât magneziu primești pe zi din fiecare</h2>
<p>Cele două produse ale noastre nu aduc aceeași cantitate de magneziu pe zi, iar asta contează mai mult decât forma. Pe etichetă cauți procentul din VNR (valoarea nutrițională de referință, 375 mg pe zi pentru magneziu, ${REG1169}), la doza zilnică.</p>
${table(['Ce compari', 'Magneziu bisglicinat Prime Health', 'Citrat de magneziu'], [
  ['Per capsulă', '300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat', '1095 mg complex de magneziu, din care 225 mg magneziu (60% VNR)'],
  ['Doza de pe etichetă', '3 capsule pe zi', '2 capsule pe zi'],
  ['Magneziu la doza zilnică', '64,56% din VNR, adică aproximativ 242 mg (calcul)', '450 mg, adică 120% din VNR'],
  ['Cum se ia', 'cu sau fără alimente', 'preferabil în timpul mesei'],
  ['Cât ține flaconul', '80 de capsule, aproximativ 26 de zile', '80 de capsule, 40 de zile'],
  ['Capsulă', 'vegetală', 'gelatină'],
  ['Atenționări pe etichetă', 'nu depăși 3 capsule pe zi', 'nu sub 18 ani, în sarcină sau alăptare; nu depăși 2 capsule pe zi'],
])}
<p>Atenție la o capcană: „300 mg” de pe <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat</a> este masa compusului, nu magneziul propriu-zis. La <a href="/products/magnesium-citrate-80-caps">Citratul de magneziu</a>, eticheta declară direct magneziul. Cum citești rând cu rând o astfel de etichetă am arătat în ghidul <a href="/blogs/news/magneziu-bisglicinat-rezultate-30-de-zile">Magneziu bisglicinat: cum îl iei și ce scrie pe etichetă</a>.</p>
<p>Ambele produse trec de pragul de 15% din VNR, deci pot purta mențiunile autorizate pentru magneziu din ${REG}. Mențiunile țin de mineral, nu de formă: „Magneziul contribuie la reducerea oboselii și extenuării”, „Magneziul contribuie la funcționarea normală a sistemului muscular” și „Magneziul contribuie la funcționarea normală a sistemului nervos”.</p>

<h2 id="studii">Ce arată studiile care le compară</h2>
<p>Comparațiile directe dintre bisglicinat și citrat sunt puține și mici, iar citratul iese ușor în față la absorbție.</p>
<ul>
  <li><strong>60 de zile, 46 de adulți sănătoși.</strong> La 300 mg de magneziu pe zi, citratul și chelatul cu aminoacizi s-au absorbit mai bine decât oxidul, iar citratul a dus la cele mai mari valori de magneziu în ser (${pubmed('14596323', 'Walker și colab., 2003')}). Limita: chelatul testat nu e descris ca bisglicinat.</li>
  <li><strong>O singură doză, 40 de voluntari.</strong> După 375 mg de magneziu, nivelul din plasmă a crescut semnificativ la 4 ore după citrat, dar nu și după bisglicinat (${pubmed('39770988', 'Pajuelo și colab., 2024')}). Limite: o singură doză, 6 ore de măsurători, iar studiul a fost finanțat de producătorul unei alte forme de magneziu.</li>
  <li><strong>12 pacienți cu o parte din intestin operată.</strong> Bisglicinatul s-a absorbit la fel ca oxidul pe tot grupul, mai bine la cei care absorbeau slab, și a fost mai bine tolerat (${pubmed('7815675', 'Schuette și colab., 1994')}).</li>
</ul>
<p>Despre bisglicinat se spune des că e „magneziul de seară”. Un studiu pe 155 de adulți cu somn slab a găsit, după 4 săptămâni cu 250 mg de magneziu din bisglicinat pe zi, o îmbunătățire modestă a unui scor de insomnie față de placebo; autorii descriu efectul ca mic (${pubmed('40918053', 'Schuster și colab., 2025')}). Studiul nu a comparat bisglicinatul cu citratul, iar magneziul nu are în UE o mențiune autorizată despre somn.</p>

<h2 id="toleranta">Stomacul: unde se simte diferența</h2>
<p>Diferența pe care o simți cel mai repede între cele două forme este digestivă: citratul poate grăbi tranzitul, iar bisglicinatul poate lăsa o senzație de greutate în stomac. În studiul cu doză unică de 375 mg, exact aceste două neplăceri au fost raportate mai des, fiecare la forma ei (${pubmed('39770988', 'Pajuelo și colab., 2024')}).</p>
<p>Ce faci practic, la sportivii cu care lucrăm:</p>
<ul>
  <li>iei citratul în timpul mesei, cum scrie pe etichetă, nu pe stomacul gol;</li>
  <li>împarți capsulele în două prize, dimineața și seara;</li>
  <li>dacă scaunele rămân moi, treci pe bisglicinat sau rămâi la o singură capsulă și întrebi medicul sau farmacistul.</li>
</ul>

<h2 id="cum-alegi">Cum alegi, pe situații</h2>
<p>Alegi după situația ta, nu după formă: câtă nevoie ai, cum reacționează stomacul și ce capsule accepți.</p>
${table(['Situația ta', 'Ce poți alege', 'De ce'], [
  ['Vrei cât mai puține capsule pe zi', 'Citrat de magneziu', '2 capsule aduc 450 mg de magneziu (120% VNR)'],
  ['Ai avut scaune moi de la magneziu', 'Magneziu bisglicinat', 'tranzitul accelerat a fost raportat la citrat, nu la bisglicinat'],
  ['Simți greutate în stomac după bisglicinat', 'Citrat de magneziu, la masă', 'senzația a fost raportată la bisglicinat'],
  ['Eviți gelatina', 'Magneziu bisglicinat', 'capsulă vegetală'],
  ['Ești însărcinată, alăptezi sau ai sub 18 ani', 'niciunul fără acordul medicului', 'atenționările de pe etichetă'],
])}
<p>Nu aștepta de la niciuna kilograme în plus la bară. O sinteză despre magneziu și efort arată că efortul intens poate crește necesarul cu 10–20%, dar suplimentarea nu a îmbunătățit performanța la cei cu aport adecvat (${pubmed('17172008', 'Nielsen și Lukaski, 2006')}). Detalii în articolul despre <a href="/blogs/news/magneziu-sportivi-necesar-pierderi-prin-transpiratie">magneziul la sportivi</a>. Restul mineralelor sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

${productBox(CIT, 'Complex de magneziu din citrat și carbonat: 225 mg magneziu pe capsulă (60% VNR), 2 capsule pe zi, preferabil în timpul mesei. 40 de porții.', 'Vezi Citratul de magneziu')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Magneziu bisglicinat sau citrat?</h3>
<p>Amândouă sunt forme organice și niciuna nu iese clar câștigătoare. Citratul are mai multe date despre absorbție și mai mult magneziu pe capsulă; bisglicinatul se alege mai ales pentru toleranța digestivă. Compară procentul din VNR la doza zilnică.</p>
<h3>Care se absoarbe mai bine, bisglicinatul sau citratul?</h3>
<p>În puținele studii directe, citratul a dus la valori mai mari de magneziu în sânge (${pubmed('14596323', 'Walker și colab., 2003')}). Studiile sunt mici, iar la persoanele sănătoase, fără deficit, toate formele mențin nivelurile normale (${pubmed('34111673', 'Pardo și colab., 2021')}).</p>
<h3>Care e mai blând cu stomacul?</h3>
<p>De regulă bisglicinatul: într-un studiu, tranzitul accelerat a fost raportat la citrat, iar la bisglicinat o senzație de greutate în stomac (${pubmed('39770988', 'Pajuelo și colab., 2024')}). Citratul luat la masă și în două prize se tolerează de obicei mai ușor.</p>
<h3>Când iau magneziul, dimineața sau seara?</h3>
<p>Etichetele noastre nu impun o oră: citratul se ia preferabil în timpul mesei, bisglicinatul cu sau fără alimente. Alege momentul în care nu uiți capsulele; regularitatea contează mai mult decât ora.</p>
`;

const SOURCES = sources([
  src('Pardo MR și colab. Bioavailability of magnesium food supplements: A systematic review. Nutrition. 2021;89:111294.', '34111673', '10.1016/j.nut.2021.111294'),
  `Walker AF și colab. Mg citrate found more bioavailable than other Mg preparations in a randomised, double-blind study. Magnes Res. 2003;16(3):183-91. <a href="https://pubmed.ncbi.nlm.nih.gov/14596323/" rel="noopener">PubMed 14596323</a>`,
  src('Pajuelo D și colab. Comparative Clinical Study on Magnesium Absorption and Side Effects After Oral Intake of Microencapsulated Magnesium Versus Other Magnesium Sources. Nutrients. 2024;16(24):4367.', '39770988', '10.3390/nu16244367'),
  src('Schuette SA, Lashner BA, Janghorbani M. Bioavailability of magnesium diglycinate vs magnesium oxide in patients with ileal resection. JPEN J Parenter Enteral Nutr. 1994;18(5):430-5.', '7815675', '10.1177/0148607194018005430'),
  src('Schuster J și colab. Magnesium Bisglycinate Supplementation in Healthy Adults Reporting Poor Sleep: A Randomized, Placebo-Controlled Trial. Nat Sci Sleep. 2025;17:2027-2040.', '40918053', '10.2147/NSS.S524348'),
  `Nielsen FH, Lukaski HC. Update on the relationship between magnesium and exercise. Magnes Res. 2006;19(3):180-9. <a href="https://pubmed.ncbi.nlm.nih.gov/17172008/" rel="noopener">PubMed 17172008</a>`,
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'magneziu-bisglicinat-rezultate-30-de-zile', title: 'Magneziu bisglicinat: cum îl iei și ce scrie pe etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-bisglicinat-bucatarie-16x9.jpg?v=1795907032', summary: 'Compus, magneziu și VNR: cum citești eticheta.' },
  { handle: 'magneziu-sportivi-necesar-pierderi-prin-transpiratie', title: 'Magneziu sportivi: necesar și pierderi prin transpirație', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-sportivi-necesar-pierderi-prin-transpiratie-din-sedinta-foto-sala-antrenament-biceps-gantera-1.jpg?v=1795755853', summary: 'Necesarul de magneziu la efort și pierderile prin transpirație.' },
]);

const META = {
  handle: 'magneziu-bisglicinat-vs-citrat',
  title: 'Magneziu bisglicinat sau citrat: diferențe și cum alegi',
  seoTitle: 'Magneziu bisglicinat sau citrat: ce formă alegi',
  seoDesc: 'Magneziu bisglicinat sau citrat: ce diferă, cât magneziu primești pe zi din fiecare, ce arată studiile despre absorbție și stomac și cum alegi.',
  summary: 'Între magneziu bisglicinat și citrat nu există un câștigător clar: amândouă sunt forme organice. Citratul are mai multe date despre absorbție și mai mult magneziu pe capsulă, iar bisglicinatul se alege mai ales pentru toleranța digestivă; compari procentul din VNR la doza zilnică.',
  keyword: 'magneziu bisglicinat sau citrat',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:comparatie:magneziu-bisglicinat-vs-citrat'],
  imageAlt: 'Sportiv în maiou Prime împingând la un aparat de presă pentru piept',
  intrebariRadar: ['Magneziu bisglicinat sau citrat?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'relax', 'anxiet', 'stres', 'cramp', 'insomnia ta', 'adormi'], ['somn', 'relax', 'stres']);
