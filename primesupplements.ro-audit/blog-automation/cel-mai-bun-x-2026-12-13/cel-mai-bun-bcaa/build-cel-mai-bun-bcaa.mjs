// 13.12.2026 – articol NOU „Cel mai bun BCAA” (#7 din cel-mai-bun-x-2026-12-13/BRIEF.md).
// Model: blog-automation/cea-mai-buna-creatina-2026-12-13/. Unghi: comparație finală + cost pe porție + pentru cine.
// NU repetă: bcaa-pudra-cum-alegi (eticheta, 2:1:1 vs 4:1:1; publicat 16.12, înaintea acestuia), bcaa-ce-sunt-si-beneficii,
//   bcaa-doza-si-cand-se-iau, bcaa-vs-eaa – doar le leagă. Leagă și cei-mai-buni-aminoacizi-esentiali-eaa (programat 19.12).
// Fapte de produs: /products/<handle>.js + Admin API, citite pe 13.12.2026.
//   Recovery BCAA: 120 lei, 62 porții de 8 g, 7100 mg BCAA 4:1:1 (4733,4 / 1183,3 / 1183,3 mg), 1,5 mg B6 (106% VNR),
//   2–4 porții/zi; aroma Pear FĂRĂ STOC (Cherry 40 buc). EAA: 175 lei, 83 porții, 2729 mg BCAA din 5350 mg EAA.
//   Nitrox No-Stim: 205 lei, 30 porții, 4000 mg BCAA 2:1:1 pe porție (pre-workout, doar menționat).
// Mențiuni: BCAA nu au mențiune autorizată. Vitamina B6 (1,5 mg = 106% VNR pe porție, peste pragul de 15%):
//   „contribuie la metabolismul normal al proteinelor și al glicogenului” (Reg. 432/2012) – atribuită vitaminei B6, nu BCAA.
// PMID verificate azi (get_article_metadata, rezumat citit): 28852372 (Wolfe 2017), 28638350 (Jackman 2017, 10 bărbați),
//   27053525 (Moberg 2016, 8 sportivi), 28642676 (Jäger 2017, poziția ISSN proteine).
// Poza principală: sedinta-foto-exterior-recovery-eaa-nac-1.jpg (Recovery BCAA + EAA, ședința Constanța; NU packshot).
//   Poza plaja-nitrox-3d-emperor-mass-recovery-bcaa-1 NU e folosită: e deja principala la bcaa-pudra-cum-alegi.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const PRETURI = { bcaa: 120, eaa: 175, nostim: 205 };
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const B = { handle: 'recovery-bcaa-500g', title: 'Aminoacizi Recovery BCAA 4:1:1, 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_RECOVERYBCAA_Cherry_500g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  'Cel mai bun BCAA este o pudră cu gramele de leucină, izoleucină și valină scrise pe porție, cu raportul la vedere și fără „amestec brevetat”.',
  `BCAA luați singuri nu aduc toți aminoacizii de care are nevoie mușchiul; o recenzie din 2017 consideră nejustificată ideea că ar produce singuri un răspuns anabolic (${pubmed('28852372', 'Wolfe, 2017')}).`,
  'Recovery BCAA are 7100 mg pe porția de 8 g, în raport 4:1:1, adică 4733 mg leucină, plus 1,5 mg vitamina B6.',
  `La prețurile din ${DATA}, porția costă ${lei(PRETURI.bcaa / 62)}; BCAA nu au mențiune de sănătate autorizată în UE.`,
]);

const BODY = `<p><strong>Cel mai bun BCAA este cel care îți spune exact câte miligrame de leucină, izoleucină și valină primești pe porție, la un preț pe porție mic. BCAA sunt însă doar trei din cei nouă aminoacizi esențiali, așa că alegi BCAA doar dacă proteinele din mese sunt deja suficiente.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriii aminoacizi. Avem un interes în subiect, așa că în tabele sunt doar produsele noastre, cu prețul pe porție calculat la vedere, iar afirmațiile despre BCAA au sursa lângă ele.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cel mai bun BCAA”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă porția și gramul de leucină</a></li>
  <li><a href="#pentru-cine">BCAA sau EAA: pentru cine e potrivit</a></li>
  <li><a href="#mentiune">Ce poți aștepta: mențiunea autorizată</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cel mai bun BCAA”</h2>
<p>BCAA (aminoacizi cu catenă ramificată) sunt leucina, izoleucina și valina, trei aminoacizi esențiali. Un BCAA bun îi conține pe toți trei, în cantități scrise clar, și nu se laudă cu efecte pe care nu le poate dovedi.</p>
<p>Întrebarea „care e cel mai bun” are un răspuns cinstit doar dacă știi limita categoriei. O recenzie din 2017 arată că mușchiul are nevoie de toți aminoacizii esențiali ca să construiască proteine noi; cu BCAA singuri, ceilalți pot veni doar din proteinele deja existente. Autorul nu a găsit studii la oameni care să măsoare direct efectul BCAA luați pe gură, singuri, și consideră nejustificată afirmația că ar porni singuri un răspuns anabolic (${pubmed('28852372', 'Wolfe, 2017')}).</p>
<p>Un studiu publicat în același an, pe 10 bărbați antrenați, a găsit totuși că 5,6 g de BCAA băute după antrenamentul de forță au crescut sinteza proteinelor din fibrele musculare cu 22% față de placebo, în 4 ore (${pubmed('28638350', 'Jackman și colab., 2017')}). Lotul a fost mic, măsurarea a durat doar câteva ore, iar efectul a fost mai mic decât cel raportat de obicei pentru proteinele întregi.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>Gramele de BCAA pe porție.</strong> Cauți totalul și fiecare aminoacid în miligrame. Recovery BCAA are 7100 mg pe porția de 8 g.</li>
  <li><strong>Raportul și leucina.</strong> 4:1:1 înseamnă de patru ori mai multă leucină decât izoleucină sau valină; 2:1:1, de două ori. Poziția ISSN despre proteine indică 700–3000 mg de leucină pe porția de proteine (${pubmed('28642676', 'Jäger și colab., 2017')}); o porție de Recovery BCAA are 4733 mg. Diferențele dintre rapoarte sunt explicate în <a href="/blogs/news/bcaa-pudra-cum-alegi">BCAA pudră: cum alegi după etichetă</a>.</li>
  <li><strong>Ce mai e în pudră.</strong> Verifici dacă e doar BCAA sau și vitamine, îndulcitori, coloranți. La noi se adaugă vitamina B6, 1,5 mg pe porție, iar tabelul nutrițional arată 0,0 g zaharuri.</li>
  <li><strong>Doza de pe etichetă.</strong> Recovery BCAA se ia de 2–4 ori pe zi, câte 8 g în apă, înainte, în timpul sau după antrenament. Calculul pe zile e în <a href="/blogs/news/bcaa-doza-si-cand-se-iau">BCAA: doza corectă și când se iau</a>.</li>
  <li><strong>Prețul pe porție și pe gramul de leucină.</strong> Dacă alegi BCAA pentru leucină, compară cât plătești pentru fiecare gram de leucină, nu doar prețul tubului.</li>
</ol>

${productBox(B, 'BCAA 4:1:1, 7100 mg pe porția de 8 g (4733 mg L-leucină), cu 1,5 mg vitamina B6. Tub de 500 g, 62 de porții, aromă Cherry.', 'Vezi Recovery BCAA')}

<h2 id="cost">Cât costă porția și gramul de leucină</h2>
<p>Mai jos sunt cele două produse ale noastre cu BCAA în formulă, la prețurile din ${DATA}. Prețul actual este cel de pe pagina produsului.</p>
${table(['Produs', 'BCAA pe porție', 'Leucină pe porție', 'Porții', 'Preț', 'Cost pe porție', 'Cost pe 1 g leucină'], [
  ['<a href="/products/recovery-bcaa-500g">Recovery BCAA 4:1:1, 500 g</a>', '7100 mg', '4733 mg', '62', `${PRETURI.bcaa} lei`, lei(PRETURI.bcaa / 62), lei(PRETURI.bcaa / 62 / 4.7334)],
  ['<a href="/products/eaa-aminoacizi-esentiali">Aminoacizi esențiali EAA, 500 g</a>', '2729 mg (din 5350 mg EAA)', '1070 mg', '83', `${PRETURI.eaa} lei`, lei(PRETURI.eaa / 83), lei(PRETURI.eaa / 83 / 1.07)],
])}
<p>Cum citești tabelul: pe gramul de leucină, BCAA costă de aproape cinci ori mai puțin. EAA are însă alți cinci aminoacizi esențiali, pe care BCAA nu îi are. La 4 porții pe zi, maximul de pe etichetă, Recovery BCAA costă ${lei(PRETURI.bcaa * 4 / 62)} pe zi, iar tubul ține aproximativ 15 zile; la 2 porții, 31 de zile.</p>
<p>BCAA mai găsești și în pre-workout-ul <a href="/products/nitrox-no-stim">Nitrox No-Stim</a>: 4000 mg în raport 2:1:1 pe porție, alături de alte ingrediente, la ${lei(PRETURI.nostim / 30)} porția. Nu îl comparăm direct, pentru că plătești și pentru restul formulei.</p>

<h2 id="pentru-cine">BCAA sau EAA: pentru cine e potrivit</h2>
<p>BCAA se potrivesc celui care mănâncă deja suficiente proteine și vrea o băutură aromată, fără calorii notabile, cu multă leucină. Dacă vrei toți aminoacizii esențiali din formulă, EAA e alegerea mai completă.</p>
<p>Un studiu pe 8 sportivi a comparat după antrenament leucina, BCAA și EAA: la 90 de minute, semnalul care pornește sinteza proteică a fost cel mai mare cu EAA, iar la 180 de minute EAA și BCAA erau la egalitate, amândouă peste leucina singură (${pubmed('27053525', 'Moberg și colab., 2016')}). Autorii notează că efectul EAA pare să vină în principal din BCAA, dar lotul a fost foarte mic.</p>
${table(['Dacă vrei…', 'Alegi', 'De ce'], [
  ['cea mai multă leucină la cel mai mic cost', '<a href="/products/recovery-bcaa-500g">Recovery BCAA</a>', `4733 mg leucină, ${lei(PRETURI.bcaa / 62)} porția`],
  ['toți cei opt aminoacizi esențiali din formulă', '<a href="/products/eaa-aminoacizi-esentiali">EAA</a>', `5350 mg EAA, ${lei(PRETURI.eaa / 83)} porția`],
  ['aminoacizi în pre-workout, fără cafeină', '<a href="/products/nitrox-no-stim">Nitrox No-Stim</a>', '4000 mg BCAA 2:1:1 în aceeași porție'],
])}
<p>Comparația completă dintre cele două tipuri de aminoacizi, cu costul pe gram, e în <a href="/blogs/news/cei-mai-buni-aminoacizi-esentiali-eaa">cei mai buni aminoacizi esențiali EAA</a>. La sportivii cu care lucrăm, recomandăm întâi proteine suficiente din mese; BCAA vin după, ca o comoditate.</p>

<h2 id="mentiune">Ce poți aștepta: mențiunea autorizată</h2>
<p>BCAA nu au nicio mențiune de sănătate autorizată în UE. Nu le promitem efecte; îți spunem doar ce conține porția și cât costă.</p>
<p>Recovery BCAA are în schimb vitamina B6, 1,5 mg pe porție, adică 106% din valoarea nutrițională de referință. Pentru ea există mențiunea autorizată: „Vitamina B6 contribuie la metabolismul normal al proteinelor și al glicogenului” (${REG}). Mențiunea ține de vitamina B6, nu de BCAA. La 4 porții pe zi primești 6 mg de vitamina B6, așa că ține cont de ea dacă iei și alte suplimente cu B6.</p>

${productBox(B, 'Recovery BCAA 4:1:1: 7100 mg BCAA și 1,5 mg vitamina B6 pe porție, 2–4 porții pe zi conform etichetei.', 'Comandă Recovery BCAA')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun BCAA?</h3>
<p>Cel cu fiecare aminoacid scris în miligrame și cu preț mic pe porție. Recovery BCAA are 7100 mg pe porție, în raport 4:1:1, la ${lei(PRETURI.bcaa / 62)} porția, la prețurile din ${DATA}.</p>
<h3>BCAA 4:1:1 sau 2:1:1: care e mai bun?</h3>
<p>Raportul 4:1:1 aduce mai multă leucină în aceeași cantitate de pudră. Nu există o mențiune autorizată pentru niciun raport; alegi după cât de multă leucină vrei pe porție.</p>
<h3>Merită BCAA dacă iau proteină?</h3>
<p>Dacă iei deja proteină completă suficientă, BCAA adaugă puțin. O recenzie din 2017 arată că BCAA singuri nu acoperă toți aminoacizii necesari sintezei proteice (${pubmed('28852372', 'Wolfe, 2017')}).</p>
<h3>Cât costă pe zi BCAA?</h3>
<p>La prețurile din ${DATA}, între ${lei(PRETURI.bcaa * 2 / 62)} (2 porții) și ${lei(PRETURI.bcaa * 4 / 62)} (4 porții) pe zi. Tubul de 500 g are 62 de porții de 8 g.</p>
<h3>Ce arome are Recovery BCAA?</h3>
<p>Cherry (cireșe) și Pear (pere). La data verificării, aroma Pear nu era în stoc; disponibilitatea actuală e pe pagina produsului.</p>

<p>Toate produsele cu aminoacizi sunt în colecția <a href="/collections/aminoacizi">Aminoacizi</a>.</p>`;

const SOURCES = sources([
  src('Wolfe RR. Branched-chain amino acids and muscle protein synthesis in humans: myth or reality? J Int Soc Sports Nutr. 2017;14:30.', '28852372', '10.1186/s12970-017-0184-9'),
  src('Jackman SR și colab. Branched-Chain Amino Acid Ingestion Stimulates Muscle Myofibrillar Protein Synthesis following Resistance Exercise in Humans. Front Physiol. 2017;8:390.', '28638350', '10.3389/fphys.2017.00390'),
  src('Moberg M și colab. Activation of mTORC1 by leucine is potentiated by branched-chain amino acids and even more so by essential amino acids following resistance exercise. Am J Physiol Cell Physiol. 2016;310(11):C874-84.', '27053525', '10.1152/ajpcell.00374.2015'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'bcaa-ce-sunt-si-beneficii', title: 'BCAA: ce este și ce fac aminoacizii ramificați', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-bcaa-ce-este-recovery-bcaa-500g-complete-beginner-1781343293087.png?v=1781429414', summary: 'Ce sunt leucina, izoleucina și valina și ce efecte secundare sunt descrise.' },
  { handle: 'bcaa-vs-eaa', title: 'BCAA vs EAA: diferențe și ce să alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/HILA_13_16_35_43_2090_cc4beccf-dba4-4ecc-9a76-ec4f00f50075.jpg?v=1791878227', summary: 'Trei aminoacizi sau opt: ce diferă între cele două formule.' },
]);

const META = {
  handle: 'cel-mai-bun-bcaa',
  title: 'Cel mai bun BCAA: criterii, raport 4:1:1 și cost pe porție',
  seoTitle: 'Cel mai bun BCAA: raport 4:1:1, criterii și cost pe porție',
  seoDesc: 'Cel mai bun BCAA: miligramele de leucină, izoleucină și valină scrise pe porție. Criteriile, limitele BCAA și costul pe porție, la produsele noastre.',
  summary: 'Cel mai bun BCAA este cel care îți spune exact câte miligrame de leucină, izoleucină și valină primești pe porție, la un preț mic pe porție. BCAA sunt doar trei din aminoacizii esențiali, așa că mai jos compari Recovery BCAA cu EAA, cu costul calculat la vedere.',
  keyword: 'cel mai bun BCAA',
  tags: ['Aminoacizi', 'hub:aminoacizi', 'intent:cel-mai-bun:bcaa'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-exterior-recovery-eaa-nac-1.jpg?v=1794336057',
  imageAlt: 'Recovery BCAA și aminoacizi esențiali EAA Prime Supplements, cu un flacon de NAC deasupra, pe o terasă, la ședința foto',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['nr. 1', 'refacere', 'energie', 'puritate'], ['refacere', 'energie', 'rezultat', 'beneficii', 'ieftin']);
