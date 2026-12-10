// Lotul 7 (10.12.2026), extinderea a doua, nr. 71: articol NOU „Creatină fără antrenament: are sens?” (BRIEF.md).
// Căutări (Google România): „creatină fără antrenament”, „creatină fără sală” – puse ca întrebări <h3> în FAQ.
// Dubluri verificate (Admin API + live, 10.12.2026): handle-ul nu există. Articolele publicate despre creatină (ce-este-creatina,
//   cum-se-ia-creatina, cand-se-ia-creatina-inainte-sau-dupa-antrenament, creatina-femei-beneficii-doza-mituri, pauza-de-creatina) răspund
//   doar la „o iau și în zilele fără antrenament?” (zile de pauză), nu la „are rost dacă nu mă antrenez deloc?”. Aici e unghiul din handle:
//   omul care nu face sală / nu face sport; zilele de pauză și pauza de creatină sunt doar legate.
//   la-ce-ajuta-creatina-mentiunea-autorizata este nepublicat și redirecționat (301) spre ce-este-creatina: nelegat.
// Fapte de produs (Admin API, doar citire, 10.12.2026; ACTIVE, cu stoc):
//   creatina-creapure (134): creatină monohidrată micronizată (Creapure®), un singur ingredient; porție 5 g; doza zilnică 3–5 g;
//     „pe durata utilizării consumi suficiente lichide”; „pentru adulții care fac antrenamente de mare intensitate”;
//     nu se recomandă sub 18 ani, în sarcină și alăptare; afecțiuni sau tratament: medicul.
//   creatina-monohidrat-micronized-300g-fara-aroma (183): 5000 mg / porție de 5 g, 60 de porții (fapte citite azi de agentul nr. 40 din
//     Admin API și reverificate pe pagina produsului).
// Mențiuni (text oficial RO, citit azi de pe publications.europa.eu/resource/celex/32012R0432 și .../32017R0672, Accept-Language: ro):
//   432/2012: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”;
//     aport zilnic de 3 g; doar pentru produsele destinate adulților care efectuează exerciții fizice de mare intensitate.
//   2017/672 (rubrică introdusă în anexa la 432/2012): „Consumul zilnic de creatină poate potența efectul antrenamentului de rezistență
//     asupra forței musculare la adulții cu vârste de peste 55 de ani”; 3 g/zi + antrenament de rezistență de cel puțin trei ori pe
//     săptămână, mai multe săptămâni, la cel puțin 65%–75% din sarcina maximă pentru o repetiție.
// Studii verificate azi cu esummary + efetch (rezumat citit): 42578920 (Chun 2026), 24576864 (Devries și Phillips 2014),
//   1327657 (Harris 1992), 8828669 (Hultman 1996), 17430086 (Brosnan 2007). Din bibliotecă: 26509366 (Deminice 2016).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const REG672 = '<a href="https://eur-lex.europa.eu/eli/reg_impl/2017/672/oj" rel="noopener">Regulamentul de punere în aplicare (UE) 2017/672</a>';
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const MICRO = { handle: 'creatina-monohidrat-micronized-300g-fara-aroma', title: 'Creatină monohidrată micronizată fără aromă, 300 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINE300g1.jpg?v=1794828954' };

const SHORT = shortBox([
  'Fără antrenament, creatina tot ajunge în mușchi, dar rezerva nu are la ce să fie folosită.',
  'Ambele mențiuni de sănătate autorizate în UE pentru creatină sunt legate de efort, nu de creatina luată singură.',
  '„Fără sală” nu înseamnă „fără efort”: sprinturile, sporturile de echipă sau exercițiile cu greutatea corpului intră la efort intens.',
  'În zilele de pauză dintre antrenamente o iei în continuare; doza de pe etichetă este zilnică.',
]);

const BODY = `<p><strong>Creatina fără antrenament are puțin sens. Rezerva din mușchi crește și dacă nu te antrenezi, dar ambele mențiuni de sănătate autorizate în UE sunt legate de efort: exerciții scurte, de mare intensitate, sau antrenament de rezistență după 55 de ani. Creatina fără sală are rost doar dacă faci alt efort intens; în zilele de pauză o iei în continuare.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv creatină. Tocmai de aceea spunem și când nu are rost s-o cumperi; exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Creatină fără antrenament: când are sens și când nu</a></li>
  <li><a href="#mentiuni">Ce spun cele două mențiuni autorizate în UE</a></li>
  <li><a href="#muschi">Ce se întâmplă în mușchi dacă nu te antrenezi</a></li>
  <li><a href="#studii">Ce arată studiile pe oameni care nu se antrenează</a></li>
  <li><a href="#fara-sala">Creatină fără sală, dar cu alt sport</a></li>
  <li><a href="#ce-faci">Ce faci dacă totuși vrei s-o iei</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Creatină fără antrenament: când are sens și când nu</h2>
<p>Creatina are sens acolo unde există un efort scurt și intens care să folosească rezerva din mușchi. „Fără antrenament” acoperă însă situații diferite.</p>
${table(['Situația ta', 'Are sens creatina?', 'De ce'], [
  ['Nu faci niciun sport', 'puțin', 'mențiunile autorizate cer efort; întâi mișcarea, apoi suplimentul'],
  ['Zile de pauză între antrenamente', 'da, continui', 'doza de pe etichetă este zilnică, nu „pe antrenament”'],
  ['Pauză de 2–3 săptămâni (concediu, răceală)', 'poți continua sau opri', 'după oprire, rezerva scade treptat, în aproximativ 30 de zile'],
  ['Fără sală, dar cu sprinturi, fotbal, arte marțiale, exerciții cu greutatea corpului', 'da', 'este efort scurt, repetat, de mare intensitate'],
  ['Doar mers pe jos, yoga sau alergare ușoară', 'puțin probabil', 'nu este efortul descris în mențiune'],
  ['Peste 55 de ani, fără antrenament de rezistență', 'puțin', 'mențiunea pentru această vârstă cere antrenament de cel puțin trei ori pe săptămână'],
])}
<p>Bazele sunt în ghidul <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>

${productBox(CREA, 'Un singur ingredient: creatină monohidrată micronizată (Creapure®). Porție de 5 g; doza zilnică recomandată pe etichetă: 3–5 g de creatină. Pentru adulții care fac antrenamente de mare intensitate.', 'Vezi Creatina Creapure®')}

<h2 id="mentiuni">Ce spun cele două mențiuni autorizate în UE</h2>
<p>Ambele mențiuni de sănătate autorizate pentru creatină pun o condiție de efort. Prima, din ${REG}: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”. Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină, iar mențiunea privește doar adulții care efectuează exerciții fizice de mare intensitate.</p>
<p>A doua a fost adăugată prin ${REG672}: „Consumul zilnic de creatină poate potența efectul antrenamentului de rezistență asupra forței musculare la adulții cu vârste de peste 55 de ani”. Condițiile sunt scrise negru pe alb: 3 g de creatină pe zi, împreună cu un antrenament de rezistență făcut de cel puțin trei ori pe săptămână, timp de mai multe săptămâni, la o intensitate de cel puțin 65%–75% din sarcina maximă pentru o repetiție.</p>
<p>Nicio mențiune nu spune că creatina face ceva de una singură.</p>

<h2 id="muschi">Ce se întâmplă în mușchi dacă nu te antrenezi</h2>
<p>Creatina ajunge în mușchi și dacă nu te antrenezi: rezerva crește în repaus, doar că nu este folosită. Într-un studiu clasic, 5 g de creatină monohidrată luate de patru–șase ori pe zi, cel puțin două zile, au crescut creatina totală din mușchiul coapsei la 17 persoane, cel mai mult la cele care porneau cu o rezervă mică (${pubmed('1327657', 'Harris și colab., 1992')}).</p>
<p>Nu e nevoie de doze mari. Într-un studiu pe 31 de bărbați, 3 g pe zi au crescut creatina totală din mușchi cu aproximativ 20% în 28 de zile; după oprire, nivelul a revenit treptat în aproximativ 30 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}).</p>
<p>Rezerva aceasta are un rol precis: creatina și fosfocreatina funcționează ca o rezervă pentru refacerea ATP-ului, molecula din care mușchiul ia energie în eforturile intense (${pubmed('17430086', 'Brosnan și Brosnan, 2007')}). Dacă efortul intens lipsește, rezerva stă plină și atât. Cântarul poate urca puțin, din apa reținută în mușchi; am explicat în <a href="/blogs/news/creatina-si-retentia-de-apa">creatina și retenția de apă</a>.</p>

<h2 id="studii">Ce arată studiile pe oameni care nu se antrenează</h2>
<p>Studiile pe creatină fără antrenament sunt puține, iar cele mai multe dovezi vin din creatină plus antrenament de forță. O meta-analiză pe 357 de adulți în vârstă, cu aproximativ 12 săptămâni de antrenament de rezistență, a găsit că grupurile cu creatină au câștigat mai multă masă fără grăsime și mai multă forță la presa de piept și la presa de picioare decât grupurile care doar s-au antrenat (${pubmed('24576864', 'Devries și Phillips, 2014')}). Toți participanții făceau antrenament.</p>
<p>Un studiu recent a privit și varianta fără exerciții. Dintre 64 de adulți sedentari de 45–65 de ani urmăriți 12 săptămâni, cei care au luat creatină fără program de exerciții au avut creșteri ale masei fără grăsime, ale forței și ale rezistenței musculare față de placebo (${pubmed('42578920', 'Chun și colab., 2026')}).</p>
<p>Limitele sunt importante. Participanții și-au ales singuri grupul, cu sau fără exerciții. Doza a fost de 10 g pe zi, dublul porției de pe eticheta noastră. Studiul a durat 12 săptămâni, iar unul dintre autori declară legături cu un producător de creatină. Un singur studiu nu schimbă mențiunile autorizate, deci nu promitem nimic pe baza lui.</p>

<h2 id="fara-sala">Creatină fără sală, dar cu alt sport</h2>
<p>Creatina nu cere abonament la sală: mențiunea vorbește despre exerciții de scurtă durată și de mare intensitate, oriunde le-ai face. Sprinturile, intervalele, repetările în pantă, sporturile de echipă și exercițiile cu greutatea corpului făcute aproape de limită intră aici.</p>
<p>Nu intră plimbarea, yoga sau alergarea ușoară, în ritm constant. Dacă mănânci puțină carne și pește, dieta îți aduce foarte puțină creatină (${pubmed('17430086', 'Brosnan și Brosnan, 2007')}); detaliile sunt în <a href="/blogs/news/creatina-vegetarieni-vegani-conteaza">creatina pentru vegetarieni și vegani</a>.</p>

<h2 id="ce-faci">Ce faci dacă totuși vrei s-o iei</h2>
<p>Dacă nu te antrenezi deloc, cel mai util pas nu este creatina, ci două–trei antrenamente de forță pe săptămână; creatina vine după. Dacă o iei oricum, urmezi eticheta.</p>
<ul>
  <li><strong>Doza:</strong> <a href="/products/creatina-creapure">Creatina Creapure®</a> are porția de 5 g și doza zilnică de 3–5 g de creatină. Nu depăși doza zilnică recomandată.</li>
  <li><strong>Lichide:</strong> eticheta cere să consumi suficiente lichide pe parcursul zilei.</li>
  <li><strong>Cine nu o ia:</strong> nu se recomandă sub 18 ani, în sarcină și în perioada de alăptare. Cu o afecțiune, mai ales a rinichilor, sau cu un tratament, întrebi medicul; vezi <a href="/blogs/news/creatina-contraindicatii-cine-nu-o-ia">contraindicațiile creatinei</a>.</li>
  <li><strong>Zilele de pauză:</strong> dacă te antrenezi de obicei, nu o întrerupi în zilele libere. Despre opriri mai lungi am scris în <a href="/blogs/news/pauza-de-creatina">pauza de creatină</a>.</li>
</ul>
<p>Varianta simplă, fără aromă, este <a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">creatina monohidrată micronizată</a>. Toate formatele sunt în colecția <a href="/collections/creatina">Creatină</a>, iar dozele pe greutate în <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>.</p>

${productBox(MICRO, 'Creatină monohidrată, fără aromă: 5000 mg pe porția de 5 g, 60 de porții în tub. Se amestecă în 300–500 ml de apă.', 'Vezi creatina micronizată')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Creatină fără antrenament: are sens?</h3>
<p>Puțin. Rezerva din mușchi crește și fără antrenament, dar mențiunile autorizate în UE sunt legate de efort scurt și intens sau de antrenament de rezistență după 55 de ani. Fără efort, nu ai la ce folosi rezerva.</p>
<h3>Creatină fără sală: se poate lua?</h3>
<p>Da, dacă faci alt efort intens: sprinturi, intervale, sporturi de echipă, exerciții cu greutatea corpului. Mențiunea nu pomenește sala, ci exercițiile de scurtă durată și de mare intensitate, la un consum zilnic de 3 g de creatină.</p>
<h3>Iau creatina și în zilele fără antrenament?</h3>
<p>Da. Doza de pe etichetă este zilnică, iar rezerva din mușchi se ține cu un aport constant.</p>
<h3>Mă îngraș dacă iau creatină și nu fac sport?</h3>
<p>Cântarul poate urca din apa reținută în mușchi, nu din grăsime. Într-un studiu pe 13 fotbaliști, șapte zile cu doze mari au adus 1,0 kg în plus și 2,3 litri de apă în corp față de placebo (${pubmed('26509366', 'Deminice și colab., 2016')}).</p>
<h3>Ce se întâmplă dacă iau creatină o lună și nu mă antrenez?</h3>
<p>Rezerva din mușchi se umple și rămâne plină cât timp o iei. Dacă oprești, revine la nivelul de dinainte în aproximativ 30 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}).</p>`;

const SOURCES = sources([
  src('Harris RC, Söderlund K, Hultman E. Elevation of creatine in resting and exercised muscle of normal subjects by creatine supplementation. Clin Sci (Lond). 1992;83(3):367-74.', '1327657', '10.1042/cs0830367'),
  src('Hultman E și colab. Muscle creatine loading in men. J Appl Physiol. 1996;81(1):232-7.', '8828669', '10.1152/jappl.1996.81.1.232'),
  src('Brosnan JT, Brosnan ME. Creatine: endogenous metabolite, dietary, and therapeutic supplement. Annu Rev Nutr. 2007;27:241-61.', '17430086', '10.1146/annurev.nutr.27.061406.093621'),
  src('Devries MC, Phillips SM. Creatine supplementation during resistance training in older adults-a meta-analysis. Med Sci Sports Exerc. 2014;46(6):1194-203.', '24576864', '10.1249/MSS.0000000000000220'),
  src('Chun J și colab. Effects of creatine supplementation with and without exercise and diet intervention on body composition, cognitive function, and markers of health in middle-aged and older adults. J Int Soc Sports Nutr. 2026;23(sup1):2716273.', '42578920', '10.1080/15502783.2026.2716273'),
  src('Deminice R și colab. Creatine Supplementation Increases Total Body Water in Soccer Players: a Deuterium Oxide Dilution Study. Int J Sports Med. 2016;37(2):149-53.', '26509366', '10.1055/s-0035-1559690'),
  SRC_REG432,
  'Regulamentul de punere în aplicare (UE) 2017/672 al Comisiei – autorizarea mențiunii privind creatina și antrenamentul de rezistență la adulții de peste 55 de ani. <a href="https://eur-lex.europa.eu/eli/reg_impl/2017/672/oj" rel="noopener">EUR-Lex</a>',
]);

const RELATED = related([
  { handle: 'pauza-de-creatina', title: 'Pauza de creatină: trebuie făcută? Și creatina expiră?', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-pauza-de-creatina.jpg?v=1796398730', summary: 'Pauza nu este obligatorie; după oprire, rezerva din mușchi revine în aproximativ 4 săptămâni.' },
  { handle: 'cand-se-ia-creatina-inainte-sau-dupa-antrenament', title: 'Când se ia creatina: înainte sau după antrenament?', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cand-se-ia-creatina-inainte-sau-dupa-antrenament.jpg?v=1792296840', summary: 'Eticheta nu fixează un moment: creatina se ia zilnic, inclusiv în zilele fără antrenament.' },
]);

const META = {
  handle: 'creatina-fara-antrenament-are-sens',
  title: 'Creatină fără antrenament: are sens s-o iei fără sală?',
  seoTitle: 'Creatină fără antrenament: are sens fără sală?',
  seoDesc: 'Creatină fără antrenament sau fără sală: ce se întâmplă în mușchi, ce cer cele două mențiuni autorizate în UE, ce arată studiile și când are rost.',
  summary: 'Creatina fără antrenament are puțin sens: rezerva din mușchi crește și în repaus, dar ambele mențiuni de sănătate autorizate în UE sunt legate de efort (exerciții scurte, de mare intensitate, sau antrenament de rezistență după 55 de ani). Fără sală are rost doar dacă faci alt efort intens; în zilele de pauză o iei în continuare.',
  keyword: 'creatină fără antrenament',
  tags: ['Creatină', 'hub:creatina', 'intent:mituri:creatina-fara-antrenament'],
  imageAlt: '',
  intrebariRadar: ['creatină fără antrenament', 'creatină fără sală'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'energie garantat', 'sarcopen', 'colesterol', 'crampe', 'rezultate maxime', 'puritate'], ['cel mai bun', 'garant']);
