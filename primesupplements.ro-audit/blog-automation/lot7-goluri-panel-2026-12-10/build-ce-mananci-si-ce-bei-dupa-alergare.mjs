// Lotul 7 (10.12.2026), extindere, nr. 39: articol NOU „Ce mănânci și ce bei după alergare” (BRIEF.md, tabelul extinderii).
// Căutări (Google România): „suplimente după alergare”, „electroliți după alergare” – puse ca întrebări <h3> în FAQ.
// Dubluri verificate (Admin API + live, 10.12.2026): handle-ul nu există. Articole apropiate, doar legate, nu repetate:
//   carbohidrati-dupa-antrenament-refacerea-glicogenului (1,2 g/kg/oră, două sesiuni la sub 4 ore, exemple pe greutate),
//   suplimente-recuperare-dupa-antrenament (lot 6: proteină, creatină, glutamină, magneziu la sală),
//   glutamina-alergare-sporturi-anduranta, suplimente-pentru-alergatori-maraton (nr. 5 din lot, articolul mare; 404 până la publicare).
//   Unghiul de aici, nefolosit în altă parte: rehidratarea de după (cât bei, sodiul, lapte vs. apă) și masa de după, pe tipuri de alergare.
//   Nu se leagă ce-mananci-inainte-si-dupa-antrenament (lot 5, programat 11.12, încă 404) și niciun alt articol nepublicat din lotul 7.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   prime-whey-2000g (624): 30 g cu 150–200 ml apă sau lapte; 24,4 g proteine / 30 g la Bourbon Vanilla; 1–4 porții pe zi; alergen lapte.
//   potassium-complex-80-caps (109): 3 capsule/zi, de preferat la masă = 324 mg potasiu (16,2% VNR) + 240 mg magneziu (63,9% VNR), din citrați;
//     nu conține sodiu; „nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare”.
//   crema-de-orez-tort-de-ciocolata (139): aliment; 45 g cu 150–200 ml apă sau lapte rece; 32,6 g glucide, 4,2 g proteine, 0,15 g sare / 45 g.
// Mențiuni (text oficial RO, Reg. 432/2012 consolidat 17.05.2021, citit azi pe EUR-Lex în browser):
//   „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată,
//     care conduce la oboseală musculară și la epuizarea depozitelor de glicogen din mușchiul scheletic” – 4 g/kg, în primele 4 ore, cel târziu 6 ore;
//     prezentată doar ca informație generală, nu legată de un produs. „Proteinele contribuie la menținerea masei musculare”.
//   „Potasiul contribuie la funcționarea normală a sistemului muscular” (16,2% VNR, peste 15%). „Magneziul contribuie la echilibrul electrolitic”.
// Studii verificate azi cu esummary + efetch (rezumat citit): 8897383 (Shirreffs 1996), 22150427 (Shirreffs și Sawka 2011), 26702122 (Maughan 2016),
//   27789774 (Burke 2017), 17277604 (Sawka 2007), 28919842 (Kerksick 2017).
// Calcul propriu, marcat în text: 4 g/kg la 70 kg = 280 g.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const PC = { handle: 'potassium-complex-80-caps', title: 'Potassium Complex – potasiu și magneziu, 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH3.png?v=1794828955' };

const SHORT = shortBox([
  'După o alergare ușoară, sub o oră, apa și masa obișnuită sunt suficiente.',
  'După alergări lungi sau pe căldură bei treptat ceva mai mult decât ai pierdut pe cântar, iar sodiul vine din sarea din mâncare.',
  'Masa de după: carbohidrați și 20–40 g de proteine, în următoarele ore.',
  'Suplimentele de după alergare sunt opționale: proteină dacă mesele sunt sărace, potasiu și magneziu dacă aportul e mic.',
]);

const BODY = `<p><strong>După alergare bei apă treptat, ceva mai mult decât ai pierdut prin transpirație, și mănânci în următoarele ore o masă cu sare, carbohidrați și 20–40 g de proteine. După o alergare ușoară, sub o oră, apa și masa obișnuită ajung. Electroliții și suplimentele contează abia după alergări lungi, pe căldură sau când alergi din nou în aceeași zi.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente și alimente pentru sportivi. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceeași masă o faci din mâncare obișnuită.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce mănânci și ce bei după alergare, pe tipuri de alergare</a></li>
  <li><a href="#lichide">Cât bei după alergare</a></li>
  <li><a href="#electroliti">Electroliții: sodiul întâi, apoi potasiul și magneziul</a></li>
  <li><a href="#lapte">Apă, lapte sau băutură pentru sportivi</a></li>
  <li><a href="#carbohidrati">Carbohidrații: când contează cu adevărat</a></li>
  <li><a href="#proteine">Proteinele la masa de după</a></li>
  <li><a href="#suplimente">Ce suplimente au rost după alergare</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce mănânci și ce bei după alergare, pe tipuri de alergare</h2>
<p>Ce mănânci și ce bei după alergare depinde de cât a durat, de cât ai transpirat și de cât timp ai până la următorul antrenament.</p>
${table(['Tipul alergării', 'Ce bei', 'Ce mănânci'], [
  ['Ușoară, sub o oră', 'apă, după sete', 'masa obișnuită, la ora ei'],
  ['60–90 de minute sau ritm susținut', 'apă, treptat, în următoarele ore', 'masă cu carbohidrați, proteine și sare, în 1–2 ore'],
  ['Lungă, peste 90 de minute, sau pe căldură', 'ceva mai mult decât ai pierdut pe cântar, împărțit pe câteva ore', 'masă completă, cu mâncare sărată și 20–40 g de proteine'],
  ['Două antrenamente în aceeași zi', 'începi imediat, cu apă și ceva sărat', 'carbohidrați și proteine cât mai curând, apoi o masă'],
])}

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), conform etichetei. Se amestecă în 150–200 ml de apă sau lapte.', 'Vezi Prime Whey')}

<h2 id="lichide">Cât bei după alergare</h2>
<p>După alergare bei cât să pui la loc ce ai pierdut prin transpirație și puțin peste, pentru că o parte din lichid se elimină oricum prin urină. Colegiul American de Medicină Sportivă spune că scopul de după efort este înlocuirea deficitului de lichide și electroliți, iar transpirația se măsoară cântărindu-te înainte și după (${pubmed('17277604', 'Sawka și colab., 2007')}).</p>
<p>Un studiu pe 12 bărbați, deshidratați prin efort cu aproximativ 2% din greutate, a comparat patru volume: 50%, 100%, 150% și 200% din cât pierduseră. Jumătate au primit o băutură cu puțin sodiu, jumătate una cu mai mult (23, respectiv 61 mmol pe litru). Concluzia autorilor: trebuie băut mai mult decât s-a pierdut, iar fără destul sodiu surplusul ajunge în urină (${pubmed('8897383', 'Shirreffs și colab., 1996')}). Limita: un grup mic, pe bicicletă.</p>
<p>O recenzie notează că, fără urgență, lichidele și sodiul se pun la loc prin mâncat și băut obișnuit; un plan mai insistent are rost doar când alergi din nou în mai puțin de 24 de ore sau când deficitul trece de 5% din greutate (${pubmed('22150427', 'Shirreffs și Sawka, 2011')}).</p>
<p>Practic: un kilogram lipsă pe cântar înseamnă aproximativ un litru de lichid. Bei treptat, nu tot odată.</p>

<h2 id="electroliti">Electroliții: sodiul întâi, apoi potasiul și magneziul</h2>
<p>Electrolitul pe care îl pierzi cel mai mult prin transpirație este sodiul, iar el se pune la loc din sarea din mâncare. Sportivii activi, pe vreme caldă, pot pierde într-o zi 4–10 litri de apă și 3500–7000 mg de sodiu (${pubmed('22150427', 'Shirreffs și Sawka, 2011')}); sunt cifre pentru volum mare și căldură. După o alergare lungă, o masă sărată normal (supă, brânză, pâine) face mai mult decât apa simplă. Capsulele cu minerale nu aduc sodiu.</p>
<p>Potasiul și magneziul vin în primul rând din legume, fructe, leguminoase și nuci. Dacă mănânci puțin din ele, le poți lua separat, la masă. <a href="/products/potassium-complex-80-caps">Potassium Complex</a> are, la doza zilnică de 3 capsule, 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR), din citrați. Potasiul contribuie la funcționarea normală a sistemului muscular, iar magneziul contribuie la echilibrul electrolitic (${REG}).</p>
<p>Eticheta nu îl recomandă sub 18 ani, în sarcină și în perioada de alăptare. Cu o afecțiune a rinichilor sau a inimii ori cu tratament pentru tensiune, întrebi medicul înainte de orice supliment cu potasiu.</p>

<h2 id="lapte">Apă, lapte sau băutură pentru sportivi</h2>
<p>Apa este alegerea de bază după alergare, iar băuturile care conțin și sodiu, proteine sau carbohidrați rămân ceva mai mult în corp. Într-un studiu randomizat, 72 de bărbați hidratați au băut câte un litru din 13 băuturi obișnuite; după patru ore, cantitatea de urină a fost mai mică decât la apa plată doar după soluția de rehidratare orală, laptele integral și laptele degresat. Băutura pentru sportivi nu s-a deosebit de apă (${pubmed('26702122', 'Maughan și colab., 2016')}).</p>
<p>Limita: participanții erau în repaus, nu după efort. Practic, un pahar de lapte lângă masă este o variantă la îndemână, dacă îl tolerezi.</p>

<h2 id="carbohidrati">Carbohidrații: când contează cu adevărat</h2>
<p>Carbohidrații de după alergare contează mai ales după eforturile lungi sau foarte intense și atunci când alergi din nou curând. O recenzie arată că, în primele patru ore, mușchiul golit de glicogen îl reface cel mai repede dacă primește carbohidrați; în intervalul 4–24 de ore contează totalul mâncat, nu tipul, forma sau ritmul meselor (${pubmed('27789774', 'Burke și colab., 2017')}).</p>
<p>Există și o mențiune autorizată în UE: „Glucidele contribuie la recuperarea funcționării normale a mușchilor (contracție) după un exercițiu fizic foarte intens și/sau de lungă durată, care conduce la oboseală musculară și la epuizarea depozitelor de glicogen din mușchiul scheletic” (${REG}). Condiția este strictă: 4 g de glucide pe kilogram de greutate corporală, din toate sursele, începute în primele patru ore și încheiate în cel mult șase ore. La 70 kg înseamnă 280 g (calcul aproximativ): mese întregi, nu o gustare.</p>
<p>Pentru comparație, o porție de 45 g de <a href="/products/crema-de-orez-tort-de-ciocolata">cremă de orez Prime Creamy Rice</a> are 32,6 g de glucide, conform etichetei. Cazul cu două antrenamente apropiate este în <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament: cât și când mănânci</a>.</p>

<h2 id="proteine">Proteinele la masa de după</h2>
<p>La masa de după alergare pui 20–40 g de proteine, ca la orice masă a zilei. Societatea Internațională de Nutriție Sportivă pune pe primul loc totalul zilnic de proteine, în mese la aproximativ trei ore (${pubmed('28919842', 'Kerksick și colab., 2017')}).</p>
<p>Din mâncare: ouă, pește, carne, brânză de vaci sau iaurt. Când nu ai timp, o porție de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine (Bourbon Vanilla). Proteinele contribuie la menținerea masei musculare (${REG}). Calculul pe zi este în <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.</p>

<h2 id="suplimente">Ce suplimente au rost după alergare</h2>
<p>După alergare, niciun supliment nu este obligatoriu; au rost doar cele care completează mesele.</p>
<ul>
  <li><strong>Proteină din zer:</strong> când masa de după întârzie sau e săracă în proteine.</li>
  <li><strong>Potasiu și magneziu:</strong> când mănânci puține legume, fructe și nuci.</li>
  <li><strong>Creatină:</strong> se ia zilnic și are rost dacă faci și sprinturi sau sală.</li>
  <li><strong>Glutamină:</strong> nu are mențiuni de sănătate autorizate în UE; detalii în <a href="/blogs/news/glutamina-alergare-sporturi-anduranta">glutamina pentru alergare</a>.</li>
</ul>
<p>Imaginea de ansamblu este în ghidul <a href="/blogs/news/suplimente-pentru-alergatori-maraton">suplimente pentru alergători</a>. Mineralele în capsule sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>

${productBox(PC, 'Doza zilnică de 3 capsule: 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR), din citrați. Se ia la masă. Nu este recomandat sub 18 ani.', 'Vezi Potassium Complex')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Suplimente după alergare: ce are rost să iei?</h3>
<p>După o alergare obișnuită, nimic în afară de apă și de masa următoare. Proteina din zer are rost când masa întârzie sau e săracă în proteine, iar potasiul și magneziul când aportul din mâncare e mic.</p>
<h3>Electroliți după alergare: ai nevoie de ei?</h3>
<p>După o alergare scurtă, nu: masa următoare îi pune la loc. După alergări lungi sau pe căldură contează mai ales sodiul, din mâncare sărată; potasiul și magneziul le poți completa la masă, de exemplu cu 3 capsule de Potassium Complex pe zi.</p>
<h3>Cât de repede trebuie să mănânci după alergare?</h3>
<p>Dacă următorul antrenament e a doua zi, masa obișnuită din următoarele 1–2 ore e suficientă. Te grăbești doar când alergi din nou în aceeași zi sau după un efort foarte lung (${pubmed('27789774', 'Burke și colab., 2017')}).</p>
<h3>Ce bei după o alergare pe căldură?</h3>
<p>Apă, treptat, ceva mai mult decât ai pierdut pe cântar, alături de mâncare sărată (${pubmed('8897383', 'Shirreffs și colab., 1996')}).</p>
`;

const SOURCES = sources([
  src('American College of Sports Medicine; Sawka MN și colab. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.', '17277604', '10.1249/mss.0b013e31802ca597'),
  src('Shirreffs SM, Taylor AJ, Leiper JB, Maughan RJ. Post-exercise rehydration in man: effects of volume consumed and drink sodium content. Med Sci Sports Exerc. 1996;28(10):1260-71.', '8897383', '10.1097/00005768-199610000-00009'),
  src('Shirreffs SM, Sawka MN. Fluid and electrolyte needs for training, competition, and recovery. J Sports Sci. 2011;29 Suppl 1:S39-46.', '22150427', '10.1080/02640414.2011.614269'),
  src('Maughan RJ și colab. A randomized trial to assess the potential of different beverages to affect hydration status: development of a beverage hydration index. Am J Clin Nutr. 2016;103(3):717-23.', '26702122', '10.3945/ajcn.115.114769'),
  src('Burke LM, van Loon LJC, Hawley JA. Postexercise muscle glycogen resynthesis in humans. J Appl Physiol (1985). 2017;122(5):1055-1067.', '27789774', '10.1152/japplphysiol.00860.2016'),
  src('Kerksick CM și colab. International society of sports nutrition position stand: nutrient timing. J Int Soc Sports Nutr. 2017;14:33.', '28919842', '10.1186/s12970-017-0189-4'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'carbohidrati-dupa-antrenament-refacerea-glicogenului', title: 'Carbohidrați după antrenament: cât și când mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-carbohidrati-dupa-antrenament-refacerea-glicogenului-din-sedinta-foto-sala-cluster-3.jpg?v=1795348942', summary: 'Carbohidrații contează cel mai mult când ai două sesiuni la mai puțin de 4 ore distanță.' },
  { handle: 'suplimente-recuperare-dupa-antrenament', title: 'Suplimente pentru recuperare după antrenament: ce are dovezi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-plaja-recovery-shaker-masura-1.jpg?v=1796655156', summary: 'Ce are mențiune autorizată în UE și ce dovezi există pentru proteină, creatină, glutamină și magneziu.' },
]);

const META = {
  handle: 'ce-mananci-si-ce-bei-dupa-alergare',
  title: 'După alergare: ce mănânci și ce bei, electroliți și suplimente',
  seoTitle: 'Ce mănânci și ce bei după alergare: electroliți și masă',
  seoDesc: 'Ce mănânci și ce bei după alergare: cât bei, de unde iei electroliții, ce pui în masa de după și ce suplimente au rost, cu etichete și studii.',
  summary: 'După alergare bei apă treptat, ceva mai mult decât ai pierdut prin transpirație, și mănânci în următoarele ore o masă cu sare, carbohidrați și 20–40 g de proteine. După o alergare ușoară, sub o oră, apa și masa obișnuită ajung; electroliții și suplimentele contează abia după alergări lungi, pe căldură sau când alergi din nou în aceeași zi.',
  keyword: 'după alergare',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:dozaj-si-cand-se-ia:dupa-alergare-lichide-electroliti-masa'],
  imageAlt: '',
  intrebariRadar: ['Suplimente după alergare: ce are rost să iei?', 'Electroliți după alergare: ai nevoie de ei?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['crampe', 'energie', 'sursă de', 'febr', 'accelereaz', 'cel mai bun', 'somn', 'fără gluten', 'rezultate'], ['reface', 'energie', 'cramp', 'recuper']);
