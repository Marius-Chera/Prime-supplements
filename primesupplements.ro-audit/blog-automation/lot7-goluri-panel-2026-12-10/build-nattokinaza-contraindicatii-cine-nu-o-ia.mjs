// Lotul 7 (10.12.2026), extindere, nr. 20: „nattokinaza contraindicații” · „nattokinaza prospect” (sugestii Google România).
// Unghi îngust: atenționările de pe eticheta noastră, cuvânt cu cuvânt, plus situațiile în care întrebi medicul sau farmacistul
//   (anticoagulante, antiagregante, intervenții, alergie la soia, sarcină, alăptare, minori). Ce este enzima și cum se ia rămân în
//   articolul 3 al lotului (nattokinaza-ce-este-cum-se-ia, scris în paralel; linkul dă 404 până la publicare).
// Anti-dublare (Admin API, 10.12.2026): singurul articol vechi, nattokinaza-6-semne-circulatie-sange-ingreunata, e nepublicat; nelegat.
// Fapte de produs (Admin API, doar citire, 10.12.2026): enzima-nattokinaza-80-caps „Enzimă nattokinază – 60 de capsule”, ACTIVE, stoc 73
//   (handle-ul spune 80, flaconul are 60 de capsule). Per capsulă 100 mg nattokinază (2000 UF); o capsulă pe zi, între mese; 60 de porții
//   (24,9 g net); conține soia; unitate care procesează și lapte, ou, grâu, pește; capsulă din gelatină (cu oxid de zinc), maltodextrină;
//   nu se recomandă sub 18 ani, în sarcină și alăptare; fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP).
//   Eticheta NU declară vitamina K.
// Mențiuni: nattokinaza nu are nicio mențiune autorizată (Reg. 432/2012). Fără „subțiază sângele”, „circulație”, „ajută la”.
//   Studiile apar doar ca motiv de prudență, cu „nu au dus la o mențiune autorizată”.
// Studii verificate azi, 10.12.2026 (esummary + efetch rezumat): 26109079 (Kurosawa 2015), 18310985 (Chang 2008), 26740078 (Lampe 2016),
//   41155474 (Dobre 2025). Din bibliotecă (SURSE-PUBMED.md, rezumate recitite azi): 3478223 (Sumi 1987), 17158229 (Schurgers 2007).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'enzima-nattokinaza-80-caps', title: 'Enzimă nattokinază – 60 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH6.png?v=1794828955' };

const SHORT = shortBox([
  'Eticheta noastră: nu se recomandă persoanelor sub 18 ani, femeilor în perioada de sarcină și alăptare. Produsul conține soia.',
  'Cu anticoagulante, antiagregante (inclusiv aspirină luată zilnic) sau o tulburare de coagulare, nu începi fără acordul medicului.',
  'Înaintea unei operații sau a unei extracții dentare, îi spui medicului că iei nattokinază; el decide dacă și când o oprești.',
  'Nattokinaza este supliment alimentar: are etichetă, nu prospect, și nicio mențiune de sănătate autorizată în UE.',
]);

const BODY = `<p><strong>Nattokinaza contraindicații: nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează și celor alergici la soia; așa scrie pe eticheta noastră. Dacă iei anticoagulante, antiagregante ori aspirină zilnic, ai o tulburare de coagulare sau urmează o operație, nu o începi fără acordul medicului.</strong> Nattokinaza nu are mențiuni de sănătate autorizate în UE.</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv nattokinază în capsule. Atenționările de mai jos sunt cele de pe eticheta noastră, pentru că o cunoaștem cuvânt cu cuvânt; pe orice alt flacon, citești eticheta lui.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Nattokinază: contraindicații, pe scurt</a></li>
  <li><a href="#prospect">Nattokinaza nu are prospect: ce scrie pe etichetă</a></li>
  <li><a href="#anticoagulante">Anticoagulante și antiagregante: de ce întrebi medicul</a></li>
  <li><a href="#interventii">Operații și intervenții stomatologice</a></li>
  <li><a href="#soia-vitamina-k">Soia și vitamina K</a></li>
  <li><a href="#studii">Ce arată studiile despre siguranță</a></li>
  <li><a href="#cum-o-iei">Dacă nu ești în aceste situații: cum o iei</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Nattokinază: contraindicații, pe scurt</h2>
<p>Contraindicațiile nattokinazei se împart în două: ce scrie negru pe alb pe etichetă și situațiile în care decizia o ia medicul.</p>
${table(['Situația ta', 'Ce faci', 'De unde vine regula'], [
  ['Ai sub 18 ani', 'nu o iei', 'eticheta: „nu se recomandă persoanelor cu vârsta sub 18 ani”'],
  ['Ești însărcinată sau alăptezi', 'nu o iei', 'eticheta: nu se recomandă „femeilor în perioada de sarcină și alăptare”'],
  ['Ești alergic la soia', 'nu o iei', 'eticheta: produsul conține soia'],
  ['Iei anticoagulante sau antiagregante', 'doar cu acordul medicului care ți le-a prescris', 'pagina produsului și literatura de mai jos'],
  ['Iei aspirină zilnic', 'doar cu acordul medicului', 'un caz publicat, descris mai jos'],
  ['Ai o tulburare de coagulare sau ai avut o hemoragie', 'doar cu acordul medicului', 'prudență; decizia e a medicului'],
  ['Urmează o operație sau o extracție dentară', 'anunți medicul din timp', 'prudență; decizia e a lui'],
  ['Ai altă afecțiune sau alt tratament', 'întrebi medicul sau farmacistul', 'pagina produsului'],
])}

${productBox(P, '100 mg nattokinază pe capsulă, cu activitate declarată de 2000 UF. O capsulă pe zi, între mese. Conține soia. Citește atenționările înainte de a comanda.', 'Vezi eticheta nattokinazei')}

<h2 id="prospect">Nattokinaza nu are prospect: ce scrie pe etichetă</h2>
<p>Nattokinaza din capsule este supliment alimentar, nu medicament, deci nu are prospect; tot ce trebuie să știi stă pe etichetă. Cine caută „nattokinază prospect” caută, de fapt, rândurile de mai jos.</p>
${table(['Rândul de pe etichetă', 'Enzimă nattokinază – 60 de capsule'], [
  ['Ce conține o capsulă', '100 mg nattokinază (din boabe de soia), 2000 UF'],
  ['Mod de administrare', 'o capsulă pe zi, între mese'],
  ['Limita', 'a nu se depăși doza recomandată pentru consumul zilnic'],
  ['Cui nu i se recomandă', 'persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare'],
  ['Alergeni', 'conține soia; produs într-o unitate care procesează și lapte, ou, grâu, pește'],
  ['Alte ingrediente', 'maltodextrină; capsulă din gelatină (cu oxid de zinc)'],
  ['Copii', 'a nu se lăsa la îndemâna și la vederea copiilor mici'],
])}
<p>UF înseamnă unități fibrinolitice, unitatea în care eticheta exprimă activitatea enzimei. Ce este enzima, din ce se obține și cum se ia am explicat separat, în ghidul <a href="/blogs/news/nattokinaza-ce-este-cum-se-ia">Nattokinază: ce este și cum se ia</a>.</p>

<h2 id="anticoagulante">Anticoagulante și antiagregante: de ce întrebi medicul</h2>
<p>Cu anticoagulante sau antiagregante, nattokinaza se ia doar dacă medicul care ți le-a prescris este de acord, pentru că enzima a fost descrisă încă de la descoperire prin acțiunea ei asupra fibrinei, proteina din cheagul de sânge.</p>
<p>Cercetătorii care au izolat-o din natto, în 1987, au numit-o enzimă fibrinolitică după ce au văzut, în laborator, că descompune fibrina (${pubmed('3478223', 'Sumi și colab., 1987')}).</p>
<p>La oameni, un studiu încrucișat pe 12 bărbați tineri și sănătoși a măsurat sângele timp de 8 ore după o singură doză de 2000 UF, cât are o capsulă de-a noastră. Mai mulți parametri de coagulare s-au modificat față de placebo, dar toate valorile au rămas în limite normale (${pubmed('26109079', 'Kurosawa și colab., 2015')}). Limitele: 12 participanți, o singură doză, doar bărbați sănătoși.</p>
<p>Aceste rezultate nu au dus la nicio mențiune autorizată în UE și nu sunt un motiv să iei produsul. Sunt motivul pentru care cineva cu tratament anticoagulant nu îl adaugă de capul lui.</p>
<p>Există și un caz publicat: un pacient care lua aspirină după un accident vascular a făcut o hemoragie cerebeloasă după 7 zile cu 400 mg de nattokinază pe zi; imagistica a arătat și microsângerări mai vechi (${pubmed('18310985', 'Chang și colab., 2008')}). Un singur caz nu arată cât de des se întâmplă, dar arată de ce combinația se discută cu medicul.</p>
<p>O recenzie din 2025 trece nattokinaza printre suplimentele la care riscul de sângerare și interacțiunile cu medicamentele limitează folosirea și cere ca decizia să fie individuală (${pubmed('41155474', 'Dobre și colab., 2025')}).</p>

<h2 id="interventii">Operații și intervenții stomatologice</h2>
<p>Înaintea unei operații, a unei extracții dentare sau a unei proceduri cu risc de sângerare, îi spui medicului că iei nattokinază, la fel cum îi spui despre orice supliment.</p>
<p>Eticheta nu fixează un număr de zile de pauză. Medicul sau anestezistul decide dacă o oprești și cu cât timp înainte.</p>

<h2 id="soia-vitamina-k">Soia și vitamina K</h2>
<p>Nattokinaza se obține din boabe de soia fermentate, deci produsul nostru conține soia și nu este pentru persoanele alergice la soia.</p>
<p>A doua întrebare vine de la cei care iau anticoagulante din clasa antivitaminelor K. Natto, alimentul, este sursa din care se obține vitamina K2 în forma MK-7, iar un studiu pe voluntari sănătoși avertizează că preparatele care aduc 50 µg sau mai mult de MK-7 pe zi pot interfera cu tratamentul anticoagulant oral (${pubmed('17158229', 'Schurgers și colab., 2007')}).</p>
<p>Eticheta noastră declară doar nattokinaza, nu și vitamina K. Dacă iei un astfel de tratament, nu presupune nimic: arată-i medicului eticheta. Despre capsulele noastre cu K2 am scris în articolul <a href="/blogs/news/cand-se-ia-vitamina-d3-k2">când se ia vitamina D3 cu K2</a>.</p>

<h2 id="studii">Ce arată studiile despre siguranță</h2>
<p>La adulți sănătoși, datele publicate despre siguranța nattokinazei sunt liniștitoare, dar puține și scurte. Ele vin de la voluntari sănătoși, nu de la grupurile din tabelul de mai sus.</p>
<p>O evaluare toxicologică a strâns teste de laborator, studii pe animale de 28 și 90 de zile și un studiu pe voluntari sănătoși, la care 10 mg pe kilogram corp pe zi, timp de 4 săptămâni, au fost bine tolerate; autorii conchid că produsul ridică puține îngrijorări toxicologice (${pubmed('26740078', 'Lampe și English, 2016')}). Limitele: o singură marcă de enzimă, voluntari sănătoși, 4 săptămâni.</p>
<p>În UE, lista din ${REG} nu conține nicio mențiune de sănătate pentru nattokinază.</p>

<h2 id="cum-o-iei">Dacă nu ești în aceste situații: cum o iei</h2>
<p>Un adult sănătos, fără tratament și fără alergie la soia, ia <a href="/products/enzima-nattokinaza-80-caps">nattokinaza</a> exact cum scrie pe etichetă: o capsulă pe zi, între mese, fără să depășească doza.</p>
<ul>
  <li>Flaconul are 60 de capsule, deci ajunge 60 de zile.</li>
  <li>Nu aduni două produse cu nattokinază; dacă mai ai unul, compari unitățile (UF) de pe ambele etichete.</li>
  <li>Dacă apar vânătăi fără motiv, sângerări ale gingiilor sau ale nasului ori altceva neobișnuit, oprești produsul și mergi la medic.</li>
</ul>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). Aceeași logică, etichetă plus medic, am aplicat-o și la <a href="/blogs/news/creatina-contraindicatii-cine-nu-o-ia">contraindicațiile creatinei</a>.</p>

${productBox(P, '60 de capsule, 60 de zile la o capsulă pe zi. Supliment alimentar pentru adulți; nu pentru sarcină, alăptare sau persoane sub 18 ani. Livrare gratuită la comenzile de peste 300 de lei.', 'Vezi nattokinaza')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Nattokinaza: ce contraindicații are?</h3>
<p>Eticheta noastră spune că nu se recomandă persoanelor sub 18 ani și femeilor în perioada de sarcină și alăptare, iar produsul conține soia. Cu anticoagulante, antiagregante, o tulburare de coagulare sau o operație programată, decizia o ia medicul.</p>
<h3>Nattokinaza prospect: unde îl găsesc?</h3>
<p>Nu există prospect, pentru că nattokinaza din capsule este supliment alimentar, nu medicament. Informațiile sunt pe etichetă și pe pagina produsului: cantitatea pe capsulă, modul de administrare, alergenii și atenționările.</p>
<h3>Pot lua nattokinază împreună cu aspirină?</h3>
<p>Nu fără acordul medicului. Există un caz publicat de hemoragie la un pacient care lua aspirină și nattokinază (${pubmed('18310985', 'Chang și colab., 2008')}). Medicul care ți-a recomandat aspirina hotărăște.</p>
<h3>Trebuie să opresc nattokinaza înainte de o operație?</h3>
<p>Spune-i medicului sau anestezistului că o iei; el decide dacă și cu cât timp înainte o oprești. Eticheta nu dă un număr de zile.</p>

<p>Alte capsule cu un singur ingredient activ găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Sumi H și colab. A novel fibrinolytic enzyme (nattokinase) in the vegetable cheese Natto; a typical and popular soybean food in the Japanese diet. Experientia. 1987;43(10):1110-1.', '3478223', '10.1007/BF01956052'),
  src('Kurosawa Y și colab. A single-dose of oral nattokinase potentiates thrombolysis and anti-coagulation profiles. Sci Rep. 2015;5:11601.', '26109079', '10.1038/srep11601'),
  src('Chang YY și colab. Cerebellar hemorrhage provoked by combined use of nattokinase and aspirin in a patient with cerebral microbleeds. Intern Med. 2008;47(5):467-9.', '18310985', '10.2169/internalmedicine.47.0620'),
  src('Dobre MZ și colab. Navigating the Effects of Anti-Atherosclerotic Supplements and Acknowledging Associated Bleeding Risks. Int J Mol Sci. 2025;26(20):10183.', '41155474', '10.3390/ijms262010183'),
  src('Lampe BJ, English JC. Toxicological assessment of nattokinase derived from Bacillus subtilis var. natto. Food Chem Toxicol. 2016;88:87-99.', '26740078', '10.1016/j.fct.2015.12.025'),
  src('Schurgers LJ și colab. Vitamin K-containing dietary supplements: comparison of synthetic vitamin K1 and natto-derived menaquinone-7. Blood. 2007;109(8):3279-83.', '17158229', '10.1182/blood-2006-08-040709'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cand-se-ia-vitamina-d3-k2', title: 'Când se ia vitamina D3 cu K2: dimineața sau seara, la ce masă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cand-se-ia-vitamina-d3-k2.jpg?v=1794568401', summary: 'La ce masă se ia și de ce anticoagulantele se discută cu medicul.' },
  { handle: 'creatina-contraindicatii-cine-nu-o-ia', title: 'Creatina: contraindicații și cine nu ar trebui să o ia', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-creatina-contraindicatii-cine-nu-o-ia.jpg?v=1792667467', summary: 'Ce scrie pe etichetă și cine întreabă medicul înainte.' },
]);

const META = {
  handle: 'nattokinaza-contraindicatii-cine-nu-o-ia',
  title: 'Nattokinază contraindicații: cine nu ar trebui să o ia',
  seoTitle: 'Nattokinază: contraindicații și cine nu o ia',
  seoDesc: 'Nattokinază, contraindicații: ce scrie pe etichetă despre sarcină, alăptare, minori și soia și când întrebi medicul (anticoagulante, operații).',
  summary: 'Nattokinaza nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează și celor alergici la soia, conform etichetei. Cu anticoagulante, antiagregante, o tulburare de coagulare sau o operație programată, se ia doar cu acordul medicului. Este supliment alimentar: are etichetă, nu prospect.',
  keyword: 'nattokinaza contraindicații',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:efecte-secundare:nattokinaza-contraindicatii'],
  imageAlt: '',
  intrebariRadar: ['Nattokinaza: ce contraindicații are?', 'Nattokinaza prospect: unde îl găsesc?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['cel mai bun', 'subți', 'circulați', 'ajută la', 'susține', 'antiinflam', 'tensiun', 'colesterol', 'beneficii', 'dizolv'],
  ['circula', 'beneficii', 'efect', 'cheag']);
