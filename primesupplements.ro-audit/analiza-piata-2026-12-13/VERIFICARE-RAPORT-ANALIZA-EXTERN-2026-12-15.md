# Verificarea raportului „Analiză economică și comercială” (PDF, 15.12.2026)

Raportul verificat: `raport-analiza-extern-2026-12-15.pdf` (8 pagini, copie a fișierului de pe Desktop-ul lui Marius).
Cum am verificat: am recalculat fiecare cifră din balanțele SAGA ianuarie–octombrie 2026 (`D:\Prime Supplements\contabilitate-saga\comparatii\balanta-sint-2026-MM.json`, scriptul `date/verificare-raport-extern.mjs`). Am comparat cu modelul intern din 13.12 (`date/model-2027.mjs`), cu firmele din `date/firme.csv`, cu notele din `contabilitate/` și `ISTORIC-DISCUTII.md` și cu prețurile din Shopify (citite pe 15.12). Nu am modificat nimic.

**Pe scurt:** aproape toate calculele sunt corecte. Greșelile sunt de interpretare și de omisiune, iar trei dintre ele schimbă concluzia: „trendul” din octombrie, ajustarea nedeclarată de 192.748 lei și bugetul de reclame folosit în scenarii.

## A. Greșeli care schimbă concluzia

1. **„Octombrie: schimbare de tendință” (pag. 2) vine dintr-o înregistrare contabilă, nu dintr-un trend.** Factura ARBOS a fost trecută în SAGA pe 30.09, dar marfa a fost recepționată în Oblio pe 1.10 (`contabilitate/RAPORT-BALANTA-SEP-NOI-2026.md`). Așa, septembrie are marja umflată în jos (15,6 %), iar octombrie în sus (43,6 %). Pe septembrie și octombrie la un loc marja e ~31 %, iar în ianuarie–august a variat lunar între 29 și 42 %. Din același motiv, marja din ian.–sept. (32,08 %) e trasă în jos de septembrie. Pe toate cele 10 luni, efectul se anulează, deci totalul nu e afectat. Afirmația „98 % din rezultatul ajustat vine din octombrie” nu arată însă o schimbare reală. În plus, reclama trecută în SAGA în octombrie (17.457 lei) e mult sub septembrie (30.142 lei). Probabil lipsesc facturi Meta/Google, deci și rezultatul din octombrie e prea mare.

2. **Rezultatul „+47.927 lei” se sprijină pe o ajustare nedeclarată de 192.748 lei** („ajustări de normalizare convenite”). Raportul nu spune ce conține ajustarea, iar în repo nu există nicio decizie despre ea. Suma e aproape egală cu **amortizarea mașinilor (141.454) + combustibil (14.971) + asigurări (20.874) + dobânzi (14.501) = 191.800 lei**. Diferența de 948 lei pare o ajustare mică pe care n-am putut-o identifica. Amortizarea mașinilor (651.510 lei în contul 2133) e un cost real, plătit din credite și din banii asociaților. Dacă e scoasă din calcul, trebuie scris explicit, fiindcă de ea depinde trecerea de la pierdere la profit.

3. **„Verificarea prognozei interne” (pag. 7) e greșită.** Raportul spune că modelul intern dă −5.991 lei și că diferența până la +28.678 lei ar veni din „venituri auxiliare neexplicate”. Diferența e explicată în `model-2027.mjs`:
   - alte venituri pe 12 luni: 28.639 × 1,2 = **34.367 lei**. Raportul însuși dă cifra de 28.639 la pag. 2;
   - procentele nerotunjite: marfă 66,47 %, costuri variabile 5,35 %;
   - impozitul calculat cu pierderea recuperabilă de 70 %.

   Calculul complet: 906.912 − 144.812 − 718.343 − 48.000 + 34.367 = 30.124 lei, minus impozit 1.446 lei = **28.678 lei**. Observația de fond rămâne valabilă: rezultatul din 2027 depinde de venituri care s-ar putea să nu se repete, de exemplu sconturi de 11.980 lei și despăgubiri de 10.347 lei.

4. **Scenariile 2027 presupun reclame de 180.000 lei pe an (15.000 lei pe lună).** Marius a decis pe 30.11.2026 maximum **4.000 lei pe lună pe tot 2027** (`ISTORIC-DISCUTII.md`, cu plafoanele deja setate în Reclame Prime). Raportul numește această sumă „reducere propusă intern”, deși decizia e deja luată, și n-o folosește în niciun scenariu. Cu modelul lor și reclame de 48.000 lei pe an, pragul de rentabilitate scade de la 2.377.830 la **~1.911.700 lei pe an**. Atenția lor e corectă: nu e demonstrat că vânzările rămân la fel cu mai puține reclame.

## B. Omisiuni și etichete greșite

5. **Lista „Principalele costuri” (pag. 3) omite al doilea cost ca mărime: amortizarea, 141.454 lei.** Lipsesc și dobânzile (14.501) și asigurările (20.874). Cine citește raportul nu vede că mașinile sunt cauza principală a pierderii contabile.
6. **Contul 6588 nu înseamnă „alte cheltuieli de exploatare” în general.** Aici e marfă scoasă din gestiune: produse gratuite pentru sportivi, afiliați și mostre (62.604 din 63.539 lei la 30.09, `contabilitate/RAPORT-BALANTA-SEPTEMBRIE-2026.md`). Economia propusă de raport pentru 628 + 6588 (10–20 %, adică 25–51 mii lei pe an) e mult sub planul existent din `contabilitate/PLAN-PROFIT-2027.md`: 628 de la 14.700 la 9.000 lei pe lună și 6588 de la 6.400 la 2.000 lei pe lună, cu o economie de ~120 mii lei pe an.
7. **Diferența 371 − 607 de 176.571 lei e explicată în mare parte.** O parte e marfa din 6588 (~64 mii lei), care iese tot din contul 371. Restul vine din transferurile între gestiuni, trecute ca 371 = 371. În septembrie, de exemplu, transferul ONLINE → SHOP de 15.413 lei a fost înregistrat de două ori (`IESIRI-FARA-VANZARE-SEPTEMBRIE-2026.md`). Raportul o prezintă ca pe o diferență necunoscută.
8. **„Finanțări de la asociați 1.279.789 lei” (pag. 4) e doar contul 4551.** Mai sunt alte împrumuturi, în contul 167: 243.080 lei. Finanțarea totală e de ~1,52 milioane lei.
9. **Contribuția de 28,32 % e puțin prea mare.** Nu include comisioanele de plată (Netopia și, din 15.11, Shopify Payments), comisioanele de afiliat (cele aflate în 628) și marfa gratuită din 6588. De aceea pragul de 3,53 lei vânzări pentru fiecare leu de reclamă e ușor optimist.
10. **Impozitul de 16 % e aplicat pe tot profitul.** Raportul nu ține cont de pierderea fiscală reportată, care poate acoperi până la 70 % din profit. Calculul lor e prudent, deci cifra netă e subestimată. Exemplu: în scenariul-obiectiv, impozitul ar fi ~14.100 lei, nu 46.965. Rezultatul net ar fi ~279.400 lei, nu 246.564.
11. **Comparația cu GymStack (pag. 6) e incompletă.** GymStack înseamnă Muscle Shop SRL, care e client B2B al Prime Supplements (avem fișa clientului). Produsele Prime listate la 360 lei aveau **stoc 0** pe 25.11 și pe 13.12 și sunt probabil prețuri vechi (`analiza-concurenta-2026-11-25/STRATEGIE.md` p. 6). Prețul de 179 lei pentru 1 kg nu apare în datele noastre. „Migrarea clienților către distribuitori” nu e susținută de date.
12. **Diferențe mici, care nu schimbă nimic.** Bănci și casă: 66.407 / 102.230 în raport, față de 65.086 / 103.939 în SAGA (512 + 531). Scăderea din octombrie: 38.411 în raport, față de 39.085. Clienți: 302.776 în raport, față de 302.717 în contul 411.
13. **Numele mărcii.** Raportul scrie „Prime” singur în mai multe locuri („Prime ocupă locul 12”). Regula noastră e „Prime Supplements”.

## C. Ce e corect (verificat)

- Cifra de afaceri ian.–oct. 2.058.101 (ian.–sept. 1.799.316, oct. 258.785); rezultatul contabil −144.821 (−174.353 / +29.533); costul mărfii 1.367.989 (66,47 %); reclama 6232: 151.175 (15.118 pe lună); 628: 147.366; 6588: 64.028; transport 79.725; ambalaje 27.619; chirii 52.624; salarii 57.725 (15.391 în oct., față de 4.704 pe lună înainte); impozit 1.220; alte venituri 28.639.
- Istoricul ANAF 2023–2025 și estimarea internă 2026 (2.458.780 / −175.581).
- Stocul 470.215 → 629.034 (+33,8 %, ~140 de zile); ținta de 3 luni 410.397; necesarul de capital de lucru +105.819 în octombrie; capitalurile proprii −327.346 (5.000 + 40 − 187.565 − 144.821).
- Comparația din piață: cele 14 firme de nutriție sportivă însumează 233,07 milioane lei; Prime Supplements are 0,95 %, locul 12 după vânzări și locul 2 după creștere (+44,2 %); creșterea eșantionului e 10,04 %. CA și marjele celor 9 firme din tabel sunt corecte.
- Prețurile: Prime Whey 215 lei (1 kg) și 390 lei (2 kg); crema de orez 60–70 lei. Prime Puncte = 3 % (1 punct pe leu, 100 de puncte = 3 lei).
- Aritmetica scenariilor din pag. 7 (34.594 / 293.529 / 581.372) și pragul de 2.377.830 lei, cu ipotezele lor.
- Neverificate aici: numărul de reclame Meta (11, din care 7 pentru crema de orez), acoperirea de 11.471 de conturi și 57 % public feminin. Vin din Ad Library, la data consultării.

## Concluzie

Raportul e bun ca structură și prudent în formulări. Ca să fie folosit, are nevoie de trei corecturi: (1) secțiunea despre octombrie trebuie refăcută pe septembrie și octombrie la un loc; (2) ajustarea de 192.748 lei trebuie detaliată, cu decizia explicită dacă amortizarea mașinilor intră sau nu în calcul; (3) scenariile 2027 trebuie refăcute cu plafonul de reclame de 4.000 lei pe lună și cu pierderea fiscală reportată. Planul existent pentru 628 și 6588 e mai ambițios decât recomandarea din raport.
