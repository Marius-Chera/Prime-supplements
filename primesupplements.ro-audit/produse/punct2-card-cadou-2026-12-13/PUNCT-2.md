# Punctul 2 din analiza concurenței: card cadou + cadou peste 300 de lei (13.12.2026)

Marius: „modifică-le azi te rog, și apoi treci la punctul 2”.

## Card cadou Shopify – blocat la activare
- Nu avem niciun card cadou în magazin.
- `productCreate` cu `giftCard: true` e refuzat de Shopify: „Gift card products can only be created after they have been activated”. Activarea se face o singură dată, din Shopify admin: **Produse → Carduri cadou → „Adaugă produs card cadou”**. Este o setare de cont, așa că o face Marius.
- Ce e pregătit pentru după activare: produsul „Card cadou Prime Supplements” (handle `card-cadou`) cu valorile 100 / 200 / 300 lei.
  - Textul: codul vine pe e-mail imediat după plată și poate fi dat mai departe; se folosește la orice produs, în mai multe comenzi, până se termină suma; fără transport; valabil 12 luni.
- **De verificat cu contabila înainte de pornire:** cardul cadou e voucher cu destinație multiplă. TVA nu se aplică la vânzarea cardului, ci la folosirea lui. Factura automată la o comandă cu card cadou nu trebuie emisă cu TVA 21 % pe „Card cadou”. Trebuie verificat cum tratează asta aplicația de facturi (Oblio).

## Cadou Prime Whey Go la comenzile peste 300 de lei – blocat la stoc
- Variantele „Plic 30g” ale Prime Whey Go au **stoc 0 în Shopify** la toate aromele, cu vânzarea oprită la stoc 0. Cutiile de 15 plicuri au stoc (de ex. Blueberry Vanilla 79, Toffee Chocolate 59).
- Stocul vine din Oblio și nu se modifică din Shopify (regula din CLAUDE.md). Pentru un plic cadou trebuie stoc pe varianta „Plic 30g”, de exemplu cutii desfăcute în plicuri, în Oblio.
- Variantă disponibilă azi: **Creatina Ready To Go, plic de 10 g** (Blue Moon 20 bucăți, Pink Madness 20 bucăți), 4,40 lei.
- Mecanismul propus: o reducere automată (nu cod nou), „cumperi de minimum 300 de lei → plicul gratuit (100 %), 1 bucată pe comandă”, combinabilă cu codurile de afiliat și cu transportul gratuit.
  - Shopify nu pune singur plicul în coș: clientul îl adaugă, iar prețul devine 0 în coș.
  - Ca să se pună automat, e nevoie de o modificare în temă (bara din coș), care se face doar cu aprobarea designului.

## Plicul Whey Go la bucată + cadoul la 400 de lei – planul pas cu pas (13.12, cerut de Marius)
Marius: plicurile nu au SKU; trebuie create și în Oblio, ca lumea să poată comanda un singur plic. Din inventar: minus o cutie, plus 15 plicuri la fiecare aromă. Cadou: un plic la comenzile peste **400 de lei**.

Fapte verificate pe 13.12:
- În Shopify, variantele „Plic 30g” (10 lei) există la toate 7 aromele, fără SKU, cu stoc 0. Cutia de 15 costă 150 de lei, deci tot 10 lei pe plic.
- Stocul de cutii în Shopify: Blueberry Vanilla 79, Toffee Chocolate 59, White Chocolate Raspberry 11, Strawberry Cheesecake 5, Salted Caramel 3, Chocolate Coconut 0, Bourbon Vanilla 0. **La Chocolate Coconut și Bourbon Vanilla nu avem cutii de desfăcut.**
- Două SKU-uri de cutie au 12 cifre în loc de 13 (EAN greșit): Chocolate Coconut `642176606347` și Toffee Chocolate `642176606343`. De corectat cu codul de pe cutie, la fel și în Oblio.
- Costul unei cutii e 50,43 lei fără TVA (Oblio), deci ~3,36 lei pe plic. Atât costă un cadou.
- Codurile sportivilor (de ex. Emi10, Darius10) se combină cu reducerile pe produs, deci plicul cadou merge și pe comenzile cu cod de sportiv. Codurile PP- (puncte) nu se combină cu el.
- Stocul trece din Oblio în Shopify la 30 de minute, prin Total Admin, potrivit după SKU.

Pași:
1. **Codul plicului.** Dacă plicul are un cod de bare tipărit, diferit de cel al cutiei, acela devine SKU. Dacă nu are, folosim coduri interne din blocul liber 6000x (regula „SKU = EAN”; nu sunt coduri GS1):
   Chocolate Coconut 4002026600017 · Bourbon Vanilla 4002026600024 · Strawberry Cheesecake 4002026600031 · White Chocolate Raspberry 4002026600048 · Toffee Chocolate 4002026600055 · Salted Caramel 4002026600062 · Blueberry Vanilla 4002026600079. Nu există în Shopify (verificat).
2. **Oblio (Marius sau Claude, cu „da”):** 7 produse noi „Prime Whey Go plic 30 g – <aromă>”, cu codul de la pasul 1, UM buc, TVA 21 %, preț 10 lei, în gestiunea ONLINE.
3. **Desfacerea cutiilor în Oblio – documentul îl alege contabila.** Corectat pe 13.12, după observația lui Marius: marfa a intrat deja o dată pe NIR, pe factura furnizorului, la cutie. O a doua notă de recepție, fără furnizor, ar arăta ca o intrare dublă, chiar dacă bonul de consum scoate cutia la aceeași valoare. Varianta „bon de consum + NIR” e retrasă. De întrebat contabila:
   - un **proces-verbal de desfacere (transformare)**: 1 cutie → 15 plicuri, aceeași valoare (50,43 lei = 15 × 3,36), semnat, plus documentul din Oblio care îl reflectă (ajustare de stoc cu mențiune sau document de producție/transformare, dacă Oblio are);
   - **pe viitor:** recepția se face direct la plic (UM buc, 15 pe cutie), iar cutia se vinde ca pachet de 15 plicuri. Așa se ține stocul o singură dată, la bucată, și nu mai trebuie desfăcut nimic.
4. **Shopify (Claude):** SKU-ul și codul de bare se trec pe cele 7 variante „Plic 30g”. La următoarea sincronizare (30 de minute) apar cele 15 bucăți, iar plicul se poate cumpăra singur.
5. **Cadoul (Claude):** reducere automată „Cumpără X, primești Y”: comanda are minimum 400 de lei → 1 plic Prime Whey Go, la alegere din aromele cu stoc, gratuit (100 %), o dată pe comandă, combinabil cu codurile sportivilor și cu transportul gratuit. Nu e cod nou.
6. **Anunțul (cu aprobarea designului):** o bară în coș, „Ai peste 400 de lei: adaugă plicul Whey Go cadou”, plus textul pe pagina Whey Go și în bannerul de sus. Fără bară, clientul trebuie să știe singur să adauge plicul.
7. **Verificare:** coș de test sub 400 de lei (plicul costă 10 lei) și peste 400 de lei (plicul costă 0), cu și fără cod de sportiv. Fără plasare de comandă.

## 13.12 – plicul nu are cod de bare → codurile interne sunt puse în Shopify
- Pe cele 7 variante „Plic 30g” de Prime Whey Go sunt acum SKU-ul și codul de bare 4002026600017 … 4002026600079 (în ordinea de la pasul 1). Stocul a rămas 0.
- **Recepția (întrebarea lui Marius: „dacă primim 100 de cutii dintr-o aromă?”):** marfa se recepționează o singură dată, ori la cutie, ori la plic, niciodată pe ambele.
  - **A (recomandat): la cutie, ca acum.** NIR: 100 de cutii × prețul de pe factură, la fel ca factura. Plicurile se fac doar când e nevoie: se desface câte o cutie dintr-o aromă (proces-verbal: 1 cutie → 15 plicuri, aceeași valoare), iar documentul din Oblio îl alege contabila. Nu schimbă nimic la cutiile de pe site sau la sincronizare.
  - **B: totul la plic.** NIR: 100 de cutii = 1.500 de plicuri, la prețul cutiei împărțit la 15 (de ex. 50,43 / 15 = 3,362 lei; 1.500 × 3,362 = 5.043 lei, la fel ca 100 × 50,43). Pe NIR apare mențiunea „100 de cutii × 15 plicuri”. Dar cutia de pe site ar trebui să devină un pachet Shopify de 15 plicuri (ca pachetele din Reduceri), iar sincronizarea stocului din Total Admin ar trebui adaptată. E mai multă muncă, așa că B are sens doar dacă plicurile se vând mult.
  - **C (propusă de Marius, 13.12, bună): împărțit chiar la recepție.** Din 100 de cutii pe factură, NIR-ul are două linii: 80 de cutii × 50,43 = 4.034,40 lei și 300 de plicuri × 3,362 = 1.008,60 lei. Total 5.043,00 lei, cât pe factură. Mențiunea pe NIR: „20 de cutii recepționate ca 300 de plicuri”.
    - Nu mai trebuie desfăcute cutii ulterior.
    - Totalul liniilor trebuie să fie exact cât pe factură. Dacă împărțirea la 15 nu iese exact, rotunjirea de câțiva bani se pune pe linia de plicuri.
    - Contabila confirmă formatul NIR-ului.
    - Pentru cadourile de acum (fără o livrare nouă) tot trebuie desfăcută câte o cutie din stocul existent.

## 13.12 – în Oblio plicurile există deja (găsit înainte de creare)
Nomenclatorul Oblio (citit 13.12) are deja:
- 7 produse **„Prime Whey Go - plic - <aromă>”**, câte unul pe aromă (id-uri 87454705…87455725). Nu au cod, au TVA „Scutită”, preț 0, stoc 0 și apar doar la SHOP.
- 1 produs generic **„Prime Whey Go - plic”**, cod 6421766063438, **81 de bucăți în SHOP** (magazinul fizic), fără aromă.
- Cutiile, cu stocul ONLINE: White Choc Raspberry 11, Chocolate Coconut 0, Strawberry 5 (+1 SHOP), Blueberry Vanilla 79, Salted Caramel 3, Toffee 59, Bourbon Vanilla 0 (+1 SHOP).

Nu am creat nimic: a crea încă 7 produse ar dubla nomenclatorul. Propunerea este să completez cele 7 existente: codul 40020266000x, TVA 21 %, preț 10 lei. Aștept decizia lui Marius.

## 13.12 (seara) – FĂCUT, cu „da”-ul lui Marius
Marius: „da -3 cutii + 45 plicuri ca să avem stoc suficient, apoi fă oferta la comenzi peste 400 lei, primesc un plic gratis pe care și-l aleg ei din ce aromă vor, dar nu mai punem și în bara de sus”.
1. **Oblio, cele 7 produse „Prime Whey Go - plic - <aromă>” existente au fost completate** (nu s-au creat altele noi):
   - Cod produs 4002026600017…600079.
   - Gestiunea ONLINE: 10 lei cu TVA inclus, TVA 21 % (era 0 lei, „Scutită”). Prețurile de la SHOP au rămas cum erau.
   - De verificat de Marius: plicul Chocolate Coconut are la SHOP prețul de 140 de lei. Probabil e o greșeală; n-am atins SHOP.
2. **Inventarul INVPRS 8301 a fost emis** (13.12.2026, gestiunea ONLINE, mențiune „Desfacere cutii Prime Whey Go în plicuri…”), cu diferența valorică 0,00 lei:

   | Aromă | Cutii (scriptic → faptic) | Plicuri | Cost plic fără TVA |
   |---|---|---|---|
   | Blueberry Vanilla | 79 → 76 | 0 → 45 | 3,362 (50,43 / 15) |
   | Toffee Chocolate | 59 → 56 | 0 → 45 | 3,362 |
   | White Chocolate Raspberry | 11 → 8 | 0 → 45 | 3,33 (49,95 / 15) |
   | Strawberry Cheesecake | 5 → 2 | 0 → 45 | 3,33 |
   | Salted Caramel | 3 → 0 | 0 → 45 | 3,33 |

   Chocolate Coconut și Bourbon Vanilla nu au cutii în ONLINE, așa că au rămas fără plicuri.
3. **Shopify, reducerea automată** „Cadou: un plic Prime Whey Go la comenzile peste 400 lei” (`gid://shopify/DiscountAutomaticNode/2427519369591`), ACTIVĂ de pe 13.12, fără dată de sfârșit:
   - Condiția: produse din „Toate produsele” de minimum 400 de lei.
   - Cadoul: 1 plic Prime Whey Go, la orice aromă (cele 7 variante „Plic 30g”), redus 100 %, o dată pe comandă.
   - Se combină cu reducerile pe produs (codurile sportivilor), pe comandă și pe transport.
   - Nu s-a pus nimic în bara de sus, cum a cerut Marius. Clientul pune singur plicul în coș.

## 13.12 – verificare după sincronizare
- Shopify (după sincronizarea Oblio):
  - Plic 30g: Strawberry, White Chocolate Raspberry, Toffee, Salted Caramel și Blueberry au câte 45; Chocolate Coconut și Bourbon Vanilla au 0.
  - Cutii: 2 / 8 / 56 / 0 / 76.
- Test în coș (cart.js, fără checkout, coșul golit după test):
  - Whey 2 kg + cutie Whey Go + plic = 550 lei: plicul costă **0** („Cadou: un plic Prime Whey Go la comenzile peste 400 lei”).
  - Cutie + plic = 160 lei: plicul se plătește. Se aplică oferta −3 % pe 2 bucăți Whey Go, deci plicul iese 9,70 lei.
- Atenție: linkul de coș `/cart/<variantă>:<buc>` duce direct în checkout. Pentru teste se folosește `/cart/add.js` / `cart.js`.
