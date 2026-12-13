// 13.12.2026 – articolul #20 din calendarul „cel mai bun X” (BRIEF.md din folderul părinte), după modelul
//   blog-automation/cea-mai-buna-creatina-2026-12-13/. Programat pe 27.12.2026, 14:30 UTC.
// Unghi: criteriile după care alegi un supliment cu NAC (forma, mg pe capsulă, doza de pe etichetă, ingrediente inactive,
//   capsula) + costul pe zi și pe gram la NAC 500 mg. NU repetă nac-sportivi-se-studiaza, nac-glutationul-legatura-exista,
//   nac-600-mg-cum-sa-combini-n-acetilcisteina, nac-contraindicatii-cine-nu-il-ia (programat 20.12, înainte de 27.12) – le leagă.
// NAC NU are mențiune autorizată în UE (spus clar). Fără „antioxidant” ca promisiune, fără efecte terapeutice.
//   Pachetul NAC + Zinc (preț redus față de prețul vechi) NU e inclus: brief-ul cere fără preț tăiat.
// PMID verificate azi (get_article_metadata, rezumat citit): 3803419 (Borgström 1986), 2029805 (Holdiness 1991),
//   28102488 (Rhodes 2017), 34208683 (Tenório 2021).
// Poza principală: ședința foto (sedinta-foto-exterior-recovery-eaa-nac-nitrox-creatina-1.jpg), NU packshot; NAC lizibil.
//   capsule-nac-vitamina-c-water-out-1 era aleasă și de articolul cel-mai-bun-zinc din lot, recovery-eaa-nac-1 de EAA/BCAA.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, SRC_REG432, REG, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const PRET = 59; // /products/nac-80-caps.js, 13.12.2026, preț de vânzare
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const zi = PRET / 80;
const N = { handle: 'nac-80-caps', title: 'NAC – N-acetilcisteină 500 mg, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_NAC_80caps_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Cel mai bun NAC este un supliment cu N-acetilcisteină în care miligramele pe capsulă și doza zilnică sunt scrise clar, cu o listă scurtă de ingrediente inactive.',
  'În UE, NAC nu are nicio mențiune de sănătate autorizată; nu promitem niciun efect.',
  `Pe cale orală, din NAC ajunge în sânge doar 6–10% (${pubmed('3803419', 'Borgström și colab., 1986')}); la sportivi, o meta-analiză nu a găsit o creștere semnificativă a performanței (${pubmed('28102488', 'Rhodes și Braakhuis, 2017')}).`,
  `La prețurile din ${DATA}, o capsulă de NAC 500 mg costă ${lei(zi)} pe zi.`,
]);

const BODY = `<p><strong>Cel mai bun NAC este un supliment cu N-acetilcisteină la care știi exact câte miligrame iei pe zi, din ce e făcută capsula și cât plătești pe gram. Între două produse corecte, diferența o fac doza pe capsulă, ingredientele inactive și prețul pe zi, nu promisiunile de pe ambalaj.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriul supliment cu NAC. Avem un interes în subiect, așa că în tabelele de mai jos e doar produsul nostru, cu prețul calculat la vedere, iar afirmațiile despre NAC au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cel mai bun NAC”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă pe zi și pe gram</a></li>
  <li><a href="#ce-arata-studiile">Ce arată cercetarea, cu limitele ei</a></li>
  <li><a href="#pentru-cine">Pentru cine e și cui nu i se potrivește</a></li>
  <li><a href="#mentiune">Ce poți aștepta: ce spune UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cel mai bun NAC”</h2>
<p>„Cel mai bun NAC” nu este o marcă anume, ci un supliment cu N-acetilcisteină care trece câteva verificări simple: substanța scrisă corect, miligramele pe capsulă, doza zilnică, ingredientele inactive și costul. NAC este forma acetilată a aminoacidului cisteină, iar molecula este aceeași în toate produsele serioase.</p>
<p>NAC există și ca medicament. O recenzie din 2021 notează că se folosește pe scară largă în spitale, de exemplu ca mucolitic, că are un profil de siguranță bine cunoscut și că efectele nedorite sunt rare și țin de calea de administrare și de dozele mari; tot ea spune că eficiența în studiile clinice pe diferite afecțiuni este încă limitată (${pubmed('34208683', 'Tenório și colab., 2021')}). Suplimentul alimentar nu este medicament și nu îi atribuim efecte terapeutice.</p>
<p>Legătura dintre NAC, cisteină și glutation este explicată în <a href="/blogs/news/nac-glutationul-legatura-exista">NAC și glutationul: ce legătură există</a>. Aici rămânem la comparație și la cost.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>Substanța: N-acetilcisteină.</strong> Pe eticheta de ingrediente scrie „N-acetilcisteină” (NAC), nu doar „cisteină” sau „glutation”, care sunt alte substanțe.</li>
  <li><strong>Miligramele pe capsulă.</strong> Pe piață găsești de obicei capsule de 500 mg sau 600 mg. NAC Prime Supplements are 500 mg de N-acetilcisteină pe capsulă, conform tabelului de pe etichetă.</li>
  <li><strong>Doza zilnică de pe etichetă.</strong> La produsul nostru, o capsulă pe zi, de preferat pe stomacul gol. Nu depășești doza recomandată pentru consumul zilnic.</li>
  <li><strong>Ingredientele inactive și capsula.</strong> Lista scurtă e un semn bun. La noi: maltodextrină (agent de încărcare), fosfat tricalcic (agent antiaglomerant) și capsulă din gelatină, deci nu e potrivit dacă eviți ingredientele de origine animală.</li>
  <li><strong>Prețul pe zi și pe gram.</strong> Împarți prețul la numărul de capsule și, ca să compari capsule de 500 mg cu capsule de 600 mg, la gramele de NAC.</li>
</ol>
<p>Diferența dintre 500 mg și 600 mg pe capsulă și cum combini NAC cu vitamina C sunt discutate în <a href="/blogs/news/nac-600-mg-cum-sa-combini-n-acetilcisteina">cum combini NAC cu vitamina C și seleniu</a>.</p>

${productBox(N, 'N-acetilcisteină 500 mg pe capsulă, o capsulă pe zi, de preferat pe stomacul gol. 80 de capsule de gelatină, cât pentru 80 de zile; listă scurtă de ingrediente.', 'Vezi NAC 500 mg')}

<h2 id="cost">Cât costă pe zi și pe gram</h2>
<p>NAC 500 mg are 80 de capsule, iar doza de pe etichetă este o capsulă pe zi, deci un flacon ajunge pentru 80 de zile. Mai jos e costul calculat la prețurile din ${DATA}. Prețul actual este cel de pe pagina produsului.</p>
${table(['Produs', 'NAC pe capsulă', 'Doza zilnică', 'Capsule', 'Preț', 'Cost pe zi', 'Cost pe 1 g de NAC'], [
  ['<a href="/products/nac-80-caps">NAC – N-acetilcisteină 500 mg</a>', '500 mg', '1 capsulă', '80', `${PRET} lei`, lei(zi), lei(zi * 2)],
])}
<p>Cum citești tabelul: la o capsulă de 600 mg, costul pe gram se calculează la fel (prețul pe capsulă împărțit la 0,6). Așa compari două produse cu doze diferite pe capsulă. Livrarea este gratuită la comenzile de peste 300 de lei.</p>
<p>Un flacon de 80 de capsule înseamnă aproape trei luni la doza de pe etichetă. Dacă îl comanzi împreună cu alte suplimente zilnice, de exemplu vitamina C sau magneziul, ajungi mai ușor la livrarea gratuită.</p>

<h2 id="ce-arata-studiile">Ce arată cercetarea, cu limitele ei</h2>
<p>Cercetarea pe NAC ca supliment la oameni sănătoși este mai puțină decât pare din marketing, iar multe lucrări folosesc doze mult mai mari decât o capsulă. Iată ce ajută la alegere.</p>
<ul>
  <li><strong>Absorbția:</strong> la 10 voluntari care au luat 600 mg pe nemâncate, NAC s-a absorbit repede, dar doar 6–10% din doză a ajuns în sânge, iar timpul de înjumătățire a fost de 2,27 ore (${pubmed('3803419', 'Borgström și colab., 1986')}). Studiul e vechi și mic.</li>
  <li><strong>Când ajunge în sânge și cu ce efecte nedorite:</strong> după 200–400 mg pe cale orală, vârful din sânge apare în 1–2 ore; despre absorbția în prezența alimentelor nu existau date, iar efectele nedorite raportate des sunt greața, voma și diareea (${pubmed('2029805', 'Holdiness, 1991')}).</li>
  <li><strong>La sportivi:</strong> o meta-analiză cu 7 studii de performanță și 17 despre efecte adverse a găsit o doză tipică de 5,8 g pe zi (între 1,2 și 20 g), o creștere medie a performanței de 0,29%, nesemnificativă, și un risc de efecte adverse apropiat de placebo, care pare să crească odată cu doza (${pubmed('28102488', 'Rhodes și Braakhuis, 2017')}).</li>
</ul>
<p>Concluzia practică: nu alegi NAC pentru o promisiune de performanță și nu crești doza peste etichetă. Ce se studiază concret la sportivi este rezumat în <a href="/blogs/news/nac-sportivi-se-studiaza">NAC pentru sportivi: ce se studiază</a>.</p>

<h2 id="pentru-cine">Pentru cine e și cui nu i se potrivește</h2>
${table(['Situație', 'Ce faci', 'De ce'], [
  ['adult care vrea NAC într-o capsulă simplă', '<a href="/products/nac-80-caps">NAC 500 mg</a>, o capsulă pe zi', 'doza de pe etichetă, listă scurtă de ingrediente'],
  ['sub 18 ani, sarcină sau alăptare', 'nu îl iei', 'eticheta nu îl recomandă în aceste situații'],
  ['urmezi un tratament sau ai o afecțiune', 'întrebi medicul înainte', 'NAC există și ca medicament, cu interacțiuni cunoscute'],
  ['eviți ingredientele de origine animală', 'nu e potrivit', 'capsula este din gelatină'],
])}
<p>Holdiness notează interacțiuni relevante clinic cu paracetamolul, cu glutationul și cu unele medicamente anticancer (${pubmed('2029805', 'Holdiness, 1991')}), așa că lista de medicamente o discuți cu medicul. Contraindicațiile pe larg sunt în <a href="/blogs/news/nac-contraindicatii-cine-nu-il-ia">NAC: contraindicații și cine nu îl ia</a>.</p>
<p>La sportivii cu care lucrăm, NAC nu face parte din bazele unui plan; întâi vin alimentația și antrenamentul, iar suplimentul îl alege fiecare în cunoștință de cauză.</p>

${productBox(N, 'Supliment alimentar pentru adulți: 500 mg de N-acetilcisteină pe capsulă, o capsulă pe zi. Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000.', 'Comandă NAC 500 mg')}

<h2 id="mentiune">Ce poți aștepta: ce spune UE</h2>
<p>În UE nu există nicio mențiune de sănătate autorizată pentru N-acetilcisteină. Lista oficială a mențiunilor permise este în ${REG}, iar NAC nu apare în ea.</p>
<p>De aceea nu îi atribuim niciun efect: nici „antioxidant puternic”, nici „sprijin pentru plămâni” sau „pentru ficat”. Dacă un ambalaj promite astfel de efecte, promisiunea nu are acoperire legală. Ce poți aștepta de la un supliment corect este o doză cunoscută, o etichetă completă și un preț clar.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun NAC?</h3>
<p>Un supliment cu N-acetilcisteină la care miligramele pe capsulă și doza zilnică sunt scrise clar, cu o listă scurtă de ingrediente inactive și un preț corect pe gram. Între 500 mg și 600 mg pe capsulă alegi după doza de pe etichetă.</p>
<h3>Cât NAC pe zi?</h3>
<p>Cât scrie pe eticheta produsului: la NAC Prime Supplements, o capsulă de 500 mg pe zi. Studiile pe sportivi au folosit doze mult mai mari, dar fără un câștig clar de performanță (${pubmed('28102488', 'Rhodes și Braakhuis, 2017')}).</p>
<h3>Cât costă pe zi NAC?</h3>
<p>La prețurile din ${DATA}, o capsulă de NAC 500 mg costă ${lei(zi)}, adică ${lei(zi * 2)} pe gramul de NAC. Flaconul de 80 de capsule ajunge pentru 80 de zile.</p>
<h3>NAC se ia pe stomacul gol?</h3>
<p>Eticheta noastră spune de preferat pe stomacul gol. Despre absorbția în prezența alimentelor nu existau date în recenzia de farmacocinetică din 1991 (${pubmed('2029805', 'Holdiness, 1991')}), așa că urmezi eticheta.</p>
<h3>Suplimentul cu NAC este același lucru cu medicamentul?</h3>
<p>Substanța este aceeași, dar suplimentul alimentar nu este medicament și nu are indicații terapeutice. Dacă ai nevoie de NAC pentru o afecțiune, decizia și doza le stabilește medicul.</p>

<p>NAC și celelalte capsule cu un singur ingredient activ sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Borgström L, Kågedal B, Paulsen O. Pharmacokinetics of N-acetylcysteine in man. Eur J Clin Pharmacol. 1986;31(2):217-22.', '3803419', '10.1007/BF00606662'),
  src('Holdiness MR. Clinical pharmacokinetics of N-acetylcysteine. Clin Pharmacokinet. 1991;20(2):123-34.', '2029805', '10.2165/00003088-199120020-00004'),
  src('Rhodes K, Braakhuis A. Performance and Side Effects of Supplementation with N-Acetylcysteine: A Systematic Review and Meta-Analysis. Sports Med. 2017;47(8):1619-1636.', '28102488', '10.1007/s40279-017-0677-3'),
  src('Tenório MCDS și colab. N-Acetylcysteine (NAC): Impacts on Human Health. Antioxidants (Basel). 2021;10(6):967.', '34208683', '10.3390/antiox10060967'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'nac-sportivi-se-studiaza', title: 'NAC pentru sportivi: ce se studiază', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-nac-sportivi-se-studiaza.jpg?v=1796533318', summary: 'Datele la sportivi sunt mixte: performanța nu se schimbă clar; în UE nu există mențiune autorizată.' },
  { handle: 'nac-glutationul-legatura-exista', title: 'NAC și glutationul: ce legătură există', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-nac-glutationul-legatura-exista-din-sedinta-foto-exterior-recovery-eaa-nac-1.jpg?v=1794657773', summary: 'NAC este o formă a cisteinei, iar glutationul se construiește, printre altele, din cisteină.' },
]);

const META = {
  handle: 'cel-mai-bun-nac',
  title: 'Cel mai bun NAC: cum alegi și cât costă pe zi',
  seoTitle: 'Cel mai bun NAC (N-acetilcisteină): criterii și cost',
  seoDesc: 'Cel mai bun NAC: N-acetilcisteină cu mg pe capsulă și doza zilnică scrise clar, listă scurtă de ingrediente. Cele 5 criterii și costul pe zi și pe gram.',
  summary: 'Cel mai bun NAC este un supliment cu N-acetilcisteină la care miligramele pe capsulă și doza zilnică sunt scrise clar, cu o listă scurtă de ingrediente inactive. În UE, NAC nu are mențiuni autorizate; mai jos e costul pe zi și pe gram.',
  keyword: 'cel mai bun NAC',
  tags: ['NAC', 'hub:vitamine-si-minerale', 'intent:cel-mai-bun:nac'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-exterior-recovery-eaa-nac-nitrox-creatina-1.jpg?v=1794336057',
  imageAlt: 'Flacon de capsule NAC Prime Supplements așezat pe un tub de EAA, lângă Recovery, Nitrox 3D, Vitamina C 1000 și Creatine, pe o terasă, la ședința foto',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['energie', 'refacere', 'imunitate', 'protejează'], ['ieftin', 'antioxidant', 'imun', 'ficat', 'plămân']);
