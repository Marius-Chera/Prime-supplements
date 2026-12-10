// Lotul 7, extinderea a doua din 10.12.2026, nr. 64: „suplimente pentru febră musculară” · „magneziu febră musculară” ·
//   „creatina ajută la febră musculară” (sugestii Google România).
// TEMĂ APROPIATĂ, nu dublură: suplimente-recuperare-dupa-antrenament (lot 6, publicat 10.12) răspunde larg la „ce suplimente sunt bune
//   pentru recuperare” și atinge durerea musculară într-o întrebare din FAQ, cu o singură sursă (Pasiakos 2014). Aici doar unghiul din
//   handle: febra musculară, supliment cu supliment (proteină, BCAA/EAA, creatină, magneziu), cu meta-analizele despre durere, și ce
//   ajută de fapt (timp, mișcare ușoară, progresie). suplimente-post-antrenament-ce-iei-dupa-sala (lot 7, nepublicat) e despre moment și
//   exclude explicit durerea musculară. Handle verificat: 404 pe 10.12; niciun articol cu „febră” în titlu.
// Fapte de produs (Admin API, doar citire, 10.12.2026, toate ACTIVE):
//   prime-whey-2000g (stoc 624): în jur de 24 g proteine / 30 g (24,4 g Bourbon Vanilla), 66 de porții, 1–4 porții/zi, 150–200 ml apă sau
//     lapte; nu se recomandă copiilor și femeilor în sarcină sau alăptare; mențiunile despre proteine de pe pagină.
//   eaa-aminoacizi-esentiali (stoc 310): 5350 mg aminoacizi esențiali / 6 g, 1–3 porții/zi; nu copiilor, sarcină, alăptare; conține fenilalanină.
//   recovery-bcaa-500g (stoc 40): 7100 mg BCAA 4:1:1 / 8 g, 2–4 porții/zi.
//   creatina-creapure (stoc 134): porție 5 g, 3–5 g/zi; nu sub 18 ani, sarcină, alăptare.
//   magneziu-bisglicinat-80-caps (stoc 721): 3 capsule/zi, aprox. 64,5% VNR.
// Mențiuni: text oficial RO al Reg. 432/2012 citit azi (publications.europa.eu/resource/celex/32012R0432, limba ro): „Proteinele contribuie la
//   creșterea masei musculare”, „Proteinele contribuie la menținerea masei musculare”, „Creatina crește performanța fizică în eforturi succesive
//   din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (aport zilnic de 3 g), „Magneziul contribuie la funcționarea normală
//   a sistemului muscular”. Nicio mențiune despre durerea sau febra musculară.
// PMID-uri verificate azi, 10.12.2026 (efetch rezumat): 12617692 (Cheung 2003), 30938579 (Fedewa 2019: 8 studii, 61 de participanți cu BCAA),
//   34669012 (Weber 2021: 10 RCT, 7 cu efect la 24–72 h, variabilitate mare), 33631721 (Northeast și Clifford 2021: 13 studii, 278 de
//   participanți, fără efect pe durere), 35218552 (Doma 2022: 23 de studii, diferența la durere nesemnificativă), 38970118 (Tarsitano 2024:
//   doar 4 studii eligibile). Din bibliotecă, recitite în lotul 6: 24435468 (Pasiakos 2014), 29462923 (Davies 2018), 28642676 (Jäger 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const EAA = { handle: 'eaa-aminoacizi-esentiali', title: 'Aminoacizi esențiali EAA – tub de 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_EAA_Blueberry_500g_front_69ace7f5-a663-4032-97c8-c94138efaa5a.jpg?v=1794828862' };

const SHORT = shortBox([
  'Niciun supliment nu are în UE o mențiune de sănătate autorizată pentru febra musculară.',
  'Proteina, creatina și magneziul au mențiuni autorizate, dar despre masa musculară, eforturile scurte și intense și funcționarea normală a sistemului muscular, nu despre durere.',
  'La BCAA, două meta-analize au găsit note mai mici la durere, pe studii puține, mici și foarte diferite între ele.',
  'Ce ajută sigur: timpul, mișcarea ușoară și creșterea treptată a efortului.',
]);

const BODY = `<p><strong>Niciun supliment nu are în UE o mențiune autorizată pentru febra musculară. În studii, proteina și creatina nu au schimbat clar durerea de după efort, aminoacizii BCAA au arătat efecte mici pe loturi reduse, iar pentru magneziu există doar câteva studii. Febra musculară trece singură în câteva zile; ajută mișcarea ușoară și creșterea treptată a antrenamentului.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv produse cu „Recovery” în nume. Tocmai de aceea spunem aici ce au măsurat studiile și ce nu; exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente pentru febră musculară: răspunsul scurt</a></li>
  <li><a href="#ce-este">Ce este febra musculară</a></li>
  <li><a href="#proteina">Proteina și aminoacizii</a></li>
  <li><a href="#creatina">Creatina ajută la febră musculară?</a></li>
  <li><a href="#magneziu">Magneziul și febra musculară</a></li>
  <li><a href="#ce-ajuta">Ce ajută de fapt și când mergi la medic</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente pentru febră musculară: răspunsul scurt</h2>
<p>Nu există un supliment dovedit pentru febra musculară, iar legea nu permite nimănui să promită așa ceva pe o etichetă. Sunt două lucruri de separat: ce mențiuni autorizează ${REG} și ce au măsurat studiile despre durere.</p>
${table(['Supliment', 'Mențiune autorizată în UE', 'Ce au măsurat studiile despre durere'], [
  ['Proteină din zer', 'da: creșterea și menținerea masei musculare', 'fără legătură clară după un singur antrenament'],
  ['BCAA, EAA', 'nu', 'note ceva mai mici la BCAA, pe studii mici și eterogene'],
  ['Creatină monohidrată', 'da, la 3 g pe zi: eforturi scurte, intense', 'fără diferență la durere în două meta-analize'],
  ['Magneziu', 'da: funcționarea normală a sistemului muscular', 'doar 4 studii într-o recenzie; date puține'],
])}
<p>Concluzia practică: suplimentele se aleg pentru ce au dovedit (proteine suficiente pe zi, creatină pentru eforturile scurte), nu pentru durerea de a doua zi.</p>

${productBox(WHEY, 'Proteină din concentrat de zer: în jur de 24 g de proteine în porția de 30 g, 66 de porții. Proteinele contribuie la creșterea și la menținerea masei musculare; nu are mențiuni despre durerea musculară.', 'Vezi Prime Whey')}

<h2 id="ce-este">Ce este febra musculară</h2>
<p>Febra musculară este durerea care apare la o zi sau două după un efort cu care mușchiul nu era obișnuit; în literatura de specialitate se numește durere musculară cu debut întârziat.</p>
<p>O recenzie de referință arată că apare mai ales la începutul sezonului, la revenirea după o pauză sau la exerciții noi, și că mișcările excentrice (coborârea controlată a greutății, alergarea la vale) o provoacă mai des. Mecanismul nu este pe deplin lămurit: autorii enumeră șase teorii și consideră că explicația este o combinație a lor (${pubmed('12617692', 'Cheung și colab., 2003')}).</p>

<h2 id="proteina">Proteina și aminoacizii</h2>
<p>Proteina nu este un remediu pentru febra musculară, deși este suplimentul cu cea mai clară mențiune pentru cine se antrenează: proteinele contribuie la creșterea masei musculare și la menținerea ei.</p>
<p>O recenzie sistematică a 27 de articole nu a găsit, după un singur antrenament, o legătură clară între suplimentele proteice și durerea musculară (${pubmed('24435468', 'Pasiakos și colab., 2014')}). O meta-analiză pe proteina din zer a găsit efecte mici spre medii asupra revenirii forței în primele zile, dar doar jumătate dintre studiile luate separat au raportat un câștig (${pubmed('29462923', 'Davies și colab., 2018')}).</p>
<p>La aminoacizii cu lanț ramificat (BCAA), rezultatele sunt ceva mai favorabile, dar fragile. O meta-analiză a opt studii a găsit note mai mici la durere față de placebo; în total, doar 61 de participanți primiseră BCAA (${pubmed('30938579', 'Fedewa și colab., 2019')}). O a doua, pe zece studii randomizate, a găsit efect în șapte dintre ele, la 24–72 de ore după efort, dar autorii spun că dozele, durata și nivelul de antrenament au variat atât de mult încât nu pot trage concluzii pentru persoanele neantrenate sau pentru administrarea doar după efort (${pubmed('34669012', 'Weber și colab., 2021')}).</p>
<p>BCAA și EAA nu au nicio mențiune de sănătate autorizată în UE, așa că despre produsele noastre spunem doar ce scrie pe ele: <a href="/products/eaa-aminoacizi-esentiali">EAA</a> are 5350 mg de aminoacizi esențiali în porția de 6 g, iar <a href="/products/recovery-bcaa-500g">Recovery BCAA</a> are 7100 mg de BCAA în porția de 8 g. „Recovery” este un nume de produs, nu o promisiune. O proteină completă, cum este <a href="/products/prime-whey-2000g">Prime Whey</a>, conține deja acești aminoacizi; diferența dintre ele este explicată în <a href="/blogs/news/bcaa-vs-eaa">BCAA vs EAA</a>.</p>

<h2 id="creatina">Creatina ajută la febră musculară?</h2>
<p>După datele de până acum, nu: creatina nu a schimbat durerea musculară în studiile adunate de două meta-analize.</p>
<p>Prima a inclus 13 studii randomizate, cu 278 de participanți, și a conchis că suplimentarea cu creatină nu a modificat durerea, forța sau amplitudinea de mișcare la niciunul dintre momentele măsurate după efort (${pubmed('33631721', 'Northeast și Clifford, 2021')}). A doua, pe 23 de studii, a găsit valori mai mici ale unor markeri din sânge după un singur efort intens, dar diferența la durerea musculară nu a fost semnificativă statistic (${pubmed('35218552', 'Doma și colab., 2022')}).</p>
<p>Creatina rămâne utilă pentru altceva: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, la un aport zilnic de 3 g. Se ia zilnic, 3–5 g, cum scrie pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a>; restul este în <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>

<h2 id="magneziu">Magneziul și febra musculară</h2>
<p>Pentru magneziu și febra musculară există prea puține studii ca să se poată trage o concluzie.</p>
<p>O recenzie sistematică din 2024 a pornit de la 1.254 de articole și a rămas cu doar patru studii eligibile. Acestea au raportat note mai mici la durere la cei care au luat magneziu (${pubmed('38970118', 'Tarsitano și colab., 2024')}). Patru studii mici, cu sporturi și doze diferite, sunt un început, nu o dovadă; iar în UE magneziul nu are nicio mențiune despre durerea musculară.</p>
<p>Ce se poate spune legal: magneziul contribuie la funcționarea normală a sistemului muscular și la reducerea oboselii și extenuării. Un supliment are rost dacă mănânci puțin din alimentele care îl conțin. La <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat</a>, doza de pe etichetă este de 3 capsule pe zi, aproximativ 64,5% din valoarea nutrițională de referință.</p>

<h2 id="ce-ajuta">Ce ajută de fapt și când mergi la medic</h2>
<p>Ajută timpul, mișcarea ușoară și un program care crește treptat; niciuna nu vine dintr-un tub.</p>
<ul>
  <li><strong>Mișcarea ușoară.</strong> Recenzia citată mai sus o descrie drept cel mai eficient mijloc de a calma durerea, cu efect temporar.</li>
  <li><strong>O zi sau două mai blânde.</strong> Aceeași recenzie recomandă reducerea intensității și a duratei timp de 1–2 zile sau lucrul pe alte grupe musculare.</li>
  <li><strong>Progresia.</strong> Exercițiile noi și cele excentrice se introduc treptat, pe parcursul a una–două săptămâni.</li>
  <li><strong>Mâncarea și somnul.</strong> Proteine suficiente pe zi, 1,4–2,0 g pe kilogram la cei care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}), și nopți întregi; calculul este în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.</li>
</ul>
<p>Mergi la medic dacă durerea ține neobișnuit de mult, dacă mușchiul se umflă sau dacă urina devine închisă la culoare. Acestea nu sunt situații pentru suplimente.</p>
<p>Tabloul complet, cu carbohidrații și glutamina, este în articolul <a href="/blogs/news/suplimente-recuperare-dupa-antrenament">suplimente pentru recuperare după antrenament</a>; produsele sunt în colecția <a href="/collections/aminoacizi">Aminoacizi</a>.</p>

${productBox(EAA, 'Opt aminoacizi esențiali: 5350 mg în porția de 6 g, 1–3 porții pe zi, conform etichetei. Aminoacizii nu au mențiuni de sănătate autorizate în UE.', 'Vezi EAA')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente pentru febră musculară au dovezi?</h3>
<p>Niciunul nu are o mențiune autorizată în UE pentru febra musculară. În studii, proteina și creatina nu au schimbat clar durerea, iar BCAA au arătat efecte mici, pe loturi reduse. Suplimentele se aleg pentru ce au dovedit, nu pentru durerea de a doua zi.</p>
<h3>Magneziu pentru febră musculară: ajută?</h3>
<p>Datele sunt puține: o recenzie din 2024 a găsit doar patru studii, cu rezultate favorabile, dar pe loturi mici. Legal, se poate spune doar că magneziul contribuie la funcționarea normală a sistemului muscular.</p>
<h3>Creatina ajută la febră musculară?</h3>
<p>După două meta-analize, nu: creatina nu a modificat semnificativ durerea musculară de după efort. Mențiunea ei autorizată este despre performanța în eforturi scurte, repetate și intense, la 3 g pe zi.</p>
<h3>Pot să mă antrenez cu febră musculară?</h3>
<p>Da, mai blând. Recenzia lui Cheung și a colegilor recomandă intensitate și durată reduse timp de 1–2 zile sau lucrul pe alte grupe musculare; mișcarea ușoară calmează temporar durerea.</p>`;

const SOURCES = sources([
  src('Cheung K, Hume P, Maxwell L. Delayed onset muscle soreness: treatment strategies and performance factors. Sports Med. 2003;33(2):145-64.', '12617692', '10.2165/00007256-200333020-00005'),
  src('Pasiakos SM și colab. Effects of protein supplements on muscle damage, soreness and recovery of muscle function and physical performance: a systematic review. Sports Med. 2014;44(5):655-70.', '24435468', '10.1007/s40279-013-0137-7'),
  src('Weber MG și colab. The use of BCAA to decrease delayed-onset muscle soreness after a single bout of exercise: a systematic review and meta-analysis. Amino Acids. 2021;53(11):1663-1678.', '34669012', '10.1007/s00726-021-03089-2'),
  src('Fedewa MV și colab. Effect of branched-Chain Amino Acid Supplementation on Muscle Soreness following Exercise: A Meta-Analysis. Int J Vitam Nutr Res. 2019;89(5-6):348-356.', '30938579', '10.1024/0300-9831/a000543'),
  src('Northeast B, Clifford T. The Effect of Creatine Supplementation on Markers of Exercise-Induced Muscle Damage: A Systematic Review and Meta-Analysis of Human Intervention Trials. Int J Sport Nutr Exerc Metab. 2021;31(3):276-291.', '33631721', '10.1123/ijsnem.2020-0282'),
  src('Tarsitano MG și colab. Effects of magnesium supplementation on muscle soreness in different type of physical activities: a systematic review. J Transl Med. 2024;22(1):629.', '38970118', '10.1186/s12967-024-05434-x'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-recuperare-dupa-antrenament', title: 'Suplimente pentru recuperare după antrenament: ce are dovezi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-plaja-recovery-shaker-masura-1.jpg?v=1796655156', summary: 'Proteină, carbohidrați, creatină, glutamină și magneziu: ce are mențiuni autorizate și ce arată studiile.' },
  { handle: 'carbohidrati-dupa-antrenament-refacerea-glicogenului', title: 'Carbohidrați după antrenament: cât și când mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-carbohidrati-dupa-antrenament-refacerea-glicogenului-din-sedinta-foto-sala-cluster-3.jpg?v=1795348942', summary: 'Carbohidrații contează cel mai mult când ai două sesiuni la mai puțin de 4 ore distanță.' },
]);

const META = {
  handle: 'suplimente-pentru-febra-musculara',
  title: 'Suplimente pentru febră musculară: ce arată studiile',
  seoTitle: 'Suplimente pentru febră musculară: ce arată studiile',
  seoDesc: 'Suplimente pentru febră musculară: ce arată studiile despre proteină, BCAA, creatină și magneziu, ce mențiuni sunt autorizate în UE și ce ajută de fapt.',
  summary: 'Niciun supliment nu are în UE o mențiune autorizată pentru febra musculară. În studii, proteina și creatina nu au schimbat clar durerea de după efort, BCAA au arătat efecte mici pe loturi reduse, iar pentru magneziu există doar câteva studii. Ajută timpul, mișcarea ușoară și creșterea treptată a antrenamentului.',
  keyword: 'suplimente pentru febră musculară',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:ce-arata-studiile:suplimente-febra-musculara'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente pentru febră musculară au dovezi?', 'Magneziu pentru febră musculară: ajută?', 'Creatina ajută la febră musculară?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'scapi de', 'scapă de', 'previn', 'combate', 'repar', 'accelereaz', 'regenere', 'acid lactic', ' lei'], ['scapi', 'scapă', 'previn', 'cel mai bun', 'combate', 'repar']);
