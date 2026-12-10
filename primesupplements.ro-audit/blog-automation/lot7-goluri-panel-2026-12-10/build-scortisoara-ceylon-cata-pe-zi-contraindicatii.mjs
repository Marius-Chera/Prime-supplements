// Lotul 7, extinderea din 10.12.2026, nr. 30: articol NOU „scorțișoară ceylon beneficii și contraindicații” · „scorțișoară ceylon capsule”.
// Anti-dublare (verificat 10.12.2026, articles title:scor* + curl): un singur articol publicat,
//   scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta („Scorțișoară Ceylon vs Cassia: diferențe și care e mai bună”, rescris 28.11).
//   Suprapunere parțială: acela are deja secțiunea despre cumarină (doza zilnică tolerabilă, tabel pe greutăți la 3.000 mg/kg) și întrebarea
//   „Câtă scorțișoară pot mânca pe zi?”. Aici unghiul îngust din handle: câtă Ceylon pe zi, contraindicații (ambalaj + când întrebi medicul),
//   „beneficii” = ce e autorizat, capsule vs pudră (nu vindem capsule). Comparația Ceylon/Cassia și recunoașterea pe raft rămân acolo (legat).
//   Handle-ul nu există (articles handle:… gol, URL 404).
// Fapte de produs (Admin API, doar citire, 10.12.2026): scortisoara-ceylon-bio-200g ACTIVE, totalInventory 27; ALIMENT (nu supliment
//   alimentar), un singur ingredient: scorțișoară de Ceylon pudră bio; 200 g, pungă din hârtie kraft; la 100 g: 247 kcal, fibre 54,3 g,
//   carbohidrați 79,9 g (zaharuri 2,2 g), proteine 3,9 g, grăsimi 3,2 g; alergeni: unitate care procesează lapte, ou, soia, gluten, pește;
//   păstrare: loc răcoros, ferit de lumină, umiditate și căldură excesivă. Ambalajul NU are doză zilnică și nici atenționări de sănătate.
// Mențiuni de sănătate: scorțișoara NU are nicio mențiune autorizată în UE; nu se folosește niciuna.
// Cumarina: doza zilnică tolerabilă 0,1 mg/kg corp, stabilită de EFSA în 2004 și confirmată pe date umane de BfR: verificată azi în rezumatul
//   20024932 (Abraham 2010). Avizul EFSA din 2008 (doi:10.2903/j.efsa.2008.793) nu a putut fi citit (403 la PDF; pagina arată doar titlul
//   și data adoptării, 8.07.2008) → NU se folosește afirmația despre depășirea temporară a limitei și nu e pus la surse.
//   Limitele din alimente (50/20/15/5 mg/kg): Reg. (CE) 1334/2008, anexa III partea B, citit azi pe EUR-Lex (versiunea RO).
// Studii verificate azi, 10.12.2026 (efetch rezumat): 29282046 (Ranasinghe 2017, fază I; NU se folosesc rezultatele despre tensiune și
//   lipide), 29661513 (Hajimonfarednejad 2019); din bibliotecă, recitite azi: 20024932 (Abraham 2010), 23627682 (Wang 2013),
//   22761548 (Blahová 2012); din bibliotecă: 24148965 (Ranasinghe 2013).
// Poză propusă: nu există cadru de ședință cu scorțișoara; cel mai apropiat: sedinta-foto-sala-sportiva-instant-oats-prime-health-1.jpg.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'scortisoara-ceylon-bio-200g', title: 'Scorțișoară de Ceylon pudră bio – 200 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_SCORTISOARADECELYON_200g_front.jpg?v=1794828862' };
const REG_AROME = '<a href="https://eur-lex.europa.eu/eli/reg/2008/1334/oj" rel="noopener">Regulamentul (CE) nr. 1334/2008</a>';

const SHORT = shortBox([
  'Pentru scorțișoara de Ceylon nu există o doză zilnică oficială: este un condiment și se folosește în cantități de bucătărie, de la un vârf de cuțit la o linguriță.',
  'Reperul oficial privește cumarina: doza zilnică tolerabilă este 0,1 mg pe kilogram corp, adică 6 mg la 60 kg. Ceylon are doar urme; Cassia poate atinge limita cu 1–2 g.',
  'În UE, scorțișoara nu are nicio mențiune de sănătate autorizată, deci „beneficiile” nu pot fi promise.',
  'Capsulele cu scorțișoară Ceylon sunt suplimente; noi vindem doar pudra, ca aliment. Cu tratament, afecțiuni, sarcină sau alăptare, întrebi medicul înainte de cantități mari.',
]);

const BODY = `<p><strong>Scorțișoara de Ceylon nu are o doză zilnică oficială, pentru că este un condiment: o folosești în cantități de bucătărie, până la aproximativ o linguriță pe zi. Reperul oficial este doza zilnică tolerabilă de cumarină, 0,1 mg pe kilogram corp, iar Ceylon conține doar urme de cumarină.</strong> Contraindicații tipărite pe ambalaj nu există, fiind aliment; întrebi medicul dacă ai alergii, iei tratament sau vrei cantități mari.</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile produse. Exemplul folosește scorțișoara noastră de Ceylon, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice pungă.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cata-pe-zi">Câtă scorțișoară de Ceylon pe zi</a></li>
  <li><a href="#cumarina">Cumarina și doza zilnică tolerabilă</a></li>
  <li><a href="#contraindicatii">Scorțișoară de Ceylon: contraindicații</a></li>
  <li><a href="#beneficii">Beneficii: ce este autorizat și ce arată studiile</a></li>
  <li><a href="#capsule">Scorțișoară Ceylon capsule sau pudră</a></li>
  <li><a href="#cum-o-folosesti">Cum o folosești în bucătărie</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cata-pe-zi">Câtă scorțișoară de Ceylon pe zi</h2>
<p>Din scorțișoara de Ceylon folosești cât cere rețeta: de la un vârf de cuțit până la o linguriță pe zi, adică aproximativ 2,5 g. Nicio autoritate nu a stabilit o „doză zilnică recomandată” pentru scorțișoară, iar pe punga noastră nu scrie una, pentru că produsul este un aliment, nu un supliment.</p>
<p>Singura limită oficială legată de scorțișoară privește cumarina, un compus natural aflat mai ales în scorțișoara Cassia, cea obișnuită din comerț. De aici vine și diferența practică: la Ceylon, cumarina nu este factorul care îți limitează lingurița; la Cassia, este.</p>
<p>Ce aduce o linguriță, calculat din eticheta <a href="/products/scortisoara-ceylon-bio-200g">scorțișoarei de Ceylon pudră bio</a> (247 kcal și 54,3 g de fibre la 100 g): aproximativ 6 kcal și 1,4 g de fibre (calcul aproximativ).</p>

${productBox(P, 'Scorțișoară de Ceylon măcinată, din agricultură ecologică, un singur ingredient. Pungă de 200 g din hârtie kraft, din gama Prime Health; este aliment, nu supliment.', 'Vezi scorțișoara de Ceylon')}

<h2 id="cumarina">Cumarina și doza zilnică tolerabilă</h2>
<p>Doza zilnică tolerabilă de cumarină este de 0,1 mg pe kilogram corp. Autoritatea Europeană pentru Siguranța Alimentară (EFSA) a stabilit-o în 2004, pe date de toxicitate hepatică la animale, iar o analiză a institutului german BfR a ajuns la aceeași valoare pornind de la date pe oameni (${pubmed('20024932', 'Abraham și colab., 2010')}). Aceeași analiză notează că unii oameni sunt mai sensibili la cumarină și că marii consumatori de Cassia pot ajunge la limită.</p>
${table(['Greutate corporală', 'Cumarină tolerabilă pe zi', 'Cassia care atinge limita', 'Ceylon'], [
  ['20 kg (copil)', '2 mg', 'aproximativ 0,3–0,75 g', 'doar urme de cumarină'],
  ['60 kg', '6 mg', 'aproximativ 0,9–2,3 g', 'doar urme de cumarină'],
  ['80 kg', '8 mg', 'aproximativ 1,1–3 g', 'doar urme de cumarină'],
])}
<p>Calculul pentru Cassia folosește mediile găsite în 60 de probe de scorțișoară măcinată din comerț, între 2.650 și 7.017 mg de cumarină pe kilogram; proba de Ceylon adusă din Sri Lanka nu a avut cumarină detectabilă (${pubmed('22761548', 'Blahová și Svobodová, 2012')}). Pe scoarțe autentificate, <em>Cinnamomum verum</em> (Ceylon) a avut doar urme, iar cele trei specii de Cassia cantități mari (${pubmed('23627682', 'Wang și colab., 2013')}).</p>
<p>Pentru alimentele gata făcute, ${REG_AROME} fixează maxime de cumarină: 50 mg/kg la produsele de brutărie tradiționale sau de sezon cu scorțișoară, 20 mg/kg la cerealele pentru micul dejun, 15 mg/kg la produsele de brutărie fină și 5 mg/kg la deserturi. Pentru condimentul vândut ca atare nu există o limită, deci contează ce specie cumperi. Cum deosebești cele două pe raft am explicat în <a href="/blogs/news/scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta">scorțișoară Ceylon vs Cassia</a>.</p>

<h2 id="contraindicatii">Scorțișoară de Ceylon: contraindicații</h2>
<p>Pe ambalajul scorțișoarei noastre nu sunt tipărite contraindicații, pentru că este un aliment cu un singur ingredient. Ce scrie pe etichetă: alergenii posibili (produs într-o unitate care procesează și lapte, ou, soia, gluten, pește) și păstrarea la loc răcoros, ferit de lumină, umiditate și căldură excesivă.</p>
<p>O recenzie sistematică a evenimentelor adverse a adunat 38 de studii clinice, 20 de rapoarte de caz, șapte serii de cazuri și raportări spontane cu 160 de evenimente adverse. Cele mai frecvente au fost tulburările gastrointestinale și reacțiile alergice, de obicei trecătoare; autorii consideră scorțișoara sigură ca și condiment și cer supraveghere medicală la dozele mari sau la folosirea îndelungată în scop medicinal (${pubmed('29661513', 'Hajimonfarednejad și colab., 2019')}).</p>
<p>Când întrebi medicul sau farmacistul înainte să treci de cantitățile din rețete:</p>
<ul>
  <li><strong>Alergie</strong> la scorțișoară sau reacții în gură ori pe piele după produse cu scorțișoară: o eviți.</li>
  <li><strong>Tratament zilnic,</strong> mai ales anticoagulante sau medicamente metabolizate de ficat, ori o afecțiune a ficatului.</li>
  <li><strong>Sarcină și alăptare:</strong> scorțișoara din mâncare rămâne un condiment; capsulele, extractele și cantitățile mari se discută cu medicul.</li>
  <li><strong>Copii:</strong> au greutate mică, deci limita de cumarină e mică; la ei contează cel mai mult să fie Ceylon, în cantități de rețetă.</li>
</ul>

<h2 id="beneficii">Beneficii: ce este autorizat și ce arată studiile</h2>
<p>În UE, scorțișoara nu are nicio mențiune de sănătate autorizată, deci nu îi atribuim niciun efect; o vindem și o descriem ca pe un condiment.</p>
<p>Ce există în cercetare: o recenzie sistematică din 2013 a strâns 70 de lucrări despre scorțișoara de Ceylon, aproape toate de laborator și pe animale, iar autorii cer studii controlate pe oameni (${pubmed('24148965', 'Ranasinghe și colab., 2013')}). Un prim studiu de fază I a dat un extract apos de Ceylon la 30 de adulți sănătoși, timp de trei luni, în doze crescute lunar (85, 250 și 500 mg). Nu au apărut efecte adverse grave, analizele de ficat și de rinichi au rămas în limite normale, iar doi participanți s-au oprit din cauza dispepsiei (${pubmed('29282046', 'Ranasinghe și colab., 2017')}). Limite: grup mic, fără placebo, extract, nu pudră.</p>
<p>Avantajul real al scorțișoarei de Ceylon față de Cassia rămâne unul de siguranță alimentară: mult mai puțină cumarină la aceeași linguriță.</p>

<h2 id="capsule">Scorțișoară Ceylon capsule sau pudră</h2>
<p>Capsulele cu scorțișoară sunt suplimente alimentare cu pudră sau extract; pudra din pungă este un aliment. Noi nu vindem capsule cu scorțișoară, doar pudra de Ceylon. Dacă totuși cauți capsule, verifică pe etichetă:</p>
<ul>
  <li><strong>Specia:</strong> <em>Cinnamomum verum</em> sau <em>C. zeylanicum</em>. Într-o analiză din SUA, cumarina a fost găsită în toate suplimentele cu scorțișoară cumpărate din magazine, iar profilul lor chimic indica mai degrabă Cassia indoneziană (${pubmed('23627682', 'Wang și colab., 2013')}).</li>
  <li><strong>Pudră sau extract</strong> și cantitatea pe capsulă; un extract nu se compară gram la gram cu pudra.</li>
  <li><strong>Doza zilnică și atenționările,</strong> pe care un supliment trebuie să le aibă pe etichetă.</li>
</ul>
<p>O capsulă nu are voie să promită mai mult decât pudra: mențiuni autorizate nu există pentru niciuna.</p>

<h2 id="cum-o-folosesti">Cum o folosești în bucătărie</h2>
<p>Scorțișoara de Ceylon se pune la final sau direct în farfurie, pentru aromă: în terci, iaurt, cafea, clătite, compot sau preparate cu mere și dovleac. Sportivii cu care lucrăm o adaugă des în crema de orez sau de ovăz; vezi <a href="/blogs/news/retete-crema-orez-6-idei-dulci-proteice">rețetele cu cremă de orez</a> și comparația <a href="/blogs/news/crema-de-orez-vs-ovaz-instant">cremă de orez vs ovăz instant</a>.</p>
<p>Începe cu un sfert de linguriță și crește după gust.</p>

${productBox(P, 'Un singur ingredient: scorțișoară de Ceylon pudră bio. Pungă de 200 g, pentru terci, iaurt, cafea și deserturi.', 'Comandă scorțișoara de Ceylon')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce beneficii și contraindicații are scorțișoara de Ceylon?</h3>
<p>Beneficii nu pot fi promise: în UE, scorțișoara nu are mențiuni de sănătate autorizate. Contraindicații tipărite nu are, fiind aliment; o evită cine este alergic, iar cu tratament, afecțiuni, sarcină sau alăptare întrebi medicul înainte de cantități mari.</p>
<h3>Scorțișoară Ceylon capsule sau pudră: ce alegi?</h3>
<p>Pudra este un aliment și o folosești în mâncare; capsulele sunt suplimente, cu doză pe etichetă. Noi vindem doar pudra. La capsule verifică specia, fiindcă multe conțin Cassia.</p>
<h3>Câtă scorțișoară de Ceylon pot mânca pe zi?</h3>
<p>Cât cere rețeta, până la aproximativ o linguriță. Nu există o doză oficială; limita oficială este la cumarină (0,1 mg pe kilogram corp), iar Ceylon are doar urme.</p>
<h3>Scorțișoara de Ceylon are cumarină?</h3>
<p>Doar urme, potrivit analizelor pe scoarțe autentificate (${pubmed('23627682', 'Wang și colab., 2013')}). Cassia poate avea câteva grame pe kilogram.</p>
<h3>Pot mânca scorțișoară de Ceylon în sarcină?</h3>
<p>Ca și condiment în mâncare, în cantități de rețetă, este un aliment obișnuit. Capsulele, extractele și cantitățile mari se discută cu medicul.</p>

<p>Alte produse din aceeași gamă găsești în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = sources([
  src('Abraham K, Wöhrlin F, Lindtner O și colab. Toxicology and risk assessment of coumarin: focus on human data. Mol Nutr Food Res. 2010;54(2):228-39.', '20024932', '10.1002/mnfr.200900281'),
  src('Blahová J, Svobodová Z. Assessment of coumarin levels in ground cinnamon available in the Czech retail market. ScientificWorldJournal. 2012;2012:263851.', '22761548', '10.1100/2012/263851'),
  src('Wang YH, Avula B, Nanayakkara NP și colab. Cassia cinnamon as a source of coumarin in cinnamon-flavored food and food supplements in the United States. J Agric Food Chem. 2013;61(18):4470-6.', '23627682', '10.1021/jf4005862'),
  src('Hajimonfarednejad M și colab. Cinnamon: A systematic review of adverse events. Clin Nutr. 2019;38(2):594-602.', '29661513', '10.1016/j.clnu.2018.03.013'),
  src('Ranasinghe P și colab. Evaluation of pharmacodynamic properties and safety of Cinnamomum zeylanicum (Ceylon cinnamon) in healthy adults: a phase I clinical trial. BMC Complement Altern Med. 2017;17(1):550.', '29282046', '10.1186/s12906-017-2067-7'),
  src('Ranasinghe P, Pigera S, Premakumara GA și colab. Medicinal properties of „true” cinnamon (Cinnamomum zeylanicum): a systematic review. BMC Complement Altern Med. 2013;13:275.', '24148965', '10.1186/1472-6882-13-275'),
  'Regulamentul (CE) nr. 1334/2008 privind aromele și anumite ingrediente alimentare cu proprietăți aromatizante, anexa III, partea B (cumarina). <a href="https://eur-lex.europa.eu/eli/reg/2008/1334/oj" rel="noopener">EUR-Lex</a>',
]);

const RELATED = related([
  { handle: 'scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta', title: 'Scorțișoară Ceylon vs Cassia: diferențe și care e mai bună', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-scortisoara-ieftina-vs-ceylon-diferenta-pret-2026-1773330171270_f2635227-4f73-4608-bfba-90729d76a990.png?v=1792125219', summary: 'Cum deosebești cele două specii după etichetă, culoare și bețișoare.' },
  { handle: 'retete-crema-orez-6-idei-dulci-proteice', title: 'Rețete cu cremă de orez: 6 idei dulci și proteice, fără foc', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-retete-crema-orez-6-idei-dulci-proteice.jpg?v=1792296778', summary: 'Șase deserturi rapide în care scorțișoara de Ceylon se potrivește bine.' },
]);

const META = {
  handle: 'scortisoara-ceylon-cata-pe-zi-contraindicatii',
  title: 'Scorțișoară de Ceylon: câtă pe zi și ce contraindicații are',
  seoTitle: 'Scorțișoară Ceylon: câtă pe zi și contraindicații',
  seoDesc: 'Scorțișoară de Ceylon: câtă folosești pe zi, limita EFSA pentru cumarină, contraindicații, ce e autorizat la „beneficii” și capsule sau pudră.',
  summary: 'Scorțișoara de Ceylon nu are o doză zilnică oficială: este un condiment, folosit până la aproximativ o linguriță pe zi. Limita oficială privește cumarina (0,1 mg pe kilogram corp), din care Ceylon are doar urme. Nu are mențiuni de sănătate autorizate; cu tratament, sarcină sau alăptare, întrebi medicul înainte de cantități mari.',
  keyword: 'scorțișoară ceylon contraindicații',
  tags: ['Sănătate', 'hub:prime-health', 'intent:doza/contraindicatii:scortisoara-ceylon'],
  imageAlt: '',
  intrebariRadar: ['Ce beneficii și contraindicații are scorțișoara de Ceylon?', 'Scorțișoară Ceylon capsule sau pudră: ce alegi?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['glicemi', 'diabet', 'colesterol', 'inflama', 'antioxid', 'tensiun', 'aurul', 'cel mai bun', 'ajută la', 'metabolism'], ['glicemi', 'diabet', 'colesterol']);
