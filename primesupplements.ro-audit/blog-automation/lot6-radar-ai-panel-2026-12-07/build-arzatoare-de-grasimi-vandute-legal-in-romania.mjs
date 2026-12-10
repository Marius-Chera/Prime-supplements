// Lotul 6 (8.12.2026), Radar AI – panel complet, tema D1: articol NOU „Arzătoare de grăsimi vândute legal în România”.
// Întrebarea din panel („Ce arzătoare de grăsimi se vând legal în România?”) este în META.intrebariRadar și, cuvânt cu cuvânt, în FAQ.
// Aprobat de proprietar pe 8.12.2026. Unghi: cadrul legal, NU eficiența. Nicio promisiune despre greutate sau grăsime corporală.
// Ce NU reia (trimite cu link):
//   certificari-suplimente-iso-22000-haccp (lot 6, programat 20.12): ISO 22000/HACCP, „autorizat în UE”, pașii notificării la INSP.
//   arzatoare-de-grasimi-efecte-secundare + cum-se-ia-arzatorul-de-grasimi (publicate): efecte nedorite, doză, moment.
//   /pages/ghid-arzatoare-de-grasimi (pagina-ghid): lista articolelor; l-carnitina-lichida-sau-capsule (programat 11.12): forma.
// Fapte de produs (Admin API doar citire + paginile publice, 8.12.2026; toate ACTIVE, colecția arzator-de-grasimi):
//   l-carnitine-1000-80-caps: 1000 mg tartrat de L-carnitină/capsulă, 80 de porții, cafeina nu apare în lista de ingrediente,
//     „nu se recomandă persoanelor sub 18 ani”, notificare AC 6205 din 05.06.2026.
//   fat-burning-booster: fiolă 25 ml, 4000 mg L-carnitină, 250 mg extract ceai verde, 150 mg extract cafea verde, 100 mg cafeină anhidră,
//     117,5 mg cafeină/fiolă (470 mg/100 ml), 40 µg crom (100% VNR); „Conținut ridicat de cafeină. Nu se recomandă pentru copii sau
//     femeile însărcinate sau care alăptează”; „Nu consumați pe stomacul gol!”; notificare AC 4624 din 03.06.2024.
//   thermo-core-120-caps: porție 3 capsule, 1125 mg L-carnitină, 618 mg extract ceai verde, 49 mg cafeină, 45 mg sinefrină, 50 µg crom
//     (125% VNR); „Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate (49 mg cafeină/porție de 3 capsule)”;
//     notificare AC 6396 din 09.07.2026. Numărul de porții pe zi NU e pe pagină („conform etichetei”) – nu calculăm totaluri pe zi.
//   Operatorul (PRIME SPORT SUPPLEMENTS SRL, Cisnădie): /pages/despre-noi, recitit azi.
// Legislație citită azi (8.12.2026) în browser, în română:
//   legislatie.just.ro/Public/DetaliiDocument/240324 – Legea nr. 56/2021, forma consolidată (OUG 88/2023, Legea 205/2024):
//     art. 1(2) lit. a)–g), 1(5), 2 lit. e) și h), 3(1)–(3), 5(1), 5(6), 5(7), 7(1)–(5), 8, 9(1), 9(6), 13.
//   legislatie.just.ro/Public/DetaliiDocument/232305 – Legea nr. 491/2003 republicată: art. 1(6)–(8) (S.N.P.M.A.P.S., în cadrul IBA București).
//   EUR-Lex: Reg. (CE) 1924/2006 (consolidat 13.12.2014) art. 3, 10, 12, 13(1), 20; Reg. (UE) 432/2012 (consolidat 17.05.2021) – rândurile
//     crom (2), colină (3), glucomanan (2), înlocuitor de masă (2); în anexă NU există rânduri pentru cafeină, carnitină, catechine/ceai;
//     Reg. (UE) 1169/2011 (consolidat 01.01.2018) art. 7, 9, 15 și anexa III pct. 4.1–4.2; Reg. (UE) 2022/2340 art. 1–2 (EGCG).
//   Reg. (CE) 1925/2006 art. 8 + anexa III și Reg. (UE) 2015/2283 art. 6: citite pe 7.12.2026 (vezi build-certificari-…).
//   ms.ro/ro/informatii-de-interes-public/registre/ – numele listelor publice, citite azi (fără link în articol: GHID §3).
//   EFSA, „Scientific Opinion on the safety of caffeine”, EFSA Journal 2015, nr. 4102 – cifrele citite azi pe efsa.europa.eu
//     (400 mg/zi, 200 mg doză unică, 200 mg/zi în sarcină și alăptare); link prin doi.org/10.2903/j.efsa.2015.4102.
//   Comisia Europeană, știrea din 15.05.2025 despre raportul ACN 2024 + „ACN Overview 2024”: 5.250 de notificări RASFF în 2024.
// PubMed (din biblioteca SURSE-PUBMED.md, reverificat azi cu esummary): 28438661 (Wikoff 2017).
// 10.12.2026 (scor 100/100): adăugate din bibliotecă 16901595 (Hathcock și Shao 2006) și 22991491 (Stohs 2012), doar ca evaluări de siguranță,
//   cu formulările deja folosite în l-carnitina-lichida-sau-capsule și arzatoare-de-grasimi-efecte-secundare; scoase pentru lungime: rândurile colină și glucomanan, regula publicității (art. 7), infracțiunea de contrafacere (art. 13), calea spre registre.
// Mențiuni de sănătate: doar citate din Reg. 432/2012, în formularea oficială (crom, colină, glucomanan), ca explicație a regulii.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const LC = { handle: 'l-carnitine-1000-80-caps', title: 'L-carnitină 1000 – 80 capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_LCARNITINE_80caps_front.jpg?v=1794828862' };
const TC = { handle: 'thermo-core-120-caps', title: 'Thermo Core – 120 capsule cu L-carnitină și ceai verde', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_THERMOCORE_fatburner_120caps_front.jpg?v=1794828861' };

const eur = (eli, text) => `<a href="https://eur-lex.europa.eu/eli/${eli}/oj" rel="noopener">${text}</a>`;
const REG1924 = eur('reg/2006/1924', 'Regulamentul (CE) nr. 1924/2006');
const REG1925 = eur('reg/2006/1925', 'Regulamentul (CE) nr. 1925/2006');
const REG2283 = eur('reg/2015/2283', 'Regulamentul (UE) 2015/2283');
const REG2340 = eur('reg/2022/2340', 'Regulamentul (UE) 2022/2340');
const L56_URL = 'https://legislatie.just.ro/Public/DetaliiDocument/240324';
const L491_URL = 'https://legislatie.just.ro/Public/DetaliiDocument/232305';
const L56 = `<a href="${L56_URL}" rel="noopener">Legea nr. 56/2021</a>`;
const L491 = `<a href="${L491_URL}" rel="noopener">Legea nr. 491/2003</a>`;
const EFSA_DOI = '10.2903/j.efsa.2015.4102';
const EFSA = `<a href="https://doi.org/${EFSA_DOI}" rel="noopener">avizul EFSA din 2015</a>`;

const SHORT = shortBox([
  'Legal, un „arzător de grăsimi” este un supliment alimentar și are nevoie de certificat de notificare.',
  'Eticheta are porția zilnică, atenționările obligatorii și, la produsele cu cafeină, cantitatea pe porție.',
  'Pentru L-carnitină, cafeină și ceai verde, lista UE nu are nicio mențiune de sănătate.',
  'Reperul EFSA pentru adulții sănătoși: cel mult 400 mg de cafeină pe zi, din toate sursele.',
]);

const BODY = `<p><strong>În România se vând legal acele „arzătoare de grăsimi” care sunt suplimente alimentare notificate: au certificat de notificare, etichetă în limba română cu porția zilnică și atenționările obligatorii, conțin doar substanțe permise și folosesc doar mențiuni de sănătate autorizate în UE. Denumirea „arzător de grăsimi” nu este o categorie legală și nu dovedește niciun efect.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre; aceleași verificări le poți face pe orice produs. Textele de lege au fost citite pe 8 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna-legal">Ce înseamnă un arzător de grăsimi vândut legal</a></li>
  <li><a href="#notificare">Cine notifică: INSP sau S.N.P.M.A.P.S.</a></li>
  <li><a href="#eticheta">Ce trebuie să scrie pe etichetă</a></li>
  <li><a href="#mentiuni">Ce are voie să promită eticheta</a></li>
  <li><a href="#substante-interzise">Ce nu are ce căuta într-un supliment</a></li>
  <li><a href="#cafeina">Cafeina: reperul EFSA și ce scrie pe produs</a></li>
  <li><a href="#cum-verifici">Cum verifici un produs înainte să îl cumperi</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna-legal">Ce înseamnă un arzător de grăsimi vândut legal</h2>
<p>Un arzător de grăsimi vândut legal este, în acte, un supliment alimentar care îndeplinește patru condiții și căruia nu i se pot atribui proprietăți legate de boli. Legea nu cunoaște categoria „arzător”: denumirea de vânzare este „supliment alimentar” (${L56}, articolul 7).</p>
${table(['Condiția', 'Ce înseamnă', 'Unde scrie'], [
  ['Certificat de notificare', 'fără el, produsul nu poate fi pus pe piață', 'Legea 56/2021, art. 3 și 5'],
  ['Etichetă completă', 'porția zilnică, avertismente, ingrediente, operator, termen', 'Legea 56/2021, art. 7; Reg. 1169/2011, art. 9'],
  ['Substanțe permise', 'nimic din lista celor interzise, niciun aliment nou neautorizat', 'Reg. 1925/2006, anexa III; Reg. 2015/2283, art. 6'],
  ['Mențiuni autorizate', 'orice mențiune de sănătate care nu e în lista UE este interzisă', 'Reg. 1924/2006, art. 10'],
])}
<p>Pașii notificării sunt în articolul <a href="/blogs/news/certificari-suplimente-iso-22000-haccp">suplimente certificate: ISO 22000, HACCP și notificarea</a>.</p>

${productBox(LC, 'O capsulă are 1000 mg de tartrat de L-carnitină, singurul ingredient activ. Notificare nr. AC 6205 din 05.06.2026.', 'Vezi produsul')}

<h2 id="notificare">Cine notifică: INSP sau S.N.P.M.A.P.S.</h2>
<p>Certificatul de notificare îl eliberează Institutul Național de Sănătate Publică (INSP); produsele făcute doar din plante au un regim separat.</p>
<ul>
  <li><strong>Ministerul Sănătății, prin INSP.</strong> Ministerul este autoritatea competentă pentru suplimentele cu vitamine, minerale, alte substanțe cu efect nutrițional sau fiziologic și amestecurile lor cu plante (${L56}, articolul 1).</li>
  <li><strong>S.N.P.M.A.P.S.</strong> Serviciul Național pentru Plante Medicinale, Aromatice și Produse ale Stupului, din cadrul IBA București, notifică suplimentele pe bază de plante și produse ale stupului (${L491}, articolul 1).</li>
</ul>
<p>Ministerul Sănătății este obligat să afișeze pe site lista suplimentelor notificate, a plantelor și a substanțelor admise (${L56}, articolul 8).</p>

<h2 id="eticheta">Ce trebuie să scrie pe etichetă</h2>
<p>Eticheta unui supliment trebuie să aibă, pe lângă informațiile cerute oricărui aliment, cinci indicații proprii (${L56}, articolul 7): categoriile de substanțe care caracterizează produsul, porția zilnică recomandată, avertismentul de a nu o depăși, avertismentul că suplimentul nu înlocuiește un regim alimentar variat și cel de a nu fi lăsat la îndemâna copiilor mici.</p>
<p>Informațiile obligatorii se scriu într-o limbă ușor de înțeles pentru consumatorii din țara în care se vinde produsul (${REG1169}, articolul 15): în România, în română. Două reguli privesc direct această categorie:</p>
<ul>
  <li><strong>Cafeina adăugată.</strong> Lângă denumire apare mențiunea „Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate”, urmată de cantitatea de cafeină; la suplimente, cantitatea se exprimă pe porția recomandată zilnic (${REG1169}, anexa III).</li>
  <li><strong>Extractul de ceai verde.</strong> Porția zilnică trebuie să aibă sub 800 mg de (-)-galat de 3-epigalocatechină, iar eticheta poartă trei avertismente: să nu fie consumat în aceeași zi cu alte produse cu ceai verde, să nu fie consumat de femei gravide sau care alăptează și de copii sub 18 ani și „Nu se consumă pe stomacul gol” (${REG2340}).</li>
</ul>

<h2 id="mentiuni">Ce are voie să promită eticheta</h2>
<p>Eticheta are voie să folosească doar mențiunile de sănătate autorizate și trecute în listele UE; toate celelalte sunt interzise (${REG1924}, articolul 10). Nu sunt admise nici mențiunile despre ritmul sau cantitatea de greutate pierdută (articolul 12).</p>
<p>Ce găsești în lista din ${REG}:</p>
<ul>
  <li><strong>Crom:</strong> „Cromul contribuie la metabolismul normal al macronutrienților” și „Cromul contribuie la menținerea concentrațiilor normale ale glucozei din sânge”, doar dacă produsul este cel puțin o sursă de crom.</li>
  <li><strong>L-carnitină, cafeină, extract de ceai verde, extract de cafea verde, sinefrină:</strong> lista nu are nicio mențiune.</li>
</ul>

<h2 id="substante-interzise">Ce nu are ce căuta într-un supliment</h2>
<p>Într-un supliment nu au ce căuta medicamentele, substanțele interzise și alimentele noi neautorizate. Legea suplimentelor nu se aplică medicamentelor (${L56}, articolul 1): un produs cu o substanță medicamentoasă nu este supliment. ${REG1925} are, în anexa III, o listă de substanțe interzise în alimente și una de substanțe supuse restricțiilor, iar alimentele noi se pot vinde doar dacă sunt în lista Uniunii (${REG2283}, articolul 6).</p>
<p>Când un supliment conține ingrediente din afara listelor admise, neconformitatea se notifică în sistemul rapid de alertă pentru alimente și furaje (RASFF), iar certificatul de notificare se anulează (${L56}, articolul 9).</p>

<h2 id="cafeina">Cafeina: reperul EFSA și ce scrie pe produs</h2>
<p>Reperul EFSA pentru adulții sănătoși este de cel mult 400 mg de cafeină pe zi, din toate sursele, și de cel mult 200 mg într-o singură doză; în sarcină și alăptare, reperul este de 200 mg pe zi (${EFSA}). Este un reper pentru toată ziua, nu o limită legală pe produs.</p>
<p>O recenzie sistematică a 381 de studii a ajuns la o concluzie apropiată: până la 400 mg pe zi la adulții sănătoși (${pubmed('28438661', 'Wikoff și colab., 2017')}).</p>
<p>Două evaluări de siguranță, nu limite legale: la L-carnitină, dovezi solide până la 2000 mg pe zi (${pubmed('16901595', 'Hathcock și Shao, 2006')}); la sinefrină, o recenzie a peste 20 de studii, pe circa 360 de persoane cu 10–53 mg pe zi, fără creșteri importante ale pulsului sau tensiunii, iar autorii cer studii mai lungi (${pubmed('22991491', 'Stohs și colab., 2012')}).</p>
${table(['Produs', 'Cafeină pe porție, conform etichetei', 'Mențiunea de pe etichetă'], [
  ['<a href="/products/l-carnitine-1000-80-caps">L-carnitină 1000</a>, o capsulă', 'cafeina nu apare în lista de ingrediente', 'nu se recomandă persoanelor sub 18 ani'],
  ['<a href="/products/fat-burning-booster">Fat Burning Booster Shot</a>, o fiolă de 25 ml', '117,5 mg', '„Conținut ridicat de cafeină. Nu se recomandă pentru copii sau femeile însărcinate sau care alăptează”'],
  ['<a href="/products/thermo-core-120-caps">Thermo Core</a>, 3 capsule', '49 mg, plus 45 mg de sinefrină', '„Conține cafeină. Nu se recomandă pentru copii sau femeile însărcinate”'],
])}
<p>Adună și cafeaua din aceeași zi. Vezi și <a href="/blogs/news/arzatoare-de-grasimi-efecte-secundare">efectele secundare ale suplimentelor cu cafeină și sinefrină</a>.</p>

<h2 id="cum-verifici">Cum verifici un produs înainte să îl cumperi</h2>
<p>Un produs din această categorie se verifică în cinci pași:</p>
<ol>
  <li><strong>Numărul notificării.</strong> Cere-l vânzătorului, apoi caută produsul în registrele Ministerului Sănătății.</li>
  <li><strong>Operatorul responsabil.</strong> Numele și adresa firmei care răspunde de produs sunt obligatorii pe etichetă.</li>
  <li><strong>Lotul și termenul.</strong> Vânzarea după data durabilității minimale este contravenție.</li>
  <li><strong>Porția zilnică și avertismentele.</strong> În română, cu cafeina pe porție și atenționările pentru ceai verde, unde e cazul.</li>
  <li><strong>Promisiunile.</strong> Cifre de greutate, termene sau referiri la boli arată că eticheta nu a fost scrisă după regulament.</li>
</ol>
<p>La Prime Supplements, firma care răspunde de produse este PRIME SPORT SUPPLEMENTS SRL, din Cisnădie, județul Sibiu, iar numărul notificării este pe pagina fiecărui produs din colecția <a href="/collections/arzator-de-grasimi">Arzătoare de grăsimi</a>. Restul temei este în <a href="/pages/ghid-arzatoare-de-grasimi">ghidul despre arzătoare de grăsimi și L-carnitină</a> și în comparația <a href="/blogs/news/l-carnitina-lichida-sau-capsule">L-carnitină lichidă sau capsule</a>.</p>

${productBox(TC, 'Porția de 3 capsule: 1125 mg L-carnitină, 618 mg extract de ceai verde, 49 mg cafeină, 45 mg sinefrină, 50 µg crom. Notificare nr. AC 6396 din 09.07.2026.', 'Vezi eticheta')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce arzătoare de grăsimi se vând legal în România?</h3>
<p>Cele notificate ca suplimente alimentare, cu etichetă în română, porție zilnică, avertismentele obligatorii și doar mențiuni de sănătate autorizate în UE. Nu există o listă de „arzătoare”, ci registrele suplimentelor notificate, publicate de Ministerul Sănătății.</p>
<h3>Cum verific dacă un arzător de grăsimi este notificat?</h3>
<p>Ceri numărul notificării și cauți produsul în registrele de pe site-ul Ministerului Sănătății. La produsele noastre, numărul este pe pagina produsului.</p>
<h3>Are voie un supliment să promită că pierzi în greutate?</h3>
<p>Doar în limitele listei UE. Mențiunile despre ritmul sau cantitatea de greutate pierdută nu sunt admise, iar L-carnitina, cafeina și ceaiul verde nu au nicio mențiune autorizată.</p>
<h3>Câtă cafeină are voie să aibă un supliment?</h3>
<p>Regulile citate aici nu fixează un maxim pe produs; cer cantitatea pe porție și avertismentul pe etichetă. Reperul EFSA pentru adulții sănătoși: cel mult 400 mg pe zi, din toate sursele.</p>
`;

const SOURCES = sources([
  `Legea nr. 56/2021, forma consolidată. <a href="${L56_URL}" rel="noopener">Portal Legislativ</a>`,
  `Legea nr. 491/2003, republicată. <a href="${L491_URL}" rel="noopener">Portal Legislativ</a>`,
  'Regulamentul (CE) nr. 1924/2006 privind mențiunile nutriționale și de sănătate (articolele 10 și 12). <a href="https://eur-lex.europa.eu/eli/reg/2006/1924/oj" rel="noopener">EUR-Lex</a>',
  SRC_REG432,
  'Regulamentul (UE) nr. 1169/2011 privind informarea consumatorilor (articolele 9 și 15, anexa III). <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" rel="noopener">EUR-Lex</a>',
  'Regulamentul (UE) 2022/2340 privind extractele de ceai verde. <a href="https://eur-lex.europa.eu/eli/reg/2022/2340/oj" rel="noopener">EUR-Lex</a>',
  `EFSA. Scientific Opinion on the safety of caffeine. EFSA Journal. 2015, nr. 4102. <a href="https://doi.org/${EFSA_DOI}" rel="noopener">doi:${EFSA_DOI}</a>`,
  src('Wikoff D și colab. Systematic review of the potential adverse effects of caffeine consumption in healthy adults, pregnant women, adolescents, and children. Food Chem Toxicol. 2017;109(Pt 1):585-648.', '28438661', '10.1016/j.fct.2017.04.002'),
  src('Hathcock JN, Shao A. Risk assessment for carnitine. Regul Toxicol Pharmacol. 2006;46(1):23-8.', '16901595', '10.1016/j.yrtph.2006.06.007'),
  src('Stohs SJ, Preuss HG, Shara M. A review of the human clinical studies involving Citrus aurantium (bitter orange) extract and its primary protoalkaloid p-synephrine. Int J Med Sci. 2012;9(7):527-38.', '22991491', '10.7150/ijms.4446'),
]).replace('Lucrările de mai jos sunt citate în text; fiecare link duce la rezumatul de pe PubMed (Biblioteca Națională de Medicină a SUA) sau la textul oficial al legislației UE.', 'Fiecare link duce la textul oficial (EUR-Lex, Portal Legislativ), la avizul EFSA sau la rezumatul de pe PubMed.');

const RELATED = related([
  { handle: 'arzatoare-de-grasimi-efecte-secundare', title: 'Suplimente cu cafeină și sinefrină: efecte secundare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-pre-workout-cafeina-produse-sala-16x9.jpg?v=1795907030', summary: 'Ce poți simți, cine le evită și cum aduni cafeina din toate sursele zilei.' },
  { handle: 'certificari-suplimente-iso-22000-haccp', title: 'Suplimente certificate: ISO 22000, HACCP și notificarea', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-exterior-recovery-eaa-nac-nitrox-creatina-1.jpg?v=1796654985', summary: 'Ce înseamnă „autorizat în UE”, cum funcționează notificarea și ce spune ISO 22000.' },
]);

const META = {
  handle: 'arzatoare-de-grasimi-vandute-legal-in-romania',
  title: 'Arzătoare de grăsimi vândute legal în România: ce verifici',
  seoTitle: 'Arzătoare de grăsimi vândute legal în România: ce verifici',
  seoDesc: 'Arzătoare de grăsimi vândute legal în România: notificarea, eticheta obligatorie, mențiunile permise în UE, reperul EFSA pentru cafeină și cum verifici.',
  summary: 'În România se vând legal acele „arzătoare de grăsimi” care sunt suplimente alimentare notificate, cu etichetă în română, porție zilnică, atenționările obligatorii și doar mențiuni de sănătate autorizate în UE. Denumirea nu este o categorie legală și nu dovedește niciun efect.',
  keyword: 'arzătoare de grăsimi vândute legal în România',
  tags: ['Arzătoare de grăsimi', 'hub:arzator-de-grasimi', 'intent:ce-este/beneficii:arzatoare-de-grasimi-vandute-legal-in-romania'],
  imageAlt: 'Sportivă în sala de forță întinzând spre cameră flacoanele de capsule Thermo Core și Water Out de la Prime Supplements',
  intrebariRadar: [
    'Ce arzătoare de grăsimi se vând legal în România?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['gymbeam', 'myprotein', 'emag', 'fssc', 'tüv', 'halal', ' ifs', 'iqnet', 'renar', ' lei ', ' lei.', ' lei,', ' ron ', 'nutriționist', 'definire', 'topește', 'arderea grăsimilor', 'efedr', 'sibutramin', 'yohimb', 'steroid', 'anabolizant'],
  ['cel mai bun', 'garantat', 'slăbi', 'definire', 'beneficii', 'rezultate']);
