// Rescrierea articolului dextrina-ciclica-vs-maltodextrina (29.11.2026), lotul 3, pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 516 afișări, poziția 7,1, 2 clicuri. Căutări: „dextrina” (0|156|8,6), „dextrina ciclica” (0|124|8,4),
// „dextrina ce este” (0|21|5,8). Concluzie: titlul începe cu „Dextrina ciclică” și răspunde întâi la „ce este”, apoi comparația cu maltodextrina.
// Fapte de produs: Admin GraphQL (descriptionHtml, 29.11; /products/*.js a dat 429) pentru cluster-bomb-1000g și eaa-aminoacizi-esentiali.
// Cluster Bomb: 30 g/porție, 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal, 2400 mg creatină, 2400 mg EAA, 2400 mg L-citrulină,
// potasiu 369 mg (18,5% VNR), sodiu 366 mg, cu 300–400 ml apă, 33 de porții.
// Mențiunea carbohidrați-electroliți NU se folosește: osmolalitatea nu e declarată, iar la 300 ml sodiul (~1220 mg/l) depășește 1150 mg/l.
// Creatina din porție (2,4 g) e sub 3 g → fără mențiunea creatinei. Potasiul (18,5% VNR ≥ 15%) → mențiunea pentru mușchi, cu REG.
// Studii verificate cu esummary + efetch pe 29.11: 15900642 Takii 2005, 25080121 Furuyashiki 2014, 39644922 Morenas-Aguilar 2025,
// 38390927 Grijota 2024, 42739027 Song 2026, 24791914 Jeukendrup 2014.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const bk = JSON.parse(fs.readFileSync(path.join(dir, '../../backups/blog-pozitii-5-10-lot3-2026-11-29/dextrina-ciclica-vs-maltodextrina.json'), 'utf8'));
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin®, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };
const EAA = { handle: 'eaa-aminoacizi-esentiali', title: 'Aminoacizi esențiali EAA – tub de 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_EAA_Blueberry_500g_front_69ace7f5-a663-4032-97c8-c94138efaa5a.jpg?v=1794828862' };

const META = {
  handle: 'dextrina-ciclica-vs-maltodextrina',
  id: bk.id,
  title: 'Dextrina ciclică: ce este și diferența față de maltodextrină',
  seoTitle: 'Dextrina ciclică: ce este și cum diferă de maltodextrină',
  seoDesc: 'Dextrina ciclică este un carbohidrat din amidon, cu moleculă mare și ramificată. Ce este, cum diferă de maltodextrină și ce arată studiile, pe scurt.',
  summary: 'Dextrina ciclică este un carbohidrat obținut din amidon, cu o moleculă mare, ramificată și închisă în inel. Față de maltodextrină, dă o soluție cu presiune osmotică mai mică, iar într-un studiu cu ultrasunete a trecut mai repede din stomac. Studiile pe antrenament sunt puține și mici, cu rezultate amestecate.',
  keyword: 'dextrina ciclica',
  imageAlt: bk.image.altText, // alt-ul imaginii principale rămâne cel actual
};

const SHORT = [
  'Dextrina ciclică este un carbohidrat din amidon, cu moleculă mare, ramificată și închisă în inel (în engleză, HBCD).',
  'Maltodextrina vine tot din amidon, dar are lanțuri scurte; la aceeași concentrație dă o presiune osmotică mai mare.',
  `Într-un studiu cu ultrasunete, băutura cu dextrină ciclică a trecut mai repede din stomac decât una cu dextrină obișnuită (${pubmed('15900642', 'Takii, 2005')}).`,
  `Lucrările pe antrenament sunt puține și mici, cu rezultate amestecate (${pubmed('39644922', 'Morenas-Aguilar, 2025')}); contează mai ales la ședințe lungi.`,
];

const BODY = `<p><strong>Dextrina ciclică este un carbohidrat obținut din amidon, cu o moleculă mare, puternic ramificată și închisă în formă de inel.</strong> Numele complet este „dextrină ciclică puternic ramificată” (în engleză, HBCD), iar Cluster Dextrin® este denumirea ei comercială. O găsești în băuturile pentru antrenament. Față de maltodextrină, diferă mărimea și forma moleculei.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Dextrina ciclică: ce este</a></li>
  <li><a href="#maltodextrina">Ce este maltodextrina și ce este dextroza</a></li>
  <li><a href="#diferente">Dextrina ciclică vs maltodextrină: diferențele, în tabel</a></li>
  <li><a href="#golire-gastrica">Golirea stomacului: de ce contează forma moleculei</a></li>
  <li><a href="#studii">Ce arată studiile pe dextrina ciclică</a></li>
  <li><a href="#cand-are-sens">Când are sens și cât iei</a></li>
  <li><a href="#greseli">Greșeli frecvente</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Dextrina ciclică: ce este</h2>
<p>Amidonul este un lanț foarte lung de glucoză. Tăiat în bucăți mai mici, dă dextrine. Deci, la „dextrina ce este”: un carbohidrat din glucoză legată în lanțuri, mai scurte decât amidonul și mai lungi decât zahărul.</p>
<p>Dextrina ciclică se obține din amidon cu enzime, care închid lanțurile într-un inel și păstrează multe ramificații. Are trei trăsături:</p>
<ul>
  <li><strong>moleculă mare:</strong> la același număr de grame, în apă ajung mai puține particule;</li>
  <li><strong>presiune osmotică mică:</strong> mai puține particule înseamnă o soluție mai puțin „concentrată” pentru stomac;</li>
  <li><strong>gust aproape neutru</strong> și se dizolvă ușor.</li>
</ul>
<p>În intestin se desface tot în glucoză, ca orice amidon.</p>

<p><img src="https://cdn.shopify.com/s/files/1/0917/5138/3415/files/HILA_13_16_16_44_2046.jpg?v=1775819275&amp;width=1600" alt="Bărbat în tricou Prime execută un exercițiu la scripete cu cablu, urmărit de un alt sportiv, în sala de forță" loading="lazy"></p>

<h2 id="maltodextrina">Ce este maltodextrina și ce este dextroza</h2>
<p><strong>Maltodextrina</strong> se face tot din amidon, prin tăierea lui în lanțuri scurte de glucoză. Lanțurile sunt drepte sau puțin ramificate și mult mai mici decât molecula de dextrină ciclică. Gradul de „tăiere” se notează cu DE (echivalent de dextroză): cu cât DE e mai mare, cu atât lanțurile sunt mai scurte. E ieftină și aproape fără gust.</p>
<p><strong>Dextroza</strong> este glucoza simplă, o singură moleculă. La aceeași concentrație dă cea mai mare presiune osmotică dintre cele trei.</p>

<h2 id="diferente">Dextrina ciclică vs maltodextrină: diferențele, în tabel</h2>
<p>Dextrina ciclică vs maltodextrină, pe scurt: aceeași glucoză, altă mărime a moleculei. Am pus alături și dextroza.</p>
${table(['', 'Dextrină ciclică (HBCD)', 'Maltodextrină', 'Dextroză'], [
  ['Din ce se face', 'amidon, cu enzime', 'amidon, tăiat în lanțuri scurte', 'amidon, desfăcut până la glucoză'],
  ['Forma moleculei', 'mare, ramificată, în inel', 'lanțuri scurte, mai ales drepte', 'o singură moleculă de glucoză'],
  ['Presiune osmotică la aceeași concentrație', 'cea mai mică', 'medie', 'cea mai mare'],
  ['Golire gastrică măsurată', 'mai rapidă (băutură cu 10%, 150 mOsm)', 'mai lentă (băutură cu 10%, DE16, 269 mOsm)', 'nu a fost comparată în același test'],
  ['Gust', 'aproape neutru', 'aproape neutru', 'dulce'],
  ['Preț', 'cel mai mare', 'mic', 'cel mai mic'],
])}
<p>Golirea gastrică vine din lucrarea Takii (${pubmed('15900642', 'Takii și colab., 2005')}).</p>

<h2 id="golire-gastrica">Golirea stomacului: de ce contează forma moleculei</h2>
<p>Lichidul trebuie să treacă din stomac în intestin, unde se absoarbe. O băutură prea concentrată stă mai mult în stomac, iar la genuflexiuni sau îndreptări asta se simte ca greutate sau balonare.</p>
<p>Takii și colegii au măsurat cu ultrasunete cât de repede se golește stomacul la 10 voluntari sănătoși, după apă, ser fiziologic și soluții cu glucoză, maltoză, zahăr, dextrină obișnuită și dextrină ciclică (${pubmed('15900642', 'Takii și colab., 2005')}). Ce au găsit:</p>
<ul>
  <li>la același carbohidrat, soluția de 5% a trecut mai repede decât cea de 10%;</li>
  <li>soluțiile cu presiune osmotică de 59–160 mOsm s-au golit mai repede, indiferent de concentrație;</li>
  <li>o băutură cu 10% dextrină ciclică, adusă la 150 mOsm cu minerale, s-a golit mai repede decât dextrina ciclică simplă și decât o băutură cu 10% dextrină DE16 (269 mOsm).</li>
</ul>
<p>Două detalii din aceeași lucrare (${pubmed('15900642', 'Takii, 2005')}): timpul de golire al dextrinei ciclice a crescut odată cu concentrația, iar cea mai bună variantă a fost băutura cu minerale, nu dextrina simplă în apă.</p>

${productBox(CB, 'Cluster Dextrin® (dextrină ciclică puternic ramificată) este primul ingredient: 19,9 g carbohidrați per porție de 30 g, din care 0,44 g zaharuri, plus 2400 mg aminoacizi esențiali, 2400 mg creatină și 2400 mg L-citrulină. Tub de 1 kg, 33 de porții, 3 arome.', 'Vezi Cluster Bomb')}

<h2 id="studii">Ce arată studiile pe dextrina ciclică</h2>
<ul>
  <li><strong>Dextrină ciclică vs maltodextrină, efort de anduranță.</strong> Cu câte 15 g luate în timpul efortului, efortul perceput a crescut mai puțin cu dextrina ciclică decât cu maltodextrina, la 30 și la 60 de minute (${pubmed('25080121', 'Furuyashiki și colab., 2014')}).</li>
  <li><strong>Antrenament de forță.</strong> 30 de persoane active au băut 750 ml cu 45 g de dextrină ciclică sau placebo. A fost bine tolerată, fără plângeri digestive; viteza repetărilor a crescut la bărbați, nu și la femei, iar oboseala percepută nu s-a schimbat (${pubmed('39644922', 'Morenas-Aguilar și colab., 2025')}).</li>
  <li><strong>CrossFit.</strong> 21 de sportivi au luat 30 g sau placebo. Fără efecte asupra valorilor din sânge sau a testelor; diferențele mici nu au fost concludente (${pubmed('38390927', 'Grijota și colab., 2024')}).</li>
  <li><strong>Fotbal, protocol de aproximativ 120 de minute.</strong> 9 fotbaliști au băut apă, dextrină ciclică sau dextrină cu proteină din zer. Dextrina singură nu a crescut timpul de alergare față de apă și nu a încărcat stomacul; varianta cu proteină l-a crescut față de apă, dar nu și față de dextrina singură (${pubmed('42739027', 'Song și colab., 2026')}).</li>
</ul>
<p>Concluzia cinstită: dextrina ciclică pare bine tolerată de stomac, iar comparația directă cu maltodextrina are o singură lucrare mică (${pubmed('25080121', 'Furuyashiki, 2014')}). Nu există o mențiune de sănătate autorizată în UE pentru dextrina ciclică ca ingredient.</p>

<h2 id="cand-are-sens">Când are sens și cât iei</h2>
<p>Ghidurile despre carbohidrați în timpul efortului pornesc de la durată (${pubmed('24791914', 'Jeukendrup, 2014')}):</p>
${table(['Durata efortului', 'Ce recomandă ghidul'], [
  ['în jur de 1 oră', 'clătirea gurii cu o băutură cu carbohidrați sau cantități mici'],
  ['2–3 ore', 'până la aproximativ 60 g de carbohidrați pe oră, dintr-o singură sursă'],
  ['efort foarte lung', 'aproximativ 90 g pe oră, din mai multe tipuri de carbohidrați'],
])}
<p>La sportivii cu care lucrăm, dextrina ciclică intră în discuție la ședințe de forță de peste o oră sau când stomacul nu suportă o băutură dulce între seturile grele.</p>
<p>Cluster Bomb are pe etichetă o porție de 30 g cu 300–400 ml de apă, băută treptat pe parcursul antrenamentului. Asta înseamnă 19,9 g de carbohidrați într-o băutură de aproximativ 5–6,6% (calcul aproximativ: 19,9 g la 400 ml, respectiv la 300 ml). E mai puțin decât soluțiile de 10% testate de Takii (${pubmed('15900642', '2005')}). Nu depăși doza de pe etichetă; restul carbohidraților îi iei din mâncare. Cât și când mănânci după sală am explicat în <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament</a>, iar pentru ședințele foarte lungi vezi <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamente de peste 90 de minute</a>.</p>
<p>O porție are și 369 mg de potasiu, adică 18,5% din valoarea nutrițională de referință. Potasiul contribuie la funcționarea normală a mușchilor (${REG}). Porția conține și 2400 mg de creatină; dacă iei creatină separat în aceeași zi, adună cantitățile.</p>

${productBox(EAA, 'Dacă vrei doar aminoacizi, fără carbohidrați: 5350 mg din opt aminoacizi esențiali per porție de 6 g, 21,4 kcal și 0,00 g carbohidrați. Tub de 500 g cu 83 de porții, 4 arome.', 'Vezi EAA')}

<h2 id="greseli">Greșeli frecvente</h2>
<ul>
  <li><strong>Faci băutura prea concentrată.</strong> Și dextrina ciclică se golește mai încet din stomac când crește concentrația. Respectă cantitatea de apă de pe etichetă.</li>
  <li><strong>Bei tot dintr-odată.</strong> Porția se bea treptat, între seturi.</li>
  <li><strong>Uiți caloriile.</strong> O porție de Cluster Bomb are 91,5 kcal; în deficit caloric le treci în totalul zilei.</li>
</ul>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este dextrina ciclică?</h3>
<p>Un carbohidrat obținut din amidon cu enzime, cu moleculă mare, ramificată, în inel. Se folosește în băuturile de antrenament.</p>
<h3>Dextrina ciclică și Cluster Dextrin sunt același lucru?</h3>
<p>Da. Cluster Dextrin® este denumirea comercială a dextrinei ciclice puternic ramificate. În Cluster Bomb este primul ingredient din listă.</p>
<h3>Care e diferența dintre dextrina ciclică și maltodextrină?</h3>
<p>Ambele vin din amidon. Maltodextrina are lanțuri scurte; dextrina ciclică are o moleculă mult mai mare și dă o presiune osmotică mai mică.</p>
<h3>Dextrina ciclică ridică glicemia?</h3>
<p>Da, ca orice carbohidrat din glucoză. Dacă ai diabet sau altă afecțiune, întreabă medicul.</p>
<h3>Cluster Bomb conține maltodextrină?</h3>
<p>Nu. Conform listei de ingrediente, carbohidratul este dextrina ciclică puternic ramificată; maltodextrina nu apare pe etichetă.</p>
<h3>Pot folosi dextrina ciclică dacă țin dietă?</h3>
<p>Da, dacă treci caloriile în totalul zilei. O porție de 30 g are 91,5 kcal și 19,9 g carbohidrați.</p>

<p>Alte băuturi pentru antrenament găsești în colecția <a href="/collections/suplimente-intra-workout">Intra-workout: aminoacizi și carbohidrați</a>.</p>`;

const SOURCES = [
  { cite: 'Takii H, Takii Nagao Y, Kometani T, Nishimura T, Nakae T, Kuriki T, Fushiki T. Fluids containing a highly branched cyclic dextrin influence the gastric emptying rate. Int J Sports Med. 2005;26(4):314-9.', pmid: '15900642', doi: '10.1055/s-2004-820999' },
  { cite: 'Furuyashiki T, Tanimoto H, Yokoyama Y, Kitaura Y, Kuriki T, Shimomura Y. Effects of ingesting highly branched cyclic dextrin during endurance exercise on rating of perceived exertion and blood components associated with energy metabolism. Biosci Biotechnol Biochem. 2014;78(12):2117-9.', pmid: '25080121', doi: '10.1080/09168451.2014.943654' },
  { cite: 'Morenas-Aguilar MD, Miras-Moreno S, Chacón-Ventura S și colab. Highly branched cyclic dextrin supplementation and resistance training: A randomized double-blinded crossover trial examining mechanical, metabolic, and perceptual responses. Clin Nutr ESPEN. 2025;65:305-314.', pmid: '39644922', doi: '10.1016/j.clnesp.2024.12.002' },
  { cite: 'Grijota FJ, Toro-Román V, Bartolomé I și colab. Acute Effects of 30 g Cyclodextrin Intake during CrossFit® Training on Performance and Fatigue. J Funct Morphol Kinesiol. 2024;9(1):27.', pmid: '38390927', doi: '10.3390/jfmk9010027' },
  { cite: 'Song KT, Lee H, Sung JY și colab. Effects of Highly Branched Cyclic Dextrin-Based Carbohydrate and Protein Co-Ingestion on Endurance Capacity and Metabolic Response in Soccer Players: A Randomized Crossover Trial. Nutrients. 2026;18(17).', pmid: '42739027', doi: '10.3390/nu18172855' },
  { cite: 'Jeukendrup A. A step towards personalized sports nutrition: carbohydrate intake during exercise. Sports Med. 2014;44 Suppl 1:S25-33.', pmid: '24791914', doi: '10.1007/s40279-014-0148-z' },
  REG_SRC,
];

const RELATED = [
  { handle: 'carbohidrati-intra-workout-rezultate', title: 'Carbohidrați intra-workout: ce notezi în 90 de zile', img: A + 'blog-90-zile-carbohidrati-intra-workout-asteptari-2026-1778412066953.png?v=1792127918', summary: 'Ce notezi când bei carbohidrați la sală.' },
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: A + 'blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Ce bei la ședințele foarte lungi.' },
  { handle: 'apa-de-cocos-intra-workout', title: 'Apa de cocos intra-workout: ce conține și cât bei pe zi', img: A + 'blog-secretele-absorbtiei-carbohidratilor-intra-workout-2026-1775819465453.png?v=1778411404', summary: 'Ce minerale are apa de cocos și cum o folosești la antrenament.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['slab', 'ard', 'energ', 'recuper', 'refacer', 'perform', 'imunit', 'furnizor', 'previn', 'ergogen', 'glico', 'maxim']);
