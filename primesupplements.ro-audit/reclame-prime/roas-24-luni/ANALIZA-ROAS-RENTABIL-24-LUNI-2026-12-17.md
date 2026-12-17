# Cum ajungem la un ROAS rentabil: analiza pe 24 de luni (ianuarie 2027 – decembrie 2028)

Scrisă pe 17.12.2026. Cererea lui Marius: „gândește-te ca e magazinul tău și fă o analiză: care sunt soluțiile să urcăm ROAS-ul la 5,88 sau care valoare este rentabilă, pe parcursul următoarelor 24 de luni?”

Surse:
- raportul anual din 16.12 (`../RAPORT-ANUAL-RECLAME-2026-CLEVERLY-VS-DUPA-2026-12-16.md`);
- marja din 19.11 (`../MARJA-MEDIE-2026-11-19.md`) și strategia Q1 2027 (`../STRATEGIE-2027-Q1.md`);
- `../DE-CE-NU-VAND-RECLAMELE-2026-11-30.md` și planul de 4 milioane (`../../analiza-piata-2026-12-13/PLAN-4-MILIOANE-2027.md`);
- citiri noi din Shopify pe 17.12: cohortele de clienți noi și împărțirea vânzărilor din reclame pe clienți noi și clienți care revin.

Calculul se poate reface cu `calcul-praguri.mjs` (rezultatul e în `calcul-praguri-rezultat.json`).

---

## 0. Pe scurt

1. **5,88 nu e „ROAS-ul rentabil”, e pragul strict.** Reclama se plătește din **prima comandă**, cu marja prudentă de 17 %, numărând fiecare comandă din reclamă ca vânzare nouă. Pentru un magazin de suplimente la care clienții revin, e o țintă prea aspră la campaniile pe clienți noi. La campaniile pe brand, care aduc mai ales clienți vechi, e prea blândă.
2. **Ce e rentabil cu adevărat, socotit pe 24 de luni** (clientul nou mai cumpără după prima comandă):
   - **campaniile pe clienți noi** (Search generic, Meta pe public rece): rentabile de la **ROAS real ~3,6**; se plătesc în 12 luni de la **~4,6**;
   - **tot contul**, cu ~70 % din vânzări de la clienți noi: rentabil de la **~4,1**;
   - **Brand Protect și publicul cald**: abia de la **~6,5–7,5**, pentru că acolo cumpără mai ales clienți care oricum ne știu.
3. **Ținta pe care ți-o propun:**
   - **ROAS real 4,5 pe tot contul până la finalul lui 2027.** Reclamele trec pe plus în socoteala pe 24 de luni, cu ~+400 lei pe lună la 4.000 lei buget.
   - **5,88 până la finalul lui 2028.** Atunci reclamele se plătesc din prima comandă.
   - Pe campanie, două praguri în loc de unul: **4,5** pentru campaniile pe clienți noi și **7,5** pentru brand și publicul cald.
4. **Se poate.** Doar mutarea banilor din decembrie de pe ce nu vinde pe Search Prime Whey și Search cremă de orez ar fi dus ROAS-ul de la **3,02 la ~4,1**. Restul până la 5–6 vine din:
   - coșul mediu pe reclamele Meta;
   - conversiile reale în Google (azi Google „învață” din conversii care nu există);
   - marjă: transport și refuzuri;
   - clienții care revin.
   Toate încap în plafonul de 4.000 lei pe lună.
5. **Diferența în bani pe 24 de luni** dintre „rămânem la ROAS 3” și drumul de mai jos: ~**33.000 lei** socotit strict, pe prima comandă, și ~**48.000 lei** socotit cu clienții care revin.

---

## 1. De ce 5,88 nu spune toată povestea

### 1.1 De unde vine 5,88
Din 100 de lei încasați cu TVA rămân ~17 lei după marfă, TVA, curier, ambalaj, comisioane și refuzuri (calculul din 19.11). Deci 1 leu de reclamă trebuie să aducă 5,88 lei vânzări ca să se plătească **din prima comandă**. Costurile fixe nu intră (oameni, chirie, aplicații): sunt aceleași cu sau fără reclame.

Marja din contabilitate e mai mare (28,2 % după marfă și curier, raportul economic din 15.12). Cu ea, pragul ar fi ~4,2. **În tot documentul calculez cu 17 %, varianta prudentă.**

### 1.2 Clienții noi revin: cât valorează un client nou (citit din Shopify pe 17.12)
Am luat toți clienții noi din două luni și am adunat tot ce au cumpărat până azi. Am plafonat la 3.000 de lei pe client, ca să nu umfle media revânzătorii și sălile.

| Grupa | Clienți | Luni de când au venit | Prima comandă (medie) | Au cumpărat de cel puțin 2 ori | De cel puțin 3 ori | Total cheltuit (medie) | Total ÷ prima comandă |
|---|---:|---:|---:|---:|---:|---:|---:|
| Noi în iulie 2025 | 190 | 17 | 339 lei | 33 % | 19 % | **729 lei** (908 fără plafon) | **2,15×** |
| Noi în ianuarie 2026 | 126 | 11 | 325 lei | 29 % | 16 % | **557 lei** (605 fără plafon) | **1,71×** |

Pe tot anul (iunie 2025 – mai 2026), **clienții care revin aduc 65 % din vânzările online** (948 mii din 1,45 mil.). Un client nou valorează deci de ~1,7 ori prima comandă în primul an și de ~2,4 ori în doi ani (extrapolat prudent).

**Două corecturi de prudență:**
- Cei aduși de reclame revin probabil mai rar decât cei care vin din recomandări, de la sportivi sau de la afiliați. Am socotit că revin **cu 40 % mai rar**: un client din reclamă valorează ~1,4× prima comandă în 12 luni și ~1,8× în 24 de luni.
- O parte din comenzile atribuite reclamelor vin de la **clienți care oricum ne știau** (au căutat „Prime Supplements”, au dat clic pe reclamă și au cumpărat). Am socotit că **jumătate dintre ele ar fi venit oricum**.

### 1.3 Cât din vânzările din reclame vine de la clienți noi (Shopify, oct.–dec. 2026)
| Campanie | Vânzări de la clienți noi |
|---|---:|
| Meta cremă de orez (toate variantele) | **~90 %** |
| Search Prime Whey | ~59 % |
| Google Shopping / PMax | ~59 % |
| Meta [CL] Supplements General (public cald, oprită) | ~47 % |
| Campania Google 24519592756 (de identificat în Reclame Prime) | ~17 % |
| Tot contul, 20.11–16.12 | ~55 % |

Brand Protect nu are comenzi cu eticheta lui în Shopify, deși Google îi raportează 23 de conversii în decembrie. Asta arată că Brand Protect își atribuie vânzări de la oameni care ne caută deja.

### 1.4 Pragul rentabil, pe tipuri de campanii (marja de 17 %)
| Tip de campanie | Vânzări de la clienți noi | Prag pe prima comandă* | Se plătește în 12 luni | Se plătește în 24 de luni | Cu marja contabilă, 24 de luni |
|---|---:|---:|---:|---:|---:|
| Clienți noi (Meta rece, Search generic, cremă de orez) | 85 % | 6,4 | **4,6** | **3,6** | 2,6 |
| Mixul de azi (Shopping, Search Whey) | 55 % | 7,6 | 5,8 | **4,8** | 3,4 |
| Brand Protect / public cald | 30 % | 9,1 | **7,6** | 6,5 | 4,7 |
| **Tot contul, după mutarea banilor (70 % clienți noi)** | 70 % | 6,9 | 5,1 | **4,1** | 2,9 |

\* Aici pragul pe prima comandă trece de 5,88, pentru că o parte din comenzile clienților vechi nu le-a adus reclama (§1.2).

**Concluzia:**
- O campanie pe clienți noi cu ROAS real **4,5** e bună: se plătește în ~12 luni și lasă profit în al doilea an.
- Brand Protect cu ROAS 3,3–3,5 (noiembrie–decembrie) pierde bani chiar și socotit pe 24 de luni.
- **Un singur prag (5,88) pentru toate campaniile ne-ar face să tăiem campanii bune și să păstrăm campanii proaste.**

### 1.5 Ce înseamnă în bani, la 4.000 lei pe lună
| ROAS real (tot contul) | Rezultat pe lună, socotit pe prima comandă | Rezultat pe lună, cu clienții care revin (24 luni, 70 % noi) |
|---:|---:|---:|
| 3,0 (azi) | −1.960 lei | −1.060 lei |
| 3,5 | −1.620 | −570 |
| 4,0 | −1.280 | −80 |
| **4,5 (ținta 2027)** | −940 | **+410** |
| 5,0 | −600 | +900 |
| **5,88 (ținta 2028)** | **0** | **+1.760** |
| 7,0 | +760 | +2.860 |

---

## 2. Unde suntem acum (comenzi reale, 1–15.12.2026)

| Campanie | Cheltuit | Vânzări reale | ROAS real | Verdict |
|---|---:|---:|---:|---|
| Meta cremă de orez (public nou) | 604 | 1.657 | 2,74 | vinde, dar coșul e mic (~125 lei) |
| **Search Prime Whey** | 239 | 1.513 | **6,33** | peste prag, limitată de buget (15 lei/zi, cheltuiește tot) |
| Brand Protect | 234 | 831 | 3,55 | sub pragul de brand (7,6) |
| Meta Prime Whey (public nou) | 207 | 0 | 0 | nu vinde (30.11: public rece + 390 lei) |
| Meta creatină (public nou) | 150 | 229 | 1,53 | slab |
| **Search cremă de orez** | 121 | 681 | **5,64** | aproape de prag, limitată de buget |
| PMax Volum | 90 | 177 | 1,98 | slab |
| Search creatină | 86 | 136 | 1,58 | slab (de refăcut spre micronizată, deja în strategia Q1) |
| **Total** | **1.730** | **5.224** | **3,02** | |

**Simulare pe decembrie:** cei ~440 de lei din Meta Whey, Meta creatină și Search creatină, mutați pe Search Whey și Search cremă de orez. Am socotit că acolo ROAS-ul scade spre ~5 când crește bugetul. Totalul ar fi ajuns la **~4,1**, cu aceiași bani. Asta e prima și cea mai mare pârghie.

---

## 3. Pârghiile, în ordinea câștigului

ROAS = **vânzări ÷ cheltuială** = (rata de conversie × coșul mediu) ÷ costul pe clic. Rentabilitatea mai depinde de **marjă** și de **cât revine clientul**. Fiecare pârghie lucrează pe una dintre ele.

Pentru fiecare: ce e deja decis, ce e nou, câștigul estimat și cine face.

### P1. Banii doar unde vinde (mixul) – câștig estimat: 3,0 → ~4,1
- **Deja decis (strategia Q1, 30.11):**
  - Search Prime Whey la 25 lei/zi, Search cremă de orez la 12 lei/zi;
  - Search creatină refăcută spre creatina micronizată de 69 lei;
  - PMax Volum oprit dacă rămâne sub ROAS 1;
  - Meta: totul pe crema de orez, dacă Whey și creatina nu vând;
  - rezerva merge doar la campaniile cu ROAS ≥ 5,88;
  - verificări pe 15.01, 15.02 și 15.03.
- **Nou:**
  - regula de creștere și de oprire folosește **pragul pe tipul campaniei** (§1.4), nu 5,88 peste tot;
  - campaniile pe clienți noi cu ROAS real ≥ 4,5 pe 28 de zile pot primi +20 % din rezervă;
  - Brand Protect rămâne doar dacă trece de ~7,5, altfel scade la minimum.

  Testul pe Brand Protect din februarie (strategia Q1, la jumătate de buget) e exact verificarea de care avem nevoie.
- **Atenție:** pe Search, ROAS-ul scade când crește bugetul (plătim clicuri tot mai scumpe sau căutări mai slabe). De aceea creștem cu +20 % pe pas, nu dublăm dintr-odată.

### P2. Google să învețe din comenzi reale – câștig estimat: +10–20 % pe Google
- **Problema:**
  - Google raportează de ~6,6 ori mai multe vânzări decât vede Shopify;
  - Brand Protect: 23 de conversii în decembrie, 831 de lei vânzări reale;
  - PMax: ~74 de conversii pe lună, câteva comenzi reale;
  - în Data manager există încă „Google tag – NEEDS ATTENTION” (DE-FACUT §15).

  Licitarea automată a Google (Maximize conversions / Target ROAS) se antrenează pe aceste cifre, deci cumpără clicuri pentru conversii care nu există. La Meta am reparat același lucru pe 26.11 (D11).
- **De făcut (nou, doar citire întâi):**
  1. Inventarul acțiunilor de conversie din Google Ads: care sunt „principale”, din ce surse vin (Simprosys, GA4, aplicația Google & YouTube) și dacă se dublează.
  2. O singură conversie principală „Purchase”, din aplicația Google & YouTube (Shopify), cu **Enhanced conversions** pornit. Restul trec pe secundare.
  3. Abia după 2–4 săptămâni de date curate: licitare pe valoare (Target ROAS) la Search Whey și cremă de orez.
  4. În T3 2027, dacă merge: valoarea conversiei = **profitul**, nu vânzarea, ca Google să împingă produsele cu marjă mare.

  Fiecare schimbare din cont se face doar cu „da”, ca la D11.

### P3. Coșul mediu pe reclame – câștig estimat: +25–35 % pe Meta, ~+10 % pe tot contul
- **Problema:** prima comandă din Meta cremă de orez are în medie ~125 lei. Cu 17 % marjă rămân ~21 de lei, deci un client trebuie adus cu sub 21 de lei ca să se plătească din prima comandă. La Search Whey coșul e ~300 de lei, de aici diferența de ROAS.
- **De făcut (nou):**
  - reclama la crema de orez duce spre un **pachet de început**: 2 arome, sau cremă + shaker, sau cremă + Prime Whey 1 kg. Prețul pachetului trece de pragul de transport gratuit de 300 lei;
  - pe pagina produsului se vede oferta pe cantitate existentă (−3 % / −5 %, `oferta-cantitate/`).

  Pachetele nu sunt coduri noi, deci nu încalcă regula reducerilor. Afiliații nu sunt împinși spre ele.
- **Ținta:** coșul mediu din Meta trece de la ~125 la **170–200 lei** până în martie 2027.

### P4. Rata de conversie pe paginile din reclame – câștig estimat: +10–15 %
- **Deja făcut:**
  - pagina vizuală a produselor;
  - viteza e bună (toate cele 257 de URL-uri sunt „bune” în Search Console);
  - Whey 1 kg și creatina micronizată sunt pregătite pentru Meta (propunerile #17 și #18).
- **Nou:**
  - pe paginile pe care aterizează reclamele, sus, lângă preț: stelele și numărul de recenzii, prețul pe porție, livrarea în 24–48 h și ramburs;
  - o singură schimbare pe rând, măsurată pe traficul din reclame (rata de adăugare în coș pe sursă, în Shopify, ca în analiza din 30.11).

  Designul se schimbă doar cu aprobarea ta. Pe 20–25.12 se reia aplicația noastră de recenzii (DE-FACUT §31), care poate pune recenziile acolo.

### P5. Marja – fiecare punct câștigat coboară pragul
| Marja | 17 % (azi) | 18 % | 19 % | 20 % | 22 % |
|---|---:|---:|---:|---:|---:|
| Prag pe prima comandă | 5,88 | 5,56 | 5,26 | **5,00** | 4,55 |

Unde se pierde marja (calculul din 19.11, la 100 lei încasați):
- **transportul Cargus: −3,6 lei.** Cu ~600 de colete online pe lună, un tarif cu 2–3 lei mai mic pe colet aduce ~+0,7–1 punct de marjă. De negociat la contractul 2027;
- **rambursurile refuzate: −1,0 leu.** Confirmarea pe WhatsApp a comenzilor ramburs e LIVE din 16.12. Dacă taie refuzurile la jumătate, câștigăm ~+0,5 puncte;
- **produsele din reclame:** la Whey 1 kg, cremă de orez și micronizată, prețurile pe marjă (ca la Christmas Sale) se verifică o dată pe trimestru. Fără reduceri noi, doar prețul de listă corect.

**Ținta:** marja de la 17 % la **19–20 % până la finalul lui 2027**. Pragul strict coboară la ~5,0–5,3.

### P6. Clienții să revină – câștig: coboară pragul pe 12 luni cu ~10 %
- **Deja în plan:**
  - Plan 4 milioane, pasul 11 (martie 2027): e-mail și SMS „ți se termină produsul” la 30–45 de zile;
  - Prime Puncte (LIVE din 25.11, cu raport lunar).
- **Ținta:** clienții noi care cumpără a doua oară în 12 luni, de la **29 % la 35 %**. Atunci un client din reclamă valorează ~1,5× prima comandă în 12 luni, nu 1,43×, iar pragul pe 12 luni al campaniilor pe clienți noi coboară de la 4,6 la ~4,3.
- **De măsurat lunar:** aceeași cohortă ca în §1.2, refăcută trimestrial (comenzile din `calcul-praguri.mjs`).

### P7. Banii în lunile bune
Plafonul de 4.000 lei e un **maximum**, nu o sumă de cheltuit obligatoriu.
- Bugetul întreg se cheltuiește în lunile bune, pe campaniile peste prag: ianuarie, martie–iunie, septembrie–octombrie.
- În august și decembrie cheltuim doar cât trece de prag, chiar dacă rămân bani necheltuiți.

Asta urcă singură media anuală, fără nicio campanie nouă.

### P8. Meta și ChatGPT: doar ce vinde
- **Meta:** crema de orez pe public rece rămâne motorul (regula din 19.11). Whey și creatina se mută pe 1 kg și pe micronizată (#17, #18); dacă nu vând nici așa până la 15.02, banii trec pe crema de orez. Testul pe public cald din martie (aprobat pe 1.12, max 5 lei/zi) se judecă la **pragul de 7,5**, pentru că acolo cumpără mai ales cei care ne știu deja.
- **ChatGPT:** 685 lei în noiembrie și 0 comenzi din reclame. Rămâne la ≤150 lei pe lună (strategia Q1). Dacă până la 30.06.2027 nu aduce comenzi reale, se oprește, iar cei 300 de lei trec pe Google Search, în plafon.

### P9. Să știm cât aduc reclamele cu adevărat (o dată pe an)
ROAS-ul real se socotește după ultimul clic, așa că nu vede pe cine a convins reclama și a cumpărat apoi direct. Pe de altă parte, nici Google nu are dreptate cu 6,6×. Propunerea:
- testul Brand Protect din februarie;
- un **test de pauză Meta de 2 săptămâni** în august 2027, luna slabă: comparăm comenzile noi cu 2026 și cu săptămânile dinainte.

Așa aflăm cât din vânzare vine cu adevărat din reclame. Pragurile din §1.4 se corectează după rezultat.

---

## 4. Drumul pe 24 de luni

ROAS real pe tot contul, socotit lunar în Reclame Prime (tab „Lunar”), media pe trimestru. Bugetul rămâne în plafonul de 4.000 lei pe lună: Meta 1.400, Google 2.300, ChatGPT 300.

| Perioada | Ce facem (pârghiile) | Ținta: ROAS real pe tot contul | Ținta pe campanie | Rezultat pe lună (prima comandă / 24 luni) |
|---|---|---:|---|---:|
| **T1 2027** (ian.–mar.) | P1 (strategia Q1), P2 (inventar + conversie unică), P3 (pachete pentru crema de orez), P7 | **3,8–4,0** | noi ≥ 4,5; brand ≥ 7,5 sau la minimum | −1.300 / −200 |
| **T2 2027** (apr.–iun.) | P4 (pagini), P6 (fluxul „ți se termină”), P5 (Cargus), P8 (ChatGPT decis) | **4,3** | idem | −1.100 / +200 |
| **T3 2027** (iul.–sep.) | P2 pasul 3–4 (licitare pe valoare și pe profit), P9 (test de pauză în august) | **4,7** | pragurile corectate după P9 | −800 / +600 |
| **T4 2027** (oct.–dec.) | consolidare; refacem cohortele și marja | **5,0** | idem | −600 / +900 |
| **S1 2028** (ian.–iun.) | marja 19–20 % (prag ~5,0–5,3); recumpărare ≥ 35 % | **5,5** | noi ≥ 4,2 | −260 / +1.400 |
| **S2 2028** (iul.–dec.) | menținere și creștere doar unde trece de prag | **≥ 5,9** | idem | **≥ 0 / ≥ +1.750** |

**Pe 24 de luni** (media 2027 ~4,4, media 2028 ~5,7):
- socotit pe prima comandă: ~−13.600 lei, față de ~−47.000 dacă rămânem la ROAS 3. **Diferența: ~33.000 lei**;
- cu clienții care revin: ~+22.500 lei, față de ~−25.500. **Diferența: ~48.000 lei**.

**Când discutăm despre buget mai mare:** doar după **3 luni la rând** cu ROAS real ≥ ținta trimestrului, și doar dacă tu decizi să schimbi regula de 4.000 lei. Până atunci, orice campanie nouă vine cu oprirea celei mai slabe (regula din 23.11 / 30.11).

---

## 5. Semnale de alarmă (ce ne oprește din drum)
- **ROAS real pe tot contul sub 3,0 două luni la rând:** ne întoarcem la mixul din T1 și oprim tot ce e sub prag.
- **Clienții noi pe zi sub ~5 în ianuarie–februarie:** banii se mută pe Search, care aduce clienți noi (semnalul din raportul anual).
- **Comanda medie din reclame scade sub 150 lei:** reverificăm pachetele de la P3.
- **Google raportează din nou de 3 ori mai mult decât Shopify după P2:** conversia unică nu e corectă, ne întoarcem la pasul 1 din P2.

## 6. Ce nu facem
- Nu creștem bugetul ca să „urcăm” ROAS-ul: cu bani în plus, ROAS-ul scade.
- Nu judecăm nicio campanie după cifrele din Google sau din Meta, doar după comenzile din Shopify.
- Fără coduri noi, fără Black Friday, fără public cald în afara testului aprobat.
- Nicio pornire, oprire sau schimbare de buget fără „da”-ul tău.

## 7. Ce trebuie decis de Marius
1. **Cele două praguri pe campanie:** 4,5 pentru clienți noi, 7,5 pentru brand și publicul cald, în locul pragului unic de 5,88, în Reclame Prime → Strategie. Ținta pe tot contul: 4,5 în 2027 și 5,88 în 2028.
2. **P2:** pot face inventarul conversiilor din Google Ads (doar citire). Schimbările vin apoi separat, cu „da”.
3. **P3:** pachetul de început pentru crema de orez (cremă + shaker sau 2 arome), ca link din reclama Meta.
4. **P5:** negocierea tarifului Cargus pentru 2027. O faci tu; eu pot pregăti cifrele (colete pe lună, greutăți, cost mediu).
