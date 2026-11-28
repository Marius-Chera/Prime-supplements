// Rescrierea articolului fibre-dieta-antiinflamatoare (29.11.2026, lotul 3), aprobată de Marius („Da, ultimele 7”).
// Problema: articolul era construit pe ideea de efect antiinflamator (handle, secțiuni „semne de inflamație”, „alimente
// antiinflamatoare”, glicemie, sațietate, inimă, axa intestin-ficat, oboseală, „microbiom sănătos”) și pe CTA-uri de reclamă.
// Handle NOU: fibre-inulina-acacia-ce-sunt (redirect 301 de pe fibre-dieta-antiinflamatoare, prin redirectNewHandle).
// Unghi nou: ce sunt inulina și fibrele de acacia (guma arabică), prin ce diferă (fermentare rapidă vs lentă, toleranță),
// ce conține Fiber per porție, cum le introduci treptat și cu apă.
// Anti-canibalizare: „suplimente-de-fibre-pe-varste” = aportul EFSA pe vârste și mențiunile UE pe larg;
// „digestie-suplimente-fibre-…” = fibrele de acacia singure și alimentele cu fibre; „ovaz-si-balonare-…” = ovăzul.
// Aici: comparația inulină–acacia și introducerea treptată, cu linkuri spre cele trei.
// Fapte de produs: fiber-blood-orange (descriere + custom.ingrediente / custom.detalii_produs / reviews.*), citite pe 29.11.2026.
// Mențiuni: eticheta declară doar totalul de fibre (7,4 g / 10 g), fără inulina din cicoare cuantificată → nicio mențiune de
// sănătate; doar mențiunea nutrițională „bogat în fibre” (74,0 g/100 g ≥ 6 g/100 g, Reg. 1924/2006).
// Studii verificate cu esummary + efetch pe 29.11.2026: 28165863, 24446899, 27863994, 20497775, 18466655.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, A, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'fiber-blood-orange', title: 'Fiber – băutură cu fibre, aromă portocală roșie, 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH328.jpg?v=1794829001' };
const REG_1924 = '<a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">Regulamentul (CE) nr. 1924/2006</a>';
const REG_2314 = '<a href="https://eur-lex.europa.eu/eli/reg/2015/2314/oj" rel="noopener">Regulamentul (UE) 2015/2314</a>';
const EFSA_E414 = '<a href="https://doi.org/10.2903/j.efsa.2017.4741" rel="noopener">EFSA, 2017</a>';

const META = {
  handle: 'fibre-inulina-acacia-ce-sunt',
  id: 'gid://shopify/Article/1023943442807',
  title: 'Inulina și fibrele de acacia: ce sunt și prin ce diferă',
  seoTitle: 'Inulina și fibrele de acacia: ce sunt și prin ce diferă',
  seoDesc: 'Inulina și fibrele de acacia sunt fibre solubile: de unde vin, de ce una fermentează repede și cealaltă încet, cum le introduci treptat și ce are Fiber.',
  summary: 'Inulina și fibrele de acacia (guma arabică) sunt fibre solubile pe care le fermentează bacteriile din intestinul gros: inulina repede, guma de acacia încet. Le introduci treptat și cu apă; o porție de 10 g de Fiber are 7,4 g de fibre, conform etichetei.',
  keyword: 'inulina și fibrele de acacia',
  imageAlt: 'Ilustrație cu un borcan alb lângă spanac, afine, avocado și semințe de chia pe o masă de lemn',
};

const SHORT = [
  'Inulina este un lanț de fructoză din rădăcina de cicoare; fibrele de acacia sunt guma arabică, o rășină uscată din arborii de acacia.',
  'Ambele sunt fibre solubile, dar inulina fermentează repede, iar guma de acacia încet, cu mai puține gaze la început.',
  'Le introduci treptat, pe parcursul a una-două săptămâni, și bei suficiente lichide.',
  'O porție de 10 g de Fiber are 7,4 g de fibre din cinci ingrediente; eticheta nu arată separat inulina, deci nu are mențiune de sănătate.',
];

const BODY = `<p><strong>Inulina și fibrele de acacia sunt fibre alimentare solubile: intestinul subțire nu le digeră, iar bacteriile din intestinul gros le fermentează. Diferența principală este viteza: inulina fermentează repede, iar guma de acacia încet.</strong> De aceea se găsesc des împreună în amestecurile de fibre, inclusiv în Fiber de la Prime Supplements.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#inulina">Ce este inulina</a></li>
  <li><a href="#acacia">Ce sunt fibrele de acacia (guma arabică)</a></li>
  <li><a href="#diferente">Inulina și fibrele de acacia: prin ce diferă</a></li>
  <li><a href="#toleranta">Toleranța digestivă: ce doze au testat studiile</a></li>
  <li><a href="#fiber">Ce conține Fiber per porție</a></li>
  <li><a href="#treptat">Cum le introduci treptat și cu apă</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="inulina">Ce este inulina</h2>
<p>Inulina este o fibră solubilă formată din lanțuri de fructoză (un fructan), pe care enzimele digestive nu le desfac. În suplimente și în alimentele procesate, inulina se obține de obicei din rădăcina de cicoare.</p>
<p>În mâncare o găsești, în cantități mici, în ceapă, usturoi, praz, sparanghel, anghinare, banane și grâu. Lanțurile scurte se numesc oligofructoză sau fructooligozaharide (FOS); acestea fermentează și mai repede decât inulina cu lanț lung.</p>
<p>O recenzie despre fibre și bacteriile intestinale explică ce se întâmplă cu ele: ajung nedigerate în intestinul gros, unde bacteriile le fermentează și produc gaze și acizi grași cu lanț scurt, precum acetatul, propionatul și butiratul (${pubmed('28165863', 'Holscher, 2017')}).</p>

<h2 id="acacia">Ce sunt fibrele de acacia (guma arabică)</h2>
<p>Fibrele de acacia sunt guma arabică: rășina uscată care se scurge din trunchiul arborilor Acacia senegal și Acacia seyal. Este un polizaharid foarte ramificat, care se dizolvă ușor în apă, fără să o îngroașe mult și aproape fără gust.</p>
<p>Guma arabică e folosită și ca aditivul E414; EFSA a reevaluat-o ca aditiv și n-a găsit motive de îngrijorare la utilizările raportate (${EFSA_E414}). Despre fibrele de acacia singure am scris pe larg în ghidul <a href="/blogs/news/digestie-suplimente-fibre-alimentatie-rezultate-maxime">fibre de acacia: ce sunt și cum le iei</a>.</p>

<h2 id="diferente">Inulina și fibrele de acacia: prin ce diferă</h2>
<p>Inulina și fibrele de acacia diferă mai ales prin structură și prin viteza cu care sunt fermentate: lanțurile simple de inulină sunt desfăcute repede, iar moleculele ramificate de gumă arabică, mai încet.</p>
${table(['Caracteristică', 'Inulină', 'Fibre de acacia (gumă arabică)'], [
  ['Origine', 'rădăcină de cicoare; ceapă, usturoi, praz', 'rășină din arborii Acacia senegal și Acacia seyal'],
  ['Structură', 'lanțuri de fructoză (fructan)', 'polizaharid ramificat (arabinogalactan)'],
  ['În apă', 'se dizolvă, nu face gel', 'se dizolvă, vâscozitate mică'],
  ['Fermentare', 'rapidă, în prima parte a colonului', 'lentă, pe tot colonul'],
  ['Ce simți la doze mari', 'gaze și balonare mai repede', 'de obicei mai puține gaze'],
  ['Ca aditiv alimentar', 'ingredient alimentar', 'E414 (stabilizator)'],
])}
<p>Într-un test de laborator cu materii fecale umane, inulina și FOS au produs gaze și au scăzut pH-ul repede, iar un amestec cu gumă de acacia și fibre de mazăre a fermentat mai lent; la adulții care au primit amestecul, acizii grași cu lanț scurt din scaun au crescut (${pubmed('24446899', 'Koecher și colab., 2014')}). Testul de 24 de ore nu reproduce exact intestinul.</p>
<p>O recenzie despre fibrele din suplimente arată și ea că fibrele solubile ușor fermentate, ca inulina, sunt descompuse aproape complet și nu mai rețin apă la capătul intestinului, spre deosebire de psyllium (${pubmed('27863994', 'McRorie și McKeown, 2017')}).</p>

${productBox(P, 'Pudră pentru băutură cu 7,4 g de fibre în porția de 10 g, din inulină, fibre de acacia, fibre de bambus, făină de ovăz și glucomanan; tub de 500 g cu 50 de porții, conform etichetei.', 'Vezi produsul')}

<h2 id="toleranta">Toleranța digestivă: ce doze au testat studiile</h2>
<p>Toleranța depinde de doză și de viteza de fermentare: la aceeași cantitate, inulina dă mai repede gaze decât guma de acacia, iar lanțurile scurte (FOS) dau mai multe decât inulina cu lanț lung.</p>
<ul>
  <li><strong>Inulina:</strong> într-un studiu randomizat pe 26 de adulți sănătoși, inulina nativă a fost bine tolerată până la 10 g, cu gaze și balonare ușoare, pe când 10 g de oligofructoză au dat mult mai multe simptome (${pubmed('20497775', 'Bonnema și colab., 2010')}). Studiul a testat doze unice.</li>
  <li><strong>Guma arabică:</strong> într-un studiu pe voluntari sănătoși, 5, 10, 20 sau 40 g pe zi, timp de 4 săptămâni, nu au dat efecte nedorite semnificative în chestionare (${pubmed('18466655', 'Calame și colab., 2008')}). Studiul a fost făcut de un producător de gumă arabică.</li>
</ul>
<p>Inulina face parte din FODMAP, carbohidrații fermentabili pe care unele persoane cu colon iritabil îi tolerează greu. Dacă ai colon iritabil sau altă afecțiune digestivă, discută cu medicul sau cu un dietetician înainte să adaugi fibre cu inulină.</p>

<h2 id="fiber">Ce conține Fiber per porție</h2>
<p>Fiber de la Prime Supplements este o pudră pentru băutură cu aromă de portocală roșie, în care inulina e primul ingredient și fibrele de acacia al doilea. Mai conține fibre de bambus, făină de ovăz, glucomanan din rădăcină de konjac și pulbere din fructe de baobab.</p>
${table(['Pe etichetă', 'Porție de 10 g', 'La 100 g'], [
  ['Fibre', '7,4 g', '74,0 g'],
  ['Valoare energetică', '21,0 kcal', '209,7 kcal'],
  ['Carbohidrați, din care zaharuri', '1,1 g / 0,10 g', '10,8 g / 1,0 g'],
  ['Proteine', '0,20 g', '2,0 g'],
  ['Grăsimi', '0,11 g', '1,1 g'],
])}
<p>Eticheta declară doar totalul de fibre, nu cât din cele 7,4 g sunt inulină sau gumă de acacia. Mențiunea de sănătate pentru inulină cere cel puțin 12 g pe zi de inulină nativă din cicoare, declarată pe etichetă (${REG_2314}), deci nu se aplică la Fiber. Se aplică doar mențiunea nutrițională „bogat în fibre”, permisă de la 6 g de fibre la 100 g (${REG_1924}); Fiber are 74,0 g.</p>
<p>Pudra are arome și îndulcitori (sucraloză, acesulfam-K), fără zaharuri adăugate. Conține ovăz, deci nu este fără gluten. Aportul recomandat pe vârste îl găsești în ghidul <a href="/blogs/news/suplimente-de-fibre-pe-varste">suplimente de fibre pe vârste</a>.</p>

<h2 id="treptat">Cum introduci inulina și fibrele de acacia treptat</h2>
<p>Fibrele fermentabile se introduc treptat, pe parcursul a una-două săptămâni, și se beau cu lichide suficiente. O creștere bruscă, mai ales de inulină, poate aduce gaze și balonare în primele zile.</p>
<h3>Cum folosești Fiber</h3>
<ul>
  <li>Amesteci 10 g de pudră (aproximativ 1 măsură) cu 150–250 ml de apă, conform etichetei.</li>
  <li>Bei o porție pe zi, înainte de masă. Bea imediat, pentru că glucomananul îngroașă băutura dacă stă.</li>
  <li>Dacă nu ești obișnuit cu multe fibre, recomandăm jumătate de măsură (5 g) în prima săptămână, apoi porția întreagă, fără să depășești porția de pe etichetă.</li>
  <li>Bea suficiente lichide pe parcursul zilei; vezi și <a href="/blogs/news/bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza">cum bei mai multă apă</a>.</li>
  <li>Tubul de 500 g are 50 de porții: la o porție pe zi, ajunge pentru 50 de zile.</li>
</ul>
<p>La sportivii cu care lucrăm vedem des aceeași greșeală: trec peste noapte la multe fibre și renunță din cauza gazelor. Dacă ovăzul îți dă balonare, citește și <a href="/blogs/news/ovaz-si-balonare-reactii-digestive">ovăz și balonare: reacții normale și semne de alarmă</a>.</p>
<p>Dacă iei medicamente, întreabă medicul sau farmacistul la ce distanță de ele bei fibrele. La sarcină, alăptare sau afecțiuni digestive, discută întâi cu medicul.</p>

${productBox(P, 'Fiber de la Prime Supplements: o porție de 10 g pe zi, înainte de masă, în 150–250 ml de apă. Nota 5 din 5, din 2 recenzii.', 'Comandă Fiber')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Fibrele de acacia sunt același lucru cu guma arabică?</h3>
<p>Da. Fibrele de acacia sunt guma arabică, rășina uscată a arborilor Acacia senegal și Acacia seyal, folosită și ca aditivul E414.</p>
<h3>Ce se tolerează mai ușor, inulina sau fibrele de acacia?</h3>
<p>De obicei, fibrele de acacia, pentru că fermentează mai încet și produc gazele treptat. Inulina e bine tolerată de mulți adulți până la aproximativ 10 g, dar dă mai repede gaze și balonare, mai ales dacă o introduci brusc.</p>
<h3>Pot lua inulină dacă am colon iritabil?</h3>
<p>Discută întâi cu medicul sau cu un dietetician. Inulina face parte din FODMAP și poate accentua simptomele la unele persoane cu colon iritabil.</p>
<h3>Câtă inulină are o porție de Fiber?</h3>
<p>Eticheta nu declară cantitatea de inulină separat, ci doar totalul: 7,4 g de fibre în porția de 10 g. Inulina este primul ingredient din listă, urmată de fibrele de acacia.</p>

<p>Mai multe produse găsești în colecția <a href="/collections/alimente-sanatoase">alimente sănătoase</a>.</p>`;

const SOURCES = [
  { cite: 'Holscher HD. Dietary fiber and prebiotics and the gastrointestinal microbiota. Gut Microbes. 2017;8(2):172-184.', pmid: '28165863', doi: '10.1080/19490976.2017.1290756' },
  { cite: 'Koecher KJ, Noack JA, Timm DA și colab. Estimation and interpretation of fermentation in the gut: coupling results from a 24 h batch in vitro system with fecal measurements from a human intervention feeding study using fructo-oligosaccharides, inulin, gum acacia, and pea fiber. J Agric Food Chem. 2014;62(6):1332-7.', pmid: '24446899', doi: '10.1021/jf404688n' },
  { cite: 'McRorie JW Jr, McKeown NM. Understanding the Physics of Functional Fibers in the Gastrointestinal Tract: An Evidence-Based Approach to Resolving Enduring Misconceptions about Insoluble and Soluble Fiber. J Acad Nutr Diet. 2017;117(2):251-264.', pmid: '27863994', doi: '10.1016/j.jand.2016.09.021' },
  { cite: 'Bonnema AL, Kolberg LW, Thomas W, Slavin JL. Gastrointestinal tolerance of chicory inulin products. J Am Diet Assoc. 2010;110(6):865-8.', pmid: '20497775', doi: '10.1016/j.jada.2010.03.025' },
  { cite: 'Calame W, Weseler AR, Viebke C și colab. Gum arabic establishes prebiotic functionality in healthy human volunteers in a dose-dependent manner. Br J Nutr. 2008;100(6):1269-75.', pmid: '18466655', doi: '10.1017/S0007114508981447' },
  { cite: 'EFSA Panel on Food Additives and Nutrient Sources added to Food (ANS). Re-evaluation of acacia gum (E 414) as a food additive. EFSA Journal. 2017;15(4):4741.', url: 'https://doi.org/10.2903/j.efsa.2017.4741', label: 'doi:10.2903/j.efsa.2017.4741' },
  { cite: 'Regulamentul (UE) 2015/2314 al Comisiei – autorizarea mențiunii de sănătate pentru inulina nativă din cicoare.', url: 'https://eur-lex.europa.eu/eli/reg/2015/2314/oj', label: 'EUR-Lex' },
  { cite: 'Regulamentul (CE) nr. 1924/2006 privind mențiunile nutriționale și de sănătate (anexa: „bogat în fibre”).', url: 'https://eur-lex.europa.eu/eli/reg/2006/1924/oj', label: 'EUR-Lex' },
];

const RELATED = [
  { handle: 'digestie-suplimente-fibre-alimentatie-rezultate-maxime', title: 'Fibre de acacia: ce sunt, cum le iei și ce alimente au fibre', img: A + 'blog-suplimente-fibre-alimentatie-rezultate-maxime-2026-1773539233822_f94a7eca-7807-4d7e-8f81-4b8a3ff9a8ab.png?v=1792127178', summary: 'Guma arabică pe scurt și alimentele cu fibre.' },
  { handle: 'suplimente-de-fibre-pe-varste', title: 'Suplimente de fibre pe vârste: aport, etichetă și mituri', img: A + 'blog-suplimente-fibre-rezultate-reale-mituri-virsta-2026-1776070275387_5ce3a9fc-8c7a-4457-b992-9d6a88372893.png?v=1795906454', summary: 'Cât aport de fibre recomandă EFSA, de la 1 an la adult.' },
  { handle: 'ovaz-si-balonare-reactii-digestive', title: 'Ovăz și balonare: reacții normale vs. semne de alarmă', img: A + 'blog-instant-oat-cream-800g-25-serv-gut-healthy-food-choices-1778998859947.png?v=1779084611', summary: 'Ce e normal în primele zile cu ovăz și când mergi la medic.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['glicem', 'colesterol', 'inim', 'inflam', 'imunit', 'sațietat', 'energie', 'sursă de', 'beneficii', 'rezultat', 'microbiom', 'prebiotic', 'constipa', 'Prime ', 'ş', 'ţ']);
