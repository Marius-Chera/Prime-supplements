// Lotul 8 (10.12.2026), nr. 12: 10000-de-pasi-pe-zi-cati-km-si-cate-calorii.
// Căutări: 10000 pași în km · 10000 pași calorii · 10000 pași pe zi. Unghi: cifrele (km, kcal, durată) ca estimări cu limite,
//   ce arată studiile despre numărul de pași, ce mănânci în zilele active. Fără promisiuni de slăbire.
// Dubluri verificate (Admin API, 10.12): handle inexistent; niciun articol cu „pași”/„pasi”/„mers”/„plimbare” în titlu.
//   Perechea din lot 8 (nr. 13, mers-pe-jos-beneficii-ce-arata-studiile) tratează viteza, durata și studiile despre mers;
//   aici: numărul de pași, conversia în km și kcal. Nu se leagă între ele (nr. 13 nu e publicat și nu e în loturile 5–7).
// Cifre de energie: compendiul de activități 2024 (pacompendium.com, categoria Walking, citit 10.12.2026):
//   17170 mers 2,5 mph (≈4,0 km/h), suprafață plană = 3,0 MET; 17190 mers 2,8–3,4 mph (≈4,5–5,5 km/h), ritm moderat = 3,8 MET;
//   17200 mers 3,5–3,9 mph (≈5,6–6,3 km/h), alert = 4,8 MET. Citat în text prin lucrarea compendiului (PubMed 38242596).
//   Calcul propriu: kcal ≈ MET × kg × ore (1 MET ≈ 1 kcal/kg/oră); „net” = (MET − 1) × kg × ore. 10000 de pași la 100 pași/min = 100 min.
//   Distanța: 10000 × lungimea pasului (0,6 / 0,7 / 0,8 m) = 6 / 7 / 8 km – calcul, nu valoare din studiu.
// Fapte de produs (Admin API în citire, 10.12.2026; ACTIVE, cu stoc):
//   prime-whey-1000g (465): 30 g cu 150–200 ml apă sau lapte, 1–4 porții/zi; 24,4 g proteine, 120,6 kcal (Blueberry Vanilla); 33 porții.
//   crema-de-orez-caramel-sarat (188): aliment; porție 45 g cu 150–200 ml apă sau lapte rece, fără fierbere; 155,2 kcal, 33,4 g glucide,
//     3,9 g proteine, 0,5 g grăsimi; 22 de porții; poate conține urme de lapte, ou, soia, grâu, pește.
// Mențiuni (Reg. 432/2012): proteinele (creșterea / menținerea masei musculare).
// Studii verificate azi cu esummary + efetch (rezumat citit): 35247352 (Paluch 2022, 15 cohorte, 47.471 adulți; quartile 3553/5801/7842/10901
//   pași; HR 0,60/0,55/0,47; platou 6000–8000 la ≥60 ani, 8000–10000 sub 60 ani), 40713949 (Ding 2025, 57 studii, 31 în meta-analiză;
//   7000 vs 2000 pași: mortalitate HR 0,53; inflexiune 5000–7000), 21798015 (Tudor-Locke 2011: adulții sănătoși 4000–18000 pași/zi,
//   10000 rezonabil; 100 pași/min = prag pentru intensitate moderată; 7000–8000 pași/zi ≈ minimul de MVPA), 38242596 (Herrmann 2024, compendiul).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };
const RICE = { handle: 'crema-de-orez-caramel-sarat', title: 'Cremă de orez Prime Creamy Rice – caramel sărat, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/2_eca46c98-8128-47b9-bd0a-569154ae236b.jpg?v=1794828956' };
const COMP = pubmed('38242596', 'Herrmann și colab., 2024');

const SHORT = shortBox([
  '10000 de pași pe zi înseamnă aproximativ 6–8 km, după lungimea pasului, și în jur de 100 de minute de mers, dacă îi faci în ritm moderat.',
  'La 75 kg, mersul acesta consumă aproximativ 375–475 kcal în total, din care cam 250–350 kcal peste ce ai fi consumat stând (calcul din compendiul de activități).',
  `Cifra de 10000 nu este un prag magic: în studiile mari, riscul a scăzut până pe la 6000–10000 de pași, în funcție de vârstă (${pubmed('35247352', 'Paluch și colab., 2022')}).`,
  'În zilele active nu ai nevoie de suplimente speciale; contează mesele obișnuite și proteinele împărțite în zi.',
]);

const BODY = `<p><strong>10000 de pași pe zi sunt aproximativ 6–8 km, în funcție de lungimea pasului, și cam 100 de minute de mers în ritm moderat. Pentru un adult de 75 kg, asta înseamnă în jur de 375–475 kcal consumate în timpul mersului. Sunt estimări: ceasul sau telefonul îți poate arăta altă cifră.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente. Cifrele de mai jos sunt calcule făcute de noi din tabelele publicate; la masă dăm exemple cu produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cati-km">Câți km sunt 10000 de pași</a></li>
  <li><a href="#cate-calorii">Câte calorii consumi la 10000 de pași</a></li>
  <li><a href="#de-unde-vine">De unde vine cifra de 10000 și ce arată studiile</a></li>
  <li><a href="#ritmul">Ritmul contează: pași pe minut</a></li>
  <li><a href="#ce-mananci">Ce mănânci în zilele active</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cati-km">Câți km sunt 10000 de pași</h2>
<p>10000 de pași sunt între 6 și 8 km pentru majoritatea adulților, pentru că distanța depinde de lungimea pasului tău. Calculul e simplu: numărul de pași înmulțit cu lungimea unui pas.</p>
${table(['Lungimea pasului', 'Distanța la 10000 de pași', 'Cine are, de obicei, un pas așa'], [
  ['0,6 m', 'aprox. 6 km', 'persoane mai scunde, mers liniștit'],
  ['0,7 m', 'aprox. 7 km', 'mers obișnuit, pe stradă'],
  ['0,8 m', 'aprox. 8 km', 'persoane mai înalte, mers alert'],
])}
<p>Cum afli pasul tău: mergi 100 m măsurați (pe o pistă de atletism sau între doi stâlpi cu distanța cunoscută) și numeri pașii. Dacă ai făcut 140 de pași, pasul tău are aproximativ 0,71 m, iar 10000 de pași sunt cam 7,1 km.</p>
<p>Câte minute durează: un adult face, la mers moderat, cel puțin 100 de pași pe minut (${pubmed('21798015', 'Tudor-Locke și colab., 2011')}). La acest ritm, 10000 de pași strânși doar din mers continuu înseamnă aproximativ 100 de minute. În realitate îi aduni pe parcursul zilei, din drumuri, scări și treburi prin casă.</p>

${productBox(RICE, 'Aliment, nu supliment: o porție de 45 g are 155,2 kcal și 33,4 g de glucide, din care 0,3 g zaharuri. Se prepară cu 150–200 ml de apă sau lapte rece, fără fierbere.', 'Vezi crema de orez')}

<h2 id="cate-calorii">Câte calorii consumi la 10000 de pași</h2>
<p>La 10000 de pași consumi aproximativ 3–3,8 kcal pe kilogram de corp și pe oră de mers, deci în jur de 300–570 kcal în total, după greutate și ritm. Cifrele vin din compendiul de activități fizice, care dă costul energetic al fiecărei activități în MET (${COMP}).</p>
<p>În compendiul din 2024, mersul pe teren plan are 3,0 MET la aproximativ 4 km/h, 3,8 MET în ritm moderat (aproximativ 4,5–5,5 km/h) și 4,8 MET în ritm alert (aproximativ 5,6–6,3 km/h) (${COMP}). Un MET înseamnă aproximativ 1 kcal pe kilogram pe oră, adică ce consumi stând.</p>
${table(['Greutatea ta', 'Total în 100 de minute (3,0–3,8 MET)', 'Peste ce ai consuma stând'], [
  ['60 kg', 'aprox. 300–380 kcal', 'aprox. 200–280 kcal'],
  ['75 kg', 'aprox. 375–475 kcal', 'aprox. 250–350 kcal'],
  ['90 kg', 'aprox. 450–570 kcal', 'aprox. 300–420 kcal'],
])}
<p>Calcul aproximativ: MET × kg × ore, pentru 100 de minute de mers. Coloana a treia scade un MET, adică energia pe care ai fi cheltuit-o oricum. Valorile din compendiu sunt medii pentru adulți de 19–59 de ani; persoana ta concretă poate consuma mai mult sau mai puțin. Urcatul, rucsacul și ritmul alert ridică cifra.</p>
<p>De ce diferă de ceas: aplicațiile folosesc formule proprii, iar unele afișează totalul zilei. Folosește cifra ca reper.</p>

<h2 id="de-unde-vine">De unde vine cifra de 10000 și ce arată studiile</h2>
<p>Cifra de 10000 de pași este un reper rotund, popular, nu un prag găsit în studii. O recenzie despre câți pași pe zi sunt suficienți notează că adulții sănătoși fac de obicei între 4000 și 18000 de pași pe zi și că 10000 este o țintă rezonabilă pentru ei; minimul de activitate moderată recomandată corespunde cam la 7000–8000 de pași pe zi (${pubmed('21798015', 'Tudor-Locke și colab., 2011')}).</p>
<p>O meta-analiză pe 15 cohorte, cu 47.471 de adulți urmăriți în medie 7,1 ani, a comparat grupurile după pași. Față de cei cu aproximativ 3553 de pași pe zi, cei cu aproximativ 10901 de pași au avut un risc de deces din orice cauză cu 53% mai mic. Scăderea s-a oprit pe la 6000–8000 de pași la cei peste 60 de ani și pe la 8000–10000 la cei mai tineri (${pubmed('35247352', 'Paluch și colab., 2022')}).</p>
<p>O meta-analiză din 2025, cu 57 de studii, a găsit că 7000 de pași pe zi, față de 2000, s-au asociat cu un risc de deces cu 47% mai mic; autorii spun că 10000 rămâne o țintă bună pentru cei mai activi, iar 7000 poate fi una mai realistă pentru alții (${pubmed('40713949', 'Ding și colab., 2025')}).</p>
<p>Limitele: ambele meta-analize adună studii observaționale, care arată o asociere, nu o cauză (${pubmed('40713949', 'Ding și colab., 2025')}); cei care merg mult pot avea și alte obiceiuri.</p>

<h2 id="ritmul">Ritmul contează: pași pe minut</h2>
<p>Pe lângă numărul de pași, contează și cât de repede îi faci. Pragul de aproximativ 100 de pași pe minut marchează mersul de intensitate moderată la adulți (${pubmed('21798015', 'Tudor-Locke și colab., 2011')}).</p>
<p>În meta-analiza pe 15 cohorte, un ritm mai alert în cele mai active 30 de minute ale zilei s-a asociat cu un risc mai mic și după ce autorii au ținut cont de totalul de pași (${pubmed('35247352', 'Paluch și colab., 2022')}). Practic: dacă poți, fă o parte din pași într-o plimbare alertă de 20–30 de minute, în care vorbești, dar nu poți cânta.</p>
<ul>
  <li><strong>Începi de la cât faci acum.</strong> Dacă ai 4000 de pași pe zi, adaugă 1000–2000 pe rând, nu sări direct la 10000.</li>
  <li><strong>Strânge pași din drumuri.</strong> O stație mai devreme, scările, o plimbare după masă.</li>
  <li><strong>Încălțăminte comodă și apă</strong> vara; la ture lungi pe munte citește ghidul despre <a href="/blogs/news/suplimente-pentru-drumetii-si-munte">ce iei în rucsac</a>.</li>
</ul>

<h2 id="ce-mananci">Ce mănânci în zilele active</h2>
<p>În zilele cu mulți pași mănânci normal, la ore regulate, și nu ai nevoie de suplimente speciale pentru mers. Câteva sute de kcal în plus se acoperă dintr-o gustare sau dintr-o porție mai mare la masă.</p>
<ul>
  <li><strong>Micul dejun:</strong> dacă pleci pe jos dimineața, o porție de cremă de orez de 45 g se face în două minute, cu apă sau lapte. <a href="/products/crema-de-orez-caramel-sarat">Crema de orez caramel sărat</a> are 33,4 g de glucide și 3,9 g de proteine la porție; detalii în <a href="/blogs/news/crema-de-orez-ce-este-la-ce-foloseste">ce este crema de orez</a>.</li>
  <li><strong>Proteinele:</strong> împărțite în 3–4 mese. Dacă îți lipsesc din mâncare, o porție de <a href="/products/prime-whey-1000g">Prime Whey</a> are 24,4 g de proteine și 120,6 kcal (aroma Blueberry Vanilla). Din ${REG}: „Proteinele contribuie la menținerea masei musculare”.</li>
  <li><strong>Apa:</strong> bei după sete și mai mult vara; mersul obișnuit nu cere băuturi pentru sportivi.</li>
</ul>
<p>Dacă scopul tău este greutatea, discută cu medicul sau cu un specialist în nutriție: mersul ajută la consumul zilnic, dar cântarul depinde de toată alimentația. Celelalte variante de proteine sunt în colecția <a href="/collections/pudra-proteica">Proteine</a>.</p>

${productBox(WHEY, 'Proteină din zer: 24,4 g de proteine la porția de 30 g (aroma Blueberry Vanilla), cu 150–200 ml de apă sau lapte. Eticheta recomandă 1–4 porții pe zi, după necesar.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Câți km înseamnă 10000 de pași?</h3>
<p>Aproximativ 6–8 km, după lungimea pasului. Cu un pas de 0,7 m, 10000 de pași sunt cam 7 km; îți afli pasul numărând câți pași faci pe 100 m măsurați.</p>
<h3>Câte calorii consumi la 10000 de pași?</h3>
<p>Pentru 75 kg, aproximativ 375–475 kcal în cele circa 100 de minute de mers, din care cam 250–350 kcal peste ce ai consuma stând. Cifra crește cu greutatea, cu ritmul și cu urcușul; este un calcul din valorile medii ale compendiului de activități.</p>
<h3>Câți pași pe zi sunt recomandați?</h3>
<p>Nu există o cifră unică. Riscul a scăzut până pe la 6000–8000 de pași la cei peste 60 de ani și până pe la 8000–10000 la cei mai tineri (${pubmed('35247352', 'Paluch și colab., 2022')}); 7000 de pași pe zi este deja o țintă cu sens.</p>
<h3>Cât durează să faci 10000 de pași?</h3>
<p>Aproximativ 100 de minute de mers continuu în ritm moderat, la circa 100 de pași pe minut. De obicei îi strângi în toată ziua, nu dintr-o singură plimbare.</p>
<h3>Merită să faci 10000 de pași pe zi?</h3>
<p>Dacă ești deja activ, da, este o țintă bună. Dacă pornești de la puțini pași, crește treptat: și trecerea de la 4000 la 7000 de pași contează.</p>`;

const SOURCES = sources([
  src('Paluch AE și colab. Daily steps and all-cause mortality: a meta-analysis of 15 international cohorts. Lancet Public Health. 2022;7(3):e219-e228.', '35247352', '10.1016/S2468-2667(21)00302-9'),
  src('Ding D și colab. Daily steps and health outcomes in adults: a systematic review and dose-response meta-analysis. Lancet Public Health. 2025;10(8):e668-e681.', '40713949', '10.1016/S2468-2667(25)00164-1'),
  src('Tudor-Locke C și colab. How many steps/day are enough? For adults. Int J Behav Nutr Phys Act. 2011;8:79.', '21798015', '10.1186/1479-5868-8-79'),
  src('Herrmann SD și colab. 2024 Adult Compendium of Physical Activities: A third update of the energy costs of human activities. J Sport Health Sci. 2024;13(1):6-12.', '38242596', '10.1016/j.jshs.2023.10.010'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cand-se-ia-proteina', title: 'Când se ia proteina: înainte sau după antrenament? Ce contează', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-whey-isolate-proteina-prime-whey-go-protein-timing-1775824267307.png?v=1792129206', summary: 'Totalul de proteine din zi contează mai mult decât minutul în care bei shake-ul.' },
  { handle: 'crema-de-orez-ce-este-la-ce-foloseste', title: 'Ce este crema de orez și la ce folosește', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-crema-de-orez-7_ae4e7b72-f3aa-4aec-bc70-969804fee69a.jpg?v=1796655146', summary: 'O pudră din făină de orez care se face cu apă sau lapte rece, fără fierbere.' },
]);

const META = {
  handle: '10000-de-pasi-pe-zi-cati-km-si-cate-calorii',
  title: '10000 de pași pe zi: câți km sunt și câte calorii consumi',
  seoTitle: '10000 de pași pe zi: câți km și câte calorii',
  seoDesc: '10000 de pași pe zi înseamnă aproximativ 6–8 km și 100 de minute de mers. Câte calorii consumi după greutate și ce arată studiile despre numărul de pași.',
  summary: '10000 de pași pe zi înseamnă aproximativ 6–8 km, după lungimea pasului, și în jur de 100 de minute de mers moderat; la 75 kg, mersul consumă cam 375–475 kcal. Studiile mari arată că riscul scade până pe la 6000–10000 de pași, în funcție de vârstă, deci 10000 nu este un prag magic.',
  keyword: '10000 de pași pe zi',
  tags: ['Proteine', 'hub:pudra-proteica', 'intent:altele:10000-pasi-pe-zi'],
  imageAlt: 'Adult care merge alert pe o alee de parc dimineața, cu pantofi sport și sticlă de apă',
  intrebariRadar: ['Câți km înseamnă 10000 de pași?', 'Câte calorii consumi la 10000 de pași?', 'Câți pași pe zi sunt recomandați?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'energie', 'sursă de', 'arde', 'kilogramele'], ['garantat', 'slăb', 'energie', 'arde']);
