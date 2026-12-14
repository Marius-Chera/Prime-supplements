# Canibalizare și linkuri interne spre paginile-pilon – 14.12.2026

Aprobat de Marius pe 14.12.2026 („bun, aprob, fă tu”). Scopul: Prime Supplements să urce în Google pe termenii mari (creatina, suplimente sala, aminoacizi esențiali, bcaa, izolat proteic, pre workout, proteina whey, gainer).

Perechile vin din Prime Vizibilitate, `gsc.canibalizare` (Search Console, 14.11–11.12.2026): sunt 25 de interogări unde Google arată două sau mai multe pagini ale noastre.
Fișierele de lucru (original, nou, scripturi, verificare) sunt în `blog-automation/canibalizare-linkuri-2026-12-14/`. Linkurile externe (backlinkuri) sunt separat, în `seo/LINKURI-TINTE-2026-12-09.md`.

**Pe scurt**
- **25 de perechi analizate.** Niciuna nu cere ștergere, ascundere sau redirect nou. Unde era nevoie, redirectul 301 era deja făcut (25–29.11).
- **25 de articole publicate modificate**, cu 43 de linkuri interne noi. Toate au 100 SEO / 100 AI / 100 GEO cu `scor-articol.mjs`, iar metafield-urile `custom.scor_*` sunt actualizate.
- **5 ghiduri completate** cu 14 articole care lipseau din liste: `ghid-creatina`, `ghid-proteine`, `ghid-aminoacizi`, `ghid-pre-workout` și `ghid-gainer`.
- **Ce a rămas neatins:**
  - articolele programate (~142);
  - handle-urile, imaginile, datele de publicare și titlurile SEO;
  - descrierile produselor;
  - tema și designul.

## 1. Perechile de canibalizare și decizia pentru fiecare

Poziția e media din Search Console pe perioadă. „Țintă” este pagina care trebuie să urce pe interogarea respectivă.

| Interogare | Afișări | Pagini (poziție) | Decizie | Ce s-a făcut |
|---|---|---|---|---|
| prime | 4.764 | / (4) · /collections/pudra-proteica (3,8) | Interogare de brand: e normal să apară mai multe pagini ale noastre | Nimic |
| thermo core | 1.143 | produs (1,8) · articol thermo-core-ghid (4,4) | Sănătos: ambele sunt în top 5, iar articolul trimite deja la produs | Nimic |
| prime nutrition | 465 | / (2,4) · pudra-proteica (1) | Brand | Nimic |
| pre workout | 418 | colecția pre-workout (15,3) · articolul pre-workout-ce-este-cum-se-ia (9,8) | Ținta e colecția. Articolul e deja unit prin 301 cu colecția (verificat cu curl pe 14.12) | Linkuri noi spre `/pages/ghid-pre-workout` și spre colecție (secțiunea 2) |
| prime omega 3 | 319 | produs omega-3 (7,4) · articol omega-3-peste-suplimente-alegi (8,4) | Ținta e produsul. Articolul are deja link spre el | Nimic. Articolul are 1.851 de cuvinte și scor AI sub 100 (lipsește definiția), așa că nu l-am atins în lotul acesta |
| colagen lichid hidrolizat | 179 | articolul colagen-hidrolizat-lichid (13) · complete-collagen (24,5) | Intenții diferite: articolul e ținta pentru informare, produsul pentru cumpărare. Articolul are deja link spre produs | Nimic. Descrierea produsului se lucrează în altă sesiune |
| prime proteine | 177 | / · pudra-proteica · prime-whey-1000g (1,1–3,2) | Brand | Nimic |
| diuretice naturale | 176 | diuretice-naturale-alimente-bauturi (11) · ceai-diuretic-… (10,7) | Ținta e diuretice-naturale-alimente-bauturi (subiectul general). Ceai-diuretic rămâne pe „cauze și sfatul medicului” | Link nou ceai-diuretic → diuretice-naturale („diuretice naturale: alimente și băuturi”). Linkul invers exista deja |
| eaa aminoacizi | 172 | aminoacizi-esentiali-ce-sunt (18,5) · produs EAA (27,9) | Ținta e articolul pentru informare, produsul pentru cumpărare | 4 linkuri noi spre aminoacizi-esentiali-ce-sunt (secțiunea 2) |
| eaa | 168 | aminoacizi-esentiali-dozaj (21) · aminoacizi-esentiali-ce-sunt (10,1) | Ținta e aminoacizi-esentiali-ce-sunt. Articolul despre dozaj e deja diferențiat („Când se iau EAA…”) și trimite de 2 ori la ce-sunt | Mai multe linkuri spre ce-sunt și spre ghid-aminoacizi |
| prime whey | 158 | produs (1,2) · pudra-proteica (6,1) | Brand; produsul e pe locul 1 | Nimic |
| termo core | 153 | produs (1) · articol (3,6) | La fel ca „thermo core” | Nimic |
| crema de orez prime | 152 | colecția (1) · articol (6,2) | Sănătos | Nimic |
| prime supplements sibiu | 152 | / (9,1) · www./ (1,4) | Adresa cu www trimite deja prin 301 la cea fără www (verificat cu curl), deci e aceeași pagină | Nimic |
| colagen hidrolizat lichid | 128 | articol (13,5) · produs (29,6) | La fel ca „colagen lichid hidrolizat” | Nimic |
| creatina plicuri | 115 | produsul plicuri (18,2) · creatina-pastile-sau-praf (21,9) | Ținta e produsul. Articolul are deja mai multe linkuri spre el | Nimic |
| l carnitina slabit forum | 110 | l-carnitina-pentru-slabit-pareri (5,7) · l-carnitina-pentru-cine-este-potrivita (11,8) | Rezolvat: primul articol e deja unit prin 301 cu al doilea | Nimic |
| intra workout | 102 | ce-este-intra-workout (15,1) · colecția (11,7) | Colecția e ținta pentru cumpărare. Articolul are deja link spre ea | Nimic |
| water out | 100 | 120 caps (2,6) · 500 ml (3) | Sunt două formate ale aceluiași produs, ambele în top 3 | Nimic |
| havok pre workout | 99 | pre-workout-nu-mai-are-efect (4,5) · pre-workout-ce-este-cum-se-ia (3,8) | Al doilea articol e deja unit prin 301 cu colecția, deci a rămas o singură pagină | Nimic |
| aminoacizi eaa | 95 | produs EAA (21,3) · aminoacizi-esentiali-ce-sunt (16,9) | La fel ca „eaa aminoacizi” | Vezi mai sus |
| marius chera | 92 | autor-marius-chera (7,3) · despre-noi (3,5) | Rolurile sunt diferite: pagina de autor și pagina firmei | Nimic |
| intraworkout | 88 | colecția (4,5) · articol (6,4) | La fel ca „intra workout”; colecția e deja prima | Nimic |
| preworkout | 88 | colecția (17) · articolul redirecționat prin 301 (12,8) | La fel ca „pre workout” | Vezi mai sus |
| proteina prime | 85 | pudra-proteica · / · prime-whey (1,2–5,2) | Brand | Nimic |

**Concluzia:**
- **10 din 25** sunt interogări de brand sau perechi sănătoase, cu ambele pagini în top 5.
- **4 perechi erau deja rezolvate** prin 301-urile din 25–29.11; Search Console le mai arată din datele vechi.
- **Restul** sunt perechi informare / cumpărare. Acolo am întărit ținta cu linkuri interne, fără să mut nimic.

**Paginile-țintă slabe găsite la crawl** (213 articole publicate + 11 ghiduri):
- Ghidurile nu primeau aproape niciun link din articole:
  - ghid-creatina, ghid-aminoacizi, ghid-pre-workout și ghid-gainer: 0;
  - ghid-proteine: 1.
- Articole-țintă cu puține linkuri:
  - gainer-ce-este-cum-functioneaza-cine-are-nevoie: 1;
  - bcaa-ce-sunt-si-beneficii: 3;
  - aminoacizi-esentiali-ce-sunt: 5;
  - izolat-proteic-beneficii: 5.
- Colecții: /collections/suplimente-sala avea doar 4.

## 2. Articolele modificate și linkurile adăugate

Am lucrat doar pe articole PUBLICATE: maximum 3 linkuri noi pe articol, cu ancore variate. S-a schimbat doar textul articolului. Titlul, handle-ul, imaginea, data de publicare și SEO-ul au rămas neatinse.

Pe lângă linkuri, fiecare articol a primit ce îi lipsea pentru GEO 100:
- nota „Cine scrie”, cu interesul declarat (Prime Supplements vinde produsele);
- data verificării, „Articol verificat pe 14 decembrie 2026”;
- limitele dovezilor, acolo unde lipseau („Lucrările de mai jos au și limite: …”);
- întrebări în titluri, unde era nevoie. Două H2 au fost reformulate, cu același id și cu cuprinsul actualizat:
  - gainer-pentru-masa-musculara: „Câtă proteină îți trebuie ca începător?”;
  - suplimente-pentru-sala-ce-iti-trebuie-la-inceput: „Creatina monohidrată: de ce e a doua?”.

Nu am adăugat mențiuni de sănătate noi și nu apare furnizorul sau fabrica. Brandul e scris întreg, „Prime Supplements”.

| Articol (din) | Spre | Ancoră |
|---|---|---|
| ceai-diuretic-sfatul-medicului-cauze-retentie-apa | /blogs/news/diuretice-naturale-alimente-bauturi | diuretice naturale: alimente și băuturi |
| creatina-monohidrat-sau-alte-forme | /blogs/news/ce-este-creatina | ce este creatina |
| creatina-monohidrat-sau-alte-forme | /pages/ghid-creatina | ghidul complet despre creatină |
| cu-ce-se-combina-creatina | /blogs/news/ce-este-creatina | ce este creatina și cum funcționează |
| cu-ce-se-combina-creatina | /pages/ghid-creatina | ghidul nostru despre creatină |
| creatina-femei-beneficii-doza-mituri | /blogs/news/ce-este-creatina | ce este creatina și ce spune mențiunea UE |
| creatina-femei-beneficii-doza-mituri | /pages/ghid-creatina | ghidul complet despre creatină |
| creapure-vs-creatina-monohidrata-obisnuita | /blogs/news/ce-este-creatina | ce este creatina monohidrată |
| creapure-vs-creatina-monohidrata-obisnuita | /pages/ghid-creatina | ghidul complet despre creatină |
| pre-workout-cu-creatina | /collections/suplimente-pre-workout | suplimente pre-workout |
| pre-workout-cu-creatina | /pages/ghid-pre-workout | ghidul complet despre pre-workout |
| pre-workout-cu-creatina | /pages/ghid-creatina | ghidul despre creatină |
| ce-suplimente-iau-culturistii | /blogs/news/ce-este-creatina | ce este creatina și cum funcționează |
| ce-suplimente-iau-culturistii | /pages/ghid-creatina | ghidul complet despre creatină |
| gainer-pentru-masa-musculara | /blogs/news/gainer-ce-este-cum-functioneaza-cine-are-nevoie | ce este un gainer și cum funcționează |
| gainer-pentru-masa-musculara | /pages/ghid-gainer | ghidul complet despre gainer |
| gainer-sau-proteina | /blogs/news/gainer-ce-este-cum-functioneaza-cine-are-nevoie | ce este un gainer |
| gainer-sau-proteina | /pages/ghid-gainer | ghidul despre gainer |
| gainerul-te-ingrasa-surplus-caloric-sau-grasime | /blogs/news/gainer-ce-este-cum-functioneaza-cine-are-nevoie | ce este un gainer |
| gainerul-te-ingrasa-surplus-caloric-sau-grasime | /pages/ghid-gainer | ghidul despre gainer |
| eaa-post-intermitent-rupe-postul-nu | /blogs/news/aminoacizi-esentiali-ce-sunt | aminoacizii esențiali: ce sunt și lista celor 9 |
| eaa-post-intermitent-rupe-postul-nu | /pages/ghid-aminoacizi | ghidul complet despre aminoacizi |
| leucina-aminoacidul-cheie-muschi | /blogs/news/aminoacizi-esentiali-ce-sunt | aminoacizii esențiali: ce sunt |
| leucina-aminoacidul-cheie-muschi | /blogs/news/bcaa-ce-sunt-si-beneficii | BCAA: ce sunt aminoacizii ramificați |
| bcaa-ce-sunt-si-beneficii | /blogs/news/aminoacizi-esentiali-ce-sunt | aminoacizii esențiali (EAA): ce sunt și lista lor |
| bcaa-ce-sunt-si-beneficii | /pages/ghid-aminoacizi | ghidul complet despre aminoacizi |
| eaa-vegetarieni-completezi-aminoacizii | /blogs/news/aminoacizi-esentiali-ce-sunt | aminoacizii esențiali: ce sunt |
| eaa-vegetarieni-completezi-aminoacizii | /pages/ghid-aminoacizi | ghidul despre aminoacizi |
| cea-mai-buna-proteina-whey | /blogs/news/izolat-proteic-beneficii | izolatul proteic din zer explicat |
| cea-mai-buna-proteina-whey | /pages/ghid-proteine | ghidul complet despre proteine |
| izolat-vs-concentrat-proteic | /blogs/news/izolat-proteic-beneficii | izolatul proteic din zer, pe larg |
| izolat-vs-concentrat-proteic | /pages/ghid-proteine | ghidul complet despre proteine |
| efecte-secundare-proteina-whey | /pages/ghid-proteine | ghidul complet despre proteine |
| proteina-whey-1-kg-sau-2-kg-cum-alegi | /pages/ghid-proteine | ghidul complet despre proteine |
| retete-rapide-proteina-whey-micul-dejun | /products/unt-de-arahide | unt de arahide |
| retete-rapide-proteina-whey-micul-dejun | /pages/ghid-proteine | ghidul complet despre proteine |
| pre-workout-ce-contine-cum-alegi | /pages/ghid-pre-workout | ghidul complet despre pre-workout |
| ce-este-un-pre-workout-fara-cofeina | /pages/ghid-pre-workout | ghidul complet despre pre-workout |
| suplimente-pentru-sala-ce-iti-trebuie-la-inceput | /pages/ghid-proteine | ghidul complet despre proteine |
| suplimente-pentru-sala-ce-iti-trebuie-la-inceput | /pages/ghid-creatina | ghidul complet despre creatină |
| suplimente-pentru-crossfit | /collections/suplimente-sala | suplimente pentru sală |
| suplimente-pentru-box-si-sporturi-de-lupta | /collections/suplimente-sala | suplimente pentru sală |
| unt-arahide-migdale-caju-comparatie-nutritionala | /blogs/news/unt-de-arahide-beneficii-sportivi | untul de arahide pentru sportivi |

**Total: 43 de linkuri noi.** În plus:
- eaa-post-intermitent-rupe-postul-nu are acum un link spre EUR-Lex (Regulamentul 432/2012), cerut de scorul GEO;
- izolat-vs-concentrat-proteic are un scurt paragraf de introducere sub H2-ul cu tabelul.

**Linkuri noi pe fiecare țintă:**

| Țintă | Linkuri noi |
|---|---|
| ghid-creatina | 7 |
| ghid-proteine | 7 |
| ce-este-creatina | 5 |
| aminoacizi-esentiali-ce-sunt | 4 |
| ghid-aminoacizi | 3 |
| ghid-pre-workout | 3 |
| ghid-gainer | 3 |
| gainer-ce-este | 3 |
| izolat-proteic-beneficii | 2 |
| collections/suplimente-sala | 2 |
| bcaa-ce-sunt | 1 |
| colecția pre-workout | 1 |
| diuretice-naturale | 1 |
| unt-de-arahide-beneficii-sportivi | 1 |
| products/unt-de-arahide | 1 |

**Scoruri înainte și după** (SEO/AI/GEO). După modificare, toate cele 25 au 100/100/100.

| Articol | Înainte | Cuvinte după |
|---|---|---|
| ceai-diuretic-sfatul-medicului-cauze-retentie-apa | 100/100/75 | 1.874 |
| creatina-monohidrat-sau-alte-forme | 100/100/100 | 1.820 |
| cu-ce-se-combina-creatina | 100/100/65 | 1.609 |
| creatina-femei-beneficii-doza-mituri | 100/100/75 | 1.697 |
| creapure-vs-creatina-monohidrata-obisnuita | 100/100/65 | 1.748 |
| pre-workout-cu-creatina | 100/100/65 | 1.667 |
| ce-suplimente-iau-culturistii | 100/100/75 | 1.853 |
| gainer-pentru-masa-musculara | 100/100/65 | 1.835 |
| gainer-sau-proteina | 100/100/65 | 1.894 |
| gainerul-te-ingrasa-surplus-caloric-sau-grasime | 100/100/75 | 1.897 |
| eaa-post-intermitent-rupe-postul-nu | 100/100/45 | 1.813 |
| leucina-aminoacidul-cheie-muschi | 100/100/65 | 1.811 |
| bcaa-ce-sunt-si-beneficii | 100/100/60 | 1.546 |
| eaa-vegetarieni-completezi-aminoacizii | 100/100/75 | 1.842 |
| cea-mai-buna-proteina-whey | 100/100/100 | 1.825 |
| izolat-vs-concentrat-proteic | 100/100/40 | 1.513 |
| efecte-secundare-proteina-whey | 100/100/65 | 1.725 |
| proteina-whey-1-kg-sau-2-kg-cum-alegi | 100/100/75 | 1.827 |
| retete-rapide-proteina-whey-micul-dejun | 100/100/65 | 1.876 |
| pre-workout-ce-contine-cum-alegi | 100/100/75 | 1.836 |
| ce-este-un-pre-workout-fara-cofeina | 100/100/50 | 1.694 |
| suplimente-pentru-sala-ce-iti-trebuie-la-inceput | 100/100/65 | 1.824 |
| suplimente-pentru-crossfit | 100/100/85 | 1.799 |
| suplimente-pentru-box-si-sporturi-de-lupta | 100/100/85 | 1.812 |
| unt-arahide-migdale-caju-comparatie-nutritionala | 100/100/50 | 1.892 |

**Metafield-uri:** pe toate cele 25 de articole am setat cu `metafieldsSet` 100 de valori, fără erori:
- `custom.scor_seo` = 100;
- `custom.scor_ai` = 100;
- `custom.scor_geo` = 100;
- `custom.scor_lipsuri` = „—”.

## 3. Ghidurile (pagini-pilon) completate

Ghidurile sunt liste statice cu articolele din temă, făcute pe 28.11. Articolele publicate după aceea lipseau. Le-am adăugat în secțiunile potrivite: am pus doar `<li>` noi, fără alte schimbări de text.

| Ghid | Articole adăugate | Linkuri spre articole, acum |
|---|---|---|
| /pages/ghid-creatina | creatina-monohidrat-sau-alte-forme (la „Primii pași”), creatina-cafeaua-poti-lua-impreuna, creatina-fara-aroma-amesteci-fara-cocoloase | 24 |
| /pages/ghid-proteine | cea-mai-buna-proteina-whey (la „Primii pași”), izolat-proteic-din-zer-cum-alegi, proteina-whey-1-kg-sau-2-kg-cum-alegi, proteina-whey-gust-arome-cum-alegi, cat-costa-proteina-din-zer-romania | 26 |
| /pages/ghid-aminoacizi | eaa-zilele-pauza-iei-nu | 21 |
| /pages/ghid-pre-workout | pre-workout-ce-contine-cum-alegi, pre-workout-lichid-fiole-cand-are-sens | 19 |
| /pages/ghid-gainer | retete-cu-gainer-shake-uri-si-bol-de-ovaz-masa-musculara | 10 |

## 4. Verificare live

Am verificat cu `verifica.mjs`, după trei criterii:
- textul din pagina publică trebuie să fie identic, caracter cu caracter, cu fișierul de pe disc;
- pagina răspunde 200;
- textul nu conține litere chirilice.

**Rezultat (14.12, 20:15): 30/30 identice live.** Sunt 25 de articole și 5 ghiduri, toate răspund 200 și niciunul nu conține litere chirilice. Detaliile sunt în `verificare-live.json`.

Admin confirmă, pentru toate cele 25 de articole:
- `isPublished` = true;
- `publishedAt` neschimbat;
- `custom.scor_seo/ai/geo` = 100 și `scor_lipsuri` = „—”.

Ce s-a întâmplat la urcare (copierea textului s-a făcut prin subagenți):
- **ghid-proteine:** prima trimitere a fost trunchiată, iar pagina a stat așa vreo 25 de secunde, până la retrimitere.
- **Două articole cu câte o literă greșită** la prima urcare, corectate în ~5 minute:
  - gainerul-te-ingrasa-surplus-caloric-sau-grasime: „torți” în loc de „torni”;
  - retete-rapide-proteina-whey-micul-dejun: un „е” chirilic în „dimineții”.
- **Spațiul de la începutul ghidurilor:** corpul din Admin începe acum cu un rând nou și 10 spații, preluate din pagina publică. Pe pagină nu se vede nicio diferență.
- **Înainte de urcare:** niciun articol și niciun ghid nu fusese modificat de altă sesiune. Data `updatedAt` era identică cu cea citită la pregătire.
- **După urcare:** `isPublished` și `publishedAt` au rămas neschimbate.

## 5. Ce NU am făcut și de ce

- **„colagen hidrolizat” și „omega 3”: fără linkuri noi.** Produsul și articolul-țintă primesc deja linkuri din toate articolele înrudite. Pasul următor ar fi chiar descrierea produsului, care se lucrează în altă sesiune.
- **unt-de-arahide-beneficii-sportivi: neatins.** Are 1.886 de cuvinte și GEO 50, deci nu mai încape nimic fără scurtare. A primit în schimb un link din comparația unt de arahide / migdale / caju.
- **8 articole de peste 1.900 de cuvinte** nu pot primi linkuri fără să tai din text:
  - cum-combini-aminoacizii-esentiali;
  - baton-proteic-dupa-antrenament;
  - aminoacizi-esentiali-dozaj;
  - vitamina-d-imunitate-ce-spune-ue;
  - zinc-magneziu-seara-combinatia-zma-explicata;
  - cat-costa-proteina-din-zer-romania;
  - diuretice-naturale-alimente-bauturi;
  - retete-cu-gainer-shake-uri-si-bol-de-ovaz-masa-musculara.
- **Articolele programate (~142): neatinse**, cum s-a cerut.
- **Scorurile pe tot blogul:** din 214 articole publicate, doar 6 aveau GEO 100 înainte de acest lot; acum sunt 29. Cele mai dese lipsuri sunt:
  - data la vedere (205 articole);
  - nota „Cine scrie” (179);
  - limitele dovezilor (106).

  Se pot repara pe loturi, ca aici.

## 6. De decis de Marius

1. **Redirecturi:** nu e nevoie de niciun redirect, ștergere sau ascundere nouă. Toate cazurile în care două pagini spuneau același lucru au fost unite prin 301 pe 25–29.11. Search Console le mai arată până își actualizează datele.
2. **Titlul SEO al produsului EAA** (propus pe 13.12 în `seo/ALERTE-POZITII-CREATINA-EAA-2026-12-13.md`) așteaptă încă „da”. Ar ajuta la „eaa aminoacizi” și „aminoacizi eaa”, unde produsul e pe 21–28.
3. **Lotul următor de GEO 100 pe articolele publicate**, mai ales cele 8 de peste 1.900 de cuvinte, care trebuie scurtate: da sau nu?
4. **Actualizarea lunară a ghidurilor.** Ghidurile sunt liste statice, iar articolele noi nu apar singure în ele. Propun ca o dată pe lună să adaug articolele noi în cele 11 ghiduri (doar `<li>` noi, fără alt text).
