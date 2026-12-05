# Plan: adaptăm site-ul la noutățile Google din decembrie 2026

Cerut de Marius pe 6.12.2026: „hai să ne updatăm și noi site-ul la aceste noi facilități și noutăți, fă un plan pas cu pas”.
Bază: `google/NOUTATI-GOOGLE-2026-12-06.md`. Costul tuturor pașilor: 0 lei, pentru că nu folosim aplicații sau unelte plătite.

## Situația din 6.12 (verificat)
- Pe site nu există buton „Favorite” / Preferred Sources (am verificat codul paginii principale).
- Browserul aplicației nu mai e autentificat la Google, deci Search Console cere din nou login pe contact@.
- Raportul AI din GSC l-am citit ultima dată pe 26.10, când arăta doar afișări. Clicurile din AI nu au fost citite niciodată.
- Rețele care se pot lega de GSC: Instagram `primesupplements_ro`, YouTube `@primesupplementsro`, TikTok `@primesupplements.ro`. Facebook și Pinterest nu sunt acceptate de Google.
- Deja în calendar: panelul AI pe 13.12 (`/search`), ghidul 02 după 26.12, refacerea auditului pe 30.12.

## Pașii

### Pasul 0 – Marius: login Google în browserul aplicației (1 minut)
Contul contact@primesupplements.ro în panoul de browser din aplicație. Toți pașii 1–2 și 5 depind de el.

### Pasul 1 – Citim noile date AI din Search Console (Claude, doar citire)
- Setări → „Search generative AI”: confirmăm că site-ul e **inclus**. Fără asta nu putem apărea ca „Favorite” în AI Mode și AI Overviews.
- Raportul Generative AI pe ultimele 28 de zile: clicuri, afișări și CTR pe pagini, comparate cu 26.10.
- Insights → cardul „Generative AI features”, dacă îl avem deja: temele de întrebări, cota de afișare și temele în creștere sau în scădere.
- Rezultat: `google/GSC-AI-CLICURI-2026-12.md`, cu topul paginilor din AI și temele unde nu apărem.

### Pasul 2 – Verificăm că apărem în instrumentul Favorites (Claude)
`google.com/preferences/favorites?q=primesupplements.ro`: confirmăm că domeniul poate fi ales. Doar domeniul întreg e eligibil, nu /blogs.

### Pasul 3 – Butonul „Adaugă la favorite” (Claude pregătește, Marius aprobă designul)
- **Recomandat: un link sau o insignă** spre `https://www.google.com/preferences/favorites?q=primesupplements.ro`. Nu încarcă niciun script Google pe site, deci nu încetinește pagina și nu adaugă cookie-uri noi de cerut în bannerul de consimțământ.
- Unde apare: în subsolul site-ului (o linie mică, „Vrei mai mult Prime Supplements în Google? Adaugă-ne la favorite”) și la finalul articolelor de blog. Opțional: în subsolul e-mailurilor din theMarketer (test întâi la Marius și Adelina) și pe pagina Contact.
- Varianta B: butonul oficial Google (script `news.google.com/swg/js/v1/publisher.js` + `<div google-favorites-btn data-label="source">`). Arată mai „oficial”, dar încarcă un script extern.
- Fluxul: o copie a temei nepublicată, o captură pentru Marius, apoi publicarea numai cu „da” (designul nu se schimbă fără aprobare).

### Pasul 4 – Legăm rețelele sociale de Search Console (Marius ~15 min, Claude ghidează)
- GSC → Adaugă proprietate → platformă: Instagram, YouTube, TikTok. Verificarea cere login pe fiecare rețea, deci o face Marius.
- După 2–3 zile apar datele: ce postări și video ale noastre apar în Google și în AI. Când Google îl activează la noi, apare automat și panoul unificat site + rețele.
- Folosire: temele care cresc în Google devin idei de reel sau story (le trecem în planul Instagram).

### Pasul 5 – Pe 13.12: panelul AI plus temele reale din GSC (Claude)
- Panelul lunar de 29 de întrebări (`/search`) se compară cu temele reale din cardul AI.
- Temele cu cotă 0–20 % și cu volum devin propuneri de articole sau secțiuni noi, care intră în coada SEO existentă cu „da” de la Marius.
- Dacă API-ul Search Console oferă și datele AI, le adăugăm în tab-ul „Vizibilitate AI” din aplicația Prime Vizibilitate; altfel rămâne citire lunară manuală.

### Pasul 6 – Conținut pe care AI-ul îl preferă (decembrie–ianuarie, pe rând, cu „da”)
- **Experiență proprie**, nu liste generice: teste făcute de noi (de exemplu cum se dizolvă crema de orez în apă rece sau caldă, gust și textură pe arome, rutina reală a sportivilor din portofoliu). Numai mențiuni de sănătate autorizate în UE.
- **Poze și video pe pagini.** O căutare din cinci în AI Mode e cu voce, poză sau document, iar Google Lens recunoaște produsul după ambalaj. Pe primele 10 pagini din AI (din pasul 1) adăugăm poze reale din ședințe și, unde avem, un video scurt, cu alt text în română. Rămâne regula: fără packshot ca imagine principală pe blog.
- Ordinea: întâi paginile care au deja afișări în AI, dar CTR mic.

### Pasul 7 – Core update-ul din decembrie (Claude, automat)
- Înainte să pornească: o captură GSC (clicuri, poziții, top pagini).
- Cât rulează (~2 săptămâni): fără schimbări mari de structură sau de titluri pe multe pagini deodată.
- După ce se încheie: comparăm înainte cu după și includem rezultatul în auditul din 30.12.

### Pasul 8 – Prezență autentică în discuții (regulă, nu proiect)
Google spune că AI-ul citește și forumuri, recenzii și video. Răspundem doar declarat, ca Prime Supplements, și doar unde ajută. Fără recenzii sau postări plătite nedeclarate, deci nimic din ce ar arăta ca spam.

## Ce NU facem (nu se aplică în România)
- Raportul „AI performance insights” din Merchant Center: doar SUA, Canada, Australia, India și Noua Zeelandă.
- Checkout-ul direct din AI Mode (UCP): doar SUA, Canada și Australia.
- Search profile: pragul e de 10.000 de urmăritori și deocamdată e doar pentru SUA.

## Calendar propus
| Când | Pas | Cine |
|------|-----|------|
| 6–7.12 | 0, 1, 2 | Marius (login), apoi Claude |
| 8–10.12 | 3 (captură → „da” → publicare) | Claude + aprobarea lui Marius |
| când are Marius 15 min | 4 | Marius, ghidat |
| 13.12 | 5 | Claude |
| decembrie–ianuarie | 6 | Claude, fiecare lot cu „da” |
| la pornirea core update-ului | 7 | Claude |
