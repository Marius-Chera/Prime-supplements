// Lotul 6 (7.12.2026), K2 (calendar nr. 143) – articol NOU pentru panelul Radarului AI: proteina-whey-la-plic-pentru-drum.
// Întrebare din panel: „Proteină whey la plic pentru drum” (fără semn; în FAQ: „Proteină whey la plic pentru drum: când are sens?”).
// Anti-canibalizare: handle-ul nu există (Admin API, 7.12). Niciun articol publicat despre plicuri; cand-se-ia-proteina (momentul),
//   shake-proteic-apa-lapte-diferente-alegi (lichidul) și cata-proteina-trebuie-zi-calcul-greutate-obiectiv (necesarul) sunt doar legate.
// Fapte de produs (Admin API + pagina publică .js, doar citire, 7.12.2026):
//   prime-whey-go – „Prime Whey Go – proteină din zer, plicuri 30 g”, ACTIVE, disponibil. Plic de 30 g sau cutie cu 15 plicuri × 30 g.
//     „este proteina din zer Prime Whey […] în plic individual de 30 g”; ingrediente: concentrat proteic din zer, glicină, L-lizină,
//     arome, îndulcitori (sucraloză, acesulfam-K); alergeni: lapte; „82 g de proteine la 100 g”; valorile complete pe aromă: pe etichetă;
//     mod de administrare: un plic (30 g) cu apă sau lapte, după antrenament sau ca gustare între mese (pagina NU dă cantitatea de lichid);
//     7 arome; notificări MS pe aromă: AC 4966, 4967, 4971, 4972, 4975 (06.11.2024), AC 5931, 5932 (03.03.2026).
//     STOC azi: la vânzare doar cutiile de 15 la Strawberry Cheesecake, White Chocolate Raspberry, Toffee Chocolate; plicurile la bucată
//     și restul aromelor sunt indisponibile. De aceea articolul NU numește arome „disponibile” și trimite la pagina produsului.
//   prime-whey-2000g (ACTIVE): 30 g (o măsură) cu 150–200 ml apă sau lapte; 1–4 porții/zi; 24,4 g proteine/30 g (Bourbon Vanilla),
//     celelalte arome 23,7–24,4 g; 81,5 g/100 g (Bourbon Vanilla); 120,9 kcal/30 g; 66 de porții.
//   NEPOTRIVIRE mică între pagini: plicul declară 82 g/100 g (generic), tubul 81,5 g/100 g la Bourbon Vanilla. 82 g/100 g × 30 g = 24,6 g
//     (calcul); în text: „aproximativ 24 g pe plic”, cu trimitere la eticheta aromei. Caloriile pe plic NU sunt pe pagina plicului:
//     nu sunt afirmate pentru plic, doar citate de la tub ca reper.
// Mențiuni de sănătate: DOAR proteinele (Reg. 432/2012).
// Studii (biblioteca SURSE-PUBMED.md): 28642676 (Jäger 2017), 28919842 (Kerksick 2017), 29497353 (Schoenfeld & Aragon 2018),
//   24299050 (Schoenfeld 2013; rezumat recitit azi, 7.12.2026).
// Fără reguli de aeroport (lichide, pudre): nu sunt verificate; textul spune doar „shakerul gol, apa o iei la destinație”.
// Linkuri interne verificate azi (200): toate cele din text.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const GO = { handle: 'prime-whey-go', title: 'Prime Whey Go – proteină din zer, plicuri 30 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH7.png?v=1794828955' };

const SHORT = shortBox([
  'Plicul de proteină whey este o porție gata cântărită: Prime Whey Go are 30 g de pudră, cât o măsură din tub.',
  'Un plic are aproximativ 24 g de proteine (pudra are 82 g de proteine la 100 g, conform paginii produsului).',
  'Are sens când nu poți căra tubul: la drum, la birou, în geanta de sală sau când vrei să încerci o aromă.',
  'Pe drum îți trebuie doar un shaker gol și apă: pui apa, torni plicul, agiți.',
]);

const BODY = `<p><strong>Proteina whey la plic este o porție de pudră gata cântărită, pe care o iei cu tine fără tub și fără măsură. Un plic de Prime Whey Go are 30 g de pudră și aproximativ 24 g de proteine. Pe drum îți trebuie doar un shaker gol și apă sau lapte: torni plicul, agiți și bei.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propria proteină din zer, la tub și la plic. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice plic de proteină.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este proteina whey la plic</a></li>
  <li><a href="#cata-proteina">Câtă proteină are un plic</a></li>
  <li><a href="#cand-are-sens">Când are sens plicul și când tubul</a></li>
  <li><a href="#cum-il-prepari">Cum prepari un plic pe drum</a></li>
  <li><a href="#cate-plicuri">Câte plicuri pe zi și unde le pui în program</a></li>
  <li><a href="#ce-verifici">Ce verifici pe plic înainte să pleci</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este proteina whey la plic</h2>
<p>Proteina whey la plic este aceeași pudră proteică din zer, împărțită în porții individuale, sigilate. Nu e un produs diferit de cel din tub; diferă doar ambalajul.</p>
<p><a href="/products/prime-whey-go">Prime Whey Go</a> este, cum scrie pe pagina lui, proteina din zer Prime Whey în plic individual de 30 g. Lista de ingrediente e aceeași ca la tub: concentrat proteic din zer, glicină, L-lizină, arome și îndulcitori (sucraloză, acesulfam-K).</p>
<p>Plicurile se vând la bucată sau în cutie cu 15 plicuri. Gama are șapte arome; ce e în stoc azi vezi pe pagina produsului.</p>

<h2 id="cata-proteina">Câtă proteină are un plic</h2>
<p>Un plic de 30 g de Prime Whey Go are aproximativ 24 g de proteine. Pagina produsului declară 82 g de proteine la 100 g de pudră; la 30 g, calculul dă în jur de 24,6 g.</p>
<p>Valoarea exactă diferă puțin de la o aromă la alta și e tipărită pe plic. Ca reper, la tubul de Prime Whey porția de 30 g are 23,7–24,4 g de proteine, după aromă.</p>
${table(['', 'Plic Prime Whey Go', 'Tub Prime Whey, 2 kg'], [
  ['Porție', '1 plic = 30 g', '1 măsură = 30 g'],
  ['Proteine pe porție', 'aproximativ 24 g (82 g la 100 g)', '23,7–24,4 g, după aromă'],
  ['Porții în ambalaj', '1 sau 15 (cutia)', '66'],
  ['Ingrediente', 'concentrat proteic din zer, glicină, L-lizină, arome, îndulcitori', 'aceleași'],
  ['Alergeni', 'lapte', 'lapte; poate conține urme de ou, soia, gluten'],
  ['Ce îți trebuie', 'shaker și lichid', 'shaker, lichid și măsura din tub'],
])}
<p>O porție de 20–40 g de proteine pe masă e intervalul recomandat de Societatea Internațională de Nutriție Sportivă (${pubmed('28642676', 'Jäger și colab., 2017')}). Un plic intră în acest interval.</p>
<p>Din ${REG}: „Proteinele contribuie la creșterea masei musculare” și „Proteinele contribuie la menținerea masei musculare”.</p>

${productBox(GO, 'Proteină din concentrat de zer, în plic de 30 g: pudra are 82 g de proteine la 100 g, conform paginii produsului. La bucată sau în cutie cu 15 plicuri.', 'Vezi Prime Whey Go')}

<h2 id="cand-are-sens">Când are sens plicul și când tubul</h2>
<p>Plicul are sens când porția trebuie să plece cu tine; tubul are sens când bei proteina acasă, zi de zi. Pudra e aceeași, deci alegi după loc, nu după compoziție.</p>
${table(['Situație', 'Ce alegi', 'De ce'], [
  ['Drum lung cu mașina sau cu trenul', 'plic', 'nu ai frigider și nici unde să cântărești pudra'],
  ['Delegație sau concediu de câteva zile', 'câte un plic pe zi', 'ocupă puțin loc în bagaj și nu se varsă'],
  ['De la birou direct la sală', 'plic în geantă', 'shake-ul se face în vestiar, în câteva secunde'],
  ['Vrei să încerci o aromă', 'plic la bucată', 'guști înainte să iei un tub întreg'],
  ['Acasă, în fiecare zi', 'tub', 'ai măsura, shakerul și 66 de porții la îndemână'],
])}
<p>Dacă nu ai deloc apă la îndemână, plicul nu te ajută; atunci un baton e mai practic. Comparația e în articolul despre <a href="/blogs/news/baton-proteic-dupa-antrenament">batonul proteic după antrenament</a>.</p>
<p>Prețurile nu le discutăm aici; reperele pentru pudră sunt în <a href="/blogs/news/cat-costa-proteina-din-zer-romania">cât costă proteina din zer</a>.</p>

<h2 id="cum-il-prepari">Cum prepari un plic pe drum</h2>
<p>Pe drum prepari plicul în shaker: pui lichidul, torni pudra, închizi și agiți câteva secunde. Pe pagina plicului scrie „un plic cu apă sau lapte”; la aceeași porție de 30 g, eticheta tubului indică 150–200 ml.</p>
<ol>
  <li><strong>Ia shakerul gol.</strong> Apa o iei de unde ajungi: o sticlă cumpărată pe drum e de ajuns.</li>
  <li><strong>Pune întâi lichidul</strong>, 150–200 ml. Cu mai puțin iese mai dens, cu mai mult, mai subțire.</li>
  <li><strong>Rupe plicul și toarnă pudra</strong> peste lichid, nu invers; așa se lipește mai puțin de fund.</li>
  <li><strong>Închide bine și agită</strong> 10–15 secunde.</li>
  <li><strong>Bea-l pe loc.</strong> Nu ține shake-ul făcut ore întregi în geantă sau în mașină, mai ales cu lapte.</li>
  <li><strong>Clătește shakerul</strong> cu apă cât mai repede.</li>
</ol>
<p>Cu apă ai doar valorile pudrei. Cu lapte se adaugă proteinele și caloriile laptelui; diferențele sunt în ghidul <a href="/blogs/news/shake-proteic-apa-lapte-diferente-alegi">shake cu apă sau cu lapte</a>.</p>
<p>Fără shaker merge și o sticlă cu gura largă, pe jumătate plină: torni pudra, închizi și agiți.</p>

<h2 id="cate-plicuri">Câte plicuri pe zi și unde le pui în program</h2>
<p>De obicei ajunge un plic pe zi, pus acolo unde îți lipsește o masă cu proteine. Pagina plicului spune „după antrenament sau ca gustare între mese”, în funcție de necesarul tău zilnic; pe eticheta tubului, aceeași pudră are 1–4 porții pe zi.</p>
<p>Momentul exact contează mai puțin decât totalul. O meta-analiză cu 23 de studii nu a mai găsit un efect al momentului asupra masei musculare după ce a ținut cont de totalul de proteine (${pubmed('24299050', 'Schoenfeld și colab., 2013')}). Detalii în <a href="/blogs/news/cand-se-ia-proteina">când se ia proteina</a>.</p>
<p>La drum, problema reală e alta: sari peste mese sau mănânci ce găsești. Recomandările pornesc de la 1,4–2,0 g de proteine pe kg corp pe zi (${pubmed('28642676', 'Jäger și colab., 2017')}), împărțite în mese la aproximativ 3–4 ore (${pubmed('28919842', 'Kerksick și colab., 2017')}). O recenzie propune ca reper 0,4 g pe kg corp la fiecare masă, în cel puțin patru mese (${pubmed('29497353', 'Schoenfeld și Aragon, 2018')}).</p>
<p>Plicul acoperă una dintre aceste mese, nu pe toate. Restul vine din mâncare obișnuită. Necesarul tău îl calculezi cu ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>

<h2 id="ce-verifici">Ce verifici pe plic înainte să pleci</h2>
<p>Pe plic verifici patru lucruri: alergenii, îndulcitorii, termenul de valabilitate și dacă plicul e întreg. Durează zece secunde și te scutește de surprize departe de casă.</p>
<ul>
  <li><strong>Alergeni.</strong> Prime Whey Go conține lapte. Dacă ai alergie la proteinele din lapte, nu e pentru tine.</li>
  <li><strong>Îndulcitori.</strong> Sucraloză și acesulfam-K, declarate în lista de ingrediente.</li>
  <li><strong>Data și lotul.</strong> Sunt tipărite pe ambalaj. Plicurile uitate în geantă de la vara trecută se verifică înainte de folosire.</li>
  <li><strong>Sigiliul.</strong> Un plic înțepat sau umflat nu se mai folosește; pudra trage umezeală.</li>
</ul>
<p>Prime Whey Go este supliment alimentar notificat la Ministerul Sănătății, cu câte un număr de notificare pe aromă, trecut pe pagina produsului. Ca orice supliment, nu înlocuiește o dietă variată, iar în sarcină, alăptare, afecțiuni sau tratament întrebi medicul înainte.</p>
<p>Tubul rămâne varianta pentru acasă: <a href="/products/prime-whey-2000g">Prime Whey de 2 kg</a> are 66 de porții. Toate formatele sunt în colecția <a href="/collections/pudra-proteica">Pudră proteică</a>.</p>

${productBox(GO, 'Un plic = o porție de 30 g, de amestecat cu apă sau lapte. Conține lapte; îndulcit cu sucraloză și acesulfam-K, conform etichetei.', 'Vezi plicurile de proteină')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Proteină whey la plic pentru drum: când are sens?</h3>
<p>Când nu poți lua tubul cu tine: la drum lung, în delegație, în concediu sau între birou și sală. Un plic de <a href="/products/prime-whey-go">Prime Whey Go</a> are 30 g de pudră, adică o porție întreagă, și se amestecă într-un shaker cu apă sau lapte.</p>
<h3>Câtă proteină are un plic de proteină whey?</h3>
<p>Un plic de 30 g de Prime Whey Go are aproximativ 24 g de proteine: pudra are 82 g de proteine la 100 g, conform paginii produsului. Valoarea exactă a fiecărei arome e tipărită pe plic.</p>
<h3>Cu câtă apă amesteci un plic de proteină?</h3>
<p>Cu 150–200 ml de apă sau lapte, cât indică eticheta tubului de Prime Whey pentru aceeași porție de 30 g. Pui întâi lichidul, apoi pudra, și agiți 10–15 secunde.</p>
<h3>Plicul are aceeași proteină ca tubul?</h3>
<p>Da. Prime Whey Go este proteina din zer Prime Whey în plic individual, cu aceeași listă de ingrediente: concentrat proteic din zer, glicină, L-lizină, arome și îndulcitori. Diferă ambalajul și numărul de porții.</p>
<h3>Câte plicuri de proteină pot bea pe zi?</h3>
<p>Atâtea câte îți lipsesc până la necesarul de proteine, fără să depășești eticheta: aceeași pudră, la tub, are 1–4 porții pe zi. Pentru cei mai mulți, un plic pe zi lângă mese obișnuite e suficient.</p>`;

const SOURCES = sources([
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  src('Schoenfeld BJ, Aragon AA. How much protein can the body use in a single meal for muscle-building? Implications for daily protein distribution. J Int Soc Sports Nutr. 2018;15:10.', '29497353', '10.1186/s12970-018-0215-1'),
  src('Schoenfeld BJ, Aragon AA, Krieger JW. The effect of protein timing on muscle strength and hypertrophy: a meta-analysis. J Int Soc Sports Nutr. 2013;10(1):53.', '24299050', '10.1186/1550-2783-10-53'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cand-se-ia-proteina', title: 'Când se ia proteina: înainte sau după antrenament? Ce contează', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-whey-isolate-proteina-prime-whey-go-protein-timing-1775824267307.png?v=1792129206', summary: 'Înainte sau după sală: ce contează.' },
  { handle: 'shake-proteic-apa-lapte-diferente-alegi', title: 'Lapte proteic sau shake cu apă: diferențe și ce alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-shake-proteic-apa-lapte-diferente-alegi-din-sedinta-foto-exterior-shaker-prime-1.jpg?v=1793885812', summary: 'Cu apă, shake-ul are doar valorile pudrei; cu lapte adaugă proteine și calorii.' },
]);

const META = {
  handle: 'proteina-whey-la-plic-pentru-drum',
  title: 'Proteină whey la plic pentru drum: când are sens',
  seoTitle: 'Proteină whey la plic pentru drum: când are sens',
  seoDesc: 'Proteină whey la plic pentru drum: câtă proteină are un plic de 30 g, când alegi plicul și când tubul și cum îl prepari în shaker, la birou sau în călătorii.',
  summary: 'Proteina whey la plic este o porție de pudră gata cântărită: un plic de Prime Whey Go are 30 g de pudră și aproximativ 24 g de proteine. Are sens la drum, la birou sau în geanta de sală; o prepari într-un shaker, cu 150–200 ml de apă sau lapte.',
  keyword: 'proteină whey la plic',
  tags: ['Proteine', 'hub:pudra-proteica', 'intent:dozaj-si-cand-se-ia:prime-whey-go-plic-drum'],
  imageAlt: '',
  intrebariRadar: ['Proteină whey la plic pentru drum'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['energie', 'cel mai bun', 'refacere rapid', 'bagajul de mână', 'aeroport', 'fabricat'], ['energie', 'refacere', 'mușchi']);
