# Articole de blog pe Facebook, săptămânal (11.12.2026)

**Cererea lui Marius:** în fiecare săptămână să apară pe pagina de Facebook Prime Supplements în jur de 14 articole de blog, adică 2 pe zi.

## Ce exista deja (verificat 11.12.2026)
- **Prime Vizibilitate → tab „Social”** (`seo/PRIME-VIZIBILITATE-APLICATIE-2026-11-16.md`, JURNAL 16, 19 și 23.11): fiecare articol nou intră în coada aplicației și pleacă pe Facebook **și** Instagram doar când Marius apasă „Publică” (mod „cu aprobare”), la 9/12/15/18/21. Textul e titlul + rezumatul din feed. Pe 11.12: 23 publicate, 18 așteaptă aprobarea. De la 16.11 au ajuns așa pe Facebook circa 1–2 articole pe zi, doar în zilele cu aprobări.
- **Calendarul de pe Facebook din Zernio**: o postare pe zi la 18:00 (sezon, produse, sărbători), programată până pe 10.01.2027. Nu se atinge.
- DE-FACUT #38 (b): „după prima săptămână cu articole noi, Marius decide dacă social trece pe «automat»”. Decizia n-a fost luată.

## Ce se adaugă
O rutină cloud care rulează **duminică la 17:00** și programează săptămâna următoare: **14 articole, la 10:00 și la 20:00** (la 18:00 rămâne postarea din calendar). Promptul complet e în `RUTINA-PROMPT.md`.

- **Alegerea:** întâi articolele publicate în ultimele 7 zile, apoi articole mai vechi, variate. Un articol nu se repetă mai devreme de 90 de zile. Verificarea se face în `postate.json` și în Zernio (prinde și ce a postat Prime Vizibilitate).
- **Sar peste** articolele despre slăbit, arderea grăsimilor, detox, retenția de apă și boli. Ele rămân pe blog, dar nu le promovăm pe Facebook.
- **Textul:** o frază de deschidere, 2–3 fraze din articol, linkul și 3–4 hashtaguri. Brandul e „Prime Supplements”, fără concurenți și fără prețuri. Mențiunile de sănătate sunt doar cele autorizate în UE, cu formularea exactă.
- **Imaginea:** imaginea principală a articolului din Shopify, cu `format=pjpg` (altfel Shopify trimite WebP).
- **Evidența:** `postate.json`, un fișier pe săptămână în `saptamani/` și un rând în JURNAL. Rutina face commit și push.

Orele 10:00 și 20:00 au fost alese după datele Zernio despre cele mai bune ore (dimineața și seara, în zilele lucrătoare) și ca să nu se suprapună cu postarea de la 18:00.

## Ce mai trebuie hotărât (Marius)
1. ~~„Da” pentru pornire~~: primit pe 11.12.
2. ~~Facebook în Prime Vizibilitate~~: **Marius, 11.12: „Lasă cum e”**. Facebook rămâne bifat acolo. Rutina sare peste articolele deja puse din aplicație, dar aplicația nu știe de rutină. Înainte de „Publică” în aplicație, verifici dacă articolul e deja în `postate.json` sau programat pe Facebook în Zernio.

## Stare
- 11.12.2026: pregătite promptul, evidența (29 de articole deja postate, luate din istoricul Zernio) și programul pe 14–20.12.
- 11.12.2026, după „da”-ul lui Marius: **cele 14 postări pe 14–20.12 sunt programate în Zernio** (ID-urile sunt în `saptamani/2026-12-14.md`). **Rutina e creată și pornită:** „Facebook – 14 articole de blog pe săptămână (duminică 17:00)”, `trig_01H5pJKdwtqco6LDpoxoc69f`, conectori Shopify + Zernio, mediul „Prime supplements”. Prima rulare e pe 13.12: găsește săptămâna 14–20.12 deja programată și doar verifică. Prima săptămână programată de rutină: 21–27.12, pe 20.12. Oprire: https://claude.ai/code/routines/trig_01H5pJKdwtqco6LDpoxoc69f.
