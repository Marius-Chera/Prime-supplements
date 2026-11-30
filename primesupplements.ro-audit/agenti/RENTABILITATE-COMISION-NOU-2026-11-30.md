# Rentabilitatea B2B cu comisionul nou al agentului (30.11.2026)

Cererea lui Marius (30.11): „tu aici separat să ne socotești dacă suntem rentabili sau nu”, după regula nouă de comision:
- doar produsele Prime Supplements;
- batoanele și shot-urile (Energy Pump Shot, Fat Burning Booster Shot) au 1 leu pe bucată: cutia de 12 batoane = 12 lei, cutia de 20 de shot-uri = 20 lei;
- restul produselor Prime au 3 % din valoarea cu TVA;
- produsele altor firme nu au comision;
- fără comision sub listă și la prețuri preferențiale;
- agentul facturează suma **cu TVA inclus** (3.000 lei rămân 3.000 lei).

## Pe scurt: da, suntem rentabili

- La prețurile din lista **„B2B standard”** (55 de produse), **toate produsele rămân pe profit** după costul din Oblio și comisionul nou. Niciunul nu coboară sub 10 % marjă.
  - Cea mai mică marjă e **22 %**: Pure Isolate, Prime Whey 1 kg, unt de caju.
  - Marja medie e **38 %** din prețul fără TVA.
- **Comisionul nou e mai mic decât cel din contract (5 % din prețul fără TVA)** la toate produsele, în afară de batoane și shot-uri.
  - Trif e plătitor de TVA, deci factura lui de comision „cu TVA inclus” are TVA în ea, pe care Prime îl deduce. 3 % din valoarea cu TVA înseamnă, pentru Prime, exact **3 % din prețul fără TVA**, față de 5 % în contract.
  - **De confirmat cu contabila:** deducerea TVA-ului de pe factura de comision.
- **Batoanele și shot-urile costă mai mult decât înainte, dar rămân bune:**

  | Produs | Comision acum | Comision vechi (5 %) | Marja Prime după comision |
  |---|---|---|---|
  | Batoane, cutia de 12 | 12 lei (9,92 fără TVA) | 4,90 lei | **40 %** |
  | Energy Pump Shot, cutia de 20 | 20 lei (16,53 fără TVA) | 5,50 lei | **39 %** |
  | Fat Burning Booster Shot, cutia de 20 | 20 lei (16,53 fără TVA) | 5,50 lei | **40 %** (prețul B2B urcat la 110 lei, ca la Energy) |

  Fat Burning: prețul B2B a fost urcat de la 98 la **110 lei fără TVA** (Marius, 30.11), ca la Energy Pump Shot. Câștigul pe cutie crește de la 32,45 la **44,45 lei**; comisionul ia acum ~15 % din preț. Regula de comision rămâne cum e.
- **Ce nu e în calcul** (scade marja reală): transportul Cargus la comenzile mici, care se refacturează sub 1.000 lei, conform contractului; decontul de combustibil; reducerile date de agent. Sub listă oricum nu primește comision.

## Cum s-a calculat

- **Prețul:** lista „B2B standard” din Prime B2B (`prime-b2b/liste/standard-portofoliu-2026-10-26.json`, fără TVA), cu cota TVA din Oblio (aceeași ca pe factură).
- **Costul:** ultimul NIR din Oblio, din `PROFIT-B2B-2026-10-26.md` (citit pe 26.10.2026).
- **Comisionul:** regula `prime-b2b/comisioane/prime-3-la-suta-2026-11.json`.
  - „Comision nou” = ce facturează agentul (cu TVA inclus).
  - „Cost real” = suma fără TVA (÷ 1,21), adică ce rămâne cost după deducerea TVA-ului.
- **Profitul** = preț fără TVA − cost − costul real al comisionului. Marja = profit ÷ prețul fără TVA.
- Tabelul e ordonat după marjă, de la cea mai mică.

| Produs | Listă B2B fără TVA | TVA Oblio | Cu TVA | Cost Oblio | Comision nou (facturat, cu TVA) | Cost real comision (fără TVA) | Comision vechi 5% | Profit Prime / buc. | Marjă |
|---|---|---|---|---|---|---|---|---|---|
| Izolat proteic Pure Isolate – 2 kg | 391,00 | 21% | 473,11 | 292,48 | 14,19 (3% din cu TVA) | 11,73 | 19,55 | 86,79 | 22% |
| Unt de caju Prime Health – 600 g | 73,00 | 11% | 81,03 | 54,80 | 2,43 (3% din cu TVA) | 2,01 | 3,65 | 16,19 | 22% |
| Prime Whey – proteină din zer, 1 kg | 142,00 | 21% | 171,82 | 106,14 | 5,15 (3% din cu TVA) | 4,26 | 7,10 | 31,60 | 22% |
| Instant Oat Cream – 800 g | 41,00 | 21% | 49,61 | 30,42 | 1,49 (3% din cu TVA) | 1,23 | 2,05 | 9,35 | 23% |
| Pre-workout Nitrox No-Stim – 660 g | 119,00 | 21% | 143,99 | 87,56 | 4,32 (3% din cu TVA) | 3,57 | 5,95 | 27,87 | 23% |
| Unt de migdale Prime Health – 600 g | 70,00 | 11% | 77,70 | 52,00 | 2,33 (3% din cu TVA) | 1,93 | 3,50 | 16,07 | 23% |
| Gainer Emperor Mass – 3 kg | 299,00 | 21% | 361,79 | 214,41 | 10,85 (3% din cu TVA) | 8,97 | 14,95 | 75,62 | 25% |
| Prime Whey – proteină din zer, 2 kg | 274,00 | 21% | 331,54 | 196,94 | 9,95 (3% din cu TVA) | 8,22 | 13,70 | 68,84 | 25% |
| Complete Collagen lichid – 500 ml | 102,00 | 21% | 123,42 | 73,00 | 3,70 (3% din cu TVA) | 3,06 | 5,10 | 25,94 | 25% |
| Citrus Bergamot – 80 capsule | 99,00 | 21% | 119,79 | 69,91 | 3,59 (3% din cu TVA) | 2,97 | 4,95 | 26,12 | 26% |
| Prosop de sală Prime | 38,00 | 21% | 45,98 | 27,00 | 1,38 (3% din cu TVA) | 1,14 | 1,90 | 9,86 | 26% |
| Creatină Creapure® – 500 g | 104,00 | 21% | 125,84 | 72,76 | 3,78 (3% din cu TVA) | 3,12 | 5,20 | 28,12 | 27% |
| Pre-workout Combat Pro 2.0 – 660 g | 136,00 | 21% | 164,56 | 95,80 | 4,94 (3% din cu TVA) | 4,08 | 6,80 | 36,12 | 27% |
| Cluster Bomb intra-workout – 1 kg | 127,00 | 21% | 153,67 | 89,39 | 4,61 (3% din cu TVA) | 3,81 | 6,35 | 33,80 | 27% |
| Cremă de orez Creamy Rice – 1 kg | 50,00 | 11% | 55,50 | 35,36 | 1,67 (3% din cu TVA) | 1,38 | 2,50 | 13,26 | 27% |
| Turmeric cu piperină – 80 capsule | 55,00 | 21% | 66,55 | 36,69 | 2,00 (3% din cu TVA) | 1,65 | 2,75 | 16,66 | 30% |
| Creatină Creapure® – 300 g | 67,00 | 21% | 81,07 | 44,24 | 2,43 (3% din cu TVA) | 2,01 | 3,35 | 20,75 | 31% |
| Citrat de magneziu – 80 capsule | 40,00 | 21% | 48,40 | 25,91 | 1,45 (3% din cu TVA) | 1,20 | 2,00 | 12,89 | 32% |
| Scorțișoară Ceylon bio – 200 g | 35,00 | 11% | 38,85 | 22,95 | 1,17 (3% din cu TVA) | 0,97 | 1,75 | 11,08 | 32% |
| Fat Burning Booster Shot – cutie 20 x 25 ml | 110,00 (era 98) | 21% | 133,10 | 49,02 | 20,00 (20 lei/cutie) | 16,53 | 5,50 | 44,45 | 40% |
| L-carnitină 1000 – 80 capsule | 58,00 | 21% | 70,18 | 36,36 | 2,11 (3% din cu TVA) | 1,74 | 2,90 | 19,90 | 34% |
| Silimarină – 80 capsule | 58,00 | 21% | 70,18 | 35,82 | 2,11 (3% din cu TVA) | 1,74 | 2,90 | 20,44 | 35% |
| L-glutamină Kyowa® – 500 g | 101,00 | 21% | 122,21 | 61,22 | 3,67 (3% din cu TVA) | 3,03 | 5,05 | 36,75 | 36% |
| Omega-3 – 80 capsule | 40,00 | 21% | 48,40 | 24,43 | 1,45 (3% din cu TVA) | 1,20 | 2,00 | 14,37 | 36% |
| Thermo Core – 120 capsule | 67,00 | 21% | 81,07 | 40,10 | 2,43 (3% din cu TVA) | 2,01 | 3,35 | 24,89 | 37% |
| Water Out tinctură – 500 ml | 42,00 | 21% | 50,82 | 25,00 | 1,52 (3% din cu TVA) | 1,26 | 2,10 | 15,74 | 37% |
| Unt de arahide Prime Health – 600 g | 32,00 | 11% | 35,52 | 18,90 | 1,07 (3% din cu TVA) | 0,88 | 1,60 | 12,22 | 38% |
| Water Out – 120 capsule | 67,00 | 21% | 81,07 | 38,61 | 2,43 (3% din cu TVA) | 2,01 | 3,35 | 26,38 | 39% |
| Nattokinază – 60 capsule | 35,00 | 21% | 42,35 | 20,38 | 1,27 (3% din cu TVA) | 1,05 | 1,75 | 13,57 | 39% |
| Prime Whey Go – cutie 15 plicuri x 30 g | 87,00 | 21% | 105,27 | 50,43 | 3,16 (3% din cu TVA) | 2,61 | 4,35 | 33,96 | 39% |
| Energy Pump Shot – cutie 20 x 25 ml | 110,00 | 21% | 133,10 | 50,33 | 20,00 (20 lei/cutie) | 16,53 | 5,50 | 43,14 | 39% |
| Vitamina C 1000 mg – 80 capsule | 34,00 | 21% | 41,14 | 19,78 | 1,23 (3% din cu TVA) | 1,02 | 1,70 | 13,20 | 39% |
| Recovery BCAA 4:1:1 – 500 g | 87,00 | 21% | 105,27 | 49,73 | 3,16 (3% din cu TVA) | 2,61 | 4,35 | 34,66 | 40% |
| Batoane proteice – cutie 12 x 55 g | 98,00 | 21% | 118,58 | 48,96 | 12,00 (12 lei/cutie) | 9,92 | 4,90 | 39,12 | 40% |
| Potassium Complex – 80 capsule | 39,00 | 21% | 47,19 | 21,99 | 1,42 (3% din cu TVA) | 1,17 | 1,95 | 15,84 | 41% |
| Taurină 1000 mg – 80 capsule | 29,00 | 21% | 35,09 | 16,23 | 1,05 (3% din cu TVA) | 0,87 | 1,45 | 11,90 | 41% |
| Shaker Prime 600 ml | 20,00 | 21% | 24,20 | 11,21 | 0,73 (3% din cu TVA) | 0,60 | 1,00 | 8,19 | 41% |
| Pre-workout Combat Pro – 500 g | 98,00 | 21% | 118,58 | 54,27 | 3,56 (3% din cu TVA) | 2,94 | 4,90 | 40,79 | 42% |
| Pre-workout Nitrox 3D – 500 g | 110,00 | 21% | 133,10 | 58,55 | 3,99 (3% din cu TVA) | 3,30 | 5,50 | 48,15 | 44% |
| Daily Vitamin Formula – 30 plicuri | 93,00 | 21% | 112,53 | 49,46 | 3,38 (3% din cu TVA) | 2,79 | 4,65 | 40,75 | 44% |
| Testo Revive tinctură – 500 ml | 42,00 | 21% | 50,82 | 22,00 | 1,52 (3% din cu TVA) | 1,26 | 2,10 | 18,74 | 45% |
| Cardio Calm tinctură – 500 ml | 42,00 | 21% | 50,82 | 22,00 | 1,52 (3% din cu TVA) | 1,26 | 2,10 | 18,74 | 45% |
| Citrat de zinc 40 mg – 80 capsule | 32,00 | 21% | 38,72 | 16,49 | 1,16 (3% din cu TVA) | 0,96 | 1,60 | 14,55 | 45% |
| NAC 500 mg – 80 capsule | 49,00 | 21% | 59,29 | 24,90 | 1,78 (3% din cu TVA) | 1,47 | 2,45 | 22,63 | 46% |
| Coenzima Q10 200 mg – 80 capsule | 55,00 | 21% | 66,55 | 27,26 | 2,00 (3% din cu TVA) | 1,65 | 2,75 | 26,09 | 47% |
| Ashwagandha KSM-66 – 80 capsule | 46,00 | 21% | 55,66 | 21,88 | 1,67 (3% din cu TVA) | 1,38 | 2,30 | 22,74 | 49% |
| Spirulină – 80 capsule | 43,00 | 21% | 52,03 | 20,34 | 1,56 (3% din cu TVA) | 1,29 | 2,15 | 21,37 | 50% |
| Glycerol Max Pump – 500 g | 64,00 | 21% | 77,44 | 28,87 | 2,32 (3% din cu TVA) | 1,92 | 3,20 | 33,21 | 52% |
| Fiber – băutură cu fibre, 500 g | 82,00 | 21% | 99,22 | 36,09 | 2,98 (3% din cu TVA) | 2,46 | 4,10 | 43,45 | 53% |
| Picolinat de crom – 80 capsule | 35,00 | 21% | 42,35 | 15,29 | 1,27 (3% din cu TVA) | 1,05 | 1,75 | 18,66 | 53% |
| Creatină monohidrată micronizată – 300 g | 57,00 | 21% | 68,97 | 24,17 | 2,07 (3% din cu TVA) | 1,71 | 2,85 | 31,12 | 55% |
| Creatină Ready To Go – cutie 25 plicuri x 10 g | 64,00 | 21% | 77,44 | 26,74 | 2,32 (3% din cu TVA) | 1,92 | 3,20 | 35,34 | 55% |
| Magneziu bisglicinat 300 mg – 80 capsule | 52,00 | 21% | 62,92 | 21,44 | 1,89 (3% din cu TVA) | 1,56 | 2,60 | 29,00 | 56% |
| Aminoacizi esențiali EAA – 500 g | 107,00 | 21% | 129,47 | 42,78 | 3,88 (3% din cu TVA) | 3,21 | 5,35 | 61,01 | 57% |
| Vitamina D3 + K2 – 80 capsule | 46,00 | 21% | 55,66 | 14,88 | 1,67 (3% din cu TVA) | 1,38 | 2,30 | 29,74 | 65% |
