# Lotul 7 de articole – raport (10.12.2026)

Cerut de Marius pe 10.12.2026: „50–60 de articole despre absolut toate subiectele”, apoi „toate sporturile, ce suplimente au nevoie, absolut tot ce se caută pe Google; poți face și 100 de articole”.

## Ce există
- **92 de articole** scrise (93 de teme în `BRIEF.md`; nr. 49 „proteină vegană sau din zer” nu s-a scris, e dublură cu `proteina-din-zer-vs-vegetala`).
- Toate au linia de control în limite (1.200–1.800 de cuvinte, titlu ≤ 65, titlu SEO ≤ 60, descriere 140–158, niciun cuvânt interzis, „Prime” singur 0).
- Calendar: `PLAN-PUBLICARE.json`, câte 4 pe zi (08:00, 11:00, 15:00, 18:00 UTC), de pe 24.12.2026 până pe 15.01.2027, în ordinea numerelor din brief; niciun link nu duce spre un articol care apare mai târziu.
- Poze: 43 de articole au cadre din ședințele foto (cel mult 2 folosiri pe cadru); 49 au imagini generate în OpenArt (36 de imagini, model Seedream 5.5, 9 credite bucata; 13 articole împart imaginea cu un articol pe aceeași temă). Planul: `PLAN-POZE.json`, `POZE-GENERATE.json`.
- 257 de surse PubMed noi în `../SURSE-PUBMED.md` (secțiunea „Lotul 7”).

## De unde vin temele
- 1–54: căutări reale din sugestiile Google România pentru produsele și temele pe care panelul Radar nu le măsura (`../../seo/RADAR-AI-GOLURI-PANEL-2026-12-10.md`).
- 55–80, 92, 93: căutări reale pe sporturi și pe antrenament (mâncare la fotbal, înot, maraton, box, copii sportivi; crampe, febră musculară, forță, definire, pompare, cardio, gaming; „magneziu lichid” = cretă de sală).
- 81–91 (tenis, baschet/handbal/volei, rugby, sprint, triatlon, munte, schi, dans/gimnastică, powerlifting, calisthenics, yoga/pilates): **fără cerere măsurabilă în sugestiile Google România**; sunt scrise pentru răspunsurile asistenților AI.

## De hotărât de Marius (articolele sunt scrise prudent; se schimbă ușor)
1. **Vitamina B6:** un plic Daily Vitamin Formula are 19,6 mg, peste limita superioară EFSA din 2023 pentru adulți (12 mg/zi). Articolele 60 și 62 o spun deschis. Rămâne sau se scoate?
2. **Zinc:** citratul de zinc are 40 mg pe capsulă, iar Nitrox 3D declară tot 40 mg pe porție; limita superioară UE este 25 mg/zi. Articolele 29, 60, 62, 78 o spun deschis. De verificat eticheta fizică a Nitrox 3D și formularea de pe paginile produselor.
3. **Casetele de produs din `suplimente-pentru-dans-si-gimnastica`** (Prime Whey, D3+K2, marcate „pentru adulți”), deși articolul are o secțiune despre minori.
4. **Suprapuneri parțiale, programate la distanță:** `ashwagandha-contraindicatii-cine-nu-o-ia` și `colagen-lichid-sau-pudra-sau-capsule` (cu articole publicate), `suplimente-post-antrenament-ce-iei-dupa-sala` (cu `suplimente-recuperare-dupa-antrenament`), `suplimente-pentru-definire-musculara` (cu `suplimente-in-dieta-la-sala`), `suplimente-pentru-powerlifting-si-haltere` (cu `suplimente-pentru-forta`), `creatina-la-16-ani` (în locul întrebării din FAQ plănuite la `creatina-contraindicatii-cine-nu-o-ia`).
5. **Cazurile de ficat la turmeric** (articolele 1 și 17), rândul despre melatonină (14), studiul vitamina C + E și forța (78): redate prudent; se pot scoate.

## Greșeli găsite pe site (nu am schimbat nimic)
- `/pages/despre-noi` scrie încă „ISO 22000 / FSSC 22000”; `/pages/pentru-asistenti-ai` scrie „Majoritatea produselor sunt sub marca proprie”; `/policies/shipping-policy` dă 404.
- Articolul `nac-600-mg-cum-sa-combini-n-acetilcisteina` scrie „500 mg la 2 capsule” (pagina produsului: 500 mg pe capsulă) și folosește „NAC Prime” / „Produsul Prime”; la fel `nac-glutationul-legatura-exista`.
- Articolul `glicerol-culturism-pompare-musculara` (28.05.2025) promite efecte fără mențiune autorizată; `apa-de-cocos-intra-workout` are titluri cu „beneficii” și „antioxidanți”. De rescris.
- `ce-este-intra-workout`, `intra-workout-doza-carbohidrati-antrenament` și `GHID-REDACTIONAL.md` (rândul 43) folosesc o formulare neoficială a mențiunii pentru soluțiile carbohidrați-electroliți. Oficial: „contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite”.
- Pagina `vitamina-d3-k2`: „menținerea funcției musculare normale”; oficial: „menținerea funcției normale a sistemului muscular”. Articolul `vitamina-c-colagenul-rolul-piele-articulatii` folosește „cartilajelor”; de comparat cu textul oficial român.
- Magneziu bisglicinat: descrierea spune „AC nr. 4637/2024”, metafield-urile „AC 4820 din 04.09.2024” (4637/2024 apare și la D3+K2).
- Daily Vitamin Formula: un rând spune că mențiunile se aplică „doar” pentru B6, C, D, potasiu, crom și zinc, deși tabelul arată peste 15% VNR la mult mai multe.
- Prime Whey Go: pagina anunță 7 arome, există 6 variante; plicul la bucată are stoc 0. Baton caramel sărat: „Fibre: 100 mg (100 g); 400 mg (55 g)” și un rând „acid clorogenic”.
- Centura: fără lățime/grosime/centimetri pe mărimi, titlu cu „Prime” singur (la fel prosopul); nattokinaza are „80-caps” în adresă și 60 de capsule în flacon; Instant Oat Cream are „25-serv” în adresă și „20 de porții” pe pagină, fără valori nutriționale; untul de caju nu are ingrediente pe pagină; Omega-3 și Ashwagandha nu spun câte capsule pe zi; Energy Pump Shot trimite spre `/collections/shoturi-pre-workout` (404); Frutilu Energy nu declară cafeina; Glycerol Max Pump e descris ca „intra-workout”, deși eticheta spune „cu 30 de minute înainte”.
- Atenționările de vârstă diferă între produse („sub 18 ani” / „copiilor” / nimic).
- Ciorne vechi nepublicate de ținut ascunse: `electroliti-si-hidratare-la-sala` (s-ar suprapune cu 33, 34, 92, 93) și cele cu numele unui concurent în adresă.
- Stoc (doar raportat): Creapure 500 g, centura M, untul de caju și batonul ciocolată–fructe de pădure au stoc 0; untul de migdale 2 bucăți.

## Rămâne după publicare
- Linkuri încrucișate între articolele lotului 7 care au fost scoase ca să nu dea 404 (31↔32, 33↔34, 61→59, 63–66 → 32/33/53/54, 71–74 → 43/40/70/75/5).
- 2–3 întrebări despre „proteină vegană” în FAQ-ul de la `proteina-din-zer-vs-vegetala` (după 26.12, articolele în măsurare nu se ating până atunci).
- Versiunea nouă a `SURSE-PUBMED.md` în Shopify Files (regula din capul fișierului).
