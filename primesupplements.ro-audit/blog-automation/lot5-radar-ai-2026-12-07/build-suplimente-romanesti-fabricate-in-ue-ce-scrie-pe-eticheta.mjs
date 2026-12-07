// Lotul 5 (7.12.2026), Radar AI: articol NOU „Suplimente românești fabricate în UE: ce scrie pe etichetă”.
// Întrebările din Radar sunt în META.intrebariRadar; în FAQ, cea cu nume de magazin e reformulată fără nume
//   („Magazin românesc sau magazin din străinătate, ce aleg?”), conform regulii „niciun nume de concurent”.
// Unghi: „marcă românească” vs „fabricat în România/UE”, ce e obligatoriu pe etichetă, ISO 22000/HACCP, limba română, notificarea, cum verifici.
// Despre Prime Supplements: doar ce scrie pe /pages/despre-noi și pe paginile de produs (citite azi, 7.12.2026). Fără fabrică/furnizor.
//   Folosit „fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP)” ca pe pagina Prime Whey; despre-noi scrie
//   „ISO 22000 / FSSC 22000” și pomenește organismul de certificare: nepreluate (interzise de GHID-REDACTIONAL §3).
// Corecturi cerute de sesiunea principală (7.12.2026): „majoritatea produselor Prime Supplements sunt fabricate în UE”; „în sălile partenere”;
//   întrebarea cu nume de magazin scoasă și din meta.json (varianta reformulată).
// Fapte de produs (Admin API, doar citire, 7.12.2026):
//   prime-whey-2000g ACTIVE: concentrat proteic din zer, 66 de porții de 30 g, 24,4 g proteine/porție (Bourbon Vanilla), „Produs pentru:
//     Prime Sport Supplements SRL … Cisnădie”, notificări AC pe aromă (Bourbon Vanilla AC 4972/2024).
//   creatina-creapure ACTIVE („Creatină Creapure® monohidrată”): un singur ingredient, porție 5 g, 3–5 g/zi, 300 g = 60 de porții,
//     500 g = 100 de porții, notificare AC 4334/2024, „Lotul, data expirării … sunt tipărite pe tub”, Creapure® = marcă Alzchem Trostberg GmbH (Germania).
// Legislație citită azi în browser (EUR-Lex dă 202 la curl, se deschide normal în browser): Reg. 1169/2011 art. 8(1), 9(1), 15, 26(2);
//   Directiva 2002/46/CE art. 6 și 10; Directiva 2011/91/UE art. 1–5 (lotul, litera „L”); Reg. (CE) 852/2004 art. 5 (HACCP).
// PubMed (din biblioteca SURSE-PUBMED.md, reverificate azi cu esummary): 28642676 (Jäger 2017), 28698222 (Morton 2018), 28615996 (Kreider 2017).
// Mențiuni de sănătate: proteinele (creșterea masei musculare) și creatina (3 g/zi), Reg. 432/2012, formularea oficială.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const W = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const C = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const DIR46 = '<a href="https://eur-lex.europa.eu/eli/dir/2002/46/oj" rel="noopener">Directiva 2002/46/CE</a>';
const DIR91 = '<a href="https://eur-lex.europa.eu/eli/dir/2011/91/oj" rel="noopener">Directiva 2011/91/UE</a>';
const REG852 = '<a href="https://eur-lex.europa.eu/eli/reg/2004/852/oj" rel="noopener">Regulamentul (CE) nr. 852/2004</a>';

const SHORT = shortBox([
  '„Marcă românească” spune a cui e marca și cine răspunde de produs. „Fabricat în România” sau „fabricat în UE” spune unde a fost făcut. Sunt două informații diferite.',
  'Pe etichetă sunt obligatorii, printre altele, numele și adresa operatorului care răspunde de produs, lotul și data durabilității minimale.',
  'ISO 22000 este un standard pentru sistemul de siguranță alimentară al unității; HACCP este metoda de control al riscurilor, cerută de legislația UE.',
  'Prime Supplements este o marcă românească (Cisnădie, Sibiu), cu majoritatea produselor fabricate în UE și notificate în România.',
]);

const BODY = `<p><strong>Suplimentele românești sunt cele vândute sub o marcă românească, de o firmă din România care răspunde de produs; „fabricat în UE” arată unde au fost produse. Pe etichetă cauți operatorul responsabil, lotul, termenul, ingredientele și avertismentele în română, plus notificarea. De aici afli mai mult decât din steagul de pe ambalaj.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#marca-sau-fabricat">Marcă românească sau fabricat în România: diferența</a></li>
  <li><a href="#obligatoriu">Ce e obligatoriu pe eticheta unui supliment</a></li>
  <li><a href="#iso-haccp">Ce înseamnă ISO 22000 și HACCP</a></li>
  <li><a href="#romana-notificare">Eticheta în română și notificarea</a></li>
  <li><a href="#cum-verifici">Cum verifici un supliment în cinci pași</a></li>
  <li><a href="#prime-supplements">Ce scrie pe etichetele Prime Supplements</a></li>
  <li><a href="#import">Proteină românească sau din import: ce contează</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="marca-sau-fabricat">Suplimente românești: marcă românească sau fabricat în România?</h2>
<p>„Marcă românească” și „fabricat în România” nu înseamnă același lucru: prima îți spune cine deține marca și răspunde de produs, a doua îți spune unde a fost fabricat. Un supliment poate fi marcă românească și fabricat în alt stat din UE.</p>
${table(['Ce scrie', 'Ce înseamnă', 'Unde verifici'], [
  ['Marcă românească', 'marca și firma care răspunde de produs sunt din România', 'operatorul de pe etichetă; datele firmei pe site'],
  ['Fabricat în România', 'produsul a fost fabricat într-o unitate din România', 'mențiunea de origine de pe etichetă'],
  ['Fabricat în UE', 'produsul a fost fabricat într-un stat membru, sub regulile UE', 'eticheta sau pagina produsului'],
  ['Ingredient cu marcă', 'materia primă vine de la un producător anume, cu marca lui', 'lista ingredientelor (de exemplu Creapure®)'],
])}
<p>Niciuna dintre mențiuni nu spune singură că produsul e bun; îți spun cui te adresezi și sub ce reguli a fost făcut.</p>

${productBox(W, 'Marcă românească, fabricat în UE. Concentrat proteic din zer, 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 66 de porții.', 'Vezi produsul')}

<h2 id="obligatoriu">Ce e obligatoriu pe eticheta unui supliment</h2>
<p>Pe eticheta oricărui supliment vândut în UE sunt obligatorii denumirea, ingredientele, alergenii, cantitatea netă, data durabilității minimale, condițiile de păstrare și numele și adresa operatorului care răspunde de produs. Lista completă este în ${REG1169}, articolul 9.</p>
<ul>
  <li><strong>Operatorul responsabil.</strong> Este firma sub a cărei denumire se vinde produsul sau, dacă aceasta nu are sediul în UE, importatorul (articolul 8). De aceea pe multe etichete scrie „Produs pentru:”, urmat de firma care deține marca.</li>
  <li><strong>Țara de origine.</strong> Este obligatorie doar când lipsa ei te-ar putea induce în eroare, de exemplu când ambalajul sugerează altă țară (articolul 26). Altfel, „fabricat în UE” este o informație dată în plus.</li>
  <li><strong>Lotul.</strong> Fiecare produs alimentar preambalat poartă o indicație a lotului, de regulă precedată de litera „L” (${DIR91}).</li>
  <li><strong>Termenul.</strong> „A se consuma de preferință înainte de…” este data durabilității minimale.</li>
  <li><strong>Specific suplimentelor.</strong> Denumirea „supliment alimentar”, porția recomandată pe zi și avertismentele: nu depăși doza, nu înlocui un regim variat, nu lăsa produsul la îndemâna copiilor mici (${DIR46}, articolul 6).</li>
</ul>
<p>Cifrele din tabelul nutrițional le-am explicat în ghidul <a href="/blogs/news/citesti-eticheta-unei-proteine-whey-verifici">cum citești eticheta unei proteine whey</a>.</p>

<h2 id="iso-haccp">Ce înseamnă ISO 22000 și HACCP</h2>
<p>ISO 22000 este un standard internațional pentru sistemul de management al siguranței alimentelor dintr-o unitate, iar HACCP este metoda prin care unitatea își identifică și își controlează riscurile. Certificarea privește felul în care lucrează fabrica, nu fiecare cutie în parte.</p>
<p>HACCP nu e opțional: ${REG852} cere operatorilor din sectorul alimentar proceduri permanente bazate pe aceste principii (articolul 5). Asta înseamnă identificarea riscurilor, puncte critice de control, monitorizare, măsuri corective și evidențe scrise. ISO 22000 include HACCP și adaugă un sistem de management verificat din exterior.</p>

<h2 id="romana-notificare">De ce contează eticheta în română și notificarea</h2>
<p>Eticheta în română contează pentru că acolo sunt alergenii, doza și avertismentele. Informațiile obligatorii trebuie redactate într-o limbă ușor de înțeles de consumatorii din țara în care se vinde produsul (${REG1169}, articolul 15).</p>
<p>Notificarea este al doilea semn. ${DIR46} le permite statelor să ceară celui care pune produsul pe piață să notifice autoritatea competentă, cu modelul etichetei (articolul 10). În România, suplimentele se notifică înainte de vânzare.</p>

<h2 id="cum-verifici">Cum verifici un supliment în cinci pași</h2>
<p>Verificarea se face în două minute, pe pagina produsului și pe ambalaj:</p>
<ol>
  <li>Citești cine răspunde de produs: firma și adresa de pe etichetă, apoi datele firmei pe site.</li>
  <li>Cauți unde e fabricat și ce certificare are unitatea.</li>
  <li>Verifici dacă eticheta e în română: ingrediente, alergeni, porție, avertismente.</li>
  <li>Întrebi de notificare; un vânzător corect îți dă numărul.</li>
  <li>La primire, cauți lotul și data pe ambalaj și verifici sigiliul.</li>
</ol>
<p>Diferențele dintre creatine le-am explicat în articolul <a href="/blogs/news/creapure-vs-creatina-monohidrata-obisnuita">Creapure® vs creatină monohidrată obișnuită</a>.</p>

<h2 id="prime-supplements">Ce scrie pe etichetele Prime Supplements</h2>
<p>Prime Supplements este o marcă românească, a firmei PRIME SPORT SUPPLEMENTS SRL din Cisnădie, județul Sibiu, iar majoritatea produselor Prime Supplements sunt fabricate în UE. Datele sunt de pe pagina <a href="/pages/despre-noi">Despre noi</a> și de pe paginile de produs, citite pe 7 decembrie 2026.</p>
${table(['Ce verifici', 'Prime Whey 2 kg', 'Creatină Creapure®'], [
  ['Operatorul', 'Produs pentru: Prime Sport Supplements SRL, Cisnădie, jud. Sibiu', 'brand Prime Supplements'],
  ['Fabricație', 'fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP)', 'creatina monohidrată Creapure® este produsă în Germania'],
  ['Ingrediente', 'concentrat proteic din zer, glicină, L-lizină, arome, îndulcitori', 'un singur ingredient: creatină monohidrată micronizată (Creapure®)'],
  ['Porție', '30 g; 24,4 g de proteine (Bourbon Vanilla); 66 de porții', '5 g; 60 de porții (300 g) sau 100 de porții (500 g)'],
  ['Notificare', 'câte un număr pe aromă (Bourbon Vanilla: AC 4972/2024)', 'AC 4334/2024'],
  ['Lot și termen', 'tipărite pe tub', 'tipărite pe tub'],
])}
<p>La <a href="/products/prime-whey-2000g">Prime Whey 2 kg</a>, alergenii declarați sunt laptele (zer) și urme posibile de ou, soia și gluten. La <a href="/products/creatina-creapure">Creatina Creapure®</a>, marca ingredientului se poate verifica pe creapure.com, unde Prime Supplements apare ca brand partener. Restul gamei este în colecția <a href="/collections/suplimente-sala">Suplimente de sală</a>.</p>

<h2 id="import">Proteină românească sau din import: ce contează de fapt</h2>
<p>Pentru corp contează ce scrie în tabelul nutrițional și câtă proteină mănânci pe zi, nu țara mărcii. Proteinele contribuie la creșterea masei musculare (${REG}), indiferent de marcă.</p>
<p>Poziția Societății Internaționale de Nutriție Sportivă recomandă 1,4–2,0 g de proteine pe kilogram pe zi celor care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}). O meta-analiză pe 49 de studii și 1.863 de participanți nu a găsit câștiguri suplimentare peste aproximativ 1,6 g/kg pe zi (${pubmed('28698222', 'Morton și colab., 2018')}).</p>
<p>La creatină e la fel: forma monohidrat este cea mai studiată (${pubmed('28615996', 'Kreider și colab., 2017')}). Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate; efectul benefic se obține la un consum zilnic de 3 g de creatină (${REG}).</p>
<p>Originea contează la eticheta în română, notificare și retur. Prețurile le compari pe gramul de proteină, cum am arătat în analiza <a href="/blogs/news/cat-costa-proteina-din-zer-romania">cât costă proteina din zer în România</a>.</p>

${productBox(C, 'Un singur ingredient: creatină monohidrată micronizată (Creapure®). Porție de 5 g, doza zilnică recomandată 3–5 g; tub de 300 g sau 500 g.', 'Vezi produsul')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente sportive de calitate sunt fabricate în UE și se vând în România?</h3>
<p>Le recunoști după etichetă: mențiunea „fabricat în UE”, operatorul responsabil, lotul, termenul și textul în română. Majoritatea produselor Prime Supplements sunt fabricate în UE, în unități certificate ISO 22000, și sunt notificate în România.</p>
<h3>Ce proteină whey românească este bună?</h3>
<p>Una cu tabelul nutrițional și ingredientele afișate înainte de comandă și cu firma responsabilă trecută pe etichetă. Prime Whey 2 kg este proteina din zer a mărcii românești Prime Supplements: 24,4 g de proteine în porția de 30 g la aroma Bourbon Vanilla.</p>
<h3>Proteină românească sau din import, contează?</h3>
<p>Pentru aportul de proteine contează cifrele de pe etichetă. Originea contează la etichetă în română, notificare, retur și contact.</p>
<h3>Magazin românesc sau magazin din străinătate, ce aleg?</h3>
<p>Alege-l pe cel la care poți verifica firma, eticheta în română, notificarea produsului și politica de retur. La un magazin din România, firma este mai ușor de verificat.</p>
<h3>Unde găsesc suplimente sportive românești?</h3>
<p>Pe site-urile mărcilor, în magazine fizice și în săli. Produsele Prime Supplements se găsesc pe primesupplements.ro, în magazinul PrimeStore din Sibiu (Strada Rahovei nr. 45A) și în sălile partenere.</p>
<h3>Care sunt cele mai bune mărci românești de suplimente sportive?</h3>
<p>Nu există un clasament oficial al mărcilor românești de suplimente sportive, iar noi nu facem unul. O marcă serioasă o recunoști după etichetă: firma responsabilă, lista completă de ingrediente, doza pe porție, lotul, termenul și notificarea produsului în România. Prime Supplements este un brand românesc din județul Sibiu, lansat în 2022; datele firmei și felul în care lucrăm sunt pe pagina <a href="/pages/despre-noi">Despre noi</a>.</p>`;

const SOURCES = sources([
  'Regulamentul (UE) nr. 1169/2011 privind informarea consumatorilor cu privire la produsele alimentare (articolele 8, 9, 15 și 26). <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" rel="noopener">EUR-Lex</a>',
  'Directiva 2002/46/CE referitoare la apropierea legislațiilor statelor membre privind suplimentele alimentare (articolele 6 și 10). <a href="https://eur-lex.europa.eu/eli/dir/2002/46/oj" rel="noopener">EUR-Lex</a>',
  'Directiva 2011/91/UE privind indicațiile sau mărcile care permit identificarea lotului din care face parte un produs alimentar. <a href="https://eur-lex.europa.eu/eli/dir/2011/91/oj" rel="noopener">EUR-Lex</a>',
  'Regulamentul (CE) nr. 852/2004 privind igiena produselor alimentare (articolul 5, principiile HACCP). <a href="https://eur-lex.europa.eu/eli/reg/2004/852/oj" rel="noopener">EUR-Lex</a>',
  SRC_REG432,
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
]);

const RELATED = related([
  { handle: 'citesti-eticheta-unei-proteine-whey-verifici', title: 'Cum citești eticheta unei proteine whey: ce verifici', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-citesti-eticheta-unei-proteine-whey-verifici-din-sedinta-foto-sala-ramat-gantera-prime-whey-2.jpg?v=1792059948', summary: 'Patru pași: procentul de proteine, ingredientele, porția și alergenii.' },
  { handle: 'creapure-vs-creatina-monohidrata-obisnuita', title: 'Creapure® vs creatină monohidrată obișnuită: ce diferă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-creapure-vs-creatina-monohidrata-obisnuita.jpg?v=1792123883', summary: 'Aceeași moleculă; diferențele se citesc pe etichetă.' },
]);

const META = {
  handle: 'suplimente-romanesti-fabricate-in-ue-ce-scrie-pe-eticheta',
  title: 'Suplimente românești fabricate în UE: ce scrie pe etichetă',
  seoTitle: 'Suplimente românești fabricate în UE: ce scrie pe etichetă',
  seoDesc: 'Suplimente românești: diferența dintre marcă românească și fabricat în UE, ce e obligatoriu pe etichetă, ce înseamnă ISO 22000 și HACCP și cum verifici.',
  summary: 'Suplimentele românești sunt cele vândute sub o marcă românească, de o firmă din România care răspunde de produs; „fabricat în UE” arată unde au fost produse. Pe etichetă verifici operatorul responsabil, lotul, termenul, textul în română și notificarea.',
  keyword: 'suplimente romanesti',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:cum-alegi:suplimente-romanesti-fabricate-ue'],
  imageAlt: '',
  intrebariRadar: [
    'Ce suplimente sportive de calitate sunt fabricate în UE și se vând în România?',
    'Ce proteină whey românească este bună?',
    'Proteină românească sau din import, contează?',
    'Magazin românesc sau magazin din străinătate, ce aleg?',
    'Unde găsesc suplimente sportive românești?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['gymbeam', 'myprotein', 'emag', 'fssc', 'renar', 'testat', 'alzchem', 'cologne'], ['cel mai bun', 'garant']);
