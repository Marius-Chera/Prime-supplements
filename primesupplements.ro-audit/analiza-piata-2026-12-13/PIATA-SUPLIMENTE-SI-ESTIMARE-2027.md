# Piața suplimentelor din România, Prime față de concurenți și estimarea 2027 (13.12.2026)

Cererea lui Marius (13.12): „verifică toate firmele din România ce vând suplimente nutritive și cum stăm în cifra de afaceri comparativ cu ei, și fă o estimare pe 2027 dacă reducem plățile la Google și Meta cum am stabilit la 4000 lei maxim pe lună și am vinde cu 10% mai mult, dacă trecem pe profit, și fă o statistică cum au crescut procentual vânzările pe an din 2022 până acum”.

**Raportul cu grafice (privat, doar pentru Marius):** https://claude.ai/artifact/Eix4ghAbFPr6kHib364d44

**Ce exista deja și am refolosit:** comparațiile cu Natural Plus și Vitabolic (13.12, `analiza-concurenta-2026-11-25/NATURAL-PLUS-VS-PRIME-2026-12-13.md`, `analiza-concurenta-2026-12-13/VITABOLIC-DE-CE-VAND-MAI-MULT.md`), planul de profit 2027 (`contabilitate/PLAN-PROFIT-2027.md`) și regula de buget 2027 (4.000 lei/lună pe toate reclamele, decisă pe 30.11). Nou aici: piața largă (38 de firme), statistica pe ani și calculul 2027.

**Surse:**
- bilanțurile depuse la ANAF, citite direct din serviciul public `webservicesp.anaf.ro/bilant` pe 13.12.2026 (scriptul `date/anaf-bilant.mjs`);
- pentru Prime în 2026: balanțele SAGA (Eurotax, baza din 01.12) pe ianuarie–noiembrie (scriptul `date/model-2027.mjs`).

Datele brute: `date/firme.csv` / `firme.json`, `date/prime-ani.json`, `date/scenarii-2027.json`.

---

## 1. Cum au crescut vânzările Prime, an de an

| An | Cifra de afaceri | Creștere față de anul anterior | Rezultat net |
|---|---:|---:|---:|
| 2022 | 0 (anul înființării) | – | −7.367 |
| 2023 | 458.778 | – (de la zero) | +70.434 |
| 2024 | 1.536.286 | **+234,9 %** | −96.995 |
| 2025 | 2.215.591 | **+44,2 %** | −153.597 |
| 2026 estimat | ~2.458.780 | **~+11,0 %** | ~−175.600 |
| 2027 estimat (reclame 4.000/lună, +10 %) | ~2.704.658 | +10,0 % | ~+28.700 |

2026 = ianuarie–noiembrie din SAGA (2.253.780) + decembrie estimat la 205.000 (media lunară). Verificare: comenzile online din Shopify cresc cu ~+9,8 % în 2026.

**Concluzia:** creșterea a încetinit de la +235 % la +44 % și apoi la ~+11 %. În 2026 creștem cât piața (+10 %), nu mai repede ca ea.

## 2. Prime față de piață (bilanțurile 2025)

**Nutriție sportivă: 14 firme cu bilanț pe 2025**

| Loc | Marca (firma) | Cifra de afaceri 2025 | Creștere 2025 | Profit net 2025 | Angajați |
|---:|---|---:|---:|---:|---:|
| 1 | Pro Nutrition (Pro Nutrition Impex) | 59,3 mil. | +11,7 % | +3,51 mil. | 95 |
| 2 | DY Nutrition (DY Nutrition Global SA) | 51,6 mil. | +9,3 % | −2,20 mil. | 27 |
| 3 | Genius Nutrition | 39,3 mil. | +4,4 % | +1,76 mil. | 24 |
| 4 | Vitabolic | 20,7 mil. | +9,3 % | +3,64 mil. | 10 |
| 5 | GymStack (Muscle Shop) | 17,5 mil. | +14,3 % | +3,48 mil. | 8 |
| 6 | Nutriland Sport | 15,1 mil. | +23,3 % | +1,24 mil. | 10 |
| 7 | Redis Nutrition (Redis C.O.) | 8,99 mil. | −5,3 % | +0,11 mil. | 37 |
| 8 | Scitec/Powertec (Euro Powertec) | 4,59 mil. | −2,8 % | +0,01 mil. | 31 |
| 9 | Natural Plus | 4,56 mil. | +26,9 % | +0,13 mil. | 11 |
| 10 | Balkan (Gaba Optifarm) | 4,09 mil. | +114,9 % | +0,41 mil. | 4 |
| 11 | proteinhouse.ro (Goprotein) | 2,65 mil. | −20,7 % | +0,02 mil. | 3 |
| **12** | **Prime Supplements** | **2,22 mil.** | **+44,2 %** | **−0,15 mil.** | **1** |
| 13 | Muscle House (Niagara) | 1,53 mil. | −27,4 % | +0,04 mil. | 5 |
| 14 | suplimax.ro (Fitness Shop) | 1,11 mil. | +40,4 % | +0,17 mil. | 3 |

- Nișa sportivă însumează **~233 mil. lei** în 2025. Prime are **~0,95 %** din ea.
- Nișa a crescut cu **+10,0 %** în 2025. Prime a crescut cu +44,2 %, locul 2 la creștere după Balkan.
- Din cele 14 firme, doar Prime și DY Nutrition au fost pe pierdere în 2025.

**Suplimente generale (vitamine, plante, farma): 24 de firme.** Cele mai mari sunt Sun Wave Pharma (515 mil.), Biofarm (319 mil.), Secom (219 mil.), Fiterman (179 mil.), Zenyth (139 mil., +48 %), Forever Living (111 mil.), Fares (107 mil.), Adams (93 mil.) și Herbagetica (78 mil., +34 %). La cele mari, cifra include și medicamente, cosmetice sau alte activități. Lista completă e în `date/firme.csv`. **În toată lista de 38, Prime e pe locul 36.**

**Ce nu e inclus:**
- farmaciile, eMAG, GymBeam, MyProtein și alte firme străine fără firmă în România;
- sute de magazine foarte mici;
- firmele fără firmă românească găsită: Sponser, Olimp, Natur Produkt;
- Walmark România, radiată din 2024.

Piața totală de suplimente din România e estimată la ~1,7 mld. lei în 2024 (Euromonitor, citat de presă).

## 3. Estimarea 2027: reclame 4.000 lei/lună și vânzări +10 %

**Modelul**, pe structura de costuri din ianuarie–octombrie 2026 (luni închise în SAGA), extinsă la 12 luni:
- costul mărfii: 66,5 % din vânzări (marjă brută 33,5 %);
- curier, ambalaje și comisioane: 5,4 % din vânzări;
- costuri fixe: ~718.000 lei pe an (amortizare, salarii, servicii de la terți, chirie, asigurări, dobânzi etc.);
- alte venituri: ~34.000 lei pe an;
- reclame: 2026 ~184.000 lei pe an (~15.400/lună); 2027 48.000 lei (4.000 × 12);
- impozit pe profit 16 %. Prime e deja plătitor de impozit pe profit: a depășit pragul de microîntreprindere. Pierderile din 2024–2026 se deduc din maximum 70 % din profit, deci impozitul efectiv e ~4,8 %.

| Scenariu | Cifra de afaceri | Rezultat net pe an | Pe lună |
|---|---:|---:|---:|
| 2026 estimat | 2.458.780 | −175.581 | −14.632 |
| **2027: reclame 4.000/lună, vânzări +10 %** | **2.704.658** | **+28.678** | **+2.390** |
| 2027: reclame 4.000/lună, vânzări la fel | 2.458.780 | −39.157 | −3.263 |
| 2027: reclame 4.000/lună, vânzări −5 % | 2.335.841 | −73.798 | −6.150 |
| 2027: +10 % și marjă brută 35 % (soluția 3 din planul de profit) | 2.704.658 | +66.490 | +5.541 |

**Pragul de rentabilitate 2027**, cu reclame de 4.000 lei/lună: **~2,6 mil. lei** cifră de afaceri, adică +5,7 % față de 2026.

**Răspunsul la întrebare: da, trecem pe profit, dar la limită (~2.400 lei pe lună).**
- Tăierea reclamelor aduce singură ~136.000 lei. Fără creșterea de 10 %, rămânem totuși pe minus (~−39.000).
- Riscul: vânzările să scadă odată cu reclama. Semnul bun: din octombrie în noiembrie, reclama a scăzut cu 36 %, iar vânzările doar cu 5 %.
- Ținta din planul de profit (20.000–25.000 lei pe lună) cere și celelalte soluții de acolo: marja, B2B-ul cu agentul, mașinile, serviciile de la terți și marfa dată gratis. Doar reclamele și +10 % nu ajung.

> Estimări din evidența contabilă, nu o opinie contabilă. Banii asociaților (~1,52 mil. lei) nu intră în calcul. Bilanțurile pe 2026 ale concurenților apar abia în 2027.
