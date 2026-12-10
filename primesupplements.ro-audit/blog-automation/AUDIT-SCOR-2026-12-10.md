# Audit scor SEO + AI pe toate articolele de blog – 10.12.2026

Audit doar în citire (nimic modificat în magazin sau în articole). Scorurile sunt calculate cu `scor-articol.mjs` pe corpul fiecărui articol.
Datele complete: `AUDIT-SCOR-2026-12-10.json`.

## Totaluri

| Grup | Articole | 100/100 la ambele | Sub 100 |
|---|---|---|---|
| Publicate din 13.10.2026 încoace (live) | 100 | 66 | 34 |
| Publicate înainte de 13.10.2026 (live, vechi) | 86 | 44 | 42 |
| Programate, nepublicate, din loturile 5 și 6 (fișiere locale) | 27 | 4 | 23 |
| **Total** | **213** | **114** | **99** |

- Blogul este unul singur („Ghiduri despre suplimente”, handle `news`). Shopify raportează 186 articole publicate (contorul blogului arată 578; diferența nu am analizat-o – probabil articole nepublicate/ascunse).
- Lotul 5 are 9 articole (2 deja publicate, 7 programate); lotul 6 are 25 (5 publicate, 20 programate). Lotul 7 nu a intrat în audit.
- Scor salvat în Shopify (`custom.scor_seo` / `custom.scor_ai`): 88 articole îl au, toate cu 100/100 salvat. La 6 dintre ele scorul calculat acum e mai mic (articolul s-a schimbat după salvare): cand-se-ia-proteina (80/35), unt-de-arahide-beneficii-sportivi (90/100), vitamina-c-sportivi-doza-ce-spune-ue (95/100), bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza (95/100), gainer-cu-proteina-sau-gainer-cu-zahar-cum-alegi (90/100), bergamota-este-se-foloseste-suplimente (90/100).
- Articole live sub 100 care NU au scor salvat: 70.
- Cuvinte interzise găsite: nac-600-mg-cum-sa-combini-n-acetilcisteina (tratează), creatina-pastile-sau-praf (energie rapidă), carbohidrati-intra-workout-rezultate (sursă de carbohidrați), crema-orez-transforma-antrenamente-crema-orez-blueberry (energie rapidă), eaa-post-intermitent-rupe-postul-nu (sursă de energie), proteina-seara-poti-lua-inainte-culcare (tratează).

## Lipsurile cele mai frecvente (toate cele 213 de articole)

| Lipsă | Total | Noi (live) | Vechi (live) | Programate (local) |
|---|---|---|---|---|
| N paragrafe vorbesc despre studii fără link | 51 | 19 | 20 | 12 |
| primul paragraf nu începe cu un răspuns direct îngroșat | 49 | 12 | 37 | 0 |
| N studii PubMed distincte (trebuie 3–6) | 48 | 7 | 37 | 4 |
| cuvântul-cheie lipsește din primele 100 de cuvinte | 46 | 4 | 26 | 16 |
| lipsește secțiunea „Surse” | 41 | 4 | 37 | 0 |
| întrebările frecvente nu sunt formulate ca întrebări reale | 40 | 3 | 35 | 2 |
| secțiunea „Întrebări frecvente” are N întrebări (minim 4) | 37 | 2 | 35 | 0 |
| lungimea (N cuvinte) nu e 1.200–1.800 | 28 | 13 | 15 | 0 |
| mențiune de sănătate fără link spre Regulamentul (UE) 432/2012 | 23 | 1 | 22 | 0 |
| lipsește secțiunea „Articole Similare” | 21 | 3 | 18 | 0 |
| sub 2 articole interne legate | 15 | 4 | 11 | 0 |
| lipsește o definiție/răspuns clar („X este…”) la început | 13 | 5 | 2 | 6 |
| titlul are peste 65 de caractere sau nu începe cu cuvântul-cheie | 13 | 3 | 0 | 10 |
| lipsește un tabel | 8 | 2 | 6 | 0 |
| lipsește caseta „Pe scurt” | 8 | 2 | 6 | 0 |
| meta descrierea nu are 140–155 de caractere | 8 | 1 | 3 | 4 |
| cuprinsul lipsește sau are sub 4 linkuri | 7 | 3 | 4 | 0 |
| prea puține cifre concrete (N, minim 8) | 7 | 1 | 6 | 0 |
| prea puține secțiuni H2 (N, minim 5) | 6 | 2 | 4 | 0 |
| cuvinte interzise | 6 | 2 | 4 | 0 |
| sub 2 linkuri spre produs | 3 | 1 | 2 | 0 |
| imaginea principală nu are text alternativ descriptiv | 3 | 2 | 0 | 1 |
| ancore din cuprins fără țintă | 2 | 0 | 2 | 0 |
| lipsește caseta de autor cu link | 2 | 2 | 0 | 0 |
| lipsește linkul spre colecție | 1 | 1 | 0 | 0 |
| există imagini fără text alternativ | 1 | 1 | 0 | 0 |

## Articole publicate din 13.10.2026 încoace, sub 100 (34)

| Articol | Data | SEO | AI | Lipsuri | Build local |
|---|---|---|---|---|---|
| cum-se-prepara-crema-de-orez | 2026-10-15 | 85 | 60 | (−5) cuvânt-cheie lipsă la început; (−5) fără cuprins; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−10) fără „X este…” la început; (−20) 2 studii PubMed | nu |
| budinca-proteica-din-crema-de-orez-cu-ciocolata-desert-cremos-gata-rapid | 2026-10-15 | 15 | 35 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−5) meta descriere în afara 140–155; (−10) 858 cuvinte; (−5) 0 H2; (−5) fără cuprins; (−5) <2 linkuri produs; (−5) fără link colecție; (−5) <2 articole interne; (−5) imagini fără alt; (−5) poza principală fără alt; (−5) fără tabel; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără casetă autor; (−5) fără „Articole Similare”; (−10) fără „Pe scurt”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?”; (−5) 4 cifre concrete | nu |
| 5-idei-de-deserturi-delicioase-cu-crema-de-orez | 2026-10-15 | 55 | 40 | (−5) 0 H2; (−5) fără cuprins; (−5) <2 articole interne; (−5) poza principală fără alt; (−5) fără tabel; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără casetă autor; (−5) fără „Articole Similare”; (−10) fără „Pe scurt”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?” | nu |
| eaa-post-intermitent-rupe-postul-nu | 2026-10-16 | 100 | 30 | (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 1 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−10) cuvinte interzise: sursă de energie | nu |
| vitamina-c-sportivi-doza-ce-spune-ue | 2026-10-17 | 95 | 100 | (−5) <2 articole interne | doar html (curatare-mentiuni-2026-11-28/backups, rescrieri-pubmed-2026-11-13/ultimele-50/html) |
| bei-mai-multa-apa-7-trucuri-care-chiar-functioneaza | 2026-10-18 | 95 | 100 | (−5) <2 articole interne | doar html (rescrieri-pubmed-2026-11-13/ultimele-50/html) |
| gainer-cu-proteina-sau-gainer-cu-zahar-cum-alegi | 2026-10-22 | 90 | 100 | (−10) 1909 cuvinte | doar html (rescrieri-pubmed-2026-11-13/ultimele-50/html) |
| bergamota-este-se-foloseste-suplimente | 2026-11-14 | 90 | 100 | (−10) 1923 cuvinte | doar html (rescrieri-pozitii-5-10-lot3-2026-11-29) |
| eaa-vegetarieni-completezi-aminoacizii | 2026-11-14 | 95 | 80 | (−5) cuvânt-cheie lipsă la început; (−10) fără răspuns direct îngroșat (≥40 car.); (−10) 1 paragrafe „studii” fără link | nu |
| nitrox-3d-ingrediente-il-folosesti | 2026-11-16 | 90 | 90 | (−10) 2108 cuvinte; (−10) 1 paragrafe „studii” fără link | nu |
| gainerul-te-ingrasa-surplus-caloric-sau-grasime | 2026-11-17 | 90 | 100 | (−10) 1909 cuvinte | nu |
| proteina-seara-poti-lua-inainte-culcare | 2026-11-21 | 100 | 80 | (−10) 5 paragrafe „studii” fără link; (−10) cuvinte interzise: tratează | nu |
| zinc-magneziu-seara-combinatia-zma-explicata | 2026-11-22 | 100 | 80 | (−10) fără răspuns direct îngroșat (≥40 car.); (−10) 2 paragrafe „studii” fără link | doar html (rescrieri-pozitii-5-10-2026-11-28/linkuri) |
| vitamina-d-functia-musculara-sportivi | 2026-11-23 | 100 | 90 | (−10) fără răspuns direct îngroșat (≥40 car.) | nu |
| carbohidrati-dupa-antrenament-refacerea-glicogenului | 2026-11-23 | 95 | 90 | (−5) cuvânt-cheie lipsă la început; (−10) fără răspuns direct îngroșat (≥40 car.) | nu |
| ashwagandha-ce-este-eticheta | 2026-11-25 | 90 | 90 | (−10) 1954 cuvinte; (−10) 4 paragrafe „studii” fără link | nu |
| gainer-cu-creatina-si-glutamina-ce-aduc-in-plus | 2026-11-27 | 100 | 80 | (−10) fără răspuns direct îngroșat (≥40 car.); (−10) 1 paragrafe „studii” fără link | nu |
| cat-costa-proteina-din-zer-romania | 2026-11-28 | 90 | 55 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−10) fără „X este…” la început; (−20) 0 studii PubMed; (−10) fără „Surse”; (−5) „contribuie la” fără link 432/2012 | nu |
| eaa-zilele-pauza-iei-nu | 2026-11-29 | 90 | 90 | (−10) 1951 cuvinte; (−10) fără răspuns direct îngroșat (≥40 car.) | nu |
| extractul-ceai-verde-suplimente-este-egcg | 2026-11-30 | 90 | 90 | (−10) 2107 cuvinte; (−10) 3 paragrafe „studii” fără link | nu |
| cand-se-ia-omega-3-masa-dimineata-seara | 2026-12-01 | 100 | 90 | (−10) 1 paragrafe „studii” fără link | nu |
| vitamina-c-colagenul-rolul-piele-articulatii | 2026-12-02 | 100 | 90 | (−10) 5 paragrafe „studii” fără link | nu |
| baton-proteic-ciocolata-comparatie-nutritionala | 2026-12-03 | 90 | 90 | (−10) 2033 cuvinte; (−10) 1 paragrafe „studii” fără link | nu |
| pre-workout-lichid-fiole-cand-are-sens | 2026-12-04 | 90 | 90 | (−10) 1907 cuvinte; (−10) 2 paragrafe „studii” fără link | nu |
| proteina-whey-vegetarieni-trebuie-sa-stii | 2026-12-05 | 100 | 90 | (−10) 2 paragrafe „studii” fără link | nu |
| creatina-fara-aroma-amesteci-fara-cocoloase | 2026-12-06 | 90 | 80 | (−10) 1934 cuvinte; (−10) fără răspuns direct îngroșat (≥40 car.); (−10) fără „X este…” la început | nu |
| nac-sportivi-se-studiaza | 2026-12-07 | 100 | 80 | (−10) fără răspuns direct îngroșat (≥40 car.); (−10) 9 paragrafe „studii” fără link | nu |
| magazin-online-suplimente-cum-alegi-unul-de-incredere | 2026-12-07 | 90 | 80 | (−10) 1945 cuvinte; (−20) 2 studii PubMed | da, build (lot5-radar-ai-2026-12-07) |
| fat-burning-booster-shot-il-folosesti | 2026-12-08 | 90 | 90 | (−10) 2175 cuvinte; (−10) 2 paragrafe „studii” fără link | nu |
| crema-de-orez-vs-ovaz-instant | 2026-12-08 | 100 | 90 | (−10) 2 paragrafe „studii” fără link | da, build (lot6-radar-ai-panel-2026-12-07) |
| izolat-proteic-din-zer-cum-alegi | 2026-12-09 | 100 | 90 | (−10) fără „X este…” la început | da, build (lot5-radar-ai-2026-12-07) |
| proteina-whey-gust-arome-cum-alegi | 2026-12-09 | 100 | 80 | (−10) fără „X este…” la început; (−10) 1 paragrafe „studii” fără link | da, build (lot6-radar-ai-panel-2026-12-07) |
| proteina-whey-1-kg-sau-2-kg-cum-alegi | 2026-12-10 | 100 | 90 | (−10) 2 paragrafe „studii” fără link | da, build (lot6-radar-ai-panel-2026-12-07) |
| suplimente-recuperare-dupa-antrenament | 2026-12-10 | 85 | 70 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−5) cuvânt-cheie lipsă la început; (−20) 9 studii PubMed; (−10) 3 paragrafe „studii” fără link | da, build (lot6-radar-ai-panel-2026-12-07) |

## Articole programate (loturile 5 și 6, nepublicate), sub 100 (23)

Punctate pe fișierele locale `<handle>.html` + `<handle>.meta.json`. Data = data programată.

| Articol | Data | SEO | AI | Lipsuri | Build local |
|---|---|---|---|---|---|
| creatina-micronizata-ce-este-cum-alegi | 2026-12-15 | 100 | 90 | (−10) FAQ nu sunt întrebări cu „?” | da, build (lot5-radar-ai-2026-12-07) |
| eaa-pudra-cum-alegi-aminoacizii-esentiali | 2026-12-19 | 95 | 80 | (−5) cuvânt-cheie lipsă la început; (−10) fără „X este…” la început; (−10) 2 paragrafe „studii” fără link | da, build (lot5-radar-ai-2026-12-07) |
| pre-workout-ce-contine-cum-alegi | 2026-12-13 | 85 | 90 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−5) cuvânt-cheie lipsă la început; (−10) 1 paragrafe „studii” fără link | da, build (lot5-radar-ai-2026-12-07) |
| proteina-falsificata-cum-verifici-ca-e-originala | 2026-12-23 | 90 | 80 | (−5) meta descriere în afara 140–155; (−5) cuvânt-cheie lipsă la început; (−10) 1 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?” | da, build (lot5-radar-ai-2026-12-07) |
| proteina-whey-ingrasa-calorii-pe-portie | 2026-12-21 | 100 | 80 | (−10) fără „X este…” la început; (−10) 1 paragrafe „studii” fără link | da, build (lot5-radar-ai-2026-12-07) |
| suplimente-romanesti-fabricate-in-ue-ce-scrie-pe-eticheta | 2026-12-17 | 95 | 100 | (−5) cuvânt-cheie lipsă la început | da, build (lot5-radar-ai-2026-12-07) |
| arzatoare-de-grasimi-vandute-legal-in-romania | 2026-12-23 | 100 | 80 | (−20) 1 studii PubMed | da, build (lot6-radar-ai-panel-2026-12-07) |
| baton-proteic-sau-shake-dupa-antrenament |  | 90 | 90 | (−5) cuvânt-cheie lipsă la început; (−5) poza principală fără alt; (−10) fără „X este…” la început | da, build (lot6-radar-ai-panel-2026-12-07) |
| bcaa-pudra-cum-alegi | 2026-12-16 | 95 | 90 | (−5) cuvânt-cheie lipsă la început; (−10) 2 paragrafe „studii” fără link | da, build (lot6-radar-ai-panel-2026-12-07) |
| ce-suplimente-iau-culturistii | 2026-12-12 | 85 | 80 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−5) cuvânt-cheie lipsă la început; (−10) fără „X este…” la început; (−10) 1 paragrafe „studii” fără link | da, build (lot6-radar-ai-panel-2026-12-07) |
| certificari-suplimente-iso-22000-haccp | 2026-12-20 | 95 | 80 | (−5) cuvânt-cheie lipsă la început; (−20) 2 studii PubMed | da, build (lot6-radar-ai-panel-2026-12-07) |
| creatina-monohidrat-sau-alte-forme | 2026-12-12 | 100 | 90 | (−10) 14 paragrafe „studii” fără link | da, build (lot6-radar-ai-panel-2026-12-07) |
| crema-de-orez-ce-este-la-ce-foloseste | 2026-12-13 | 85 | 100 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−5) cuvânt-cheie lipsă la început | da, build (lot6-radar-ai-panel-2026-12-07) |
| l-carnitina-lichida-sau-capsule | 2026-12-11 | 100 | 80 | (−10) fără „X este…” la început; (−10) 2 paragrafe „studii” fără link | da, build (lot6-radar-ai-panel-2026-12-07) |
| magneziu-bisglicinat-vs-citrat | 2026-12-14 | 100 | 90 | (−10) 4 paragrafe „studii” fără link | da, build (lot6-radar-ai-panel-2026-12-07) |
| omega-3-ce-este-ce-face | 2026-12-19 | 85 | 90 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−5) cuvânt-cheie lipsă la început; (−10) 1 paragrafe „studii” fără link | da, build (lot6-radar-ai-panel-2026-12-07) |
| proteina-whey-la-plic-pentru-drum | 2026-12-14 | 95 | 100 | (−5) meta descriere în afara 140–155 | da, build (lot6-radar-ai-panel-2026-12-07) |
| shake-proteic-fara-cocoloase-shaker | 2026-12-21 | 85 | 90 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−5) cuvânt-cheie lipsă la început; (−10) fără „X este…” la început | da, build (lot6-radar-ai-panel-2026-12-07) |
| suplimente-farmacie-marketplace-sau-producator | 2026-12-16 | 85 | 100 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−5) cuvânt-cheie lipsă la început | da, build (lot6-radar-ai-panel-2026-12-07) |
| suplimente-in-dieta-la-sala | 2026-12-22 | 80 | 90 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−5) meta descriere în afara 140–155; (−5) cuvânt-cheie lipsă la început; (−10) 1 paragrafe „studii” fără link | da, build (lot6-radar-ai-panel-2026-12-07) |
| suplimente-pentru-femei-la-sala | 2026-12-20 | 80 | 100 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−5) meta descriere în afara 140–155; (−5) cuvânt-cheie lipsă la început | da, build (lot6-radar-ai-panel-2026-12-07) |
| suplimente-pentru-masa-musculara | 2026-12-18 | 85 | 80 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−5) cuvânt-cheie lipsă la început; (−20) 8 studii PubMed | da, build (lot6-radar-ai-panel-2026-12-07) |
| tricouri-maiouri-sala-barbati-cum-alegi | 2026-12-15 | 85 | 70 | (−10) titlu >65 sau nu începe cu cuvântul-cheie; (−5) cuvânt-cheie lipsă la început; (−20) 0 studii PubMed; (−10) 1 paragrafe „studii” fără link | da, build (lot6-radar-ai-panel-2026-12-07) |

## Articole vechi, dinainte de 13.10.2026, sub 100 (42)

Rețete și articole din formatul vechi. Cele mai multe nu au structura nouă (caseta „Pe scurt”, „Surse” cu PubMed, FAQ cu `id="intrebari-frecvente"`).

| Articol | Data | SEO | AI | Lipsuri | Build local |
|---|---|---|---|---|---|
| ce-este-un-pre-workout-fara-cofeina | 2025-05-26 | 55 | 45 | (−5) cuvânt-cheie lipsă la început; (−10) 1000 cuvinte; (−5) ancore din cuprins fără țintă: ce-este-un-pre-workout-f%C4%83r%C4%83-cofeina-%C8%99i-de-ce-ai-avea-nevoie-, nitrox-no-stim-formula-inovatoare-pentru-energie-f%C4%83r%C4%83-stimul, avantajele-cheie-ale-utiliz%C4%83rii-nitrox-no-stim-%C3%AEn-antrenamen, mod-de-utilizare-cum-s%C4%83-maximizezi-efectele-nitrox-no-stim; (−5) <2 linkuri produs; (−5) <2 articole interne; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | nu |
| glicerol-culturism-pompare-musculara | 2025-05-28 | 45 | 20 | (−5) cuvânt-cheie lipsă la început; (−10) 540 cuvinte; (−5) 0 H2; (−5) fără cuprins; (−5) <2 linkuri produs; (−5) <2 articole interne; (−5) fără tabel; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără „Pe scurt”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 1 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) 0 cifre concrete; (−5) „contribuie la” fără link 432/2012 | nu |
| bcaa-vs-eaa | 2025-05-28 | 50 | 20 | (−5) cuvânt-cheie lipsă la început; (−10) 664 cuvinte; (−5) 0 H2; (−5) fără cuprins; (−5) <2 articole interne; (−5) fără tabel; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără „Pe scurt”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 2 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) 2 cifre concrete; (−5) „contribuie la” fără link 432/2012 | nu |
| vitamine-k-ce-vitamine-aleg-expertii-sanatatea | 2026-03-12 | 75 | 30 | (−5) cuvânt-cheie lipsă la început; (−5) <2 articole interne; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 3 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) 0 cifre concrete; (−5) „contribuie la” fără link 432/2012 | doar html (curatare-mentiuni-2026-11-28/backups) |
| magneziu-bisglicinat-cum-iti-dai-seama-daca | 2026-03-13 | 100 | 90 | (−10) 2 paragrafe „studii” fără link | doar html (lot6-radar-ai-panel-2026-12-07/articole-vechi-completate, rescrieri-pubmed-2026-11-13) |
| coenzima-q10-rezultate | 2026-03-15 | 85 | 50 | (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?” | doar html (curatare-mentiuni-2026-11-28/backups) |
| citicolina-ghid-pre-workout-fara-cafeina | 2026-03-15 | 75 | 35 | (−5) cuvânt-cheie lipsă la început; (−5) <2 articole interne; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 6 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | doar html (curatare-mentiuni-2026-11-28/backups) |
| proteina-cum-alegi-pudra-proteica-calitate | 2026-03-18 | 75 | 80 | (−5) cuvânt-cheie lipsă la început; (−10) 2143 cuvinte; (−5) fără cuprins; (−5) fără „Articole Similare”; (−10) fără „Pe scurt”; (−10) 1 paragrafe „studii” fără link | doar html (curatare-mentiuni-2026-11-28/backups) |
| proteine-dupa-30-de-ani | 2026-03-27 | 85 | 35 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără „Pe scurt”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | nu |
| doza-optima-izolat-proteic | 2026-04-08 | 90 | 35 | (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 2 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | doar html (curatare-mentiuni-2026-11-28/backups) |
| gainer-pentru-masa-musculara | 2026-04-10 | 85 | 45 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | nu |
| cand-se-ia-proteina | 2026-04-17 | 80 | 35 | (−5) cuvânt-cheie lipsă la început; (−5) fără tabel; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 1 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | da, build (rescrieri-pozitii-5-10-lot2-2026-11-28) |
| izolat-proteic-pentru-slabit | 2026-04-29 | 85 | 35 | (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără „Pe scurt”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | doar html (curatare-mentiuni-2026-11-28/backups) |
| gainer-sau-proteina | 2026-05-01 | 85 | 45 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | nu |
| efecte-secundare-proteina-whey | 2026-05-08 | 85 | 45 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | nu |
| apa-de-cocos-intra-workout | 2026-05-10 | 90 | 35 | (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 2 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | doar html (curatare-mentiuni-2026-11-28/backups) |
| nac-600-mg-cum-sa-combini-n-acetilcisteina | 2026-05-14 | 85 | 25 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 1 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012; (−10) cuvinte interzise: tratează | doar html (curatare-mentiuni-2026-11-28/backups) |
| creatina-pastile-sau-praf | 2026-05-17 | 85 | 30 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 4 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−10) cuvinte interzise: energie rapidă | nu |
| cum-combini-batoanele-proteice-cu-creatina | 2026-05-17 | 80 | 35 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 2 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | doar html (curatare-mentiuni-2026-11-28/backups) |
| ovaz-si-balonare-reactii-digestive | 2026-05-18 | 85 | 35 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 3 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | doar html (curatare-mentiuni-2026-11-28/backups) |
| cum-alegi-ovazul-instant | 2026-05-22 | 85 | 50 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?” | nu |
| multivitamine-efecte-secundare | 2026-05-23 | 65 | 40 | (−10) 1106 cuvinte; (−5) 4 H2; (−5) fără cuprins; (−5) fără tabel; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?”; (−5) 5 cifre concrete; (−5) „contribuie la” fără link 432/2012 | nu |
| semne-deficit-proteic | 2026-05-27 | 85 | 45 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 3 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | nu |
| unt-de-arahide-beneficii-sportivi | 2026-05-30 | 90 | 100 | (−10) 1944 cuvinte | doar html (rescrieri-oportunitati-2026-11-16) |
| cum-alegi-creatina | 2026-06-01 | 80 | 50 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?” | nu |
| creatina-dupa-40-de-ani | 2026-06-08 | 80 | 35 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 1 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | doar html (curatare-mentiuni-2026-11-28/backups) |
| cu-ce-se-combina-creatina | 2026-06-08 | 70 | 40 | (−5) cuvânt-cheie lipsă la început; (−10) 890 cuvinte; (−5) fără tabel; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−10) fără „X este…” la început; (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?” | nu |
| carbohidrati-intra-workout-rezultate | 2026-06-09 | 85 | 30 | (−5) cuvânt-cheie lipsă la început; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 2 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−10) cuvinte interzise: sursă de carbohidrați | doar html (curatare-mentiuni-2026-11-28/backups) |
| pre-workout-cu-creatina | 2026-06-13 | 80 | 50 | (−10) 1094 cuvinte; (−5) <2 articole interne; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−10) fără „X este…” la început; (−20) 0 studii PubMed; (−10) fără „Surse” | nu |
| ashwagandha-ksm-66-beneficii | 2026-06-14 | 90 | 100 | (−10) 1903 cuvinte | da, build (rescrieri-mentiuni-2026-11-29) |
| pre-workout-nu-mai-are-efect | 2026-06-17 | 80 | 40 | (−5) meta descriere în afara 140–155; (−5) <2 articole interne; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 1 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?” | doar html (curatare-mentiuni-2026-11-28/backups) |
| glutamina-combinatii | 2026-06-22 | 85 | 60 | (−10) 991 cuvinte; (−5) fără tabel; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse” | nu |
| beta-alanina-cum-sa-citesti-eticheta-suplimente | 2026-07-13 | 90 | 35 | (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 1 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | nu |
| cum-combini-bcaa | 2026-07-14 | 70 | 50 | (−5) cuvânt-cheie lipsă la început; (−10) 920 cuvinte; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?” | nu |
| batoane-proteice-pentru-refacere | 2026-07-16 | 70 | 20 | (−5) cuvânt-cheie lipsă la început; (−10) 1111 cuvinte; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără „Pe scurt”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 1 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) 5 cifre concrete; (−5) „contribuie la” fără link 432/2012 | nu |
| bcaa-doza-si-cand-se-iau | 2026-08-13 | 80 | 35 | (−5) ancore din cuprins fără țintă: performanta-sportiva; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) 2 paragrafe „studii” fără link; (−10) FAQ nu sunt întrebări cu „?”; (−5) „contribuie la” fără link 432/2012 | doar html (linkuri-interne-2026-11-29/out) |
| cum-se-ia-l-carnitina | 2026-08-14 | 75 | 50 | (−5) cuvânt-cheie lipsă la început; (−10) 1060 cuvinte; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?” | nu |
| izolat-vs-concentrat-proteic | 2026-08-19 | 95 | 90 | (−5) cuvânt-cheie lipsă la început; (−10) 1 paragrafe „studii” fără link | doar html (rescrieri-pubmed-2026-11-13) |
| creatina-creapure-ghid | 2026-09-12 | 75 | 50 | (−5) meta descriere în afara 140–155; (−5) <2 articole interne; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?” | doar html (lot6-radar-ai-panel-2026-12-07/articole-vechi-completate) |
| crema-orez-transforma-antrenamente-crema-orez-blueberry | 2026-09-13 | 70 | 35 | (−10) 1016 cuvinte; (−5) <2 articole interne; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?”; (−5) 6 cifre concrete; (−10) cuvinte interzise: energie rapidă | nu |
| plicuri-creatina-ready-to-go | 2026-09-14 | 80 | 50 | (−5) cuvânt-cheie lipsă la început; (−5) <2 articole interne; (−10) FAQ: 0 întrebări în formatul cerut; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?” | nu |
| cum-alegi-crema-de-orez | 2026-10-11 | 60 | 50 | (−5) meta descriere în afara 140–155; (−10) 808 cuvinte; (−5) 4 H2; (−5) <2 articole interne; (−10) FAQ: 0 întrebări în formatul cerut; (−5) fără „Articole Similare”; (−10) fără răspuns direct îngroșat (≥40 car.); (−20) 0 studii PubMed; (−10) fără „Surse”; (−10) FAQ nu sunt întrebări cu „?” | nu |

## Ce am verificat ca să nu fie fals-pozitive

1. **Extragerea din pagină.** Corpul e luat din `<div class="article-content …"> → <div class="prose">` (containerul în care tema pune `article.content`), până la închiderea lui. Toate cele 186 de pagini au exact un astfel de container. Verificat pe articole noi și vechi: începe cu caseta „Pe scurt” / primul paragraf și se termină după „Articole Similare” / caseta de autor, fără antet, meniu, comentarii sau subsol.
2. **Live față de local.** Pentru 6 articole din loturile 5 și 6 deja publicate am punctat și fișierul local: scorurile și lipsurile sunt identice cu cele de pe pagina live (inclusiv numărul de cuvinte). Deci extragerea nu adaugă și nu pierde nimic.
3. **Lipsuri care apar doar la „live”.** „Primul paragraf nu începe cu un răspuns direct îngroșat” (49 live, 0 local) e reală: la articolele noi verificate e îngroșat doar cuvântul-cheie (sub 40 de caractere), nu fraza-răspuns, iar la cele vechi primul paragraf nu are deloc text îngroșat. „Articole Similare”, „Surse”, tabel, caseta de autor: am căutat și în toată zona articolului din pagină, nu doar în container – lipsesc cu adevărat.
4. **FAQ la articolele vechi.** Din cele 34 de articole vechi cu „0 întrebări”, 29 au de fapt o secțiune „Întrebări frecvente”, dar în formatul vechi (H2 fără `id="intrebari-frecvente"`), pe care scriptul nu o recunoaște. Lipsa e de format, nu de conținut; trage după ea și „întrebările nu sunt formulate ca întrebări reale”.
5. **Alt text și title tag.** Textul alternativ al pozei principale și title tag / meta descrierea vin direct din Shopify (nu din pagină). Title tag lipsă (folosit titlul articolului): 1; meta descriere lipsă în metafield (folosită cea din pagină): 0.
6. **Linkuri interne.** Scriptul numără doar linkuri relative (`/products/…`, `/blogs/news/…`). Doar 2 articole folosesc linkuri absolute spre primesupplements.ro, deci regula nu produce fals-pozitive în masă.

## Ce n-am putut verifica / limite

- **Cuvântul-cheie.** Doar 81 articole live au un `meta.json` local cu `keyword`; la restul scriptul ia partea titlului dinaintea „:”. La acestea, „cuvânt-cheie lipsă la început” (28 cazuri) poate fi din cauza cuvântului-cheie dedus, nu a textului.
- La loturile 5 și 6, multe `keyword` din meta sunt formulări scurte de căutare (de ex. „suplimente femei sală”) care nu apar ca atare în titlu sau în text; de aici vin cele mai multe „titlu nu începe cu cuvântul-cheie” și „cuvânt-cheie lipsă la început”. Se repară fie din titlu/primul paragraf, fie din `keyword`.
- Pentru articolele programate am punctat fișierele locale, nu ce e încărcat în Shopify ca ciornă programată (nu am cerut corpul prin API).
- Scriptul verifică doar forma (structură, linkuri, cifre), nu corectitudinea afirmațiilor sau a studiilor citate.
