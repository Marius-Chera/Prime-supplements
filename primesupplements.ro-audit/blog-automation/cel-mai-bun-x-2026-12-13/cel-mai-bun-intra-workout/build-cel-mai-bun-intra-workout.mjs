// 13.12.2026 – articol NOU „Cel mai bun intra-workout” (#10 din cel-mai-bun-x-2026-12-13/BRIEF.md).
// Model: blog-automation/cea-mai-buna-creatina-2026-12-13/. Unghi: comparație finală + cost pe porție + pentru cine.
// NU repetă: ce-este-intra-workout, intra-workout-doza-carbohidrati-antrenament (grame pe oră), cluster-insulin-bomb-zilele-cardio-forta,
//   antrenamente-peste-90-minute-carbohidrati-hidratare – doar le leagă. glicerol-culturism-pompare-musculara NU e legat (titlu cu efect).
// Fapte de produs: /products/<handle>.js + Admin API (ACTIVE, în stoc), citite pe 13.12.2026:
//   Cluster Bomb 220 lei / 33 porții de 30 g: 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal, 2400 mg EAA (480 mg leucină),
//     2400 mg creatină monohidrată, 2400 mg L-citrulină, sodiu 366 mg, potasiu 369 mg (18,5% VNR), 300–400 ml apă, fără cafeină.
//   Glycerol Max Pump 85 lei / 125 porții de 4 g: 4000 mg monostearat de glicerol, un singur ingredient, o porție/zi cu 30 min
//     înainte de antrenament (eticheta), din colecția intra-workout.
//   EAA 175 lei / 83 porții: 5350 mg EAA, 0 g carbohidrați (alternativa fără carbohidrați).
// Mențiuni: potasiu 369 mg = 18,5% VNR pe porție (peste 15%) → „Potasiul contribuie la funcționarea normală a mușchilor”.
//   Mențiunea pentru soluțiile carbohidrați-electroliți NU se atribuie (eticheta nu declară osmolalitatea; la 300 ml sodiul
//   depășește 1150 mg/L) – aceeași decizie ca în lot7. Creatina: 2400 mg/porție, sub pragul de 3 g → mențiunea nu se atribuie.
// PMID verificate azi (get_article_metadata, rezumat citit): 24791914 (Jeukendrup 2014), 39644922 (Morenas-Aguilar 2025, 30 de
//   persoane, 45 g HBCD), 15900642 (Takii 2005, 10 voluntari, autori de la firma care produce ingredientul), 20092365 (van Rosendal 2010).
// Poza principală: sedinta-foto-sala-franghii-cluster-1.jpg (Ana Savici la frânghii, cu Cluster și shaker; NU packshot).
//   Inițial sala-cluster-2, schimbată după programare: e deja principala la geluri-energizante-sau-bautura-cu-carbohidrati (23.12 08:00).
//   Toate cadrele cu Cluster sunt deja folosite; franghii-cluster-1 mai e la suplimente-pentru-cardio (1.01.2027).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const P = { cluster: 220, glycerol: 85, eaa: 175 };
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb, intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };
const GM = { handle: 'glycerol-max-pump-500g-125-serv', title: 'Glycerol Max Pump, monostearat de glicerol, 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH.png?v=1794828955' };

const SHORT = shortBox([
  'Cel mai bun intra-workout este cel care se potrivește cu durata antrenamentului: carbohidrați și săruri minerale la sesiunile lungi, doar apă sau aminoacizi la cele scurte.',
  `Pentru efortul de aproximativ o oră ajung cantități mici de carbohidrați; pentru 2–3 ore, recomandarea este de până la aproximativ 60 g pe oră (${pubmed('24791914', 'Jeukendrup, 2014')}).`,
  'O porție de Cluster Bomb are 19,9 g carbohidrați din Cluster Dextrin™, 366 mg sodiu, 369 mg potasiu și 2400 mg aminoacizi esențiali.',
  `La prețurile din ${DATA}, porția de Cluster Bomb costă ${lei(P.cluster / 33)}, iar cea de Glycerol Max Pump ${lei(P.glycerol / 125)}.`,
]);

const BODY = `<p><strong>Cel mai bun intra-workout este băutura care se potrivește cu durata și intensitatea antrenamentului tău: carbohidrați și săruri minerale la sesiunile lungi sau grele, aminoacizi fără carbohidrați ori doar apă la cele scurte. Abia apoi compari eticheta și prețul pe porție.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile produse intra-workout. Avem un interes în subiect, așa că în tabele sunt doar produsele noastre, cu prețul pe porție calculat la vedere, iar afirmațiile despre ingrediente au sursa lângă ele.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cel mai bun intra-workout”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă porția: produsele comparate</a></li>
  <li><a href="#pentru-cine">Care se potrivește, după antrenament</a></li>
  <li><a href="#mentiune">Ce spune UE: mențiunile autorizate</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cel mai bun intra-workout”</h2>
<p>Un intra-workout este o băutură pe care o bei în timpul antrenamentului, de obicei cu carbohidrați, săruri minerale și uneori aminoacizi. Nu toată lumea are nevoie de una; contează cât durează și cât de greu e antrenamentul.</p>
<p>O recenzie despre carbohidrații din timpul efortului arată că la sesiunile de aproximativ o oră ajung cantități mici sau chiar clătirea gurii, că un singur tip de carbohidrat se oxidează până la aproximativ 60 g pe oră, recomandarea pentru 2–3 ore de efort, iar la efortul foarte lung se ajunge la aproximativ 90 g pe oră, din mai multe tipuri de carbohidrați (${pubmed('24791914', 'Jeukendrup, 2014')}). Recomandările vin mai ales din sporturile de anduranță; la sala de forță, cantitățile sunt de obicei mai mici. Calculul pe oră e explicat în <a href="/blogs/news/intra-workout-doza-carbohidrati-antrenament">doza de carbohidrați intra-workout</a>.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>Carbohidrații pe porție.</strong> Cauți gramele scrise pe etichetă și le raportezi la durata antrenamentului. O porție de Cluster Bomb are 19,9 g, din care 0,44 g zaharuri.</li>
  <li><strong>Tipul de carbohidrat.</strong> Cluster Bomb folosește dextrină ciclică puternic ramificată (Cluster Dextrin™), nu maltodextrină. Un studiu pe 10 voluntari a măsurat că o băutură cu 10% dextrină ciclică, adusă la 150 mOsm cu minerale, a trecut din stomac mai repede decât o băutură cu altă dextrină, cu presiune osmotică mai mare (${pubmed('15900642', 'Takii și colab., 2005')}). Limita lui: lot mic și autori de la firma care produce ingredientul.</li>
  <li><strong>Sodiul și potasiul.</strong> La antrenamentele lungi, în care transpiri mult, verifici sărurile minerale. Cluster Bomb are 366 mg sodiu și 369 mg potasiu pe porție.</li>
  <li><strong>Ce mai e în porție.</strong> Unele formule adaugă aminoacizi, creatină sau citrulină. La Cluster Bomb sunt câte 2400 mg din fiecare; ține cont de creatină dacă mai iei una separat.</li>
  <li><strong>Prețul pe porție și pe gramul de carbohidrați.</strong> Împarți prețul la porții, apoi la gramele de carbohidrați, ca să compari corect cu alte băuturi.</li>
</ol>

${productBox(CB, '19,9 g carbohidrați din Cluster Dextrin™, 2400 mg aminoacizi esențiali, 2400 mg creatină monohidrată și 2400 mg L-citrulină pe porția de 30 g. 33 de porții, fără cafeină.', 'Vezi Cluster Bomb')}

<h2 id="cost">Cât costă porția: produsele comparate</h2>
<p>Tabelul pune alături produsele din colecția noastră intra-workout și EAA, varianta fără carbohidrați, la prețurile din ${DATA}. Prețul actual este cel de pe pagina fiecărui produs.</p>
${table(['Produs', 'Ce conține porția', 'Porții', 'Preț', 'Cost pe porție', 'Când se ia, conform etichetei'], [
  ['<a href="/products/cluster-bomb-1000g">Cluster Bomb, 1 kg</a>', '19,9 g carbohidrați, 2400 mg EAA, 2400 mg creatină, 2400 mg L-citrulină, 366 mg sodiu, 369 mg potasiu (30 g)', '33', `${P.cluster} lei`, `${lei(P.cluster / 33)} (${lei(P.cluster / 33 / 1.99)} pe 10 g carbohidrați)`, 'pe parcursul antrenamentului, în 300–400 ml apă'],
  ['<a href="/products/glycerol-max-pump-500g-125-serv">Glycerol Max Pump, 500 g</a>', '4000 mg monostearat de glicerol, un singur ingredient (4 g)', '125', `${P.glycerol} lei`, lei(P.glycerol / 125), 'o dată pe zi, cu 30 de minute înainte de antrenament'],
  ['<a href="/products/eaa-aminoacizi-esentiali">Aminoacizi esențiali EAA, 500 g</a>', '5350 mg aminoacizi esențiali, 0,00 g carbohidrați (6 g)', '83', `${P.eaa} lei`, lei(P.eaa / 83), 'între mese, înainte sau imediat după antrenament'],
])}
<p>Cum citești tabelul: Cluster Bomb e singura băutură cu carbohidrați, deci costul ei acoperă și aminoacizii, creatina și sărurile minerale. Glycerol Max Pump e în colecția intra-workout, dar eticheta îl recomandă cu 30 de minute înainte de antrenament. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

<h2 id="pentru-cine">Care se potrivește, după antrenament</h2>
<p>Dacă antrenamentul durează sub o oră și ai mâncat înainte, apa e de obicei suficientă. Băutura cu carbohidrați are sens la sesiunile lungi, grele sau la două antrenamente pe zi.</p>
<p>Un studiu dublu-orb pe 30 de persoane active (15 bărbați, 15 femei) a dat 45 g de dextrină ciclică în 750 ml de apă, băute între serii, la un antrenament de forță: băutura a fost bine tolerată digestiv, viteza repetărilor a crescut la bărbați, dar nu la femei, iar senzația de oboseală nu s-a schimbat (${pubmed('39644922', 'Morenas-Aguilar și colab., 2025')}). E un singur studiu, pe o singură sesiune, cu o doză mai mare decât o porție de 30 g.</p>
${table(['Dacă…', 'Alegi', 'De ce'], [
  ['te antrenezi peste 75–90 de minute sau de două ori pe zi', '<a href="/products/cluster-bomb-1000g">Cluster Bomb</a>', '19,9 g carbohidrați și săruri minerale pe porție'],
  ['vrei aminoacizi, fără carbohidrați', '<a href="/products/eaa-aminoacizi-esentiali">EAA</a>', `5350 mg EAA, 21,4 kcal, ${lei(P.eaa / 83)} porția`],
  ['vrei monostearat de glicerol separat, cu porția măsurată', '<a href="/products/glycerol-max-pump-500g-125-serv">Glycerol Max Pump</a>', `un singur ingredient, ${lei(P.glycerol / 125)} porția`],
])}
<p>Despre glicerol: ghidurile pentru sportivii de anduranță descriu 1,2 g de glicerol pe kilogram corp, cu 26 ml de lichid pe kilogram, pentru hidratarea dinaintea efortului (${pubmed('20092365', 'van Rosendal și colab., 2010')}). Este alt context decât monostearatul de glicerol de la sală, așa că nu transferăm concluziile acelor lucrări asupra produsului. Folosirea în zilele de cardio și forță e descrisă în <a href="/blogs/news/cluster-insulin-bomb-zilele-cardio-forta">Cluster Bomb: mod de utilizare</a>, iar ce înseamnă un intra-workout în <a href="/blogs/news/ce-este-intra-workout">intra-workout: ce este și când are sens</a>.</p>

${productBox(GM, 'Un singur ingredient: 4000 mg de monostearat de glicerol pe porția de 4 g, fără aromă. 125 de porții, o porție pe zi conform etichetei.', 'Vezi Glycerol Max Pump')}

<h2 id="mentiune">Ce spune UE: mențiunile autorizate</h2>
<p>Pentru băuturile de efort există mențiunea autorizată „Soluțiile carbohidrați-electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” (${REG}). Ea se poate folosi doar dacă băutura are 80–350 kcal/L din carbohidrați, sodiu între 460 și 1150 mg/L și osmolalitatea de 200–330 mOsm/kg. Eticheta Cluster Bomb nu declară osmolalitatea, iar la 300 ml de apă sodiul trece de 1150 mg/L, deci nu îi atribuim această mențiune.</p>
<p>Ce putem spune: o porție de Cluster Bomb aduce 369 mg de potasiu, adică 18,5% din valoarea nutrițională de referință, iar potasiul contribuie la funcționarea normală a mușchilor (mențiune autorizată). Creatina din porție, 2400 mg, este sub cele 3 g pe zi de la care se aplică mențiunea creatinei. Monostearatul de glicerol, aminoacizii esențiali și citrulina nu au mențiuni autorizate. Dacă ai o afecțiune sau urmezi un tratament, întrebi medicul înainte.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun intra-workout?</h3>
<p>Cel potrivit cu durata antrenamentului. Pentru sesiunile lungi, o băutură cu carbohidrați și săruri minerale, cum este Cluster Bomb (19,9 g carbohidrați pe porție); pentru cele scurte, apa sau aminoacizii fără carbohidrați.</p>
<h3>Am nevoie de intra-workout la un antrenament de o oră?</h3>
<p>De obicei nu, dacă ai mâncat înainte. Pentru efortul de aproximativ o oră, recenzia citată descrie cantități mici de carbohidrați (${pubmed('24791914', 'Jeukendrup, 2014')}).</p>
<h3>Cât costă o porție de intra-workout?</h3>
<p>La prețurile din ${DATA}, o porție de Cluster Bomb costă ${lei(P.cluster / 33)}, adică ${lei(P.cluster / 33 / 1.99)} pe 10 g de carbohidrați. Tubul de 1 kg are 33 de porții.</p>
<h3>Cluster Bomb are cafeină?</h3>
<p>Nu, cafeina nu apare în lista de ingrediente. Are în schimb 2400 mg de creatină monohidrată pe porție, de care ții cont dacă mai iei creatină separat.</p>
<h3>Glicerolul se bea în timpul antrenamentului?</h3>
<p>Eticheta Glycerol Max Pump indică o porție de 4 g în apă, o dată pe zi, cu 30 de minute înainte de antrenament. Alt mod de folosire nu este descris pe etichetă.</p>

<p>Toate băuturile pentru antrenament sunt în colecția <a href="/collections/suplimente-intra-workout">Intra-workout</a>.</p>`;

const SOURCES = sources([
  src('Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. Sports Med. 2014;44 Suppl 1:S25-33.', '24791914', '10.1007/s40279-014-0148-z'),
  src('Morenas-Aguilar MD și colab. Highly branched cyclic dextrin supplementation and resistance training: A randomized double-blinded crossover trial examining mechanical, metabolic, and perceptual responses. Clin Nutr ESPEN. 2025;65:305-314.', '39644922', '10.1016/j.clnesp.2024.12.002'),
  src('Takii H și colab. Fluids containing a highly branched cyclic dextrin influence the gastric emptying rate. Int J Sports Med. 2005;26(4):314-9.', '15900642', '10.1055/s-2004-820999'),
  src('van Rosendal SP și colab. Guidelines for glycerol use in hyperhydration and rehydration associated with exercise. Sports Med. 2010;40(2):113-29.', '20092365', '10.2165/11530760-000000000-00000'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ce-este-intra-workout', title: 'Intra-workout: ce este, ce conține și când are sens', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cluster-bomb-intra-workout-sala-16x9.jpg?v=1795905164', summary: 'Ce pui în băutura de antrenament și în ce situații merită.' },
  { handle: 'intra-workout-doza-carbohidrati-antrenament', title: 'Doza de carbohidrați intra-workout: câte grame pe oră', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cluster-bomb-sedinta-foto-sala-16x9.jpg?v=1795908881', summary: 'Cum calculezi gramele de carbohidrați după durata antrenamentului.' },
]);

const META = {
  handle: 'cel-mai-bun-intra-workout',
  title: 'Cel mai bun intra-workout: ce alegi și cât costă porția',
  seoTitle: 'Cel mai bun intra-workout: criterii și cost pe porție',
  seoDesc: 'Cel mai bun intra-workout se alege după durata antrenamentului: carbohidrați și săruri minerale sau aminoacizi. Criteriile și costul pe porție, la vedere.',
  summary: 'Cel mai bun intra-workout este băutura potrivită cu durata și intensitatea antrenamentului: carbohidrați și săruri minerale la sesiunile lungi, aminoacizi sau apă la cele scurte. Mai jos compari Cluster Bomb, Glycerol Max Pump și EAA, cu costul pe porție calculat la vedere.',
  keyword: 'cel mai bun intra-workout',
  tags: ['Pre-workout', 'hub:suplimente-intra-workout', 'intent:cel-mai-bun:intra-workout'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-franghii-cluster-1.jpg?v=1794335673',
  imageAlt: 'Sportivă care lucrează cu frânghiile de luptă, cu tubul de intra-workout Cluster Bomb și un shaker Prime Supplements alături, în sala de forță',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['nr. 1', 'energie', 'pompare'], ['energie', 'rezultat', 'beneficii', 'ieftin', 'pompare']);
