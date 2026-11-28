// Rescrierea articolului arzatoare-de-grasimi-efecte-secundare (29.11.2026), aprobată de Marius („Da, următoarele 5”).
// Problema: textul vechi prezenta L-carnitina și Fat Burning Booster ca produse pentru slăbit („ardere a grăsimilor”, termogeneză,
// „transformare corporală”, „rezultate în 4–6 săptămâni”), contrar regulilor UE de mențiuni.
// Unghi nou: siguranța suplimentelor cu cafeină și sinefrină – efecte nedorite posibile, limitele EFSA pentru cafeină,
// cine nu le ia, combinații de evitat, cum citești eticheta. Doza și ora sunt în cum-se-ia-arzatorul-de-grasimi (link, fără dublură).
// Spre acest articol duc 2 redirecturi de la articole despre arzătoare ascunse, deci răspunde și la „efecte secundare arzătoare de grăsimi”.
// Fapte de produs: thermo-core-120-caps și fat-burning-booster (descriere + custom.ingrediente / detalii_produs), citite pe 29.11.
// Studii verificate cu esummary + efetch pe 29.11: 28438661, 28603504, 22991491, 29047215, 16164886, 24235903; EFSA 2015 prin doi.
// Handle-ul, data și imaginea rămân; imaginea e o poză AI cu un flacon inventat („Hotecty”) → se schimbă doar textul alternativ.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'thermo-core-120-caps', title: 'Thermo Core – 120 capsule cu L-carnitină și ceai verde', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_THERMOCORE_fatburner_120caps_front.jpg?v=1794828861' };
const EUR_CEAI = '<a href="https://eur-lex.europa.eu/eli/reg/2022/2340/oj" rel="noopener">Regulamentul (UE) 2022/2340</a>';
const EUR_1169 = '<a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" rel="noopener">Regulamentul (UE) nr. 1169/2011</a>';
const EFSA = '<a href="https://doi.org/10.2903/j.efsa.2015.4102" rel="noopener">EFSA, 2015</a>';

const META = {
  handle: 'arzatoare-de-grasimi-efecte-secundare',
  id: 'gid://shopify/Article/1023859589495',
  title: 'Suplimente cu cafeină și sinefrină: efecte secundare',
  seoTitle: 'Suplimente cu cafeină și sinefrină: efecte secundare',
  seoDesc: 'Suplimente cu cafeină și sinefrină: ce efecte nedorite pot apărea, limitele EFSA pentru cafeină, cine nu le ia și ce combinații eviți. Ghid de siguranță.',
  summary: 'Suplimentele cu cafeină și sinefrină pot da palpitații, neliniște, tremor, dureri de cap sau un somn mai slab, mai ales când aduni cafeina din mai multe surse. Pentru adulții sănătoși, EFSA consideră sigure până la 400 mg de cafeină pe zi și 200 mg într-o singură doză; în sarcină, alăptare, sub 18 ani sau cu afecțiuni ale inimii nu se recomandă.',
  keyword: 'suplimente cu cafeină și sinefrină efecte secundare',
  imageAlt: 'Flacon alb cu etichetă portocalie pe o masă albă, lângă un bol cu fructe și o broșură',
};

const SHORT = [
  'Efectele nedorite cele mai des descrise la cafeină sunt palpitațiile, neliniștea, tremorul, durerile de cap, somnul mai slab și disconfortul digestiv.',
  'EFSA consideră sigure pentru adulții sănătoși până la 400 mg de cafeină pe zi și până la 200 mg într-o singură doză, din toate sursele adunate.',
  'Nu se recomandă sub 18 ani, în sarcină, în alăptare și persoanelor sensibile la stimulente; cu afecțiuni ale inimii, tensiune mare sau medicamente, întâi medicul.',
];

const BODY = `<p><strong>Efectele secundare posibile ale unor suplimente cu cafeină și sinefrină sunt palpitațiile, neliniștea, tremorul, durerile de cap și un somn mai slab, mai ales când cafeina se adună din mai multe surse.</strong> Pentru adulții sănătoși, Autoritatea Europeană pentru Siguranța Alimentară (EFSA) consideră sigure până la 400 mg de cafeină pe zi. În sarcină, alăptare, sub 18 ani sau cu afecțiuni ale inimii nu se recomandă.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-contin">Ce conțin suplimentele cu cafeină și sinefrină</a></li>
  <li><a href="#efecte-posibile">Efecte secundare posibile</a></li>
  <li><a href="#limite-efsa">Limitele EFSA pentru cafeină</a></li>
  <li><a href="#sinefrina">Sinefrina împreună cu cafeina: ce s-a studiat</a></li>
  <li><a href="#cine-nu">Cine nu le ia</a></li>
  <li><a href="#combinatii">Combinații de evitat</a></li>
  <li><a href="#eticheta">Cum citești eticheta</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-contin">Ce conțin suplimentele cu cafeină și sinefrină</h2>
<p>Un supliment cu cafeină și sinefrină este un supliment alimentar cu două stimulente declarate pe etichetă per porție. Suplimentele vândute ca „arzătoare de grăsimi” conțin de obicei exact aceste două substanțe, uneori și extract de ceai verde sau de cafea verde.</p>
<p>Sinefrina este principalul alcaloid din fructul de portocal amar (<em>Citrus aurantium</em>). Efectele nedorite țin în primul rând de cantitatea totală de stimulente din zi, nu de numele produsului.</p>
${table(['Produs', 'Cafeină per porție', 'Sinefrină per porție', 'Ceai verde per porție'], [
  ['<a href="/products/thermo-core-120-caps">Thermo Core</a> (3 capsule)', '49 mg, toată din extractul de ceai verde', '45 mg', '618 mg extract (185 mg catechine)'],
  ['<a href="/products/fat-burning-booster">Fat Burning Booster</a> (o fiolă de 25 ml)', '117,5 mg (100 mg cafeină anhidră + 17,5 mg din ceai verde)', 'nu conține', '250 mg extract (75 mg catechine)'],
])}

<h2 id="efecte-posibile">Efecte secundare posibile</h2>
<p>Efectele secundare ale suplimentelor cu cafeină și sinefrină sunt, în general, efectele cafeinei în exces: inimă care bate repede, neliniște, tremor, dureri de cap și un somn mai slab.</p>
${table(['Ce poți simți', 'De unde vine de obicei', 'Ce faci'], [
  ['Palpitații, puls mai rapid', 'prea multă cafeină în aceeași zi, sensibilitate la stimulente', 'oprești produsul; dacă nu trece sau apar dureri în piept, mergi la medic'],
  ['Tensiune mai mare decât de obicei', 'cafeina în doze mari, mai ales împreună cu alte stimulente', 'oprești produsul și discuți cu medicul, mai ales dacă ai deja tensiune mare'],
  ['Neliniște, tremor, agitație', 'sensibilitate la cafeină sau o doză prea mare', 'nu mai iei în ziua respectivă; data viitoare, mai puțin decât porția'],
  ['Somn mai slab, adormi greu', 'cafeină luată după-amiaza sau seara', 'ultima porție cu cel puțin 6 ore înainte de culcare'],
  ['Greață, disconfort la stomac', 'produs luat pe stomacul gol (ceaiul verde are această atenționare)', 'iei porția doar după masă'],
])}
<p>Despre somn: într-un studiu controlat, 400 mg de cafeină luate chiar și cu 6 ore înainte de culcare au tulburat odihna de noapte față de placebo (${pubmed('24235903', 'Drake și colab., 2013')}).</p>

${productBox(P, 'Capsule cu L-carnitină, extract de ceai verde, sinefrină și crom. O porție de 3 capsule are 49 mg de cafeină și 45 mg de sinefrină; flaconul are 40 de porții.', 'Vezi produsul')}

<h2 id="limite-efsa">Limitele EFSA pentru cafeină</h2>
<p>Limitele EFSA pentru cafeină sunt reperul oficial din UE și se aplică la toată cafeina din zi: cafea, ceai, cola, băuturi energizante și suplimente, adunate.</p>
${table(['Cine', 'Reperul EFSA (din toate sursele)'], [
  ['Adulți sănătoși', 'până la 400 mg pe zi; până la 200 mg într-o singură doză'],
  ['Femei însărcinate', 'până la 200 mg pe zi'],
  ['Femei care alăptează', 'doze unice de 200 mg și un consum obișnuit de 200 mg pe zi nu ridică probleme pentru sugar'],
  ['Copii și adolescenți', 'până la 3 mg pe kilogram de corp pe zi'],
  ['Înainte de culcare', 'la unii adulți, chiar 100 mg pot întârzia adormirea și scurta somnul'],
])}
<p>Toate valorile din tabel sunt din opinia științifică EFSA despre siguranța cafeinei (${EFSA}). O recenzie sistematică a studiilor publicate între 2001 și 2015 a confirmat pragul de 400 mg pe zi pentru adulții sănătoși (${pubmed('28438661', 'Wikoff și colab., 2017')}).</p>
<p>Exemplu: o porție de Thermo Core (49 mg) plus o fiolă de Fat Burning Booster (117,5 mg) înseamnă 166,5 mg doar din suplimente, înainte de prima cafea. De aceea etichetele cer să nu le combini.</p>

<h2 id="sinefrina">Sinefrina împreună cu cafeina: ce s-a studiat</h2>
<p>Sinefrina singură, în dozele din suplimente, nu a crescut tensiunea în testele controlate de mai jos; grija principală rămâne cafeina și combinația cu alte stimulente.</p>
<ul>
  <li><strong>Recenzie din 2012:</strong> peste 20 de studii, pe circa 360 de persoane cu 10–53 mg de sinefrină pe zi, fără creșteri importante ale pulsului sau tensiunii; autorii cer studii mai lungi (${pubmed('22991491', 'Stohs și colab., 2012')}).</li>
  <li><strong>Studiu dublu-orb pe 16 persoane:</strong> 103 mg de sinefrină singură nu au crescut tensiunea sistolică sau pulsul; tensiunea sistolică a crescut doar în variantele cu 325–337 mg de cafeină, cu sau fără sinefrină; sinefrina adăugată nu a amplificat efectul (${pubmed('29047215', 'Ratamess și colab., 2018')}).</li>
  <li><strong>Studiu pe 10 adulți sănătoși:</strong> un supliment cu cafeină și alte stimulente a crescut tensiunea cu circa 9,6/9,1 mm Hg la 2 ore; 46,9 mg de sinefrină singură nu au crescut tensiunea, dar pulsul a fost mai mare cu 11,4 bătăi pe minut la 6 ore (${pubmed('16164886', 'Haller și colab., 2005')}).</li>
</ul>

<h2 id="cine-nu">Cine nu le ia</h2>
<p>Conform etichetei Thermo Core și regulilor UE pentru ceaiul verde, suplimentele cu cafeină și sinefrină nu se recomandă:</p>
<ul>
  <li>persoanelor sub 18 ani;</li>
  <li>femeilor însărcinate sau care alăptează;</li>
  <li>persoanelor sensibile la cafeină sau la alți stimulenți.</li>
</ul>
<p>Dacă ai hipertensiune, o afecțiune a inimii sau tulburări de ritm, anxietate, o altă afecțiune cronică sau urmezi un tratament, discută cu medicul înainte. O recenzie amplă numește aceleași grupuri vulnerabile: la ele, cafeina poate afecta inima și somnul (${pubmed('28603504', 'Temple și colab., 2017')}).</p>

<h2 id="combinatii">Combinații de evitat</h2>
<p>Cea mai frecventă cauză a efectelor nedorite este suma stimulentelor din aceeași zi. Evită în aceeași zi:</p>
<ul>
  <li><strong>Cafea, ceai negru sau verde, cola, băuturi energizante:</strong> toate adaugă cafeină.</li>
  <li><strong>Pre-workout-uri și shoturi cu cafeină:</strong> citește cafeina de pe eticheta fiecăruia.</li>
  <li><strong>Alte produse cu ceai verde în aceeași zi:</strong> ${EUR_CEAI} cere această atenționare și limita de 800 mg de galat de epigalocatechină pe zi.</li>
  <li><strong>Medicamente:</strong> unele interacționează cu cafeina sau cu stimulentele; întreabă medicul sau farmacistul înainte.</li>
</ul>
<p>La ce oră și cât timp se ia un astfel de supliment am explicat separat, în ghidul despre <a href="/blogs/news/cum-se-ia-arzatorul-de-grasimi">doza, momentul și durata unui supliment cu cafeină și sinefrină</a>.</p>

<h2 id="eticheta">Cum citești eticheta</h2>
<p>Eticheta îți spune exact câtă cafeină iei; în UE informația este obligatorie. Pentru suplimentele cu cafeină adăugată, ${EUR_1169} cere mențiunea „Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate”, cu cantitatea per porție.</p>
<ol>
  <li><strong>Cafeina per porție × porțiile pe zi:</strong> atât iei zilnic din supliment.</li>
  <li><strong>Sursele ascunse de cafeină:</strong> extractele de ceai verde, cafea verde sau guarana; la Thermo Core, toată cafeina vine din ceaiul verde (8% cafeină).</li>
  <li><strong>Sinefrina:</strong> trebuie să apară cu cantitatea exactă, de exemplu 45 mg per porție la Thermo Core.</li>
  <li><strong>Mențiunile de sănătate:</strong> pentru cafeină, sinefrină, L-carnitină și extractele din plante nu există mențiuni autorizate în UE. La Thermo Core, singura e la crom: cromul contribuie la menținerea unui nivel normal al glucozei în sânge (${REG}), condiție îndeplinită, pentru că o porție aduce 50 µg, adică 125% din VNR.</li>
</ol>
<p>Oprești imediat produsul dacă apar palpitații care nu trec, dureri în piept, amețeli sau leșin; durerea în piept și leșinul înseamnă urgență medicală. Lista completă a ingredientelor este în <a href="/blogs/news/thermo-core-ghid">ghidul de ingrediente Thermo Core</a>.</p>

${productBox(P, 'Supliment alimentar Prime Supplements: 3 capsule per porție, 40 de porții în flacon. Conține cafeină (49 mg/porție) și sinefrină (45 mg/porție); nu se ia pe stomacul gol.', 'Comandă Thermo Core')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce efecte secundare au suplimentele cu cafeină și sinefrină?</h3>
<p>Cele mai des descrise sunt palpitațiile, neliniștea, tremorul, durerile de cap, somnul mai slab și disconfortul la stomac. Apar mai ales când aduni cafeina din mai multe surse.</p>
<h3>Câtă cafeină pe zi este sigură?</h3>
<p>Pentru adulții sănătoși, EFSA consideră sigure până la 400 mg pe zi și până la 200 mg într-o singură doză, din toate sursele (${EFSA}). În sarcină, reperul este de 200 mg pe zi.</p>
<h3>Sinefrina crește tensiunea?</h3>
<p>În studiile controlate, sinefrina singură, în dozele din suplimente, nu a crescut tensiunea, iar creșterile au apărut la dozele mari de cafeină (${pubmed('29047215', 'Ratamess și colab., 2018')}). Dacă ai deja tensiune mare, discută cu medicul înainte de orice supliment cu stimulente.</p>
<h3>Ce fac dacă am palpitații după un supliment cu cafeină?</h3>
<p>Oprește produsul și nu mai lua alte surse de cafeină în ziua respectivă. Dacă palpitațiile nu trec sau apar dureri în piept ori amețeli, mergi la medic.</p>

<p>Mai multe produse găsești în <a href="/collections/arzator-de-grasimi">categoria cu L-carnitină și extracte din plante</a>.</p>`;

const SOURCES = [
  { cite: 'Wikoff D, Welsh BT, Henderson R și colab. Systematic review of the potential adverse effects of caffeine consumption in healthy adults, pregnant women, adolescents, and children. Food Chem Toxicol. 2017;109(Pt 1):585-648.', pmid: '28438661', doi: '10.1016/j.fct.2017.04.002' },
  { cite: 'Temple JL, Bernard C, Lipshultz SE și colab. The Safety of Ingested Caffeine: A Comprehensive Review. Front Psychiatry. 2017;8:80.', pmid: '28603504', doi: '10.3389/fpsyt.2017.00080' },
  { cite: 'Stohs SJ, Preuss HG, Shara M. A review of the human clinical studies involving Citrus aurantium (bitter orange) extract and its primary protoalkaloid p-synephrine. Int J Med Sci. 2012;9(7):527-38.', pmid: '22991491', doi: '10.7150/ijms.4446' },
  { cite: 'Ratamess NA, Bush JA, Stohs SJ și colab. Acute cardiovascular effects of bitter orange extract (p-synephrine) consumed alone and in combination with caffeine in human subjects: A placebo-controlled, double-blind study. Phytother Res. 2018;32(1):94-102.', pmid: '29047215', doi: '10.1002/ptr.5953' },
  { cite: 'Haller CA, Benowitz NL, Jacob P 3rd. Hemodynamic effects of ephedra-free weight-loss supplements in humans. Am J Med. 2005;118(9):998-1003.', pmid: '16164886', doi: '10.1016/j.amjmed.2005.02.034' },
  { cite: 'Drake C, Roehrs T, Shambroom J, Roth T. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. J Clin Sleep Med. 2013;9(11):1195-200.', pmid: '24235903', doi: '10.5664/jcsm.3170' },
  { cite: 'EFSA Panel on Dietetic Products, Nutrition and Allergies (NDA). Scientific Opinion on the safety of caffeine. EFSA Journal. 2015;13(5):4102.', url: 'https://doi.org/10.2903/j.efsa.2015.4102', label: 'doi:10.2903/j.efsa.2015.4102' },
  { cite: 'Regulamentul (UE) 2022/2340 al Comisiei privind extractele de ceai verde care conțin (-)-galat de epigalocatechină.', url: 'https://eur-lex.europa.eu/eli/reg/2022/2340/oj', label: 'EUR-Lex' },
  //{ cite: 'Regulamentul (UE) nr. 1169/2011 privind informarea consumatorilor cu privire la produsele alimentare (anexa III, mențiunea pentru cafeină).', url: 'https://eur-lex.europa.eu/eli/reg/2011/1169/oj', label: 'EUR-Lex' },
  REG_SRC,
];

const RELATED = [
  { handle: 'cum-se-ia-arzatorul-de-grasimi', title: 'Supliment cu cafeină și sinefrină: doză, moment și durată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-thermo-core-sedinta-foto-sala-16x9.jpg?v=1795905166', summary: 'Câte capsule iei, la ce oră, cât timp și când faci pauză, după eticheta Thermo Core.' },
  { handle: 'thermo-core-ghid', title: 'Thermo Core: ghid de ingrediente, dozaj și administrare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-acetyl-l-carnitine-thermo-core-120-caps-sleep-1786638768364.png?v=1786725012', summary: 'Ce conține o porție de 3 capsule Thermo Core, ingredient cu ingredient, după etichetă.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['termogen', 'metabolism', 'grăsim', 'greutat', 'energie', 'performan', 'refacere', 'arzător', 'slab']);
