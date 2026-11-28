# „Vizibilitate Prime AI” – propunere de arhitectură, costuri și întrebări (28.11.2026)

Cererea lui Marius (28.11, brief lung): o aplicație care crește și măsoară cât de des Prime Supplements e recomandat și citat de ChatGPT, Gemini, Google AI Mode, Perplexity și Copilot. Are 6 module (A Radar, B Audit, C Produse, D Conținut, E Semnale externe, F Atribuire) și 4 faze, cu OK-ul lui la fiecare fază.

Acesta e **pasul 1 din „Cum lucrăm”**: întrebări, arhitectură, costuri. **Nu s-a scris cod.** Se așteaptă OK-ul lui Marius.

## 1. Ce există deja (aplicația Prime Vizibilitate, Worker `prime-indexare`, LIVE din 16.11)

| Cerere | Ce există | Ce lipsește |
|---|---|---|
| A – Radar | `src/m/aipanel.ts`: 20 de întrebări, Gemini (Google Search grounding) + ChatGPT (Responses API cu `web_search`), săptămânal, numără 7 mărci, semnalează confuzia PRIME/QNT, istoric pe 52 de săptămâni | banca de 150–300 de întrebări pe categorii, editabilă; 2–3 repetări; Perplexity; poziția, linkul nostru, URL-urile citate, sentimentul, informațiile greșite; Scorul AI și share of voice; plafonul de cost |
| B – Audit | `onpage.ts`, `sanatate.ts`, `scor.ts` (schema Product/Offer/stele, firma, H1, linkuri rupte, redirecturi, CrUX, scorul Prime 93,0); `indexare.ts` (Bing URL Submission, zilnic); `gsc.ts` (Search Console) | test cu user-agent-ul fiecărui robot AI; schema dublată; Merchant API (citire); verificarea llms.txt |
| C – Produse | nimic în aplicație. Există validatorul de mențiuni `pagina-produs-vizuala/scripts/valideaza-pagina-vizuala.mjs` + `mentiuni-autorizate.json` | tot modulul |
| D – Conținut | rutina zilnică de blog (cloud, cu surse PubMed), rescrierile pe loturi, `/pages/pentru-asistenti-ai` | legătura Radar → „întrebări la care lipsim” → brief → draft nepublicat; textele pentru Knowledge Base |
| E – Semnale | planul de după 1.12 (pașii 15–18), Trustpilot, SupliScout, Compari | lista generată din Radar (domeniile citate cel mai des) + drafturi |
| F – Atribuire | `raport.ts` (raportul de luni) | vizitele și comenzile din AI. Datele din 28.11: ChatGPT organic crește de la 8 vizite (mai) la 49 (noiembrie); Claude 0; Perplexity 1 |

**Recomandare: modul nou în aceeași aplicație** (tab-ul „Vizibilitate AI”), nu un proiect nou. Refolosim autentificarea din admin, cheile criptate, planificatorul la 5 minute, alertele și raportul de luni.

## 2. Arhitectura propusă
- **Unde rulează:** Cloudflare Worker `prime-indexare`, pe contul Cloudflare Prime, care e deja pe Workers Paid (5 USD/lună, plătit deja). Brief-ul cere „local întâi, apoi hosting ieftin”. Propun **dezvoltare locală cu `wrangler dev`** (bază de date locală, fără efect pe site), iar fiecare fază se publică pe Worker-ul existent abia după OK. Hosting nou nu e nevoie, deci costul suplimentar e 0.
- **Date:** acum totul e în KV. Pentru Radar (mii de răspunsuri pe lună, filtre, trend) propun o **bază D1 nouă `prime-vizibilitate-ai`**. Tabele: `intrebari` (text, categorie, activă, prioritate), `rulari`, `raspunsuri` (motor, repetare, text, poziție, link, sentiment), `citari` (URL, domeniu), `mentiuni` (marcă, poziție), `fapte_gresite`, `costuri`, `propuneri_produs` (vechi/nou/stare/backup), `drafturi`. KV rămâne pentru chei și setări.
- **Motoare Radar:** OpenAI Responses + `web_search`, Gemini + `google_search`, Perplexity Sonar (opțional). Copilot și AI Mode nu au API, deci rămân în panelul manual lunar (`/search`, următorul pe 13.12). Pentru ele, Radar le estimează prin Bing (citările AI din Bing Webmaster) și prin Gemini.
- **Analiza răspunsului:** o regulă fixă (regex pe mărci și pe domeniul nostru), pentru poziție și link. Un model ieftin (Gemini Flash) extrage sentimentul și faptele despre noi, care se compară automat cu **o fișă de adevăr** (preț, livrare 20 lei / gratuit peste 300, retur 14 zile, contact, adresă). Ce nu se potrivește intră la „Informații greșite”.
- **Scorul Vizibilitate AI (0–100):** media ponderată pe întrebări: 1 dacă suntem recomandați cu link, 0,6 recomandați fără link, 0,3 doar citați ca sursă, 0 absenți. Bonus pentru poziția 1–3. Ponderea mai mare merge la întrebările „unde cumpăr” și „cea mai bună”. Share of voice = mențiunile noastre / mențiunile tuturor mărcilor. Dashboard-ul spune clar: „estimare din API, nu identic cu ce vede un client”.
- **Plafonul de cost:** fiecare apel își trece costul estimat (tokeni + căutări, după prețurile din setări) în `costuri`. Când luna atinge plafonul setat de tine (de ex. 50 USD), rularea se oprește și primești alertă.
- **Modulul C (produse):** citire prin Admin API, propunere generată (Gemini, ieftin), verificatorul de mențiuni refolosit și extins (Reg. 1924/2006 + registrul UE), diff vechi/nou, aprobare pe produs sau în lot. **Backup în D1 înainte de scriere și buton de rollback.** Ce lipsește (valori nutriționale, GTIN, certificări) se marchează „DE COMPLETAT” și intră într-o listă separată.
- **Tema:** JSON-LD și robots.txt.liquid se schimbă doar pe o **copie a temei**. Publicarea o faci tu (Claude nu poate publica teme).
- **Chei:** se pun din pagina Setări a aplicației (criptate, ca acum). Pentru lucrul local: `.dev.vars` (echivalentul `.env` în Cloudflare; e în `.gitignore`) + `.dev.vars.example` + ghid în română pentru fiecare cheie. Cheile le generezi și le lipești tu. Eu nu le cer.
- **Teste:** vitest (există deja `test/`), câte un set pe modul. README în română.

### Permisiunile Shopify (de ce e nevoie de fiecare)
Acum aplicația **nu are niciun scope** (citește doar sitemap-ul public).
- `read_products`: Radar și Audit compară ce spune AI-ul cu prețurile reale; Modulul C citește produsele.
- `write_products`: Modulul C scrie propunerile aprobate (titlu, descriere, SEO, alt, metafields). Fără el, propunerile rămân de copiat manual.
- `read_content` / `write_content`: blogul și paginile (Modulul D salvează drafturi nepublicate; „Despre noi”, FAQ).
- `read_orders`: Modulul F citește sursa comenzilor (referrer/UTM), doar pentru statistici.
- **În plus, necesar:** `read_reports`, ca vizitele pe sursă (chatgpt.com, gemini, perplexity) să vină din ShopifyQL. Fără el vedem doar comenzile, nu și vizitele. **Opțional:** `read_themes` (doar citire), pentru auditul schemei din temă. Scrierea în temă se face pe copie, nu prin aplicație.
- Adăugarea de scopes = acordare de permisiuni în Dev Dashboard. Pașii (Create version + Install) îi faci tu.

## 3. Costuri lunare (estimare; prețurile exacte le verific în documentația actuală înainte de cod)
| Ce | Varianta completă (300 de întrebări × 3 repetări × 3 motoare, săptămânal) | Varianta propusă |
|---|---|---|
| Apeluri pe lună | ~10.800 | ~2.250 (50 de întrebări de bază × 3 repetări săptămânal + 150 prin rotație lunară, 1 repetare; pe 3 motoare) |
| OpenAI (web_search + tokeni gpt-5-mini) | ~100–150 USD | ~20–25 USD |
| Gemini (grounding + tokeni Flash) | ~80–150 USD | ~15–20 USD |
| Perplexity Sonar | ~30–60 USD | ~5–8 USD |
| Analiza răspunsurilor + Modulul C/D (Gemini Flash) | ~3–5 USD | ~2–4 USD |
| Cloudflare (Workers Paid, deja plătit; D1 inclus în cotă) | 0 în plus | 0 în plus |
| **Total** | **~210–360 USD** | **~42–57 USD** → încape în 50 USD cu plafonul de oprire |

**Recalculat pe 28.11, cu prețurile publice citite azi** (tabelul de mai sus e prima estimare, prea mare):
- OpenAI: 10 USD / 1.000 de căutări web + tokenii modelului. Un răspuns poate face 1–3 căutări.
- Gemini 3+: **5.000 de căutări pe lună gratuite**, apoi 14 USD / 1.000. Varianta propusă (~750 de întrebări pe lună, ~1.500–2.250 de căutări) încape în gratuit, deci se plătesc doar tokenii.
- Perplexity Sonar: ~5–14 USD / 1.000 de cereri (după context) + tokeni.

| Pe lună | Varianta propusă (~750 de întrebări × 3 motoare) | Varianta completă (~3.900 × 3) |
|---|---|---|
| ChatGPT | ~11–26 USD | ~50–100 USD |
| Gemini | ~2–5 USD | ~45–60 USD |
| Perplexity | ~5–10 USD | ~25–45 USD |
| Analiza răspunsurilor (Gemini Flash) | ~1–4 USD | ~5–10 USD |
| **Total** | **~20–45 USD (~90–200 lei)** | **~125–215 USD** |

Cei 50 USD sunt plafonul, nu suma cheltuită. Prețurile se reverifică înainte de cod.

Recomand varianta propusă: întrebările importante se repetă săptămânal, iar restul se rotesc lunar. Varianta completă nu aduce de 5 ori mai multă informație.

## 4. Ce din brief e deja lămurit sau nu se poate (ca să nu construim degeaba)
- **IndexNow:** imposibil pe Shopify (fișierul cheie trebuie pus la rădăcina domeniului). E documentat în README-ul `prime-indexare`. Echivalentul care merge deja zilnic e Bing URL Submission API (10.000 de adrese pe zi).
- **Agentic Storefronts / checkout în ChatGPT / UCP:** doar pentru SUA (verificat 13.11, `chatgpt-ads/BUSINESS-HUB-2026-11-13.md`). Catalogul nostru e totuși procesat în Business Hub (243 de produse).
- **/llms.txt:** Shopify îl generează singur. Trebuie verificat dacă poate fi înlocuit din temă. Dacă nu, îl lăsăm, iar faptele stau pe `/pages/pentru-asistenti-ai` (există din 13.11).
- **Regula „SEO pe site după 1.12”:** Faza 1 (audit + radar) e doar citire, deci poate porni oricând. Scrierile din Faza 2 cad oricum după 1.12.
- **Sponsorizarea Dinamo:** confirmată în repo (16.11), deja pe pagina pentru asistenți AI. În repo mai apare și Clubul Rapid București, încă nepublicat. Îl adăugăm?

## 5. Diferențe între brief și ce e în repo (de confirmat)
1. **Magazinul fizic:** în brief scrie Str. Ioan Virgil Ispas nr. 17A, Cisnădie. În repo, aceasta e **adresa firmei** (ANAF, subsolul site-ului). **Magazinul PrimeStore** de pe Google Business (verificat, 4,8/26) e pe **Str. Rahovei 45A, Sibiu**. Pentru LocalBusiness și Bing Places, care e adresa magazinului?
2. **Plata:** brief-ul spune NETOPIA. Din 15.11, NETOPIA e dezactivat și plata cu cardul merge prin **Shopify Payments** (plus Apple Pay / Google Pay), alături de ramburs. Fișa de adevăr folosește varianta nouă.
3. **Merchant Center 5540809866:** în repo feedul vine prin **Simprosys**, nu prin aplicația Google & YouTube. Verific în Faza 1 care din ele alimentează contul.
4. **Autorul:** regula din 26.11 spune fără „nutriționist certificat”. Pentru semnătura articolelor propun: „Marius Chera – în culturism din 2009, locul 2 la Mr. Olympia Amateur Spania 2016, antrenorul a 10 sportivi cu card IFBB Pro”. Brief-ul spune că le completezi tu.

## 6. Întrebările pentru Marius
1. OK pe arhitectură: modul nou în Prime Vizibilitate + D1, dezvoltat local, publicat pe Worker-ul existent după fiecare fază?
2. Bugetul: varianta propusă (~50 USD/lună, cu plafon) sau cea completă (~210–360 USD)?
3. Perplexity: îl vrei de la început? Cere o cheie API plătită (o pui tu).
4. Adresa magazinului fizic (punctul 5.1).
5. Scopes noi: `read_reports` în plus față de lista ta, `read_themes` opțional. Ești de acord?

## 7. Faza 1 (după OK), aproximativ 2–3 sesiuni de lucru
- Banca de ~200 de întrebări în română, pe cele 6 categorii (din panelul de 29, din cele 20 de acum, din Search Console și din subiectele din Business Hub). O vezi și o editezi înainte de prima rulare.
- Radar cu OpenAI + Gemini (+ Perplexity), cu 3 repetări, poziție, link, citări, sentiment, fapte greșite, scor, share of voice, plafon.
- Audit: test cu 10 user-agenți de roboți pe 10 pagini-cheie, schema dublată, Merchant API (citire), robots.
- **Scorul de pornire** + raport. Testele rulate și arătate. Apoi aștept aprobarea pentru Faza 2.

## 8. Răspunsurile lui Marius (28.11, seara)
- **Perplexity: nu** („dacă costă, nu îl punem”). Radar rulează doar cu ChatGPT + Gemini: ~15–35 USD pe lună, plafon 50 USD.
- **Adresa magazinului: lămurită din repo.** Marius a confirmat pe 13.11 că magazinul PrimeStore e pe Str. Rahovei nr. 45A, Sibiu (Piața Rahovei), L–V 10–18, S 10–16. Str. Ioan Virgil Ispas nr. 17A, Cisnădie e **sediul firmei**. În fișa de adevăr și în LocalBusiness intră Rahovei (magazinul), iar Ispas rămâne adresa firmei din Organization.
- **Clubul Rapid București:** apare deja pe `/pages/pentru-asistenti-ai`, lângă CSU Sibiu și Dinamo, din 13.11 (verificat live pe 28.11, RO + EN). Afirmația din §4 („nepublicat”) era greșită: venea dintr-un rând vechi din JURNAL. Intră și în fișa de adevăr a aplicației și în „Despre noi” (pasul 18).
- **`read_reports`:** explicat; se așteaptă răspunsul.
