# Christmas Sale 21–27.12.2026 – prețurile calculate pe marjă (13.12.2026)

Marius (13.12): „reducem prețurile pe site cu 10–20 % în funcție de produs, ca să poată comanda clienții fie cu CHRISTMAS10, fie cu codurile de sportivi, și să fie oferta din 21 până în 27; calculezi tu cu cât reduci anumite produse (minim 10 %), ca să avem încă marjă de profit și la produsele cumpărate cu codurile sportivilor, și automat plătim și comision pentru sportivi”.

## Cum am calculat
- **Costul de achiziție (fără TVA):** costurile din Prime Afiliați (tabelul `product_costs`), luate din NIR-urile Oblio din octombrie 2026. La variantele mai mici ale aceluiași produs (de exemplu Creapure 300 g) costul e estimat proporțional cu prețul. Haine, Frutilu, Prime Whey Go și alte câteva produse nu au cost în tabel, deci rămân la prețul de azi.
- **TVA:** cota din comenzile reale (de exemplu Prime Whey 21 %, Creamy Rice 11 %).
- **Comanda cea mai scumpă pentru noi**, după care am calculat:
  - preț de Crăciun, apoi codul sportivului (10 %);
  - comision 10 % din suma plătită cu TVA (setarea din Prime Afiliați: `baseWithoutVat = false`);
  - 2 % taxă de plată, 1 leu ambalaj.
  - Comanda cu `CHRISTMAS10` ne costă mai puțin (fără comision). Comanda cu un cod de 20 % fără comision iese aproape la fel.
- **Regula:** cea mai mare reducere între 10 % și 20 % la care marja rămâne cel puțin 15 % din vânzarea fără TVA. Reducerea e aceeași pe toate variantele unui produs, iar prețul e rotunjit la leu. Produsele care nu suportă nici 10 % rămân la prețul de azi.
- **Transportul nu e inclus.** La comenzile peste 300 lei (transport gratuit) mai scade 20 lei pe colet.
- **Un singur cod pe comandă:** `CHRISTMAS10` nu se combină cu codurile sportivilor (combinesWith.productDiscounts = false).
- **Prețul tăiat:** pe durata ofertei, compareAtPrice = prețul de azi, cel mai mic din ultimele 30 de zile (regula Omnibus). Pe 28.12 se pun înapoi prețul și compareAtPrice de acum, din backup.

## Rezultat (marjă minimă 15 %)
- **40 de produse se reduc:** 30 cu 20 %, celelalte cu 10–19 %.
- **21 de produse nu suportă nici 10 %:** Prime Whey 1 kg și 2 kg, Pure Isolate, Gainer, Creamy Rice (5 arome din 7), batoanele, colagenul, bergamota, turmericul, citratul de magneziu, untul de migdale și altele.
- **133 de produse nu au cost în tabel** (aproape toate hainele, Frutilu, Prime Whey Go): rămân la prețul de azi.
- **Variantele (pe fiecare SKU):** `preturi-craciun-propuse-marja-15.csv` și, pentru comparație, `preturi-craciun-propuse-marja-10.csv`.

## De semnalat (prețuri sub cost la prețul de azi, de verificat)
- **Unt de caju Prime Health 600 g:** se vinde cu 50 lei, iar costul e 54,80 lei fără TVA.
- **Coenzima Q10 200 mg:** se vinde cu 25 lei, iar costul e 27,26 lei fără TVA.
- La ambele, ori prețul de pe site e greșit, ori costul din NIR. Nu am schimbat nimic.

## Tabelul pe produse
| Produs | Preț acum → Crăciun (marjă minimă 15 %) | Reducere | Marjă la comanda cu cod de sportiv + comision: normal → Crăciun | Preț Black Friday | Varianta cu marjă minimă 10 % |
|---|---|---|---|---|---|
| Aminoacizi esențiali EAA – tub de 500 g | 175→140 | 20% | 52% → 43% | 137 | 20% (140 lei) |
| Ashwagandha KSM-66® – 80 capsule | 59→47 | 20% | 33% → 20% | 50 | 20% (47 lei) |
| Citrat de zinc 40 mg – 80 de capsule | 55→44 | 20% | 43% → 32% | 55 | 20% (44 lei) |
| Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg | 220→176 | 20% | 30% → 16% | 172 | 20% (176 lei) |
| Creatină Creapure® monohidrată | 180→144 | 20% | 30% → 17% | 140 | 20% (144 lei) |
| Creatină monohidrată micronizată fără aromă, 300 g | 69→55 | 20% | 36% → 24% | 77 | 20% (55 lei) |
| Creatină Ready To Go – plicuri efervescente 10 g | 110→88 | 20% | 52% → 43% | 90 | 20% (88 lei) |
| Daily Vitamin Formula – vitamine și minerale, 30 de plicuri | 160→128 | 20% | 43% → 32% | 125 | 20% (128 lei) |
| Energy Pump Shot – pre-workout lichid, fiole de 25 ml | 170→136 | 20% | 45% → 35% | 133 | 20% (136 lei) |
| Fat Burning Booster Shot – fiole de 25 ml | 170→136 | 20% | 46% → 36% | - | 20% (136 lei) |
| Fiber – băutură cu fibre, aromă portocală roșie, 500 g | 130→104 | 20% | 51% → 43% | 109 | 20% (104 lei) |
| Glycerol Max Pump – monostearat de glicerol, 500 g | 85→68 | 20% | 38% → 26% | 75 | 20% (68 lei) |
| L-carnitină 1000 – 80 capsule | 100→80 | 20% | 35% → 23% | 80 | 20% (80 lei) |
| L-glutamină Recovery Glutamin Kyowa® – 500 g | 165→132 | 20% | 35% → 22% | 129 | 20% (132 lei) |
| Magneziu bisglicinat 300 mg – 80 de capsule | 55→44 | 20% | 31% → 17% | 55 | 20% (44 lei) |
| Picolinat de crom – 80 capsule | 60→48 | 20% | 49% → 40% | 60 | 20% (48 lei) |
| Potassium Complex – potasiu și magneziu, 80 de capsule | 67→54 | 20% | 39% → 28% | 60 | 20% (54 lei) |
| Shaker Prime 600 ml – negru transparent | 30→24 | 20% | 31% → 17% | 30 | 20% (24 lei) |
| Spirulină Prime – 80 de capsule | 60→48 | 20% | 38% → 26% | 52 | 20% (48 lei) |
| Supliment pre-antrenament Combat Pro cu cafeină – 500 g | 140→112 | 20% | 32% → 19% | 115 | 20% (112 lei) |
| Supliment pre-antrenament Nitrox 3D – 500 g | 190→152 | 20% | 43% → 33% | 148 | 20% (152 lei) |
| Taurină 1000 mg – 80 de capsule | 50→40 | 20% | 39% → 28% | 45 | 20% (40 lei) |
| Thermo Core – 120 capsule cu L-carnitină și ceai verde | 115→92 | 20% | 37% → 25% | 95 | 20% (92 lei) |
| Tinctură din plante Cardio Calm – 500 ml | 55→44 | 20% | 29% → 15% | 49 | 20% (44 lei) |
| Tinctură din plante Testo Revive – 500 ml | 55→44 | 20% | 29% → 15% | 49 | 20% (44 lei) |
| Unt de arahide Prime Health, 600 g | 45→36 | 20% | 32% → 19% | 40 | 20% (36 lei) |
| Vitamina C 1000 mg – 80 de capsule | 59→47 | 20% | 38% → 26% | 46 | 20% (47 lei) |
| Vitamina D3 + K2 – 80 capsule | 55→44 | 20% | 47% → 37% | 60 | 20% (44 lei) |
| Water Out – 120 capsule cu extracte din plante | 115→92 | 20% | 39% → 28% | 95 | 20% (92 lei) |
| Water Out Prime Health – tinctură din plante, 500 ml | 73→58 | 20% | 38% → 25% | 60 | 20% (58 lei) |
| Aminoacizi Recovery BCAA 4:1:1 – 500 g | 120→97 | 19% | 29% → 15% | 105 | 20% (96 lei) |
| Extract de silimarină – 80 de capsule | 85→71 | 17% | 27% → 16% | 70 | 20% (68 lei) |
| Pre-workout fără stimulente Nitrox No-Stim, 660 g | 205→170 | 17% | 27% → 15% | 170 | 20% (164 lei) |
| Instant Oat Cream – cremă de ovăz, 800 g | 65→55 | 16% | 27% → 16% | 55 | 20% (52 lei) |
| NAC – N-acetilcisteină 500 mg, 80 de capsule | 59→50 | 16% | 26% → 16% | 52 | 20% (47 lei) |
| Enzimă nattokinază – 60 de capsule | 48→41 | 15% | 26% → 15% | 48 | 19% (39 lei) |
| Omega-3 din ulei de pește – 80 de capsule | 55→49 | 11% | 23% → 16% | 55 | 17% (46 lei) |
| Cremă de orez Prime Creamy Rice – brioșă cu afine, 1 kg | 70→63 | 10% | 23% → 15% | 68 | 16% (59 lei) |
| Cremă de orez Prime Creamy Rice – plăcintă cu cocos, 1 kg | 70→63 | 10% | 23% → 15% | 68 | 16% (59 lei) |
| Pre-antrenament Combat Pro 2.0 – 660 g | 205→185 | 10% | 22% → 15% | 170 | 15% (174 lei) |
| Baton proteic caramel sărat | 100→100 | nu se reduce | 18% → 18% | 100 | nu se reduce |
| Baton proteic căpșuni | 100→100 | nu se reduce | 18% → 18% | 100 | nu se reduce |
| Baton proteic cocos și caramel | 100→100 | nu se reduce | 18% → 18% | 100 | nu se reduce |
| Citrat de magneziu – 80 capsule | 54→54 | nu se reduce | 18% → 18% | 54 | 12% (48 lei) |
| Coenzima Q10 200 mg – 80 de capsule | 25→25 | nu se reduce | -66% → -66% | - | nu se reduce |
| Colagen hidrolizat lichid Complete Collagen – 500 ml | 132→132 | nu se reduce | 10% → 10% | 110 | nu se reduce |
| Cremă de orez Prime Creamy Rice – biscuiți cu cremă, 1 kg | 65→65 | nu se reduce | 18% → 18% | 63 | 10% (59 lei) |
| Cremă de orez Prime Creamy Rice – caramel sărat, 1 kg | 65→65 | nu se reduce | 18% → 18% | 63 | 10% (59 lei) |
| Cremă de orez Prime Creamy Rice – fără aromă, 1 kg | 60→60 | nu se reduce | 12% → 12% | 58 | nu se reduce |
| Cremă de orez Prime Creamy Rice – sirop de arțar, 1 kg | 65→65 | nu se reduce | 18% → 18% | 63 | 10% (59 lei) |
| Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg | 65→65 | nu se reduce | 18% → 18% | 63 | 10% (59 lei) |
| Extract de bergamotă Citrus Bergamot Bergamonte® – 80 capsul | 120→120 | nu se reduce | 6% → 6% | 100 | nu se reduce |
| Extract de turmeric cu piperină – 80 de capsule | 76→76 | nu se reduce | 19% → 19% | 76 | 11% (68 lei) |
| Gainer Emperor Mass – 40% proteină, 3 kg | 390→390 | nu se reduce | 19% → 19% | 369 | 11% (347 lei) |
| Izolat proteic din zer Pure Isolate – 2 kg | 510→510 | nu se reduce | 16% → 16% | 480 | nu se reduce |
| Prime Whey – proteină din zer, 1 kg | 215→215 | nu se reduce | 18% → 18% | 200 | 11% (191 lei) |
| Prime Whey – proteină din zer, 2 kg | 390→390 | nu se reduce | 17% → 17% | 369 | nu se reduce |
| Prosop de sală Prime – negru, 50 x 100 cm | 48→48 | nu se reduce | 7% → 7% | 48 | nu se reduce |
| Scorțișoară de Ceylon pudră bio – 200 g | 46→46 | nu se reduce | 22% → 22% | 46 | 16% (39 lei) |
| Unt de caju Prime Health, 600 g | 50→50 | nu se reduce | -51% → -51% | 50 | nu se reduce |
| Unt de migdale Prime Health, 600 g | 92→92 | nu se reduce | 16% → 16% | 85 | nu se reduce |
