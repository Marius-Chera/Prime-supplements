# Poze adăugate pe produse: minimum 4 pe fiecare (17.12.2026)

Sarcina vine din punctul 2 al auditului (`../PRODUSE-FARA-POZE-SUFICIENTE.md`): 68 de suplimente și alimente aveau doar 1–3 poze. Marius a aprobat: „unde lipsesc poze, pune poze pe care le avem, dacă nu avem generează-le în AI, Gemini sau OpenArt, orice”.

## Rezultat
- **Toate cele 68 de produse au acum ≥4 poze**, verificat pe site-ul live (`/products/<handle>.js`): 48 au 4 poze, 17 au 5, 3 au 6. Înainte aveau 93 de poze în total, acum au 295 (+202).
- **Prima poză a rămas cea de dinainte** pe toate cele 68, adică ambalajul. Nimic n-a fost șters sau reordonat; pozele noi s-au adăugat la finalul galeriei. Toate media sunt `READY`.
- **Toate pozele au text alternativ în română**, cu numele produsului și ce se vede în poză. La 11 poze „-2” din bibliotecă (Coenzima Q10, D3+K2, magneziu bisglicinat, Omega-3, Vitamina C, 6 arome de cremă de orez), alt-ul era identic cu cel al pozei „-1” și l-am diferențiat („a doua fotografie din serie…”).
- **Nu s-a schimbat nimic altceva pe produse**: stoc, status, preț și texte au rămas cum erau, iar tema nu a fost atinsă.

## De unde vin cele 202 poze
Ordinea a fost: întâi ce aveam deja, apoi AI doar pentru ce lipsea.

| Sursă | Poze | Detalii |
|---|---|---|
| Biblioteca de poze din Shopify Files (`pagina-produs-vizuala/poze/POZE-PRODUSE.md`) | 108 | Generate anterior cu OpenArt pornind de la ambalajul real, deja verificate (bucătărie, mic dejun, sală, cu sportiv sau sportivă). |
| Cadre reale din ședințele foto (`sedinta-foto-*`) | 33 | Sală, plajă, exterior; doar persoane identificate și aprobate, fără Suci Lucian. |
| Eticheta din spate sau laterală, din randările 3D (`D:\Prime Supplements\Randari Produse`) | 17 | Decupate și urcate prin staged upload. Pe ele apare doar „Fabricat pentru Prime Sport Supplements SRL” și „Fabricat în UE”, fără numele fabricii. Randarea pentru Potassium e pentru 90 de capsule, așa că n-am folosit-o. |
| Generate acum cu AI: OpenArt Plus, Nano Banana 2, image2image din poza reală a ambalajului, 2K, 4:5 | 44 | Doar la cele 23 de produse care nu aveau destule poze: 18 Frutilu (câte 2: preparare + stil de viață), unt de caju (2), scorțișoară de Ceylon (2), Water Out 500 ml (1), Cardio Calm (1), Testo Revive (2). |

**Generarea AI:**
- **Volum:** 57 de generări în total. Una a eșuat, 12 au fost respinse la verificare și refăcute, 44 au fost folosite.
- **Credite OpenArt:** soldul a ajuns la **10.320**.
- **Verificare:** fiecare poză AI a fost comparată la zoom cu eticheta reală (planșe de contact plus decupaje pe etichetă).
- **Ce s-a respins:**
  - texte greșite: „Stay hydrate”, „Stay hyiratate”, „ORINK”, „resbimularea”, „580ml”;
  - mențiuni inventate: „with STEVIA EXTRACT”, badge-uri „WITH VITAMIN C”;
  - plicuri redesenate.
- **Ce n-a fost respins:**
  - Micro-textul din cele 3 iconițe rotunde de pe plicurile Frutilu e aproximat de AI. Se vede doar la zoom; e aceeași limitare deja notată în bibliotecă.
- **Conformitate:**
  - Pe Water Out și pe tincturi nu apare nimic despre slăbire.
  - Scenele arată doar modul de folosire de pe etichetă (o linguriță în 100 ml de apă).
  - Pe ambalaje nu apar texte noi.

**Regula învățată:** plicul trebuie să stea în picioare, cu fața spre cameră. Un plic culcat sau pus orizontal iese aproape mereu cu textul stricat. Ajută și dacă promptul cere ortografia exactă a textelor de pe plic („Stay hydrated”, aroma, „10g”, „makes up to 1,5 L / 50.7 fl oz”).

**Detalii pentru fiecare poză AI:** `generari-openart-2026-12-17.json` conține handle-ul produsului, numele fișierului în Shopify Files, historyId-ul OpenArt, URL-ul și alt-ul.

## Pe produs

| Produs (handle) | Poze înainte | Bibliotecă | Ședință foto | Etichetă (randare) | AI acum | Poze acum |
|---|---|---|---|---|---|---|
| `coenzima-q10-80-caps` | 1 | 3 | 0 | 0 | 0 | **4** |
| `frutilu-instant-drink-sport-red-orange-10-g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `frutilu-instant-drink-strawberry-10-g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-pineapple-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-watermelon-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `frutilu-instant-drink-tropic-10-g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-orange-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-mango-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-lemon-lime-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-lemon` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-ice-tea-lemon-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-ice-tea-peach-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-green-apple-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-forest-fruits-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-energy-cranberry-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-cola-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-chocolate-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-apricot-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `instant-drink-frutilu-almond-10g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `crema-de-orez-tort-de-ciocolata` | 1 | 3 | 0 | 0 | 0 | **4** |
| `crema-de-orez-plactina-cu-cocos` | 1 | 3 | 0 | 0 | 0 | **4** |
| `crema-de-orez-biscuiti-cu-crema` | 1 | 3 | 0 | 0 | 0 | **4** |
| `crema-de-orez-sirop-de-artar` | 1 | 2 | 2 | 0 | 0 | **5** |
| `crema-de-orez-caramel-sarat` | 1 | 3 | 0 | 0 | 0 | **4** |
| `crema-de-orez-blueberry-muffin` | 1 | 3 | 0 | 0 | 0 | **4** |
| `crema-de-orez-fara-aroma` | 1 | 3 | 0 | 0 | 0 | **4** |
| `vitamina-d3-k2` | 1 | 3 | 0 | 0 | 0 | **4** |
| `glycerol-max-pump-500g-125-serv` | 1 | 1 | 2 | 1 | 0 | **5** |
| `enzima-nattokinaza-80-caps` | 1 | 1 | 0 | 2 | 0 | **4** |
| `silimarina-80-caps` | 1 | 1 | 1 | 1 | 0 | **4** |
| `spirulina-80-caps` | 1 | 1 | 1 | 1 | 0 | **4** |
| `unt-de-caju` | 1 | 1 | 0 | 0 | 2 | **4** |
| `water-out-500-ml` | 1 | 2 | 0 | 0 | 1 | **4** |
| `omega-3` | 1 | 3 | 1 | 0 | 0 | **5** |
| `magneziu-bisglicinat-80-caps` | 1 | 3 | 0 | 0 | 0 | **4** |
| `scortisoara-ceylon-bio-200g` | 1 | 1 | 0 | 0 | 2 | **4** |
| `vitamin-c-1000-80-caps` | 1 | 2 | 1 | 1 | 0 | **5** |
| `zinc-citrate-80-caps` | 1 | 2 | 0 | 1 | 0 | **4** |
| `turmeric-extract-80-caps` | 1 | 1 | 0 | 2 | 0 | **4** |
| `taurine-80-caps` | 1 | 1 | 0 | 2 | 0 | **4** |
| `nac-80-caps` | 1 | 2 | 1 | 1 | 0 | **5** |
| `magnesium-citrate-80-caps` | 1 | 1 | 0 | 2 | 0 | **4** |
| `l-carnitine-1000-80-caps` | 1 | 2 | 1 | 1 | 0 | **5** |
| `supliment-alimentar-chromium-picolinate-80-caps` | 1 | 1 | 0 | 2 | 0 | **4** |
| `complete-collagen` | 1 | 2 | 2 | 0 | 0 | **5** |
| `cardio-calm-500-ml` | 1 | 1 | 1 | 0 | 1 | **4** |
| `testo-revive-500-ml` | 1 | 1 | 0 | 0 | 2 | **4** |
| `ashwagandha-ksm-66` | 1 | 2 | 1 | 0 | 0 | **4** |
| `citrus-bergamot` | 1 | 2 | 1 | 0 | 0 | **4** |
| `baton-proteic-caramel-sarat` | 2 | 1 | 1 | 0 | 0 | **4** |
| `potassium-complex-80-caps` | 2 | 2 | 1 | 0 | 0 | **5** |
| `instant-oat-cream-800g-25-serv` | 2 | 1 | 2 | 0 | 0 | **5** |
| `unt-de-migdale` | 2 | 2 | 0 | 0 | 0 | **4** |
| `unt-de-arahide` | 2 | 2 | 0 | 0 | 0 | **4** |
| `recovery-bcaa-500g` | 2 | 1 | 2 | 0 | 0 | **5** |
| `emperor-mass_3000g` | 2 | 2 | 1 | 0 | 0 | **5** |
| `creatina-creapure` | 2 | 2 | 2 | 0 | 0 | **6** |
| `baton-proteic-ciocolata-fructe-de-padure` | 2 | 1 | 1 | 0 | 0 | **4** |
| `baton-proteic-cocos-si-caramel` | 2 | 1 | 1 | 0 | 0 | **4** |
| `thermo-core-120-caps` | 2 | 1 | 2 | 0 | 0 | **5** |
| `water-out-120-caps` | 2 | 2 | 1 | 0 | 0 | **5** |
| `baton-proteic-capsuni` | 2 | 2 | 0 | 0 | 0 | **4** |
| `creatina-monohidrat-micronized-300g-fara-aroma` | 3 | 2 | 0 | 0 | 0 | **5** |
| `daily-vitamin-formula` | 3 | 2 | 0 | 0 | 0 | **5** |
| `fiber-blood-orange` | 3 | 2 | 0 | 0 | 0 | **5** |
| `nitrox-no-stim` | 3 | 2 | 1 | 0 | 0 | **6** |
| `fat-burning-booster` | 3 | 1 | 2 | 0 | 0 | **6** |
| `energy-pump` | 3 | 1 | 1 | 0 | 0 | **5** |

## Detaliu pe produs

### `coenzima-q10-80-caps` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-coenzima-q10-200mg-80-capsule-bucatarie-1`, `prime-coenzima-q10-200mg-80-capsule-sportiv-1`, `prime-coenzima-q10-200mg-80-capsule-bucatarie-2`

### `frutilu-instant-drink-sport-red-orange-10-g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-sport-portocale-rosii-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503660404_d29f3b56_1797503660801_2478a93a.png` (în Shopify Files) — historyId `xT9K8CnNAag0dacPVyyQ`. Alt: „Băutură instant Frutilu Sport Red Orange – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504354919_c9dcba71_1797504355748_a023fe5e.png` (în Shopify Files) — historyId `toRUuknFWZvyjq8lxlBK` (prima generare (0gpwSBYca8VmBQxXulxi) respinsă: text deformat pe plicul culcat). Alt: „Băutură instant Frutilu Sport Red Orange, plicul de 10 g în prim-plan; în fundal o sportivă bea băutura dintr-o sticlă, pe o bancă lângă pista de alergare”

### `frutilu-instant-drink-strawberry-10-g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-capsuni-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503778232_23785472_1797503778804_432e8e05.png` (în Shopify Files) — historyId `eGirm8eZmeA0HYlYKaDG`. Alt: „Băutură instant Frutilu Strawberry – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504358296_50880a10_1797504358742_03b3d716.png` (în Shopify Files) — historyId `S6SyncJdf4PtSHecYn2l` (prima generare (lmSYZM8fDPwUVbGCWFmu) respinsă: text deformat pe plicul culcat). Alt: „Băutură instant Frutilu Strawberry, plicul de 10 g în prim-plan; în fundal un sportiv bea băutura dintr-o sticlă, pe o bancă în parc, lângă bicicletă”

### `instant-drink-frutilu-pineapple-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-ananas-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504523312_00aebf39_1797504523456_7a6aa7d1.png` (în Shopify Files) — historyId `PoU1uMeV0bML5Ozec6tJ` (prima generare (kx7E0f4tkNSMYDCix4Q7) respinsă: „Stay hydrate” în loc de „Stay hydrated”; r4 (mHmnUiY4stX6SibG0pl7) respinsă: badge-uri „WITH VITAMIN C / WITH STEVIA” inventate). Alt: „Băutură instant Frutilu Pineapple – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504520419_96dcead3_1797504521037_345cca15.png` (în Shopify Files) — historyId `u8ehsvK4InodDVtnMr20` (prima generare (4JsVtKlbq6g5fEyjGMFQ) respinsă: „Stay hyiratate”; r5 (mulhCcwd02AJUG6eoi85) respinsă: „FLAVOURED POWDER ORINK”). Alt: „Băutură instant Frutilu Pineapple, plicul de 10 g în prim-plan; în fundal o sportivă bea băutura dintr-o sticlă, pe o terasă luminoasă”

### `instant-drink-frutilu-watermelon-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-pepene-rosu-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503783296_dba5be18_1797503783596_a6009344.png` (în Shopify Files) — historyId `lkT4MBwdwHHrgW2z7vec`. Alt: „Băutură instant Frutilu Watermelon – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503784666_0ae3029a_1797503785125_c5a3b609.png` (în Shopify Files) — historyId `cju5wS4xIW1p7nZAAZKG`. Alt: „Băutură instant Frutilu Watermelon, plicul de 10 g în prim-plan; în fundal un sportiv bea băutura dintr-o sticlă, la un picnic în parc”

### `frutilu-instant-drink-tropic-10-g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-tropic-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503787920_8b788618_1797503788091_96e3159d.png` (în Shopify Files) — historyId `EWkndunhMCb7refuzjU8`. Alt: „Băutură instant Frutilu Tropic – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504359770_b92eae65_1797504360168_e92435fe.png` (în Shopify Files) — historyId `VtAGZsXQKo1pr8zSWDi2` (prima generare (iB9tQehiAzAkm1aAlcwo) respinsă: text deformat pe plicul culcat). Alt: „Băutură instant Frutilu Tropic, plicul de 10 g în prim-plan; în fundal o sportivă bea băutura dintr-o sticlă, pe un balcon însorit”

### `instant-drink-frutilu-orange-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-portocale-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503889631_977c9ea9_1797503889970_133ee302.png` (în Shopify Files) — historyId `AJzPqODZ8I0OJ4QemHpZ`. Alt: „Băutură instant Frutilu Orange – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504359471_687616ef_1797504359929_3b07be07.png` (în Shopify Files) — historyId `5suXEvG9SMAUusXc5gdB` (prima generare (tHTnGbNDK6erqBzLrwV4) respinsă: plic culcat, cu „with STEVIA EXTRACT” inventat). Alt: „Băutură instant Frutilu Orange, plicul de 10 g în prim-plan; în fundal un sportiv bea băutura dintr-o sticlă, la birou, acasă”

### `instant-drink-frutilu-mango-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-mango-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503893259_b263876b_1797503893860_fdd75b9b.png` (în Shopify Files) — historyId `ule1REkUJ7wH2OY3gwtv`. Alt: „Băutură instant Frutilu Mango – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504460140_4c7636d2_1797504460450_b9f11386.png` (în Shopify Files) — historyId `tEy9fQ2AsD8hGMtle0K4` (prima generare (yECsuy1mXLCHdwfFbWbV) respinsă: plicul redesenat ca stick orizontal). Alt: „Băutură instant Frutilu Mango, plicul de 10 g în prim-plan; în fundal o sportivă bea băutura dintr-o sticlă, într-o sală de yoga”

### `instant-drink-frutilu-lemon-lime-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-lamaie-lime-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503895884_eb5aad62_1797503896277_a8a944b7.png` (în Shopify Files) — historyId `zL06PLC1NQH8hU4OLbd3`. Alt: „Băutură instant Frutilu Lemon-Lime – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503896987_83eb7366_1797503897513_1a12775e.png` (în Shopify Files) — historyId `ZrhYcqsUtBASYqIdIJlR`. Alt: „Băutură instant Frutilu Lemon-Lime, plicul de 10 g în prim-plan; în fundal un sportiv bea băutura dintr-o sticlă, în parc, după alergare”

### `instant-drink-frutilu-lemon` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-lamaie-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503898691_07b74559_1797503899273_333147c5.png` (în Shopify Files) — historyId `YOGStL5cyssVhT632a2p`. Alt: „Băutură instant Frutilu Lemon – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504460311_194485b4_1797504460710_2a3531f7.png` (în Shopify Files) — historyId `FJQB9ylO8T8KvUjl8Ky1` (prima generare (ld4Gn3m1CK7Wyc5wxzs2) respinsă: text deformat pe plicul culcat). Alt: „Băutură instant Frutilu Lemon, plicul de 10 g în prim-plan; în fundal o sportivă bea băutura dintr-o sticlă, la masa din bucătărie”

### `instant-drink-frutilu-ice-tea-lemon-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-ceai-lamaie-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503968485_f210412c_1797503968996_d8583c00.png` (în Shopify Files) — historyId `x9CVSRta3GltmGr6Voyu`. Alt: „Băutură instant Frutilu Ice Tea Lemon – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504461124_14e8cf39_1797504461348_15266e97.png` (în Shopify Files) — historyId `tSRlRENzhF0DqJd43Wek` (prima generare (ev8a9kMdf8taN2FdZnK0) respinsă: generarea a eșuat (NO_IMAGE)). Alt: „Băutură instant Frutilu Ice Tea Lemon, plicul de 10 g în prim-plan; în fundal un sportiv bea băutura dintr-o sticlă, pe o terasă însorită”

### `instant-drink-frutilu-ice-tea-peach-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-ceai-piersici-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503969622_37d9439b_1797503970056_db00a5e4.png` (în Shopify Files) — historyId `dSSsWOVqCRLE3JScoZh4`. Alt: „Băutură instant Frutilu Ice Tea Peach – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503973614_89d34821_1797503974398_0c809aa0.png` (în Shopify Files) — historyId `YFeWVduFotHYI50aramP`. Alt: „Băutură instant Frutilu Ice Tea Peach, plicul de 10 g în prim-plan; în fundal o sportivă bea băutura dintr-o sticlă, într-o grădină, vara”

### `instant-drink-frutilu-green-apple-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-mar-verde-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503975322_14ad6f0f_1797503976247_b01da247.png` (în Shopify Files) — historyId `VfSdd2ic5FxAPvs9NToH`. Alt: „Băutură instant Frutilu Green Apple – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503974892_320758a4_1797503975461_f6b9a36d.png` (în Shopify Files) — historyId `ZSxvm0tK6jUBvoNSxGzJ`. Alt: „Băutură instant Frutilu Green Apple, plicul de 10 g în prim-plan; în fundal un sportiv bea băutura dintr-o sticlă, pe un traseu montan”

### `instant-drink-frutilu-forest-fruits-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-fructe-de-padure-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503977568_ddb2cdd9_1797503977915_6ca486ea.png` (în Shopify Files) — historyId `viwiAIGmUlWwcBVhlQZn`. Alt: „Băutură instant Frutilu Forest Fruit – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797503979332_e02ef383_1797503980091_2aa041d1.png` (în Shopify Files) — historyId `ou6XjvIrXkCQgz2rZ7XY`. Alt: „Băutură instant Frutilu Forest Fruit, plicul de 10 g în prim-plan; în fundal o sportivă bea băutura dintr-o sticlă, pe veranda unei cabane din pădure”

### `instant-drink-frutilu-energy-cranberry-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-energy-merisoare-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504136944_20af2e0d_1797504137307_d69a5b92.png` (în Shopify Files) — historyId `XwXYNevrBn3ykpPpenpB`. Alt: „Băutură instant Frutilu Energy Cranberry – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504138560_dcbe0d77_1797504139093_e57286ef.png` (în Shopify Files) — historyId `u7lmh5PscueZCDzQRW71`. Alt: „Băutură instant Frutilu Energy Cranberry, plicul de 10 g în prim-plan; în fundal un sportiv bea băutura dintr-o sticlă, într-o sală de fitness”

### `instant-drink-frutilu-cola-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-cola-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504140378_d36d22cd_1797504140944_1b41f9fa.png` (în Shopify Files) — historyId `cDjDWxjYY2j8CXpgo1tT`. Alt: „Băutură instant Frutilu Cola – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504141789_0d80a6d3_1797504142252_90969c8a.png` (în Shopify Files) — historyId `vxHjfsRMr9bo7jbSxRgN`. Alt: „Băutură instant Frutilu Cola, plicul de 10 g în prim-plan; în fundal o sportivă bea băutura dintr-o sticlă, la o masă afară, seara”

### `instant-drink-frutilu-chocolate-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-ciocolata-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504143687_6e71be39_1797504143822_7762f130.png` (în Shopify Files) — historyId `olDGsigtOSRWxxpsJjUa`. Alt: „Băutură instant Frutilu Chocolate – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504154545_c43523f0_1797504154943_60e6c767.png` (în Shopify Files) — historyId `WJP2amA8J37cvrJJbm1A`. Alt: „Băutură instant Frutilu Chocolate, plicul de 10 g în prim-plan; în fundal un sportiv bea băutura dintr-o sticlă, dimineața, la masa din bucătărie”

### `instant-drink-frutilu-apricot-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-caise-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504149379_5a60c422_1797504149615_6f6f8672.png` (în Shopify Files) — historyId `Cki0MWZnvMxkX9xCFbJ1`. Alt: „Băutură instant Frutilu Apricot – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504149068_fb998311_1797504149517_00d470e4.png` (în Shopify Files) — historyId `xs2TJRCnafAAA5uGryNd`. Alt: „Băutură instant Frutilu Apricot, plicul de 10 g în prim-plan; în fundal o sportivă bea băutura dintr-o sticlă, într-o livadă însorită”

### `instant-drink-frutilu-almond-10g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `frutilu-migdale-10g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504262269_6ab6d432_1797504262777_097b9483.png` (în Shopify Files) — historyId `xH6NTVWi47ZguCz0onxZ`. Alt: „Băutură instant Frutilu Almond – un plic de 10 g pregătit la 1,5 L de apă: plicul lângă o carafă cu băutura gata făcută și un pahar cu gheață”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504262579_9c680736_1797504262902_c9593647.png` (în Shopify Files) — historyId `aaN0DBNeOhyOvjV7IHFy`. Alt: „Băutură instant Frutilu Almond, plicul de 10 g în prim-plan; în fundal un sportiv bea băutura dintr-o sticlă, la blatul unei bucătării luminoase”

### `crema-de-orez-tort-de-ciocolata` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-crema-de-orez-tort-de-ciocolata-1kg-mic-dejun-1`, `prime-crema-de-orez-tort-de-ciocolata-1kg-sportiva-1`, `prime-crema-de-orez-tort-de-ciocolata-1kg-mic-dejun-2`

### `crema-de-orez-plactina-cu-cocos` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-crema-de-orez-placinta-cu-cocos-1kg-mic-dejun-1`, `prime-crema-de-orez-placinta-cu-cocos-1kg-sportiva-1`, `prime-crema-de-orez-placinta-cu-cocos-1kg-mic-dejun-2`

### `crema-de-orez-biscuiti-cu-crema` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-crema-de-orez-biscuiti-cu-crema-1kg-mic-dejun-1`, `prime-crema-de-orez-biscuiti-cu-crema-1kg-sportiva-1`, `prime-crema-de-orez-biscuiti-cu-crema-1kg-mic-dejun-2`

### `crema-de-orez-sirop-de-artar` — 1 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-crema-de-orez-sirop-de-artar-1kg-mic-dejun-2`, `prime-crema-de-orez-sirop-de-artar-1kg-sportiva-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-crema-de-orez-4`, `sedinta-foto-sala-crema-de-orez-3`

### `crema-de-orez-caramel-sarat` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-crema-de-orez-caramel-sarat-1kg-mic-dejun-1`, `prime-crema-de-orez-caramel-sarat-1kg-sportiva-1`, `prime-crema-de-orez-caramel-sarat-1kg-mic-dejun-2`

### `crema-de-orez-blueberry-muffin` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-crema-de-orez-briosa-cu-afine-1kg-mic-dejun-1`, `prime-crema-de-orez-briosa-cu-afine-1kg-sportiva-1`, `prime-crema-de-orez-briosa-cu-afine-1kg-mic-dejun-2`

### `crema-de-orez-fara-aroma` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-crema-de-orez-fara-aroma-1kg-mic-dejun-1`, `prime-crema-de-orez-fara-aroma-1kg-sportiva-1`, `prime-crema-de-orez-fara-aroma-1kg-mic-dejun-2`

### `vitamina-d3-k2` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-vitamina-d3-k2-80-capsule-bucatarie-1`, `prime-vitamina-d3-k2-80-capsule-sportiva-1`, `prime-vitamina-d3-k2-80-capsule-bucatarie-2`

### `glycerol-max-pump-500g-125-serv` — 1 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-glycerol-max-pump-500g-sala-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-glycerol-max-pump-sportiv-helcometru-1`, `sedinta-foto-sala-glycerol-max-pump-shaker-1`
- Etichetă spate/laterală din randările 3D (`D:\Prime Supplements\Randari Produse`), decupate: `prime-glycerol-max-pump-500g-eticheta-spate-1.jpg`

### `enzima-nattokinaza-80-caps` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-nattokinaza-60-capsule-sportiv-1`
- Etichetă spate/laterală din randările 3D (`D:\Prime Supplements\Randari Produse`), decupate: `prime-nattokinaza-60-capsule-eticheta-spate-1.jpg`, `prime-nattokinaza-60-capsule-eticheta-spate-2.jpg`

### `silimarina-80-caps` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-silimarina-80-capsule-sedinta-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-silymarin-spirulina-1`
- Etichetă spate/laterală din randările 3D (`D:\Prime Supplements\Randari Produse`), decupate: `prime-silimarina-80-capsule-eticheta-spate-1.jpg`

### `spirulina-80-caps` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-spirulina-80-capsule-sedinta-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-silymarin-spirulina-2`
- Etichetă spate/laterală din randările 3D (`D:\Prime Supplements\Randari Produse`), decupate: `prime-spirulina-80-capsule-eticheta-spate-1.jpg`

### `unt-de-caju` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-unt-de-caju-600g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504265658_9921b9e3_1797504266017_04a1f327.png` (în Shopify Files) — historyId `VaNXX0KsRfF0Vp9vCMkl`. Alt: „Unt de caju Prime Health, borcan de 600 g, pe blatul de marmură lângă felii de pâine integrală unse cu unt de caju, o linguriță și câteva nuci caju”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504265531_600bc937_1797504265917_0b1b16ed.png` (în Shopify Files) — historyId `nFUoYgqt4XxeMLflcNpq`. Alt: „Unt de caju Prime Health, borcan de 600 g, pe o masă de lemn lângă un bol cu smoothie, banană, fructe de pădure și caju, stropit cu unt de caju”

### `water-out-500-ml` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-water-out-tinctura-500ml-bucatarie-1`, `prime-water-out-500ml-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504272343_1a22d663_1797504273132_4ac2862d.png` (în Shopify Files) — historyId `Aw2DSIaEhxpDa3SVYG86`. Alt: „Water Out Prime Health, tinctură din plante 500 ml: sticla pe o masă de lemn și o linguriță de tinctură diluată într-un pahar cu 100 ml de apă, cum scrie pe etichetă”

### `omega-3` — 1 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-omega-3-80-capsule-bucatarie-1`, `prime-omega-3-80-capsule-sportiva-1`, `prime-omega-3-80-capsule-bucatarie-2`
- Cadre reale din ședințele foto: `sedinta-foto-sala-produse-capsule-omega-silymarin-spirulina-1`

### `magneziu-bisglicinat-80-caps` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-magneziu-bisglicinat-80-capsule-bucatarie-1`, `prime-magneziu-bisglicinat-80-capsule-sportiva-1`, `prime-magneziu-bisglicinat-80-capsule-bucatarie-2`

### `scortisoara-ceylon-bio-200g` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-scortisoara-ceylon-bio-200g-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504267605_702da93a_1797504268066_c78f4a08.png` (în Shopify Files) — historyId `ij7vYqWAIzEvPAzpcXh1`. Alt: „Scorțișoară de Ceylon pudră bio Prime Health, punga de 200 g, pe o masă de lemn lângă un bol cu scorțișoară pudră, o lingură de lemn și bețișoare de scorțișoară de Ceylon”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504268314_db31cb17_1797504268911_140b2df8.png` (în Shopify Files) — historyId `tFvlVbmmDzqIxe2pENAu`. Alt: „Scorțișoară de Ceylon pudră bio Prime Health, punga de 200 g, lângă un bol cu fulgi de ovăz cu măr și scorțișoară și o ceașcă de cappuccino presărată cu scorțișoară”

### `vitamin-c-1000-80-caps` — 1 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-vitamina-c-1000-80-capsule-bucatarie-1`, `prime-vitamina-c-1000-80-capsule-bucatarie-2`
- Cadre reale din ședințele foto: `sedinta-foto-exterior-vitamina-c-1`
- Etichetă spate/laterală din randările 3D (`D:\Prime Supplements\Randari Produse`), decupate: `prime-vitamina-c-1000-80-capsule-eticheta-spate-1.jpg`

### `zinc-citrate-80-caps` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-citrat-de-zinc-40mg-80-capsule-bucatarie-1`, `prime-citrat-de-zinc-40mg-80-capsule-sportiv-1`
- Etichetă spate/laterală din randările 3D (`D:\Prime Supplements\Randari Produse`), decupate: `prime-citrat-de-zinc-40mg-80-capsule-eticheta-spate-1.jpg`

### `turmeric-extract-80-caps` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-turmeric-piperina-80-capsule-sportiv-1`
- Etichetă spate/laterală din randările 3D (`D:\Prime Supplements\Randari Produse`), decupate: `prime-turmeric-piperina-80-capsule-eticheta-spate-1.jpg`, `prime-turmeric-piperina-80-capsule-eticheta-spate-2.jpg`

### `taurine-80-caps` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-taurina-1000mg-80-capsule-sportiv-1`
- Etichetă spate/laterală din randările 3D (`D:\Prime Supplements\Randari Produse`), decupate: `prime-taurina-1000mg-80-capsule-eticheta-spate-1.jpg`, `prime-taurina-1000mg-80-capsule-eticheta-spate-2.jpg`

### `nac-80-caps` — 1 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-nac-500mg-80-capsule-bucatarie-1`, `prime-nac-500mg-80-capsule-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-1`
- Etichetă spate/laterală din randările 3D (`D:\Prime Supplements\Randari Produse`), decupate: `prime-nac-500mg-80-capsule-eticheta-spate-1.jpg`

### `magnesium-citrate-80-caps` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-citrat-de-magneziu-80-capsule-sportiv-1`
- Etichetă spate/laterală din randările 3D (`D:\Prime Supplements\Randari Produse`), decupate: `prime-citrat-de-magneziu-80-capsule-eticheta-spate-1.jpg`, `prime-citrat-de-magneziu-80-capsule-eticheta-spate-2.jpg`

### `l-carnitine-1000-80-caps` — 1 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-l-carnitina-1000-80-capsule-bucatarie-1`, `prime-l-carnitina-1000-80-capsule-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-produse-potassium-complex-l-carnitina-1`
- Etichetă spate/laterală din randările 3D (`D:\Prime Supplements\Randari Produse`), decupate: `prime-l-carnitina-1000-80-capsule-eticheta-spate-1.jpg`

### `supliment-alimentar-chromium-picolinate-80-caps` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-picolinat-de-crom-80-capsule-sportiv-1`
- Etichetă spate/laterală din randările 3D (`D:\Prime Supplements\Randari Produse`), decupate: `prime-picolinat-de-crom-80-capsule-eticheta-spate-1.jpg`, `prime-picolinat-de-crom-80-capsule-eticheta-spate-2.jpg`

### `complete-collagen` — 1 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-complete-collagen-500ml-bucatarie-2`, `prime-complete-collagen-500ml-sportiva-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-complete-collagen-1`, `sedinta-foto-sala-complete-collagen-2`

### `cardio-calm-500-ml` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-cardio-calm-500ml-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-produse-prime-health-instant-oats-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504272253_363591e0_1797504272631_f0f4e7a4.png` (în Shopify Files) — historyId `vl8t7b7sugnOyWYP4ohB`. Alt: „Tinctură din plante Cardio Calm Prime Health, 500 ml: sticla pe blatul din bucătărie și o linguriță de tinctură diluată într-un pahar cu 100 ml de apă, cum scrie pe etichetă”

### `testo-revive-500-ml` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-testo-revive-500ml-sportiv-1`
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504352629_d92ae9d1_1797504353055_fa7a8a9f.png` (în Shopify Files) — historyId `8dfEEBg4xaChvTLbRy4f`. Alt: „Tinctură din plante Testo Revive Prime Health, 500 ml: sticla pe o masă de lemn lângă o linguriță de 5 ml cu tinctură și un pahar cu apă”
- Generată acum cu OpenArt (Nano Banana 2, image2image din poza reală a ambalajului, 2K): `image_1797504552486_633ab731_1797504553210_08a0309c.png` (în Shopify Files) — historyId `5quwphqizezbcgyvfxxa` (prima generare (ibhtWvVHv5szeLfNKBA7) respinsă: eticheta deformată; t43a (BamQA9QlGyoh6EQT4Qf8) respinsă: greșeli pe etichetă („resbimularea”, „580ml”)). Alt: „Tinctură din plante Testo Revive Prime Health, 500 ml, în prim-plan lângă o linguriță și un pahar cu apă; în fundal un bărbat citește pe canapea, seara”

### `ashwagandha-ksm-66` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-ashwagandha-ksm-66-80-capsule-bucatarie-1`, `prime-ashwagandha-ksm-66-80-capsule-sportiva-1`
- Cadre reale din ședințele foto: `sedinta-foto-produse-prime-health-instant-oats-1`

### `citrus-bergamot` — 1 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-citrus-bergamot-80-capsule-bucatarie-1`, `prime-citrus-bergamot-80-capsule-sportiva-1`
- Cadre reale din ședințele foto: `sedinta-foto-produse-prime-health-instant-oats-1`

### `baton-proteic-caramel-sarat` — 2 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-baton-proteic-caramel-sarat-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-batoane-prime-fiole-energy-fat-burning-1`

### `potassium-complex-80-caps` — 2 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-potassium-complex-80-capsule-bucatarie-1`, `prime-potassium-complex-80-capsule-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-produse-potassium-complex-l-carnitina-1`

### `instant-oat-cream-800g-25-serv` — 2 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-instant-oat-cream-800g-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-fandare-instant-oats-1`, `sedinta-foto-sala-genuflexiune-instant-oats-2`

### `unt-de-migdale` — 2 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-unt-de-migdale-600g-mic-dejun-1`, `prime-unt-de-migdale-600g-sportiva-1`

### `unt-de-arahide` — 2 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-unt-de-arahide-600g-mic-dejun-1`, `prime-unt-de-arahide-600g-sportiv-1`

### `recovery-bcaa-500g` — 2 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-recovery-bcaa-500g-cherry-sportiva-1`
- Cadre reale din ședințele foto: `sedinta-foto-plaja-nitrox-3d-emperor-mass-recovery-bcaa-1`, `sedinta-foto-sala-eaa-recovery-aparat-1`

### `emperor-mass_3000g` — 2 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-emperor-mass-3kg-chocolate-bucatarie-1`, `prime-emperor-mass-3kg-chocolate-powerlifter-1`
- Cadre reale din ședințele foto: `sedinta-foto-plaja-nitrox-3d-emperor-mass-recovery-bcaa-1`

### `creatina-creapure` — 2 → 6 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-creatina-creapure-500g-sala-1`, `prime-creatina-creapure-500g-sportiva-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-afiliat-creatina-creapure-1`, `sedinta-foto-exterior-creatina-creapure-nitrox-3d-vitamina-c-1`

### `baton-proteic-ciocolata-fructe-de-padure` — 2 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-baton-proteic-ciocolata-fructe-de-padure-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-batoane-prime-fiole-energy-fat-burning-1`

### `baton-proteic-cocos-si-caramel` — 2 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-baton-proteic-cocos-caramel-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-afiliat-baton-cocos-caramel-2`

### `thermo-core-120-caps` — 2 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-thermo-core-120-capsule-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-thermo-core-1`, `sedinta-foto-sala-thermo-core-water-out-1`

### `water-out-120-caps` — 2 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-water-out-120-capsule-bucatarie-1`, `prime-water-out-120-capsule-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-thermo-core-water-out-2`

### `baton-proteic-capsuni` — 2 → 4 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-baton-proteic-capsuni-55g-sala-1`, `prime-baton-proteic-capsuni-55g-sportiva-1`

### `creatina-monohidrat-micronized-300g-fara-aroma` — 3 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-creatina-micronizata-300g-sala-1`, `prime-creatina-micronizata-300g-sportiva-1`

### `daily-vitamin-formula` — 3 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-daily-vitamin-formula-30-plicuri-bucatarie-1`, `prime-daily-vitamin-formula-30-plicuri-sportiv-1`

### `fiber-blood-orange` — 3 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-fiber-500g-portocala-rosie-bucatarie-1`, `prime-fiber-500g-portocala-rosie-sportiva-1`

### `nitrox-no-stim` — 3 → 6 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-nitrox-no-stim-660g-ice-blueberry-sala-1`, `prime-nitrox-no-stim-660g-ice-blueberry-sportiva-1`
- Cadre reale din ședințele foto: `sedinta-foto-sala-nitrox-no-stim-sportiv-portret-1`

### `fat-burning-booster` — 3 → 6 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-fat-burning-booster-shot-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-plaja-fat-burning-shot-1`, `sedinta-foto-exterior-fat-burning-shot-1`

### `energy-pump` — 3 → 5 poze
- Din biblioteca de poze (Shopify Files, generate anterior din ambalajul real, vezi POZE-PRODUSE.md): `prime-energy-pump-shot-sportiv-1`
- Cadre reale din ședințele foto: `sedinta-foto-plaja-energy-pump-shot-1`
