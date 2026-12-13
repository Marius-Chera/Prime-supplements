# Provocarea Prime Supplements – 30 de zile (5 ianuarie – 3 februarie 2027)

Aprobată de Marius pe 13.12.2026 („da”), după propunerea din `analiza-concurenta-2026-12-13/PROPUNERI-PACHETE-WINTER-ARC-COMPARATOR-2026-12-13.md` §C. Materialele de mai jos au fost pregătite pe 13.12.2026. **Nimic nu e trimis, postat sau pornit.** Pagina de pe site e creată, dar **nepublicată**.

Verificat înainte: în repo nu exista altă provocare pentru clienți. „Provocarea lunii” din 23.10 e pentru afiliați (video marcat ca reclamă, `afiliati/propunere-email-video-2026-12-01.html`), iar R7 din planul de Instagram (24.11) e o provocare de o zi la Evo Gym, cu premiu pe produs. Nu se suprapun.

## 1. Ce e în folder
| Fișier | Ce e |
|---|---|
| `PLAN-PROVOCAREA-30-ZILE-2027.pdf` | Planul gratuit, 9 pagini A4 (3,3 MB): copertă, cum funcționează, sală (3 zile A/B + varianta pe 4 zile), acasă + progresia pe săptămâni, alimentație, pași și somn, suplimente (opțional), tabelul de bifat, final |
| `PLAN-PROVOCAREA-30-ZILE-2027.html` | Sursa PDF-ului (generată) |
| `build-plan.mjs` | Scriptul: `node marketing/provocarea-30-zile-2027/build-plan.mjs` → HTML + PDF (Chrome headless) |
| `img/` | Pozele din ședințele foto, descărcate ca JPEG (Mihai Diaconu, Ana Savici, Paula Adelina Chera; un cadru doar cu produse) + logo-ul alb |
| `pagina-shopify.html` | Conținutul paginii de înscriere, identic cu ce e în Shopify |
| `emailuri.md` | E0 anunț (2 ian), E1 bun venit cu PDF-ul, S1–S4 săptămânale, F final cu punctele (2 variante) |
| `calendar-social.md` | 2 ian – 10 feb: story-uri zilnice, 9 postări, 10 reel-uri, textele lor și lista de filmări |
| `reclame.md` | Meta 150 lei (2–11 ian) în plafonul de 1.400, fără buget în plus; Google doar un sitelink; ChatGPT nimic |

## 2. Mecanica, pe scurt
- **Înscriere:** 2–11 ianuarie, pe pagina `primesupplements.ro/pages/provocarea-prime-30-de-zile`. Formular cu prenume (opțional), e-mail și bifa de acord (nebifată implicit): planul, mesajele provocării și newsletterul.
- **Ce face participantul:** 30 de zile, patru obiceiuri bifate zilnic (antrenament sau 30 de minute de mișcare, pași = media + 1.000/2.000, somn de cel puțin 7 ore, proteină la fiecare masă principală) și **un check-in pe săptămână**: postare sau story pe Instagram/Facebook cu **#ProvocareaPrimeSupplements** și @primesupplements_ro menționat.
  - Sunt 5 check-in-uri: S1 (5–11 ian), S2 (12–18), S3 (19–25), S4 (26 ian – 1 feb), Final (2–3 feb). Pentru puncte trebuie minimum 4.
  - Hashtag-ul: „#ProvocareaPrime30” din brief l-am înlocuit, pentru că brandul se scrie mereu „Prime Supplements”, nu „Prime” singur (regula din 26.11). Pe web nu apare niciunul dintre ele (căutat pe 13.12). **Marius îl caută o dată și în aplicația Instagram.**
- **Recompensa:** **500 de Prime Puncte** (= 15 lei reducere la o comandă de minimum 75 de lei, valabile 24 de luni) pentru **fiecare** participant care termină. Nu e cod nou, nu e giveaway, nu e tragere la sorți. Participarea nu cere nicio cumpărare.
- **Legătura cont – e-mail:** participantul ne trimite o dată numele contului de Instagram/Facebook (răspunde la e-mailul de bun venit sau ne scrie în DM adresa de e-mail). E în regulament (§7) și în e-mailurile E1 și S4.
- **Regulamentul** e pe pagină (10 puncte: organizator, perioadă, eligibilitate 18+ în România, check-in-uri, recompensă, verificare, sănătate, date personale, modificări).

## 3. Pagina de pe site
- **ID: `gid://shopify/Page/705167393143`**, handle `provocarea-prime-30-de-zile`, **nepublicată** (`isPublished: false`). Titlu SEO și descriere SEO puse împreună.
- Admin: `https://admin.shopify.com/store/primesupplements1/pages/705167393143` (de acolo se vede și previzualizarea).
- **Formularul:** e același formular „customer” pe care îl generează tema în subsol (`form_type=customer`, trimis la `/contact`), scris direct în conținutul paginii, cu etichetele `newsletter, provocare-2027`. **Tema nu s-a modificat** și nu s-a folosit niciun șablon nou (pagina folosește șablonul implicit `page`). După trimitere, un mic script din pagină arată mesajul „Gata, te-ai înscris!”.
- Pozele de pe pagină sunt cele din Shopify Files (`sedinta-foto-*`).
- **Limită de știut:** formularul creează clientul în **Shopify**, nu în theMarketer (ca și footer-ul, problemă cunoscută din auditul theMarketer). De aceea e nevoie de pasul de sincronizare de la §4.

## 4. Cum circulă datele (fără date personale în repo)
1. Formularul → client Shopify cu eticheta `provocare-2027`, abonat la e-mail.
2. **Sincronizarea (recomandată):** între 2 și 11 ianuarie, de 2 ori pe zi, Claude citește din Shopify clienții cu eticheta `provocare-2027` și îi adaugă în theMarketer cu tag-ul `provocare-2027` (conectorul theMarketer). Adresele nu se scriu nicăieri în repo.
   - **Alternativa:** un formular theMarketer pus doar pe această pagină, cu tag-ul direct. Prin conector, regulile de afișare ale pop-up-urilor theMarketer permit doar tipuri de pagini (acasă, categorie, produs), nu o adresă anume; în aplicație poate exista „URL conține”. Se verifică în theMarketer, doar dacă Marius preferă varianta asta.
3. În theMarketer, automatizarea E1 pornește la **„Tag added: provocare-2027”** (trigger-ul există pe cont, verificat pe 13.12) și trimite planul imediat.
4. **Evidența check-in-urilor:** un Google Sheet privat în Drive-ul contact@ („Provocarea 2027 – check-in-uri”), cu contul IG/FB, e-mailul și bifele S1–Final. **Se șterge până pe 30.04.2027** (scris în regulament). Check-in-urile se citesc zilnic din mențiunile @primesupplements_ro și din hashtag (Adelina sau Marius pe telefon; Claude poate citi mențiunile din inboxul Zernio, doar citire).
5. **Punctele se acordă manual** (codul aplicației Prime Puncte nu se atinge; altă sesiune lucrează acum în el):
   - Shopify Admin → Aplicații → **Prime Puncte** → „Client” → caută după e-mail → **ajustare manuală +500**, motiv obligatoriu: „Provocarea Prime Supplements 30 de zile – 2027”.
   - O face Marius, sau Claude în browser, cu lista finală aprobată de Marius. Termen: **până pe 10.02.2027**.
   - După fiecare acordare, Claude pune tag-ul `provocare-2027-terminat` în theMarketer (pentru e-mailul F-A).
   - **De verificat înainte de 1.02 (doar citire):** că panoul găsește și un client care nu s-a înscris încă în Prime Puncte. Dacă ajustarea cere înscrierea, punctele se dau pe măsură ce oamenii intră pe „Punctele mele”, iar e-mailul F-A le cere asta întâi.
6. Costul maxim: 15 lei reducere pe participant care termină și **doar** la o comandă de minimum 75 de lei (de exemplu, 100 de participanți care termină = cel mult 1.500 lei reducere, numai dacă toți comandă).

## 5. Ce trebuie să aprobe sau să facă Marius, și când
| Până pe | Ce | Cine |
|---|---|---|
| **20.12.2026** | Aprobă **PDF-ul** (texte, poze, citatul de pe pagina 2 pus în numele lui: „Rezultatele vin din ce faci în fiecare zi…”), hashtag-ul și **regulamentul** de pe pagină | Marius |
| 20.12 | Alege înscrierea: formularul Shopify + sincronizarea Claude (recomandat) sau formular theMarketer | Marius |
| 20.12 | Confirmă că **Mihai Diaconu și Ana Savici** sunt de acord să apară și pot filma; Paula la fel | Marius |
| 20.12 | Decide dacă păstrăm condiția Prime Puncte „recenzie în ultimele 30 de zile” la folosirea punctelor. E explicată cinstit în regulament și în e-mailul final, dar unii participanți fără comenzi nu o vor putea îndeplini imediat. Nu schimb nimic în aplicație | Marius |
| 28.12 | Aprobă **textele e-mailurilor**; apoi Claude le face în theMarketer ca ciorne, după design, și trimite testele la Marius și Adelina (cu „da”) | Marius → Claude |
| 30.12 | **Filmările** V1–V10 și cele 4 sfaturi de 15 s (`calendar-social.md`) | Marius + sportivii |
| 30.12 | Aprobă **reclamele** (`reclame.md`): Meta 150 lei, 2–11 ian | Marius |
| 31.12 | Claude urcă PDF-ul în Shopify Files, pune linkul în E1, creează automatizarea E1 (oprită), o testează și o pornește doar cu „da” | Claude |
| **1.01.2027 (cel târziu 2.01, 9:00)** | **Publică pagina**: Admin → Magazin online → Pagini → „Provocarea Prime Supplements – 30 de zile” → Vizibilitate: Vizibil. Apoi o înscriere de test cu adresa Adelinei (verificăm eticheta, sincronizarea și E1) | Marius |
| 2.01 | Linkul din bio (IG) pe pagina provocării; „da” pentru E0, P1 și campania Meta | Marius |
| 2–11.01 | Sincronizarea de 2 ori pe zi; story-urile și postările, după calendar | Claude / Adelina |
| 4–6.02 | Numărătoarea check-in-urilor și lista finală | Claude + Marius |
| 7–10.02 | Punctele în Prime Puncte, apoi e-mailurile F-A și F-B (cu „da”) | Marius / Claude |
| 15.02 | Raportul (înscrieri, cost pe înscriere, câți au terminat, comenzi după) | Claude |
| 30.04 | Ștergerea evidenței check-in-urilor (Google Sheet) | Claude / Marius |

## 6. Reguli respectate
- Fără cod de reducere nou, fără giveaway, fără tragere la sorți. Fără modificări de temă, produse sau aplicații (Prime Puncte neatins). Fără e-mailuri trimise și fără postări.
- Brandul scris „Prime Supplements”. Marius Chera: „antrenor de culturism din 2009”, vicecampion Mr. Olympia Amateur Spania 2016, „sportivii pregătiți de el au câștigat 10 carduri IFBB Pro”. Nu „IFBB Pro” el însuși și niciodată „nutriționist”.
- Fără promisiuni medicale, de slăbire sau de kilograme. Suplimentele apar doar ca opțiune, cu cele două mențiuni autorizate UE, cuvânt cu cuvânt (proteine; creatină, cu condiția de 3 g/zi), plus mențiunile obligatorii. Fără furnizor sau fabrică.
- Pozele: doar din ședințele foto, cu oameni identificați (Mihai Diaconu, Ana Savici, Paula Adelina Chera). Am scos cadrele cu sportiva în roșu și cu cea în alb de la Evo Gym (neidentificate) și cadrele cu bărbați neidentificați. Suci Lucian nu apare.
- Nicio dată personală în repo.
