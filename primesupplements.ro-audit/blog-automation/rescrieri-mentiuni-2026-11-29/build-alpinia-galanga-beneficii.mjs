// Rescrierea articolului alpinia-galanga-beneficii (29.11.2026), lotul 3, aprobată de proprietar („Da, ultimele 7”).
// Problema veche: unghiul „beneficii pentru focus fără cafeină” – extract din plante fără mențiune autorizată (mențiunile pentru plante sunt „on hold” în UE).
// Unghi nou: ce este planta (galangal, rizom), ce înseamnă extractul standardizat EnXtra® de pe eticheta Nitrox No-Stim (300 mg/porție),
// ce s-a măsurat în studii (descris neutru, cu limite), siguranță, cine discută cu medicul, statutul în UE. Handle păstrat.
// Anti-canibalizare: pre-workout-ul fără cafeină în general (ce-este-un-pre-workout-fara-cofeina), citicolina (citicolina-ghid-pre-workout-fara-cafeina)
// și creatina din Nitrox No-Stim (pre-workout-cu-creatina) rămân în articolele lor; aici doar linkuri.
// Fapte de produs: Admin API 29.11 (descriere, custom.ingrediente, custom.detalii_produs, prime.curiozitati, reviews 5.0 / 3).
// Studii verificate cu esummary + efetch pe 29.11: 28910196, 32412358, 35114741, 35227783, 33388079.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'nitrox-no-stim', title: 'Pre-workout fără stimulente Nitrox No-Stim, 660 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH325.jpg?v=1794829000' };

const META = {
  handle: 'alpinia-galanga-beneficii',
  id: 'gid://shopify/Article/1023876235639',
  title: 'Alpinia galanga (galangal): ce este și ce scrie pe etichetă',
  seoTitle: 'Alpinia galanga (galangal): ce este și ce scrie pe etichetă',
  seoDesc: 'Alpinia galanga este rizomul de galangal, ruda ghimbirului. Ce înseamnă extractul standardizat EnXtra®, cât are Nitrox No-Stim și ce spune UE.',
  summary: 'Alpinia galanga (galangal) este o plantă din familia ghimbirului, din al cărei rizom se face extractul standardizat EnXtra®. Nitrox No-Stim are 300 mg de EnXtra® pe porția de 22 g; în UE, planta nu are nicio mențiune de sănătate autorizată.',
  keyword: 'alpinia galanga',
  imageAlt: 'Recipient albastru acoperit cu brumă, înconjurat de afine, pe un fundal alb',
};

const SHORT = [
  'Alpinia galanga (galangal) este o plantă din familia ghimbirului; în suplimente se folosește extractul din rizom, tulpina ei subterană.',
  'EnXtra® este marca unui extract standardizat de Alpinia galanga: fiecare lot are aceleași procente de glicozide, polifenoli, flavonoide și taninuri.',
  'Nitrox No-Stim are 300 mg de extract EnXtra® pe porția de 22 g (2 măsuri), conform etichetei.',
  'În UE nu există nicio mențiune de sănătate autorizată pentru Alpinia galanga, deci nu îi promitem niciun efect.',
];

const BODY = `<p><strong>Alpinia galanga, numită și galangal, este o plantă din familia ghimbirului, iar în suplimente se folosește un extract din rizomul ei, cum este EnXtra®, din care Nitrox No-Stim are 300 mg pe porție.</strong> Planta este un condiment obișnuit în bucătăria thailandeză. În UE nu are nicio mențiune de sănătate autorizată, așa că mai jos găsești ce este, ce scrie pe etichetă, ce s-a măsurat la oameni și cine întreabă întâi medicul.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este-alpinia-galanga">Ce este Alpinia galanga</a></li>
  <li><a href="#extract-standardizat">Ce înseamnă extractul standardizat EnXtra®</a></li>
  <li><a href="#eticheta-nitrox-no-stim">Cât Alpinia galanga are Nitrox No-Stim</a></li>
  <li><a href="#ce-s-a-masurat">Ce s-a măsurat în studii</a></li>
  <li><a href="#siguranta">Siguranță și cine discută cu medicul</a></li>
  <li><a href="#statut-ue">Ce statut are Alpinia galanga în UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este-alpinia-galanga">Ce este Alpinia galanga</h2>
<p>Alpinia galanga este o plantă perenă din familia Zingiberaceae, aceeași cu ghimbirul și turmericul. În română i se spune galangal sau galanga mare, iar în bucătărie se folosește rizomul, tulpina subterană groasă din care cresc rădăcinile.</p>
<p>Rizomul de galangal are gust picant, cu note de citrice, și dă gustul specific supelor thailandeze tom yum și tom kha.</p>
<p>O recenzie din 2022 descrie drumul plantei de la condiment la extract pentru suplimente și compușii identificați în rizom: fenilpropanoide, flavonoide și terpene (${pubmed('35227783', 'Ramanunny și colab., 2022')}). Aceeași recenzie arată că majoritatea lucrărilor despre plantă sunt făcute în laborator sau pe animale.</p>
<p>Nu confunda Alpinia galanga cu Alpinia officinarum (galanga mică) sau cu Alpinia oxyphylla, folosită în medicina tradițională chineză. Sunt specii diferite, cu compoziție diferită, iar datele despre una nu se aplică celeilalte.</p>

<h2 id="extract-standardizat">Ce înseamnă extractul standardizat EnXtra®</h2>
<p>Un extract standardizat este un extract la care producătorul garantează, pe fiecare lot, același procent din anumite grupe de compuși. Asta permite ca două loturi diferite să aibă aceeași compoziție declarată, lucru pe care rizomul uscat sau pulberea simplă nu îl pot asigura.</p>
<p>EnXtra® este marca înregistrată a unui extract din rizom de Alpinia galanga. Pe eticheta Nitrox No-Stim, standardizarea apare așa:</p>
${table(['Grupă de compuși', 'Procent în extract', 'Cât înseamnă la 300 mg de extract'], [
  ['Glicozide totale', '30%', '90 mg'],
  ['Polifenoli totali (ca acid galic)', '4%', '12 mg'],
  ['Flavonoide totale (ca echivalent al rutinei)', '3%', '9 mg'],
  ['Taninuri totale (tip pirocatecolic)', '1%', '3 mg'],
])}
<p>Cifrele din ultima coloană sunt cele declarate pe etichetă pentru o porție. „Ca acid galic” sau „ca echivalent al rutinei” arată substanța de referință folosită în laborator ca să măsoare grupa, nu că porția ar conține acid galic sau rutină ca atare.</p>
<p>Când compari două produse cu galangal, verifici dacă e extract sau pulbere de rizom, câte miligrame are porția și dacă eticheta declară standardizarea.</p>

<h2 id="eticheta-nitrox-no-stim">Cât Alpinia galanga are Nitrox No-Stim</h2>
<p>Nitrox No-Stim are 300 mg de extract din rădăcină de EnXtra® Alpinia galanga pe porția de 22 g, adică 2 măsuri amestecate cu 300–400 ml de apă. Tubul de 660 g are 30 de porții.</p>
<p>Extractul este unul dintre ingredientele unei formule mai mari. Porția mai are, printre altele, 3753 mg L-citrulină, 2200 mg creatină monohidrată, 200 mg citicolină și 4,8 mg piperină. Cafeina și sinefrina nu apar în lista de ingrediente.</p>
<ul>
  <li><strong>Citicolina</strong> din aceeași formulă are un ghid separat: <a href="/blogs/news/citicolina-ghid-pre-workout-fara-cafeina">Citicolina în pre-workout fără cafeină: ce este și ce doză</a>.</li>
  <li><strong>Creatina</strong> din porție (2200 mg) o aduni cu alte produse după regulile din <a href="/blogs/news/pre-workout-cu-creatina">Pre-workout cu creatină: cum le combini corect</a>.</li>
  <li><strong>Cum alegi un pre-workout fără cafeină</strong> în general am explicat în <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ghidul Nitrox No-Stim</a>.</li>
</ul>
<p>Eticheta cere 2 măsuri pe zi și interzice depășirea dozei zilnice recomandate. Produsul nu se recomandă persoanelor sub 18 ani și femeilor în perioada de sarcină sau alăptare; pe pagina produsului are nota 5 din 5, din 3 recenzii.</p>

${productBox(P, 'Pre-workout fără cafeină și fără sinefrină în lista de ingrediente, cu 300 mg extract EnXtra® Alpinia galanga și 200 mg citicolină pe porția de 22 g. 30 de porții, aromă Ice Blueberry.', 'Vezi produsul')}

<h2 id="ce-s-a-masurat">Ce s-a măsurat în studii</h2>
<p>Studiile pe oameni cu extractul de Alpinia galanga sunt puține, mici și făcute cu același extract brevetat, deci nu se transformă în promisiuni pentru un produs (${pubmed('28910196', 'Srivastava și colab., 2017')}; ${pubmed('32412358', 'Srivastava și colab., 2021')}). Le descriem doar ca să știi ce au măsurat.</p>
<p>Primul studiu randomizat, dublu-orb, cu placebo și design încrucișat, a inclus 59 de adulți de 18–40 de ani care beau cafea moderat (${pubmed('28910196', 'Srivastava și colab., 2017')}). Fiecare participant a primit pe rând placebo, extractul, cafeină și extract plus cafeină, câte o doză, în vizite diferite. S-a măsurat scorul de alertă din testul pe calculator Attention Network Test, iar autorii au raportat o creștere de circa 12 milisecunde față de punctul de plecare la 3 ore.</p>
<p>Al doilea studiu randomizat, cu placebo, a urmărit timp de 12 săptămâni adulți sănătoși care au luat extractul cu sau fără cafeină (${pubmed('32412358', 'Srivastava și colab., 2021')}). Scopul principal a fost siguranța inimii: electrocardiograma, tensiunea arterială și pulsul nu s-au schimbat semnificativ față de început. Celelalte măsurători au fost scoruri pe chestionare completate de participanți.</p>
${table(['Lucrare', 'Ce a analizat', 'Limita principală'], [
  ['Srivastava și colab., 2017', '59 de adulți, doze unice, test de atenție pe calculator', 'doze unice, diferențe de ordinul milisecundelor, autori de la firma care deține extractul'],
  ['Srivastava și colab., 2021', '12 săptămâni, ECG, tensiune, puls, chestionare', 'aceeași firmă, măsurători în mare parte subiective'],
  ['Shanmugasundaram, 2022', 'toxicitate la șobolani, 90 de zile', 'studiu pe animale, nu pe oameni'],
  ['Ramanunny și colab., 2022', 'recenzie despre plantă și compușii ei', 'majoritatea datelor din laborator și pe animale'],
])}
<p>Pe scurt: două studii mici pe oameni, ale firmei care deține extractul, fără confirmare independentă (${pubmed('28910196', 'Srivastava și colab., 2017')}; ${pubmed('32412358', 'Srivastava și colab., 2021')}). De aceea nu scriem pe site că Alpinia galanga ar face ceva anume.</p>

<h2 id="siguranta">Siguranță și cine discută cu medicul</h2>
<p>Galangalul se consumă de mult ca aliment, dar un supliment cu extract nu e potrivit oricui. Respecți doza de pe etichetă și citești toate ingredientele formulei.</p>
<p>Un studiu de toxicitate pe șobolani, de 90 de zile, cu doze de până la 3000 mg pe kilogram corp, nu a găsit efecte adverse legate de extract (${pubmed('35114741', 'Shanmugasundaram, 2022')}). Pornind de aici, autorul a estimat un aport zilnic acceptabil de 1800 mg pentru om; o porție de Nitrox No-Stim are 300 mg. Datele vin însă din studii pe animale și din studii mici pe oameni.</p>
<ul>
  <li><strong>Sarcină, alăptare și sub 18 ani:</strong> eticheta Nitrox No-Stim nu recomandă produsul; formula are și citicolină, deci nu e destinată copiilor.</li>
  <li><strong>Medicamente:</strong> formula are și piperină (4,8 mg pe porție), studiată în legătură cu enzimele care procesează unele medicamente. Dacă iei un tratament cronic, întreabă medicul sau farmacistul înainte.</li>
  <li><strong>Afecțiuni:</strong> cu boli de inimă, tensiune, rinichi sau ficat, sau înaintea unei operații, discuți cu medicul înainte de orice supliment cu extracte din plante.</li>
</ul>
<p>Dacă te întrebi de ce un pre-workout fără cafeină poate fi o alegere pentru unii: poziția ISSN despre cafeină arată că reacția la ea diferă mult de la om la om (${pubmed('33388079', 'Guest și colab., 2021')}). Alpinia galanga nu e un înlocuitor al cafeinei și nu are aceeași poziție științifică în spate.</p>

<h2 id="statut-ue">Ce statut are Alpinia galanga în UE</h2>
<p>În UE, Alpinia galanga nu are nicio mențiune de sănătate autorizată: lista oficială din ${REG} nu conține nicio frază despre ce face planta în organism.</p>
<p>Mențiunile propuse pentru plante sunt în așteptare („on hold”) la Comisia Europeană, neevaluate până la capăt. Până la o decizie, nu le folosim și nu promitem niciun efect pentru extractul de galangal.</p>

${productBox(P, 'Tub de 660 g, 30 de porții de 22 g, aromă Ice Blueberry (afine). Fără cafeină și sinefrină în lista de ingrediente. Livrare gratuită la comenzi peste 300 de lei.', 'Comandă Nitrox No-Stim')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este Alpinia galanga?</h3>
<p>Alpinia galanga, sau galangal, este o plantă din familia ghimbirului. Rizomul ei se folosește drept condiment în bucătăria thailandeză, iar extractul din rizom apare în unele suplimente.</p>
<h3>Câtă Alpinia galanga are Nitrox No-Stim?</h3>
<p>300 mg de extract EnXtra® pe porția de 22 g (2 măsuri), conform etichetei. Din ele, 90 mg sunt glicozide totale, iar restul grupelor declarate sunt în tabelul de mai sus.</p>
<h3>Alpinia galanga conține cafeină?</h3>
<p>Nu, extractul de Alpinia galanga nu este cafeină. În Nitrox No-Stim, cafeina și sinefrina nu apar în lista de ingrediente.</p>
<h3>Alpinia galanga are mențiuni de sănătate autorizate în UE?</h3>
<p>Nu. Regulamentul (UE) nr. 432/2012 nu conține nicio mențiune pentru Alpinia galanga, iar mențiunile pentru plante sunt în așteptare la nivelul UE, deci niciun produs nu are voie să-i promită un efect.</p>

<p>Mai multe produse găsești în colecția <a href="/collections/suplimente-pre-workout">suplimente pre-workout</a>.</p>`;

const SOURCES = [
  { cite: 'Srivastava S, Mennemeier M, Pimple S. Effect of Alpinia galanga on Mental Alertness and Sustained Attention With or Without Caffeine: A Randomized Placebo-Controlled Study. J Am Coll Nutr. 2017;36(8):631-639.', pmid: '28910196', doi: '10.1080/07315724.2017.1342576' },
  { cite: 'Srivastava S, Mennemeier M, Chaudhary JA. A Randomized Placebo Controlled Clinical Trial Demonstrating Safety & Efficacy of EnXtra® in Healthy Adults. J Am Coll Nutr. 2021;40(3):224-236.', pmid: '32412358', doi: '10.1080/07315724.2020.1753129' },
  { cite: 'Shanmugasundaram D. Subchronic toxicological evaluation of EnXtra™ (standardised extract of Alpinia galanga rhizome) in rats. J Complement Integr Med. 2022;19(3):645-659.', pmid: '35114741', doi: '10.1515/jcim-2021-0526' },
  { cite: 'Ramanunny AK, Wadhwa S, Gulati M și colab. Journey of Alpinia galanga from kitchen spice to nutraceutical to folk medicine to nanomedicine. J Ethnopharmacol. 2022;291:115144.', pmid: '35227783', doi: '10.1016/j.jep.2022.115144' },
  { cite: 'Guest NS, VanDusseldorp TA, Nelson MT și colab. International society of sports nutrition position stand: caffeine and exercise performance. J Int Soc Sports Nutr. 2021;18(1):1.', pmid: '33388079', doi: '10.1186/s12970-020-00383-4' },
  REG_SRC,
];

const RELATED = [
  { handle: 'ce-este-un-pre-workout-fara-cofeina', title: 'Ce este un pre-workout fără cofeină: ghid Nitrox NO-STIM', img: A + 'HILA_13_15_03_17_1447_cacea2eb-578a-4ba4-84b3-dfcef6abccc8.jpg?v=1791864534', summary: 'Ce conține un pre-workout fără cafeină și sinefrină și cum îl folosești.' },
  { handle: 'citicolina-ghid-pre-workout-fara-cafeina', title: 'Citicolina în pre-workout fără cafeină: ce este și ce doză', img: A + 'genereaza-un-flacon-de-pre-workout-pe-masa-pe-care-sa-scrie-no-caffeine-pre-workout-dar-sa-nu-fie-brandurit-flaconul-pe-masa-acelui-flacon-sa-mai-fie-niste-casti-pentru-sala-si-o-stic.png?v=1791878862', summary: 'Ce este citicolina și cât are o porție de Nitrox No-Stim.' },
  { handle: 'pre-workout-cu-creatina', title: 'Pre-workout cu creatină: cum le combini corect', img: A + 'ALLMERCH325.jpg?v=1792108954', summary: 'Cum aduni creatina din pre-workout și din alte produse în aceeași zi.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['stres', 'somn', 'energie', 'recuper', 'refacere', 'rezultat', 'beneficii', 'face efect', 'sursă de', 'focus', 'concentr', 'vigil', 'nootrop']);
