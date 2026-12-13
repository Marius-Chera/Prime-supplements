# Comparator „lei pe porție” – pasul 1 (13.12.2026)

Aprobare: Marius, 13.12.2026, „da” pentru pasul 1 din `PROPUNERI-PACHETE-WINTER-ARC-COMPARATOR-2026-12-13.md` §D.
Fără comparație cu alții și fără nume de concurenți (aceea e pasul 2, neaprobat).

## Ce face
Pe pagina de produs, imediat sub preț, apare un rând mic, gri (stilul `text-sm text-subdued` al temei, fără culori noi):
**„33 de porții · 6,52 lei pe porție”**.
- Calculul: **prețul curent al variantei selectate** (`variant.price`, NU prețul tăiat) ÷ porțiile variantei, rotunjit la bani. Reducerile de pe 21–27.12 intră automat în calcul. Codurile de reducere din coș nu intră.
- Se actualizează la schimbarea variantei (evenimentul Impact `variant:change`, filtrat după id-urile de variantă ale produsului, ca să nu reacționeze la quick-add-urile altor produse).
- Apare doar dacă varianta (sau produsul) are porțiile completate și sunt mai mult de 1. La plicul sau batonul la bucată rândul dispare, iar la cutie reapare.
- Româna corectă: „12 porții” (1–19 fără „de”), „22 de porții”, „100 de porții”, „125 de porții”; virgulă zecimală, „lei”.

## Tema-copie (NEPUBLICATĂ)
- **„Prime – lei pe porție (13.12)”** – `gid://shopify/OnlineStoreTheme/194655060343`, copie a temei live 194654536055 („Prime – llms.txt arzătoare + Prime Whey (13.12)”), făcută pe 13.12 la ~18:25 UTC.
- Previzualizare: https://primesupplements.ro/products/prime-whey-1000g?preview_theme_id=194655060343
  (și creatina-creapure, baton-proteic-caramel-sarat, prime-whey-2000g – tot cu `?preview_theme_id=194655060343`).
- Ieși din previzualizare cu https://primesupplements.ro/?preview_theme_id= (gol).

## Fișiere modificate în tema-copie
Copii locale: `theme-fixes/lei-pe-portie-2026-12-13/` (`snippets/` = ce s-a urcat, `original/` = înainte).
| Fișier | Ce | MD5 verificat în temă |
|---|---|---|
| `snippets/prime-lei-pe-portie.liquid` | NOU: calculul în Liquid + un mic custom element JS pentru schimbarea variantei | 3277f65709dddcdf03235caf7aca27d1 |
| `snippets/product-info.liquid` | O singură linie adăugată în blocul `price`, după preț și înaintea notei de taxe: `{%- render 'prime-lei-pe-portie', product: product -%}` | d34ef6fc23ab591d6f054a3c87a4b008 |

## Metafield-uri (create pe 13.12, sunt LIVE în date, dar nu se văd nicăieri pe tema live)
- `custom.portii` pe **VARIANTĂ** – „Porții (variantă)”, `number_integer`, min 1 – id `gid://shopify/MetafieldDefinition/545322303863`.
- `custom.portii` pe **PRODUS** – „Porții (implicit produs)”, `number_integer`, min 1 – id `gid://shopify/MetafieldDefinition/545322336631`. E valoarea implicită pentru toate variantele.
- Ordinea: valoarea variantei, apoi cea a produsului. Înainte nu exista niciun metafield cu porțiile (verificat `metafieldDefinitions` PRODUCT și PRODUCTVARIANT).
- Editare: Shopify admin → produs → Metafield-uri → „Porții (implicit produs)”, sau varianta → „Porții (variantă)”. Rândul de pe site se schimbă singur.
- S-au scris **69 de valori** (47 pe produs + 22 pe variante), în **57 de produse**. Nimic altceva nu s-a schimbat pe produse.

## Tabel produs / variantă → porții (sursa: ce scrie pe pagina produsului, 13.12)
Prețul este cel din 13.12 (doar ca exemplu: rândul de pe site folosește mereu prețul curent).
| Produs | Variantă | Porții | Unde e pus | Preț 13.12 (lei) | Lei pe porție |
|---|---|---|---|---|---|
| Extract de bergamotă Citrus Bergamot Bergamonte® – 80 capsule | – | 80 | produs | 120,00 | 1,50 |
| Ashwagandha KSM-66® – 80 capsule | – | 80 | produs | 59,00 | 0,74 |
| Vitamina D3 + K2 – 80 capsule | – | 80 | produs | 55,00 | 0,69 |
| Tinctură din plante Testo Revive – 500 ml | – | 100 | produs | 55,00 | 0,55 |
| Water Out – 120 capsule cu extracte din plante | – | 40 | produs | 115,00 | 2,88 |
| Thermo Core – 120 capsule cu L-carnitină și ceai verde | – | 40 | produs | 115,00 | 2,88 |
| Colagen hidrolizat lichid Complete Collagen – 500 ml | – | 33 | produs | 132,00 | 4,00 |
| Picolinat de crom – 80 capsule | – | 80 | produs | 60,00 | 0,75 |
| L-carnitină 1000 – 80 capsule | – | 80 | produs | 100,00 | 1,25 |
| Citrat de magneziu – 80 capsule | – | 40 | produs | 54,00 | 1,35 |
| NAC – N-acetilcisteină 500 mg, 80 de capsule | – | 80 | produs | 59,00 | 0,74 |
| Taurină 1000 mg – 80 de capsule | – | 80 | produs | 50,00 | 0,63 |
| Extract de turmeric cu piperină – 80 de capsule | – | 80 | produs | 76,00 | 0,95 |
| Citrat de zinc 40 mg – 80 de capsule | – | 80 | produs | 55,00 | 0,69 |
| Vitamina C 1000 mg – 80 de capsule | – | 80 | produs | 59,00 | 0,74 |
| Coenzima Q10 200 mg – 80 de capsule | – | 80 | produs | 25,00 | 0,31 |
| Magneziu bisglicinat 300 mg – 80 de capsule | – | 26 | produs | 55,00 | 2,12 |
| Daily Vitamin Formula – vitamine și minerale, 30 de plicuri | – | 30 | produs | 160,00 | 5,33 |
| Aminoacizi esențiali EAA – tub de 500 g | toate (4 arome) | 83 | produs | 175,00 | 2,11 |
| Gainer Emperor Mass – 40% proteină, 3 kg | toate (2 arome) | 42 | produs | 390,00 | 9,29 |
| Supliment pre-antrenament Nitrox 3D – 500 g | toate (4 arome) | 25 | produs | 190,00 | 7,60 |
| Omega-3 din ulei de pește – 80 de capsule | – | 80 | produs | 55,00 | 0,69 |
| Izolat proteic din zer Pure Isolate – 2 kg | toate (7 arome) | 74 | produs | 510,00 | 6,89 |
| Aminoacizi Recovery BCAA 4:1:1 – 500 g | toate (2 arome) | 62 | produs | 120,00 | 1,94 |
| Supliment pre-antrenament Combat Pro cu cafeină – 500 g | toate (4 arome) | 22 | produs | 140,00 | 6,36 |
| Water Out Prime Health – tinctură din plante, 500 ml | – | 100 | produs | 73,00 | 0,73 |
| Prime Whey – proteină din zer, 1 kg | toate (7 arome) | 33 | produs | 215,00 | 6,52 |
| Prime Whey – proteină din zer, 2 kg | toate (7 arome) | 66 | produs | 390,00 | 5,91 |
| Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg | toate (3 arome) | 33 | produs | 220,00 | 6,67 |
| Pre-workout fără stimulente Nitrox No-Stim, 660 g | – | 30 | produs | 205,00 | 6,83 |
| Pre-antrenament Combat Pro 2.0 – 660 g | toate (2 arome) | 30 | produs | 205,00 | 6,83 |
| Instant Oat Cream – cremă de ovăz, 800 g | toate (2 arome) | 20 | produs | 65,00 | 3,25 |
| Spirulină Prime – 80 de capsule | – | 40 | produs | 60,00 | 1,50 |
| Extract de silimarină – 80 de capsule | – | 80 | produs | 85,00 | 1,06 |
| Enzimă nattokinază – 60 de capsule | – | 60 | produs | 48,00 | 0,80 |
| Potassium Complex – potasiu și magneziu, 80 de capsule | – | 26 | produs | 67,00 | 2,58 |
| Glycerol Max Pump – monostearat de glicerol, 500 g | – | 125 | produs | 85,00 | 0,68 |
| Fiber – băutură cu fibre, aromă portocală roșie, 500 g | – | 50 | produs | 130,00 | 2,60 |
| Creatină monohidrată micronizată fără aromă, 300 g | – | 60 | produs | 69,00 | 1,15 |
| Cremă de orez Prime Creamy Rice – fără aromă, 1 kg | – | 22 | produs | 60,00 | 2,73 |
| Cremă de orez Prime Creamy Rice – brioșă cu afine, 1 kg | – | 22 | produs | 70,00 | 3,18 |
| Cremă de orez Prime Creamy Rice – caramel sărat, 1 kg | – | 22 | produs | 65,00 | 2,95 |
| Cremă de orez Prime Creamy Rice – sirop de arțar, 1 kg | – | 22 | produs | 65,00 | 2,95 |
| Cremă de orez Prime Creamy Rice – biscuiți cu cremă, 1 kg | – | 22 | produs | 65,00 | 2,95 |
| Cremă de orez Prime Creamy Rice – plăcintă cu cocos, 1 kg | – | 22 | produs | 70,00 | 3,18 |
| Cremă de orez Prime Creamy Rice – tort de ciocolată, 1 kg | – | 22 | produs | 65,00 | 2,95 |
| Băuturi instant Frutilu – set degustare, 18 plicuri x 10 g | – | 18 | produs | 40,00 | 2,22 |
| Creatină Creapure® monohidrată | Creatine (Creapure®) 500g/100serv | 100 | variantă | 180,00 | 1,80 |
| Creatină Creapure® monohidrată | Creatine (Creapure®) 300g/60serv | 60 | variantă | 115,00 | 1,92 |
| Baton proteic căpșuni | Cutie 12 buc x 55g | 12 | variantă | 100,00 | 8,33 |
| Baton proteic căpșuni | Baton 55g | — (gol) | — | 8,50 | rândul nu apare |
| Baton proteic caramel sărat | Cutie 12 buc x 55g | 12 | variantă | 100,00 | 8,33 |
| Baton proteic caramel sărat | 55g | — (gol) | — | 8,50 | rândul nu apare |
| Baton proteic cocos și caramel | Cutie 12 buc x 55g | 12 | variantă | 100,00 | 8,33 |
| Baton proteic cocos și caramel | Baton 55g | — (gol) | — | 8,50 | rândul nu apare |
| Baton proteic ciocolată și fructe de pădure | Cutie 12 buc x 55g | 12 | variantă | 100,00 | 8,33 |
| Baton proteic ciocolată și fructe de pădure | Baton 55g | — (gol) | — | 8,50 | rândul nu apare |
| Energy Pump Shot – pre-workout lichid, fiole de 25 ml | Wild berries / 20 x 25ml | 20 | variantă | 170,00 | 8,50 |
| Energy Pump Shot – pre-workout lichid, fiole de 25 ml | Wild berries / 25ml | — (gol) | — | 9,50 | rândul nu apare |
| Fat Burning Booster Shot – fiole de 25 ml | Forest Fruits / 20 x 25ml | 20 | variantă | 170,00 | 8,50 |
| Fat Burning Booster Shot – fiole de 25 ml | Forest Fruits / 25ml | — (gol) | — | 9,50 | rândul nu apare |
| Prime Whey Go – proteină din zer, plicuri 30 g | Chocolate Coconut / Cutie 15 buc x 30g | 15 | variantă | 150,00 | 10,00 |
| Prime Whey Go – proteină din zer, plicuri 30 g | Chocolate Coconut / Plic 30g | — (gol) | — | 10,00 | rândul nu apare |
| Prime Whey Go – proteină din zer, plicuri 30 g | Bourbon Vanilla / Cutie 15 buc x 30g | 15 | variantă | 150,00 | 10,00 |
| Prime Whey Go – proteină din zer, plicuri 30 g | Bourbon Vanilla / Plic 30g | — (gol) | — | 10,00 | rândul nu apare |
| Prime Whey Go – proteină din zer, plicuri 30 g | Strawberry Cheesecake / Cutie 15 buc x 30g | 15 | variantă | 150,00 | 10,00 |
| Prime Whey Go – proteină din zer, plicuri 30 g | Strawberry Cheesecake / Plic 30g | — (gol) | — | 10,00 | rândul nu apare |
| Prime Whey Go – proteină din zer, plicuri 30 g | White Chocolate Raspberry / Cutie 15 buc x 30g | 15 | variantă | 150,00 | 10,00 |
| Prime Whey Go – proteină din zer, plicuri 30 g | White Chocolate Raspberry / Plic 30g | — (gol) | — | 10,00 | rândul nu apare |
| Prime Whey Go – proteină din zer, plicuri 30 g | Toffe Chocolate / Cutie 15 buc x 30g | 15 | variantă | 150,00 | 10,00 |
| Prime Whey Go – proteină din zer, plicuri 30 g | Toffe Chocolate / Plic 30g | — (gol) | — | 10,00 | rândul nu apare |
| Prime Whey Go – proteină din zer, plicuri 30 g | Salted caramel / Cutie 15 buc x 30g | 15 | variantă | 150,00 | 10,00 |
| Prime Whey Go – proteină din zer, plicuri 30 g | Salted caramel / Plic 30g | — (gol) | — | 10,00 | rândul nu apare |
| Prime Whey Go – proteină din zer, plicuri 30 g | Blueberry Vanilla / Cutie 15 buc x 30g | 15 | variantă | 150,00 | 10,00 |
| Prime Whey Go – proteină din zer, plicuri 30 g | Blueberry Vanilla / Plic 30g | — (gol) | — | 10,00 | rândul nu apare |
| Creatină Ready To Go – plicuri efervescente 10 g | Blue Moon / Cutie 25 plicuri x 10g | 25 | variantă | 110,00 | 4,40 |
| Creatină Ready To Go – plicuri efervescente 10 g | Blue Moon / Plic 10g | — (gol) | — | 4,40 | rândul nu apare |
| Creatină Ready To Go – plicuri efervescente 10 g | Pink Madness / Cutie 25 plicuri x 10g | 25 | variantă | 110,00 | 4,40 |
| Creatină Ready To Go – plicuri efervescente 10 g | Pink Madness / Plic 10g | — (gol) | — | 4,40 | rândul nu apare |
| L-glutamină Recovery Glutamin Kyowa® – 500 g | Simplu | 125 | variantă | 165,00 | 1,32 |
| L-glutamină Recovery Glutamin Kyowa® – 500 g | Raspberry | 100 | variantă | 165,00 | 1,65 |
| L-glutamină Recovery Glutamin Kyowa® – 500 g | Blueberry | 100 | variantă | 165,00 | 1,65 |
| L-glutamină Recovery Glutamin Kyowa® – 500 g | Cherry Lime | 100 | variantă | 165,00 | 1,65 |
| L-glutamină Recovery Glutamin Kyowa® – 500 g | Pineapple Mango | 100 | variantă | 165,00 | 1,65 |

Note la valori:
- Capsulele cu doza de mai multe capsule: porția e doza de pe etichetă (Magneziu bisglicinat și Potassium Complex = 3 capsule, „aproximativ 26 de porții” pe pagină → 26; Citrat de magneziu și Spirulină = 2 capsule → 40; Thermo Core și Water Out capsule = 3 capsule → 40).
- D3 + K2: 80 de porții (o porție = 1 capsulă, cum scrie în „Detalii produs”), deși se ia o capsulă la 2 zile. Rândul spune „0,69 lei pe porție”; rândul static „Cost: 0,34 lei pe zi” din tab rămâne.
- Tincturi (Testo Revive, Water Out 500 ml): porția = o linguriță de 5 ml, 100 pe sticlă, cum scrie pe pagină. Se iau 3–4 pe zi, deci costul pe zi e de 3–4 ori mai mare.
- Complete Collagen: „aproximativ 33 de doze de 15 ml” → 33. Instant Oat Cream: pe tub scrie 20 de porții (handle-ul spune 25) → 20.
- Glutamină: Simplu 125 de porții (4 g), aromele 100 (5 g), conform paginii.

## Ce a rămas necompletat (rândul nu apare)
- **Cardio Calm 500 ml** – pagina nu spune numărul de porții/lingurițe (doar „o linguriță de 3–4 ori pe zi”, „ține aproximativ o lună”). Dacă Marius confirmă 100 (500 ml ÷ 5 ml, ca la Testo Revive), se pune 100.
- **Unt de arahide, migdale, caju** – fără porție fixă pe etichetă („cântărește porția”, 15/20/30 g ca exemple).
- **Scorțișoară Ceylon bio** – aliment, fără doză pe etichetă.
- **Batoane, plicuri și fiole la bucată** (Baton 55 g, Plic Whey Go, Plic Creatine Ready To Go, fiolă Energy Pump / Fat Burning Booster) – o singură porție; „1 porție · 8,50 lei pe porție” ar repeta prețul, așa că rândul apare doar la cutie.
- **Frutilu la plic (18 produse)** – un plic, aceeași logică; setul de degustare are 18.
- **Pachetele** (produse diferite în același pachet) – excluse intenționat.
- Hainele și accesoriile – excluse.

## Verificat în previzualizare (built-in browser, 13.12)
- Desktop 1366×900, Prime Whey 1 kg: „33 de porții · 6,52 lei pe porție” sub „215,00 lei (21,50 lei/100g)”; schimbarea aromei (Salted Caramel) păstrează rândul corect.
- Creapure: 300 g → „60 de porții · 1,92 lei pe porție”; la 500 g → „100 de porții · 1,80 lei pe porție” (evenimentul `variant:change` primit cu prețul 180,00).
- Baton caramel sărat: cutia → „12 porții · 8,33 lei pe porție” (din prețul redus 100 lei, NU din cel tăiat 155); batonul la bucată → rândul dispare; înapoi la cutie → reapare.
- Mobil 375×812, Prime Whey 2 kg: „66 de porții · 5,91 lei pe porție”, fără depășire pe lățime.
- Fără porții (rândul nu apare): Unt de arahide, Hanorac Prime Squad, Cardio Calm. Fără erori în consolă.
- Capturi: `lei-pe-portie-desktop-prime-whey.jpg`, `lei-pe-portie-mobil-prime-whey-2kg.jpg` (în acest folder).
- La final am deschis `/?preview_theme_id=` (gol) și am verificat că browserul e din nou pe tema live.

## Cum se publică (o face Marius – e design)
1. Deschide linkul de previzualizare de mai sus și verifică 2–3 produse.
2. Shopify admin → Magazin online → Teme → „Prime – lei pe porție (13.12)” → „…” → **Publică**.
3. Atenție: tema-copie e făcută din tema live de pe 13.12 seara. Dacă între timp se mai publică altă temă sau se fac modificări pe tema live, spune-ne înainte de publicare: aplicăm aceeași linie pe noua temă (e o singură linie + snippet-ul).
4. Pentru a renunța după publicare: se republică tema anterioară „Prime – llms.txt arzătoare + Prime Whey (13.12)” (194654536055), sau se șterge linia din `snippets/product-info.liquid`.
