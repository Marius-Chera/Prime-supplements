# Raport Pinterest – 15.12.2026 (la ~3 săptămâni de la optimizarea din 28.11)

Rulare automată (sarcina `pinterest-verificare-15-12`), doar citire: nu s-a schimbat nimic pe Pinterest sau în Shopify.
Punct de plecare: `PINTEREST-2026-11-24.md`, secțiunile „Verificare 28.11” și „Optimizare 28.11” (36 de pinuri publicate, 0 urmăritori, 0 sesiuni din Pinterest pe 20–28.11).

## 1. Shopify (24.11 → 15.12.2026)
Interogări ShopifyQL rulate prin Admin GraphQL (`shopifyqlQuery`), deoarece unealta `run-analytics-query` nu era disponibilă în sesiune; interogările sunt cele din sarcină.

| Sursă | Sesiuni | Cu adăugare în coș | Checkout finalizat | Comenzi (referrer) | Vânzări (lei) |
|---|---|---|---|---|---|
| **Pinterest** (`utm_source=pinterest` sau referrer) | **0** | 0 | 0 | **0** | 0 |
| Google (referrer) | 1.555 | 191 | 85 | 90 | 23.991 |
| Instagram (referrer) | 291 | 20 | 4 | 4 | 1.137 |
| Facebook (referrer) | 257 | 24 | 7 | 8 | 2.006 |
| Direct / necunoscut | 5.374 | 327 | 148 | 127 | 60.104 |

- Nicio sesiune nu are `utm_source=pinterest` (lista completă de surse UTM: facebook 333, google 265, ig 123, TheMarketer 85, chatgpt.com 34, instagram 30 etc. – Pinterest lipsește), iar Pinterest nu apare nici ca referrer.
- Prin comparație, chiar și surse minore au adus ceva: ChatGPT 34 de sesiuni UTM, YouTube 7, Creapure 7.

## 2. Pinterest – profil (API intern, 15.12)
- **183 de pinuri publicate** (36 pe 28.11, 59 pe 30.11), **95 programate**, 9 panouri, **0 urmăritori**.
- `profile_views` (câmpul din UserResource) = 251; nu e clar pe ce interval îl numără Pinterest, deci nu-l iau drept dovadă de trafic.
- **31 de pinuri duc încă spre instagram.com** (venite automat din Instagram, nelegate de site). Sarcina de luni ar trebui să le lege de site treptat; merită verificat la rularea din 21.12.

## 3. Pinterest Analytics (analytics.pinterest.com)
- Interval „În ultimele 30 de zile” (14.11–14.12.2026), și încercat pe 7 zile: **tot „Nu există suficiente date pentru a fi afișate”** la afișări, interacțiuni, clicuri de ieșire, salvări, public total, top pinuri și top panouri. Pinterest afișează cifre doar peste un minim de utilizatori, deci afișările sunt foarte mici.

## 4. Salvări pe pin (UserActivityPinsResource)
- 191 de salvări la 183 de pinuri; 182 de pinuri au exact 1 salvare = salvarea proprie (la creare). Deci **practic 0 salvări de la alți utilizatori**.
- Pinuri cu peste 1 salvare (8): Cluster Bomb – zilele de cardio și forță (3), Maiou stringer „Fuel Your Prime” alb (2), Magneziu sportivi (2), Gainer cu creatină și glutamină (2), Pofta de dulce / crom (2), Ashwagandha (2), Vitamina D iarna (2), Glutamina la slăbit (2). Șase dintre ele sunt pinurile venite din Instagram pe care le-am reparat noi (mutare pe alt panou / editare), deci salvarea în plus e probabil tot a noastră. Singurele posibil reale: Cluster Bomb și maioul alb.
- Pe panouri (salvări peste cea proprie): Vitamine și minerale 3 (33 de pinuri), Suplimente alimentare pentru sală 2 (33), Antrenament sală – ce mănânci 2 (11), Haine de sală 1 (16), Produse 1 (26); Proteină whey (26), Creatină (21), Mic dejun sănătos (11), Rețete sănătoase (6) – 0.

## 5. Concluzie (cinstită)
După 3 săptămâni de la optimizare și ~3 săptămâni de publicare zilnică, **Pinterest nu a adus nicio vizită și nicio comandă**: 0 sesiuni, 0 urmăritori, practic 0 salvări de la alții, iar Pinterest nici nu are destule date ca să arate afișări. Nu se poate spune care subiecte „merg”, pentru că niciunul nu a prins tracțiune măsurabilă. Montajul tehnic e în regulă (rich pins, UTM, site revendicat), deci problema nu e tehnică, ci publicul mic din România și contul nou.

De știut: linkurile Pinterest sunt nofollow, deci nu ridică direct pozițiile din Google; beneficiul ar fi doar indirect (vizite, brand, imagini în Google Images), iar momentan nici acesta nu apare.

## 6. Recomandare
**Reducem efortul, fără să oprim.** Concret:
1. **Lăsăm coada automată de luni** (`pinterest-coada-saptamanala`) să meargă: nu costă bani și nici timpul lui Marius; pinurile vechi pot prinde afișări în 2–3 luni.
2. **Fără muncă manuală în plus** pe Pinterest (fără pinuri noi făcute de mână, fără redesign, fără panouri noi) până nu apar date.
3. **Când se completează coada, prioritate la rețete și mic dejun** (cremă de orez, clătite pufoase, gustări sănătoase dulci, mic dejun rapid) – singurele subiecte cu căutări reale în română (cercetarea din 28.11); mai puțin pinuri de produs și haine.
4. **Ultima verificare: mijlocul lui februarie 2027** (~11 săptămâni de la start). Dacă și atunci sunt sub ~20 de sesiuni/lună din Pinterest, oprim și coada și lăsăm contul doar cu publicarea automată din Instagram.
5. De verificat la rularea de luni (21.12): cele 31 de pinuri care încă duc spre instagram.com.

Decizia (reducere / schimbare subiecte / oprire) rămâne a lui Marius; nimic nu s-a schimbat în această rulare.
