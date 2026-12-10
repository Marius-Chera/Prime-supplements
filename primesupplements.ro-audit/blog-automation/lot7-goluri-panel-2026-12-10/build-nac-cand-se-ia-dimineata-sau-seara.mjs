// Lotul 7, extinderea a doua din 10.12.2026, nr. 79: articol NOU „nac când se ia” (sugestii Google România).
// Anti-dublare (verificat 10.12.2026, articles title:nac* / title:acetilciste* + curl):
//   vechiul cand-se-ia-nac-dimineata-sau-seara este NEPUBLICAT și dă 301 spre /products/nac-80-caps → nu e dublură și nu se leagă.
//   publicate (200): nac-600-mg-cum-sa-combini-n-acetilcisteina (are un singur paragraf „Dimineața sau seara?”, fără surse),
//   nac-glutationul-legatura-exista, nac-sportivi-se-studiaza (fiecare cu 2–3 rânduri „cum folosești”). În lotul 7:
//   nac-contraindicatii-cine-nu-il-ia (un rând: „eticheta nu fixează o oră”). Niciunul nu răspunde dedicat la „când se ia”.
//   Aici DOAR momentul: ce scrie eticheta, ce arată studiile de farmacocinetică, stomac gol / masă, antrenament, rutină.
//   Handle nou verificat: articles handle:… gol, URL 404.
// Fapte de produs (Admin API, doar citire, 10.12.2026): nac-80-caps ACTIVE, totalInventory 303; 500 mg N-acetilcisteină/capsulă;
//   „1 capsulă pe zi, de preferat pe stomacul gol; a nu se depăși doza recomandată pentru consumul zilnic”; pagina spune explicit
//   „Eticheta nu indică o oră anume”; 80 capsule = 80 de zile; capsulă din gelatină; nu sub 18 ani, sarcină, alăptare; consultă medicul
//   în caz de afecțiuni sau tratament medicamentos.
// Mențiuni de sănătate: NAC NU are nicio mențiune autorizată în UE; nu se folosește niciuna.
// PMID-uri verificate azi, 10.12.2026 (efetch rezumat): 2029805 (Holdiness 1991: vârf la 1–2 ore după 200–400 mg; „nu există informații
//   despre absorbția în prezența alimentelor”; timp de înjumătățire 6,25 h), 3803419 (Borgström 1986: 10 voluntari à jeun, 600 mg,
//   absorbție rapidă, biodisponibilitate orală 6–10%), 33146843 (Papi 2021: 30 de voluntari, comprimate de 600 mg, vârf la ~1 oră),
//   1878531 (Gabard și Mascher 1991: 10 voluntari, 200 mg, detectabil până la 12 ore), 28102488 (Rhodes și Braakhuis 2017: doze 1,2–20 g/zi).
// CONTRADICȚIE pe site (raportată, nefolosită): nac-600-mg-cum-sa-combini-n-acetilcisteina scrie „declară 500 mg la 2 capsule”;
//   pagina produsului spune 500 mg per capsulă.
// Poză propusă: sedinta-foto-exterior-recovery-eaa-nac-nitrox-creatina-1.jpg (propusă și de nr. 28) sau de generat.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'nac-80-caps', title: 'NAC – N-acetilcisteină 500 mg, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_NAC_80caps_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'NAC când se ia? Eticheta NAC de la Prime Supplements spune: o capsulă de 500 mg pe zi, de preferat pe stomacul gol. Nu fixează o oră.',
  'Dimineața sau seara: nu am găsit nicio lucrare care să compare cele două momente. Alegi ora pe care o poți repeta zilnic.',
  `În studii, NAC luat pe gură ajunge la vârf în sânge după 1–2 ore (${pubmed('2029805', 'Holdiness, 1991')}); despre absorbția lângă mâncare, aceeași recenzie spune că lipsesc datele.`,
  'În UE, NAC nu are nicio mențiune de sănătate autorizată, deci momentul nu „activează” vreun efect.',
]);

const BODY = `<p><strong>NAC (N-acetilcisteina) se ia așa cum scrie pe eticheta produsului tău. La NAC de la Prime Supplements, eticheta indică o capsulă de 500 mg pe zi, de preferat pe stomacul gol, și nu fixează o oră. Nu am găsit nicio lucrare care să compare dimineața cu seara, așa că alegi momentul pe care îl poți repeta zilnic și păstrezi doza.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplul folosește capsulele noastre de NAC, pentru că le cunoaștem eticheta rând cu rând; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">NAC: când se ia, pe scurt</a></li>
  <li><a href="#eticheta">Ce scrie exact pe etichetă</a></li>
  <li><a href="#dimineata-sau-seara">Dimineața sau seara: ce arată studiile</a></li>
  <li><a href="#stomac-gol">Pe stomacul gol sau la masă</a></li>
  <li><a href="#antrenament">Înainte sau după antrenament</a></li>
  <li><a href="#rutina">Cum îți alegi ora, pe situații</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">NAC: când se ia, pe scurt</h2>
<p>NAC se ia o dată pe zi, în doza de pe etichetă, la ora care îți este cel mai ușor de ținut; nici eticheta, nici <a href="#dimineata-sau-seara">studiile de mai jos</a> nu indică o oră mai bună decât alta.</p>
<p>Singura preferință tipărită pe <a href="/products/nac-80-caps">NAC 500 mg, 80 de capsule</a> este „de preferat pe stomacul gol”. Restul ține de obișnuință: o capsulă luată zilnic la aceeași oră se uită mai greu decât una luată când îți amintești.</p>
<p>Un lucru nu depinde de oră: în UE, N-acetilcisteina nu are nicio mențiune de sănătate autorizată în ${REG}. Niciun moment al zilei nu îi dă unui supliment cu NAC dreptul să promită un efect.</p>

${productBox(P, 'N-acetilcisteină 500 mg pe capsulă, o capsulă pe zi, de preferat pe stomacul gol. Supliment alimentar pentru adulți; atenționările complete sunt pe pagina produsului.', 'Vezi NAC 500 mg')}

<h2 id="eticheta">Ce scrie exact pe etichetă</h2>
<p>Eticheta NAC de la Prime Supplements spune cât iei și cum, dar nu spune la ce oră. Mai jos este fiecare rând, cu ce înseamnă pentru program.</p>
${table(['Ce scrie pe etichetă', 'Ce înseamnă pentru momentul zilei'], [
  ['„1 capsulă pe zi”', 'o singură priză; nu împarți și nu dublezi'],
  ['„De preferat pe stomacul gol”', 'este o preferință, nu o obligație; eticheta nu spune cu câte minute înainte de masă'],
  ['Nicio oră indicată', 'dimineața, la prânz sau seara: alegi tu'],
  ['„A nu se depăși doza recomandată pentru consumul zilnic”', 'dacă ai sărit o zi, a doua zi iei tot o capsulă'],
  ['„Consultă medicul în caz de afecțiuni sau tratament medicamentos”', 'ora se stabilește cu medicul sau farmacistul, dacă iei și medicamente'],
])}
<p>Fiecare capsulă are 500 mg de N-acetilcisteină, iar flaconul de 80 de capsule ajunge 80 de zile. Produsul nu se recomandă persoanelor sub 18 ani și femeilor în perioada de sarcină și alăptare; lista completă este în articolul <a href="/blogs/news/nac-contraindicatii-cine-nu-il-ia">NAC: contraindicații și cine nu îl ia</a>.</p>

<h2 id="dimineata-sau-seara">Dimineața sau seara: ce arată studiile</h2>
<p>Studiile despre NAC luat pe gură, rezumate într-o recenzie de farmacocinetică (${pubmed('2029805', 'Holdiness, 1991')}), au măsurat cât de repede ajunge în sânge și cât rămâne acolo, nu dacă dimineața e mai bună decât seara. Din ce am găsit, nimeni nu a comparat cele două momente.</p>
<ul>
  <li><strong>Cât de repede ajunge în sânge.</strong> O recenzie de farmacocinetică notează că, după o doză orală de 200–400 mg, concentrația maximă în plasmă apare în 1–2 ore (${pubmed('2029805', 'Holdiness, 1991')}). Într-un studiu pe 30 de voluntari sănătoși care au luat comprimate de 600 mg, vârful a apărut la aproximativ o oră (${pubmed('33146843', 'Papi și colab., 2021')}).</li>
  <li><strong>Cât rămâne.</strong> Într-un studiu mic, pe 10 voluntari, după o singură doză de 200 mg substanța a mai putut fi măsurată în plasmă până la 12 ore (${pubmed('1878531', 'Gabard și Mascher, 1991')}).</li>
  <li><strong>Cât se absoarbe.</strong> La 10 voluntari care au luat 600 mg pe nemâncate, formele obișnuite s-au absorbit rapid, iar biodisponibilitatea orală a fost de 6–10% (${pubmed('3803419', 'Borgström și colab., 1986')}).</li>
</ul>
<p>Limitele sunt clare: grupuri mici, doze unice, medicamente cu acetilcisteină, nu capsule de supliment. Aceste lucrări descriu drumul substanței prin corp, nu un efect, și nu spun nimic despre ora din zi.</p>
<p>Concluzia practică: dimineața sau seara este alegerea ta. Dacă seara mănânci târziu, dimineața îți este mai simplu să prinzi stomacul gol.</p>

<h2 id="stomac-gol">Pe stomacul gol sau la masă</h2>
<p>Eticheta preferă stomacul gol, iar studiile nu o contrazic și nici nu o confirmă: recenzia de farmacocinetică spune direct că informațiile despre absorbția în prezența alimentelor lipsesc (${pubmed('2029805', 'Holdiness, 1991')}).</p>
<p>În studiul din 1986, voluntarii au luat doza pe nemâncate (${pubmed('3803419', 'Borgström și colab., 1986')}). Asta arată cum s-a măsurat, nu că mâncarea ar strica ceva.</p>
<ul>
  <li><strong>Varianta de pe etichetă:</strong> capsula cu un pahar cu apă, înainte de masă.</li>
  <li><strong>Dacă nu îți priește așa:</strong> aceeași recenzie trece greața printre efectele nedorite raportate frecvent la acetilcisteină. Dacă simți disconfort pe stomacul gol, întrebi farmacistul dacă o poți lua lângă mâncare.</li>
  <li><strong>Ce nu faci:</strong> nu desfaci capsula și nu mărești doza ca să „compensezi” o masă.</li>
</ul>

<h2 id="antrenament">Înainte sau după antrenament</h2>
<p>Nu există o regulă care să lege capsula de NAC de ora antrenamentului: eticheta nu pomenește antrenamentul, iar studiile la sportivi au folosit alte doze și alte scheme. O meta-analiză a cercetărilor pe sportivi a găsit doze între 1,2 și 20 g pe zi și a conchis că NAC nu poate fi recomandat pentru performanță (${pubmed('28102488', 'Rhodes și Braakhuis, 2017')}). O capsulă are 0,5 g, deci protocoalele din acele studii nu se pot copia cu un flacon de supliment și nici nu ar trebui.</p>
<p>Ce au găsit recenziile, cu limite cu tot, am rezumat în <a href="/blogs/news/nac-sportivi-se-studiaza">NAC pentru sportivi: ce se studiază</a>. Legătura cu cisteina și glutationul este explicată în <a href="/blogs/news/nac-glutationul-legatura-exista">NAC și glutationul: ce legătură există</a>.</p>

<h2 id="rutina">Cum îți alegi ora, pe situații</h2>
<p>Cea mai bună oră pentru NAC este cea pe care o respecți în fiecare zi, cu stomacul gol dacă se poate.</p>
${table(['Situația ta', 'Un moment potrivit', 'De ce'], [
  ['Mănânci micul dejun la oră fixă', 'dimineața, înainte de micul dejun', 'stomacul este gol după noapte'],
  ['Sari peste micul dejun', 'la trezire sau înainte de prânz', 'tot înainte de prima masă'],
  ['Dimineața iei medicamente', 'ora pe care ți-o spune medicul sau farmacistul', 'eticheta cere acordul lor'],
  ['Cinezi devreme', 'seara, la câteva ore după cină', 'rămâne o variantă pe stomacul gol'],
  ['Uiți des capsulele', 'lângă un obicei fix, de exemplu periajul dinților', 'obiceiul ține locul alarmei'],
])}
<ul>
  <li><strong>Cu apă:</strong> înghiți capsula întreagă, cu un pahar cu apă.</li>
  <li><strong>Cu alte suplimente:</strong> vezi <a href="/blogs/news/nac-600-mg-cum-sa-combini-n-acetilcisteina">cum combini NAC cu vitamina C și seleniu</a>, fiecare în doza de pe eticheta lui.</li>
  <li><strong>Dacă iei acetilcisteină ca medicament:</strong> nu adaugi capsule peste, fără să întrebi medicul.</li>
</ul>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). Alte capsule cu un singur ingredient activ găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

${productBox(P, 'Flacon cu 80 de capsule, 500 mg de N-acetilcisteină pe capsulă, o capsulă pe zi. Nu se recomandă sub 18 ani, în sarcină și în alăptare.', 'Comandă NAC 500 mg')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>NAC: când se ia?</h3>
<p>O dată pe zi, în doza de pe etichetă. La NAC de la Prime Supplements: o capsulă de 500 mg, de preferat pe stomacul gol. Eticheta nu indică o oră, deci alegi una pe care o poți repeta zilnic.</p>
<h3>NAC se ia dimineața sau seara?</h3>
<p>Oricare. Nu am găsit nicio lucrare care să compare dimineața cu seara, iar eticheta nu alege. Dimineața, înainte de micul dejun, este de obicei cel mai simplu mod de a prinde stomacul gol.</p>
<h3>NAC se ia pe stomacul gol sau după masă?</h3>
<p>Eticheta spune „de preferat pe stomacul gol”. O recenzie de farmacocinetică notează că lipsesc datele despre absorbția lângă alimente (${pubmed('2029805', 'Holdiness, 1991')}). Dacă îți face rău pe nemâncate, întreabă farmacistul.</p>
<h3>NAC se ia înainte sau după antrenament?</h3>
<p>Eticheta nu leagă capsula de antrenament, iar studiile la sportivi au folosit doze mult mai mari, fără o concluzie favorabilă (${pubmed('28102488', 'Rhodes și Braakhuis, 2017')}). Păstrezi ora ta obișnuită.</p>
<h3>Câte capsule de NAC se iau pe zi?</h3>
<p>Una. Eticheta indică o capsulă de 500 mg pe zi și cere să nu depășești doza recomandată pentru consumul zilnic.</p>
<h3>Ce fac dacă am uitat capsula de NAC?</h3>
<p>A doua zi iei tot o capsulă, la ora obișnuită. Nu iei două ca să recuperezi ziua sărită.</p>`;

const SOURCES = sources([
  src('Holdiness MR. Clinical pharmacokinetics of N-acetylcysteine. Clin Pharmacokinet. 1991;20(2):123-34.', '2029805', '10.2165/00003088-199120020-00004'),
  src('Borgström L, Kågedal B, Paulsen O. Pharmacokinetics of N-acetylcysteine in man. Eur J Clin Pharmacol. 1986;31(2):217-22.', '3803419', '10.1007/BF00606662'),
  src('Papi A, Di Stefano AFD, Radicioni M. Pharmacokinetics and Safety of Single and Multiple Doses of Oral N-Acetylcysteine in Healthy Chinese and Caucasian Volunteers: An Open-Label, Phase I Clinical Study. Adv Ther. 2021;38(1):468-478.', '33146843', '10.1007/s12325-020-01542-4'),
  src('Gabard B, Mascher H. Endogenous plasma N-acetylcysteine and single dose oral bioavailability from two different formulations as determined by a new analytical method. Biopharm Drug Dispos. 1991;12(5):343-53.', '1878531', '10.1002/bdd.2510120504'),
  src('Rhodes K, Braakhuis A. Performance and Side Effects of Supplementation with N-Acetylcysteine: A Systematic Review and Meta-Analysis. Sports Med. 2017;47(8):1619-1636.', '28102488', '10.1007/s40279-017-0677-3'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'nac-sportivi-se-studiaza', title: 'NAC pentru sportivi: ce se studiază', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-nac-sportivi-se-studiaza.jpg?v=1796533318', summary: 'Ce au găsit meta-analizele despre NAC la efort și ce rămâne neclar.' },
  { handle: 'nac-glutationul-legatura-exista', title: 'NAC și glutationul: ce legătură există', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-nac-glutationul-legatura-exista-din-sedinta-foto-exterior-recovery-eaa-nac-1.jpg?v=1794657773', summary: 'NAC este o formă de cisteină, iar glutationul se construiește și din cisteină.' },
]);

const META = {
  handle: 'nac-cand-se-ia-dimineata-sau-seara',
  title: 'NAC când se ia: dimineața sau seara și ce scrie pe etichetă',
  seoTitle: 'NAC: când se ia, dimineața sau seara? Ce spune eticheta',
  seoDesc: 'NAC: când se ia? Eticheta indică o capsulă de 500 mg pe zi, de preferat pe stomacul gol, fără oră fixă. Vezi ce arată studiile și cum alegi momentul.',
  summary: 'NAC (N-acetilcisteina) se ia după eticheta produsului: la NAC de la Prime Supplements, o capsulă de 500 mg pe zi, de preferat pe stomacul gol. Eticheta nu fixează o oră, iar studiile nu au comparat dimineața cu seara, deci alegi momentul pe care îl poți repeta zilnic.',
  keyword: 'nac când se ia',
  tags: ['Sănătate', 'hub:vitamine-si-minerale', 'intent:cand-se-ia:nac'],
  imageAlt: '',
  intrebariRadar: ['NAC: când se ia?', 'NAC se ia dimineața sau seara?', 'NAC se ia pe stomacul gol sau după masă?', 'NAC se ia înainte sau după antrenament?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['imunit', 'cel mai bun', 'ajută la', 'curăț', 'expector', 'antioxid', 'beneficii', 'face efect', 'somn'], ['beneficii', 'antioxid', 'imunit', 'efect']);
