# Costul real al voucherelor date sportivilor prin contract (13.12.2026)

Cererea lui Marius: „socoteste si care este minusul real pentru vouchere pe care le dam sportivilor , nu ma refer la cele care si le genereaza ei in prima afiliati , cele pe care le dam noi lor conform contractelor”.

## Ce intră în calcul
- **Intră:** voucherele lunare din contracte, emise de noi, de forma `NUME<sumă><LUNĂ><AN>` (400 / 500 / 700 / 800 / 1000 / 1500 lei), voucherele de probă (`…PROBA`), codurile `suci1000` / `suci1500` (voucher lunar refolosibil) și 4 vouchere lunare cu alt format (`Voucher<Lună>…400`, un bonus de 319 lei).
- **Nu intră:** voucherele generate de sportivi din comision (UpPromote `<id>.XXXXXX`, Prime Afiliați `AF-…`), codurile `…comision` (comision transformat în voucher) și codurile de reducere de 10 % ale afiliaților.
- **Sursa:** Shopify (ShopifyQL, vânzări pe cod de reducere × variantă, 01.2024 – 13.12.2026). Primul voucher de contract apare în **iunie 2025**. Sunt **213 coduri** pe **231 de comenzi**.
- **Costul mărfii:** costul de achiziție fără TVA din Prime Afiliați (`product_costs`, din NIR-urile Oblio), apoi costul din Shopify. La produsele fără cost (haine, Frutilu, shakere, Liver Protect, adică 10.925 lei la preț de listă fără TVA) am folosit raportul mediu cost / preț de listă de la produsele cu cost: **61,5 %**. Partea estimată e de 6.728 lei din 113.949.
- **Pe comandă:** curier 20 lei cu TVA (16,53 lei fără TVA) și 1 leu ambalaj.
- **Minus real** = cost marfă + transport și ambalaj − ce a plătit sportivul peste voucher (fără TVA).

## Rezultat
| | iun.–dec. 2025 | ian.–13.12.2026 | Total |
|---|---:|---:|---:|
| Valoarea voucherelor (cu TVA, cum apar pe cod) | 78.903 | 121.552 | **200.456 lei** |
| Costul mărfii la preț de achiziție | | | 113.949 lei |
| Transport + ambalaj (231 de colete) | | | 4.147 lei |
| Plătit de sportivi peste voucher (fără TVA) | | | −20.803 lei |
| **Minus real** | **40.792** | **56.404** | **97.195 lei** |

- **Pe lună acum** (septembrie–noiembrie 2026): ~14–17 vouchere, adică ~12.900 lei valoare nominală și **~6.450 lei minus real pe lună**. În decembrie sunt deja 14 vouchere folosite (5.116 lei minus).
- **Pe 2027, în ritmul de azi:** **~75.000–80.000 lei** minus real. Ies ~4.500 lei pe an dacă se scoate voucherul lui Suci Lucian, care pleacă.
- **Un leu de voucher ne costă de fapt ~0,48 lei** (97.195 / 200.456). Plătiți în bani, aceiași sportivi ar fi costat ~200.000 lei.
- **Sportivi activi** (cu voucher în noiembrie sau decembrie 2026): 23, cu vouchere lunare însumând ~15.900 lei. Nu toți îl folosesc în fiecare lună.

### Pe valoarea voucherului
| Voucher | Comenzi | Valoare cu TVA | Cost marfă | Minus real |
|---|---:|---:|---:|---:|
| 1500 lei (și unul de 1600) | 56 | 86.371 | 49.035 | 44.372 |
| 1000 lei | 36 | 38.353 | 23.828 | 17.584 |
| 700–800 lei | 40 | 28.773 | 14.723 | 11.211 |
| 500–600 lei | 39 | 20.762 | 11.921 | 10.474 |
| 400 lei, probă și bonus | 60 | 26.197 | 14.442 | 13.554 |

Defalcarea pe sportivi a fost dată lui Marius în chat; nu se salvează aici, din cauza regulii despre datele personale ale afiliaților.

## De știut
- Comparația cu contabilitatea: în SAGA, contul 658 (inclusiv 6588, marfă dată gratuit) are 66.190 lei pe ian.–oct. 2026. Voucherele de contract explică ~44.300 lei din ei, ca minus real. Restul vine din mostre, kituri și alte ieșiri.
- **TVA, de întrebat contabilul:** marfa dată pe voucher de 100 % pentru servicii (promovare) poate fi tratată de ANAF ca livrare cu plată în natură. În cazul acesta s-ar colecta TVA la valoarea mărfii: ~21 % din cost, adică până la ~24.000 lei pe toată perioada. Calculul de mai sus nu include acest risc. Este punctul 1 din `contracte-sportivi/README.md`.
- Recalculare: `calcul-vouchere-contract/calc-vouchere.mjs`, cu datele exportate din Shopify și D1 în folderul de lucru (nu sunt în repo, pentru că au coduri cu nume).
