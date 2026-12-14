// Lotul 9 (14.12.2026), nr. 1: citrulina-malat-ce-este-cum-se-ia. Aprobat de Marius pe 14.12.2026 (AUDIT-SUBIECTE-LIPSA-GOOGLE-AI-2026-12-14.md, punctul A).
// Anti-dublare (14.12.2026): handle-ul nu e în publicate.txt / programate.txt. Articolul existent beta-alanina-cum-sa-citesti-eticheta-suplimente
//   are o secțiune scurtă „citrulina pură vs. malat” (pe Nitrox No-Stim); aici intenția e alta: ce este citrulina malat, prin ce diferă de
//   L-citrulina simplă, ce au măsurat studiile și cum se ia din produsele noastre. Îl legăm.
// Fapte de produs (descrierile publice citite azi, curl /products/<handle>.js):
//   energy-pump: fiolă 25 ml, 4000 mg DL-malat de L-citrulină, 4000 mg L-arginină AKG 2:1, 3000 mg beta-alanină, 100 mg cafeină; cu cel puțin
//     30 de minute înainte; cel mult două fiole pe zi; nu copii, sarcină, alăptare, sensibili la cafeină. Raportul citrulină:malat nu e declarat.
//   nitrox (Nitrox 3D): 6000 mg L-citrulină („ca atare, nu citrulină malat”), 200 mg cafeină / porție de 20 g, 20–30 min înainte, prima dată 10 g.
//   combat-pro: 7000 mg L-citrulină, 300 mg cafeină, 30 mg sinefrină / 22 g, 30 min înainte, o porție pe zi.
//   combat-pro-2-0-660g-30-serv: 5600 mg L-citrulină / 22 g; fără cafeină în listă, dar 45 mg sinefrină.
//   nitrox-no-stim: 3753 mg L-citrulină / 22 g; cafeina și sinefrina nu apar în listă.
// Mențiuni: în Reg. 432/2012 (text RO, reg432_claims_ro.txt) nu există nicio mențiune pentru citrulină, malat, arginină sau cafeină.
// PMID verificate azi, 14.12.2026 (esummary + efetch, rezumat citit):
//   30895562 Trexler 2019: meta-analiză, 12 studii, 13 eșantioane, 198 participanți; doze ≥3 g, date cu ≥30 min înainte; SMD 0,20 (0,01–0,39);
//     fiecare studiu în parte trecea prin zero.
//   31977835 Gonzalez și Trexler 2020: recenzie; citrulina se găsește mai ales în pepenele verde; L-citrulina și citrulina malat cresc citrulina
//     și arginina din sânge; dovezile pentru vasodilatație și flux sangvin acut sunt „puține și inconsecvente”.
//   31456449 Trexler 2020: dublu-orb încrucișat, 27 de bărbați activi, 8 g citrulină malat: fără efect pe tensiune, flux sangvin, eficiență metabolică.
//   20386132 Pérez-Guisado și Jakeman 2010: 41 de bărbați, 8 g citrulină malat, împins la piept; singurul efect nedorit: disconfort la stomac
//     la 14,63% (rezultatele de repetări NU sunt preluate ca promisiune; doar efectul nedorit și designul).
//   17662090 Schwedhelm 2008: 20 de voluntari sănătoși, o săptămână; L-citrulina a crescut arginina din sânge mai eficient decât arginina;
//     doza cea mai mare 3 g de două ori pe zi.
// Linkuri verificate azi cu curl (200): produsele de mai sus, /collections/suplimente-pre-workout, articolele beta-alanina-cum-sa-citesti-
//   eticheta-suplimente, pre-workout-ce-contine-cum-alegi, pre-workout-lichid-fiole-cand-are-sens. arginina-ce-este-cand-se-ia (lotul 9) nelegat: 404.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const EP = { handle: 'energy-pump', title: 'Energy Pump Shot – pre-workout lichid, fiole de 25 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_ENERGY_PUMP_wild_berries_25_ml_front_f144eb46-1c28-4634-be86-ebd144059a75.jpg?v=1794828908' };
const NX = { handle: 'nitrox', title: 'Supliment pre-antrenament Nitrox 3D – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_NITROX3D_Cherry_500g_front.jpg?v=1794828862' };

const SHORT = shortBox([
  'Citrulina malat este L-citrulina, un aminoacid găsit mai ales în pepenele verde, legată de acidul malic; L-citrulina simplă este aminoacidul fără malat.',
  'Pe etichetă, „citrulină malat” arată masa compusului întreg, nu doar a citrulinei; de aceea nu compari direct miligramele cu cele de L-citrulină.',
  `În Regulamentul (UE) nr. 432/2012 nu există nicio mențiune de sănătate pentru citrulină; o meta-analiză din 2019 a găsit un efect mic (${pubmed('30895562', 'Trexler și colab., 2019')}).`,
  'Se ia din pre-workout, după eticheta produsului: de obicei cu 20–30 de minute înainte de antrenament, o porție pe zi.',
]);

const BODY = `<p><strong>Citrulina malat este aminoacidul L-citrulină legat de acidul malic, folosit în pre-workout-uri. Se ia înainte de antrenament, după eticheta produsului, de obicei cu 20–30 de minute înainte. Nu are mențiuni de sănătate autorizate în UE, iar măsurătorile de până acum arată, în medie, un efect mic.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv pre-workout-uri cu citrulină. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Etichetele și sursele au fost verificate pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este citrulina malat</a></li>
  <li><a href="#diferenta">Care e diferența dintre citrulina malat și L-citrulină?</a></li>
  <li><a href="#studii">Ce au găsit studiile despre citrulină</a></li>
  <li><a href="#cum-se-ia">Cum se ia citrulina malat</a></li>
  <li><a href="#atentie">Cine trebuie să fie atent</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este citrulina malat</h2>
<p>Citrulina malat este o combinație între L-citrulină și acid malic. L-citrulina este un aminoacid neesențial, adică organismul îl produce singur; în alimente se găsește mai ales în pepenele verde. Acidul malic este acidul din mere. Împreună formează o pudră care se pune în pre-workout-uri.</p>
<p>Motivul pentru care citrulina apare în pre-workout-uri ține de arginină. O recenzie din 2020 notează că L-citrulina și citrulina malat cresc în sânge citrulina și arginina (${pubmed('31977835', 'Gonzalez și Trexler, 2020')}). Un studiu pe 20 de voluntari sănătoși, cu doze de până la 3 g de L-citrulină de două ori pe zi timp de o săptămână, a găsit că citrulina a crescut arginina din sânge mai eficient decât arginina luată ca atare (${pubmed('17662090', 'Schwedhelm și colab., 2008')}).</p>
<p>Din asta nu rezultă un efect pentru tine. În ${REG}, lista oficială a mențiunilor de sănătate permise în UE, nu există nicio mențiune pentru citrulină sau pentru citrulina malat.</p>

<h2 id="diferenta">Care e diferența dintre citrulina malat și L-citrulină?</h2>
<p>Diferența este ce cântărește cifra de pe etichetă. La L-citrulină, miligramele sunt aminoacid curat. La citrulina malat, miligramele sunt ale compusului întreg, citrulină plus malat, deci citrulina propriu-zisă este doar o parte din ele. Cât anume depinde de raportul folosit, pe care multe etichete nu îl scriu.</p>
<p>În gama Prime Supplements, doar fiola Energy Pump Shot conține citrulină malat, scrisă pe etichetă „DL-malat de L-citrulină”, fără raport declarat. Pudrele conțin L-citrulină ca atare; pe pagina Nitrox 3D scrie explicit „nu citrulină malat”.</p>
${table(['Produs', 'Forma de citrulină', 'Cantitate pe porție', 'Ce mai trebuie să știi'], [
  ['<a href="/products/energy-pump">Energy Pump Shot</a>', 'DL-malat de L-citrulină', '4000 mg într-o fiolă de 25 ml', '100 mg cafeină; cel mult două fiole pe zi'],
  ['<a href="/products/nitrox">Nitrox 3D</a>', 'L-citrulină', '6000 mg la 20 g', '200 mg cafeină pe porție'],
  ['<a href="/products/combat-pro">Combat Pro</a>', 'L-citrulină', '7000 mg la 22 g', '300 mg cafeină și 30 mg sinefrină'],
  ['<a href="/products/combat-pro-2-0-660g-30-serv">Combat Pro 2.0</a>', 'L-citrulină', '5600 mg la 22 g', 'fără cafeină în listă, dar 45 mg sinefrină'],
  ['<a href="/products/nitrox-no-stim">Nitrox No-Stim</a>', 'L-citrulină', '3753 mg la 22 g', 'cafeina și sinefrina nu apar în listă'],
])}

${productBox(EP, 'Pre-workout lichid, gata de băut: o fiolă de 25 ml are 4000 mg DL-malat de L-citrulină, 4000 mg L-arginină AKG 2:1, 3000 mg beta-alanină și 100 mg cafeină. Cel mult două fiole pe zi.', 'Vezi Energy Pump Shot')}

<h2 id="studii">Ce au găsit studiile despre citrulină</h2>
<p>Studiile despre citrulină au găsit, în medie, un efect mic, iar unele nu au găsit nimic. Rezumăm mai jos ce au măsurat, cu limitele lor. Rezultatele sunt medii pe grupuri de voluntari, nu promisiuni pentru un om anume, și nu se transformă în mențiuni pentru produs (${pubmed('30895562', 'Trexler și colab., 2019')}).</p>
<ul>
  <li>O meta-analiză a adunat 12 studii controlate cu placebo, cu 198 de participanți, la serii de forță și sprinturi de cel mult 30 de secunde, și a găsit un efect mic, de 0,20 (${pubmed('30895562', 'Trexler și colab., 2019')}).</li>
  <li>În aceeași meta-analiză, intervalul de încredere al fiecărui studiu luat separat trecea prin zero; autorii cer cercetări despre forma de citrulină, doză, sex și vârstă (${pubmed('30895562', 'Trexler și colab., 2019')}).</li>
  <li>Într-un studiu dublu-orb încrucișat pe 27 de bărbați activi, 8 g de citrulină malat nu au schimbat tensiunea în repaus, fluxul de sânge sau eficiența metabolică la extensii de picioare (${pubmed('31456449', 'Trexler și colab., 2020')}).</li>
  <li>Recenzia din 2020 descrie dovezile pentru o creștere imediată a fluxului de sânge în mușchi drept puține și inconsecvente (${pubmed('31977835', 'Gonzalez și Trexler, 2020')}).</li>
</ul>
<p>Pe scurt, limitele sunt clare: loturi mici, mai ales bărbați tineri, doze diferite și forme diferite de citrulină. Dovezile nu permit să promitem un efect, iar noi nu o facem.</p>

<h2 id="cum-se-ia">Cum se ia citrulina malat</h2>
<p>Citrulina malat se ia așa cum scrie pe eticheta produsului care o conține, nu după dozele folosite în laborator. La pre-workout-uri, porția are deja citrulina măsurată, alături de alte ingrediente, așa că nu adaugi citrulină separat și nu dublezi porția.</p>
<ul>
  <li><strong>Energy Pump Shot:</strong> agiți fiola și o bei cu cel puțin 30 de minute înainte de antrenament; cel mult două fiole pe zi.</li>
  <li><strong>Nitrox 3D:</strong> 20 g în 250–300 ml de apă rece, cu 20–30 de minute înainte; la prima utilizare, jumătate de porție (10 g).</li>
  <li><strong>Combat Pro:</strong> 22 g în 250–300 ml de apă rece, cu 30 de minute înainte; o singură porție pe zi.</li>
  <li><strong>Nitrox No-Stim și Combat Pro 2.0:</strong> 22 g în 300–400 ml de apă.</li>
</ul>
<p>Produsele cu cafeină nu se combină între ele și nici cu cafeaua din aceeași oră. Diferențele dintre fiolă și pudră sunt explicate în <a href="/blogs/news/pre-workout-lichid-fiole-cand-are-sens">pre-workout lichid în fiole: când are sens</a>, iar restul ingredientelor dintr-o formulă, în <a href="/blogs/news/pre-workout-ce-contine-cum-alegi">ce conține un pre-workout și cum alegi</a>. Toate formulele sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>

<h2 id="atentie">Cine trebuie să fie atent</h2>
<p>Atenția vine mai ales de la restul formulei, nu de la citrulină: cafeina, sinefrina și beta-alanina din aceeași porție. Pre-workout-urile noastre nu se recomandă sub 18 ani, în sarcină sau alăptare; cele cu cafeină nu se recomandă nici persoanelor sensibile la cafeină.</p>
<p>Dacă ai hipertensiune, afecțiuni cardiace sau urmezi un tratament, discută cu medicul înainte. La citrulina malat, singurul efect nedorit raportat într-un studiu pe 41 de bărbați care au luat 8 g a fost disconfortul la stomac, la 14,63% dintre ei (${pubmed('20386132', 'Pérez-Guisado și Jakeman, 2010')}). Furnicăturile de după unele pre-workout-uri vin de la beta-alanină, nu de la citrulină; le explicăm în <a href="/blogs/news/beta-alanina-cum-sa-citesti-eticheta-suplimente">beta-alanina și eticheta pre-workout-ului</a>.</p>

${productBox(NX, 'Pudră pre-workout cu 6000 mg L-citrulină (nu citrulină malat), 2000 mg beta-alanină și 200 mg cafeină la porția de 20 g. Tub de 500 g, 25 de porții. Pentru adulți.', 'Vezi Nitrox 3D')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este citrulina malat?</h3>
<p>Este L-citrulina, un aminoacid pe care organismul îl produce și singur, legată de acidul malic. Apare în pre-workout-uri. În UE nu are nicio mențiune de sănătate autorizată.</p>
<h3>Cât de multă citrulină malat se ia înainte de sală?</h3>
<p>Cât scrie pe eticheta produsului, nu mai mult. O fiolă Energy Pump Shot are 4000 mg de citrulină malat, iar eticheta permite cel mult două fiole pe zi. Studiile citate aici au folosit 8 g, dar asta nu este o recomandare de doză.</p>
<h3>Citrulina malat sau L-citrulina: care e mai bună?</h3>
<p>Nu poți spune din etichetă care e mai bună, dar poți compara corect: L-citrulina e aminoacid curat, iar citrulina malat include și malatul în miligramele declarate. Meta-analiza din 2019 a pus în lista de întrebări deschise chiar forma de citrulină (${pubmed('30895562', 'Trexler și colab., 2019')}).</p>
<h3>Se ia citrulina malat pe stomacul gol?</h3>
<p>Etichetele noastre nu cer stomacul gol; cer doar momentul, înainte de antrenament. Dacă simți disconfort la stomac, ia porția după o gustare ușoară și citește lista de ingrediente pentru cafeină.</p>
<h3>Citrulina malat are efecte secundare?</h3>
<p>Disconfortul la stomac este efectul nedorit raportat la 14,63% dintre cei 41 de bărbați care au luat 8 g (${pubmed('20386132', 'Pérez-Guisado și Jakeman, 2010')}). Restul atenționărilor de pe pre-workout-uri vin de la cafeină, sinefrină și beta-alanină, de aceea le citești pe toate înainte.</p>`;

const SOURCES = sources([
  src('Trexler ET și colab. Acute Effects of Citrulline Supplementation on High-Intensity Strength and Power Performance: A Systematic Review and Meta-Analysis. Sports Med. 2019;49(5):707-718.', '30895562', '10.1007/s40279-019-01091-z'),
  src('Gonzalez AM, Trexler ET. Effects of Citrulline Supplementation on Exercise Performance in Humans: A Review of the Current Literature. J Strength Cond Res. 2020;34(5):1480-1495.', '31977835', '10.1519/JSC.0000000000003426'),
  src('Trexler ET și colab. Effects of Citrulline Malate and Beetroot Juice Supplementation on Energy Metabolism and Blood Flow During Submaximal Resistance Exercise. J Diet Suppl. 2020;17(6):698-717.', '31456449', '10.1080/19390211.2019.1650866'),
  src('Pérez-Guisado J, Jakeman PM. Citrulline malate enhances athletic anaerobic performance and relieves muscle soreness. J Strength Cond Res. 2010;24(5):1215-22.', '20386132', '10.1519/JSC.0b013e3181cb28e0'),
  src('Schwedhelm E și colab. Pharmacokinetic and pharmacodynamic properties of oral L-citrulline and L-arginine: impact on nitric oxide metabolism. Br J Clin Pharmacol. 2008;65(1):51-9.', '17662090', '10.1111/j.1365-2125.2007.02990.x'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'pre-workout-ce-contine-cum-alegi', title: 'Pre-workout: ce conține și cum alegi unul bun', img: 'https://primesupplements.ro/cdn/shop/articles/sedinta-foto-produse-nitrox-3d-nitrox-no-stim-glycerol-shaker.jpg?v=1796648270', summary: 'Cafeină, citrulină, beta-alanină, taurină, creatină: ce scrie pe etichetă și cum alegi.' },
  { handle: 'beta-alanina-cum-sa-citesti-eticheta-suplimente', title: 'Beta-alanină: furnicături și cum citești eticheta', img: 'https://primesupplements.ro/cdn/shop/articles/blog-cum-sa-citesti-eticheta-suplimente-pre-workout-fara-stimulente-2026-1781318469094.png?v=1792130534', summary: 'De unde vin furnicăturile și ce verifici pe eticheta unui pre-workout fără cafeină.' },
]);

const META = {
  handle: 'citrulina-malat-ce-este-cum-se-ia',
  title: 'Citrulina malat: ce este și cum se ia',
  seoTitle: 'Citrulina malat: ce este, diferența și cum se ia',
  seoDesc: 'Citrulina malat: ce este, prin ce diferă de L-citrulina simplă, ce au găsit studiile și cum se ia din pre-workout, după eticheta produsului.',
  summary: 'Citrulina malat este aminoacidul L-citrulină legat de acidul malic, folosit în pre-workout-uri. Se ia înainte de antrenament, după eticheta produsului; în UE nu are mențiuni de sănătate autorizate, iar studiile au găsit, în medie, un efect mic.',
  keyword: 'citrulina malat',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:ingredient:citrulina-malat'],
  imageAlt: 'Fiolă Energy Pump Shot lângă un shaker și o felie de pepene verde, pe banca de sală',
  intrebariRadar: ['Ce este citrulina malat?', 'Citrulina malat beneficii', 'Citrulina malat sau L-citrulina?', 'Cât de multă citrulină malat se ia înainte de sală?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'pompare', 'vasodilata', 'garantat', 'energie', 'performanță crescută'], ['garantat', 'beneficii', 'energie', 'pompare']);
