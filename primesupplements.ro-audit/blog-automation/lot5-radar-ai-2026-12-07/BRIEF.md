# Brief – lotul 5 (7.12.2026): articole noi pentru întrebările din Radarul AI la care lipsim

Scrii articole de blog în română pentru primesupplements.ro (Shopify). Scopul: să fim citați de ChatGPT / Gemini / Google AI la întrebări la care azi lipsim. NU publici nimic și NU modifici nimic în magazin: produci doar fișiere în acest folder. Publicarea o face sesiunea principală.

## Ce livrezi, pentru fiecare articol
1. `build-<handle>.mjs` în acest folder, după modelul `../lot4-articole-noi-2026-11-28/build-bcaa.mjs` (citește-l întreg întâi), care importă din `./_sablon.mjs` și apelează `write(dir, META, [SHORT, BODY, ..., sources(...), DISCLAIMER, AUTHOR, related(...)])`.
2. Rulezi `node build-<handle>.mjs` → apar `<handle>.html` și `<handle>.meta.json`. Linia de control trebuie să arate: 1.200–1.800 de cuvinte, title ≤ 65, seoTitle ≤ 60, seoDesc 140–158, interzise „-”, „Prime” singur: 0.
3. META: handle (cel dat mai jos), title, seoTitle, seoDesc, summary (1–2 propoziții care răspund la întrebare), keyword, tags (array: eticheta de categorie existentă pe blog, `hub:…`, `intent:…` – unice, vezi exemplele din celelalte articole), imageAlt (lasă `""`, poza o alege sesiunea principală), `intrebariRadar` (array cu întrebările la care răspunde).
Nu adăuga câmpul `id`.

## Structura articolului (obligatorie)
- Primul paragraf: răspunsul direct, în `<strong>`, 40–60 de cuvinte, formulat ca să poată fi citat singur.
- Caseta „Pe scurt” (shortBox, 3–4 puncte), „Cuprins” cu ancore, 5–7 secțiuni `<h2 id>`; fiecare secțiune începe cu o propoziție care răspunde singură la titlul ei.
- Cel puțin un tabel (table()).
- Caseta produsului (productBox) de 2 ori: după secțiunea de răspuns și înainte de FAQ. Link spre produs de 2–3 ori în text, spre colecția potrivită o dată, spre 2–3 articole existente, relevante.
- `<h2 id="intrebari-frecvente">Întrebări frecvente</h2>` cu 4–6 întrebări `<h3>` formulate EXACT ca întrebările din Radar date mai jos (plus variante reale de căutare), fiecare cu răspuns de 2–4 propoziții. Tema generează singură schema FAQPage din acest id.
- Un rând de transparență, sub primul paragraf: `<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>` (adaptat la subiect).
- sources(): 3–6 surse PubMed + regulamentul UE când folosești o mențiune de sănătate. `related()`: 2 articole existente cu handle, titlu, rezumat și imaginea lor reală.

## Reguli de la proprietar (nenegociabile)
- Marca se scrie „Prime Supplements”, niciodată „Prime” singur (în afara numelor de produse: Prime Whey, Prime Creamy Rice, Prime Health etc.).
- Niciun nume de concurent, magazin, marketplace sau marcă străină de suplimente (nici GymBeam, MyProtein, eMAG etc.). Excepție: mărcile de ingrediente pe care le folosim (Creapure®, Kyowa®, Cluster Dextrin™). Fără comparații de preț și FĂRĂ PREȚURI în lei; pentru prețuri trimiți la `/blogs/news/cat-costa-proteina-din-zer-romania`.
- Nu pomeni furnizorul sau fabrica. „Fabricat în UE” doar așa cum scrie pe pagina produsului / pe `/pages/despre-noi`.
- Doar mențiuni de sănătate autorizate în UE (Reg. 432/2012), în formularea oficială, legate de nutrient (proteinele, creatina 3 g/zi, cafeina nu are mențiuni autorizate, vitamine/minerale). Fără slăbit, „arde grăsimi”, vindecă, tratează, previne, detox, garantat, anti-aging. Ce arată studiile se scrie la timpul prudent („un studiu pe N persoane a găsit…”), cu limitele lui, și cu link PubMed în aceeași frază.
- Marius Chera NU este nutriționist și NU este IFBB Pro. Folosește exclusiv caseta AUTHOR din șablon; nu-i adăuga titluri.
- Fără superlative despre produsele noastre („cel mai bun”, „nr. 1”). Titlul poate conține expresia căutată („cel mai bun pre-workout”) doar sub forma „cum îl alegi”.
- Diacritice corecte (ș ț cu virgulă), ton direct, propoziții scurte, persoana a II-a singular. Fără `<h1>`, `<script>`, `target="_blank"`.

## De unde iei faptele (verifică, nu inventa)
- Produse (titlu exact, handle, status ACTIVE, ingrediente, valori nutriționale, porție, mod de utilizare, poza principală): Admin API doar în citire – încarcă unealta cu ToolSearch `select:mcp__d8dffee0-8549-4018-8f6d-821e92b7bd81__graphql_query` și citește `descriptionHtml` + metafield-urile `custom.beneficii_cheie`, `custom.despre_produs`, `custom.ingrediente`, `custom.detalii_produs`, `featuredImage.url`. Alternativ: `curl -s https://primesupplements.ro/products/<handle>.js` și pagina publică. NU chema nicio mutație.
- Fapte despre magazin (livrare, plată, retur, magazin fizic, parteneriate): DOAR ce scrie azi pe `https://primesupplements.ro/pages/pentru-asistenti-ai`, `/pages/despre-noi` și în politicile live (`/policies/shipping-policy`, `/policies/refund-policy`). Dacă două pagini se contrazic, nu folosi informația și notează în raport.
- Articolele existente (pentru linkuri și related): `articles(first:5, query:"handle:<handle>") { handle title summary image { url } }`. Verifică fiecare link intern cu `curl -s -o /dev/null -w "%{http_code}"` (200).
- Surse: întâi biblioteca verificată `../SURSE-PUBMED.md`. Un studiu care nu e acolo se folosește doar după `curl "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=<PMID>&retmode=json"` + citirea rezumatului (`efetch ... rettype=abstract`). Scrie în comentariul din capul build-ului PMID-urile verificate azi. Nicio cifră din memorie.
- Ghidul complet: `../GHID-REDACTIONAL.md` (citește secțiunile despre structură, linkuri și mențiuni).

## Unelte
- La primul Bash / Write din sesiune, un hook („Fact-Forcing Gate”) cere să scrii întâi două–patru rânduri cu ce faci și de ce; scrie-le și repetă apelul.
- Nu există Python pe PC; folosește node și curl.

## Raportul tău final (scurt)
Pentru fiecare articol: handle, titlu, linia de control de la build, produsele și linkurile folosite, PMID-urile, orice fapt pe care nu l-ai putut verifica sau contradicție găsită pe site. Nu face commit.
