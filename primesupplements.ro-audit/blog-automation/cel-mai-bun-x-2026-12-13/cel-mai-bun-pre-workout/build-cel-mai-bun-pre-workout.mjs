// 13.12.2026 (GEO 100): în HTML s-a adăugat direct, după paragraful standard din „Surse”, paragraful „Limitele dovezilor”. Dacă rulezi din nou build-ul, adaugă-l la loc (textul e în cel-mai-bun-pre-workout.html) și pune înapoi id-ul în meta.json.
// 13.12.2026 – articol NOU „Cel mai bun pre-workout” (#9 din cel-mai-bun-x-2026-12-13/BRIEF.md).
// Model: blog-automation/cea-mai-buna-creatina-2026-12-13/. Unghi: comparație finală (stimulente pe porție) + cost pe porție + pentru cine.
// NU repetă: pre-workout-ce-contine-cum-alegi (ingredientele, cum citești eticheta), combat-pro-combat-pro-2-0-diferente-alegi,
//   ce-este-un-pre-workout-fara-cofeina, pre-workout-lichid-fiole-cand-are-sens, pre-workout-cu-creatina – doar le leagă.
// Fapte de produs: /products/<handle>.js + Admin API (ACTIVE, toate în stoc), citite pe 13.12.2026:
//   Nitrox 3D 190 lei / 25 porții de 20 g: cafeină 200 mg, L-citrulină 6000, beta-alanină 2000, tri-creatină citrat 2000 mg.
//   Combat Pro 140 lei / 22 porții de 22 g: cafeină 300 mg, sinefrină 30 mg, L-citrulină 7000, beta-alanină 4000.
//   Combat Pro 2.0 205 lei / 30 porții de 22 g: fără cafeină în listă, sinefrină 45 mg, L-citrulină 5600, beta-alanină 3900.
//   Nitrox No-Stim 205 lei / 30 porții de 22 g: fără cafeină și sinefrină, L-citrulină 3753, creatină monohidrat 2200 mg,
//     beta-alanină 1000, BCAA 4000, citicolină 200 mg (nu pentru copii).
//   Energy Pump Shot: cutie 20 fiole 170 lei (fiola 9,50 lei): cafeină 100 mg, DL-malat de L-citrulină 4000, beta-alanină 3000; max 2/zi.
// MENȚIUNI: brief-ul cerea „mențiunile autorizate pentru cafeină la dozele din regulament”, dar Reg. 432/2012 NU are nicio
//   mențiune autorizată pentru cafeină (aceeași concluzie în lot5/lot6/lot7 din repo). Scriem deci clar că nu există.
//   Creatina are mențiune doar de la 3 g/zi; Nitrox No-Stim (2200 mg monohidrat) și Nitrox 3D (2000 mg tri-creatină citrat)
//   sunt sub prag, deci mențiunea NU e atribuită pre-workout-urilor.
// PMID verificate azi (get_article_metadata, rezumat citit): 33388079 (Guest 2021, poziția ISSN cafeină), 28438661 (Wikoff 2017,
//   400 mg/zi la adulți sănătoși), 26175657 (Trexler 2015, poziția ISSN beta-alanină), 30895562 (Trexler 2019, meta-analiză
//   citrulină, 12 studii, 198 de participanți, efect mic).
// Poza principală: sedinta-foto-sala-nitrox-no-stim-5.jpg (Nitrox No-Stim pe genunchiul Paulei Adelina Chera, Evo Gym; NU packshot).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const P = { nitrox: 190, combat: 140, combat2: 205, nostim: 205, pump20: 170, pump1: 9.5 };
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const NX = { handle: 'nitrox', title: 'Pre-workout Nitrox 3D, 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_NITROX3D_Cherry_500g_front.jpg?v=1794828862' };
const NS = { handle: 'nitrox-no-stim', title: 'Pre-workout fără stimulente Nitrox No-Stim, 660 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH325.jpg?v=1794829000' };

const SHORT = shortBox([
  'Cel mai bun pre-workout este cel cu doza de cafeină potrivită pentru tine, cu fiecare ingredient scris în miligrame și cu atenționări clare.',
  `În studii, cafeina a fost folosită de obicei la 3–6 mg pe kilogram, cu răspuns diferit de la om la om (${pubmed('33388079', 'Guest și colab., 2021')}); sunt doze de studiu, nu recomandări.`,
  'Pre-workout-urile noastre au între 0 și 300 mg de cafeină pe porție; Nitrox No-Stim nu are nici cafeină, nici sinefrină.',
  `La prețurile din ${DATA}, porția costă între ${lei(P.combat / 22)} și ${lei(P.pump20 / 20)}. Cafeina nu are nicio mențiune de sănătate autorizată în UE.`,
]);

const BODY = `<p><strong>Cel mai bun pre-workout este cel a cărui doză de cafeină o tolerezi, cu fiecare ingredient scris în miligrame pe etichetă și potrivit cu ora la care te antrenezi. Nu există un pre-workout bun pentru toată lumea: alegi întâi stimulentul, apoi restul formulei și prețul pe porție.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile pre-workout-uri. Avem un interes în subiect, așa că în tabele sunt doar produsele noastre, cu prețul pe porție calculat la vedere, iar afirmațiile despre ingrediente au sursa lângă ele.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cel mai bun pre-workout”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă porția: cele 5 pre-workout-uri comparate</a></li>
  <li><a href="#pentru-cine">Care se potrivește, după cum te antrenezi</a></li>
  <li><a href="#mentiune">Ce spune UE: cafeina și creatina</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cel mai bun pre-workout”</h2>
<p>Un pre-workout este o pudră sau o fiolă pe care o iei înainte de antrenament, de obicei cu cafeină, L-citrulină și beta-alanină. Cel mai bun este cel care trece trei verificări: cât stimulent are porția, cât din fiecare ingredient și cât costă porția.</p>
<p>Prima verificare este cafeina. Poziția Societății Internaționale de Nutriție Sportivă (ISSN) notează că studiile au folosit de obicei 3–6 mg de cafeină pe kilogram corp, că dozele foarte mari, de 9 mg/kg, aduc multe efecte nedorite și că răspunsul diferă de la om la om, inclusiv la somn și anxietate (${pubmed('33388079', 'Guest și colab., 2021')}). Pentru un om de 75 kg, 200 mg înseamnă aproximativ 2,7 mg/kg, iar 300 mg aproximativ 4 mg/kg.</p>
<p>A doua este totalul zilnic. O recenzie sistematică a concluzionat că până la 400 mg de cafeină pe zi, din toate sursele, nu au fost asociate cu efecte adverse evidente la adulții sănătoși; pentru femeile însărcinate reperul este mai mic (${pubmed('28438661', 'Wikoff și colab., 2017')}). Aduni deci și cafeaua din aceeași zi. Ingredientele, unul câte unul, sunt explicate în <a href="/blogs/news/pre-workout-ce-contine-cum-alegi">pre-workout: ce conține și cum alegi unul bun</a>.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>Cafeina pe porție, raportată la tine.</strong> Pornești de la jumătate de porție dacă nu ai mai luat pre-workout. Nitrox 3D recomandă pe etichetă 10 g la prima folosire.</li>
  <li><strong>Alte stimulente.</strong> Verifici dacă formula are și sinefrină. Combat Pro are 30 mg, iar Combat Pro 2.0 are 45 mg, deși nu are cafeină; ca atare, Combat Pro 2.0 nu este un produs fără stimulente.</li>
  <li><strong>L-citrulina și forma ei.</strong> O meta-analiză a 12 studii, cu 198 de participanți și doze de minimum 3 g, a găsit un efect mic asupra forței și puterii, iar intervalele de încredere ale fiecărui studiu treceau prin zero (${pubmed('30895562', 'Trexler și colab., 2019')}). Pe etichetă vezi dacă e L-citrulină sau citrulină malat.</li>
  <li><strong>Beta-alanina și furnicăturile.</strong> Poziția ISSN descrie 4–6 g pe zi, cel puțin 2–4 săptămâni, și furnicăturile ca singur efect nedorit raportat (${pubmed('26175657', 'Trexler și colab., 2015')}). Furnicăturile după o porție cu 3000–4000 mg sunt normale.</li>
  <li><strong>Prețul pe porție.</strong> Împarți prețul tubului la numărul de porții de pe etichetă; tuburile noastre au între 22 și 30 de porții.</li>
</ol>

${productBox(NX, '200 mg cafeină, 6000 mg L-citrulină, 2000 mg beta-alanină și 2000 mg tri-creatină citrat pe porția de 20 g. 25 de porții, patru arome.', 'Vezi Nitrox 3D')}

<h2 id="cost">Cât costă porția: cele 5 pre-workout-uri comparate</h2>
<p>Tabelul pune alături stimulentele, citrulina, beta-alanina și costul pe porție, calculat la prețurile din ${DATA}. Prețul actual este cel de pe pagina fiecărui produs.</p>
${table(['Produs', 'Cafeină', 'Sinefrină', 'Citrulină', 'Beta-alanină', 'Porții', 'Preț', 'Cost pe porție'], [
  ['<a href="/products/combat-pro">Combat Pro, 500 g</a>', '300 mg', '30 mg', '7000 mg L-citrulină', '4000 mg', '22', `${P.combat} lei`, lei(P.combat / 22)],
  ['<a href="/products/nitrox">Nitrox 3D, 500 g</a>', '200 mg', '–', '6000 mg L-citrulină', '2000 mg', '25', `${P.nitrox} lei`, lei(P.nitrox / 25)],
  ['<a href="/products/combat-pro-2-0-660g-30-serv">Combat Pro 2.0, 660 g</a>', 'nu apare în listă', '45 mg', '5600 mg L-citrulină', '3900 mg', '30', `${P.combat2} lei`, lei(P.combat2 / 30)],
  ['<a href="/products/nitrox-no-stim">Nitrox No-Stim, 660 g</a>', 'nu apare în listă', 'nu apare în listă', '3753 mg L-citrulină', '1000 mg', '30', `${P.nostim} lei`, lei(P.nostim / 30)],
  ['<a href="/products/energy-pump">Energy Pump Shot, cutie cu 20 de fiole</a>', '100 mg', '–', '4000 mg DL-malat de L-citrulină', '3000 mg', '20', `${P.pump20} lei`, lei(P.pump20 / 20)],
])}
<p>Cum citești tabelul: Combat Pro are cel mai mic cost pe porție și cele mai mari doze, dar și cea mai multă cafeină. Fiolele costă mai mult pe porție, însă nu ai nevoie de shaker; o fiolă la bucată costă ${lei(P.pump1)}. Nitrox No-Stim are în plus 4000 mg BCAA, 2200 mg creatină monohidrată și 200 mg citicolină pe porție. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

<h2 id="pentru-cine">Care se potrivește, după cum te antrenezi</h2>
<p>Ora antrenamentului și toleranța la stimulente decid primele. Dacă te antrenezi seara sau eviți cafeina, alegi o formulă fără stimulente; dacă tolerezi bine cafeina, compari dozele.</p>
${table(['Dacă…', 'Alegi', 'De ce'], [
  ['te antrenezi seara sau eviți stimulentele', '<a href="/products/nitrox-no-stim">Nitrox No-Stim</a>', 'fără cafeină și fără sinefrină în lista de ingrediente'],
  ['vrei o doză moderată de cafeină', '<a href="/products/nitrox">Nitrox 3D</a>', '200 mg pe porție, cu jumătate de porție la început'],
  ['tolerezi bine stimulentele și vrei dozele cele mai mari', '<a href="/products/combat-pro">Combat Pro</a>', `300 mg cafeină și 30 mg sinefrină, ${lei(P.combat / 22)} porția`],
  ['nu vrei cafeină, dar accepți sinefrina', '<a href="/products/combat-pro-2-0-660g-30-serv">Combat Pro 2.0</a>', '45 mg sinefrină, 30 de porții'],
  ['vrei porția gata dozată, fără pudră', '<a href="/products/energy-pump">Energy Pump Shot</a>', '100 mg cafeină într-o fiolă de 25 ml'],
])}
<p>La sportivii cu care lucrăm, recomandăm să nu combini pre-workout-ul cu cafea sau băuturi energizante și să nu iei produse cu cafeină în ultimele ore dinainte de somn. Diferențele dintre cele două Combat Pro sunt în <a href="/blogs/news/combat-pro-combat-pro-2-0-diferente-alegi">Combat Pro sau Combat Pro 2.0</a>, iar varianta fără stimulente în <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ce este un pre-workout fără cofeină</a>.</p>
<p>Nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează și persoanelor sensibile la cafeină. Dacă ai hipertensiune, afecțiuni cardiace sau urmezi un tratament, discuți cu medicul înainte.</p>

${productBox(NS, 'Fără cafeină și fără sinefrină în lista de ingrediente: 4000 mg BCAA 2:1:1, 3753 mg L-citrulină și 2200 mg creatină monohidrată pe porția de 22 g. 30 de porții.', 'Comandă Nitrox No-Stim')}

<h2 id="mentiune">Ce spune UE: cafeina și creatina</h2>
<p>În UE, cafeina nu are nicio mențiune de sănătate autorizată; la fel L-citrulina, beta-alanina, taurina și sinefrina (${REG}). De aceea nu promitem niciun efect al unui pre-workout: îți spunem ce conține porția, cât costă și ce doze au folosit lucrările citate.</p>
<p>Singurul ingredient din formulele noastre cu mențiune autorizată este creatina: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, la un consum de 3 g de creatină pe zi. Nitrox No-Stim are 2200 mg de creatină monohidrată pe porție, iar Nitrox 3D 2000 mg de tri-creatină citrat, adică sub prag. Dacă vrei 3 g pe zi, le iei separat, de exemplu cu <a href="/products/creatina-creapure">Creatina Creapure®</a>; combinația e explicată în <a href="/blogs/news/pre-workout-cu-creatina">pre-workout cu creatină</a>.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun pre-workout?</h3>
<p>Cel a cărui doză de cafeină o tolerezi și care se potrivește cu ora antrenamentului. Dintre ale noastre, Nitrox No-Stim e pentru serile fără stimulente, Nitrox 3D are 200 mg de cafeină, iar Combat Pro 300 mg.</p>
<h3>Câtă cafeină are un pre-workout?</h3>
<p>Pre-workout-urile noastre au între 0 și 300 mg pe porție, scrise pe etichetă. Poziția ISSN notează doze de 3–6 mg/kg folosite în studii (${pubmed('33388079', 'Guest și colab., 2021')}); nu depășești doza de pe etichetă.</p>
<h3>Ce pre-workout iau seara?</h3>
<p>Unul fără cafeină și fără sinefrină, cum este Nitrox No-Stim. Combat Pro 2.0 nu are cafeină, dar are 45 mg de sinefrină, deci nu e fără stimulente.</p>
<h3>De ce simt furnicături după pre-workout?</h3>
<p>De la beta-alanină. Poziția ISSN o descrie ca singurul efect nedorit raportat și notează că se reduce cu doze mai mici, împărțite (${pubmed('26175657', 'Trexler și colab., 2015')}).</p>
<h3>Cât costă o porție de pre-workout?</h3>
<p>La prețurile din ${DATA}, între ${lei(P.combat / 22)} (Combat Pro) și ${lei(P.pump20 / 20)} (o fiolă Energy Pump din cutia de 20). Nitrox 3D costă ${lei(P.nitrox / 25)} porția.</p>

<p>Toate formulele, cu și fără cafeină, sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>`;

const SOURCES = sources([
  src('Guest NS și colab. International society of sports nutrition position stand: caffeine and exercise performance. J Int Soc Sports Nutr. 2021;18(1):1.', '33388079', '10.1186/s12970-020-00383-4'),
  src('Wikoff D și colab. Systematic review of the potential adverse effects of caffeine consumption in healthy adults, pregnant women, adolescents, and children. Food Chem Toxicol. 2017;109(Pt 1):585-648.', '28438661', '10.1016/j.fct.2017.04.002'),
  src('Trexler ET și colab. International society of sports nutrition position stand: Beta-Alanine. J Int Soc Sports Nutr. 2015;12:30.', '26175657', '10.1186/s12970-015-0090-y'),
  src('Trexler ET și colab. Acute Effects of Citrulline Supplementation on High-Intensity Strength and Power Performance: A Systematic Review and Meta-Analysis. Sports Med. 2019;49(5):707-718.', '30895562', '10.1007/s40279-019-01091-z'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'pre-workout-ce-contine-cum-alegi', title: 'Pre-workout: ce conține și cum alegi unul bun', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-produse-nitrox-3d-nitrox-no-stim-glycerol-shaker.jpg?v=1796648270', summary: 'Ingredientele obișnuite, unul câte unul, și cum citești eticheta.' },
  { handle: 'combat-pro-combat-pro-2-0-diferente-alegi', title: 'Combat Pro sau Combat Pro 2.0: diferențe și ce alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-combat-pro-combat-pro-2-0-diferente-alegi-din-sedinta-foto-sala-nitrox-no-stim-1.jpg?v=1794200592', summary: 'Cafeina, sinefrina și restul formulei, comparate între cele două versiuni.' },
]);

const META = {
  handle: 'cel-mai-bun-pre-workout',
  title: 'Cel mai bun pre-workout: cafeină, formulă și cost pe porție',
  seoTitle: 'Cel mai bun pre-workout: criterii și cost pe porție',
  seoDesc: 'Cel mai bun pre-workout: cafeina potrivită pentru tine și fiecare ingredient în mg. Cinci formule comparate, cu și fără cafeină, și costul pe porție.',
  summary: 'Cel mai bun pre-workout este cel a cărui doză de cafeină o tolerezi, cu fiecare ingredient scris în miligrame și potrivit cu ora antrenamentului. Mai jos compari cinci formule, cu și fără cafeină, cu costul pe porție calculat la vedere.',
  keyword: 'cel mai bun pre-workout',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:cel-mai-bun:pre-workout'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-nitrox-no-stim-5.jpg?v=1794343796',
  imageAlt: 'Tubul de pre-workout fără stimulente Nitrox No-Stim Prime Supplements, sprijinit pe genunchiul unei sportive, în sala de forță',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['nr. 1', 'energie', 'grăsim', 'pompare'], ['energie', 'rezultat', 'beneficii', 'ieftin', 'grăsim']);
