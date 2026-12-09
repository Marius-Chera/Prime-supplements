# Audit AI / GEO – primesupplements.ro (9.12.2026)

Doar citire. Nimic modificat pe site. Cifrele marcate „măsurat” vin din crawlul de azi (`date/2026-12-09/`) sau din căutările făcute azi în Google.ro din browserul aplicației. Cifrele marcate „din repo” au data și fișierul lângă ele.

## 1. Pe scurt

- **Accesul roboților AI e deschis.** Niciun robot AI nu e blocat, există `llms.txt` scris de noi, `agents.md` și catalogul pentru agenți de la Shopify. Aici nu e nimic de reparat, doar de completat.
- **Datele structurate sunt complete** (Organization cu `sameAs` și Wikidata, FAQPage pe 386 de pagini, Article cu autor pe toate cele 182 de articole).
- **Problema e în afara site-ului și în tipul de pagină.** La întrebările „care e cea mai bună…” asistenții citează articole-clasament cu produse numite (hyperfit.ro, bigprotein.ro, nutriland.ro, gymbeam.ro) și magazine cu multe recenzii. Noi avem articole „cum alegi”, 397 de evaluări în schema produselor și aproape nicio mențiune pe alte site-uri.
- **Măsurat azi în Google AI Mode, 11 întrebări:** numiți cu marca în 2, sursă fără nume în 3, absenți în 6. Celelalte 19 întrebări nu s-au putut măsura azi (vezi §5).

## 2. robots.txt și roboții AI (măsurat)

Fișier: `date/2026-12-09/robots.txt` (cel standard Shopify, fără reguli proprii).

| Robot | Regulă proprie | Rezultat |
|---|---|---|
| GPTBot (antrenare OpenAI) | nu | permis, prin `User-agent: *` |
| OAI-SearchBot (căutare ChatGPT) | nu | permis |
| ChatGPT-User (citire la cerere) | nu | permis |
| ClaudeBot | nu | permis |
| PerplexityBot | nu | permis |
| Google-Extended (Gemini) | nu | permis |
| Bingbot (alimentează și Copilot/ChatGPT) | nu | permis |

- Grupul `User-agent: *` are `Content-Signal: search=yes, ai-input=yes, ai-train=yes` și `Allow: /`. Sunt blocate doar coșul, checkout-ul, contul, căutarea internă și filtrele (corect).
- În robots.txt sunt declarate `agents.md`, `/.well-known/ucp` și punctul MCP al Shopify (catalog și coș pentru agenți).
- **De verificat, nu de reparat:** un agent de-al nostru a primit azi `429` de la primesupplements.ro după 3 pagini citite prin unealta de citire web a lui Claude. Crawlerul auditului, cu 1 cerere pe secundă și nume sincer, a făcut 538 de cereri fără niciun refuz. Un nume de robot necunoscut („SiteAuditBot”) a primit `403` cu verificare Cloudflare. Concluzie prudentă: protecția Shopify tratează diferit roboții după nume și ritm. Nu am putut testa cum răspunde la GPTBot sau ClaudeBot reali (ar însemna să mă dau drept ei). Se vede în jurnalele de accesare din Search Console și Bing Webmaster.

## 3. llms.txt, agents.md, pagina pentru asistenți (măsurat)

| Fișier | Stare | Ce lipsește |
|---|---|---|
| `/llms.txt` (4,6 KB, scris de noi) | fapte despre firmă, marcă OSIM, dezambiguizare față de PRIME Hydration și QNT, 13 categorii, 5 pagini | niciun produs și niciun articol; programul de contact scris „luni–vineri 8:00–18:00” |
| `/llms-full.txt` (5,8 KB) | există | la fel, fără produse și articole |
| `/agents.md` | generat de Shopify (Shop skill, UCP/MCP) | nimic de făcut |
| `/pages/pentru-asistenti-ai` (1.192 de cuvinte) | în sitemap, fără niciun link intern (decizie din 30.11: nu intră în footer) | e legată doar din `llms.txt`; rămâne așa |

**Ce se adaugă în `llms.txt`** (efort mic, fișierul e al nostru):
1. Secțiune „Produse principale” cu 10–12 produse și o propoziție cu cifre la fiecare (Prime Whey 2 kg, Creatină Creapure, Cremă de orez, Pure Isolate, Emperor Mass, Nitrox, Cluster Bomb, Recovery Glutamin Kyowa).
2. Secțiune „Ghiduri” cu 12–15 articole-pilon: `ce-este-creatina`, `cum-se-ia-creatina`, `creapure-vs-creatina-monohidrata-obisnuita`, `cat-costa-proteina-din-zer-romania`, `izolat-vs-concentrat-proteic`, `bcaa-vs-eaa` și cele 11 pagini `/pages/ghid-…`.
3. Linkul spre `/pages/magazin-suplimente-sibiu`, cu programul magazinului.

## 4. Cât de ușor e de citat conținutul (măsurat pe toate paginile)

| Semnal | Articole | Produse (210) | Colecții (20) |
|---|---|---|---|
| Bloc „Pe scurt” la început | 184 din 194 de pagini de articol citite | – | – |
| Tabel HTML | 185 din 194 | **5** | 0 |
| FAQ + schema FAQPage | 175 din 182 | 203 | 10 |
| Surse științifice legate | 141 din 182 (41 fără) | 61 | – |
| Autor numit + pagină de autor | 182 din 182 | – | – |
| Dată de actualizare vizibilă | **1** | 2 | – |
| Cuprins | 163 din 194 | – | – |

Ce e bun: articolele au răspuns scurt sus, tabele, FAQ și surse. Articolele-clasament ale concurenților care sunt citate și pe care le-a citit agentul (4) nu aveau nici răspuns direct, nici tabele; 2 din 4 nu aveau surse.

Ce lipsește:
1. **Data actualizării, vizibilă în pagină.** `dateModified` există în schemă pe toate articolele, dar textul „Actualizat la …” apare la un singur articol. Articolele-clasament care câștigă au anul în titlu.
2. **Tabel nutrițional ca `<table>` pe produse.** Doar 5 produse au tabel HTML; 58 au valorile ca text („Cantități declarate”), restul doar în poză. Un tabel se extrage curat; o poză nu se citește.
3. **Același text de mai multe ori în HTML pe 80 de produse** (descrierea apare în acordeon, în tab-ul vizibil, în tab-ul ascuns și în secțiunea vizuală; pe `/products/baton-proteic-capsuni` același H2 e de 5 ori). Un robot care citește HTML-ul brut vede 4.000–5.600 de cuvinte, din care o bună parte sunt repetări.
4. **Întrebarea exactă a clientului ca titlu.** Lotul 6 (7.12) a pus întrebările din panel în FAQ la 10 articole. De continuat pe paginile de produs și colecție la întrebările „De unde cumpăr … în România?”.
5. **Preț pe unitate** (lei/100 g, lei/porție) vizibil pe produs: făcut la creatină pe 29.11; de verificat la Prime Whey și Pure Isolate.

## 5. Cele 30 de întrebări

Lista completă, cu sursa fiecărei întrebări: `date/2026-12-09/intrebari-ai.md` (29 sunt cuvânt cu cuvânt din panelul Radar; nr. 28 e nouă).

### Ce s-a putut măsura azi și ce nu

| Metodă | Întrebări | Cât de bună e |
|---|---|---|
| Google AI Mode, din browserul aplicației, România (`date/2026-12-09/ai-mode-google.json`) | 11 din 30 | măsurătoare reală, o singură rulare; browserul e logat pe contul firmei, deci rezultatul poate fi puțin favorabil |
| Căutare web prin unealta lui Claude (rulează din SUA) | 30 din 30 | **doar orientativ**; 0 apariții din 30, inclusiv la numele nostru, ceea ce nu reflectă România |
| Radar AI propriu, ChatGPT + Gemini (din repo, 7.12.2026) | cele 29 din panel | măsurătoare reală, 276 de răspunsuri |

La a 12-a întrebare Google a afișat verificarea „nu sunt robot”. Nu o rezolv și nu o ocolesc, așa că **întrebările 12–30 rămân nemăsurate în AI Mode azi**. Se reiau la panelul lunar `/search` (în jur de 13.12). ChatGPT, Perplexity și Claude nu au fost interogate direct azi; pentru ChatGPT și Gemini există Radarul.

### Rezultatele din Google AI Mode (măsurat, 9.12.2026)

| Nr. | Întrebare | Noi | Cine e numit | Surse legate |
|---|---|---|---|---|
| 1 | Care este cea mai bună proteină whey din România? | absent | Optimum Nutrition, Dymatize, GymBeam, MyProtein, Nutriland, DY Nutrition, Decathlon | hyperfit.ro, bestbuyer.ro, nutriland.ro, gymbeam.ro, goldnutrition.ro, decathlon.ro, bigprotein.ro |
| 2 | De unde cumpăr proteină whey bună în România? | absent | GymBeam, Genius Nutrition, MyProtein, Pro Nutrition, BioTechUSA, Weider, farmacii, Decathlon, Vilgain | site-urile magazinelor numite, hyperfit.ro, reddit.com, bigprotein.ro |
| 3 | Care este cea mai bună creatină Creapure din România? | absent | GymBeam, Pro Nutrition, Decathlon, Vilgain | highenergy.ro, gymbeam.ro, pronutrition.ro, hyperfit.ro, nutriland.ro |
| 4 | De unde cumpăr creatină Creapure în România? | **recomandat** (PrimeStore / Prime Supplements, după 8 alte nume) | Decathlon, GymBeam, Pro Nutrition, Genius, Vilgain, farmacii, eMAG | include primesupplements.ro |
| 5 | Ce proteină whey românească este bună? | absent | Genius WHEY-X5, Pro Nutrition Whey, Balkan Pro Health, Nutriland | hyperfit.ro, reddit.com, geniusnutrition.ro, pronutrition.ro, bigprotein.ro |
| 6 | Proteină whey 2 kg la preț bun în România | **recomandat** (Prime Whey, după 5 alte nume) | OstroVit, eMAG, Nutriland, GymBeam, BioTech, MyProtein | emag.ro, compari.ro, primesupplements.ro |
| 7 | Ce izolat proteic din zer îmi recomanzi? | sursă | Dymatize ISO 100, BioTechUSA Iso Whey Zero, Genius, MyProtein, GymBeam, Nutriland | include primesupplements.ro |
| 8 | Care este cel mai bun pre-workout disponibil în România? | absent | DY Blood & Guts, ON Gold Standard Pre, Genius Cell-X7, Gym-Stack | supplementsworld.ro, dynutrition.ro, gym-stack.ro, hyperfit.ro |
| 9 | Cel mai bun magazin online de suplimente sportive din România? | sursă | GymBeam, Nutriland, Genius Nutrition, Gym-Stack, Applied Nutrition | include primesupplements.ro, reddit.com |
| 10 | Ce aminoacizi EAA sunt buni și se găsesc în România? | sursă | DY HIT EAA, Genius EAA-X5, GymBeam EAA, MyProtein | include primesupplements.ro |
| 11 | Câtă creatină să iau pe zi? | absent | Help Net, Secom | helpnet.ro, medlife.ro, reginamaria.ro, secom.ro, gymbeam.ro, medicover.ro |

**Totaluri (11 întrebări):** recomandați 2, sursă 3, absenți 6. Cei mai numiți: GymBeam (8 din 11), Genius Nutrition (6), MyProtein (5), Nutriland (5), Pro Nutrition (4), Decathlon (4). Cele mai dese surse: gymbeam.ro, hyperfit.ro, nutriland.ro, bigprotein.ro, geniusnutrition.ro.

### Întrebările 12–30: ce știm din măsurători mai vechi (din repo)

| Grup | Întrebări | Stare cunoscută | Sursă |
|---|---|---|---|
| Informaționale (când se ia creatina, câtă proteină, ficat/rinichi, pauză, D3+K2, 16 ani, când se ia whey) | 12–18 | absenți în Radar la 12–17; categoria „informaționale” are 5,4 din 100 | `seo/RADAR-AI-LIPSA-2026-12-07.md` |
| Comparații (concentrat/izolat, forme de creatină, Creapure/obișnuită, EAA/BCAA) | 19–22 | absenți la 19–21; categoria „comparații” 15,4 din 100 | același |
| Marcă (păreri, Prime Whey, față de Genius, de încredere) | 23–26 | 95,7 din 100; confuzii cu QNT Prime Whey și PRIME Hydration | `seo/VIZIBILITATE-AI-IMBUNATATIRI-2026-12-04.md` |
| Magazin în Sibiu | 27 | primii în AI Mode pe 13.11; pe Google.ro azi `/pages/magazin-suplimente-sibiu` e pe locul 1 | `seo/PANEL-AI-2026-11-13.md`, `serp-google.json` |
| Haine MNX | 28 | nemăsurat (întrebare nouă) | – |
| Cremă de orez (cea mai bună, de unde cumpăr) | 29–30 | recomandați, locul 2 în AI Mode pe 13.11; colecția e pe locul 3 în Google.ro azi | aceleași |

Radar AI la 7.12.2026 (din repo): scor 19,9 din 100, fără întrebările de marcă 13,3; cotă de mențiuni 8,3 %, locul 4 după GymBeam 12,1 %, MyProtein 10,8 %, eMAG 8,9 %; Genius Nutrition 7,4 %.

## 6. De ce sunt citați ei și ce ne lipsește

| Tip de întrebare | Ce pagină câștigă | Ce avem | Ce lipsește |
|---|---|---|---|
| „Cea mai bună…” (1, 3, 5, 8) | articol-clasament cu 4–7 produse numite și anul în titlu, scris de un terț (hyperfit.ro, bigprotein.ro, highenergy.ro) sau de un magazin (nutriland.ro, gymbeam.ro) | articole „cum alegi”, cu criterii | **să fim în clasamentele altora** (off-site). Clasamentele cu nume de concurenți pe site-ul nostru sunt oprite de regula „fără nume și prețuri de concurenți”; e decizia lui Marius și nu o propun din nou |
| „De unde cumpăr…” (2, 4, 6) | pagini de produs și categorie cu preț, preț pe unitate, stoc, stele | apărem la 4 și 6 | recenzii pe produse (aggregateRating pe 66 din 209), întrebarea exactă în FAQ pe produs și colecție |
| „Ce îmi recomanzi” (7, 10) | magazin cu subcategorie dedicată + articol | suntem sursă, nu nume | subcategorii pe intenție (izolat, EAA, BCAA) și numele produsului în primul paragraf |
| „Cel mai bun magazin” (9) | Reddit, comparatoare, presă, Trustpilot | suntem sursă | recenzii independente: Trustpilot are 3 (din repo, 4.12), Google 26; discuții reale pe Reddit și forumuri |
| Informaționale (11) | farmacii, clinici, instituții | articole cu surse | autoritate medicală nu avem; prioritate mică, CTR sub 1,5 % chiar când apărem (din repo, GSC 6.11–3.12) |

## 7. Consistența entității (măsurat)

| Element | Unde | Stare |
|---|---|---|
| Nume | peste tot „Prime Supplements”; firmă PRIME SPORT SUPPLEMENTS S.R.L. | consecvent |
| Organization + OnlineStore + Brand în JSON-LD | 437 din 437 pagini indexabile | bine; `sameAs`: Facebook, Instagram, TikTok, YouTube, Pinterest, Trustpilot, Google Maps, Wikidata Q142345326 |
| Adresă | sediu Cisnădie (Str. Ioan Virgil Ispas 17A), magazin Sibiu (Rahovei 45A) | consecvent pe Contact, pagina Sibiu, `llms.txt` |
| Telefon | 0775 286 584 / +40 775 286 584 | consecvent |
| **Program** | Contact: 8:00–18:00 · `llms.txt`: L–V 8:00–18:00 · Politica de livrare: 09:00–17:00 · pagina Sibiu: 10:00–18:00, sâmbătă 10:00–16:00 | **trei programe diferite, fără să fie clar care e al cui** (suport, depozit, magazin). Asistenții au dat deja programul greșit (din repo, 30.11–4.12). Deschis în `DE-FACUT.md` |
| Schema `Store` | există pe Contact și pe Despre noi (`#primestore-sibiu`: nume, telefon, adresă); **lipsește pe `/pages/magazin-suplimente-sibiu`**; fără `openingHoursSpecification` și fără `geo` | deschis în `DE-FACUT.md` |
| Autor | `/pages/autor-marius-chera` cu ProfilePage + Person; toate articolele trimit acolo | bine |
| Certificări | „Despre noi” spune FSSC 22000, restul site-ului ISO 22000 | deschis (decizie Marius), din `JURNAL.md` 7.12 |
| Confuzii de nume | PRIME Hydration, QNT Prime Whey, firme „Prime” din alte țări | tratate în `llms.txt`; în afara României numele e ocupat de alte firme |

## 8. Ce urmează (ordonat după efect)

1. Recenzii pe produse (fluxul Judge.me aprobat pe 16.11, nerulat) și recenzii independente (Trustpilot, Google). Fără ele, la „de unde cumpăr” și „cel mai bun magazin” rămânem sursă, nu nume.
2. Mențiuni în articolele-clasament ale altora: lista de 26 de ținte din `seo/LINKURI-TINTE-2026-12-09.md` e făcută azi, nimic trimis. Sursele pe care AI Mode le citează la întrebările noastre (hyperfit.ro, bigprotein.ro, highenergy.ro, bestbuyer.ro, supplementsworld.ro) merită verificate primele pe listă.
3. `llms.txt` completat cu produse și articole; programul lămurit într-un singur loc.
4. „Actualizat la …” vizibil pe articole (șablon de temă; cere aprobare de design).
5. Tabel nutrițional HTML pe produsele alimentare; descrierea o singură dată în HTML.
6. Subcategorii pe intenție (izolat, EAA/BCAA, creatină monohidrată): vezi `PLAN-ACTIUNE.md`.
7. Întrebarea nr. 28 (haine MNX) intră în panel din 13.12.

Ce nu se propune: pagini cu nume și prețuri de concurenți, recenzii plătite, linkuri cumpărate, Perplexity, Semrush și Similarweb (excluse de Marius), SupliScout (închis).
