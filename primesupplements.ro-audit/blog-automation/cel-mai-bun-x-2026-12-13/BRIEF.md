# 20 de articole „cel mai bun X” – brief comun (13.12.2026)

Cerere Marius (13.12.2026): „fă 20 de articole «cel mai bun X» și postează-le toate până pe 1 ianuarie”. Sursa: analiza concurenței (`analiza-concurenta-2026-12-13/INOVATII-CONCURENTI.md`, gap #7, modelul Vilgain/Nutriland). Primul articol de acest tip există deja și e **modelul de urmat**: `blog-automation/cea-mai-buna-creatina-2026-12-13/` (build `.mjs`, `.html`, `.meta.json`), programat pe 15.12.

## Reguli (obligatorii)
- Română, cu diacritice. Brandul este „Prime Supplements”, niciodată doar „Prime”. Autor: Marius Chera.
- **Doar produsele noastre active** (Shopify, status ACTIVE). Fără nume de concurenți, fără mărci străine. Nu menționezi furnizorul sau fabrica. Sunt permise doar mărcile de ingredient din titlu (Creapure®, Kyowa®, KSM-66®, Cluster Dextrin™). Formularea despre fabricație e „toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000”; niciodată „majoritatea”.
- Unghiul: **criteriile după care alegi + costul pe porție în lei**, calculat la vedere din prețurile live (`https://primesupplements.ro/products/<handle>.js`), cu data: „la prețurile din 13 decembrie 2026”. Fără preț tăiat și fără promisiuni de reducere. Pe 21–27.12 vine Christmas Sale, așa că prețurile trebuie să aibă dată.
- **Mențiuni de sănătate: doar cele autorizate în UE** (Reg. 432/2012), cu doza de la care se aplică. Fără slăbire, detox, vindecare sau „arde grăsimi”. La produsele fără mențiune autorizată (L-carnitină, NAC, colagen ca atare, BCAA, EAA, glutamină) scrii ce arată studiile, cu limitele lor, și spui clar că nu există mențiune autorizată. Formularea din GHID-REDACTIONAL despre ce au voie să promită.
- **Surse:** PubMed, cu PMID verificate cu uneltele PubMed (`get_article_metadata`, rezumatul citit). Nicio sursă inventată. 3–6 surse pe articol, cu limitele spuse (de ex. finanțare din industrie). Pentru mențiuni, Reg. 432/2012 (`SRC_REG432`, `REG` din șablon).
- **Fără canibalizare:** înainte să scrii, caută pe blog articolele existente pe același produs (Admin API `articles(query:"title:*<cuvânt>*")`, de ex. „bcaa-pudra-cum-alegi”, „magneziu-bisglicinat-vs-citrat”, „izolat-proteic-din-zer-cum-alegi”). Articolul nou NU repetă „cum alegi / cum se ia”. Le leagă și ia unghiul de **comparație finală + cost pe porție + pentru cine e potrivit**. Cuvântul-cheie: „cel mai bun X” / „cea mai bună X”.
- Structura (ca la creatină): răspuns direct în primul paragraf, nota „Cine scrie” (interes declarat), cuprins, 5–7 secțiuni, tabel de cost pe porție, „pentru cine”, mențiunea autorizată, caseta produsului (productBox), întrebări frecvente, articole similare (related, doar URL-uri verificate că există), surse, DISCLAIMER, AUTHOR. Folosești `../lot6-radar-ai-panel-2026-12-07/_sablon.mjs`.
- **Scor 100/100 SEO și AI** cu `node blog-automation/scor-articol.mjs <fișier.html> <fișier.meta.json>` (rulat din `primesupplements.ro-audit`). Nu programezi niciun articol sub 100/100.
- **Poza principală nu e niciodată ambalajul (packshot).** Folosește o poză din ședința foto, deja urcată în Shopify Files (`sedinta-foto-*`, lista în `blog-automation/POZE-SEDINTE-FOTO.md`), potrivită subiectului. Nu folosi aceeași poză ca la un alt articol din lotul tău sau ca la creatină (`sedinta-foto-exterior-creatina-combat-pro-shaker-1.jpg`). Pune text alternativ descriptiv. Dacă nu găsești nicio poză potrivită, alegi cea mai neutră poză de sală și o notezi în raport. Nu generezi imagini.
- Linkuri interne: produsul de 2–3 ori, colecția, 2–3 articole existente, pagina autorului (ca în model).
- Meta: titlu SEO de 50–60 de caractere, descriere de 140–155. Etichetele urmează modelul de la creatină (`hub:`, `intent:cel-mai-bun:<x>`).

## Publicare (programată)
- Pașii din `blog-automation/lot6-radar-ai-panel-2026-12-07/PUBLICARE.md`: verifici că handle-ul nu există, apoi `articleCreate` cu blogId `gid://shopify/Blog/116352287095`, `isPublished: true` și `publishDate` = slotul tău (UTC). SEO (`global.title_tag` și `global.description_tag`) se pune în același apel, ca metafield-uri.
- Scrii `id`-ul și `publishDate` în `.meta.json`.
- Dacă mutația a fost trimisă și rezultatul e neclar, NU o retrimiți: citești articolul și raportezi.
- Nu modifici niciun alt articol, produs, temă sau reducere. **Fără commit și fără push** (le face sesiunea principală).

## Fișiere
Fiecare articol în `blog-automation/cel-mai-bun-x-2026-12-13/<handle>/`: `build-<handle>.mjs`, `<handle>.html`, `<handle>.meta.json`.

## Raport final (scurt)
Pentru fiecare articol: handle, id, publishDate, scor SEO/AI, poza folosită, produsele incluse, PMID-urile. Spui și orice problemă (produs fără stoc, preț ciudat, mențiune nesigură).

## Calendar (UTC; ora României = UTC+2)
| # | handle | publishDate (UTC) | produse (verifică handle-urile live) |
|---|---|---|---|
| 1 | cea-mai-buna-proteina-whey | 2026-12-14T10:30:00Z | prime-whey-1000g, prime-whey-2000g, prime-whey-go, pure-isolate-2000g |
| 2 | cel-mai-bun-izolat-proteic | 2026-12-15T10:30:00Z | pure-isolate-2000g (+ comparație cu prime-whey) |
| 3 | cel-mai-bun-gainer | 2026-12-16T10:30:00Z | emperor-mass_3000g |
| 4 | cel-mai-bun-baton-proteic | 2026-12-17T10:30:00Z | baton-proteic-* (doar cele cu stoc) |
| 5 | cel-mai-bun-unt-de-arahide | 2026-12-18T10:30:00Z | unt-de-arahide (+ migdale, caju dacă au stoc) |
| 6 | cei-mai-buni-aminoacizi-esentiali-eaa | 2026-12-19T10:30:00Z | eaa-aminoacizi-esentiali, recovery-bcaa-500g |
| 7 | cel-mai-bun-bcaa | 2026-12-20T10:30:00Z | recovery-bcaa-500g, eaa-aminoacizi-esentiali |
| 8 | cea-mai-buna-glutamina | 2026-12-21T10:30:00Z | recovery-glutamin |
| 9 | cel-mai-bun-pre-workout | 2026-12-22T10:30:00Z | nitrox, combat-pro, combat-pro-2-0-660g-30-serv, nitrox-no-stim, energy-pump |
| 10 | cel-mai-bun-intra-workout | 2026-12-23T10:30:00Z | cluster-bomb-1000g, glycerol-max-pump-500g-125-serv |
| 11 | cel-mai-bun-magneziu | 2026-12-24T10:30:00Z | magneziu-bisglicinat-80-caps, magnesium-citrate-80-caps, potassium-complex-80-caps |
| 12 | cel-mai-bun-omega-3 | 2026-12-25T10:30:00Z | omega-3 |
| 13 | cea-mai-buna-vitamina-d3-k2 | 2026-12-26T10:30:00Z | vitamina-d3-k2 |
| 14 | cea-mai-buna-vitamina-c | 2026-12-27T10:30:00Z | vitamin-c-1000-80-caps |
| 15 | cel-mai-bun-zinc | 2026-12-28T10:30:00Z | zinc-citrate-80-caps |
| 16 | cea-mai-buna-crema-de-orez | 2026-12-29T10:30:00Z | crema de orez Prime (caută handle-ul), instant-oat-cream-800g-25-serv |
| 17 | cel-mai-bun-colagen | 2026-12-30T10:30:00Z | complete-collagen (+ vitamin-c-1000-80-caps pentru mențiune) |
| 18 | cea-mai-buna-multivitamina | 2026-12-31T10:30:00Z | daily-vitamin-formula |
| 19 | cea-mai-buna-l-carnitina | 2026-12-20T14:30:00Z | l-carnitine-1000-80-caps, thermo-core-120-caps (fără slăbire!) |
| 20 | cel-mai-bun-nac | 2026-12-27T14:30:00Z | nac-80-caps |

Notă: în magneziu și D3 + K2, prețul e acum 55 de lei, cu prețul vechi tăiat. Folosești doar prețul de vânzare (55), fără prețul tăiat.
