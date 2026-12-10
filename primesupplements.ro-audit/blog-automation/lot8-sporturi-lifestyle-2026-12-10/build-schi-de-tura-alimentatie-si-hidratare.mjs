// Lotul 8 (10.12.2026), nr. 17: „Schi de tură: alimentație și hidratare”. Căutări Google RO: schi de tură · schi de tură echipament.
// Dublură verificată (Admin API, 10.12): handle-ul nu există; niciun articol cu „tură” în titlu. Articolul mare suplimente-pentru-schi-si-snowboard
//   (lot 7) tratează pârtia (coborâri scurte, instalație, vitamina D); aici: urcarea lungă pe schiuri, mâncarea și apa la frig, siguranța. Doar legat.
// Echipamentul: doar generic (piei, clăpari, rucsac), fără mărci. Avalanșe: doar „informează-te, Salvamont 0SALVAMONT / 112”. Fără locuri, curse cu nume
//   sau organizatori (studiile Praz se descriu fără numele cursei).
// Fapte de produs (Admin API + pagini publice, 10.12.2026; ACTIVE, cu stoc):
//   baton-proteic-cocos-si-caramel (24): 55 g, 20 g proteine, 258 kcal, 27,40 g carbohidrați; baton-proteic-caramel-sarat (29): 55 g, 20 g proteine, 209 kcal;
//     polioli → „consumul excesiv poate cauza efecte laxative”; păstrare la maximum 25 °C, ferit de lumina directă a soarelui și de îngheț;
//     alergeni lapte, soia, grâu, orz.
//   cluster-bomb-1000g (145): 30 g în 300–400 ml apă, 19,9 g carbohidrați, 91,5 kcal, sodiu 366 mg, potasiu 369 mg, 2400 mg creatină; fără cafeină; adulți.
//     Eticheta nu spune nimic despre apă caldă → articolul spune explicit că nu știm și recomandă recipient izolat, nu apă fierbinte.
// Mențiuni: „Proteinele contribuie la menținerea masei musculare” (Reg. 432/2012). Mențiunea soluțiilor carbohidrați-electroliți NU se folosește.
// Studii verificate azi (esummary + rezumat citit cu efetch): 24996806 (Praz 2014: cursă de ski-alpinism de 26–27 km, 5–6 ore, 19,2 și 22,6 MJ,
//   deficit 15,5 MJ, aportul a acoperit 20%), 26664337 (Praz 2015: 40 de amatori, 4 zile înainte de cursă, 2.416 kcal/zi = 83% din recomandat,
//   carbohidrați 46% din minimul de 10 g/kg, 2,7 l lichide/zi), 31548973 (Mueller 2019: 191 de persoane, 3.900 de ture, 2,5 accidentări la 1.000 de ore,
//   63% la coborâre; vreme rea, gheață, neatenție), 24762424 (Mears 2014: 10 bărbați, 0 °C vs 25 °C), 22150424 (Meyer 2011, nutriția în sporturile de iarnă).
//   Conversii proprii: 22,6 MJ ≈ 5.400 kcal; 19,2 MJ ≈ 4.590 kcal; 15,5 MJ ≈ 3.700 kcal.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const BAR = { handle: 'baton-proteic-cocos-si-caramel', title: 'Baton proteic cocos și caramel, 55 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_BATONPROTEIC_coconut_front.jpg?v=1794828862' };
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };

const SHORT = shortBox([
  'Schiul de tură este urcare pe schiuri, cu piei sub talpă, urmată de coborâre în afara pârtiei: ore lungi de efort, în frig.',
  `Se mănâncă de obicei mult prea puțin: într-o cursă lungă, mâncarea de pe traseu a acoperit doar 20% din ce s-a consumat (${pubmed('24996806', 'Praz și colab., 2014')}).`,
  'Bei după ceas, nu după sete: la frig, setea scade. Ceaiul cald din termos ajută să bei mai mult.',
  'Siguranța vine înaintea mâncării: buletinul de avalanșă, vremea, echipamentul și Salvamont (0SALVAMONT sau 112).',
]);

const BODY = `<p><strong>Schi de tură înseamnă ore de urcare pe schiuri, în frig, deci ai nevoie de mâncare densă la fiecare oră, de lichide băute după ceas și de un mic dejun consistent. Măsurătorile pe schiorii de tură arată că se mănâncă mult sub ce se consumă. Suplimentele au un rol mic; pe primul loc sunt mâncarea, apa caldă și siguranța.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sport. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; nu vindem echipament de schi.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este schiul de tură și ce cere</a></li>
  <li><a href="#cat-consumi">Cât consumi și cât mănânci de fapt</a></li>
  <li><a href="#ce-mananci">Ce mănânci înainte, pe traseu și după</a></li>
  <li><a href="#hidratare">Hidratarea la frig</a></li>
  <li><a href="#siguranta">Siguranța înainte de toate</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este schiul de tură și ce cere</h2>
<p>Schiul de tură este un sport de iarnă în care urci pe schiuri, cu piei lipite sub talpă și clăpari cu mod de mers, apoi scoți pieile și cobori. Efortul seamănă mai mult cu o drumeție lungă la deal decât cu o zi pe pârtie: urcarea durează ore, iar coborârea cere forță și atenție.</p>
<p>Echipamentul de bază: schiuri cu legături de tură, piei, clăpari de tură, bețe, rucsac și, în afara pârtiilor amenajate, echipamentul de avalanșă (detector, lopată, sondă), pe care știi să-l folosești. O recenzie despre nutriția în sporturile de iarnă notează consumul mare de energie, folosirea accelerată a glicogenului și pierderile mai mari de lichide la frig (${pubmed('22150424', 'Meyer și colab., 2011')}).</p>

<h2 id="cat-consumi">Cât consumi și cât mănânci de fapt</h2>
<p>Pe o tură lungă consumi mult mai mult decât reușești să mănânci. Într-un studiu pe o cursă de ski-alpinism de 26–27 km, cu peste 1.800 m diferență de nivel, sportivii au consumat 19,2–22,6 MJ, adică aproximativ 4.590–5.400 kcal, în 5–6 ore; mâncarea și băutura de pe traseu au acoperit doar 20% (${pubmed('24996806', 'Praz și colab., 2014')}).</p>
<p>Nici înainte nu stăteau mai bine. La 40 de schiori amatori urmăriți 4 zile înaintea unei curse lungi, aportul a fost de 2.416 kcal pe zi, adică 83% din recomandare, carbohidrații doar 46% din minimul recomandat de 10 g/kg, iar lichidele 2,7 litri pe zi, deși toți credeau că mănâncă suficient (${pubmed('26664337', 'Praz și colab., 2015')}).</p>
<p>Acestea sunt curse, nu ture de weekend; o tură obișnuită este mai scurtă și mai lentă. Concluzia practică rămâne aceeași: planifici mâncarea dinainte, pe ore, nu „mănânci când ți-e foame”.</p>

${productBox(BAR, 'Baton de 55 g cu 20 g de proteine, 258 kcal și 27,40 g de carbohidrați. Se păstrează la maximum 25 °C, ferit de îngheț. Conține polioli: consumul excesiv poate cauza efecte laxative.', 'Vezi batonul')}

<h2 id="ce-mananci">Ce mănânci înainte, pe traseu și după</h2>
<p>Ce mănânci la schi de tură se împarte în trei momente: un mic dejun bogat în carbohidrați, câte o gustare la fiecare oră de urcare și o masă completă după.</p>
${table(['Moment', 'Ce mănânci', 'Exemple'], [
  ['Cu 2–3 ore înainte', 'mic dejun cu carbohidrați și ceva proteine', 'terci de ovăz sau cremă de orez, pâine cu ou, fructe'],
  ['La fiecare 45–60 de minute de urcare', 'o gustare mică, ușor de mestecat la frig', 'un baton, fructe uscate, pâine cu unt de arahide, nuci'],
  ['La vârf, înainte de coborâre', 'ceva dulce și o băutură caldă', 'ceai cu zahăr din termos, un baton'],
  ['În primele ore după', 'o masă cu carbohidrați și 20–40 g de proteine', 'paste cu carne, orez cu pește, supă și pâine'],
])}
<ul>
  <li><strong>Batoanele la frig.</strong> Un <a href="/products/baton-proteic-cocos-si-caramel">baton cocos și caramel</a> are 258 kcal la 55 g, iar unul <a href="/products/baton-proteic-caramel-sarat">caramel sărat</a> are 209 kcal. Eticheta spune să-l ferești de îngheț: ține-l în buzunarul interior al gecii, unde se și înmoaie. Nu mânca trei la rând, din cauza poliolilor.</li>
  <li><strong>Băutura cu carbohidrați.</strong> La turele de peste 2–3 ore, o porție de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> aduce 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu în 300–400 ml de apă. Conține 2400 mg de creatină și este pentru adulți.</li>
  <li><strong>Proteinele.</strong> Contribuie la menținerea masei musculare (${REG}), dar pe traseu contează mai mult caloriile. Proteinele le pui în masa de seară.</li>
</ul>
<p>Toate aromele de batoane sunt în colecția <a href="/collections/batoane-proteice">Batoane proteice</a>. Lista completă pentru zilele pe pârtie este în <a href="/blogs/news/suplimente-pentru-schi-si-snowboard">suplimente pentru schi și snowboard</a>.</p>

<h2 id="hidratare">Hidratarea la frig</h2>
<p>La frig pierzi apă prin respirație și transpirație, dar ți-e mai puțin sete, așa că bei după un program, nu după senzație. Într-un studiu pe 10 bărbați care au pedalat o oră la 0 °C și la 25 °C, la frig au băut în medie 0,5 litri față de 0,8 litri, au eliminat mai multă urină și au ajuns la o pierdere de greutate asemănătoare (${pubmed('24762424', 'Mears și Shirreffs, 2014')}).</p>
<ul>
  <li>Un termos de 0,75–1 litru cu ceai cald pentru o tură de o zi, plus apă; bei câteva guri la fiecare oprire.</li>
  <li>Băutura cu carbohidrați o ții într-un recipient izolat. Eticheta Cluster Bomb spune doar apă, fără o temperatură; nu am testat-o cu apă fierbinte, deci o prepari cu apă la temperatura camerei.</li>
  <li>Furtunul unui sistem de hidratare îngheață ușor: suflă apa înapoi în rezervor după fiecare înghițitură sau folosește un termos.</li>
  <li>Urina închisă la culoare seara înseamnă că ai băut prea puțin.</li>
</ul>

${productBox(CB, 'Pudră pentru băutură: 30 g în 300–400 ml de apă, cu 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu; conține 2400 mg de creatină, fără cafeină. Pentru adulți.', 'Vezi Cluster Bomb')}

<h2 id="siguranta">Siguranța înainte de toate</h2>
<p>La schiul de tură, siguranța contează mai mult decât orice gustare sau supliment. Într-un studiu care a urmărit 191 de schiori de tură pe parcursul unui sezon, cu 3.900 de ture, au fost 2,5 accidentări la 1.000 de ore; 63% s-au petrecut la coborâre, iar cauzele cele mai des pomenite au fost vremea rea, gheața și neatenția (${pubmed('31548973', 'Mueller și colab., 2019')}).</p>
<ul>
  <li><strong>Avalanșele.</strong> Informează-te înainte de fiecare tură: buletinul nivometeorologic, vremea, traseul. Dacă nu ai pregătire pentru teren de avalanșă, mergi cu un ghid sau cu oameni care au, ori rămâi pe trasee sigure. Pentru informații și urgențe: Salvamont, 0SALVAMONT, sau 112.</li>
  <li><strong>Frigul.</strong> Un strat în plus îl pui înainte de oprire, nu după ce ai înghețat. Frisoanele, confuzia sau stângăcia sunt semne să cobori și să ceri ajutor.</li>
  <li><strong>Oboseala.</strong> Coborârea vine după ore de urcare. Planifică tura ca să-ți rămână forță pentru ea și întoarce-te la timp.</li>
</ul>
<p>Nicio gustare nu înlocuiește aceste reguli. Mai multe despre mâncarea de rucsac în <a href="/blogs/news/suplimente-pentru-drumetii-si-munte">suplimente pentru drumeții și munte</a>.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce mănânci la schi de tură?</h3>
<p>Un mic dejun cu carbohidrați cu 2–3 ore înainte, apoi câte o gustare la fiecare 45–60 de minute de urcare: batoane, fructe uscate, pâine cu unt de arahide. După tură, o masă cu carbohidrați și 20–40 g de proteine.</p>
<h3>Câtă apă iei la o tură de schi de o zi?</h3>
<p>De obicei 1–1,5 litri, din care o parte ceai cald în termos; la ture lungi sau dacă transpiri mult, mai mult. La frig bei după program, pentru că setea scade (${pubmed('24762424', 'Mears și Shirreffs, 2014')}).</p>
<h3>Ce echipament îți trebuie pentru schi de tură?</h3>
<p>Schiuri cu legături de tură, piei, clăpari de tură, bețe, rucsac și haine în straturi. În afara pârtiilor amenajate, și echipament de avalanșă, plus pregătirea de a-l folosi.</p>
<h3>Ai nevoie de suplimente pentru schi de tură?</h3>
<p>Nu neapărat. Mâncarea și lichidele acoperă aproape tot; o băutură cu carbohidrați are sens la ture lungi, iar un baton e practic în buzunar.</p>
<h3>Cât de periculos este schiul de tură?</h3>
<p>Majoritatea accidentărilor sunt ușoare și se petrec la coborâre (${pubmed('31548973', 'Mueller și colab., 2019')}), dar riscul de avalanșă în afara pârtiilor este serios. Informează-te înainte și cere ajutor la Salvamont (0SALVAMONT) sau la 112.</p>`;

const SOURCES = sources([
  src('Praz C, Léger B, Kayser B. Energy expenditure of extreme competitive mountaineering skiing. Eur J Appl Physiol. 2014;114(10):2201-11.', '24996806', '10.1007/s00421-014-2939-1'),
  src('Praz C și colab. Nutritional behaviour and beliefs of ski-mountaineers: a semi-quantitative and qualitative study. J Int Soc Sports Nutr. 2015;12:46.', '26664337', '10.1186/s12970-015-0108-5'),
  src('Mueller T și colab. A Prospective Injury Surveillance Study on Ski Touring. Orthop J Sports Med. 2019;7(9):2325967119867676.', '31548973', '10.1177/2325967119867676'),
  src('Mears SA, Shirreffs SM. Voluntary water intake during and following moderate exercise in the cold. Int J Sport Nutr Exerc Metab. 2014;24(1):47-58.', '24762424', '10.1123/ijsnem.2013-0034'),
  src('Meyer NL, Manore MM, Helle C. Nutrition for winter sports. J Sports Sci. 2011;29 Suppl 1:S127-36.', '22150424', '10.1080/02640414.2011.574721'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Câți carbohidrați pe oră și cât bei când efortul trece de o oră și jumătate.' },
  { handle: 'baton-proteic-dupa-antrenament', title: 'Baton proteic după antrenament: ce conține și când îl mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-omega-3-6-9-baton-proteic-caramel-sarat-seasonal-1779953480336.png?v=1795908214', summary: 'Ce are un baton de 55 g și ce verifici pe etichetă: zaharuri, polioli, alergeni.' },
]);

const META = {
  handle: 'schi-de-tura-alimentatie-si-hidratare',
  title: 'Schi de tură: ce mănânci și ce bei la urcare, în frig',
  seoTitle: 'Schi de tură: alimentație, hidratare și siguranță',
  seoDesc: 'Schi de tură: ce este, ce mănânci înainte, pe traseu și după, câtă apă iei la frig, de ce scade setea și ce reguli de siguranță contează mai mult.',
  summary: 'Schiul de tură înseamnă ore de urcare pe schiuri, în frig: ai nevoie de un mic dejun consistent, de o gustare la fiecare oră de urcare și de lichide băute după ceas, pentru că la frig setea scade. Studiile pe schiorii de tură arată că se mănâncă mult sub ce se consumă; siguranța vine înaintea oricărui supliment.',
  keyword: 'schi de tură',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:schi-de-tura'],
  imageAlt: 'Schior de tură urcând pe schiuri cu piei, cu rucsac în spate, pe o pantă înzăpezită, într-o dimineață senină de iarnă',
  intrebariRadar: ['schi de tură', 'schi de tură echipament', 'Ce mănânci la schi de tură?', 'Câtă apă iei la o tură de schi?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', 'energie rapid', 'sursă de', ' lei', 'arde', 'altitudin', 'aclimatiz', 'soluțiile carbohidra', 'imunit'], ['slăb', 'arde', 'energie']);
