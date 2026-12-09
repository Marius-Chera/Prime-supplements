# Plan de acțiune pe 90 de zile (9.12.2026 – 8.03.2027)

Planul continuă `seo/PLAN-DUPA-BLACK-FRIDAY-2026.md` (cei 20 de pași aprobați pe 25.10). Nu îl înlocuiește. Unde un punct de aici e același cu un pas de acolo, scrie „= Pasul N”. Punctele noi, apărute din auditul de azi, sunt marcate **NOU**.

## Reguli care țin planul în loc

- **Până trece actualizarea Google (core update):** fără schimbări mari de titluri și de structură. Articolele aflate în măsurare nu se ating până la 26.12.
- **24.12 – 6.01:** pauză. Rulează doar rutinele și măsurătorile.
- **Orice schimbare vizibilă în temă** se face pe o copie a temei și se publică doar cu „da” de la Marius.
- **Nu se schimbă:** H1-ul „Hardcore Sports Nutrition” (marcă OSIM 212389), stocuri, statusuri de produse, coduri de reducere.
- **Nu se fac:** linkuri cumpărate, recenzii false, pagini cu nume și prețuri de concurenți.
- Cine face: **C** = Claude, din aplicația de pe calculator. **M** = Marius (decizie sau „da”). **Ext** = text pentru extensia Chrome, dat de Claude.

## Ordinea după impact (pe scurt)

| # | Ce | Impact | De cine depinde |
|---|---|---|---|
| 1 | Recenzii pe produse și recenzii independente | mare | M: pornirea fluxului Judge.me aprobat pe 16.11 |
| 2 | Colecții pe intenție (izolat, creatină monohidrată, EAA, BCAA…) = Pasul 12 | mare | M: da/nu pe listă |
| 3 | Mențiuni și linkuri de pe site-uri românești = Pasul 17 | mare | M: „da” pe mesajele din `seo/LINKURI-TINTE-2026-12-09.md` |
| 4 | Descrierea o singură dată în HTML pe 80 de produse **NOU** | mediu | C, pe temă copie; M publică |
| 5 | Viteza pe mobil la colecții (LCP peste 8 s în testul de laborator) **NOU** | mediu | C, pe temă copie; M publică |
| 6 | Linkuri din conținut spre colecții + blocul „Citește și” = Pasul 13 | mediu | C; afișarea cere „da” |
| 7 | Tabele nutriționale HTML, GTIN, schema Store, program unic | mediu | C + M |
| 8 | Igienă: 12 linkuri prin redirect, titluri lungi, `llms.txt` | mic | C |

---

## Săptămâna 1 · 9–15 decembrie · igienă fără risc

**Temă Shopify** (toate pe o copie a temei, invizibile pentru client)
- **NOU** Schema `Store` pe `/pages/magazin-suplimente-sibiu`, cu `openingHoursSpecification` și `geo` (acum e doar pe Contact și Despre noi, fără program). C pregătește, M publică.
- **NOU** `BreadcrumbList` pe `/collections` (singura pagină indexabilă fără).

**Conținut**
- **NOU** Cele 12 linkuri interne care trec printr-un redirect se schimbă cu adresa finală (lista: `date/2026-12-09/probleme-pe-url.csv`, cod `link_intern_redirect`). Include `/pages/ghid-arzatoare-de-grasimi` (5 articole ascunse, găsit și pe 8.12) și `/collections/arzator-de-grasimi`. C.
- **NOU** `llms.txt`: secțiuni „Produse principale” și „Ghiduri” (detalii în `AUDIT-AI.md` §3). C.
- Programul: un singur text, cu cele trei programe numite clar (suport telefonic, expediere, magazin Sibiu), pe Contact, Politica de livrare, pagina Sibiu și `llms.txt`. M confirmă orele (deschis deja în `DE-FACUT.md`); C aplică.
- **NOU** `/policies/privacy-policy` are același titlu ca `/pages/politica-de-confidentialitate` și nu are meta description. Linkurile interne se duc spre pagina `/pages/…`; politica Shopify rămâne (nu se poate șterge). C.

**În afara site-ului**
- M: „da” pe primele trei mesaje din `seo/LINKURI-TINTE-2026-12-09.md` (CSU Sibiu, Valahia Warriors, FRCF). C le trimite de pe contact@.
- M: pornirea fluxului de cerere de recenzii Judge.me (= Pasul 15; text pentru extensie există în `recenzii/`).
- Măsurători: panelul `/search` în jur de 13.12 (cu întrebarea nouă despre haine MNX), Radar AI pe 14.12.

## Săptămâna 2 · 16–22 decembrie · produse

**Temă Shopify**
- **NOU** Descrierea de produs o singură dată în HTML. Acum, pe 80 de produse, același text e în acordeon, în tab-ul vizibil, în tab-ul ascuns și în secțiunea vizuală (dovadă: `/products/baton-proteic-capsuni`, același H2 de 5 ori, 519 KB). C face varianta pe temă copie și măsoară HTML-ul înainte și după; aspectul paginii nu se schimbă. M publică.
- **NOU** Ordinea titlurilor pe produs: „Merge perfect cu” e H3 înaintea primului H2 (194 de produse). Se schimbă doar eticheta, nu aspectul. C.

**Conținut**
- FAQ pe restul suplimentelor (= Pasul 10) și întrebarea „De unde cumpăr … în România?” pe Creapure, Prime Whey 2 kg, Recovery Glutamin, colecțiile cremă de orez și aminoacizi (propuse deja pe 7.12 ca E4 și E7). C.
- **NOU** Tabel nutrițional ca tabel HTML pe produsele alimentare care îl au doar în poză sau ca text. Încep cu cele 7 fără nicio valoare în text (pachete și plicuri; lista în `probleme-pe-url.csv`, cod `produs_fara_tabel_nutritional`). Valorile se iau de pe etichetă; M confirmă unde nu am eticheta. C.
- GTIN pe pachete (13 pachete + `unt-de-caju` nu au): = Pasul 19; depinde dacă există coduri de bare pentru pachete. M.

**În afara site-ului**
- M: „da” pe următoarele mesaje din lista de linkuri (cluburile partenere care nu ne afișează).
- Radar AI pe 21.12.

## Săptămânile 3–4 · 23 decembrie – 5 ianuarie · pauză și măsurători

- Nimic nou pe site.
- 26.12: se încheie fereastra de măsurare a articolelor; C citește pozițiile din Search Console și notează ce s-a mișcat.
- 30.12: refacerea auditului pe 5 piloni (deja în `DE-FACUT.md`).
- C pregătește, fără să publice: textele pentru colecțiile noi (săptămâna 5), lista de articole fără surse (41), varianta de temă pentru viteză.

## Săptămâna 5 · 6–12 ianuarie · colecții

**Temă Shopify**
- Titlurile de colecție (H1) aprobate pe 13.11 se aplică (= Pasul 11), dacă actualizarea Google s-a încheiat.

**Conținut**
- **Colecții pe intenție (= Pasul 12), cu dovada de azi.** În Google.ro, la „izolat proteic”, „creatina monohidrata”, „bcaa”, „eaa”, „mass gainer”, „proteina vegana”, pe prima pagină sunt subcategorii dedicate (GymBeam, Nutriland, MyProtein, Pro Nutrition). Noi nu apărem. Catalogul nostru e însă îngust: un izolat (Pure Isolate), un EAA, un BCAA, un gainer, nicio proteină vegană, trei proteine whey, trei creatine. O colecție cu un singur produs nu bate o categorie cu zeci de produse și riscă să concureze cu propria pagină de produs (motivul pentru care aceste colecții au rămas necreate). De aceea:
  - la izolat, EAA, BCAA, gainer, glutamină, **pagina de produs e ținta**: cuvântul căutat în titlu și în primul paragraf, tabel, FAQ, linkuri din articolele temei cu textul pe cuvântul căutat;
  - colecțiile din Pasul 12 care au cel puțin 3 produse (creatină există deja; whey 2 kg, vitamine de iarnă și începători există) rămân cum sunt; lista celor 6 colecții noi din Pasul 12 se reduce la cele cu minimum 3 produse. M: da/nu.
  - la cuvintele generale („proteine”, „suplimente nutritive”, „vitamine și minerale”) pe prima pagină sunt retaileri mari, farmacii și clinici. Acolo nu e realist un loc pe prima pagină în 90 de zile; ținta sunt cuvintele cu marcă de ingredient și cele de nișă, unde deja suntem aproape (cremă de orez 3, Creapure 8, gainer 7).
- **NOU** `/collections/arzator-de-grasimi` are titlul „L-carnitină, Thermo Core și Water Out”, fără cuvântul căutat. De pus în aceeași listă de titluri cu Pasul 11. Atenție la mențiunile de sănătate: titlul numește categoria, nu promite slăbire. M.

**În afara site-ului**
- Profilurile unde lipsesc recenzii: Trustpilot (3 recenzii pe 4.12), Google (26). Linkul de recenzie e deja în e-mailul de expediere; C verifică lunar numărul.

## Săptămâna 6 · 13–19 ianuarie · legături interne

**Temă Shopify**
- Blocul „Citește și” pe produse (= Pasul 13): produs → ghid. Cere „da” (element vizibil).

**Conținut**
- **NOU** Linkuri din textul articolelor spre colecții. Azi, colecțiile sunt legate aproape numai din meniu: din conținut vin linkuri din 42 de pagini spre proteine, 25 spre creatină, 21 spre pre-workout, 13 spre aminoacizi și câte una spre „suplimente pentru începători” și „vitamine pentru iarnă”. Țintă: fiecare articol are un link în text spre colecția temei lui, cu textul linkului pe cuvântul căutat. Se face după 26.12, în loturi de 20 de articole. C.
- **NOU** Cele 20 de haine aflate la 4–5 clickuri de prima pagină: colecțiile de haine au paginare lungă. Soluție: subcolecții pe tip (tricouri, maiouri, hanorace, pantaloni) legate din colecția-mamă. M: da/nu.
- Paginile-hub `/pages/ghid-…` (= Pasul 14): au 318–588 de cuvinte și niciun tabel. Se completează cu un tabel-rezumat și cu toate articolele temei.

## Săptămânile 7–8 · 20 ianuarie – 2 februarie · conținut care se citează

**Temă Shopify**
- **NOU** „Actualizat la [data]” vizibil pe articole, lângă autor. Data există deja în schemă pe toate cele 182; în pagină apare la unul. Cere „da” (element vizibil).

**Conținut**
- **NOU** Surse la cele 41 de articole fără niciun link științific (lista: cod `articol_fara_surse`). Sursele se iau din `blog-automation/SURSE-PUBMED.md`, doar studii verificate. C, 10 pe săptămână.
- **NOU** Haine: 116 produse și niciun articol despre haine de sală. Articolul N12 (tricouri și maiouri de sală) e deja propus pe 7.12; se adaugă un ghid de mărimi MNX. C scrie, M aprobă.
- Articolele de pe pozițiile 8–20 din Search Console (`seo/OPORTUNITATI-POZITII-8-20-2026-11-16.md`): se reiau cu datele de după 26.12.
- Decizie M (nu e nouă, rămâne a lui): articole de tip „cele mai bune …” fără nume de concurenți, doar cu produsele noastre pe criterii. Căutările de azi arată că acest tip de pagină câștigă la „cea mai bună proteină/creatină”.

**În afara site-ului**
- Restul mesajelor din lista de linkuri (presă locală din Sibiu, antrenori, săli partenere). Țintă din Pasul 17: 5 domenii noi până în martie.

## Săptămânile 9–10 · 3–16 februarie · viteză pe mobil

Toate pe temă copie, cu măsurătoare înainte și după (`scripts/viteza-lighthouse.mjs`).
- **NOU** Poza de sus de pe colecții (elementul cel mai mare de pe ecran): pe mobil se încarcă în peste 8 secunde în testul de laborator, și azi, și pe 17.11 (5–6 s atunci). E o poză de 4000 px. De servit o variantă mică pe telefon și de verificat atributul `sizes`.
- **NOU** Scriptul Judge.me (`loader.js`): 0,7–1,8 secunde de lucru pe procesor pe fiecare pagină, inclusiv pe prima pagină. De încărcat după ce pagina e folosibilă.
- **NOU** Scripturile scrise direct în HTML: aproximativ 237 KB pe pagina de produs (setări Pandectes 52 KB, Judge.me 36 KB, theMarketer aproximativ 21 KB, chat 17 KB). De văzut care se pot muta sau scurta din setările aplicațiilor; nu se dezinstalează nimic fără „da”.
- **NOU** 881 de imagini fără lățime și înălțime în HTML (178 de pagini), aproape toate în articole. Se adaugă din șablonul de articol.
- Prima pagină: 782 KB de HTML, 125 de imagini, aproximativ 6.400 de elemente. De redus caruselele încărcate de la început (cere „da”, e vizibil).

## Săptămânile 11–12 · 17 februarie – 2 martie · Shopping și date de produs

- Titlurile din fluxul Simprosys = titlul SEO; coduri de bare (= Pasul 19).
- **NOU** Hainele nu au GTIN în schemă (115 produse). Unde există cod de bare real al producătorului (MNX), se trece. Unde nu există, în flux se declară „fără identificator” și se trece marca + codul producătorului; nu se inventează coduri.
- Pagina publică de recenzii (= Pasul 3), după ce Judge.me răspunde la mutarea celor 25 de recenzii de magazin.
- Blogul vinde (= Pasul 20): butoane spre produs pe primele 20 de articole după trafic.

## Săptămâna 13 · 3–8 martie · remăsurare

- Se rulează din nou `crawl.py`, `analiza.py`, `viteza-lighthouse.mjs`, apoi `compara.py`. Rezultatul: `date/<zi>/progres-fata-de-2026-12-09.md`.
- Panelul `/search` și Radarul AI din martie, comparate cu 13.12 și 14.12.
- Search Console: aceleași 29 de cuvinte din `date/2026-12-09/serp-google.json`, poziția medie pe 28 de zile.

## Ținte la 90 de zile (ce măsurăm, nu promisiuni)

| Indicator | Azi (9.12) | Sursă | Țintă 8.03 |
|---|---|---|---|
| Produse cu stele în Google (aggregateRating) | 66 din 209 | crawl | 110 |
| Cuvinte din cele 29 cu noi pe prima pagină Google.ro | 4 | `serp-google.json` | 8 |
| Scor Radar AI fără marcă | 13,3 din 100 (7.12) | repo | 20 |
| Domenii care ne leagă (Search Console) | 18 (23.11) | repo | 23 |
| HTML median pe produs | 439 KB median pe site | crawl | sub 350 KB |
| LCP mobil pe colecții (laborator) | peste 8 s | Lighthouse local | sub 4 s |
| Linkuri interne prin redirect | 12 | crawl | 0 |

Țintele sunt alese de mine ca reper de lucru. Nu sunt prognoze de trafic: fără Ahrefs sau Semrush nu pot estima volume de căutare.
