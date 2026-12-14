// Lotul 9 (14.12.2026), nr. 6: beta-alanina-furnicaturi-doza. Aprobat de Marius pe 14.12.2026 (AUDIT-SUBIECTE-LIPSA-GOOGLE-AI-2026-12-14.md).
// 14.12.2026, verificarea finală (sesiunea principală): scoase 3 rânduri repetate (FAQ „Cât durează furnicăturile?”, rândul „nu arată că produsul lucrează”, punctul ISSN repetat din listă) ca textul să intre sub 1.800 de cuvinte.
// Anti-dublare (14.12.2026): există beta-alanina-cum-sa-citesti-eticheta-suplimente („Beta-alanină: beneficii, furnicături și cum citești eticheta”),
//   axat pe eticheta unui pre-workout fără cafeină (Nitrox No-Stim) și citrulină pură vs malat, cu o secțiune scurtă despre furnicături.
//   Aici intenția e alta: de ce apar furnicăturile, cât țin, cum le reduci și ce doze au folosit studiile față de porțiile din produse. Îl legăm.
// Fapte de produs (descrierile publice citite azi, curl /products/<handle>.js):
//   energy-pump: 3000 mg beta-alanină + 100 mg cafeină / fiolă 25 ml; cel mult 2 fiole/zi; eticheta: „din cauza beta-alaninei, pot apărea senzații
//     de furnicături și înroșire a pielii, a căror intensitate scade sau dispare pe parcursul utilizării”.
//   combat-pro: 4000 mg / 22 g, o porție pe zi, 300 mg cafeină + 30 mg sinefrină. combat-pro-2-0-660g-30-serv: 3900 mg / 22 g, 45 mg sinefrină.
//   nitrox (Nitrox 3D): 2000 mg / 20 g, 200 mg cafeină; prima dată 10 g. nitrox-no-stim: 1000 mg / 22 g; cafeina și sinefrina nu apar în listă.
// Mențiuni: în Reg. 432/2012 (text RO) nu există nicio mențiune pentru beta-alanină sau carnozină.
// PMID verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   26175657 Trexler 2015 (ISSN): 4–6 g/zi timp de 2–4 săptămâni cresc carnozina musculară; singurul efect advers raportat = parestezia (furnicături),
//     atenuată de doze împărțite mai mici (1,6 g) sau de forma cu eliberare prelungită; pare sigură la persoane sănătoase la dozele recomandate.
//   16554972 Harris 2006: după o doză unică (10–40 mg/kg), beta-alanina din plasmă revine la valoarea de bază în 2 h; pierdere urinară <5%;
//     3,2 și 6,4 g/zi (doze de 400 sau 800 mg) 4 săptămâni: carnozina +42,1% și +64,2%.
//   22139410 Décombaz 2012: dozele >800 mg dau frecvent parestezie; 11 adulți, 1,6 g; „ace și înțepături” pe brațe și trunchi, maxim la 15 min,
//     urmând concentrația din plasmă; tabletele cu eliberare lentă: simptome de nedistins de placebo.
//   21847611 Stellingwerff 2012: 31 de tineri; 1,6 g/zi crește carnozina în 2 săptămâni; creșterea depinde doar de totalul consumat (1,6–3,2 g/zi);
//     după oprire scade treptat, ~2% pe săptămână; înroșirea a fost neglijabilă.
//   22270875 Hobson 2012: meta-analiză, 15 lucrări, 360 participanți; efect la eforturi de 60–240 s, nu sub 60 s; mediana totalului consumat 179 g.
//   27797728 Saunders 2017: meta-analiză, 40 de studii, 1461 participanți, efect mediu 0,18; durata efortului influențează rezultatul.
// Calcul aproximativ: 4 antrenamente/săptămână × 4 g (Combat Pro) × 4 săptămâni = 64 g; 4 × 2 g (Nitrox 3D) × 4 = 32 g.
// Linkuri verificate azi cu curl (200): produsele de mai sus, /collections/suplimente-pre-workout, /collections/shot-pre-workout,
//   beta-alanina-cum-sa-citesti-eticheta-suplimente, pre-workout-lichid-fiole-cand-are-sens, pre-workout-ce-contine-cum-alegi.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const EP = { handle: 'energy-pump', title: 'Energy Pump Shot – pre-workout lichid, fiole de 25 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_ENERGY_PUMP_wild_berries_25_ml_front_f144eb46-1c28-4634-be86-ebd144059a75.jpg?v=1794828908' };
const NS = { handle: 'nitrox-no-stim', title: 'Pre-workout fără stimulente Nitrox No-Stim, 660 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH325.jpg?v=1794829000' };

const SHORT = shortBox([
  `Furnicăturile de după un pre-workout vin de la beta-alanină; se numesc parestezie și sunt singurul efect nedorit raportat în poziția ISSN din 2015 (${pubmed('26175657', 'Trexler și colab., 2015')}).`,
  `Apar mai ales la doze de peste 800 mg luate deodată, ating maximul în circa 15 minute și urmează nivelul din sânge (${pubmed('22139410', 'Décombaz și colab., 2012')}).`,
  `Un studiu din 2006 a folosit 3,2–6,4 g pe zi, împărțite, timp de 4 săptămâni (${pubmed('16554972', 'Harris și colab., 2006')}); din produse iei doar porția de pe etichetă.`,
  'Beta-alanina nu are mențiuni de sănătate autorizate în UE.',
]);

const BODY = `<p><strong>Beta-alanina dă furnicături (parestezie) pentru că o doză mai mare de 800 mg, luată deodată, urcă repede în sânge; senzația apare în circa 15 minute și trece. Protocoalele publicate au folosit 3,2–6,4 g de beta-alanină pe zi, împărțite în doze mici. Din pre-workout iei doar porția de pe etichetă.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv pre-workout-uri cu beta-alanină. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Etichetele și sursele au fost verificate pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este beta-alanina</a></li>
  <li><a href="#de-ce-furnicaturi">De ce dă beta-alanina furnicături?</a></li>
  <li><a href="#cat-dureaza">Cât durează furnicăturile și cum le reduci</a></li>
  <li><a href="#doza">Ce doză de beta-alanină au folosit studiile?</a></li>
  <li><a href="#produse">Câtă beta-alanină are o porție de pre-workout</a></li>
  <li><a href="#efort">Ce au măsurat studiile la efort</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este beta-alanina</h2>
<p>Beta-alanina este un aminoacid pe care organismul îl produce singur și pe care mușchii îl folosesc, împreună cu histidina, ca să formeze carnozina. Nu se folosește la construcția proteinelor. În suplimentele de sală apare aproape mereu în pre-workout-uri, alături de citrulină și cafeină.</p>
<p>Un studiu din 2006 a arătat că 3,2 g și 6,4 g de beta-alanină pe zi, luate în doze mici de 400 sau 800 mg timp de 4 săptămâni, au crescut carnozina din mușchi cu 42,1% și cu 64,2% (${pubmed('16554972', 'Harris și colab., 2006')}). Asta descrie ce se întâmplă în mușchi, nu un efect promis: în ${REG}, lista oficială a mențiunilor de sănătate permise în UE, nu există nicio mențiune pentru beta-alanină.</p>

<h2 id="de-ce-furnicaturi">De ce dă beta-alanina furnicături?</h2>
<p>Beta-alanina dă furnicături pentru că, luată într-o doză mai mare deodată, urcă repede în sânge și stimulează nervii din piele. Senzația se numește parestezie, seamănă cu niște înțepături ușoare pe piele și este cunoscută de mult. Eticheta fiolei Energy Pump Shot o scrie direct.</p>
<ul>
  <li>Dozele mai mari de 800 mg luate deodată dau frecvent parestezie; într-un studiu pe 11 adulți cu 1,6 g, senzația de „ace și înțepături” a apărut pe brațe și pe trunchi, cu maximul la 15 minute (${pubmed('22139410', 'Décombaz și colab., 2012')}).</li>
  <li>Intensitatea a urmat aproape exact nivelul de beta-alanină din sânge: crește odată cu el și scade odată cu el (${pubmed('22139410', 'Décombaz și colab., 2012')}).</li>
</ul>
<p>Pe eticheta fiolei Energy Pump Shot scrie că, din cauza beta-alaninei, pot apărea furnicături și înroșirea pielii, a căror intensitate scade sau dispare pe parcursul utilizării. Dacă senzația te deranjează, oprești produsul și vorbești cu medicul.</p>

${productBox(EP, 'Pre-workout lichid, gata de băut: o fiolă de 25 ml are 3000 mg beta-alanină, 4000 mg DL-malat de L-citrulină și 100 mg cafeină. Cel mult două fiole pe zi.', 'Vezi Energy Pump Shot')}

<h2 id="cat-dureaza">Cât durează furnicăturile și cum le reduci</h2>
<p>Furnicăturile durează de obicei cât timp beta-alanina este ridicată în sânge, adică în jur de o oră sau două. După o doză unică, nivelul din plasmă a revenit la valoarea de bază în 2 ore (${pubmed('16554972', 'Harris și colab., 2006')}). Ca să le reduci, ai câteva variante simple, fără să ieși din etichetă.</p>
<ul>
  <li><strong>Începi cu jumătate de porție.</strong> Eticheta Nitrox 3D cere chiar asta la prima utilizare: 10 g în loc de 20 g.</li>
  <li><strong>Alegi o formulă cu mai puțină beta-alanină.</strong> Nitrox No-Stim are 1000 mg pe porție, față de 4000 mg în Combat Pro.</li>
    <li><strong>Știi la ce să te aștepți.</strong> Poziția ISSN notează că furnicăturile se atenuează cu doze mai mici, de 1,6 g, sau cu tablete cu eliberare prelungită (${pubmed('26175657', 'Trexler și colab., 2015')}).</li>
</ul>

<h2 id="doza">Ce doză de beta-alanină au folosit studiile?</h2>
<p>Studiile au folosit, în general, 3,2–6,4 g de beta-alanină pe zi, împărțite în mai multe doze mici, timp de cel puțin 4 săptămâni, pentru că efectul măsurat este creșterea treptată a carnozinei din mușchi (${pubmed('26175657', 'Trexler și colab., 2015')}). Tabelul de mai jos rezumă protocoalele, ca informație, nu ca recomandare de doză.</p>
${table(['Studiu', 'Doza pe zi', 'Durata', 'Ce s-a măsurat'], [
  [pubmed('16554972', 'Harris și colab., 2006'), '3,2 g sau 6,4 g, în doze de 400–800 mg', '4 săptămâni', 'carnozina +42,1% și +64,2%'],
  [pubmed('21847611', 'Stellingwerff și colab., 2012'), '1,6 g sau 3,2 g', '4–8 săptămâni', 'creștere vizibilă din săptămâna 2; după oprire, scădere de circa 2% pe săptămână'],
  [pubmed('26175657', 'Poziția ISSN, 2015'), '4–6 g', '4 săptămâni', 'creșterea carnozinei musculare'],
  [pubmed('22270875', 'Hobson și colab., 2012'), 'diferite', 'diferite', 'mediana totalului consumat: 179 g'],
])}
<p>Studiul pe 31 de tineri a arătat că creșterea carnozinei depinde de cantitatea totală consumată, nu de cât iei într-o singură zi (${pubmed('21847611', 'Stellingwerff și colab., 2012')}). Limitele sunt clare: loturi mici, mai ales bărbați tineri, iar carnozina din mușchi nu este un rezultat pe care îl simți.</p>

<h2 id="produse">Câtă beta-alanină are o porție de pre-workout</h2>
<p>O porție de pre-workout din gama Prime Supplements are între 1000 și 4000 mg de beta-alanină, luată o dată, înainte de antrenament. Toate porțiile trec de pragul de 800 mg de la care apar des furnicăturile, deci senzația este de așteptat, mai ales la primele utilizări.</p>
${table(['Produs', 'Beta-alanină pe porție', 'Porția', 'Stimulente pe porție'], [
  ['<a href="/products/combat-pro">Combat Pro</a>', '4000 mg', '22 g, o porție pe zi', '300 mg cafeină, 30 mg sinefrină'],
  ['<a href="/products/combat-pro-2-0-660g-30-serv">Combat Pro 2.0</a>', '3900 mg', '22 g', '45 mg sinefrină, fără cafeină în listă'],
  ['<a href="/products/energy-pump">Energy Pump Shot</a>', '3000 mg', 'fiolă de 25 ml, cel mult două pe zi', '100 mg cafeină pe fiolă'],
  ['<a href="/products/nitrox">Nitrox 3D</a>', '2000 mg', '20 g; prima dată 10 g', '200 mg cafeină'],
  ['<a href="/products/nitrox-no-stim">Nitrox No-Stim</a>', '1000 mg', '22 g', 'cafeina și sinefrina nu apar în listă'],
])}
<p>Pre-workout-ul se ia doar în zilele de antrenament, așa că totalul este mai mic decât în protocoalele din tabel. Calcul aproximativ: 4 antrenamente pe săptămână cu Combat Pro înseamnă 64 g în 4 săptămâni, iar cu Nitrox 3D, 32 g. Asta nu este un motiv să iei porții în plus: în aceeași lingură vin și stimulente. Produsele nu se recomandă sub 18 ani, în sarcină sau alăptare; dacă ai hipertensiune, afecțiuni cardiace sau urmezi un tratament, discută cu medicul. Diferențele dintre fiolă și pudră sunt în <a href="/blogs/news/pre-workout-lichid-fiole-cand-are-sens">pre-workout lichid în fiole: când are sens</a>; fiolele sunt în colecția <a href="/collections/shot-pre-workout">Shot pre-workout</a>, iar pudrele, în <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>

<h2 id="efort">Ce au măsurat studiile la efort</h2>
<p>Studiile la efort au găsit, în medie, un efect mic, mai ales la eforturile intense care durează între un minut și patru minute. Le rezumăm cu limitele lor; rezultatele sunt medii pe grupuri, nu promisiuni, și nu se transformă în mențiuni pentru produs (${pubmed('27797728', 'Saunders și colab., 2017')}).</p>
<ul>
  <li>O meta-analiză a 15 lucrări, cu 360 de participanți, a găsit un efect la eforturile de 60–240 de secunde și niciun efect la cele sub 60 de secunde (${pubmed('22270875', 'Hobson și colab., 2012')}).</li>
  <li>O meta-analiză mai largă, cu 40 de studii și 1461 de participanți, a găsit un efect mediu mic, de 0,18, și a arătat că durata efortului schimbă rezultatul (${pubmed('27797728', 'Saunders și colab., 2017')}).</li>
</ul>
<p>Pentru eticheta unui pre-workout fără cafeină și restul ingredientelor, citește <a href="/blogs/news/beta-alanina-cum-sa-citesti-eticheta-suplimente">beta-alanina și cum citești eticheta</a> și <a href="/blogs/news/pre-workout-ce-contine-cum-alegi">ce conține un pre-workout și cum alegi</a>.</p>

${productBox(NS, 'Pre-workout cu mai puțină beta-alanină: 1000 mg la porția de 22 g, cu 3753 mg L-citrulină; cafeina și sinefrina nu apar în lista de ingrediente. Tub de 660 g, 30 de porții. Pentru adulți.', 'Vezi Nitrox No-Stim')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>De ce mă furnică pielea după pre-workout?</h3>
<p>De la beta-alanină. O doză de peste 800 mg luată deodată urcă repede în sânge și dă o senzație de înțepături pe piele; în studiul pe 11 adulți a apărut pe brațe și pe trunchi, cu maximul la 15 minute (${pubmed('22139410', 'Décombaz și colab., 2012')}).</p>
<h3>Sunt periculoase furnicăturile de la beta-alanină?</h3>
<p>Poziția ISSN le descrie drept singurul efect nedorit raportat și notează că beta-alanina pare sigură la persoanele sănătoase, la dozele recomandate. Dacă senzația te deranjează sau apare altceva, oprești produsul și vorbești cu medicul.</p>
<h3>Câtă beta-alanină pe zi se ia?</h3>
<p>Din pre-workout, porția de pe etichetă: între 1000 și 4000 mg la produsele noastre. Protocoalele din tabelul de mai sus au folosit 3,2–6,4 g pe zi, împărțite, dar acelea nu sunt recomandări pentru un produs care conține și cafeină.</p>
<h3>Beta-alanina se ia și în zilele fără antrenament?</h3>
<p>Când vine dintr-un pre-workout, nu: produsul se ia înainte de antrenament, pentru că porția conține și stimulente. Urmezi eticheta produsului.</p>`;

const SOURCES = sources([
  src('Trexler ET și colab. International society of sports nutrition position stand: Beta-Alanine. J Int Soc Sports Nutr. 2015;12:30.', '26175657', '10.1186/s12970-015-0090-y'),
  src('Harris RC și colab. The absorption of orally supplied beta-alanine and its effect on muscle carnosine synthesis in human vastus lateralis. Amino Acids. 2006;30(3):279-89.', '16554972', '10.1007/s00726-006-0299-9'),
  src('Décombaz J și colab. Effect of slow-release β-alanine tablets on absorption kinetics and paresthesia. Amino Acids. 2012;43(1):67-76.', '22139410', '10.1007/s00726-011-1169-7'),
  src('Stellingwerff T și colab. Effect of two β-alanine dosing protocols on muscle carnosine synthesis and washout. Amino Acids. 2012;42(6):2461-72.', '21847611', '10.1007/s00726-011-1054-4'),
  src('Hobson RM și colab. Effects of β-alanine supplementation on exercise performance: a meta-analysis. Amino Acids. 2012;43(1):25-37.', '22270875', '10.1007/s00726-011-1200-z'),
  src('Saunders B și colab. β-alanine supplementation to improve exercise capacity and performance: a systematic review and meta-analysis. Br J Sports Med. 2017;51(8):658-669.', '27797728', '10.1136/bjsports-2016-096396'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'beta-alanina-cum-sa-citesti-eticheta-suplimente', title: 'Beta-alanină: furnicături și cum citești eticheta', img: 'https://primesupplements.ro/cdn/shop/articles/blog-cum-sa-citesti-eticheta-suplimente-pre-workout-fara-stimulente-2026-1781318469094.png?v=1792130534', summary: 'Ce verifici pe eticheta unui pre-workout fără cafeină și citrulina pură față de malat.' },
  { handle: 'pre-workout-lichid-fiole-cand-are-sens', title: 'Pre-workout lichid în fiole: când are sens', img: 'https://primesupplements.ro/cdn/shop/articles/blog-pre-workout-lichid-fiole-cand-are-sens.jpg?v=1796397449', summary: 'Ce conține o fiolă Energy Pump Shot, cum se ia și când alegi fiola în loc de pudră.' },
]);

const META = {
  handle: 'beta-alanina-furnicaturi-doza',
  title: 'Beta-alanina: de ce dă furnicături și ce doză se ia',
  seoTitle: 'Beta-alanina: furnicături și doza, pe înțeles',
  seoDesc: 'Beta-alanina: de ce dă furnicături, cât durează și cum le reduci, ce doze au folosit studiile și câtă beta-alanină are o porție de pre-workout.',
  summary: 'Beta-alanina dă furnicături (parestezie) pentru că o doză de peste 800 mg, luată deodată, urcă repede în sânge; senzația apare în circa 15 minute și trece. Studiile au folosit 3,2–6,4 g pe zi, împărțite; din pre-workout iei doar porția de pe etichetă.',
  keyword: 'beta-alanina',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:ingredient:beta-alanina'],
  imageAlt: 'Bărbat în sală care își atinge antebrațul după ce a băut un pre-workout din shaker',
  intrebariRadar: ['De ce dă beta-alanina furnicături?', 'Câtă beta-alanină pe zi?', 'Cât durează furnicăturile de la pre-workout?', 'Sunt periculoase furnicăturile de la beta-alanină?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'pompare', 'energie', 'garantat', 'performanță crescută'], ['garantat', 'beneficii', 'energie', 'pompare']);
