// Lotul 7 (10.12.2026), extinderea a doua, nr. 61: articol NOU „Ce mănâncă sportivii de performanță”.
// Căutări (Google România): „ce mănâncă sportivii de performanță”, „dieta pentru sportivi” – puse ca întrebări <h3> în FAQ.
// REGULĂ (mesajul sesiunii principale): fără sportivi, cluburi sau loturi reale; doar principii din surse PubMed verificate. Articolul este
//   pentru ADULȚI; pentru copii trimite la medic. NU leagă alimentatie-copii-sportivi (nr. 59, nepublicat, ar da 404); sesiunea principală
//   poate adăuga linkul după publicarea lui.
// Dubluri verificate (Admin API, doar citire, 10.12.2026): handle liber. Apropiate, publicate, din alt unghi (legate, nu repetate):
//   cata-proteina-trebuie-zi-calcul-greutate-obiectiv (calculul proteinelor), carbohidrati-dupa-antrenament-refacerea-glicogenului,
//   antrenamente-peste-90-minute-carbohidrati-hidratare, crema-orez-inainte-antrenament-cand-cat-mananci. Aici: tabloul de ansamblu, în
//   șase principii. ce-mananci-inainte-si-dupa-antrenament este nepublicat (404 azi) – NU este legat. Articolele 55–58 din tabel (fotbal,
//   înot, maraton, box) se scriu în paralel și nu sunt legate (nu există încă).
// Fapte de produs (pagina publică + Admin API, 10.12.2026; ACTIVE, cu stoc):
//   crema-de-orez-fara-aroma (stoc 45): aliment; un ingredient, făină de orez pregelatinizată; 45 g: 158,8 kcal, 35,1 g glucide, 3,6 g
//     proteine; 45 g cu 150–200 ml apă sau lapte rece; poate conține urme de lapte, ou, soia, grâu și pește.
//   prime-whey-1000g (stoc 465): supliment alimentar pentru adulți; 30 g: 24,4 g proteine și 120,6 kcal (Blueberry Vanilla); 1–4 măsuri pe
//     zi; alergen: lapte; nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare; „Fabricat în UE, într-o unitate
//     certificată ISO 22000 (include HACCP)”.
// Mențiuni (Reg. 432/2012, text RO citit azi de pe publications.europa.eu, CELEX 32012R0432 și versiunea consolidată 02012R0432-20210517):
//   „Proteinele contribuie la creșterea masei musculare”; „Proteinele contribuie la menținerea masei musculare” (condiție: sursă de proteine);
//   „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de
//   lungă durată, care conduce la oboseală musculară și la epuizarea depozitelor de glicogen din mușchiul scheletic” – efectul benefic la
//   4 g/kg, din toate sursele, în primele patru ore și nu mai târziu de șase ore; mențiunea se adresează adulților.
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit):
//   26891166 (Thomas 2016, poziția comună ACSM / Academy of Nutrition and Dietetics / Dietitians of Canada): strategiile de nutriție bine
//     alese ajută performanța și refacerea; sportivii se trimit la un dietetician pentru plan personalizat.
//   21660838 (Burke 2011): carbohidrații se judecă după „disponibilitate”; în efort ~1 h cantități mici; 30–60 g/h la sporturi mai lungi;
//     până la 90 g/h la peste 2,5 h.
//   28919842 (Kerksick 2017, ISSN): citit, dar NEFOLOSIT în text (scos la scurtare; 8–12 g carbohidrați/kg/zi pentru glicogen maxim).
//   28642676 (Jäger 2017, ISSN): 1,4–2,0 g proteine/kg/zi; 0,25 g/kg sau 20–40 g pe porție; la 3–4 ore; se pot lua din alimente integrale,
//     suplimentarea e o cale practică.
//   17277604 (Sawka 2007, ACSM): evită pierderi de peste 2% din greutate; ritmul transpirației se estimează prin cântărire înainte și după;
//     programe individualizate.
//   24620037 (Mountjoy 2014, consens CIO, RED-S): deficitul relativ de energie afectează, printre altele, metabolismul, funcția menstruală,
//     oasele, imunitatea, sinteza proteinelor; apare și la bărbați.
//   29540367 (Maughan 2018, consens CIO): nutriția aduce o contribuție mică, dar potențial valoroasă; suplimentele, una minoră; doar câteva
//     (cafeina, creatina, agenți tampon, nitrați) au dovezi bune; evaluare nutrițională completă înainte; risc de substanțe interzise.
// NEVERIFICAT, lăsat pe dinafară: tabelul g/kg pe niveluri de antrenament (3–5, 5–7, 6–10 g/kg) – nu apare în rezumate, textele integrale nu
//   au putut fi citite; pragurile de „disponibilitate energetică” în kcal/kg; orice meniu al unui sportiv real.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-fara-aroma', title: 'Cremă de orez Prime Creamy Rice – fără aromă, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/3_7135988a-8c3d-41e7-893e-64e6da544bab.jpg?v=1794828955' };
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };

const SHORT = shortBox([
  'Sportivii de performanță mănâncă mâncare obișnuită, în cantități potrivite cu antrenamentul: destule calorii, carbohidrați după volumul de efort, proteine la fiecare masă.',
  'Repere din pozițiile oficiale: 1,4–2,0 g de proteine pe kg corp pe zi, în porții de 20–40 g la 3–4 ore; 30–60 g de carbohidrați pe oră la eforturi lungi.',
  'Hidratarea se măsoară cu cântarul: ținta este să nu pierzi peste 2% din greutate într-o sesiune.',
  'Suplimentele aduc o contribuție minoră și vin după ce mesele sunt puse la punct.',
]);

const BODY = `<p><strong>Ce mănâncă sportivii de performanță? În primul rând, destul: calorii pe măsura antrenamentului, carbohidrați potriviți cu durata și intensitatea efortului, proteine împărțite pe toate mesele zilei și lichide după cât transpiră. Nu există un meniu secret; există câteva principii, descrise în pozițiile oficiale de nutriție sportivă, aplicate zi de zi.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sportivi. Articolul nu descrie meniul vreunui sportiv anume; adună principiile din poziții oficiale și consensuri, cu link la fiecare. Exemplele folosesc două produse ale noastre, cu cifrele de pe etichetă.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#principii">Ce mănâncă sportivii de performanță: șase principii</a></li>
  <li><a href="#calorii">Destule calorii, înainte de orice</a></li>
  <li><a href="#carbohidrati">Carbohidrații urmează antrenamentul</a></li>
  <li><a href="#proteine">Proteine la fiecare masă</a></li>
  <li><a href="#hidratare">Hidratarea se măsoară, nu se ghicește</a></li>
  <li><a href="#suplimente">Suplimentele vin la urmă</a></li>
  <li><a href="#zi">Dieta pentru sportivi: cum arată o zi de mese</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="principii">Ce mănâncă sportivii de performanță: șase principii</h2>
<p>Sportivii de performanță mănâncă după șase principii simple, iar diferența față de un amator stă în cantități și în consecvență, nu în alimente exotice. Poziția comună a trei organizații de nutriție și medicină sportivă spune că strategiile bine alese ajută atât performanța, cât și refacerea, și că planul se face individual, cu un dietetician (${pubmed('26891166', 'Thomas și colab., 2016')}).</p>
${table(['Principiu', 'Reper din surse', 'Sursa'], [
  ['Destule calorii', 'aportul acoperă antrenamentul, viața de zi cu zi și, la tineri, creșterea', 'consens CIO, 2014'],
  ['Carbohidrați după efort', '30–60 g pe oră la eforturi lungi; până la 90 g pe oră peste 2,5 ore', 'Burke și colab., 2011'],
  ['Proteine pe toată ziua', '1,4–2,0 g/kg pe zi; 20–40 g pe porție, la 3–4 ore', 'Jäger și colab., 2017'],
  ['Carbohidrați după sesiunile grele', '4 g/kg în primele 4 ore, nu mai târziu de 6 ore', 'Regulamentul (UE) nr. 432/2012'],
  ['Lichide', 'nu pierzi peste 2% din greutate într-o sesiune', 'Sawka și colab., 2007'],
  ['Suplimente', 'contribuție minoră; evaluare nutrițională înainte', 'Maughan și colab., 2018'],
])}

${productBox(RICE, 'Aliment cu un singur ingredient: făină de orez pregelatinizată. O porție de 45 g are 35,1 g de glucide și 158,8 kcal, conform etichetei, și se amestecă direct cu 150–200 ml de apă sau lapte rece.', 'Vezi crema de orez')}

<h2 id="calorii">Destule calorii, înainte de orice</h2>
<p>Primul lucru pe care îl urmărește un sportiv de performanță este să mănânce destul pentru cât se antrenează. Consensul Comitetului Internațional Olimpic numește situația opusă „deficit relativ de energie în sport” (RED-S): aportul nu acoperă nici antrenamentul, nici funcțiile de bază ale corpului (${pubmed('24620037', 'Mountjoy și colab., 2014')}).</p>
<p>Consensul notează că deficitul poate afecta, printre altele, metabolismul, funcția menstruală, oasele, imunitatea și sinteza proteinelor și că apare și la bărbați, nu doar la sportive. Semnele se discută cu medicul, nu se acoperă cu un supliment.</p>

<h2 id="carbohidrati">Carbohidrații urmează antrenamentul</h2>
<p>Cantitatea de carbohidrați se potrivește cu ziua de antrenament: mai mult în zilele lungi sau intense, mai puțin în cele ușoare. O recenzie de referință vorbește despre „disponibilitatea” carbohidraților și arată că aportul din timpul efortului se alege după durata probei (${pubmed('21660838', 'Burke și colab., 2011')}).</p>
<ul>
  <li><strong>În jur de o oră de efort intens:</strong> ajung cantități mici.</li>
  <li><strong>Sporturi mai lungi:</strong> 30–60 g pe oră.</li>
  <li><strong>Peste 2,5 ore:</strong> până la 90 g pe oră, din amestecuri de carbohidrați diferiți.</li>
</ul>
<p>După efort, UE a autorizat o mențiune de sănătate: „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată, care conduce la oboseală musculară și la epuizarea depozitelor de glicogen din mușchiul scheletic” (${REG}). Efectul benefic se obține la 4 g de glucide pe kg corp, din toate sursele, în primele patru ore și nu mai târziu de șase ore; mențiunea se adresează adulților.</p>
<p>La 70 kg, asta înseamnă 280 g de glucide (calcul), adică mese întregi cu orez, paste, cartofi și fructe. O porție de <a href="/products/crema-de-orez-fara-aroma">cremă de orez fără aromă</a> acoperă 35,1 g din acest total. Cum împarți cantitatea este în ghidul <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament</a>, iar pentru sesiunile lungi, în <a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">antrenamente de peste 90 de minute</a>.</p>

<h2 id="proteine">Proteine la fiecare masă</h2>
<p>Sportivii își împart proteinele pe toată ziua, nu le concentrează într-o singură masă. Poziția Societății Internaționale de Nutriție Sportivă dă 1,4–2,0 g de proteine pe kg corp pe zi pentru majoritatea celor care se antrenează, în porții de 20–40 g (aproximativ 0,25 g/kg), repartizate la 3–4 ore (${pubmed('28642676', 'Jäger și colab., 2017')}).</p>
<p>La 70 kg, intervalul înseamnă 98–140 g pe zi (calcul). Aceeași poziție spune că necesarul se poate acoperi din alimente obișnuite. În UE, mențiunile autorizate sunt: „Proteinele contribuie la creșterea masei musculare” și „Proteinele contribuie la menținerea masei musculare” (${REG}).</p>
<p>Când o masă nu ajunge la porția de proteine, o măsură de 30 g de <a href="/products/prime-whey-1000g">Prime Whey</a> aduce 24,4 g (aroma Blueberry Vanilla), conform etichetei. Calculul pas cu pas este în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>; celelalte pudre sunt în colecția <a href="/collections/pudra-proteica">Pudră proteică</a>.</p>

<h2 id="hidratare">Hidratarea se măsoară, nu se ghicește</h2>
<p>Un sportiv de performanță își cunoaște ritmul de transpirație, pentru că acesta diferă mult de la om la om. Colegiul American de Medicină Sportivă recomandă programe individuale de hidratare și dă ca țintă evitarea unei pierderi de peste 2% din greutatea corporală într-o sesiune (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<ul>
  <li><strong>Te cântărești</strong> înainte și după antrenament; diferența arată cât ai pierdut.</li>
  <li><strong>Începi hidratat:</strong> bei din timp, cu câteva ore înainte, la mesele obișnuite.</li>
  <li><strong>După,</strong> înlocuiești lichidele și electroliții pierduți. La 70 kg, 2% înseamnă 1,4 kg (calcul).</li>
</ul>

<h2 id="suplimente">Suplimentele vin la urmă</h2>
<p>La nivel de performanță, suplimentele aduc o contribuție minoră față de mâncare și antrenament. Aceasta este concluzia consensului Comitetului Internațional Olimpic, care cere o evaluare nutrițională completă înainte de orice supliment (${pubmed('29540367', 'Maughan și colab., 2018')}).</p>
<ul>
  <li>Dintre cele care promit performanță, doar câteva au dovezi bune: cafeina, creatina, anumiți agenți tampon și nitrații. Răspunsul diferă de la om la om, iar în UE doar creatina are, dintre ele, o mențiune de sănătate autorizată.</li>
  <li>Un risc real este ingerarea, fără intenție, a unor substanțe interzise de regulile antidoping. Sportivii legitimați discută orice produs cu medicul echipei.</li>
</ul>
<p>Pudra proteică și crema de orez sunt forme comode de macronutrienți, nu scurtături.</p>

<h2 id="zi">Dieta pentru sportivi: cum arată o zi de mese</h2>
<p>O zi de mese a unui sportiv are aceeași structură, indiferent de sport: mese la 3–4 ore, fiecare cu o porție de proteine, cu mai mulți carbohidrați în jurul antrenamentului. Schema este un exemplu, nu un plan.</p>
<ul>
  <li><strong>Mic dejun:</strong> ouă sau lactate, pâine ori cereale, fructe.</li>
  <li><strong>Cu 1–3 ore înainte de antrenament:</strong> o masă ușoară, bogată în carbohidrați, săracă în grăsimi și fibre. Detalii: <a href="/blogs/news/crema-orez-inainte-antrenament-cand-cat-mananci">crema de orez înainte de antrenament</a>.</li>
  <li><strong>În timpul sesiunilor lungi:</strong> lichide și, peste o oră, carbohidrați.</li>
  <li><strong>După:</strong> o masă cu proteine și carbohidrați, de exemplu carne sau pește cu orez ori cartofi și legume.</li>
</ul>
<p>Pentru copii și juniori regulile sunt altele și se stabilesc cu medicul pediatru sau cu medicul de medicină sportivă. Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(WHEY, 'Supliment alimentar pentru adulți: o măsură de 30 g are 24,4 g de proteine și 120,6 kcal (Blueberry Vanilla), conform etichetei. Conține lapte. Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce mănâncă sportivii de performanță?</h3>
<p>Mâncare obișnuită, în cantități potrivite cu antrenamentul: orez, paste, cartofi și fructe pentru carbohidrați; carne, pește, ouă, lactate și leguminoase pentru proteine; legume la mesele principale.</p>
<h3>Dieta pentru sportivi: cum arată o zi de mese?</h3>
<p>Mese la 3–4 ore, fiecare cu 20–40 g de proteine, cu mai mulți carbohidrați înainte și după antrenament și cu lichide pe tot parcursul zilei.</p>
<h3>Câte proteine mănâncă un sportiv de performanță?</h3>
<p>Reperul este de 1,4–2,0 g pe kg corp pe zi. La 70 kg, înseamnă 98–140 g pe zi (calcul).</p>
<h3>Câți carbohidrați îi trebuie unui sportiv pe zi?</h3>
<p>Depinde de durata și de intensitatea antrenamentului. În eforturile lungi, reperul este de 30–60 g pe oră; după o sesiune foarte grea, mențiunea autorizată în UE vorbește despre 4 g pe kg corp în primele ore.</p>
<h3>Au nevoie sportivii de performanță de suplimente?</h3>
<p>Nu neapărat. Consensul Comitetului Internațional Olimpic le descrie ca pe o contribuție minoră și cere o evaluare nutrițională înainte.</p>`;

const SOURCES = sources([
  src('Thomas DT, Erdman KA, Burke LM. American College of Sports Medicine Joint Position Statement. Nutrition and Athletic Performance. Med Sci Sports Exerc. 2016;48(3):543-68.', '26891166', '10.1249/MSS.0000000000000852'),
  src('Burke LM și colab. Carbohydrates for training and competition. J Sports Sci. 2011;29 Suppl 1:S17-27.', '21660838', '10.1080/02640414.2011.585473'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('American College of Sports Medicine; Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  src('Mountjoy M și colab. The IOC consensus statement: beyond the Female Athlete Triad – Relative Energy Deficiency in Sport (RED-S). Br J Sports Med. 2014;48(7):491-7.', '24620037', '10.1136/bjsports-2014-093502'),
  src('Maughan RJ și colab. IOC consensus statement: dietary supplements and the high-performance athlete. Br J Sports Med. 2018;52(7):439-455.', '29540367', '10.1136/bjsports-2018-099027'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Ținta pe kg corp și împărțirea pe mese.' },
  { handle: 'carbohidrati-dupa-antrenament-refacerea-glicogenului', title: 'Carbohidrați după antrenament: cât și când mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-carbohidrati-dupa-antrenament-refacerea-glicogenului-din-sedinta-foto-sala-cluster-3.jpg?v=1795348942', summary: 'Când contează momentul și când ajunge totalul zilei.' },
]);

const META = {
  handle: 'ce-mananca-sportivii-de-performanta',
  title: 'Ce mănâncă sportivii de performanță: 6 principii din studii',
  seoTitle: 'Ce mănâncă sportivii de performanță: 6 principii',
  seoDesc: 'Ce mănâncă sportivii de performanță: calorii suficiente, carbohidrați după antrenament, proteine la 3–4 ore și lichide. Repere din poziții oficiale.',
  summary: 'Sportivii de performanță mănâncă mâncare obișnuită, după câteva principii: destule calorii, carbohidrați potriviți cu efortul, 1,4–2,0 g de proteine pe kg corp pe zi împărțite pe mese și lichide după cât transpiră. Suplimentele aduc o contribuție minoră.',
  keyword: 'ce mănâncă sportivii de performanță',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:ghid:alimentatie-sportivi-de-performanta'],
  imageAlt: '',
  intrebariRadar: ['Ce mănâncă sportivii de performanță?', 'Dieta pentru sportivi: cum arată o zi de mese?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'sursă de', 'energie rapidă', 'energie de durată', 'campion', 'lotul', 'naționala'], ['garantat', 'energie']);
