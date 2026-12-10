// Lotul 8 (10.12.2026), nr. 19: „Rucking: ce este și cum începi”. Căutări Google RO: rucking meaning · rucking workout.
// Dublură verificată (Admin API, 10.12): handle-ul nu există; niciun articol cu „ruck” în titlu. Apropiat, doar legat: suplimente-pentru-drumetii-si-munte (lot 7).
// Sport nou: descris neutru, fără mărci de rucsacuri sau greutăți, fără cluburi, evenimente sau persoane reale. Studiile vin din cercetarea pe militari
//   (singura bază serioasă despre mersul cu greutate în spate); spus explicit că sarcinile de acolo sunt mult mai mari.
// Reperul de început (5–10% din greutatea corporală, maximum 10 kg în primele săptămâni, creștere cu 1–2 kg) este sfat practic de antrenor, marcat ca atare.
// Calorii: fără cifră; Looney 2018 arată că ecuațiile de estimare au subestimat costul pe teren variat → spus deschis. Fără promisiuni de slăbire.
// Fapte de produs (Admin API + /products/<handle>.js, 10.12.2026; ACTIVE, cu stoc):
//   prime-whey-1000g (465): 33 de porții de 30 g, 150–200 ml apă sau lapte, 1–4 porții/zi; 24,4 g proteine, 120,6 kcal (Blueberry Vanilla); alergen lapte.
//   prime-whey-go (157): plic de 30 g, 82 g proteine la 100 g (calcul ≈ 24,6 g/plic).
// Mențiuni: „Proteinele contribuie la creșterea masei musculare” / „la menținerea masei musculare” (Reg. 432/2012).
// Studii verificate azi (esummary + rezumat citit cu efetch): 14964502 (Knapik 2004: încărcătura aproape de centrul de greutate al corpului = cost
//   energetic mai mic; centura de șold reduce presiunea pe umeri; costul crește cu greutatea, viteza, panta, terenul; leziuni: bășici, fracturi de stres,
//   întinderi de spate, durere de genunchi), 29860513 (Looney 2018: 9 militari, 10 km, 30% și 45% din greutatea corporală; ecuațiile au subestimat costul),
//   24028439 (Orr 2014: membrele inferioare, cel mai des afectate; bășicile frecvente), 36324291 (Faghy 2022: greutatea cărată poate ajunge aproape de greutatea
//   corpului; respirația e îngreunată de încărcătura pe torace). Din bibliotecă: 28698222 (Morton 2018).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };

const SHORT = shortBox([
  'Rucking înseamnă mers alert cu o greutate în rucsac, pe stradă, în parc sau pe dealuri. Vine din pregătirea militară.',
  'Începi ușor: un reper practic este 5–10% din greutatea corporală, cel mult 10 kg în primele săptămâni, și 30–45 de minute de mers.',
  `Greutatea stă sus și lipită de spate, cu centura de șold strânsă; așa costul efortului este cel mai mic (${pubmed('14964502', 'Knapik și colab., 2004')}).`,
  'Mâncarea rămâne cea obișnuită: proteine în toate mesele, apă și o gustare la plimbările de peste o oră.',
]);

const BODY = `<p><strong>Rucking este mersul pe jos, alert, cu o greutate în rucsac. Începi cu 5–10% din greutatea ta, cel mult 10 kg, de 2–3 ori pe săptămână, câte 30–45 de minute, și crești greutatea abia după ce mersul e confortabil. Nu ai nevoie de o dietă specială: proteine în fiecare masă, apă și o gustare la ture lungi.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente pentru sport, nu rucsacuri sau greutăți. Exemplele de alimentație folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este rucking și de unde vine</a></li>
  <li><a href="#cum-incepi">Cum începi în siguranță</a></li>
  <li><a href="#rucsacul">Rucsacul: cum așezi greutatea</a></li>
  <li><a href="#riscuri">Ce riscuri are și cum le eviți</a></li>
  <li><a href="#ce-mananci">Ce mănânci și ce bei</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este rucking și de unde vine</h2>
<p>Rucking este un antrenament de mers cu greutate în spate: pui în rucsac discuri, saci cu nisip sau sticle cu apă și mergi alert, pe plat sau la deal. Cuvântul vine din engleză, de la „ruck”, rucsacul de marș al soldaților.</p>
<p>Aproape tot ce se știe despre mersul cu greutate vine din cercetarea pe militari. Acolo, încărcătura poate ajunge aproape de greutatea corpului, iar purtată pe torace îngreunează respirația (${pubmed('36324291', 'Faghy și colab., 2022')}). La rucking, ca activitate de timp liber, greutățile sunt mult mai mici, iar scopul este mișcarea constantă, nu marșul.</p>
<p>Pentru cine e: pentru cine merge deja mult pe jos și vrea un efort mai mare fără să alerge, pentru drumeți care se pregătesc de ture cu rucsac și pentru cine vrea un antrenament simplu, în aer liber.</p>

<h2 id="cum-incepi">Cum începi în siguranță</h2>
<p>Începi cu greutate mică și distanță scurtă, apoi crești un singur lucru pe rând: întâi timpul, apoi greutatea. Tabelul de mai jos este reperul pe care îl dăm începătorilor; nu este o regulă măsurată, ci un punct de plecare prudent.</p>
${table(['Săptămânile', 'Greutate în rucsac', 'Durată', 'De câte ori'], [
  ['1–2', '5% din greutatea corporală (ex. 4 kg la 80 kg)', '30 de minute, pe plat', '2 ori pe săptămână'],
  ['3–4', '7–8% (ex. 6 kg)', '30–45 de minute', '2–3 ori'],
  ['5–8', '10% (ex. 8 kg), cel mult 10 kg', '45–60 de minute, cu pante ușoare', '3 ori'],
  ['După 8', 'crești cu 1–2 kg o dată la 2 săptămâni', 'până la 90 de minute', '2–3 ori, cu o zi liberă între'],
])}
<ul>
  <li>Ritmul: alert, dar să poți vorbi în propoziții scurte.</li>
  <li>Încălțămintea: pantofi de drumeție sau de alergare stabili, deja purtați, cu șosete care nu fac cute.</li>
  <li>Dacă ai probleme de spate, de genunchi, de inimă sau ești în sarcină, întreabă medicul înainte.</li>
</ul>

<h2 id="rucsacul">Rucsacul: cum așezi greutatea</h2>
<p>Greutatea se pune sus și cât mai aproape de spate, iar centura de șold se strânge, ca să ducă o parte din greutate pe bazin. O recenzie despre mersul cu încărcătură a găsit că o greutate apropiată de centrul de greutate al corpului cere cel mai puțin efort și te lasă să mergi drept, iar centura de șold scade presiunea pe umeri (${pubmed('14964502', 'Knapik și colab., 2004')}).</p>
<ul>
  <li>Prinde greutatea în rucsac, ca să nu se miște la fiecare pas.</li>
  <li>Pune un prosop sau o spumă între greutate și spate.</li>
  <li>Bareta de piept și curelele de reglaj strânse, fără să-ți taie respirația.</li>
  <li>Greutatea la glezne sau în mâini crește efortul mult mai mult decât în rucsac (${pubmed('14964502', 'Knapik și colab., 2004')}).</li>
</ul>

${productBox(WHEY, 'Proteină din zer: 24,4 g de proteine în porția de 30 g (aroma Blueberry Vanilla), 33 de porții în tubul de 1 kg. Se amestecă cu 150–200 ml de apă sau lapte.', 'Vezi Prime Whey')}

<h2 id="riscuri">Ce riscuri are și cum le eviți</h2>
<p>Cele mai dese probleme la mersul cu greutate în spate sunt bășicile și durerile de picioare și genunchi; apar mai ales când greutatea sau distanța cresc prea repede. La militari, membrele inferioare sunt locul cel mai des afectat, cu bășici, fracturi de stres și dureri de genunchi și de tălpi (${pubmed('24028439', 'Orr și colab., 2014')}).</p>
<ul>
  <li>Crești treptat și lași o zi liberă între ieșiri.</li>
  <li>Bășicile le previi cu pantofi purtați și șosete uscate; le tratezi la prima înroșire, nu după ce se sparg.</li>
  <li>O durere care nu trece în 2–3 zile sau care crește la fiecare pas este semn să te oprești și să mergi la medic.</li>
  <li>Furnicăturile în brațe sau în mâini înseamnă că bretelele apasă prea tare: slăbește-le și mută greutatea pe șold.</li>
</ul>
<p>Cât consumi la rucking depinde de greutatea ta, de încărcătură, de viteză, de pantă și de teren (${pubmed('14964502', 'Knapik și colab., 2004')}). Nu dăm o cifră de calorii: un studiu pe 9 militari, cu încărcături de 30% și 45% din greutatea corporală, a găsit că ecuațiile folosite pentru estimare au subestimat costul pe teren variat (${pubmed('29860513', 'Looney și colab., 2018')}). Ceasurile și aplicațiile dau și ele doar estimări.</p>

<h2 id="ce-mananci">Ce mănânci și ce bei</h2>
<p>La rucking mănânci ca la orice antrenament de anduranță ușor: mese normale, cu proteine în fiecare, apă înainte și după, și o gustare doar la ieșirile de peste o oră.</p>
<ul>
  <li><strong>Înainte:</strong> o masă obișnuită cu 2–3 ore înainte sau ceva mic cu o oră înainte, de exemplu o banană și un iaurt.</li>
  <li><strong>Pe drum:</strong> sub o oră, doar apă; peste o oră, o sticlă de 500–750 ml și o gustare (fructe, un baton, un sandviș). Sticlele de apă pot fi chiar greutatea din rucsac.</li>
  <li><strong>După:</strong> o masă cu proteine și carbohidrați în următoarele ore.</li>
</ul>
<p>Proteinele contribuie la creșterea masei musculare și la menținerea ei (${REG}). O meta-analiză pe 49 de studii a găsit că, împreună cu antrenamentul de forță, peste aproximativ 1,6 g/kg pe zi nu s-a mai văzut un câștig în plus (${pubmed('28698222', 'Morton și colab., 2018')}). Calcul aproximativ pentru 80 kg: în jur de 128 g de proteine pe zi, din 3–4 mese.</p>
<p>Dacă nu ajungi la necesar din mâncare, o porție de <a href="/products/prime-whey-1000g">Prime Whey</a> aduce 24,4 g de proteine, iar plicurile <a href="/products/prime-whey-go">Prime Whey Go</a> de 30 g se pot lua în rucsac. Toate aromele sunt în colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>. Cum calculezi necesarul: <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>; pentru ture lungi pe munte: <a href="/blogs/news/suplimente-pentru-drumetii-si-munte">ce iei în rucsac la drumeții</a>.</p>

${productBox(WHEY, 'Concentrat proteic din zer, cu glicină și L-lizină adăugate; conține lapte. Eticheta recomandă 1–4 porții pe zi, după necesarul de proteine. Pentru adulți.', 'Comandă Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce înseamnă rucking?</h3>
<p>Rucking înseamnă mers alert cu o greutate în rucsac. Numele vine din engleză, de la rucsacul de marș al soldaților; ca antrenament de timp liber se face cu greutăți mici, pe stradă sau pe trasee ușoare.</p>
<h3>Cu ce greutate începi rucking?</h3>
<p>Cu 5–10% din greutatea corporală, cel mult 10 kg în primele săptămâni. Crești cu 1–2 kg o dată la 2 săptămâni, doar dacă mersul rămâne confortabil și nu apar dureri.</p>
<h3>Cum arată un antrenament de rucking pentru începători?</h3>
<p>Treizeci de minute de mers alert, pe plat, cu 4–6 kg în rucsac, de 2 ori pe săptămână. După 3–4 săptămâni adaugi timp și pante ușoare, apoi greutate.</p>
<h3>Rucking sau alergare: ce alegi?</h3>
<p>Rucking pune mai puțin impact pe articulații decât alergarea, dar adaugă greutate pe spate. Dacă ai dureri de genunchi sau de spate, întreabă întâi medicul sau un kinetoterapeut.</p>
<h3>Ai nevoie de proteină dacă faci rucking?</h3>
<p>Nu neapărat. Dacă mesele îți acoperă necesarul de proteine, pudra nu adaugă nimic; e utilă doar când nu ajungi la ținta zilnică din mâncare.</p>`;

const SOURCES = sources([
  src('Knapik JJ, Reynolds KL, Harman E. Soldier load carriage: historical, physiological, biomechanical, and medical aspects. Mil Med. 2004;169(1):45-56.', '14964502', '10.7205/milmed.169.1.45'),
  src('Looney DP și colab. Metabolic Costs of Military Load Carriage over Complex Terrain. Mil Med. 2018;183(9-10):e357-e362.', '29860513', '10.1093/milmed/usx099'),
  src('Orr RM și colab. Soldier occupational load carriage: a narrative review of associated injuries. Int J Inj Contr Saf Promot. 2014;21(4):388-96.', '24028439', '10.1080/17457300.2013.833944'),
  src('Faghy MA și colab. Physiological impact of load carriage exercise: Current understanding and future research directions. Physiol Rep. 2022;10(21):e15502.', '36324291', '10.14814/phy2.15502'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta, împarți pe 3–5 mese, iar pudra acoperă doar diferența.' },
  { handle: 'cand-se-ia-proteina', title: 'Când se ia proteina: înainte sau după antrenament? Ce contează', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-whey-isolate-proteina-prime-whey-go-protein-timing-1775824267307.png?v=1792129206', summary: 'Totalul de proteine din zi contează mai mult decât minutul exact.' },
]);

const META = {
  handle: 'rucking-ce-este-cum-incepi',
  title: 'Rucking: ce este și cum începi în siguranță',
  seoTitle: 'Rucking: ce este, cu ce greutate începi și ce mănânci',
  seoDesc: 'Rucking: ce este mersul cu greutate în rucsac, cu câte kilograme începi, cum așezi greutatea, ce riscuri are și ce mănânci. Plan pe săptămâni la început.',
  summary: 'Rucking înseamnă mers alert cu o greutate în rucsac. Începi cu 5–10% din greutatea ta, cel mult 10 kg, de 2–3 ori pe săptămână, câte 30–45 de minute, cu greutatea sus și lipită de spate; mâncarea rămâne cea obișnuită, cu proteine în fiecare masă.',
  keyword: 'rucking',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:ghid:rucking'],
  imageAlt: 'Bărbat care merge alert pe o alee de parc toamna, cu un rucsac compact încărcat, strâns pe spate cu centura de șold',
  intrebariRadar: ['rucking meaning', 'rucking workout', 'Ce înseamnă rucking?', 'Cu ce greutate începi rucking?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'energie rapid', 'sursă de', ' lei', 'arde', 'tonifi'], ['slăb', 'arde', 'calorii']);
