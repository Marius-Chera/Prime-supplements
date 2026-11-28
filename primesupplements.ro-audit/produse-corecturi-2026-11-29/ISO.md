# Corectură certificare „ISO și HACCP” → „ISO 22000 (include HACCP)” – 29.11.2026

Aprobare: Marius, „Da, corectează-le”. Regula: `blog-automation/GHID-REDACTIONAL.md` §3, „Certificări și «testat»” (26.11.2026): singura certificare dovedită e a unității de producție, ISO 22000:2018, care include HACCP; formularea permisă e „fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP)”.

## Cum s-a căutat
- Am citit tot catalogul prin Admin API (237 de produse, toate statusurile): `descriptionHtml`, `seo { title description }` și toate metafield-urile (fără `judgeme.*`), după „ISO” și „HACCP”.
- Am găsit **11 produse** (toate ACTIVE), nu doar cele 6 din cerere. SEO title/description nu conțin ISO/HACCP la niciun produs, deci SEO nu s-a atins.
- Singura altă potrivire „ISO” e titlul unei recenzii Judge.me la `pure-isolate-2000g` („ISO” = izolat), nu e o certificare și nu s-a atins.

## Ce s-a schimbat
Doar fragmentul din propoziție, restul textului a rămas identic (verificat: valoarea live = valoarea veche cu înlocuirea, caracter cu caracter).

| Produs | Câmpuri | Vechi | Nou |
|---|---|---|---|
| daily-vitamin-formula | descriptionHtml, custom.detalii_produs | „…România; fabricat în UE, într-o unitate certificată ISO și HACCP” | „…România; fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP)” |
| eaa-aminoacizi-esentiali | descriptionHtml, custom.detalii_produs, prime.pagina_vizuala (card „Ce are EAA”) | idem / „Fabricat în UE, într-o unitate certificată ISO și HACCP” | idem / „Fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP)” |
| recovery-bcaa-500g | descriptionHtml, custom.detalii_produs, prime.pagina_vizuala | idem | idem |
| recovery-glutamin | descriptionHtml, custom.detalii_produs, prime.pagina_vizuala | idem | idem |
| prime-whey-1000g | descriptionHtml, custom.detalii_produs, prime.pagina_vizuala | idem | idem |
| prime-whey-2000g | descriptionHtml, custom.detalii_produs, prime.pagina_vizuala | idem | idem |
| spirulina-80-caps | descriptionHtml, custom.detalii_produs, prime.pagina_vizuala | „…; fabricat în UE într-o unitate certificată ISO și HACCP” (fără virgulă) | „…; fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP)” |
| enzima-nattokinaza-80-caps | descriptionHtml, custom.detalii_produs | „…; fabricat în UE într-o unitate certificată ISO și HACCP” | „…; fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP)” |
| nitrox-no-stim | descriptionHtml, custom.detalii_produs | „…România. Fabricat în UE, într-o unitate certificată ISO și HACCP.” | „…România. Fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP).” |
| combat-pro-2-0-660g-30-serv | descriptionHtml, custom.detalii_produs | idem nitrox | idem nitrox |
| fiber-blood-orange | descriptionHtml, custom.detalii_produs | idem nitrox | idem nitrox |

Total: **11 produse, 28 de câmpuri** (11 descriptionHtml, 11 custom.detalii_produs, 6 prime.pagina_vizuala).

Neatinse: stoc, status, prețuri, variante, handle, poze, SEO.

## Backup
`backup-iso-<handle>.json` în acest folder (valorile vechi ale fiecărui câmp schimbat, cu namespace/key/type).

## Sursa locală a paginii vizuale
Am aplicat aceeași înlocuire și în `pagina-produs-vizuala/date/` pentru cele 6 produse cu `prime.pagina_vizuala` (eaa, recovery-bcaa, recovery-glutamin, prime-whey-1000g, prime-whey-2000g, spirulina), ca o publicare viitoare din repo să nu readucă formularea veche. Amprentele (`amprente.mjs`) nu se schimbă: punctul cu certificarea e în `card_puncte`, care intră în amprentă, deci după republicare amprenta nouă corespunde live-ului.

## Verificare
- Admin API după scriere: toate cele 28 de câmpuri = valoarea nouă exactă; 0 apariții „ISO și HACCP”.
- Site (fetch din browser pe primesupplements.ro, curl de pe PC primea 429): toate cele 11 pagini dau 200, 0 apariții „ISO și HACCP”, formularea nouă apare pe fiecare.

## Rămase în afara acestei corecturi (de decis)
Aceeași formulare veche „ISO și HACCP” apare și în fișiere din repo care nu sunt pagini de produs:
- articole de blog despre spirulină (`blog-automation/lot4-articole-noi-2026-11-28/prospect-spirulina-cum-sa-alegi-spirulina-de.html`, `build-spirulina.mjs`, `rescrieri-oportunitati-2026-11-16/adevarul-despre-spirulina-90-zile…html`): dacă sunt publicate, articolele live au probabil aceeași formulare;
- machetele de etichetă din `produse-noi/booty-pump/tipar/` și `produse-noi/proteina-2kg/tipar/` (text tipărit pe ambalaj, de corectat înainte de tipar).
