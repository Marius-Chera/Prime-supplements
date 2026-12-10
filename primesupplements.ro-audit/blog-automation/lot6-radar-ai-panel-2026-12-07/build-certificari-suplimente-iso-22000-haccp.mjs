// Lotul 6 (7.12.2026), Radar AI – panel complet, N8: articol NOU „Suplimente certificate: ISO 22000, HACCP și notificarea”.
// Întrebările din Radar (3) sunt în META.intrebariRadar și, cuvânt cu cuvânt, în FAQ.
// Unghi (diferit de suplimente-romanesti-fabricate-in-ue-ce-scrie-pe-eticheta, lot 5, programat pe 17.12.2026): cadrul legal.
//   Ce înseamnă „autorizat în UE” (nu există autorizare pe produs), notificarea din România, listele de substanțe permise,
//   ce spune și ce nu spune ISO 22000, cele 7 principii HACCP, cum verifici. NU reia „marcă românească vs fabricat în UE”,
//   lista mențiunilor obligatorii de pe etichetă și „proteină românească sau din import” (sunt în articolul din lot 5; trimitem la el).
// Despre Prime Supplements: DOAR „toate produsele sunt fabricate în UE, într-o unitate certificată ISO 22000” (cerința sesiunii
//   principale). /pages/despre-noi scrie azi „Toate produsele…”, „ISO 22000 / FSSC 22000” și pomenește organismul de certificare:
//   nepreluate. Fără numele fabricii.
// Fapte de produs (Admin API, doar citire + pagina publică, 7.12.2026):
//   creatina-creapure ACTIVE: un singur ingredient, porție 5 g, 3–5 g/zi, „Notificare: … nr. AC 4334 din 19.02.2024 (ambele gramaje)”.
//   prime-whey-2000g ACTIVE: 66 de porții de 30 g, 24,4 g proteine/porție (Bourbon Vanilla), „fabricat în UE, într-o unitate certificată
//     ISO 22000 (include HACCP)”, notificare „câte un număr pe aromă” (Bourbon Vanilla AC 4972, din 06.11.2024).
//   NEFOLOSIT: numărul de notificare de la vitamina-d3-k2 (AC 4637 din 12.06.2024) – același număr apare și pe pagina
//     magneziu-bisglicinat-80-caps („C.R.S.P. Cluj, AC nr. 4637/2024”); contradicție semnalată în raport.
// Legislație citită azi (7.12.2026) în browser, în română:
//   EUR-Lex: Directiva 2002/46/CE art. 2(a), 4(1), 5, 6(2), 10; Reg. (CE) 1925/2006 art. 8 + anexa III (părțile A, B, C);
//     Reg. (UE) 2015/2283 art. 3(2)(a), 6(2); Reg. (CE) 1924/2006 art. 10(1); Reg. (UE) 432/2012 (rândurile creatină și proteine);
//     Reg. (CE) 852/2004 art. 5(1)-(2), 6(2); Reg. (CE) 178/2002 art. 14(1), 17(1), 18, 19(1).
//   legislatie.just.ro/Public/DetaliiDocument/240324 (Legea nr. 56/2021, forma consolidată afișată azi, cu OUG 88/2023 și Legea 205/2024):
//     art. 1(2), 1(5), 2 lit. g)-h), 3(1)-(3), 5(1), 5(3), 5(6), 5(7), 7(2), 8, 9(1) lit. d). Portalul dă 403 la curl, se deschide în browser.
//   iso.org/standard/65464.html (ISO 22000:2018, ediția a 2-a, reconfirmat în 2023; integrează principiile HACCP ale Codex Alimentarius) –
//     citit azi, fără link în articol (GHID §3 permite extern doar pubmed, doi, eur-lex; legislatie.just.ro e permis de sesiunea principală).
// PubMed (din biblioteca SURSE-PUBMED.md, reverificate azi cu esummary; rezumatul 28438661 citit cu efetch):
//   28615996 (Kreider 2017), 28438661 (Wikoff 2017: până la 400 mg cafeină/zi la adulți sănătoși).
// 10.12.2026 (scor 100/100): adăugat al treilea studiu din biblioteca SURSE-PUBMED.md, 29540367 (Maughan 2018, consensul CIO: doar câteva
//   suplimente au dovezi bune; evaluare nutrițională completă înainte); scoase câteva fraze de legătură ca textul să rămână sub 1.800 de cuvinte.
// Mențiuni de sănătate: doar ca exemplu de „mențiune autorizată” – creatina (3 g/zi), Reg. 432/2012, formularea oficială.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const C = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const W = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const eur = (eli, text) => `<a href="https://eur-lex.europa.eu/eli/${eli}/oj" rel="noopener">${text}</a>`;
const DIR46 = eur('dir/2002/46', 'Directiva 2002/46/CE');
const REG1925 = eur('reg/2006/1925', 'Regulamentul (CE) nr. 1925/2006');
const REG2283 = eur('reg/2015/2283', 'Regulamentul (UE) 2015/2283');
const REG1924 = eur('reg/2006/1924', 'Regulamentul (CE) nr. 1924/2006');
const REG852 = eur('reg/2004/852', 'Regulamentul (CE) nr. 852/2004');
const REG178 = eur('reg/2002/178', 'Regulamentul (CE) nr. 178/2002');
const L56_URL = 'https://legislatie.just.ro/Public/DetaliiDocument/240324';
const L56 = `<a href="${L56_URL}" rel="noopener">Legea nr. 56/2021</a>`;

const SHORT = shortBox([
  'UE nu autorizează suplimentele produs cu produs. Stabilește ce substanțe pot fi folosite și ce mențiuni de sănătate pot fi scrise.',
  'În România, un supliment se vinde legal doar pe baza certificatului de notificare.',
  'ISO 22000 certifică sistemul de siguranță alimentară al unității de producție; HACCP este metoda de control al riscurilor, cerută oricum de lege.',
  'Nicio certificare nu spune dacă doza e utilă pentru tine. Asta se citește pe etichetă.',
]);

const BODY = `<p><strong>Suplimente certificate înseamnă produse fabricate într-o unitate cu sistem de siguranță alimentară certificat, de regulă ISO 22000, care include HACCP. „Autorizat în UE” nu există ca ștampilă pe produs: Uniunea stabilește substanțele permise și mențiunile de sănătate, iar în România fiecare supliment are nevoie de certificat de notificare înainte de vânzare.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre; aceleași verificări le poți face la orice marcă. Textele de lege au fost citite pe 7 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#autorizat-ue">Ce înseamnă „autorizat în UE” la un supliment</a></li>
  <li><a href="#notificare">Notificarea în România: certificatul de notificare</a></li>
  <li><a href="#substante">Ce substanțe sunt permise în suplimente</a></li>
  <li><a href="#iso-22000">ISO 22000 și HACCP: ce spun și ce nu spun</a></li>
  <li><a href="#sigure">Mărci sigure: contează și substanța, și doza</a></li>
  <li><a href="#cum-verifici">Cum verifici certificările unui supliment</a></li>
  <li><a href="#prime-supplements">Ce poți verifica la Prime Supplements</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="autorizat-ue">Ce înseamnă „autorizat în UE” la un supliment</h2>
<p>„Autorizat în UE” înseamnă că produsul respectă regulile europene pentru alimente, nu că o instituție europeană l-a aprobat pe el anume. Suplimentele alimentare sunt, legal, produse alimentare care completează regimul alimentar (${DIR46}, articolul 2), iar regulile se aplică pe patru niveluri. În plus, statele membre pot cere notificarea produsului (articolul 10).</p>
${table(['Ce se reglementează', 'Regula', 'Unde scrie'], [
  ['Vitaminele și mineralele', 'se folosesc doar cele din anexa I, în formele din anexa II', `${DIR46}, articolul 4`],
  ['Alte substanțe', 'cele din anexa III sunt interzise, supuse restricțiilor sau sub control', `${REG1925}, articolul 8`],
  ['Alimentele noi', 'se vând doar cele autorizate și incluse în lista Uniunii', `${REG2283}, articolul 6`],
  ['Mențiunile de sănătate', 'sunt interzise dacă nu sunt autorizate și incluse în liste', `${REG1924}, articolul 10`],
])}
<p>Un exemplu de mențiune autorizată: creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate; efectul benefic se obține la un consum zilnic de 3 g de creatină (${REG}).</p>

${productBox(C, 'Un singur ingredient: creatină monohidrată micronizată (Creapure®). Porție de 5 g, doza zilnică recomandată 3–5 g.', 'Vezi produsul')}

<h2 id="notificare">Notificarea în România: certificatul de notificare</h2>
<p>În România, un supliment alimentar poate fi pus pe piață doar pe baza certificatului de notificare, prevăzut de ${L56} privind suplimentele alimentare (articolul 3).</p>
<ul>
  <li><strong>Cine o face.</strong> Producătorul, importatorul sau persoana care pune produsul pe piață.</li>
  <li><strong>Unde.</strong> Autoritatea competentă este Ministerul Sănătății; certificatul îl eliberează Institutul Național de Sănătate Publică (articolele 1, 2 și 5).</li>
  <li><strong>Ce se depune.</strong> La suplimentele cu vitamine și minerale: cererea, modelul etichetei și specificația tehnică a produsului (articolul 5).</li>
  <li><strong>Când.</strong> Înainte de vânzare. Produsul nu poate fi pus pe piață înainte de data certificatului, iar o schimbare de compoziție cere o notificare nouă.</li>
</ul>
<p>Vânzarea fără certificat este contravenție (articolul 9). Certificatul îți spune că dosarul a fost analizat și că produsul poate fi vândut legal.</p>

<h2 id="substante">Ce substanțe sunt permise în suplimente</h2>
<p>Într-un supliment sunt permise vitaminele și mineralele din listele europene și alte substanțe cu efect nutritiv sau fiziologic care nu sunt interzise și nu sunt alimente noi neautorizate. Pentru sportivi nu există o listă separată.</p>
<p>Un „aliment nou” este, pe scurt, unul care nu a fost consumat la un nivel semnificativ în Uniune înainte de 15 mai 1997 (${REG2283}, articolul 3). Dacă o substanță dintr-un produs notificat este interzisă ulterior, certificatul se anulează (${L56}, articolul 3).</p>

<h2 id="iso-22000">ISO 22000 și HACCP: ce spun și ce nu spun</h2>
<p>ISO 22000 spune că unitatea de producție are un sistem de management al siguranței alimentelor verificat din exterior; nu spune nimic despre compoziția sau doza unui produs. Standardul în vigoare este ISO 22000:2018 și integrează principiile HACCP. Certificatul nu îl emite ISO, ci un organism de certificare, pentru o unitate anume.</p>
<p>HACCP este partea obligatorie. ${REG852} cere oricărui operator din sectorul alimentar proceduri permanente bazate pe șapte principii (articolul 5):</p>
<ol>
  <li>identificarea riscurilor;</li>
  <li>identificarea punctelor critice de control;</li>
  <li>limite critice în aceste puncte;</li>
  <li>proceduri de monitorizare;</li>
  <li>măsuri corective;</li>
  <li>verificări periodice;</li>
  <li>documente și evidențe.</li>
</ol>
<p>HACCP îl aplică orice unitate, pentru că îl cere legea; ISO 22000 este voluntar și adaugă auditul unui terț. Separat, ${REG178} interzice punerea pe piață a alimentelor care nu prezintă siguranță (articolul 14) și cere trasabilitate în toate etapele (articolul 18).</p>

<h2 id="sigure">Mărci sigure: contează și substanța, și doza</h2>
<p>O marcă nu este „sigură” doar pentru că fabrica are un certificat; siguranța ține și de substanță, de doză și de cine o ia.</p>
<p>La creatină, poziția Societății Internaționale de Nutriție Sportivă arată că forma monohidrat este cea mai studiată și a fost bine tolerată la persoane sănătoase (${pubmed('28615996', 'Kreider și colab., 2017')}). Consensul Comitetului Internațional Olimpic notează că doar câteva suplimente, între care cafeina și creatina, au dovezi bune și cere o evaluare nutrițională completă înainte (${pubmed('29540367', 'Maughan și colab., 2018')}).</p>
<p>La cafeină, o recenzie sistematică a 381 de studii a concluzionat că un consum de până la 400 mg pe zi nu a fost asociat, în general, cu efecte nedorite la adulții sănătoși; pentru femeile însărcinate, pragul analizat a fost 300 mg pe zi (${pubmed('28438661', 'Wikoff și colab., 2017')}).</p>

<h2 id="cum-verifici">Cum verifici certificările unui supliment</h2>
<p>Certificările se verifică prin patru întrebări și o privire pe ambalaj:</p>
<ol>
  <li><strong>Care e numărul notificării?</strong> Legea prevede ca Ministerul Sănătății să publice lista suplimentelor notificate (articolul 8).</li>
  <li><strong>Ce standard are unitatea de producție?</strong> Răspunsul util numește standardul (de exemplu ISO 22000), nu doar „certificat”.</li>
  <li><strong>Cine răspunde de produs?</strong> Firma și adresa de pe etichetă.</li>
  <li><strong>Ce promite eticheta?</strong> Dacă promite mai mult decât mențiunile din lista UE, e un semnal de alarmă.</li>
  <li><strong>Lotul și termenul.</strong> Fără ele, trasabilitatea și o eventuală retragere de pe piață nu pot funcționa.</li>
</ol>
<p>Ce e obligatoriu pe etichetă, punct cu punct, am explicat în articolul <a href="/blogs/news/suplimente-romanesti-fabricate-in-ue-ce-scrie-pe-eticheta">suplimente românești fabricate în UE: ce scrie pe etichetă</a>. Pentru magazin, vezi <a href="/blogs/news/magazin-online-suplimente-cum-alegi-unul-de-incredere">cum alegi un magazin online de suplimente</a>.</p>

<h2 id="prime-supplements">Ce poți verifica la Prime Supplements</h2>
<p>La Prime Supplements, toate produsele sunt fabricate în UE, într-o unitate certificată ISO 22000, iar notificarea este trecută pe pagina produsului. Firma care răspunde de produse este PRIME SPORT SUPPLEMENTS SRL, din Cisnădie, județul Sibiu (pagina <a href="/pages/despre-noi">Despre noi</a>).</p>
<p>Două exemple: <a href="/products/creatina-creapure">Creatina Creapure®</a> are notificarea nr. AC 4334 din 19.02.2024, aceeași pentru ambele gramaje. <a href="/products/prime-whey-2000g">Prime Whey 2 kg</a> are câte un număr pentru fiecare aromă (Bourbon Vanilla: AC 4972). Cifrele din tabelul nutrițional le citești după ghidul <a href="/blogs/news/citesti-eticheta-unei-proteine-whey-verifici">cum citești eticheta unei proteine whey</a>, iar restul gamei este în colecția <a href="/collections/suplimente-sala">Suplimente de sală</a>.</p>

${productBox(W, 'Concentrat proteic din zer, fabricat în UE, într-o unitate certificată ISO 22000. 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 66 de porții.', 'Vezi produsul')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente sportive au certificări de calitate?</h3>
<p>Cele fabricate în unități cu sistem de siguranță alimentară certificat, de regulă ISO 22000, care include HACCP. Certificarea este a unității, nu a cutiei. La Prime Supplements, toate produsele sunt fabricate în UE, într-o unitate certificată ISO 22000.</p>
<h3>Care sunt cele mai sigure mărci de suplimente sportive?</h3>
<p>Nu există un clasament oficial. O marcă e mai ușor de verificat când afișează firma responsabilă, numărul notificării, standardul unității de producție, lotul și termenul și când folosește doar mențiuni de sănătate autorizate.</p>
<h3>Ce suplimente sunt autorizate în UE pentru sportivi?</h3>
<p>UE nu autorizează suplimente pe categorii de consumatori. Sunt permise produsele care folosesc vitaminele și mineralele din listele europene, nu conțin substanțe interzise sau alimente noi neautorizate și poartă doar mențiuni de sănătate autorizate. În România, în plus, au certificat de notificare.</p>
<h3>Ce înseamnă ISO 22000 la un supliment?</h3>
<p>Că unitatea în care a fost fabricat are un sistem de management al siguranței alimentelor certificat de un organism independent, după standardul ISO 22000:2018.</p>
<h3>Este obligatorie notificarea suplimentelor în România?</h3>
<p>Da. Legea nr. 56/2021 prevede că suplimentele alimentare se pun pe piață pe baza certificatului de notificare, iar vânzarea fără certificat este contravenție.</p>`;

const SOURCES = sources([
  'Directiva 2002/46/CE referitoare la apropierea legislațiilor statelor membre privind suplimentele alimentare (articolele 2, 4 și 10). <a href="https://eur-lex.europa.eu/eli/dir/2002/46/oj" rel="noopener">EUR-Lex</a>',
  `Legea nr. 56/2021 privind suplimentele alimentare, forma consolidată (articolele 1, 2, 3, 5, 8 și 9). <a href="${L56_URL}" rel="noopener">Portal Legislativ</a>`,
  'Regulamentul (CE) nr. 1925/2006 privind adaosul de vitamine și minerale, precum și de anumite substanțe de alt tip în produsele alimentare (articolul 8 și anexa III). <a href="https://eur-lex.europa.eu/eli/reg/2006/1925/oj" rel="noopener">EUR-Lex</a>',
  'Regulamentul (UE) 2015/2283 privind alimentele noi (articolele 3 și 6). <a href="https://eur-lex.europa.eu/eli/reg/2015/2283/oj" rel="noopener">EUR-Lex</a>',
  'Regulamentul (CE) nr. 1924/2006 privind mențiunile nutriționale și de sănătate înscrise pe produsele alimentare (articolul 10). <a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">EUR-Lex</a>',
  SRC_REG432,
  'Regulamentul (CE) nr. 852/2004 privind igiena produselor alimentare (articolul 5, principiile HACCP). <a href="https://eur-lex.europa.eu/eli/reg/2004/852/oj" rel="noopener">EUR-Lex</a>',
  'Regulamentul (CE) nr. 178/2002 de stabilire a principiilor și a cerințelor generale ale legislației alimentare (articolele 14 și 18). <a href="https://eur-lex.europa.eu/eli/reg/2002/178/oj" rel="noopener">EUR-Lex</a>',
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  src('Wikoff D și colab. Systematic review of the potential adverse effects of caffeine consumption in healthy adults, pregnant women, adolescents, and children. Food Chem Toxicol. 2017;109(Pt 1):585-648.', '28438661', '10.1016/j.fct.2017.04.002'),
  src('Maughan RJ și colab. IOC consensus statement: dietary supplements and the high-performance athlete. Br J Sports Med. 2018;52(7):439-455.', '29540367', '10.1136/bjsports-2018-099027'),
]).replace('textul oficial al legislației UE', 'textul oficial al legislației (EUR-Lex, Portal Legislativ)');

const RELATED = related([
  { handle: 'suplimente-romanesti-fabricate-in-ue-ce-scrie-pe-eticheta', title: 'Suplimente românești fabricate în UE: ce scrie pe etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-sportiv-prime-whey-2.jpg?v=1796648531', summary: 'Marcă românească sau fabricat în UE, ce e obligatoriu pe etichetă și cum verifici.' },
  { handle: 'magazin-online-suplimente-cum-alegi-unul-de-incredere', title: 'Magazin online de suplimente: cum alegi unul de încredere', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-cuplu-prime-whey-1.jpg?v=1796648356', summary: 'Lista de verificat înainte de comandă: firmă, etichetă, retur, plată și livrare.' },
]);

const META = {
  handle: 'certificari-suplimente-iso-22000-haccp',
  title: 'Suplimente certificate: ISO 22000, HACCP și notificarea',
  seoTitle: 'Suplimente certificate: ISO 22000, HACCP, notificare',
  seoDesc: 'Suplimente certificate: ce înseamnă ISO 22000 și HACCP, ce este „autorizat în UE”, cum funcționează notificarea în România și cum verifici un produs.',
  summary: 'Suplimentele certificate sunt fabricate într-o unitate cu sistem de siguranță alimentară certificat, de regulă ISO 22000, care include HACCP. UE nu autorizează suplimentele produs cu produs: stabilește substanțele permise și mențiunile de sănătate, iar în România fiecare supliment are nevoie de certificat de notificare.',
  keyword: 'suplimente certificate',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:ce-este/beneficii:certificari-iso-22000-haccp-notificare'],
  imageAlt: '',
  intrebariRadar: [
    'Ce suplimente sportive au certificări de calitate?',
    'Care sunt cele mai sigure mărci de suplimente sportive?',
    'Ce suplimente sunt autorizate în UE pentru sportivi?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['gymbeam', 'myprotein', 'emag', 'fssc', 'renar', 'iqnet', 'testat', 'tüv', 'halal', 'alzchem', ' lei ', ' lei.', ' lei,', ' ron '], ['cel mai bun', 'garantat']);
