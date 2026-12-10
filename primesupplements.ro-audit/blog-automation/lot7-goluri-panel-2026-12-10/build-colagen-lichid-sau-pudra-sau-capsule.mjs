// Lotul 7, extinderea din 10.12.2026, nr. 25: „colagen lichid sau pudră”, „colagen lichid sau capsule”, „colagen lichid sau pastile”.
// Verificare dublură (10.12): colagen-hidrolizat-lichid-ce-este-cum-se-ia (publicat 28.11) are o secțiune scurtă „Colagen lichid sau pudră:
//   ce diferă” (3 puncte, ~90 de cuvinte) și o întrebare în FAQ; nr. 13 (suplimente-pentru-articulatii-la-sala, în lucru, nepublicat) are în FAQ
//   „Colagen lichid sau colagen pudră?”. Suprapunere PARȚIALĂ, raportată. Aici unghiul îngust: comparația pe TREI forme (lichid, pudră,
//   capsule/pastile), calculul gram cu gram, câte capsule înseamnă o doză, ce schimbă forma la absorbție și cum alegi pe situații.
//   Ce este colagenul și ce spun studiile despre efecte rămân în articolul mare (doar link).
// Produse pe care NU le vindem (colagen pudră, capsule, pastile, marin): descrise neutru, fără mărci; spus limpede că avem doar lichid.
// Fapte de produs: complete-collagen (ACTIVE, stoc 13), Admin API doar citire, 10.12.2026: 15 ml/zi = 6 g colagen hidrolizat bovin (Peptan,
//   40% din formulă), 500 ml ≈ 33 de doze, extracte apoase din 8 plante, aloe, vitamina C (cantitate nedeclarată), stevie, acid citric,
//   conservanți sorbat de potasiu și benzoat de sodiu; simplu sau în apă, de preferat pe stomacul gol. 33 × 6 g ≈ 200 g (calcul).
// Mențiuni: colagenul nu are niciuna; nimic despre piele, articulații, dureri.
// Studii verificate azi, 10.12.2026 (esummary + rezumat efetch): 39149544 (Virgilio 2024: colagen din pește, porc, bovine, 2.000 și 5.000 Da,
//   absorbție comparabilă; autori angajați ai unui producător de colagen), 34491424 (Khatri 2021: 15 RCT; 15 g/zi),
//   16076145 (Iwai 2005: 9,4–23 g, vârf la 1–2 ore). Din bibliotecă: 31096622 (Paul 2019).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'complete-collagen', title: 'Colagen hidrolizat lichid Complete Collagen – 500 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECOMPLETECOLLAGEN_500ml_front.jpg?v=1794828862' };

const SHORT = shortBox([
  'Lichidul, pudra și capsulele pot conține același ingredient: colagen hidrolizat. Diferă doza pe care o poți lua comod și restul ingredientelor.',
  'Compari gramele de colagen pe doza zilnică, nu mililitrii, lingurile sau numărul de capsule.',
  'Capsulele și pastilele au cel mai puțin colagen pe bucată; pentru câteva grame pe zi îți trebuie multe.',
  'Noi avem doar colagen lichid: Complete Collagen, cu 6 g de colagen hidrolizat în 15 ml pe zi. Nu vindem colagen pudră sau capsule.',
]);

const BODY = `<p><strong>Colagenul lichid, pudra și capsulele pot aduce același ingredient, colagen hidrolizat; diferă cât colagen încape într-o doză și ce mai conține produsul. Lichidul e gata de băut, cu doza în mililitri. Pudra permite doze mari și are de regulă mai puține ingrediente. Capsulele sunt comode, dar au cel mai puțin colagen pe bucată. Compari gramele de colagen pe zi.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu. Vindem un singur colagen, lichid; nu vindem colagen pudră, capsule sau pastile. Exemplele cu cifre folosesc produsul nostru, pentru că îi cunoaștem eticheta; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Colagen lichid, pudră sau capsule: răspunsul scurt</a></li>
  <li><a href="#diferente">Ce diferă între cele trei forme</a></li>
  <li><a href="#grame">Cum le compari gram cu gram</a></li>
  <li><a href="#capsule">Capsule și pastile: câte înseamnă o doză</a></li>
  <li><a href="#absorbtie">Schimbă forma absorbția?</a></li>
  <li><a href="#cum-alegi">Cum alegi, pe situații</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Colagen lichid, pudră sau capsule: răspunsul scurt</h2>
<p>Alegi forma pe care o poți lua zilnic fără efort, apoi verifici că doza ei aduce gramele de colagen pe care le vrei. Forma în sine nu face un colagen mai bun sau mai slab.</p>
<p>În toate cele trei, ingredientul obișnuit este colagenul hidrolizat, adică peptide de colagen. Ce este el și cum citești eticheta am explicat în ghidul <a href="/blogs/news/colagen-hidrolizat-lichid-ce-este-cum-se-ia">Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia</a>. Aici comparăm doar formele.</p>
<p>Un lucru rămâne la fel indiferent de formă: în UE, colagenul nu are nicio mențiune de sănătate autorizată în ${REG}. Niciuna dintre forme nu are voie să promită un efect.</p>

${productBox(P, 'Colagen hidrolizat lichid din gama Prime Health: 6 g de peptide din colagen bovin Peptan în doza zilnică de 15 ml, cu extracte apoase din 8 plante, aloe și vitamina C, îndulcit cu stevie.', 'Vezi Complete Collagen')}

<h2 id="diferente">Ce diferă între cele trei forme</h2>
<p>Diferențele reale sunt practice: cum măsori doza, ce ingrediente vin la pachet și cât de ușor îl iei cu tine.</p>
${table(['Criteriu', 'Lichid', 'Pudră', 'Capsule sau pastile'], [
  ['Cum măsori doza', 'în mililitri, gata de băut', 'cu lingura sau măsura, apoi dizolvi', 'numeri bucățile'],
  ['Colagen pe doză', 'scris pe etichetă, în grame la X ml', 'scris pe etichetă, în grame la o măsură', 'scris în miligrame pe capsulă'],
  ['Ingrediente în plus', 'apă, arome sau extracte, îndulcitor, conservanți', 'de regulă puține; uneori arome', 'învelișul capsulei, agenți de încărcare'],
  ['Conservanți', 'da, necesari după deschidere', 'de regulă nu', 'de regulă nu'],
  ['La drum', 'sticlă grea, se poate vărsa', 'ai nevoie de apă și de shaker', 'cel mai ușor de luat cu tine'],
  ['Doze mari (10 g sau mai mult)', 'posibil, dar crește volumul', 'cel mai simplu', 'nepractic'],
])}
<p>„De regulă” nu înseamnă mereu: singura sursă sigură este lista de ingrediente de pe produsul tău.</p>

<h2 id="grame">Cum le compari gram cu gram</h2>
<p>Ca să compari un lichid cu o pudră sau cu niște capsule, aduci totul la aceeași unitate: grame de colagen pe doza zilnică și grame de colagen în tot ambalajul.</p>
<ol>
  <li><strong>Găsești colagenul pe doza zilnică.</strong> La <a href="/products/complete-collagen">Complete Collagen</a>, eticheta spune 6 g de colagen hidrolizat la 15 ml.</li>
  <li><strong>Numeri dozele din ambalaj.</strong> 500 ml ÷ 15 ml = aproximativ 33 de doze.</li>
  <li><strong>Înmulțești.</strong> 33 × 6 g = aproximativ 200 g de colagen într-o sticlă (calcul).</li>
</ol>
<p>Același calcul îl faci la o pudră (grame de colagen pe măsură × numărul de măsuri) și la capsule (miligrame pe capsulă × capsule pe zi).</p>
<p>Atenție la două capcane. Mililitrii nu sunt grame de colagen: la noi, colagenul reprezintă 40% din formulă. Iar la pudrele cu arome, o măsură de 10 g nu înseamnă 10 g de colagen; citești rândul cu „colagen hidrolizat”, nu greutatea măsurii.</p>
<p>Ca reper despre ce doze apar în cercetare: o recenzie sistematică a 15 studii randomizate la persoane care fac și exerciții notează, de exemplu, 15 g pe zi în studiile despre sinteza de colagen (${pubmed('34491424', 'Khatri și colab., 2021')}). Sunt doze din studii, nu recomandări; doza ta este cea de pe eticheta produsului.</p>

<h2 id="capsule">Capsule și pastile: câte înseamnă o doză</h2>
<p>Capsulele și pastilele au cel mai puțin colagen pe bucată, pentru că într-o capsulă încape puțină pulbere. De aceea, la ele numărul de bucăți pe zi contează mai mult decât numărul din flacon.</p>
<p>Un exemplu de calcul, pe care îl refaci cu cifrele de pe flaconul tău: dacă o capsulă ar avea 500 mg de colagen hidrolizat, cele 6 g din 15 ml de Complete Collagen ar însemna 12 capsule. Dacă eticheta recomandă 2–3 capsule pe zi, primești o cantitate de câteva ori mai mică.</p>
<p>Mai e o diferență pe care o vezi doar în lista de ingrediente: unele capsule nu conțin colagen hidrolizat, ci colagen nehidrolizat (nedenaturat), în cantități mult mai mici. Este alt ingredient și nu se compară gram cu gram cu peptidele de colagen.</p>
<p>„Pastilă” înseamnă de obicei tabletă, adică pulbere presată; capsula e pulbere într-un înveliș. Verifici din ce e făcut învelișul dacă eviți gelatina.</p>

<h2 id="absorbtie">Schimbă forma absorbția?</h2>
<p>Din ce arată studiile de până acum (${pubmed('39149544', 'Virgilio și colab., 2024')}), peptidele de colagen ajung în sânge indiferent de sursă și de mărimea lor; nu există dovezi solide că lichidul se absoarbe mai bine decât pudra dizolvată.</p>
<p>Un studiu încrucișat, dublu-orb, a comparat o doză de colagen hidrolizat din pește, din porc și din bovine, cu două greutăți moleculare (2.000 și 5.000 Da). Hidroxiprolina liberă din sânge a crescut comparabil după toate (${pubmed('39149544', 'Virgilio și colab., 2024')}). Limite: o singură doză, voluntari sănătoși, iar o parte dintre autori lucrează pentru un producător de colagen.</p>
<p>Într-un studiu mai vechi, după 9,4–23 g de gelatină hidrolizată, peptidele cu hidroxiprolină au atins vârful în sânge la 1–2 ore (${pubmed('16076145', 'Iwai și colab., 2005')}). Ambele studii măsoară doar ce ajunge în sânge, nu un efect.</p>
<p>Nu am găsit o comparație directă, pe oameni, între lichid și capsule la aceeași cantitate de colagen, așa că nu tragem o concluzie despre asta.</p>

<h2 id="cum-alegi">Cum alegi, pe situații</h2>
<p>Alegi forma după rutina ta, după doza pe care o vrei și după ce ingrediente accepți.</p>
${table(['Situația ta', 'Forma care se potrivește', 'De ce'], [
  ['Vrei să îl bei și gata, fără amestecat', 'lichid', 'doza e măsurată în mililitri'],
  ['Vrei doze mari sau îl pui în shake', 'pudră', 'crești doza fără să crești mult volumul'],
  ['Călătorești des', 'capsule sau pudră la plic', 'nu se varsă'],
  ['Nu suporți gustul', 'capsule', 'nu au gust'],
  ['Eviți conservanții', 'pudră sau capsule', 'lichidele au nevoie de ei după deschidere'],
  ['Eviți ingredientele de origine animală', 'niciuna', 'colagenul vine doar din surse animale'],
])}
<p>Dacă alegi lichidul nostru, îl iei cum scrie pe etichetă: 15 ml pe zi, simplu sau diluat într-un pahar de apă, de preferat pe stomacul gol. Complete Collagen conține și extracte apoase din 8 plante, aloe, vitamina C, extract de stevie, acid citric și conservanții sorbat de potasiu și benzoat de sodiu; verifică lista dacă ai alergii.</p>
<p>Indiferent de formă, colagenul nu ține locul proteinei complete: îi lipsește triptofanul (${pubmed('31096622', 'Paul și colab., 2019')}). Necesarul îl calculezi cu ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>. Despre vitamina C am scris în <a href="/blogs/news/vitamina-c-colagenul-rolul-piele-articulatii">Vitamina C și colagenul</a>.</p>

${productBox(P, 'Sticlă de 500 ml, aproximativ 33 de doze de 15 ml, cu 6 g de colagen hidrolizat bovin pe doză. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă Complete Collagen')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Colagen lichid sau pudră?</h3>
<p>Ingredientul poate fi același. Lichidul e gata de băut și are doza măsurată; pudra permite doze mai mari și are de regulă mai puține ingrediente adăugate. Compari gramele de colagen pe doza zilnică.</p>
<h3>Colagen lichid sau capsule?</h3>
<p>Capsulele sunt comode și fără gust, dar au puțin colagen pe bucată. Lichidul aduce mai mult într-o singură doză: la Complete Collagen, 6 g în 15 ml. Verifică pe flacon câte capsule ar însemna aceeași cantitate.</p>
<h3>Colagen lichid sau pastile?</h3>
<p>La fel ca la capsule: numeri miligramele de colagen pe pastilă și le înmulțești cu numărul de pastile pe zi. De cele mai multe ori iese mai puțin decât într-o doză de lichid sau de pudră.</p>
<h3>Colagenul lichid se absoarbe mai bine?</h3>
<p>Nu există dovezi solide pentru asta. Într-un studiu, colagenul hidrolizat din surse și cu mărimi diferite a dus la valori comparabile în sânge (${pubmed('39149544', 'Virgilio și colab., 2024')}).</p>
<h3>Aveți colagen pudră sau capsule?</h3>
<p>Nu. Prime Supplements are un singur colagen, lichid: Complete Collagen, sticlă de 500 ml, din gama Prime Health.</p>

<p>Alte produse din aceeași gamă găsești în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = sources([
  src('Virgilio N și colab. Absorption of bioactive peptides following collagen hydrolysate intake: a randomized, double-blind crossover study in healthy individuals. Front Nutr. 2024;11:1416643.', '39149544', '10.3389/fnut.2024.1416643'),
  src('Iwai K și colab. Identification of food-derived collagen peptides in human blood after oral ingestion of gelatin hydrolysates. J Agric Food Chem. 2005;53(16):6531-6.', '16076145', '10.1021/jf050206p'),
  src('Khatri M și colab. The effects of collagen peptide supplementation on body composition, collagen synthesis, and recovery from joint injury and exercise: a systematic review. Amino Acids. 2021;53(10):1493-1506.', '34491424', '10.1007/s00726-021-03072-x'),
  src('Paul C, Leser S, Oesser S. Significant Amounts of Functional Collagen Peptides Can Be Incorporated in the Diet While Maintaining Indispensable Amino Acid Balance. Nutrients. 2019;11(5):1079.', '31096622', '10.3390/nu11051079'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'colagen-hidrolizat-lichid-ce-este-cum-se-ia', title: 'Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-complete-collagen-2.jpg?v=1795895521', summary: 'Ce este colagenul hidrolizat și ce verifici pe etichetă.' },
  { handle: 'vitamina-c-colagenul-rolul-piele-articulatii', title: 'Vitamina C și colagenul: ce spune UE și ce arată studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-vitamina-c-colagenul-rolul-piele-articulatii-din-sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-2.jpg?v=1796101418', summary: 'Mențiunea autorizată a vitaminei C și limitele dovezilor.' },
]);

const META = {
  handle: 'colagen-lichid-sau-pudra-sau-capsule',
  title: 'Colagen lichid sau pudră, capsule ori pastile: cum alegi forma',
  seoTitle: 'Colagen lichid sau pudră, capsule ori pastile: cum alegi',
  seoDesc: 'Colagen lichid sau pudră, capsule ori pastile: ce diferă, cum compari gramele de colagen pe zi, câte capsule înseamnă o doză și ce formă ți se potrivește.',
  summary: 'Colagenul lichid, pudra și capsulele pot conține același ingredient, colagen hidrolizat; diferă cât colagen încape într-o doză și ce mai conține produsul. Compari gramele de colagen pe doza zilnică. Prime Supplements are doar colagen lichid: Complete Collagen, cu 6 g în 15 ml pe zi.',
  keyword: 'colagen lichid sau pudră',
  tags: ['Colagen', 'hub:prime-health', 'intent:comparatie:colagen-lichid-pudra-capsule'],
  imageAlt: '',
  intrebariRadar: ['Colagen lichid sau pudră?', 'Colagen lichid sau capsule?', 'Colagen lichid sau pastile?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['întinerește', 'riduri', 'reface', 'cel mai bun', 'elasticit', 'dureri'], ['piele', 'riduri', 'articula']);
