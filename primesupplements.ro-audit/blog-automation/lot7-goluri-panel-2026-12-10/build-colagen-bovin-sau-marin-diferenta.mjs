// Lotul 7, extinderea din 10.12.2026, nr. 26: „colagen bovin sau marin” (sugestii Google România).
// Verificare dublură (10.12): colagen-hidrolizat-lichid-ce-este-cum-se-ia pomenește sursa într-un singur rând de tabel („bovină, porcină
//   sau marină”); vitamina-c-colagenul-rolul-piele-articulatii nu o atinge. Fără dublură. Aici: doar sursa (bovin / marin), ce diferă,
//   absorbție, alergii, cum citești sursa pe etichetă. Nr. 13 (suplimente-pentru-articulatii-la-sala) e nepublicat → fără link.
// Produs pe care NU îl vindem (colagen marin): descris neutru, fără mărci; spus limpede că al nostru e bovin.
// Fapte de produs: complete-collagen (ACTIVE, stoc 13), Admin API doar citire, 10.12.2026: „Sursa colagenului: bovină (peptide de colagen
//   hidrolizat Peptan, 40% din formulă)”; 6 g la 15 ml pe zi; 500 ml ≈ 33 de doze; pagina spune că nu e potrivit dacă eviți ingredientele
//   de origine animală. Pagina NU declară tipul de colagen (I, II, III) și nici partea animalului (piele, oase) → nu le afirmăm.
// Mențiuni: colagenul nu are niciuna, indiferent de sursă.
// Studii verificate azi, 10.12.2026 (esummary + rezumat efetch): 39149544 (Virgilio 2024: pește, porc, bovine; absorbție comparabilă;
//   autori angajați ai unui producător de colagen), 31703345 (León-López 2019: surse, 3–6 kDa), 10984381 (Sakaguchi 2000: 3 din 10 pacienți
//   alergici la pește aveau IgE la gelatina de pește; reactivitate încrucișată mică pește–bovine; colagen de tip I în ambele),
//   27236375 (Kobayashi 2016: colagenul, al doilea alergen din pește; reactivitatea rămâne după încălzire), 16076145 (Iwai 2005: gelatină
//   hidrolizată din piele de porc și din pui, după 12 ore de post, vârf la 1–2 ore).
// Reg. 1169/2011, anexa II: peștele și produsele derivate sunt alergeni care se evidențiază în lista de ingrediente.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'complete-collagen', title: 'Colagen hidrolizat lichid Complete Collagen – 500 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECOMPLETECOLLAGEN_500ml_front.jpg?v=1794828862' };

const SHORT = shortBox([
  'Colagenul bovin vine din vite, cel marin din pește. După hidroliză, ambele sunt peptide de colagen care se dizolvă în apă.',
  `Un studiu care le-a comparat direct a găsit o absorbție comparabilă (${pubmed('39149544', 'Virgilio și colab., 2024')}); nu există dovezi că una dintre surse e superioară.`,
  'Diferența care contează practic: alergia la pește și ce eviți din alimentație.',
  'Complete Collagen de la Prime Supplements este colagen bovin: 6 g de colagen hidrolizat în 15 ml pe zi. Nu vindem colagen marin.',
]);

const BODY = `<p><strong>Colagenul bovin provine din vite, iar cel marin din pește; după hidroliză, amândouă ajung peptide mici de colagen. Singurul studiu găsit care le compară direct a măsurat o absorbție comparabilă, deci nu poți spune că una dintre surse e mai bună. Alegi după alergii (peștele este alergen), după ce eviți din alimentație și după gramele de colagen de pe etichetă.</strong> Comparația directă: ${pubmed('39149544', 'Virgilio și colab., 2024')}.</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu. Vindem un singur colagen, de origine bovină; nu vindem colagen marin. Exemplele cu cifre folosesc produsul nostru, pentru că îi cunoaștem eticheta; aceleași verificări le poți face pe orice colagen.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Colagen bovin sau marin: răspunsul scurt</a></li>
  <li><a href="#diferente">Ce diferă între colagenul bovin și cel marin</a></li>
  <li><a href="#absorbtie">Se absoarbe colagenul marin mai bine?</a></li>
  <li><a href="#alergii">Alergii: unde sursa chiar contează</a></li>
  <li><a href="#eticheta">Cum citești sursa pe etichetă</a></li>
  <li><a href="#cum-alegi">Cum alegi, pe situații</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Colagen bovin sau marin: răspunsul scurt</h2>
<p>Între colagen bovin și colagen marin alegi după ce poți și ce vrei să mănânci, nu după o superioritate dovedită: comparația directă nu arată un câștigător.</p>
<p>Ambele se vând de obicei ca hidrolizat de colagen, adică peptide cu greutate moleculară mică, de 3–6 kDa, obținute cu enzime (${pubmed('31703345', 'León-López și colab., 2019')}). Ce este colagenul hidrolizat și cum îl alegi am explicat în ghidul <a href="/blogs/news/colagen-hidrolizat-lichid-ce-este-cum-se-ia">Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia</a>.</p>
<p>Un lucru nu depinde de sursă: în UE, colagenul nu are nicio mențiune de sănătate autorizată în ${REG}. Nici colagenul bovin, nici cel marin nu au voie să promită un efect.</p>

${productBox(P, 'Colagen hidrolizat lichid din gama Prime Health, de origine bovină: 6 g de peptide din colagen bovin Peptan în doza zilnică de 15 ml, îndulcit cu stevie.', 'Vezi Complete Collagen')}

<h2 id="diferente">Ce diferă între colagenul bovin și cel marin</h2>
<p>Diferă animalul din care provine materia primă și, de aici, cui i se potrivește; ingredientul final este în ambele cazuri colagen hidrolizat.</p>
${table(['Criteriu', 'Colagen bovin', 'Colagen marin'], [
  ['De unde vine', 'din vite', 'din pește: piele, solzi, oase'],
  ['Cum apare pe etichetă', '„colagen bovin”, „peptide din colagen bovin”', '„colagen marin”, „colagen din pește”'],
  ['Alergen de declarat în UE', 'vita nu este pe lista alergenilor', 'da, peștele se evidențiază în lista de ingrediente'],
  ['Cui nu i se potrivește', 'celor care nu mănâncă vită sau produse animale', 'celor alergici la pește sau care nu mănâncă pește'],
  ['Mențiuni de sănătate în UE', 'niciuna', 'niciuna'],
])}
<p>O recenzie despre colagenul hidrolizat notează că tipul și sursa de extracție influențează proprietăți ca greutatea moleculară a peptidelor și solubilitatea (${pubmed('31703345', 'León-López și colab., 2019')}). Sunt proprietăți tehnologice, nu efecte.</p>
<p>Despre „tipuri”: gelatina din bovine este formată în principal din colagen de tip I, iar carnea și pielea de pește conțin tot colagen de tip I (${pubmed('10984381', 'Sakaguchi și colab., 2000')}). Tipul scris pe o etichetă descrie materia primă. După hidroliză, în sticlă sau în pudră ai peptide, nu fibre de colagen.</p>

<h2 id="absorbtie">Se absoarbe colagenul marin mai bine?</h2>
<p>Nu există dovezi că se absoarbe mai bine: singura comparație directă găsită a măsurat valori comparabile în sânge după colagen din pește, din porc și din bovine.</p>
<p>Este un studiu randomizat, dublu-orb, încrucișat, pe voluntari sănătoși. Fiecare a primit o doză de colagen hidrolizat din pește, din porc și din bovine, cel bovin în două greutăți moleculare (2.000 și 5.000 Da). Hidroxiprolina liberă din sânge a crescut comparabil după toate, iar autorii conchid că toate au dus la concentrații relevante, indiferent de sursă și de greutatea moleculară (${pubmed('39149544', 'Virgilio și colab., 2024')}).</p>
<p>Limitele lui: o singură doză, doar măsurători din sânge, iar o parte dintre autori lucrează pentru un producător de colagen.</p>
<p>Un studiu mai vechi a folosit gelatină hidrolizată din piele de porc și din pui: peptidele cu hidroxiprolină au apărut în sânge și au atins vârful la 1–2 ore (${pubmed('16076145', 'Iwai și colab., 2005')}). Concluzia practică: peptidele ajung în sânge din orice sursă obișnuită.</p>

<h2 id="alergii">Alergii: unde sursa chiar contează</h2>
<p>Alergia la pește este motivul cel mai serios pentru care alegi sursa cu atenție: colagenul din pește poate fi el însuși alergenul.</p>
<ul>
  <li><strong>Colagenul, al doilea alergen din pește.</strong> Alergenul principal din pește este parvalbumina, iar colagenul a fost identificat ca al doilea. Reactivitatea serului pacienților la colagenul de pește s-a păstrat și după încălzire puternică (${pubmed('27236375', 'Kobayashi și colab., 2016')}).</li>
  <li><strong>Nu toți alergicii reacționează.</strong> Într-un studiu, 3 din 10 pacienți cu alergie la pește aveau anticorpi IgE față de gelatina de pește (${pubmed('10984381', 'Sakaguchi și colab., 2000')}). Nu ai de unde ști dinainte în ce grup ești.</li>
  <li><strong>Pește și bovine, reacții diferite.</strong> Aceeași lucrare a găsit o reactivitate încrucișată mică între gelatina de pește și cea bovină. Alergia la gelatina bovină există și ea, cum notează autorii.</li>
</ul>
<p>În UE, peștele și produsele derivate fac parte dintre alergenii care se evidențiază în lista de ingrediente (${REG1169}, anexa II). Dacă ai alergie la pește, citești lista de fiecare dată și întrebi medicul alergolog înainte de orice colagen marin. Dacă ai avut reacții la gelatină, întrebi medicul înainte de orice colagen.</p>

<h2 id="eticheta">Cum citești sursa pe etichetă</h2>
<p>Sursa colagenului trebuie să reiasă din lista de ingrediente: cauți cuvântul „bovin”, „marin” sau „pește” lângă cuvântul „colagen”. Dacă lipsește, întrebi vânzătorul înainte să cumperi.</p>
${table(['Ce verifici', 'De ce', 'La Complete Collagen'], [
  ['Sursa', 'alergii și alimentație', 'bovină: peptide din colagen bovin hidrolizat Peptan'],
  ['Grame de colagen pe doza zilnică', 'singura cifră comparabilă între produse', '6 g la 15 ml'],
  ['Tipul de colagen (I, II, III)', 'descrie materia primă', 'nu este declarat pe pagina produsului'],
  ['Restul ingredientelor', 'alte posibile alergii', 'extracte apoase din 8 plante, aloe, vitamina C, stevie, conservanți'],
  ['Atenționări', 'cine întreabă întâi', 'alergii la ingrediente; sarcină și alăptare, cu sfatul unui specialist'],
])}
<p><a href="/products/complete-collagen">Complete Collagen</a> se ia câte 15 ml pe zi, simplu sau diluat într-un pahar de apă, de preferat pe stomacul gol. Sticla de 500 ml are aproximativ 33 de doze.</p>
<p>Cele 6 g se adună la proteina zilei; vezi ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>. Despre vitamina C am scris în <a href="/blogs/news/vitamina-c-colagenul-rolul-piele-articulatii">Vitamina C și colagenul</a>.</p>

<h2 id="cum-alegi">Cum alegi, pe situații</h2>
<p>Alegi sursa după restricțiile tale, apoi compari gramele de colagen pe zi.</p>
${table(['Situația ta', 'Ce alegi', 'De ce'], [
  ['Ai alergie la pește', 'bovin, după ce întrebi medicul', 'colagenul din pește poate fi alergen'],
  ['Nu mănânci vită sau porc', 'marin', 'provine din pește'],
  ['Nu ai restricții', 'oricare; compari gramele de colagen pe doză', 'absorbția măsurată a fost comparabilă'],
  ['Eviți orice ingredient de origine animală', 'niciunul', 'colagenul vine doar din surse animale'],
  ['Ești însărcinată sau alăptezi', 'niciunul fără sfatul unui specialist', 'atenționarea de pe eticheta noastră'],
])}
<p>La Prime Supplements găsești doar varianta bovină, lichidă; unui colagen marin îi aplici aceleași verificări.</p>

${productBox(P, 'Sticlă de 500 ml, aproximativ 33 de doze de 15 ml, cu 6 g de colagen hidrolizat bovin pe doză. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă Complete Collagen')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Colagen bovin sau marin?</h3>
<p>Nu există un câștigător dovedit. Un studiu care le-a comparat direct a găsit o absorbție comparabilă (${pubmed('39149544', 'Virgilio și colab., 2024')}). Alegi după alergii, după ce eviți din alimentație și după gramele de colagen pe doză.</p>
<h3>Care e diferența dintre colagenul bovin și cel marin?</h3>
<p>Sursa: vite, respectiv pește. După hidroliză, ambele sunt peptide de colagen care se dizolvă în apă. Diferențele practice țin de alergii și de alimentație.</p>
<h3>Colagenul marin se absoarbe mai bine decât cel bovin?</h3>
<p>Nu există dovezi pentru asta. Colagenul hidrolizat din pește, din porc și din bovine a dus la valori comparabile de hidroxiprolină în sânge într-un studiu încrucișat (${pubmed('39149544', 'Virgilio și colab., 2024')}).</p>
<h3>Pot lua colagen marin dacă sunt alergic la pește?</h3>
<p>Nu fără medicul alergolog. Colagenul este al doilea alergen identificat în pește, iar reactivitatea lui rezistă la încălzire (${pubmed('27236375', 'Kobayashi și colab., 2016')}).</p>
<h3>Ce fel de colagen este Complete Collagen?</h3>
<p>Colagen bovin hidrolizat, sub formă de peptide Peptan, 6 g în doza zilnică de 15 ml. Pagina produsului nu declară tipul de colagen. Prime Supplements nu vinde colagen marin.</p>
<h3>Există colagen vegan?</h3>
<p>Colagenul este o proteină animală, deci nu vine din plante. Produsele „pentru colagen” fără ingrediente animale conțin alte substanțe, de exemplu vitamina C, nu colagen.</p>

<p>Alte produse din aceeași gamă găsești în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = sources([
  src('Virgilio N și colab. Absorption of bioactive peptides following collagen hydrolysate intake: a randomized, double-blind crossover study in healthy individuals. Front Nutr. 2024;11:1416643.', '39149544', '10.3389/fnut.2024.1416643'),
  src('León-López A și colab. Hydrolyzed Collagen-Sources and Applications. Molecules. 2019;24(22):4031.', '31703345', '10.3390/molecules24224031'),
  src('Sakaguchi M și colab. IgE antibody to fish gelatin (type I collagen) in patients with fish allergy. J Allergy Clin Immunol. 2000;106(3):579-84.', '10984381', '10.1067/mai.2000.108499'),
  src('Kobayashi Y și colab. Allergy to fish collagen: Thermostability of collagen and IgE reactivity of patients\' sera with extracts of 11 species of bony and cartilaginous fish. Allergol Int. 2016;65(4):450-458.', '27236375', '10.1016/j.alit.2016.04.012'),
  src('Iwai K și colab. Identification of food-derived collagen peptides in human blood after oral ingestion of gelatin hydrolysates. J Agric Food Chem. 2005;53(16):6531-6.', '16076145', '10.1021/jf050206p'),
  SRC_REG432,
  'Regulamentul (UE) nr. 1169/2011 privind informarea consumatorilor cu privire la produsele alimentare (anexa II, substanțe care provoacă alergii sau intoleranțe). <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" rel="noopener">EUR-Lex</a>',
]);

const RELATED = related([
  { handle: 'colagen-hidrolizat-lichid-ce-este-cum-se-ia', title: 'Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-complete-collagen-2.jpg?v=1795895521', summary: 'Ce este colagenul hidrolizat și ce verifici pe etichetă.' },
  { handle: 'vitamina-c-colagenul-rolul-piele-articulatii', title: 'Vitamina C și colagenul: ce spune UE și ce arată studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-vitamina-c-colagenul-rolul-piele-articulatii-din-sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-2.jpg?v=1796101418', summary: 'Mențiunea autorizată a vitaminei C și limitele dovezilor.' },
]);

const META = {
  handle: 'colagen-bovin-sau-marin-diferenta',
  title: 'Colagen bovin sau marin: diferența și cum alegi sursa',
  seoTitle: 'Colagen bovin sau marin: diferența și cum alegi',
  seoDesc: 'Colagen bovin sau marin: din ce provine fiecare, ce arată studiile despre absorbție, când contează alergia la pește și cum citești sursa pe etichetă.',
  summary: 'Colagenul bovin provine din vite, iar cel marin din pește; după hidroliză, amândouă sunt peptide de colagen. Un studiu care le compară direct a găsit o absorbție comparabilă, deci alegi după alergii, alimentație și gramele de colagen de pe etichetă. Complete Collagen de la Prime Supplements este colagen bovin.',
  keyword: 'colagen bovin sau marin',
  tags: ['Colagen', 'hub:prime-health', 'intent:comparatie:colagen-bovin-sau-marin'],
  imageAlt: '',
  intrebariRadar: ['Colagen bovin sau marin?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['întinerește', 'riduri', 'reface', 'cel mai bun', 'elasticit', 'dureri'], ['piele', 'riduri', 'articula']);
