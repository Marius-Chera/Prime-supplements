// Lotul 6 (7.12.2026), Radar AI, N6: „Care este cel mai bun shaker pentru proteine?”, „Shaker de proteine de calitate”,
// „Ce proteină se dizolvă bine și nu face cocoloașe?”. Articol NOU: shakerul (cum îl alegi) și dizolvarea proteinei (de ce apar cocoloașe, metoda).
// Anti-canibalizare: lichidul (apă/lapte, calorii) rămâne în shake-proteic-apa-lapte-diferente-alegi, creatina în
//   creatina-fara-aroma-amesteci-fara-cocoloase (ambele 200 pe 7.12, doar legate). Handle verificat prin Admin API: nu există.
// Fapte de produs, Admin API (citire) 7.12.2026:
//   shaker-premium-accesorizat-500-ml (ACTIVE; titlu real „Shaker Prime cu compartimente, 500 ml”): pahar gradat, până la 500 ml, plastic fără BPA,
//     compartimente detașabile pentru pastile și pudre (se prind sub pahar), accesoriu de amestecare, capac cu clips, negru / negru cu roșu,
//     spălare manuală recomandată. ATENȚIE: ambele variante availableForSale = false azi (fără stoc).
//   prime-shaker-customised (ACTIVE; „Shaker Prime 600 ml – negru transparent”): 600 ml, 140 g, plastic durabil fără BPA, sită detașabilă,
//     capac cu clapetă; se spală înainte de prima utilizare și după fiecare utilizare. ATENȚIE: availableForSale = false azi.
//   prime-whey-2000g (ACTIVE, în stoc): o măsură (30 g) cu 150–200 ml de apă sau lapte, în shaker; 66 de porții; 24,4 g proteine (Bourbon Vanilla).
//   pure-isolate-2000g: porție de 27 g cu apă sau lapte, eticheta nu fixează volumul.
//   În casete titlul shakerului e scris fără „Prime” singur (regula mărcii + verificarea din șablon).
// NU avem o măsurătoare a dizolvării pudrelor noastre: articolul nu promite „se dizolvă perfect”.
// Studii: verificat azi (esummary + efetch abstract) 17235133 (Gaiani 2007, rehidratarea pudrelor lactate);
//   din biblioteca SURSE-PUBMED.md: 28642676 (Jäger 2017), 28698222 (Morton 2018).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const S = { handle: 'shaker-premium-accesorizat-500-ml', title: 'Shaker cu compartimente, 500 ml – Prime Supplements', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_SHAKER_red_front.jpg?v=1794828910' };
const W = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const SHORT = shortBox([
  'Cocoloașele apar când pudra se udă doar la suprafață; se rezolvă din ordinea în care pui ingredientele și din shaker.',
  'Ordinea: lichidul întâi, pudra deasupra, capacul închis, 15–20 de secunde de agitat.',
  'Un shaker bun are un element de amestecare (sită, bilă sau accesoriu), capac care se închide ferm, gradații și loc liber peste lichid.',
  'Prime Whey se prepară cu o măsură de 30 g la 150–200 ml de apă sau lapte.',
]);

const BODY = `<p><strong>Un shake proteic fără cocoloașe se face cu lichidul pus primul, pudra deasupra și 15–20 de secunde de agitat. Un shaker de proteine bun este cel cu sită, bilă sau alt element de amestecare, capac care se închide ferm, gradații, plastic fără BPA și loc liber deasupra lichidului.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile pudre proteice și shakere. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta și componentele; aceleași verificări le poți face pe orice shaker și pe orice pudră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#de-ce">De ce face proteina cocoloașe</a></li>
  <li><a href="#metoda">Metoda în 4 pași, fără cocoloașe</a></li>
  <li><a href="#shaker">Cum alegi un shaker de proteine</a></li>
  <li><a href="#sita-bila">Sită, bilă sau accesoriu de amestecare</a></li>
  <li><a href="#pudra">Ce proteină se dizolvă bine</a></li>
  <li><a href="#curatare">Curățarea: de ce miroase shakerul</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="de-ce">De ce face proteina cocoloașe</h2>
<p>Proteina face cocoloașe când pudra se udă doar la suprafață: se formează o peliculă umedă, iar în interior rămâne pudră uscată. Problema e la udare, nu la amestecarea propriu-zisă.</p>
<p>Un studiu de laborator despre rehidratarea pudrelor lactate a găsit exact acest lucru: pudrele din zer se udă greu, dar se dispersează imediat după ce s-au udat, iar aglomerarea (granule mai mari, obținute la fabricare) a scurtat mult timpul de rehidratare al pudrei din zer (${pubmed('17235133', 'Gaiani și colab., 2007')}). Limita: sunt măsurători făcute într-un vas cu agitator, nu într-un shaker.</p>
<p>În practică, asta înseamnă două lucruri. Pudra nu trebuie să ajungă grămadă pe fundul uscat al paharului. Și are nevoie de mișcare puternică în primele secunde, cât încă plutește.</p>

<h2 id="metoda">Metoda în 4 pași, fără cocoloașe</h2>
<p>Metoda care dă un shake omogen are patru pași: lichidul, pudra, capacul, agitatul. Ordinea contează mai mult decât forța.</p>
${table(['Pasul', 'Ce faci', 'De ce'], [
  ['1. Lichidul întâi', 'torni apa sau laptele în shaker', 'pudra pusă prima se lipește de fund și de colțuri'],
  ['2. Pudra deasupra', 'adaugi măsura de pudră peste lichid', 'fiecare granulă atinge lichidul, nu altă pudră'],
  ['3. Capacul închis', 'închizi capacul și clapeta până auzi clicul', 'poți agita puternic fără să curgă'],
  ['4. Agiți 15–20 de secunde', 'miști shakerul sus–jos, nu în cerc', 'lichidul trece prin sită sau lovește bila și rupe bucățile'],
])}
<p>La <a href="/products/prime-whey-2000g">Prime Whey</a>, eticheta indică o măsură (30 g) la 150–200 ml de apă sau lapte, în shaker. La Pure Isolate, porția este de 27 g, iar eticheta nu fixează volumul de lichid. Dacă pui mai multă pudră la același volum, shake-ul iese mai gros și se amestecă mai greu.</p>
<p>Două observații din folosirea de zi cu zi. Spuma de la suprafață se așază dacă lași shake-ul un minut. Și nu pune lichid fierbinte într-un shaker închis: aburul ridică presiunea și capacul poate sări.</p>

${productBox(S, 'Pahar gradat de până la 500 ml, plastic fără BPA, accesoriu de amestecare, capac cu clips și compartimente detașabile pentru pastile și pudre, prinse sub pahar.', 'Vezi shakerul')}

<h2 id="shaker">Cum alegi un shaker de proteine</h2>
<p>Un shaker de proteine se alege după cinci lucruri: capacitatea, elementul de amestecare, închiderea capacului, materialul și cât de ușor se spală. Nu există un „cel mai bun” shaker pentru toți; există unul potrivit pentru cum îl folosești.</p>
<ul>
  <li><strong>Capacitatea.</strong> Ai nevoie de loc liber peste lichid, ca acesta să aibă unde să se miște. Pentru 150–200 ml de shake ajunge un pahar de 500 ml; dacă bei 300–400 ml odată, ia unul de 600 ml sau mai mare.</li>
  <li><strong>Elementul de amestecare.</strong> Sită, bilă sau alt accesoriu: fără el, agiți doar lichid peste bucăți.</li>
  <li><strong>Capacul.</strong> Filet sau clips care se închide ferm și o clapetă care rămâne închisă în geantă.</li>
  <li><strong>Materialul.</strong> Plastic fără BPA, cu gradații lizibile pe pahar, ca să măsori lichidul fără alt vas.</li>
  <li><strong>Spălarea.</strong> Gură largă și cât mai puține colțuri în care rămâne pudră.</li>
</ul>
<p>Ca exemplu, <a href="/products/shaker-premium-accesorizat-500-ml">shakerul nostru cu compartimente</a> are pahar gradat de până la 500 ml, accesoriu de amestecare și două compartimente care se prind sub pahar, unul pentru pastile și unul pentru pudre: îți iei porția de proteină la sală fără alt recipient. <a href="/products/prime-shaker-customised">Shakerul de 600 ml</a> are sită detașabilă, capac cu clapetă și cântărește 140 g. Ambele sunt din plastic fără BPA. Le găsești în colecția <a href="/collections/accesorii-sala">accesorii de sală</a>.</p>

<h2 id="sita-bila">Sită, bilă sau accesoriu de amestecare</h2>
<p>Toate cele trei fac același lucru: sparg bucățile de pudră udate doar la suprafață. Diferă prin cum se spală și cât zgomot fac.</p>
<ul>
  <li><strong>Sita</strong> stă fixă sub capac; lichidul trece prin ea la fiecare mișcare. Nu face zgomot și nu se pierde, dar trebuie scoasă și clătită, pentru că pudra se prinde în ochiuri.</li>
  <li><strong>Bila</strong> (de obicei din sârmă) se mișcă liber prin pahar. Amestecă bine și shake-urile mai groase, dar se aude și se poate rătăci.</li>
  <li><strong>Accesoriul de amestecare</strong> fixat în pahar funcționează ca o sită cu altă formă.</li>
</ul>
<p>Oricare ai alege, regula rămâne aceeași: mișcare sus–jos, ca lichidul să treacă prin elementul de amestecare, nu pe lângă el.</p>

<h2 id="pudra">Ce proteină se dizolvă bine</h2>
<p>Se dizolvă bine o pudră cu granule care se udă ușor, preparată cu volumul de lichid de pe etichetă. Cât de ușor se udă ține de felul în care a fost uscată și aglomerată la fabricare, lucru pe care eticheta nu îl arată de obicei.</p>
<p>Ce poți verifica tu:</p>
<ul>
  <li><strong>Modul de preparare de pe etichetă:</strong> gramajul porției și volumul de lichid. Pornește de la ele înainte să schimbi ceva.</li>
  <li><strong>Lichidul:</strong> în lapte, shake-ul iese mai gros decât în apă. Diferențele de calorii și proteine sunt în <a href="/blogs/news/shake-proteic-apa-lapte-diferente-alegi">shake cu apă sau cu lapte</a>.</li>
  <li><strong>Pudra păstrată corect:</strong> în loc răcoros, ferit de umiditate, cu capacul închis. Pudra care a luat umezeală face bulgări încă din tub.</li>
</ul>
<p>Nu avem o măsurătoare de laborator a dizolvării pentru pudrele noastre, așa că nu îți dăm cifre. Îți dăm metoda de mai sus. Alte pudre au alte reguli: creatina, de exemplu, se depune pe fund din alte motive, explicate în <a href="/blogs/news/creatina-fara-aroma-amesteci-fara-cocoloase">creatina fără aromă: cum o amesteci</a>.</p>
<p>Shake-ul rămâne doar un mod comod de a lua proteine. Poziția Societății Internaționale de Nutriție Sportivă vorbește despre porții de 20–40 g de proteine de calitate (${pubmed('28642676', 'Jäger și colab., 2017')}), iar o meta-analiză cu 49 de studii nu a găsit câștiguri suplimentare peste aproximativ 1,6 g de proteine pe kilogram corp pe zi (${pubmed('28698222', 'Morton și colab., 2018')}). Mențiunea autorizată în UE: „Proteinele contribuie la creșterea masei musculare” (${REG}).</p>

<h2 id="curatare">Curățarea: de ce miroase shakerul</h2>
<p>Shakerul miroase când resturile de shake rămân în el câteva ore la cald: proteina și laptele se strică repede. Soluția e clătirea imediată, nu un shaker nou.</p>
<ul>
  <li>Clătește-l cu apă imediat după ce ai băut, chiar dacă îl speli acasă.</li>
  <li>Spală-l după fiecare utilizare și înainte de prima; scoate sita sau accesoriul și spală-le separat.</li>
  <li>La shakerul nostru cu compartimente, recomandarea de pe pagina produsului este spălarea manuală.</li>
  <li>Lasă-l să se usuce desfăcut, cu capacul separat.</li>
</ul>

${productBox(W, 'Concentrat proteic din zer, 66 de porții de 30 g, 7 arome. Preparare: o măsură la 150–200 ml de apă sau lapte, în shaker. 24,4 g de proteine pe porție la Bourbon Vanilla.', 'Vezi Prime Whey 2 kg')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun shaker pentru proteine?</h3>
<p>Cel potrivit pentru cum îl folosești: cu element de amestecare (sită, bilă sau accesoriu), capac care se închide ferm, gradații și loc liber peste lichid. Pentru un shake de 150–200 ml ajunge unul de 500 ml. Dacă îți iei pudra la sală, caută unul cu compartiment pentru pudră.</p>
<h3>Cum recunoști un shaker de proteine de calitate?</h3>
<p>După cinci lucruri: capacul nu curge când îl agiți cu apă, are sită sau alt element de amestecare, plasticul este fără BPA, gradațiile se citesc ușor și se spală fără colțuri greu de ajuns. Verifică și cum se curăță: unele se spală doar manual.</p>
<h3>Ce proteină se dizolvă bine și nu face cocoloașe?</h3>
<p>Una preparată după etichetă, cu lichidul pus primul și agitată 15–20 de secunde într-un shaker cu sită sau bilă. Cât de ușor se udă pudra ține de fabricare și nu apare de obicei pe etichetă. La Prime Whey, prepararea indicată este o măsură de 30 g la 150–200 ml de apă sau lapte.</p>
<h3>De ce rămân cocoloașe în shake-ul proteic?</h3>
<p>De obicei pentru că pudra a fost pusă înaintea lichidului sau pentru că shakerul nu are sită ori bilă. Bucățile sunt pudră uscată, învelită într-un strat ud. Schimbă ordinea și agită sus–jos.</p>
<h3>Pot face shake-ul proteic fără shaker?</h3>
<p>Da, într-un pahar înalt, cu o furculiță sau un tel mic: pui puțin lichid, amesteci pudra până devine o pastă, apoi completezi cu restul lichidului. Durează mai mult decât în shaker.</p>`;

const SOURCES = sources([
  src('Gaiani C și colab. Dairy powder rehydration: influence of protein state, incorporation mode, and agglomeration. J Dairy Sci. 2007;90(2):570-81.', '17235133', '10.3168/jds.S0022-0302(07)71540-0'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Morton RW și colab. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.', '28698222', '10.1136/bjsports-2017-097608'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'shake-proteic-apa-lapte-diferente-alegi', title: 'Lapte proteic sau shake cu apă: diferențe și ce alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-shake-proteic-apa-lapte-diferente-alegi-din-sedinta-foto-exterior-shaker-prime-1.jpg?v=1793885812', summary: 'Ce se schimbă la calorii, proteine și textură când pui lapte în loc de apă.' },
  { handle: 'creatina-fara-aroma-amesteci-fara-cocoloase', title: 'Creatina fără aromă: cum o amesteci fără cocoloașe', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-creatina-fara-aroma-amesteci-fara-cocoloase.jpg?v=1796446941', summary: 'Metoda în trei pași pentru creatină și de ce rămâne uneori ceva pe fundul paharului.' },
]);

const META = {
  handle: 'shake-proteic-fara-cocoloase-shaker',
  title: 'Shaker de proteine: cum îl alegi și shake fără cocoloașe',
  seoTitle: 'Shaker proteine: cum îl alegi și shake fără cocoloașe',
  seoDesc: 'Shaker de proteine: cum îl alegi după capacitate, sită și capac, de ce face proteina cocoloașe și metoda în 4 pași pentru un shake proteic omogen.',
  summary: 'Un shake proteic fără cocoloașe se face cu lichidul pus primul, pudra deasupra și 15–20 de secunde de agitat într-un shaker cu sită sau bilă. Un shaker bun are element de amestecare, capac care se închide ferm, gradații și loc liber peste lichid.',
  keyword: 'shaker de proteine',
  tags: ['Proteine', 'hub:pudra-proteica', 'intent:ghid:shake-fara-cocoloase-shaker'],
  imageAlt: 'Sportivă în echipament Prime agitând shakerul Prime, lângă ferestrele sălii',
  intrebariRadar: [
    'Care este cel mai bun shaker pentru proteine?',
    'Shaker de proteine de calitate',
    'Ce proteină se dizolvă bine și nu face cocoloașe?',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['se dizolvă perfect', 'se dizolvă instant', ' lei', 'în stoc'], ['perfect', 'instant']);
