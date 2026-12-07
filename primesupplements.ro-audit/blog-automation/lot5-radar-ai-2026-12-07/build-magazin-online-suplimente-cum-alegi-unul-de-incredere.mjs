// Lotul 5 (7.12.2026), Radar AI: articol NOU „Magazin online de suplimente: cum alegi unul de încredere”.
// Întrebările din Radar la care lipsim sunt în META.intrebariRadar (folosite exact în FAQ).
// Unghi: listă de verificat obiectivă (fără nume de alte magazine, fără prețuri), apoi, separat și declarat, cum stă Prime Supplements.
// Fapte de magazin citite azi, 7.12.2026 (curl, doar citire): /pages/pentru-asistenti-ai, /pages/despre-noi, /pages/contact,
//   /pages/politica-de-livrare, /pages/politica-de-plata, /pages/politica-de-retur (= /policies/refund-policy). /policies/shipping-policy dă 404.
//   Folosit „ISO 22000 (include HACCP)” ca pe pagina produsului (despre-noi scrie „ISO 22000 / FSSC 22000”; FSSC e interzis de ghid, nu l-am preluat).
// Fapte de produs (Admin API, doar citire, 7.12.2026): prime-whey-2000g ACTIVE, 66 de porții de 30 g, 24,4 g proteine/porție și 81,5 g/100 g
//   (Bourbon Vanilla), notificări AC pe aromă (Bourbon Vanilla AC 4972/2024), reviews.rating 4,79 din 52 de recenzii.
// Legislație citită azi în browser (EUR-Lex răspunde 202 la curl, se deschide normal în browser): Reg. 1169/2011 art. 8, 9, 14, 15;
//   Directiva 2002/46/CE art. 6 și 10; Directiva 2011/83/UE art. 6, 9, 13, 14, 16. OUG 34/2014: legislatie.just.ro/Public/DetaliiDocument/158913 (200).
// Corecturi cerute de sesiunea principală (7.12.2026): fără programul de contact; programul PrimeStore confirmat de proprietar;
//   „majoritatea produselor sunt fabricate în UE”; fără „peste 200” de săli.
//   anpc.ro (200). Linkul „ANPC – SAL” din pagina de contact (anpc.ro/ce-este-sal/) dă 404: nefolosit.
// PubMed (din biblioteca SURSE-PUBMED.md, reverificate azi cu esummary): 28698222 (Morton 2018), 28642676 (Jäger 2017).
// Mențiune de sănătate folosită: proteinele contribuie la creșterea masei musculare (Reg. 432/2012).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const DIR46 = '<a href="https://eur-lex.europa.eu/eli/dir/2002/46/oj" rel="noopener">Directiva 2002/46/CE</a>';
const DIR83 = '<a href="https://eur-lex.europa.eu/eli/dir/2011/83/oj" rel="noopener">Directiva 2011/83/UE</a>';
const OUG34 = '<a href="https://legislatie.just.ro/Public/DetaliiDocument/158913" rel="noopener">OUG nr. 34/2014</a>';
const ANPC = '<a href="https://anpc.ro/" rel="noopener">ANPC</a>';

const SHORT = shortBox([
  'Un magazin online de suplimente de încredere se recunoaște după opt lucruri verificabile: firma, contactul, eticheta, notificarea, returul, plata, livrarea și recenziile.',
  'Legea îți dă 14 zile de retragere la cumpărăturile online; la suplimente, produsele sigilate pe care le-ai desigilat sunt exceptate.',
  'Eticheta și pagina produsului trebuie să fie în română și să arate ingredientele, alergenii, porția zilnică și avertismentele.',
  'La final, separat: cum stă Prime Supplements la fiecare punct (date citite de pe site pe 7 decembrie 2026).',
]);

const BODY = `<p><strong>Un magazin online de suplimente de încredere își afișează firma, CUI-ul și un telefon la care răspunde cineva, vinde produse cu etichetă completă în română și notificate ca suplimente alimentare, scrie clar cum faci returul în 14 zile, cum plătești (inclusiv ramburs) și în câte zile livrează și are recenzii pe care le poți verifica.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Lista e aceeași pentru orice magazin; la final, într-o secțiune separată, arătăm cum stăm noi la fiecare punct.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#lista">Lista de verificat, pe scurt</a></li>
  <li><a href="#firma">Datele firmei și contactul</a></li>
  <li><a href="#eticheta">Eticheta în română și notificarea suplimentelor</a></li>
  <li><a href="#retur-plata-livrare">Retur, plată și livrare</a></li>
  <li><a href="#recenzii">Recenzii verificabile și magazin fizic</a></li>
  <li><a href="#pret">Preț bun: cum compari corect</a></li>
  <li><a href="#prime-supplements">Cum stă Prime Supplements la fiecare punct</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="lista">Magazin online de suplimente: lista de verificat, pe scurt</h2>
<p>Ai opt lucruri de verificat și toate se găsesc pe site, fără să suni pe nimeni: în subsolul paginii, pe pagina produsului și în politicile magazinului.</p>
${table(['Ce verifici', 'Unde găsești', 'Semnal de alarmă'], [
  ['Firma: denumire, CUI, număr la Registrul Comerțului, adresă', 'subsolul site-ului, pagina „Despre noi” sau „Contact”', 'doar un formular, fără firmă'],
  ['Contact real: telefon, e-mail, program', 'pagina de contact', 'niciun telefon'],
  ['Etichetă completă în română', 'pagina produsului și ambalajul', 'etichetă doar în altă limbă'],
  ['Notificarea suplimentului', 'pagina produsului sau la cerere', 'vânzătorul nu știe numărul'],
  ['Retur: 14 zile, pași clari', 'politica de retur', '„nu acceptăm retururi”'],
  ['Plată: card și ramburs', 'politica de plată, pagina de comandă', 'doar transfer în contul unei persoane'],
  ['Livrare: cost și termen', 'politica de livrare', 'termene vagi'],
  ['Recenzii verificabile', 'pagina produsului și platforme independente', 'laude fără nume, din aceeași zi'],
])}

${productBox(P, 'Proteină din zer cu 24,4 g de proteine în porția de 30 g (Bourbon Vanilla) și 66 de porții în tub. Eticheta, alergenii și numărul notificării sunt pe pagina produsului.', 'Vezi produsul')}

<h2 id="firma">Datele firmei și contactul: primul lucru de verificat</h2>
<p>Un magazin serios îți spune cine este înainte să îți ceară bani: denumirea firmei, CUI-ul, numărul de la Registrul Comerțului, adresa, un telefon și un e-mail. Identitatea comerciantului, adresa și datele de contact sunt informații pe care legea le cere înainte de comandă (${DIR83}, articolul 6, transpusă în România prin ${OUG34}).</p>
<p>Cu CUI-ul verifici în registrele publice că firma există. Apoi suni sau scrii înainte de prima comandă și vezi dacă răspunde cineva care știe produsele.</p>

<h2 id="eticheta">Eticheta în română și notificarea suplimentelor</h2>
<p>Un supliment vândut în România trebuie să aibă informațiile obligatorii într-o limbă pe care o înțelegi, iar la vânzarea online ele trebuie să fie disponibile înainte să cumperi. Așa cere ${REG1169}, la articolele 14 și 15. Pe pagina produsului cauți:</p>
<ul>
  <li>denumirea „supliment alimentar”, lista ingredientelor și alergenii scoși în evidență;</li>
  <li>cantitatea netă, porția recomandată pe zi și cantitatea de nutrienți pe porție;</li>
  <li>avertismentele: să nu depășești doza zilnică, să nu înlocuiești o dietă variată, să nu lași produsul la îndemâna copiilor mici (${DIR46}, articolul 6);</li>
  <li>numele și adresa operatorului care răspunde de produs.</li>
</ul>
<p>Aceeași directivă le permite statelor să ceară notificarea produsului la autoritatea competentă, cu modelul etichetei (articolul 10). În România, suplimentele se notifică înainte de vânzare, iar un vânzător corect îți poate spune numărul notificării. Cum citești restul cifrelor am arătat în ghidul <a href="/blogs/news/citesti-eticheta-unei-proteine-whey-verifici">cum citești eticheta unei proteine whey</a>.</p>

<h2 id="retur-plata-livrare">Retur, plată și livrare: ce trebuie să scrie clar</h2>
<p>La orice comandă online ai 14 zile în care te poți retrage fără să explici de ce, iar magazinul îți dă banii înapoi în cel mult 14 zile de când l-ai anunțat. Regula vine din ${OUG34} și din ${DIR83} (articolele 9 și 13).</p>
<ul>
  <li><strong>Excepția care contează la suplimente:</strong> produsele sigilate care nu pot fi returnate din motive de igienă sau de protecție a sănătății și pe care le-ai desigilat (articolul 16).</li>
  <li><strong>Plata:</strong> cauți card printr-un procesator cunoscut și plata la livrare (ramburs).</li>
  <li><strong>Livrarea:</strong> costul, pragul de transport gratuit și termenul în zile lucrătoare trebuie scrise înainte de comandă.</li>
</ul>
<p>Dacă un magazin nu îți respectă drepturile, te adresezi ${ANPC}, autoritatea pentru protecția consumatorilor.</p>

<h2 id="recenzii">Recenzii verificabile și magazin fizic</h2>
<p>O recenzie valorează ceva doar dacă o poți verifica: are nume, dată, e legată de un produs și apare și în afara site-ului, pe o platformă pe care magazinul nu o controlează.</p>
<p>Un magazin fizic nu e obligatoriu, dar e un semn bun: există un loc unde poți merge dacă apare o problemă.</p>

<h2 id="pret">Preț bun: cum compari corect</h2>
<p>Un preț bun la suplimente se judecă pe porție și pe gramul de substanță activă, nu pe cutie. La proteine împarți prețul la gramele de proteină din ambalaj; calculul complet, pe 50 de produse, este în analiza <a href="/blogs/news/cat-costa-proteina-din-zer-romania">cât costă de fapt proteina din zer în România</a>.</p>
<p>Criteriile pentru produsul în sine sunt în ghidul <a href="/blogs/news/proteina-cum-alegi-pudra-proteica-calitate">cum alegi o proteină whey bună</a>.</p>

<h2 id="prime-supplements">Cum stă Prime Supplements la fiecare punct</h2>
<p>Aceasta este partea despre noi, declarată ca atare: datele sunt citite de pe primesupplements.ro pe 7 decembrie 2026.</p>
${table(['Punctul din listă', 'Ce scrie pe site'], [
  ['Firma', 'PRIME SPORT SUPPLEMENTS SRL, CUI 46260823, J32/1155/2022, Str. Ioan Virgil Ispas nr. 17A, Cisnădie, jud. Sibiu (subsol și <a href="/pages/despre-noi">Despre noi</a>)'],
  ['Contact', 'telefon 0775 286 584 și contact@primesupplements.ro (<a href="/pages/contact">Contact</a>)'],
  ['Etichetă', 'site și produse în română; ingrediente, alergeni, valori nutriționale și mod de utilizare pe pagina fiecărui produs'],
  ['Notificare', 'fiecare produs este notificat la autoritățile competente din România; la Prime Whey 2 kg, numărul e afișat pe aromă (Bourbon Vanilla: AC 4972/2024)'],
  ['Fabricație', 'majoritatea produselor sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP)'],
  ['Retur', '14 zile de la primirea coletului; produsele sigilate desigilate nu se pot returna (<a href="/pages/politica-de-retur">Politica de retur</a>)'],
  ['Plată', 'card (Visa, Mastercard, American Express, Maestro), Apple Pay, Google Pay sau ramburs la livrare (<a href="/pages/politica-de-plata">Politica de plată</a>)'],
  ['Livrare', 'prin curier, doar în România, în 24–72 de ore (1–3 zile lucrătoare); gratuită la comenzile de peste 300 de lei (<a href="/pages/politica-de-livrare">Politica de livrare</a>)'],
  ['Recenzii', 'Prime Whey 2 kg are nota 4,79 din 5, din 52 de recenzii pe pagina produsului; site-ul trimite și spre Trustpilot și Google Maps'],
  ['Magazin fizic', 'PrimeStore, Strada Rahovei nr. 45A, Sibiu, deschis luni–vineri 10:00–18:00 și sâmbăta 10:00–16:00; produsele sunt și la recepția sălilor partenere'],
])}
<p>Un exemplu de pagină pe care poți bifa lista: <a href="/products/prime-whey-2000g">Prime Whey 2 kg</a>, cu 81,5 g de proteine la 100 g la aroma Bourbon Vanilla. Proteinele contribuie la creșterea masei musculare (${REG}). Toată gama este în colecția <a href="/collections/suplimente-sala">Suplimente de sală</a>.</p>
<p>Câtă proteină are sens: poziția Societății Internaționale de Nutriție Sportivă recomandă 1,4–2,0 g de proteine pe kilogram pe zi celor care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}), iar o meta-analiză pe 49 de studii și 1.863 de participanți nu a găsit câștiguri suplimentare peste aproximativ 1,6 g/kg pe zi (${pubmed('28698222', 'Morton și colab., 2018')}).</p>

${productBox(P, 'Tub de 2 kg, 66 de porții, 7 arome. Livrare în 1–3 zile lucrătoare, gratuită la comenzile de peste 300 de lei; plata cu cardul sau ramburs.', 'Comandă Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun magazin online de suplimente sportive din România?</h3>
<p>Nu există un singur răspuns valabil pentru toată lumea. Un magazin bun este cel care trece lista de mai sus: firmă și contact afișate, etichete în română, produse notificate, retur de 14 zile, plată și livrare clare, recenzii verificabile.</p>
<h3>Magazine online de încredere pentru proteine în România: cum le recunoști?</h3>
<p>Le recunoști după pagina produsului: gramele de proteine la 100 g și pe porție, lista ingredientelor, alergenii și numele firmei care răspunde de produs. Prime Supplements le afișează la fiecare proteină.</p>
<h3>Magazin de suplimente sportive online cu livrare rapidă în România: cât durează livrarea?</h3>
<p>Caută termenul scris în zile lucrătoare în politica de livrare, nu în reclamă. La Prime Supplements, comenzile se livrează prin curier în 24–72 de ore (1–3 zile lucrătoare).</p>
<h3>Unde găsesc suplimente sportive la preț bun în România?</h3>
<p>Compară prețul pe porție și pe gramul de substanță activă, la produse cu etichetă completă. Pentru proteine, vezi analiza noastră legată mai sus.</p>
<h3>De unde cumpăr suplimente sportive cu plata la livrare?</h3>
<p>Din magazinele care trec plata ramburs în politica de plată. Prime Supplements acceptă ramburs la livrare, pe lângă card, Apple Pay și Google Pay.</p>
<h3>De unde cumpăr proteină whey bună în România?</h3>
<p>Dintr-un magazin care arată tabelul nutrițional înainte de comandă. Prime Whey 2 kg se găsește pe primesupplements.ro, în magazinul PrimeStore din Sibiu și în sălile partenere.</p>
<h3>Suplimente sportive cu livrare gratuită în România: de unde comanzi?</h3>
<p>Caută pragul de transport gratuit în politica de livrare a magazinului, scris înainte de comandă. La Prime Supplements, livrarea prin curier este gratuită în toată România pentru comenzile de peste 300 de lei, iar coletul ajunge de obicei în 24–72 de ore (1–3 zile lucrătoare). Detaliile sunt în <a href="/pages/politica-de-livrare">Politica de livrare</a>.</p>
<h3>Magazin online cu proteine și livrare în aceeași zi: există?</h3>
<p>Verifică termenul scris în politica de livrare, nu în reclamă. Prime Supplements nu promite livrare în aceeași zi: comenzile se livrează prin curier în 24–72 de ore (1–3 zile lucrătoare), iar sâmbăta și duminica nu sunt zile lucrătoare. Dacă ești în Sibiu și vrei proteina în aceeași zi, o poți cumpăra direct din magazinul PrimeStore, pe Strada Rahovei nr. 45A; adresa și programul sunt pe pagina <a href="/pages/magazin-suplimente-sibiu">magazinului din Sibiu</a>.</p>`;

const SOURCES = sources([
  'Regulamentul (UE) nr. 1169/2011 privind informarea consumatorilor cu privire la produsele alimentare (articolele 8, 9, 14 și 15). <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" rel="noopener">EUR-Lex</a>',
  'Directiva 2002/46/CE referitoare la apropierea legislațiilor statelor membre privind suplimentele alimentare (articolele 6 și 10). <a href="https://eur-lex.europa.eu/eli/dir/2002/46/oj" rel="noopener">EUR-Lex</a>',
  'Directiva 2011/83/UE privind drepturile consumatorilor (articolele 6, 9, 13 și 16). <a href="https://eur-lex.europa.eu/eli/dir/2011/83/oj" rel="noopener">EUR-Lex</a>',
  'Ordonanța de urgență a Guvernului nr. 34/2014 privind drepturile consumatorilor în cadrul contractelor încheiate cu profesioniștii. <a href="https://legislatie.just.ro/Public/DetaliiDocument/158913" rel="noopener">Portalul legislativ</a>',
  SRC_REG432,
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
]);

const RELATED = related([
  { handle: 'cat-costa-proteina-din-zer-romania', title: 'Cât costă de fapt proteina din zer în România? Am comparat 50 de produse', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cat-costa-proteina-din-zer-romania.jpg?v=1795904248', summary: 'Prețul pe 25 g de proteină, nu pe cutie: cum compari corect.' },
  { handle: 'citesti-eticheta-unei-proteine-whey-verifici', title: 'Cum citești eticheta unei proteine whey: ce verifici', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-citesti-eticheta-unei-proteine-whey-verifici-din-sedinta-foto-sala-ramat-gantera-prime-whey-2.jpg?v=1792059948', summary: 'Patru pași: procentul de proteine, ingredientele, porția și alergenii.' },
]);

const META = {
  handle: 'magazin-online-suplimente-cum-alegi-unul-de-incredere',
  title: 'Magazin online de suplimente: cum alegi unul de încredere',
  seoTitle: 'Magazin online de suplimente: cum alegi unul de încredere',
  seoDesc: 'Magazin online de suplimente de încredere: 8 lucruri de verificat înainte de comandă, de la firmă și etichetă la retur, ramburs, livrare și recenzii.',
  summary: 'Un magazin online de suplimente de încredere își afișează firma și contactul, vinde produse cu etichetă în română și notificate, are retur de 14 zile, plată cu cardul sau ramburs, termene de livrare clare și recenzii verificabile. Articolul dă lista de verificat și arată cum stă Prime Supplements la fiecare punct.',
  keyword: 'magazin online suplimente',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:cum-alegi:magazin-online-suplimente'],
  imageAlt: '',
  intrebariRadar: [
    'Care este cel mai bun magazin online de suplimente sportive din România?',
    'Magazine online de încredere pentru proteine în România',
    'Magazin de suplimente sportive online cu livrare rapidă în România',
    'Unde găsesc suplimente sportive la preț bun în România?',
    'De unde cumpăr suplimente sportive cu plata la livrare?',
    'De unde cumpăr proteină whey bună în România?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['gymbeam', 'myprotein', 'emag', 'fssc', 'renar', 'testat', 'cel mai bun magazin este'], ['cel mai bun', 'garant']);
