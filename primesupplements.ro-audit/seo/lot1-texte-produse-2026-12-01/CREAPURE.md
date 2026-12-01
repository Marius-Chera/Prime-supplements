# Lot 1 · Creatină Creapure® 300 g / 500 g – ciornă texte (pasul 7 din `seo/PLAN-DUPA-BLACK-FRIDAY-2026.md`)

**Stare:** CIORNĂ, 1.12.2026. Nimic aplicat în Shopify. Se aplică doar cu „da” de la Marius, cu backup în `backups/` înainte.

- Produs: **un singur produs cu două variante**, handle `creatina-creapure` (găsit prin `/search/suggest.json?q=creapure`) – https://primesupplements.ro/products/creatina-creapure. Variante: 500 g / 100 de porții (EAN 6421766015109) și 300 g / 60 de porții (EAN 6421766064404).
- Reguli de conținut: `seo/creatina/legal_creatina.md` (mențiunea autorizată, formularea exactă, faptele permise pentru produsul A) și `CLAUDE.md` (fără furnizor/fabrică, doar mențiuni UE).
- Formatul FAQ: propunerea 1 din `seo/PROPUNERI-10-FIX-5-PILONI-2026-11-30.md`.

## Surse pentru cifre (nimic inventat)

| Cifra | Valoare | De unde |
|---|---|---|
| Prețuri | 500 g = 180,00 lei; 300 g = 115,00 lei | `/products/creatina-creapure.js` citit din pagina live, 1.12.2026 |
| Preț pe 100 g | 36,00 lei (500 g); 38,33 lei (300 g) | `unit_price` din același JSON (afișat live lângă preț) |
| Preț pe porție | 1,80 lei (180 ÷ 100); 1,92 lei (115 ÷ 60 = 1,917) | calcul |
| Porție, doză, porții | 5 g pulbere; 3–5 g de creatină pe zi; 60 / 100 de porții | descrierea live + `pagina-produs-vizuala/date/creatina-creapure.eticheta.txt` (metafield-urile de etichetă) |
| Ingredient | creatină monohidrată micronizată (Creapure®), singurul; fără arome, îndulcitori, coloranți | idem |
| Durata tubului | 300 g: 60 zile la 5 g, 100 zile la 3 g; 500 g: 100 zile la 5 g, ~166 zile la 3 g | descrierea live (aritmetică pe etichetă) |
| Mențiunea UE | textul exact din Reg. (UE) 432/2012, rândul „Creatină” | `seo/creatina/legal_creatina.md` §2.1 (copiat din textul consolidat EUR-Lex) – identic cu textul live |
| Partener Creapure® | Prime Supplements listat pe creapure.com (România) | descrierea live; `seo/creatina/legal_creatina.md` §1.2; JURNAL 29.11 (acordul de partener) |
| Celelalte formate (pentru comparație) | micronizată 300 g: creatină monohidrată (100%), 5000 mg/porție de 5 g, 60 porții, măsură inclusă, fază de încărcare + menținere pe etichetă; Ready To Go: plic 10 g, 5000 mg creatină + 200 mg vitamina C, arome și îndulcitori, 1 plic/zi în 200–300 ml apă, cutie de 25 | secțiunea SEO live a paginii Creapure (`custom.seo_produs`) și `seo/creatina/legal_creatina.md` §1.1 |
| Recenzii | 22 (badge Judge.me live) | NU se scriu în text |

---

## 1. Textul actual, pe scurt (citit live pe 1.12.2026)

- **Titlu SEO:** „Creatină Creapure® monohidrată 300/500 g | Prime Supplements” (60).
- **Meta descriere:** „Creatină Creapure®: un singur ingredient, creatină monohidrată. Tub de 300 g sau 500 g (60 sau 100 de porții), 3–5 g pe zi. Brand listat pe creapure.com.” (152).
- **Descriere (descriptionHtml):** 3 paragrafe (ingredient unic, partener creapure.com, mențiunea UE la formularea exactă, doza 3–5 g, două gramaje), paragraful legal, „Pe scurt” (5 puncte), „Ingrediente”, „Cantități declarate”, „Detalii produs” (cu EAN-urile).
- **Pe pagină mai sunt:** pagina vizuală (insigna „Partener Creapure®”, curiozități, „mențiunea autorizată, la 3 g pe zi”), secțiunea SEO cu „Ce este Creapure®”, „Cât ține un tub”, „față de celelalte formate Prime” (în proză), „Cu ce combini”, **7 întrebări frecvente** (FAQPage în JSON-LD), sursele și „Citește și” cu 3 ghiduri.
- **Ce lipsește față de pas 7:** prețul pe porție 300 g vs 500 g nu apare nicăieri; comparația Creapure® / micronizată / plicuri e în proză, nu tabel; FAQ-ul nu are „cu ce o iau”, „în zilele fără antrenament”, „retenție de apă”; răspunsurile la „fază de încărcare” și „când o iau” au 20–25 de cuvinte și nicio cifră nouă.

---

## 2. Propunere: descrierea nouă (descriptionHtml), gata de lipit

Notă: textul mențiunii e **exact** cel din Reg. 432/2012 și apare de fiecare dată cu condiția de 3 g și cu publicul-țintă (cum cere `legal_creatina.md` §2.1). Mențiunea pentru peste 55 de ani (Reg. 2017/672) nu e folosită (decizia implicită din `legal_creatina.md` §2.2). Nu scriem alergeni, fază de încărcare, puritate sau „vegan” pentru acest produs (nu există pe eticheta transcrisă).

```html
<p><strong>Creatina Creapure®</strong> de la Prime Supplements este un supliment alimentar pentru adulți, sub formă de pulbere, cu un singur ingredient: creatină monohidrată micronizată (Creapure®). O porție are 5 g, iar doza zilnică recomandată este de 3–5 g de creatină. Alegi tubul de 300 g (60 de porții) sau de 500 g (100 de porții). Prime Supplements apare în <a href="https://www.creapure.com/en/buy-here/" target="_blank" rel="noopener">lista oficială de pe creapure.com</a> ca brand partener Creapure® (România).</p>
<p>Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate. Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină. Mențiunea se referă la adulții care efectuează exerciții fizice de mare intensitate.</p>
<p>Supliment alimentar. Suplimentele alimentare nu înlocuiesc o dietă variată și echilibrată și un stil de viață sănătos. A nu se depăși doza zilnică recomandată. A nu se lăsa la îndemâna și la vederea copiilor mici. Consultați medicul înainte de utilizare în caz de sarcină, alăptare, afecțiuni sau tratament medicamentos.</p>

<h2>Pe scurt</h2>
<ul>
<li>Un singur ingredient: creatină monohidrată micronizată (Creapure®), fără arome, îndulcitori sau coloranți.</li>
<li>5 g de pulbere pe porție; doza zilnică recomandată: 3–5 g de creatină.</li>
<li>300 g = 60 de porții; 500 g = 100 de porții, același ingredient.</li>
<li>Pe fața tubului scrie „made of Creapure®”; Prime Supplements apare pe creapure.com ca brand partener (România).</li>
<li>Fără aromă: o amesteci în apă sau în shake-ul proteic.</li>
</ul>

<h2>Ce scrie pe etichetă</h2>
<table>
<thead><tr><th></th><th>Tub de 300 g</th><th>Tub de 500 g</th></tr></thead>
<tbody>
<tr><td>Ingredient</td><td colspan="2">creatină monohidrată micronizată (Creapure®)</td></tr>
<tr><td>Porție</td><td colspan="2">5 g de pulbere</td></tr>
<tr><td>Doza zilnică recomandată</td><td colspan="2">3–5 g de creatină</td></tr>
<tr><td>Porții în tub</td><td>60</td><td>100</td></tr>
<tr><td>Cât ține la 5 g pe zi</td><td>60 de zile</td><td>100 de zile</td></tr>
<tr><td>Cât ține la 3 g pe zi</td><td>100 de zile</td><td>aproximativ 166 de zile</td></tr>
</tbody>
</table>

<h2>Ce primești pentru preț</h2>
<table>
<thead><tr><th></th><th>Tub de 300 g</th><th>Tub de 500 g</th></tr></thead>
<tbody>
<tr><td>Preț</td><td>115 lei</td><td>180 lei</td></tr>
<tr><td>Preț pe porție de 5 g</td><td>aproximativ 1,92 lei</td><td>1,80 lei</td></tr>
<tr><td>Preț la 100 g</td><td>38,33 lei</td><td>36,00 lei</td></tr>
</tbody>
</table>
<p>Tubul de 500 g iese cu aproximativ 6 % mai ieftin pe porție. Ingredientul, porția și doza sunt aceleași la ambele.</p>

<h2>Creapure®, micronizată sau plicuri: cum alegi</h2>
<table>
<thead><tr><th></th><th>Creatină Creapure® (acest produs)</th><th>Creatină monohidrată micronizată, 300 g</th><th>Creatine Ready To Go, plicuri</th></tr></thead>
<tbody>
<tr><td>Ce declară eticheta</td><td>creatină monohidrată micronizată (Creapure®)</td><td>creatină monohidrată (100%), fără mențiunea Creapure®</td><td>creatină monohidrată + 200 mg vitamina C, cu arome și îndulcitori</td></tr>
<tr><td>Creatină pe porție</td><td>5 g</td><td>5000 mg (½ măsură)</td><td>5000 mg într-un plic de 10 g</td></tr>
<tr><td>Ambalaj</td><td>tub de 300 g (60 porții) sau 500 g (100 porții)</td><td>tub de 300 g, 60 de porții, măsură inclusă</td><td>plic sau cutie de 25 de plicuri</td></tr>
<tr><td>Cum o iei</td><td>3–5 g pe zi, în apă sau în shake</td><td>după etichetă: fază de încărcare, apoi menținere</td><td>1 plic pe zi în 200–300 ml de apă</td></tr>
<tr><td>Pentru cine</td><td>cine vrea marca Creapure® declarată pe tub</td><td>cine vrea creatină monohidrată fără aromă, în tub mic</td><td>la sală sau pe drum, fără măsură</td></tr>
</tbody>
</table>
<p>Vezi și <a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">creatina monohidrată micronizată fără aromă</a>, <a href="/products/creatine-ready-to-go-plicuri-prime-supplements">plicurile Creatine Ready To Go</a> sau toată categoria <a href="/collections/creatina">creatină</a>.</p>

<h2>Mod de utilizare</h2>
<p>Pui o porție de 5 g de pulbere în apă sau în shake-ul proteic, amesteci și bei. Doza zilnică recomandată este de 3–5 g de creatină. Pe durata utilizării consumi suficiente lichide pe parcursul zilei și nu depășești doza zilnică recomandată.</p>

<h2>Detalii produs</h2>
<ul>
<li>Denumire: supliment alimentar pentru adulți, sub formă de pulbere</li>
<li>Ingredient: creatină monohidrată micronizată (Creapure®), singurul din listă</li>
<li>Pentru: adulții care fac antrenamente de mare intensitate</li>
<li>Atenționări: a nu se depăși doza zilnică recomandată; a nu se lăsa la îndemâna și la vederea copiilor mici; nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare; în caz de afecțiuni sau tratament medicamentos, a se consulta medicul înainte de utilizare</li>
<li>Partener Creapure® (Nutrition Partner): Creapure® este marcă înregistrată a Alzchem Trostberg GmbH (Germania); Prime Supplements apare pe creapure.com (România)</li>
<li>Lotul, data expirării și eventualele informații despre alergeni sunt tipărite pe tub</li>
<li>EAN: 6421766015109 (500 g), 6421766064404 (300 g)</li>
<li>Brand: Prime Supplements</li>
</ul>
```

---

## 3. Titlu SEO și meta descriere propuse

| Câmp | Propunere | Lungime |
|---|---|---|
| Titlu SEO | `Creatină Creapure® monohidrată 300/500 g \| Prime Supplements` (**neschimbat**; varianta „Creatină Creapure® 300 g și 500 g, 5 g/porție \| Prime Supplements” are 65 de caractere, prea lungă) | 60 |
| Meta descriere | `Creatină Creapure® de la Prime Supplements: un ingredient, 5 g/porție, 3–5 g/zi. Tub de 300 g (60 porții) sau 500 g (100 porții), de la 1,80 lei/porție.` | 152 |

Titlul actual are deja „creatină Creapure®” la început (cuvântul căutat, azi poziția ~20), „monohidrată” și ambele gramaje, la limita de 60; nu are loc nimic în plus. Meta descrierea câștigă marca „Prime Supplements” și prețul pe porție (singurul diferențiator vizibil în rezultat). **Titlul și meta descrierea se trimit împreună.**

---

## 4. Întrebări frecvente (7) + „Citește și” – pentru `custom.seo_produs`

Se pun **în locul** celor 7 întrebări actuale, în același format (`<p><strong>întrebare</strong></p><p>răspuns</p>`), ca să rămână un singur FAQPage. Rândul cu sursele de sub FAQ rămâne (actualizat la „decembrie 2026”).

```html
<h3>Întrebări frecvente</h3>
<p><strong>Ce diferență e între Creapure® și creatina monohidrat obișnuită?</strong></p>
<p>Ambele sunt creatină monohidrată, cu 5 g de creatină pe porție. Creapure® este o marcă înregistrată de creatină monohidrată: pe tubul nostru scrie „made of Creapure®”, iar Prime Supplements apare pe creapure.com ca brand partener (România). La o creatină monohidrată obișnuită, eticheta declară doar „creatină monohidrată”, fără o marcă de ingredient verificabilă.</p>
<p><strong>Câte grame de creatină Creapure® iei pe zi?</strong></p>
<p>Iei 3–5 g de creatină pe zi; o porție are 5 g. Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate. Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină, la adulții care efectuează exerciții fizice de mare intensitate.</p>
<p><strong>Trebuie să faci fază de încărcare cu creatina Creapure®?</strong></p>
<p>Nu este nevoie: informațiile produsului indică doar doza zilnică recomandată de 3–5 g de creatină pe zi, fără o fază de încărcare. Iei aceeași porție de 5 g în fiecare zi și nu depășești doza zilnică recomandată. Faza de încărcare apare doar pe eticheta celeilalte pudre, creatina monohidrată micronizată de 300 g.</p>
<p><strong>Cu ce iei creatina Creapure® și când?</strong></p>
<p>O amesteci în apă sau în shake-ul proteic: pulberea nu are aromă, deci 5 g se pot pune în orice băutură rece. Informațiile produsului nu fixează un moment al zilei, așa că o iei când îți este comod, de exemplu după antrenament, cu condiția să rămâi la 3–5 g pe zi.</p>
<p><strong>Iei creatina și în zilele fără antrenament?</strong></p>
<p>Da: doza zilnică recomandată de 3–5 g se referă la fiecare zi, nu doar la zilele de antrenament. Efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină. În zilele libere iei aceeași porție de 5 g, oricând în timpul zilei, și consumi suficiente lichide.</p>
<p><strong>Creatina Creapure® reține apă în corp?</strong></p>
<p>Eticheta creatinei Creapure® nu menționează retenția de apă și nu îi atribuie niciun alt efect în afara mențiunii autorizate în UE: creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate, la un consum zilnic de 3 g. Eticheta cere doar suficiente lichide pe parcursul zilei.</p>
<p><strong>Creatina Creapure® 300 g sau 500 g: pe care o aleg?</strong></p>
<p>Diferă doar numărul de porții: 60 la tubul de 300 g și 100 la cel de 500 g. Ingredientul, porția de 5 g și doza sunt aceleași. Tubul de 500 g costă 1,80 lei pe porție, față de aproximativ 1,92 lei la 300 g, și ține 100 de zile la 5 g pe zi.</p>

<p>Surse: Regulamentul (UE) nr. 432/2012, mențiunea de sănătate pentru creatină (EFSA Journal 2011;9(7):2303); fața tubului și datele produsului; creapure.com. Actualizat: decembrie 2026.</p>

<h3>Citește și</h3>
<ul>
<li><a href="/blogs/news/creatina-creapure-ghid">Creatina Creapure: cum o folosești pentru performanță</a></li>
<li><a href="/blogs/news/creapure-vs-creatina-monohidrata-obisnuita">Creapure® vs creatină monohidrată obișnuită: ce diferă</a></li>
<li><a href="/blogs/news/cum-se-ia-creatina">Câte grame de creatină pe zi și pe kg: cum se ia creatina</a></li>
</ul>
```

Întrebările live „Este creatina Creapure® și pentru femei?” și „Cine nu ar trebui să folosească…?” ies din FAQ, dar informația rămâne în „Detalii produs” (atenționările) și în „Pentru cine este” din secțiunea SEO. Dacă Marius vrea să rămână, înlocuiesc „Cu ce și când”.

---

## 5. Ce trebuie verificat de Marius

1. **Comparația cu creatina obișnuită (prima întrebare):** spune doar ce e verificabil (marca declarată pe tub + listarea pe creapure.com). Nu am scris puritate, procente, teste sau „cea mai pură” (interzise în `legal_creatina.md` §1.3). Confirmă că formularea „fără o marcă de ingredient verificabilă” e acceptabilă (e o constatare despre etichetă, nu despre un concurent anume).
2. **Faza de încărcare:** răspunsul „Nu este nevoie” se sprijină pe faptul că datele produsului Creapure® dau doar 3–5 g/zi. Spatele etichetei Creapure® nu e transcris în repo (`legal_creatina.md` §1.2: „No back-label render for A”). **Dacă eticheta tubului Creapure® descrie o fază de încărcare, răspunsul trebuie schimbat.** Poza spatelui etichetei ar închide întrebarea (și pe cea despre alergeni).
3. **Retenția de apă:** formulare neutră, fără „nu reține apă” și fără „reține apă” (niciuna nu e mențiune autorizată). Dacă preferi să nu apară subiectul, îl înlocuiesc cu „Este creatina Creapure® și pentru femei?” (există live).
4. **[DECIS 1.12: Marius – „pastreaza preturile”; rămân în text]** **Prețurile (115 / 180 lei, 1,80 / 1,92 lei pe porție, „~6 % mai ieftin”)** se învechesc la orice schimbare. Alternativă: păstrăm doar porțiile și lăsăm prețul pe 100 g afișat de Shopify.
5. **Creatina micronizată la 69 de lei** (preț live acum; în octombrie era 93): nu am pus-o în tabel ca preț, doar ca format. Dacă vrei și prețul ei pe porție (1,15 lei), spune.
6. **Numele variantelor sunt în engleză** („Creatine (Creapure®) 500g/100serv”, „…300g/60serv”) în JSON și în schema Product (Offer.name). Nu e în scopul acestei ciorne; propun separat „500 g / 100 de porții” și „300 g / 60 de porții” (schimbare de variantă, cu „da”).
7. **Alzchem Trostberg GmbH** apare deja live (din 29.11, pe baza acordului de partener); e proprietarul mărcii de ingredient, nu fabrica produsului. Am păstrat formularea live exactă.
8. **Cuvinte pe răspuns FAQ** (numărate cu script, 1.12.2026): diferența 52 · câte grame 53 · încărcare 52 · cu ce și când 51 · zile fără antrenament 49 · retenție 54 · 300 vs 500 54. Titlu 60 de caractere, meta 152.

---

## 6. Diff față de textul actual, pe scurt

| Element | Acum | Propus |
|---|---|---|
| Titlu SEO | „Creatină Creapure® monohidrată 300/500 g \| Prime Supplements” | neschimbat |
| Meta descriere | „…Brand listat pe creapure.com.” | + „de la Prime Supplements”, „5 g/porție”, „de la 1,80 lei/porție”; – „Brand listat pe creapure.com” (rămâne pe pagină) |
| Primul paragraf | ingredient + partener creapure.com | + porția de 5 g, doza 3–5 g și ambele gramaje în primele 60 de cuvinte |
| Mențiunea UE | în paragraful 2, cu doza | paragraf separat, aceeași formulare exactă + condiția 3 g + publicul-țintă |
| Cantități | listă | **tabel** 300 g / 500 g (porții, durata la 3 g și 5 g) |
| Preț pe porție | nu există nicăieri | **nou**: tabel 300 g vs 500 g (1,92 / 1,80 lei; 38,33 / 36,00 lei la 100 g) |
| Comparația cu celelalte formate | proză în secțiunea SEO | **tabel** Creapure® / micronizată / Ready To Go (în descriere; proza din secțiunea SEO poate rămâne sau se scurtează la aplicare) |
| FAQ | 7: diferența, câte grame, încărcare (25 cuvinte), când (25), 300 vs 500 (24), femei, cine nu | 7: diferența (rescris), câte grame (rescris, mențiunea exactă), încărcare (rescris, 50+), cu ce și când (nou, preia „când”), zile fără antrenament (nou), retenție de apă (nou, neutru), 300 vs 500 (rescris cu preț pe porție) |
| Surse | „Actualizat: octombrie 2026” | „Actualizat: decembrie 2026” |
| „Citește și” | 3 ghiduri | aceleași 3 (linkuri verificate live) |
