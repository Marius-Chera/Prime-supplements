# Radar AI – unde ne văd ChatGPT și Gemini mai slabi decât alții (13.12.2026)

Cererea lui Marius: „studiază prin radar în ce subiecte legate de produse ne văd motoarele AI mai inferioare față de alte branduri/magazine”. Doar citire, nimic schimbat pe site.

## Ce am citit

- Baza D1 `prime-vizibilitate-ai`, rundele 1–3 (28.11, 30.11, 7.12). Runda 4 (13.12) e încă în curs și nu are răspunsuri salvate.
- 183 de răspunsuri în care apărem, din care 23 au o secțiune scrisă despre noi cu „puncte slabe / contra / de luat în calcul”.
- Fiecare afirmație am verificat-o cu produsele din Shopify (variante, metafield-urile `custom.ingrediente` și `custom.detalii_produs`).

## A. Afirmații greșite (de reparat)

| # | Ce spun | Cine, de câte ori | Ce e de fapt | Ce putem face |
|---|---|---|---|---|
| A1 | Gama e „de bază”, fără formule complexe; pre-workout-uri puține; Genius e „mai matur” la pre-workout și arzătoare | Gemini, 5 răspunsuri (145, 421, 531, 434 și captura ta) | 5 pre-workout-uri cu 10–18 ingrediente active pe porție; arzătoare: Thermo Core, Fat Burning Booster | Pre-workout: REPARAT pe 13.12 (pagina AI live + `llms.txt` publicat). Arzătoarele nu apar încă în sursele pentru AI |
| A2 | Prime Whey e un „blend concentrat + izolat + hidrolizat”, cu lecitină de soia și stevia | ChatGPT, 4 răspunsuri (49, 147, 420, 519) | Sursa lor e un PDF de pe fitnessshop.cz și recosport.ro: „Prime Whey Protein” de la **Z-Konzept**, alt produs. Al nostru: concentrat din zer, glicină, L-lizină, arome, sucraloză și acesulfam-K; fără soia în listă | Pe pagina AI și în `llms.txt`: „Prime Whey nu este Z-Konzept Prime Whey Protein” + compoziția reală |
| A3 | „Prime Whey” înseamnă de obicei QNT | Gemini, 3 răspunsuri (142, 244, 419) | Confuzia e deja tratată pe pagina AI și în `llms.txt` din 16.11; Gemini o repetă | Doar timp și mai multe pagini externe care spun „Prime Whey de la Prime Supplements” |
| A4 | Livrare gratuită peste 700 lei și plata prin Netopia | ChatGPT, 8 răspunsuri (fapte greșite, 30.11–7.12) | Termenii au fost corectați; AI-ul citește o copie veche | Nimic nou de făcut pe site; de urmărit dacă dispare în runda 4–5 |

## B. Afirmații adevărate sau parțial adevărate (decide Marius)

| # | Ce spun | Cine | Ce văd în magazin | Opțiune |
|---|---|---|---|---|
| B1 | Arome mai puține decât la Genius, MyProtein, Optimum | Gemini (145, 246, 434) | Prime Whey 7 arome, Pure Isolate 7. Față de MyProtein e adevărat. Față de Genius nu am numărat | Marius spune dacă e adevărat față de Genius |
| B2 | Nu publicăm certificate de analiză (COA) pe lot | ChatGPT, 4 răspunsuri (144, 422, 522, 524) | Adevărat: nicio pagină de produs nu are buletin de analiză | Buletine de analiză pe Prime Whey, Pure Isolate și Creapure, fără numele fabricii (regula din CLAUDE.md) |
| B3 | Puține recenzii externe, brand nou (2022) | ambele, des (54, 140, 145, 243, 422, 520) | Trustpilot cu puține recenzii; Google Business 4,8 din 26 | Invitație la recenzie după livrare; vârsta brandului nu se poate schimba, dar contează experiența lui Marius din 2009 |
| B4 | Prețuri „mediu–premium”; Creapure „cu 20–40 % mai scumpă doar pentru nume” | Gemini (145, 413, 421, 520, 574) | E o părere. Studiul nostru de preț e publicat anonim (`cat-costa-proteina-din-zer-romania`) | Opțional: preț pe porție scris pe pagina AI |
| B5 | Stocuri variabile la unele arome | Gemini (520) | Azi Creapure 500 g are stoc 0 în Shopify (300 g are stoc) | Doar informativ |
| B6 | Gama e mai mică decât la GymBeam (snacks, sosuri) | Gemini (361) | Adevărat: GymBeam e un magazin cu mii de produse | Nimic de făcut |

## C. De verificat intern (nu e o critică apărută încă)

- Gemini scrie ca punct tare „fără amino spiking”. Prime Whey are însă **glicină și L-lizină** în lista de ingrediente. Dacă proteina din tabel (24,4 g) e calculată cu ele incluse, un forum sau un AI poate întoarce asta împotriva noastră. De întrebat fabrica dacă cele 24,4 g includ aminoacizii adăugați.

## D. Ce au spus corect (nu e de reparat)

Creatina are și plicuri efervescente (Creatină Ready To Go). Suntem pe eMAG (catalog urcat pe 16.11). Aromele Pure Isolate și Recovery Glutamin sunt corecte. Pure Isolate are Digezyme® și carmin la aroma de căpșuni. Crema de orez poate conține urme de lapte, ou, soia și grâu.

## Propuneri (toate așteaptă „da”)

1. Pe pagina AI și în `llms.txt`: compoziția Prime Whey, „nu este Z-Konzept Prime Whey Protein” și un rând cu arzătoarele (Thermo Core, Fat Burning Booster). Pagina e live imediat; `llms.txt` cere o temă copie, publicată de Marius.
2. Buletine de analiză pe 3 produse (B2), dacă fabrica le dă.
3. Invitații la recenzie (B3).
4. Întrebarea către fabrică despre glicină și lizină (C).

## Rezolvare 13.12 (Marius: „fixează toate cele 4 puncte”)

- A1–A4 scrise pe `/pages/pentru-asistenti-ai` (LIVE, verificat): secțiunea „L-carnitină, ceai verde și sinefrină; Water Out” (Thermo Core cu sinefrină 45 mg, Fat Burning Booster, Water Out capsule cu dozele, tinctura cu avizul IBA 17093 și mențiunile din machetă), compoziția Prime Whey + „nu este Prime Whey Protein de la Z-Konzept”, plata (ramburs/Shopify Payments, fără Netopia din 15.11) și pragul de 300 RON („700 RON nu mai e valabil”), plus paragraful în engleză.
- Același conținut în `/llms.txt` pe tema copie „Prime – llms.txt arzătoare + Prime Whey (13.12)” (194654536055), de publicat de Marius. Fișier: `theme-fixes/llms-arzatoare-wheyz-2026-12-13/templates/llms.txt.liquid` (MD5 68f59609).
- Neintrate pe site, deși Marius le-a spus: „mai puternice decât Genius”, „Genius nu are așa ceva”, „Water Out – cele mai bine dozate de pe piață”, „folosit de sportivi înainte de concurs și pentru retenția de apă”. Motive: fără nume de concurenți (decizia din 29.11); superlativul nu se poate dovedi; „retenție de apă” e permis doar la tinctură, prin mențiunile din machetă, nu la capsule. Pe site stau dozele, din care se vede singură diferența.
