// Rescrierea articolului intra-workout-dozaj-optim-carbohidrati-combatere-stres (29.11.2026), lotul 3 aprobat de Marius („Da, ultimele 7”).
// Problema veche: tot articolul era construit pe stres/cortizol, controlul insulinei, „energie constantă”, „refacere”; porția greșită (40 g în loc de 30 g); handle cu „stres”.
// Handle NOU: intra-workout-doza-carbohidrati-antrenament (301 de pe cel vechi).
// Unghi nou: DOZA – câte grame de carbohidrați pe oră după durată și intensitate (ACSM/ISSN), concentrația soluției, cum împarți porția de Cluster Bomb pe durata antrenamentului, când nu are rost.
// Nu repetă: ce-este-intra-workout (ce este, când are sens), antrenamente-peste-90-minute-carbohidrati-hidratare (completare din mâncare, hidratare),
//   cluster-insulin-bomb-zilele-cardio-forta (cardio vs forță), dextrina-ciclica-vs-maltodextrina, apa-de-cocos-intra-workout, carbohidrati-intra-workout-rezultate.
// Fapte de produs: Shopify, cluster-bomb-1000g (descriere + custom.ingrediente + custom.detalii_produs), citite pe 29.11.2026.
// Mențiuni UE: potasiu (369 mg = 18,5% VNR, peste 15%) DA; carbohidrați-electroliți NU pentru produs (osmolalitate nedeclarată, sodiu 1220 mg/L la 300 ml) – doar informație generală.
// Studii verificate cu esummary + efetch pe 29.11.2026: 26891166, 21660838, 28919842, 35215506, 28332114.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin®, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };

const META = {
  handle: 'intra-workout-doza-carbohidrati-antrenament',
  oldHandle: 'intra-workout-dozaj-optim-carbohidrati-combatere-stres',
  id: 'gid://shopify/Article/1023537578359',
  title: 'Doza de carbohidrați intra-workout: câte grame pe oră',
  seoTitle: 'Doza de carbohidrați intra-workout: câte grame pe oră',
  seoDesc: 'Doza de carbohidrați intra-workout după durata antrenamentului: câte grame pe oră recomandă ghidurile, în câtă apă diluezi și cum împarți porția.',
  summary: 'Doza de carbohidrați intra-workout se stabilește după durata și intensitatea efortului: sub 45 de minute nu e nevoie, iar de la o oră de efort intens ghidurile recomandă 30–60 g pe oră, într-o soluție de 6–8%, băută la 10–15 minute.',
  keyword: 'doza de carbohidrați intra-workout',
  imageAlt: 'Sportiv la bustul gol bea dintr-un shaker cu lichid albastru într-o sală de forță, sub textul luminos Intra Workout',
};

const SHORT = [
  'Sub 45 de minute de efort, ghidurile nu recomandă carbohidrați în timpul antrenamentului; apa ajunge.',
  'De la o oră de efort intens, reperul este 30–60 g de carbohidrați pe oră, iar peste 2,5 ore, până la 90 g pe oră.',
  'Poziția ISSN recomandă o soluție de 6–8%, băută la fiecare 10–15 minute, nu dintr-o dată.',
  'O porție de Cluster Bomb (30 g) are 19,9 g de carbohidrați; în 300 ml de apă dă o soluție de circa 6,6%, iar în 400 ml de circa 5%.',
];

const BODY = `<p><strong>Doza de carbohidrați intra-workout este cantitatea de carbohidrați pe care o bei pe oră în timpul antrenamentului, iar ea depinde de cât durează și cât de intens este efortul.</strong> Sub 45 de minute nu e nevoie de carbohidrați; de la o oră de efort intens, ghidurile vorbesc de 30–60 g pe oră, într-o soluție de 6–8%, băută la fiecare 10–15 minute.</p>
<p>Ce este un intra-workout am explicat în <a href="/blogs/news/ce-este-intra-workout">ghidul de bază</a>; aici facem calculul.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#grame-pe-ora">Câte grame de carbohidrați pe oră, după durată</a></li>
  <li><a href="#intensitate">Intensitatea: de ce contează și cum o judeci</a></li>
  <li><a href="#concentratie">Doza de carbohidrați intra-workout și concentrația din shaker</a></li>
  <li><a href="#impartire">Cum împarți porția de Cluster Bomb pe durata antrenamentului</a></li>
  <li><a href="#cand-nu">Când nu are rost un intra-workout</a></li>
  <li><a href="#electroliti">Carbohidrați și electroliți: ce spune UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="grame-pe-ora">Câte grame de carbohidrați pe oră, după durată</h2>
<p>Cantitatea de carbohidrați din timpul efortului se stabilește în grame pe oră și crește cu durata antrenamentului. Recenzia lui Burke și a colegilor ei descrie o scară: la eforturile intense de aproximativ o oră ajung cantități mici, chiar și clătirea gurii, la cele mai lungi ținta este 30–60 g pe oră, iar peste 2,5 ore se poate urca până la 90 g pe oră (<a href="https://pubmed.ncbi.nlm.nih.gov/21660838/" rel="noopener">Burke și colab., 2011</a>).</p>
<p>Aceleași praguri apar în poziția comună a ACSM (<a href="https://pubmed.ncbi.nlm.nih.gov/26891166/" rel="noopener">Thomas și colab., 2016</a>).</p>
${table(['Durata efortului', 'Reper pe oră', 'Total pe antrenament (calcul aproximativ)'], [
  ['sub 45 de minute', 'nu e nevoie de carbohidrați', '0 g, doar apă'],
  ['45–75 de minute', 'cantități mici sau clătirea gurii', 'fără un număr fix; de obicei apă'],
  ['1–2,5 ore, efort intens', '30–60 g pe oră', '45–90 g la 90 de minute; 60–120 g la 2 ore'],
  ['peste 2,5 ore', 'până la 90 g pe oră, din mai multe tipuri de carbohidrați', 'competiții de anduranță, nu sala obișnuită'],
])}
<p>Cum completezi din mâncare și cât lichid bei la sesiunile lungi: <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamentele de peste 90 de minute</a>.</p>

<h2 id="intensitate">Intensitatea: de ce contează și cum o judeci</h2>
<p>Două ore de mers pe bandă și două ore de seturi grele nu cer aceeași cantitate. Poziția ISSN despre momentul nutrienților leagă recomandarea de 30–60 g pe oră de eforturile de peste 60 de minute la intensitate mare, peste 70% din VO2max, mai ales când trec de 70 de minute (<a href="https://pubmed.ncbi.nlm.nih.gov/28919842/" rel="noopener">Kerksick și colab., 2017</a>).</p>
<p>La antrenamentul de forță, datele sunt mai puțin clare decât la anduranță. Recenzia sistematică a lui Henselmans și a colegilor săi a inclus 49 de studii: în 13 din cele 19 studii acute, mai mulți carbohidrați nu au schimbat performanța, iar în 6 au ajutat, mai ales când grupul de control era nemâncat și când antrenamentul avea peste 10 seturi pe grupă musculară (<a href="https://pubmed.ncbi.nlm.nih.gov/35215506/" rel="noopener">Henselmans și colab., 2022</a>).</p>
<p>În practică, la sportivii cu care lucrăm folosim trei întrebări simple:</p>
<ul>
  <li><strong>Durează peste 60–75 de minute de lucru efectiv?</strong></li>
  <li><strong>Ai peste 10 seturi pe aceeași grupă musculară sau pauze scurte?</strong> Aici au contat carbohidrații în recenzia de mai sus.</li>
  <li><strong>Ai mâncat cu 2–3 ore înainte?</strong> Atunci, la o oră de forță, apa ajunge de regulă.</li>
</ul>
<p>Dacă răspunzi „da” la primele două, are sens să calculezi o doză; dacă nu, nu.</p>

<h2 id="concentratie">Doza de carbohidrați intra-workout și concentrația din shaker</h2>
<p>Concentrația unei băuturi de antrenament înseamnă câte grame de carbohidrați sunt în 100 ml. Poziția ISSN recomandă o soluție de 6–8%, din care se beau aproximativ 180–350 ml (6–12 uncii) la fiecare 10–15 minute (<a href="https://pubmed.ncbi.nlm.nih.gov/28919842/" rel="noopener">Kerksick și colab., 2017</a>).</p>
<p>Calculul: gramele de carbohidrați împărțite la mililitri, înmulțit cu 100. Pentru Cluster Bomb, eticheta spune 30 g în 300–400 ml de apă.</p>
${table(['Apă pentru o porție de 30 g', 'Carbohidrați', 'Concentrație (calcul aproximativ)'], [
  ['300 ml', '19,9 g', 'circa 6,6%, în intervalul de 6–8%'],
  ['350 ml', '19,9 g', 'circa 5,7%'],
  ['400 ml', '19,9 g', 'circa 5%, mai diluată'],
])}
<p>Nu face băutura mai concentrată decât spune eticheta, cu mai puțină apă: o soluție prea densă stă mai mult în stomac. Dacă vrei să știi cum se compară dextrina ciclică din Cluster Bomb cu maltodextrina la acest capitol, citește <a href="/blogs/news/dextrina-ciclica-vs-maltodextrina">diferența dintre dextrina ciclică și maltodextrină</a>.</p>
<p>Stomacul se obișnuiește treptat cu băuturile din timpul efortului. Recenzia lui Jeukendrup despre „antrenarea” intestinului arată că golirea stomacului și confortul digestiv se pot adapta prin folosire repetată (<a href="https://pubmed.ncbi.nlm.nih.gov/28332114/" rel="noopener">Jeukendrup, 2017</a>). Începe cu varianta mai diluată, de 400 ml. Dacă preferi o bază naturală, vezi ce conține <a href="/blogs/news/apa-de-cocos-intra-workout">apa de cocos intra-workout</a>.</p>

${productBox(P, 'O porție de 30 g are 19,9 g carbohidrați (din care 0,44 g zaharuri), 369 mg potasiu și 366 mg sodiu; se amestecă cu 300–400 ml de apă. Tub de 1 kg, 33 de porții.', 'Vezi produsul')}

<h2 id="impartire">Cum împarți porția de Cluster Bomb pe durata antrenamentului</h2>
<p>Porția de Cluster Bomb se bea treptat, în înghițituri la 10–15 minute, de la începutul până la finalul antrenamentului. Doza de pe etichetă este o porție de 30 g, iar eticheta cere să nu depășești doza zilnică recomandată, deci nu o dubla la antrenamentele lungi.</p>
${table(['Durata antrenamentului', 'Cum împarți 400 ml', 'Carbohidrați pe oră (calcul aproximativ)'], [
  ['60 de minute', '4 reprize de circa 100 ml, la 15 minute', 'circa 20 g'],
  ['75 de minute', '5 reprize de circa 80 ml, la 15 minute', 'circa 16 g'],
  ['90 de minute', '6 reprize de circa 65 ml, la 15 minute', 'circa 13 g'],
  ['120 de minute', '8 reprize de circa 50 ml, la 15 minute', 'circa 10 g'],
])}
<p>La 90 de minute, o porție aduce circa 13 g pe oră, sub reperul de 30–60 g; diferența vine din masa de dinainte sau din mâncare ușoară, nu dintr-o a doua porție.</p>
<ul>
  <li><strong>Prima repriză:</strong> după încălzire, nu la final, când ai terminat deja seriile grele.</li>
  <li><strong>Apă separată:</strong> pe lângă shaker, ține la îndemână apă simplă, mai ales la căldură.</li>
</ul>
<p>Cum se folosește în zilele de cardio față de cele de forță am arătat în ghidul <a href="/blogs/news/cluster-insulin-bomb-zilele-cardio-forta">Cluster Bomb: mod de utilizare în zilele de cardio și forță</a>.</p>

<h2 id="cand-nu">Când nu are rost un intra-workout</h2>
<p>Un intra-workout nu are rost la antrenamentele de sub 45 de minute, la efortul ușor și după o masă cu carbohidrați cu 2–3 ore înainte. Ghidurile nu recomandă carbohidrați în timpul eforturilor sub 45 de minute (<a href="https://pubmed.ncbi.nlm.nih.gov/26891166/" rel="noopener">Thomas și colab., 2016</a>).</p>
<ul>
  <li><strong>O oră de forță, după masă:</strong> apa ajunge de regulă; recenzia despre forță nu a găsit diferențe la cei mâncați, la volume de până la 10 seturi pe grupă (<a href="https://pubmed.ncbi.nlm.nih.gov/35215506/" rel="noopener">Henselmans și colab., 2022</a>).</li>
  <li><strong>Deficit caloric strict:</strong> 91,5 kcal pe porție intră în totalul zilei; alege-le conștient.</li>
  <li><strong>Copii, sarcină, alăptare, afecțiuni sau tratament medicamentos:</strong> discută cu medicul înainte. Produsul conține L-fenilalanină (312 mg pe porție), 2400 mg de creatină și 0,92 g de sare.</li>
</ul>
<p>Ce urmărești în timp, de la toleranța digestivă la cum potrivești băutura cu mesele, am descris în ghidul despre <a href="/blogs/news/carbohidrati-intra-workout-rezultate">carbohidrații intra-workout în 90 de zile</a>.</p>

<h2 id="electroliti">Carbohidrați și electroliți: ce spune UE</h2>
<p>Uniunea Europeană a autorizat o mențiune pentru băuturile de antrenament: soluțiile carbohidrați-electroliți contribuie la menținerea performanței de anduranță în timpul exercițiilor de anduranță prelungite (${REG}). Ea se aplică doar băuturilor care au 80–350 kcal/L din carbohidrați, cel puțin 75% din valoarea calorică din carbohidrați precum glucoza, polimerii de glucoză sau zaharoza, 460–1150 mg/L sodiu și o osmolalitate de 200–330 mOsm/kg.</p>
<p>O redăm doar ca informație generală: pentru Cluster Bomb eticheta nu arată osmolalitatea, iar la 300 ml sodiul ajunge la circa 1220 mg/L, peste limită (calcul aproximativ). Pentru produs folosim doar mențiunea pentru potasiu: potasiul contribuie la funcționarea normală a mușchilor (${REG}); o porție aduce 369 mg, adică 18,5% din valoarea de referință.</p>

${productBox(P, 'O porție de 30 g pe zi, în 300–400 ml de apă, băută în reprize; fără cafeină în lista de ingrediente.', 'Comandă Cluster Bomb')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Câți carbohidrați intra-workout pe oră?</h3>
<p>Între 30 și 60 g pe oră la eforturile intense de 1–2,5 ore și până la 90 g pe oră peste 2,5 ore. Sub 45 de minute nu e nevoie de carbohidrați în timpul efortului.</p>
<h3>Câtă apă pun la o porție de Cluster Bomb?</h3>
<p>Între 300 și 400 ml, conform etichetei: circa 6,6% la 300 ml și circa 5% la 400 ml.</p>
<h3>Pot lua două porții la un antrenament de două ore?</h3>
<p>Nu. Doza de pe etichetă este o porție de 30 g, iar eticheta cere să nu depășești doza zilnică recomandată. Restul carbohidraților vine din masa de dinainte sau din mâncare ușoară.</p>
<h3>La cât timp beau din shaker?</h3>
<p>La fiecare 10–15 minute, câteva înghițituri, de după încălzire până aproape de final.</p>

<p>Alte formule găsești în colecția <a href="/collections/suplimente-intra-workout">Intra-workout: aminoacizi și carbohidrați</a>.</p>`;

const SOURCES = [
  { cite: 'Thomas DT, Erdman KA, Burke LM. American College of Sports Medicine Joint Position Statement. Nutrition and Athletic Performance. Med Sci Sports Exerc. 2016;48(3):543-68.', pmid: '26891166', doi: '10.1249/MSS.0000000000000852' },
  { cite: 'Burke LM, Hawley JA, Wong SH, Jeukendrup AE. Carbohydrates for training and competition. J Sports Sci. 2011;29 Suppl 1:S17-27.', pmid: '21660838', doi: '10.1080/02640414.2011.585473' },
  { cite: 'Kerksick CM, Arent S, Schoenfeld BJ și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', pmid: '28919842', doi: '10.1186/s12970-017-0189-4' },
  { cite: 'Henselmans M, Bjørnsen T, Hedderman R, Vårvik FT. The Effect of Carbohydrate Intake on Strength and Resistance Training Performance: A Systematic Review. Nutrients. 2022;14(4):856.', pmid: '35215506', doi: '10.3390/nu14040856' },
  { cite: 'Jeukendrup AE. Training the Gut for Athletes. Sports Med. 2017;47(Suppl 1):101-110.', pmid: '28332114', doi: '10.1007/s40279-017-0690-6' },
  REG_SRC,
];

const RELATED = [
  { handle: 'ce-este-intra-workout', title: 'Intra-workout: ce este, ce conține și când are sens', img: A + 'blog-cluster-bomb-intra-workout-sala-16x9.jpg?v=1795905164', summary: 'Ce este un intra-workout, ce conține de obicei și la ce durată de antrenament are sens.' },
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: A + 'blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Ținta pe oră la sesiunile lungi, cât lichid bei și cum completezi din mâncare.' },
  { handle: 'dextrina-ciclica-vs-maltodextrina', title: 'Dextrina ciclică: ce este și diferența față de maltodextrină', img: A + 'hila_1119_154251_3490_24109f2c-4cae-4646-b02f-0b503c8f48b3.jpg?v=1791866874', summary: 'Cum diferă cei doi carbohidrați din băuturile de antrenament și ce citești pe etichetă.' }
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['energ', 'recuper', 'refacere', 'insulin', 'glicem', 'rezultat', 'cortizol', 'stres', 'crampe', 'somn', 'beneficii', 'face efect', 'prime ', 'sursă de', 'performanț']);
