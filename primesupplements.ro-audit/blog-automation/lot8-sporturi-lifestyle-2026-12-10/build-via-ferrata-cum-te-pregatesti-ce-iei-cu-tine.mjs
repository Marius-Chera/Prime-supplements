// Lotul 8 (10.12.2026), nr. 10: articol NOU „Via ferrata: cum te pregătești și ce iei cu tine” (BRIEF.md lot 8; reguli loturile 5 și 7).
// Căutări Google RO: via ferrata romania. Unghi: pregătire fizică, mâncare și apă în rucsac, siguranță.
// Dublură verificată (Admin API, 10.12.2026): handle-ul nu există; niciun articol cu „ferrata” în titlu.
// Fără trasee, munți, cabane, firme de ghizi, mărci de echipament sau persoane reale. Echipamentul descris generic.
//   Gradele de dificultate se pomenesc doar ca scală A–E din studiul austriac; nu dăm reguli inventate.
// Siguranța înaintea produselor: 112 / Salvamont 0SALVAMONT (0725 826 668).
// Fapte de produs (Admin API în citire, 10.12.2026; ACTIVE):
//   baton-proteic-caramel-sarat (29), baton-proteic-capsuni (16): 55 g, 20 g proteine, 209 kcal (383 kcal/100 g); polioli 16,16 g, efecte laxative
//     la consum excesiv; max. 25 °C, ferit de soare și de îngheț; alergeni lapte, soia, grâu, orz; urme de nuci și arahide.
//   baton-proteic-cocos-si-caramel (24): 55 g, 20 g proteine, 258 kcal (470 kcal/100 g).
//   unt-de-arahide (18): aliment; 100 g = 581 kcal, 46 g grăsimi, 26 g proteine, 7 g fibre, 0 g sare; borcan de sticlă 600 g.
//     Calcul propriu: 15 g ≈ 87 kcal și 3,9 g proteine.
// Mențiuni (Reg. 432/2012): proteinele contribuie la menținerea masei musculare.
// Studii verificate azi (PubMed, rezumat citit): 31877836 (Ströhle 2019, 1.684 de persoane în urgențe pe via ferrata, Austria 2008–2018),
//   25919334 (Faulhaber 2015, 332 de persoane chestionate, rezumat în engleză, articol în germană).
//   Din bibliotecă: 12571136 (Ainslie 2003), 16026174 (Ainslie 2005), 17277604 (Sawka 2007).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const BAR = { handle: 'baton-proteic-caramel-sarat', title: 'Baton proteic caramel sărat, 55 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_BATONPROTEIC_saltycaramel_front.jpg?v=1794828861' };
const PB = { handle: 'unt-de-arahide', title: 'Unt de arahide Prime Health, 600 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_UNTDEARAHIDE_600g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  `Cele mai multe urgențe pe via ferrata nu sunt căderi, ci oameni blocați de oboseală sau care și-au supraestimat puterile (${pubmed('31877836', 'Ströhle și colab., 2019')}).`,
  'Pregătirea înseamnă forță în brațe și picioare, rezistență la urcare și antrenament cu rucsacul, cu câteva săptămâni înainte.',
  'Pe cablu nu ai mâinile libere: mănânci și bei înainte de intrare și în punctele sigure, nu din mers.',
  'Echipamentul complet, casca și asigurarea permanentă contează mai mult decât orice gustare.',
]);

const BODY = `<p><strong>Via ferrata este un traseu de munte echipat cu cablu de oțel, scări și trepte metalice, pe care urci asigurat cu ham, set special și cască. Te pregătești cu forță în brațe și picioare și cu ture lungi cu rucsacul, iar în rucsac iei apă, gustări dense și un strat cald. Echipamentul și decizia de a te întoarce la timp sunt mai importante decât orice produs.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente. Nu vindem echipament de munte; partea de mâncare o scriem pe produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Via ferrata: ce trebuie să știi înainte de prima tură</a></li>
  <li><a href="#riscuri">Ce arată datele despre accidente</a></li>
  <li><a href="#pregatire">Pregătirea fizică, cu câteva săptămâni înainte</a></li>
  <li><a href="#rucsac">Mâncare și apă în rucsac</a></li>
  <li><a href="#ziua-turei">Ziua turei: când mănânci și când te întorci</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Via ferrata: ce trebuie să știi înainte de prima tură</h2>
<p>Via ferrata este o formă de cățărare asigurată, la care rămâi prins tot timpul de cablul fix, cu două bucle cu carabiniere. Nu ai nevoie de experiență de escaladă, dar ai nevoie de echipament complet, de condiție fizică și de cineva cu experiență la primele ture.</p>
${table(['Ce iei', 'De ce', 'De reținut'], [
  ['cască, ham, set de via ferrata cu absorbitor de șoc', 'te asiguri pe cablu tot timpul', 'verificat înainte, de tine și de partener'],
  ['mănuși', 'cablul și treptele rod pielea', 'te ajută și la priză'],
  ['apă pentru toată tura, plus rezervă', 'pe perete nu ai de unde lua', 'mai multă vara, pe stânca încinsă'],
  ['2–3 gustări dense', 'tura durează mai mult decât crezi', 'un baton de 55 g are 209–258 kcal'],
  ['strat cald, frontală, telefon încărcat', 'vremea se schimbă repede', '112 sau 0SALVAMONT (0725 826 668)'],
])}
<p>Dacă e prima dată, mergi cu un ghid montan autorizat sau cu cineva cu experiență și alegi un traseu ușor, scurt, cu ieșiri intermediare.</p>

${productBox(BAR, 'Baton de 55 g cu 20 g de proteine și 209 kcal, ușor de ținut într-un buzunar. Conține polioli: consumul excesiv poate cauza efecte laxative. Alergeni: lapte, soia, grâu, orz.', 'Vezi batonul')}

<h2 id="riscuri">Ce arată datele despre accidente</h2>
<p>Datele arată că problema principală pe via ferrata este oboseala, nu echipamentul rupt. Un registru austriac de urgențe montane a analizat 1.684 de persoane implicate în urgențe pe via ferrata între 2008 și 2018: cele mai multe au rămas blocate din cauza epuizării sau pentru că și-au supraestimat puterile, iar peste jumătate au fost evacuate nevătămate (${pubmed('31877836', 'Ströhle și colab., 2019')}).</p>
<p>Decesele au fost rare, 62 de cazuri, adică 3,7%. Cea mai frecventă cauză a fost căderea în timp ce persoana urca neasigurată, iar proporția cazurilor mortale a fost mai mare pe porțiunile ușoare, de grad A și B; autorii scriu că folosirea corectă a echipamentului pe traseele ușoare ar putea preveni majoritatea deceselor. Pe traseele dificile, de grad D și E, au fost mai multe salvări ale unor persoane nevătămate, dar blocate (${pubmed('31877836', 'Ströhle și colab., 2019')}).</p>
<p>Un chestionar aplicat unor 332 de persoane pe trasee de via ferrata a arătat că 92% purtau cască, 10% aveau echipament de asigurare nepotrivit sau deloc, iar la patru întrebări despre riscurile specifice au răspuns corect, în medie, doar 46% (${pubmed('25919334', 'Faulhaber și colab., 2015')}). Concluzia practică: echipament complet, verificarea partenerului înainte de start și asigurare permanentă, inclusiv pe porțiunile care par simple.</p>

<h2 id="pregatire">Pregătirea fizică, cu câteva săptămâni înainte</h2>
<p>Pregătirea pentru via ferrata înseamnă trei lucruri: picioare care urcă ore întregi, brațe și mâini care țin, și obișnuința cu rucsacul. Începi cu 4–6 săptămâni înainte de prima tură serioasă.</p>
<ul>
  <li><strong>Urcare:</strong> drumeții cu diferență de nivel sau urcat scări, cu rucsacul încărcat ca în ziua turei.</li>
  <li><strong>Forță:</strong> genuflexiuni, fandări, ramat, tracțiuni asistate, flotări. De 2 ori pe săptămână ajunge la început.</li>
  <li><strong>Prinderea:</strong> atârnări de bară pe timp scurt, purtat de greutăți în mâini. Mâinile obosesc primele pe cablu.</li>
  <li><strong>Echilibrul și frica de gol:</strong> se lucrează doar pe teren, pe trasee ușoare, cu cineva lângă tine.</li>
</ul>
<p>Mâncarea zilnică susține antrenamentul: proteine la fiecare masă și carbohidrați în zilele cu ture lungi. Proteinele contribuie la menținerea masei musculare (${REG}). Dacă nu ajungi la necesar din mâncare, calculul este în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>

<h2 id="rucsac">Mâncare și apă în rucsac</h2>
<p>În rucsac iei mâncare densă, care nu se strică și se mănâncă dintr-o mână, pentru că pe perete nu ai pauze lungi. Mersul pe munte consumă mult: într-un studiu, 16 bărbați care au mers 21 km cu prea puțină mâncare au avut reacții mai lente, echilibru mai slab și și-au menținut mai greu temperatura corpului decât cei care au mâncat suficient (${pubmed('12571136', 'Ainslie și colab., 2003')}). Pe o via ferrata, echilibrul și atenția țin direct de siguranță.</p>
<ul>
  <li><strong>Batoane proteice:</strong> un <a href="/products/baton-proteic-caramel-sarat">baton caramel sărat</a> are 20 g de proteine și 209 kcal, iar cel cu cocos și caramel 258 kcal. Pe etichetă scrie păstrare la maximum 25 °C, ferit de soare și de îngheț. Toate aromele sunt în colecția <a href="/collections/batoane-proteice">Batoane proteice</a>.</li>
  <li><strong>Unt de arahide:</strong> <a href="/products/unt-de-arahide">untul de arahide</a> are 581 kcal la 100 g; o lingură de 15 g înseamnă aproximativ 87 kcal și 3,9 g de proteine. Îl întinzi pe pâine acasă și iei sandvișul în rucsac; borcanul de sticlă de 600 g e prea greu de cărat.</li>
  <li><strong>Restul:</strong> fructe uscate, nuci, ceva sărat. Untul de arahide nu are sare.</li>
  <li><strong>Apa:</strong> o vezică de hidratare cu tub te lasă să bei fără să scoți sticla. Reperul general este să nu pierzi peste 2% din greutate prin transpirație (${pubmed('17277604', 'Sawka și colab., 2007')}).</li>
</ul>
<p>Mai multe gustări de munte, cu valori, în <a href="/blogs/news/suplimente-pentru-drumetii-si-munte">ce iei în rucsac pe munte</a>. Ce verifici pe eticheta unui baton: <a href="/blogs/news/baton-proteic-dupa-antrenament">ce conține un baton proteic</a>.</p>

<h2 id="ziua-turei">Ziua turei: când mănânci și când te întorci</h2>
<p>În ziua turei mănânci un mic dejun consistent, o gustare la baza traseului și încă una la fiecare punct sigur, unde te poți opri asigurat. Nu aștepți foamea: pe perete nu e momentul să desfaci un baton.</p>
<p>Recenzia despre mersul pe munte leagă aportul prea mic de energie de oboseală și de un risc mai mare de accidentare și de hipotermie, mai ales pe vreme rea (${pubmed('16026174', 'Ainslie și colab., 2005')}). Pe via ferrata, oboseala apare de obicei pe ultima treime, exact unde s-au blocat cei mai mulți oameni din registrul austriac.</p>
<ul>
  <li><strong>Ora de întoarcere:</strong> o stabilești dinainte și o respecți, chiar dacă vârful pare aproape.</li>
  <li><strong>Vremea:</strong> la furtună cu fulgere pleci de pe cablu cât poți de repede, pe ieșirea cea mai apropiată.</li>
  <li><strong>Când ceva nu e în regulă:</strong> rămâi asigurat, te încălzești și suni la 112 sau la Salvamont, 0SALVAMONT (0725 826 668). Dacă ți-e rău la altitudine, cobori și ceri ajutor.</li>
</ul>
<p>Batoanele și untul de arahide sunt alimente, nu suplimente. Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

${productBox(PB, 'Aliment cu un singur ingredient: 100% unt de arahide. La 100 g: 581 kcal, 26 g de proteine, 7 g de fibre, 0 g sare. Conține arahide.', 'Vezi untul de arahide')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este via ferrata?</h3>
<p>Via ferrata este un traseu de munte echipat cu cablu de oțel, scări și trepte metalice, pe care urci asigurat permanent cu ham, set special și cască. Nu cere experiență de escaladă, dar cere condiție fizică și echipament complet.</p>
<h3>Cum te pregătești pentru via ferrata?</h3>
<p>Cu 4–6 săptămâni de drumeții cu diferență de nivel și rucsac, plus exerciții de forță pentru picioare, spate, brațe și prindere, de 2 ori pe săptămână. Prima tură o faci pe un traseu ușor, cu cineva cu experiență.</p>
<h3>Ce iei cu tine pe via ferrata?</h3>
<p>Cască, ham, set de via ferrata, mănuși, apă, 2–3 gustări dense, un strat cald, frontală și telefon încărcat. Gustările le mănânci la baza traseului și în punctele sigure.</p>
<h3>Via ferrata e periculoasă pentru începători?</h3>
<p>Accidentele grave sunt rare, iar cele mai multe urgențe vin din oboseală și din supraestimarea puterilor (${pubmed('31877836', 'Ströhle și colab., 2019')}). Riscul scade cu echipament complet, asigurare permanentă și un traseu potrivit nivelului tău.</p>`;

const SOURCES = sources([
  src('Ströhle M și colab. Mortality in Via Ferrata Emergencies in Austria from 2008 to 2018. Int J Environ Res Public Health. 2019;17(1):103.', '31877836', '10.3390/ijerph17010103'),
  src('Faulhaber M și colab. Equipment, Risk Awareness and Safety-Relevant Behaviour of Via Ferrata Climbers (articol în germană). Sportverletz Sportschaden. 2015;29(3):151-6.', '25919334', '10.1055/s-0034-1399234'),
  src('Ainslie PN și colab. Physiological, metabolic, and performance implications of a prolonged hill walk: influence of energy intake. J Appl Physiol (1985). 2003;94(3):1075-83.', '12571136', '10.1152/japplphysiol.00683.2002'),
  src('Ainslie PN și colab. Physiological and metabolic aspects of very prolonged exercise with particular reference to hill walking. Sports Med. 2005;35(7):619-47.', '16026174', '10.2165/00007256-200535070-00006'),
  src('Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'unt-de-arahide-beneficii-sportivi', title: 'Unt de arahide: beneficii, proteine și valori la 100 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-3-6-9-unt-de-arahide-supplements-for-1780040479477.png?v=1792130831', summary: 'Valorile de pe borcan și de ce merită cântărită porția.' },
  { handle: 'baton-proteic-dupa-antrenament', title: 'Baton proteic după antrenament: ce conține și când îl mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-6-9-baton-proteic-caramel-sarat-seasonal-1779953480336.png?v=1795908214', summary: 'Ce are un baton de 55 g și ce verifici pe etichetă.' },
]);

const META = {
  handle: 'via-ferrata-cum-te-pregatesti-ce-iei-cu-tine',
  title: 'Via ferrata: cum te pregătești și ce iei cu tine în rucsac',
  seoTitle: 'Via ferrata: cum te pregătești și ce iei cu tine',
  seoDesc: 'Via ferrata pentru începători: ce este, ce arată datele despre accidente, cum te pregătești fizic, ce mâncare și câtă apă iei în rucsac și când te întorci.',
  summary: 'Via ferrata este un traseu de munte echipat cu cablu de oțel și trepte metalice, pe care urci asigurat cu ham, set special și cască. Te pregătești cu forță și ture lungi cu rucsacul, iei apă, gustări dense și un strat cald, iar echipamentul și ora de întoarcere contează mai mult decât orice produs.',
  keyword: 'via ferrata',
  tags: ['Alimente', 'hub:prime-health', 'intent:ghid:via-ferrata-pregatire'],
  imageAlt: 'Persoană cu cască și ham, asigurată pe cablul de oțel al unui traseu de via ferrata, pe o stâncă de calcar',
  intrebariRadar: ['Ce este via ferrata?', 'Ce iei cu tine pe via ferrata?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cramp', 'febr', 'energie rapid', 'sursă de carbohidr', 'sursă de energ', 'cel mai bun', 'aclimatiz'], ['cramp', 'energie']);
