# Prime Store – aplicația magazinului fizic (27.11.2026)

**Adresa:** https://prime-store.prime-expediere.workers.dev (Cloudflare, contul Prime; **separată de Shopify**, cum a cerut Marius).
**Cod:** repo local `D:\Proiecte Claude\Prime Supplements\prime-store` (git local, fără GitHub deocamdată). Baza: D1 `prime-store`; documente: R2 `prime-store-docs`.
**Cheile** (SETUP_TOKEN pentru primul cont, SYNC_TOKEN pentru Oblio) sunt doar în `prime-store/CHEI.local.txt` (ignorat de git) și ca secrete Cloudflare.

## Ce a cerut Marius (27.11)
- Profitul exact al magazinului fizic (gestiunea Oblio **SHOP - PRIME SUPPLEMENTS**, id 229951).
- Loc pentru facturi și bonuri: toate cheltuielile magazinului, inclusiv salariul angajatei, calculate exact.
- Închiderea de zi preluată automat din Oblio; „poți lua de la Oblio din încasări tot ce s-a emis prin bon fiscal”.
- Stoc cu notificare: produsele vândute în ultimele 60 de zile care nu mai au stoc deloc + ce trebuie comandat.
- Notificare când un produs expiră; data de expirare se trece de mână; „un tabel cu toate produsele și să preia termenele de expirare” (tab-ul TERMENE DE EXPIRARE SHOP).
- Integrarea tabelului completat zilnic de angajată (tab-ul MAGAZIN SHOP: Z, încasări, nr. clienți, cash în plic/seif, decontări cu justificare; decontări cu factură, bon, poză sau doar explicație, de ex. oamenii plătiți la descărcat marfă).
- Raportul lunar (tab-ul „Raport lunar SHOP si ONLINE”): media de vânzări și statisticile exacte pe luni.
- Aplicația nu se integrează în Shopify, stă separat pe Cloudflare.

## Ce face aplicația
| Secțiune | Cine vede | Ce face |
|---|---|---|
| **Azi** | toți | alertele + închiderea zilei (vânzător, clienți, total Z, din care card/numerar, cash în plic, informări, zi de eveniment) + plățile din casă cu poză/PDF sau explicație obligatorie „fără document”; verificarea casei: numerar − plăți − plic = 0 |
| **Registru zilnic** | toți | tabelul lunii, ca în foaie, cu bonurile din Oblio alături de Z (diferențele apar cu roșu) |
| **Cheltuieli** | proprietari | facturi/bonuri urcate (R2), categorie, furnizor, TVA deductibil, plătit din; **costuri lunare fixe** (salariu cu taxele angajatorului, chirie, utilități) care intră singure în fiecare lună |
| **Profit** | proprietari | vânzări fără TVA − costul de achiziție al mărfii vândute (Oblio „Profit pe produs”) − cheltuielile magazinului ± diferențele de inventar = **profit net**; pe luni pentru tot anul; top produse și produse vândute în pierdere |
| **Raport lunar** | proprietari | zile analizate, clienți, vânzări, medie clienți/zi, medie vânzări/zi, medie lei/client, media anuală, media pe zilele săptămânii |
| **Stoc & comenzi** | toți (costul doar proprietarii) | ce trebuie comandat: stoc zero / sub stoc minim / se termină în < 14 zile, la ritmul din ultimele 60 de zile, cantitatea propusă pentru 30 de zile; tabelul tuturor produselor din gestiunea SHOP |
| **Expirări** | toți | adăugare cu căutare după nume sau cod de bare (din stocul Oblio), data „31.12.2026” sau „12.2026”, stările ca în foaie (EXPIRAT, EXPIRĂ ÎN 30 ZILE / 2 / 3 LUNI, VERIFICĂ DATA), status pe raft / scos / vândut |
| **Setări** | proprietari | conturi (nume + PIN), butonul de sincronizare Oblio |

**Conturi:** proprietar (PIN 6+ cifre) vede tot; angajat (PIN 4+ cifre) completează azi și orice zi trecută (limita de 3 zile scoasă pe 9.12.2026), nu vede profitul, salariile și facturile. 5 PIN-uri greșite → blocat 15 minute.

**Categoriile care NU intră în profitul magazinului** (dar se văd separat): „Cheltuială a firmei, nu a magazinului” (combustibilul/telefonul agentului Alex Trif, ședințele foto, dosarul USAMV), „Bani predați (Marius / bancă)” și „Bani de recuperat” (produse luate „de achitat”).

## De unde vin datele din Oblio
API-ul public Oblio **nu** dă bonurile fiscale (doar stocul pe gestiune). De aceea un script rulează în pagina Oblio deja logată (bookmark „Prime Store ← Oblio” din Setări sau Claude din Chrome). Scriptul doar citește, nu modifică nimic în Oblio:
- `/report/get_collect` cu tipul 3 = **Bon fiscal**: bonurile din Încasări (păstrate doar cele care descarcă din gestiunea SHOP);
- `/report/get_stocks_inventory` cu `check_daily=1`, `daily_type=2` (vânzare), `stock_type=10` (bon fiscal), `fk_gestiune_id=229951`: cantitățile vândute pe produs și bon;
- `/report/get_profit` cu `fk_gestiune_id=229951`, pe zi: vânzarea netă fără TVA, costul de achiziție și profitul pe produs;
- `/report/get_stocks_inventory` cu `only_select=0`: stocul la zi și costul unitar;
- `/report/get_inventory` cu `gestiune=229951`: diferențele de inventar (ex. INVPRS 8293 din 25.11: −49,43 lei).

Cât timp o zi nu e sincronizată, profitul ei se **estimează** din Z (÷1,18; cost cu marja medie de 39 % din analiza SHOP din 29.10) și e marcat „estimat”.

## Importat din foaia Google „PRIME” (27.11)
- **Registrul zilnic 1.08–26.11.2026:** 101 zile, 59 de plăți din casă împărțite pe categorii (după text: Alex Trif / combustibil / ședință foto → firmă; „cash manager” → bani predați; „de achitat” → de recuperat; plase, lapte, hârtie, office → consumabile etc.). Toate au documentul „fără – importat din foaia MAGAZIN SHOP”; facturile se pot atașa ulterior (+ fișier).
- **Corectură:** în foaie, 24.11 apare de două ori; al doilea rând (7 clienți, 1.309 lei) se potrivește exact cu cele 7 bonuri fiscale din Oblio din 25.11 → importat ca 25.11, iar rândul „25.11” (828 lei) ca 26.11.
- **Termene de expirare:** 41 de produse (3 „In stock”, restul „Scos din gestiune/scos de la raft”).
- **Raportul lunar ianuarie–iulie 2026** (fără registru zilnic): zile, clienți, vânzări din foaie. August–noiembrie se calculează din registru.
- **De verificat:** pentru octombrie, raportul din foaie spune 47.743,89 lei / 193 clienți, însă suma zilelor din tab-ul MAGAZIN SHOP dă **40.156,36 lei / 239 clienți** (iar rândul de total din foaie, 33.184,16 lei). După sincronizarea Oblio se vede cifra reală din bonuri.

## Ce mai trebuie (de la Marius)
1. **Primul cont:** pe adresa aplicației, „Cheia de instalare” = SETUP_TOKEN din `prime-store/CHEI.local.txt`, numele și un PIN de 6+ cifre. Apoi, din Setări: conturile pentru Adelina (proprietar), Claudia și Ștefan (angajați).
2. **Costurile fixe:** salariul angajatei (costul total al angajatorului), chiria spațiului din Str. Rahovei 45A, utilitățile, internetul, contabilitatea (Cheltuieli → Costuri lunare fixe), cu luna de început.
3. **Sincronizarea Oblio:** în Oblio logat, butonul „Prime Store ← Oblio”; prima dată cere cheia SYNC_TOKEN din același fișier (Marius o lipește, Claude nu o scrie în pagini). Prima rulare aduce tot anul 2026 (1.01 → azi; durează câteva minute).
4. **Angajata:** din ziua stabilită de Marius, completează în aplicație în loc de foaia Google (de pe telefon sau de pe PC-ul din magazin; se poate pune pe ecranul telefonului ca aplicație).
5. De verificat categoriile puse automat la import (ex. „rafturi depozit”, „băieți depozit”: magazin sau depozitul online?).

## Completare 27.11 (după prima sincronizare)
- Marius: **„era altă casă de marcat primele luni din an”**. În ianuarie–februarie, Oblio are doar o parte din bonuri (ex. 5.01: 2 bonuri, 343,50 lei). Regula din aplicație: când bonurile Oblio acoperă sub 90 % din Z (în zilele sincronizate sau din totalul lunii din raportul vechi), vânzarea se ia din Z, iar costul mărfii cu **marja reală din bonurile Oblio** ale lunii; luna apare „Oblio X % din Z” la Profit.
- Cheia de sincronizare se lipește acum într-un panou din pagina Oblio (căsuța „prompt” era închisă automat cât Claude lucra în tab). Prima sincronizare (1.01 → 27.11) pornită pe 27.11; durează ~1 oră, tab-ul Oblio rămâne deschis.

## Comenzile (27.11)
- **Stoc & comenzi** (văzut și de angajată): „Comanda Depozit Prime” (săptămânal) și „Comanda Muscle Shop” (la 2 săptămâni), fiecare cu produsele care nu ajung până la livrarea următoare, cantitatea propusă (depozit ~10 zile, Muscle Shop ~3 săptămâni de vânzări), bifă, cantitate editabilă, „Adaugă un produs”, textul comenzii, „Copiază comanda” și „Am trimis-o” (salvează data; arată următoarea dată sau „de trimis azi”). **Din 13.12.2026, la depozit nu mai există butonul:** ultima comandă e ultima notă de transfer din Oblio (online → SHOP), adusă de scriptul de sincronizare.
- Furnizorul: produsele Prime (cod 6421766…, haine 400…, „Prime” în nume) → depozit; restul → Muscle Shop. Se schimbă pe produs din coloana „De la” (o poate face și angajata).
- Comanda pentru depozit arată și stocul din depozitul online (gestiunea Oblio 228124), adus la sincronizare.

## Cele 5 îmbunătățiri (27.11, cerute de Marius)
1. **Sincronizarea automată la 23:00:** sarcina programată „Prime Store – sincronizare Oblio (23:00)” pe calculatorul lui Marius (`C:\Users\mariu\.claude\scheduled-tasks\prime-store-sincronizare-oblio`). Deschide Oblio în Chrome, rulează scriptul și închide tab-ul. Merge doar cu aplicația Claude deschisă, cu PC-ul pornit și cu Oblio logat în Chrome; nu scrie parole. Dacă PC-ul e oprit la 23:00, rulează la următoarea deschidere.
2. **Seiful** (fila „Seif”, văzută și de angajată): pornește de la prima numărare, + plicul fiecărei zile din „Azi”, − predările (Marius / Adelina / depus la bancă), ± corecturile (doar proprietarii). Fiecare numărare arată diferența față de calcul. Diferențele de cel puțin 1 leu și predările făcute de angajată vin ca notificare la proprietari. Depunerile de numerar din extrasele BT se văd alături.
3. **Card & bancă** (proprietari): cardul din Z (sau dedus = total − plic − plăți, pentru zilele importate) comparat cu încasările POS din extrasele BT încărcate în Total Admin („Încasări tranzacții carduri MID 033CH4034100”, contul BT …4102). Legătura e un service binding doar de citire (`PosPentruStore` în prime-expediere). Octombrie 2026: card 24.566,82 lei, bancă 25.187,20 lei (+2,5 %, partea din Z e dedusă). Pentru noiembrie, extrasul contului POS nu e încă încărcat în Total Admin (doar contul …4101), iar aplicația spune asta.
4. **Marfa care nu se vinde** (în „Stoc & comenzi”): produsele cu stoc fără nicio vânzare de 90 și de 120 de zile (din bonurile Oblio sincronizate de la 1.01.2026), cu valoarea la cost, plus produsele de pe raft care expiră în 60 de zile. La 27.11: **202 produse fără vânzare de 120+ zile, 37.752 lei blocați la cost**.
5. **Rapoarte + notificări pe telefon** (Web Push, aplicația pusă pe ecranul telefonului, buton „Activează notificările” în „Azi”):
   - **proprietari:** raport săptămânal luni dimineața și lunar pe 1, cu vânzări, clienți, coș mediu, medie/zi, profit brut și net (costurile fixe proporțional), comparația cu perioada anterioară, vânzătorii, top 5 produse, seiful, cardul comparat cu banca, stocul, marfa nevândută, expirările și comenzile. Fila „Rapoarte” arată orice săptămână sau lună.
   - **angajați + proprietari:** „comanda X e de trimis azi”, produse care expiră în 7 zile.
   - **angajați:** la 19:00, dacă închiderea zilei nu e completată.
   - Declanșarea: cron-ul Total Admin (la 5 minute) apelează `StoreTick` din Prime Store (service binding); fiecare notificare pleacă o singură dată.

## Costurile fixe din Total Admin (27.11, cerut de Marius)
„Prime Store să preia automat și să introducă la cheltuieli fixe factura de la Piețe și salariul angajatei Claudia, factura de la Digi împărțită la 2 … din factura de la Orange 10 euro pe lună cu TVA e costul de telefonie.”

| Cost | De unde (Total Admin) | Cât intră în Prime Store | Categoria |
|---|---|---|---|
| Piețe Sibiu (CUI 27249764) | facturile din SPV / e-mail contact@ | integral (chiria + utilitățile magazinului) | Chirie |
| Digi (CUI 5888716) | idem | 50 % (cealaltă jumătate e a depozitului) | Utilități |
| Orange (CUI 9010105) | idem | 10 € cu TVA × cursul EUR din ziua facturii (BCE) | Utilități |
| Salariul Claudiei | plata din extrasul BT (beneficiar „CLAUDIA”) | brut + CAM 2,25 %; brutul din SAGA: 4.913 lei la 3.000 lei rest de plată = 5.023,54 lei/lună | Salarii |

- Luna salariului = luna dinaintea plății (lichidarea vine pe ~15). Dacă suma plătită diferă de netul din setare, brutul se estimează proporțional și scrie „verifică statul de plată”. Setarea (nume, cuvinte din extras, brut, net) se schimbă din Cheltuieli → „Salariul angajatei”.
- TVA-ul de pe facturi e trecut 21 % (presupus); se corectează din „Corectează”.
- Fără dubluri:
  - fiecare factură și fiecare lună de salariu se iau o singură dată;
  - aceeași factură din SPV și din e-mail intră o dată;
  - ce e trecut de mână în aceeași lună (furnizorul în furnizor/descriere, salariul cu numele angajatei) se sare, cu motivul afișat;
  - ce șterge proprietarul nu revine;
  - costul fix estimat din aceeași categorie nu se mai adună în lunile cu costuri reale din Total Admin.
- Preluarea rulează singură la cel mult 6 ore (tick-ul din cron-ul Total Admin) și se poate porni oricând cu „Preia acum” din Cheltuieli. Angajata nu vede aceste rânduri.
- Tehnic:
  - Total Admin: `src/rpc-store.ts` → `CosturiPentruStore.costuri(de, pana, {cifs, nume, salariu})`, doar citire; partea pură e în `src/costuri-store.ts`.
  - Prime Store: `src/costuri-ta.ts` (reguli, `candidati`, `dublura`, `sincronizeazaCosturi`), binding-ul `TOTAL_ADMIN_COSTURI`, tabelul `importuri_ta` (migrarea 0005).
  - Furnizorii și cotele se schimbă în `REGULI`.
- Prima preluare live (27.11):
  - salariu: august 2.630,89 lei (corectat după SAGA), septembrie și octombrie 5.023,54 lei;
  - octombrie: Piețe 1.821,13, Digi 107,40, Orange 53,31 lei;
  - noiembrie: Piețe 1.683,04, Digi 107,67, Orange 53,49 lei.
  - August–septembrie nu au facturi Piețe/Digi/Orange în Total Admin (SPV importat de la octombrie): se trec de mână sau se importă SPV-ul acelor luni în Total Admin. Salariul din noiembrie vine după plata din decembrie.
