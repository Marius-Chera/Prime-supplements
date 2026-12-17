# Creatină SEO – comparație săptămâna 07–13.12.2026 (a opta săptămână „după”)

Rulat joi, 17.12.2026. „Înainte” = `baseline.json`, **8 săptămâni (17.08–11.10.2026)**, cu intervalul min–max. Unde scrie „12 săpt.”, cifra vine din perioada tabloului de bord live (20.07–11.10.2026). Săptămâna 05–11.10 nu e folosită ca reper.

Date: Shopify Analytics (ShopifyQL), toate cele 14 interogări din runbook (Q1–Q11, Q2b, Q7b), `SINCE 2026-10-12 UNTIL 2026-12-13`. Unealta `run-analytics-query` nu a fost disponibilă în sesiune, așa că aceleași interogări au fost rulate prin Admin GraphQL (`shopifyqlQuery`), doar citire. Brut: `raw/rezultate_shopifyql.json` (construit cu `scripts/add_week.py` din `raw/randuri_noi.json`; rândurile de sesiuni scoase cu scriptul nou `scripts/parse_sessions.py`). Calcul: `python3 -I scripts/week_compare.py saptamani/2026-12-07/raw/rezultate_shopifyql.json`.

Verificări de consistență: toate trec (Q6 = Q10, Q2 ≤ Q1, Q2b = Q2, Q7b = Q7, în toate cele 9 săptămâni). Săptămânile 12.10–06.12 au revenit cu aceleași totaluri ca la rularea din 10.12, la toate interogările. Controlul lunar de drift pe „înainte” nu a fost repetat azi (ultimul: 03.12, fără diferențe).

## Cifrele

Săptămânile 19.10–15.11 sunt în `saptamani/2026-11-23/comparatie.md`; aici sunt ultimele trei și media tuturor celor 8 săptămâni „după”.

| Indicator | Înainte, 8 săpt. (medie, min–max) | 23–29.11 | 30.11–06.12 | **07–13.12** | Media „după” (8 săpt.) | Verdict 07–13.12 |
|---|---|---|---|---|---|---|
| Vizite Google **fără etichetă de reclamă**, cele 4 pagini (organic, limită superioară) | 9,8 (2–16) | 4 | 1 | **7** | 8,0 | în interval |
| din care Creapure® | 2,9 (0–5) | 1 | 0 | **3** | 4,4 | în interval |
| Vizite din reclame Google Shopping (cpc), cele 4 pagini | 18,0 (7–25) | 15 | 12 | **12** | 9,3 | în interval |
| Vizite Google, cele 4 pagini (cifra veche, amestecată) | 27,8 (9–40) | 19 | 13 | **19** | 17,3 | în interval |
| Vizite Google Creapure® + micronizată (amestecat) | 20,9 (6–29) | 16 | 12 | **16** | 14,5 | în interval |
| Cota creatinei din vizitele Google ale magazinului | 3,8 % (1,2–5,4 %) | 3,1 % | 2,7 % | **4,0 %** (19/473) | 2,6 % | în interval |
| Toate vizitele pe cele 4 pagini (orice sursă) | 77,6 (61–115) | 58 | 64 | **54** | 69,0 | **sub minim** |
| **Comenzi cu creatină** (distincte) | 21,3 (12–27) | 17 | 16 | **15** | 24,1 | în interval |
| din care din căutare | 8 (4–14) | 4 | 5 | **1** | 5,5 | **sub minim** |
| din care fără sursă (direct, aplicații) | 12,6 (8–17) | 13 | 11 | **14** | 17,8 | în interval |
| din care din rețele sociale | 0–1 pe săptămână | 0 | 0 | **0** | 0,9 | normal |
| Creatină, total bucăți / lei brut | 23,8 / 2.558 (13–33 / 1.354–3.901) | 19 / 2.285 | 27 / 1.994 | **28 / 2.060** | 28,5 / 2.762 | în interval |
| Cota creatinei din comenzile magazinului | 18,7 % (13,8–26,2 %) | 16,2 % | 17,2 % | **15,2 %** (15/99) | 19,2 % | în interval |
| **Creapure®**: comenzi / bucăți / lei brut | 14,5 / 15,8 / 1.932 (7–24 / 7–29 / 868–3.658) | 12 / 13 / 1.779 | 12 / 16 / 1.353 | **9 / 10 / 922** | 18,8 / 20,1 / 2.190 | în interval (aproape de minim) |
| **Micronizată**: comenzi / bucăți / lei brut | 6 / 6,9 / 545 (3–12 / 3–13 / 243–1.053) | 4 / 4 / 324 | 4 / 9 / 513 | **2 / 2 / 114** | 4,8 / 5,5 / 376 | **sub minim** |
| Plicuri Ready to Go (context): comenzi / bucăți / lei | 0,75 / 1,1 / 81 (0–2 / 0–4 / 0–273) | 1 / 2 / 182 | 1 / 2 / 128 | **5 / 16 / 1.024** | 1,1 / 2,9 / 197 | peste maxim (nu din magazinul online, vezi mai jos) |
| Articole de blog despre creatină: vizite / din căutare | 19,5 / 16,8 (8–77 / 5–73) | 21 / 14 | 21 / 14 | **20 / 18** | 30,0 / 19,4 | în interval |
| Vizite Google, tot magazinul | 731,5 (596–863) | 608 | 473 | **473** | 704,5 | **sub minim** (a doua săptămână la rând) |
| din care fără etichetă de reclamă | 525,5 (427–564) | 483 | 418 | **412** | 610,0 | **sub minim** (a doua la rând) |
| din care reclame (cpc) | 205,8 (109–312) | 121 | 55 | **61** | 92,8 | **sub minim** |
| Toate vizitele, tot magazinul | 2.468 (1.970–3.332) | 2.322 | 2.384 | **2.410** | 2.754 | în interval |
| Comenzi, tot magazinul | 118 (71–188) | 105 | 93 | **99** | 123,8 | în interval |

Micronizata și colecția au 0–1 vizite pe zi, deci se urmăresc pe 4 săptămâni (Google fără etichetă de reclamă, 16.11–13.12): micronizată 3 (2, 0, 0, 1), colecție 7 (2, 2, 1, 2). Runbook-ul nu are aceste cifre pe pagină pentru perioada „înainte”, așa că nu le dau verdict.

Aceleași repere pe perioada tabloului de bord (**12 săpt., 20.07–11.10**, din cele 4 interogări salvate în raportul live; acolo „căutare” = toate motoarele, iar creatina se alege după titlul produsului):

| Indicator | Înainte, 12 săpt. (medie, min–max) | 07–13.12 | Verdict |
|---|---|---|---|
| Vizite din căutare, cele 4 pagini | 29,7 (9–50) | 19 | în interval |
| Comenzi cu creatină | 21,3 (12–27) | 15 | în interval |
| din care din căutare | 7,8 (4–14) | 1 | **sub minim** |
| Creapure®, comenzi | 13,8 (7–24) | 9 | în interval |
| Micronizată, comenzi | 6,7 (3–12) | 2 | **sub minim** |
| Vizite din căutare, tot magazinul | 709,3 (599–868) | 476 | **sub minim** |

## Ce înseamnă

**Încă nicio schimbare confirmată din SEO pe paginile de creatină**, după opt săptămâni „după”. Nicio cifră nu e peste maximul „înainte”, cu excepția plicurilor, care nu vin din magazinul online.

1. **Partea care ține de SEO:** 7 vizite din Google fără etichetă de reclamă pe cele 4 pagini (Creapure® 3, colecție 2, micronizată 1, plicuri 1), în interval (2–16). Scăderea de săptămâna trecută (o singură vizită, sub minim) nu s-a repetat, deci nu e confirmată ca tendință. Media „după” (8,0) rămâne sub media „înainte” (9,8).
2. **Tot magazinul primește mai puține vizite din Google:** 473, exact ca săptămâna trecută și a doua săptămână la rând sub minimul „înainte” (596). Fără etichetă de reclamă: 412 (minim 427), tot a doua la rând. După regula de 2–3 săptămâni, scăderea pe tot magazinul e acum confirmată; nu e specifică creatinei, a cărei cotă a urcat la 4,0 % (interval 1,2–5,4 %). Cauza nu se vede din Shopify.
3. **Comenzile cu creatină: 15**, cea mai mică valoare „după”, în interval (12–27) și a patra scădere la rând (23, 17, 16, 15). **Din căutare doar una**, sub minimul „înainte” (4); e prima săptămână sub minim, deci încă nu e o tendință.
4. **Din magazinul online au venit doar 9 dintre cele 15 comenzi** (8 cu Creapure® 300 g, una cu micronizată). Celelalte sunt pe canalul „Total Admin”, la prețuri fără reducere afișată: 16 cutii de plicuri la 64 lei fără TVA, o Creapure® 300 g la 67 lei și o micronizată la 57 lei. Asta explică și „prețurile mai mici, cauză neverificată” din raportul trecut. Perioada „înainte” nu e împărțită pe canale, deci comparația rămâne pe total.
5. **Creapure®: 9 comenzi, 10 bucăți, 922 lei brut**, cele mai mici valori „după”, aproape de minimul „înainte” (7 / 7 / 868). S-a vândut doar tubul de 300 g; cel de 500 g e fără stoc din 29.11. Vizitele din Google pe pagină: 15, din care 12 din reclame și 3 fără etichetă de reclamă.
6. **Micronizata: 2 comenzi, 2 bucăți, 114 lei brut, sub minimul „înainte”** (3 / 3 / 243), la prețul de 69 lei. Pagina a avut 14 vizite (10 directe, 3 din rețele sociale, una din căutare) și nicio vizită nu a ajuns în checkout. Prima săptămână sub minim.
7. **Plicurile: 5 comenzi, 16 cutii, 1.024 lei**, peste maximul „înainte” (2 / 4 / 273), dar toate prin Total Admin (pe 07.12, 10.12 și 13.12), nu din pagina de produs. Nu e un efect al SEO.
8. **Blogul:** articolele despre creatină au adus 18 vizite din căutare (interval 5–73). Articolul nou „Creatina fără aromă: cum o amesteci fără cocoloașe” (publicat pe 06.12) a adus 4, cel mai mult dintre toate; „Creatina și proteina împreună” 3.
9. **Toate vizitele pe cele 4 pagini: 54, sub minimul „înainte” (61)**, cea mai mică valoare de la 12.10. Scăderea vine din vizitele directe și din rețele sociale pe micronizată (14 față de 29 săptămâna trecută).

## Factori perturbatori în 07–13.12 (din jurnal)

- **Stoc Creapure® 500 g:** zero toată săptămâna (din 29.11) și tot zero pe 17.12. Analiza din 13.12 (`seo/creatina/SCADERE-CREATINA-CAUZE-2026-12-13.md`) arată că tubul de 500 g aducea circa 64 % din încasările din creatină.
- **Preț micronizată:** 69 lei cu 98 tăiat, din 29.11.
- **Reclame:** bugetele reduse din 30.11 (Meta creatină 10 lei/zi, pe micronizată; Google Search Creatină 5 lei/zi) au rămas neschimbate; verificarea e programată pe 20.12. Reclamele cpc au adus 61 de vizite pe tot magazinul, sub minimul „înainte” (109).
- **Vânzări prin Total Admin:** 18 din cele 28 de bucăți de creatină ale săptămânii.
- **Pachete noi, din 13.12 seara:** Starter Forță, Pre-Workout Power și Daily Fit au acum creatină micronizată în loc de Creapure® 500 g. Efectul se va vedea din săptămâna 14–20.12.
- **Text nou pe Creapure®, din 01.12:** fereastra de 2–6 săptămâni pentru Google e în curs.
- **Urmează:** Christmas Sale, 21–27.12 (prețuri reduse, inclusiv la pachetul Duo creatină).

## Ce s-a schimbat pe paginile de creatină în ultimele 7 zile (10–17.12)

- **Paginile de produs și colecția:** niciun text SEO schimbat. Titlurile SEO și meta descrierile sunt cele din 10.12.
- **4 articole noi:** „Creatină monohidrat sau alte forme (HCl, malat, tamponată)?” (12.12), „Creatina și cafeaua: le poți lua împreună?” (14.12), „Cea mai bună creatină: cum alegi și cât costă porția” și „Creatină micronizată: ce este și cum o alegi după etichetă” (ambele 15.12).
- **Linkuri interne, 14.12:** 25 de articole au primit 43 de linkuri spre ghiduri; ghidul de creatină a fost completat cu 3 articole.
- **Câmp nou cu numărul de porții, 13.12,** la Creapure®, micronizată și plicuri, pentru comparatorul „lei pe porție” (tema lui nu e publicată).
- **Teme publicate de proprietar pe 17.12:** drumul de navigare din datele structurate nu mai trece prin „Christmas Sale” (27 de produse); FAQPage la plicurile Ready To Go (3 întrebări).
- **Prețuri și stoc pe 17.12:** Creapure® 500 g 180 lei (stoc 0), 300 g 115 lei (stoc 122), micronizată 69 lei cu 98 tăiat (stoc 172), cutiile de plicuri 110 lei (stoc 32 și 30).
- **Rămâne de verificat de proprietar:** meta descrierea Creapure® spune „de la 1,80 lei/porție”, preț valabil doar la tubul de 500 g, care nu e în stoc (la 300 g ies 1,92 lei/porție).
- **În git:** istoricul din această sesiune e trunchiat, așa că modificările au fost verificate din Admin API și din `JURNAL.md`.

## Ce urmează

- Verdictul pe textul nou al Creapure® se poate da cel mai devreme după săptămâna 14–20.12 (trei săptămâni complete de la 01.12): un câștig ar însemna peste 5 vizite pe săptămână din Google fără etichetă de reclamă pe Creapure®, 2–3 săptămâni la rând.
- De urmărit săptămâna viitoare: comenzile cu creatină din căutare și micronizata. O a doua săptămână sub minim ar confirma scăderea.
- Scăderea vizitelor din Google pe tot magazinul e confirmată în datele Shopify și merită verificată în Search Console (afișări, clicuri, poziții pe 30.11–13.12 față de noiembrie).
- Readucerea în stoc a tubului de 500 g rămâne schimbarea cu cel mai mare efect asupra încasărilor din creatină.
- Săptămâna 21–27.12 va fi influențată de Christmas Sale și de sărbători.

## Raportul live

Cele 4 interogări salvate în raportul live au fost rulate exact cum sunt stocate (prin `shopifyqlQuery`) și au răspuns fără eroare, cu săptămâna 07–13.12 inclusă. Nu a fost nimic de reparat; documentele `runs` și `check` ale paginii sunt goale. Jurnalul din raport a fost actualizat cu cele 9 rânduri noi.

## Ce nu s-a rulat și ce nu se poate măsura

- Nu s-au rulat: citirea paginilor live (secțiunile 2.1–2.2 din runbook), numărarea linkurilor interne din articole (2.4), verificarea de vizibilitate cu căutări web (3) și controlul lunar de drift.
- Pozițiile reale din Google.ro, afișările și clicurile cer Search Console, care nu e conectat la această sarcină. Singurele cifre de acolo sunt cele din analiza din 13.12 (căutările cu „creatin”: 21 de clicuri în 13.11–10.12 față de 18 în 16.10–12.11; poziția medie 19,1 față de 15,2).
- Sursa „search” din Shopify conține și reclamele Google Shopping. Coloana „fără etichetă” le scoate pe cele etichetate cpc, dar nu separă clicurile organice de listările gratuite din Shopping și de reclamele fără etichete.
- Vânzările nu pot fi legate de pagina de intrare, doar de sursa comenzii.
