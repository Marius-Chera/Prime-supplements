import { aplica } from './_rep-lib.mjs';
const V = '<a href="https://pubmed.ncbi.nlm.nih.gov/8929583/" rel="noopener">';
const T = '<a href="https://pubmed.ncbi.nlm.nih.gov/26439785/" rel="noopener">';
aplica(process.argv[2], [
  // 1. intro: studiile cu link + nota „Cine scrie”
  ['Mai jos vezi ce au găsit cercetătorii, ce limite au studiile și cum alegi varianta simplă.</p>\n',
   `Mai jos vezi ce au găsit cercetătorii (${V}1996</a>, ${T}2016</a>), ce limite au studiile și cum alegi varianta simplă.</p>\n<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde creatina despre care vorbim. Avem un interes în subiect, așa că afirmațiile despre ingrediente au sursa lângă ele.</em></p>\n`],
  // 2. paragraful despre titlul din 1996: mai scurt, cu link
  ['<p>Întrebarea apare pentru că în 1996 s-a publicat un studiu cu un titlu care sperie: „Caffeine counteracts the ergogenic action of muscle creatine loading”. Titlul se referă însă la o situație foarte precisă, pe care o descriem în secțiunea următoare. Pentru uz zilnic, cu 3–5 g de creatină și o cafea obișnuită, dovezile directe sunt puține și nu permit o regulă fermă în nicio direcție.</p>',
   `<p>Întrebarea vine din titlul unui studiu din 1996, „Caffeine counteracts the ergogenic action of muscle creatine loading” (${V}Vandenberghe și colab., 1996</a>), care descrie o schemă precisă, cu doze mari. Pentru 3–5 g de creatină și o cafea obișnuită, dovezile directe sunt puține și nu permit o regulă fermă.</p>`],
  // 3. primul paragraf din „Ce spun studiile”: cu linkuri
  ['<p>Două studii pe oameni au pus creatina și cofeina în aceeași schemă',
   `<p>Două studii pe oameni (${V}1996</a> și ${T}2016</a>) au pus creatina și cofeina în aceeași schemă`],
  // 4. concluzia studiului din 2016: mai scurtă, cu link
  ['<p>Studiul nu a găsit deci niciun semn că cafeaua anulează creatina, dar nici nu a găsit un câștig al creatinei față de placebo în acest test pe 5 zile, așa că nu poate confirma sau infirma nici rezultatul din 1996. Autorii au testat tot o încărcare, nu doza zilnică de 3–5 g.</p>',
   `<p>Studiul ${T}Trexler și colab., 2016</a> nu a găsit semne că cafeaua anulează creatina, dar nici un câștig al creatinei față de placebo în cele 5 zile, deci nu confirmă și nu infirmă rezultatul din 1996; a testat tot o încărcare, nu doza zilnică de 3–5 g.</p>`],
  // 5. Obiecții: paragraf de deschidere, prima obiecție (repetă secțiunea de studii) scoasă
  ['<h2 id="obiectii">Obiecții frecvente</h2>\n<h3>„Dacă am citit că cofeina anulează creatina, nu are rost să o iau?”</h3>\n<p>Are rost să citești întreg contextul: rezultatul din 1996 a venit de la nouă persoane, cu doze mari de creatină și de cofeină, iar un studiu mai mare din 2016 nu l-a confirmat. Nu putem spune că problema nu există, dar nici că ea se aplică la o porție de 5 g și o cafea.</p>',
   '<h2 id="obiectii">Obiecții frecvente</h2>\n<p>Cele mai dese obiecții despre creatină și cafea țin de temperatura băuturii, de hidratare și de alte surse de cofeină. Răspunsurile pornesc de la eticheta produsului și de la lucrările citate mai sus, fără reguli pe care dovezile nu le susțin.</p>'],
  // 6. FAQ: interval fără „studii” nelegate
  ['<p>Nu există un interval stabilit de reglementări sau de studii. Dacă vrei',
   '<p>Nu există un interval stabilit oficial. Dacă vrei'],
  // 7. FAQ duplicat cu prima întrebare: scos
  [`<h3>Cafeaua anulează efectul creatinei?</h3>\n<p>Un studiu pe nouă bărbați a găsit că 5 mg de cofeină pe kg au anulat câștigul de la încărcarea cu creatină (${V}Vandenberghe și colab., 1996</a>), dar un studiu pe 54 de bărbați nu a găsit nicio diferență între grupuri (${T}Trexler și colab., 2016</a>). Nu există deocamdată un răspuns ferm.</p>\n`, ''],
  // 9. lista de utilizare: punctul despre durata tubului scos (lungime)
  ['  <li>\n<strong>Cât ține tubul:</strong> 60 de zile la 5 g pe zi pentru tubul de 300 g și 100 de zile pentru cel de 500 g (la 3 g pe zi: 100, respectiv aproximativ 166 de zile).</li>\n', ''],
  // 8. dată la vedere înainte de Surse
  ['<h2 id="surse">Surse</h2>', '<p><em>Articol verificat pe 13 decembrie 2026.</em></p>\n\n<h2 id="surse">Surse</h2>'],
]);
