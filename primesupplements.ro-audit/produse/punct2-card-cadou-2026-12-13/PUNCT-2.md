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
