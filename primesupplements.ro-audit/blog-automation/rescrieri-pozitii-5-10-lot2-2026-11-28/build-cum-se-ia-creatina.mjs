// Rescrierea articolului cum-se-ia-creatina (28.11.2026), lotul 2 pozițiile 5–10 → top 3.
// Search Console 29.10–25.11: 1.109 afișări, poziția 7,2, 2 clicuri. Căutări: „cate grame de creatina se ia pe kg” (19, 6,9),
// „cum se ia creatina” (15, 11,6), „cate grame de creatina se ia pe zi” (10, 32,2), „cum se bea creatina” (3, 10,3),
// „cata creatina se ia pe zi” (3, 17,3), „creatina plic” (2, 10,5). Intenția = DOZA; momentul zilei rămâne la
// cand-se-ia-creatina-inainte-sau-dupa-antrenament (aici doar un paragraf + link).
// Fapte de produs: corpul vechi + /products/<handle>.js (creatina-creapure, creatina-monohidrat-micronized-300g-fara-aroma,
// creatine-ready-to-go-plicuri-prime-supplements), citite pe 28.11.
// Studii verificate cu esummary + efetch pe 28.11: 8828669, 33557850, 28615996, 21399917.
// Atenție: rezumatul Kreider 2017 (28615996) NU conține cifrele 0,3 g/kg (încărcare) și 0,03 g/kg (menținere) – nu le atribuim.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, A, REG_SRC, productBox, table, build } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const MICRO = { handle: 'creatina-monohidrat-micronized-300g-fara-aroma', title: 'Creatină monohidrată micronizată fără aromă, 300 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINE300g1.jpg?v=1794828954' };
const RTG = { handle: 'creatine-ready-to-go-plicuri-prime-supplements', title: 'Creatină Ready To Go – plicuri efervescente 10 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINEBLUE1.jpg?v=1794828957' };

const CLAIM = 'Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate. Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină.';

const META = {
  handle: 'cum-se-ia-creatina',
  id: 'gid://shopify/Article/1024181174647',
  title: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina',
  seoTitle: 'Câte grame de creatină pe zi și pe kg: tabel și mod de luat',
  seoDesc: 'Câte grame de creatină pe zi: 3–5 g de obicei, cu încărcare opțională după formula kg/3. Tabel pe kg pentru 50–100 kg, cum o amesteci și plicul de 5 g.',
  summary: 'Câte grame de creatină pe zi: de obicei 3–5 g, în fiecare zi. Faza de încărcare este opțională; pe eticheta pudrei micronizate se calculează ca greutatea corporală împărțită la 3, în primele 5–15 zile. O amesteci în apă sau în shake-ul proteic, iar plicul Ready To Go se dizolvă în 200–300 ml de apă.',
  keyword: 'cate grame de creatina pe zi',
  imageAlt: 'Borcan de sticlă cu pudră albă și linguriță de măsură plină, lângă un carnet deschis și o ganteră',
};

const SHORT = [
  `Doza uzuală este de 3–5 g de creatină pe zi, luată zilnic, inclusiv în zilele fără antrenament (${pubmed('33557850', 'Antonio și colab., 2021')}).`,
  'Faza de încărcare este opțională: pe eticheta pudrei micronizate, grame pe zi = greutatea (kg) / 3, în primele 5–15 zile.',
  `Cu 3 g pe zi ajungi la aceeași rezervă de creatină în mușchi ca după încărcare, doar mai încet, în circa 28 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}).`,
  `${CLAIM} Mențiunea se referă la adulții care efectuează exerciții fizice de mare intensitate.`,
];

const BODY = `<p><strong>Câte grame de creatină pe zi: de obicei 3–5 g, luate în fiecare zi, inclusiv în zilele fără antrenament.</strong> Faza de încărcare este opțională. Dacă o faci, pe eticheta pudrei micronizate cantitatea se calculează după greutate: kilogramele tale împărțite la 3, adică aproximativ 20 g pe zi la 60 kg, timp de 5–15 zile. Mai jos ai tabelul pe kilogram, cum se bea creatina și doza pentru pudră și plic.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#cate-grame-pe-zi">Câte grame de creatină pe zi</a></li>
  <li><a href="#tabel-pe-kg">Câte grame de creatină pe kg: tabel după greutate</a></li>
  <li><a href="#faza-de-incarcare">Faza de încărcare sau 3–5 g de la început</a></li>
  <li><a href="#cum-se-bea">Cum se bea creatina</a></li>
  <li><a href="#doza-pe-produs">Doza pe produs: pudră sau plic</a></li>
  <li><a href="#ora">Contează ora la care o iei?</a></li>
  <li><a href="#cine-are-grija">Cine are grijă la doză</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="cate-grame-pe-zi">Câte grame de creatină pe zi</h2>
<p>Creatina se ia zilnic, în doză mică și constantă. Pentru majoritatea adulților care se antrenează, asta înseamnă 3–5 g pe zi. O recenzie scrisă de cercetători din Societatea Internațională de Nutriție Sportivă numește dozele recomandate „3–5 g pe zi sau 0,1 g pe kilogram corp pe zi” și notează că, la aceste doze, creatina este relativ bine tolerată (${pubmed('33557850', 'Antonio și colab., 2021')}). Calculul pe kilogram poate da mai mult de 5 g; și atunci urmezi eticheta produsului.</p>
<p>Pragul care contează pentru mențiunea de sănătate este de 3 g pe zi. ${CLAIM} Mențiunea se referă la adulții care efectuează exerciții fizice de mare intensitate și este autorizată prin ${REG}.</p>
<p>Peste 5 g pe zi iei doar dacă eticheta produsului o permite, de exemplu în faza de încărcare a pudrei micronizate. Contează mai mult să nu sari zile decât ora la care o iei.</p>

<h2 id="tabel-pe-kg">Câte grame de creatină pe kg: tabel după greutate</h2>
<p>Tabelul aplică formula de încărcare de pe eticheta pudrei micronizate, greutatea / 3, limitată la maximul de pe etichetă, 3 măsuri (30 g) pe zi (calcul aproximativ, rotunjit; ½ măsură = 5 g). După încărcare sau fără ea, menținerea rămâne 3–5 g pe zi, ca pe etichete.</p>
${table(['Greutatea', 'Încărcare (kg / 3), 5–15 zile', 'Menținere, ca pe etichete'], [
  ['50 kg', 'aproximativ 17 g (circa 1¾ măsuri)', '3–5 g pe zi'],
  ['60 kg', '20 g (2 măsuri)', '3–5 g pe zi'],
  ['70 kg', 'aproximativ 23 g (circa 2¼ măsuri)', '3–5 g pe zi'],
  ['80 kg', 'aproximativ 27 g (circa 2¾ măsuri)', '3–5 g pe zi'],
  ['90 kg', '30 g (3 măsuri)', '3–5 g pe zi'],
  ['100 kg', '30 g (3 măsuri, maximul de pe etichetă)', '3–5 g pe zi'],
])}
<p>Coloana de încărcare se aplică doar pudrei micronizate și doar dacă alegi să faci încărcare. La creatina Creapure® doza rămâne 3–5 g pe zi, iar la plicuri un plic pe zi.</p>
<p>Exemplu: la 75 kg, încărcarea dă 75 / 3 = 25 g pe zi (2½ măsuri, în 3–4 porții); după 5–15 zile treci la ½–1½ măsuri pe zi, cum scrie pe etichetă.</p>

<h2 id="faza-de-incarcare">Faza de încărcare sau 3–5 g de la început</h2>
<p>Ambele variante duc la același rezultat; diferă doar viteza. Un studiu pe 31 de bărbați a arătat că 20 g pe zi timp de 6 zile au crescut creatina totală din mușchi cu aproximativ 20%, iar 2 g pe zi au menținut-o apoi încă 30 de zile. Cu 3 g pe zi, aceeași creștere de circa 20% a apărut treptat, în 28 de zile (${pubmed('8828669', 'Hultman și colab., 1996')}).</p>
<p>Cu sportivii cu care lucrăm pornim de obicei direct cu 3–5 g pe zi; încărcarea o păstrăm pentru situațiile în care contează câteva săptămâni câștigate.</p>
<p>Dacă alegi încărcarea, împarte cantitatea în porții de aproximativ 5 g pe zi. Formula completă, cu exemple pe măsuri, este în articolul despre <a href="/blogs/news/faza-de-incarcare-creatina-formula-eticheta">faza de încărcare cu creatină și formula de pe etichetă</a>.</p>

${productBox(CREA, 'Un singur ingredient, creatină monohidrată (Creapure®). Doza zilnică recomandată: 3–5 g; tub de 300 g (60 de porții) sau 500 g (100 de porții).', 'Vezi creatina Creapure®')}

<h2 id="cum-se-bea">Cum se bea creatina</h2>
<p>Creatina fără aromă nu are gust pronunțat, așa că o pui în apă sau în shake. Pașii de pe etichete:</p>
<ol>
  <li>Măsori porția: 5 g = ½ măsură la pudra micronizată; la 3 g, puțin peste un sfert de măsură.</li>
  <li>O pui în 300–500 ml de apă, cum indică pictogramele de pe tubul micronizat, sau direct în shake-ul proteic.</li>
  <li>Agiți bine în shaker și bei imediat, înainte să se depună pudra pe fund.</li>
  <li>Pe durata utilizării bei suficiente lichide pe parcursul zilei, cum scrie pe tubul de Creapure®.</li>
</ol>
<p>Pentru alte combinații citește <a href="/blogs/news/cu-ce-se-combina-creatina">cu ce se combină creatina</a>. Despre apă și cât să bei, avem un ghid separat: <a href="/blogs/news/creatina-si-retentia-de-apa">creatina și retenția de apă</a>.</p>
<h2 id="doza-pe-produs">Doza pe produs: pudră sau plic</h2>
<p>Doza corectă este cea de pe eticheta produsului pe care îl ai. Iată ce scrie pe fiecare dintre cele trei creatine Prime Supplements:</p>
${table(['Produs', 'O porție', 'Doza de pe etichetă', 'Cât ține'], [
  ['<a href="/products/creatina-creapure">Creatină Creapure®</a> (300 g sau 500 g)', '5 g de pulbere', '3–5 g de creatină pe zi', '60 sau 100 de porții de 5 g'],
  ['<a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">Creatină micronizată fără aromă</a> (300 g)', '5 g = ½ măsură (5000 mg)', 'încărcare 1½–3 măsuri pe zi (5–15 zile), menținere ½–1½ măsuri pe zi (6–8 săptămâni)', '60 de porții de 5 g'],
  ['<a href="/products/creatine-ready-to-go-plicuri-prime-supplements">Creatine Ready To Go</a> (plic de 10 g)', '1 plic = 5000 mg de creatină monohidrată + 200 mg de vitamina C', '1 plic pe zi, în 200–300 ml de apă', '25 de plicuri'],
])}
<h3>Creatina la plic</h3>
<p>Plicul Ready To Go are deja porția măsurată: 5 g de creatină monohidrată într-un plic de 10 g, cu formulă efervescentă. Îl dizolvi în 200–300 ml de apă și îl bei imediat. Spre deosebire de pudre, plicul conține și maltodextrină, îndulcitori și arome.</p>
<p>Iei și un pre-workout cu creatină, de exemplu <a href="/products/nitrox-no-stim">Nitrox No-Stim</a> (2200 mg de creatină monohidrată per porție de 22 g)? Aduni cantitățile și nu depășești doza zilnică recomandată.</p>

${productBox(RTG, '5000 mg de creatină monohidrată într-un plic de 10 g, un plic pe zi în 200–300 ml de apă; arome Blue Moon și Pink Madness.', 'Vezi plicurile Ready To Go')}

<h2 id="ora">Contează ora la care o iei?</h2>
<p>Mai puțin decât doza zilnică. Pe tuburi nu este indicat un moment anume, iar pe cutia de plicuri scrie cu 30–60 de minute înainte de antrenament. Dacă vrei comparația înainte sau după antrenament, dimineața sau seara, o găsești în articolul <a href="/blogs/news/cand-se-ia-creatina-inainte-sau-dupa-antrenament">când se ia creatina: înainte sau după antrenament</a>.</p>

<h2 id="cine-are-grija">Cine are grijă la doză</h2>
<p>Poziția oficială a Societății Internaționale de Nutriție Sportivă spune că suplimentarea pe termen scurt și lung, până la 30 g pe zi timp de 5 ani, a fost sigură și bine tolerată la persoane sănătoase (${pubmed('28615996', 'Kreider și colab., 2017')}). Asta nu înseamnă că îți trebuie mai mult de 3–5 g.</p>
<p>O recenzie despre siguranță arată că ficatul și rinichii nu și-au modificat funcția la persoane sănătoase, chiar după luni de creatină, dar recomandă ca dozele peste 3–5 g pe zi să fie evitate de cei cu boală de rinichi sau cu risc pentru ea (diabet, tensiune mare) (${pubmed('21399917', 'Kim și colab., 2011')}).</p>
<p>Etichetele nu recomandă creatina sub 18 ani, în sarcină sau în alăptare; dacă ai o afecțiune sau un tratament, întreabă medicul. Vezi și <a href="/blogs/news/creatina-contraindicatii-cine-nu-o-ia">contraindicațiile creatinei</a>.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Câte grame de creatină se iau pe zi?</h3>
<p>De obicei 3–5 g pe zi, în fiecare zi. Pragul din mențiunea de sănătate autorizată în UE este de 3 g pe zi. Peste 5 g iei doar dacă eticheta produsului tău o prevede, de exemplu în faza de încărcare.</p>
<h3>Câte grame de creatină se iau pe kg?</h3>
<p>Pe kilogram se calculează doar faza de încărcare: eticheta pudrei micronizate folosește greutatea împărțită la 3, adică aproximativ 27 g pe zi la 80 kg, timp de 5–15 zile, cel mult 30 g. Menținerea rămâne 3–5 g pe zi, indiferent de greutate.</p>
<h3>Cum se bea creatina?</h3>
<p>Amesteci porția de 5 g în 300–500 ml de apă sau în shake-ul proteic, agiți și bei imediat. Plicul Ready To Go se dizolvă în 200–300 ml de apă.</p>
<h3>Trebuie să fac faza de încărcare?</h3>
<p>Nu. Cu 3–5 g pe zi rezerva din mușchi se umple oricum, doar mai încet, în aproximativ 4 săptămâni în loc de una.</p>
<h3>Iau creatina și în zilele fără antrenament?</h3>
<p>Da. Condiția mențiunii este consumul zilnic de 3 g, iar porția din zilele libere menține rezerva plină.</p>


<p>Toate formatele găsești în colecția <a href="/collections/creatina">creatină</a>.</p>`;

const SOURCES = [
  { cite: 'Hultman E, Söderlund K, Timmons JA și colab. Muscle creatine loading in men. J Appl Physiol (1985). 1996;81(1):232-7.', pmid: '8828669', doi: '10.1152/jappl.1996.81.1.232' },
  { cite: 'Antonio J, Candow DG, Forbes SC și colab. Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show? J Int Soc Sports Nutr. 2021;18(1):13.', pmid: '33557850', doi: '10.1186/s12970-021-00412-w' },
  { cite: 'Kreider RB, Kalman DS, Antonio J și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', pmid: '28615996', doi: '10.1186/s12970-017-0173-z' },
  { cite: 'Kim HJ, Kim CK, Carpentier A, Poortmans JR. Studies on the safety of creatine supplementation. Amino Acids. 2011;40(5):1409-18.', pmid: '21399917', doi: '10.1007/s00726-011-0878-2' },
  REG_SRC,
];

const RELATED = [
  { handle: 'faza-de-incarcare-creatina-formula-eticheta', title: 'Faza de încărcare cu creatină: formula de pe etichetă', img: A + 'blog-faza-de-incarcare-creatina-formula-eticheta.jpg?v=1792383106', summary: 'Formula greutate / 3, pe măsuri, și cât durează încărcarea și menținerea.' },
  { handle: 'cand-se-ia-creatina-inainte-sau-dupa-antrenament', title: 'Când se ia creatina: înainte sau după antrenament?', img: A + 'blog-cand-se-ia-creatina-inainte-sau-dupa-antrenament.jpg?v=1792296840', summary: 'Înainte sau după sală, dimineața sau seara: ce contează la momentul zilei.' },
  { handle: 'creatina-si-retentia-de-apa', title: 'Creatina și retenția de apă: cum te hidratezi corect', img: A + 'blog-creatine-monohydrate-creatina-monohidrat-micronized-300g-fara-1775730078786.png?v=1776334804', summary: 'Cât bei pe zi când iei creatină și ce înseamnă apa din mușchi.' },
];

build(dir, META, SHORT, BODY, SOURCES, RELATED, ['slab', 'ard', 'energ', 'recuper', 'refacer', 'perform', 'imunit', 'furnizor', 'previn']);
