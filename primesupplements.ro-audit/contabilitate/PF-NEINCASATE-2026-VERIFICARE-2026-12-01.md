# Facturi PF neîncasate 2026 – de ce apar neîncasate (verificare 1.12.2026)

Sursa: `pf-neincasate-2026-contabila-01-12.xlsx` (Desktop-ul lui Marius, 110 facturi, sold 42.033,15 lei la contabilă).
Verificat de Claude **doar prin citire**, nimic modificat: registrul de facturi Oblio pe 2026 (6.289 de facturi, cu mențiunile „Comanda Nr…” / „Factura emisa pentru comanda Nr…” și liniile de produse), plus Total Admin (AWB-uri Cargus și statusul lor, încasările Cargus/Netopia din octombrie–noiembrie, retururile).
Numele clienților nu sunt în acest fișier: sunt în Excel și în răspunsul din sesiune.

Notă: „pereche” = aceeași comandă facturată de două ori (același client, aceeași sumă, aceleași produse; ambele trimise în SPV).

## A. Dubluri: aceeași comandă, două facturi (banii sunt pe cealaltă)
Factura din listă e dublura. Nu se încasează, se stornează (decizia Marius + contabila).

| Factura din listă | Pereche | Comanda | Ce arată Oblio / contabila |
|---|---|---|---|
| PRS11438 | PRS11437 | Nr.6078 | Cargus încasat pe 11437 |
| PRS11440 | PRS11439 | Nr.6079 | Cargus încasat pe 11439 |
| PRS11858 | PRS11857 | Nr.6396 | 2 × 495 lei; Cargus a virat doar 364,50 (pe 11857) → 11857 mai are 130,50 de lămurit (clientul a plătit mai puțin decât factura) |
| PRS11857 (rest 130,50) | – | Nr.6396 | vezi rândul de sus |
| PRS12874 | PRS12699 | Nr.7077 | încasat pe 12699 |
| PRS13048 | PRS13059 | Nr.7345 | Oblio are încasarea pe 13048, SAGA pe 13059; stornarea 13049 a lui 13048 a fost **anulată**, deci dublura a rămas |
| PRS13070 | PRS13069 | Nr.7359 | **în Oblio ambele apar încasate** (încasare dublă în Oblio); Netopia a plătit o dată |
| PRS13074 | PRS13073 | Nr.7362 | **ambele încasate în Oblio**, plătit o dată |
| PRS13734 | PRS13165 | Nr.7437 | dublura emisă la o lună distanță (06.07 vs 10.06) |
| PRS14225 | PRS14259 | Nr.8317 | Oblio încasat pe 14225, SAGA pe 14259 |
| PRS14544 | PRS14558 | Nr.8515 | Oblio pe 14544, SAGA pe 14558 |
| PRS15252 | PRS15268 | Nr.9014 | Oblio pe 15252, SAGA pe 15268 |
| PRS15267 | PRS15269 | Nr.9028 | **ambele încasate în Oblio**, Netopia o dată |
| PRS16082 | PRS16084 | Nr.9687 | Oblio pe 16082, SAGA pe 16084 |

### A2. Lotul de refacturare din iulie (PRS14373–14405)
Facturi **fără mențiunea comenzii**, emise după PRS14180 (27.07) dar cu date în urmă (20–26.07). Fiecare are aceleași produse și același total cu o factură emisă normal; diferă doar felul în care e scrisă reducerea. Ambele variante sunt în SPV. Factura din listă e dublura:

PRS14404↔14050 (Nr.8166) · 14405↔14049 (Nr.8165) · 14395↔14060 (Nr.8183) · 14389↔14192 · 14391↔14193 · 14392↔14196 · 14394↔14197 · 14388↔14191 · 14386↔14188 · 14384↔14186 · 14373↔14183 · 14375↔14184.
- La 14391/14193, 14394/14197, 14386/14188 **niciuna din pereche nu e încasată în Oblio**, deși Netopia a plătit (contabila a pus plata pe a doua).
- **PRS14185** (27.07) ↔ **PRS14383** (dublura din lot): plata Netopia de 61,13 lei (26.07) există, dar nu e trecută pe nicio factură; 14383 e dublura.
- **PRS14182** ↔ **PRS14374** (dublura): în Oblio 14182 e încasată; în SAGA ramburs-ul de 223,40 a fost pus pe **PRS14271**, care e altă factură a aceluiași client (110 lei) → alocare greșită în SAGA.
- **PRS14393** (53 lei, același lot, fără comandă): nu are pereche cu aceeași sumă și nici încasare. Probabil tot refacturare, de verificat.

## B. Storno necompensat în contabilitate
Factura e deja anulată prin storno, dar în SAGA storno-ul nu e legat de ea.
- **PRS11062** (−557,60): storno al PRS10861 (24.12.2025). Trebuie compensat cu 10861 (sau restituit clientului, dacă 10861 a fost plătită).
- **PRS11221**: dublură a PRS11220 (comanda Nr.5908), stornată cu PRS11277 → în SAGA 11277 trebuie compensat cu 11221.
- **PRS15642**: stornată cu PRS15644 → compensare în SAGA (PRS15643 e altă comandă, Nr.9317).
- **PRS16984 / PRS16987 / PRS17033** (comanda Nr.10430): 16984 = factura Total Admin, 16987 = dublura KEMO, stornată cu 17033 (16987 și 17033 se anulează reciproc). **Coletul Nr.10430 a fost refuzat** (AWB 1213398916, returnat 18.11). Totuși, 16984 apare încasată în Oblio cu AWB 1213955765, care e al comenzii Nr.10479 / PRS17079, deja încasată → **încasare dublă greșită pe 16984**. 16984 trebuie stornată (refuz), iar încasarea scoasă de pe ea.

## C. Colet refuzat / nelivrat (factura trebuie stornată sau lămurită cu Cargus)
- **PRS16659** (Nr.10173): refuzat, returnat 06.11; cazul e marcat „retrimis”, dar nu există AWB nou.
- **PRS16834** (Nr.10316): refuzat, returnat 13.11; marcat „retrimis”, fără AWB nou.
- **PRS16060** (Nr.9665): refuzat 30.10, marcat „retrimis”; nicio încasare.
- **PRS16770** (Nr.10263): coletul stă în depozitul Cargus („În așteptare”) din 11.11; clientul a comandat din nou pe 27.11 (Nr.10559, PRS17176).
- **PRS16792** (Nr.10279): Cargus „Expediere închisă, Negăsit (Depozit)” → colet pierdut? Reclamație la Cargus.
- **PRS16418** (Nr.9964): AWB 1210576900 fără status și fără încasare; clientul a comandat din nou pe 17.11 (Nr.10415, plătită).
- **PRS13828** (Nr.7970), **PRS15362** (Nr.9103), **PRS15667** (Nr.9333), **PRS16076** (Nr.9686): comenzi ramburs fără nicio încasare Cargus/Netopia → probabil refuzate sau neridicate. De verificat AWB-ul în Cargus.

## D. Facturi manuale (fără comandă), nedublate, neplătite
- **13 facturi pe numele Marius Chera** (8.694,85 lei): PRS11136, 11137, 11339, 13769, 14048, 16018, 16019, 16136, 16210, 16368, 16411 („Pentru Paula”), 16413, 16833. Nu sunt dubluri, sunt marfă scoasă pe numele proprietarului.
- **PRS13733** (450, „Pentru Best GYM București”).
- **PRS13041** (tricou MNX), **PRS14180** (2.016, Prime Whey cu 20 %), **PRS15742** (994), **PRS16283** (165; același client mai are 3 facturi neîncasate în Oblio), **PRS16561** (1.015,50, reduceri 25 %), **PRS17091** (697, fără AWB): nu găsesc nicio plată (Cargus, Netopia). Sunt fie neplătite, fie plătite cash/OP fără să fie trecute.

## E. În regulă: ramburs expediat 20–27.11, banii vin cu OP Cargus în decembrie
- **Cargus „Rambursat”** (curierul a încasat, urmează virarea): PRS17068, 17087, 17089, 17100, 17103, 17109, 17129, 17130, 17132, 17133, 17134, 17135, 17136, 17137, 17139, 17140, 17141, 17142, 17154, 17155, 17156, 17158, 17159, 17160, 17161, 17172.
- **Încă în livrare**: 17056 (la punctul PUDO din Arad, neridicat), 17157 și 17174 (fără status), 17162, 17168, 17175 (Confirmat), 17169 și 17171 (a doua încercare), 17170, 17176, 17177 (Preluat), 17173 (în depozit), 17179 (avizat).
- PRS17109 și PRS17168: același client, dar două comenzi diferite (Nr.10505 și Nr.10549), deci nu e dublură.

## F. Deja încasate în Oblio (plata cu cardul), contabila nu le are încă
PRS17153, 17163, 17164, 17165, 17166, 17178: încasate în Oblio pe 1.12 de Total Admin (Shopify Payments, retroactiv). Contabila trebuie doar să preia încasarea.
