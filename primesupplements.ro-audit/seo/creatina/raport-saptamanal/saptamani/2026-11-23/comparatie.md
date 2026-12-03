# Creatină SEO – comparație săptămâna 23–29.11.2026 (a șasea săptămână „după”)

Rulat joi, 03.12.2026. „Înainte” = `baseline.json`, **8 săptămâni (17.08–11.10.2026)**, cu intervalul min–max. Unde scrie „12 săpt.”, cifra vine din perioada tabloului de bord live (20.07–11.10.2026). Săptămâna 05–11.10 nu e folosită ca reper.

Date: Shopify Analytics (ShopifyQL), toate cele 14 interogări din runbook (Q1–Q11, Q2b, Q7b), `SINCE 2026-10-12 UNTIL 2026-11-29`. Brut: `raw/rezultate_shopifyql.json` (construit cu `scripts/add_week.py` din `raw/randuri_noi.json`). Calcul: `python3 -I scripts/week_compare.py saptamani/2026-11-23/raw/rezultate_shopifyql.json`.

Verificări de consistență: toate trec (Q6 = Q10, Q2 ≤ Q1, Q2b = Q2, Q7b = Q7, în toate cele 7 săptămâni). Săptămânile 12.10–22.11 au revenit cu aceleași totaluri ca la rularea din 26.11, la toate interogările.

Controlul lunar de drift pe „înainte” (17.08–11.10), refăcut azi: 621 de vizite pe cele 4 pagini, 170 de comenzi cu creatină, 20.463,14 lei brut, 19.747 de vizite pe magazin. Toate sunt egale cu `baseline.json`, deci Shopify nu a revizuit perioada „înainte”.

## Cifrele

| Indicator | Înainte, 8 săpt. (medie, min–max) | 19–25.10 | 26.10–01.11 | 02–08.11 | 09–15.11 | 16–22.11 | **23–29.11** | Media „după” (6 săpt.) | Verdict 23–29.11 |
|---|---|---|---|---|---|---|---|---|---|
| Vizite Google **fără etichetă de reclamă**, cele 4 pagini (organic, limită superioară) | 9,8 (2–16) | 9 | 4 | 18 | 13 | 8 | **4** | 9,3 | în interval (aproape de minim) |
| din care Creapure® | 2,9 (0–5) | 7 | 2 | 13 | 5 | 4 | **1** | 5,3 | în interval |
| Vizite din reclame Google Shopping (cpc), cele 4 pagini | 18,0 (7–25) | 4 | 4 | 10 | 7 | 10 | **15** | 8,3 | în interval |
| Vizite Google, cele 4 pagini (cifra veche, amestecată) | 27,8 (9–40) | 13 | 8 | 28 | 20 | 18 | **19** | 17,7 | în interval |
| Vizite Google Creapure® + micronizată (amestecat) | 20,9 (6–29) | 11 | 6 | 22 | 17 | 16 | **16** | 14,7 | în interval |
| Cota creatinei din vizitele Google ale magazinului | 3,8 % (1,2–5,4 %) | 1,9 % | 1,0 % | 2,6 % | 2,4 % | 2,9 % | **3,1 %** (19/608) | 2,3 % | în interval |
| Toate vizitele pe cele 4 pagini (orice sursă) | 77,6 (61–115) | 73 | 68 | 103 | 70 | 62 | **58** | 72,3 | **sub minim** |
| **Comenzi cu creatină** (distincte) | 21,3 (12–27) | 22 | 25 | 41 | 34 | 23 | **17** | 27,0 | în interval |
| din care din căutare | 8 (4–14) | 3 | 5 | 11 | 7 | 8 | **4** | 6,3 | în interval (la minim) |
| din care fără sursă (direct, aplicații) | 12,6 (8–17) | 18 | 20 | 25 | 26 | 15 | **13** | 19,5 | în interval |
| din care din rețele sociale | 0–1 pe săptămână | 1 | 0 | 5 | 1 | 0 | **0** | 1,2 | normal |
| Creatină, total bucăți / lei brut | 23,8 / 2.558 (13–33 / 1.354–3.901) | 23 / 2.754 | 27 / 3.174 | 47 / 4.347 | 34 / 2.980 | 23 / 2.503 | **19 / 2.285** | 28,8 / 3.007 | în interval |
| Cota creatinei din comenzile magazinului | 18,7 % (13,8–26,2 %) | 19,0 % | 18,9 % | 23,3 % | 19,8 % | 23,7 % | **16,2 %** (17/105) | 20,1 % | în interval |
| **Creapure®**: comenzi / bucăți / lei brut | 14,5 / 15,8 / 1.932 (7–24 / 7–29 / 868–3.658) | 17 / 17 / 2.258 | 22 / 24 / 2.948 | 34 / 37 / 3.689 | 26 / 26 / 2.471 | 18 / 18 / 2.098 | **12 / 13 / 1.779** | 21,5 / 22,5 / 2.540 | în interval |
| **Micronizată**: comenzi / bucăți / lei brut | 6 / 6,9 / 545 (3–12 / 3–13 / 243–1.053) | 5 / 5 / 405 | 3 / 3 / 226 | 7 / 8 / 509 | 8 / 8 / 509 | 5 / 5 / 405 | **4 / 4 / 324** | 5,3 / 5,5 / 396 | în interval |
| Plicuri Ready to Go (context): comenzi / bucăți / lei | 0,75 / 1,1 / 81 (0–2 / 0–4 / 0–273) | 1 / 1 / 91 | 0 / 0 / 0 | 1 / 2 / 149 | 0 / 0 / 0 | 0 / 0 / 0 | **1 / 2 / 182** | 0,5 / 0,8 / 70 | în interval |
| Articole de blog despre creatină: vizite / din căutare | 19,5 / 16,8 (8–77 / 5–73) | 66 / 30 | 21 / 18 | 37 / 22 | 35 / 27 | 19 / 12 | **21 / 14** | 33,2 / 20,5 | în interval |
| Vizite Google, tot magazinul | 731,5 (596–863) | 693 | 836 | 1.094 | 841 | 618 | **608** | 781,7 | în interval (aproape de minim) |
| din care fără etichetă de reclamă | 525,5 (427–564) | 590 | 717 | 987 | 733 | 540 | **483** | 675,0 | în interval |
| din care reclame (cpc) | 205,8 (109–312) | 102 | 114 | 107 | 106 | 76 | **121** | 104,3 | în interval |
| Toate vizitele, tot magazinul | 2.468 (1.970–3.332) | 2.985 | 3.427 | 3.715 | 2.763 | 2.028 | **2.322** | 2.873 | în interval |
| Comenzi, tot magazinul | 118 (71–188) | 116 | 132 | 176 | 172 | 97 | **105** | 133,0 | în interval |

Micronizata și colecția au 0–1 vizite pe zi, deci se urmăresc pe 4 săptămâni (Google fără etichetă de reclamă, 02–29.11): micronizată 9 (2, 5, 2, 0), colecție 9 (2, 3, 2, 2). Runbook-ul nu are aceste cifre pe pagină pentru perioada „înainte”, așa că nu le dau verdict. În 23–29.11 micronizata nu a avut nicio vizită din căutare (doar 5 directe).

Aceleași repere pe perioada tabloului de bord (**12 săpt., 20.07–11.10**, din cele 4 interogări salvate în raportul live, rulate pe 03.12 fără eroare; acolo „căutare” = toate motoarele, iar creatina se alege după titlul produsului):

| Indicator | Înainte, 12 săpt. (medie, min–max) | 23–29.11 | Verdict |
|---|---|---|---|
| Vizite din căutare, cele 4 pagini | 29,7 (9–50) | 19 | în interval |
| Comenzi cu creatină | 21,3 (12–27) | 17 | în interval |
| din care din căutare | 7,8 (4–14) | 4 | în interval (la minim) |
| Creapure®, comenzi | 13,8 (7–24) | 12 | în interval |
| Micronizată, comenzi | 6,7 (3–12) | 4 | în interval |
| Vizite din căutare, tot magazinul | 709,3 (599–868) | 615 | în interval |

## Ce înseamnă

**Încă nicio schimbare confirmată din SEO pe paginile de creatină**, după șase săptămâni „după”. Fereastra de 2–6 săptămâni de la optimizarea din 12–16.10 s-a încheiat fără câștig peste maximul „înainte”.

1. **Partea care ține de SEO:** vizitele din Google fără etichetă de reclamă pe cele 4 pagini au fost 4 (interval 2–16), cea mai mică valoare „după”, la egalitate cu 26.10–01.11. În șase săptămâni, o singură săptămână a depășit maximul (18, în 02–08.11). Media „după” (9,3) e sub media „înainte” (9,8). Pe Creapure® a fost o singură vizită fără etichetă de reclamă.
2. **Vizitele Google pe Creapure® au fost aproape toate din reclame:** 15 din 16 au eticheta cpc (Google Shopping), cel mai mult de la oprirea reclamelor din 19.10. Cifra amestecată (19) arată stabil doar pentru că reclamele au compensat scăderea organicului.
3. **Comenzile cu creatină au scăzut la 17**, cea mai mică valoare „după”, dar în interval (12–27). Din căutare au fost 4, minimul perioadei „înainte”. Săptămâna a avut Late Black Friday (20 % cu cod, 25–28.11), deci scăderea nu vine din lipsa unei oferte.
4. **Toate vizitele pe cele 4 pagini au fost 58, sub minimul „înainte” (61).** E prima cifră sub interval. O singură săptămână nu e o tendință (regula cere 2–3 la rând), dar e a treia scădere consecutivă: 70, 62, 58. Scăderea vine din rețele sociale (9 față de 17) și din micronizată (5 vizite față de 10).
5. **Magazinul întreg e și el jos:** 608 vizite din Google (interval 596–863), 105 comenzi. Vizitele din Google fără etichetă de reclamă pe tot magazinul au coborât la 483, a doua săptămână în interval după cinci peste maxim. Cota creatinei din vizitele Google (3,1 %) e cea mai bună „după”, dar sub media „înainte” (3,8 %).
6. **Blogul:** articolele despre creatină au adus 14 vizite din căutare (interval 5–73), împărțite pe 10 articole, câte 1–2 fiecare.

## Factori perturbatori în 23–29.11 (din jurnal)

- **Late Black Friday, 25–28.11:** codul LATEBF20 (20 %), anunțat prin e-mail, SMS și rețele sociale. Reducerile la comandă pe Creapure® și micronizată au fost de circa 195 lei în săptămână (coloana `discounts`).
- **Stoc Creapure® 500 g:** 6 bucăți pe 26.11, 0 pe 03.12. Ultima vânzare de 500 g din date e pe 29.11; din 30.11 s-a vândut doar tubul de 300 g. Ruptura de stoc atinge sfârșitul acestei săptămâni și toată săptămâna următoare.
- **Preț micronizată, 29.11:** 98 → 69 lei (98 tăiat), iar codurile de afiliat nu se mai aplică la ea. Afectează doar ultima zi a săptămânii; efectul se vede din 30.11.
- **Ofertă pe cantitate la Creapure®, din 29.11:** −3 % la 2 bucăți, −5 % la 3.
- **Reclame:** Google Shopping a revenit pe Creapure® (15 vizite cpc). Campania Meta de creatină a rulat toată săptămâna cu 24 lei/zi; pe 30.11 bugetul a scăzut la 10 lei/zi și reclamele au trecut de pe Creapure® pe micronizată.
- **Retururi sau anulări:** la micronizată s-au comandat 4 bucăți, vânzarea netă e de 3; la Creapure® 13 comandate, 12 nete.
- **Newsletter „Creatina în plicuri”:** programat pe 29.11 la 18:00. Poate explica o parte din comenzile de plicuri din săptămâna următoare.

## Ce s-a schimbat pe paginile de creatină în ultimele 7 zile (26.11–03.12)

- **Creapure®, 01.12 – text nou pe pagină (lotul 1):** descriere cu tabel după etichetă, tabel de prețuri și tabel cu cele 3 formate; meta descriere nouă, cu „de la 1,80 lei/porție”; 7 întrebări frecvente noi. Titlul SEO e neschimbat. E prima rescriere de conținut pe Creapure® după 15.10, deci fereastra de 2–6 săptămâni pornește din nou de la 01.12.
- **De verificat:** meta descrierea Creapure® spune „de la 1,80 lei/porție”. Prețul e valabil doar la tubul de 500 g, care nu e în stoc; la 300 g ies 1,92 lei/porție.
- **Creapure® și micronizată, 28–29.11:** blocul „Citește și” (2–3 ghiduri), „Pentru cine” la micronizată, linia de notificare în detalii și beneficii, mențiunea „Partener Creapure® (Nutrition Partner)” la Creapure®.
- **Colecția Creatină, 29.11:** lista de ghiduri a colecției (câmp nou `custom.ghid_hub`). Titlul SEO, meta descrierea și textul sunt neschimbate.
- **Articole, 28.11:** „La ce ajută creatina: mențiunea autorizată în UE, explicată” a fost ascuns, cu redirecționare 301 spre „Ce este creatina” (care a primit titlu nou și întrebări frecvente). Niciun articol nou despre creatină publicat în 26.11–03.12.
- **Prețuri și stoc pe 03.12:** Creapure® 500 g 180 lei (stoc 0), 300 g 115 lei (stoc 161), micronizată 69 lei cu 98 tăiat (stoc 186), cutia de plicuri 110 lei (stoc 48 și 50).
- **În git:** pe `seo/creatina/` și `backups/seo-creatina-*` există doar commitul raportului din 26.11. Textele vechi ale Creapure® sunt în `backups/lot1-produse-2026-12-01/`.

## Ce urmează

- Săptămâna 30.11–06.12 va fi măsurată cu trei schimbări mari suprapuse: Creapure® 500 g fără stoc, micronizata la 69 lei și textul nou pe Creapure®. Comenzile de Creapure® vor scădea probabil din cauza stocului, nu a SEO.
- Verdictul pe textul nou al Creapure® se poate da cel mai devreme după 2–3 săptămâni complete de la 01.12 (din 21.12).
- Micronizata și colecția nu au primit text nou după 15–23.10; planul e în `seo/PLAN-DUPA-BLACK-FRIDAY-2026.md`.

## Ce nu s-a rulat și ce nu se poate măsura

- Nu s-au rulat: citirea paginilor live (secțiunile 2.1–2.2 din runbook), numărarea linkurilor interne din articole (2.4) și verificarea de vizibilitate cu căutări web (3).
- Pozițiile reale din Google.ro, afișările și clicurile pe paginile de creatină cer Search Console, care nu e conectat la această sarcină.
- Sursa „search” din Shopify conține și reclamele Google Shopping. Coloana „fără etichetă” le scoate pe cele etichetate cpc, dar nu separă clicurile organice de listările gratuite din Shopping și de reclamele fără etichete.
- Vânzările nu pot fi legate de pagina de intrare, doar de sursa comenzii.
