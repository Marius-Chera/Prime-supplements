# Pachetul „entitate”: marca OSIM, schemă, llms.txt, Wikidata, Bing, Apple (1.12.2026)

Propunerea 3 din `seo/PROPUNERI-10-FIX-5-PILONI-2026-11-30.md`. Marius: „cauta in calculator si o sa vezi ca marca noastra este inregistrata la OSIM, si hai sa facem punctul 3”, apoi „sa modifici si la «despre noi» sa precizezi ca suntem marca inregistrata”.

## 1. Marca înregistrată (verificat)
| | |
|---|---|
| Marca | **PRIME HARDCORE SPORTS NUTRITION** (figurativă: cuvântul PRIME roșu, restul negru) |
| Certificat OSIM | **nr. 212389** (cererea M 2024 10922) |
| Clasa | 5: „Suplimente alimentare și preparate dietetice” |
| Depusă / înregistrată | 13.12.2024 / 27.03.2026 |
| Protecție | 10 ani de la 13.12.2024, până la **13.12.2034**, cu reînnoire |
| Titular | PRIME SPORT SUPPLEMENTS S.R.L., Cisnădie |

- **Surse:** certificatul semnat (Marius, `D:\Prime Supplements\OSIM\212656-signed.pdf`, copiat în `brand/marca-osim/CERTIFICAT-MARCA-OSIM-212389.pdf`; 212656 e numărul fișierului, nu al mărcii) și registrul public TMview: https://www.tmdn.org/tmview/#/tmview/detail/RO50000M202410922
- **Atenție:** „Hardcore Sports Nutrition” de pe prima pagină și de pe „Despre noi” face parte din marca înregistrată. **Nu îl înlocuim** (propunerea 9 voia să schimbe H1-ul homepage-ului; a fost anulată).

## 2. Făcut pe site
| Ce | Unde | Stare |
|---|---|---|
| Pagina `/pages/pentru-asistenti-ai`: rândul „Marcă înregistrată”, marca și în textul în engleză, Pinterest + Trustpilot + Google Maps la rețele | conținutul paginii (Shopify) | **LIVE** din 1.12, 01:52 |
| Schema Organization: `slogan`, `brand` → nod nou `#brand-prime` (Prime Supplements / PRIME Hardcore Sports Nutrition, `identifier` OSIM 212389); sameAs + Pinterest, Trustpilot, Google Business (`maps.google.com/?cid=10602409785099465959`) | `snippets/schema-organization.liquid` | pe tema nepublicată |
| `/llms.txt` propriu: fapte cheie (firmă, CUI, sediu, PrimeStore, marca OSIM, ingrediente cu marcă, distribuții, parteneriate), „cu cine nu ne confundați”, pagini, categorii, link spre `/agents.md`. `/agents.md` (cumpărături prin agenți) rămâne cel de la Shopify. | `templates/llms.txt.liquid` (permis de Shopify din mai 2026) | pe tema nepublicată |
| „Despre noi”: marca în textul „Pe scurt”, rândul „Marcă înregistrată” în listă, cronologie 2026, întrebarea 3 (PRIME/QNT) și „Date de identificare”. Fără schimbare de design (doar elementele existente). | `sections/prime-despre-noi.liquid` | pe tema nepublicată |

**Tema nepublicată:** „Prime – marca OSIM + sameAs (1.12)” (`194519990647`), copie a temei live „Prime – Despre noi KSM-66 (29.11)” (`194505965943`). Fișierele sunt în `theme-fixes/entitate-marca-2026-12-01/`, cu MD5 identic cu tema:

| Fișier | MD5 |
|---|---|
| schema | `408c5524…` |
| llms | `6ab10462…` |
| despre-noi | `4a2636dd…` |

Verificat în previzualizare:
- JSON-LD valid pe homepage, Prime Whey 2 kg, blog și „Despre noi”;
- marca apare pe „Despre noi” de 4 ori vizibil + o dată în FAQ;
- `/llms.txt` = 200, `text/markdown`;
- fără erori Liquid.

**Publicarea:** o face Marius (API-ul nu are voie să publice teme). Online Store → Themes → „Prime – marca OSIM + sameAs (1.12)” → Publish. După publicare: verificare pe site fără previzualizare + cerere de indexare pentru `/pages/despre-noi` și `/pages/pentru-asistenti-ai`.

## 3. Wikidata – FĂCUT 1.12: Q142345326 (https://www.wikidata.org/wiki/Q142345326)
Creat cu contul „Prime Supplements” al lui Marius, după „da”-ul lui. Declarația de conflict de interese e pe User:Prime Supplements. Q-ul e în sameAs și în `llms.txt` (tema „Prime – Wikidata în schemă (1.12)”, `194520121719`, de publicat). Mai jos rămâne blocul folosit, ca referință.

Nu pot crea contul. Pașii:
1. Cont pe https://www.wikidata.org (Create account), cu e-mailul contact@.
2. https://quickstatements.toolforge.org → Log in (cu contul Wikidata) → „New batch” → lipești blocul de mai jos → „Import V1 commands” → „Run”.
3. Îmi dai numărul elementului (Q…). Eu îl adaug în sameAs și în `llms.txt`.

```
CREATE
LAST	Lro	"Prime Supplements"
LAST	Len	"Prime Supplements"
LAST	Dro	"brand românesc de suplimente alimentare pentru sport, din Sibiu"
LAST	Den	"Romanian sports nutrition brand and online store from Sibiu"
LAST	Aro	"PRIME SPORT SUPPLEMENTS SRL"
LAST	Aro	"PRIME Hardcore Sports Nutrition"
LAST	Aen	"PRIME SPORT SUPPLEMENTS SRL"
LAST	P31	Q4830453	S854	"https://primesupplements.ro/pages/pentru-asistenti-ai"
LAST	P31	Q431289	S854	"https://www.tmdn.org/tmview/#/tmview/detail/RO50000M202410922"
LAST	P17	Q218
LAST	P159	Q837173	S854	"https://primesupplements.ro/pages/pentru-asistenti-ai"
LAST	P571	+2022-00-00T00:00:00Z/9	S854	"https://primesupplements.ro/pages/despre-noi"
LAST	P1448	ro:"PRIME SPORT SUPPLEMENTS SRL"
LAST	P856	"https://primesupplements.ro/"
LAST	P1056	Q645858	S854	"https://www.tmdn.org/tmview/#/tmview/detail/RO50000M202410922"
LAST	P2013	"primesupplementsro"
LAST	P2003	"primesupplements_ro"
LAST	P7085	"primesupplements.ro"
LAST	P3836	"primesupplementsro"
```

- **Ce înseamnă fiecare rând:**
  - P31 = este un business (Q4830453) și o marcă (Q431289);
  - P17 = România;
  - P159 = sediul în Cisnădie (Q837173);
  - P571 = înființat în 2022;
  - P1448 = numele oficial;
  - P856 = site-ul;
  - P1056 = produce suplimente alimentare (Q645858);
  - P2013 / P2003 / P7085 / P3836 = Facebook / Instagram / TikTok / Pinterest;
  - S854 = sursa (URL) pentru fiecare afirmație.
- **Fără fondator ca element separat:** Marius nu are element Wikidata și nu creăm unul, ca să nu pară autopromovare.
- **Regulă:** text neutru, fără laude, doar fapte cu sursă. Elementele promoționale sunt șterse de voluntari. Înregistrarea OSIM și registrul comerțului sunt sursele care ne țin în Wikidata.

## 4. Bing Places – FĂCUT 1.12: importat din Google, verificat, publicare în 7–12 zile
Corectat în Google pe 1.12 și resincronizat în Bing: adresa („Strada Rahovei 45A, Piața Rahovei, 550340 Sibiu”, profilul rămâne Verified) și descrierea („Prime Supplements” + marca OSIM). Lăsate intenționat: categoria „Natural Foods Shop” (în Bing apare „Magazin ecologic”) și e-mailul (Google nu are câmp de e-mail).

1. https://www.bingplaces.com → Sign in cu contul Microsoft (cel de la Bing Webmaster).
2. „Import from Google Business Profile” → contul Google primesupplementsro@gmail.com → importă „Magazin Suplimente - PrimeStore”.
3. Verifici datele:
   - Strada Rahovei nr. 45A, Sibiu;
   - telefon +40 775 286 584;
   - site https://primesupplements.ro;
   - categoria „Sports Nutrition Store” / „Vitamin & Supplements Store”.
4. Verificarea se face automat prin importul Google (fără carte poștală).

## 5. Apple Business Connect (Siri, Apple Maps)
1. https://businessconnect.apple.com → Sign in cu un Apple ID (al firmei).
2. „Add Location” → caută „PrimeStore Sibiu” sau adaugă: Magazin Suplimente - PrimeStore, Strada Rahovei 45A, Sibiu, categoria „Nutrition Store / Health Food Store”, telefon, site, programul ca pe Google.
3. Verificarea: Apple sună sau cere un document al firmei. Certificatul de înregistrare al firmei e în OneDrive, `Desktop\PRIME\PRIME\DOCUMENTE PRIME\Certificat inregistrare.pdf`.

## 6. Aceeași frază despre marcă peste tot
Pe Facebook, Instagram, TikTok, YouTube, Pinterest, eMAG, ListaFirme:
- **Scurt (bio):** „Prime Supplements · brand românesc de nutriție sportivă din Sibiu · marcă înregistrată OSIM · Hardcore Sports Nutrition”
- **Lung (Despre):** „Prime Supplements (PRIME SPORT SUPPLEMENTS SRL) este un brand românesc de suplimente nutritive pentru sport, fondat în 2022 la Sibiu de antrenorul de culturism Marius Chera. Marca PRIME HARDCORE SPORTS NUTRITION este înregistrată la OSIM. Proteine din zer, creatină Creapure®, aminoacizi, cremă de orez, vitamine. Livrare în toată România, magazin PrimeStore în Sibiu, peste 200 de săli partenere.”

## 7. Constatat la verificare
- **Traficul de pe calculator (propunerea 9):** cauza e traficul de boți. Din 2.324 de sesiuni desktop în 30 de zile:
  - 644 vin din China pe `/blogs/news` (100 % bounce);
  - 445 din SUA pe homepage (97 %);
  - 63 din SUA pe `/password`.

  Desktopul real din România are bounce 29 % pe homepage. Nimic de reparat pe site. În rapoarte, desktopul se citește doar pe România.
- **„Customer Reviews”:** titlul vizibil e deja „Recenzii Clienți”. Engleza e doar în copia ascunsă pe care Judge.me o pune în pagină. Nimic de reparat.
