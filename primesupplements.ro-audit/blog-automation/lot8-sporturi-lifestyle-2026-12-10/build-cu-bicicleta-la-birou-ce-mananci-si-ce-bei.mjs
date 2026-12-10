// Lotul 8 (10.12.2026), nr. 18: „Cu bicicleta la birou: ce mănânci și ce bei”. Căutări Google RO: ciclism urban · bicicleta la serviciu.
// Dublură verificată (Admin API, 10.12): handle-ul nu există. Apropiate, doar legate: suplimente-pentru-ciclism (publicat 10.12; turele lungi, bidonul),
//   gustari-proteice-birou-idei-sub-250-kcal (publicat), proteina-whey-la-plic-pentru-drum (lot 6, programat 14.12). Aici: naveta zilnică de 15–45 de minute,
//   micul dejun, apa, gustarea de la birou, drumul de întoarcere. Fără orașe, piste, mărci de biciclete sau aplicații.
// Fapte de produs (Admin API + /products/<handle>.js, 10.12.2026; ACTIVE, cu stoc):
//   crema-de-orez-caramel-sarat (188): aliment; 45 g = 155,2 kcal, 33,4 g glucide (0,3 g zaharuri), 3,9 g proteine, 1,0 g fibre, 0,5 g grăsimi, 0,4 g sare;
//     150–200 ml apă sau lapte rece, fără fierbere; 22 de porții; poate conține urme de lapte, ou, soia, grâu, pește.
//   prime-whey-go (157): plic de 30 g, 82 g proteine la 100 g (calcul: ≈ 24,6 g la plic), cu apă sau lapte, după antrenament sau ca gustare între mese;
//     la bucată sau cutie cu 15 plicuri; conține lapte; valorile complete pe eticheta fiecărei arome → nicio altă cifră.
// Mențiuni: „Proteinele contribuie la menținerea masei musculare” (Reg. 432/2012, de pe pagina produsului).
// Studii verificate azi (esummary + rezumat citit cu efetch): 28424154 (Celis-Morales 2017: 263.450 de persoane, urmărire mediană 5 ani; naveta cu
//   bicicleta asociată cu risc mai mic de deces din orice cauză, HR 0,59, și de boli cardiovasculare, HR 0,54), 30446905 (Dinu 2019: 23 de studii
//   prospective, 531.333 de participanți, RR 0,92 pentru decesul din orice cauză), 21496106 (Oja 2011: 16 studii; dovezi puternice pentru condiția
//   fizică, neconcludente pentru mortalitate și greutate), 30463581 (Bourne 2018: 17 studii, 300 de participanți, bicicleta electrică = efort cel puțin
//   moderat, mai mic decât la bicicleta clasică, mai mare decât la mers). Din bibliotecă: 17277604 (Sawka 2007).
//   Studiile de cohortă: scris explicit „asociere, nu dovadă de cauză”. Nimic despre cancer sau despre greutate.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const RICE = { handle: 'crema-de-orez-caramel-sarat', title: 'Cremă de orez Prime Creamy Rice – caramel sărat, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/2_eca46c98-8128-47b9-bd0a-569154ae236b.jpg?v=1794828956' };
const GO = { handle: 'prime-whey-go', title: 'Prime Whey Go – proteină din zer, plicuri 30 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH7.png?v=1794828955' };

const SHORT = shortBox([
  'Cu bicicleta la birou, la 15–45 de minute pe drum, nu ai nevoie de băuturi speciale: un mic dejun ușor, apă și o gustare pentru după-amiază.',
  'Micul dejun îl mănânci cu 30–60 de minute înainte sau îl iei cu tine și îl mănânci la birou.',
  'Vara bei înainte de plecare și ai un bidon cu apă; iarna, setea e mai mică, dar tot bei.',
  `Naveta cu bicicleta a fost asociată în studii mari cu un risc mai mic de boli cardiovasculare (${pubmed('28424154', 'Celis-Morales și colab., 2017')}).`,
]);

const BODY = `<p><strong>Cu bicicleta la birou ai nevoie de puțin: un mic dejun ușor înainte sau după drum, apă băută dimineața și un bidon vara, plus o gustare cu proteine pentru după-amiază, ca să ai ce mânca înainte de drumul spre casă. Pentru o navetă de 15–45 de minute, băuturile de efort și suplimentele speciale nu sunt necesare.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sport. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă efortul unei navete cu bicicleta</a></li>
  <li><a href="#mic-dejun">Micul dejun: înainte sau după drum</a></li>
  <li><a href="#apa">Ce bei vara și iarna</a></li>
  <li><a href="#la-birou">Gustarea de la birou și drumul spre casă</a></li>
  <li><a href="#ce-arata-studiile">Ce arată studiile despre naveta cu bicicleta</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă efortul unei navete cu bicicleta</h2>
<p>O navetă cu bicicleta este un efort ușor până la moderat, de obicei 15–45 de minute, de două ori pe zi. Nu seamănă cu o tură de antrenament de două ore, deci și mâncarea rămâne cea obișnuită, doar mutată puțin în timp.</p>
<p>Bicicleta electrică intră și ea aici. O recenzie pe 17 studii, cu 300 de participanți, a găsit că mersul pe bicicleta electrică este un efort cel puțin moderat, mai mic decât pe bicicleta clasică, dar mai mare decât mersul pe jos (${pubmed('30463581', 'Bourne și colab., 2018')}).</p>
${table(['Situație', 'Ce mănânci', 'Ce bei'], [
  ['Drum de 15–30 de minute, dimineața', 'mic dejun obișnuit sau la birou', 'un pahar de apă înainte de plecare'],
  ['Drum de 30–45 de minute, dimineața', 'ceva ușor cu 30–60 de minute înainte', '300–500 ml apă înainte; bidon vara'],
  ['După-amiaza, înainte de întoarcere', 'gustare cu proteine și carbohidrați la 16–17', 'apă la birou, pe parcursul zilei'],
  ['Drum lung sau ocolit, peste o oră', 'gustare în buzunar', 'bidon de 500–750 ml; vezi ghidul de ciclism'],
])}

<h2 id="mic-dejun">Micul dejun: înainte sau după drum</h2>
<p>Micul dejun îl poți mânca înainte de drum, dacă ai 30–60 de minute, sau îl poți lua la pachet și îl mănânci la birou. Pe un drum scurt, ritmul ușor nu cere mâncare înainte; dacă ai amețeli sau te simți fără vlagă pe bicicletă, mănâncă ceva mic înainte.</p>
<ul>
  <li><strong>Acasă, rapid:</strong> o porție de <a href="/products/crema-de-orez-caramel-sarat">cremă de orez</a> de 45 g are 155,2 kcal, 33,4 g de glucide și 3,9 g de proteine și se face fără fierbere, cu 150–200 ml de apă sau lapte rece. Cu lapte și un fruct, e o masă ușoară înainte de drum.</li>
  <li><strong>La birou:</strong> iaurt cu fructe, sandviș cu ou sau brânză, ovăz preparat de seara.</li>
  <li><strong>Proteinele:</strong> dacă micul dejun e sărac în proteine, adaugi lapte, iaurt sau un ou. Detalii despre ce este crema de orez în <a href="/blogs/news/crema-de-orez-ce-este-la-ce-foloseste">ce este crema de orez și la ce folosește</a>.</li>
</ul>
<p>Crema de orez este aliment, nu supliment, și poate conține urme de lapte, ou, soia, grâu și pește. Toate aromele sunt în colecția <a href="/collections/crema-de-orez">Cremă de orez</a>.</p>

${productBox(RICE, 'Aliment: 45 g au 155,2 kcal, 33,4 g de glucide (0,3 g zaharuri) și 3,9 g de proteine. Se prepară fără fierbere, cu 150–200 ml de apă sau lapte rece. Tub de 1 kg cu 22 de porții.', 'Vezi crema de orez')}

<h2 id="apa">Ce bei vara și iarna</h2>
<p>Pe naveta cu bicicleta, apa simplă ajunge aproape mereu; contează să pleci hidratat și să bei peste zi. Reperul general pentru efort este să eviți pierderi de peste 2% din greutatea corporală (${pubmed('17277604', 'Sawka și colab., 2007')}), dar pe un drum de 30 de minute ajungi rar acolo.</p>
<ul>
  <li><strong>Vara:</strong> un pahar sau două de apă înainte de plecare, un bidon de 500 ml pe bicicletă, încă o sticlă la birou. După un drum transpirat, bei la birou până nu-ți mai e sete.</li>
  <li><strong>Iarna:</strong> setea e mai mică, dar transpiri sub geacă. Bei la birou un ceai cald sau apă, nu aștepți prânzul.</li>
  <li><strong>Băuturile cu carbohidrați și săruri</strong> au rost la turele lungi, de peste o oră, nu la navetă. Le găsești explicate în <a href="/blogs/news/suplimente-pentru-ciclism">suplimente pentru ciclism</a>.</li>
</ul>

<h2 id="la-birou">Gustarea de la birou și drumul spre casă</h2>
<p>Gustarea de după-amiază, pe la 16–17, te ajută să nu pleci acasă pe bicicletă flămând, cu 5–6 ore după prânz. O gustare cu proteine și ceva carbohidrați e de ajuns: un iaurt cu fructe, un sandviș sau un shake.</p>
<p>Un plic de <a href="/products/prime-whey-go">Prime Whey Go</a> are 30 g de pudră, cu 82 g de proteine la 100 g, adică aproximativ 24,6 g de proteine la plic (calcul din valoarea la 100 g). Îl ții în sertar și îl amesteci cu apă sau lapte într-un shaker; cu o banană, ai o gustare completă. Proteinele contribuie la menținerea masei musculare (${REG}).</p>
<p>Alte idei de gustări pentru birou, cu calorii cunoscute, în <a href="/blogs/news/gustari-proteice-birou-idei-sub-250-kcal">gustări proteice pentru birou sub 250 de kcal</a>, iar despre plicuri, în <a href="/blogs/news/proteina-whey-la-plic-pentru-drum">proteina whey la plic pentru drum</a>.</p>

<h2 id="ce-arata-studiile">Ce arată studiile despre naveta cu bicicleta</h2>
<p>Studiile mari găsesc că oamenii care merg cu bicicleta la serviciu au un risc mai mic de boli cardiovasculare și de deces, dar sunt studii de observație: arată o asociere, nu o dovadă de cauză (${pubmed('30446905', 'Dinu și colab., 2019')}).</p>
<ul>
  <li>Pe 263.450 de adulți urmăriți în medie 5 ani, naveta cu bicicleta a fost asociată cu un risc de deces din orice cauză mai mic cu aproximativ 41% și cu un risc de boli cardiovasculare mai mic cu 46%, după ajustarea pentru alți factori (${pubmed('28424154', 'Celis-Morales și colab., 2017')}).</li>
  <li>O meta-analiză pe 23 de studii, cu 531.333 de participanți, a găsit un risc de deces din orice cauză mai mic cu 8% la cei care fac naveta activ, pe jos sau cu bicicleta (${pubmed('30446905', 'Dinu și colab., 2019')}).</li>
  <li>O recenzie pe 16 studii a găsit dovezi puternice că bicicleta îmbunătățește condiția fizică, dar neconcludente pentru greutate și mortalitate (${pubmed('21496106', 'Oja și colab., 2011')}).</li>
</ul>
<p>Cifrele nu se aplică unui om anume și nu promit un rezultat. Ce rămâne: mișcarea zilnică făcută constant contează, iar mâncarea de mai sus doar o face mai ușor de dus.</p>

${productBox(GO, 'Proteină din zer în plic de 30 g, cu 82 g de proteine la 100 g de pudră. Se amestecă cu apă sau lapte, ca gustare între mese. Conține lapte.', 'Vezi plicurile Prime Whey Go')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce mănânci dimineața înainte să mergi cu bicicleta la birou?</h3>
<p>Ceva ușor, cu 30–60 de minute înainte: cremă de orez sau ovăz cu lapte, pâine cu ou, un fruct. Dacă drumul e sub 30 de minute, poți mânca și la birou.</p>
<h3>Ce bei pe bicicletă când mergi la serviciu?</h3>
<p>Apă. Vara pleci hidratat și ai un bidon de 500 ml; iarna bei la birou, chiar dacă nu ți-e sete. Băuturile de efort au rost la turele de peste o oră.</p>
<h3>Ce gustare iei la birou pentru drumul spre casă?</h3>
<p>O gustare cu proteine și carbohidrați pe la 16–17: iaurt cu fructe, un sandviș sau un shake proteic cu o banană. Așa nu pleci flămând la drum.</p>
<h3>Ai nevoie de suplimente dacă mergi zilnic cu bicicleta la birou?</h3>
<p>De obicei nu. Mâncarea și apa acoperă naveta; un plic de proteină este doar o variantă practică de gustare când nu ai alta.</p>
<h3>Cu bicicleta la serviciu: e sănătos?</h3>
<p>Studiile mari au asociat naveta cu bicicleta cu un risc mai mic de boli cardiovasculare (${pubmed('28424154', 'Celis-Morales și colab., 2017')}), dar sunt studii de observație. Ai grijă la siguranța în trafic: cască, lumini, haine vizibile.</p>`;

const SOURCES = sources([
  src('Celis-Morales CA și colab. Association between active commuting and incident cardiovascular disease, cancer, and mortality: prospective cohort study. BMJ. 2017;357:j1456.', '28424154', '10.1136/bmj.j1456'),
  src('Dinu M și colab. Active Commuting and Multiple Health Outcomes: A Systematic Review and Meta-Analysis. Sports Med. 2019;49(3):437-452.', '30446905', '10.1007/s40279-018-1023-0'),
  src('Oja P și colab. Health benefits of cycling: a systematic review. Scand J Med Sci Sports. 2011;21(4):496-509.', '21496106', '10.1111/j.1600-0838.2011.01299.x'),
  src('Bourne JE și colab. Health benefits of electrically-assisted cycling: a systematic review. Int J Behav Nutr Phys Act. 2018;15(1):116.', '30463581', '10.1186/s12966-018-0751-8'),
  src('Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'suplimente-pentru-ciclism', title: 'Suplimente pentru ciclism: ce bei și ce mănânci pe bicicletă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-lot7-suplimente-pentru-ciclism.jpg?v=1796918678', summary: 'Ce pui în bidon la ture lungi și câți carbohidrați pe oră.' },
  { handle: 'gustari-proteice-birou-idei-sub-250-kcal', title: 'Gustări proteice pentru birou: idei sub 250 de kcal', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-gustari-proteice-birou-idei-sub-250-kcal.jpg?v=1792210038', summary: 'Gustări ușor de dus la tine, cu calorii cunoscute.' },
]);

const META = {
  handle: 'cu-bicicleta-la-birou-ce-mananci-si-ce-bei',
  title: 'Cu bicicleta la birou: ce mănânci și ce bei pe drum',
  seoTitle: 'Cu bicicleta la birou: ce mănânci și ce bei',
  seoDesc: 'Cu bicicleta la birou: ce mănânci înainte de drum, câtă apă bei vara și iarna, ce gustare ții la birou pentru întoarcere și ce arată studiile despre ea.',
  summary: 'Pentru o navetă cu bicicleta de 15–45 de minute ai nevoie de puțin: un mic dejun ușor înainte sau după drum, apă băută dimineața și un bidon vara, plus o gustare cu proteine pe la 16–17, înainte de întoarcere. Băuturile de efort au rost doar la turele de peste o oră.',
  keyword: 'cu bicicleta la birou',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:bicicleta-la-birou'],
  imageAlt: 'Mâinile unei sportive țin un plic de Prime Whey de 30 g, pregătit pentru o gustare între mese',
  intrebariRadar: ['ciclism urban', 'bicicleta la serviciu', 'Ce mănânci înainte să mergi cu bicicleta la birou?', 'Ce bei pe bicicletă când mergi la serviciu?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'energie rapid', 'sursă de', ' lei', 'arde', 'previn'], ['slăb', 'arde', 'energie']);
