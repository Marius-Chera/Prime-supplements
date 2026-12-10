// Lotul 8 (10.12.2026), nr. 6: articol NOU „Ce mănânci și ce bei la padel” (BRIEF.md lot 8; reguli loturile 5 și 7).
// Căutări Google RO: padel · padel sport. Unghi: hidratare vara, gustări între seturi, meciuri seara după birou.
//   NU repetă lista de suplimente din `suplimente-pentru-tenis-si-padel` (lotul 7, nr. 81): trimite acolo cu link.
// Dublură verificată (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „padel” în titlu în afară de lotul 7.
//   Notă: `suplimente-pentru-tenis-si-padel` nu apare încă în Shopify (lotul 7, programat 3.01.2027) – link permis de brief.
// Fără cluburi, competiții, federații, mărci de echipament sau jucători reali. Fără prețuri.
// Fapte de produs (Admin API în citire, 10.12.2026; ACTIVE, cu stoc):
//   potassium-complex-80-caps (stoc 109): 3 capsule pe zi = 324 mg potasiu + 240 mg magneziu, din citrați; de preferat în timpul mesei;
//     nu se recomandă persoanelor sub 18 ani, femeilor în perioada de sarcină și alăptare. Nu conține sodiu.
//   baton-proteic-caramel-sarat (29), baton-proteic-capsuni (16): 55 g, 20 g proteine, 209 kcal, 20,96 g carbohidrați (16,16 g polioli);
//     consumul excesiv poate cauza efecte laxative; păstrare max. 25 °C, ferit de soare direct; alergeni lapte, soia, grâu, orz.
//   baton-proteic-cocos-si-caramel (24): 55 g, 20 g proteine, 258 kcal, 27,40 g carbohidrați (14,75 g zaharuri).
//   crema-de-orez-tort-de-ciocolata (138): aliment; 45 g cu 150–200 ml apă sau lapte rece; 155,8 kcal, 32,6 g glucide / 45 g.
// Mențiuni (Reg. 432/2012, text RO): potasiul / magneziul contribuie la funcționarea normală a sistemului muscular; proteinele contribuie
//   la menținerea masei musculare.
// Studii verificate azi (PubMed, rezumat citit): 40942670 (Marcos-Rivero 2025, 52 de jucători amatori, 13 meciuri, 57,2 min, 152 de puncte),
//   40606278 (Paulauskas 2025). Din bibliotecă: 22089307 (Lott 2011), 28332116 (Baker 2017), 17277604 (Sawka 2007).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const POT = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-produse-potassium-complex-l-carnitina-1.jpg?v=1794336094' };
const BAR = { handle: 'baton-proteic-caramel-sarat', title: 'Baton proteic caramel sărat, 55 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_BATONPROTEIC_saltycaramel_front.jpg?v=1794828861' };

const SHORT = shortBox([
  `Un meci de padel între amatori a durat în medie 57 de minute, iar efortul inimii a crescut de la un set la altul (${pubmed('40942670', 'Marcos-Rivero și colab., 2025')}).`,
  'Vara, apa și sarea contează mai mult decât orice pudră: cântărește-te înainte și după meci ca să afli cât pierzi.',
  'Seara, după birou, mănânci o gustare cu carbohidrați la 16–17, nu o masă grea la 19.',
  'Între seturi ajung apa și, la meciurile lungi, ceva mic: o banană sau jumătate de baton.',
]);

const BODY = `<p><strong>Ce mănânci și ce bei la padel depinde de ora meciului și de căldură: o masă normală cu 3–4 ore înainte sau o gustare cu carbohidrați cu 1–2 ore înainte, apă la fiecare pauză și ceva sărat vara. Pentru un meci de o oră, important este ce bei și ce mănânci, nu suplimentele.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce mănânci și ce bei la padel: planul pe ore</a></li>
  <li><a href="#meci">Ce cere un meci de padel</a></li>
  <li><a href="#vara">Hidratarea vara, pe terenurile în aer liber</a></li>
  <li><a href="#seara">Meciul de seară, după birou</a></li>
  <li><a href="#intre-seturi">Între seturi și după meci</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce mănânci și ce bei la padel: planul pe ore</h2>
<p>Planul de padel este simplu: mănânci carbohidrați înainte, bei apă în timpul jocului și pui proteine în masa de după. Tabelul de mai jos e un reper pentru un meci de 60–90 de minute; îl ajustezi după cât transpiri și după cum îți merge stomacul.</p>
${table(['Momentul', 'Ce mănânci', 'Ce bei'], [
  ['cu 3–4 ore înainte', 'masa obișnuită: orez, paste sau cartofi, carne sau ouă, legume', 'apă, 2–3 pahare până la meci'],
  ['cu 1–2 ore înainte', 'o gustare ușoară: banană, pâine cu miere sau o porție de 45 g de cremă de orez (32,6 g de glucide)', 'apă'],
  ['în timpul meciului', 'de obicei nimic; la meciuri de peste 90 de minute, o banană sau jumătate de baton', 'câteva înghițituri la fiecare pauză'],
  ['după meci', 'o masă cu 20–30 g de proteine și carbohidrați', 'apă și mâncare sărată, mai ales vara'],
])}
<p>Dacă joci des și vrei lista completă a suplimentelor care au sau nu au rost la sporturile cu racheta, o găsești în <a href="/blogs/news/suplimente-pentru-tenis-si-padel">suplimente pentru tenis și padel</a>. Aici rămânem la farfurie și la sticla de apă.</p>

${productBox(POT, 'Capsule cu 324 mg de potasiu și 240 mg de magneziu la doza zilnică de 3 capsule, luate de preferat la masă. Nu conțin sodiu, deci nu țin locul apei și al mâncării sărate. Nu se recomandă sub 18 ani, în sarcină și alăptare.', 'Vezi Potassium Complex')}

<h2 id="meci">Ce cere un meci de padel</h2>
<p>Padelul este un sport cu eforturi scurte și intense, schimbări dese de direcție și pauze scurte, jucat la dublu pe un teren închis cu pereți. Asta înseamnă multe mișcări mici, nu alergări lungi.</p>
<p>Într-un studiu cu 52 de jucători amatori, în medie de 35 de ani, cele 13 meciuri analizate au durat în medie 57,2 minute și au avut aproximativ 152 de puncte. Pulsul și încărcarea inimii au crescut de la primul la al treilea set, dar săritura și forța strânsorii nu au scăzut (${pubmed('40942670', 'Marcos-Rivero și colab., 2025')}). Pe scurt: finalul meciului e mai solicitant decât începutul.</p>
<p>Comparat cu tenisul la dublu, padelul a avut mai multe schimburi, mai multe voleuri și mai mult timp de joc efectiv, cu puls și lactat comparabile, într-un studiu pe 8 jucători care au jucat ambele sporturi (${pubmed('40606278', 'Paulauskas și colab., 2025')}). Studiul e mic, pe meciuri simulate, deci îl iei ca orientare.</p>

<h2 id="vara">Hidratarea vara, pe terenurile în aer liber</h2>
<p>Vara, cantitatea de apă pe care o pierzi la padel poate depăși un litru pe oră, iar sarea pierdută diferă mult de la un jucător la altul. Pentru padel nu am găsit măsurători directe, așa că folosim cel mai apropiat sport studiat: la 16 jucători de tenis, într-un meci în sală la 17 °C, transpirația a fost în medie 1,1 litri pe oră, între 0,3 și 2,0 litri, iar sodiul pierdut a fost în medie 1,1 g (${pubmed('22089307', 'Lott și Galloway, 2011')}). Pe teren afară, la 30 °C, cifrele cresc.</p>
<p>Cum afli cât pierzi tu: te cântărești înainte și după meci, fără haine ude. Fiecare kilogram lipsă înseamnă aproximativ un litru de lichid. O recenzie despre transpirație arată că ritmul și cantitatea de sodiu variază cu intensitatea, căldura, aclimatizarea, mărimea corpului și sexul, deci media altora nu te ajută prea mult (${pubmed('28332116', 'Baker, 2017')}). Reperul general este să nu pierzi peste 2% din greutate (${pubmed('17277604', 'Sawka și colab., 2007')}): la 75 kg, asta înseamnă 1,5 kg.</p>
<ul>
  <li><strong>Înainte:</strong> bei apă de dimineață, nu un litru în ultimele 10 minute.</li>
  <li><strong>În timpul jocului:</strong> câteva înghițituri la fiecare pauză, mai ales după seturile lungi.</li>
  <li><strong>După:</strong> bei treptat și mănânci ceva sărat: supă, brânză, pâine, măsline.</li>
</ul>
<p>Unde intră potasiul și magneziul: <a href="/products/potassium-complex-80-caps">Potassium Complex</a> aduce 324 mg de potasiu și 240 mg de magneziu în 3 capsule. Potasiul contribuie la funcționarea normală a sistemului muscular, la fel și magneziul (${REG}). Capsulele se iau la masă, nu în pauzele de joc, și nu aduc sodiu. Diferența dintre săruri e explicată în <a href="/blogs/news/electroliti-ce-sunt-cand-se-iau">electroliți: ce sunt și când se iau</a>.</p>

<h2 id="seara">Meciul de seară, după birou</h2>
<p>Pentru meciul de seară, cheia este gustarea de la 16–17, pentru că prânzul de la 13 e prea departe de un meci la 19. Fără ea ajungi pe teren flămând sau mănânci în grabă ceva greu la 18:30.</p>
<ul>
  <li><strong>Gustarea de la birou:</strong> o banană și un iaurt, pâine cu miere sau un <a href="/products/baton-proteic-caramel-sarat">baton proteic</a> de 55 g, cu 20 g de proteine și 209 kcal.</li>
  <li><strong>Ce eviți înainte de joc:</strong> prăjeli, porții mari, multe fibre și băuturi carbogazoase. Săriturile și schimbările de direcție nu se împacă cu un stomac plin.</li>
  <li><strong>Cafeaua de după-amiază:</strong> dacă te ține treaz noaptea, o muți mai devreme. Cafeina nu are mențiuni de sănătate autorizate în UE.</li>
</ul>
<p>Batoanele conțin polioli, iar eticheta avertizează că un consum excesiv poate cauza efecte laxative: unul ajunge. Toate aromele sunt în colecția <a href="/collections/batoane-proteice">Batoane proteice</a>, iar ce să verifici pe etichetă găsești în <a href="/blogs/news/baton-proteic-dupa-antrenament">ce conține un baton proteic</a>.</p>

<h2 id="intre-seturi">Între seturi și după meci</h2>
<p>Între seturi bei apă; mâncare îți trebuie doar dacă meciul trece de 90 de minute sau joci două meciuri la rând. Atunci ajută ceva mic și ușor: o banană, câteva curmale sau jumătate de baton.</p>
<p>La un turneu de o zi, cu mai multe meciuri, mesele de la pauzele lungi seamănă cu cele dinaintea unui antrenament lung; reperele de carbohidrați pe oră sunt în <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamente de peste 90 de minute</a>.</p>
<p>După meci, cina contează mai mult decât orice băutură. Pui pe farfurie o sursă de proteine de 20–30 g, carbohidrați și legume. Proteinele contribuie la menținerea masei musculare (${REG}). Dacă ajungi acasă târziu, un baton și un iaurt sunt mai bune decât nimic.</p>
<p>Potassium Complex nu se recomandă sub 18 ani. Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(BAR, 'Baton de 55 g cu 20 g de proteine și 209 kcal. Conține polioli: consumul excesiv poate cauza efecte laxative. Alergeni: lapte, soia, grâu, orz. Se păstrează la maximum 25 °C, ferit de soare.', 'Vezi batonul')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce mănânci înainte de un meci de padel?</h3>
<p>Masa obișnuită cu 3–4 ore înainte sau o gustare ușoară cu carbohidrați cu 1–2 ore înainte: banană, pâine cu miere, cremă de orez. Eviți prăjelile și porțiile mari, pentru că jocul are multe sărituri și schimbări de direcție.</p>
<h3>Ce bei la padel vara?</h3>
<p>Apă, la fiecare pauză, și mâncare sărată după meci. La căldură poți pierde peste un litru pe oră; cântărește-te înainte și după ca să afli cât pierzi tu și încearcă să nu treci de 2% din greutate (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<h3>Ce mănânci între seturi la padel?</h3>
<p>De obicei nimic, doar apă. La meciuri de peste 90 de minute sau la turnee ajută o banană, câteva curmale sau jumătate de baton.</p>
<h3>Ce mănânci după padel seara?</h3>
<p>O cină normală, cu 20–30 g de proteine, carbohidrați și legume, plus ceva sărat dacă ai transpirat mult. Nu e nevoie să sari peste masă pentru că e târziu.</p>
<h3>Ai nevoie de suplimente pentru padel?</h3>
<p>Pentru un meci de o oră, nu. Suplimentele au rost doar dacă mâncarea nu îți acoperă necesarul; lista pe larg e în articolul despre suplimente pentru tenis și padel.</p>`;

const SOURCES = sources([
  src('Marcos-Rivero B și colab. Evolution of Physiological Responses and Fatigue Analysis in Padel Matches According to Match Outcome and Playing Position. Sensors (Basel). 2025;25(17):5240.', '40942670', '10.3390/s25175240'),
  src('Paulauskas R și colab. Padel vs. tennis doubles: a comparison of performance demands and game attributes. Front Sports Act Living. 2025;7:1540424.', '40606278', '10.3389/fspor.2025.1540424'),
  src('Lott MJ, Galloway SD. Fluid balance and sodium losses during indoor tennis match play. Int J Sport Nutr Exerc Metab. 2011;21(6):492-500.', '22089307', '10.1123/ijsnem.21.6.492'),
  src('Baker LB. Sweating Rate and Sweat Sodium Concentration in Athletes: A Review of Methodology and Intra/Interindividual Variability. Sports Med. 2017;47(Suppl 1):111-128.', '28332116', '10.1007/s40279-017-0691-5'),
  src('Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'potasiu-si-retentia-de-apa', title: 'Potasiul și apa din corp: ce face și cât îți trebuie', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-suplimente-potasiu-alimentatie-calatorii-2026-1776206864825_3b7f8204-c1e4-47d5-ab4b-931df9112d77.png?v=1795904631', summary: 'Ce face potasiul și de unde îl iei din mâncare.' },
  { handle: 'baton-proteic-dupa-antrenament', title: 'Baton proteic după antrenament: ce conține și când îl mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-6-9-baton-proteic-caramel-sarat-seasonal-1779953480336.png?v=1795908214', summary: 'Ce are un baton de 55 g și ce verifici pe etichetă.' },
]);

const META = {
  handle: 'padel-ce-mananci-si-ce-bei-la-meci',
  title: 'Ce mănânci și ce bei la padel: meciuri vara și seara',
  seoTitle: 'Ce mănânci și ce bei la padel, vara și seara',
  seoDesc: 'Ce mănânci și ce bei la padel: gustarea de la 16–17 pentru meciul de seară, apă și sare vara, ce iei între seturi și cina de după. Cu cifre din studii.',
  summary: 'La padel mănânci o masă normală cu 3–4 ore înainte sau o gustare cu carbohidrați cu 1–2 ore înainte, bei apă la fiecare pauză și pui ceva sărat după meci, mai ales vara. Un meci de o oră nu cere suplimente; contează lichidele, sarea și o cină cu proteine.',
  keyword: 'ce mănânci și ce bei la padel',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:ghid:padel-ce-mananci-ce-bei'],
  imageAlt: 'Teren de padel în aer liber la apus, cu o sticlă de apă, un prosop și o banană pe banca de lângă perete',
  intrebariRadar: ['Ce mănânci înainte de un meci de padel?', 'Ce bei la padel vara?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'energie rapid', 'sursă de carbohidr', 'sursă de energ', 'cel mai bun', 'arde'], ['cramp', 'energie', 'arde']);
