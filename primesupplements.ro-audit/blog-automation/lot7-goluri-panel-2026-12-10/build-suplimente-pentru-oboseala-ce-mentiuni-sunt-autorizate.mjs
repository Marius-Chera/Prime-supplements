// Lotul 7 (10.12.2026), extindere, nr. 44: articol NOU. Căutări Google: „suplimente pentru oboseală”, „suplimente pentru oboseală și epuizare”.
// Handle verificat azi în Admin API: nu există. Unghi: DOAR lista mențiunilor autorizate „contribuie la reducerea oboselii și extenuării”,
//   condiția de 15% VNR verificată pe etichetele noastre și când mergi la medic. Nimic despre boli, oboseală de durată ca diagnostic sau cure.
// Anti-dublură (citite azi): semne-deficit-magneziu-sa-urmaresti, magneziu-sportivi-cat-iei-eticheta, multivitamine-plicuri-alegi-formula-zilnica,
//   vitamina-c-sportivi-doza-ce-spune-ue, vitamina-c-fierul-iei-impreuna: fiecare tratează un singur nutrient sau un produs; aici doar legate.
//   Articolele vechi cu „oboseală” în titlu (spirulină, taurină, ovăz) sunt nepublicate. Nu există articol publicat sau programat pe această căutare.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   magneziu-bisglicinat-80-caps: 300 mg magneziu bisglicinat (21,52% VNR pe capsulă, declarat) + 100 mg magneziu malat; 3 capsule pe zi
//     (aprox. 64,5% VNR, cum scrie pagina produsului); capsulă vegetală; 80 capsule = aprox. 26 de zile.
//   vitamin-c-1000-80-caps: 1000 mg acid ascorbic (1250% VNR), o capsulă pe zi, în timpul mesei; pentru adulți.
//   daily-vitamin-formula (30 de plicuri, 5 tablete + 1 capsulă): vitamina C 650 mg (812,5%), B2 18,6 mg (1329%), niacină 93 mg (581%),
//     acid pantotenic 93 mg (1550%), B6 19,6 mg (1400%), acid folic 370 µg (185%), B12 23 µg (920%), fier 7 mg (50%), magneziu 30 mg (8% – sub prag);
//     un plic pe zi, în timpul mesei, de preferință dimineața; nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.
//   potassium-complex-80-caps: 240 mg magneziu (63,9% VNR) la 3 capsule pe zi.
// VNR (Reg. 1169/2011, anexa XIII), reconfirmate din procentele de pe etichete: magneziu 375 mg, vitamina C 80 mg, fier 14 mg, acid folic 200 µg,
//   niacină 16 mg, acid pantotenic 6 mg, riboflavină 1,4 mg, B6 1,4 mg, B12 2,5 µg. Pragul de 15% este calcul.
// Mențiuni (Reg. 432/2012, text RO citit azi de pe publications.europa.eu, CELEX 32012R0432): „… contribuie la reducerea oboselii și extenuării”
//   apare la 9 nutrienți: magneziu, fier, folat, niacină, acid pantotenic, riboflavină, vitamina B6, vitamina B12, vitamina C. Condiția: „cel puțin
//   o sursă de…”. Cafeina/cofeina nu apare în regulament.
// Studii recitite azi (esummary + rezumat): 31963141 (Tardy 2020; 4 din 5 autori angajați Sanofi – spus în text), 17172008 (Nielsen 2006),
//   8623000 (Levine 1996), 31055680 (Sim 2019). Neverificat azi și nefolosit: limita maximă EFSA pentru vitamina B6.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const MG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };
const DVF = { handle: 'daily-vitamin-formula', title: 'Daily Vitamin Formula – vitamine și minerale, 30 de plicuri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH321.jpg?v=1794829000' };

const SHORT = shortBox([
  'Nouă nutrienți au în UE mențiunea „contribuie la reducerea oboselii și extenuării”: magneziul, fierul, vitamina C, folatul, niacina, acidul pantotenic, riboflavina, vitaminele B6 și B12.',
  'Mențiunea se aplică doar dacă doza zilnică de pe etichetă aduce cel puțin 15% din valoarea nutrițională de referință.',
  'Ea descrie rolul normal al nutrientului; nu promite mai multă energie și nu spune nimic despre boli.',
  'Oboseala care nu trece cu somn și pauză se discută cu medicul, nu cu un flacon.',
]);

const BODY = `<p><strong>La suplimente pentru oboseală, în UE sunt nouă nutrienți care au mențiunea de sănătate autorizată „contribuie la reducerea oboselii și extenuării”: magneziul, fierul, vitamina C, folatul, niacina, acidul pantotenic, riboflavina și vitaminele B6 și B12. Mențiunea se aplică doar dacă doza zilnică aduce cel puțin 15% din valoarea de referință. Pentru oboseala care nu trece, mergi la medic.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente cu vitamine și minerale. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice flacon.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#mentiuni">Ce mențiuni sunt autorizate pentru oboseală</a></li>
  <li><a href="#conditie">Condiția: 15% din valoarea de referință, pe doza zilnică</a></li>
  <li><a href="#ce-nu-spune">Ce nu spune mențiunea</a></li>
  <li><a href="#sportivi">Oboseala la cine se antrenează</a></li>
  <li><a href="#cum-iei">Cum iei produsele, după etichetă</a></li>
  <li><a href="#medic">Când mergi la medic</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="mentiuni">Ce mențiuni sunt autorizate pentru oboseală</h2>
<p>Suplimentele pentru oboseală pot folosi o singură formulare autorizată, aceeași pentru nouă nutrienți. Textul oficial din ${REG} este:</p>
<ul>
  <li>„Magneziul contribuie la reducerea oboselii și extenuării.”</li>
  <li>„Fierul contribuie la reducerea oboselii și extenuării.”</li>
  <li>„Vitamina C contribuie la reducerea oboselii și extenuării.”</li>
  <li>„Folatul contribuie la reducerea oboselii și extenuării.”</li>
  <li>„Niacina contribuie la reducerea oboselii și extenuării.”</li>
  <li>„Acidul pantotenic contribuie la reducerea oboselii și extenuării.”</li>
  <li>„Riboflavina contribuie la reducerea oboselii și extenuării.”</li>
  <li>„Vitamina B6 contribuie la reducerea oboselii și extenuării.”</li>
  <li>„Vitamina B12 contribuie la reducerea oboselii și extenuării.”</li>
</ul>
<p>Atât. Cafeina, taurina, plantele și aminoacizii nu au o astfel de mențiune în regulament, oricât de des apar în produsele „pentru energie”.</p>

<h2 id="conditie">Condiția: 15% din valoarea de referință, pe doza zilnică</h2>
<p>Un produs poate purta mențiunea doar dacă este cel puțin „sursă de” acel nutrient, adică doza zilnică de pe etichetă aduce minimum 15% din valoarea nutrițională de referință (VNR) din ${REG1169}. Tabelul arată pragul și ce scrie pe etichetele noastre.</p>
${table(['Nutrient', 'VNR pe zi', 'Prag de 15% (calcul)', 'Pe etichetele noastre, la doza zilnică'], [
  ['Magneziu', '375 mg', '56,25 mg', 'Magneziu bisglicinat: aproximativ 64,5% VNR la 3 capsule; Potassium Complex: 240 mg (63,9% VNR)'],
  ['Vitamina C', '80 mg', '12 mg', 'Vitamina C 1000 mg: 1000 mg (1250% VNR); Daily Vitamin Formula: 650 mg'],
  ['Fier', '14 mg', '2,1 mg', 'Daily Vitamin Formula: 7 mg (50% VNR)'],
  ['Folat (acid folic)', '200 µg', '30 µg', 'Daily Vitamin Formula: 370 µg (185% VNR)'],
  ['Niacină', '16 mg', '2,4 mg', 'Daily Vitamin Formula: 93 mg (581% VNR)'],
  ['Acid pantotenic', '6 mg', '0,9 mg', 'Daily Vitamin Formula: 93 mg (1550% VNR)'],
  ['Riboflavină (B2)', '1,4 mg', '0,21 mg', 'Daily Vitamin Formula: 18,6 mg (1329% VNR)'],
  ['Vitamina B6', '1,4 mg', '0,21 mg', 'Daily Vitamin Formula: 19,6 mg (1400% VNR)'],
  ['Vitamina B12', '2,5 µg', '0,375 µg', 'Daily Vitamin Formula: 23 µg (920% VNR)'],
])}
<p>Un detaliu care arată de ce citești cifra, nu fața ambalajului: un plic de Daily Vitamin Formula are 30 mg de magneziu, adică 8% din VNR. Pentru magneziu, plicul este sub prag, deci mențiunea despre oboseală vine acolo de la vitamine și de la fier, nu de la magneziu.</p>

${productBox(MG, 'Două forme de magneziu în capsulă vegetală: 300 mg magneziu bisglicinat (21,52% VNR pe capsulă) și 100 mg magneziu malat. Doza de pe etichetă: 3 capsule pe zi.', 'Vezi Magneziul bisglicinat')}

<h2 id="ce-nu-spune">Ce nu spune mențiunea</h2>
<p>Mențiunea spune că nutrientul contribuie la o funcție normală a organismului; nu spune că mai mult înseamnă mai puțină oboseală și nu spune nimic despre vreo boală. Dacă mănânci variat și aportul tău este deja suficient, un supliment în plus nu are ce să adauge.</p>
<ul>
  <li><strong>Vitamine și minerale, în general.</strong> O recenzie narativă leagă vitaminele B, vitamina C, fierul, magneziul și zincul de manifestările oboselii care pot apărea când aportul lor nu este adecvat (${pubmed('31963141', 'Tardy și colab., 2020')}). Limita: nu este o analiză sistematică, iar patru dintre cei cinci autori erau angajați ai unei companii farmaceutice.</li>
  <li><strong>Magneziu.</strong> O recenzie despre magneziu și efort notează că suplimentarea nu a îmbunătățit performanța fizică la persoanele active cu aport adecvat și că un aport sub 260 mg pe zi la bărbați și sub 220 mg pe zi la femei poate duce, la sportivi, la un deficit (${pubmed('17172008', 'Nielsen și Lukaski, 2006')}).</li>
  <li><strong>Vitamina C.</strong> Într-un studiu pe 7 voluntari internați 4–6 luni, plasma s-a saturat complet la 1000 mg pe zi, iar la doze unice de 500 mg sau mai mari absorbția a scăzut și surplusul s-a eliminat (${pubmed('8623000', 'Levine și colab., 1996')}).</li>
</ul>

<h2 id="sportivi">Oboseala la cine se antrenează</h2>
<p>La cine merge la sală, oboseala vine cel mai des din program, nu din lipsa unui supliment: prea multe antrenamente grele la rând, somn scurt, prea puține calorii sau prea puțini carbohidrați într-o perioadă de dietă.</p>
<p>Fierul merită o mențiune separată, pentru că nu se ia „după ureche”. O recenzie despre fier la sportivi arată că deficitul este găsit la aproximativ 15–35% dintre sportive și la 5–11% dintre sportivi, în grupurile studiate (${pubmed('31055680', 'Sim și colab., 2019')}). Un deficit se confirmă doar prin analize cerute de medic, iar tot medicul decide doza. Cum se combină fierul cu vitamina C am explicat în <a href="/blogs/news/vitamina-c-fierul-iei-impreuna">fierul se ia cu vitamina C</a>.</p>
<p>Pentru magneziu, semnele sunt nespecifice; le-am descris în <a href="/blogs/news/semne-deficit-magneziu-sa-urmaresti">semne de deficit de magneziu</a>.</p>

<h2 id="cum-iei">Cum iei produsele, după etichetă</h2>
<p>Fiecare produs are doza lui zilnică pe etichetă și nu se depășește; două produse cu același nutrient se adună.</p>
<ul>
  <li><a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat 300 mg</a>: 3 capsule pe zi; un flacon de 80 de capsule ajunge aproximativ 26 de zile. Cum citești forma și procentul din VNR: <a href="/blogs/news/magneziu-sportivi-cat-iei-eticheta">magneziul la sportivi</a>.</li>
  <li><a href="/products/vitamin-c-1000-80-caps">Vitamina C 1000 mg</a>: o capsulă pe zi, de preferat în timpul mesei.</li>
  <li><a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a>: un plic pe zi (5 tablete și o capsulă), în timpul mesei, de preferință dimineața. Eticheta nu îl recomandă copiilor și femeilor în perioada de sarcină sau alăptare.</li>
</ul>
<p>Dacă iei plicul și capsula de vitamina C în aceeași zi, ajungi la 1650 mg de vitamina C (calcul din etichete); de obicei nu ai de ce. Alege un singur produs pentru fiecare nutrient. Criteriile pentru un complex zilnic sunt în ghidul <a href="/blogs/news/multivitamine-plicuri-alegi-formula-zilnica">multivitamine în plicuri</a>.</p>

<h2 id="medic">Când mergi la medic</h2>
<p>Mergi la medicul de familie dacă oboseala nu trece după câteva nopți de somn bun și câteva zile de pauză, dacă apare fără un motiv clar sau dacă vine împreună cu alte semne. Un supliment nu este un test și nu înlocuiește un consult.</p>
<p>Spune-i medicului ce suplimente iei deja, cu dozele de pe etichetă. La fel procedezi dacă ești însărcinată, alăptezi sau urmezi un tratament: întrebi înainte să începi.</p>

${productBox(DVF, 'Un plic pe zi: 12 vitamine și 8 minerale cu procentul din VNR declarat, printre care vitamina C 650 mg, vitamina B12 23 µg, acid folic 370 µg și fier 7 mg. 30 de plicuri.', 'Vezi Daily Vitamin Formula')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente pentru oboseală au mențiuni autorizate?</h3>
<p>Cele care aduc, la doza zilnică, cel puțin 15% din VNR pentru magneziu, fier, vitamina C, folat, niacină, acid pantotenic, riboflavină, vitamina B6 sau vitamina B12. Pentru fiecare, mențiunea este „contribuie la reducerea oboselii și extenuării”.</p>
<h3>Ce suplimente iei pentru oboseală și epuizare?</h3>
<p>Întâi verifici somnul, mâncarea și programul de antrenament. Dacă aportul din alimentație este mic, alegi un produs cu unul dintre cei nouă nutrienți, în doza de pe etichetă. Dacă starea de epuizare persistă, mergi la medic.</p>
<h3>Magneziul are mențiune pentru oboseală?</h3>
<p>Da: „Magneziul contribuie la reducerea oboselii și extenuării”. Se aplică doar produselor care aduc cel puțin 56,25 mg de magneziu pe doza zilnică, adică 15% din VNR.</p>
<h3>Cafeina are o mențiune autorizată pentru oboseală?</h3>
<p>Nu. Cafeina nu apare în lista mențiunilor de sănătate permise în UE, deci un produs cu cafeină nu are voie să promită un efect asupra oboselii.</p>
<h3>Pot lua magneziu și multivitamine în aceeași zi?</h3>
<p>Da, fiecare în doza de pe eticheta lui. Aduni cantitățile pentru nutrienții care apar în ambele produse și nu depășești dozele recomandate.</p>

<p>Restul gamei este în colecția <a href="/collections/vitamine-si-minerale">vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Tardy AL și colab. Vitamins and Minerals for Energy, Fatigue and Cognition: A Narrative Review of the Biochemical and Clinical Evidence. Nutrients. 2020;12(1):228.', '31963141', '10.3390/nu12010228'),
  'Nielsen FH, Lukaski HC. Update on the relationship between magnesium and exercise. Magnes Res. 2006;19(3):180-9. <a href="https://pubmed.ncbi.nlm.nih.gov/17172008/" rel="noopener">PubMed 17172008</a>',
  src('Levine M și colab. Vitamin C pharmacokinetics in healthy volunteers: evidence for a recommended dietary allowance. Proc Natl Acad Sci U S A. 1996;93(8):3704-9.', '8623000', '10.1073/pnas.93.8.3704'),
  src('Sim M și colab. Iron considerations for the athlete: a narrative review. Eur J Appl Physiol. 2019;119(7):1463-1478.', '31055680', '10.1007/s00421-019-04157-y'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'semne-deficit-magneziu-sa-urmaresti', title: 'Semne de deficit de magneziu: ce să urmărești', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-semne-deficit-magneziu-sa-urmaresti.jpg?v=1794571443', summary: 'Semnele sunt nespecifice; deficitul se confirmă cu medicul și cu analize.' },
  { handle: 'multivitamine-plicuri-alegi-formula-zilnica', title: 'Multivitamine în plicuri: cum alegi o formulă zilnică', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-multivitamine-plicuri-alegi-formula-zilnica-din-sedinta-foto-produse-prime-health-instant-oats-gantera-2.jpg?v=1793885801', summary: 'Compari cantitatea și procentul din VNR pentru fiecare nutrient, forma și alergenii.' },
]);

const META = {
  handle: 'suplimente-pentru-oboseala-ce-mentiuni-sunt-autorizate',
  title: 'Suplimente pentru oboseală: ce mențiuni sunt autorizate în UE',
  seoTitle: 'Suplimente pentru oboseală: ce mențiuni sunt autorizate',
  seoDesc: 'Suplimente pentru oboseală și epuizare: cei 9 nutrienți cu mențiune autorizată în UE, pragul de 15% din VNR pe etichetă și când mergi la medic.',
  summary: 'În UE, nouă nutrienți au mențiunea autorizată „contribuie la reducerea oboselii și extenuării”: magneziul, fierul, vitamina C, folatul, niacina, acidul pantotenic, riboflavina și vitaminele B6 și B12, doar dacă doza zilnică aduce cel puțin 15% din valoarea de referință. Oboseala care nu trece se discută cu medicul.',
  keyword: 'suplimente pentru oboseală',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:mentiuni-autorizate:suplimente-oboseala'],
  imageAlt: '',
  intrebariRadar: [
    'suplimente pentru oboseală',
    'suplimente pentru oboseală și epuizare',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'oboseală cronică', 'oboseala cronică', 'burnout', 'anemi', 'depresi', 'energie rapidă', 'sursă de energie', 'combate oboseala', 'scapi de oboseală'], ['cel mai bun', 'scapi', 'combate', 'energie']);
