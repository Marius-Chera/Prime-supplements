# Lot 1 · Prime Whey 2 kg – ciornă texte (pasul 6 din `seo/PLAN-DUPA-BLACK-FRIDAY-2026.md`)

**Stare:** CIORNĂ, 1.12.2026. Nimic aplicat în Shopify. Se aplică doar după ce Marius citește textul și spune „da” (plan: „tu citești textul înainte de publicare”), cu backup în `backups/` înainte.

- Produs: `prime-whey-2000g` – https://primesupplements.ro/products/prime-whey-2000g
- Formatul FAQ: propunerea 1 din `seo/PROPUNERI-10-FIX-5-PILONI-2026-11-30.md` (răspunsul direct în primele 40–60 de cuvinte, cu o cifră).
- Confuzia cu QNT: `seo/AUDIT-5-PILONI-SEO-GEO-AIO-AEO-SXO-2026-11-30.md` (Gemini/AI Mode la „Prime Whey păreri”) și `seo/DEZAMBIGUIZARE-NUME-2026-11-16.md` (formularea deja aprobată pentru pagina pentru asistenți AI).

## Surse pentru cifre (nimic inventat)

| Cifra | Valoare | De unde |
|---|---|---|
| Preț | 390,00 lei | pagina live, 1.12.2026 (browser) și `/search/suggest.json` |
| Preț pe 100 g | 19,50 lei/100 g | afișat live lângă preț (unit price Shopify) |
| Preț pe porție | 5,91 lei | calcul: 390 ÷ 66 = 5,909 → 5,91 (meta descrierea live spune tot „aproximativ 5,91 lei”) |
| Porții | 66 × 30 g | eticheta (metafield `custom.detalii_produs`, transcris în `pagina-produs-vizuala/date/prime-whey-2000g.eticheta.txt`) și descrierea live |
| Valori nutriționale | Bourbon Vanilla: 120,9 kcal, 24,4 g proteine, 2,0 g grăsimi (1,1 g saturate), 1,3 g carbohidrați (1,3 g zaharuri), 0 g fibre, 0,13 g sare / porție; 81,5 g proteine la 100 g | descrierea live (body_html) + `prime-whey-2000g.eticheta.txt` |
| Interval pe arome | 23,7–24,4 g proteine/porție; 2,0–2,1 g grăsimi; 1,3–1,4 g carbohidrați; ~79–81,5 g proteine/100 g | secțiunea SEO live (`custom.seo_produs`) și FAQ-ul live |
| Ingrediente, alergeni, mod de administrare | concentrat proteic din zer, glicină, L-lizină, arome, îndulcitori (sucraloză, acesulfam-K); lapte (zer), urme de ou, soia, gluten; 1 măsură (30 g) cu 150–200 ml apă sau lapte, 1–4 porții/zi | descrierea live + fișierul de etichetă |
| 4 porții pe zi = 97,6 g proteine | calcul 4 × 24,4 g | aritmetică pe cifrele de etichetă |
| ISO 22000 (include HACCP), fabricat în UE | descrierea live; confirmat ca „corect, se poate păstra” în `furnizori/PROPUNERE-CERTIFICARI-SITE-2026-11-26.md` |
| Recenzii | 52 (badge Judge.me live) | NU se scriu în text (se schimbă; le arată widgetul) |

---

## 1. Textul actual, pe scurt (citit live pe 1.12.2026)

- **Titlu SEO:** „Proteină whey Prime Whey 2 kg, 66 porții | Prime Supplements” (60 de caractere).
- **Meta descriere:** „Prime Whey 2 kg, concentrat proteic din zer: 66 de porții de 30 g, circa 24 g proteine per porție, aproximativ 5,91 lei pe porție. 7 arome. Comandă online.” (155).
- **Descriere (descriptionHtml, ~450 cuvinte):** 3 paragrafe de prezentare („de la Prime Supplements” e deja în prima frază, din 16.11), paragraful legal obligatoriu, apoi „Pe scurt” (5 puncte, cu cele 3 mențiuni autorizate pentru proteine), „Ingrediente”, „Cantități declarate” (valorile Bourbon Vanilla ca listă, nu tabel), „Detalii produs”.
- **Pe pagină mai sunt deja:** pagina vizuală (`prime.pagina_vizuala`: card cu porția, ingrediente, 7 arome, „Știați că? 81,5 g la 100 g”), secțiunea SEO (`custom.seo_produs`) cu „Ce conține o porție”, „Cât îți ajunge tubul”, arome, formate, **4 întrebări frecvente** (cu FAQPage în JSON-LD), tabelul comun „Care proteină Prime ți se potrivește” (snippet `prime-tabel-proteine.liquid`: 1 kg / 2 kg / Pure Isolate / Whey Go, cu proteine pe 100 g și preț pe porție) și „Citește și” cu 3 ghiduri.
- **Concluzie:** o mare parte din pasul 6 e deja live (tabelul comparativ pe 100 g, „Citește și”, FAQ). Ce lipsește: FAQ-ul are doar 4 întrebări, răspunsurile nu încep toate cu o cifră și nu există întrebarea despre QNT; valorile nutriționale sunt listă, nu tabel; nu există blocul „Ce primești pentru preț”.

---

## 2. Propunere: descrierea nouă (descriptionHtml), gata de lipit

Notă de aplicare: tabelul comparativ cu Pure Isolate și Whey Go **nu** intră aici, fiindcă e deja pe pagină prin snippetul `prime-tabel-proteine` (altfel ar apărea de două ori). FAQ-ul și „Citește și” sunt în secțiunea 4 și merg în `custom.seo_produs`, în locul FAQ-ului actual.

```html
<p><strong>Prime Whey 2 kg</strong> este proteină whey din concentrat de zer de la Prime Supplements, brand românesc din Sibiu. Tubul de 2000 g are 66 de porții de 30 g, iar o porție are în jur de 24 g de proteine (24,4 g la Bourbon Vanilla), conform declarației nutriționale de pe tub. Pe etichetă apare ca supliment alimentar pentru adulți, sub formă de pulbere, cu conținut ridicat de proteine, cu arome și îndulcitori.</p>
<p>Supliment alimentar. Suplimentele alimentare nu înlocuiesc o dietă variată și echilibrată și un stil de viață sănătos. A nu se depăși doza zilnică recomandată. A nu se lăsa la îndemâna și la vederea copiilor mici. Consultați medicul înainte de utilizare în caz de sarcină, alăptare, afecțiuni sau tratament medicamentos.</p>

<h2>Pe scurt</h2>
<ul>
<li>Proteinele contribuie la creșterea masei musculare. Proteinele contribuie la menținerea masei musculare. Proteinele contribuie la menținerea sănătății sistemului osos.</li>
<li>24,4 g de proteine în porția de 30 g (Bourbon Vanilla); la celelalte arome, 23,7–24,4 g.</li>
<li>66 de porții în tub: la o porție pe zi, îți ajunge 66 de zile.</li>
<li>Concentrat proteic din zer, cu glicină și L-lizină adăugate; îndulcit cu sucraloză și acesulfam-K.</li>
<li>7 arome: Salted Caramel, Bourbon Vanilla, Strawberry Cheesecake, Toffee Chocolate, Chocolate Coconut, White Chocolate Raspberry, Blueberry Vanilla.</li>
</ul>

<h2>Valori nutriționale (Bourbon Vanilla)</h2>
<table>
<thead><tr><th>Declarația nutrițională</th><th>Porție de 30 g</th><th>100 g</th></tr></thead>
<tbody>
<tr><td>Valoare energetică</td><td>505,4 kJ / 120,9 kcal</td><td>1684,6 kJ / 403,0 kcal</td></tr>
<tr><td>Grăsimi</td><td>2,0 g</td><td>6,6 g</td></tr>
<tr><td>– din care acizi grași saturați</td><td>1,1 g</td><td>3,5 g</td></tr>
<tr><td>Carbohidrați</td><td>1,3 g</td><td>4,4 g</td></tr>
<tr><td>– din care zaharuri</td><td>1,3 g</td><td>4,4 g</td></tr>
<tr><td>Fibre</td><td>0 g</td><td>0 g</td></tr>
<tr><td>Proteine</td><td>24,4 g</td><td>81,5 g</td></tr>
<tr><td>Sare</td><td>0,13 g</td><td>0,40 g</td></tr>
</tbody>
</table>
<p>Celelalte șase arome au valori apropiate (23,7–24,4 g de proteine pe porție). Tabelul exact al fiecărei arome și profilul de aminoacizi sunt tipărite pe lateralul tubului.</p>

<h2>Ce primești pentru preț</h2>
<ul>
<li>2000 g de pulbere = 66 de porții de 30 g, adică aproximativ 5,91 lei pe porție (19,50 lei la 100 g).</li>
<li>În jur de 24 g de proteine la fiecare porție; 81,5 g la 100 g (Bourbon Vanilla).</li>
<li>Concentrat proteic din zer, fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP).</li>
<li>7 arome, aceleași ca la tubul de 1 kg și la plicurile Prime Whey Go.</li>
<li>Îndulcitorii sunt declarați pe etichetă: sucraloză și acesulfam-K.</li>
</ul>

<h2>Mod de utilizare</h2>
<p>Amesteci o măsură (30 g) cu 150–200 ml de apă sau lapte, în shaker. Eticheta recomandă 1–4 porții pe zi, în funcție de necesarul proteic; nu depăși 4 porții pe zi.</p>

<h2>Ingrediente și alergeni</h2>
<p>Concentrat proteic din <strong>zer</strong>, glicină, L-lizină, arome, îndulcitori (sucraloză, acesulfam-K). Lista exactă diferă ușor de la o aromă la alta; de exemplu, la Salted Caramel eticheta mai trece cacao cu conținut redus de grăsimi și potențiator de arome (clorură de sodiu).</p>
<p>Alergeni: <strong>lapte</strong> (zer). Poate conține urme de <strong>ou</strong>, <strong>soia</strong>, <strong>gluten</strong>.</p>

<h2>Detalii produs</h2>
<ul>
<li>Denumire: supliment alimentar pentru adulți, sub formă de pulbere, cu conținut ridicat de proteine, cu arome și îndulcitori</li>
<li>Cantitate: 2000 g (2 kg); 66 de porții de 30 g (o măsură)</li>
<li>Atenționări: a nu se depăși doza recomandată pentru consumul zilnic; nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare</li>
<li>Păstrare: în loc răcoros, ferit de lumină, umiditate și căldură excesivă</li>
<li>Produs pentru: Prime Sport Supplements SRL, Str. Ioan Virgil Ispas nr. 17A, 555300 Cisnădie, jud. Sibiu, România; fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP)</li>
<li>Brand: Prime Supplements</li>
</ul>
<p>Alte formate: <a href="/products/prime-whey-1000g">Prime Whey 1 kg</a>, <a href="/products/prime-whey-go">Prime Whey Go în plicuri de 30 g</a>, sau toate <a href="/collections/pudra-proteica">pudrele proteice</a>.</p>
```

---

## 3. Titlu SEO și meta descriere propuse

| Câmp | Propunere | Lungime |
|---|---|---|
| Titlu SEO | `Proteină whey Prime Whey 2 kg, 66 porții \| Prime Supplements` (**neschimbat**) | 60 |
| Meta descriere | `Prime Whey 2 kg de la Prime Supplements: concentrat din zer, 24,4 g proteine/porție, 66 porții, ~5,91 lei/porție, 7 arome. Brand românesc din Sibiu.` | 148 |

De ce titlul rămâne: are deja cuvântul căutat („proteină whey”), gramajul, numărul de porții și marca, la limita de 60; orice cifră în plus îl taie. Meta descrierea câștigă „de la Prime Supplements” și „brand românesc din Sibiu” (dezambiguizarea față de QNT) și cifra exactă 24,4 g; „Comandă online” iese. **La aplicare: titlul și meta descrierea se trimit împreună** (altfel Shopify o șterge pe cealaltă).

---

## 4. Întrebări frecvente (7) + „Citește și” – pentru `custom.seo_produs`

Se pun **în locul** celor 4 întrebări actuale din secțiunea SEO, în același format (`<p><strong>întrebare</strong></p><p>răspuns</p>`), ca să rămână un singur FAQPage în JSON-LD. Fiecare răspuns e un singur paragraf de 40–60 de cuvinte, care începe cu răspunsul direct și conține cel puțin o cifră.

```html
<h3>Întrebări frecvente</h3>
<p><strong>Prime Whey de la Prime Supplements e același produs cu QNT Prime Whey?</strong></p>
<p>Nu. Prime Whey este proteina din zer a mărcii proprii Prime Supplements, brand românesc din Sibiu (Prime Sport Supplements SRL, Cisnădie, din 2022). QNT Prime Whey este produsul unei alte mărci, fără legătură cu noi. Tubul nostru de 2 kg are 66 de porții de 30 g, cu în jur de 24 g de proteine pe porție.</p>
<p><strong>Câte proteine are Prime Whey într-o porție și la 100 g?</strong></p>
<p>O porție de 30 g are 24,4 g de proteine la aroma Bourbon Vanilla, adică 81,5 g la 100 g de pudră, conform declarației nutriționale de pe tub. Celelalte șase arome au 23,7–24,4 g de proteine pe porție, deci aproximativ 79–81,5 g la 100 g. Valorile exacte ale fiecărei arome sunt pe lateralul tubului.</p>
<p><strong>Prime Whey se amestecă cu apă sau cu lapte?</strong></p>
<p>Cu oricare: eticheta spune o măsură (30 g) la 150–200 ml de apă sau lapte. Cu apă, porția rămâne la aproximativ 120 kcal și 24 g de proteine, cât scrie în declarația nutrițională; laptele adaugă propriile calorii și proteine, în funcție de tipul ales. Tabelul fiecărei arome e tipărit pe lateralul tubului.</p>
<p><strong>Conține Prime Whey lactoză?</strong></p>
<p>Prime Whey conține lapte (zer), deci este un alergen declarat pe etichetă. Lactoza nu este trecută separat în declarația nutrițională; zaharurile totale sunt 1,3 g la porția de 30 g (Bourbon Vanilla). Eticheta mai avertizează că produsul poate conține urme de ou, soia și gluten. Dacă ai intoleranță sau alergie, întreabă medicul.</p>
<p><strong>Când și de câte ori pe zi se ia Prime Whey?</strong></p>
<p>Eticheta recomandă 1–4 porții de 30 g pe zi, în funcție de necesarul proteic, fără un moment fix al zilei. Patru porții înseamnă aproximativ 97,6 g de proteine din shake. O poți lua după antrenament, la micul dejun sau între mese, cum îți este comod, fără să depășești 4 porții pe zi.</p>
<p><strong>Este Prime Whey bună pentru slăbit?</strong></p>
<p>Prime Whey nu este un produs de slăbit și nu promite scădere în greutate. Este un supliment cu conținut ridicat de proteine: o porție de 30 g are aproximativ 120 kcal și 24 g de proteine. Proteinele contribuie la menținerea masei musculare. Alimentația și activitatea fizică rămân pe primul loc.</p>
<p><strong>Cât ține un tub de 2 kg și cât costă o porție?</strong></p>
<p>Tubul de 2 kg are 66 de porții de 30 g: la o porție pe zi îți ajunge 66 de zile, iar la două porții pe zi, 33 de zile. La prețul de 390 de lei, o porție costă aproximativ 5,91 lei (19,50 lei la 100 g). Tubul de 1 kg are 33 de porții, cu aceleași arome.</p>

<h3>Citește și</h3>
<ul>
<li><a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv</a></li>
<li><a href="/blogs/news/izolat-vs-concentrat-proteic">Izolat vs concentrat proteic: merită diferența de preț?</a></li>
<li><a href="/blogs/news/cand-se-ia-proteina">Când se ia proteina: înainte sau după antrenament? Ce contează</a></li>
</ul>
```

Numărul de cuvinte al fiecărui răspuns (verificat cu script): vezi tabelul din secțiunea 6.

---

## 5. Ce trebuie verificat de Marius

1. **Prețul pe porție:** tabelul comun „Care proteină Prime ți se potrivește” (snippetul de temă) afișează **5,90 lei**, iar meta descrierea și ciorna **5,91 lei** (390 ÷ 66 = 5,909). Propun 5,91 peste tot; snippetul se corectează separat (e fișier de temă, cu aprobare).
2. **[DECIS 1.12: Marius – „pastreaza preturile”; sumele în lei rămân, se actualizează la orice schimbare de preț]** **Prețul de 390 de lei** din ultima întrebare și din „Ce primești pentru preț” se învechește la orice schimbare de preț. Alternativa: scoatem suma în lei și păstrăm doar „66 de porții” (prețul pe 100 g îl arată oricum Shopify lângă preț). Spune ce preferi.
3. **„din 2022”, „Cisnădie”** în răspunsul despre QNT: sunt din schema Organization și din `DEZAMBIGUIZARE-NUME-2026-11-16.md` (aprobat 16.11). Confirmă că vrei anul în text.
4. **„Produs pentru”** în loc de „Fabricat pentru”: eticheta (blocul comun din `top50/label_facts.md`, citat în `seo/creatina/legal_creatina.md` §1.1) scrie „Produs pentru:”; descrierea live scrie „Fabricat pentru:”. Am pus formularea de pe etichetă; confirmă pe tubul de 2 kg.
5. **Intervalul 23,7–24,4 g** pe arome vine din secțiunea SEO live, nu dintr-un tabel salvat în repo pentru fiecare aromă. Dacă ai pozele etichetelor celorlalte 6 arome, le verific; altfel rămâne „în jur de 24 g”.
6. **Lactoza:** eticheta nu o declară; răspunsul spune exact asta și dă zaharurile totale. Dacă există o fișă tehnică cu lactoza, putem pune cifra.
7. **Testarea pe lot** (cerută în plan la „Ce primești pentru preț”): nu am găsit niciun document în repo, deci nu am scris nimic. Dacă ai buletine de analiză, se adaugă.
8. **Întrebarea „E bună pentru slăbit?”:** formulată fără promisiuni, cu mențiunea autorizată „menținerea masei musculare”. Dacă preferi să nu apară deloc cuvântul „slăbit” pe pagină, o înlocuiesc cu „Ce diferență e între tubul de 2 kg și cel de 1 kg?” (există deja live).

---

## 6. Diff față de textul actual, pe scurt

| Element | Acum | Propus |
|---|---|---|
| Titlu SEO | „Proteină whey Prime Whey 2 kg, 66 porții \| Prime Supplements” | neschimbat |
| Meta descriere | „…circa 24 g proteine…, aproximativ 5,91 lei pe porție. 7 arome. Comandă online.” | + „de la Prime Supplements”, „24,4 g”, „Brand românesc din Sibiu”; – „Comandă online” |
| Prima frază | „…de la Prime Supplements, în tubul mare de 2000 g…” | + „brand românesc din Sibiu”, cifra 24,4 g în primul paragraf |
| Paragrafele 2–3 de prezentare | ingrediente, mod de folosire, arome în proză | mutate în secțiuni separate (Ingrediente, Mod de utilizare) |
| Valori nutriționale | listă cu 6 rânduri | **tabel** porție 30 g / 100 g (aceleași cifre) |
| „Ce primești pentru preț” | nu există | **nou**: 66 porții, 5,91 lei/porție, 19,50 lei/100 g, ISO 22000, 7 arome, îndulcitori declarați |
| Tabel comparativ pe 100 g | există (snippet de temă) | neatins, nu se dublează |
| FAQ | 4 întrebări (conținut, când, 2 kg vs 1 kg, alergeni) | **7**: QNT (nou), proteine pe porție/100 g (nou), apă sau lapte (nou), lactoză (nou, preia alergenii), când/câte porții (rescris cu cifră), slăbit (nou, conform), cât ține și cât costă (preia 2 kg vs 1 kg) |
| „Citește și” | 3 ghiduri | aceleași 3 (linkurile verificate live) |
| „Fabricat pentru” | descriere live | „Produs pentru” (ca pe etichetă) – de confirmat |

**Cuvinte pe răspuns FAQ (primul paragraf = tot răspunsul):** QNT 57 · proteine 54 · apă/lapte 52 · lactoză 52 · când 52 · slăbit 50 · cât ține 58 (numărate cu script, 1.12.2026). Titlu 60 de caractere, meta 148.
