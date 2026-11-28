# Lotul 4: căutările cu afișări fără pagină (28.11.2026)

Aprobat de Marius pe 28.11 („aprob orice să fixezi aceste probleme cât mai repede și cât mai eficient”, după `seo/CRESTERE-ORGANICA-2026-11-28.md` punctul 3). Sursa golurilor: `seo/CAUTARI-FARA-CONTINUT-2026-11-25.md`. Fișierele (build, HTML, meta, verificare): `blog-automation/lot4-articole-noi-2026-11-28/`. Backup-ul versiunilor vechi: `backups/blog-lot4-2026-11-28/`.

## Înainte de scris: ce exista deja (fără canibalizare)
Am verificat toate articolele publicate (Admin API, titluri și handle-uri):
- **colagen**: niciun articol cu „colagen” în titlu → articol **nou**.
- **suplimente sală**: nicio pagină de blog; colecția `/collections/suplimente-sala` rămâne pagina de cumpărare → ghid **nou**, informativ, care trimite de 2 ori spre colecție.
- **bcaa ce este**: exista `bcaa-ce-sunt-si-beneficii` (13.10, scris în stilul vechi, cu „reducerea febrei musculare (DOMS)” și „combustibil pentru efort”) → **rescris pe aceeași adresă**, nu un articol nou (altfel concura cu el; `bcaa-doza-si-cand-se-iau` și `bcaa-vs-eaa` rămân pe unghiul lor).
- **adevărul despre coenzima Q10**: exista `coenzima-q10-rezultate`, curățat de mențiuni pe 16.10 și cu H2 „Adevărul despre coenzima Q10” → **doar titlul și SEO** schimbate.
- **cea mai bună spirulină**: există două articole publicate: `prospect-spirulina-cum-sa-alegi-spirulina-de` (H2 „Cea mai bună spirulină de pe piață…”) și `cea-mai-buna-spirulina-de-pe-piata-ce-iau-expertii-detoxifiere-calatorii` (titlu „Ce iau experții pentru detoxifiere…”). **Neatinse azi**, vezi „Ce rămâne”.
- **eliminarea apei (pastile)**: rămâne decizia din 25.11 (nu facem pagină dedicată: ar cere promisiuni interzise). Articolul `ceai-diuretic-…` e în coada sesiunii de rescriere; i-am propus acolo un H2 „pastile pentru eliminarea apei” pe varianta „diureticele sunt medicamente, doar cu medicul”.

## Ce s-a publicat (toate verificate live)
| Articol | Ce | Căutări țintă | Verificare live |
|---|---|---|---|
| [`colagen-hidrolizat-lichid-ce-este-cum-se-ia`](https://primesupplements.ro/blogs/news/colagen-hidrolizat-lichid-ce-este-cum-se-ia) | NOU, 1.882 de cuvinte, 4 surse PubMed + 2 regulamente UE | colagen hidrolizat (424), colagen hidrolizat lichid (133), colagen lichid hidrolizat (101), colagen lichid (98), colagen lichid pentru ten (58) | 200, `<title>` și meta noi, FAQPage cu 6 întrebări, BreadcrumbList, text identic cu fișierul, 7 linkuri interne toate 200 |
| [`suplimente-pentru-sala-ce-iti-trebuie-la-inceput`](https://primesupplements.ro/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput) | NOU, 1.700 de cuvinte, 4 surse PubMed + Reg. 432/2012 | suplimente sala (191) | 200, FAQPage cu 5 întrebări, text identic, 9 linkuri interne toate 200 |
| [`bcaa-ce-sunt-si-beneficii`](https://primesupplements.ro/blogs/news/bcaa-ce-sunt-si-beneficii) | RESCRIS (adresă și dată neschimbate: 14.06.2026), 1.493 de cuvinte, 3 surse PubMed + 2 regulamente | bcaa ce este (319), aminoacizi bcaa (41), aminoacizi bcaa efecte secundare (42) | 200, FAQPage cu 5 întrebări, text identic, linkuri 200 |
| [`coenzima-q10-rezultate`](https://primesupplements.ro/blogs/news/coenzima-q10-rezultate) | titlu + SEO: „Adevărul despre coenzima Q10: rezultate reale și mituri” | adevărul despre coenzima Q10 / coenzima q10 (283) | 200, `<title>`, meta și H1 noi, FAQPage prezent |

Scor (`blog-automation/scor-articol.mjs`): **100 SEO / 100 AI** la colagen, sală și BCAA.

**Pentru fiecare:** răspuns direct în primul paragraf, „Întrebări frecvente” cu `id="intrebari-frecvente"` (tema generează FAQPage), titlu ≤ 65, titlu SEO ≤ 60 și meta 140–155 de caractere trimise împreună, autor Marius Chera (caseta standard), marca „Prime Supplements” (0 apariții de „Prime” singur), fără furnizor/fabrică, fără mărci concurente.

**Mențiuni de sănătate:**
- Colagen: **nicio mențiune** (colagenul nu are). Mențiunea vitaminei C („contribuie la formarea normală a colagenului pentru funcționarea normală a pielii”) e explicată general și legată de Vitamina C 1000 mg, **nu** de Complete Collagen, pentru că eticheta lui nu declară cantitatea de vitamina C. Studiile despre piele/articulații sunt descrise cu limitele lor și cu „nu promitem” (FAQ „Colagenul lichid e bun pentru ten?” răspunde exact așa).
- Sală: proteine (creșterea masei musculare), creatină (3 g/zi, adulți, efort intens), vitamina D (funcția musculară), textele exacte din Reg. 432/2012.
- BCAA: BCAA nu au mențiuni; mențiunea vine de la vitamina B6 din Recovery BCAA (1,5 mg = 106% VNR, „contribuie la metabolismul normal al proteinelor și glicogenului”).

**Poze (din biblioteca existentă, nimic generat):** colagen = `sedinta-foto-sala-complete-collagen-2` (principală) + `-1` în text (ședința Ana Savici); sală = `sedinta-foto-sala-crema-de-orez-4` (Mihai Diaconu) + `sedinta-foto-sala-produse-prime-whey-1` (fără persoane) în text; BCAA și Q10 = imaginile existente.

**Linkuri:** colagen → Complete Collagen (×4), Vitamina C 1000 mg, colecția Prime Health, articolele vitamina C pe vârste, EAA, câtă proteină pe zi. Sală → Prime Whey 2 kg, Creapure, colecțiile Suplimente de sală și Cremă de orez, articolele câtă proteină, când se ia proteina, ce este creatina, crema de orez înainte de antrenament. BCAA → Recovery BCAA, colecția Aminoacizi, BCAA doza, BCAA vs EAA **și ghidul nou de sală** (primul link spre el dinspre un articol existent).

**Etichete noi:** colagen `Colagen`, `hub:prime-health`, `intent:ce-este/beneficii:colagen-hidrolizat`; sală `Suplimente de sală`, `hub:suplimente-sala`, `intent:cum-alegi:suplimente-sala-incepatori`.

## Partea a doua (28.11, noaptea, Marius: „fă absolut tot”)
- **Spirulina:** `cea-mai-buna-spirulina-de-pe-piata-ce-iau-expertii-detoxifiere-calatorii` (titlu cu „detoxifiere”) e **ascuns** (nepublicat, nu șters; backup în `backups/blog-lot4-2026-11-28/`) și are **redirect 301** spre `prospect-spirulina-cum-sa-alegi-spirulina-de` (verificat: 301 → ținta corectă). `prospect-spirulina-…` e **rescris** pe aceeași adresă și dată: „Cea mai bună spirulină: cum o alegi și ce scrie în prospect”, 1.764 de cuvinte, 4 surse PubMed, scor 100/100; scoase „detox”, „stres oxidativ”, „recuperare”, „Am slăbit cu spirulina?”; spune explicit că spirulina nu are mențiuni autorizate. Live: 200, FAQPage cu 6 întrebări, text identic, linkuri 200. Textul alternativ al imaginii a fost și el înlocuit. Sursa: `blog-automation/lot4-articole-noi-2026-11-28/build-spirulina.mjs`.
- **Linkuri spre articolele noi:** câte o propoziție cu link în `vitamina-c-doza-pe-varste` și `vitamina-c-naturala-sintetica-exista-diferente` (→ colagen), `cand-se-ia-proteina` și `gainer-ce-este-cum-functioneaza-cine-are-nevoie` (→ ghidul de sală). Doar `body` schimbat; live identic cu fișierele din `lot4-articole-noi-2026-11-28/linkuri/`. Acum colagenul are 2 linkuri interne, ghidul de sală 3 (cu BCAA).
- **Pinterest:** pinurile `pinterest-pin-163.jpg` (colagen) și `164.jpg` (sală) făcute cu `make-pins.ps1`, urcate în Shopify Files (200 pe CDN) și adăugate în `social/pinterest/pinuri-articole/lista.json` fără `programat_pinterest`, deci le programează sarcina `pinterest-coada-saptamanala` de luni (30.11).
- **Creatina:** dată sesiunii de rescriere. Înainte de predare, `ce-este-creatina` apucase să fie publicat cu titlul „Ce este creatina: la ce ajută, beneficii, doză și mituri”, H2 cu mențiunea UE și FAQ „La ce ajută / Care sunt beneficiile” (scor 100/100, corpul live verificat în Admin). `la-ce-ajuta-…` și `creatina-sau-creatinina-…` neatinse; restul îl face sesiunea de rescriere. Fișiere: `lot4-articole-noi-2026-11-28/creatina/`.
- **Retenția de apă:** Marius a întrebat dacă facem mai multe articole în direcția ceaiului diuretic. Răspuns: da, ca sesiune separată (grup de 3–4 articole din căutările reale din Search Console, cu „da” înainte de publicare); cardul e propus.

## Ce rămânea (rezolvat mai sus, păstrat pentru istoric)
1. **Linkuri dinspre articole existente spre cele noi** (cerința „2–3 linkuri”): acum ghidul de sală are 1 (din BCAA), colagenul 0. Propunere: o propoziție în `vitamina-c-doza-pe-varste` și `vitamina-c-sportivi-doza-ce-spune-ue` (→ colagen), în `cand-se-ia-proteina` și `gainer-ce-este-cum-functioneaza-cine-are-nevoie` (→ sală). Nu atinge articolele din coada sesiunii de rescriere.
2. **Spirulina („cea mai bună spirulină”, 273):** `cea-mai-buna-spirulina-de-pe-piata-ce-iau-expertii-detoxifiere-calatorii` e publicat cu „detoxifiere” în titlu (încalcă regulile). Propunere: îl ascundem cu redirect 301 spre `prospect-spirulina-cum-sa-alegi-spirulina-de` (ca pe 13.11 la `spirulina-beneficii-doza-optima`), iar pe acesta îl rescriem cu titlul „Cea mai bună spirulină: cum o alegi după etichetă și prospect” (scoatem „protecție împotriva stresului oxidativ”, „recuperare sportivă”, „Am slăbit cu spirulina?”). `adevarul-despre-spirulina-…` (rescris pe 16.11) rămâne pe „adevărul/studii/cura”.
3. **Comasarea creatinei** (rândul 2 din `CAUTARI-FARA-CONTINUT`: `ce-este-creatina` / `la-ce-ajuta-creatina-mentiunea-autorizata` / `creatina-sau-creatinina-diferenta`): **nu e la nimeni** (confirmat de sesiunea de rescriere pe 28.11) → de făcut în sesiunea următoare.
4. **Pinterest:** cele 2 articole noi intră la lotul lunar de articole (`social/pinterest/PINTEREST-2026-11-24.md`, pasul 2: export → `build-lista.mjs` → `make-pins.ps1 -Only <handle>` → Files → CSV).
5. **Măsurare:** Prime Vizibilitate (raportul de luni) și panelul lunar; articolele noi apar de obicei în 2–8 săptămâni.

## Coordonare cu sesiunea de rescriere (28.11, `seo/RESCRIERI-POZITII-5-10-2026-11-28.md`)
- Nu se suprapune nimic cu lotul 4.
- **Nu atinge acum** (modificate de ea azi): `cand-se-ia-vitamina-d3-k2`, `cata-proteina-trebuie-zi-calcul-greutate-obiectiv`, `magneziu-seara-somn-il-iei-doza`, `scortisoara-ceylon-…`, `creapure-vs-creatina-…`, plus linkurile adăugate în `cata-vitamina-d-zi-doze-analize-greseli`, `vitamina-d-iarna-scade-mentii`, `zinc-magneziu-seara-combinatia-zma-explicata`, `semne-deficit-magneziu-sa-urmaresti`, `retete-crema-orez-6-idei-dulci-proteice`, `retete-rapide-proteina-whey-micul-dejun`. Pentru linkurile spre articolele noi alege alte articole (cele propuse la punctul 1 sunt libere).
- `ceai-diuretic-…` și `taurina-…` rămân neschimbate până la măsurătoarea din 26.12; H2-ul „pastile pentru eliminarea apei” e notat pentru după ea.

## Lecție de lucru
Corpul articolului se trimite prin conectorul Shopify copiat de mână; la BCAA au scăpat două greșeli de transcriere, prinse de `verifica-live.mjs` (comparație cuvânt cu cuvânt) și corectate. Verificarea „text identic” rămâne obligatorie după fiecare publicare.
