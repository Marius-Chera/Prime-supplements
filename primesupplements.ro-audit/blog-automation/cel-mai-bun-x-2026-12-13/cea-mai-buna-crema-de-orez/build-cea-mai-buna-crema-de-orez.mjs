// 13.12.2026 – articolul #16 din calendarul „cel mai bun X” (BRIEF.md din folderul părinte), după modelul
//   blog-automation/cea-mai-buna-creatina-2026-12-13/. Programat pe 29.12.2026, 10:30 UTC.
// Unghi: criteriile + costul pe porție la cele 7 arome Prime Creamy Rice și la Instant Oat Cream. NU repetă
//   cum-alegi-crema-de-orez (pregelatinizarea), crema-de-orez-vs-ovaz-instant (înainte de antrenament),
//   crema-de-orez-cu-arome-cum-alegi (aromele pe etichetă), cum-se-prepara-crema-de-orez – doar le leagă.
// Fapte de produs: Admin API (descriere, custom.detalii_produs, status ACTIVE) și /products/<handle>.js, citite pe 13.12.2026.
//   Crema de orez este ALIMENT (nu supliment): fără mențiuni de sănătate; nu „sursă de carbohidrați”, nu „fără gluten”
//   (eticheta: poate conține urme de grâu). Instant Oat Cream: pe site lipsesc valorile nutriționale; tubul are 20 de porții.
// PMID verificate azi (get_article_metadata, rezumat citit): 28919842 (Kerksick 2017, ISSN nutrient timing),
//   24791919 (de Oliveira 2014), 33296453 (Musa-Veloso 2021 – autori de la PepsiCo/Quaker, spus ca limită),
//   18835944 (Atkinson 2008).
// Poza principală: ședința foto (sedinta-foto-sala-crema-de-orez-4.jpg), NU packshot; nefolosită ca imagine principală.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, REG1169, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
// Prețuri de vânzare din /products/<handle>.js, 13.12.2026 (fără preț tăiat).
const PRETURI = { natur: 60, arome65: 65, arome70: 70, ovaz: 65 };
const PORTII_OREZ = 22; // 22 de porții de 45 g pe tubul de 1 kg (etichetă)
const PORTII_OVAZ = 20; // 20 de porții pe tubul de 800 g (etichetă)
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const N = { handle: 'crema-de-orez-fara-aroma', title: 'Cremă de orez Prime Creamy Rice – fără aromă, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/3_7135988a-8c3d-41e7-893e-64e6da544bab.jpg?v=1794828955' };
const K = { handle: 'crema-de-orez-caramel-sarat', title: 'Cremă de orez Prime Creamy Rice – caramel sărat, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/2_eca46c98-8128-47b9-bd0a-569154ae236b.jpg?v=1794828956' };

const SHORT = shortBox([
  'Cea mai bună cremă de orez este cea pregelatinizată, care se prepară cu lichid rece, fără fierbere, și are pe etichetă gramele de glucide, proteine și fibre pe porție.',
  `Varianta fără aromă are un singur ingredient: făină de orez pregelatinizată (100%); aromele adaugă cacao, arome, sare și îndulcitori.`,
  `La prețurile din ${DATA}, porția de 45 g costă între ${lei(PRETURI.natur / PORTII_OREZ)} și ${lei(PRETURI.arome70 / PORTII_OREZ)}, după aromă.`,
  `Glicemia după masă depinde de procesare: la ovăzul instant, o meta-analiză nu a găsit diferențe față de cerealele rafinate (${pubmed('33296453', 'Musa-Veloso și colab., 2021')}).`,
]);

const BODY = `<p><strong>Cea mai bună cremă de orez este o cremă de orez pregelatinizată, cu lista de ingrediente scurtă și cu declarația nutrițională pe porție. Între două creme corecte, diferența reală o fac aroma, îndulcitorii și prețul pe porție, nu promisiunile de pe ambalaj.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propria cremă de orez, Prime Creamy Rice. Avem un interes în subiect, așa că în tabelele de mai jos sunt doar produsele noastre, cu prețul pe porție calculat la vedere, iar afirmațiile despre nutriție au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cea mai bună cremă de orez”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă porția: cremele noastre comparate</a></li>
  <li><a href="#orez-sau-ovaz">Cremă de orez sau cremă de ovăz instant</a></li>
  <li><a href="#pentru-cine">Care se potrivește, după cum o folosești</a></li>
  <li><a href="#ce-poti-astepta">Ce poți aștepta de la o cremă de orez</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cea mai bună cremă de orez”</h2>
<p>„Cea mai bună cremă de orez” este cea care trece patru verificări: se prepară fără fierbere, are ingredientele scrise clar, are valorile nutriționale pe porție și un cost pe porție rezonabil. Baza este aceeași în toate produsele de acest tip: făină de orez pregelatinizată, adică orez cu amidonul deja gătit și uscat.</p>
<p>Pregelatinizarea este motivul pentru care pudra se leagă direct cu apă sau lapte rece. Diferența față de făina de orez obișnuită, care trebuie fiartă, este explicată în <a href="/blogs/news/cum-alegi-crema-de-orez">cum alegi crema de orez</a>. Orezul, ca aliment, nu are un singur indice glicemic: tabelele internaționale din 2008, cu peste 2.480 de alimente, listează variante de orez cu indice mare și cu indice mic (${pubmed('18835944', 'Atkinson și colab., 2008')}).</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>Făină de orez pregelatinizată.</strong> Pe eticheta de ingrediente apare „făină de orez pregelatinizată”, iar modul de preparare spune lichid rece, fără fierbere.</li>
  <li><strong>Lista de ingrediente.</strong> Varianta fără aromă are un singur rând. La arome cauți ce se adaugă: cacao, arome, sare, îndulcitori. Prime Creamy Rice cu aromă folosește sucraloză și acesulfam-K, fără zaharuri adăugate.</li>
  <li><strong>Declarația nutrițională pe porție.</strong> O porție de 45 g din varianta fără aromă are 158,8 kcal, 35,1 g glucide (din care 0,3 g zaharuri), 0,7 g fibre, 3,6 g proteine și 0,3 g grăsimi, conform etichetei.</li>
  <li><strong>Alergenii.</strong> Prime Creamy Rice are pe etichetă „poate conține urme de lapte, ou, soia, grâu și pește”, deci nu o prezentăm ca produs fără gluten. Aroma plăcintă cu cocos conține soia și bucăți de ciocolată cu zahăr (3%).</li>
  <li><strong>Prețul pe porție, nu pe tub.</strong> Împarți prețul la numărul de porții de pe etichetă. Toate cele 7 arome au tub de 1 kg cu 22 de porții de 45 g.</li>
</ol>
<p>Regulile pentru declarația nutrițională și pentru alergeni vin din ${REG1169}. Diferențele dintre arome sunt în <a href="/blogs/news/crema-de-orez-cu-arome-cum-alegi">cremă de orez cu arome: cum alegi aroma</a>.</p>

${productBox(N, 'Un singur ingredient: făină de orez pregelatinizată (100%). Fără arome și fără îndulcitori; 22 de porții de 45 g, se prepară cu 150–200 ml apă sau lapte rece. Cea mai mică sumă pe porție din gama noastră.', 'Vezi crema de orez fără aromă')}

<h2 id="cost">Cât costă porția: cremele noastre comparate</h2>
<p>Toate cremele de orez Prime Creamy Rice au tub de 1 kg și porția de 45 g de pe etichetă. Mai jos e costul pe porție și pe 100 g, calculat la prețurile din ${DATA}. Prețul actual este cel de pe pagina produsului.</p>
${table(['Produs', 'Aromă', 'Porții', 'Preț', 'Cost pe porție', 'Cost pe 100 g'], [
  ['<a href="/products/crema-de-orez-fara-aroma">Prime Creamy Rice, 1 kg</a>', 'fără aromă (un singur ingredient)', `${PORTII_OREZ} × 45 g`, `${PRETURI.natur} lei`, lei(PRETURI.natur / PORTII_OREZ), lei(PRETURI.natur / 10)],
  ['<a href="/products/crema-de-orez-caramel-sarat">Prime Creamy Rice, 1 kg</a>', 'caramel sărat, sirop de arțar, biscuiți cu cremă, tort de ciocolată', `${PORTII_OREZ} × 45 g`, `${PRETURI.arome65} lei`, lei(PRETURI.arome65 / PORTII_OREZ), lei(PRETURI.arome65 / 10)],
  ['<a href="/products/crema-de-orez-blueberry-muffin">Prime Creamy Rice, 1 kg</a>', 'brioșă cu afine, plăcintă cu cocos', `${PORTII_OREZ} × 45 g`, `${PRETURI.arome70} lei`, lei(PRETURI.arome70 / PORTII_OREZ), lei(PRETURI.arome70 / 10)],
  ['<a href="/products/instant-oat-cream-800g-25-serv">Instant Oat Cream, 800 g</a>', 'ciocolată sau biscuiți (cremă de ovăz)', `${PORTII_OVAZ} (pe tub)`, `${PRETURI.ovaz} lei`, lei(PRETURI.ovaz / PORTII_OVAZ), lei(PRETURI.ovaz / 8)],
])}
<p>Cum citești tabelul: la crema de ovăz, porția este cea de pe tub (800 g împărțit la 20 de porții înseamnă 40 g, calcul aproximativ), deci nu e aceeași cantitate ca porția de 45 g de cremă de orez. La varianta fără aromă, 10 g de glucide costă aproximativ ${lei(PRETURI.natur / PORTII_OREZ / 35.1 * 10)} (calcul din eticheta de 35,1 g pe porție).</p>

${productBox(K, 'Făină de orez pregelatinizată, cacao cu conținut redus de grăsimi, arome, sare și îndulcitori (sucraloză, acesulfam-K). 155,2 kcal și 33,4 g glucide pe porția de 45 g; nota 4,77 din 5, din 13 recenzii.', 'Vezi crema de orez caramel sărat')}

<h2 id="orez-sau-ovaz">Cremă de orez sau cremă de ovăz instant</h2>
<p>Crema de orez și crema de ovăz instant se folosesc la fel, la micul dejun sau ca gustare, dar se prepară diferit. Crema de orez se face cu lichid rece; Instant Oat Cream se face cu apă fierbinte sau lapte, lăsată 1–3 minute să se hidrateze.</p>
<p>Ovăzul instant nu are neapărat același efect asupra glicemiei ca ovăzul întreg. O meta-analiză a 10 publicații a găsit că boabele întregi și fulgii groși au redus creșterea glicemiei după masă față de cerealele rafinate, în timp ce fulgii subțiri sau instant nu au avut niciun efect (${pubmed('33296453', 'Musa-Veloso și colab., 2021')}). Limita lucrării: o parte dintre autori lucrează pentru un mare producător de ovăz.</p>
<p>Ovăzul este în lista cerealelor care conțin gluten, iar crema noastră de orez poate conține urme de grâu. Comparația pe momentul dinaintea antrenamentului este în <a href="/blogs/news/crema-de-orez-vs-ovaz-instant">cremă de orez sau ovăz înainte de antrenament</a>, iar criteriile pentru ovăz în <a href="/blogs/news/cum-alegi-ovazul-instant">cum alegi ovăzul instant</a>.</p>

<h2 id="pentru-cine">Care se potrivește, după cum o folosești</h2>
${table(['Dacă vrei…', 'Alegi', 'De ce'], [
  ['cel mai mic cost pe porție', '<a href="/products/crema-de-orez-fara-aroma">crema de orez fără aromă</a>', `${lei(PRETURI.natur / PORTII_OREZ)} pe porția de 45 g, un singur ingredient`],
  ['un bol gata îndulcit, ca un desert', '<a href="/products/crema-de-orez-caramel-sarat">crema de orez caramel sărat</a> sau altă aromă', 'cu îndulcitori, fără zaharuri adăugate'],
  ['un mic dejun cald, cu ovăz', '<a href="/products/instant-oat-cream-800g-25-serv">Instant Oat Cream</a>', 'se prepară cu apă fierbinte sau lapte, în 1–3 minute'],
])}
<p>La sportivii cu care lucrăm vedem des aceeași alegere: varianta fără aromă acasă, amestecată cu o măsură de proteină, și o aromă pentru zilele în care vrei ceva dulce fără să gătești. Pașii de preparare și proporțiile sunt în <a href="/blogs/news/cum-se-prepara-crema-de-orez">cum se prepară crema de orez</a>.</p>
<p>Înainte de antrenament contează și cât de bine tolerezi masa. O recenzie despre problemele digestive în timpul efortului notează că 30–50% dintre sportivi le au, mai ales în anduranță, și că alegerile alimentare și antrenarea alimentației pot reduce riscul (${pubmed('24791919', 'de Oliveira și colab., 2014')}). Testezi porția într-o zi obișnuită, nu înaintea unei competiții.</p>

<h2 id="ce-poti-astepta">Ce poți aștepta de la o cremă de orez</h2>
<p>De la o cremă de orez poți aștepta exact ce scrie pe etichetă: o cantitate cunoscută de glucide, proteine și calorii, gata în două minute. Fiind aliment, nu are mențiuni de sănătate, iar noi nu îi atribuim efecte.</p>
<p>Unde o așezi în zi ține de planul tău. Poziția Societății Internaționale de Nutriție Sportivă (ISSN) despre momentul nutrienților notează că depozitele de glicogen sunt maxime la o dietă bogată în carbohidrați, de 8–12 g pe kilogram corp pe zi, la volume mari de antrenament (${pubmed('28919842', 'Kerksick și colab., 2017')}). O porție de cremă de orez fără aromă aduce 35,1 g de glucide, deci o poți număra ușor în totalul zilei.</p>
<p>Un tub de 1 kg are 22 de porții de 45 g: la o porție pe zi, ajunge cam trei săptămâni. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cea mai bună cremă de orez?</h3>
<p>Cea pregelatinizată, care se prepară fără fierbere și are valorile nutriționale pe porție. Dintre ale noastre, varianta fără aromă are un singur ingredient și cel mai mic cost pe porție; aromele se aleg după gust.</p>
<h3>Cât costă o porție de cremă de orez?</h3>
<p>La prețurile din ${DATA}, între ${lei(PRETURI.natur / PORTII_OREZ)} (fără aromă) și ${lei(PRETURI.arome70 / PORTII_OREZ)} (brioșă cu afine sau plăcintă cu cocos), pentru porția de 45 g. Tubul de 1 kg are 22 de porții.</p>
<h3>Crema de orez fără aromă sau cu aromă?</h3>
<p>Fără aromă dacă o combini cu proteină, fructe sau unt de arahide și vrei să controlezi tu gustul. Cu aromă dacă vrei un bol gata îndulcit; aromele noastre folosesc sucraloză și acesulfam-K.</p>
<h3>Crema de orez este fără gluten?</h3>
<p>Nu o prezentăm așa. Orezul nu conține gluten, dar eticheta cremei noastre spune „poate conține urme de grâu”, deci nu e potrivită dacă trebuie să eviți strict glutenul.</p>

<p>Toate aromele sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>`;

const SOURCES = sources([
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  src('de Oliveira EP, Burini RC, Jeukendrup A. Gastrointestinal complaints during exercise: prevalence, etiology, and nutritional recommendations. Sports Med. 2014;44 Suppl 1:S79-85.', '24791919', '10.1007/s40279-014-0153-2'),
  src('Musa-Veloso K și colab. A Systematic Review and Meta-Analysis of Randomized Controlled Trials on the Effects of Oats and Oat Processing on Postprandial Blood Glucose and Insulin Responses. J Nutr. 2021;151(2):341-351.', '33296453', '10.1093/jn/nxaa349'),
  src('Atkinson FS, Foster-Powell K, Brand-Miller JC. International tables of glycemic index and glycemic load values: 2008. Diabetes Care. 2008;31(12):2281-3.', '18835944', '10.2337/dc08-1239'),
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'cum-alegi-crema-de-orez', title: 'Cum alegi crema de orez: pregelatinizare și absorbție', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-crema-de-orez-blueberry-muffin-1791673262470.png?v=1792129861', summary: 'Varianta pregelatinizată are amidonul deja gătit și se amestecă direct cu lichid rece, fără fierbere.' },
  { handle: 'crema-de-orez-vs-ovaz-instant', title: 'Cremă de orez sau ovăz înainte de antrenament: ce alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-genuflexiune-instant-oats-2.jpg?v=1796655175', summary: 'Diferențele de preparare, de etichetă și de toleranță digestivă dintre cele două, înainte de sală.' },
]);

const META = {
  handle: 'cea-mai-buna-crema-de-orez',
  title: 'Cea mai bună cremă de orez: cum alegi și cât costă porția',
  seoTitle: 'Cea mai bună cremă de orez: criterii și cost pe porție',
  seoDesc: 'Cea mai bună cremă de orez: pregelatinizată, fără fierbere, cu eticheta clară. Cele 5 criterii și costul pe porție la cele 7 arome Prime Creamy Rice.',
  summary: 'Cea mai bună cremă de orez este cea pregelatinizată, care se prepară cu lichid rece și are valorile nutriționale pe porție. Între creme corecte, diferența o fac aroma, îndulcitorii și prețul pe porție; mai jos le compari pe ale noastre, cu costul calculat la vedere.',
  keyword: 'cea mai bună cremă de orez',
  tags: ['Cremă de orez', 'hub:crema-de-orez', 'intent:cel-mai-bun:crema-de-orez'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-crema-de-orez-4.jpg?v=1794335673',
  imageAlt: 'Sportiv în maiou turcoaz cu un tub de cremă de orez Prime Creamy Rice ținut lângă umăr, în sală, la ședința foto Prime Supplements',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['sursă de', 'energie', 'fără gluten</', 'refacere'], ['ieftin', 'energie']);
