# Shaker Frutilu 600 ml – produs nou pe site (17.12.2026)

Cerut de Marius: „să punem shakerele de la Frutilu pe site … legate cu codurile SKU, texte și descrieri SEO, metafields … pozele de pe site-ul Frutilu”.

## Din Oblio (doar citire)
- Recepție: documentul furnizorului din 04.11.2026 (id Oblio 17165986), gestiunea online 228124.
- Nomenclator: `FRUTILU Shaker 600 ML- YELLOW` = **SHAKER-02**, `… BLUE` = **SHAKER-03**, `…-BLACK` = **SHAKER-04** (SHAKER-01 = shakerul MNX). Fără EAN în Oblio.
- Preț de achiziție 11,7515 lei/buc (fără TVA); preț de vânzare în nomenclator 30,25 lei cu TVA.
- Stoc la 17.12: online 28 negru / 27 albastru / 13 galben; magazinul fizic 1 / 2 / 2.

## În Shopify
- Produs **gid://shopify/Product/15635208241527**, handle `shaker-frutilu-600-ml`, **ACTIV din 17.12** (cu „da” de la Marius). Etichetă `bauturi` adăugată, ca să apară și în „Băuturi Frutilu”, pe lângă „Accesorii de sală”.
- Un singur produs cu opțiunea **Culoare** (Negru SHAKER-04, Albastru SHAKER-03, Galben SHAKER-02), după recomandarea din audit să nu mai facem produse separate pe culori.
- 30,00 lei (ca shakerul MNX), cost 11,75, 0,1 kg, stoc urmărit, fără vânzare peste stoc. **Stocul nu e pus de mână**: îl pune sincronizarea Oblio → Shopify din Total Admin (la 30 min, după SKU; ciornele sunt incluse).
- Vendor Frutilu, tip Shakere, categoria Shaker Bottles (sg-2-29), taguri `Accesorii`, `fara-email-navigare`, `shaker`; colecția manuală „Eligibile coduri reducere (intern)”; publicat pe aceleași 7 canale ca shakerul MNX.
- SEO: „Shaker Frutilu 600 ml – negru, albastru, galben | Prime Supplements” (67) + descriere (157).
- Câmpuri: `custom.despre_produs`, `beneficii_cheie`, `detalii_produs`, `faq_produs` (5 întrebări), `pentru_cine`, `short_description`, `ghiduri` (apă, doza de izolat, combinarea creatinei), `google_product_category` 6497 (Google + Facebook). Eticheta `mm-google-shopping.custom_label_0` **nu** a fost pusă (nu se știe cine o scrie, vezi diagnoza din 5.11).
- Textele nu afirmă ce nu se vede/nu știm: fără „fără BPA”, fără sită, fără greutate exactă.

## Poze
- Sursa: pozele oficiale de pe frutilu.com (`wp-content/uploads/2026/09/Shakers-4/5/15.png`, în `sursa-frutilu/`); pe frutilu.com shakerul nu are pagină de produs.
- `poze.py` (rulat cu `uv run --no-project --with pillow python poze.py`): negru din poza individuală, albastru și galben decupate din grila cu 6 culori, plus o poză cu doar cele 3 culori pe care le vindem (fără portocaliu/roz/transparent). 1200×1200, fond alb.
- Albastrul și galbenul vin din poze mici (≈185 px lățime) mărite, deci sunt puțin mai moi decât negrul; dacă Marius face poze proprii, se înlocuiesc pe loc (`fileUpdate`).

## Fișiere
- `build-produs.mjs` → `productSet-variabile.json` (textele și variabilele exacte trimise la `productSet`).

## Actualizare 17.12 (după activare)
- **Poze în stilul „studio alb”** (luciu + reflexie, ca restul catalogului din 16.11), la cererea lui Marius: `studio-alb.py` (decupaje brute → `studio/in`), decupare AI `analiza-poze-genius/scripts/decupare_ai.py` → `studio/decupat`, `studio-alb.py margini` (marginile albastru/galben întărite, altfel apărea o dungă albă), `studio-alb.py compune` (poza cu 3 culori), apoi `stil_genius.py --imbunatatire 1` → `studio/out` (2000 px). Înlocuite pe loc cu `fileUpdate` (aceleași media ID-uri, text alternativ și legături cu culorile). Pozele simple de la început rămân în `poze/` (pentru revenire).
- **Titlul SEO** scurtat la 65 de caractere: „Shaker Frutilu 600 ml negru, albastru, galben | Prime Supplements” (trimis împreună cu descrierea). Scor: **SEO 100 / AI 100** cu `scripts/scor-produs/`.
