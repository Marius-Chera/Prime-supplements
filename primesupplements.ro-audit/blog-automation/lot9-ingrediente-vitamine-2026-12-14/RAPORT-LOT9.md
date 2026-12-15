# Raport lotul 9 – ingrediente, vitamine și minerale, comparații (14.12.2026)

Lot aprobat de Marius pe 14.12.2026. **Sunt doar fișiere pe disc:** nimic nu e publicat sau programat, nu s-a schimbat nimic în Shopify și nu s-a făcut commit.
Fiecare articol are trei fișiere: `build-<handle>.mjs`, `<handle>.html` și `<handle>.meta.json`. Șablonul comun e `_sablon.mjs`, copiat din lotul 7.

- **21 de articole scrise** din cele 23 propuse. 2 au fost sărite pentru că ar fi dublat articole deja publicate, iar 1 handle a fost schimbat (detalii mai jos).
- **Toate cele 21 au 100 SEO / 100 AI / 100 GEO** la `node blog-automation/scor-articol.mjs`, verificare refăcută la final pe 14.12.
- Au între 1.502 și 1.792 de cuvinte și între 4 și 6 PMID-uri fiecare. La controlul din build, cuvintele interzise și „Prime” folosit singur au dat 0 la toate.
- Fiecare cifră vine din surse citite azi: rezumate PubMed prin eutils, textul în română al Reg. (UE) 432/2012 de pe publications.europa.eu, Reg. 1169/2011, pagina EFSA despre cafeină și paginile de produs de pe site. Ce s-a folosit din fiecare sursă e notat în comentariul din capul fiecărui `build-*.mjs`.
- Toate linkurile interne au răspuns cu 200 pe 14.12. Articolele din lotul 9 nu au linkuri între ele, pentru că încă nu există pe site.
- Nu apar: concurenți, magazine, prețuri în lei, superlative, furnizorul sau fabrica. Marius apare doar în caseta AUTHOR din șablon.
- **`imageAlt` din fiecare meta e doar o propunere.** Imaginea principală nu e făcută: regula e OpenArt, apoi Gemini, apoi o poză din ședința foto, niciodată packshot.
- Cele 72 de PMID-uri noi sunt trecute în `SURSE-PUBMED.md`, secțiunea „Lotul 9 (14.12.2026)”.

## Articolele

| Handle | Titlu | SEO/AI/GEO | Cuvinte | Produse legate (/products/…) | PMID |
|---|---|---|---|---|---|
| acid-folic-ce-este-cand-se-ia | Acid folic: ce este, când se ia și cât pe zi | 100/100/100 | 1719 | daily-vitamin-formula | 17284745, 17240780, 1677062, 26662928, 37965303 |
| arginina-ce-este-cand-se-ia | Arginina: ce este și când se ia | 100/100/100 | 1674 | nitrox, energy-pump, combat-pro, combat-pro-2-0-660g-30-serv, nitrox-no-stim | 22260513, 32370176, 40733000, 21395365, 16928472, 17662090 |
| beta-alanina-furnicaturi-doza | Beta-alanina: de ce dă furnicături și ce doză se ia | 100/100/100 | 1792 | energy-pump, combat-pro, combat-pro-2-0-660g-30-serv, nitrox, nitrox-no-stim | 26175657, 22139410, 16554972, 21847611, 22270875, 27797728 |
| cafeina-inainte-de-sala-cata-si-cand | Cafeina înainte de sală: câtă iei și cu cât timp înainte | 100/100/100 | 1761 | nitrox, combat-pro, energy-pump, nitrox-no-stim | 33388079, 36870101, 24235903, 28438661 |
| calciu-si-vitamina-d-sportivi | Calciu și vitamina D la sportivi: cât îți trebuie pe zi | 100/100/100 | 1708 | daily-vitamin-formula, vitamina-d3-k2 | 18332692, 39770914, 2839537, 42016128, 37560437 |
| cazeina-sau-whey-diferenta | Cazeină sau whey: diferența și pe care o alegi | 100/100/100 | 1708 | prime-whey-1000g | 9405716, 19589961, 27916799, 34070862, 28642676 |
| citrulina-malat-ce-este-cum-se-ia | Citrulina malat: ce este și cum se ia | 100/100/100 | 1699 | energy-pump, nitrox, combat-pro, combat-pro-2-0-660g-30-serv, nitrox-no-stim | 30895562, 31977835, 17662090, 31456449, 20386132 |
| creatina-jeleuri-sau-pudra | Creatina jeleuri sau pudră: ce diferă și ce verifici | 100/100/100 | 1768 | creatina-monohidrat-micronized-300g-fara-aroma, creatine-ready-to-go-plicuri-prime-supplements | 19635041, 12916907, 41900512, 8828669, 33557850 |
| fier-pentru-sportivi-cand-se-ia | Fier pentru sportivi: când se ia și ce analize faci | 100/100/100 | 1785 | daily-vitamin-formula | 31055680, 29032957, 6402915, 21462112, 38868106 |
| ginseng-ce-este-tipuri | Ginseng: ce este, ce tipuri există și ce e ginsengul roșu | 100/100/100 | 1578 | testo-revive-500-ml | 14596440, 25108743, 38353635, 40572479, 15238367, 12020172 |
| glucozamina-sau-colagen-articulatii | Glucozamină sau colagen pentru articulații: ce arată studiile | 100/100/100 | 1771 | complete-collagen | 16495392, 34491424, 29018060, 42015979, 30859848 |
| iod-ce-este-surse-cat-pe-zi | Iod: ce este, din ce alimente îl iei și cât pe zi | 100/100/100 | 1712 | daily-vitamin-formula | 42125360, 19460960, 15588380, 33889064, 16175493 |
| melatonina-sau-magneziu-seara | Melatonină sau magneziu seara: ce spun mențiunile UE | 100/100/100 | 1643 | magneziu-bisglicinat-80-caps | 23691095, 27855744, 39482109, 35184264, 33865376 |
| paducel-si-hibiscus-ce-sunt | Păducel și hibiscus: ce sunt și ce scrie în avizul Cardio Calm | 100/100/100 | 1544 | cardio-calm-500-ml | 37788786, 29597091, 16106391, 16752934 |
| psyllium-sau-inulina-fibre | Psyllium sau inulină: diferența dintre cele două fibre | 100/100/100 | 1636 | fiber-blood-orange | 27680987, 12749348, 22845031, 20497775 |
| seleniu-ce-este-cat-pe-zi | Seleniu: ce este, din ce alimente îl iei și cât pe zi | 100/100/100 | 1502 | daily-vitamin-formula | 42087966, 36698500, 18258628, 22381456, 2484510 |
| ~~sinefrina-ce-este-doza-cine-nu-o-ia~~ | **SCOS din lot (Marius, 15.12.2026); fișierele sunt în `_scoase/`, nu se publică** | – | – | – | – |
| tirozina-ce-este-la-ce-foloseste-in-suplimente | Tirozina: ce este și la ce folosește în suplimente | 100/100/100 | 1554 | nitrox, combat-pro, combat-pro-2-0-660g-30-serv | 38290812, 17513421, 21437603, 24389518, 26424423 |
| vitamina-a-ce-face-cat-pe-zi | Vitamina A: ce face și câtă iei pe zi | 100/100/100 | 1608 | daily-vitamin-formula | 23053560, 7477116, 8127329, 38846679 |
| vitamina-e-ce-face-cat-pe-zi | Vitamina E: ce face și câtă iei pe zi | 100/100/100 | 1585 | daily-vitamin-formula | 24492839, 25384788, 42109809, 39099617 |
| vitaminele-b-complex-ce-face-fiecare | Vitaminele B complex: ce face fiecare și cât iei | 100/100/100 | 1779 | daily-vitamin-formula | 17240780, 23356638, 37207271, 40007837, 42109795, 42125559 |

Colecțiile legate sunt suplimente-pre-workout, shot-pre-workout, creatina, pudra-proteica, prime-health, vitamine-si-minerale și alimente-sanatoase. Colecția `arzator-de-grasimi` nu e legată nicăieri.

## Ce am sărit sau schimbat și de ce

- **Nr. 9 `cat-dureaza-pana-se-vede-efectul-creatinei`: sărit.** Ar fi dublat `in-cat-timp-face-efect-creatina`, care e publicat și are aceeași intenție de căutare. Auditul din 14.12 greșea când spunea că acest articol lipsește.
- **Nr. 23 `emperor-mass-cum-il-folosesti`: sărit.** Ar fi dublat `cum-iei-gainerul-doza-moment-cu-ce-il-combini`, care e publicat și are deja secțiunea „Cum folosești Emperor Mass”.
- **Nr. 18: handle schimbat** din `cazeina-sau-whey-seara` în `cazeina-sau-whey-diferenta`. Unghiul „seara” e acoperit de `proteina-seara-poti-lua-inainte-culcare`. Articolul nou compară cele două proteine și trimite acolo pentru partea despre seară. Am spus deschis că Prime Supplements nu vinde cazeină.
- Am spus deschis în articol și ce nu vindem: jeleuri cu creatină, melatonină, glucozamină și psyllium.
- **Ultimele corecturi, la verificarea finală:**
  - `beta-alanina-furnicaturi-doza`: am scos 3 rânduri repetate, ca textul să ajungă la 1.792 de cuvinte, sub plafonul de 1.800 din brief.
  - `psyllium-sau-inulina-fibre`: am scos o recenzie citată doar după titlu (PMID 42511630).
  - `sinefrina-…`: am corectat ortografia numelui autorului pentru fiecare PMID. PubMed scrie „Bakhiya” la 28271601 și „Bakhyia” la 28058460.

## De decis de Marius

1. **Sinefrina. DECIS 15.12.2026: Marius a scos articolul din lot („Scoate-l din lot”). Fișierele sunt păstrate în `_scoase/` și nu se publică.** Institutul german BfR (PMID 28271601 și 28058460) consideră sigur din suplimente un aport de **până la 6,7 mg pe zi**. Etichetele noastre au: Thermo Core 45 mg pe porție, Combat Pro 2.0 45 mg, Combat Pro 30 mg (cu 300 mg de cafeină) și Water Out capsule 6 mg. Articolul `sinefrina-ce-este-doza-cine-nu-o-ia` spune deschis că 30–45 mg sunt „mult peste acest reper prudent”. Dacă Marius nu vrea fraza asta pe site, articolul trebuie reformulat sau nu se publică.
2. **Vitamina B6 din Daily Vitamin Formula.** Un plic are 19,6 mg, peste limita superioară EFSA din 2023, care e de 12 mg pe zi. `vitaminele-b-complex-ce-face-fiecare` spune asta deschis: un plic pe zi, fără alt supliment cu B6. Decizia din ISTORIC pentru avertizări pe pagini a fost „deocamdată nu”.
3. **Beta-carotenul din Daily Vitamin Formula.** Pagina produsului nu are atenționarea pentru fumători. Avizul EFSA din 2024 (PMID 38846679) spune că fumătorii să evite suplimentele cu beta-caroten. `vitamina-a-ce-face-cat-pe-zi` spune asta deschis. Propun ca atenționarea să apară și pe pagina produsului.
4. **Zincul din Nitrox 3D.** O porție are 40 mg, peste limita EFSA de 25 mg. Problema e deja în DE-FACUT. Articolele din lotul 9 nu fac afirmații despre zinc.

## Probleme găsite pe site (nu am modificat nimic)

- **Pe brief și pe audit:** Fat Burning Booster și Energy Pump apar ca produse cu sinefrină, dar nu au sinefrină în lista de ingrediente. Produsele cu sinefrină sunt Thermo Core, Combat Pro, Combat Pro 2.0 și Water Out capsule (`water-out-120-caps`).
- **Combat Pro:** tabelul de pe pagină spune „L-arginină 4000 mg”, iar lista de ingrediente spune „L-arginină alfa-cetoglutarat”.
- **Energy Pump:**
  - Descrierea trimite la „categoria shoturi pre-workout”, dar colecția reală e `/collections/shot-pre-workout`.
  - Rândul „Beta alanină: 3000 mg; 12000 mg” nu spune la ce se referă a doua valoare.
  - Raportul dintre citrulină și malat nu e declarat.
- **Complete Collagen:**
  - Cantitatea de vitamina C nu e declarată, așa că mențiunea despre vitamina C și colagen nu poate fi atribuită produsului. În articol nu e atribuită.
  - Descrierea numește marca ingredientului de colagen, iar regula o permite doar în titluri. În articol nu apare.
- **Fiber:** pagina scrie „Prime Fiber”, ceea ce încalcă regula de brand. Eticheta nu declară separat inulina și glucomananul.
- **Cardio Calm:** pagina produsului nu are încă mențiunile din macheta avizului 17091. Articolul le citează cuvânt cu cuvânt din machetă: le-am citit pe scan pe 14.12 și le-am comparat cu textul din HTML.
- **Testo Revive:** avizul 17092 nu are machetă. De aceea articolul despre ginseng nu atribuie niciun efect produsului și dă doar datele de pe etichetă și numărul avizului.
- **`multivitamine-efecte-secundare`:** imaginea principală (og:image) e un PNG cu numele unui alt articol.
- **Thermo Core:** pagina nu spune explicit câte porții se iau pe zi.

## Ce nu am putut verifica

- **Valorile EFSA de referință** (PRI/AR) pentru fier, calciu, vitamina D, folat, vitamina A și fibre: nu sunt în PubMed, iar EFSA/Wiley răspund cu 403 la curl. Am folosit VNR din Reg. 1169/2011 și limitele superioare EFSA pe care le-am putut verifica.
- **Limitele superioare la copii pentru seleniu și iod:** în tabele scrie doar „mai mică”, fără cifre.
- **Limita de iod de 600 µg pe zi:** e luată din tabelul EFSA al limitelor superioare (versiunea august 2025) și e citată ca text, fără link.
- **Sinefrina împreună cu cafeina:** opinia EFSA despre cafeină pomenește combinația, dar nu dă o valoare sigură. Articolul spune exact asta.
- **Rezumatul EFSA 2011 despre mențiunile pentru cafeină** (PMID 42078729) e gol, așa că nu l-am folosit.
- **Proporția de cazeină și zer din proteina laptelui:** n-am găsit-o într-un rezumat citit azi, așa că am scris-o fără cifră.
- **Conținutul real de creatină din jeleurile din comerț:** n-am găsit nicio analiză. Exemplele din articol sunt marcate ca exemple de calcul.
- **Câte miligrame de ginseng are o linguriță de Testo Revive:** eticheta dă doar procente.
- **Tirozina din Emperor Mass:** n-am verificat-o azi, așa că produsul nu e folosit în articol.

## Înainte de publicare

1. Marius decide punctele 1–3 de la „De decis”, mai ales sinefrina.
2. Se face imaginea principală pentru fiecare articol și se rescrie `imageAlt` după poză.
3. După publicare se adaugă linkurile dintre articolele din lot, de exemplu din B-complex spre `acid-folic-ce-este-cand-se-ia`.
4. Înainte de programare se rulează din nou `scor-articol.mjs`.

Rapoartele detaliate ale celor 5 forkuri (citări complete, DOI) sunt incluse aici pe scurt. Citările complete sunt în secțiunea „Surse” a fiecărui HTML și în `SURSE-PUBMED.md`.
