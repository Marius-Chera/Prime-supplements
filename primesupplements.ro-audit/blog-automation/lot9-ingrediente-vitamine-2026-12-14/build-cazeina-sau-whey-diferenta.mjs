// Lotul 9 (14.12.2026), nr. 18: cazeina-sau-whey-diferenta (handle ajustat din „cazeina-sau-whey-seara”).
// Anti-dublare (14.12.2026): „cazeina-sau-whey-seara” nu există în publicate.txt / programate.txt, dar intenția „cazeină sau whey seara”
//   e deja acoperită de `proteina-seara-poti-lua-inainte-culcare` (secțiunea „Izolat din zer sau cazeină seara” + FAQ). De aceea articolul
//   de aici face comparația generală cazeină vs zer (ce sunt, viteza de digestie, ce au măsurat studiile, cum alegi) și are seara ca o
//   secțiune scurtă care trimite la articolul existent, fără să-i repete studiile despre somn.
// Fapte de produs (curl https://primesupplements.ro/products/prime-whey-1000g.js, citit 14.12.2026): Prime Whey 1 kg = concentrat proteic din
//   zer, glicină, L-lizină, arome, îndulcitori (sucraloză, acesulfam-K); 33 de porții de 30 g; 24,4 g proteine și 120,6 kcal la 30 g
//   (Blueberry Vanilla), 81,3 g proteine la 100 g; 150–200 ml apă sau lapte; 1–4 porții pe zi după necesar; alergeni: lapte (zer);
//   nu se recomandă copiilor și femeilor în sarcină sau alăptare; 7 arome. Prime Supplements NU vinde cazeină (colecția pudra-proteica:
//   5 produse, toate pe bază de zer).
// Mențiuni (reg432_claims_ro.txt, textul RO din Reg. 432/2012, cuvânt cu cuvânt): „Proteinele contribuie la creșterea masei musculare”;
//   „Proteinele contribuie la menținerea masei musculare”; „Proteinele contribuie la menținerea sănătății sistemului osos” (condiția: cel
//   puțin sursă de proteine – îndeplinită, 81,3 g la 100 g).
// Studii verificate azi, 14.12.2026 (pm.mjs: esummary + efetch, rezumat citit):
//   9405716 Boirie 1997: proteine marcate, o masă; zerul = creștere mare și scurtă a aminoacizilor; cazeina = platou moderat, prelungit
//     (golire gastrică lentă); sinteza +68% cu zer, +31% cu cazeină; descompunerea −34% doar cu cazeină; bilanțul leucinei pe 7 ore mai bun cu cazeină.
//   19589961 Tang 2009: 3 grupuri × 6 tineri, 10 g EAA din zer hidrolizat / cazeină micelară / soia; sinteza în repaus cu ~93% mai mare cu
//     zer decât cu cazeină, după efort ~122% (atenție: zer hidrolizat).
//   27916799 Trommelen și van Loon 2016: recenzie; proteina înainte de somn e digerată și absorbită; cel puțin 40 g pentru o creștere clară a sintezei peste noapte.
//   34070862 Dela Cruz și Kahan 2021: recenzie sistematică, 11 studii, 24–48 g de cazeină cu 30 min înainte de somn: efecte limitate sau
//     absente asupra metabolismului și apetitului; date puține.
//   28642676 Jäger 2017 (ISSN, din bibliotecă, recitit): 1,4–2,0 g/kg/zi; porții de 20–40 g la 3–4 ore; cazeina înainte de somn (30–40 g) citată de poziție.
// Linkuri verificate azi cu curl (200): /products/prime-whey-1000g, /collections/pudra-proteica, proteina-seara-poti-lua-inainte-culcare,
//   cata-proteina-trebuie-zi-calcul-greutate-obiectiv, citesti-eticheta-unei-proteine-whey-verifici, efecte-secundare-proteina-whey.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };

const SHORT = shortBox([
  'Cazeina și zerul (whey) sunt cele două familii de proteine din lapte; amândouă sunt proteine complete.',
  'Diferența practică este viteza: zerul ridică repede și scurt aminoacizii din sânge, cazeina îi eliberează încet, timp de câteva ore.',
  'Pentru masa musculară contează în primul rând totalul de proteine din zi; tipul proteinei vine după.',
  'Prime Supplements nu vinde cazeină: avem doar proteine din zer, așa că îți spunem deschis când are rost cazeina.',
]);

const BODY = `<p><strong>Cazeina sau whey: ambele sunt proteine complete din lapte, iar diferența principală este viteza de digestie. Zerul (whey) se absoarbe repede și ridică aminoacizii din sânge în prima oră, potrivit după antrenament sau între mese. Cazeina formează un cheag în stomac și eliberează aminoacizii încet, câteva ore, motiv pentru care a fost studiată înainte de somn.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Vindem doar proteine din zer, nu și cazeină, deci avem un interes declarat; de aceea îți arătăm și unde cazeina are sens. Verificat pe 14 decembrie 2026.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-sunt">Ce sunt cazeina și zerul</a></li>
  <li><a href="#viteza">Care se digeră mai repede, cazeina sau whey?</a></li>
  <li><a href="#studii">Ce au măsurat studiile</a></li>
  <li><a href="#seara">Ce iei seara: cazeină sau whey?</a></li>
  <li><a href="#cum-alegi">Cum alegi după programul tău</a></li>
  <li><a href="#prime-whey">Cum folosești Prime Whey</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-sunt">Ce sunt cazeina și zerul</h2>
<p>Cazeina și zerul sunt cele două familii de proteine din laptele de vacă: cazeina formează cea mai mare parte, iar zerul este partea care rămâne lichidă la fabricarea brânzei. Amândouă sunt proteine complete, cu toți aminoacizii esențiali, și amândouă conțin lapte, deci nu se potrivesc dacă ești alergic la proteinele din lapte.</p>
<p>Pudrele de zer se vând ca concentrat (de exemplu, 81,3 g de proteine la 100 g la Prime Whey Blueberry Vanilla, conform etichetei), izolat sau hidrolizat. Cazeina din pudre este de obicei cazeină micelară, forma care se strânge în stomac și se golește încet.</p>
${table(['Criteriu', 'Zer (whey)', 'Cazeină'], [
  ['Partea din proteina laptelui', 'partea mai mică', 'cea mai mare parte'],
  ['Cum se comportă în stomac', 'rămâne lichid, se golește repede', 'formează un cheag, se golește încet'],
  ['Aminoacizii din sânge', 'vârf mare și scurt', 'platou moderat, câteva ore'],
  ['Unde a fost studiată', 'după antrenament, între mese', 'înainte de somn, mese lungi fără mâncare'],
  ['La Prime Supplements', 'da: Prime Whey, izolat, gainer', 'nu vindem'],
])}

${productBox(WHEY, 'Concentrat proteic din zer: o măsură de 30 g are 24,4 g de proteine la aroma Blueberry Vanilla. Se amestecă în 150–200 ml de apă sau lapte; eticheta recomandă 1–4 porții pe zi, după necesarul de proteine. Conține lapte.', 'Vezi Prime Whey 1 kg')}

<h2 id="viteza">Care se digeră mai repede, cazeina sau whey?</h2>
<p>Zerul se digeră mai repede decât cazeina. Într-un studiu cu proteine marcate, o singură masă de zer a produs o creștere mare, dar scurtă, a aminoacizilor din sânge, iar cazeina un platou moderat, prelungit, probabil din cauza golirii lente a stomacului (${pubmed('9405716', 'Boirie și colab., 1997')}).</p>
<p>Viteza schimbă ce se întâmplă după masă. În același studiu, sinteza proteică din tot corpul a crescut cu 68% după zer și cu 31% după cazeină, în timp ce descompunerea proteinelor a scăzut cu 34% doar după cazeină (${pubmed('9405716', 'Boirie și colab., 1997')}). Pe 7 ore, bilanțul a ieșit ușor în favoarea cazeinei. Sunt măsurători pe tot corpul, după o singură masă, nu pe mușchi după luni de antrenament.</p>

<h2 id="studii">Ce au măsurat studiile</h2>
<p>Studiile scurte arată un răspuns mai mare al mușchiului după zer (${pubmed('19589961', 'Tang și colab., 2009')}), iar cele despre seară arată că o porție mare de cazeină este folosită peste noapte (${pubmed('27916799', 'Trommelen și van Loon, 2016')}). Niciuna dintre ele nu înlocuiește regula de bază: totalul de proteine din zi contează cel mai mult.</p>
<ul>
  <li><strong>Zer față de cazeină, la mușchi:</strong> trei grupuri de câte 6 tineri au primit aceeași cantitate de aminoacizi esențiali (10 g) din zer hidrolizat, cazeină micelară sau soia; sinteza proteinelor musculare a fost cu circa 93% mai mare cu zer decât cu cazeină în repaus și cu circa 122% după efort (${pubmed('19589961', 'Tang și colab., 2009')}). Limita: loturi mici, o singură masă și zer hidrolizat, nu concentrat.</li>
  <li><strong>Cazeina înainte de somn:</strong> o recenzie a echipei care a făcut multe dintre aceste studii arată că proteina luată înainte de culcare este digerată și absorbită peste noapte și că ar fi nevoie de cel puțin 40 g pentru o creștere clară a sintezei (${pubmed('27916799', 'Trommelen și van Loon, 2016')}).</li>
  <li><strong>Metabolism și apetit:</strong> o recenzie sistematică a 11 studii cu 24–48 g de cazeină luate cu 30 de minute înainte de somn a găsit efecte limitate sau absente asupra metabolismului și a apetitului, cu date puține (${pubmed('34070862', 'Dela Cruz și Kahan, 2021')}).</li>
</ul>
<p>Poziția ISSN recomandă, pentru cei care se antrenează, 1,4–2,0 g de proteine pe kg corp pe zi, împărțite în porții de 20–40 g la 3–4 ore (${pubmed('28642676', 'Jäger și colab., 2017')}). Calculul pe kilograme este în articolul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>

<h2 id="seara">Ce iei seara: cazeină sau whey?</h2>
<p>Seara poți lua oricare dintre ele; cazeina este forma cea mai studiată înainte de somn, dar contează în primul rând dacă ai ajuns la totalul de proteine al zilei. Dacă îți lipsesc proteine la cină, o porție de zer sau o masă cu brânză de vaci, care conține multă cazeină, rezolvă același lucru.</p>
<p>Rezultatele despre proteina de seară, porțiile folosite și ce poți aștepta de la ele sunt adunate în articolul <a href="/blogs/news/proteina-seara-poti-lua-inainte-culcare">proteina seara, înainte de culcare</a>. Aici nu le repetăm.</p>

<h2 id="cum-alegi">Cum alegi după programul tău</h2>
<p>Alegi după momentul în care îți lipsesc proteinele: zerul acoperă ușor golurile din timpul zilei și pe cele de după antrenament, iar cazeina are sens mai ales dacă vrei o porție mare seara, înainte de o noapte lungă fără mâncare. Pentru cei mai mulți oameni, o singură pudră și mese bune ajung.</p>
<ul>
  <li><strong>Te antrenezi și vrei o porție după sală:</strong> zer; se amestecă ușor și are puține grăsimi și carbohidrați.</li>
  <li><strong>Îți lipsesc proteine la micul dejun sau între mese:</strong> zer sau alimente cu proteine; nu contează viteza.</li>
  <li><strong>Vrei proteine seara:</strong> cazeină, zer sau brânză de vaci; totalul zilei decide.</li>
  <li><strong>Ești alergic la proteinele din lapte:</strong> nici zer, nici cazeină; discută cu medicul.</li>
</ul>
<p>Din ${REG}: „Proteinele contribuie la creșterea masei musculare”, „Proteinele contribuie la menținerea masei musculare” și „Proteinele contribuie la menținerea sănătății sistemului osos”. Mențiunile sunt despre proteine în general, fie ele din zer sau din cazeină.</p>

<h2 id="prime-whey">Cum folosești Prime Whey</h2>
<p>Prime Whey se folosește ca orice proteină din zer: o măsură de 30 g în 150–200 ml de apă sau lapte, agitată în shaker, de 1–4 ori pe zi, în funcție de câte proteine ai deja din mese. Tubul de 1 kg are 33 de porții, adică aproximativ o lună la o porție pe zi.</p>
<ul>
  <li>Dacă vrei o porție mai consistentă seara, o poți amesteca în lapte în loc de apă.</li>
  <li>Dacă te balonează, începe cu jumătate de porție; detaliile sunt în articolul despre <a href="/blogs/news/efecte-secundare-proteina-whey">efectele secundare ale proteinei whey</a>.</li>
  <li>Ce verifici pe orice etichetă (proteine la 100 g, ingrediente, porție) găsești în ghidul despre <a href="/blogs/news/citesti-eticheta-unei-proteine-whey-verifici">eticheta proteinei whey</a>.</li>
</ul>
<p>Toate proteinele noastre din zer sunt în colecția <a href="/collections/pudra-proteica">Proteine whey din zer</a>. Eticheta nu recomandă produsul copiilor și femeilor în sarcină sau alăptare.</p>

${productBox(WHEY, 'Tub de 1000 g, 33 de porții de 30 g, în 7 arome. Ingrediente: concentrat proteic din zer, glicină, L-lizină, arome și îndulcitori. Conține lapte.', 'Comandă Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Cazeină sau whey seara?</h3>
<p>Oricare, dacă îți completează proteinele zilei. Cazeina este forma cea mai studiată înainte de somn, pentru că se digeră încet; zerul se digeră repede, dar tot aduce proteine. Prime Supplements nu vinde cazeină; o alternativă din alimente este brânza de vaci.</p>
<h3>Care este diferența dintre cazeină și whey?</h3>
<p>Viteza de digestie. Zerul ridică repede aminoacizii din sânge, cazeina îi eliberează încet, câteva ore. Ambele sunt proteine complete din lapte.</p>
<h3>Whey sau cazeină pentru masă musculară?</h3>
<p>Pentru masă musculară contează totalul de proteine din zi și antrenamentul. Zerul a dat un răspuns mai mare pe termen scurt într-un studiu de laborator (${pubmed('19589961', 'Tang și colab., 2009')}), dar o pudră nu înlocuiește mesele.</p>
<h3>Se pot lua cazeina și whey-ul împreună?</h3>
<p>Da, unele pudre amestecă cele două proteine. Laptele are deja ambele, de aceea un shake de zer făcut cu lapte aduce și cazeină.</p>
<h3>Vindeți cazeină?</h3>
<p>Nu. Prime Supplements are doar proteine din zer: concentrat, izolat și gainer cu proteină din lapte.</p>`;

const SOURCES = sources([
  src('Boirie Y și colab. Slow and fast dietary proteins differently modulate postprandial protein accretion. Proc Natl Acad Sci U S A. 1997;94(26):14930-5.', '9405716', '10.1073/pnas.94.26.14930'),
  src('Tang JE și colab. Ingestion of whey hydrolysate, casein, or soy protein isolate: effects on mixed muscle protein synthesis at rest and following resistance exercise in young men. J Appl Physiol (1985). 2009;107(3):987-92.', '19589961', '10.1152/japplphysiol.00076.2009'),
  src('Trommelen J, van Loon LJ. Pre-Sleep Protein Ingestion to Improve the Skeletal Muscle Adaptive Response to Exercise Training. Nutrients. 2016;8(12):763.', '27916799', '10.3390/nu8120763'),
  src('Dela Cruz J, Kahan D. Pre-Sleep Casein Supplementation, Metabolism, and Appetite: A Systematic Review. Nutrients. 2021;13(6):1872.', '34070862', '10.3390/nu13061872'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'proteina-seara-poti-lua-inainte-culcare', title: 'Proteina seara înainte de culcare: ghiduri și studii', img: 'https://primesupplements.ro/cdn/shop/articles/blog-proteina-seara-poti-lua-inainte-culcare.jpg?v=1795151012', summary: 'Proteina seara se poate lua: contează totalul zilnic; testele pre-somn au folosit cazeină.' },
  { handle: 'cata-proteina-trebuie-zi-calcul-greutate-obiectiv', title: 'Câtă proteină pe zi îți trebuie: calcul pe kg și tabel', img: 'https://primesupplements.ro/cdn/shop/articles/blog-cata-proteina-pe-zi-calcul.jpg?v=1791916897', summary: 'Înmulțești greutatea cu ținta și împarți pe 3–5 mese.' },
]);

const META = {
  handle: 'cazeina-sau-whey-diferenta',
  title: 'Cazeină sau whey: diferența și pe care o alegi',
  seoTitle: 'Cazeină sau whey: diferența și pe care o alegi',
  seoDesc: 'Cazeină sau whey: zerul se digeră repede, cazeina încet, câteva ore. Ce au măsurat studiile, ce iei seara și cum alegi după programul tău de mese.',
  summary: 'Cazeina și zerul (whey) sunt proteine complete din lapte. Zerul se digeră repede și ridică aminoacizii din sânge scurt timp, cazeina îi eliberează încet, câteva ore; pentru masă musculară contează în primul rând totalul de proteine din zi.',
  keyword: 'cazeina sau whey',
  tags: ['Proteine', 'hub:pudra-proteica', 'intent:comparatie:cazeina-vs-whey'],
  imageAlt: 'Prime Whey lângă un shaker cu lapte și un castron cu brânză de vaci pe o masă de bucătărie',
  intrebariRadar: ['cazeină sau whey seara?', 'Care este diferența dintre cazeină și whey?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'micelară prime'], ['garantat', 'cel mai bun']);
