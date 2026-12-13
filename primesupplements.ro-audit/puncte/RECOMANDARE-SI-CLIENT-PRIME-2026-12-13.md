# Prime Puncte: „Recomandă un prieten” și nivelul „Client Prime” (13.12.2026)

Aprobat de Marius pe 13.12.2026 („fă de acum”), din `analiza-concurenta-2026-12-13/INOVATII-CONCURENTI.md` §2.3 și §6, punctul 3. Tot în aceeași zi, Marius a schimbat pragul pentru Client Prime de la 1.500 la **3.000 de lei**.

Codul e în `prime-puncte` (commits `1df9e61` și `c00862d`). Deploy pe live: versiunea `b568f63b-a146-4895-9e3b-cd8bf74c6a5b`, făcut pe 13.12.2026 seara. Testele: 100, toate trec (25 noi în `test/referral-tier.test.ts`).

## Pe scurt

| | Stare |
|---|---|
| Recomandă un prieten | **LIVE** (pornit) |
| Client Prime: calculul pe 12 luni | gata, în D1 (86 de clienți peste 3.000 lei pe 13.12) |
| Client Prime: eticheta și transportul gratuit | **OPRIT**. Shopify nu mai permite încă o reducere automată: magazinul are deja 25 active, adică limita (vezi „Ce rămâne de făcut”) |

## 1. Recomandă un prieten (LIVE)

**Regulile:**
- Fiecare membru are un link personal pe `/apps/puncte`, de forma `https://primesupplements.ro/apps/puncte/r/XXXXXXXX`. Codul are 8 caractere. **Nu e cod de reducere**: nu există în Shopify și nu începe cu PP-.
- Prietenul deschide linkul. Pagina pune în coșul lui atributul ascuns `_prime_puncte_ref`, care ajunge în comandă. Atributul e diferit de `_prime_ref` al afiliaților.
- Ca să se acorde punctele, comanda prietenului trebuie să fie **prima** lui comandă (client nou, fără comenzi anterioare) și să aibă **cel puțin 100 de lei în produse**. Atunci prietenul primește **1.000 de puncte (30 lei)**, iar cel care l-a recomandat tot **1.000 de puncte**.
- **Disponibilitatea:** aceeași regulă ca restul punctelor (verificat în cod: `waitDays` = 14), adică 14 zile după expedierea comenzii prietenului. Dacă acea comandă e anulată, rambursată sau scade prin retur sub 100 lei, punctele se anulează înainte să devină disponibile. Dacă erau deja disponibile, se scad o singură dată, printr-o linie nouă.
- **Limita:** cel mult **20 de prieteni pe client în 12 luni**. Se numără recomandările acceptate și cele „de verificat”, nu și cele respinse.
- **Anti-abuz.** Comanda e respinsă, cu motivul salvat, dacă:
  - prietenul are același cont, e-mail, telefon sau adresă ca cel care recomandă. Telefonul se compară pe ultimele 9 cifre. „Aceeași adresă” înseamnă același oraș, aceeași stradă și același număr, deci și vecinii din același bloc ies „aceeași adresă” (prudent);
  - prietenul are deja comenzi, fie în Shopify (`numberOfOrders`), fie în D1;
  - prietenul a mai fost recomandat;
  - linkul e necunoscut;
  - comanda e fără client.
- **Afiliații: am ales să nu se acorde nimic** dacă:
  - comanda are un cod de afiliat. E aceeași regulă ca în Prime Afiliați: procent, fără limită de folosiri, pe colecția eligibilă. WELCOME5, CHRISTMAS10 și LATEBF20 sunt exceptate, pentru că sunt promoții ale magazinului, nu de afiliat, la fel ca codurile PP- și voucherele `123.ABCDEF`;
  - comanda are atributul `_prime_ref` (a venit prin linkul unui afiliat) sau eticheta `Prime_afiliat`.

  **Motivul:** sunt două surse de comision diferite pentru aceeași comandă (comisionul afiliatului + 60 lei în puncte), iar regula lui Marius spune explicit „nu se acordă pentru comenzile cu cod de afiliat”.
- **Date personale:** e-mailul, telefonul și adresa se citesc din Shopify doar la verificare, în memorie, și **nu se salvează**. În D1 stau doar id-urile clienților, starea și motivul. Aplicația a fost creată pe 25.11, înainte de regula Shopify din 10.12.2026, deci își păstrează accesul la câmpurile protejate. Dacă Shopify le refuză totuși, recomandarea rămâne **„de verificat”**, fără puncte, și Marius o aprobă sau o respinge din panou: Aplicații → Prime Puncte → **Recomandări**.

**Verificat live (13.12):**
- `/apps/puncte` (nelogat) arată regula nouă în „Cum funcționează” și întrebarea „Cum funcționează «Recomandă un prieten»?”;
- regulamentul are secțiunea „8. Recomandă un prieten”, iar numerotarea s-a refăcut până la 13;
- `/apps/puncte/r/ZZZZZZZZ` arată „Linkul nu mai e activ”;
- cu un link de test valid, pagina „Ai primit o invitație” a pus atributul `_prime_puncte_ref` în coș. Am golit apoi atributul și am șters linkul de test din D1;
- fără comenzi și fără checkout.

Pagina de membru (caseta cu linkul) am verificat-o local (`/proxy?dev_cust=7`). Pe live o vede doar un client logat.

## 2. Client Prime (calcul gata, etichetarea OPRITĂ)

**Regulile:**
- Pragul: **3.000 de lei** în ultimele 12 luni → **transport gratuit la orice comandă**, cât timp clientul rămâne peste prag. Recalcularea se face la fiecare rulare orară a aplicației, deci cel puțin zilnic.
- Ce se numără: produsele din comenzile plătite (cu TVA, după reduceri și retururi, fără transport, `currentSubtotal`), ca la puncte. Anulate, de test, rambursate integral și VOIDED: 0.
- **Ramburs (decizia mea):** Shopify lasă comenzile cu ramburs „PENDING” pentru totdeauna (720 din 1.100 în sep.–oct. 2026). Dacă număram doar „PAID”, două treimi dintre clienți n-ar fi ajuns niciodată la prag. Comenzile ramburs se numără ca plătite la 14 zile după expediere (livrare + retur), dacă nu au retur în curs.
- **Mecanismul:**
  - eticheta de client `client-prime`, pusă și scoasă de aplicație prin pază. Paza permite doar `tagsAdd`/`tagsRemove`, doar cu eticheta asta, pe un singur client, trimise ca variabile. Aplicația scoate doar etichetele puse de ea (tabela `tier_status`);
  - segmentul Shopify cu eticheta;
  - **o singură reducere automată de transport gratuit**, limitată la segment (nu cod). Se combină cu codurile de produs și de comandă, inclusiv PP- și afiliații, care au toți `shippingDiscounts=true`;
  - cel mult 25 de schimbări de etichetă pe rulare; restul la rularea următoare.
- **Fără permisiuni noi:** `tagsAdd` pe client folosește `write_customers`, pe care aplicația îl are deja.
- **Ce era deja:** nicio reducere de transport în magazin. Transportul gratuit actual e o tarifare de livrare: „Livrare Gratuită Cargus” de la 300 lei, „Livrare Cargus” 20 lei sub 299,99.

**Datele pe 12 luni:** aplicația vede doar 60 de zile de comenzi (fără `read_all_orders`), așa că tabela `order_totals` a fost umplută o singură dată:
- 13.12.2025–15.10.2026: din raportul Shopify (ShopifyQL `FROM sales … GROUP BY customer_id, month`), o linie pe client și lună (`seed:<client>:<lună>`, datată la jumătatea lunii), cu suma = total_sales − 1,21 × transport. Sunt 3.410 linii, ≈ 1,34 mil. lei. La ieșirea din fereastra de 12 luni, precizia e pe lună, nu pe zi;
- de la 16.10.2026: din registrul aplicației (comenzile din ledger), apoi exact, din fiecare comandă văzută de aplicație (webhook + sincronizare);
- `app_settings.tier_seed_until` = 2026-10-15T21:00Z, ca să nu se numere nimic de două ori.

Rezultatul pe 13.12: **86 de clienți peste 3.000 de lei.**

**Ce vede clientul** (doar după pornire): caseta „Nivelul tău” pe `/apps/puncte`, cu suma pe 12 luni, cât mai are până la 3.000 de lei și o bară de progres. Primește și un rând în „Regulile pe scurt”, o întrebare frecventă și o secțiune în regulament. Cât timp e oprit, nimic din toate acestea nu apare.

## 3. Ce s-a creat în Shopify
- **Segmentul** „Client Prime (Prime Puncte) · transport gratuit”, `gid://shopify/Segment/1166991786359`, interogare `customer_tags CONTAINS 'client-prime'`. Nu face nimic singur.
- **Reducerea automată: NU s-a putut crea.** Shopify a răspuns „Limit of 25 automatic discounts reached”. Cele 25 active, toate fără dată de sfârșit:
  - 24 de oferte pe cantitate (−3 %/−5 % pe 12 produse);
  - „Cadou: un plic Prime Whey Go la comenzile peste 400 lei” (de pe 13.12).
- Nu s-au creat coduri de reducere și nu s-a modificat nicio reducere existentă.

## 4. Cum se oprește
- **Recomandările:** panou → Setări → debifează „Recomandă un prieten pornit” → Salvează. Comenzile noi venite prin link nu mai primesc puncte, iar cele acordate rămân. Linkul arată „Linkul nu mai e activ”.
- **Client Prime:**
  - transportul gratuit se oprește din Shopify → Reduceri → „Client Prime: transport gratuit la orice comandă” → Dezactivează (imediat);
  - din panou → Setări se debifează „Client Prime pornit”: nu se mai pun și nu se mai scot etichete, iar pagina nu mai arată nivelul.
- **Tot:** `MODE=shadow` + deploy (ca în `PORNIRE-LIVE.md`).

## 5. Ce rămâne de făcut
1. **Marius decide ce reducere automată eliberează un loc:**
   - **(a)** o dată de sfârșit pentru „Cadou: un plic Prime Whey Go peste 400 lei”, de exemplu după sărbători, iar Client Prime pornește din ziua următoare;
   - **(b)** oprirea unei perechi de oferte pe cantitate, la produsul care vinde cel mai rar în 2–3 bucăți;
   - **(c)** o reducere proprie cu Shopify Functions, care ar putea strânge toate ofertele pe cantitate într-una singură. E mult mai mult de lucru.
2. După „da”, o sesiune:
   - creează reducerea, cu mutația de mai jos;
   - pornește „Client Prime” în Setări, sau în D1: `program.tierEnabled = true`;
   - verifică după o oră că eticheta e pusă pe cei 86 de clienți (fila Recomandări: „au eticheta client-prime”);
   - verifică pagina unui client de test.
3. `REGULAMENT-PRIME-PUNCTE.md` din repo trebuie aliniat cu regulamentul din aplicație. Pagina `/apps/puncte/regulament` e generată din cod și e deja la zi.
4. Opțional: e-mail theMarketer către membri despre „Recomandă un prieten” (test întâi la Marius și Adelina).

Mutația pentru reducere (când există loc):
```graphql
mutation D($d: DiscountAutomaticFreeShippingInput!) {
  discountAutomaticFreeShippingCreate(freeShippingAutomaticDiscount: $d) { automaticDiscountNode { id } userErrors { field message code } }
}
```
```json
{ "d": { "title": "Client Prime: transport gratuit la orice comandă", "startsAt": "<data pornirii>",
  "context": { "customerSegments": { "add": ["gid://shopify/Segment/1166991786359"] } },
  "destination": { "all": true },
  "combinesWith": { "productDiscounts": true, "orderDiscounts": true, "shippingDiscounts": false },
  "tags": ["prime-puncte", "client-prime"] } }
```

## 6. Decizii luate de Claude (de confirmat de Marius)
- **Comanda minimă a prietenului: 100 de lei în produse** (anti-abuz; se schimbă din Setări, între 0 și 1.000 de lei). Fără minim, o comandă de 15 lei ar aduce 60 de lei în puncte.
- **Fără puncte la comenzile de afiliat**, nici pentru prieten, nici pentru cel care recomandă (vezi §1).
- **Ramburs = plătit** la 14 zile după expediere, pentru Client Prime (vezi §2).
- Suma pentru Client Prime = produsele, fără transport (ca la puncte).
- Prietenul primește punctele în contul lui chiar dacă nu s-a înscris încă. Le vede și le folosește după înscriere: „Ai deja X puncte”.
- Dacă Shopify refuză datele protejate → „de verificat”, cu aprobare manuală, nu acordare automată.
