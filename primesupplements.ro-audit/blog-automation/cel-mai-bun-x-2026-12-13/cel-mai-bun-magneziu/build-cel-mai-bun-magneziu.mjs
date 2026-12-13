// 13.12.2026 (GEO 100): în HTML s-a adăugat direct, după paragraful standard din „Surse”, paragraful „Limitele dovezilor”. Dacă rulezi din nou build-ul, adaugă-l la loc (textul e în cel-mai-bun-magneziu.html) și pune înapoi id-ul în meta.json.
// 13.12.2026 – articol NOU „Cel mai bun magneziu” (#11 din calendarul cel-mai-bun-x-2026-12-13/BRIEF.md), programat 24.12.2026 10:30 UTC.
// Unghi: criteriile + costul pe zi și pe 100 mg de magneziu + pentru cine. NU repetă magneziu-bisglicinat-vs-citrat (absorbție, stomac,
//   studiile care compară formele), magneziu-seara-somn-il-iei-doza (când se ia), potasiu-sau-magneziu-diferenta – doar le leagă.
// Fapte de produs: Admin API (status ACTIVE, metafield custom.detalii_produs, recenzii Judge.me) + /products/<handle>.js, citite pe 13.12.2026.
//   Prețuri de vânzare (fără prețul tăiat): bisglicinat 55 lei, citrat 54 lei, Potassium Complex 67 lei.
//   Bisglicinat: 21,52% VNR pe capsulă → 64,56% VNR la 3 capsule ≈ 242 mg magneziu (calcul, ca în articolul bisglicinat-vs-citrat).
//   Rânduri noi în „Detalii produs” (13.12): ISO 22000, raport RENAR (analiză microbiologică, lotul 0707), notificare AC 4820.
// PMID verificate azi (get_article_metadata, rezumat citit): 34111673 (Pardo 2021), 14596323 (Walker 2003), 17172008 (Nielsen și Lukaski 2006).
// Mențiuni: doar Reg. 432/2012 (magneziu ≥ 15% VNR la doza zilnică – toate trei trec; potasiu 16,2% VNR la Potassium Complex).
// Poza principală: ședința foto (sedinta-foto-sala-sportiva-biceps-produs-prime-1.jpg) – nu există cadru cu magneziul; sală, funcția musculară.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const PRET = { bis: 55, cit: 54, pot: 67 };
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
// cost pe zi = preț ÷ zile pe flacon
const ZI = { bis: PRET.bis * 3 / 80, cit: PRET.cit / 40, pot: PRET.pot * 3 / 80 };
const MG = { bis: 242, cit: 450, pot: 240 };
const per100 = k => lei(ZI[k] / MG[k] * 100);

const B = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };
const C = { handle: 'magnesium-citrate-80-caps', title: 'Citrat de magneziu – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNESIUM_80caps_front.jpg?v=1794828861' };
const K = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };

const SHORT = shortBox([
  `Cel mai bun magneziu este o formă organică (citrat, bisglicinat, malat), cu magneziul pe zi scris clar pe etichetă; formele organice par absorbite mai bine decât cele anorganice (${pubmed('34111673', 'Pardo și colab., 2021')}).`,
  'Compari produsele după miligramele de magneziu la doza zilnică și procentul din VNR (375 mg), nu după masa compusului de pe față.',
  `La prețurile din ${DATA}, magneziul nostru costă între ${lei(ZI.cit)} și ${lei(ZI.pot)} pe zi, după produs.`,
  'Citratul are cel mai mic cost pe zi, bisglicinatul e alegerea pentru stomac sensibil, iar Potassium Complex aduce și potasiu.',
]);

const BODY = `<p><strong>Cel mai bun magneziu este cel cu o formă organică, cu magneziul pe zi scris clar pe etichetă, pe care îl tolerezi și îl iei constant. Între produsele noastre, citratul aduce cel mai mult magneziu pe zi la cel mai mic cost, bisglicinatul e mai blând cu stomacul, iar Potassium Complex adaugă potasiu.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente cu magneziu. Avem un interes în subiect, așa că tabelele de mai jos conțin doar produsele noastre, cu prețul pe zi calculat la vedere, iar afirmațiile despre magneziu au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cel mai bun magneziu”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă pe zi: magneziul nostru comparat</a></li>
  <li><a href="#pentru-cine">Care se potrivește, după situația ta</a></li>
  <li><a href="#mentiune">Ce poți aștepta: mențiunile autorizate în UE</a></li>
  <li><a href="#calitate">Ce scrie pe paginile produselor</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cel mai bun magneziu”</h2>
<p>„Cel mai bun magneziu” nu este o marcă, ci un produs care trece patru verificări: forma, cantitatea de magneziu pe zi, toleranța și costul. Mineralul activ este același în toate; diferă de ce este legat și câte miligrame primești.</p>
<p>Prima verificare este forma. O recenzie sistematică pe 14 studii a găsit că formele anorganice (de exemplu oxidul) par mai puțin biodisponibile decât cele organice și că procentul absorbit depinde de doză (${pubmed('34111673', 'Pardo și colab., 2021')}). Aceeași recenzie notează că, la persoanele sănătoase fără deficit, toate suplimentele de magneziu pot menține nivelurile normale.</p>
<p>Între formele organice, diferențele sunt mici. Într-un studiu randomizat pe 46 de adulți sănătoși, la 300 mg de magneziu pe zi timp de 60 de zile, citratul și chelatul cu aminoacizi s-au absorbit mai bine decât oxidul, iar citratul a dus la cele mai mari valori în ser (${pubmed('14596323', 'Walker și colab., 2003')}). Comparația pe larg, inclusiv toleranța digestivă, este în <a href="/blogs/news/magneziu-bisglicinat-vs-citrat">magneziu bisglicinat sau citrat</a>; aici nu o reluăm.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>Forma organică.</strong> Pe lista de ingrediente cauți citrat, bisglicinat (glicinat) sau malat. Oxidul este mai ieftin, dar se absoarbe mai slab.</li>
  <li><strong>Magneziul pe zi, nu masa compusului.</strong> „300 mg magneziu bisglicinat” înseamnă masa sării, nu magneziul propriu-zis. Cauți procentul din VNR la doza zilnică; VNR pentru magneziu este 375 mg (${REG1169}).</li>
  <li><strong>Pragul pentru mențiuni.</strong> Un produs poate purta mențiunile pentru magneziu doar dacă doza zilnică aduce cel puțin 15% din VNR, adică 56,25 mg de magneziu.</li>
  <li><strong>Câte capsule pe zi și ce capsulă.</strong> Două capsule pe zi se iau mai ușor decât trei. Capsula vegetală contează dacă eviți gelatina.</li>
  <li><strong>Costul pe zi și pe 100 mg de magneziu.</strong> Împarți prețul la zilele pe care le ține flaconul, apoi raportezi la miligramele de magneziu primite.</li>
</ol>
<p>Cum citești rând cu rând eticheta de bisglicinat am explicat în <a href="/blogs/news/magneziu-bisglicinat-rezultate-30-de-zile">magneziu bisglicinat: cum îl iei și ce scrie pe etichetă</a>, iar momentul din zi în <a href="/blogs/news/magneziu-seara-somn-il-iei-doza">magneziu seara sau dimineața: când se ia și ce doză</a>.</p>

${productBox(C, `Magneziu din citrat și carbonat: 225 mg pe capsulă (60% VNR), 450 mg (120% VNR) la doza zilnică de 2 capsule, în timpul mesei. 40 de zile pe flacon, cel mai mic cost pe zi din gama noastră.`, 'Vezi citratul de magneziu')}

<h2 id="cost">Cât costă pe zi: magneziul nostru comparat</h2>
<p>Costul real al unui magneziu se vede pe zi și pe 100 mg de magneziu, nu pe flacon. Mai jos sunt cele trei produse ale noastre cu magneziu, la prețurile din ${DATA}; prețul actual este cel de pe pagina produsului.</p>
${table(['Produs', 'Forma', 'Magneziu pe doza zilnică', 'Capsule pe zi', 'Zile pe flacon', 'Preț', 'Cost pe zi', 'Cost pe 100 mg magneziu'], [
  ['<a href="/products/magnesium-citrate-80-caps">Citrat de magneziu</a>', 'citrat și carbonat de magneziu', '450 mg (120% VNR)', '2', '40', `${PRET.cit} lei`, lei(ZI.cit), per100('cit')],
  ['<a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat Prime Health</a>', 'bisglicinat și malat de magneziu', 'aprox. 242 mg (64,56% VNR)', '3', 'aprox. 26', `${PRET.bis} lei`, lei(ZI.bis), per100('bis')],
  ['<a href="/products/potassium-complex-80-caps">Potassium Complex</a>', 'citrat de magneziu și citrat de potasiu', '240 mg (63,9% VNR) + 324 mg potasiu', '3', 'aprox. 26', `${PRET.pot} lei`, lei(ZI.pot), per100('pot')],
])}
<p>Cum citești tabelul: la bisglicinat, cele 242 mg sunt un calcul aproximativ din procentul de pe etichetă (21,52% VNR pe capsulă × 3). La Potassium Complex, prețul plătește și cele 324 mg de potasiu, deci costul pe 100 mg de magneziu nu se compară direct cu celelalte două. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

<h2 id="pentru-cine">Care se potrivește, după situația ta</h2>
${table(['Dacă vrei…', 'Alegi', 'De ce'], [
  ['cel mai mic cost pe zi și puține capsule', '<a href="/products/magnesium-citrate-80-caps">citratul de magneziu</a>', `${lei(ZI.cit)} pe zi, 2 capsule aduc 450 mg de magneziu`],
  ['un magneziu blând cu stomacul, în capsulă vegetală', '<a href="/products/magneziu-bisglicinat-80-caps">magneziul bisglicinat</a>', 'bisglicinat și malat, capsulă vegetală, doza împărțită în 3 capsule'],
  ['magneziu și potasiu în același produs', '<a href="/products/potassium-complex-80-caps">Potassium Complex</a>', '240 mg magneziu și 324 mg potasiu la 3 capsule'],
])}
<p>La sportivii cu care lucrăm, alegerea se face des după stomac: cine are scaune moi de la citrat trece pe bisglicinat, cine vrea cât mai puține capsule rămâne la citrat. Când transpiri mult și mănânci puține fructe și legume, Potassium Complex acoperă ambele minerale; diferența dintre ele este explicată în <a href="/blogs/news/potasiu-sau-magneziu-diferenta">potasiu sau magneziu</a>.</p>
<p>Nu combina două produse cu magneziu fără să aduni miligramele. Citratul are deja 120% din VNR la doza zilnică, iar dacă iei și Potassium Complex, treci de două ori peste VNR. Citratul și Potassium Complex nu se recomandă sub 18 ani, în sarcină sau alăptare, conform etichetei.</p>

${productBox(B, 'Două forme în fiecare capsulă vegetală: 300 mg magneziu bisglicinat (21,52% VNR) și 100 mg magneziu malat. Doza de pe etichetă: 3 capsule pe zi. Nota 4,75 din 5, din 8 recenzii.', 'Vezi magneziul bisglicinat')}

<h2 id="mentiune">Ce poți aștepta: mențiunile autorizate în UE</h2>
<p>Un supliment cu magneziu poate promite în UE doar mențiunile de sănătate autorizate pentru magneziu (${REG}). Toate cele trei produse trec de pragul de 15% din VNR, deci le pot purta. Mențiunile țin de mineral, nu de formă sau de preț:</p>
<ul>
  <li>magneziul contribuie la reducerea oboselii și extenuării;</li>
  <li>magneziul contribuie la funcționarea normală a sistemului muscular;</li>
  <li>magneziul contribuie la sinteza normală a proteinelor și la menținerea oaselor normale;</li>
  <li>potasiul contribuie la funcționarea normală a sistemului muscular și la menținerea tensiunii arteriale normale (Potassium Complex aduce 16,2% din VNR pentru potasiu).</li>
</ul>
<p>Nu aștepta kilograme în plus la bară. O sinteză despre magneziu și efort arată că efortul intens poate crește necesarul cu 10–20% și că suplimentarea ajută performanța celor cu deficit, dar nu și a celor cu aport adecvat (${pubmed('17172008', 'Nielsen și Lukaski, 2006')}). Detalii în articolul despre <a href="/blogs/news/magneziu-sportivi-cat-iei-eticheta">magneziul la sportivi</a>.</p>

<h2 id="calitate">Ce scrie pe paginile produselor</h2>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP), și sunt notificate la Ministerul Sănătății ca suplimente alimentare. La magneziul bisglicinat, notificarea are numărul AC 4820 din 04.09.2024.</p>
<p>Tot la magneziul bisglicinat, pagina produsului arată, pentru lotul 0707 (fabricat în iulie 2026), raportul unei analize microbiologice făcute într-un laborator acreditat RENAR, din 03.09.2026: drojdii și mucegaiuri, număr total de germeni, E. coli și stafilococ coagulazo-pozitiv sub 10 ufc/g, Salmonella nedetectată în 25 g. Raportul privește acel lot și acești parametri microbiologici.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun magneziu?</h3>
<p>Un magneziu în formă organică (citrat, bisglicinat sau malat), cu magneziul pe zi scris clar pe etichetă, pe care îl tolerezi. Formele organice par absorbite mai bine decât cele anorganice (${pubmed('34111673', 'Pardo și colab., 2021')}); între ele alegi după stomac, capsule și costul pe zi.</p>
<h3>Ce magneziu este mai bun, citratul sau bisglicinatul?</h3>
<p>Niciunul nu iese clar câștigător. Citratul aduce la noi mai mult magneziu pe zi la un cost mai mic, iar bisglicinatul se alege pentru stomac sensibil și capsulă vegetală. Diferențele sunt explicate în <a href="/blogs/news/magneziu-bisglicinat-vs-citrat">magneziu bisglicinat sau citrat</a>.</p>
<h3>Cât costă pe zi magneziul?</h3>
<p>La prețurile din ${DATA}, între ${lei(ZI.cit)} (citratul de magneziu, 2 capsule) și ${lei(ZI.pot)} (Potassium Complex, 3 capsule, cu potasiu inclus). Magneziul bisglicinat costă ${lei(ZI.bis)} pe zi la 3 capsule.</p>
<h3>Pot lua magneziu și potasiu împreună?</h3>
<p>Da, Potassium Complex le are deja în aceeași capsulă: 240 mg de magneziu și 324 mg de potasiu la doza zilnică. Dacă iei și alt supliment cu magneziu, aduni miligramele; dacă ai o afecțiune renală sau iei medicamente pentru tensiune, întrebi medicul înainte.</p>
<h3>Cât magneziu pe zi este suficient?</h3>
<p>VNR pentru magneziu este 375 mg pe zi, din alimente și suplimente la un loc. Urmezi doza de pe eticheta produsului și nu o depășești; la sportivi, necesarul poate crește cu 10–20% (${pubmed('17172008', 'Nielsen și Lukaski, 2006')}).</p>

<p>Toate mineralele sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Pardo MR și colab. Bioavailability of magnesium food supplements: A systematic review. Nutrition. 2021;89:111294.', '34111673', '10.1016/j.nut.2021.111294'),
  'Walker AF și colab. Mg citrate found more bioavailable than other Mg preparations in a randomised, double-blind study. Magnes Res. 2003;16(3):183-91. <a href="https://pubmed.ncbi.nlm.nih.gov/14596323/" rel="noopener">PubMed 14596323</a>',
  'Nielsen FH, Lukaski HC. Update on the relationship between magnesium and exercise. Magnes Res. 2006;19(3):180-9. <a href="https://pubmed.ncbi.nlm.nih.gov/17172008/" rel="noopener">PubMed 17172008</a>',
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'magneziu-bisglicinat-vs-citrat', title: 'Magneziu bisglicinat sau citrat: diferențe și cum alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-antrenament-presa-piept-1.jpg?v=1796655066', summary: 'Diferențele de absorbție și de toleranță dintre cele două forme și cât magneziu primești pe zi din fiecare.' },
  { handle: 'potasiu-sau-magneziu-diferenta', title: 'Potasiu sau magneziu: diferența și când le iei împreună', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-produse-potassium-complex-l-carnitina-1_826cbc89-6a39-4d08-b9ee-1c8fd07bcd1e.jpg?v=1796918564', summary: 'Ce face fiecare mineral, de unde îl iei din mâncare și când are sens un produs cu amândouă.' },
]);

const META = {
  handle: 'cel-mai-bun-magneziu',
  title: 'Cel mai bun magneziu: cum alegi și cât costă pe zi',
  seoTitle: 'Cel mai bun magneziu: criterii și cost pe zi',
  seoDesc: 'Cel mai bun magneziu: formă organică, magneziul pe zi clar pe etichetă. Criteriile după care alegi și costul pe zi, calculat la produsele noastre.',
  summary: 'Cel mai bun magneziu este o formă organică, cu magneziul pe zi scris clar pe etichetă, pe care o tolerezi. Mai jos compari citratul, bisglicinatul și Potassium Complex după magneziul primit și costul pe zi, calculat la vedere.',
  keyword: 'cel mai bun magneziu',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:cel-mai-bun:magneziu'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-sportiva-biceps-produs-prime-1.jpg?v=1794336057',
  imageAlt: 'Sportivă în echipament roșu Prime Supplements, cu brațul flexat, în sala de forță, la ședința foto',
  preturiVerificate: '2026-12-13',
  publishDate: '2026-12-24T10:30:00Z',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['somn', 'crampe', 'stres', 'energie', 'refacere', 'rezultate', 'testat'], ['ieftin', 'somn']);
