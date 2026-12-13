# GEO 100 pe articolele deja programate (13.12.2026)

Marius (13.12.2026): „articolele să fie 100/100 în scorurile SEO, GEO și AI”, apoi „Da, verifică-le” pentru articolele deja programate. Scorul GEO a fost adăugat azi în `blog-automation/scor-articol.mjs`; citește criteriile în script și în `blog-automation/GHID-REDACTIONAL.md` (secțiunea despre scoruri). Cele 21 de articole „cel mai bun X” + `cea-mai-buna-creatina` sunt deja la 100/100/100: NU le atingi.

## Ce faci pentru fiecare articol programat din intervalul tău
1. **Lista:** Shopify Admin GraphQL `articles(first:100, sortKey:ID, reverse:true, query:"published_status:unpublished")`, 2–3 pagini. Păstrezi doar articolele cu `publishedAt` nenul, în intervalul tău (UTC) și care nu încep cu `cel-mai-bun`, `cea-mai-buna`, `cei-mai-buni`. Articolele cu `publishedAt: null` sunt ciorne vechi: nu le atingi.
2. **Citirea:** `article(id){ id handle title body summary tags publishedAt isPublished image{url altText} seoTitle: metafield(namespace:"global",key:"title_tag"){value} seoDesc: metafield(namespace:"global",key:"description_tag"){value} }`. Salvezi `<handle>.html` (body exact) și `<handle>.meta.json` (`title`, `seoTitle`, `seoDesc`, `imageAlt`, `id`, `publishedAt`) în `blog-automation/geo-100-programate-2026-12-13/<interval>/`.
3. **Scorul:** `node blog-automation/scor-articol.mjs <html> <meta>` (rulat din `primesupplements.ro-audit`). Dacă SEO, AI și GEO sunt toate 100: nu schimbi nimic, setezi doar metafield-urile (pasul 6).
4. **Reparația**, minimă și corectă, doar pentru lipsurile raportate (nu rescrii articolul):
   - **Dată la vedere:** o propoziție scurtă, de exemplu „<em>Articol verificat pe 13 decembrie 2026.</em>” după nota de autor sau înainte de „Surse”.
   - **„Prime Supplements” de minimum 2 ori:** de obicei în nota „Cine scrie” și în caseta de produs.
   - **Nota „Cine scrie”:** dacă lipsește, după primul paragraf adaugi `<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde suplimentele despre care vorbim. Avem un interes în subiect, așa că afirmațiile despre ingrediente au sursa lângă ele.</em></p>`. Adaptezi textul dacă articolul nu e despre produse; brandul se scrie întotdeauna „Prime Supplements”, niciodată „Prime” singur.
   - **Tabel comparativ** (`<th>` + minimum 3 rânduri de date): doar cu date reale din articol, din etichete sau din sursele lui. Nu inventezi cifre. Dacă articolul are deja un tabel mic, îl completezi.
   - **Secțiuni care se citesc singure:** la H2-urile care încep direct cu listă sau tabel, adaugi deasupra un paragraf de 20–90 de cuvinte care răspunde la titlul secțiunii.
   - **Minimum 3 propoziții cu cifre care au sursa în aceeași propoziție:** mutați sau adăugați linkul PubMed/EUR-Lex existent în propoziția cu cifra. Nu adaugi studii noi neverificate. Dacă adaugi un PMID nou, îl verifici cu `get_article_metadata` (PubMed) și păstrezi totalul la 3–6 PMID distincte (regula AI).
   - **Limitele dovezilor:** în „Surse”, după paragraful standard, `<p><strong>Limitele dovezilor.</strong> Lucrările de mai jos au și limite: …</p>`, cu text specific articolului (studii mici, scurte, pe sportivi tineri, finanțare din industrie, niciunul pe produsele noastre etc.). Fraza trebuie să înceapă cu „Lucrările de mai jos”, ca să nu pice regula AI cu „studii fără link”.
   - **Sursă oficială:** link EUR-Lex la Regulamentul (UE) 432/2012 (https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32012R0432) sau la EFSA, acolo unde vine natural (mențiuni, doze).
   - **Minimum 2 titluri-întrebare** în afara întrebărilor frecvente: reformulezi 2 H2 existente ca întrebări din căutări (de ex. „Cât costă porția?”, „Cum alegi …?”). Ancorele `id` rămân aceleași, ca să nu se strice cuprinsul.
   - Fără mențiuni de sănătate noi, în afara celor autorizate în UE. Fără slăbire sau detox. Fără nume de concurenți, furnizor sau fabrică.
   - Lungimea trebuie să rămână între 1.200 și 1.900 de cuvinte (regula SEO).
   - După reparație: SEO, AI și GEO = 100. Maximum 4 runde.
5. **Urcarea:** `articleUpdate(id, article:{ body })`, doar body. Verifici că `isPublished` a rămas false și că `publishedAt` e neschimbat. Citești body-ul înapoi și verifici textul nou și lipsa literelor chirilice (U+0400–U+04FF).
   - Dacă articolul are fișier local într-un lot (`blog-automation/lot*/<handle>.html`), îl actualizezi și pe acela cu body-ul nou.
6. **Metafield-urile** (`metafieldsSet`, toate `number_integer`): `custom.scor_seo`, `custom.scor_ai`, `custom.scor_geo` cu valorile finale. `custom.scor_lipsuri` (`multi_line_text_field`) = „—” sau lipsurile rămase.

## Reguli
- Nu modifici titlul, data, imaginea, tagurile, SEO sau alte articole.
- Nu publici și nu depublici nimic.
- Nu faci commit.
- Dacă o mutație a fost trimisă și rezultatul e neclar, nu o retrimiți: citești articolul.

## Raport (scurt)
Un tabel `handle | dată | scor înainte (SEO/AI/GEO) | după | ce ai schimbat`, plus orice articol rămas sub 100 și motivul. Salvezi tabelul și în `blog-automation/geo-100-programate-2026-12-13/<interval>/RAPORT.md`.
