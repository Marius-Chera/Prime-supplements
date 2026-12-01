# Coduri Oblio schimbate de stornări – 1.12.2026

## Ce a apărut
Total Admin → Stocuri a arătat „⚠ Coduri schimbate”: la 10 produse, codul din Oblio trecuse de la EAN (SKU-ul din Shopify) la vechiul cod text. Până la corectare, produsele acestea nu se sincronizau (stocul nu mai trecea în Shopify).

## Cauza (verificat în Oblio)
Nu a fost o aplicație de-a noastră și nici o editare a fișei de mână. **Stornarea unei facturi vechi** rescrie codul produsului din nomenclator cu codul de pe factura originală. Facturile de până în iulie 2026 au codurile text vechi (VM-…, TN-…, BT-…, PW-…), deci stornarea lor readuce acele coduri.

| Stornare | Creată | Factura stornată | Produse cu codul rescris (ora din Oblio) |
|---|---|---|---|
| PRS17180 (−351 lei, Bărbulescu Sabrina Elena PFA) | 1.12, 14:08:16 | PRS12430 din 16.04.2026 | Magneziu bisglicinat, Citrat de zinc, Picolinat de crom (14:08) |
| PRS17181 (−324,74 lei, Twenty One Fitness IB SRL) | 1.12, 15:27:44 | PRS11455 din 13.02.2026 | Spirulină, Omega-3, Liver Protect, Vitamina C, D3+K2, Baton căpșuni 55 g (15:27:36) |
| una dintre stornările de dubluri din 19.11 (13:33) | 19.11 | facturi KEMO | Energy Pump Shot Wild berries cutie 20 |

Fișa produsului rămâne aceeași (același `produs_id`, același stoc), doar câmpul „cod produs” se schimbă. Total Admin nu face stornări (verificat în cod: doar emite și încasează facturi).

## Ce s-a corectat (1.12, 16:20–16:22, din Oblio → Nomenclator → Produs, citit înapoi după salvare)
| Produs Oblio (id) | Cod text → cod EAN pus la loc |
|---|---|
| Spirulina 80 caps (80027769) | VM-SPIRULINA-80CAPS → 6421766015796 |
| Baton proteic căpșuni - 55g (80028120) | BT-CAPSUNI → 6421766062462 |
| Chromium picolinate 80 caps (80027970) | VM-CHROM-CAPS → 6421766015529 |
| Energy Pump Shot - Wild berries, 20 x 25ml (80028147) | PW-ENERGY-SHOTBERRIES-CUTIE → 6421766017356 |
| Liver Protect 500 ml (80027907) | TN-LIVERPROTECT-500ML → 0655383647924 |
| Magneziu Bisglicinat - 80 caps (80027901) | VM-MAGNESIUM-CAPS → 0655383647931 |
| OMEGA-3 - 80 caps (80028198) | VM-OMEGA3-CAPS → 6421766015161 |
| Vitamin C 1000 - 80 caps (80027967) | VM-VITAMINAC-1000-CAPS → 6421766015598 |
| Vitamina D3 + K2 80 caps (80028000) | VM-D3-K2-CAPS → 0655383647917 |
| Zinc citrate 80 caps (80027964) | VM-ZINC-CAPS → 6421766015611 |

Toate cele 10 EAN-uri sunt SKU-urile variantelor din Shopify (verificat înainte de modificare).

## Alte produse din gestiunea online cu cod cu litere (93 în total, după corectare rămân 83)
- **În regulă (același cod text și în Shopify, se sincronizează):** hainele Prime (HR-HANORAC-…, MAI-STRINGER-…, TH-B-DROP-SHOULDER-…, PANTS-B-…, PANTALONI-LUNGI-HAMMER-…, SHORT-HAMMER-…, TRICOU-OVERSIZED-…, MAIEU-EDGE-…, SUFFER-…), ACC-PROSOP-PRIME, ACC-SAPCA, SHAKER-01, PRIME-SHAKER-CUSTOMISED, FRUTILU-18.
- **Supliment cu cod text în Oblio, dar EAN în Shopify (nu se sincronizează, cod text încă din iulie):** `PP-PRIMEWHEY-WHITE-BOURBON-VANILLA-PLICURI-CUTIE` = Prime Whey Go Bourbon Vanilla cutie 15 plicuri (Oblio id 82586316, 9 buc în online) ↔ Shopify SKU `6421766063407` (8 buc). **Corectat 1.12, 16:25 (cu „da”-ul lui Marius): codul din Oblio e acum 6421766063407.**
- **Fără variantă în Shopify (doar în Oblio, nu contează pentru sincronizare):** BW1036, BW1078 (Born Winner), SCITEC-CREA-300G-VEGAN, SHAKER-02/03/04 (Frutilu), TRICOU-WASHED-PRIME-…, CITY-…, IRON-…, TH-B-BODY-TIGHT-…, MAI-BASIC-ALB-L/XL.
- Separat (deja în DE-FACUT): Whey Go Chocolate Coconut și Toffee Chocolate au SKU de 12 cifre în Shopify și Oblio (642176606347, 642176606343).

## Cum se evită pe viitor
Orice stornare a unei facturi emise înainte de trecerea la EAN (iulie 2026) va rescrie din nou codul. Variante: (a) cine face stornarea pune codul EAN la loc pe fișă imediat după; (b) Total Admin repară singur codul (pune înapoi EAN-ul când vede „Codul s-a schimbat în Oblio”) – de construit doar cu acordul lui Marius.

## Reparare automată (1.12, aprobat de Marius)
API-ul Oblio nu poate edita produse, deci repararea nu se poate face din Total Admin. Marius a ales sarcina zilnică pe calculator: **`oblio-coduri-ean-reparare`** (aplicația Claude → Scheduled, zilnic la 18:30). Folosește lista de referință `oblio-ean-referinta.txt` (`produs_id:EAN`, 492 de fișe) și repară doar codurile devenite text. Când apar produse noi cu EAN, trebuie adăugate în listă (altfel sarcina nu le păzește).
