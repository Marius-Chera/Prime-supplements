// Lotul 7 (10.12.2026), extinderea a doua, nr. 67: articol NOU. Căutări Google: „suplimente pentru forță”, „creștere forță”, „creatina pentru forță”.
// Handle verificat azi în Admin API: nu există. Unghi: forța maximă (o repetare maximă) și ce au măsurat meta-analizele pe fiecare supliment,
//   cu mărimea efectului; ce are mențiune autorizată și ce nu.
// Anti-dublură (verificat azi): pe blog nu există articol publicat pe „suplimente pentru forță” (cele cu „forță” în titlu sunt nepublicate, în afară
//   de creatina-dupa-40-de-ani și cluster-insulin-bomb-zilele-cardio-forta). Apropiate: suplimente-pentru-masa-musculara (lot 6, programat; masă, surplus,
//   gainer), suplimente-pentru-energie-la-sala (lot 7; calorii, cafeină, vitamine B), cum-se-ia-creatina, ce-este-creatina (doze, mituri).
//   Aici: doar forța, cu cifrele din meta-analize; dozele se leagă, nu se repetă.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   creatina-creapure (300 g / 500 g; stoc 134): un singur ingredient, porție 5 g, 3–5 g pe zi; nu sub 18 ani, sarcină, alăptare.
//   creatina-monohidrat-micronized-300g-fara-aroma (stoc 183): 5000 mg per porție de 5 g, 60 de porții; eticheta: „efectul benefic se obține în
//     condițiile unui consum zilnic de cel puțin 3 g de creatină”.
//   prime-whey-2000g (stoc 624): 66 de porții de 30 g; Bourbon Vanilla 24,4 g proteine, 120,9 kcal; 1–4 porții pe zi; nu copiilor, sarcină, alăptare.
//   nitrox (Nitrox 3D, stoc 156): 200 mg cafeină, 6000 mg L-citrulină, 2000 mg tri-creatină citrat, 2000 mg beta-alanină per porție de 20 g;
//     nu sub 18 ani, sarcină, alăptare, sensibili la cafeină; nu cu cafea sau alte produse cu cafeină.
// Mențiuni (Reg. 432/2012, text RO citit azi de pe publications.europa.eu/resource/celex/32012R0432): „Creatina crește performanța fizică în eforturi
//   succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (3 g/zi, adulți cu exerciții de mare intensitate);
//   „Proteinele contribuie la creșterea masei musculare”. Cafeina, citrulina, beta-alanina, BCAA: nu apar în regulament.
// PMID-uri verificate azi (esummary + rezumat): 25946994 (Lanhers 2015), 27328852 (Lanhers 2017), 29527137 (Grgic 2018), 28698222 (Morton 2018),
//   30895562 (Trexler 2019), 26175657 (Trexler 2015); 34623696 (Murphy și Koehler 2022) citit, nefolosit în text. Din bibliotecă: 8828669 (Hultman 1996).
// 10.12.2026 (scor 100/100): scoase din text 33388079 (Guest 2021) și 26175657 (Trexler 2015, beta-alanină), ca să rămână 6 studii PubMed distincte.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const SHORT = shortBox([
  `Creatina monohidrată este suplimentul cu cele mai multe studii pe forță (${pubmed('25946994', 'Lanhers și colab., 2015')}) și singurul de aici cu o mențiune de performanță autorizată în UE, la 3 g pe zi.`,
  `Proteina ajută doar dacă nu ajungi la necesar din mâncare; într-o meta-analiză, peste aproximativ 1,6 g/kg pe zi nu s-a mai văzut un câștig în plus (${pubmed('28698222', 'Morton și colab., 2018')}).`,
  `Cafeina a avut în studii un efect mic asupra forței maxime (${pubmed('29527137', 'Grgic și colab., 2018')}), dar nu are nicio mențiune de sănătate autorizată.`,
  'Efectele sunt mici față de ce aduc programul de antrenament, mâncarea și somnul.',
]);

const BODY = `<p><strong>Cele mai bine documentate suplimente pentru forță sunt creatina monohidrată, 3–5 g pe zi, și proteina, atunci când nu ajungi la necesar din mâncare. Cafeina a avut la testele de o repetare maximă un efect mic, dar nu are mențiuni de sănătate autorizate în UE. Toate adaugă puțin peste un program bine făcut, cu greutăți care cresc treptat.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente pentru sală. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-suplimente">Ce suplimente pentru forță au dovezi</a></li>
  <li><a href="#creatina">Creatina pentru forță: ce au măsurat studiile</a></li>
  <li><a href="#proteina">Proteina: cât adaugă la forță</a></li>
  <li><a href="#cafeina">Cafeina înainte de seriile grele</a></li>
  <li><a href="#ce-nu">Ce are dovezi puține pentru forța maximă</a></li>
  <li><a href="#plan">Cum le folosești într-un program de forță</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-suplimente">Ce suplimente pentru forță au dovezi</h2>
<p>Dovezi din meta-analize pentru forță au trei lucruri: creatina monohidrată, proteina (când aportul din mâncare e mic) și cafeina. „Forță” înseamnă aici cât ridici la o repetare maximă sau la serii scurte și grele.</p>
${table(['Supliment', 'Ce au măsurat studiile', 'Mențiune autorizată în UE', 'Exemplu din gama noastră (per porție)'], [
  ['Creatină monohidrată', 'efect mic spre moderat la genuflexiune, presă și împins la piept, în 60 și 53 de studii', 'da, la un consum zilnic de 3 g', 'Creatină Creapure®: 5 g, un singur ingredient'],
  ['Proteină din zer', '49 de studii: în medie +2,49 kg la o repetare maximă față de grupul de control', '„Proteinele contribuie la creșterea masei musculare”', 'Prime Whey: 24,4 g proteine la 30 g (Bourbon Vanilla)'],
  ['Cafeină', '10 studii: efect mic, clar doar la partea superioară a corpului', 'niciuna', 'Nitrox 3D: 200 mg cafeină la 20 g'],
  ['Citrulină', '12 studii pe repetări și sprinturi, nu pe forța maximă: efect mic', 'niciuna', 'Nitrox 3D: 6000 mg L-citrulină la 20 g'],
])}
<p>Cifrele sunt medii pe grupuri, nu o promisiune pentru tine.</p>

${productBox(CREA, 'Creatină monohidrată Creapure®, un singur ingredient, fără arome sau îndulcitori. Porție de 5 g; doza zilnică de pe etichetă: 3–5 g. Tub de 300 g sau 500 g.', 'Vezi Creatina Creapure®')}

<h2 id="creatina">Creatina pentru forță: ce au măsurat studiile</h2>
<p>Creatina este suplimentul cu cele mai multe studii controlate pe forță și are în UE o mențiune pe măsură: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}). Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină; mențiunea se adresează adulților care fac exerciții de mare intensitate.</p>
<p>O meta-analiză a 60 de studii controlate cu placebo (646 de persoane cu creatină, 651 în grupurile de control) a găsit un efect mic spre moderat la forța picioarelor, în exerciții de sub 3 minute: mărimea efectului a fost 0,336 la genuflexiune și 0,297 la presa pentru picioare (${pubmed('25946994', 'Lanhers și colab., 2015')}). Aceeași echipă a analizat 53 de studii pentru partea superioară a corpului și a găsit 0,265 la împinsul la piept (${pubmed('27328852', 'Lanhers și colab., 2017')}). Limitele: studiile au durate, doze și programe diferite, iar o mărime a efectului nu se traduce direct în kilograme pe bară.</p>
<p>Creatina nu se simte în ziua în care o iei. Într-un studiu pe 31 de bărbați, 3 g pe zi au crescut creatina din mușchi cu aproximativ 20% în circa 28 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}). De aceea se ia zilnic, și în zilele fără antrenament.</p>
<p>La noi, <a href="/products/creatina-creapure">Creatina Creapure® monohidrată</a> și <a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">creatina monohidrată micronizată</a> au porția de 5 g; eticheta Creapure® nu o recomandă sub 18 ani, în sarcină sau alăptare. Dozele sunt explicate în ghidul <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>.</p>

<h2 id="proteina">Proteina: cât adaugă la forță</h2>
<p>Proteina adaugă puțin la forță și doar atunci când completează un aport prea mic din mâncare. Mențiunea autorizată se referă la mușchi, nu la forță: „Proteinele contribuie la creșterea masei musculare” (${REG}).</p>
<p>O meta-analiză a 49 de studii, cu 1.863 de participanți care au făcut antrenament cu greutăți cel puțin 6 săptămâni, a găsit că suplimentarea cu proteine a adăugat în medie 2,49 kg la o repetare maximă. Peste un aport total de aproximativ 1,6 g de proteine pe kilogram corp pe zi nu s-a mai văzut un câștig suplimentar de masă fără grăsime (${pubmed('28698222', 'Morton și colab., 2018')}).</p>
<p>Practic: îți calculezi ținta cu ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>, vezi cât aduni din mâncare și acoperi doar diferența. O porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine și 120,9 kcal la aroma Bourbon Vanilla; eticheta indică 1–4 porții pe zi, în funcție de necesar.</p>

<h2 id="cafeina">Cafeina înainte de seriile grele</h2>
<p>Cafeina a avut în studii un efect mic asupra forței maxime, dar în lista mențiunilor de sănătate autorizate în UE (${REG}) nu există nicio mențiune pentru ea, așa că o etichetă nu are voie să promită un efect.</p>
<p>O meta-analiză a 10 studii a găsit un efect mic la testele de o repetare maximă (diferență medie standardizată de 0,20). Pe grupe, efectul a fost semnificativ la partea superioară a corpului și nesemnificativ la picioare (${pubmed('29527137', 'Grgic și colab., 2018')}).</p>
<p><a href="/products/nitrox">Nitrox 3D</a> are 200 mg de cafeină pe porția de 20 g; prima dată iei jumătate de porție. Eticheta nu îl recomandă sub 18 ani, femeilor însărcinate sau care alăptează și persoanelor sensibile la cafeină. Cu tensiune mare, o problemă de inimă sau un tratament, întrebi întâi medicul.</p>

<h2 id="ce-nu">Ce are dovezi puține pentru forța maximă</h2>
<p>Citrulina și BCAA au dovezi puține sau deloc pentru forța maximă; niciuna nu are mențiuni de sănătate autorizate în UE.</p>
<ul>
  <li><strong>Citrulina.</strong> O meta-analiză a 12 studii (198 de participanți) a găsit un efect mic, de 0,20, la teste cu multe repetări sau sprinturi scurte. Testele de o singură repetare nu au fost incluse (${pubmed('30895562', 'Trexler și colab., 2019')}).</li>
  <li><strong>BCAA.</strong> Sunt trei dintre aminoacizii pe care îi primești deja din orice proteină completă; vezi <a href="/blogs/news/bcaa-ce-sunt-si-beneficii">BCAA: ce este și ce fac</a>.</li>
</ul>
<p>Un amănunt de etichetă: creatina dintr-un pre-workout nu este mereu monohidrat. Nitrox 3D are 2000 mg de tri-creatină citrat pe porție, sub cele 3 g din mențiune, deci nu ține loc de doza zilnică de creatină.</p>

<h2 id="plan">Cum le folosești într-un program de forță</h2>
<p>Într-un program de forță, suplimentele vin după trei lucruri: greutăți care cresc treptat, destulă mâncare și somn.</p>
<ol>
  <li><strong>Zilnic:</strong> 3–5 g de creatină monohidrată, la orice oră, cu destule lichide peste zi.</li>
  <li><strong>La nevoie:</strong> o porție de proteină, în zilele în care mâncarea nu ajunge la ținta ta.</li>
  <li><strong>Opțional, înainte de antrenament:</strong> cafeină, dacă o tolerezi, o singură porție și nu seara.</li>
  <li><strong>Notezi:</strong> greutatea și repetările la aceleași 3–4 exerciții de bază, săptămână de săptămână.</li>
</ol>
${productBox(WHEY, 'Concentrat proteic din zer: 24,4 g de proteine și 120,9 kcal la porția de 30 g (Bourbon Vanilla). Tub de 2 kg, 66 de porții, 7 arome; 1–4 porții pe zi, în funcție de necesar.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente pentru forță au dovezi?</h3>
<p>Creatina monohidrată, 3–5 g pe zi, și proteina, dacă nu ajungi la necesar din mâncare. Cafeina a avut un efect mic în studii (${pubmed('29527137', 'Grgic și colab., 2018')}), dar nu are mențiuni de sănătate autorizate în UE.</p>
<h3>Ce suplimente iei pentru creștere în forță?</h3>
<p>Creatină monohidrată, zilnic, și proteină, dacă mâncarea nu ajunge. Creșterea în forță vine din program; suplimentele adaugă un plus mic.</p>
<h3>Este bună creatina pentru forță?</h3>
<p>Da, este suplimentul cu cele mai multe studii pe forță. Două meta-analize, cu 60 și 53 de studii, au găsit un efect mic spre moderat la genuflexiune, presă și împins la piept (${pubmed('25946994', 'Lanhers și colab., 2015')}). Mențiunea autorizată în UE se aplică la un consum zilnic de 3 g.</p>
<h3>În cât timp crește forța cu creatină?</h3>
<p>Nu din prima zi. La 3 g pe zi, rezervele din mușchi se umplu în aproximativ patru săptămâni.</p>
<p>Toate formele de creatină pe care le avem sunt în colecția <a href="/collections/creatina">Creatină</a>.</p>`;

const SOURCES = sources([
  src('Lanhers C și colab. Creatine Supplementation and Lower Limb Strength Performance: A Systematic Review and Meta-Analyses. Sports Med. 2015;45(9):1285-1294.', '25946994', '10.1007/s40279-015-0337-4'),
  src('Lanhers C și colab. Creatine Supplementation and Upper Limb Strength Performance: A Systematic Review and Meta-Analysis. Sports Med. 2017;47(1):163-173.', '27328852', '10.1007/s40279-016-0571-4'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  src('Grgic J și colab. Effects of caffeine intake on muscle strength and power: a systematic review and meta-analysis. J Int Soc Sports Nutr. 2018;15:11.', '29527137', '10.1186/s12970-018-0216-0'),
  src('Trexler ET și colab. Acute Effects of Citrulline Supplementation on High-Intensity Strength and Power Performance: A Systematic Review and Meta-Analysis. Sports Med. 2019;49(5):707-718.', '30895562', '10.1007/s40279-019-01091-z'),
  src('Hultman E și colab. Muscle creatine loading in men. J Appl Physiol. 1996;81(1):232-237.', '8828669', '10.1152/jappl.1996.81.1.232'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cum-se-ia-creatina', title: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', summary: 'De obicei 3–5 g pe zi, în fiecare zi; faza de încărcare este opțională.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta, împarți pe 3–5 mese, iar pudra proteică acoperă doar diferența.' },
]);

const META = {
  handle: 'suplimente-pentru-forta',
  title: 'Suplimente pentru forță: ce are dovezi și ce nu',
  seoTitle: 'Suplimente pentru forță: creatină, proteină, cafeină',
  seoDesc: 'Suplimente pentru forță: ce au măsurat studiile la creatină, proteină și cafeină, ce mențiuni sunt autorizate în UE și cum le folosești într-un program.',
  summary: 'Suplimentele pentru forță cu cele mai multe dovezi sunt creatina monohidrată, 3–5 g pe zi, și proteina, când nu ajungi la necesar din mâncare. Cafeina a avut în studii un efect mic asupra forței maxime, dar nu are mențiuni de sănătate autorizate în UE. Toate adaugă puțin peste un program de antrenament bine făcut.',
  keyword: 'suplimente pentru forță',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:cum-alegi:suplimente-forta'],
  imageAlt: '',
  intrebariRadar: [
    'suplimente pentru forță',
    'creștere forță',
    'creatina pentru forță',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'forță garantat', 'testosteron', 'steroi'], ['cel mai bun', 'garantat']);
