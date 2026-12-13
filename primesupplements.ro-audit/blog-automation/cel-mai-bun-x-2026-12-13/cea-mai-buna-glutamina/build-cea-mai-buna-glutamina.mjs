// 13.12.2026 – articol NOU „Cea mai bună glutamină” (#8 din cel-mai-bun-x-2026-12-13/BRIEF.md).
// Model: blog-automation/cea-mai-buna-creatina-2026-12-13/. Unghi: criterii + cost pe porție (Simplu vs aromată) + pentru cine.
// NU repetă: glutamina-beneficii (ce este), cand-se-ia-glutamina (momentul), glutamina-kyowa-inseamna-fermentatia-puritatea
//   (marca Kyowa®, fermentația), glutamina-combinatii – doar le leagă.
// Fapte de produs: /products/recovery-glutamin.js + Admin API, citite pe 13.12.2026: 165 lei toate variantele;
//   Simplu: 4000 mg glutamină Kyowa® în 4 g, 125 porții; Raspberry: 4000 mg în 5 g (+ maltodextrină, arome, îndulcitori,
//   carmin), 100 porții, 18,1 kcal; Blueberry / Cherry Lime / Pineapple Mango: porțiile sunt pe eticheta aromei (nu le avem
//   pe pagină, deci nu le calculăm). Mod de folosire: o măsură în 200 ml apă, O porție pe zi. Stoc la toate variantele.
// Mențiuni: glutamina nu are mențiune autorizată în UE (spus clar); fără imunitate/refacere ca efect (GHID).
// PMID verificate azi (get_article_metadata, rezumat citit): 30360490 (Cruzat 2018), 18806122 (Gleeson 2008),
//   11822473 (Candow 2001, 31 de tineri, 6 săptămâni), 30999561 (Coqueiro 2019, 55 de studii).
// Poza principală: nu există poză de ședință cu Recovery Glutamin (cutiile „Recovery” din ședințe sunt Recovery BCAA).
//   Am ales cadrul neutru sedinta-foto-exterior-shaker-prime-1.jpg (pudră turnată cu măsura în shaker), fără să spunem că e glutamină.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const PRET = 165;
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const G = { handle: 'recovery-glutamin', title: 'L-glutamină Recovery Glutamin Kyowa®, 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_RECOVERYGLUTAMIN_blueberry_500g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  'Cea mai bună glutamină este L-glutamina liberă, cu cantitatea pe porție scrisă clar și, ideal, cu marca ingredientului pe etichetă.',
  'Varianta Simplu a Recovery Glutamin are un singur ingredient: 4000 mg de glutamină Kyowa® în porția de 4 g.',
  `La prețurile din ${DATA}, porția costă ${lei(PRET / 125)} la varianta Simplu și ${lei(PRET / 100)} la aroma Raspberry.`,
  `Glutamina nu are mențiune de sănătate autorizată în UE, iar la persoanele sănătoase și bine hrănite motivele des invocate au primit puțin sprijin din studiile controlate (${pubmed('18806122', 'Gleeson, 2008')}).`,
]);

const BODY = `<p><strong>Cea mai bună glutamină este L-glutamina liberă, cu 4–5 g pe porție scrise clar pe etichetă și fără ingrediente pe care nu le vrei. Între două glutamine corecte, diferența o fac marca ingredientului, varianta simplă sau aromată și prețul pe porție.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propria glutamină. Avem un interes în subiect, așa că în tabele sunt doar variantele noastre, cu prețul pe porție calculat la vedere, iar afirmațiile despre glutamină au sursa lângă ele.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cea mai bună glutamină”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă porția: simplă sau aromată</a></li>
  <li><a href="#pentru-cine">Care variantă ți se potrivește</a></li>
  <li><a href="#studii">Ce arată studiile, cu limitele lor</a></li>
  <li><a href="#mentiune">Ce spune UE despre glutamină</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cea mai bună glutamină”</h2>
<p>Glutamina este un aminoacid neesențial: organismul o produce singur, iar o parte vine din proteinele din mâncare. O recenzie din 2018 o descrie drept cel mai abundent aminoacid din corp, produs și eliberat în sânge de mai multe organe, inclusiv de mușchi (${pubmed('30360490', 'Cruzat și colab., 2018')}).</p>
<p>Ca supliment, glutamina se vinde aproape mereu ca L-glutamină pudră. „Cea mai bună” nu ține de o formă exotică, ci de ce scrie pe tub: ce ingredient primești, câte grame pe porție, ce altceva e adăugat și cât costă porția. Ce este glutamina și cum se ia sunt explicate în <a href="/blogs/news/glutamina-beneficii">glutamina: ce este și ce spune UE</a>.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>L-glutamină, scrisă ca atare.</strong> Pe lista de ingrediente cauți „L-glutamină” sau „glutamină”, nu un amestec în care glutamina e doar unul dintre multe ingrediente.</li>
  <li><strong>Gramele pe porție.</strong> Cauți cantitatea în miligrame, pe porție. La Recovery Glutamin, fiecare variantă are 4000 mg de glutamină pe porție.</li>
  <li><strong>Marca ingredientului.</strong> Unele etichete numesc ingredientul. La noi apare ca glutamină Kyowa®; ce înseamnă marca și fermentația e explicat în <a href="/blogs/news/glutamina-kyowa-inseamna-fermentatia-puritatea">glutamina Kyowa: ce înseamnă fermentația</a>.</li>
  <li><strong>Simplă sau aromată.</strong> Varianta Simplu are un singur ingredient. Aromele adaugă maltodextrină, acid citric, arome, îndulcitori și colorant, deci porția are 5 g în loc de 4 g.</li>
  <li><strong>Prețul pe porție, nu pe tub.</strong> Toate variantele noastre au același preț pe tub, dar numărul de porții diferă, deci și costul pe porție.</li>
</ol>

${productBox(G, 'Varianta Simplu: un singur ingredient, 4000 mg de glutamină Kyowa® în porția de 4 g, 125 de porții. Sau patru arome, cu 4000 mg pe porție.', 'Vezi Recovery Glutamin')}

<h2 id="cost">Cât costă porția: simplă sau aromată</h2>
<p>Tubul de 500 g costă la fel în toate variantele, dar porțiile diferă. Calculul de mai jos folosește prețurile din ${DATA}; prețul actual este cel de pe pagina produsului.</p>
${table(['Variantă', 'Ce conține porția', 'Porții', 'Preț', 'Cost pe porție', 'Cost pe 1 g glutamină'], [
  ['<a href="/products/recovery-glutamin">Recovery Glutamin Simplu</a>', '4000 mg glutamină Kyowa®, un singur ingredient (4 g)', '125', `${PRET} lei`, lei(PRET / 125), lei(PRET / 500)],
  ['<a href="/products/recovery-glutamin">Recovery Glutamin Raspberry</a>', '4000 mg glutamină Kyowa® + maltodextrină, arome, îndulcitori (5 g, 18,1 kcal)', '100', `${PRET} lei`, lei(PRET / 100), lei(PRET / 400)],
  ['Blueberry, Cherry Lime, Pineapple Mango', '4000 mg glutamină Kyowa® pe porție, plus arome și îndulcitori', 'pe eticheta aromei', `${PRET} lei`, 'după eticheta aromei', '–'],
])}
<p>Cum citești tabelul: varianta Simplu are cu 25 de porții mai mult în același tub, pentru că nu conține aromă și îndulcitori. Eticheta indică o singură porție pe zi, deci un tub Simplu ține 125 de zile, adică ${lei(PRET / 125)} pe zi. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

<h2 id="pentru-cine">Care variantă ți se potrivește</h2>
<p>Alegi varianta Simplu dacă vrei cel mai mic cost pe porție sau o amesteci în altă băutură. Alegi o aromă dacă o bei singură, în apă, și vrei gust.</p>
${table(['Dacă vrei…', 'Alegi', 'De ce'], [
  ['cel mai mic cost pe porție', '<a href="/products/recovery-glutamin">Recovery Glutamin Simplu</a>', `${lei(PRET / 125)} pe porție, un singur ingredient`],
  ['fără îndulcitori', 'varianta Simplu', 'nu conține sucraloză, acesulfam sau coloranți'],
  ['o băutură cu gust, în 200 ml de apă', 'Raspberry, Blueberry, Cherry Lime sau Pineapple Mango', 'tot 4000 mg glutamină, cu aromă'],
])}
<p>Varianta Simplu nu are gust pronunțat și se poate pune în shake-ul pe care îl bei oricum. Eticheta nu fixează un moment din zi; detaliile sunt în <a href="/blogs/news/cand-se-ia-glutamina">când se ia glutamina</a>. Dacă iei mai multe pudre fără aromă, fiecare se dozează după eticheta ei. Pentru aminoacizii esențiali, vezi <a href="/products/eaa-aminoacizi-esentiali">EAA</a>.</p>

<h2 id="studii">Ce arată studiile, cu limitele lor</h2>
<p>La persoanele sănătoase care se antrenează, rezultatele suplimentării cu glutamină sunt modeste. Spunem deschis ce s-a găsit, inclusiv unde nu s-a găsit nimic.</p>
<ul>
  <li><strong>Doze și toleranță:</strong> o recenzie din 2008 notează că sportivii primesc deja multă glutamină din proteine, că doze unice de 20–30 g au fost tolerate de adulții sănătoși și că 28 g pe zi, timp de 14 zile, nu au produs efecte nedorite într-un studiu. Aceeași recenzie spune că motivele des invocate pentru glutamină au primit puțin sprijin din studiile controlate (${pubmed('18806122', 'Gleeson, 2008')}).</li>
  <li><strong>Antrenament de forță:</strong> un studiu dublu-orb pe 31 de tineri, timp de 6 săptămâni, cu doze mult mai mari decât o porție de 4 g, nu a găsit diferențe față de placebo la forță, masă musculară sau degradarea proteinelor (${pubmed('11822473', 'Candow și colab., 2001')}).</li>
  <li><strong>Oboseală și performanță:</strong> o recenzie din 2019 a 55 de studii a găsit modificări ale unor markeri din sânge, dar nu o creștere a performanței fizice (${pubmed('30999561', 'Coqueiro și colab., 2019')}).</li>
</ul>
<p>Din experiența noastră cu sportivii, glutamina e un supliment opțional, nu unul de bază. Dacă bugetul e limitat, proteinele din mese și o creatină monohidrat au prioritate.</p>

${productBox(G, 'Recovery Glutamin: 4000 mg glutamină Kyowa® pe porție, o porție pe zi în 200 ml de apă, conform etichetei.', 'Comandă Recovery Glutamin')}

<h2 id="mentiune">Ce spune UE despre glutamină</h2>
<p>Glutamina nu are nicio mențiune de sănătate autorizată în lista oficială a UE (${REG}). De aceea nu îi atribuim niciun efect: îți spunem ce conține porția, cât costă și cum se ia conform etichetei.</p>
<p>Eticheta nu recomandă produsul copiilor și femeilor în perioada de sarcină sau alăptare. Dacă ai o afecțiune sau urmezi un tratament, întrebi medicul înainte.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cea mai bună glutamină?</h3>
<p>L-glutamina liberă, cu cantitatea pe porție scrisă clar. Recovery Glutamin Simplu are un singur ingredient, 4000 mg de glutamină Kyowa® pe porție, la ${lei(PRET / 125)} porția, la prețurile din ${DATA}.</p>
<h3>Glutamina simplă sau cu aromă?</h3>
<p>Simplă dacă vrei cel mai mic cost și fără îndulcitori; aromată dacă o bei singură, în apă. Cantitatea de glutamină pe porție este aceeași, 4000 mg.</p>
<h3>Câte grame de glutamină pe zi?</h3>
<p>Eticheta Recovery Glutamin indică o singură porție pe zi, adică 4 g de glutamină. Nu depăși doza recomandată pentru consumul zilnic.</p>
<h3>Cât ține un tub de glutamină?</h3>
<p>La o porție pe zi, varianta Simplu ține 125 de zile, iar aroma Raspberry 100 de zile. Pentru celelalte arome, numărul de porții e trecut pe etichetă.</p>
<h3>Merită glutamina dacă iau deja proteină?</h3>
<p>Proteinele din mâncare și din pudre conțin deja glutamină, iar la persoanele sănătoase dovezile pentru suplimentare sunt slabe (${pubmed('18806122', 'Gleeson, 2008')}). O iei dacă vrei, nu pentru că e obligatorie.</p>

<p>Glutamina și ceilalți aminoacizi sunt în colecția <a href="/collections/aminoacizi">Aminoacizi</a>.</p>`;

const SOURCES = sources([
  src('Cruzat V și colab. Glutamine: Metabolism and Immune Function, Supplementation and Clinical Translation. Nutrients. 2018;10(11):1564.', '30360490', '10.3390/nu10111564'),
  src('Gleeson M. Dosing and efficacy of glutamine supplementation in human exercise and sport training. J Nutr. 2008;138(10):2045S-2049S.', '18806122', '10.1093/jn/138.10.2045S'),
  src('Candow DG și colab. Effect of glutamine supplementation combined with resistance training in young adults. Eur J Appl Physiol. 2001;86(2):142-9.', '11822473', '10.1007/s00421-001-0523-y'),
  src('Coqueiro AY și colab. Glutamine as an Anti-Fatigue Amino Acid in Sports Nutrition. Nutrients. 2019;11(4):863.', '30999561', '10.3390/nu11040863'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'glutamina-kyowa-inseamna-fermentatia-puritatea', title: 'Glutamina Kyowa: ce înseamnă fermentația', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-glutamina-kyowa-inseamna-fermentatia-puritatea.jpg?v=1792665366', summary: 'Ce înseamnă marca Kyowa® de pe tub și cum se produce glutamina prin fermentație.' },
  { handle: 'cand-se-ia-glutamina', title: 'Când se ia glutamina: dimineața, seara sau după antrenament', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cand-se-ia-glutamina.jpg?v=1794568320', summary: 'Momentul din zi și cum îți organizezi porția de pe etichetă.' },
]);

const META = {
  handle: 'cea-mai-buna-glutamina',
  title: 'Cea mai bună glutamină: criterii și cost pe porție',
  seoTitle: 'Cea mai bună glutamină: criterii, Kyowa® și cost pe porție',
  seoDesc: 'Cea mai bună glutamină: L-glutamină liberă, cu gramele pe porție scrise clar. Criteriile, varianta simplă sau aromată și costul pe porție, la vedere.',
  summary: 'Cea mai bună glutamină este L-glutamina liberă, cu cantitatea pe porție scrisă clar pe etichetă. Între variante, diferența o fac marca ingredientului, aroma și prețul pe porție; mai jos le compari pe ale noastre, cu costul calculat la vedere.',
  keyword: 'cea mai bună glutamină',
  tags: ['Aminoacizi', 'hub:aminoacizi', 'intent:cel-mai-bun:glutamina'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-exterior-shaker-prime-1.jpg?v=1792070591',
  imageAlt: 'Sportivă care toarnă o măsură de pudră într-un shaker Prime Supplements negru, pe o terasă, la ședința foto',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['nr. 1', 'refacere', 'energie', 'imunitate', 'imunitar', 'puritate garantat'], ['refacere', 'energie', 'imun', 'rezultat', 'beneficii', 'ieftin']);
