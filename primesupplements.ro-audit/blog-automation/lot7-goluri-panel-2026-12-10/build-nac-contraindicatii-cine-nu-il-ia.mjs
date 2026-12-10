// Lotul 7, extinderea din 10.12.2026, nr. 28: articol NOU „nac contraindicații” · „nac beneficii și contraindicații”.
// Anti-dublare (verificat 10.12.2026, articles title:nac* + curl):
//   publicate (200): nac-glutationul-legatura-exista (15.11), nac-sportivi-se-studiaza (7.12), nac-600-mg-cum-sa-combini-n-acetilcisteina (14.05).
//   NEPUBLICATE, cu redirect 301 spre /products/nac-80-caps: cand-se-ia-nac-dimineata-sau-seara, nac-supliment-utilizarea-n-acetilcisteinei-termen-lung
//   („NAC: efecte secundare și siguranța pe termen lung”), nac-600mg-semne-nevoie-nac-rezultate-reale → NU se leagă.
//   Suprapunere parțială: nac-600-mg-cum-sa-combini… are o secțiune scurtă „Siguranță și contraindicații” (astm, nitroglicerină „conform
//   ghidurilor Mayo Clinic”, fără sursă PubMed). Aici: articol dedicat, doar atenționările de pe etichetă + când întrebi medicul; „beneficiile”
//   se tratează ca „nu există mențiune autorizată + ce arată recenziile, cu limite” și se trimite spre cele două articole publicate.
//   Handle-ul nu există (articles handle:… gol, URL 404).
// Fapte de produs (Admin API, doar citire, 10.12.2026): nac-80-caps ACTIVE, totalInventory 303; 500 mg N-acetilcisteină/capsulă; 1 capsulă/zi,
//   de preferat pe stomacul gol; 80 capsule (63,2 g) = 80 de zile; maltodextrină, fosfat tricalcic, capsulă din gelatină; atenționări:
//   „a nu se lăsa la îndemâna și la vederea copiilor mici; nu se recomandă persoanelor sub 18 ani, femeilor în perioada de sarcină și alăptare;
//   consultă medicul în caz de afecțiuni sau tratament medicamentos”; unitate care procesează lapte, ou, soia, gluten, pește.
// Mențiuni de sănătate: NAC NU are nicio mențiune autorizată în UE; nu se folosește niciuna.
// Studii verificate azi, 10.12.2026 (efetch rezumat): 33326056 (Calverley 2021; analiză sponsorizată de un producător, conform declarației
//   de interese), 34208683 (Tenório 2021), 3127076 (Horowitz 1988; NAC intravenos + nitroglicerină, 46 de pacienți), 28102488 (Rhodes și
//   Braakhuis 2017), 37299425 (Fernández-Lázaro 2023).
// Poză propusă: sedinta-foto-exterior-recovery-eaa-nac-nitrox-creatina-1.jpg (Constanța; -recovery-eaa-nac-1 e deja pe nac-glutationul…).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'nac-80-caps', title: 'NAC – N-acetilcisteină 500 mg, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_NAC_80caps_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'NAC (N-acetilcisteina) vândut ca supliment alimentar nu are prospect; contraindicațiile sunt atenționările de pe etichetă.',
  'Pe eticheta NAC de la Prime Supplements: nu se recomandă persoanelor sub 18 ani și femeilor în perioada de sarcină și alăptare; cu afecțiuni sau tratament medicamentos, consulți medicul.',
  'Doza de pe etichetă este o capsulă de 500 mg pe zi, de preferat pe stomacul gol; nu o depășești.',
  'În UE, NAC nu are nicio mențiune de sănătate autorizată, deci „beneficiile” nu pot fi promise de un supliment.',
]);

const BODY = `<p><strong>Pentru NAC contraindicații înseamnă atenționările de pe etichetă: ca supliment alimentar, NAC (N-acetilcisteina) nu are un prospect. La NAC de la Prime Supplements, eticheta spune că nu se recomandă persoanelor sub 18 ani și femeilor în perioada de sarcină și alăptare, iar cine are o afecțiune sau ia medicamente consultă medicul înainte.</strong> Doza este o capsulă de 500 mg pe zi și nu se depășește.</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplul folosește capsulele noastre de NAC, pentru că le cunoaștem eticheta rând cu rând; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#pe-eticheta">NAC: contraindicații de pe etichetă</a></li>
  <li><a href="#medicament-sau-supliment">De ce un supliment cu NAC nu are prospect</a></li>
  <li><a href="#cand-intrebi">Când întrebi medicul sau farmacistul</a></li>
  <li><a href="#efecte-secundare">Ce au raportat studiile despre efectele secundare</a></li>
  <li><a href="#beneficii">NAC: beneficii și contraindicații, ce se poate spune</a></li>
  <li><a href="#cum-il-iei">Cum iei NAC după etichetă</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="pe-eticheta">NAC: contraindicații de pe etichetă</h2>
<p>Contraindicațiile unui supliment cu NAC sunt cele tipărite pe eticheta lui. Mai jos sunt atenționările de pe <a href="/products/nac-80-caps">NAC 500 mg, 80 de capsule</a>, așa cum apar pe produs, și ce înseamnă fiecare în practică.</p>
${table(['Ce scrie pe etichetă', 'Ce înseamnă pentru tine'], [
  ['„Nu se recomandă persoanelor sub 18 ani”', 'produsul este pentru adulți; nu îl dai unui adolescent'],
  ['„Nu se recomandă femeilor în perioada de sarcină și alăptare”', 'în aceste perioade nu îl iei'],
  ['„Consultă medicul în caz de afecțiuni sau tratament medicamentos”', 'întrebi înainte, cu lista de medicamente la tine'],
  ['„A nu se depăși doza recomandată pentru consumul zilnic”', 'o capsulă de 500 mg pe zi, nu mai mult'],
  ['„A nu se lăsa la îndemâna și la vederea copiilor mici”', 'ții flaconul închis, sus'],
  ['Alergeni: produs într-o unitate care procesează și lapte, ou, soia, gluten, pește', 'contează dacă ai o alergie alimentară severă'],
])}
<p>Încă două lucruri de pe lista de ingrediente: capsula este din gelatină, deci produsul nu se potrivește celor care evită ingredientele de origine animală.</p>

${productBox(P, 'N-acetilcisteină 500 mg pe capsulă, o capsulă pe zi, de preferat pe stomacul gol. Supliment alimentar pentru adulți; atenționările complete sunt pe pagina produsului.', 'Vezi NAC 500 mg')}

<h2 id="medicament-sau-supliment">De ce un supliment cu NAC nu are prospect</h2>
<p>Acetilcisteina există în două forme juridice diferite: ca medicament, cu prospect și indicații stabilite de medic, și ca supliment alimentar, cu etichetă. Cine caută „NAC prospect” găsește de obicei prospectul medicamentului, care nu se aplică unei capsule vândute ca supliment.</p>
<p>O recenzie din 2021 descrie NAC ca medicament folosit pe scară largă în spitale și ca mucolitic, cu un profil de siguranță cunoscut, la care efectele nedorite sunt rare și depind de calea de administrare și de dozele mari (${pubmed('34208683', 'Tenório și colab., 2021')}). Aceeași recenzie notează că, în studiile clinice pe alte utilizări, eficiența rămâne limitată. Toate acestea privesc medicamentul, sub control medical.</p>
<p>Un supliment alimentar nu se folosește în locul unui medicament. Dacă medicul ți-a prescris acetilcisteină, nu adaugi capsule de NAC peste, fără să îl întrebi.</p>

<h2 id="cand-intrebi">Când întrebi medicul sau farmacistul</h2>
<p>Întrebi medicul sau farmacistul înainte de NAC ori de câte ori ai o afecțiune sau iei un medicament, cum cere eticheta. Situațiile în care întrebarea merită pusă direct:</p>
<ul>
  <li><strong>Iei deja acetilcisteină ca medicament</strong> (sirop, plicuri, comprimate efervescente): dozele se adună.</li>
  <li><strong>Iei nitroglicerină sau alți nitrați.</strong> Într-un studiu dublu-orb pe 46 de pacienți internați, la cei care au primit nitroglicerină și NAC în perfuzie a apărut hipotensiune cu simptome la 7 pacienți, față de niciunul în grupul fără NAC (${pubmed('3127076', 'Horowitz și colab., 1988')}). Dozele erau intravenoase, de ordinul gramelor, nu o capsulă; tocmai de aceea decizia aparține medicului.</li>
  <li><strong>Iei un tratament zilnic</strong> pentru inimă, tensiune, coagulare sau plămâni: spui farmacistului că vrei să adaugi NAC.</li>
  <li><strong>Ai astm</strong> sau ai avut reacții la medicamente cu acetilcisteină.</li>
  <li><strong>Ai o intervenție chirurgicală programată:</strong> spui medicului toate suplimentele pe care le iei.</li>
  <li><strong>Ai stomac sensibil:</strong> eticheta recomandă capsula „de preferat pe stomacul gol”; dacă îți face rău așa, întreabă farmacistul.</li>
</ul>
<p>Sub 18 ani, în sarcină și în alăptare, răspunsul e deja pe etichetă: produsul nu se recomandă.</p>

<h2 id="efecte-secundare">Ce au raportat studiile despre efectele secundare</h2>
<p>În studii, efectele nedorite raportate cel mai des la NAC luat pe gură sunt cele digestive, iar riscul pare să crească odată cu doza (${pubmed('28102488', 'Rhodes și Braakhuis, 2017')}). Datele vin însă din doze mult mai mari decât o capsulă pe zi.</p>
<p>O meta-analiză a inclus 17 studii despre efecte secundare, cu doze între 1,2 și 20 g pe zi (doza tipică: 5,8 g). Raportul de șanse pentru efecte secundare față de placebo a fost 1,11, cu interval de încredere de la 0,88 la 1,39, adică fără o diferență clară; o sub-analiză a sugerat mai multe efecte secundare la doze mai mari, iar autoarele spun că riscul rămâne neclar (${pubmed('28102488', 'Rhodes și Braakhuis, 2017')}).</p>
<p>O recenzie a 41 de lucrări cu NAC la cel puțin 600 mg pe zi, până la 3.000 mg, la pacienți cu boli respiratorii cronice, a găsit un profil de siguranță asemănător la dozele mari și la cele standard; simptomele gastrointestinale au apărut, dar nu mai des decât în grupurile de control (${pubmed('33326056', 'Calverley și colab., 2021')}). Limite: pacienți urmăriți de medici, iar analiza a fost sponsorizată de un producător de medicamente, conform declarației autorilor.</p>
<p>La bărbați adulți sănătoși, o recenzie sistematică a 16 studii controlate nu a consemnat evenimente adverse grave (${pubmed('37299425', 'Fernández-Lázaro și colab., 2023')}). Niciuna dintre aceste lucrări nu a urmărit minori, femei însărcinate sau care alăptează; de aici și prudența de pe etichetă. Dacă apare ceva neobișnuit, oprești NAC și vorbești cu medicul.</p>

<h2 id="beneficii">NAC: beneficii și contraindicații, ce se poate spune</h2>
<p>Despre „beneficii” se poate spune un singur lucru sigur: în UE, NAC nu are nicio mențiune de sănătate autorizată, deci un supliment nu are voie să promită vreun efect. NAC este forma acetilată a aminoacidului cisteină; atât descrie eticheta.</p>
<p>Ce s-a studiat la sportivi: aceeași meta-analiză din 2017 a găsit o diferență medie de performanță de 0,29%, cu interval de la −0,67 la 1,25, și a conchis că NAC nu poate fi recomandat în acest scop (${pubmed('28102488', 'Rhodes și Braakhuis, 2017')}). Detaliile sunt în <a href="/blogs/news/nac-sportivi-se-studiaza">NAC pentru sportivi: ce se studiază</a>, iar partea de biochimie în <a href="/blogs/news/nac-glutationul-legatura-exista">NAC și glutationul: ce legătură există</a>.</p>

<h2 id="cum-il-iei">Cum iei NAC după etichetă</h2>
<p>NAC de la Prime Supplements se ia câte o capsulă pe zi, de preferat pe stomacul gol, fără să depășești doza recomandată pentru consumul zilnic. Flaconul de 80 de capsule ajunge 80 de zile.</p>
<ul>
  <li><strong>Doza:</strong> 500 mg de N-acetilcisteină, o dată pe zi. Nu iei două capsule ca să „recuperezi” o zi sărită.</li>
  <li><strong>Momentul:</strong> eticheta nu fixează o oră; alegi una pe care o poți repeta.</li>
  <li><strong>Cu alte suplimente:</strong> vezi <a href="/blogs/news/nac-600-mg-cum-sa-combini-n-acetilcisteina">cum combini NAC cu vitamina C și seleniu</a>, fiecare în doza de pe eticheta lui.</li>
  <li><strong>Păstrare:</strong> la loc răcoros, ferit de lumină, umiditate și căldură excesivă.</li>
</ul>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(P, 'Flacon cu 80 de capsule, 500 mg de N-acetilcisteină pe capsulă, o capsulă pe zi. Nu se recomandă sub 18 ani, în sarcină și în alăptare.', 'Comandă NAC 500 mg')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce contraindicații are NAC?</h3>
<p>Ca supliment, cele de pe etichetă: nu se recomandă persoanelor sub 18 ani și femeilor în perioada de sarcină și alăptare, iar în caz de afecțiuni sau tratament medicamentos consulți medicul. Doza zilnică nu se depășește.</p>
<h3>Care sunt beneficiile și contraindicațiile NAC?</h3>
<p>Beneficii nu pot fi promise: în UE, NAC nu are nicio mențiune de sănătate autorizată, iar studiile la sportivi nu arată un efect clar (${pubmed('28102488', 'Rhodes și Braakhuis, 2017')}). Contraindicațiile sunt atenționările de pe etichetă: minori, sarcină, alăptare, afecțiuni și tratamente doar cu acordul medicului.</p>
<h3>Cine nu ar trebui să ia NAC?</h3>
<p>Persoanele sub 18 ani și femeile însărcinate sau care alăptează, conform etichetei. Cine are o afecțiune, ia medicamente zilnic sau ia deja acetilcisteină ca medicament întreabă întâi medicul.</p>
<h3>Ce efecte secundare are NAC?</h3>
<p>În studii, cele mai des raportate sunt cele digestive, iar o meta-analiză a sugerat că apar mai des la doze mari, de ordinul gramelor pe zi (${pubmed('28102488', 'Rhodes și Braakhuis, 2017')}). Dacă observi ceva neobișnuit, oprești capsulele și vorbești cu medicul.</p>
<h3>Pot lua NAC împreună cu medicamente?</h3>
<p>Doar după ce întrebi medicul sau farmacistul, cum scrie pe etichetă. Spune-le în mod special dacă iei nitroglicerină, alți nitrați sau acetilcisteină ca medicament.</p>
<h3>NAC supliment are prospect?</h3>
<p>Nu. Prospect au doar medicamentele cu acetilcisteină. Un supliment alimentar are etichetă, cu doza, ingredientele și atenționările.</p>

<p>Alte capsule cu un singur ingredient activ găsești în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Tenório MCDS și colab. N-Acetylcysteine (NAC): Impacts on Human Health. Antioxidants (Basel). 2021;10(6):967.', '34208683', '10.3390/antiox10060967'),
  src('Rhodes K, Braakhuis A. Performance and Side Effects of Supplementation with N-Acetylcysteine: A Systematic Review and Meta-Analysis. Sports Med. 2017;47(8):1619-1636.', '28102488', '10.1007/s40279-017-0677-3'),
  src('Calverley P, Rogliani P, Papi A. Safety of N-Acetylcysteine at High Doses in Chronic Respiratory Diseases: A Review. Drug Saf. 2021;44(3):273-290.', '33326056', '10.1007/s40264-020-01026-y'),
  src('Horowitz JD și colab. Combined use of nitroglycerin and N-acetylcysteine in the management of unstable angina pectoris. Circulation. 1988;77(4):787-94.', '3127076', '10.1161/01.cir.77.4.787'),
  src('Fernández-Lázaro D și colab. Influence of N-Acetylcysteine Supplementation on Physical Performance and Laboratory Biomarkers in Adult Males: A Systematic Review of Controlled Trials. Nutrients. 2023;15(11):2463.', '37299425', '10.3390/nu15112463'),
]);

const RELATED = related([
  { handle: 'nac-sportivi-se-studiaza', title: 'NAC pentru sportivi: ce se studiază', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-nac-sportivi-se-studiaza.jpg?v=1796533318', summary: 'Ce au găsit meta-analizele despre NAC la efort și ce rămâne neclar.' },
  { handle: 'nac-glutationul-legatura-exista', title: 'NAC și glutationul: ce legătură există', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-nac-glutationul-legatura-exista-din-sedinta-foto-exterior-recovery-eaa-nac-1.jpg?v=1794657773', summary: 'NAC este o formă de cisteină, iar glutationul se construiește și din cisteină.' },
]);

const META = {
  handle: 'nac-contraindicatii-cine-nu-il-ia',
  title: 'NAC contraindicații: cine nu ar trebui să îl ia',
  seoTitle: 'NAC contraindicații: cine nu ar trebui să îl ia',
  seoDesc: 'NAC contraindicații: ce scrie pe eticheta unui supliment cu N-acetilcisteină, cine nu îl ia, când întrebi medicul și ce au raportat studiile.',
  summary: 'NAC (N-acetilcisteina) ca supliment nu are prospect; contraindicațiile sunt atenționările de pe etichetă: nu se recomandă sub 18 ani și femeilor în perioada de sarcină și alăptare, iar cu afecțiuni sau tratament medicamentos consulți medicul. În UE, NAC nu are mențiuni de sănătate autorizate.',
  keyword: 'nac contraindicații',
  tags: ['Sănătate', 'hub:vitamine-si-minerale', 'intent:contraindicatii:nac'],
  imageAlt: '',
  intrebariRadar: ['Ce contraindicații are NAC?', 'Care sunt beneficiile și contraindicațiile NAC?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['imunit', 'cel mai bun', 'ajută la', 'curăț', 'expector'], ['beneficii', 'antioxid', 'imunit']);
