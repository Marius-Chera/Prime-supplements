# Pachete refăcute și pachete noi (13.12.2026)

Aprobare: Marius, 13.12.2026, „da” pe `analiza-concurenta-2026-12-13/PROPUNERI-PACHETE-WINTER-ARC-COMPARATOR-2026-12-13.md`, §A (pachetele fără stoc) și §B (pachete noi).

## Ce s-a întâmplat cu pachetele vechi
- Aplicația Shopify Bundles **nu poate schimba componentele** pachetelor vechi. Am încercat pe Pre-Workout Power (15577150095735) și aplicația a răspuns „This product is currently owned by a different app”. Pachetele vechi au fost create prin API, nu din aplicație. Am anulat modificarea, iar produsul a rămas neatins (verificat prin API).
- Deci, conform instrucțiunilor, am creat **pachete noi în locul celor vechi**, cu handle-uri noi. **Cele 5 pachete vechi au rămas neatinse:** ACTIVE, stoc 0, în Reduceri, cu textele cu Creapure®/shaker/căpșuni.
- Un redirect de la handle-ul vechi la cel nou nu funcționează cât timp produsul vechi există. Shopify aplică redirectul doar pe o adresă care dă 404.
- **Cere „da” separat de la Marius:** arhivarea (sau ștergerea) celor 5 pachete vechi, apoi redirecturile vechi → noi:

| Pachet vechi (neatins) | id | → pachet nou |
|---|---|---|
| `pachet-starter-forta-prime-whey-2kg-creatina-creapure` | 15577150751095 | `pachet-starter-forta-prime-whey-2kg-creatina-micronizata` |
| `pachet-pre-workout-power-nitrox-3d-creatina-creapure` | 15577150095735 | `pachet-pre-workout-power-nitrox-3d-creatina-micronizata` |
| `pachet-daily-fit-fiber-creatina-creapure` | 15577150620023 | `pachet-daily-fit-fiber-creatina-micronizata` |
| `pachet-starter-incepator-prime-whey-1kg-creapure-shaker` | 15577159795063 | `pachet-incepator-prime-whey-1kg-creatina-micronizata-whey-go` |
| `pachet-mix-9-batoane-proteice` | 15577159762295 | `pachet-mix-9-batoane-proteice-caramel-sarat-cocos` |

## Tabel – cele 8 pachete (toate LIVE, ACTIVE, 13.12.2026)

| # | Handle (`/products/…`) | Componente | Preț | Tăiat (suma de azi) | Reducere | Marjă brută* | id produs | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | `pachet-starter-forta-prime-whey-2kg-creatina-micronizata` | Prime Whey 2 kg (7 arome la alegere) + creatină micronizată 300 g | **409** | 459 (390 + 69) | −11 % | 28,0 % (25,0 %) | 15632744350071 | ACTIVE |
| 2 | `pachet-pre-workout-power-nitrox-3d-creatina-micronizata` | Nitrox 3D (4 arome) + creatină micronizată 300 g | **229** | 259 (190 + 69) | −12 % | 52,5 % (50,0 %) | 15632744087927 | ACTIVE |
| 3 | `pachet-daily-fit-fiber-creatina-micronizata` | Fiber portocală roșie + creatină micronizată 300 g | **179** | 199 (130 + 69) | −10 % | 58,4 % (55,9 %) | 15632744218999 | ACTIVE |
| 4 | `pachet-incepator-prime-whey-1kg-creatina-micronizata-whey-go` | Prime Whey 1 kg (7 arome) + creatină micronizată 300 g + 5 plicuri Prime Whey Go (5 arome) | **299** | 334 (215 + 69 + 5 × 10) | −10 % | 35,9 % (33,4 %) | 15632746938743 | ACTIVE |
| 5 | `pachet-mix-9-batoane-proteice-caramel-sarat-cocos` | 6 × baton caramel sărat + 3 × baton cocos și caramel (55 g) | **68** | 76,50 (9 × 8,50) | −11 % | 34,7 % (32,1 %) | 15632746054007 | ACTIVE |
| 6 | `pachet-masa-musculara-emperor-mass-3kg-creatina-micronizata` | Gainer Emperor Mass 3 kg (2 arome) + creatină micronizată 300 g | **409** | 459 (390 + 69) | −11 % | 29,0 % (26,0 %) | 15632744481143 | ACTIVE |
| 7 | `pachet-antrenament-seara-nitrox-no-stim-eaa` | Nitrox No-Stim (Ice Blueberry) + EAA (4 arome) | **339** | 380 (205 + 175) | −11 % | 50,9 % (48,4 %) | 15632744874359 | ACTIVE |
| 8 | `pachet-energie-inainte-de-sala-crema-de-orez-nitrox-3d` | Cremă de orez brioșă cu afine 1 kg + Nitrox 3D (4 arome) | **229** | 260 (70 + 190) | −12 % | 44,2 % (41,7 %) | 15632744972663 | ACTIVE |

\* Marjă brută = (preț fără TVA − cost de achiziție) / preț fără TVA. Am calculat cu TVA 21 % pe tot, inclusiv la crema de orez și la gainer, care în comenzi apar cu 11 %, deci marja reală e mai mare. În paranteză e marja după încă 2,5 % cost de încasare. Pachetele nu primesc coduri și nu dau comision, deci nu am scăzut nimic pentru ele. Ținta era minimum 25 %, și toate o ating.

## Costurile folosite (Oblio, raportul de stocuri, gestiunea online 228124, citit pe 13.12)
Am luat **cel mai mare** preț de achiziție fără TVA dintre loturile din stoc (varianta prudentă):

| Produs | Cost fără TVA |
|---|---|
| Creatină micronizată 300 g (PRIME CREATINE MONOHYDRATE PUREMICRONIZED 300G) | 25,48 (loturi 24,17–25,48) |
| Prime Whey 2 kg | 217,85 (loturi 160,51–217,85) |
| Prime Whey 1 kg | 116,13 (loturi 85,43–116,13) |
| Emperor Mass 3 kg | 214,41 (loturi 149,28–214,41) |
| Nitrox 3D 500 g | 64,45 |
| Nitrox No-Stim 660 g | 94,80 |
| EAA 500 g | 42,78 |
| Fiber 500 g | 36,09 |
| Prime Whey Go, plic 30 g | 3,362 |
| Baton proteic 55 g (caramel sărat / cocos) | 4,08 |
| Cremă de orez brioșă cu afine 1 kg | 41,16 |

Calcul (preț fără TVA = preț / 1,21):
1. Starter Forță: 338,02 − (217,85 + 25,48 = 243,33) = 94,69 → 28,0 %.
2. Pre-Workout Power: 189,26 − 89,93 = 99,33 → 52,5 %.
3. Daily Fit: 147,93 − 61,57 = 86,36 → 58,4 %.
4. Începător: 247,11 − (116,13 + 25,48 + 16,81 = 158,42) = 88,69 → 35,9 %.
5. Mix batoane: 56,20 − 36,72 = 19,48 → 34,7 %.
6. Masă Musculară: 338,02 − 239,89 = 98,13 → 29,0 %.
7. Antrenament Seara: 280,17 − 137,58 = 142,59 → 50,9 %.
8. Energie: 189,26 − 105,61 = 83,65 → 44,2 %.

Prețul tăiat este suma prețurilor de vânzare de azi ale componentelor (prețul variantei, nu compareAt), citite din Admin API pe 13.12.

## Decizii luate singur (de confirmat de Marius)
- **Pachete noi în locul celor vechi**, cu handle-uri noi (aplicația nu permite altceva, vezi mai sus). Vechile rămân până la „da” pentru arhivare și redirecturi.
- **Mix 9 batoane: 6 caramel sărat + 3 cocos și caramel**, nu 5 + 4. Stocul real de batoane la bucată e 19 (caramel sărat) și 7 (cocos). Cele „29” și „13” din cerere includeau și cutiile de 12. Cu 5 + 4 ar fi fost disponibil 1 pachet, cu 6 + 3 sunt disponibile 2. Stocul e foarte mic: pachetul se epuizează repede, dacă batoanele la bucată nu se completează din cutii (stocul nu l-am atins).
- **Începător, plicurile Whey Go:** o singură componentă „Prime Whey Go, plic 30 g”, cantitatea 5, cu aroma la alegere. Cele 5 plicuri au aceeași aromă, iar aplicația nu permite 5 arome diferite într-o singură componentă. Arome oferite: doar cele cu stoc la plic (Strawberry Cheesecake, White Chocolate Raspberry, Toffee Chocolate, Salted Caramel, Blueberry Vanilla, câte 45). Chocolate Coconut și Bourbon Vanilla au stoc 0 la plic și sunt scoase. Formatul e fixat pe „Plic 30g”, deci cutia de 15 nu apare. Shakerul (stoc 0) nu mai e în pachet.
- **Energie înainte de sală: Nitrox 3D, nu Combat Pro 2.0.** Nitrox 3D are stoc 154 în 4 arome, iar Combat Pro 2.0 are 64 (Mango doar 18). Nitrox 3D are și cost mai mic (64,45 față de ~96 lei), deci marja e mai bună.
- **Crema de orez din pachetul Energie are aromă fixă (brioșă cu afine).** Aromele de cremă de orez sunt produse separate în Shopify, nu variante, iar aplicația oferă alegerea doar între variantele aceluiași produs. Am ales aroma cu cel mai mare stoc (191). Aroma la alegere rămâne la Nitrox 3D. Titlul și descrierea spun clar că aroma de cremă e fixă.
- Numele opțiunilor au fost scurtate după modelul pachetelor existente: „Aromă Prime Whey”, „Aromă Nitrox 3D”, „Aromă EAA”, „Aromă Emperor Mass”, „Aromă plicuri Whey Go”. Valorile au fost corectate doar pe pachete: „Strawberry &amp;amp; Kiwi” → „Strawberry & Kiwi”, „Toffe Chocolate” → „Toffee Chocolate”, „Salted caramel” → „Salted Caramel”. Pe produsele EAA și Whey Go valorile cu greșeli au rămas neatinse (nu am voie să le modific).
- Imaginile sunt pozele existente ale componentelor, copiate ca media nouă pe fiecare pachet, cu alt text propriu. Pozele vechi ale pachetelor arată Creapure® sau aromele lipsă. Nu am generat imagini noi. Dacă vrei o imagine compusă în stilul pachetelor, se poate face separat.
- Eticheta Google `mm-google-shopping.custom_label_0` („exclus” pe pachetele vechi) **nu a fost pusă** pe cele noi, pentru că nu se știe cine o scrie (vezi `seo/creatina/raport-saptamanal/diagnoza-2026-11-05.md`).

## Cum s-au făcut
1. Shopify Bundles (Claude in Chrome) → Create bundle → componentele. Pentru batoane și Whey Go am fixat formatul cu „Set a default value”.
2. Admin API: titlu, handle, tip „Pachet”, tag-uri `pachet` + `reduceri`, vendor Prime Supplements, categorie (proteine / batoane), descriere în stilul pachetelor existente (doar mențiuni UE autorizate: proteine, creatină 3 g/zi; fără furnizor sau fabrică), SEO (titlul și descrierea trimise împreună), 2–3 imagini cu alt text, preț și compareAt, nume de opțiuni.
3. Colecțiile automate: toate 8 sunt în Reduceri și **nu** sunt în „Eligibile coduri reducere” (verificat).
4. Am pus ACTIVE, apoi am verificat publicarea pe Online Store, Google, Facebook și Shop: toate `true`. Pe un produs DRAFT, publishablePublish nu se păstrează; publicarea s-a confirmat după ACTIVE.

## Verificare pe site (built-in browser, `/products/<handle>.js`, 13.12)
- Toate 8: `available: true`, toate variantele disponibile (7/7, 4/4, 1/1, 35/35, 1/1, 2/2, 4/4, 4/4), preț și preț tăiat corecte, aromele la alegere afișate.
- Colecția Reduceri are acum 24 de produse, inclusiv cele 8 noi (și cele 5 vechi, fără stoc).
- Testul de coș: `/cart/add.js` cu Începător [Salted Caramel / Toffee Chocolate] (299 lei) + Mix batoane (68 lei) → `/cart.js` total 367 lei → `/cart/clear.js` → coș gol. Fără permalink, fără checkout.

## Ce nu s-a atins
Stocuri, alte produse (inclusiv cele 5 pachete vechi), coduri, teme, checkout. Nu s-au salvat date personale.
