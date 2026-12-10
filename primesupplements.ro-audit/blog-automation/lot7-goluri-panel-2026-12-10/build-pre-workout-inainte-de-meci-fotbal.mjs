// Lotul 7 (10.12.2026), extinderea a doua, nr. 76: articol NOU. Căutare Google: „pre workout fotbal”.
// Handle verificat azi în Admin API: nu există. Unghi: DOAR ziua de meci la fotbal – ce au găsit studiile făcute pe fotbaliști (două recenzii
//   cu concluzii diferite), ora meciului și somnul de după, emoțiile de dinainte de meci, pauza, juniorii.
//   NU repetă secțiunile articolului-pereche nr. 75 (pre-workout-inainte-de-alergare: tabelul mg/kg, stomacul, tipurile de alergare).
// Anti-dublură (citite azi): suplimente-pentru-fotbalisti (lot 7: creatină, carbohidrați, proteine, hidratare, juniori – doar legat; acolo e și
//   „Ce bea un fotbalist la pauză?”), suplimente-pentru-somn-la-sportivi (lot 7: ora cafeinei – doar legat), pre-workout-ce-contine-cum-alegi (lot 5,
//   programat 13.12), ce-este-un-pre-workout-fara-cofeina, pre-workout-nu-mai-are-efect, pre-workout-cu-creatina. Nr. 55 (ce-mananca-un-fotbalist-
//   inainte-de-meci) nu exista în folder la scriere, deci nu e legat.
// Fără cluburi, competiții, federații sau sportivi reali. Fără reguli antidoping (neverificate azi): jucătorii legitimați sunt trimiși la medicul echipei.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   nitrox (Nitrox 3D, stoc 156): 200 mg cafeină / 20 g; beta-alanină 2000 mg; 250–300 ml apă rece, cu 20–30 min înainte; prima dată 10 g.
//     Etichetă: „Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate (200 mg cafeină/porție).” Pagina: nu sub 18 ani, sarcină,
//     alăptare, sensibili la cafeină; nu cu cafea, băuturi energizante sau alte produse cu cafeină.
//   combat-pro (stoc 97): 300 mg cafeină + 30 mg sinefrină / 22 g; beta-alanină 4000 mg; o porție pe zi; cu 30 min înainte. „Conține cafeină. Nu se
//     recomandă pentru copii sau femeile însărcinate (300 mg cafeină/porție).”
//   energy-pump (stoc 368): 100 mg cafeină / fiolă de 25 ml; beta-alanină 3000 mg; cel puțin 30 min înainte; cel mult 2 fiole pe zi. „Conținut ridicat
//     de cafeină. Nu se recomandă pentru copii sau femeile însărcinate sau care alăptează (400 mg/100 ml; 100 mg cafeină/porție de 25 ml).”
//   nitrox-no-stim (stoc 80): cafeina și sinefrina nu apar în listă; creatină monohidrată 2200 mg, beta-alanină 1000 mg; 22 g în 300–400 ml apă.
//     „Nu se recomandă persoanelor cu vârsta sub 18 ani și femeilor în perioada de sarcină sau alăptare.” „Conține citicolină: nu este destinat
//     consumului de către copii.”
// Mențiuni: textul RO al Reg. 432/2012 citit azi (publications.europa.eu/resource/celex/32012R0432): 0 apariții pentru cafeină/cofeină.
//   Creatina: mențiunea cere 3 g/zi; Nitrox No-Stim are 2200 mg pe porție, deci nu i se atribuie.
// Studii verificate azi (esummary + rezumat citit): 33666113 (Ferreira 2021), 30791576 (Mielgo-Ayuso 2019), 33388079 (Guest 2021, recitit),
//   24235903 (Drake 2013), 28605236 (Verster 2018, recitit).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const STIM = { handle: 'nitrox', title: 'Supliment pre-antrenament Nitrox 3D – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_NITROX3D_Cherry_500g_front.jpg?v=1794828862' };
const NOSTIM = { handle: 'nitrox-no-stim', title: 'Pre-workout fără stimulente Nitrox No-Stim, 660 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH325.jpg?v=1794829000' };

const SHORT = shortBox([
  'Un fotbalist adult poate lua un pre-workout înainte de meci, dar nu în ziua meciului pentru prima dată.',
  `Studiile pe fotbaliști nu sunt de acord între ele: o recenzie a găsit efecte ale cafeinei la sărituri și sprinturi (${pubmed('30791576', 'Mielgo-Ayuso și colab., 2019')}), o meta-analiză nu a găsit diferențe față de placebo (${pubmed('33666113', 'Ferreira și colab., 2021')}).`,
  'Ora meciului decide: la meciurile de seară, o formulă fără cafeină în lista de ingrediente.',
  'Juniorii nu iau pre-workout: etichetele noastre nu îl recomandă copiilor și persoanelor sub 18 ani.',
]);

const BODY = `<p><strong>Un fotbalist adult poate lua un pre-workout înainte de meci, cu condiția să îl fi încercat la antrenament și să țină cont de ora meciului. Studiile făcute pe fotbaliști au rezultate amestecate, iar cafeina nu are nicio mențiune de sănătate autorizată în UE. La meciurile de seară se alege o formulă fără cafeină, iar juniorii nu iau deloc.</strong> (${pubmed('30791576', 'Mielgo-Ayuso și colab., 2019')}; ${pubmed('33666113', 'Ferreira și colab., 2021')})</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile pre-workout-uri. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Pre-workout înainte de meci: răspunsul scurt</a></li>
  <li><a href="#studii">Ce au găsit studiile făcute pe fotbaliști</a></li>
  <li><a href="#ora-meciului">Ora meciului și somnul de după</a></li>
  <li><a href="#emotii">Emoțiile de dinainte de meci și cafeina</a></li>
  <li><a href="#pauza">La pauză: fără a doua porție</a></li>
  <li><a href="#juniori">Juniori și jucători legitimați</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Pre-workout înainte de meci: răspunsul scurt</h2>
<p>Da, un adult sănătos care tolerează cafeina poate lua un pre-workout înainte de meci, în porția de pe etichetă. Nu este însă piesa care lipsește din pregătire: masa de dinainte, lichidele și somnul din noaptea trecută cântăresc mai mult.</p>
<p>Fotbalul nu seamănă cu o oră de sală. Meciul ține 90 de minute, are sprinturi scurte, repetate, și o pauză la mijloc. Ce mănânci, câtă creatină și ce bei în jurul meciului am scris în ghidul <a href="/blogs/news/suplimente-pentru-fotbalisti">suplimente pentru fotbaliști</a>; aici rămânem la pre-workout.</p>

${productBox(STIM, 'Pre-workout cu cafeină: 200 mg de cafeină pe porția de 20 g, amestecată cu 250–300 ml de apă rece, cu 20–30 de minute înainte de efort. Prima dată, jumătate de porție. Conține cafeină; nu se recomandă pentru copii sau femeile însărcinate.', 'Vezi Nitrox 3D')}

<h2 id="studii">Ce au găsit studiile făcute pe fotbaliști</h2>
<p>Studiile făcute pe fotbaliști nu dau un răspuns unitar despre cafeină. O recenzie sistematică a 17 studii a notat că toate cele 5 lucrări care au măsurat săriturile și toate cele 4 care au măsurat sprinturile repetate au găsit un efect al unei doze moderate de cafeină, luată cu 5–60 de minute înainte; oboseala resimțită după efort nu a scăzut în niciun studiu (${pubmed('30791576', 'Mielgo-Ayuso și colab., 2019')}).</p>
<p>Doi ani mai târziu, o meta-analiză a 16 studii randomizate nu a găsit diferențe semnificative între cafeină și placebo la anduranță, la sărituri și la sprinturile repetate; autorii au încadrat certitudinea dovezilor drept scăzută sau foarte scăzută și au raportat puține efecte nedorite, minore (${pubmed('33666113', 'Ferreira și colab., 2021')}).</p>
<p>Ce poți reține: studiile sunt mici, făcute mai ales pe teste, nu pe meciuri oficiale, iar răspunsul diferă de la jucător la jucător (${pubmed('33388079', 'Guest și colab., 2021')}). În ${REG} cafeina nu apare deloc, deci nicio etichetă nu are voie să promită un efect pe teren.</p>

<h2 id="ora-meciului">Ora meciului și somnul de după</h2>
<p>La fotbal, ora de start decide dacă are sens o formulă cu cafeină. Într-un studiu, 400 mg de cafeină luate la culcare, cu 3 ore sau cu 6 ore înainte au tulburat somnul de fiecare dată, față de placebo (${pubmed('24235903', 'Drake și colab., 2013')}).</p>
${table(['Ora meciului', 'Ce are sens', 'Ce scrie pe etichetă'], [
  ['Dimineața sau la prânz', 'o porție cu cafeină, dacă ai încercat-o deja la antrenament', '<a href="/products/nitrox">Nitrox 3D</a>: 200 mg cafeină, cu 20–30 de minute înainte'],
  ['După-amiaza', 'doza mică de cafeină sau deloc', '<a href="/products/energy-pump">Energy Pump Shot</a>: 100 mg pe fiola de 25 ml, cu cel puțin 30 de minute înainte'],
  ['Seara', 'o formulă fără cafeină', '<a href="/products/nitrox-no-stim">Nitrox No-Stim</a>: cafeina și sinefrina nu apar în lista de ingrediente'],
  ['Două meciuri în aceeași zi (turneu)', 'o singură porție cu cafeină, la primul meci, sau deloc', 'Energy Pump Shot: cel mult două fiole pe zi; <a href="/products/combat-pro">Combat Pro</a>: o porție pe zi'],
])}
<p>Socotești și cafeaua de dimineață. Reperul Autorității Europene pentru Siguranța Alimentară (EFSA) pentru adultul sănătos este de 400 mg de cafeină pe zi, din toate sursele (${pubmed('28605236', 'Verster și Koenig, 2018')}). Mai multe despre oră și somn sunt în <a href="/blogs/news/suplimente-pentru-somn-la-sportivi">suplimente pentru somn la sportivi</a>.</p>

<h2 id="emotii">Emoțiile de dinainte de meci și cafeina</h2>
<p>Înainte de meci ești deja agitat, iar cafeina se adaugă peste această stare. Poziția Societății Internaționale de Nutriție Sportivă notează că neliniștea și somnul mai prost după cafeină diferă mult de la om la om (${pubmed('33388079', 'Guest și colab., 2021')}).</p>
<ul>
  <li><strong>Încerci la antrenament, nu la meci.</strong> De cel puțin două sau trei ori, la un antrenament cu joc, în aceeași doză și la același interval.</li>
  <li><strong>Începi cu jumătate de porție.</strong> Eticheta Nitrox 3D spune asta pentru prima utilizare: 10 g.</li>
  <li><strong>Știi de furnicături.</strong> Beta-alanina dă furnicături pe piele: o fiolă Energy Pump Shot are 3000 mg, o porție de Nitrox 3D are 2000 mg, iar una de Combat Pro, 4000 mg.</li>
  <li><strong>Eviți formulele cu sinefrină în zi de meci.</strong> Combat Pro are 300 mg de cafeină și 30 mg de sinefrină pe porție și nu îl recomandăm ca primă alegere pentru 90 de minute de joc.</li>
  <li><strong>Nu combini.</strong> Fără cafea, băutură energizantă sau alt produs cu cafeină lângă pre-workout; așa cere eticheta.</li>
</ul>
<p>Dacă la antrenament ai avut palpitații, tremur sau stomacul întors pe dos, răspunsul pentru ziua meciului este nu.</p>

<h2 id="pauza">La pauză: fără a doua porție</h2>
<p>La pauză nu iei a doua porție de pre-workout. Porția de pe etichetă este pentru o zi sau pentru un efort, nu pentru o repriză: Combat Pro are o porție pe zi, iar fiolele au limita de două pe zi.</p>
<p>La pauză contează lichidele și, la nevoie, carbohidrații; cantitățile sunt în ghidul pentru fotbaliști, legat mai sus. Dacă intri de pe bancă în repriza a doua, socotești intervalul de pe etichetă de la momentul în care te încălzești, nu de la fluierul de start.</p>
<p>O formulă fără cafeină are altă logică. O porție de Nitrox No-Stim aduce, printre altele, 2200 mg de creatină monohidrată; mențiunea autorizată în UE pentru creatină cere un consum zilnic de 3 g, deci o porție singură nu o îndeplinește. Despre asemenea formule am scris în <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ce este un pre-workout fără cofeină</a>, iar despre ingrediente, pe rând, în <a href="/blogs/news/pre-workout-ce-contine-cum-alegi">pre-workout: ce conține și cum alegi</a>.</p>

<h2 id="juniori">Juniori și jucători legitimați</h2>
<p>Juniorii nu iau pre-workout, cu sau fără cafeină; etichetele noastre o spun direct:</p>
<ul>
  <li>Nitrox 3D: „Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate (200 mg cafeină/porție).” Pagina produsului adaugă persoanele sub 18 ani și pe cele sensibile la cafeină.</li>
  <li>Combat Pro: „Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate (300 mg cafeină/porție).”</li>
  <li>Energy Pump Shot: „Conținut ridicat de cafeină. Nu se recomandă pentru copii sau femeile însărcinate sau care alăptează (400 mg/100 ml; 100 mg cafeină/porție de 25 ml).”</li>
  <li>Nitrox No-Stim: „Nu se recomandă persoanelor cu vârsta sub 18 ani și femeilor în perioada de sarcină sau alăptare.”</li>
</ul>
<p>Pentru un junior, pregătirea de meci înseamnă mâncare, apă și somn. Jucătorii legitimați, de orice vârstă, arată medicului echipei eticheta oricărui supliment înainte să îl folosească. Cine are tensiune mare, o problemă de inimă sau un tratament întreabă medicul înainte de orice produs cu cafeină.</p>

${productBox(NOSTIM, 'Pre-workout fără cafeină și fără sinefrină în lista de ingrediente, pentru meciurile și antrenamentele de seară. Porția de 22 g se amestecă cu 300–400 ml de apă. Nu se recomandă persoanelor sub 18 ani.', 'Vezi Nitrox No-Stim')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Pre workout fotbal: se ia înainte de meci?</h3>
<p>Un adult care tolerează cafeina îl poate lua, în porția de pe etichetă, dacă l-a încercat înainte la antrenament. Studiile pe fotbaliști au rezultate amestecate (${pubmed('33666113', 'Ferreira și colab., 2021')}), așa că nu te aștepta la o schimbare sigură.</p>
<h3>Cu cât timp înainte de meci se ia un pre-workout?</h3>
<p>Cât scrie pe etichetă: Nitrox 3D cu 20–30 de minute înainte de efort, Energy Pump Shot cu cel puțin 30 de minute înainte. Socotești de la începutul încălzirii.</p>
<h3>Pot lua pre-workout la pauza meciului?</h3>
<p>Nu o a doua porție. Rămâi la porția zilnică de pe etichetă; la pauză bei lichide și, la nevoie, o băutură cu carbohidrați.</p>
<h3>Poate lua un junior pre-workout înainte de meci?</h3>
<p>Nu. Etichetele noastre nu recomandă produsele cu cafeină copiilor, iar Nitrox No-Stim nu se recomandă persoanelor cu vârsta sub 18 ani.</p>
<h3>Ce pre-workout aleg pentru un meci de seară?</h3>
<p>Unul fără cafeină și fără sinefrină în lista de ingrediente. Cafeina luată seara poate tulbura somnul de după meci.</p>

<p>Formulele cu și fără cafeină sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>`;

const SOURCES = sources([
  src('Mielgo-Ayuso J și colab. Caffeine Supplementation and Physical Performance, Muscle Damage and Perception of Fatigue in Soccer Players: A Systematic Review. Nutrients. 2019;11(2):440.', '30791576', '10.3390/nu11020440'),
  src('Ferreira RES și colab. Effects of Caffeine Supplementation on Physical Performance of Soccer Players: Systematic Review and Meta-Analysis. Sports Health. 2021;13(4):347-358.', '33666113', '10.1177/1941738121998712'),
  src('Guest NS și colab. International society of sports nutrition position stand: caffeine and exercise performance. J Int Soc Sports Nutr. 2021;18(1):1.', '33388079', '10.1186/s12970-020-00383-4'),
  src('Drake C și colab. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. J Clin Sleep Med. 2013;9(11):1195-200.', '24235903', '10.5664/jcsm.3170'),
  src('Verster JC, Koenig J. Caffeine intake and its sources: A review of national representative studies. Crit Rev Food Sci Nutr. 2018;58(8):1250-1259.', '28605236', '10.1080/10408398.2016.1247252'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'pre-workout-nu-mai-are-efect', title: 'Pre-workout: de ce simți altfel aceeași doză și ce verifici', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ghid-depanare-rutina-suplimente-pre-antrenament-2026-1779107467418.png?v=1781698808', summary: 'Toleranța la cofeină, momentul față de antrenament și masa de dinainte: ce verifici când aceeași doză se simte altfel.' },
  { handle: 'pre-workout-cu-creatina', title: 'Pre-workout cu creatină: cum le combini corect', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-pre-workout-cu-creatina.jpg?v=1796398727', summary: 'Aduni creatina din toate produsele și nu depășești doza zilnică de pe etichete.' },
]);

const META = {
  handle: 'pre-workout-inainte-de-meci-fotbal',
  title: 'Pre-workout înainte de meci la fotbal: când are sens',
  seoTitle: 'Pre-workout înainte de meci la fotbal: când are sens',
  seoDesc: 'Pre-workout la fotbal: ce au găsit studiile pe fotbaliști, cum alegi după ora meciului, ce nu faci la pauză și de ce juniorii nu iau produse cu cafeină.',
  summary: 'Un fotbalist adult poate lua un pre-workout înainte de meci dacă l-a încercat la antrenament și ține cont de ora meciului. Studiile pe fotbaliști au rezultate amestecate, cafeina nu are mențiuni de sănătate autorizate în UE, la meciurile de seară se alege o formulă fără cafeină, iar juniorii nu iau.',
  keyword: 'pre-workout înainte de meci',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:cum-se-foloseste:pre-workout-fotbal'],
  imageAlt: '',
  intrebariRadar: [
    'pre workout fotbal',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'energie rapidă', 'crește performanța', 'îmbunătățește performanța', 'antidoping', 'dopaj'], ['cel mai bun', 'performanță']);
