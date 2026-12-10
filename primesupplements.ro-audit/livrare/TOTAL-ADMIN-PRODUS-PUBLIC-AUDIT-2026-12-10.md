# Total Admin ca aplicație publică Shopify – raport de audit (ETAPA 1), 10.12.2026

Cerut de Marius pe 10.12.2026 („Da, pornește-o”), după promptul din `PROMPT-TOTAL-ADMIN-PRODUS-PUBLIC-2026-12-10.md` §7.
**Nu s-a modificat nimic**: nici cod, nici deploy, nici D1, Shopify, Oblio sau Cargus. Codul s-a citit doar local, din `D:\Proiecte Claude\Prime Supplements\prime-expediere` (commit `c71c747`).
Datele despre concurență și despre cerințele Shopify au fost citite pe 10.12.2026 de pe paginile live, cu linkuri. Ce nu s-a putut verifica e marcat **NEVERIFICAT**.

> **Pe scurt.** În instalarea live a Prime Supplements nu am găsit nicio problemă gravă de securitate care să poată fi exploatată din afară.
> - Cheile sunt criptate.
> - Tokenul de sesiune Shopify e verificat corect.
> - Webhook-ul WhatsApp e semnat.
> - Paza (`src/guard.ts`) blochează scrierile nepermise.
> - Facturile duble au 6 straturi de protecție.
>
> Cel mai mare risc real e unul vechi, deja cunoscut: **cheia Cargus din 2023 nu a fost regenerată** după plecarea KEMO (vezi §3.1).
>
> Pentru vânzare, aplicația **nu e încă pregătită pentru mai multe magazine**. E construită strict pentru un singur magazin: niciun tabel nu are coloana „magazin” și domeniul magazinului e fixat în configurare. Îi lipsesc și cerințele obligatorii Shopify: tokenuri care expiră, webhook-urile de confidențialitate, facturarea prin Shopify.
>
> Piața s-a aglomerat mult în 2026: am numărat **peste 15 aplicații românești noi de AWB și facturare** lansate anul acesta. Diferența noastră reală nu mai e „factură + AWB”, ci **partea de bani și contabilitate**, pe care n-o are nimeni.

---

## 1. Inventarul funcțiilor

Legendă:
- **G** = general, îl poate folosi orice magazin așa cum e.
- **P** = specific Prime, rămâne doar la noi.
- **DG** = de generalizat. Efortul e estimat în zile de lucru cu Claude, cu testare inclusă.

| Modul (unde e în cod) | Ce face | G / P / DG | Efort și observații |
|---|---|---|---|
| Comenzi de procesat (`src/process.ts`, `index.ts:183`) | lista comenzilor neexpediate, blocaje, avertizări | DG | 2 z. Seria `PRS`, Cargus și Oblio sunt fixate în cod |
| Factură Oblio (`calc/invoice.ts`, `integrations/oblio.ts`) | factura din comandă, TVA, pachete desfăcute pe componente, firmă cu CUI de la ANAF | DG | 3 z. Gestiunea „online”, seria și regulile B2B sunt ale Prime. Nucleul e general |
| Protecția la facturi duble (`invoice-lock.ts`) | 6 straturi + blocare atomică | G | 0,5 z. Trebuie doar adăugată coloana „magazin” |
| AWB Cargus (`calc/awb.ts`, `integrations/cargus.ts`) | greutate reală, ramburs în cont colector, nomenclatorul Cargus | DG | 2 z. Serviciul 34, tabelul de prețuri și punctul de ridicare devin setări |
| Alți curieri (`couriers.ts`) | Sameday, FAN, DPD, GLS: **doar verificarea conectării**, fără AWB | DG | 5–8 z. pe fiecare curier (API, etichete, lockere, urmărire, teste cu cont real) |
| Corectarea adresei din lista Poștei (`calc/address.ts`, `address-fixes.ts`) | cod poștal, localitate, județ | G | 0,5 z. Argument de vânzare |
| Facturare pe firmă, CUI de la ANAF (`calc/billing.ts`, `/public/anaf`) | datele firmei după CUI | G | 0,5 z. `/public/anaf` acceptă doar originea primesupplements.ro (`index.ts:81`) |
| Comenzi cu risc (`calc/risk.ts`) | istoricul clientului, refuzuri anterioare | G | 0,5 z. Argument de vânzare |
| Confirmare ramburs (`confirm.ts`) | bife puse de colegă, doar în aplicație | G | 0 |
| Confirmare automată pe WhatsApp (`whatsapp.ts`, 760 de linii) | șablon Meta, răspunsuri, coexistence | DG | 10–15 z. **Azi pe „oprit”.** E legată de aplicația Meta a Prime. Pentru alte magazine trebuie Embedded Signup per magazin ca Tech Provider (App Review Meta în curs din 23.11) și facturarea pe mesaj |
| Printare AWB + packing slip (`pdf/packing.ts`) | un singur PDF, A4 sau 10×15, cu poze | DG | 1 z. Logo-ul și fonturile Prime sunt incluse în cod |
| Livrări / „Unde e comanda?” / colete blocate (`tracking.ts`) | statusurile Cargus, căutare | DG | 2 z. Doar Cargus |
| Retururi (`returns.ts`) | colete refuzate, motiv, responsabil, raport lunar | DG | 2 z. Responsabilii (Claudia, Marius, Adelina) sunt fixați în cod (`returns.ts:34`) |
| e-Factura, starea din SPV (`einvoice.ts`) | starea facturilor din Oblio | G | 0,5 z. Depinde de Oblio |
| Încasări: Cargus, Netopia, Shopify Payments (`settlements.ts`, `shopify-payments.ts`) | deconturi ramburs legate de facturi, Excel de închidere | DG | 4 z. Parserele de fișiere stau în browser. Netopia e oprit la Prime |
| Plăți cu cardul încasate în Oblio (`oblio-card-collect.ts`) | automat, la 30 de minute | DG | 1 z. |
| Extras de cont (`bank.ts`, `bank-report.ts`) | importul PDF Banca Transilvania, încasări, ramburs neîncasat | DG | 3–5 z. pe fiecare bancă. Azi doar BT |
| Cheltuieli + Facturi furnizori (`expenses*.ts`, `inbox*.ts`, `spv*.ts`, `contract-scan.ts`) | plăți cu document, SPV, contracte, OCR, scriptul Gmail | DG (greu) | 10+ z. Legat de contact@, Gmail Apps Script, R2, eMAG. **Pentru început, nu-l vindeți**, sau doar în Business |
| Amortizări (migrația 0025) | mijloace fixe | P | — |
| Sincronizare stoc Oblio → Shopify (`stock.ts`, `stock-match.ts`) | stocul on_hand din gestiunea „online” | DG | 2 z. Cere `write_inventory`. Funcție căutată (Fluxsales o are la 29,99 $) |
| De comandat (`reorder.ts`, `sales.ts`) | lista de reaprovizionare pe furnizor | DG | 2 z. Furnizorii 1–4 sunt fixați în cod |
| Etichete (`labels*.ts`) | stocul de etichete la tipografie | P | — |
| Feed ChatGPT (`chatgpt-feed.ts`) | produsele pentru ChatGPT Business Hub | P | Separat, ca altă aplicație, dacă e cazul |
| RPC Prime eMAG / B2B / Store (`rpc-*.ts`) | legături cu aplicațiile surori | P | Rămân doar la Prime |
| Moduri umbră / test / live + paza (`guard.ts`) | nicio scriere fără mod live și confirmarea „EMITE” | G | 0. **Principalul argument de încredere** |

**Concluzie la §1.**
- Pentru o primă versiune vandabilă intră circa 60 % din aplicație: comenzi, factură, AWB, adresă, CUI, risc, printare, urmărire, retururi, încasări ramburs, e-Factura, stoc.
- Contabilitatea completă (extras, cheltuieli, facturi furnizori) e cea mai valoroasă, dar și cea mai greu de generalizat. Rămâne pentru versiunea 2, în planul Business.

---

## 2. Concurența (citită live pe 10.12.2026)

### 2.1 Principalii concurenți

| Aplicație | Lansată | Note | Prețuri și limite | Curieri / facturatori | Plângeri în recenziile de 1–3 stele |
|---|---|---|---|---|---|
| [xConnector](https://apps.shopify.com/xconnector) ([prețuri](https://about.xconnector.app/pricing)) | 08.2018 | 4,8 (84) | Gratuit 1.000 doc./lună (35/zi); Basic 19,99 $ (4.200); Advanced 29,99 $ (nelimitat, urmărire, borderou ramburs); Enterprise 59,99 $ (ERP). Probă 30 de zile | ~20 de curieri (GLS, DPD, Sameday, Cargus, FAN, Packeta, Poșta, Innoship…); SmartBill, FGO, Oblio, Billingo, ERP-uri | facturat după dezabonare; asistența tace săptămâni; slab în afara României ([recenzii](https://apps.shopify.com/xconnector/reviews?ratings%5B%5D=1&ratings%5B%5D=2&ratings%5B%5D=3)) |
| [Fluxsales](https://apps.shopify.com/fluxsales) ([site](https://fluxsales.ro/)) | 30.01.2026 | 5,0 (9) | Gratuit 30 comenzi; Basic 19,99 $ (500, automat); Professional 29,99 $ (nelimitat + stoc Oblio/SmartBill); Business la ofertă | FAN, Cargus, Sameday, GLS, DPD, easybox; Oblio, SmartBill, FGO, neoSys, Factureaza | nu are recenzii slabe |
| [Ro‑Connect](https://apps.shopify.com/ro-conect) (Sibiu) | 05.2026 | 5,0 (13) | Gratuit 200 AWB; 14,99 $ (3.500); 24,99 $ (10.000); 49,99 $ | curieri + facturare, lockere, ramburs automat, retururi | — |
| [eTrack](https://apps.shopify.com/etrack-cod-shipping-margins) | 01.2026 | 5,0 (1) | Gratuit 1.000 doc.; 14,99 $; 24,99 $ nelimitat | Cargus, Sameday, GLS, FAN, Packeta; Oblio, SmartBill; marje | — |
| [Expedly](https://apps.shopify.com/expedly) | 10.2026 | 0 | Gratuit 100; 19,99 $ (1.500); 29,99 $ (nelimitat, reconciliere ramburs, storno automat la refuz); 49,99 $ | 6 curieri + SmartBill, Oblio, FGO | — |
| [Coletly](https://apps.shopify.com/coletly) | 16.11.2026 | 0 | Gratuit 20 AWB; 3,99 $; 14,99 $; 49,99 $ (include 1.000 notificări WhatsApp și ramburs automat) | 5 curieri + SmartBill, Oblio, FGO | — |
| [ShipRO](https://apps.shopify.com/shipro-2) | 09.2026 | 0 | Gratuit 30; 29,99 $ (300); 49,99 $ | portal de retur, reconciliere ramburs, profit și TVA | — |
| [Order Hub](https://apps.shopify.com/order-hub) | 08.2026 | 0 | Gratuit 50; 19 / 49 / 199 $ | 30+ curieri, e-Factura, eMAG, picking | — |
| [Facturier](https://apps.shopify.com/facturier), [Expedro](https://apps.shopify.com/expedro-curieri-romania), [Awb Cadabra](https://apps.shopify.com/generator-awb-curieri-romania), [CurieRO](https://apps.shopify.com/curiero), [eFactura SPV](https://apps.shopify.com/efactura-spv), [ReturnLab](https://apps.shopify.com/returnlab), agregatoare ([Colete‑Online](https://apps.shopify.com/colete-online), [Ecolet](https://apps.shopify.com/ecolet-romania), [eAWB](https://apps.shopify.com/europarcel)) | 2022–2026 | 0–4,2 | 3–49 $ sau plată pe colet | AWB, facturi, e-Factura sau retururi, separat | Colete‑Online: „jumătate din comenzi dau eroare” |
| [Oblio (oficial)](https://apps.shopify.com/oblio-eu) | 03.2026 | 0 | gratuit | doar facturi, fără curieri | — |
| SmartBill | — | — | SmartBill nu are aplicație proprie. [SmartBill • Integration](https://apps.shopify.com/smartbill-integration) e de la o firmă din Budapesta: 8,99–49,99 $, 4,6 (12) | doar facturi | „nu merge, fără asistență” |
| FGO | 2018 / 2026 | 4,0 (8) | [FGO Integration](https://apps.shopify.com/integration-with-fgo-by-webshopassist): 0–15 $ plus o taxă pe factură | doar facturi | planul gratuit nu merge fără un abonament FGO cu API |
| Innoship | — | — | fără aplicație Shopify; prețuri la ofertă ([innoship.com/pricing](https://innoship.com/pricing)) | agregator | — |
| [SamedayApp (oficial)](https://apps.shopify.com/samedayapp) | 2022 | 2,6 (21) | gratuită, plătești AWB-ul | Sameday | easybox se strică la schimbările Shopify; fără „Livrat”; asistența nu răspunde |
| [Releasit COD](https://apps.shopify.com/releasit-cod-order-form) | 2021 | 4,9 (2.382) | 0 / 11,49 / 29,99 $ | formular ramburs, OTP, SMS/WhatsApp | facturare după schimbarea planului |

### 2.2 Unde suntem mai buni, unde suntem în urmă

**Mai buni (nimeni nu are toate acestea la un loc):**
- **Modul umbră**: „vezi pe comenzile tale reale ce s-ar emite, fără să emită nimic”. Concurenții oferă doar o probă gratuită pe datele reale.
- **Protecția la facturi duble în 6 straturi** și paza din cod.
- **Banii**:
  - încasările Cargus legate de facturi;
  - plățile Shopify Payments încasate automat în Oblio;
  - extrasul de cont BT legat de încasări;
  - ramburs neîncasat;
  - Excelul de închidere pentru contabilă.

  Expedly, Coletly și ShipRO au doar „reconciliere ramburs”. **Extrasul bancar și cheltuielile nu le are nimeni.**
- **Comenzile cu risc**, legate de refuzurile anterioare.
- **Retururile** lucrate cu responsabil.
- **Stocul Oblio → Shopify**, testat pe un magazin real.

**În urmă:**
- **Curieri**: avem 1 (Cargus), față de 5–20 la concurenți.
- **Facturatori**: avem 1 (Oblio), față de 3–5. Fără SmartBill pierdem probabil jumătate din piață. Cota exactă e **NEVERIFICAT**; e o impresie din recenzii.
- **Lockere** (easybox, FANbox) cu hartă în coș: concurenții le au, noi nu.
- **Tarife de transport calculate în checkout**: le au xConnector, Fluxsales, Ro‑Connect; noi nu.
- **Pagină publică de urmărire și portal de retur** pentru clientul final: noi nu le avem.
- **Recenzii**: avem 0. xConnector are 84, iar „Built for Shopify” cere minimum 5 recenzii și 50 de instalări.
- **Plan gratuit**: xConnector și eTrack dau gratuit 1.000 de documente, Ro‑Connect 200 de AWB-uri.

### 2.3 Părerea mea despre planurile propuse pe 10.12

Propunerea era: Gratuit (100 comenzi) / Start 14,99 $ (1.000) / Pro 29,99 $ / Business 59,99 $, plus WhatsApp plătit pe mesaj. Ce aș schimba:
1. **„Start 14,99 $ pentru 1.000” e peste piață.** Ro‑Connect dă 3.500 la 14,99 $, iar eTrack și xConnector dau gratuit 1.000. Aș scoate Start, ca să rămână 3 planuri simple, sau l-aș coborî la 9,99 $ cu 500 de comenzi.
2. **Gratuit**: modul umbră nelimitat + **50 de comenzi live pe lună**, 1 curier și 1 facturator. Nu putem concura pe volum gratuit. Mesajul planului gratuit e: „vezi gratuit, pe comenzile tale, ce ar face”.
3. **Pro 29,99 $**: comenzi nelimitate, toți curierii și facturatorii, urmărire, retururi, reconcilierea rambursului, comenzi cu risc, stoc. Aici suntem la paritate de preț cu Fluxsales și xConnector Advanced, dar cu mai mult conținut.
4. **Business 59,99 $**: partea de bani (extras bancar, Shopify Payments → Oblio, cheltuieli, Excel pentru contabilă), mai mulți utilizatori, asistență cu prioritate. **Aici e diferența reală**, și asta trebuie să fie mesajul principal al paginii, nu AWB-ul.
5. **WhatsApp pe mesaj**: are sens, dar abia după ce aprobă Meta și după ce merge la Prime cel puțin o lună.
   - Tehnic, „Shopify App Pricing” (facturarea gestionată de Shopify, implicită pentru aplicațiile noi) acceptă abonament plus taxă pe utilizare, dar **fără plafon**, iar planurile se pun doar în dolari.
   - „Manual pricing” (Billing API) acceptă plafon lunar (`cappedAmount`) și combinația abonament + utilizare doar pe 30 de zile, nu anual ([manual pricing](https://shopify.dev/docs/apps/launch/billing/manual-pricing)).
   - Pentru WhatsApp aș folosi Manual pricing cu plafon, ca magazinul să nu aibă surprize.
6. **Instalarea asistată de 99 €**: Shopify cere ca **toată facturarea aplicației să treacă prin Shopify** (cerința 1.2.1, [billing](https://shopify.dev/docs/apps/launch/billing)). Taxa de instalare ar fi „one-time charge” prin Billing API. App Pricing nu acceptă plăți unice, deci ar trebui Manual pricing peste tot. Mai simplu: instalarea asistată gratuită la plata anuală, fără taxă separată.
7. **Comisionul Shopify**: 0 % pe primul 1.000.000 $ încasat în toată viața contului (din 2025, nu se resetează anual), apoi 15 %. Se adaugă **2,9 % taxă de procesare** și TVA, plus o taxă unică de înregistrare de 19 $ ([revenue share](https://shopify.dev/docs/apps/launch/distribution/revenue-share)). La 29,99 $ rămân circa 29,12 $.

---

## 3. Audit de securitate (codul actual)

Gravitate:
- **Critică**: poate fi exploatată acum, cu pagube.
- **Mare**: blochează vânzarea sau e un risc real.
- **Medie**: trebuie reparată înainte de lansare.
- **Mică** / **Info**: de reparat când se poate, respectiv doar de știut.

### 3.1 Instalarea live Prime (de știut acum)

| # | Gravitate | Unde | Constatare |
|---|---|---|---|
| L1 | **Mare** (cunoscută) | Cargus, cheia API din 2023 (JURNAL 16.11, DE-FACUT #27) | Cheia de abonament și parola WebExpress sunt de dinainte de plecarea KEMO și n-au fost regenerate. Parola e „prea simplă”. Cine le are poate crea AWB-uri pe contul Prime și poate vedea destinatarii. **Nu am reparat nimic.** Regenerarea, cu actualizarea cheii în Setări, o face Marius, cu „da” |
| L2 | Medie | `src/ui/page.ts:1477`, `:2202-2209` | pdf.js 3.11.174, încărcat de pe cdnjs, randează PDF-uri (scanarea contractelor) fără `isEvalSupported:false`. Versiunile sub 4.2.67 au vulnerabilitatea CVE-2024-4367 (rulare de JavaScript dintr-un PDF fabricat). Aceasta e **din memoria agentului, nu verificată online**. Riscul apare doar dacă cineva din echipă scanează un PDF primit de la un necunoscut. Importul automat de facturi citește doar textul (`getTextContent`), deci riscul acolo e mic |
| L3 | Medie | `src/inbox-report.ts:91-126`, `src/inbox.ts:278` | Din e-mailurile de pe contact@ care par facturi, Worker-ul descarcă până la 3 linkuri din corpul mesajului, de pe orice domeniu, cu redirecturi. Limita de 10 MB se verifică abia după ce fișierul a fost descărcat. Oricine trimite un e-mail poate pune un „PDF de factură” fals în Contabilitate → Facturi sau poate umple memoria Worker-ului. Nu poate citi date |
| L4 | Medie | `index.ts:71-75`, `page.ts:3095-3097` și alte 8 scripturi externe | Pagina nu are Content-Security-Policy decât pentru `frame-ancestors`. Scripturile de pe CDN-uri (xlsx, jszip, pdf.js, pdf-lib, tesseract, fonturi Google) nu au SRI (amprentă de verificare). Dacă un CDN e compromis, atacatorul preia sesiunea din admin |
| L5 | Medie | `page.ts:3096` | SheetJS `xlsx` 0.18.5, atât în browser cât și în `package.json`. `npm audit` arată **1 vulnerabilitate mare fără reparație pe npm** (poluare de prototip GHSA-4r6h-8v6p-xvw6, ReDoS GHSA-5pgg-2g8v-p4x9). Versiunile reparate există doar pe CDN-ul SheetJS. Se folosește la fișierele Cargus și Netopia, deci la date venite de la parteneri |
| L6 | Mică | `migrations/0011`, `0024`; `returns.ts`, `tracking.ts` | Numele, telefonul, e-mailul și orașul clienților din `return_cases` și `awb_tracking` nu se șterg niciodată. `audit_log` păstrează adresa înainte și după corectură, plus firma și CUI-ul (`address-fixes.ts:51`, `billing-fixes.ts:27`), fără termen. Doar WhatsApp are termen: 90 de zile (`whatsapp.ts:506`) |
| L7 | Mică | `test/billing.test.ts:9`, `test/rpc-store.test.ts:6-13`, `test/session.test.ts:99-116`, `test/calc.test.ts:119` | În fișierele de test din repo-ul `Marius-Chera/prime-expediere` sunt nume reale de persoane, o adresă, beneficiari de salarii cu sume și un telefon. Repo-ul e privat. Totuși, regula „fără date personale în repo” cere înlocuirea lor cu date inventate |
| L8 | Mică | `index.ts:801-805` | La erori, `onError` trimite spre browser mesajul brut, care poate conține textul primit de la Oblio sau Cargus. Interfața îl afișează escapat, deci nu e XSS |
| L9 | Info | `index.ts:743` | Tokenul de verificare al webhook-ului WhatsApp (GET) e comparat cu `===`, nu în timp constant. POST-ul e semnat și verificat corect (`whatsapp.ts:595-606`) |
| L10 | Info | `src/rpc-*.ts` | Rutele RPC pentru B2B, Store și eMAG nu verifică cine le cheamă; legătura de serviciu Cloudflare e singura protecție. E acceptabil, pentru că nu se pot apela din internet |

**Erori de funcționare găsite în treacăt** (nu țin de securitate, nu le-am reparat):
- **F1** `index.ts:664` și `:769`: **ruta `GET /api/labels` e definită de două ori.** Prima (raportul Etichete) răspunde mereu. A doua, care face PDF-ul cu etichetele AWB Cargus și pe care o cheamă `page.ts:347`, nu rulează niciodată. Butonul de printare a etichetelor din acel loc primește probabil JSON în loc de PDF. Butonul principal ⚡ folosește `/api/print`, deci nu e afectat. **De verificat în interfață.**
- **F2** `index.ts:668` și `:679`: expresia `/^d{4}-d{2}-d{2}$/` nu are backslash. Respinge orice dată reală, așa că salvarea și ștergerea unui inventar de etichete din tab-ul Etichete probabil nu merg. **De verificat.**

### 3.2 Ce e bine făcut (verificat în cod)

- **Session token**: semnătură HS256 cu Client secret, comparație în timp constant, `exp`/`nbf` verificate, `aud` = client ID, `dest` = magazinul nostru (`shopify/auth.ts:23-46`). Lipsește doar verificarea `iss`, care e minoră.
- **Toate rutele `/api/*`** cer tokenul de sesiune (`index.ts:133-140`).
- **Cheile Oblio, Cargus, ale celorlalți curieri, WhatsApp și tokenul Shopify** sunt criptate AES-256-GCM cu `ENC_KEY` din secretele Cloudflare (`crypto.ts`). Browserul nu le primește niciodată, doar „…ultimele 4” (`settings.ts:67-75`).
- **SQL**: toate interogările folosesc parametri (`?`). Unde numele de coloane se construiesc dinamic (`process.ts:91-94`, `returns.ts:273`, `inbox-report.ts:370`, `whatsapp.ts:502`), ele vin din liste fixe din cod, nu de la utilizator. **Nu există injecție SQL.**
- **XSS**: au fost verificate toate cele 145 de locuri `innerHTML` din `page.ts`, cu circa 480 de expresii. Datele venite de la clienți (nume, adresă, telefon, notă, răspunsul WhatsApp, subiectele e-mailurilor, numele fișierelor) trec toate prin `h()`. **Nu am găsit niciun loc exploatabil.**
- **Fișierele încărcate în R2** au chei `cheltuieli|facturi/AAAA-LL/UUID`, deci nu se poate ieși din folder. Limita e 10 MB, iar tipurile permise sunt doar JPG, PNG, WEBP și PDF, servite cu `nosniff`.
- **Webhook-ul WhatsApp** e verificat cu HMAC-SHA256 în timp constant. Linkul de conectare WhatsApp e de unică folosință, cu 24 de octeți aleatori și valabil 20 de minute.
- **Tokenul Google al scriptului Gmail** e verificat corect: RS256, chei JWKS, `iss`, `exp`. `aud` e fixat la primul script văzut. Corect ar fi un `aud` fixat în configurare, nu la prima folosire, dar riscul e mic.
- **Facturi duble**: 6 straturi (`invoice-lock.ts`), cu blocare atomică în D1 și cheie de idempotență trimisă la Oblio.
  - Un răspuns neclar de la Oblio lasă comanda blocată, nu o reemite.
  - Pentru AWB-uri dublate există 3 verificări: eticheta `AWB_GENERATED`, metafield-ul și rândul din `jobs` (`process.ts:347-350`). Lipsește însă blocarea atomică dinainte de AWB. Două apăsări simultane, în aceeași secundă, ar putea crea 2 AWB-uri. Gravitate mică la Prime (o singură colegă), **medie** pentru produsul public.
- **Secrete în repo și în istoricul git**: niciuna găsită. `wrangler.jsonc` are doar ID-uri publice: contul Cloudflare, bazele D1, client ID-ul Shopify. `.dev.vars` și `.env*` sunt în `.gitignore`.
- **Dependențe**: `npm audit` dă o singură problemă mare, `xlsx` (vezi L5). Celelalte trei semnalate sunt aceeași, în dependențele de dezvoltare.

### 3.3 Ce lipsește pentru produsul public

| # | Gravitate pentru vânzare | Unde | Constatare |
|---|---|---|---|
| S1 | **Blocantă** | toate cele 39 de tabele din `migrations/` și `settings.ts:25-35` | **Nu există izolare între magazine.** Niciun tabel nu are `shop`. `app_settings` are chei globale (`oblio`, `cargus`, `shopify_token`, `mode`, `whatsapp`). Domeniul magazinului e fixat în `wrangler.jsonc` (`SHOPIFY_STORE_DOMAIN`). R2, cron-urile și `jobs` sunt comune. **Azi un al doilea magazin nici măcar nu poate intra**: `verifySessionToken` îl respinge pe `dest` (`auth.ts:44`). E corect pentru Prime, dar înseamnă că varianta publică e practic o refacere a stratului de date |
| S2 | **Blocantă** | `shopify/auth.ts:53-71` | Tokenul offline nu expiră: lipsesc `expiring=1` și reîmprospătarea. Din 01.12.2026 aplicațiile noi **trebuie** să folosească tokenuri care expiră (1 oră, cu refresh de 90 de zile). Din 01.01.2027 aplicațiile publice fără ele sunt scoase din App Store ([offline tokens](https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens/offline-access-tokens)) |
| S3 | **Blocantă** | lipsește | Nu există webhook-urile obligatorii `customers/data_request`, `customers/redact`, `shop/redact`, nici `app/uninstalled`. Lipsesc și verificarea HMAC Shopify (`X-Shopify-Hmac-SHA256`) și ștergerea datelor la dezinstalare |
| S4 | **Blocantă** | lipsește | Facturarea prin Shopify (App Pricing sau Billing API) și verificarea planului la fiecare cerere |
| S5 | Mare | `index.ts:762-767`, `settings.ts` | Nu există roluri: oricine din echipa magazinului care deschide aplicația poate trece pe „live”, poate schimba cheile sau șterge integrări. Ar trebui roluri pe `sub` (utilizatorul Shopify) și, pentru planul Business, o listă de utilizatori |
| S6 | Mare | lipsește | Nu există limitarea cererilor, nici pe magazin, nici pe IP. `/public/anaf` e deschis oricui; azi CORS acceptă doar originea primesupplements.ro, dar ruta răspunde oricui o cheamă direct (un proxy ANAF gratuit) |
| S7 | Medie | `jobs`, `audit_log` | Jurnalul de audit există (`audit_log`: cine, ce, când) și e folosit des. Lipsesc: magazinul, IP-ul, ce s-a schimbat la cheile curierilor, un termen de păstrare și exportul jurnalului pentru magazin |
| S8 | Medie | `shopify/auth.ts:12` | Versiunea API e `2025-10`; cea mai nouă e `2026-10`. Aplicațiile publice noi trebuie să folosească doar GraphQL. **Avem doar GraphQL** (verificat: niciun apel REST) |
| S9 | Medie | `index.ts:830-838` | Cron-urile rulează secvențial, pentru un singur magazin. La 100 de magazine, un magazin lent le-ar bloca pe celelalte. Vezi §6 |

---

## 4. Protecția împotriva copierii, spus realist

**Ce nu se poate copia:** logica de pe server. Ea rulează în Cloudflare Workers, iar clientul vede doar rezultatul:
- calculul facturii (TVA, pachete, firme);
- AWB-ul și greutatea;
- riscul;
- corectarea adresei;
- protecția la dubluri;
- parserele BT, SPV și contracte;
- reconcilierea băncii;
- reaprovizionarea.

**Ce ajunge totuși în browser** (`page.ts`, circa 3.500 de linii de JavaScript, toate vizibile cu „View source”):

| Bucată | Linii | Mărime | Se mută pe server? |
|---|---|---|---|
| Parserele fișierelor Cargus / Netopia / `.eml` / `.zip` | 762-870 | 9,5 KB | Da, ușor (funcții pure; se trimite fișierul brut) |
| Regulile din Încasări + exportul Excel | 871-1110 | 25,5 KB | Da |
| Excelul de închidere pentru contabilă | 1111-1423 | 30 KB | Da, efort mediu (xlsx generat în Worker) |
| Excelul Cheltuieli | 2280-2381 | 11,5 KB | Da |
| Ghicirea coloanelor la importul de etichete | 2912-2990 | 6 KB | Da, ușor |
| OCR-ul pe contracte (tesseract) | 2186-2279 | 8 KB | Rămâne în browser (altfel OCR plătit) |

**Măsurile care contează, în ordine:**
1. Mutarea pe server a celor 5 bucăți de mai sus. Browserul păstrează doar desenul paginii.
2. Repo-ul `prime-expediere` rămâne privat, cu autentificare în doi pași pe GitHub și pe Cloudflare. Acces are doar Marius.
3. Fără source maps publice. **Azi nu există**; verificat în `wrangler.jsonc` și `tsconfig.json`.
4. Termeni de utilizare care interzic ingineria inversă, copierea interfeței, revânzarea și accesul automat.
5. Marcă înregistrată pentru numele aplicației (§7).
6. Limite de cereri pe magazin și semnalarea instalărilor „de studiu”: multe pagini deschise, zero comenzi procesate, magazin de dezvoltare. Shopify ne arată domeniul magazinului, deci știm cine instalează.
7. Ritmul: ce facem lunar (curieri noi, bani, WhatsApp) contează mai mult decât orice protecție.

**Ce NU se poate împiedica:** oricine vede interfața și lista de funcții poate construi ceva asemănător. Cele peste 15 aplicații românești lansate în 2026 arată că bariera tehnică e mică. Interfața, textele de ajutor și numele rutelor `/api/*` sunt vizibile oricui are aplicația instalată. Protecția reală e încrederea (modul umbră, paza, zero facturi duble) și partea de bani, care e greu de făcut bine.

---

## 5. Cerințele Shopify pentru aplicațiile publice (verificate pe shopify.dev, 10.12.2026)

| Cerință | Ce spune Shopify acum | Avem? |
|---|---|---|
| Autentificare încorporată: token exchange cu ID token din App Bridge | obligatorie pentru aplicațiile încorporate; fără cookie-uri terțe ([auth](https://shopify.dev/docs/apps/build/authentication-authorization)) | **Avem** (`auth.ts`) |
| Instalare gestionată (scope-uri în `shopify.app.toml`) | implicită pentru aplicațiile CLI; instalare doar din suprafețele Shopify; autentificare imediat după instalare | **Lipsește**: scope-urile sunt puse de mână în Dev Dashboard; nu există `shopify.app.toml` |
| Tokenuri offline care expiră (cerința 3.1.2) | obligatorii din 01.12.2026 pentru aplicațiile noi; delistare la 01.01.2027 | **Lipsește** (S2) |
| Verificarea ID token: `iss`, `dest`, `aud`, `exp`, `nbf`; 401 cu `X-Shopify-Retry-Invalid-Session-Request` | [token exchange](https://shopify.dev/docs/apps/build/authentication-authorization/implement-token-exchange) | **Parțial**: lipsesc `iss` și antetul de retry |
| App Bridge cel mai nou, cu `<meta shopify-api-key>` primul în `<head>` | cerința 2.2.3 | **Avem** (`page.ts:3094-3095`); de verificat ordinea față de celelalte scripturi |
| Webhook-urile de confidențialitate (3), cu HMAC, 401 la semnătură greșită, execuție în 30 de zile; `shop/redact` vine la 48 h după dezinstalare | [privacy](https://shopify.dev/docs/apps/build/compliance/privacy-law-compliance) | **Lipsește** (S3) |
| Date protejate de nivel 2 (nume, adresă, telefon, e-mail) | cerere în Dev Dashboard → Access requests. Nivelul 2 cere: backup criptat, test separat de producție, prevenirea pierderii datelor, acces limitat al echipei, parole puternice, jurnal de acces la date, politică de incidente ([protected data](https://shopify.dev/docs/apps/launch/protected-customer-data)) | **Parțial**: criptare în tranzit și pentru chei, da. Datele clienților din D1 nu sunt criptate separat (D1 e criptat de Cloudflare la nivel de disc, **NEVERIFICAT** pentru backup-uri). Lipsesc: termene de păstrare, jurnalul de acces la date, politica de incidente, separarea test/producție |
| Facturare doar prin Shopify (1.2.1); upgrade și downgrade fără ajutorul echipei noastre (1.2.3) | App Pricing (gestionat; doar USD; maxim 8 planuri publice; utilizare fără plafon) sau Manual (Billing API, cu `cappedAmount`) ([billing](https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing)) | **Lipsește** (S4) |
| Dezinstalare | Shopify șterge webhook-urile și invalidează tokenurile; datele magazinului se șterg în 30 de zile, cu excepția celor păstrate legal (facturile) | **Lipsește** |
| Doar GraphQL Admin API (2.2.4) | aplicațiile publice noi, din 04.2025 | **Avem** |
| Expediere: `fulfillmentCreate` cere scope-uri de fulfillment orders (marcate „approval required”), iar `orderMarkAsPaid` cere `write_orders` | [fulfillmentCreate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/fulfillmentCreate), [access scopes](https://shopify.dev/docs/api/usage/access-scopes) | **Avem la Prime** (versiunea `v2-emitere`). Pentru aplicația publică trebuie cerute din nou. Calea de aprobare e **NEVERIFICAT** |
| Comenzi mai vechi de 60 de zile | `read_all_orders` cere aprobare și justificare | De cerut: istoricul de risc și retururile citesc comenzi vechi |
| Recenzia | screencast în engleză; cont de test fără 2FA (inclusiv Oblio și curieri de test!); contact de urgență; fără erori 404/500; o singură aplicație în recenzie la un moment dat ([review](https://shopify.dev/docs/apps/launch/app-store-review/submit-app-for-review)) | **Lipsește**. Avem nevoie de conturi demo Oblio și Cargus pentru recenzori |
| Durata recenziei | nu e publicată. Personalul Shopify spunea în 02.2026 că durează „mai mult decât de obicei”; pe forum, circa 30 de zile până la prima recenzie (**NEVERIFICAT** oficial) | — |
| Pagina din App Store | nume de maximum 30 de caractere, unic; icon 1200×1200 fără text; 3–6 capturi 1600×900 fără date personale; introducere 100 de caractere, detalii 500; fără „cel mai bun / singurul” și fără statistici; prețurile doar în secțiunea Pricing; politică de confidențialitate obligatorie ([best practices](https://shopify.dev/docs/apps/launch/shopify-app-store/best-practices)) | **Lipsește**. Avem icon (`assets-design/`), dar e cu „Prime” |
| Limba paginii | traducere automată doar din engleză, în 8 limbi; **româna nu apare** (**NEVERIFICAT** dacă se poate pagina principală în română). Aplicația poate fi în română | Pagină în engleză, aplicația în română |
| Restricție geografică (4.3.8) | se declară „doar România” | De declarat |
| Built for Shopify | minimum 50 de instalări pe planuri plătite și 5 recenzii; LCP ≤ 2,5 s, CLS ≤ 0,1, INP ≤ 200 ms în admin; Polaris și design de admin; fără conturi separate. Categoria „facturi” (5.9) cere o extensie „admin print action” ([BFS](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements)) | **Țintă pentru anul 2**. Interfața noastră nu e Polaris (are designul propriu), deci trebuie refăcută |
| Comisionul | 0 % până la 1 M$ pe viață, apoi 15 %; 2,9 % taxă de procesare; 19 $ înregistrarea | — |

---

## 6. Arhitectura pentru mai multe magazine (instalare separată)

**Principiu:** produsul public e **alt Worker** (de exemplu `ta-public`), cu **altă bază D1**, alt bucket R2 și **altă aplicație în Dev Dashboard**, eventual pe altă organizație de partener. Instalarea Prime rămâne pe codul de azi până când produsul public e stabil. Abia atunci, și doar dacă Marius vrea, Prime se mută ca „magazinul 1”.

1. **Schema D1 pe magazin**:
   - Tabel `shops` cu: `shop`, tokenul criptat, refresh token, expirare, planul, `installed_at`, `uninstalled_at`, modul.
   - Coloana `shop TEXT NOT NULL` pe **fiecare** tabel, prima în cheia primară sau în index.
   - Un strat `db(shop)` care adaugă singur `WHERE shop = ?`. Un test verifică automat că nicio interogare nu rulează fără el (lint pe `env.DB.prepare`).
   - Variantă mai sigură, dar mai scumpă de administrat: **o bază D1 pe magazin**. Cloudflare permite multe baze pe Workers Paid (numărul exact e **NEVERIFICAT**). Recomand o bază comună cu `shop` și testul automat; se poate trece la o bază pe magazin pentru clienții mari.
2. **Tokenuri și setări per magazin**: `app_settings(shop, key, value)`. Cheile Oblio, Cargus și ale celorlalți curieri sunt criptate cu `ENC_KEY` plus o cheie derivată pe magazin (HKDF din `ENC_KEY` + `shop`). Așa, o scurgere de date dintr-un rând nu deschide alt magazin.
3. **Cozi** (Cloudflare Queues) pentru loturi mari: facturare și AWB pe 100+ comenzi, importuri, sincronizări. O comandă = un mesaj, cu reîncercări și „dead letter”. Protecția la dubluri rămâne în D1.
4. **Cron-uri**: cron-ul doar pune în coadă câte un mesaj pe magazin activ (stoc, urmărire, Shopify Payments). Fiecare magazin are limită de timp și reîncercări proprii, deci un magazin blocat nu le oprește pe celelalte.
5. **Limite pe plan**: contor lunar în D1 (`usage(shop, month, orders, wa_msgs)`), verificat înainte de emitere. Planul se citește din Shopify (`activeSubscription`) și se păstrează în cache.
6. **Facturatori și curieri ca module**: interfețele `Invoicer` (createInvoice, findByOrder, storno, collect, series) și `Courier` (createAwb, label, track, cancel, lockers). Implementările actuale Oblio și Cargus devin primele două.
   - Ordinea propusă: **SmartBill → Sameday (cu easybox) → FAN (cu FANbox) → FGO → DPD → GLS**.
   - SmartBill trece înaintea curierilor: fără el pierdem cel mai mult.
   - Paza din `guard.ts` primește o listă de URL-uri permise pe fiecare modul.
7. **Modurile umbră și test la instalare**: magazinul nou pornește **mereu în umbră**. Ecranul de start arată „ce s-ar fi emis” pe ultimele 30 de comenzi; e și „metrica principală pe pagina de start” cerută de Built for Shopify. Trecerea la live cere „EMITE”, ca azi.
8. **Ce nu intră în varianta publică**: RPC-urile Prime (eMAG, B2B, Store), feed-ul ChatGPT, amortizările, etichetele de tipografie, scriptul Gmail fixat pe contact@.
9. **Migrarea, pas cu pas**:
   1. copie a repo-ului într-un branch sau repo nou `total-admin-public`;
   2. tabelul `shops` + `shop` peste tot + teste;
   3. autentificarea cu expirare + `shopify.app.toml` + webhook-urile;
   4. Oblio + Cargus funcționând pe 2 magazine de dezvoltare;
   5. SmartBill + Sameday;
   6. facturarea;
   7. piloții.

   Instalarea Prime nu se atinge în niciun pas.

---

## 7. Decizii de firmă și legale (lista pentru Marius)

1. **Cine vinde?** Prime Sport Supplements SRL (CAEN-ul actual permite software? **de verificat cu contabila**) sau o firmă separată, mai curată pentru răspunderi și pentru o eventuală vânzare a aplicației. Recomand **firmă separată** dacă ținta e peste 20 de magazine.
2. **Numele** (fără „Prime”). Verificat în App Store și TMview, clasele 9/42, OSIM + EUIPO + WIPO:
   - **De evitat**:
     - „Expedio”: există o aplicație cu acest nume din 04.12.2026;
     - „Expedit”: marcă UE activă în clasa 42 (EUIPO 016498701);
     - „Ordino”: aproape de „Ordinoo” (EUIPO 019393201, clasa 42);
     - tot ce începe cu „Colet”: sunt deja Coletly, Colete‑Online, ecolet.
   - **Libere la prima vedere**: „Livrat” (nicio aplicație, nicio marcă exactă în 9/42) și „Depozit” (liber, dar descriptiv, deci greu de înregistrat ca marcă).
   - „Total Admin” **nu l-am verificat**. Pare generic, deci slab ca marcă.
   - Aceasta nu e o opinie juridică. Înainte de înregistrare trebuie o căutare făcută de un consilier în proprietate industrială.
3. **Marca la OSIM** (avem deja experiența cu 212389): clasele 9 și 42. Taxe de cerut sau verificat pe osim.ro (**NEVERIFICAT**).
4. **Termeni de utilizare** (cu interdicția de inginerie inversă), **politica de confidențialitate a aplicației**, **contractul de procesare a datelor** (noi suntem persoana împuternicită, magazinul e operatorul; subîmputerniciți: Cloudflare, Meta pentru WhatsApp, Oblio, curierii). De făcut cu un avocat; oferta de cost e de cerut.
5. **Politica de incidente și de păstrare a datelor** (cerute de Shopify la nivelul 2): ce se șterge și când (de exemplu 13 luni pentru date operaționale, 10 ani pentru ce e contabil la magazin, nu la noi).
6. **Asistența**: cine răspunde (Marius, un om nou sau Claudia?), pe ce canal (e-mail și chat în aplicație, nu WhatsApp personal), în cât timp (de exemplu o zi lucrătoare pe Pro, 4 ore pe Business). **Asta e costul real al produsului.**
7. **Contul de partener Shopify**: pe ce organizație, cine are acces, taxa de 19 $, cont bancar pentru plăți (dolari).
8. **Conturi demo** Oblio, SmartBill și curieri pentru recenzia Shopify și pentru piloți: cerute de la firme, ca parteneriat.
9. **Costuri lunare estimate.** Cloudflare: **NEVERIFICAT** pe prețurile de azi; estimarea pleacă de la planul Workers Paid de 5 $, cu D1 și cereri incluse. WhatsApp e cost trecut la client. Asistența e estimată la ~3 / ~20 / ~80 ore pe lună.

   | | 10 magazine | 100 magazine | 500 magazine |
   |---|---|---|---|
   | Cloudflare (Workers + D1 + R2 + Queues) | ~5–10 $ | ~20–40 $ | ~100–200 $ |
   | Domeniu, e-mail, monitorizare | ~10 $ | ~20 $ | ~50 $ |
   | Asistență | ~3 h | ~20 h | 1 om cu normă întreagă |
   | Venit brut estimat (medie 25 $) | 250 $ | 2.500 $ | 12.500 $ |

---

## 8. Planul pe etape

Efortul e în zile de lucru cu Claude, cu testare inclusă. Marius are de dat circa 2–4 ore pe săptămână pentru decizii și teste.

| Etapă | Ce se face | Efort | Ce se poate testa la final |
|---|---|---|---|
| **a. Reparații de securitate** (în codul comun, cu deploy la Prime doar cu „da”) | regenerarea cheii Cargus (Marius); pdf.js nou + `isEvalSupported:false`; CSP + SRI; xlsx de pe CDN-ul SheetJS; linkurile din e-mail doar pe domenii permise și limita de mărime înainte de descărcare; termene de păstrare (retururi, urmărire, audit); date inventate în teste; ruta dublă `/api/labels` și expresia pentru date de la Etichete | 3–4 z. | aplicația Prime merge la fel; testele trec; cheile vechi Cargus nu mai merg |
| **b. Varianta pentru mai multe magazine, separată** | repo sau Worker nou, `shops`, `shop` peste tot cu test automat, tokenuri cu expirare, `shopify.app.toml`, webhook-urile (confidențialitate + dezinstalare), roluri, limite de cereri, cozi | 15–20 z. | 2 magazine de dezvoltare cu date separate; dezinstalarea șterge tot; un test dovedește că magazinul A nu vede B |
| **c. Curieri și facturatori noi** | interfețele `Invoicer` / `Courier`; SmartBill, Sameday (easybox), FAN (FANbox); apoi FGO, DPD, GLS | 6–8 z. pentru fiecare (circa 25 z. pentru primii 3) | AWB și factură reale pe conturile de test ale fiecărui partener |
| **d. 3–5 magazine pilot gratuite** | instalare asistată, umbră 1–2 săptămâni, apoi live; jurnal de probleme | 4–6 săptămâni calendaristice (2–3 z. de lucru pe săptămână) | zero facturi duble; timpul pe comandă; ce lipsește |
| **e. Cerințele Shopify + facturarea** | App Pricing sau Billing API (cu plafon pentru WhatsApp), datele protejate de nivel 2, politici, pagina în engleză, capturi, screencast, conturi demo | 8–10 z. | flux complet pe un magazin de dezvoltare: instalare → plan → upgrade → dezinstalare |
| **f. Trimiterea la recenzie** | verificările automate, apoi recenzia propriu-zisă | 1 z. de lucru + **circa 2–6 săptămâni de așteptare** (nepublicat oficial) | aplicația publicată |
| **g. Lansare și marketing** | lista din 10.12 (pagina pe căutări, „vezi înainte să plătești”, studiul de caz Prime, agenții, Oblio/SmartBill, grupuri FB, tutoriale), cererea de recenzii după 30 de zile | continuu | primele 20 de magazine plătitoare |

**Total până la publicare:** circa **55–70 de zile de lucru**, adică **4–6 luni calendaristice** cu ritmul de azi. Cel mai devreme realist: **aprilie–mai 2027**.

---

## Primele 10 probleme, în ordinea gravității

1. **Nu există izolare între magazine** (S1): toată baza e pentru un singur magazin. Blochează orice vânzare; e cea mai mare lucrare.
2. **Cheia Cargus din 2023 și parola WebExpress n-au fost regenerate** după KEMO (L1). E singurul risc real în instalarea live; îl rezolvă Marius, cu „da”.
3. **Tokenurile Shopify nu expiră** (S2). Sunt obligatorii pentru aplicațiile publice noi din 01.12.2026.
4. **Lipsesc webhook-urile obligatorii** de confidențialitate și de dezinstalare, cu HMAC (S3).
5. **Lipsește facturarea prin Shopify** (S4). Taxa de instalare de 99 € nu se poate încasa în afara Shopify.
6. **Un singur curier și un singur facturator**, față de 5–20 la concurenți. Fără SmartBill și Sameday/FAN, aplicația nu se vinde.
7. **Nu există roluri** (S5): oricine din echipă poate porni „live” sau schimba cheile. Nu există nici limitarea cererilor (S6).
8. **Pagina nu are CSP și SRI; pdf.js și xlsx sunt vechi și vulnerabile** (L2, L4, L5).
9. **Datele personale nu au termen de păstrare** (L6), iar în testele din repo sunt date reale (L7). Shopify cere termene la nivelul 2.
10. **Linkurile din e-mailuri se descarcă de pe orice domeniu** (L3). La nivel de funcționare: **ruta `/api/labels` e dublată și expresia pentru date de la Etichete e greșită** (F1, F2), de verificat în interfață.

## Merită și în cât timp e gata? Răspunsul cinstit

- **În cât timp:** cu ritmul de azi, **4–6 luni până în App Store** (cel mai devreme aprilie–mai 2027). Apoi încă **1–2 ani** până la 50–100 de magazine plătitoare, dacă mergem bine.
- **Cât aduce:** realist, după 12 luni de la lansare, între 20 și 60 de magazine × circa 25 $, adică **500–1.500 $ pe lună brut**. Din asta scade timpul de asistență. Nu e un venit care să schimbe firma în primul an.
- **De ce e greu:** piața din România s-a umplut în 2026 (Fluxsales, Ro‑Connect, Expedly, Coletly, ShipRO, Order Hub, eTrack și altele, multe cu planuri gratuite generoase), plus xConnector, cu 84 de recenzii și 8 ani vechime. „Factură + AWB la 29,99 $” nu mai e un motiv de instalare.
- **De ce totuși ar putea merita:**
  - Avem ceva ce n-are nimeni: **banii și contabilitatea**, plus încrederea dată de modul umbră și de zero facturi duble, dovedite pe un magazin real cu volum.
  - Codul există deja și e testat zilnic. Munca e generalizarea, nu inventarea.
  - Partea de mai multe magazine îi folosește și Prime (B2B, Prime Store).
- **Recomandarea mea:** nu porniți direct spre App Store. Faceți întâi etapa **a** (reparațiile, utile oricum pentru Prime). Apoi faceți un **test de cerere ieftin**:
  1. o pagină „Total Admin pentru magazinul tău Shopify”, cu accent pe bani și contabilitate;
  2. 10–20 de discuții cu proprietari de magazine sau cu contabili (din grupurile de Facebook și de la agenții);
  3. 3 piloți instalați **manual**, ca aplicație personalizată (custom app) pe magazinul lor, fără App Store.

  Dacă după 6–8 săptămâni cel puțin 3 magazine spun că ar plăti, faceți etapele **b–g**. Dacă nu, ați pierdut circa 2 săptămâni, nu 5 luni.

## Deciziile care îi aparțin lui Marius

1. **Mergem mai departe și pe ce cale?**
   - testul de cerere cu 3 piloți instalați manual (recomandat);
   - sau direct spre App Store;
   - sau oprim aici.
2. **„Da” pentru etapa a** (reparațiile de securitate în aplicația Prime, cu deploy), inclusiv **regenerarea cheii Cargus și a parolei WebExpress**, pe care o face el.
3. **Cine vinde:** Prime Sport Supplements SRL sau o firmă nouă.
4. **Numele aplicației** (fără „Prime”), din care pornește verificarea de marcă. „Livrat” pare liber; „Expedio”, „Expedit”, „Ordino” și cele cu „Colet” sunt de evitat.
5. **Prețurile:** varianta revizuită din §2.3 (Gratuit / Pro 29,99 $ / Business 59,99 $ cu partea de bani; fără Start sau cu Start la 9,99 $) sau cea din 10.12.
6. **Ordinea integrărilor:** propun SmartBill → Sameday → FAN → FGO → DPD → GLS.
7. **Partea de contabilitate** (extras bancar, cheltuieli) intră din prima versiune în planul Business sau abia în versiunea 2.
8. **Cine face asistența** și în cât timp se răspunde.
9. **Avocatul** pentru termeni, politica de confidențialitate și contractul de procesare a datelor, și **consilierul** pentru marcă.
10. **WhatsApp pentru alte magazine**: doar după aprobarea Meta și o lună de funcționare la Prime.
