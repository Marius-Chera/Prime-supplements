# Brief – lotul 7 (10.12.2026): articole pentru golurile din afara panelului Radar AI

Aprobat de Marius pe 10.12.2026 („Da, ambele”). Analiza: `../../seo/RADAR-AI-GOLURI-PANEL-2026-12-10.md`.

Regulile de scriere sunt EXACT cele din `../lot5-radar-ai-2026-12-07/BRIEF.md`. Citește-l întreg înainte de orice și respectă-l cuvânt cu cuvânt (structură, reguli de la proprietar, de unde iei faptele, unelte, raportul final). Diferențe pentru lotul 7:

- Lucrezi în ACEST folder (`lot7-goluri-panel-2026-12-10/`): aici stau `build-<handle>.mjs`, `<handle>.html`, `<handle>.meta.json`. `_sablon.mjs` e copiat aici; modelul de build rămâne `../lot4-articole-noi-2026-11-28/build-bcaa.mjs`, iar exemple recente sunt build-urile din `../lot6-radar-ai-panel-2026-12-07/`.
- Tema, handle-ul, cuvântul-cheie, întrebările pentru FAQ și produsele de legat sunt în tabelul de mai jos, la numărul primit în mesaj. Întrebările se pun EXACT, ca `<h3>` în FAQ, fiecare terminată cu semnul întrebării; adaugi 2–3 variante reale de căutare.
- Înainte de scris, caută articolele existente apropiate (`articles(first:10, query:"title:<cuvânt>*") { handle title isPublished }` și lista din `../lot5-…/`, `../lot6-…/`) și scrie din alt unghi; trimite cu link spre cele publicate, nu le repeta. Nu lega spre articole nepublicate (`isPublished:false`), cu excepția celor din loturile 5 și 6, care apar toate până pe 23.12.2026.
- NU publici, NU chemi nicio mutație, NU modifici alt fișier din repo, NU faci commit. Verifică înainte că handle-ul nu există.
- Un produs fără stoc (`totalInventory` 0) nu primește caseta de produs; îl poți pomeni cu link, fără „cumpără”.
- Dacă un fapt nu se poate verifica, nu îl inventa; scrie fără el sau oprește-te și spune de ce.
- „Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP)”; niciodată „majoritatea”, fără FSSC.
- **Poza principală:** nu alegi tu ambalajul produsului. Propui în raport un fișier din `../POZE-SEDINTE-FOTO.md` (nume `sedinta-foto-…`) potrivit temei și un text alternativ care descrie ce se vede; `imageAlt` rămâne `""` în META.

## Reguli suplimentare pe teme sensibile
- **Extracte din plante și enzime fără mențiuni autorizate (turmeric, silimarină, nattokinază):** nicio mențiune de sănătate, niciun „ajută la”, „susține ficatul”, „subțiază sângele”, „antiinflamator”. Articolul spune ce este ingredientul, din ce se obține, ce scrie pe eticheta noastră (cantitate pe capsulă, standardizare, mod de administrare, atenționări), cum citești o etichetă și când întrebi medicul sau farmacistul (tratamente, anticoagulante, sarcină, alăptare, intervenții chirurgicale). Studiile se pomenesc doar ca „s-a studiat…, rezultatele nu au dus la o mențiune autorizată în UE”, cu link PubMed.
- **Adolescenți:** ton prudent; mâncarea întâi; suplimentele doar cu acordul părinților și, la nevoie, al medicului; ce scrie pe etichetele noastre despre vârstă se citează exact (verifică pe fiecare produs; dacă eticheta spune „nu este recomandat sub 18 ani”, așa scrii). Fără pre-workout cu cafeină, fără arzătoare la minori.
- **Sporturi de luptă:** nimic despre scăderea rapidă în greutate, deshidratare, saună, diuretice pentru cântar. Doar alimentație, hidratare, proteine, creatină, carbohidrați.
- **Keto:** fără promisiuni de slăbire; doar ce conțin produsele (carbohidrați pe porție, de pe etichetă) și ce se potrivește cu un plan sărac în carbohidrați.
- **Somn și articulații:** doar mențiunile autorizate (magneziul contribuie la reducerea oboselii și extenuării și la funcționarea normală a sistemului nervos; vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a cartilajelor și oaselor). Nimic despre „somn mai bun”, „refacerea articulațiilor”, dureri.
- **Sporturi (alergare, ciclism, fotbal, box, CrossFit):** mențiuni autorizate utile: soluțiile de carbohidrați-electroliți (anduranță, absorbția apei), creatina (3 g/zi, eforturi scurte, repetate, de mare intensitate), proteinele (masa musculară), carbohidrații după efort intens (refacerea funcției musculare, 4 g/kg în primele 4–6 ore). Verifică formularea exactă în Reg. 432/2012 înainte de folosire.

## Cele 14 articole

| Nr. | Handle | Cuvânt-cheie | Întrebări obligatorii în FAQ | Produse de legat |
|---|---|---|---|---|
| 1 | `turmeric-cu-piperina-ce-este-cum-se-ia` | turmeric cu piperină | De ce se combină turmericul cu piperina? · Ce turmeric cu piperină recomanzi? | `turmeric-extract-80-caps` |
| 2 | `silimarina-prospect-mod-de-administrare-contraindicatii` | silimarină prospect, contraindicații | Silimarina: cum se ia și ce contraindicații are? · De unde cumpăr silimarină capsule? | `silimarina-80-caps` |
| 3 | `nattokinaza-ce-este-cum-se-ia` | nattokinază | Ce este nattokinaza? · De unde cumpăr nattokinază în România? | `enzima-nattokinaza-80-caps` |
| 4 | `unt-de-migdale-ce-contine-cum-il-alegi` | unt de migdale (și unt de caju) | Ce unt de migdale 100% natural recomanzi? · De unde cumpăr unt de migdale fără zahăr? · Unt de arahide sau unt de migdale: care e mai bun? | `unt-de-migdale`, `unt-de-caju` (verifică stocul), `unt-de-arahide` |
| 5 | `suplimente-pentru-alergatori-maraton` | suplimente pentru alergători, maraton, anduranță | Ce suplimente recomanzi pentru alergare și ciclism? · Se ia creatină înainte de alergare? · Ce electroliți iei după alergare? | Cluster Bomb, Potassium Complex, magneziu, Prime Whey, EAA |
| 6 | `suplimente-pentru-ciclism` | suplimente ciclism | Ce suplimente sunt utile la ciclism? · Ce bei pe bicicletă la ture lungi? | Cluster Bomb, Prime Creamy Rice / Instant Oat Cream, Potassium Complex, Prime Whey |
| 7 | `suplimente-pentru-fotbalisti` | suplimente pentru fotbaliști, creatină pentru fotbaliști | Ce suplimente recomanzi pentru fotbaliști? · Este bună creatina pentru fotbaliști? | creatina (Creapure, micronizată), Prime Whey, Cluster Bomb, magneziu |
| 8 | `suplimente-pentru-box-si-sporturi-de-lupta` | suplimente pentru box | Ce suplimente recomanzi pentru sporturi de luptă (box, MMA)? | Prime Whey / Pure Isolate, creatină, EAA, Cluster Bomb |
| 9 | `suplimente-pentru-crossfit` | suplimente CrossFit | Ce suplimente recomanzi pentru CrossFit? | creatină, Prime Whey, Cluster Bomb, pre-workout (Nitrox No-Stim, Combat Pro) |
| 10 | `suplimente-pentru-adolescenti-sportivi` | suplimente adolescenți sportivi | Ce suplimente poate lua un adolescent de 16–17 ani care merge la sală? | Prime Whey, cremă de orez/ovăz, unt de arahide (alimente); verifică atenționările de vârstă |
| 11 | `suplimente-in-dieta-keto` | suplimente în dieta keto | Ce suplimente sunt compatibile cu dieta keto? | Pure Isolate, creatină, EAA, electroliți (Potassium Complex, magneziu), unturi de nuci |
| 12 | `centura-de-culturism-cand-si-cum-se-foloseste` | centură culturism | Când se folosește centura de culturism la sală? · Ce centură de culturism recomanzi? · De unde cumpăr o centură de culturism din piele? | `centura-hardcore`, `prosop-negru` |
| 13 | `suplimente-pentru-articulatii-la-sala` | suplimente pentru articulații | Ce suplimente recomanzi pentru articulații la sală? · Colagen lichid sau colagen pudră? | `complete-collagen` (verifică ce conține), `vitamin-c-1000-80-caps`, omega-3 |
| 14 | `suplimente-pentru-somn-la-sportivi` | suplimente pentru somn sportivi | Ce suplimente recomanzi sportivilor pentru somn? | magneziu bisglicinat, ashwagandha KSM-66 (plantă: fără mențiuni), pre-workout fără stimulente seara (Nitrox No-Stim) |

## Extinderea din 10.12.2026 (cerută de Marius: „50–60 de articole despre absolut toate subiectele de aici”)

Încă 40 de articole, fiecare pornit dintr-o căutare reală din sugestiile Google România (coloana „Căutări”). Reguli în plus pentru ele:
- **Verifică întâi dublura.** Dacă există deja un articol publicat sau programat (loturile 5, 6, 7 – inclusiv numerele 1–14 de mai sus, care se scriu în paralel) care răspunde la aceeași căutare, NU scrie: raportează „dublură cu <handle>” și treci mai departe. Articolele de mai jos care ating o temă din 1–14 iau doar unghiul îngust din titlu și trimit spre articolul mare.
- **„Contraindicații” la plante, enzime și aminoacizi:** articolul redă atenționările de pe eticheta noastră, cuvânt cu cuvânt, plus situațiile în care întrebi medicul sau farmacistul (tratamente, sarcină, alăptare, intervenții, minori). Nu enumeri boli pe care produsul le-ar ajuta. Nicio mențiune de sănătate neautorizată.
- **Produse pe care NU le vindem** (geluri, proteină vegană, colagen marin sau pudră, armurariu ceai, melatonină): le descrii neutru, fără mărci, și spui limpede ce avem noi și ce nu.
- **Vârste (16 ani, 40+, 50+):** fără promisiuni; mențiuni autorizate, etichetă, „întreabă medicul” unde e cazul. La minori, regula de la articolul 10.
- Cuvintele „beneficii” din căutări se tratează ca „ce mențiuni sunt autorizate și ce arată studiile, cu limite”.

| Nr. | Handle | Căutări (Google) | Produse de legat |
|---|---|---|---|
| 15 | `turmeric-sau-curcuma-este-acelasi-lucru` | turmeric sau curcuma este același lucru · curcuma sau curcumina | turmeric-extract-80-caps |
| 16 | `turmeric-cand-se-ia-capsule-sau-pudra` | turmeric când se ia · turmeric capsule · turmeric pudră | turmeric-extract-80-caps |
| 17 | `turmeric-contraindicatii-cine-nu-il-ia` | turmeric contraindicații · curcumina contraindicații | turmeric-extract-80-caps |
| 18 | `silimarina-cand-se-ia-dimineata-sau-seara` | silimarina când se ia dimineața sau seara | silimarina-80-caps |
| 19 | `silimarina-sau-armurariu-diferenta` | silimarina sau armurariu · silimarina sau anghinare | silimarina-80-caps |
| 20 | `nattokinaza-contraindicatii-cine-nu-o-ia` | nattokinaza contraindicații · nattokinaza prospect | enzima-nattokinaza-80-caps |
| 21 | `ashwagandha-contraindicatii-cine-nu-o-ia` | ashwagandha contraindicații · ashwagandha prospect · ashwagandha ksm 66 contraindicații | ashwagandha-ksm-66 |
| 22 | `ashwagandha-cand-se-ia-dimineata-sau-seara` | ashwagandha când se ia · când se bea | ashwagandha-ksm-66 |
| 23 | `ashwagandha-sau-magneziu-bisglicinat` | ashwagandha sau magneziu · sau magneziu bisglicinat | ashwagandha-ksm-66, magneziu-bisglicinat-80-caps |
| 24 | `colagen-cand-se-ia-inainte-sau-dupa-masa` | colagen când se ia · colagen înainte sau după masă · colagen lichid când se ia | complete-collagen |
| 25 | `colagen-lichid-sau-pudra-sau-capsule` | colagen lichid sau pudră · sau capsule · sau pastile | complete-collagen |
| 26 | `colagen-bovin-sau-marin-diferenta` | colagen bovin sau marin | complete-collagen (verifică sursa pe etichetă) |
| 27 | `colagen-contraindicatii-cine-nu-il-ia` | colagen contraindicații · colagen lichid contraindicații · colagen când alăptezi | complete-collagen |
| 28 | `nac-contraindicatii-cine-nu-il-ia` | nac contraindicații · nac beneficii și contraindicații | nac-80-caps |
| 29 | `zinc-cand-se-ia-dimineata-sau-seara` | zinc când se ia | zinc-citrate-80-caps |
| 30 | `scortisoara-ceylon-cata-pe-zi-contraindicatii` | scorțișoară ceylon beneficii și contraindicații · capsule | scortisoara-ceylon-bio-200g |
| 31 | `potasiu-cand-se-ia-cine-nu-il-ia` | potasiu când se ia · potasiu contraindicații | potassium-complex-80-caps |
| 32 | `potasiu-sau-magneziu-diferenta` | potasiu sau magneziu · potasiu și magneziu | potassium-complex-80-caps, magneziu |
| 33 | `electroliti-ce-sunt-cand-se-iau` | electroliți ce sunt · când se iau · înainte sau după antrenament · pentru sportivi | potassium-complex-80-caps, Cluster Bomb |
| 34 | `izotonic-sau-hipertonic-ce-inseamna` | izotonic ce înseamnă · izotonic sau hipertonic | Cluster Bomb |
| 35 | `geluri-energizante-sau-bautura-cu-carbohidrati` | geluri energizante pentru sportivi | Cluster Bomb (nu vindem geluri) |
| 36 | `unt-de-caju-ce-contine-cum-il-folosesti` | unt de caju | unt-de-caju (verifică stocul) |
| 37 | `banana-cu-unt-de-arahide-gustare-inainte-de-sala` | banană cu unt de arahide beneficii | unt-de-arahide |
| 38 | `suplimente-pentru-inotatori` | suplimente pentru înotători | Prime Whey, Cluster Bomb, creatină |
| 39 | `ce-mananci-si-ce-bei-dupa-alergare` | suplimente după alergare · electroliți după alergare | Prime Whey, cremă de orez, Potassium Complex |
| 40 | `creatina-la-alergatori-are-sens` | creatină înainte de alergare | creatină |
| 41 | `pregatire-semimaraton-alimentatie-hidratare` | pregătire pentru semimaraton · antrenament pentru semimaraton | Cluster Bomb, cremă de orez |
| 42 | `alergare-inainte-sau-dupa-masa-ce-mananci` | alergare înainte sau după masă · dimineața sau seara | cremă de orez / ovăz |
| 43 | `suplimente-pentru-energie-la-sala` | suplimente pentru energie la sală · energie și forță | pre-workout, Cluster Bomb, creatină |
| 44 | `suplimente-pentru-oboseala-ce-mentiuni-sunt-autorizate` | suplimente pentru oboseală · oboseală și epuizare | magneziu, vitamina C, Daily Vitamin Formula |
| 45 | `suplimente-pentru-imunitate-ce-mentiuni-sunt-autorizate` | suplimente pentru imunitate · adulți | zinc, vitamina C, D3+K2 |
| 46 | `suplimente-dupa-40-de-ani` | suplimente necesare după 40 de ani · suplimente alimentare după 40 ani | creatină, proteine, D3+K2, omega-3, magneziu |
| 47 | `suplimente-dupa-50-de-ani` | suplimente după 50 ani | idem, din alt unghi decât 46 |
| 48 | `suplimente-pentru-vegetarieni-la-sala` | suplimente pentru vegetarieni | creatină, EAA, Prime Whey (lacto-vegetarieni) |
| 49 | `proteina-vegana-sau-din-zer` | proteină vegană · pareri · beneficii | Prime Whey, Pure Isolate (nu vindem proteină vegană) |
| 50 | `suplimente-post-antrenament-ce-iei-dupa-sala` | suplimente post antrenament | Prime Whey, creatină, cremă de orez |
| 51 | `proteine-la-16-ani` | proteine la 16 ani · necesar proteine adolescenți | Prime Whey (verifică atenționarea de vârstă) |
| 52 | `creatina-la-16-ani` | creatină la 16 ani · pot lua creatină la 16 ani | creatină (consecvent cu blocul FAQ din lotul 6) |
| 53 | `centura-lombara-sau-centura-de-haltere-diferenta` | centură lombară culturism · centură haltere · centură sală femei | centura-hardcore |
| 54 | `prosop-de-sala-ce-marime-si-material` | prosop pentru sală · prosop sală | prosop-negru |
