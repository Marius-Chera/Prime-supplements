# Prime B2B – Faza 0: verificări înainte de cod (30.11.2026)

Cererea lui Marius (30.11): o aplicație web independentă, „Prime B2B”, pentru agentul de vânzări. Agentul face comenzi pentru firme de pe telefon. Produsele vin din Oblio (gestiunea ONLINE), prețurile din listele B2B în PDF, iar comanda ajunge în Shopify și apare în Total Admin la Alexandra, în chenar albastru, cu sticker B2B. Pe lângă asta, agentul are butonul „Înregistrează comision”. Regulile de siguranță sunt cele 7 din cerere: Oblio doar citire; în Shopify doar comenzi noi B2B; prima comandă reală numai după confirmare; fără e-mail către client; cheile doar în variabile de mediu.

Faza 0 a fost doar citire. Nu s-a scris cod și nu s-a creat nimic.

## 1. Ce există deja în repo (verificat, nu se reface)

| Subiect | Ce am găsit | Unde |
|---|---|---|
| Agentul | Trif E.E. Alexandru PFA, contract final cu 6 anexe (2.11). Comisionul e 5 % din produsele facturate clienților lui și se datorează **după încasarea facturii**. Lista B2B are un singur preț, iar „prețul minim” e doar intern. | `agenti/CONTRACT-AGENT-VANZARI-TRIF-2026-11-02.md`, `ISTORIC` 2.11 |
| Prețuri B2B | Lista pentru săli (26.10), anexa 3 (B2B cu TVA + comision 5 %), profitul și rentabilitatea pe produs | `agenti/LISTA-PRETURI-B2B-SALI-2026-10-26.pdf`, `agenti/PROFIT-B2B-2026-10-26.md`, `agenti/RENTABILITATE-B2B-2026-10-26.md` |
| Magazinul B2B vechi | `kuqr0h-en.myshopify.com` a fost închis (dezactivat pe 14.11). CNAME-ul `b2b` a fost șters de la Kemo, iar tema a fost curățată de BSS B2B. Subdomeniul **b2b.primesupplements.ro e liber**. | `ISTORIC` 26.10, `INCHIDERE-B2B-2026-10-26.md` |
| Fluxsales + Primesupplements App (KEMO) | **Dezinstalate pe 17.11.** De atunci Total Admin face singur facturile, AWB-urile, expedierea și sincronizarea stocului. | `JURNAL` 17.11 |
| Total Admin | E **aplicația noastră**: Worker `prime-expediere` + D1 pe Cloudflare Prime, codul e în `prime-expediere/` (repo privat). Deci se aplică **varianta A** din Faza 5. | memorie, `prime-expediere/README.md` |
| Bifa agentului | Total Admin are deja, în Încasări, bifa „Plasată de agentul de vânzări” (cerută pe 15.11). | `ISTORIC` 15.11, `JURNAL` 15.11 |
| SKU | SKU-ul din Shopify = EAN-13 = codul produsului din Oblio. Hainele au coduri interne 400… | memoria „Prime SKU = EAN-13” |

## 2. Oblio API (documentația oficială, oblio.eu/api)

- **Autentificare:** `POST /api/authorize/token`, form-urlencoded, cu `client_id` = e-mailul de login și `client_secret` = cheia din Setări → Date cont. Tokenul e valabil o oră (`expires_in` 3600) și se trimite ca `Authorization: Bearer …`. Nu există refresh, se cere un token nou. Cheia se schimbă dacă se resetează parola.
- **Nomenclator (toate GET):**
  - `/nomenclature/companies` → `cif`, `company`
  - `/nomenclature/management?cif=` → `management`, `workStation`, `managementType`
  - `/nomenclature/vat_rates?cif=` → `name`, `percent`, `default`
  - `/nomenclature/products?cif=&name=&code=&management=&workStation=&offset=`
- **Câmpurile unui produs:** `name`, `code`, `description`, `measuringUnit` (UM), `productType`, `price`, `currency`, `vatName`, `vatPercentage`, `vatIncluded`. Plus `stock[]`, cu câte un rând pe gestiune: `workStation`, `management`, `quantity`, `price`, `vatPercentage`…
  - Nu există un câmp separat pentru EAN. La noi codul este EAN-ul.
  - Brandul și categoria nu vin din Oblio, le luăm din Shopify (vendor / tip produs).
- **Paginare:** doar `offset`, câte 250 de produse pe pagină. Total Admin citește deja așa, maximum 20 de pagini.
- **Filtrul pe gestiune:** documentația spune că parametrul `management` listează produsele „ca servicii”. De aceea, ca și Total Admin, citim toate produsele și păstrăm doar rândurile din `stock[]` cu `management` = gestiunea online.
- **Limite:** 30 de cereri la 10 secunde pentru citire și 30 la 100 de secunde pentru documente. Sincronizarea are câteva pagini, deci nu e o problemă. Facem cache în baza de date.
- **Doar citire:** API-ul Oblio poate crea, anula și șterge documente (`/docs/invoice`, `/docs/*/cancel`, `DELETE /docs/*`, `/docs/invoice/collect`). Prime B2B nu va avea niciun cod pe aceste rute. Paza din cod va permite doar `GET /nomenclature/*` plus tokenul, ca `guardedFetch` din Total Admin, și va avea un test care pică dacă apare orice altă rută.
- **Gestiunile din cont:**
  - **PRIME SPORT SUPPLEMENTS ONLINE**: gestiunea online, aleasă în Total Admin; din ea se face sincronizarea stocului cu Shopify.
  - **SHOP - PRIME SUPPLEMENTS**: magazinul fizic, gestiunea Prime Store. **Nu se folosește.**
  - Firma din Oblio: PRIME SPORT SUPPLEMENTS S.R.L., CIF RO46260823, seria PRS.
  - Cotele TVA din cont sunt 21 % (Normală), 11 % (Redusă), 0 % și cotele vechi.
  - Lista completă a gestiunilor, live, o citesc la primul pas din Faza 1, cu cheia pusă în `.env`. Cheia salvată în Total Admin e criptată și nu o scot de acolo.

## 3. Shopify – cum se creează comanda

- **Planul magazinului: „Shopify” (Grow).** Funcția nativă B2B (Companies, liste de preț pe firmă) cere un plan cu B2B, adică Plus. Pe Grow obiectele `Company` nu sunt disponibile. **Nu ne bazăm pe ea.**
- **Aplicația:** aplicațiile custom create din admin nu se mai pot face. Aplicația nouă se face în **Dev Dashboard** (ca Total Admin, Afiliați, Puncte), cu un singur scope, `write_orders`, plus citire de produse ca să potrivim variantele.
  - Tokenul se obține prin **client credentials grant** (Client ID + secret → token de 24 h), fără nimic în admin. Merge doar pentru magazinele din aceeași organizație din Dev Dashboard.
  - Instalarea și aprobarea permisiunilor le faci tu (Create version + Install), ca la celelalte aplicații.
- **`orderCreate` – varianta recomandată.** Documentația o descrie chiar pentru comenzi en-gros („wholesale”).
  - `options.sendReceipt` și `sendFulfillmentReceipt` sunt false implicit → **clientul nu primește niciun e-mail**. Le trimitem explicit `false`.
  - `options.inventoryBehaviour` e implicit **BYPASS** (nu rezervă stocul!). Trimitem `DECREMENT_OBEYING_POLICY`: comanda rezervă stocul ca o comandă de pe site și e refuzată dacă nu e stoc.
  - Fiecare linie are `variantId` + `priceSet` (prețul B2B exact), plus `taxesIncluded` și `taxLines` (21 % / 11 %, din cota Oblio a produsului). Calculăm noi TVA-ul, la ban.
  - Mai trimitem: `tags`, `note`, `customAttributes`, `metafields`, `billingAddress`, `shippingAddress`, `customer`, `financialStatus: PENDING` (neplătită, plata vine prin OP / ramburs / termen) și `sourceIdentifier` = ID-ul Prime B2B.
  - Limitări: o singură reducere pe comandă, iar reducerile automate nu se aplică. Pentru noi e bine, pentru că prețul final îl punem pe linie.
  - Pe un dev store se pot crea maximum 5 comenzi pe minut.
- **`draftOrderCreate` + `draftOrderComplete(paymentPending: true)`:**
  - Shopify calculează singur taxele.
  - Ciorna nu rezervă stocul și nu apare în Comenzi până la „Complete”.
  - Ciorna e utilă ca **„mod ciornă”** înainte de prima comandă reală: comanda apare în Shopify la Ciorne, o verifici, dar nu ajunge la depozit.
  - Pentru comenzile reale e un pas în plus, fără câștig.
- **Fără dublare:** salvăm local cheia unică a comenzii (idempotency key). Înainte de orice retrimitere căutăm în Shopify comanda cu metafield-ul `b2b.prime_b2b_id` sau `sourceIdentifier` și nu creăm a doua comandă.
- **Pe ce lucrăm până la aprobare:**
  - un **development store** creat din Dev Dashboard, în aceeași organizație (gratuit, cu produse copiate de test);
  - în magazinul real, doar **mod ciornă**;
  - `orderCreate` pe magazinul real numai după ce îți arăt exact ce se trimite și confirmi.

## 4. Cum o va trata Total Admin (din cod, `prime-expediere/src`)

- **Facturare pe firmă:** Total Admin citește deja CUI-ul din atributele comenzii: `Factura pe firma`, `CUI`, `Denumire firma`, `Nr. Reg. Com.` (puse azi de coș). Sediul îl ia de la ANAF.
  - Prime B2B pune exact aceleași atribute, deci **factura iese pe firmă, cu CUI, fără nicio schimbare** la facturare.
  - O firmă fără CUI blochează factura și AWB-ul, ceea ce e corect.
- **Nimic automat:** factura și AWB-ul se emit doar când Alexandra apasă butonul din Total Admin (`processOrder` e chemat doar din interfață; cronul de 5 minute nu procesează comenzi). Nu există riscul unui AWB generat singur, greșit.
- **Stocul:**
  - Total Admin sincronizează **Oblio (gestiunea online) → Shopify la 30 de minute**: on_hand = stocul Oblio + bucățile facturate, dar neexpediate.
  - Comanda B2B rezervă stocul în Shopify la creare (`DECREMENT_OBEYING_POLICY`).
  - Oblio scade stocul la facturare.
  - Sincronizarea ține cont de rezervări, deci **o comandă B2B se poartă exact ca una de pe site**. Nu e nevoie de altă regulă.
- **De verificat în Faza 5, nu acum:**
  - cum construiește Total Admin factura când prețul liniei e B2B (azi folosește formatul „preț întreg + linie Discount”);
  - cum marchează încasarea la plata prin OP sau la termen;
  - cum pune suma de ramburs pe AWB la B2B cu ramburs.

## 5. Tehnic și găzduire – propun o schimbare de stack

**Motivul:** toate aplicațiile Prime sunt pe Cloudflare Workers + D1 (Total Admin, Afiliați, Puncte, Prime Store, eMAG, Reclame Prime), pe planul Workers Paid pe care **îl plătești deja** de pe 27.11. Clientul Oblio, ANAF-ul, autentificarea Shopify și paza de scriere există deja în Total Admin și se refolosesc, testate.

| Variantă | Ce e | Cost lunar în plus |
|---|---|---|
| **A (recomandată)** | Worker + D1 pe contul Cloudflare Prime, TypeScript, PWA, PDF citit cu pdf.js; OCR pentru PDF-uri scanate (Tesseract în browser, gratuit). În loc de Postgres + Prisma: D1 (SQLite) cu migrații SQL, ca la celelalte aplicații. | **0 lei** (intră în Workers Paid, 5 $/lună, deja plătit) |
| B (stack-ul cerut) | Next.js + Postgres (Prisma) pe Vercel Pro + Neon. Planul gratuit Vercel nu permite uz comercial. | ~20 $ Vercel + 0–19 $ Neon ≈ **90–180 lei** |
| C | Next.js + Postgres pe un VPS (Hetzner CX22). Backup-urile și actualizările le facem noi. | ~5 € ≈ **25 lei** + întreținere |

**Domeniul b2b.primesupplements.ro:**
- Pe Cloudflare, un Worker poate primi un subdomeniu doar dacă DNS-ul domeniului e pe Cloudflare. Azi e la Kemo.
- Pornim pe adresa `…workers.dev`, iar subdomeniul îl decidem separat:
  - mutăm DNS-ul pe Cloudflare (gratuit, dar se mută și înregistrările Shopify și e-mail, cu grijă);
  - sau folosim Cloudflare for SaaS, care cere o zonă Cloudflare.
- La varianta B sau C e un simplu CNAME la Kemo.

## 6. Întrebări pentru tine (aștept răspunsurile înainte de cod)

1. **Total Admin:** din repo reiese că e aplicația noastră (`prime-expediere`), deci varianta A din Faza 5. Confirmi?
2. **Fluxsales:** e dezinstalat din 17.11, iar facturile și AWB-urile le face Total Admin doar la buton. Propun ca o comandă B2B să intre în Shopify **neplătită (pending)**, cu tag B2B și CUI-ul în atribute, iar Alexandra să o factureze și să facă AWB-ul din Total Admin, ca pe orice comandă, după ce o pregătește. Alternative:
   - (b) Prime B2B creează doar ciorne și Alexandra le finalizează;
   - (c) comanda B2B nu se factureză din Total Admin, factura o faci tu manual în Oblio.

   Ce alegi? Și la B2B există livrare **fără AWB** (o duce agentul)?
3. **Stocul:** se sincronizează din Oblio (Total Admin, la 30 de minute), deci comanda B2B rezervă stocul în Shopify ca o comandă de pe site. Sunt de acord să fie așa? Toate comenzile B2B ies doar din gestiunea ONLINE, niciodată din SHOP?
4. **Produs din Oblio fără corespondent în Shopify:** îl blocăm (recomandat, pentru că o linie custom fără SKU nu descarcă stocul la facturare) sau intră ca linie custom?
5. **Stack și găzduire:** A (Cloudflare, 0 lei în plus), B sau C?
6. **Comisionul:** contractul spune 5 % după încasarea facturii. Acum vrei procente pe produs sau lei pe produs, încărcate dintr-un PDF.
   - „Altă aplicație” în care se adună comisionul înseamnă Total Admin (unde e deja bifa „Plasată de agentul de vânzări”), Prime Afiliați sau un ecran în Prime B2B?
   - Comisionul se socotește la facturare sau, ca în contract, după încasare?
7. **Prag de preț:** sub prețul minim apare avertizare sau blocare? Și care e prețul minim: cel intern din `PROFIT-B2B-2026-10-26.md` sau o reducere maximă în %?
8. **Agenți:** acum e doar Trif. Vrei conturi pentru mai mulți de la început? Contul de admin e doar al tău sau și al Adelinei?

## 7. Ce urmează după răspunsuri

Faza 1 (produse din Oblio + potrivirea cu Shopify) pe varianta aleasă. Comenzile se fac doar pe dev store sau în mod ciornă până la aprobarea ta.

## 8. Răspunsurile lui Marius (30.11, aceeași zi)

1. Total Admin e aplicația noastră → **varianta A**.
2. Comanda B2B intră **neplătită**: fie **OP la termen** (plătesc în bancă), fie **ramburs**. Colega de la depozit apasă **un singur buton** pentru factură + AWB. **Factura și AWB-ul se printează; la B2B nu trebuie packing slip, iar factura merge fizic în colet.**
3. Stocul: **da**, comanda B2B rezervă stocul ca o comandă de pe site.
4. Produs din Oblio fără corespondent în Shopify: **intră** (linie separată), iar **stocul scade din Oblio**.
5. Stack: **A** (Cloudflare, ca până acum).
6. Comisionul: **ecran în Prime B2B**, cu acces pe bază de PIN ca în Prime Store, un cont pentru agent și unul pentru proprietar.
7. Sub prețul minim: **avertizare**, la agent și în Total Admin. Ulterior vom încărca PDF-uri cu **prețuri preferențiale pe persoană juridică**.
8. Conturi: **Trif + Marius (proprietar)** deocamdată, plus posibilitatea de a adăuga altele. Proprietarul are **analize și statistici** detaliate: număr de săli / persoane juridice, rapoarte lunare, județe acoperite etc.

## 9. Etapa 1 făcută (30.11, noaptea)

- Aplicația `prime-b2b`, cu codul local în `D:\Proiecte Claude\Prime Supplements\prime-b2b` (git local, ca Prime Store): Worker + D1 `prime-b2b` pe Cloudflare Prime, adresa https://prime-b2b.prime-expediere.workers.dev.
- Total Admin are o rută nouă, **doar de citire**, `ProdusePentruB2b`: produsele din gestiunea online din Oblio + variantele Shopify. Prime B2B nu ține chei Oblio sau Shopify. Commit `8971d93` în `prime-expediere`.
- Conturi cu nume + PIN (proprietar minim 6 cifre, agent minim 4), cu blocare după 5 greșeli.
- Ecranul Produse: căutare instant, filtru pe brand, „doar în stoc”, poză, preț site, cota TVA.
- Butonul „Actualizează produse” + actualizare automată la 2 ore (se schimbă din Setări).
- Ecranul Potrivire: negăsite cu sugestii, „Leagă”, „Confirmă”, „Fără corespondent în Shopify”, plus variantele Shopify fără produs în gestiunea online.
- Jurnal de audit.
- Prima sincronizare reală: **878 de produse** în gestiunea online, 797 de variante Shopify, **438 potrivite** după SKU/cod de bare. Din cele 440 nepotrivite, doar ~65 au stoc (cutii de Energy Pump Shot, Prime Whey Go la cutie, tricouri Washed Prime, shakere Frutilu, BW, MNX…). Un cod apare de două ori în Oblio (4001555924021), iar stocul lui s-a adunat.
- Teste: Prime B2B 12, Total Admin 293 (+3 noi), toate trec. Pe adresa live nu s-a introdus niciun PIN. Ecranele au fost verificate local, pe telefon, cu o copie a datelor; contul de test de pe live a fost șters.
- **Primul cont (proprietar)** îl creezi tu, cu cheia de pornire din `prime-b2b/CHEI.local.txt`. Apoi faci contul lui Trif din Conturi.

## 10. Faza 2 – prețuri B2B din PDF (30.11, noaptea, LIVE)

- **Un singur loc pentru toate listele** (cerut de Marius): tab-ul **Prețuri**, vizibil doar proprietarului.
  - Un PDF fără CUI de client e **lista generală** (B2B standard).
  - **CUI-ul unei firme scris în PDF** face lista să fie **preferențială pentru acea firmă**; numele firmei vine de la ANAF.
  - CUI-ul Prime (46260823), care apare în antetul documentelor noastre, se ignoră.
  - Se încarcă un PDF sau mai multe deodată.
- **Citirea PDF-ului** se face în browser, cu pdf.js; un PDF scanat se citește cu OCR (Tesseract, română + engleză). Extractorul recunoaște singur:
  - coloanele, după antet;
  - literele cu diacritice rupte în bucăți separate;
  - denumirile pe mai multe rânduri;
  - paginile de prezentare, pe care le ignoră.
- **Testat pe PDF-ul trimis de Marius ca „ultimele prețuri B2B standard”** (`PORTOFOLIU-B2B-2026-10-26.pdf`, identic cu cel din repo):
  - au fost recunoscute **55 de produse**, doar din paginile 12–14;
  - coloana „PREȚ B2B FĂRĂ TVA” a fost aleasă singură;
  - **45 de rânduri sunt potrivite sigur, 9 sunt de verificat și 1 e negăsit** („Batoane proteice – cutie 12 x 55 g”, de ales manual).
  - Un rând de listă se aplică la toate aromele produsului: Prime Whey 1 kg are 7 arome, toate la 142 lei fără TVA / 171,82 lei cu TVA; Cremă de orez are 6 produse separate în Shopify, toate la 50 / 55,50 lei (TVA 11 %).
- **Ecranul de verificare:**
  - rândurile sunt marcate verde / galben / roșu;
  - le poți corecta cu „Alege”, „Adaugă produs” sau „Fără produs”;
  - lista se salvează ca **ciornă**;
  - **„Activează”** cere confirmare; abia după activare se aplică prețurile.
  - Istoricul listelor rămâne: ciornă / activă / arhivată.
- **Prețul valabil:**
  - întâi lista firmei, apoi cea mai nouă listă generală activă;
  - o listă cu dată de valabilitate viitoare se aplică abia de la acea dată.
- **Agentul** vede la fiecare produs prețul B2B fără TVA și cu TVA, eticheta „preferențial” sau „fără preț B2B”, plus filtrul „Fără preț B2B”.
- **Setări:** reducerea maximă față de prețul din listă; sub ea apare avertizare. Implicit e 0 %, adică orice preț sub listă primește avertizare. O coloană „preț minim” din PDF are prioritate.
- **Cerut de Marius pe parcurs:** listele „Fără produs în Shopify” și cele din Potrivire sunt ordonate după stoc, cu cel mai mare stoc primul. E publicat.
- Teste: 21 (extragerea pe ambele PDF-uri, potrivirea cu catalogul real, prețuri, TVA, prioritatea listelor, avertizarea, CUI). Fluxul complet (încărcare → verificare → ciornă → activare → preț la agent) a fost verificat local. **Pe live nu s-a încărcat nicio listă**: prima o încarci și o activezi tu, după ce îți faci contul.

## 11. Faza 2 refăcută + Faza 3 (30.11, noaptea, LIVE)

**Faza 2 refăcută.** Marius: „la lista de preturi sa nu le mai punem pdf sa le creem noi de aici din claude, agentul doar sa selecteze ce preturi foloseste … mai simplu sa lucram exact cu ce avem in Oblio”.
- Listele se fac direct pe codurile și denumirile din Oblio (gestiunea online).
- Claude le creează cu `prime-b2b/scripts/lista-preturi.mjs` (din `prime-b2b/liste/*.json`), ca **ciornă**.
- Marius le vede în tab-ul Prețuri și le **activează**. Încărcarea PDF a fost scoasă din aplicație.
- Lista **standard** e cea folosită implicit; celelalte sunt **preferențiale**.
- **Agentul alege lista la fiecare comandă.** Produsele care lipsesc din lista aleasă iau prețul standard.
- **Prețul din lista aleasă e precompletat în coș și se poate modifica** (cerut de Marius); apar eticheta „modificat” și un buton de revenire la prețul din listă.
- **TVA-ul rămâne exact ca în Oblio** (Marius).

**Lista standard „B2B standard”** (din portofoliul B2B 26.10):
- 55 de produse puse pe **111 coduri Oblio** (toate aromele);
- verificate de Claude rând cu rând în Oblio: batoanele proteice = cele 8 cutii Prime de 12 × 55 g; shot-urile = doar cutiile de 20 × 25 ml;
- e pe live **ca ciornă**, valabilă de la 30.11, și **așteaptă activarea lui Marius**.

**Constatare TVA (Oblio față de portofoliu):** Pure Isolate, Emperor Mass, Fiber, batoanele proteice și Instant Oat Cream au în Oblio **21 %**, iar în portofoliu apar cu **11 %**. Aplicația folosește Oblio (aceeași cotă ca pe factură); de lămurit cu contabila dacă 11 % era corect.

**Lista veche.** Marius a încărcat și activat deja pe live portofoliul prin vechiul sistem PDF („PORTOFOLIU-B2B-2026-10-26”, 100 de coduri). În noul sistem nu e standard, deci agentul o vede ca preferențială. De arhivat după activarea listei „B2B standard” (sau o arhivez eu, la cerere).

**Faza 3** (aplicația agentului):
- clienți după CUI, cu datele de la ANAF (testat cu Nutrafit), plus adresă de livrare, contact și tip;
- produse cu +/- și „Repetă ultima comandă” (cu prețurile de azi);
- coș cu preț editabil, reducere pe linie și pe comandă, totaluri fără TVA / TVA / cu TVA;
- data pregătirii (azi, iar după 15:00 mâine), plata „OP la termen” / „Ramburs” (lista se schimbă din Setări), observații pentru depozit, bifa „Înregistrează comision”;
- ecran de confirmare, apoi Trimite;
- **offline**: comanda rămâne pe telefon și pleacă singură, fără dubluri (cheie unică; testat: retrimiterea întoarce aceeași comandă);
- istoric pe agent și pe client.

Comenzile rămân „primite · așteaptă Shopify” până la Faza 4. **Nimic nu se trimite încă în Shopify.**

Teste: 27, toate trec. Fluxul a fost verificat local pe telefon.

## 12. Faza 4 – comanda în Shopify (30.11, noaptea, publicată, trimiterea OPRITĂ)

**Cum merge:**
- Prime B2B nu are cheie Shopify. Comanda o creează Total Admin, pe o **cale păzită nouă** (`prime-expediere/src/guard.ts` → `assertB2bOrderCreate`).
- Calea permite **doar** `orderCreate` și doar cu:
  - eticheta B2B și sursa prime-b2b;
  - plata în așteptare (PENDING);
  - **fără client Shopify și fără e-mail**;
  - `sendReceipt` și `sendFulfillmentReceipt` = false, deci clientul nu primește nimic;
  - stocul rezervat ca la o comandă de pe site.
- Orice altă cerere e blocată înainte să plece. Total Admin are 298 de teste, iar 5 dintre ele testează această cale.

**Ce conține comanda Shopify:**
- liniile cu prețul B2B cu TVA inclus și TVA-ul din Oblio pe fiecare linie;
- SKU = codul Oblio, inclusiv pentru produsele care nu sunt pe site (intră ca linie separată, iar stocul scade din Oblio la facturare);
- atributele pentru factura pe firmă (CUI cu RO, denumire, Reg. Com.), adresele de facturare și livrare (cu județ și cod poștal), nota pentru depozit, etichetele `B2B`, `agent:…`, `livrare:…`, `prime-b2b-<nr>`, `plata:op/ramburs` și metafield-urile `b2b.*`;
- „Ramburs” are gateway-ul „Cash on Delivery (COD)”, ca Total Admin să pună rambursul pe AWB; „OP la termen” are „Ordin de plată (B2B)”, fără ramburs.

**Fără dubluri:**
- înainte de creare, aplicația caută comanda după eticheta `prime-b2b-<nr>`;
- două trimiteri simultane sunt blocate;
- după o eroare, butonul „Retrimite” nu dublează comanda.

**Totaluri și stare:**
- calculul pe linie e acum ca pe factura Oblio cu TVA inclus (preț unitar cu TVA × cantitate), deci totalul din Prime B2B = comanda Shopify = factura, la ban (testat);
- cantitățile sunt întregi;
- starea din Shopify se actualizează automat: creată → pregătită (facturată) → expediată.

**Previzualizare exactă:** în pagina comenzii, „Vezi exact ce se trimite” (doar proprietarul) arată payload-ul integral. **Trimiterea e OPRITĂ** în Setări; o pornește doar Marius, scriind „PORNESC”.

**Firmele din Oblio** (cererea lui Marius din timpul lucrului):
- Total Admin citește nomenclatorul de clienți din Oblio (doar persoane juridice cu CUI valid, fără Prime) și numărul de facturi din 2026 / data ultimei facturi;
- Prime B2B le adaugă în Clienți la fiecare actualizare a produselor sau din butonul „Importă firmele din Oblio”;
- firmele sunt ordonate după ultima comandă sau factură.

**Potrivirea** se face doar după cod, cum a cerut Marius: verde = pe site, **gri = doar în Oblio**, ceea ce nu e o eroare. Sugestiile după nume au fost scoase.

**Înainte de prima comandă reală (regula 4), recomandarea Claude:**
- trimiterea rămâne oprită până la **Faza 5**, adică modificările din Total Admin:
  - chenarul albastru;
  - un singur buton pentru factură + AWB, cu factura printată și fără packing slip;
  - comenzile B2B scutite de confirmarea rambursului pe WhatsApp, care altfel blochează comenzile B2B cu ramburs („ramburs neconfirmat pe WhatsApp”);
- apoi Marius se uită la previzualizarea unei comenzi reale și pornește trimiterea.

## 13. Faza 5 – Total Admin + cererile din timpul lucrului (30.11, LIVE)

**Total Admin** (commit `ec9f707` în prime-expediere; 302 teste):
- Comenzile cu eticheta B2B apar **primele**, cu **chenar albastru gros, fundal albastru deschis și eticheta „B2B”**.
- Sub fiecare comandă B2B e un rând cu: firma, CUI, agentul, data pregătirii (azi / întârziată), plata, nr. Prime B2B, observațiile pentru depozit și **avertizările de preț sub minim** (cu roșu).
- Filtre noi: **„B2B de azi”** (data de pregătire azi sau mai devreme) și „B2B”. Sus apare și „B2B: N de pregătit azi”.
- **Fără confirmare pe WhatsApp la B2B** (Marius: „la b2b nu mai trebuie confirmare whats app”):
  - nu blochează butonul ⚡;
  - nu intră la „De confirmat”;
  - nu primește mesajul automat de confirmare.
- **Printarea la B2B: AWB + factura, fără packing slip** (Marius: „nu mai exista paking slip si la print sa iasa factura + awb”). Factura e PDF-ul din Oblio, din linkul salvat la facturare. Butonul unic „⚡ Factură + AWB + Printare” scoate pentru B2B eticheta AWB urmată de factură.
- Ramburs B2B: gateway „Cash on Delivery (COD)”, deci Total Admin pune automat suma pe AWB ca ramburs în contul colector (BankRepayment), ca la site. OP la termen: fără ramburs.

**Prime B2B** (cereri Marius):
- **Dropdown cu firme după 3 litere** (sau primele cifre din CUI), un click pentru alegere. Au fost importate **237 de firme** din Oblio (de ex. RESPECT CLUB SRL, 34 de facturi). Importul se reface automat la 2 ore, cu firmele nou facturate.
- **Mai multe adrese de livrare pe aceeași firmă**:
  - agentul alege la comandă;
  - cele noi rămân salvate și sunt ordonate după ultima folosire;
  - formularul e **ca la Cargus**: județ din listă, localitate, stradă, număr, bloc / scară / etaj / ap., cod poștal (6 cifre), contact și telefon obligatorii, verificate;
  - adresa aleasă ajunge ca adresă de livrare în Shopify, iar AWB-ul o folosește.
- **„‹ Înapoi” la fiecare pas** și pașii 1–4 apăsabili.
- La **pasul 2**: **lista verde „În coș”** sus, cu +/-, rămâne vizibilă oricât cauți alte produse. Produsele din coș sunt verzi și în rezultate.

**Trimiterea în Shopify rămâne OPRITĂ** până o pornește Marius din Setări („PORNESC”), după ce se uită la „Vezi exact ce se trimite” la prima comandă reală a lui Trif.

## 14. Comisionul agentului (30.11, LIVE; regula așteaptă activarea)

**Deciziile lui Marius:**
1. Comisionul se socotește **la fiecare comandă**, unde stă „în așteptare”. Când factura e **încasată**, trece în altă stare și se adună la totalul de facturat de agent.
2. Comisionul se dă doar la **produsele Prime Supplements**:
   - **1 leu pe baton** (cutia de 12 = 12 lei);
   - **1 leu pe shot**, la Energy Pump Shot și Fat Burning Booster Shot (cutia de 20 = 20 lei);
   - **3 %** la restul produselor Prime, din prețul cu TVA;
   - **0** la alte firme (Born Winner, Frutilu, Applied, MNX…).
3. **Sub listă** sau la **prețuri preferențiale** nu se dă comision; agentul e obligat să debifeze.
4. Agentul facturează suma **cu TVA inclus**: 3.000 lei rămân 3.000 lei.
5. Rentabilitatea se calculează separat: `RENTABILITATE-COMISION-NOU-2026-11-30.md`. Pe scurt: toate produsele rămân pe profit, cu minimum 22 % și o medie de 38 %.

**Cum merge:**
- **Regulile** se fac din Claude, ca listele de prețuri: `prime-b2b/scripts/comision.mjs` creează din `prime-b2b/comisioane/*.json` o regulă care intră ca **ciornă**. Marius o activează din Comision → Reguli de comision.
  - O regulă are: procentul general (0), procentele pe brand (Prime Supplements 3 %, după vendorul din Shopify) și excepțiile pe cod Oblio (procent sau lei pe bucată).
  - Prima regulă e `prime-3-la-suta-2026-11.json`, valabilă de la 01.11.2026. Are **29 de excepții**: 8 cutii și 8 batoane la bucată, 2 cutii și 2 shot-uri la bucată, plus 9 produse Prime care sunt doar în Oblio, la 3 %.
  - La fiecare comandă se aplică regula activată valabilă la data comenzii. Regulile vechi rămân în istoric.
- **Calculul** se face din liniile comenzii. Comenzile anulate, debifate, pe listă preferențială sau cu un preț sub lista folosită nu au comision, iar motivul apare pe ecran. În coș, bifa se dezactivează singură în aceste cazuri.
- **Încasarea** o dă Total Admin, printr-o rută nouă `ComenziPentruB2b.incasari`, care doar citește din D1:
  - ramburs: linia din contul colector Cargus;
  - OP: plata din extras, potrivită cu factura PRS (eticheta FACTURA-nr de pe comanda Shopify);
  - sau Shopify „PAID”.

  Se verifică automat o dată pe oră, iar proprietarul o poate verifica la buton. O încasare se poate pune și scoate de mână, cu jurnal.
- **Ecranul „Comision”:**
  - **agentul** vede doar comisionul lui: de facturat (încasate în lună) și în așteptare, pe comenzi și pe produse, plus lunile trecute;
  - **proprietarul** vede toți agenții sau unul, alege luna, vede tabelul „Cât facturează fiecare agent” și are Printează / CSV.
  - În luna încasării intră și comenzile din lunile trecute.

**Teste:** Prime B2B 41 (8 noi), Total Admin 307 (3 noi). Verificat local pe telefon, ca proprietar și ca agent. Commit-uri: `a736ff0` (prime-expediere), plus cel din `prime-b2b`.

**Pe live:** pe live nu există încă nicio comandă. Regula e ciornă (id 1) și **o activează Marius**.

## 15. Platforma pentru clienți (1.12.2026, LIVE)

Cererea lui Marius: firmele își pun singure comenzile, în aceeași aplicație, într-un site prietenos, cu poze, produse și descrieri. Adresa: **https://prime-b2b.prime-expediere.workers.dev/magazin**.

**Deciziile lui Marius:** link de invitație + PIN (apoi CUI + PIN); lista standard sau lista preferențială legată de firmă; doar ramburs, comanda minimă 500 lei cu TVA; direct în Shopify; fără comision; workers.dev deocamdată.

**Cum merge:**
- Agentul sau proprietarul: Clienți → firma → „Platforma B2B” → „Invită firma” → trimite linkul (7 zile) pe WhatsApp. Firma își alege PIN-ul și intră. Tot de acolo: oprirea contului și, pentru proprietar, lista de prețuri a firmei. Comanda minimă se schimbă din Setări.
- Firma: catalog (poze, brand, categorii, căutare, stoc, preț fără / cu TVA), pagina produsului cu descrierea din Shopify, coș, confirmare (adresa de livrare, ramburs, observații), „Comenzile mele” cu starea și „Repetă comanda”.
- Comanda trece prin aceeași funcție ca la agent (prețul din listă recalculat pe server, stoc, TVA din Oblio, fără dubluri) și pleacă în Shopify prin Total Admin, pe calea păzită, cu eticheta `comanda-client`. Contul tehnic „Client online” ține comenzile firmelor; nu are comision.
- Total Admin dă descrierile prin `descrieriShopify` (doar citire), luate la fiecare actualizare a produselor.

Teste: Prime B2B 54, Total Admin 314. Commit-uri: `d229ba7` (prime-b2b), `6bfe1ce` (prime-expediere).
