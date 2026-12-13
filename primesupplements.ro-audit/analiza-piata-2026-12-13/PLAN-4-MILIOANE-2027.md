# Planul „4 milioane lei în 2027” (13.12.2026)

Cererea lui Marius (13.12): „fă un plan să ajungem la 4 milioane pe 2027”.

**Ce exista deja și nu repet:**
- **Ținta de 4 mil. lei și lista de idei:** sunt în `analiza-concurenta-2026-12-13/VITABOLIC-DE-CE-VAND-MAI-MULT.md` (§4–§7: farmacii, formate mari, revânzători, eMAG, lansări, sport, export).
- **Măsurile de profit:** sunt în `contabilitate/PLAN-PROFIT-2027.md` (10 soluții, printre care B2B +40.000 lei/lună și marjă +3 puncte).
- **Regula de reclame:** maximum 4.000 lei/lună în tot 2027 (CLAUDE.md, 30.11).

Ce adaug aici: **cifrele**, adică cât trebuie să aducă fiecare canal, din ce lună, cu ce marjă, și ce profit iese la 4 milioane.

**Sursele:**
- baza 2026 vine din `PIATA-SUPLIMENTE-SI-ESTIMARE-2027.md` (SAGA ianuarie–noiembrie + decembrie estimat);
- vânzările online vin din Shopify (netul vânzărilor, 2025–2026);
- modelul e în `date/plan-4mil.mjs`, iar rezultatul în `date/plan-4mil*.json`.

**Raportul cu grafice:** https://claude.ai/artifact/Eix4ghAbFPr6kHib364d44 (secțiunea „Planul 4 milioane”).

---

## 1. Cât ne lipsește

| | Lei |
|---|---:|
| Cifra de afaceri 2026 (estimat) | ~2.458.780 |
| Ținta 2027 | 4.000.000 |
| **De adăugat** | **~1.540.000 (+63 %)** |
| Media pe lună acum → ținta | ~205.000 → ~333.000 |

**De unde vin vânzările acum (2026, aproximativ):**
- **Site-ul:** ~1,45 mil. Netul din Shopify a fost ~1.318.000 lei în ianuarie–noiembrie, cu +9 % față de 2025. Comenzile cresc, dar **coșul mediu a scăzut de la ~320 la ~280 lei**.
- **B2B (săli, cluburi):** ~0,6–0,8 mil. În septembrie au fost ~67.600 lei, la ~32 % marjă.
- **PrimeStore Sibiu:** ~0,5 mil. În octombrie au fost ~59.000 lei.
- **eMAG:** aproape zero (78 de fișe încărcate pe 16.11).

**Concluzia:** cu ritmul de acum (+10 %) ajungem la ~2,7 mil. Diferența până la 4 mil. trebuie să vină din **canale noi**: B2B cu agentul, revânzători, eMAG, farmacii. Reclamele nu pot aduce diferența, pentru că rămân la 4.000 lei pe lună.

## 2. Pârghiile, cu cifre

| # | Ce facem | Canal | Vânzări în plus în 2027 | Marjă brută | Din ce lună |
|---|---|---|---:|---:|---|
| P1 | Site: ritmul de acum (SEO, e-mail, recenzii, Prime Puncte) | online | 150.000 | 33,5 % | ianuarie |
| P2 | Site: coșul mediu înapoi la ~320 lei și mai multe recumpărări (pachete pe obiectiv, formate mari, abonamente, Prime Puncte) | online | 250.000 | 33,5 % | februarie |
| P3 | B2B cu agentul: 10 săli noi pe lună, +40.000 lei/lună | B2B | 480.000 | 29 % (după comisionul de 3 %) | ianuarie |
| P4 | Revânzători: 25 de magazine de suplimente care ne revând, în medie ~1.000 lei/lună fiecare | revânzători | 300.000 | 25 % | martie |
| P5 | eMAG: tot catalogul în stoc (172), produsele de bază pe Fulfilled by eMAG | eMAG | 150.000 | 20 % (după comision) | februarie |
| P6 | Farmacii: 2 rețele (crema de orez, Prime Whey 1 kg, Creapure, apoi Prime Health) | farmacii | 150.000 | 25 % | iulie |
| P7 | PrimeStore + standuri la 2–3 concursuri (Sibiu) | magazin | 60.000 | 40 % | aprilie |
| | **Total** | | **1.540.000** | | |

**De ce aceste cifre:**
- **P3** e soluția 2 din planul de profit; contractul cu agentul și aplicația Prime B2B există deja. Ținta de 40.000 lei pe lună se urmărește în aplicație.
- **P2 e pârghia cea mai ieftină.** Fiecare 10 lei în plus la coșul mediu, la ~6.500 de comenzi pe an, înseamnă ~65.000 lei. Pachetele pe obiectiv sunt deja LIVE (13.12), iar formatele mari sunt propuse în P2 din documentul Vitabolic.
- **P4–P6** au marjă mai mică, dar nu costă reclamă. Fiecare fișă la farmacie sau pe eMAG e și o pagină cu marca noastră.

## 3. Ținte pe trimestru (de verificat lunar)

| Trimestru | Medie pe lună | Total trimestru | Ce trebuie să meargă până atunci |
|---|---:|---:|---|
| T1 2027 | 250.000 | 750.000 | agentul la 10 săli noi/lună, eMAG cu tot catalogul, primele formate mari |
| T2 2027 | 300.000 | 900.000 | 10–15 revânzători activi, coșul mediu ≥ 300 lei |
| T3 2027 | 350.000 | 1.050.000 | prima rețea de farmacii, 25 de revânzători |
| T4 2027 | 433.000 | 1.300.000 | a doua rețea, campania de sărbători pe marjă (doar cu „da”; fără Black Friday) |
| **2027** | **~333.000** | **4.000.000** | |

**Ce facem dacă rămânem în urmă:** dacă o lună e cu peste 10 % sub țintă, căutăm canalul care a rămas în urmă (raportul lunar din ziua 2). Pentru recuperare nu mărim reclamele, pentru că plafonul rămâne.

## 4. Profitul la 4 milioane

| | Lei pe an |
|---|---:|
| Cifra de afaceri | 3.998.780 |
| Marjă brută (31,6 %, mai mică decât pe site din cauza B2B, eMAG și farmaciilor) | 1.264.292 |
| Curier, ambalaje, comisioane bancare (5,4 %) | −214.101 |
| Costuri fixe (cele din 2026 + un om în plus la depozit, ~6.000 lei/lună) | −790.343 |
| Reclame (4.000 × 12) | −48.000 |
| Alte venituri | +34.367 |
| **Profit brut** | **246.215** |
| Impozit pe profit (16 %, cu pierderile vechi deduse) | −11.818 |
| **Profit net** | **~234.400 (~19.500 pe lună)** |

**Ce înseamnă:**
- Profitul ajunge aproape de ținta din planul de profit (20.000–25.000 lei pe lună).
- Dacă adăugăm și marja +3 puncte (soluția 3 din planul de profit), profitul crește cu încă ~120.000 lei pe an.
- Dacă adăugăm și tăierea serviciilor de la terți (soluția 4), încă ~60.000 lei pe an.

## 5. Riscuri

1. **Bani blocați în stoc.**
   - La 31.10 aveam marfă de ~629.000 lei. La 4 mil. ar fi nevoie de ~900.000–1.000.000.
   - Asta înseamnă **~300.000–400.000 lei** în plus, din asociați, din termene de plată mai lungi la furnizori sau din stoc mai mic (soluția 9 din planul de profit).
   - Fără finanțarea asta, B2B-ul și farmaciile (care plătesc la 30–90 de zile) nu pot crește.
2. **Creanțe:** farmaciile și revânzătorii plătesc mai târziu decât site-ul. Clienții (4111) aveau deja ~300.000 lei la 31.10.
3. **Marja scade.** Fiecare leu din eMAG sau din farmacii aduce mai puțin decât unul de pe site. Fiecare listare se face doar după calculul marjei din Oblio.
4. **Munca.** De la ~1.000 de colete pe lună la ~1.600 e nevoie de un om în plus la depozit (inclus în calcul). Total Admin și aplicația B2B automatizează restul.
5. **Reclamele rămân la 4.000 lei pe lună.** Orice canal nou se duce fără buget în plus.

**Reguli care rămân:** orice preț, reducere, produs nou, listare la farmacie sau eMAG, buget sau design se face doar cu „da”-ul lui Marius. Fără numele fabricii pe site. Nu creăm coduri de reducere noi.

## 6. Decizii pentru Marius

1. **Ținta:** confirmi 4 mil. lei pe 2027, cu țintele pe trimestru de mai sus?
2. **Farmaciile (P6):** extindem și la crema de orez, Prime Whey 1 kg și Creapure, nu doar la Prime Health? (Deschis din 25.11.)
3. **Formatele mari (P2):** calculez marja din Oblio pentru creatină 1 kg, whey 4 kg și cremă de orez 2 kg?
4. **Revânzătorii (P4):** facem pagina „Devino revânzător”, doar pentru magazine, cu formularul în aplicația B2B?
5. **Finanțarea stocului:** de unde vin cei ~300.000–400.000 lei pentru stoc: asociați, termene de plată la furnizori sau bancă?

## 7. Cei 20 de pași până la 4 milioane (cerut de Marius pe 13.12)

Pașii sunt în ordinea în care se fac. Fiecare are o lună, un responsabil și un rezultat pe care îl putem număra. Tot ce atinge prețuri, reduceri, produse noi, bugete, design, angajări sau contracte se face doar cu „da”-ul lui Marius.

**Legenda „Cine”:**
- **M** = Marius;
- **C** = Claude;
- **V** = vânzătorul de birou;
- **A** = agenții zonali;
- **D** = depozitul.

### Ianuarie 2027: bazele

| # | Când | Ce facem | Cine | Rezultatul pe care îl numărăm | Pârghia |
|---|---|---|---|---|---|
| 1 | săpt. 1 | Confirmăm ținta de 4 mil. și țintele pe trimestru. Raportul lunar din ziua 2 arată de acum vânzările pe fiecare canal: site, B2B, revânzători, eMAG, farmacii, magazin. | M + C | raport pe canale pe 2 februarie | toate |
| 2 | săpt. 1–2 | Decidem de unde vin cei ~300.000–400.000 lei pentru stoc: asociați, termene mai lungi la furnizori sau bancă. Facem planul de aprovizionare pentru cele 20 de produse care se vând cel mai mult (din Oblio). | M + C | sursa banilor aleasă; zero lipsuri de stoc la top 20 | risc 1 |
| 3 | săpt. 2 | Calculăm marja din Oblio pe fiecare produs și facem o listă de prețuri pentru fiecare canal (site, B2B, revânzător, eMAG, farmacie), cu o marjă minimă sub care nu vindem. | C, aprobă M | 5 liste de prețuri aprobate | P0 |
| 4 | săpt. 2 | Decidem ce facem cu Trif: rămâne doar pe Sibiu, cu ținta în Prime B2B, sau încheiem contractul. | M | decizia luată și scrisă | P3 |
| 5 | săpt. 2–4 | Prime B2B: bonusul pe firmă nouă, raportul „firme noi care au comandat” pe om și pe zonă, pornirea trimiterii în Shopify. | C | aplicația gata pentru oamenii noi | P3, P4 |

### Februarie–martie 2027: oamenii și canalele noi

| # | Când | Ce facem | Cine | Rezultatul pe care îl numărăm | Pârghia |
|---|---|---|---|---|---|
| 6 | feb. | Angajăm vânzătorul de birou: anunț, interviuri, începe pe 1 martie (`agenti/RECRUTARE-VANZARI-2027.md`). | M + C | om angajat până la 1.03 | P4 |
| 7 | feb.–mai | Agenții zonali: primii 2 (București și Nord-Est) din martie, toate cele 5 zone până în mai. | M + C | 5 zone acoperite până la 31.05 | P3 |
| 8 | feb. | Pagina „Devino revânzător”, doar pentru magazine, fără prețuri publice, cu formularul care ajunge în Prime B2B. Plus catalogul de prețuri pentru revânzători. | C, aprobă M | pagina LIVE; cereri pe lună | P4 |
| 9 | feb. | eMAG: tot catalogul (172 de produse). Whey, creatina și crema de orez trec pe Fulfilled by eMAG. | C, aprobă M | 172 de fișe; ~12.500 lei/lună din martie | P5 |
| 10 | feb.–mar. | Coșul mediu: pachetele pe obiectiv (LIVE din 13.12) intră în e-mailuri și pe fișele de produs; produse „cumpărate împreună”. Pragul de transport rămâne 300 lei. | C | coș mediu ≥ 300 lei până în iunie (acum ~280) | P2 |
| 11 | mar. | Recumpărarea: e-mail și SMS „ți se termină produsul” la 30–45 de zile după comandă (theMarketer), plus memento cu Prime Puncte. Verificăm întâi ce fluxuri există deja. | C, aprobă M | clienți care revin, ca procent | P2 |
| 12 | mar. | Formatele mari: creatină 1 kg, whey 4 kg, cremă de orez 2 kg. Calculăm marja din Oblio, apoi comanda la producător. | C, aprobă M | 3 formate lansate în aprilie–mai | P2 |

### Aprilie–iunie 2027: creștere

| # | Când | Ce facem | Cine | Rezultatul pe care îl numărăm | Pârghia |
|---|---|---|---|---|---|
| 13 | din aprilie, lunar | Câte o lansare nouă pe lună (Prime Health și formatele cerute de clienți), cu e-mail, postări, articol și reclamă în plafon. | C, aprobă M | 9 lansări în aprilie–decembrie | P1, P2 |
| 14 | aprilie | Farmaciile, pasul 1: dosarul de listare (fișe, EAN, avize, preț pentru lanț, marjă). Discuții cu 2–3 distribuitori de farma și cu Dr. Max / Farmacia Tei. Pe 25.11 Marius a decis „doar Prime Health, nu acum”; extinderea o decide el. | M + C | dosar gata; 3 discuții deschise | P6 |
| 15 | aprilie–septembrie | Sport și Sibiu: stand de vânzare la 2–3 concursuri, cu mostre. Ținta e 50 de afiliați antrenori activi. | M | vânzări la standuri; afiliați activi | P7 |
| 16 | lunar | Reclamele rămân la 4.000 lei pe lună. Doar campaniile cu cel mai bun ROAS real (crema de orez, Prime Whey, creatina); ce nu aduce se oprește. | C, aprobă M | ROAS pe campanie; plafon respectat | P1 |
| 17 | lunar | Site-ul fără reclamă: articole cu scor 100/100, radarul AI, recenzii (ținta 2.000 pe site). | C | trafic organic și recenzii pe lună | P1 |

### Iulie–decembrie 2027: farmacii și finalul de an

| # | Când | Ce facem | Cine | Rezultatul pe care îl numărăm | Pârghia |
|---|---|---|---|---|---|
| 18 | iulie | Prima rețea de farmacii sau primul distribuitor de farma listat. | M | ~12.500 lei/lună din farmacii | P6 |
| 19 | 31.03, 30.06, 30.09 | Verificarea trimestrială față de țintă (750k, 900k, 1,05 mil.). Dacă un trimestru e sub 90 %, mutăm oamenii și timpul pe canalul care merge, nu mărim reclamele. | M + C | decizia scrisă în ISTORIC | toate |
| 20 | octombrie–decembrie | A doua rețea de farmacii și 25 de revânzători activi. Campania de sărbători se face doar pe marjă și doar cu „da”, fără Black Friday. Planul pentru 2028. | M + C + V + A | 1.300.000 lei în T4; 4 mil. pe an | P4, P6 |

**Ce trebuie să meargă neapărat:** pașii 2 (banii pentru stoc), 6–7 (oamenii) și 9 (eMAG). Fără ei, cu ritmul de acum ieșim la ~2,7 mil., nu la 4.

> Estimări din evidența contabilă și din Shopify, nu o opinie contabilă.
