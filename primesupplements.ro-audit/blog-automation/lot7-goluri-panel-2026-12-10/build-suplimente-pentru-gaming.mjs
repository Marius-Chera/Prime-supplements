// Lotul 7 (10.12.2026), extinderea a doua, nr. 77: articol NOU. Căutare Google: „suplimente gaming”. TEMĂ SENSIBILĂ.
// Regula din brief, aplicată: cafeina nu are mențiuni autorizate; nimic despre viteza de reacție sau despre rezultate promise în joc; doze de cafeină
//   de pe etichete; somn și hidratare; fără minori. Cuvântul „reflex” e pus în lista de control a build-ului.
// Handle verificat azi în Admin API: nu există. Nu există articol publicat sau programat despre gaming.
// Anti-dublură (citite azi): suplimente-pentru-somn-la-sportivi (lot 7: ora cafeinei – doar legat), arzatoare-de-grasimi-efecte-secundare (efectele
//   cafeinei), magneziu-seara-somn-il-iei-doza, frutilu-energy-bautura-cafeina-fara-zahar-cand-bei (nefolosit în text: pagina Frutilu Energy nu
//   declară cantitatea de cafeină), suplimente-pentru-energie-la-sala (lot 7).
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   energy-pump (Energy Pump Shot, stoc 368): „supliment alimentar pentru adulți”; fiolă 25 ml: cafeină anhidră 100 mg, DL-malat de L-citrulină 4000 mg,
//     L-arginină AKG 4000 mg, beta-alanină 3000 mg, 0 g carbohidrați, 20,7 kcal; cel mult 2 fiole pe zi; furnicături de la beta-alanină (pe etichetă).
//     „Conținut ridicat de cafeină. Nu se recomandă pentru copii sau femeile însărcinate sau care alăptează (400 mg/100 ml; 100 mg cafeină/porție de 25 ml).”
//   nitrox (stoc 156): 200 mg cafeină / 20 g. combat-pro (stoc 97): 300 mg cafeină + 30 mg sinefrină / 22 g, o porție pe zi.
//   nitrox-no-stim (stoc 80): cafeina și sinefrina nu apar în lista de ingrediente; nu sub 18 ani.
//   magneziu-bisglicinat-80-caps (stoc 721): 300 mg magneziu bisglicinat (21,52% VNR) + 100 mg magneziu malat / capsulă; 3 capsule pe zi (≈64,5% VNR).
//   daily-vitamin-formula (stoc 83): un plic pe zi; acid pantotenic 93 mg (1550% VNR), zinc 2,5 mg (25% VNR), iod 50 µg (33,3% VNR), magneziu 30 mg
//     (8% VNR – sub 15%, deci fără mențiune pentru magneziu la acest produs); „nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare”.
// Mențiuni (text oficial RO, Reg. 432/2012, citit azi de pe publications.europa.eu/resource/celex/32012R0432), cuvânt cu cuvânt:
//   „Apa contribuie la menținerea funcțiilor fizice și cognitive normale” (informare: cel puțin 2 litri de apă pe zi, din toate sursele; mențiunea e
//     doar pentru apă – aici e redată ca fapt de lege, nu atribuită vreunui produs);
//   „Magneziul contribuie la reducerea oboselii și extenuării”; „Magneziul contribuie la funcționarea normală a sistemului nervos”;
//   „Acidul pantotenic contribuie la performanța mentală normală”; „Zincul contribuie la funcția cognitivă normală”.
//   Cafeină/cofeină: 0 apariții în regulament.
// Studii verificate azi (esummary + rezumat citit): 37563907 (Ribeiro și Poínhos 2024), 33466788 (Lee 2021), 24235903 (Drake 2013),
//   28605236 (Verster 2018, recitit). Din bibliotecă (SURSE-PUBMED.md, metadate reverificate azi): 36862943 (Jagim 2023).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const SHOT = { handle: 'energy-pump', title: 'Energy Pump Shot – pre-workout lichid, fiole de 25 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_ENERGY_PUMP_wild_berries_25_ml_front_f144eb46-1c28-4634-be86-ebd144059a75.jpg?v=1794828908' };
const MG = { handle: 'magneziu-bisglicinat-80-caps', title: 'Magneziu bisglicinat 300 mg – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_MAGNEZIU_80cabs_front.jpg?v=1794828861' };

const SHORT = shortBox([
  '„Suplimentele pentru gaming” sunt, de cele mai multe ori, produse cu cafeină; cafeina nu are nicio mențiune de sănătate autorizată în UE.',
  'Citești miligramele de cafeină pe porție și aduni tot ce bei într-o zi: reperul EFSA pentru adultul sănătos este de 400 mg.',
  'Somnul, apa și pauzele contează mai mult decât orice pudră sau fiolă.',
  'Produsele cu cafeină sunt pentru adulți; etichetele noastre nu le recomandă copiilor.',
]);

const BODY = `<p><strong>Suplimentele pentru gaming sunt, de regulă, băuturi sau pudre cu cafeină, uneori cu vitamine și aminoacizi. Cafeina este un stimulent și nu are nicio mențiune de sănătate autorizată în UE, deci nicio etichetă nu poate promite un rezultat în joc. Pentru un adult contează doza de cafeină de pe etichetă, somnul și apa băută peste zi.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde suplimente pentru sală, nu produse făcute anume pentru jocuri. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-sunt">Ce sunt „suplimentele pentru gaming”</a></li>
  <li><a href="#studii">Ce arată studiile făcute pe jucători</a></li>
  <li><a href="#cata-cafeina">Câtă cafeină scrie pe etichetă</a></li>
  <li><a href="#somn">Sesiunile de seară și somnul</a></li>
  <li><a href="#apa">Apă, mâncare și pauze</a></li>
  <li><a href="#magneziu-vitamine">Magneziu și vitamine: ce mențiuni există</a></li>
  <li><a href="#minori">Nu pentru minori</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-sunt">Ce sunt „suplimentele pentru gaming”</h2>
<p>„Suplimentele pentru gaming” sunt o etichetă de marketing, nu o categorie din lege: în spatele ei găsești aproape mereu cafeină, la care se adaugă vitamine din grupul B, taurină sau aminoacizi.</p>
<p>Le citești ca pe orice supliment: câtă cafeină are porția, câte porții permite eticheta pe zi și cui nu i se recomandă. Noi nu avem un produs „pentru gaming”. Avem pre-workout-uri cu cafeină, gândite pentru antrenament, și produse fără cafeină.</p>

${productBox(SHOT, 'Pre-workout lichid, făcut pentru antrenament: 100 mg de cafeină pe fiola de 25 ml, cel mult două fiole pe zi. Conține și 3000 mg de beta-alanină, care poate da furnicături pe piele. Conținut ridicat de cafeină; nu se recomandă pentru copii sau femeile însărcinate sau care alăptează.', 'Vezi Energy Pump Shot')}

<h2 id="studii">Ce arată studiile făcute pe jucători</h2>
<p>Studiile făcute pe jucători sunt puține și mici, iar concluzia lor este că dovezile lipsesc încă. O trecere în revistă din 2024 a găsit doar 16 studii clinice despre suplimente și jocuri video; 10 au folosit cafeină, în doze de 40–200 mg, cu rezultate amestecate. Autorii notează că folosirea suplimentelor de către jucători nu are susținere în dovezi și că la ei cafeina poate avea atât efecte pozitive, cât și negative (${pubmed('37563907', 'Ribeiro și Poínhos, 2024')}).</p>
<p>Nu există un supliment despre care să se poată spune cinstit că te face să joci mai bine. În ${REG}, lista mențiunilor de sănătate permise, cafeina nu apare deloc.</p>
<p>Despre băuturile energizante, poziția Societății Internaționale de Nutriție Sportivă atrage atenția că folosirea fără măsură poate duce la efecte nedorite și că ele nu sunt pentru copii, femei însărcinate și persoane sensibile la cafeină (${pubmed('36862943', 'Jagim și colab., 2023')}).</p>

<h2 id="cata-cafeina">Câtă cafeină scrie pe etichetă</h2>
<p>Singura cifră care contează la un produs cu cafeină este numărul de miligrame pe porție, înmulțit cu porțiile pe care le iei. Reperul Autorității Europene pentru Siguranța Alimentară (EFSA) pentru adultul sănătos este de 400 mg de cafeină pe zi, din toate sursele: cafea, ceai, băuturi energizante, suplimente (${pubmed('28605236', 'Verster și Koenig, 2018')}).</p>
${table(['Produs', 'Cafeină pe porție (etichetă)', 'Limita de pe etichetă', 'De știut'], [
  ['<a href="/products/energy-pump">Energy Pump Shot</a>, fiolă de 25 ml', '100 mg', 'cel mult două fiole pe zi', 'conține beta-alanină: pot apărea furnicături'],
  ['<a href="/products/nitrox">Nitrox 3D</a>, 20 g', '200 mg', 'prima dată, jumătate de porție', 'nu se combină cu cafea sau băuturi energizante'],
  ['<a href="/products/combat-pro">Combat Pro</a>, 22 g', '300 mg, plus 30 mg sinefrină', 'o porție pe zi', 'făcut pentru antrenamente grele, nu pentru statul pe scaun'],
  ['<a href="/products/nitrox-no-stim">Nitrox No-Stim</a>, 22 g', 'cafeina nu apare în lista de ingrediente', 'doza zilnică de pe etichetă', 'nici sinefrina nu apare în listă'],
])}
<p>Două fiole înseamnă 200 mg, adică jumătate din reperul zilnic. Cafeaua și băuturile energizante din aceeași zi se adună.</p>
<p>Spunem deschis: toate aceste produse sunt pre-workout-uri. Citrulina, arginina și beta-alanina din ele sunt puse pentru efortul fizic și nu au niciun rost la birou. Dacă vrei doar cafeină, o cafea face același lucru. Efectele nedorite ale cafeinei, mai ales alături de sinefrină, sunt descrise în <a href="/blogs/news/arzatoare-de-grasimi-efecte-secundare">suplimente cu cafeină și sinefrină: efecte secundare</a>.</p>

<h2 id="somn">Sesiunile de seară și somnul</h2>
<p>Cafeina luată seara îți scurtează somnul, iar jocurile se joacă mai ales seara. Într-un studiu, 400 mg de cafeină luate la culcare, cu 3 ore sau cu 6 ore înainte au tulburat somnul de fiecare dată, față de placebo (${pubmed('24235903', 'Drake și colab., 2013')}).</p>
<p>La jucătorii profesioniști, somnul este deja o problemă. Un studiu pe 17 jucători din trei țări a măsurat o durată mediană de somn de 6,8 ore pe noapte și o oră mediană de adormire de 3:43 dimineața (${pubmed('33466788', 'Lee și colab., 2021')}). Studiul este mic și doar descrie situația.</p>
<ul>
  <li>Ultima cafeină a zilei: cu cel puțin 6 ore înainte de ora la care vrei să dormi.</li>
  <li>Seara, apă sau o băutură fără cafeină.</li>
  <li>Dacă ești obosit în timpul sesiunii, semnalul este să te oprești, nu să mai iei o doză.</li>
</ul>
<p>Despre oră și somn am scris pe larg în <a href="/blogs/news/suplimente-pentru-somn-la-sportivi">suplimente pentru somn la sportivi</a>.</p>

<h2 id="apa">Apă, mâncare și pauze</h2>
<p>Apa este singurul lucru din această listă care are o mențiune autorizată legată de funcțiile cognitive. ${REG} spune: „Apa contribuie la menținerea funcțiilor fizice și cognitive normale”, cu precizarea că efectul se obține la un consum de cel puțin 2 litri de apă pe zi, din toate sursele.</p>
<ul>
  <li><strong>Apă la îndemână.</strong> O sticlă pe birou, nu a treia doză de energizant.</li>
  <li><strong>Mese adevărate.</strong> O masă înainte de o sesiune lungă, nu gustări dulci din oră în oră.</li>
  <li><strong>Pauze și mișcare.</strong> Te ridici, te întinzi, iar orele de scaun le compensezi cu mers sau sport.</li>
</ul>

<h2 id="magneziu-vitamine">Magneziu și vitamine: ce mențiuni există</h2>
<p>Câteva minerale și vitamine au mențiuni autorizate despre oboseală și funcții mentale normale; ele descriu funcționarea normală a organismului, nu un avantaj în joc. Formulările din regulament sunt:</p>
<ul>
  <li>„Magneziul contribuie la reducerea oboselii și extenuării.”</li>
  <li>„Magneziul contribuie la funcționarea normală a sistemului nervos.”</li>
  <li>„Acidul pantotenic contribuie la performanța mentală normală.”</li>
  <li>„Zincul contribuie la funcția cognitivă normală.”</li>
</ul>
<p>Mențiunile se pot folosi doar la produse care aduc cel puțin 15% din valoarea nutrițională de referință (VNR). <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat 300 mg</a> are pe etichetă 3 capsule pe zi, adică aproximativ 64,5% din VNR. Un plic de <a href="/products/daily-vitamin-formula">Daily Vitamin Formula</a> are 93 mg de acid pantotenic (1550% VNR) și 2,5 mg de zinc (25% VNR); magneziul din el este doar 30 mg (8% VNR), sub prag.</p>
<p>Un supliment nu ține loc de somn. Când și cum se ia magneziul găsești în <a href="/blogs/news/magneziu-seara-somn-il-iei-doza">magneziu seara sau dimineața</a>. Dacă oboseala nu trece nici după ce dormi, mergi la medicul de familie.</p>

<h2 id="minori">Nu pentru minori</h2>
<p>Produsele cu cafeină nu sunt pentru copii și adolescenți, oricât de mult s-ar juca. Etichetele noastre spun:</p>
<ul>
  <li>Energy Pump Shot: „Conținut ridicat de cafeină. Nu se recomandă pentru copii sau femeile însărcinate sau care alăptează (400 mg/100 ml; 100 mg cafeină/porție de 25 ml).”</li>
  <li>Nitrox 3D: „Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate (200 mg cafeină/porție).” Pagina produsului adaugă persoanele sub 18 ani și pe cele sensibile la cafeină.</li>
  <li>Daily Vitamin Formula: nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.</li>
</ul>
<p>Tot ce scrie în acest articol este pentru adulți. Pentru un adolescent care joacă mult, răspunsul este somn, mâncare, apă și mișcare; orice supliment se discută cu părinții și cu medicul. Adulții cu tensiune mare, probleme de inimă sau tratamente întreabă medicul înainte de orice produs cu cafeină.</p>

${productBox(MG, 'Magneziu în capsule vegetale, fără cafeină: 300 mg magneziu bisglicinat și 100 mg magneziu malat pe capsulă. Doza de pe etichetă: 3 capsule pe zi. Magneziul contribuie la reducerea oboselii și extenuării.', 'Vezi Magneziu bisglicinat')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente gaming există?</h3>
<p>Mai ales băuturi și pudre cu cafeină, uneori cu vitamine B, taurină sau aminoacizi. Niciunul nu are o mențiune de sănătate autorizată pentru jocuri, iar cafeina nu are nicio mențiune autorizată în UE.</p>
<h3>Câtă cafeină pe zi poate lua un adult care joacă mult?</h3>
<p>Reperul EFSA pentru adultul sănătos este de 400 mg pe zi, din toate sursele. Aduni cafeaua, băuturile energizante și suplimentele și rămâi la porțiile de pe etichete.</p>
<h3>Pot lua un pre-workout înainte de o sesiune de gaming?</h3>
<p>Un pre-workout este făcut pentru antrenament: pe lângă cafeină are ingrediente fără rost la birou, iar beta-alanina poate da furnicături. Dacă vrei doar cafeină, o cafea ajunge; în orice caz, nu seara.</p>
<h3>Sunt suplimentele pentru gaming potrivite pentru adolescenți?</h3>
<p>Nu cele cu cafeină. Etichetele noastre nu le recomandă copiilor, iar pentru un adolescent contează somnul, mâncarea și apa.</p>

<p>Mineralele și vitaminele în capsule sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Ribeiro FJ, Poínhos R. Nootropic supplements for esports. Int J Vitam Nutr Res. 2024;94(3-4):275-295.', '37563907', '10.1024/0300-9831/a000790'),
  src('Jagim AR și colab. International society of sports nutrition position stand: energy drinks and energy shots. J Int Soc Sports Nutr. 2023;20(1):2171314.', '36862943', '10.1080/15502783.2023.2171314'),
  src('Verster JC, Koenig J. Caffeine intake and its sources: A review of national representative studies. Crit Rev Food Sci Nutr. 2018;58(8):1250-1259.', '28605236', '10.1080/10408398.2016.1247252'),
  src('Drake C și colab. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. J Clin Sleep Med. 2013;9(11):1195-200.', '24235903', '10.5664/jcsm.3170'),
  src('Lee S și colab. Sleep Characteristics and Mood of Professional Esports Athletes: A Multi-National Study. Int J Environ Res Public Health. 2021;18(2):664.', '33466788', '10.3390/ijerph18020664'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'arzatoare-de-grasimi-efecte-secundare', title: 'Suplimente cu cafeină și sinefrină: efecte secundare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-pre-workout-cafeina-produse-sala-16x9.jpg?v=1795907030', summary: 'Palpitații, neliniște, tremor sau somn mai prost: ce se poate întâmpla când aduni cafeina din mai multe surse.' },
  { handle: 'magneziu-seara-somn-il-iei-doza', title: 'Magneziu seara sau dimineața: când se ia și ce doză', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-seara-somn-il-iei-doza.jpg?v=1792059753', summary: 'Eticheta nu fixează o oră; contează doza zilnică luată constant.' },
]);

const META = {
  handle: 'suplimente-pentru-gaming',
  title: 'Suplimente pentru gaming: cafeină, somn și ce scrie pe etichetă',
  seoTitle: 'Suplimente pentru gaming: cafeină, somn, etichetă',
  seoDesc: 'Suplimente pentru gaming: ce conțin, câtă cafeină scrie pe etichetă, ce arată studiile pe jucători și de ce somnul și apa contează mai mult. Doar adulți.',
  summary: 'Suplimentele pentru gaming sunt, de regulă, produse cu cafeină, un stimulent fără nicio mențiune de sănătate autorizată în UE. Un adult citește miligramele de cafeină pe porție, rămâne sub reperul EFSA de 400 mg pe zi din toate sursele și are grijă de somn și de apă; produsele cu cafeină nu sunt pentru minori.',
  keyword: 'suplimente gaming',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:ce-este:suplimente-gaming'],
  imageAlt: '',
  intrebariRadar: [
    'suplimente gaming',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'reflex', 'timp de reacție', 'concentrare maximă', 'energie rapidă', 'câștigi', 'focus'], ['cel mai bun', 'reflex', 'performanț']);
