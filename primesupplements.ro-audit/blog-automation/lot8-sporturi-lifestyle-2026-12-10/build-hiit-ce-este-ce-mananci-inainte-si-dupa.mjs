// Lotul 8 (10.12.2026), nr. 14: hiit-ce-este-ce-mananci-inainte-si-dupa.
// Căutări: hiit ce înseamnă · hiit training · hiit cardio. Unghi: ce este, cât de des, masa înainte/după; creatina (mențiunea pentru
//   eforturi scurte repetate), Prime Whey.
// Dubluri verificate (Admin API, 10.12): handle inexistent; niciun articol cu „HIIT” sau „intervale” în titlu.
//   Apropiate, doar legate: suplimente-pentru-cardio (lot 7: ce suplimente au sens la cardio), ce-mananci-inainte-si-dupa-antrenament
//   (lot 5: mesele în general), suplimente-pentru-crossfit (lot 7). Lotul 8 nr. 3 (WOD) și nr. 15 (functional training) se scriu în paralel:
//   aici nu descriu antrenamentul funcțional decât ca diferență, într-o frază.
// Fapte de produs (Admin API în citire, 10.12.2026; ACTIVE, cu stoc):
//   creatina-creapure (134): un singur ingredient; porție 5 g; 3–5 g/zi; 300 g = 60 porții, 500 g = 100; nu sub 18 ani, sarcină, alăptare.
//   prime-whey-1000g (465): 30 g cu 150–200 ml apă sau lapte, 1–4 porții/zi; 24,4 g proteine, 120,6 kcal (Blueberry Vanilla).
//   crema-de-orez-caramel-sarat (188): aliment; 45 g = 155,2 kcal, 33,4 g glucide (0,3 g zaharuri), 3,9 g proteine; cu apă sau lapte rece.
// Mențiuni (Reg. 432/2012, formularea de pe paginile produselor): creatina (3 g/zi, adulți, exerciții de mare intensitate);
//   proteinele (creșterea / menținerea masei musculare).
// Studii verificate azi cu esummary + efetch (rezumat citit): 30087252 (Feito 2018: HIIT = reprize scurte, repetate, de efort viguros, cu
//   pauze sau efort ușor între ele; HIFT e altceva), 26243014 (Milanović 2015: 28 de studii, 723 adulți de 18–45 ani; VO2max +5,5 ml/kg/min
//   HIIT vs +4,9 continuu, față de control), 19909536 (Graef 2009: 43 de bărbați, 4 săptămâni de HIIT; 10 g/zi creatină citrat 5 zile/săpt.;
//   pragul ventilator +16% vs +10%; fără câștig la VO2 peste HIIT singur), 38957216 (Stöggl 2024: șase tipuri de HIIT după durata intervalului,
//   intensitate și raportul efort:pauză). Din bibliotecă: 28642676 (Jäger 2017), 28615996 (Kreider 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };

const SHORT = shortBox([
  `HIIT este antrenamentul pe intervale de mare intensitate: reprize scurte de efort foarte intens, cu pauze sau efort ușor între ele (${pubmed('30087252', 'Feito și colab., 2018')}).`,
  `La adulții sănătoși, HIIT a crescut consumul maxim de oxigen cel puțin cât antrenamentul cardio continuu (${pubmed('26243014', 'Milanović și colab., 2015')}).`,
  'Înainte: o masă normală cu 2–3 ore înainte sau o gustare mică, ușor de digerat. După: o masă cu proteine și carbohidrați.',
  'Creatina are o mențiune autorizată în UE chiar pentru eforturi scurte, repetate și intense, la 3 g pe zi.',
]);

const BODY = `<p><strong>HIIT este antrenamentul pe intervale de mare intensitate: alternezi reprize scurte de efort foarte intens cu pauze sau cu efort ușor, de obicei 2–3 sesiuni pe săptămână. Înainte mănânci o masă normală cu 2–3 ore înainte sau o gustare mică; după, o masă cu proteine și carbohidrați. Creatina are mențiune autorizată pentru acest tip de efort.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">HIIT: ce este și ce înseamnă</a></li>
  <li><a href="#cum-arata">Cum arată o sesiune și cât de des o faci</a></li>
  <li><a href="#ce-arata-studiile">HIIT sau cardio continuu: ce arată studiile</a></li>
  <li><a href="#inainte">Ce mănânci înainte de HIIT</a></li>
  <li><a href="#dupa">Ce mănânci după HIIT</a></li>
  <li><a href="#creatina">Creatina la HIIT</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">HIIT: ce este și ce înseamnă</h2>
<p>HIIT înseamnă „high-intensity interval training”, adică antrenament pe intervale de mare intensitate. O lucrare care a propus definiții clare îl descrie ca reprize relativ scurte de efort viguros, repetate, separate de pauze sau de efort de intensitate mică (${pubmed('30087252', 'Feito și colab., 2018')}).</p>
<p>Aceeași lucrare îl deosebește de antrenamentul funcțional de mare intensitate, în care exercițiile cu mai multe articulații se schimbă mereu și pauzele pot lipsi. HIIT-ul se poate face pe bicicletă, pe bandă, cu alergare, cu sărituri sau cu exerciții cu greutatea corpului.</p>
<p>Nu există un singur HIIT. O recenzie din 2024 a grupat formele folosite în șase tipuri, după durata intervalului, intensitate și raportul dintre efort și pauză, de la sprinturi foarte scurte la intervale de câteva minute (${pubmed('38957216', 'Stöggl și colab., 2024')}).</p>

<h2 id="cum-arata">Cum arată o sesiune și cât de des o faci</h2>
<p>O sesiune de HIIT pentru un începător durează de obicei 20–30 de minute, cu încălzire și revenire incluse. Partea intensă propriu-zisă are doar câteva minute.</p>
${table(['Partea sesiunii', 'Exemplu pentru început', 'La ce ești atent'], [
  ['Încălzire', '5–10 minute de mers alert, bicicletă ușoară sau mobilitate', 'să transpiri ușor înainte de primul interval'],
  ['Intervale', '6–8 repetări: 20–30 de secunde intens, 60–90 de secunde ușor', 'ultimul interval să arate ca primul'],
  ['Revenire', '5 minute de efort ușor', 'pulsul și respirația să se liniștească'],
  ['Frecvență', '2–3 sesiuni pe săptămână', 'zile ușoare sau de forță între ele'],
])}
<p>Este un exemplu de pornire, nu o regulă: la sportivii cu care lucrăm recomandăm să crești întâi numărul de intervale, apoi intensitatea. Dacă ai o afecțiune cardiacă, tensiune mare sau n-ai mai făcut sport de mult, discuți cu medicul înainte de efort maxim.</p>

${productBox(CREA, 'Un singur ingredient: creatină monohidrată Creapure®. Porție de 5 g; doza zilnică recomandată pe etichetă: 3–5 g. Nu se recomandă sub 18 ani.', 'Vezi creatina Creapure®')}

<h2 id="ce-arata-studiile">HIIT sau cardio continuu: ce arată studiile</h2>
<p>HIIT-ul și cardio-ul continuu cresc amândouă capacitatea aerobă, iar HIIT-ul o face în mai puțin timp. O meta-analiză cu 28 de studii și 723 de adulți sănătoși, de 18–45 de ani, a găsit față de grupurile fără antrenament o creștere a consumului maxim de oxigen de aproximativ 5,5 ml/kg/min după HIIT și 4,9 ml/kg/min după antrenament continuu (${pubmed('26243014', 'Milanović și colab., 2015')}).</p>
<p>Limita: participanții au fost tineri și sănătoși, iar programele au durat câteva săptămâni. Diferența dintre cele două metode este mică; alegi după cât timp ai și ce îți place, ca să rămâi constant. Cardio-ul și ce suplimente au sens acolo, separat: <a href="/blogs/news/suplimente-pentru-cardio">suplimente pentru cardio</a>.</p>

<h2 id="inainte">Ce mănânci înainte de HIIT</h2>
<p>Înainte de HIIT mănânci o masă obișnuită cu 2–3 ore înainte sau o gustare mică, ușor de digerat, cu 30–60 de minute înainte. Pe stomacul prea plin, intervalele intense devin neplăcute; complet nemâncat, ultimele repetări ies mai greu.</p>
<ul>
  <li><strong>Masa cu 2–3 ore înainte:</strong> carbohidrați, o porție de proteine, puține grăsimi și fibre.</li>
  <li><strong>Gustarea cu 30–60 de minute înainte:</strong> o banană sau o porție mică de cremă de orez. O porție de 45 g de <a href="/products/crema-de-orez-caramel-sarat">cremă de orez caramel sărat</a> are 33,4 g de glucide și 0,5 g de grăsimi, conform etichetei, și se face cu apă sau lapte rece.</li>
  <li><strong>Dimineața devreme:</strong> dacă nu poți mânca, o sesiune scurtă pe stomacul gol e acceptabilă pentru mulți; vezi cum te simți și nu forța.</li>
</ul>
<p>Toate variantele de mese, pe ore, sunt în ghidul <a href="/blogs/news/ce-mananci-inainte-si-dupa-antrenament">ce mănânci înainte și după antrenament</a>.</p>

<h2 id="dupa">Ce mănânci după HIIT</h2>
<p>După HIIT mănânci o masă cu proteine și carbohidrați în următoarele ore; nu e nevoie să bei ceva în primele minute. Poziția ISSN despre proteine recomandă 1,4–2,0 g pe kg corp pe zi pentru cei care se antrenează, în porții de 20–40 g, la 3–4 ore, și notează că totalul zilei contează mai mult decât momentul (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
<p>Dacă nu ajungi la masă curând, o porție de <a href="/products/prime-whey-1000g">Prime Whey</a> are 24,4 g de proteine și 120,6 kcal (aroma Blueberry Vanilla), cu 150–200 ml de apă sau lapte. Din ${REG}: „Proteinele contribuie la creșterea masei musculare” și „Proteinele contribuie la menținerea masei musculare”. Celelalte proteine sunt în colecția <a href="/collections/pudra-proteica">Proteine</a>.</p>

<h2 id="creatina">Creatina la HIIT</h2>
<p>Creatina este suplimentul cu mențiune autorizată în UE care descrie exact efortul din HIIT: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, cu efect la 3 g pe zi, la adulți (${REG}).</p>
<p>Un studiu randomizat pe 43 de bărbați activi a comparat 4 săptămâni de HIIT cu creatină sau cu placebo. Ambele grupuri și-au crescut consumul maxim de oxigen; cel cu creatină și-a îmbunătățit în plus pragul ventilator, cu 16% față de 10%, fără câștig suplimentar la consumul maxim de oxigen (${pubmed('19909536', 'Graef și colab., 2009')}). Limita: au folosit creatină citrat, 10 g pe zi, doar la bărbați.</p>
<p>Pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a>: porție de 5 g, 3–5 g pe zi, cu suficiente lichide; se ia zilnic, și în zilele fără antrenament. Poziția ISSN notează că monohidratul a fost bine tolerat la persoane sănătoase (${pubmed('28615996', 'Kreider și colab., 2017')}). Nu se recomandă sub 18 ani, în sarcină și alăptare.</p>

${productBox(WHEY, 'Proteină din zer: 24,4 g de proteine și 120,6 kcal la porția de 30 g (aroma Blueberry Vanilla). Eticheta recomandă 1–4 porții pe zi, după necesarul proteic.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce înseamnă HIIT?</h3>
<p>HIIT înseamnă antrenament pe intervale de mare intensitate: reprize scurte de efort foarte intens, repetate, cu pauze sau efort ușor între ele. Se poate face cu alergare, bicicletă, sărituri sau exerciții cu greutatea corpului.</p>
<h3>Cât de des poți face HIIT pe săptămână?</h3>
<p>Pentru majoritatea oamenilor, 2–3 sesiuni pe săptămână, cu zile ușoare sau de forță între ele. Dacă ultimele intervale ies mult mai slab decât primele sau dormi prost, reduci.</p>
<h3>Ce mănânci înainte de HIIT?</h3>
<p>O masă normală cu 2–3 ore înainte sau o gustare mică, ușor de digerat, cu 30–60 de minute înainte, de exemplu o banană sau o porție mică de cremă de orez. Evită mesele grele și grase chiar înainte.</p>
<h3>Ce mănânci după HIIT?</h3>
<p>O masă cu proteine și carbohidrați în următoarele ore. Dacă masa întârzie, o porție de proteină din zer cu 20–40 g de proteine acoperă golul.</p>
<h3>HIIT sau cardio la intensitate constantă?</h3>
<p>Ambele cresc capacitatea aerobă; HIIT-ul o face în mai puțin timp, cardio-ul continuu se tolerează mai ușor zilnic. Mulți le combină: 1–2 sesiuni de HIIT și restul cardio ușor.</p>`;

const SOURCES = sources([
  src('Feito Y și colab. High-Intensity Functional Training (HIFT): Definition and Research Implications for Improved Fitness. Sports (Basel). 2018;6(3):76.', '30087252', '10.3390/sports6030076'),
  src('Milanović Z, Sporiš G, Weston M. Effectiveness of High-Intensity Interval Training (HIT) and Continuous Endurance Training for VO2max Improvements: A Systematic Review and Meta-Analysis of Controlled Trials. Sports Med. 2015;45(10):1469-81.', '26243014', '10.1007/s40279-015-0365-0'),
  src('Stöggl TL și colab. A training goal-oriented categorization model of high-intensity interval training. Front Physiol. 2024;15:1414307.', '38957216', '10.3389/fphys.2024.1414307'),
  src('Graef JL și colab. The effects of four weeks of creatine supplementation and high-intensity interval training on cardiorespiratory fitness: a randomized controlled trial. J Int Soc Sports Nutr. 2009;6:18.', '19909536', '10.1186/1550-2783-6-18'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ce-mananci-inainte-si-dupa-antrenament', title: 'Ce mănânci înainte și după antrenament: ghid practic', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-antrenament-umeri-gantere-1.jpg?v=1796648088', summary: 'Mesele pe ore, înainte și după sală, și ce contează mai mult decât minutul exact.' },
  { handle: 'suplimente-pentru-cardio', title: 'Suplimente pentru cardio: ce are sens și ce nu are rost', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-franghii-cluster-1.jpg?v=1796917966', summary: 'Sub o oră nu ai nevoie de suplimente; peste o oră contează lichidele și carbohidrații.' },
]);

const META = {
  handle: 'hiit-ce-este-ce-mananci-inainte-si-dupa',
  title: 'HIIT: ce este, cât de des îl faci și ce mănânci înainte și după',
  seoTitle: 'HIIT: ce este și ce mănânci înainte și după',
  seoDesc: 'HIIT este antrenamentul pe intervale de mare intensitate: cum arată o sesiune, cât de des o faci, ce mănânci înainte și după și când are rost creatina.',
  summary: 'HIIT este antrenamentul pe intervale de mare intensitate: reprize scurte de efort foarte intens, cu pauze sau efort ușor între ele, de obicei 2–3 sesiuni pe săptămână. Înainte mănânci o masă normală cu 2–3 ore înainte sau o gustare mică; după, o masă cu proteine și carbohidrați.',
  keyword: 'HIIT',
  tags: ['Creatină', 'hub:creatina', 'intent:altele:hiit-alimentatie'],
  imageAlt: 'Sportivă care face genuflexiuni cu gantera în sală, cu un tub de Instant Oats în prim-plan',
  intrebariRadar: ['Ce înseamnă HIIT?', 'Ce mănânci înainte de HIIT?', 'Cât de des poți face HIIT pe săptămână?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'energie', 'sursă de', 'arde', 'refacere'], ['garantat', 'slăb', 'energie', 'arde']);
