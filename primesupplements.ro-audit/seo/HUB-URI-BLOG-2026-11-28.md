# Pagini-hub pe temele blogului și paginare – pasul 14 (28.11.2026, noaptea)

Aprobare: Marius a spus „Da, pornește” pe 28.11, pentru pasul 14 din `PLAN-DUPA-BLACK-FRIDAY-2026.md` (mesaj transmis din sesiunea „Prime vizibilitate și SEO 100/100”). Corpul articolelor nu a fost atins; pe ele lucrează alte două sesiuni.

## 1. Cele 11 pagini-hub – LIVE
Am ales temele după etichetele românești ale articolelor. Fiecare pagină „Ghid complet: …” are: introducere (fără promisiuni, doar mențiuni UE autorizate), lista tuturor articolelor publicate din temă, grupată pe subteme, produsele Prime Supplements ale temei și linkuri spre colecție. Titlul SEO și meta sunt setate separat.

| Pagina | Articole | Produse | Colecție |
|---|---|---|---|
| [/pages/ghid-creatina](https://primesupplements.ro/pages/ghid-creatina) | 21 | 3 | creatina, suplimente-pentru-incepatori |
| [/pages/ghid-proteine](https://primesupplements.ro/pages/ghid-proteine) | 21 | 4 | pudra-proteica |
| [/pages/ghid-aminoacizi](https://primesupplements.ro/pages/ghid-aminoacizi) | 20 | 4 | aminoacizi |
| [/pages/ghid-vitamine-si-minerale](https://primesupplements.ro/pages/ghid-vitamine-si-minerale) | 30 | 6 | vitamine-si-minerale, vitamine-pentru-iarna |
| [/pages/ghid-pre-workout](https://primesupplements.ro/pages/ghid-pre-workout) | 17 | 6 | suplimente-pre-workout, suplimente-intra-workout |
| [/pages/ghid-arzatoare-de-grasimi](https://primesupplements.ro/pages/ghid-arzatoare-de-grasimi) | 12 | 5 | arzator-de-grasimi |
| [/pages/ghid-crema-de-orez](https://primesupplements.ro/pages/ghid-crema-de-orez) | 11 | 5 | crema-de-orez |
| [/pages/ghid-sanatate](https://primesupplements.ro/pages/ghid-sanatate) (Prime Health) | 12 | 6 | prime-health |
| [/pages/ghid-gainer](https://primesupplements.ro/pages/ghid-gainer) | 9 | 1 | (link spre ghidul de proteine) |
| [/pages/ghid-alimente](https://primesupplements.ro/pages/ghid-alimente) (unturi, ovăz, fibre) | 9 | 5 | alimente-sanatoase |
| [/pages/ghid-batoane-proteice](https://primesupplements.ro/pages/ghid-batoane-proteice) | 6 | 4 | batoane-proteice |

- **Verificat live:** toate răspund 200, au un singur H1, între 341 și 610 cuvinte și meta de 139–156 de caractere. Titlurile SEO de 66–70 de caractere (creatină, proteine, vitamine, sănătate) au fost scurtate sub 65.
- Toate articolele din pagini sunt verificate publicate în Admin API. Singurul depublicat între timp (21:10, de o sesiune de blog), `la-ce-ajuta-creatina-mentiunea-autorizata`, a fost scos din hub-ul de creatină și din „Citește și” la plicurile Ready To Go.
- Băuturi (3 articole), Colagen (1) și „Suplimente de sală” (1) nu au primit hub, pentru că sunt prea mici.
- Listele sunt statice (HTML în pagină). Când apar articole noi pe o temă, trebuie adăugate în hub. Cel mai simplu e ca rutina de blog sau o sesiune de întreținere să le actualizeze lunar.

## 2. Copia de temă (aceeași: „Prime – Citește și + Pentru cine (28.11)”, `194499117431`)
Tema activă era tot „Despre noi ISO 22000” (`194498101623`), deci schimbările merg în aceeași copie. Marius publică o singură dată, cu tot.
- `templates/blog.json`: **13 articole pe pagină** (primul mare + 12 în grilă), față de 7 până acum. Sub titlul blogului apare un rând „Ghiduri complete:” cu linkuri spre cele 11 hub-uri, în textul deja prevăzut de temă în banner, fără element nou de design.
- `sections/main-blog.liquid`: bara de filtre **ascunde etichetele interne** (orice etichetă care conține „:”, adică `hub:`, `intent:`, `produs:`). **Problemă găsită azi:** pe blogul live au reapărut ~80 de butoane `hub:…` / `intent:…` (fiecare cu propria pagină `/tagged/`, noindex), aduse de articolele noi. Regresia fusese corectată pe 18.11 prin scoaterea etichetelor; acum filtrul din temă o oprește definitiv, indiferent ce etichete primesc articolele.
- `snippets/prime-ghid-produs.liquid`: „Citește și” sare peste articolele depublicate.
- Paginile `/blogs/news/tagged/...` rămân noindex, cum cere planul.

## 3. Ce rămâne
- **Marius:** previzualizează și publică tema „Prime – Citește și + Pentru cine (28.11)”. Pe lângă blocul de produs, aduce acum și paginarea, rândul de ghiduri pe blog și filtrul de etichete.
- **Opțional:** linkuri din colecții spre hub (de exemplu colecția Creatină → `/pages/ghid-creatina`). Cer o mică schimbare în șablonul de colecție sau în `seo_text`; nu le-am făcut azi.
- **Sesiunile de blog:** articolele noi primesc din nou etichete `hub:` și `intent:`. Filtrul din temă le ascunde, dar ar fi bine ca rutina să nu le mai adauge sau să le adauge ca metafield, nu ca etichetă.

## 4. Completare 29.11: colecții → hub
Marius a publicat tema pe 29.11; am verificat live blocul de produs, rândul de ghiduri de pe blog și bara de etichete fără `hub:` / `intent:`. Linkurile din colecții spre hub-uri sunt făcute: câmpul `custom.ghid_hub` pe 15 colecții și un rând sub ghidurile colecției, în copia „Prime – ghid din colecții (29.11)” (`194500002167`). Așteaptă publicarea de către Marius.

## 5. Completări 29.11 (Marius: „da la toate, fă-le pe rând”)
1. **Meniu:** „Suplimente pentru începători” și „Vitamine pentru iarnă” sunt în meniul „Shop”, imediat după „Toate produsele”, pe mobil (`main-menu`) și pe desktop (`main-menu-desktop`). Restul meniului e neschimbat. Verificat pe homepage.
2. **Cele 4 colecții cu un singur produs** (Creapure, monohidrată, izolat, whey 2 kg): nu se creează (decis 29.11).
3. **Bing Shopping:** nicio schimbare. Conversația cazului Microsoft 7111834858 are ultimul mesaj de la noi (24.11), Microsoft n-a mai răspuns. Bing rămâne blocat de verificarea identității (AIV) a contului G145RDYP, pe care doar Marius o poate face (`PASII-LUI-MARIUS-2026-11-24.md`).
4. **Feed-ul Google:** toate cele 433 de variante publicate care au SKU/EAN sunt în Merchant Center (431 de articole, toate aprobate; 110 marcate fără stoc). Lipsesc doar cele **97 de variante fără SKU**: 15 pachete din „Reduceri”, 7 variante Prime Whey Go și tricoul `mnx-cotton-t-shirt-basix-pastel-rose`. Simprosys le sare pentru că nu au cod. Ca să intre și ele, trebuie coduri EAN (sau coduri interne pentru pachete, cu `identifier_exists = false` în Simprosys). **Decizia și codurile sunt la Marius;** regula: SKU = EAN-13, fără coduri text.
5. **Etichetele `hub:` / `intent:`:** rămân. Le cere ghidul redacțional (`blog-automation/GHID-REDACTIONAL.md`), iar rutina le folosește ca să nu scrie de două ori același subiect. Pe blog nu mai apar ca butoane, datorită filtrului din temă.
6. **Actualizare lunară a paginilor-hub:** sarcină programată locală `prime-pagini-hub-lunar`, pe data de 3 a fiecărei luni la 10:00. Adaugă articolele noi publicate pe fiecare temă și scoate articolele depublicate (doar listele, prin Admin API), scrie în JURNAL și face commit. Nu atinge tema și nu publică nimic altceva. Prima rulare: 3.12.2026.
