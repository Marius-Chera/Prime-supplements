# Audit complet pe toate produsele – Google, SEO, AI, Merchant Center (17.12.2026)

Cererea lui Marius (17.12): „fa o analiza foarte exacta pe site la absolut orice produs sa aiba scoruri 100/100 la absolut tot ce este necesar sa ne ajute in cautari google, SEO, cautari organice, cautari AI, merchant center, absolut absolut tot! si apoi identifica problemele si da sugestii de fixare”.

**Doar citire. Nu s-a modificat nimic** în Shopify, temă, Merchant Center sau Search Console.

## Ce am verificat

| Sursă | Ce am citit |
|---|---|
| Site-ul live, **235 de produse** publice (toate) | Paginile întregi, pe fiecare: ~45 de verificări (vezi lista de mai jos). Scripturi: `audit-produse.mjs` și `scor-toate.mjs` |
| Scorul oficial „Scor Prime” (Prime Vizibilitate) | SEO din 100 și AI din 100 pe fiecare produs, cu aceleași reguli ca aplicația (`scripts/scor-produs/scor-produs.mjs`). Rezultatele sunt în `date/scor-curat.ndjson` |
| Shopify Admin | Categoria Google/Shopify, canalele de vânzare (Google, Facebook), recenziile, stocul și eticheta Merchant (`custom_label_0`) |
| Merchant Center 5540809866 (contul cu feed-ul Simprosys) | Starea produselor, problemele, calitatea magazinului, sugestiile |
| Search Console | Product snippets, Merchant listings, lista paginilor indexate (produs cu produs) |

Verificările pe fiecare produs:
- **Google tehnic:** răspuns 200, canonical, noindex, sitemap, `lang`, caractere speciale în adresă, JSON-LD valid, mărimea paginii.
- **SEO pe pagină:** title 30–65 de caractere, unic; meta description 110–170, unică; un singur H1; og:image; descriere ≥ 300 de cuvinte (≥ 150 la haine); descrieri dublate.
- **Imagini:** număr, alt text, dimensiune ≥ 800 px, prima poză pătrată.
- **Date structurate:** Product (name, image, description, brand, offers), oferta pe fiecare variantă cu preț, stoc, GTIN, livrare și retur; preț și stoc identice cu magazinul; ProductGroup la variante; BreadcrumbList; FAQPage acolo unde sunt întrebări.
- **Merchant:** GTIN/EAN valid, cod de bare, preț pe unitate, greutate, preț vechi tăiat, stoc, titlu ≤ 150, categorie, canalul Google.
- **AI/GEO:** cifre concrete, doză, ingrediente, „Pe scurt”, întrebări frecvente, link spre ghid, roboții AI lăsați să citească (OpenAI, Google, Bing, Perplexity, Claude), recenzii.

## Pe scurt

**Baza e foarte bună.** Pe partea de text, SEO și AI, aproape toate paginile sunt deja la 100/100:
- **Scorul oficial:** pe toate cele **247 de produse publice** (17.12, inclusiv MNX-urile noi), cu scriptul oficial „Scor Prime”: **225 au 100/100 SEO + AI**, 243 au AI 100 și 225 au SEO 100. Cele **22 sub 100** au doar trei motive: (a) **text prea scurt** pe 16 produse (cele 12 băuturi Frutilu, Instant Oat Cream, unt de caju, scorțișoară, taurină: SEO 91,9–92,1); (b) **FAQ fără FAQPage** pe 4 produse (Combat Pro, Combat Pro 2.0, Emperor Mass, Creatine Ready to Go: 97,4 / 96), vezi punctul 7; (c) **meta de 108 caractere** la pachetul de imunitate (93,1) și **card-cadou** (70,3, punctat ca supliment: n-are ingrediente sau doză, e normal). Toate trei se pot repara în texte, fără temă.
- **Merchant Center:** 438 de produse aprobate, **0 respinse, 0 limitate, 0 de rezolvat**. Calitatea magazinului e „Excelent”.
- **Date structurate:** pe toate produsele există Product + Offer, cu prețul și stocul identice cu magazinul (0 diferențe), plus GTIN, livrare (20 lei, 0 lei de la 300 lei, corect), retur 14 zile, BreadcrumbList și FAQ.
- **Imagini:** toate pozele au alt text.
- **Tehnic:** toate paginile sunt indexabile, cu canonical corect și în sitemap (în afara celor 2 produse puse azi). Roboții AI au acces, iar `llms.txt` există.
- **Conținut:** title și meta sunt în limite pe 234 din 235 de produse.

**„100/100 la absolut tot” nu se poate atinge doar din texte.** Ce mai lipsește nu ține de cuvinte. Același răspuns l-am dat și pe 28.11 (`ISTORIC-DISCUTII.md`):
1. **Recenzii reale:** 168 de produse nu au niciuna, iar alte 44 au sub 5.
2. **Poze:** 69 de suplimente și alimente au doar 1–3 poze, deci Google Shopping primește o singură imagine.
3. **Indexarea pachetelor:** 24 din 40 de pachete nu sunt în Google.
4. **Câteva reparații în temă:** breadcrumb, ProductGroup, FAQPage.

## Problemele, în ordinea impactului, cu reparația

### 1. 24 din 40 de pachete nu sunt indexate în Google (și nici 2 pantaloni scurți MNX)
**Ce am găsit:** Search Console are indexate 207 din cele 235 de produse. Lipsesc:
- **24 de pachete:** pachet-incepator…, antrenament-seara…, cura-omega-3…, sanatate-zilnica…, definire…, dieta…, antrenament-lung…, anduranta…, recuperare-glutamina-kyowa-magneziu, trio-crema-de-orez-caramel-artar-afine, mic-dejun-prime-whey-1kg…, masa-plus…, duo-creatina…, forta-premium…, duo-prime-whey-1kg/2kg, energie-inainte-de-sala…, masa-musculara…, mix-9-batoane…, daily-fit…, pre-workout-power…, starter-forta…, nac-zinc, duo-capsule-thermo-core-water-out;
- **2 pantaloni scurți:** `mnx-golden-era-cotton-shorts-rosewood`, `mnx-shorts-golden-era-2-0-red`;
- **2 produse noi de azi:** card cadou, shaker Frutilu.

În index au rămas în schimb 5 adrese vechi de pachete (de ex. `pachet-mix-9-batoane-proteice`), care acum fac redirect 301 spre cele noi. Google încă nu a trecut la adresele noi.

**De ce contează:** un pachet neindexat nu apare nici în căutare, nici în AI Overviews. Pachetele sunt și singurele pagini fără categorie Shopify (19) și fără colecție în breadcrumb (39).

**17.12:** cele 7 pachete făcute cu aplicația Shopify Bundles (Duo Capsule Thermo Core + Water Out, Trio cremă de orez 3 arome, Rutina zilnică, Mic dejun 2 kg, cele 2 seturi Hammer, Recuperare EAA) sunt doar pe site și Shop. Canalele Google & YouTube și Facebook & Instagram le refuză („does not support variant-fixed bundles”). E o limită Shopify, nu o setare greșită. Merchant Center primește produsele prin Simprosys, nu prin acest canal.

**Cereri de indexare GSC (17 și 19.12, contact@):**
- **17.12, cerute:** Duo Prime Whey 1 kg, Duo Prime Whey 2 kg, Începător, Starter forță, Masă musculară, Pre-workout power, Duo creatină 2×300 g, Energie înainte de sală, Masă plus, Sănătate zilnică.
- **19.12, cerute:** Mic dejun cu cremă de ovăz, Daily Fit, Definire, Cura Omega-3, Antrenament de seară, Trio cremă de orez caramel/arțar/afine, Recuperare glutamină, Antrenament lung, Anduranță, Dietă.
- **Deja indexate:** Mix 9 batoane, Forță premium.
- **Rămase 9, pe 20.12, sarcina programată `prime-gsc-cereri-indexare-20-12`:** NAC + Zinc, Duo capsule, card cadou, shaker Frutilu, cele 2 MNX, nattokinaza 60, cele 2 tricouri. Cota zilnică e de ~10 cereri.

**Reparația:**
- (a) „Solicită indexarea” în GSC pentru cele 10 pachete cu cele mai multe vânzări (10 pe zi e limita GSC). Eu pot pregăti lista, iar cererea se face din contact@.
- (b) Linkuri interne spre pachete din paginile produselor componente (secțiunea „Cumpără în pachet”, dacă tema o are) și din colecția Reduceri.
- (c) Categoria Shopify pe cele 19 pachete fără categorie: aceeași categorie ca produsul principal (ex. „Protein Supplements”). E o schimbare de date care nu atinge prețul sau stocul.

### 2. ✅ REZOLVAT 17.12: breadcrumb-ul a 27 de produse trecea prin colecția „Christmas Sale”
> **Făcut 17.12.2026:** snippet-ul `snippets/schema-breadcrumb-enhanced.liquid` alege acum colecția dintr-o listă fixă de colecții reale, în ordinea priorității (Proteine whey, Creatină, Cremă de orez, Batoane, Frutilu, Arzătoare, Shoturi, Pre-workout, Intra-workout, Aminoacizi, Vitamine și Minerale, Prime Health, Alimente, Accesorii, Haine MNX, Haine, Suplimente de sală). Pachetele primesc „Reduceri – Pachete Prime”. Copia „Prime – breadcrumb fără Christmas Sale (17.12)” (194694152567) a fost verificată pe 37 de produse și **publicată de Marius pe 17.12**. Pe live am verificat Omega-3, Creapure, Combat Pro, Cardio Calm și un pachet. Fișierul e în `tema/`, iar verificarea în `tema/verifica-breadcrumb.mjs`.

**Ce am găsit:** la creatina Creapure, Daily Vitamin, D3+K2, magneziu bisglicinat, Omega-3, Nitrox și alte 21 de produse, schema BreadcrumbList arată „Pagina principală → Christmas Sale → produs”. Tema ia prima colecție a produsului.

**De ce contează:** Google afișează breadcrumb-ul în rezultate („primesupplements.ro › Christmas Sale”). După 27.12, dacă colecția se închide sau se golește, breadcrumb-ul trimite spre o pagină goală sau spre un redirect. Le arată și motoarelor AI o categorie sezonieră în loc de cea reală (Creatină, Vitamine).

**Reparația (temă, pe o copie nepublicată):** în snippet-ul breadcrumb se sar colecțiile sezoniere (`christmas`, `sale`, `reduceri`, `black-friday`, `oferte`). Se alege colecția principală a tipului de produs, sau un metafield `custom.colectie_principala` dacă vrei control exact. **De preferat înainte de 21.12**, când începe campania.

### 3. Recenzii: 168 de produse fără nicio recenzie, 44 cu sub 5
**Ce am găsit:**
- **Fără recenzii:** 9 suplimente (silimarină, spirulină, turmeric, BCAA, L-carnitină, citrat de magneziu, Fat Burning Booster, scorțișoară, baton ciocolată și fructe de pădure), Instant Oat Cream, toate băuturile Frutilu în afară de 2, toate cele 40 de pachete și 101 haine și accesorii.
- **În Search Console:** „Missing field aggregateRating / review” pe 30 de produse.

**De ce contează:** stelele apar în Google și în Shopping și cresc CTR-ul. Recenziile sunt semnalul de încredere cu cea mai mare greutate pentru ChatGPT și Gemini când recomandă un magazin. În scorul de site din Prime Vizibilitate sunt 5 puncte, care nu se pot lua altfel.

**Reparația:**
- **Corectură 17.12:** fluxul Judge.me **merge din 24.11** (`recenzii/10-RAPORT-EXTENSIE-JUDGEME-2026-11-24.md`, rularea 3: cerere la 10 zile după expediere, memento la 7 zile, cupon 12 %). De atunci vin 4–15 recenzii pe săptămână (`recenzii/SAPTAMANAL-*.md`). Rămân doar textele din `recenzii/13-TEXT-EXTENSIE-AUDIT-PUNCTUL-1-2026-12-10.md` (3 corecturi de text, 8 răspunsuri). Fraza veche: fluxul de cerere de recenzie **e deja aprobat de pe 16.11** (`recenzii/`, E1 + E2) și așteaptă doar rularea textului pentru extensie (configurare + test la Marius și Adelina). Asta e pasul cu cel mai mare câștig din tot raportul.
- **Fără recenzii inventate:** regula din 23.10 și Legea 363/2007 rămân valabile.
- **19.12:** am verificat pe fluxul public Judge.me. Niciun răspuns nu e publicat încă. Textele pentru extensie au fost actualizate (3 corecturi + 9 răspunsuri) în `recenzii/14-TEXT-EXTENSIE-RECENZII-2026-12-19.md`.

### 4. Poze: 69 de suplimente și alimente au doar 1–3 imagini
> **În lucru din 17.12:** Marius a cerut ca pozele să fie completate. Unde avem, se folosesc pozele noastre, iar unde nu, se generează (OpenArt / Gemini). Lucrul se face într-o sesiune separată, pe lista din `PRODUSE-FARA-POZE-SUFICIENTE.md`: 68 de suplimente și alimente; card-cadou nu intră.

**Ce am găsit:** au **o singură poză** magneziu bisglicinat, D3+K2, Omega-3, Q10, vitamina C, zinc, NAC, taurină, L-carnitină, colagen, Ashwagandha, Bergamot, silimarină, spirulină, turmeric, Glycerol, nattokinază, toate cele 7 creme de orez, toate cele 18 Frutilu, unt de caju, scorțișoară, Cardio Calm și Testo Revive. Au 2 poze Creapure, Emperor Mass, untul de arahide și cel de migdale, Thermo Core, Water Out capsule și batoanele.
Pagina vizuală are poze în metafield-uri, dar **Google Shopping, Google Images și AI văd doar media produsului**.

**Reparația:** pe fiecare produs, 3 poze noi în media produsului:
1. eticheta din spate sau tabelul nutrițional, fotografiat;
2. porția (capsula sau lingura în mână, shake-ul);
3. o poză din ședință cu oamenii noștri.

Sursa: întâi `D:\Prime Supplements` și `POZE-PRODUSE.md`, prin reutilizare, după regulile din 25.11 și 1.12. Ordinea: produsele din reclame (crema de orez, Prime Whey, creatină), apoi top vânzări.

### 5. ✅ REZOLVAT 17.12: preț pe unitate lipsă la 52 de suplimente și alimente
> **Făcut 17.12.2026:** setat pe 51 de produse, cu cantitatea netă din titlu: Frutilu 10 g, set 180 g, pulberi 500 g / 660 g / 1 kg (la 100 g), tincturi, colagen și shoturi (la 100 ml), capsule și plicuri pe bucată (ITEM). Prețul, stocul și statusul n-au fost atinse. **Nattokinaza:** Marius a confirmat pe 17.12 că are 60 de capsule. Prețul pe unitate e pus (0,80 lei/capsulă), iar adresa paginii e acum `enzima-nattokinaza-60-caps`, cu redirect 301 de la cea veche. Am schimbat și linkurile din cele 3 articole despre nattokinază, nota din pagina vizuală și cheile din eMAG, portofoliul B2B, catalogul Medicinas și calendarul de articole. Scor: SEO 100 / AI 100.
**Ce am găsit:** câmpul Shopify „preț unitar” (`unitPriceMeasurement`) e gol la 52 de produse: toate Frutilu, vitaminele, mineralele, pre-workout-urile, Omega-3, colagenul, Cardio Calm, Testo Revive. E pus la creatină (29.11), Prime Whey și cremele de orez.

**De ce contează:**
- Google îl afișează în Shopping („12,50 lei / 100 g”) și îl preia în feed ca `unit_pricing_measure`.
- Pentru alimentele vândute la greutate, prețul pe unitate e și obligație de afișare (Directiva 98/6/CE).

**Reparația:** pe fiecare variantă, cantitatea netă (g sau ml) și unitatea de referință (100 g / 1 kg / 100 ml). Capsulele pot rămâne fără, dacă Shopify nu acceptă „bucată” ca unitate. Nu atinge prețul.

### 6. Coduri de bare greșite sau de verificat (Merchant)
- **Prime Whey Go, cutiile Toffee Chocolate și Chocolate Coconut:** codul are **12 cifre** (`642176606343`, `642176606347`). Lipsește o cifră din EAN-13; celelalte cutii au 13 (`6421766063407` …). Trebuie citit de pe cutie și corectat în Shopify (SKU = EAN, regula din 9.11).
- **Coduri care încep cu 400… pe suplimente:** plicurile Whey Go (7 coduri `40020266000…`), Pure Isolate White Chocolate Raspberry (`4009902541495`) și Water Out 120 capsule (`4005156827835`). La haine 400… e codul nostru intern, iar aici nu se știe. Dacă pe ambalaj e alt EAN, se corectează. Dacă e chiar codul de pe ambalaj, rămâne.
- **Haine MNX (112 produse) fără cod de bare:** Merchant le acceptă (0 respinse). Dacă etichetele MNX au EAN, adăugarea lor ajută potrivirea în Shopping; dacă nu au, rămân așa.

### 7. ✅ GATA DE PUBLICAT 17.12: FAQPage lipsă pe 4 produse care au întrebări pe pagină
> **Făcut 17.12.2026:** întrebările nu s-au mutat. `snippets/schema-faq-auto.liquid` le citește acum direct din tabul produsului (`custom.seo_produs`), inclusiv întrebările H4 și răspunsurile de pe același rând. Copia **„Prime – FAQ din tab la 4 produse (17.12)” (194695037303)** a fost verificată: Combat Pro 6 întrebări, Combat Pro 2.0 7, Emperor Mass 6, Creatine RTG 3, iar produsele de control au rămas neschimbate. **O publică Marius.** Fișierul e în `tema/schema-faq-auto.liquid`.
`combat-pro`, `combat-pro-2-0-660g-30-serv`, `emperor-mass_3000g`, `creatine-ready-to-go-plicuri-prime-supplements`. Aici întrebările sunt scrise în descriere („Întrebări frecvente despre Combat Pro”, H3 + paragrafe), nu în câmpul de întrebări din care tema construiește schema FAQPage.

**Reparația:** mut întrebările în metafield-ul de FAQ folosit la celelalte produse. Textul rămâne același și scorul se verifică după mutare.

### 8. Variante fără ProductGroup (143 de produse) + avertismentul „validFrom” din GSC
- **Ce am găsit:** produsele cu arome, mărimi sau gramaje apar ca un Product cu mai multe oferte, nu ca ProductGroup cu `hasVariant` / `variesBy`. Tot aici, Search Console arată „Missing field validFrom (in offers)” pe toate cele 77 de produse din raportul Merchant listings. E doar avertisment, nu eroare.
- **De ce contează:** e marcajul recomandat de Google pentru variante. Fiecare aromă sau mărime poate apărea separat, cu poza și prețul ei, în rezultatele de cumpărături.
- **17.12:** `validFrom` adăugat la fiecare ofertă (data publicării produsului) în copia **„Prime – validFrom în schema produselor (17.12)” (194695397751)**, făcută din tema live. JSON-ul e valid pe 6 produse testate, iar FAQ-ul a rămas. **O publică Marius.** Fișier: `tema/schema-product-enhanced.liquid`.
- **ProductGroup, amânat:** schema Prime (`scripts/scor-produs`) numără fiecare `Product` și marchează „Product ×N” ca dublură. Un ProductGroup cu `hasVariant` ar coborî scorul pe 143 de produse. Se face doar împreună cu modificarea scorului (și în Prime Vizibilitate), cu test în Rich Results.
- **Reparația propusă inițial:** o singură schimbare în snippet-ul de schema al temei (ProductGroup + `variesBy` aromă/mărime/culoare + `validFrom` la ofertele cu preț redus), pe o copie nepublicată, testată în Rich Results Test. Subiectul e deja în planul vechi (`SCHEMA-18`), unde era legat de comasarea culorilor MNX. Partea de schema se poate face separat, fără redirecturi.

### 9. ✅ REZOLVAT 17.12: descrieri sub prag (24 de produse)
> **Făcut 17.12.2026:** cele 16 produse sub pragul scorului oficial au acum 354–442 de cuvinte. La final au primit secțiunea „Pe scurt despre …”, cu 4 subtitluri, scrisă doar din datele de pe pagină și de pe etichetă. Nu am pus întrebări, pentru că produsele au deja tabul „Întrebări frecvente”. Cele 7 pachete trec pragul pentru tipul lor (150 de cuvinte). Backup: `descrieri-vechi/`; textele noi: `descrieri-noi/`. **Rescor oficial (17.12, unul câte unul): toate 16 + pachetul de imunitate au SEO 100 / AI 100** (`descrieri-noi/rescor-2026-12-17.txt`).
Toate cele 13 Frutilu (236–296 de cuvinte), Instant Oat Cream (228), unt de caju (288), scorțișoară (277), taurină (299) și 7 pachete. Descrierea merge și în feed-ul Merchant. Sunt aproape de prag, deci ajung 1–2 paragrafe din datele reale: porție, cum se folosește, întrebări.

### 10. „Preț vechi” egal cu prețul actual pe 24 de produse
Prime Whey 1 kg și 2 kg, Daily Vitamin, zinc, vitamina C, taurină, L-carnitină, crom, Thermo Core, Water Out, Nitrox și altele au `compare_at_price` = preț. Pe site nu apare tăiat, iar Google îl ignoră, deci nu strică nimic. E însă un câmp de preț care poate porni din greșeală o „reducere”. Îl golesc doar cu „da”, după Christmas Sale, ca să nu încurce prețurile campaniei.

### 11. Categorii Shopify (merg în feed ca categorie Google)
> **Făcut 17.12.2026:** categoria pe cele 19 pachete (cea a produsului principal; pachetul de dietă pe „Vitamins & Supplements”, nu „Weight Loss”) și „T-Shirts” pe cele 2 tricouri. Water Out a rămas neatins, pentru că e decizia ta.
- 19 pachete fără categorie (vezi 1c).
- 2 tricouri Prime pe „Uncategorized”: `tricou-gym-supradimensionat-lejer-burgundy-prime`, `…-roz-pastel-prime` → „T-Shirts”.
- ✅ 17.12: **categoria Google a lui Water Out (ambele) e acum „Herbal Supplements”**. Tipul de produs („Arzătoare de grăsimi”, care mută produsul în colecții) a rămas neatins: îl decide Marius.
- **Water Out 500 ml și 120 capsule:** tip „Arzătoare de grăsimi” și categoria „Weight Loss Supplements”. E un diuretic din plante cu aviz IBA, iar regula din 29.11 spune **fără slăbire**. Le-aș trece pe tipul „Suplimente din plante” și categoria „Herbal Supplements”. Atenție: tipul de produs mută produsul și în colecțiile automate. **De confirmat de tine.**
- Q10, nattokinaza și NAC au categoria generală „Vitamins & Supplements”. Merge, dar se poate mai exact.
  - ✅ 19.12: NAC are acum „Amino Acids > Single Amino Acid Supplements”. Pentru Q10 și nattokinază Shopify nu are o categorie mai exactă, deci rămân pe cea generală.
  - ✅ 19.12, legat de decizia despre Water Out: colecția „Arzătoare de grăsimi” nu-l mai prezintă pe Water Out în descriere, în textul-ghid, în titlu sau în meta. Descrierea Water Out nu mai trimite spre arzătoare. În pachetul Duo am corectat ingredientele greșite (urzică, capsaicină) și răspunsul la „în aceeași zi?”, după etichete. Vezi `continuare-2026-12-19/README.md`.

### 12. Mărunțișuri tehnice
- ✅ 17.12: adresele schimbate în `barbati`, cu redirect 301 verificat. 2 tricouri aveau „ț” în adresă (`tricou-sala-oversized-barbați-prime-galben-pastel`, `…-turcoaz-intense`). Merg, dar adresa devine `barba%C8%9Bi` când e distribuită. Le schimbăm în `barbati` cu redirect 301 automat.
- ✅ (17.12: 159 de caractere) 1 pachet cu meta description de 108 caractere (`pachet-imunitate-iarna-vitamina-c-zinc-d3-k2`; ținta 110–170).
- 4 poze sub 800 px: câte una la Prime Whey 1 kg, Nitrox, Water Out capsule și maiou stringer alb.
  - ✅ 19.12: 3 din 4 au fost refăcute la rezoluție dublă și înlocuite pe loc. Tabelul Water Out are acum 974×1861, tabelul Nitrox 1466×1833 („Cianocobalamină” corectat), iar ghidul de mărimi al maioului 2184×850 (fără asteriscurile vizibile). A rămas tabelul Prime Whey 1 kg: scrie „15 porții” și e tăiat la leucină. **Scos din galerie pe 19.12** (Marius: „Da, scoate-l”), pentru că eticheta reală e deja fotografiată la 2000 px. Fișierul rămâne în Files. Detalii: `continuare-2026-12-19/README.md`.
- **Card cadou (nou):** scor SEO 70 (pentru un card cadou nu se aplică ingrediente sau doză, deci e normal) și neindexat încă. De verificat să nu intre în feed-ul Google Shopping ca produs fizic.
- Fără stoc (doar raportez, stocul vine din Oblio): Q10, Frutilu Pineapple și Lemon-Lime, unt de caju, batoanele căpșuni și ciocolată-fructe de pădure, pachetul de 9 batoane.

### 13. Merchant Center – ce mai e de făcut
- **Cheia de acces (passkey):** banner-ul e tot acolo, deci o creează titularul contului.
- **„1 produs găsit pe site, netrimis în feed”:** probabil unul dintre cele noi de azi; Simprosys îl preia la sincronizare.
- **Calitatea magazinului:** costul de expediere și fereastra de retur au calificativul „Bună”, nu „Excelent”. Google compară cu proteinhouse.ro și i-nutrition.ro: 11 lei, 2,5 zile. Pragul de livrare gratuită de 300 lei e decizia ta din 25.11, deci nu propun schimbarea lui.
- ✅ **19.12: contul 5079310416 a fost ÎNCHIS** (Marius: „Da, închide-l”). Merchant-ul cu feed-ul (5540809866) merge normal: 469 de produse.
- **19.12, verificat (doar citire):** contul 5079310416 are un singur utilizator, primesupplementsro@gmail.com (Admin). 3 produse „Limited”, site neverificat, 18 clicuri gratuite în ultimele 28 de zile. **Servicii legate:** WooCommerce (vechiul site, deci contul e de dinainte de Shopify, de la cine a făcut site-ul vechi), **Google Ads 124-481-7180** (un cont vechi, NU cel activ, 819-012-5727), profilul de firmă „Magazin Suplimente - PrimeStore” și Google Analytics 401252334. Marius a spus pe 17.12 (în sesiunea de poze) că l-au făcut probabil Cleverly sau Benjamin. **Nu l-am închis:** închiderea taie și legăturile cu profilul de firmă și cu Analytics, deci o face Marius după ce verifică (Settings → Account → Close account). Merchant-ul cu feed-ul (5540809866) nu e atins.
- **Cont Merchant în plus:** pe profilul Chrome implicit există al doilea cont „Prime Supplements” (**5079310416**), cu site nerevendicat și 3 produse incomplete. Nu e contul cu feed-ul și nu l-am atins. De lămurit cine l-a creat (Shopify Google & YouTube? reclame?), apoi închis, ca să nu încurce.
- **Clicuri în 28 de zile:** 2,11 K, −33 % față de perioada cu Black Friday. Aceeași scădere apare în GSC, pe căutările după marcă (`google/GSC-SI-CLARITY-2026-12-17.md`).

## Ce NU e problemă (verificat, ca să nu se repete munca)
- Title și meta: în limite și unice (cu excepția celor de mai sus).
- Alt text: pe toate pozele.
- Canonical și noindex: corecte. Sitemap: toate, în afara celor 2 de azi.
- Schema:
  - prețul și disponibilitatea sunt identice cu magazinul pe toate variantele;
  - livrarea e corectă (20 lei, gratuit peste 300 lei);
  - returul e de 14 zile;
  - GTIN valid pe toate suplimentele, în afara celor de la punctul 6.
- Conținut AI: „Pe scurt”, doze, ingrediente, cifre, întrebări și link spre ghid pe toate suplimentele și alimentele.
- Roboții AI: acces pe toate produsele.
- Viteză (Clarity, 17.12): LCP 1,4 s, CLS 0,001, „bune”. HTML-ul paginilor de produs are ~470 KB (median), mare, dar sub prag.

## Ordinea propusă (fiecare doar cu „da”)
| # | Ce | Cine | Câștig |
|---|---|---|---|
| 1 | ✅ Fluxul de cerere de recenzie merge din 24.11 (corectat 17.12); rămân textele din `recenzii/13-…` | Marius, cu textul pentru extensie | stele + încredere AI pe tot catalogul |
| 2 | ✅ Breadcrumb fără colecțiile sezoniere (publicat de Marius 17.12) | făcut | – |
| 3 | ✅ Cereri de indexare GSC pentru 10 pachete (17.12) + categoria Shopify pe 19 pachete + 2 tricouri | Claude (date) / contact@ (GSC) | 24 de pagini noi în Google |
| 4 | Coduri de bare Whey Go (2 cutii) + verificarea codurilor 400… pe ambalaj | Marius citește codurile, Claude le corectează | Merchant curat |
| 5 | ✅ FAQPage din tab la 4 produse: copia 194695037303, **de publicat de Marius** | Claude / Marius publică | FAQPage pe 4 pagini |
| 6 | ✅ Preț pe unitate la 51 de produse (17.12; nattokinaza de verificat) | făcut | Shopping + conformitate |
| 7 | Poze noi pe cele 68 de suplimente și alimente (în lucru din 17.12, sesiune separată, cerut de Marius) | Claude | Shopping, Google Images, AI |
| 8 | ✅ validFrom: tema „Prime – validFrom în schema produselor (17.12)” (194695397751), de publicat de Marius; ProductGroup amânat (vezi §8) | Claude, Marius publică | variante în Shopping |
| 9 | ✅ Descrieri la 16 produse + categoria pe 19 pachete și 2 tricouri (17.12); Water Out recategorisit rămâne | Claude, Water Out cu acordul tău | prag atins + conformitate |
| 10 | ✅ adrese cu „ț” (17.12); preț vechi egal: sarcină programată pe 28.12, 10:00; cont Merchant în plus rămâne la Marius | Claude / Marius | ordine |

## Fișiere
- `ANEXA-PE-PRODUS.md` și `.csv`: fiecare produs cu scorul SEO/AI, recenziile, pozele, numărul de cuvinte și toate problemele lui.
- `date/audit.json` și `audit.csv`: rezultatul brut al auditului (2.137 de constatări, inclusiv cele informative).
- `date/scor-curat.ndjson`: scorul oficial pe fiecare produs. `date/admin-shopify-2026-12-17.json`: Admin, Merchant, GSC.
- Scripturi: `audit-produse.mjs` (audit), `scor-toate.mjs` (scorul oficial, cu reluare la limitarea 429 a Shopify), `build-anexa.mjs` (anexa).
