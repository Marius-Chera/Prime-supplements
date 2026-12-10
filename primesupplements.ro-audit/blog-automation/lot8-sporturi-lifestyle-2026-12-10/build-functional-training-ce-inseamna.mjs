// Lotul 8 (10.12.2026), nr. 15: functional-training-ce-inseamna.
// Căutări: functional training ce înseamnă · functional training class. Unghi: ce înseamnă, exemple de exerciții, pentru cine, ce arată
//   studiile (cu limite), ce mănânci; Prime Whey, creatină.
// Dubluri verificate (Admin API, 10.12): handle inexistent; niciun articol cu „funcțional”/„functional” în titlu.
//   Apropiate, doar legate: suplimente-pentru-crossfit, suplimente-pentru-forta, suplimente-pentru-calisthenics (lot 7).
//   Lotul 8 nr. 14 (HIIT) se scrie în paralel: aici HIIT apare doar ca diferență, într-o frază. Fără săli, cluburi sau mărci de clase.
// Fapte de produs (Admin API în citire, 10.12.2026; ACTIVE, cu stoc):
//   prime-whey-1000g (465): 30 g cu 150–200 ml apă sau lapte, 1–4 porții/zi; 24,4 g proteine, 120,6 kcal (Blueberry Vanilla); 33 de porții.
//   creatina-creapure (134): un singur ingredient; porție 5 g; 3–5 g/zi; 300 g = 60 porții, 500 g = 100; nu sub 18 ani, sarcină, alăptare.
// Mențiuni (Reg. 432/2012): proteinele (creșterea / menținerea masei musculare); creatina (3 g/zi, adulți, mare intensitate).
// Studii verificate azi cu esummary + efetch (rezumat citit): 28752947 (Rezende Barbosa 2018: antrenament „după imitarea gesturilor din
//   activitățile zilnice”; 5 studii; dovezi de calitate foarte slabă pe parametrii cardiorespiratori), 30087252 (Feito 2018: HIFT = mișcări
//   funcționale, cu mai multe articulații, adaptabile la orice nivel), 33303848 (Wilke 2020: 17 lucrări; HIFT vs fără exerciții: rezistență
//   SMD 0,42, forță 0,60, echilibru fără efect; similar cu antrenamentul de anduranță), 39930392 (Wang 2025: 19 studii, 911 persoane sănătoase;
//   efecte pozitive la forță, putere, viteză, rezistență, agilitate; flexibilitatea fără efect semnificativ), 35278328 (Knapik 2022: 28 de
//   studii, 11.089 participanți; 4,3 accidentări/1000 h; umăr 26%, spate 26%, genunchi 14%). Din bibliotecă: 28642676 (Jäger 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  'Functional training înseamnă antrenament cu mișcări care seamănă cu cele din viața de zi cu zi: ghemuit, ridicat de jos, împins, tras, cărat, rotit.',
  'Se lucrează mai ales cu greutatea corpului, gantere, kettlebell, benzi elastice sau mingi medicinale, des în circuit.',
  `În varianta intensă, studiile au găsit câștiguri de forță și rezistență față de lipsa exercițiilor (${pubmed('33303848', 'Wilke și Mohr, 2020')}).`,
  'Ce mănânci e simplu: proteine împărțite în zi și, opțional, creatină 3–5 g pe zi, dacă antrenamentul e intens.',
]);

const BODY = `<p><strong>Functional training înseamnă antrenament cu mișcări care seamănă cu cele din viața de zi cu zi: te ghemuiești, ridici de jos, împingi, tragi, cari și te rotești, de obicei cu mai multe articulații deodată. Se face cu greutatea corpului, gantere, kettlebell sau benzi elastice și se potrivește începătorilor, celor mai în vârstă și sportivilor.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Nu vindem echipament de sală; la partea de alimentație dăm exemple cu produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Functional training: ce înseamnă</a></li>
  <li><a href="#exercitii">Exerciții de bază</a></li>
  <li><a href="#clasa">Cum arată o clasă de functional training</a></li>
  <li><a href="#ce-arata-studiile">Ce arată studiile, cu limite</a></li>
  <li><a href="#pentru-cine">Pentru cine e și cum începi</a></li>
  <li><a href="#ce-mananci">Ce mănânci și ce suplimente au sens</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Functional training: ce înseamnă</h2>
<p>Functional training este un mod de antrenament construit din mișcări care imită gesturile din activitățile zilnice, nu din exerciții care izolează un singur mușchi. O recenzie sistematică îl descrie exact așa: antrenament pregătit pornind de la imitarea gesturilor din viața de zi cu zi (${pubmed('28752947', 'Rezende Barbosa și colab., 2018')}).</p>
<p>Varianta intensă are și un nume în cercetare: antrenament funcțional de mare intensitate. O lucrare care a propus definiția îl descrie ca mișcări funcționale cu mai multe articulații, adaptabile la orice nivel, care pun la lucru mai mulți mușchi decât exercițiile clasice. Îl deosebește de HIIT, unde repetați reprize scurte de efort cu pauze fixe (${pubmed('30087252', 'Feito și colab., 2018')}).</p>
<p>Practic, același exercițiu poate fi „funcțional” sau nu, după scop: genuflexiunea cu gantera ținută la piept seamănă cu ridicatul unui copil sau al unei sacoșe de jos; extensiile de genunchi la aparat nu seamănă cu nimic din viața de zi cu zi.</p>

<h2 id="exercitii">Exerciții de bază</h2>
<p>Exercițiile de bază din functional training acoperă câteva tipare de mișcare, nu grupe musculare. Un program bun le are pe toate, în fiecare săptămână.</p>
${table(['Tiparul de mișcare', 'Exemple de exerciții', 'Gestul de zi cu zi'], [
  ['Ghemuit', 'genuflexiune cu greutatea corpului sau cu gantera la piept', 'te așezi și te ridici de pe scaun'],
  ['Ridicat de jos', 'îndreptări cu kettlebell, balans cu kettlebell', 'ridici o ladă sau un copil'],
  ['Fandare', 'fandări înainte, înapoi, urcări pe treaptă', 'urci scări, cobori o pantă'],
  ['Împins', 'flotări, împins cu gantere, aruncări cu mingea medicinală', 'împingi o ușă grea, ridici bagajul în raft'],
  ['Tras', 'ramat cu banda elastică, tracțiuni asistate', 'tragi o ușă, ridici ceva spre tine'],
  ['Cărat', 'mers cu câte o ganteră în fiecare mână', 'cari sacoșele de la magazin'],
  ['Rotire și stabilitate', 'planșe, rotiri cu banda elastică', 'te întorci cu ceva greu în mâini'],
])}

${productBox(WHEY, 'Proteină din zer: o porție de 30 g are 24,4 g de proteine și 120,6 kcal (aroma Blueberry Vanilla). Eticheta recomandă 1–4 porții pe zi, după necesarul proteic.', 'Vezi Prime Whey')}

<h2 id="clasa">Cum arată o clasă de functional training</h2>
<p>O clasă de functional training durează de obicei 45–60 de minute și are trei părți: încălzire, partea principală, adesea în circuit, și revenire. Antrenorul arată fiecare exercițiu și variantele lui mai ușoare și mai grele.</p>
<ul>
  <li><strong>Încălzire, 10 minute:</strong> mobilitate pentru șold, umeri și glezne, plus câteva repetări ușoare din exercițiile zilei.</li>
  <li><strong>Partea principală, 25–35 de minute:</strong> un circuit de 4–6 exerciții, de exemplu 40 de secunde lucru și 20 de secunde pauză, repetat de 3–4 ori.</li>
  <li><strong>Revenire, 5–10 minute:</strong> mers ușor și întinderi.</li>
</ul>
<p>Dacă la tine în oraș clasa poartă alt nume, uită-te la conținut: exerciții cu mai multe articulații, făcute în circuit, cu greutăți mici sau medii. Antrenamentele de tip CrossFit seamănă, dar sunt de obicei mai intense; despre ele, în <a href="/blogs/news/suplimente-pentru-crossfit">suplimente pentru CrossFit</a>.</p>

<h2 id="ce-arata-studiile">Ce arată studiile, cu limite</h2>
<p>Studiile arată câștiguri de forță și de rezistență după antrenamentul funcțional intens, comparat cu lipsa exercițiilor (${pubmed('33303848', 'Wilke și Mohr, 2020')}), dar dovezile sunt încă puține. Iată ce au găsit recenziile, pe rând.</p>
<ul>
  <li><strong>Forță și rezistență.</strong> O meta-analiză cu 17 lucrări a găsit efecte mici spre moderate la rezistență și forță față de grupurile fără exerciții, fără efect la echilibru; la rezistență, rezultatele au fost asemănătoare cu cele ale antrenamentului clasic de anduranță (${pubmed('33303848', 'Wilke și Mohr, 2020')}).</li>
  <li><strong>Mai multe calități.</strong> O meta-analiză din 2025, cu 19 studii și 911 persoane sănătoase, a găsit efecte pozitive la forță, putere, viteză, rezistență și agilitate; la flexibilitate, efectul nu a fost semnificativ (${pubmed('39930392', 'Wang și colab., 2025')}).</li>
  <li><strong>Inimă și plămâni.</strong> O recenzie pe 5 studii controlate a găsit dovezi de calitate foarte slabă că antrenamentul funcțional ar fi mai bun decât alte metode pentru parametrii cardiorespiratori (${pubmed('28752947', 'Rezende Barbosa și colab., 2018')}).</li>
  <li><strong>Accidentări.</strong> O meta-analiză cu 28 de studii și 11.089 de participanți, la varianta intensă, a găsit în medie 4,3 accidentări la 1000 de ore de antrenament; cel mai des la umăr și spate, câte 26% din cazuri, apoi la genunchi, 14% (${pubmed('35278328', 'Knapik, 2022')}).</li>
</ul>
<p>Pe scurt: este un mod bun de a te antrena, nu unul magic. Tehnica și creșterea treptată a greutăților contează mai mult decât numele clasei.</p>

<h2 id="pentru-cine">Pentru cine e și cum începi</h2>
<p>Functional training este potrivit pentru aproape oricine, pentru că fiecare exercițiu are o variantă mai ușoară. Contează cine îl conduce și cât de repede crești intensitatea.</p>
<ul>
  <li><strong>Începători:</strong> 2–3 sesiuni pe săptămână, cu greutăți mici, până când tehnica e stabilă.</li>
  <li><strong>Persoane mai în vârstă:</strong> exercițiile de ridicat de pe scaun, urcat pe treaptă și cărat au sens practic; cu o afecțiune sau după o operație, întrebi întâi medicul.</li>
  <li><strong>Sportivi:</strong> ca parte din pregătire, alături de antrenamentul de forță clasic, nu în locul lui. Pentru forța maximă, vezi <a href="/blogs/news/suplimente-pentru-forta">suplimente pentru forță</a>.</li>
</ul>

<h2 id="ce-mananci">Ce mănânci și ce suplimente au sens</h2>
<p>Pentru functional training îți ajung mesele obișnuite, cu proteine împărțite în zi; suplimentele vin după. Poziția ISSN despre proteine recomandă 1,4–2,0 g pe kg corp pe zi pentru cei care se antrenează, în porții de 20–40 g la 3–4 ore (${pubmed('28642676', 'Jäger și colab., 2017')}). La 70 kg, asta înseamnă 98–140 g de proteine pe zi (calcul aproximativ).</p>
<p>Dacă nu ajungi la necesar din mâncare, o porție de <a href="/products/prime-whey-1000g">Prime Whey</a> aduce 24,4 g de proteine. Din ${REG}: „Proteinele contribuie la creșterea masei musculare” și „Proteinele contribuie la menținerea masei musculare”. Toate variantele sunt în colecția <a href="/collections/pudra-proteica">Proteine</a>, iar momentul shake-ului îl discutăm în <a href="/blogs/news/cand-se-ia-proteina">când se ia proteina</a>.</p>
<p>Creatina are sens doar dacă antrenamentul tău are eforturi scurte și intense, repetate. Mențiunea autorizată spune: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, cu efect la 3 g pe zi, la adulți (${REG}). Pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a>: porție de 5 g, 3–5 g pe zi; nu se recomandă sub 18 ani, în sarcină și alăptare.</p>

${productBox(CREA, 'Un singur ingredient: creatină monohidrată Creapure®. Porție de 5 g; doza zilnică recomandată pe etichetă: 3–5 g. Nu se recomandă sub 18 ani.', 'Vezi creatina Creapure®')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce înseamnă functional training?</h3>
<p>Înseamnă antrenament cu mișcări care seamănă cu cele din viața de zi cu zi: ghemuit, ridicat de jos, împins, tras, cărat și rotit. Exercițiile folosesc mai multe articulații deodată, cu greutatea corpului sau cu greutăți mici și medii.</p>
<h3>Ce exerciții sunt în functional training?</h3>
<p>Genuflexiuni, fandări, îndreptări și balansuri cu kettlebell, flotări, ramat cu banda elastică, mers cu gantere în mâini și planșe. Se fac des în circuit, cu pauze scurte.</p>
<h3>Functional training e bun pentru începători?</h3>
<p>Da, dacă începi cu variantele ușoare și înveți tehnica înainte să crești greutatea. 2–3 sesiuni pe săptămână sunt suficiente la început.</p>
<h3>Cum arată o clasă de functional training?</h3>
<p>De obicei 45–60 de minute: încălzire, un circuit de 4–6 exerciții repetat de câteva ori și revenire. Antrenorul arată variante mai ușoare și mai grele pentru fiecare exercițiu.</p>
<h3>Functional training sau sală clasică?</h3>
<p>Nu trebuie să alegi: sala clasică e mai bună pentru forța maximă și masa musculară, iar antrenamentul funcțional pentru mișcările combinate și condiția generală. Multe programe le folosesc pe amândouă.</p>`;

const SOURCES = sources([
  src('Rezende Barbosa MPDC și colab. Effectiveness of functional training on cardiorespiratory parameters: a systematic review and meta-analysis of randomized controlled trials. Clin Physiol Funct Imaging. 2018;38(4):539-546.', '28752947', '10.1111/cpf.12445'),
  src('Feito Y și colab. High-Intensity Functional Training (HIFT): Definition and Research Implications for Improved Fitness. Sports (Basel). 2018;6(3):76.', '30087252', '10.3390/sports6030076'),
  src('Wilke J, Mohr L. Chronic effects of high-intensity functional training on motor function: a systematic review with multilevel meta-analysis. Sci Rep. 2020;10(1):21680.', '33303848', '10.1038/s41598-020-78615-5'),
  src('Wang X și colab. Effects of high-intensity functional training on physical fitness in healthy individuals: a systematic review with meta-analysis. BMC Public Health. 2025;25(1):528.', '39930392', '10.1186/s12889-025-21538-5'),
  src('Knapik JJ. Injuries During High-Intensity Functional Training: Systematic Review and Meta-Analysis. J Spec Oper Med. 2022;22(1):121-129.', '35278328', '10.55460/G29P-I0AU'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-pentru-crossfit', title: 'Suplimente pentru CrossFit: ce are sens și ce arată studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-franghii-cluster-shaker-2.jpg?v=1796918141', summary: 'Creatină, proteină și când au rost carbohidrații în băutură.' },
  { handle: 'suplimente-pentru-forta', title: 'Suplimente pentru forță: ce are dovezi și ce nu', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-kettlebell-prime-whey_f89447f1-d502-459f-8f8d-355f57bd2c30.jpg?v=1796917958', summary: 'Creatina și proteina au cele mai multe dovezi; restul adaugă puțin.' },
]);

const META = {
  handle: 'functional-training-ce-inseamna',
  title: 'Functional training: ce înseamnă, exerciții și pentru cine e',
  seoTitle: 'Functional training: ce înseamnă și ce exerciții are',
  seoDesc: 'Functional training înseamnă mișcări din viața de zi cu zi: ghemuit, ridicat, împins, tras, cărat. Exerciții, cum arată o clasă și ce arată studiile.',
  summary: 'Functional training înseamnă antrenament cu mișcări care seamănă cu cele din viața de zi cu zi: ghemuit, ridicat de jos, împins, tras, cărat și rotit, cu mai multe articulații deodată. Se potrivește începătorilor, celor mai în vârstă și sportivilor, iar în varianta intensă studiile au găsit câștiguri de forță și rezistență.',
  keyword: 'functional training',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:altele:functional-training'],
  imageAlt: 'Sportiv cu benzi elastice pe plajă, la un antrenament funcțional în aer liber',
  intrebariRadar: ['Ce înseamnă functional training?', 'Cum arată o clasă de functional training?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'energie', 'sursă de', 'arde', 'refacere'], ['garantat', 'slăb', 'energie', 'arde']);
