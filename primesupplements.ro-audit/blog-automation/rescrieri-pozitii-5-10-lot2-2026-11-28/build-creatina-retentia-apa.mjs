// Rescrierea articolului creatina-si-retentia-de-apa (28.11.2026), pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 1.292 afișări, poziția 6,4, 9 clicuri. Căutări: „creatina retine apa in corp” (23, poz. 7,1),
// „creatina cu electroliti” (19, 37,2), „creatina deshidrata” (2, 4,5).
// Concluzie: articolul vechi era despre „protocol de hidratare” și nu răspundea direct la „reține apă?” → răspuns în primul paragraf,
// H2 separate pentru kilograme, deshidratare și electroliți. Fără promisiuni de „eliminare a apei”, fără mențiuni pentru electroliți.
// Fapte de produs: https://primesupplements.ro/products/creatina-monohidrat-micronized-300g-fara-aroma.js (28.11). Studii verificate cu esummary + efetch pe 28.11.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'creatina-monohidrat-micronized-300g-fara-aroma', title: 'Creatină monohidrată micronizată fără aromă, 300 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINE300g1.jpg?v=1794828954' };

const META = {
  handle: 'creatina-si-retentia-de-apa',
  id: 'gid://shopify/Article/1023652725111',
  title: 'Creatina reține apă în corp? Cât, unde și dacă te deshidratează',
  seoTitle: 'Creatina reține apă? Cât, unde și dacă deshidratează',
  seoDesc: 'Creatina reține apă în corp, dar mai ales în mușchi. Cât crește cântarul (1–2 kg), dacă te deshidratează și dacă are rost cu electroliți, după studii.',
  summary: 'Creatina reține apă în corp, dar în principal în interiorul celulelor musculare, nu sub piele. Cântarul poate urca cu aproximativ 1–2 kg, mai ales în faza de încărcare. Studiile controlate nu au găsit că creatina deshidratează sau strică echilibrul lichidelor, iar electroliții nu sunt necesari pentru ea.',
  keyword: 'creatina retine apa',
  imageAlt: 'Tub de creatină monohidrată micronizată Prime Supplements, cu măsura de dozare și un shaker cu apă',
};

const SHORT = [
  'Creatina reține apă în corp, dar mai ales în interiorul celulelor musculare, nu sub piele.',
  'Pe cântar poți vedea în plus aproximativ 1–2 kg, mai ales în faza de încărcare; grăsimea nu crește din cauza ei.',
  'La dozele recomandate, datele controlate nu arată că creatina te deshidratează sau îți strică echilibrul lichidelor.',
  'Electroliții nu sunt necesari pentru creatină: eticheta spune 5 g în 300–500 ml de apă.',
];

const BODY = `<p><strong>Creatina reține apă în corp, dar în principal în interiorul celulelor musculare, acolo unde se depozitează și ea.</strong> De aceea cântarul poate urca cu aproximativ 1–2 kg în primele săptămâni, mai ales dacă faci faza de încărcare. Nu este grăsime și nici apa „de sub piele” care te face să arăți umflat. Datele controlate nu arată că te deshidratează, iar pentru ea nu ai nevoie de electroliți: îți ajung apa și mesele obișnuite.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#unde-retine-apa">Creatina reține apă în corp: unde merge apa</a></li>
  <li><a href="#cate-kilograme">Câte kilograme pui pe cântar și când</a></li>
  <li><a href="#deshidrateaza">Creatina deshidratează sau dă crampe?</a></li>
  <li><a href="#electroliti">Creatina cu electroliți: are rost?</a></li>
  <li><a href="#cata-apa">Câtă apă bei când iei creatină</a></li>
  <li><a href="#ce-spune-ue">Ce spune UE despre creatină</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="unde-retine-apa">Creatina reține apă în corp: unde merge apa</h2>
<p>Creatina se depozitează în mușchi, iar împreună cu ea intră în celulă și apă. Întrebarea corectă nu este dacă reține apă, ci unde.</p>
<p>Într-un studiu pe 32 de tineri antrenați la forță, 16 bărbați și 16 femei, creatina (25 g pe zi timp de 7 zile, apoi 5 g pe zi încă 21 de zile) a crescut concentrația de creatină din mușchi, greutatea și apa totală din corp. Raportul dintre apa din celule și apa din afara lor nu s-a schimbat, adică nu a apărut o acumulare de lichid în afara celulelor (${pubmed('12937471', 'Powers și colab., 2003')}).</p>
<p>Un studiu mai nou, pe 27 de bărbați antrenați, timp de 8 săptămâni de antrenament cu greutăți, a găsit că apa din celule și masa musculară au crescut mai mult la grupul cu creatină decât la placebo. Apa din afara celulelor a crescut la fel în ambele grupuri, iar raportul dintre apa din celule și masa musculară a rămas același (${pubmed('32916658', 'Ribeiro și colab., 2020')}). Pe scurt: apa în plus a mers odată cu mușchiul.</p>
${table(['', 'Apa adusă de creatină', 'Retenția de apă „clasică”'], [
  ['Unde stă', 'în interiorul celulelor musculare', 'în afara celulelor, în țesuturi (de exemplu glezne, față)'],
  ['Cum arată', 'mușchi mai plini, fără umflături', 'umflături, inele strânse pe deget, urma șosetei'],
  ['De unde vine', 'creatina depozitată în mușchi', 'sare multă în mâncare, căldură, hormoni sau o problemă medicală'],
  ['Ce faci', 'nimic special: bei apă normal', 'dacă apare brusc sau nu trece, mergi la medic'],
])}

<h2 id="cate-kilograme">Câte kilograme pui pe cântar și când</h2>
<p>Creșterea pe cântar este de obicei de aproximativ 1–2 kg, iar ritmul depinde de cât de repede umpli mușchii cu creatină. Cifrele măsurate arată așa:</p>
<ul>
  <li>Într-un studiu pe 13 fotbaliști sub 20 de ani, 0,3 g de creatină pe kg pe zi timp de 7 zile a crescut apa totală din corp cu 2,3 litri și greutatea cu 1,0 kg față de placebo (${pubmed('26509366', 'Deminice și colab., 2016')}).</li>
  <li>Într-un studiu pe 17 bărbați activi, 4 săptămâni de creatină (30 g pe zi două săptămâni, apoi 15 g pe zi) au dus greutatea medie de la 90,4 la 92,1 kg, cu apa corporală crescută și fără schimbări în procentul de grăsime; autorii spun că o parte din kilograme este apă (${pubmed('14636103', 'Kutz și Gunter, 2003')}).</li>
</ul>
<p>Pentru un sportiv de 70 kg, 0,3 g pe kg înseamnă 21 g pe zi (calcul aproximativ), deci o doză de încărcare, nu una de menținere. Cu doze mari, apa vine în câteva zile; fără încărcare, creatina din mușchi se acumulează mai lent, deci și kilogramele apar treptat. Diferențele sunt explicate în articolul despre <a href="/blogs/news/faza-de-incarcare-creatina-formula-eticheta">faza de încărcare cu creatină și formula de pe etichetă</a>.</p>
<p>Dacă ai o competiție pe categorii de greutate, ține cont de cele 1–2 kg înainte să începi. Cântărește-te dimineața și compară mediile pe o săptămână.</p>

<h2 id="deshidrateaza">Creatina deshidratează sau dă crampe?</h2>
<p>Nu, la dozele recomandate datele controlate nu arată așa ceva. O recenzie sistematică cu meta-analize a selectat 10 studii controlate despre creatină, căldură și hidratare. Concluzia autorilor: nicio dovadă că creatina împiedică organismul să elimine căldura sau că afectează echilibrul lichidelor la sportivi; la efort în căldură, la dozele recomandate, nu au apărut efecte adverse (${pubmed('19295968', 'Lopez și colab., 2009')}).</p>
<p>Despre crampe, o recenzie din 2008 spune că ideea „creatina dă crampe și deshidratează” vine mai ales din presă și din relatări personale, iar mai multe studii publicate au infirmat-o (${pubmed('18184753', 'Dalbo și colab., 2008')}).</p>
<p>Dacă totuși ai crampe, uită-te întâi la cât ai băut, cât ai transpirat și cât ai mâncat. Crampele care se repetă sunt un motiv să vorbești cu medicul.</p>

<h2 id="electroliti">Creatina cu electroliți: are rost?</h2>
<p>Pentru creatină, electroliții nu sunt necesari. Eticheta produsului nostru spune un singur lucru: porția de 5 g se amestecă în 300–500 ml de apă.</p>
<p>Poți să o amesteci într-o băutură cu electroliți dacă așa îți e mai comod; creatina rămâne aceeași. În cazul ăsta urmezi eticheta fiecărui produs separat și nu dublezi doza de minerale din alte suplimente. Mențiunile de sănătate pentru minerale se aplică doar produselor care îndeplinesc condiția de doză, așa că nu le atribuim unei băuturi oarecare.</p>
<p>Electroliții contează când transpiri mult, cu sau fără creatină. Sportivilor cu care lucrăm le recomandăm, la antrenamentele obișnuite de sală, apă și mese normale; electroliții îi luăm în calcul la sesiuni lungi sau la căldură. Dacă ai tensiune mare sau o boală de rinichi, întreabă medicul înainte de orice supliment cu sare sau potasiu.</p>

<h2 id="cata-apa">Câtă apă bei când iei creatină</h2>
<p>Pentru porție, eticheta indică 300–500 ml de apă la 5 g de pulbere. În rest, bei apă constant, pe tot parcursul zilei, și mai mult în zilele cu antrenament sau când e cald.</p>
<ul>
  <li>Ține o sticlă la vedere și bea din ea între mese, nu doar la sală.</li>
  <li>Urmărește culoarea urinei: deschisă la culoare e un semn practic bun.</li>
  <li>Nu lua pulberea „pe uscat”, direct în gură.</li>
</ul>
<p>Dacă îți e greu să bei suficient, citește <a href="/blogs/news/bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza">cum bei mai multă apă: 7 trucuri care chiar funcționează</a>. Doza zilnică, pe kg și cum se amestecă pulberea sunt explicate în articolul <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>.</p>

${productBox(P, 'Creatină monohidrată 100%, micronizată, fără aromă, îndulcitori sau coloranți. Tubul de 300 g are 60 de porții de 5 g și măsură inclusă.', 'Vezi produsul')}

<h2 id="ce-spune-ue">Ce spune UE despre creatină</h2>
<p>Pentru creatină, UE a autorizat o singură mențiune de sănătate: creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate. Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină, iar mențiunea se referă la adulții care fac exerciții fizice de mare intensitate (${REG}).</p>
<p>Nu există o mențiune autorizată despre creatină și hidratare, apă sau volum muscular. De aceea nu îți promitem nici „mușchi plini”, nici un termen în care pleacă apa.</p>
<p>Creatina monohidrată micronizată Prime Supplements are un singur ingredient, creatină monohidrată 100%. O porție de 5 g (½ măsură) aduce 5.000 mg de creatină monohidrată, peste pragul de 3 g de creatină din mențiune. La o porție pe zi, tubul ajunge 60 de zile. Eticheta descrie și o fază de încărcare, calculată după greutatea corporală, și o perioadă de menținere; urmezi eticheta și nu depășești doza zilnică recomandată. Produsul nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.</p>
<p>Dacă iei medicamente sau ai o afecțiune a rinichilor, întreabă medicul înainte să începi creatina. Când iei creatina în raport cu antrenamentul este o temă separată: <a href="/blogs/news/cand-se-ia-creatina-inainte-sau-dupa-antrenament">când se ia creatina, înainte sau după antrenament</a>.</p>

${productBox(P, 'Fără aromă, o amesteci în 300–500 ml de apă sau în shake-ul proteic. 5 g pe porție, 60 de porții pe tub.', 'Comandă creatina')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Creatina reține apă sub piele?</h3>
<p>În principal nu: apa în plus intră în celulele musculare, odată cu creatina. În măsurătorile de laborator, raportul dintre apa din celule și cea din afara lor nu s-a schimbat (${pubmed('12937471', 'Powers și colab., 2003')}).</p>
<h3>Câte kilograme pui cu creatina?</h3>
<p>De obicei aproximativ 1–2 kg, mai repede în faza de încărcare și mai lent cu doza de menținere. Nu este grăsime; procentul de grăsime nu s-a schimbat în măsurătorile citate.</p>
<h3>Creatina deshidratează?</h3>
<p>La dozele recomandate, recenzia sistematică citată nu a găsit dovezi că creatina afectează echilibrul lichidelor sau toleranța la căldură (${pubmed('19295968', 'Lopez și colab., 2009')}). </p>
<h3>Trebuie să iei creatina cu electroliți?</h3>
<p>Nu. Eticheta spune 5 g în 300–500 ml de apă. Electroliții îi iei în calcul pentru transpirația abundentă, nu pentru creatină.</p>
<h3>Câtă apă bei la o porție de creatină?</h3>
<p>300–500 ml la 5 g de pulbere, cum arată eticheta, apoi apă constant pe tot parcursul zilei.</p>
<h3>Creatina te face să arăți umflat?</h3>
<p>Apa adusă de creatină stă în mușchi, nu în față sau în glezne. Dacă ai umflături reale care nu trec, întreabă medicul.</p>

<p>Mai multe produse găsești în colecția <a href="/collections/creatina">Creatină</a>.</p>`;

const SOURCES = [
  { cite: 'Powers ME, Arnold BL, Weltman AL și colab. Creatine Supplementation Increases Total Body Water Without Altering Fluid Distribution. J Athl Train. 2003;38(1):44-50.', pmid: '12937471' },
  { cite: 'Ribeiro AS, Avelar A, Kassiano W și colab. Creatine Supplementation Does Not Influence the Ratio Between Intracellular Water and Skeletal Muscle Mass in Resistance-Trained Men. Int J Sport Nutr Exerc Metab. 2020;30(6):405-411.', pmid: '32916658', doi: '10.1123/ijsnem.2020-0080' },
  { cite: 'Deminice R, Rosa FT, Pfrimer K și colab. Creatine Supplementation Increases Total Body Water in Soccer Players: a Deuterium Oxide Dilution Study. Int J Sports Med. 2016;37(2):149-53.', pmid: '26509366', doi: '10.1055/s-0035-1559690' },
  { cite: 'Kutz MR, Gunter MJ. Creatine monohydrate supplementation on body weight and percent body fat. J Strength Cond Res. 2003;17(4):817-21.', pmid: '14636103' },
  { cite: 'Lopez RM, Casa DJ, McDermott BP și colab. Does creatine supplementation hinder exercise heat tolerance or hydration status? A systematic review with meta-analyses. J Athl Train. 2009;44(2):215-23.', pmid: '19295968', doi: '10.4085/1062-6050-44.2.215' },
  { cite: 'Dalbo VJ, Roberts MD, Stout JR, Kerksick CM. Putting to rest the myth of creatine supplementation leading to muscle cramps and dehydration. Br J Sports Med. 2008;42(7):567-73.', pmid: '18184753', doi: '10.1136/bjsm.2007.042473' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cum-se-ia-creatina', title: 'Cum se ia creatina: doza de pe etichetă', img: A + 'blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', summary: 'Câte grame pe zi, pe kg și cum amesteci pulberea, după etichetă.' },
  { handle: 'faza-de-incarcare-creatina-formula-eticheta', title: 'Faza de încărcare cu creatină: formula de pe etichetă', img: A + 'blog-faza-de-incarcare-creatina-formula-eticheta.jpg?v=1792383106', summary: 'Cât durează încărcarea, cum se calculează și când o poți sări.' },
  { handle: 'bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza', title: 'Cum bei mai multă apă: 7 trucuri care chiar funcționează', img: A + 'blog-bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza.jpg?v=1792210104', summary: 'Sticla la vedere, ore fixe și puțin gust: obiceiuri simple ca să bei apă suficientă.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['energ', 'recuper', 'refacer', 'perform', 'imunit', 'furnizor', 'previn', 'elimin', 'dezumfl', 'healthline', 'webmd']);
