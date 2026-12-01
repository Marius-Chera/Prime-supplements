# Balanța SAGA: septembrie, octombrie și noiembrie 2026 (Prime Sport Supplements)

Sursa este baza SAGA C trimisă de Eurotax pe 01.12.2026 (`01-12-2026_16-53-09_cfb3.zip`, link WeTransfer de la Marius). A fost citită doar în citire. Originalul e în `D:\Prime Supplements\contabilitate-saga\arhiva-2026-12-01\`, iar copia de lucru în `lucru\CONT_BAZA_copie.FDB`; copia din 26.11 e păstrată ca `lucru\CONT_BAZA_copie_2026-11-26.FDB`. Registrul are 84.979 de note, ultima din 01.12.2026.

Balanțele sunt refăcute de Claude din registrul jurnal, pe conturi sintetice (`balanta-luna.sh` → `comparatii/balanta-sint-2026-09/10/11.json`). **Toate trei sunt echilibrate pe fiecare coloană** (sold inițial, rulaj lună, sold final).

> Cifrele sunt citite din evidența contabilei și nu sunt o opinie contabilă.

**Ce luni sunt închise în SAGA:** ianuarie–octombrie sunt închise (gestiune, 371, TVA, venituri/cheltuieli). **Noiembrie nu e închis**: sunt trecute doar facturile de vânzare, câteva încasări și trei plăți la furnizori.

## 1. Rezultatul pe luni

| | Septembrie | Octombrie | Noiembrie (parțial) |
|---|---|---|---|
| Venituri totale (clasa 7) | 228.345,58 | 258.813,73 | 195.680,03* |
| – vânzări mărfuri (707) | 213.636,85 | 252.423,28 | 191.310,80 |
| Cheltuieli totale (clasa 6) | 297.516,41 | 229.281,18 | 2.476,03* |
| – costul mărfii vândute (607) | 183.731,18 | 145.842,87 | – (neînregistrat) |
| **Rezultatul lunii** | **−69.170,83** | **+29.532,55** | nu se poate calcula |
| Marjă brută (707 − 607) | 14 % | 42 % | – |
| **Rezultat cumulat de la 1 ianuarie (121)** | **−174.353,31** | **−144.820,76** | – |

\* În noiembrie lipsesc descărcarea de gestiune (607), facturile de la furnizori, reclamele, salariile, chiria și amortizarea. Cifra de cheltuieli nu înseamnă nimic până nu termină contabila luna.

**Septembrie cu octombrie la un loc:** vânzări 466.060, cost marfă 329.574, marjă 29 %, pierdere 39.638 lei. Costul din septembrie a fost umflat de factura ARBOS (trecută în SAGA pe 30.09, recepționată în Oblio pe 1.10), deci octombrie a ieșit cu cost mai mic. Explicația e în `SAGA-ARHIVA-2026-11-26.md`.

## 2. Cheltuielile (septembrie și octombrie, luni închise)

| Cheltuială | Septembrie | Octombrie |
|---|---|---|
| 607 Marfa vândută | 183.731,18 | 145.842,87 |
| 6232 Reclamă | 30.141,64 | 17.457,42 |
| 641 + 6461 Salarii și contribuții | 10.060,00 | 15.391,00 |
| 6811 Amortizare | 14.295,12 | 14.295,14 |
| 628 Servicii de la terți | 14.672,54 | 8.447,69 |
| 624 Transport (curierat) | 13.701,47 | 7.270,10 |
| 608 Ambalaje | 4.035,23 | 5.631,30 |
| 6123 Chirii | 5.311,29 | 5.311,29 |
| 613 Asigurări | 2.214,34 | 2.273,89 |
| 6588 Marfă scoasă din gestiune | 8.530,82 | 489,25 |
| 602x/603/604/605x Materiale, combustibil, utilități | 7.453,58 | 3.523,44 |
| 666 Dobânzi | 1.349,85 | 1.336,72 |
| Altele (poștă, bancă, donații, curs valutar etc.) | 2.019,35 | 2.011,07 |
| **Total** | **297.516,41** | **229.281,18** |

În octombrie, reclama din SAGA (17.457) e mult sub septembrie (30.142). Probabil nu toate facturile Meta/Google din octombrie sunt încă în contabilitate. De verificat cu `META-CHITANTE-VERIFICARE-2026-11-26.md` și `GOOGLE-ADS-FACTURI-PE-CONTACT-2026-11-26.md`.

## 3. Solduri la sfârșit de lună

| Cont | 30.09 | 31.10 | 30.11 (parțial) |
|---|---|---|---|
| Mărfuri (371) | 520.727,71 | 629.034,30 | 629.034,30 (fără mișcări) |
| Clienți (4111) | 274.564,20 | 302.717,49 | 266.216,27 |
| Avansuri la furnizori (4091) | 30.642,37 | 22.555,77 | 21.468,95 |
| TVA de recuperat (4424) | 30.717,11 | 38.037,43 | 38.037,43 |
| Bancă lei (5121) | 112.631,62 | 55.832,13 | 269.375,54* |
| Bancă valută (5124) | 1.761,74 | 1.900,57 | 1.900,57 |
| Casă (5311) | 26.247,94 | 44.497,49 | 64.984,65 |
| Avansuri de trezorerie (542) | 33.000,00 | 33.000,00 | 33.000,00 |
| **Furnizori (401)** | **257.224,79** | **287.865,28** | **247.865,28** |
| Salarii de plată (421) | 5.968,00 | 8.931,00 | 8.931,00 |
| Asociați, conturi curente (4551) | 1.262.831,16 | 1.279.788,70 | 1.279.788,70 |
| Alte împrumuturi (167) | 250.250,85 | 243.079,66 | 243.079,66 |
| Mijloace de transport (2133) / amortizare (2813) | 651.509,64 / 355.281,13 | 651.509,64 / 369.041,76 | amortizarea pe noiembrie nu e încă trecută |

\* În noiembrie banca are trecute încasările (256.539), dar ca plăți doar cele trei către furnizori (42.996). Soldul real e mult mai mic.

**Capitaluri proprii la 31.10:** 5.000 + 40 − 187.564,75 (pierderi reportate) − 144.820,76 (pierderea anului) = **−327.345,51 lei**. La 30.09 erau −356.878,06; s-au îmbunătățit cu profitul din octombrie. Firma rămâne finanțată de asociați (4551 + 167 ≈ 1,52 milioane).

## 4. Ce s-a schimbat față de baza din 26.11

- **Plăți noi la furnizori în noiembrie:** Muscle Shop 20.000 (05.11), Nutrafit Distributions 20.000 (26.11), Trif E.E. Alexandru PFA 2.996 (02.11). Pe 26.11 SAGA nu avea nicio plată către Muscle Shop sau Nutrafit. Ambele plăți sunt deja legate de facturi în Total Admin (JURNAL, 1.12).
- Rulajul din septembrie s-a corectat puțin. Furnizorii la 30.09 sunt 257.224,79 (în raportul din 20.11 erau 258.428,46), iar rezultatul lunii e neschimbat.
- Vânzările din noiembrie în SAGA: 191.310,80 (707), față de 181.108 pe 26.11.

## 5. De întrebat contabila

1. **Noiembrie:** când se închide (descărcarea de gestiune, facturile de la furnizori, reclamele, salariile)? Fără asta, balanța pe noiembrie arată doar vânzările.
2. **Reclama din octombrie** (17.457 față de 30.142 în septembrie): sunt trecute toate facturile Meta și Google din octombrie?
3. Rămân deschise întrebările din `RAPORT-BALANTA-SEPTEMBRIE-2026.md` (6588, avansurile de trezorerie de 33.000 în 542).
