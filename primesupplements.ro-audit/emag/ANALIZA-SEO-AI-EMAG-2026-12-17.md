# Analiza SEO + AI a listărilor Prime pe eMAG (17.12.2026)

Marius: „fa o analiza in produsele si descrierile din EMAG sa aiba scoruri SEO si AI 100/100 sa fim primii in aboslut toate cautarile ce au loc pe emag in nisa noastra de suplimente fitness etc” și „si verifica daca sunt toate articolele pe emag inclusiv haine si shakere si absolut tot , daca nu sa le urci prin aplicatia noastra construita”.

Date citite pe 17.12: toate ofertele din contul eMAG (API `product_offer/read`, prin Prime eMAG), 58 de căutări reale pe emag.ro (prima pagină, 60 de produse) și catalogul Shopify complet. Datele brute sunt în `date-seo-2026-12-17/`.

## Pe scurt
1. **Scorul mediu al listărilor noastre este 60/100** (minim 40, maxim 82). Cele mai mari lipsuri:
   - **pozele**: 7/20; 47 de produse au o singură poză, iar 23 au două;
   - **titlurile**: 13/25; 78 din 96 încep cu „Prime Supplements”, nu cu ce caută omul;
   - **filtrele**: 15/20; nu sunt completate „Proprietăți” și „Număr înregistrare”.
2. **Pe eMAG nu apărem pe prima pagină la căutările mari**: proteina, proteina whey, creatina, pre workout, magneziu, vitamina d3 k2, omega 3, crema de orez, gainer, bcaa, glutamina, baton proteic. Pe prima pagină (60 de produse) suntem doar la:
   - cluster dextrin: locurile **1 și 2**;
   - aminoacizi esențiali: 16, 24, 31;
   - creatina creapure: 43;
   - l glutamina: 45 și 59;
   - nac: 55;
   - căutările cu numele nostru: prime supplements, prime whey, nitrox.
3. **Fișa perfectă nu ne aduce singură pe locul 1.** eMAG ordonează rezultatele după relevanța titlului și a filtrelor, dar mai ales după vânzări, conversie, numărul de recenzii, preț, Genius și reclamele eMAG Ads. Primele rezultate au 15–225 de recenzii, iar noi avem 0. „Primii în absolut toate căutările” nu se poate garanta de nimeni. Ce se poate face:
   - 100/100 pe tot ce ține de fișă (titlu, filtre, poze, descriere, informații pentru AI);
   - apoi vânzări și recenzii, adunate cu pașii de mai jos.
4. **Catalogul:** au lipsit 6 variante de suplimente, iar pe 17.12 au fost urcate prin Prime eMAG. **Hainele, shakerele, prosopul și centura nu se pot urca până nu au coduri de bare EAN reale** (eMAG cere EAN obligatoriu în toate categoriile lor).

## 1. Scorul listărilor (0–100)
Grila e aceeași pentru toate cele 96 de oferte. Scorul pe fiecare ofertă e în `date-seo-2026-12-17/scoruri.json`.

| Pilon | Maxim | Media noastră | Ce înseamnă 100 % |
|---|---|---|---|
| Titlu (SEO eMAG) | 25 | 13,0 | începe cu tipul produsului (cuvântul căutat), apoi marca, linia, aroma, gramajul, porțiile; 70–160 de caractere |
| Filtre (caracteristici) | 20 | 15,1 | toate caracteristicile categoriei, inclusiv „Proprietăți” și „Număr înregistrare” |
| Poze | 20 | 6,9 | minimum 6: față pe fundal alb, spate, tabel nutrițional, ingrediente, mod de folosire, o poză în context |
| Descriere | 15 | 10,8 | 400+ cuvinte, secțiuni H3, listă scurtă, tabel nutrițional ca tabel HTML |
| AI / GEO | 10 | 5,5 | întrebări și răspunsuri, cantitate pe porție, număr de porții, pentru cine e și cum se folosește |
| Ofertă | 10 | 8,8 | în stoc, eligibil Genius, documentație aprobată |
| **Total** | **100** | **60,2** | |

Pe categorii:
- pre-workout: 70;
- proteine: 66;
- aminoacizi: 64;
- creatină: 58;
- carbohidrați și cremă de orez: 52;
- detox: 52;
- vitamine și minerale: 51.

Cele mai slabe sunt crema de orez (o singură poză) și tincturile. Cele mai bune sunt Combat Pro 2.0, EAA și Nitrox No-Stim, adică exact fișele al căror titlu l-a rescris echipa de catalog eMAG: încep cu tipul produsului și au porțiile în titlu.

### Probleme concrete găsite în fișe
- **Poză principală greșită:** EAA Fructe tropicale (222) și EAA Căpșuni și kiwi (221) au ca poză principală borcanul cu afine.
- **Fiber (270) e respins** de eMAG pentru brand: „Brandul completat nu este valid”, trebuie scris exact ca pe ambalaj. E de corectat brandul și de retrimis.
- **14 fișe sunt încă în validare de la 16.11:** gama Prime Health, Water Out, Thermo Core, Fat Burning. Mesajul pentru suport din `MESAJ-SUPORT-EMAG-2026-11-25.md` n-a fost trimis.
- **„Combat Pro”** nu ne găsește deloc în primele 60 de rezultate: eMAG arată jocuri, iar titlurile noastre au „Combat Pro” la mijloc.
- **Prețuri peste concurență la căutările mari:**
  - magneziu bisglicinat: noi 85,99 lei (80 de capsule), Zenyth 82,91 lei (90 de capsule);
  - creatină micronizată: noi 84,99 lei (300 g), GymBeam 69,90 lei (500 g);
  - cremă de orez: noi 73,99–85,99 lei (1 kg), Applied Nutrition și OstroVit 47–62 lei.

  Regula „preț site ÷ 0,82” (comisionul de 18 %) ne pune peste ei. Prețul nu se schimbă fără decizia lui Marius.

## 2. Căutările de pe eMAG (17.12, prima pagină)
| Căutare | Rezultate | Locul nostru | Primul rezultat |
|---|---|---|---|
| proteina / proteine | 4.478 | – | Optimum Nutrition 100% Whey, 174,99 lei |
| proteina whey | 1.646 | – | Optimum Nutrition |
| proteina izolata / whey izolat | 541 / 592 | – | soia vegană / ON |
| creatina | 1.483 | – | ON Creatine (225 de recenzii) |
| creatina monohidrata / micronizata | 422 / 247 | – | ON, GymBeam |
| creapure / creatina creapure | 232 / 234 | – / 43 | Creatine Creapure 500 g |
| pre workout | 342 | – | ON Gold Standard Pre |
| eaa / aminoacizi esentiali | 184 / 371 | – / 16 | Biotech EAA Zero / Activlab |
| bcaa / glutamina / l glutamina | 576 / 329 / 267 | – / – / 45 | Activlab, GymBeam |
| gainer / masa musculara | 311 / 3.592 | – | ON Serious Mass |
| cluster dextrin | 207 | **1, 2** | Prime Cluster Bomb |
| crema de orez / cream of rice | 203 / 220 | – | Applied Nutrition |
| baton proteic | 606 | – | Redis, Fizico |
| magneziu / bisglicinat / citrat | 714 / 235 / 263 | – | Zenyth, Boost4Life |
| vitamina d3 k2 / omega 3 / zinc / vitamina c | 631 / 612 / 554 / 953 | – | OstroVit, Doppelherz |
| ashwagandha / nac / spirulina / silimarina | 464 / 225 / 377 / 346 | – / 55 / – / – | Zenyth, Cosmo Pharm |
| l carnitina / taurina / citrulina | 213 / 257 / 312 | – | Nutrend, Zenyth |
| arzator grasimi / fat burner | 217 / 214 | – | Vera Plant, Fat burner |
| colagen lichid | 265 | – | Colagenus |
| unt de arahide / migdale | 220 / 97 | – | Pronat, GymBeam |
| prime supplements / prime whey / nitrox | 210 / 230 / 227 | 1–27 / 34+ / 3 | noi / ON / mouse NitroX |

Ce arată tabelul:
- Câștigăm doar unde avem un ingredient de nișă cu nume căutat (Cluster Dextrin).
- La căutările generice câștigă mărcile cu recenzii (ON, GymBeam, OstroVit, Zenyth) și cu titluri care încep cu cuvântul căutat.

## 3. Ce lipsea de pe eMAG și ce s-a urcat
### Urcate pe 17.12 prin Prime eMAG (`product_offer/save`)
Prețul urmează regula aleasă de Marius (preț site ÷ 0,82). Ofertele sunt create și așteaptă validarea eMAG, de obicei 1–3 zile.

| id | Produs | EAN | Preț eMAG | Stoc |
|---|---|---|---|---|
| 310 | Prime Whey Ciocolată și cocos, 1 kg | 6421766063612 | 262,99 | 92 |
| 311 | Prime Whey Cheesecake cu căpșuni, 2 kg | 6421766015437 | 475,99 | 90 |
| 312 | Cremă de orez Creamy Rice fără aromă, 1 kg | 6421766064275 | 73,99 | 31 |
| 313 | Cremă de orez Creamy Rice Caramel sărat, 1 kg | 6421766064213 | 79,99 | 174 |
| 314 | Cremă de orez Creamy Rice Sirop de arțar, 1 kg | 6421766064282 | 79,99 | 160 |
| 315 | Creatină Ready To Go Pink Madness, 25 de plicuri | 6421766063865 | 134,99 | 34 |

- Prime Whey și crema de orez (fără aromă, caramel sărat) au intrat în familiile existente, cu selector de aromă.
- Arțarul și Pink Madness au pagini separate: eMAG nu are valoare de aromă pentru ele.
- Atenție, de reținut pentru data viitoare: scriptul `build.mjs` dădea produselor noi id-urile 300 și 301, care sunt deja untul de arahide și untul de migdale. La trimitere s-au folosit id-uri noi (310–315), iar unturile au rămas neatinse.

### Încă nu se pot urca (lipsește EAN-ul sau altceva)
| Ce | Câte | Motiv | Ce trebuie |
|---|---|---|---|
| Haine Prime (tricouri oversized, Hammer 3.0, maiouri, stringer, hanorac) | ~12 modele, ~40 de mărimi | coduri interne de tipul `TRICOU-OVERSIZED-PRIME-S/M`; `0594…` și `400…` nu sunt EAN-uri GS1 ale noastre | coduri GS1 România (gs1.ro) pentru brandul Prime sau o excepție de EAN cerută la eMAG pentru brandul propriu |
| Haine MNX (ManiaX) | ~70 de modele, stoc 1–5 pe mărime | coduri interne din 8 cifre; marcă străină (eMAG poate cere autorizarea mărcii) | EAN-urile de la furnizorul MNX + autorizare de revânzare |
| Shakere (MNX 600 ml, Frutilu 600 ml × 3 culori; Prime fără stoc) | 4 | `SHAKER-0x`, fără EAN | EAN-urile de pe ambalaj sau de la furnizor |
| Prosop Prime, centura Hardcore | 2 | `ACC-PROSOP-PRIME`; `400…` nu e EAN-ul nostru | EAN real |
| Cluster Bomb Ananas, batoane caramel sărat, scorțișoară | 3 | EAN-ul e ocupat în eMAG de alt produs | tichet la eMAG (Suport catalog) cu poza codului de bare |
| Whey Go Toffee, cutie (55 în stoc) | 1 | EAN cu 12 cifre în Shopify | cifra lipsă, de pe cutie |
| Unt de caju | 1 | EAN cu cifră de control greșită | EAN-ul de pe borcan |
| Frutilu set 18 + plicuri de 2,50 lei | 20 | fără EAN pe set; unitățile sub 15 lei nu acoperă transportul | decizia lui Marius |
| Pachetele din Shopify (31) | 31 | n-au SKU și nici EAN | dacă le vrem pe eMAG, fiecare pachet are nevoie de EAN propriu |

Categoriile eMAG pentru ele sunt deschise contului: Tricouri sport bărbați 3129, Maiouri bărbați 2286, Hanorace sport bărbați 2349, Pantaloni sport bărbați 2470, Shakere 1625 / Bidoane și shakere 2048, Accesorii fitness 2303. Problema nu e accesul, ci EAN-ul.

## 4. Planul de 100/100 pe fișe (de aprobat)
Nimic din secțiunea asta nu e aplicat. Fiecare schimbare pe o fișă aprobată trece din nou prin validarea eMAG, iar oferta rămâne de vânzare între timp.

1. **Titluri: tipul produsului primul, marca a doua** (regula eMAG „Tip produs + Brand + Model + caracteristici”). Exemple:
   - `Proteina din zer (whey protein) Prime Supplements Prime Whey, ciocolata cu caramel, 2 kg, 66 portii`
   - `Proteina izolata din zer (whey isolate) Prime Supplements Pure Isolate, vanilie Bourbon, 2 kg, 74 portii`
   - `Creatina monohidrata Creapure® Prime Supplements, pudra fara aroma, 500 g, 100 portii`
   - `Pre workout cu cafeina Prime Supplements Combat Pro, mango, 500 g`
   - `Crema de orez (cream of rice) Prime Supplements Creamy Rice, caramel sarat, 1 kg`
   - `Magneziu bisglicinat 300 mg Prime Health, 80 capsule`

   Fără promisiuni de sănătate sau de slăbire în titlu, iar marca e întotdeauna „Prime Supplements”, niciodată „Prime” singur.
2. **Poze: minimum 6 pe fiecare fișă**, din biblioteca existentă (`POZE-PRODUSE.md`, pozele din ședințe): față, spate, tabel nutrițional, ingrediente, mod de folosire, o poză în context. Prima poză e pe fundal alb, cu produsul pe ~90 % din cadru, ca la Whey Go (`catalog/poze.mjs`). Tot aici se corectează pozele principale greșite la EAA.
3. **Filtre complete:**
   - „Proprietăți” (fără zahăr adăugat, fără gluten, vegan etc.), doar unde scrie pe etichetă;
   - „Număr înregistrare” cu numărul de notificare. Pentru tincturi avem numerele (Water Out 17093, Cardio Calm 17091, Testo Revive 17092, Liver Protect 17636), pentru restul îl dă Marius.
4. **Descriere 100/100:**
   - tabelul nutrițional ca `<table>` (acum e listă);
   - secțiunea „Întrebări frecvente” pe toate fișele (acum o au doar 13);
   - prima frază cu răspunsul direct (ce e, cât pe porție, câte porții).

   Același format ca articolele de blog verificate cu `scor-articol.mjs`.
5. **Familii de arome complete** (Pure Isolate Ciocolată id 4, Prime Whey Caramel sărat 2 kg id 12, EAA Piersici id 11), ca toate aromele să fie pe o singură pagină. Așa se adună vânzările și recenziile pe o pagină, nu pe 7.

Ordinea propusă: un lot-pilot de 5 fișe (Prime Whey 2 kg, Creapure 500 g, crema de orez, magneziu bisglicinat, Combat Pro), apoi scorul și locul în căutări după 2 săptămâni, apoi restul.

## 5. Ce urcă efectiv în căutări după ce fișele sunt 100/100 (de decis de Marius)
- **Recenzii:** eMAG cere recenzia după livrare. Ajută un fluturaș în colet care roagă clientul să lase o recenzie, fără reduceri în schimbul ei: recenziile plătite sunt interzise și pot închide contul.
- **Genius și livrare rapidă:** termenul de 1 zi e setat. Livrarea prin eMAG Fulfilment (stocul la eMAG) ar aduce eticheta „Livrat de eMAG” și poziții mai bune, dar costă depozitare. Merită calculat pe 5–10 produse.
- **eMAG Ads (produse sponsorizate, plată pe click):** e singura cale rapidă pe prima pagină la „proteina”, „creatina” sau „pre workout” cât timp n-avem recenzii. Trebuie să încapă în plafonul de 4.000 lei/lună pe toate reclamele (regula din CLAUDE.md): un test eMAG Ads vine cu oprirea campaniei cu cel mai slab ROAS real, nu cu buget în plus. Fără „da” nu pornește nimic.
- **Prețul pe eMAG:** la căutările mari, prețul pe kilogram contează la ordonare și la click. Opțiunea e o regulă de preț separată doar pentru 5–10 produse-țintă, cu marja verificată pe fiecare.
- **Campaniile eMAG** (de tipul Chillmas sau Black Friday), cu comision redus. Din regula din CLAUDE.md, la noi fără Black Friday.

## 6. Aplicat pe 17.12 (după „Da, lotul-pilot” și cererea lui Marius „fă absolut tot ce e nevoie să faci scor 100/100 AI și SEO pe produsele din eMAG”)
Toate cele **96 de oferte** au fost rescrise și trimise prin Prime eMAG (lotul-pilot 1, 12, 221, 167, 270, apoi încă 4 loturi; toate cu `isError:false`, recitite: 96/96 aplicate). Scriptul: `prime-emag/catalog/seo100.mjs` (+ `notificari.json` cu 69 de numere de notificare, `poze-biblioteca.json`), trimiterea: `FISE=fise100.json node catalog/trimite.mjs ids:…`.

- **Titlu**: tipul produsului primul, apoi marca, linia, aroma, gramajul și porțiile (ex. `Proteina whey din zer Prime Supplements Prime Whey, caramel sarat, 2 kg, 66 portii`). Lungime 64–127 de caractere.
- **Poze: 6–12 pe ofertă** (înainte, multe aveau 1–4): poza principală (la EAA 221/222 înlocuită cu borcanul aromei corecte), pozele din Shopify, biblioteca de poze (POZE-PRODUSE.md, aceeași aromă), cadre din ședințele foto (fără bărbați neidentificați, fără sportiva în roșu și cea în alb de la Evo Gym) și **fișe grafice proprii** 2000×2000 (Pe scurt, Cantități declarate, Mod de utilizare, Ingrediente, Detalii produs, Întrebări frecvente – negru/roșu #ec1e24/Poppins, logo PRIME, „Fabricat în Uniunea Europeană”), servite de workerul prime-emag la `/img/fise/` (555 de fișiere, toate verificate 200). Nicio poză generată cu AI: cheia Gemini pentru imagini e doar în cloud.
- **Filtre**: Proprietăți (9934: fără cofeină/aspartam/coloranți/conservanți/îndulcitori, doar ce reiese din lista de ingrediente), **Număr înregistrare (10979)** unde avem număr (AC/AD/IBA/aliment cu adaos), SGR 0, aromă „Fara” la capsule, greutate netă, ml, număr bucăți, momentul utilizării; restul filtrelor existente au rămas.
- **Descriere**: textul existent + tabel „Cantități declarate”, „Fișă tehnică” (marcă, cantitate, porții, aromă, notificare, fabricat în UE, distribuitor PRIME SPORT SUPPLEMENTS SRL, EAN) și „Întrebări frecvente”. Fără furnizor/fabrică, fără mențiuni de sănătate noi.
- **Nu s-au atins**: prețul, stocul, statusul, marca, categoria, familia.
- **Fiber (270)**: retrimis cu fișa completă și marca „Prime Supplements”; dacă eMAG îl respinge din nou → contestație din Mesagerie („Sistem intern de soluționare a plângerilor”).

**Scor local (aceeași grilă ca la §1): 60,2 → 97,0** (42 de oferte la 100, minim 84). Ce lipsește până la 100 nu se poate completa cinstit din fișă: produse fără număr de notificare (crom, zinc, vitamina C, Combat Pro, Nitrox Passion/Strawberry Lime etc.), filtrul Producător (lista eMAG nu are Prime), ml la pulberi, stocul 0 sau Genius (decise de eMAG), porțiile la tincturi și unturi. Date: `date-seo-2026-12-17/raport-titluri-poze-100.json`, `scoruri-dupa-100.json`.

**Ce n-a putut fi urcat (verificat 17.12):** Cluster Bomb Ananas (58 în stoc) și cutia de batoane caramel sărat (9) – EAN ocupat în eMAG, tichet la Suport catalog; batoane căpșuni și ciocolată-fructe de pădure, Coenzima Q10, BCAA Pear – **stoc 0** în Shopify (se pot urca la reaprovizionare); haine, shakere, prosop, centură – fără EAN real; Frutilu 2,50 lei/plic – sub pragul de 15 lei.

## Cum se reia
- Citirea ofertelor: `prime-emag/catalog/citeste.mjs` (scrie `stare.json`).
- Scorul: `date-seo-2026-12-17/scoruri.json`. Scriptul de scor e descris în tabelul din §1.
- Fișele noi: `build.mjs` (are acum specificațiile pentru cele 3 creme de orez și aroma Pink Madness). La trimitere, se verifică id-urile față de `stare.json`, ca să nu se suprascrie oferte existente.
