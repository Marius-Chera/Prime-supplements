// Lotul 6 (7.12.2026), N11: articol NOU „L-carnitină lichidă sau capsule” (seo/RADAR-AI-PANEL-ACOPERIRE-2026-12-07.md, secțiunea 3).
// Întrebări din panel: „Ce L-carnitină este bună?”, „L-carnitină lichidă sau capsule”. Absoarbe calendarul nr. 74 (tartrat sau bază).
// NU dublează: l-carnitina-pentru-cine-este-potrivita (ce este, cui i se potrivește, meta-analize, precauții) și cum-se-ia-l-carnitina (doză, etichetă).
//   Aici e doar alegerea formei: capsulă simplă, shot lichid, capsulă combinată. Fără niciun efect promis (L-carnitina nu are mențiuni în UE).
// Fapte de produs, Admin API (citire) 7.12.2026, toate ACTIVE:
//   l-carnitine-1000-80-caps: 1000 mg tartrat de L-carnitină/capsulă, 80 capsule (98 g), o porție = o capsulă, cu apă, de preferat cu 30 min înainte
//     de antrenament; capsulă din gelatină; fără cafeină în lista de ingrediente; nu sub 18 ani. Pagina NU dă cantitatea de L-carnitină propriu-zisă.
//   fat-burning-booster: fiolă 25 ml = 4000 mg L-carnitină, 250 mg extract ceai verde (75 mg catechine, 17,5 mg cafeină), 150 mg extract cafea verde,
//     100 mg cafeină anhidră (total 117,5 mg cafeină), 40 µg crom (100% VNR); Forest Fruits; îndulcitori, conservanți; bucată sau cutie 20 fiole;
//     nu pe stomacul gol; nu în aceeași zi cu alte produse cu ceai verde; nu cu alte surse de cafeină; nu în aceeași zi cu Thermo Core.
//   thermo-core-120-caps: porție 3 capsule = 1125 mg L-carnitină, 618 mg extract ceai verde (49 mg cafeină), 45 mg sinefrină, 50 µg crom (125% VNR); 40 porții.
// Studii verificate azi (esummary + efetch abstract): 12908852 (Evans & Fornasini 2003: doze orale 1–6 g, biodisponibilitate 5–18%; din dietă până la 75%),
//   15830915 (Eder 2005: purcei, 40 mg/kg; sărurile, inclusiv tartratul, la fel de biodisponibile ca L-carnitina bază; esterii mai puțin; tartratul mai rapid
//   în primele 3,5 h). Din bibliotecă (SURSE-PUBMED.md): 16901595 (Hathcock & Shao 2006: dovezi solide de siguranță până la 2000 mg/zi).
// Neverificat / lăsat pe dinafară: procentul de L-carnitină din tartrat (articolul cum-se-ia-l-carnitina scrie „aproximativ 68%”, pagina produsului nu dă cifra);
//   numărul maxim de capsule sau fiole pe zi (pe pagini scrie doar „conform etichetei”).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CAPS = { handle: 'l-carnitine-1000-80-caps', title: 'L-carnitină 1000 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_LCARNITINE_80caps_front.jpg?v=1794828862' };
const SHOT = { handle: 'fat-burning-booster', title: 'Fat Burning Booster Shot – fiole de 25 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_FATBURNING_forestfruit_25ml_front.jpg?v=1794828907' };

const SHORT = shortBox([
  'Forma (lichid sau capsulă) schimbă doza pe porție, gustul și ce alte ingrediente primești, nu substanța: L-carnitina este aceeași.',
  'La noi: capsula are 1000 mg de tartrat de L-carnitină și nimic altceva activ; fiola lichidă de 25 ml are 4000 mg de L-carnitină și 117,5 mg de cafeină.',
  `Nu am găsit un studiu pe oameni care să arate că lichidul se absoarbe mai bine decât capsula; din dozele de supliment se absoarbe oricum o parte mică, de 5–18% (${pubmed('12908852', 'Evans și Fornasini, 2003')}).`,
  'L-carnitina nu are nicio mențiune de sănătate autorizată în UE, deci alegi după etichetă, nu după promisiuni.',
]);

const BODY = `<p><strong>L-carnitina lichidă și cea în capsule conțin aceeași substanță; diferă doza pe porție, gustul și ingredientele adăugate. Capsula simplă îți dă L-carnitina singură, fără cafeină. Lichidul, în fiole de o doză, are mai multă L-carnitină pe porție și vine des cu cafeină, îndulcitori și arome. Alegi după toleranța la cafeină și după cum îți e mai ușor s-o iei.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice L-carnitină.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">L-carnitină lichidă sau capsule: răspunsul scurt</a></li>
  <li><a href="#forme">Cele trei forme, cu cifrele de pe etichetă</a></li>
  <li><a href="#absorbtie">Se absoarbe mai bine L-carnitina lichidă?</a></li>
  <li><a href="#tartrat">Tartrat sau L-carnitină simplă: ce scrie pe etichetă</a></li>
  <li><a href="#cafeina">Ce mai vine la pachet: cafeină, ceai verde, sinefrină</a></li>
  <li><a href="#cum-alegi">Ce L-carnitină este bună: cinci lucruri de verificat</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">L-carnitină lichidă sau capsule: răspunsul scurt</h2>
<p>Alegi capsulele dacă vrei L-carnitina singură și fără cafeină, iar lichidul dacă preferi o doză gata măsurată, cu gust, și tolerezi cafeina. Niciuna dintre forme nu e „mai puternică” prin ea însăși: contează ce scrie în tabelul de pe etichetă.</p>
<ul>
  <li><strong>Capsule:</strong> fără gust, ușor de luat cu tine, doză mică și fixă pe capsulă. La <a href="/products/l-carnitine-1000-80-caps">L-carnitină 1000</a>, o capsulă are 1000 mg de tartrat de L-carnitină.</li>
  <li><strong>Lichid (shot):</strong> o fiolă este o porție, o bei direct. La <a href="/products/fat-burning-booster">Fat Burning Booster Shot</a>, fiola de 25 ml are 4000 mg de L-carnitină, plus cafeină și extracte din plante.</li>
  <li><strong>Capsule combinate:</strong> L-carnitină împreună cu extracte și stimulente, în aceeași capsulă.</li>
</ul>
<p>Ce este L-carnitina, cui i se potrivește și ce au găsit meta-analizele am scris separat, în <a href="/blogs/news/l-carnitina-pentru-cine-este-potrivita">L-carnitina: ce este și pentru cine e potrivită</a>. Aici rămânem la formă.</p>

${productBox(CAPS, 'Capsule cu un singur ingredient activ: 1000 mg de tartrat de L-carnitină pe capsulă, 80 de capsule în flacon. Fără cafeină în lista de ingrediente.', 'Vezi L-carnitină 1000')}

<h2 id="forme">Cele trei forme, cu cifrele de pe etichetă</h2>
<p>Diferența reală dintre forme se vede când pui etichetele una lângă alta: cantitatea de L-carnitină pe porție, cafeina și restul listei de ingrediente. Mai jos sunt cele trei produse ale noastre cu L-carnitină, cu valorile din tabelele lor.</p>
${table(['Ce compari', 'L-carnitină 1000 (capsule)', 'Fat Burning Booster Shot (lichid)', 'Thermo Core (capsule combinate)'], [
  ['Porția', 'o capsulă', 'o fiolă de 25 ml', '3 capsule'],
  ['L-carnitină pe porție', '1000 mg tartrat de L-carnitină', '4000 mg L-carnitină', '1125 mg L-carnitină'],
  ['Cafeină pe porție', 'nu apare în lista de ingrediente', '117,5 mg (100 mg cafeină anhidră + 17,5 mg din ceai verde)', '49 mg, din extractul de ceai verde'],
  ['Alte ingrediente active', 'niciunul', 'extract de ceai verde 250 mg, extract de cafea verde 150 mg, crom 40 µg', 'extract de ceai verde 618 mg, sinefrină 45 mg, bioflavonoide din citrice, extract de zmeură, piper negru, crom 50 µg'],
  ['Gust și adaosuri', 'fără gust; capsulă din gelatină', 'aromă Forest Fruits, îndulcitori, conservanți', 'fără gust; capsulă din gelatină'],
  ['Porții în ambalaj', '80', '1 (fiolă) sau 20 (cutie)', '40'],
  ['Pe stomacul gol', 'eticheta nu interzice', 'nu, conține ceai verde', 'nu, conține ceai verde'],
])}

<h2 id="absorbtie">Se absoarbe mai bine L-carnitina lichidă?</h2>
<p>Nu există o dovadă solidă că da: nu am găsit nicio comparație directă, pe oameni, între aceeași doză de L-carnitină luată ca lichid și ca capsulă. Afirmația „lichidul se absoarbe mai repede” apare des în reclame, dar noi nu o putem susține cu o sursă.</p>
<p>Ce se știe este că din dozele de supliment se absoarbe puțin, indiferent de formă. O recenzie de farmacocinetică arată că, după doze orale de 1–6 g, biodisponibilitatea este de 5–18%, în timp ce L-carnitina din mâncare se absoarbe în proporție de până la 75% (${pubmed('12908852', 'Evans și Fornasini, 2003')}). Cu alte cuvinte, o doză mai mare pe etichetă nu înseamnă proporțional mai multă L-carnitină ajunsă în sânge.</p>

<h2 id="tartrat">Tartrat sau L-carnitină simplă: ce scrie pe etichetă</h2>
<p>Tartratul de L-carnitină este o sare: L-carnitină legată de acid tartric, formă stabilă ca pulbere, folosită de obicei în capsule. Lichidele folosesc de obicei L-carnitina ca atare, dizolvată în apă.</p>
<p>Consecința practică: 1000 mg de tartrat nu înseamnă 1000 mg de L-carnitină, pentru că o parte din greutate este acidul tartric. De aceea flaconul declară separat tartratul și L-carnitina propriu-zisă. Când compari două produse, compară rândul „L-carnitină”, nu rândul cu sarea.</p>
<p>Despre absorbție, singura comparație directă pe care am găsit-o este pe animale. Într-un studiu pe purcei care au primit aceeași cantitate de L-carnitină din compuși diferiți, sărurile, inclusiv tartratul, au avut o biodisponibilitate asemănătoare cu a L-carnitinei simple, iar tartratul a părut să se absoarbă mai repede în primele ore (${pubmed('15830915', 'Eder și colab., 2005')}). Limita e evidentă: sunt purcei, nu oameni, și o singură doză.</p>
<p>Cum citești restul etichetei și cum iei capsula am explicat în ghidul <a href="/blogs/news/cum-se-ia-l-carnitina">cum se ia L-carnitina</a>.</p>

<h2 id="cafeina">Ce mai vine la pachet: cafeină, ceai verde, sinefrină</h2>
<p>La lichide și la capsulele combinate, L-carnitina vine rar singură, iar ingredientele adăugate decid cine poate lua produsul și când. La capsula simplă nu ai această grijă.</p>
<ul>
  <li><strong>Cafeina.</strong> O fiolă Fat Burning Booster are 117,5 mg, iar eticheta o marchează „Conținut ridicat de cafeină”. O aduni cu cafeaua și cu orice altă sursă din zi; reperul folosit de EFSA pentru adulții sănătoși este de cel mult 400 mg pe zi din toate sursele.</li>
  <li><strong>Extractul de ceai verde.</strong> Produsele care îl conțin nu se iau pe stomacul gol și nu se combină în aceeași zi cu alte produse cu ceai verde. De aceea shotul și Thermo Core nu se iau în aceeași zi.</li>
  <li><strong>Sinefrina.</strong> Apare în Thermo Core (45 mg pe porție), nu în shot și nu în capsula simplă.</li>
  <li><strong>Îndulcitorii și conservanții.</strong> Lichidul are sucraloză, acesulfam de potasiu, sorbat de potasiu și benzoat de sodiu; capsula nu are.</li>
</ul>
<p>Produsele cu cafeină nu se recomandă persoanelor sub 18 ani, femeilor însărcinate sau care alăptează și celor sensibili la cafeină. Detaliile sunt în articolul despre <a href="/blogs/news/arzatoare-de-grasimi-efecte-secundare">suplimentele cu cafeină și sinefrină și efectele lor nedorite</a>.</p>

<h2 id="cum-alegi">Ce L-carnitină este bună: cinci lucruri de verificat</h2>
<p>O L-carnitină bună este una care declară clar forma și cantitatea pe porție, nu ascunde doza într-un amestec și îți spune deschis câtă cafeină are. Restul ține de tine.</p>
<ol>
  <li><strong>Forma și cantitatea, pe rând separat:</strong> tartrat sau L-carnitină, în miligrame pe porție.</li>
  <li><strong>Fără „amestec proprietar”:</strong> fiecare ingredient are cantitatea lui în tabel.</li>
  <li><strong>Cafeina declarată în miligrame,</strong> cu atenționarea cerută de lege.</li>
  <li><strong>Doza totală din zi.</strong> O evaluare de siguranță a găsit dovezi solide până la 2000 mg de L-carnitină pe zi; peste acest nivel, datele pe termen lung nu au fost suficiente pentru o concluzie (${pubmed('16901595', 'Hathcock și Shao, 2006')}). Fiola noastră are 4000 mg, deci rămâi strict la modul de administrare de pe cutie și nu o combini cu alte produse cu L-carnitină.</li>
  <li><strong>Fără promisiuni.</strong> În ${REG} nu există nicio mențiune de sănătate autorizată pentru L-carnitină. O etichetă care promite un efect anume spune ceva ce legea nu permite.</li>
</ol>
<p>Toate cele trei produse sunt în categoria <a href="/collections/arzator-de-grasimi">capsule și shoturi cu L-carnitină</a>.</p>

${productBox(SHOT, 'Forma lichidă: fiolă de 25 ml cu 4000 mg L-carnitină, 117,5 mg cafeină, extract de ceai verde și crom. Aromă Forest Fruits. Nu se bea pe stomacul gol.', 'Vezi shotul cu L-carnitină')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce L-carnitină este bună?</h3>
<p>Una care scrie clar forma (tartrat sau L-carnitină), cantitatea pe porție și cafeina, fără amestecuri cu doze ascunse. L-carnitina nu are mențiuni de sănătate autorizate în UE, așa că nu există o variantă „mai eficientă” dovedită; alegi după etichetă și după ce tolerezi.</p>
<h3>L-carnitină lichidă sau capsule?</h3>
<p>Capsule, dacă vrei L-carnitina singură, fără cafeină și fără gust. Lichidă, dacă preferi o doză gata măsurată și tolerezi cafeina și îndulcitorii. Substanța este aceeași; diferă doza pe porție și ingredientele adăugate.</p>
<h3>Se absoarbe mai repede L-carnitina lichidă?</h3>
<p>Nu am găsit un studiu pe oameni care să compare direct lichidul cu capsula. Se știe doar că din dozele de supliment de 1–6 g se absoarbe 5–18% (${pubmed('12908852', 'Evans și Fornasini, 2003')}), indiferent de formă.</p>
<h3>Pot lua shotul și capsulele în aceeași zi?</h3>
<p>Shotul și Thermo Core nu se iau în aceeași zi, pentru că amândouă conțin cafeină și extract de ceai verde. Nici shotul cu capsula simplă nu are rost: o fiolă are deja 4000 mg de L-carnitină, iar carnitina din toate produsele se adună.</p>
<h3>L-carnitina are cafeină?</h3>
<p>L-carnitina în sine, nu. Cafeina vine din formulă: capsula L-carnitină 1000 nu are cafeină în lista de ingrediente, fiola are 117,5 mg, iar o porție de Thermo Core are 49 mg.</p>`;

const SOURCES = sources([
  src('Evans AM, Fornasini G. Pharmacokinetics of L-carnitine. Clin Pharmacokinet. 2003;42(11):941-67.', '12908852', '10.2165/00003088-200342110-00002'),
  src('Eder K și colab. Free and total carnitine concentrations in pig plasma after oral ingestion of various L-carnitine compounds. Int J Vitam Nutr Res. 2005;75(1):3-9.', '15830915', '10.1024/0300-9831.75.1.3'),
  src('Hathcock JN, Shao A. Risk assessment for carnitine. Regul Toxicol Pharmacol. 2006;46(1):23-8.', '16901595', '10.1016/j.yrtph.2006.06.007'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'l-carnitina-pentru-cine-este-potrivita', title: 'L-carnitina: ce este, pentru cine e potrivită și cum o iei', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-l-carnitine-pareri-l-carnitine-1000-80-caps-1781516476089.png?v=1792124515', summary: 'Ce este L-carnitina, cui i se potrivește, ce au găsit meta-analizele și când întrebi medicul.' },
  { handle: 'cum-se-ia-l-carnitina', title: 'Cum se ia L-carnitina: doza pe zi și cum citești eticheta', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-3-6-9-l-carnitine-1000-80-caps-1786638681227.png?v=1792131030', summary: 'O capsulă, cu apă, înainte de antrenament, și cum descifrezi forma de pe etichetă.' },
]);

const META = {
  handle: 'l-carnitina-lichida-sau-capsule',
  title: 'L-carnitină lichidă sau capsule: cum alegi forma potrivită',
  seoTitle: 'L-carnitină lichidă sau capsule: cum alegi forma',
  seoDesc: 'L-carnitină lichidă sau capsule: ce diferă la doză, cafeină și ingrediente, ce arată studiile despre absorbție și cifrele de pe etichetele noastre.',
  summary: 'L-carnitina lichidă și cea în capsule conțin aceeași substanță; diferă doza pe porție, gustul și ingredientele adăugate. Capsula simplă are 1000 mg de tartrat de L-carnitină, fără cafeină; fiola lichidă de 25 ml are 4000 mg de L-carnitină și 117,5 mg de cafeină. Nu există o dovadă pe oameni că lichidul se absoarbe mai bine.',
  keyword: 'l-carnitină lichidă sau capsule',
  tags: ['Arzătoare de grăsimi', 'hub:arzator-de-grasimi', 'intent:cum-alegi:l-carnitina-lichida-sau-capsule'],
  imageAlt: '',
  intrebariRadar: ['Ce L-carnitină este bună?', 'L-carnitină lichidă sau capsule'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['topește', 'grăsimi', 'kilograme', 'metabolism'], ['grăsimi', 'mai eficient']);
