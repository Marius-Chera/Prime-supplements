# Creatină SEO – comparație săptămâna 30.11–06.12.2026 (a șaptea săptămână „după”)

Rulat joi, 10.12.2026. „Înainte” = `baseline.json`, **8 săptămâni (17.08–11.10.2026)**, cu intervalul min–max. Unde scrie „12 săpt.”, cifra vine din perioada tabloului de bord live (20.07–11.10.2026). Săptămâna 05–11.10 nu e folosită ca reper.

Date: Shopify Analytics (ShopifyQL), toate cele 14 interogări din runbook (Q1–Q11, Q2b, Q7b), `SINCE 2026-10-12 UNTIL 2026-12-06`. Unealta `run-analytics-query` nu a fost disponibilă în sesiune, așa că aceleași interogări au fost rulate prin Admin GraphQL (`shopifyqlQuery`), doar citire. Brut: `raw/rezultate_shopifyql.json` (construit cu `scripts/add_week.py` din `raw/randuri_noi.json`). Calcul: `python3 -I scripts/week_compare.py saptamani/2026-11-30/raw/rezultate_shopifyql.json`.

Verificări de consistență: toate trec (Q6 = Q10, Q2 ≤ Q1, Q2b = Q2, Q7b = Q7, în toate cele 8 săptămâni). Săptămânile 12.10–29.11 au revenit cu aceleași totaluri ca la rularea din 03.12, la toate interogările. Controlul lunar de drift pe „înainte” a fost făcut pe 03.12 (fără diferențe) și nu a fost repetat azi.

## Cifrele

Săptămânile 19.10–15.11 sunt în `saptamani/2026-11-23/comparatie.md`; aici sunt ultimele trei și media tuturor celor 7 săptămâni „după”.

| Indicator | Înainte, 8 săpt. (medie, min–max) | 16–22.11 | 23–29.11 | **30.11–06.12** | Media „după” (7 săpt.) | Verdict 30.11–06.12 |
|---|---|---|---|---|---|---|
| Vizite Google **fără etichetă de reclamă**, cele 4 pagini (organic, limită superioară) | 9,8 (2–16) | 8 | 4 | **1** | 8,1 | **sub minim** |
| din care Creapure® | 2,9 (0–5) | 4 | 1 | **0** | 4,6 | în interval (la minim) |
| Vizite din reclame Google Shopping (cpc), cele 4 pagini | 18,0 (7–25) | 10 | 15 | **12** | 8,9 | în interval |
| Vizite Google, cele 4 pagini (cifra veche, amestecată) | 27,8 (9–40) | 18 | 19 | **13** | 17,0 | în interval |
| Vizite Google Creapure® + micronizată (amestecat) | 20,9 (6–29) | 16 | 16 | **12** | 14,3 | în interval |
| Cota creatinei din vizitele Google ale magazinului | 3,8 % (1,2–5,4 %) | 2,9 % | 3,1 % | **2,7 %** (13/473) | 2,4 % | în interval |
| Toate vizitele pe cele 4 pagini (orice sursă) | 77,6 (61–115) | 62 | 58 | **64** | 71,1 | în interval |
| **Comenzi cu creatină** (distincte) | 21,3 (12–27) | 23 | 17 | **16** | 25,4 | în interval |
| din care din căutare | 8 (4–14) | 8 | 4 | **5** | 6,1 | în interval |
| din care fără sursă (direct, aplicații) | 12,6 (8–17) | 15 | 13 | **11** | 18,3 | în interval |
| din care din rețele sociale | 0–1 pe săptămână | 0 | 0 | **0** | 1,0 | normal |
| Creatină, total bucăți / lei brut | 23,8 / 2.558 (13–33 / 1.354–3.901) | 23 / 2.503 | 19 / 2.285 | **27 / 1.994** | 28,6 / 2.862 | în interval |
| Cota creatinei din comenzile magazinului | 18,7 % (13,8–26,2 %) | 23,7 % | 16,2 % | **17,2 %** (16/93) | 19,7 % | în interval |
| **Creapure®**: comenzi / bucăți / lei brut | 14,5 / 15,8 / 1.932 (7–24 / 7–29 / 868–3.658) | 18 / 18 / 2.098 | 12 / 13 / 1.779 | **12 / 16 / 1.353** | 20,1 / 21,6 / 2.371 | în interval |
| **Micronizată**: comenzi / bucăți / lei brut | 6 / 6,9 / 545 (3–12 / 3–13 / 243–1.053) | 5 / 5 / 405 | 4 / 4 / 324 | **4 / 9 / 513** | 5,1 / 6,0 / 413 | în interval |
| Plicuri Ready to Go (context): comenzi / bucăți / lei | 0,75 / 1,1 / 81 (0–2 / 0–4 / 0–273) | 0 / 0 / 0 | 1 / 2 / 182 | **1 / 2 / 128** | 0,6 / 1,0 / 79 | în interval |
| Articole de blog despre creatină: vizite / din căutare | 19,5 / 16,8 (8–77 / 5–73) | 19 / 12 | 21 / 14 | **21 / 14** | 31,4 / 19,6 | în interval |
| Vizite Google, tot magazinul | 731,5 (596–863) | 618 | 608 | **473** | 737,6 | **sub minim** |
| din care fără etichetă de reclamă | 525,5 (427–564) | 540 | 483 | **418** | 638,3 | **sub minim** |
| din care reclame (cpc) | 205,8 (109–312) | 76 | 121 | **55** | 97,3 | **sub minim** |
| Toate vizitele, tot magazinul | 2.468 (1.970–3.332) | 2.028 | 2.322 | **2.384** | 2.803 | în interval |
| Comenzi, tot magazinul | 118 (71–188) | 97 | 105 | **93** | 127,3 | în interval |

Micronizata și colecția au 0–1 vizite pe zi, deci se urmăresc pe 4 săptămâni (Google fără etichetă de reclamă, 09.11–06.12): micronizată 7 (5, 2, 0, 0), colecție 8 (3, 2, 2, 1). Runbook-ul nu are aceste cifre pe pagină pentru perioada „înainte”, așa că nu le dau verdict. Micronizata nu a avut nicio vizită din căutare de două săptămâni.

Aceleași repere pe perioada tabloului de bord (**12 săpt., 20.07–11.10**, din cele 4 interogări salvate în raportul live; acolo „căutare” = toate motoarele, iar creatina se alege după titlul produsului):

| Indicator | Înainte, 12 săpt. (medie, min–max) | 30.11–06.12 | Verdict |
|---|---|---|---|
| Vizite din căutare, cele 4 pagini | 29,7 (9–50) | 13 | în interval |
| Comenzi cu creatină | 21,3 (12–27) | 16 | în interval |
| din care din căutare | 7,8 (4–14) | 5 | în interval |
| Creapure®, comenzi | 13,8 (7–24) | 12 | în interval |
| Micronizată, comenzi | 6,7 (3–12) | 4 | în interval |
| Vizite din căutare, tot magazinul | 709,3 (599–868) | 474 | **sub minim** |

## Ce înseamnă

**Încă nicio schimbare confirmată din SEO pe paginile de creatină**, după șapte săptămâni „după”. Săptămâna aceasta partea organică a fost cea mai slabă de până acum.

1. **Partea care ține de SEO:** o singură vizită din Google fără etichetă de reclamă pe cele 4 pagini (pe colecție), sub minimul „înainte” (2). Este prima săptămână sub interval și a treia scădere la rând: 8, 4, 1. O săptămână sub minim nu e încă o tendință confirmată (regula cere 2–3 la rând), dar direcția e clară. Media „după” (8,1) e sub media „înainte” (9,8).
2. **Scăderea nu e doar a creatinei.** Tot magazinul a avut 473 de vizite din Google, sub minimul „înainte” (596) și cea mai mică valoare de la 12.10 încoace; fără etichetă de reclamă 418 (minim 427). Cota creatinei din vizitele Google ale magazinului (2,7 %) a rămas în interval. Cauza scăderii pe tot magazinul nu se vede din Shopify; se poate verifica doar în Search Console.
3. **Vizitele Google pe Creapure® au fost toate din reclame:** 12 din 12 au eticheta cpc (Google Shopping). Fără reclame, pagina nu ar fi avut nicio vizită din Google.
4. **Comenzile cu creatină: 16**, cea mai mică valoare „după”, dar în interval (12–27). Din căutare 5 (interval 4–14). Bucățile au urcat la 27, pentru că s-au cumpărat mai multe bucăți pe comandă: o comandă de 6 micronizate pe 03.12 și 16 bucăți de Creapure® în 12 comenzi.
5. **Creapure®: 1.353 lei brut**, cea mai mică valoare „după” (interval 868–3.658). S-a vândut doar tubul de 300 g; cel de 500 g e fără stoc din 29.11. Prețul mediu pe bucată a scăzut de la circa 137 lei la circa 85 lei fără TVA.
6. **Micronizata la 69 lei:** 9 bucăți în 4 comenzi, 513 lei brut. Comenzile sunt la fel ca săptămâna trecută (4); creșterea de bucăți vine dintr-o singură comandă mare, deci nu e încă un efect al prețului. Pagina a primit 29 de vizite (17 directe, 11 din rețele sociale, după mutarea reclamelor Meta pe ea), cel mai mult de la 12.10, dar nicio comandă încheiată din aceste vizite.
7. **Blogul:** articolele despre creatină au adus 14 vizite din căutare (interval 5–73): „Creatina și proteina împreună” 8, „Creapure vs creatina obișnuită” 4, alte două câte 1.
8. **De știut despre date:** în această săptămână Shopify arată 174 de vizite fără nicio sursă, din care 167 au ajuns direct în checkout fără adăugare în coș și fără comandă. Nu au mai apărut așa până acum (2–4 pe săptămână). Nu ating paginile de creatină, dar umflă „toate vizitele” ale magazinului (2.384) și scad rata de conversie afișată.

## Factori perturbatori în 30.11–06.12 (din jurnal)

- **Stoc Creapure® 500 g:** zero toată săptămâna (din 29.11) și tot zero pe 10.12. Nicio vânzare de 500 g în date.
- **Preț micronizată:** 69 lei cu 98 tăiat, din 29.11; codurile de afiliat nu se mai aplică la ea.
- **Text nou pe Creapure®, din 01.12** (lotul 1). Fereastra de 2–6 săptămâni pentru Google pornește de la 01.12.
- **Reclame:** din 30.11 campania Meta de creatină a scăzut de la 24 la 10 lei/zi și a trecut de pe Creapure® pe micronizată; Google Search Creatină de la 15 la 5 lei/zi. Reclamele cpc pe tot magazinul au adus 55 de vizite, sub minimul „înainte” (109).
- **Postare pe profilul Google al firmei, 04.12:** „Produsul săptămânii: Creatină Creapure® 300 g, 115 lei”, cu link spre pagina produsului.
- **Ofertă pe cantitate la Creapure®** (−3 % la 2 bucăți, −5 % la 3), din 29.11. Reducerile la comandă pe Creapure® au fost de circa 252 lei în săptămână.
- **Prețuri mai mici în date, cauză neverificată:** câteva bucăți de Creapure® 300 g apar cu 67 lei fără TVA în loc de 95,04 (pe 03–04.12), iar cutiile de plicuri cu 64 lei în loc de 90,91. Prețurile din magazin sunt neschimbate (115 și 110 lei), deci vin probabil din pachete sau din alt canal de vânzare.
- **Newsletter „Creatina în plicuri”** (programat pe 29.11): plicurile au avut o singură comandă în săptămână, de 2 cutii.

## Ce s-a schimbat pe paginile de creatină în ultimele 7 zile (03–10.12)

- **Paginile de produs și colecția:** niciun text schimbat. Titlurile SEO, meta descrierile și câmpurile de text sunt cele din 01.12 (Creapure®) și din 28–29.11 (micronizată, colecție). La Creapure® s-au actualizat doar câmpurile aplicației de recenzii (05.12).
- **Articol nou, 06.12:** „Creatina fără aromă: cum o amesteci fără cocoloașe”.
- **Articole programate, încă nepublicate:** „Creatină monohidrat sau alte forme” (12.12) și „Creatină micronizată: ce este și cum o alegi după etichetă” (15.12).
- **Poze noi la 5 articole despre creatină, 04.12:** poze generate în locul pozei simple de produs, cu text alternativ.
- **Temă nouă publicată de proprietar, 10.12:** poza de sus a colecțiilor se afișează mai repede (colecția Creatină: 4,1 / 4,1 / 5,9 s pe mobil, față de 8,2–8,6 s); la produsele cu „Ingrediente” și „Detalii produs” repetate în descriere, repetarea a fost scoasă. Creapure® a rămas neatinsă.
- **Prețuri și stoc pe 10.12:** Creapure® 500 g 180 lei (stoc 0), 300 g 115 lei (stoc 136), micronizată 69 lei cu 98 tăiat (stoc 183), cutiile de plicuri 110 lei (stoc 41 și 42).
- **Rămâne de verificat de proprietar:** meta descrierea Creapure® spune „de la 1,80 lei/porție”, preț valabil doar la tubul de 500 g, care nu e în stoc (la 300 g ies 1,92 lei/porție).
- **În git:** istoricul din această sesiune e trunchiat (apare un singur commit pe `seo/creatina/`, din 07.12), așa că modificările au fost verificate din Admin API și din `JURNAL.md`, nu din git.

## Ce urmează

- Dacă și săptămâna 07–13.12 iese sub 2 vizite din Google fără etichetă de reclamă, scăderea organică devine confirmată (a doua săptămână la rând sub minim).
- Verdictul pe textul nou al Creapure® se poate da cel mai devreme din 21.12 (2–3 săptămâni complete de la 01.12).
- Scăderea vizitelor din Google pe tot magazinul merită verificată în Search Console (afișări, clicuri și poziții pe 30.11–06.12 față de săptămânile dinainte).
- Readucerea în stoc a tubului de 500 g contează mai mult pentru încasările Creapure® decât orice schimbare de text.

## Ce nu s-a rulat și ce nu se poate măsura

- Nu s-au rulat: citirea paginilor live (secțiunile 2.1–2.2 din runbook), numărarea linkurilor interne din articole (2.4), verificarea de vizibilitate cu căutări web (3) și controlul lunar de drift (făcut pe 03.12).
- Două dintre cele 4 interogări ale tabloului de bord (`vizite_creatina`, `vanzari_produse`) au fost rulate cu textul stocat pe un interval scurtat, ca să nu întoarcă sute de rânduri; celelalte două exact cum sunt stocate. Toate au răspuns fără eroare.
- Pozițiile reale din Google.ro, afișările și clicurile pe paginile de creatină cer Search Console, care nu e conectat la această sarcină.
- Sursa „search” din Shopify conține și reclamele Google Shopping. Coloana „fără etichetă” le scoate pe cele etichetate cpc, dar nu separă clicurile organice de listările gratuite din Shopping și de reclamele fără etichete.
- Vânzările nu pot fi legate de pagina de intrare, doar de sursa comenzii.
