// Lotul 7 (10.12.2026), extindere, nr. 40: articol NOU „Creatina la alergători: are sens?” (BRIEF.md, tabelul extinderii).
// Căutare (Google România): „creatină înainte de alergare” – pusă ca întrebare <h3> în FAQ.
// Dubluri verificate (Admin API + live, 10.12.2026): handle-ul nu există; niciun articol publicat despre creatină la alergare.
//   suplimente-pentru-alergatori-maraton (nr. 5 din lot, 404 până la publicare) are un singur paragraf despre creatină și întrebarea
//   „Se ia creatină înainte de alergare?”; aici e unghiul îngust: meta-analiza pe anduranță, cântarul, căldura, momentul, produsele.
//   Doar legate: ce-este-creatina, creatina-si-retentia-de-apa, cum-se-ia-creatina (toate publicate, 200 live).
// Fapte de produs (Admin API, doar citire, 10.12.2026; ACTIVE, cu stoc):
//   creatina-creapure (134): creatină monohidrată micronizată (Creapure®), un singur ingredient; porție 5 g; doza zilnică 3–5 g;
//     „pe durata utilizării consumi suficiente lichide”; nu se recomandă sub 18 ani, în sarcină și alăptare.
//   creatina-monohidrat-micronized-300g-fara-aroma (183): 5000 mg / porție de 5 g (½ măsură), 60 de porții, 300–500 ml apă;
//     eticheta descrie fază de încărcare (5–15 zile) și menținere (6–8 săptămâni); nu se recomandă copiilor, în sarcină sau alăptare.
//   cluster-bomb-1000g (145): 2400 mg creatină monohidrată / porție de 30 g (sub pragul de 3 g al mențiunii).
// Mențiune (text oficial RO, Reg. 432/2012 consolidat, citit azi pe EUR-Lex în browser): „Creatina crește performanța fizică în eforturi
//   succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”; aport zilnic de 3 g; adulți care fac exerciții de mare intensitate.
// Studii verificate azi cu esummary + efetch (rezumat citit): 36877404 (Fernández-Landa 2023), 37096381 (Forbes 2023), 26509366 (Deminice 2016),
//   19295968 (Lopez 2009). Din bibliotecă (SURSE-PUBMED.md): 8828669 (Hultman 1996), 23919405 (Antonio și Ciccone 2013).
//   Renunțat: 8128901 (Balsom 1993) nu are rezumat pe PubMed; 25804393 (Tyka 2015) e pe creatină malat, nu monohidrată.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const MICRO = { handle: 'creatina-monohidrat-micronized-300g-fara-aroma', title: 'Creatină monohidrată micronizată fără aromă, 300 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINE300g1.jpg?v=1794828954' };

const SHORT = shortBox([
  `Creatina are sens la alergătorii care fac și intervale, sprinturi, pante sau sală; la ritm constant, o ${pubmed('36877404', 'meta-analiză')} nu a găsit un câștig.`,
  'Nu contează dacă o iei înainte de alergare: contează doza zilnică, 3–5 g.',
  'Poate adăuga în jur de un kilogram pe cântar, mai ales cu fază de încărcare.',
  `${pubmed('19295968', 'Studiile controlate')} nu au găsit că ar strica hidratarea sau toleranța la căldură.`,
]);

const BODY = `<p><strong>Creatina are sens la alergători dacă pe lângă alergarea în ritm constant fac și intervale, sprinturi, repetări în pantă sau sală. Creatina înainte de alergare nu este mai bună decât la altă oră: contează doza zilnică de 3–5 g, nu ora. Pentru anduranța propriu-zisă, o meta-analiză nu a găsit niciun câștig, iar cântarul poate urca cu aproximativ un kilogram.</strong> Sursa: ${pubmed('36877404', 'Fernández-Landa și colab., 2023')}.</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv creatină. Tocmai de aceea spunem și când nu are rost; exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Creatină înainte de alergare: are sens?</a></li>
  <li><a href="#ce-face">Ce face creatina și de ce ține de sprint</a></li>
  <li><a href="#studii">Ce arată studiile la anduranță</a></li>
  <li><a href="#cantar">Cântarul: cât adaugă creatina</a></li>
  <li><a href="#caldura">Creatina, căldura și hidratarea</a></li>
  <li><a href="#moment">Înainte sau după alergare: contează ora?</a></li>
  <li><a href="#cum-o-iei">Cum o iei dacă alergi</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Creatină înainte de alergare: are sens?</h2>
<p>Creatina are sens în funcție de ce fel de alergare faci, nu de momentul în care o iei. Tabelul arată unde se potrivește și unde nu.</p>
${table(['Ce alergi', 'Are sens creatina?', 'De ce'], [
  ['Alergare ușoară, ritm constant', 'puțin probabil', 'meta-analiza pe sportivi antrenați nu a găsit un efect asupra anduranței'],
  ['Intervale, sprinturi, repetări în pantă', 'da', 'eforturi scurte, repetate, de mare intensitate: exact situația din mențiunea autorizată în UE'],
  ['Alergare plus sală', 'da', 'antrenamentul cu greutăți este tot efort scurt și intens'],
  ['Curse cu accelerări și sprint final', 'posibil', 'o recenzie o consideră mai utilă acolo; datele sunt amestecate'],
  ['Curse lungi, unde fiecare kilogram contează', 'de cântărit', 'creatina poate crește greutatea corporală'],
])}

${productBox(CREA, 'Un singur ingredient: creatină monohidrată micronizată (Creapure®). Porție de 5 g; doza zilnică recomandată pe etichetă: 3–5 g de creatină.', 'Vezi Creatina Creapure®')}

<h2 id="ce-face">Ce face creatina și de ce ține de sprint</h2>
<p>Creatina crește rezerva de fosfocreatină din mușchi, din care corpul reface rapid ATP în eforturile intense (${pubmed('37096381', 'Forbes și colab., 2023')}). De aceea mențiunea autorizată în UE vorbește despre sprint, nu despre kilometri: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}).</p>
<p>Mențiunea se aplică la un consum zilnic de 3 g de creatină și privește adulții care fac exerciții de mare intensitate. O alergare ușoară de 40 de minute nu intră aici. Bazele sunt în <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>

<h2 id="studii">Ce arată studiile la anduranță</h2>
<p>La anduranță, studiile nu arată un câștig din creatină. O meta-analiză cu 13 studii controlate cu placebo, toate pe sportivi antrenați, a găsit o schimbare nesemnificativă a performanței de anduranță, cu un efect mediu apropiat de zero; concluzia autorilor este că suplimentarea a fost ineficientă pentru anduranță la această populație (${pubmed('36877404', 'Fernández-Landa și colab., 2023')}).</p>
<p>Imaginea are și nuanțe. O recenzie narativă notează că rezultatele la probele contra cronometru sunt amestecate, dar că suplimentarea pare mai utilă când cursa cere accelerări repetate sau un sprint final. Autorii dau ca exemple schiul fond, ciclismul, triatlonul și canotajul; alergarea pe șosea nu apare în listă. Tot ei amintesc că greutatea în plus poate anula avantajul în sporturile în care îți porți propriul corp (${pubmed('37096381', 'Forbes și colab., 2023')}). Limita: o parte dintre autori declară legături cu producători de creatină.</p>

<h2 id="cantar">Cântarul: cât adaugă creatina</h2>
<p>Creatina poate adăuga în jur de un kilogram pe cântar, din apă reținută în mușchi, mai ales când începi cu doze mari. Într-un studiu controlat pe 13 fotbaliști tineri, șapte zile cu 0,3 g de creatină pe kilogram pe zi au crescut apa totală din corp cu 2,3 litri și greutatea cu 1,0 kg față de placebo (${pubmed('26509366', 'Deminice și colab., 2016')}). Este o doză de încărcare, de aproximativ 21 g pe zi la 70 kg (calcul aproximativ), pe un grup mic.</p>
<p>Încărcarea nu este obligatorie. Într-un studiu pe 31 de bărbați, 3 g pe zi au dus creatina din mușchi la același nivel ca încărcarea, în aproximativ 28 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}). Pentru un alergător, varianta lentă e mai comodă. Ce se întâmplă cu apa am explicat în <a href="/blogs/news/creatina-si-retentia-de-apa">creatina și retenția de apă</a>.</p>

<h2 id="caldura">Creatina, căldura și hidratarea</h2>
<p>Studiile controlate nu au găsit că, la dozele recomandate, creatina te deshidratează sau îți scade toleranța la căldură. O recenzie sistematică a zece studii randomizate conchide că nu există dovezi că ar împiedica eliminarea căldurii sau că ar strica echilibrul lichidelor la sportivii care fac efort pe căldură (${pubmed('19295968', 'Lopez și colab., 2009')}).</p>
<p>Eticheta cere totuși un lucru simplu: pe durata utilizării consumi suficiente lichide pe parcursul zilei.</p>

<h2 id="moment">Înainte sau după alergare: contează ora?</h2>
<p>Ora nu contează: creatina lucrează prin rezerva pe care o construiești în săptămâni, nu prin doza de dinaintea alergării. Un studiu pe 19 culturiști amatori a comparat 5 g luate înainte cu 5 g luate după antrenament, timp de patru săptămâni; ambele grupuri au progresat, iar diferența dintre ele a fost mică și nesigură statistic (${pubmed('23919405', 'Antonio și Ciccone, 2013')}). Studiul e făcut la sală, nu la alergare.</p>
<p>Practic, o iei zilnic, la aceeași masă, inclusiv în zilele de pauză. Dacă ai stomacul sensibil, nu o bea chiar înainte să pleci la alergat.</p>

<h2 id="cum-o-iei">Cum o iei dacă alergi</h2>
<p>Dacă alergi și vrei creatină, iei 3–5 g pe zi, fără încărcare, și urmărești cântarul două–trei săptămâni.</p>
<ul>
  <li><a href="/products/creatina-creapure">Creatina Creapure®</a>: porție de 5 g de pulbere, doza zilnică de pe etichetă 3–5 g de creatină, în apă sau în shake.</li>
  <li><a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">Creatina monohidrată micronizată</a>: 5000 mg pe porția de 5 g, în 300–500 ml de apă; eticheta ei descrie și o fază de încărcare, urmată de menținere.</li>
  <li><a href="/products/cluster-bomb-1000g">Cluster Bomb</a>, băutura pentru timpul efortului, are deja 2400 mg de creatină pe porție; o pui la socoteală.</li>
</ul>
<p>Etichetele nu recomandă creatina copiilor și persoanelor sub 18 ani, în sarcină și în perioada de alăptare; cu o afecțiune sau un tratament, întrebi medicul. Dozele pe greutate sunt în <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>, locul ei printre celelalte produse în <a href="/blogs/news/suplimente-pentru-alergatori-maraton">suplimente pentru alergători</a>, iar toate formatele în colecția <a href="/collections/creatina">Creatină</a>.</p>

${productBox(MICRO, 'Creatină monohidrată (100%), fără aromă: 5000 mg pe porția de 5 g, 60 de porții în tub, măsură inclusă.', 'Vezi creatina micronizată')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Creatină înainte de alergare: are rost?</h3>
<p>Nu ca moment. Mențiunea autorizată în UE ține de un consum zilnic de 3 g, nu de ora la care o iei. O iei zilnic, la o masă, și are rost doar dacă faci și sprinturi, intervale sau sală.</p>
<h3>Creatina te îngreunează la alergare?</h3>
<p>Poate adăuga aproximativ un kilogram, din apă reținută în mușchi: 1,0 kg după șapte zile de încărcare, într-un studiu pe 13 fotbaliști (${pubmed('26509366', 'Deminice și colab., 2016')}). Fără încărcare, creșterea vine mai lent.</p>
<h3>Câtă creatină ia pe zi un alergător?</h3>
<p>La fel ca oricine: 3–5 g pe zi. La 3 g pe zi, rezerva din mușchi se umple în aproximativ 28 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}).</p>
<h3>Creatina deshidratează la alergare?</h3>
<p>O recenzie sistematică a zece studii randomizate nu a găsit dovezi în acest sens, la dozele recomandate (${pubmed('19295968', 'Lopez și colab., 2009')}). Bei suficiente lichide peste zi, cum cere eticheta.</p>
`;

const SOURCES = sources([
  src('Fernández-Landa J și colab. Effects of Creatine Monohydrate on Endurance Performance in a Trained Population: A Systematic Review and Meta-analysis. Sports Med. 2023;53(5):1017-1027.', '36877404', '10.1007/s40279-023-01823-2'),
  src('Forbes SC și colab. Creatine supplementation and endurance performance: surges and sprints to win the race. J Int Soc Sports Nutr. 2023;20(1):2204071.', '37096381', '10.1080/15502783.2023.2204071'),
  src('Deminice R și colab. Creatine Supplementation Increases Total Body Water in Soccer Players: a Deuterium Oxide Dilution Study. Int J Sports Med. 2016;37(2):149-53.', '26509366', '10.1055/s-0035-1559690'),
  src('Hultman E și colab. Muscle creatine loading in men. J Appl Physiol. 1996;81(1):232-7.', '8828669', '10.1152/jappl.1996.81.1.232'),
  src('Lopez RM și colab. Does creatine supplementation hinder exercise heat tolerance or hydration status? A systematic review with meta-analyses. J Athl Train. 2009;44(2):215-23.', '19295968', '10.4085/1062-6050-44.2.215'),
  src('Antonio J, Ciccone V. The effects of pre versus post workout supplementation of creatine monohydrate on body composition and strength. J Int Soc Sports Nutr. 2013;10:36.', '23919405', '10.1186/1550-2783-10-36'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'creatina-si-retentia-de-apa', title: 'Creatina reține apă în corp? Cât, unde și dacă te deshidratează', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-creatine-monohydrate-creatina-monohidrat-micronized-300g-fara-1775730078786.png?v=1776334804', summary: 'Apa se reține în principal în celulele musculare; cântarul poate urca cu 1–2 kg.' },
  { handle: 'cum-se-ia-creatina', title: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', summary: 'De obicei 3–5 g pe zi, în fiecare zi; faza de încărcare este opțională.' },
]);

const META = {
  handle: 'creatina-la-alergatori-are-sens',
  title: 'Creatină înainte de alergare: are sens la alergători?',
  seoTitle: 'Creatină înainte de alergare: are sens la alergători?',
  seoDesc: 'Creatină înainte de alergare: când are sens la alergători, ce arată studiile la anduranță, cât urcă pe cântar, ce se știe despre căldură și cum o iei.',
  summary: 'Creatina are sens la alergători dacă fac și intervale, sprinturi, repetări în pantă sau sală; pentru alergarea în ritm constant, o meta-analiză nu a găsit niciun câștig. Nu trebuie luată înainte de alergare: contează doza zilnică de 3–5 g, nu ora, iar cântarul poate urca cu aproximativ un kilogram.',
  keyword: 'creatină înainte de alergare',
  tags: ['Creatină', 'hub:creatina', 'intent:public-tinta:creatina-alergatori'],
  imageAlt: '',
  intrebariRadar: ['Creatină înainte de alergare: are rost?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['crampe', 'energie', 'sursă de', 'refacere', 'febr', 'accelereaz', 'cel mai bun', 'puritate', 'testat', 'cologne', 'rezultate maxime'], ['reface', 'energie', 'cramp', 'mușchi']);
