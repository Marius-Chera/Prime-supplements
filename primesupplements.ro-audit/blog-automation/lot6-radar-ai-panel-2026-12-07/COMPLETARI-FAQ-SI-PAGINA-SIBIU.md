# Completări FAQ (E1–E7) și pagina magazinului din Sibiu (S1) – pregătite, NEAPLICATE

Data: 7.12.2026. Sursa listei: `seo/RADAR-AI-PANEL-ACOPERIRE-2026-12-07.md`, secțiunea 4.
Nimic nu a fost modificat în magazin: nicio mutație, niciun commit. Fișierul conține doar texte gata de adăugat.

## Rezumat

| Stare | Blocuri | Articole |
|---|---|---|
| Gata de adăugat acum | 12 (din care 1 opțional și 1 condiționat de stoc) | 10 |
| Amânat până la 26.12.2026 (măsurare) | 3 | 3 |
| Deja acoperit (nu se adaugă nimic) | 1 întrebare | `unt-de-arahide-beneficii-sportivi` („Unt de arahide fără zahăr”) |
| Nu se poate afirma | livrarea în aceeași zi (politica spune 24–72 de ore) | – |

Pagina magazinului din Sibiu: programul se poate stabili fără echivoc (vezi Partea B), deci HTML-ul este complet, fără marcaj `[PROGRAM DE CONFIRMAT]`.

## Faptele folosite și de unde vin (citite azi, 7.12.2026)

| Fapt | Sursa |
|---|---|
| Livrare prin curier în toată România, de obicei în 24–72 de ore (1–3 zile lucrătoare); gratuită peste 300 RON | `/pages/pentru-asistenti-ai` și `/pages/politica-de-livrare` (identice) |
| Sâmbăta și duminica nu sunt zile lucrătoare pentru livrare; comenzile de luni–vineri 09:00–17:00 pleacă în 1–3 zile lucrătoare | `/pages/politica-de-livrare` |
| Magazin fizic PrimeStore, Strada Rahovei nr. 45A, Sibiu (Piața Rahovei); produsele se găsesc și în peste 200 de săli partenere | `/pages/pentru-asistenti-ai`, `/pages/contact`, `/pages/despre-noi` (identice) |
| Unt de arahide Prime Health 600 g: un singur ingredient, fără zahăr adăugat, sare, ulei de palmier, conservanți | `/products/unt-de-arahide` (descrierea live) |
| Creatină Creapure®: tub de 300 g (60 de porții) și de 500 g (100 de porții); Prime Supplements pe lista creapure.com ca brand partener (România) | `/products/creatina-creapure` |
| Taurină 1000 mg pe capsulă, 80 de capsule; 1–2 capsule pe zi | `/products/taurine-80-caps` + FAQ-ul existent al articolului |
| Recovery Glutamin: L-glutamină Kyowa®, 500 g, Simplu + 4 arome | `/products/recovery-glutamin` |
| EAA: tub de 500 g, 83 de porții, 4 arome | `/products/eaa-aminoacizi-esentiali` |
| Emperor Mass: 40% proteină, 3 kg, Chocolate și Strawberry | `/products/emperor-mass_3000g` |
| Cluster Bomb: Cluster Dextrin™, 1 kg, 33 de porții de 30 g; licență Glico Nutrition | `/products/cluster-bomb-1000g`, `/pages/despre-noi` |
| Magneziu bisglicinat: 80 de capsule vegetale, 300 mg bisglicinat pe capsulă | `/products/magneziu-bisglicinat-80-caps` |
| Pachet Starter Începător: Prime Whey 1 kg + Creapure® 500 g + shaker 600 ml; Pachet Starter Forță: Prime Whey 2 kg + Creapure® 500 g; ambele mai ieftine decât produsele separat | paginile celor două pachete |

Toate linkurile interne din blocuri au răspuns 200 azi. Toate produsele legate sunt ACTIVE.

### De știut înainte de adăugare

1. **`/policies/shipping-policy` dă 404** (pagina „nu a fost găsită”). Politica de livrare reală este la `/pages/politica-de-livrare`. `/policies/refund-policy` răspunde 200. În blocuri am folosit doar `/pages/politica-de-livrare`.
2. **Ambele pachete Starter au stoc 0 azi** (toate aromele indisponibile, status ACTIVE). Blocurile E5 sunt scrise fără afirmații de stoc, dar merită adăugate doar după ce revine stocul.
3. **Creapure® 500 g este indisponibil azi**; se vinde doar tubul de 300 g. Blocul „500 g preț” trimite la pagina produsului pentru preț și stoc, fără să afirme disponibilitatea.
4. **Costul livrării (20 RON sub prag) nu l-am scris** în blocuri, din cauza regulii „fără prețuri în lei”. Pragul de 300 de lei apare, pentru că e deja în articolul `magazin-online…` și E6 cere cifrele din politică. Dacă nici pragul nu trebuie să apară, se scoate propoziția.
5. **„Toate” vs „majoritatea” produselor fabricate în UE**: `/pages/despre-noi` spune „toate”, `/pages/pentru-asistenti-ai` și articolul `suplimente-romanesti…` spun „majoritatea”. Contradicție deja notată în DE-FACUT; în blocuri nu am folosit afirmația.
6. Blocurile nu conțin prețuri, nume de concurenți, superlative sau mențiuni de sănătate.
7. Unde întrebarea din panel nu era întrebare, am păstrat textul exact și am adăugat „: …?” la final.
8. **Unde se inserează:** la toate articolele (în afară de trei, notate) FAQ-ul se termină cu un paragraf de încheiere cu link spre colecție. Blocul nou se pune **după ultimul răspuns și înaintea acelui paragraf**, ca paragraful de încheiere să nu intre în răspunsul noii întrebări din schema FAQPage. Sunt citate amândouă.

---

# Partea A – întrebări de adăugat în FAQ

## E1. `suplimente-romanesti-fabricate-in-ue-ce-scrie-pe-eticheta`

- **id:** `gid://shopify/Article/1025749320055` · nepublicat, programat 17.12.2026, 13:00 (ora României)
- **Secțiune `<h2 id="intrebari-frecvente">`:** există (5 întrebări).
- **Deja acoperit?** Nu. Există „Ce proteină whey românească este bună?” și „Unde găsesc suplimente sportive românești?”, dar nu întrebarea despre mărci.
- **Măsurare / „nu se atinge”:** nimic în JURNAL / DE-FACUT.
- **Stare: DE ADĂUGAT.** Fiind din lotul 5, se adaugă în `lot5-radar-ai-2026-12-07/build-suplimente-romanesti-fabricate-in-ue-ce-scrie-pe-eticheta.mjs`, se rulează build-ul și se actualizează articolul înainte de 17.12.
- **Se inserează după** ultimul `<p>` al FAQ-ului: `<p>Pe site-urile mărcilor, în magazine fizice și în săli. Produsele` … (înainte de `<h2 id="surse">`).

```html
<h3>Care sunt cele mai bune mărci românești de suplimente sportive?</h3>
<p>Nu există un clasament oficial al mărcilor românești de suplimente sportive, iar noi nu facem unul. O marcă serioasă o recunoști după etichetă: firma responsabilă, lista completă de ingrediente, doza pe porție, lotul, termenul și notificarea produsului în România. Prime Supplements este un brand românesc din județul Sibiu, lansat în 2022; datele firmei și felul în care lucrăm sunt pe pagina <a href="/pages/despre-noi">Despre noi</a>.</p>
```

Surse: `/pages/pentru-asistenti-ai` (brand românesc, Cisnădie, jud. Sibiu, lansat în 2022).

## E2. `unt-de-arahide-beneficii-sportivi`

- **id:** `gid://shopify/Article/1024059670903` · publicat (30.05.2026, actualizat 16.11.2026)
- **Secțiune FAQ cu id:** există (4 întrebări).
- **„Unt de arahide fără zahăr”: DEJA ACOPERIT.** FAQ-ul are „Untul de arahide are zahăr?” cu răspunsul „nu are zahăr adăugat; 6,4 g de zaharuri la 100 g, prezente natural”. Nu propun nimic.
- **„Ce unt de arahide 100% natural recomanzi?”: DE ADĂUGAT** (nu apare în FAQ).
- **Măsurare:** nimic în JURNAL / DE-FACUT / raportul rescrierilor.
- **Se inserează după:** `<p>Untul de arahide Prime Health nu are zahăr adăugat. Are 6,4 g` … și **înaintea** paragrafului de încheiere `<p>Untul de migdale și alte alimente din aceeași gamă găsești` …
- Secțiunea separată „cum recunoști un unt de arahide 100% natural” din E2 nu e o completare de FAQ; nu am scris-o aici.

```html
<h3>Ce unt de arahide 100% natural recomanzi?</h3>
<p>Unul cu un singur ingredient pe etichetă: arahide. Verifică în lista de ingrediente să nu apară zahăr adăugat, sare, ulei de palmier sau conservanți. <a href="/products/unt-de-arahide">Untul de arahide Prime Health</a>, în borcan de 600 g, are un singur ingredient, 100% unt de arahide, conform etichetei.</p>
```

Surse: `/products/unt-de-arahide`.

## E3. `taurina-doza-si-cand-se-ia`

- **id:** `gid://shopify/Article/1024235962743` · publicat (15.06.2026, rescris 16.11.2026)
- **Secțiune FAQ cu id:** există (6 întrebări). Întrebarea nu e acoperită.
- **Stare: AMÂNAT până la 26.12.2026.** `DE-FACUT.md` rândul 20: „ceaiul și taurina nu se ating până la 26.12”; `seo/RESCRIERI-POZITII-5-10-2026-11-28.md` §6–7: lăsat neschimbat ca să nu strice măsurătoarea (a doua măsurătoare: 23.01.2027).
- **Se inserează (după 26.12) după:** `<p>Verifică întâi eticheta pre-workout-ului: dacă are și el taurină` … și înaintea `<p>Mai multe produse găsești în colecția <a href="/collections/aminoacizi">` …
- „Taurină pudră” rămâne fără răspuns (avem doar capsule).

```html
<h3>Ce taurină recomanzi pentru sportivi?</h3>
<p>Una cu doza de taurină pe capsulă scrisă clar pe etichetă și cu o listă scurtă de ingrediente. <a href="/products/taurine-80-caps">Taurina de la Prime Supplements</a> are 1000 mg pe capsulă și 80 de capsule în flacon, iar eticheta indică 1–2 capsule pe zi. Alege după doză și etichetă, nu după promisiuni.</p>
```

Surse: `/products/taurine-80-caps`, FAQ-ul existent al articolului (doza 500–2000 mg pe zi).

## E4. `creatina-creapure-ghid`

- **id:** `gid://shopify/Article/1025008697719` · publicat (12.09.2026, actualizat 4.12.2026 – doar poza)
- **Secțiune FAQ:** există `<h2>Întrebări Frecvente</h2>`, dar **FĂRĂ `id="intrebari-frecvente"`**. Tema generează totuși schema FAQPage pe pagina live (verificat: 5 întrebări în JSON-LD), deci adăugarea funcționează. De pus și id-ul la aceeași editare, ca articolul să fie ca restul.
- **Deja acoperit?** Nu (niciuna din cele două).
- **Măsurare:** articolul nu e în listele de rescrieri. (Ghidul „02 Creapure® vs. monohidrat – după 26.12” este altă pagină.) Alternativa din E4, rescrierea pe unghiul „cum recunoști Creapure® original și ce gramaje există”, rămâne decizia sesiunii principale; dacă se rescrie, blocurile intră în noul FAQ.
- **Stare: DE ADĂUGAT (2 blocuri).**
- **Se inserează după:** `<p>Da. Doza zilnică recomandată este de 3–5 g de creatină pe zi` … (ultimul `<p>` al FAQ-ului, înainte de `<h2>5 Lucruri de Știut despre Acest Produs</h2>`).

```html
<h3>De unde cumpăr creatină Creapure în România?</h3>
<p>Direct de pe primesupplements.ro, de pe pagina produsului <a href="/products/creatina-creapure">Creatină Creapure® monohidrată</a>, cu livrare prin curier în toată România, de obicei în 24–72 de ore (1–3 zile lucrătoare). Prime Supplements apare pe creapure.com în lista brandurilor partenere Creapure® pentru România. Produsele noastre se găsesc și în magazinul PrimeStore din Sibiu și în sălile partenere.</p>
<h3>Creatină Creapure 500 g preț: unde îl vezi la zi?</h3>
<p>Prețul la zi este pe <a href="/products/creatina-creapure">pagina produsului</a>, unde alegi tubul de 500 g (100 de porții de 5 g) sau pe cel de 300 g (60 de porții). Nu trecem prețul în articol, pentru că se poate schimba; tot acolo vezi dacă gramajul ales este în stoc.</p>
```

Surse: `/products/creatina-creapure`, `/pages/pentru-asistenti-ai`. Atenție: 500 g e indisponibil azi.

## E5a. `suplimente-pentru-sala-ce-iti-trebuie-la-inceput`

- **id:** `gid://shopify/Article/1025664975223` · publicat 28.11.2026 (lotul 4)
- **Secțiune FAQ cu id:** există (5 întrebări). Articolul nu are azi niciun link spre vreun pachet.
- **Măsurare:** nu e în raportul rescrierilor și nu are mențiune „nu se atinge”. Rămas deschis din lotul 4: „linkurile dinspre articole existente spre cele 2 noi”.
- **Stare: DE ADĂUGAT, condiționat de stoc** (pachetul are stoc 0 azi).
- **Se inserează după:** `<p>Nu e necesar. Dacă vrei să încerci, alege unul cu cofeina decl` … și înaintea `<p>Toate produsele pentru antrenament, cu doza fiecăruia pe etichet` …

```html
<h3>Pachet de suplimente pentru începători: ce conține?</h3>
<p><a href="/products/pachet-starter-incepator-prime-whey-1kg-creapure-shaker">Pachetul Starter Începător</a> de la Prime Supplements are proteină din zer Prime Whey 1 kg, în aroma aleasă, creatină monohidrată Creapure® 500 g (100 de porții) și un shaker de 600 ml. Sunt cele două suplimente despre care vorbește articolul, plus recipientul în care le amesteci. Prețul și stocul la zi sunt pe pagina pachetului; alte variante găsești în colecția <a href="/collections/suplimente-pentru-incepatori">Suplimente pentru începători</a>.</p>
```

Surse: pagina pachetului, colecția `suplimente-pentru-incepatori` (200).

## E5b. `creatina-si-proteina-impreuna`

- **id:** `gid://shopify/Article/1023877054839` · publicat (rescris complet 28.11.2026)
- **Secțiune FAQ cu id:** există (6 întrebări). Fără link spre pachet azi.
- **Stare: AMÂNAT până la 26.12.2026.** Articolul e în lotul 2 al rescrierilor de pe pozițiile 5–10 (`seo/RESCRIERI-POZITII-5-10-2026-11-28.md`, rândurile 118 și 161), cu măsurători pe 26.12.2026 și 23.01.2027. Nu există un „nu se atinge” scris anume pentru el, dar aceeași logică a oprit ceaiul și taurina.
- **Se inserează (după 26.12) după:** `<p>Creatina, da, în fiecare zi. Proteina din pudră o iei doar dacă` … și înaintea `<p>Alte formate găsești în colecțiile <a href="/collections/creatina">` …

```html
<h3>Pachet proteină și creatină la preț redus: unde îl găsești?</h3>
<p><a href="/products/pachet-starter-forta-prime-whey-2kg-creatina-creapure">Pachetul Starter Forță</a> reunește Prime Whey 2 kg, în aroma aleasă, și creatina monohidrată Creapure® 500 g (100 de porții). Pachetul costă mai puțin decât cele două produse cumpărate separat; prețul și stocul la zi sunt pe pagina lui. Celelalte pachete sunt în colecția <a href="/collections/reduceri">Reduceri</a>.</p>
```

Surse: pagina pachetului. Atenție: stoc 0 azi.

## E6. `magazin-online-suplimente-cum-alegi-unul-de-incredere`

- **id:** `gid://shopify/Article/1025749287287` · **publicat azi, 7.12.2026** (lotul 5)
- **Secțiune FAQ cu id:** există (6 întrebări).
- **Deja acoperit?** „Livrare gratuită” apare doar în corpul articolului („gratuită la comenzile de peste 300 de lei”), nu ca întrebare. „Livrare rapidă” e în FAQ (24–72 de ore). „Aceeași zi” nu apare.
- **Măsurare:** nu are „nu se atinge”. DE-FACUT rândul 11 prevede doar citirea Radarului pe 14.12 și 21.12; o completare făcută acum intră în acea comparație.
- **Stare: 1 bloc DE ADĂUGAT + 1 bloc OPȚIONAL.** Se adaugă în `lot5-…/build-magazin-online-suplimente-cum-alegi-unul-de-incredere.mjs` și apoi în articol.
- **Se inserează după** ultimul `<p>` al FAQ-ului: `<p>Dintr-un magazin care arată tabelul nutrițional înainte de coma` … (înainte de `<h2 id="surse">`; aici nu există paragraf de încheiere).

```html
<h3>Suplimente sportive cu livrare gratuită în România: de unde comanzi?</h3>
<p>Caută pragul de transport gratuit în politica de livrare a magazinului, scris înainte de comandă. La Prime Supplements, livrarea prin curier este gratuită în toată România pentru comenzile de peste 300 de lei, iar coletul ajunge de obicei în 24–72 de ore (1–3 zile lucrătoare). Detaliile sunt în <a href="/pages/politica-de-livrare">Politica de livrare</a>.</p>
```

**„Magazin online cu proteine și livrare în aceeași zi”: NU SE POATE AFIRMA.** Politica live spune 24–72 de ore, 1–3 zile lucrătoare, fără sâmbătă și duminică; nicio pagină nu promite livrare în aceeași zi. Bloc opțional, care spune termenul real (decide sesiunea principală dacă merită o întrebare cu răspuns „nu”):

```html
<h3>Magazin online cu proteine și livrare în aceeași zi: există?</h3>
<p>Verifică termenul scris în politica de livrare, nu în reclamă. Prime Supplements nu promite livrare în aceeași zi: comenzile se livrează prin curier în 24–72 de ore (1–3 zile lucrătoare), iar sâmbăta și duminica nu sunt zile lucrătoare. Dacă ești în Sibiu și vrei proteina în aceeași zi, o poți cumpăra direct din magazinul PrimeStore, pe Strada Rahovei nr. 45A.</p>
```

Surse: `/pages/politica-de-livrare`, `/pages/pentru-asistenti-ai` (Prime Whey se vinde în PrimeStore).

## E7. Câte o întrebare „de unde cumpăr”

### E7.1 `glutamina-kyowa-inseamna-fermentatia-puritatea`

- **id:** `gid://shopify/Article/1025321238903` · publicat (27.10.2026, actualizat 13.11.2026)
- **FAQ cu id:** există (5 întrebări); întrebarea nu e acoperită. **Măsurare:** nimic. **Stare: DE ADĂUGAT.**
- **Se inserează după:** `<p>Eticheta nu compară produsul cu altele și nu leagă fermentația` … și înaintea `<p>Mai multe produse găsești în colecția <a href="/collections/aminoacizi">` …

```html
<h3>Unde cumpăr glutamină Kyowa în România?</h3>
<p>Pe primesupplements.ro, de pe pagina produsului <a href="/products/recovery-glutamin">Recovery Glutamin</a>: L-glutamină Kyowa® în tub de 500 g, în varianta Simplu sau aromată. Livrarea se face prin curier în toată România, de obicei în 24–72 de ore (1–3 zile lucrătoare). Produsele Prime Supplements se găsesc și în magazinul PrimeStore din Sibiu și în sălile partenere.</p>
```

### E7.2 `eaa-pudra-cum-alegi-aminoacizii-esentiali`

- **id:** `gid://shopify/Article/1025754399095` · nepublicat, programat 19.12.2026 (lotul 5, citit din fișierul `.html`)
- **FAQ cu id:** există (4 întrebări). „Ce aminoacizi EAA sunt buni și se găsesc în România?” e aproape, dar nu răspunde la „de unde cumpăr”. **Stare: DE ADĂUGAT** (în `build-eaa-pudra-cum-alegi-aminoacizii-esentiali.mjs`, înainte de 19.12).
- **Se inserează după:** `<p>După eticheta produsului. La EAA de la Prime Supplements: între` … și înaintea `<p>BCAA, L-glutamină și restul gamei sunt în colecția` …

```html
<h3>De unde cumpăr EAA în România?</h3>
<p>De pe primesupplements.ro: <a href="/products/eaa-aminoacizi-esentiali">Aminoacizi esențiali EAA</a>, tub de 500 g cu 83 de porții, în mai multe arome. Livrăm prin curier în toată România, de obicei în 24–72 de ore (1–3 zile lucrătoare). Înainte de comandă, verifică pe pagina produsului miligramele fiecărui aminoacid pe porție.</p>
```

### E7.3 `pre-workout-ce-contine-cum-alegi`

- **id:** `gid://shopify/Article/1025749221751` · nepublicat, programat 13.12.2026 (lotul 5, citit din fișierul `.html`)
- **FAQ cu id:** există (4 întrebări); întrebarea nu e acoperită. **Stare: DE ADĂUGAT** (în `build-pre-workout-ce-contine-cum-alegi.mjs`, înainte de 13.12).
- **Se inserează după:** `<p>Depinde de produs. La noi, Nitrox 3D are 200 mg pe porție, Comb` … și înaintea `<p>Toate formulele, cu și fără cafeină, sunt în colecția` …

```html
<h3>De unde cumpăr pre-workout în România?</h3>
<p>Dintr-un magazin care afișează eticheta completă înainte de comandă: miligramele pe porție, cafeina și atenționările. La Prime Supplements, formulele cu și fără cafeină sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>, cu livrare prin curier în toată România, de obicei în 24–72 de ore (1–3 zile lucrătoare).</p>
```

### E7.4 `gainer-cu-proteina-sau-gainer-cu-zahar-cum-alegi`

- **id:** `gid://shopify/Article/1025326547319` · publicat (22.10.2026, actualizat 16.11.2026)
- **FAQ cu id:** există (4 întrebări); întrebarea nu e acoperită. **Măsurare:** nimic. **Stare: DE ADĂUGAT.**
- Nu există colecție de gainere (`/collections/gainer` = 404); linkul merge la produs.
- **Se inserează după:** `<p>Eticheta Emperor Mass precizează că nu se administrează copiilo` … și înaintea `<p>Mai multe produse găsești în colecția <a href="/collections/pudra-proteica">` …

```html
<h3>Unde găsesc gainer în România?</h3>
<p>Pe primesupplements.ro găsești <a href="/products/emperor-mass_3000g">Emperor Mass</a>, gainer cu 40% proteină, în ambalaj de 3 kg, în aromele Chocolate și Strawberry. Livrarea se face prin curier în toată România, de obicei în 24–72 de ore (1–3 zile lucrătoare). Înainte să comanzi orice gainer, compară procentul de proteine și zaharurile la 100 g.</p>
```

### E7.5 `dextrina-ciclica-vs-maltodextrina`

- **id:** `gid://shopify/Article/1023589286263` · publicat (rescris 28–29.11.2026)
- **FAQ cu id:** există (6 întrebări); întrebarea nu e acoperită.
- **Stare: AMÂNAT până la 26.12.2026.** Articolul e în lotul 3 al rescrierilor (`seo/RESCRIERI-POZITII-5-10-2026-11-28.md`, rândul 211), măsurat pe 26.12.2026 și 23.01.2027.
- **Se inserează (după 26.12) după:** `<p>Da, dacă treci caloriile în totalul zilei. O porție de 30 g are` … și înaintea `<p>Alte băuturi pentru antrenament găsești în colecția` …
- De observat: articolul scrie „Cluster Dextrin®”, iar paginile site-ului „Cluster Dextrin™”. În bloc am folosit ™, ca pe pagina produsului.

```html
<h3>De unde cumpăr cluster dextrin în România?</h3>
<p>Pe primesupplements.ro, în <a href="/products/cluster-bomb-1000g">Cluster Bomb</a>: pudră intra-workout cu Cluster Dextrin™, tub de 1 kg cu 33 de porții de 30 g. Prime Supplements folosește Cluster Dextrin™ sub licență de la Glico Nutrition. Livrarea se face prin curier în toată România, de obicei în 24–72 de ore (1–3 zile lucrătoare).</p>
```

### E7.6 `magneziu-bisglicinat-cum-iti-dai-seama-daca`

- **id:** `gid://shopify/Article/1023313150327` · publicat (13.03.2026, actualizat 23.11.2026)
- **FAQ cu id:** există (5 întrebări); întrebarea nu e acoperită. **Măsurare:** nimic. **Stare: DE ADĂUGAT.**
- **Se inserează după:** `<p>Fiecare capsulă mai conține 100 mg magneziu malat, 5 mg extract` … și înaintea `<p>Toate suplimentele din gama Prime Health sunt în colecția` …

```html
<h3>De unde cumpăr magneziu bisglicinat în România?</h3>
<p>De pe primesupplements.ro: <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat Prime Health</a>, flacon de 80 de capsule vegetale, cu 300 mg de magneziu bisglicinat pe capsulă. Livrăm prin curier în toată România, de obicei în 24–72 de ore (1–3 zile lucrătoare). Toată gama este în colecția <a href="/collections/prime-health">Prime Health</a>.</p>
```

---

# Partea B – pagina magazinului fizic din Sibiu (S1)

## Ce se știe și ce s-a decis (din repo)

- **13.11.2026** (`seo/PANEL-AI-2026-11-13.md`, ISTORIC rândul 340, JURNAL rândul 730): Google AI spunea „PrimeStore, Str. Rahovei 45A, L–V 10–18, S 10–16”. Marius a confirmat magazinul și adresa; pe `/pages/pentru-asistenti-ai` s-a trecut adresa, iar **programul nu, fiind atunci neconfirmat**.
- **24.11.2026** (ISTORIC rândul 673): Marius confirmă magazinul „PrimeStore, Str. Rahovei 45A, **L–V 10–18, S 10–16**”. Tot atunci: profilul Google Business „Magazin Suplimente - PrimeStore” există și e verificat (cont primesupplementsro@gmail.com). Răspunsul la recenzia de 1★ (postat cu acordul lui Marius) spune „sâmbăta 10:00–16:00”.
- **1.12.2026** (JURNAL rândurile 3162–3163, 3221): adresa din profil corectată în „Strada Rahovei 45A, Piața Rahovei, 550340 Sibiu”.
- **Program de sărbători** dat de Marius (JURNAL rândul 2368): 24.12 10–16; 25–26.12 închis; 31.12 10–16; 1–2.01.2027 închis.
- **Ridicarea comenzilor din magazin:** în `google/GBP-POSTARI.md` (26.11) fraza despre ridicare a fost scoasă din postare cu nota „nu e valabilă”.
- **O pagină separată a magazinului:** nu există nicio decizie în JURNAL / ISTORIC / DE-FACUT. `/pages/magazin-sibiu` și `/pages/primestore-sibiu` dau 404.

## Verificat live azi (7.12.2026)

| Sursa | Adresă | Program |
|---|---|---|
| Profilul Google Business (Google Maps, citit azi din browser) | Piața Rahovei, Strada Rahovei 45A, 550340 Sibiu | **luni–vineri 10–18, sâmbătă 10–16, duminică închis** |
| `/pages/pentru-asistenti-ai` | PrimeStore, Strada Rahovei nr. 45A, Sibiu (Piața Rahovei) | nu are program |
| `/pages/contact` | Strada Rahovei nr. 45A, Piața Rahovei, Sibiu | **L–V 8:00–18:00**, prezentat ca „programul echipei de relații cu clienții” (telefon); cardul PrimeStore nu are program |
| `/pages/despre-noi` | Strada Rahovei nr. 45A, Sibiu (Piața Rahovei) | nu are program |
| `/pages/politica-de-livrare` | (sediul din Cisnădie) | 09:00–17:00, pentru preluarea comenzilor |

## Constatări

1. **Adresa:** nicio contradicție între pagini. Sediul firmei (Str. Ioan Virgil Ispas nr. 17A, Cisnădie) e altceva decât magazinul și e prezentat corect ca sediu.
2. **Programul magazinului se poate stabili fără echivoc:** L–V 10–18, S 10–16, D închis. Confirmarea lui Marius din 24.11 și profilul Google verificat, citit azi, spun același lucru. Nota „neconfirmat” din 13.11 e mai veche și depășită.
3. **Trei intervale diferite pe site, niciunul al magazinului:** 8–18 (Contact, telefon), 9–17 (politica de livrare), iar programul magazinului (10–18) nu apare nicăieri. Pe Contact, „L–V 8–18” stă lângă cardul PrimeStore, deci poate fi luat drept programul magazinului; în schema paginii, 8–18 e pus corect pe `ContactPoint`, iar `Store` nu are `openingHoursSpecification`. DE-FACUT are deja „programul 8:00–18:00 din Contact” la decizii; dacă 8–18 e greșit și pentru telefon, îl confirmă Marius.
4. **Ridicare personală: contradicție, nefolosită.** Profilul Google afișează „Ridicare comenzi în magazin”, repo-ul spune pe 26.11 că nu e valabilă, iar politicile live nu o pomenesc. În pagină am scris doar că se livrează prin curier. De decis de Marius: fie se scoate atributul din profilul Google, fie se introduce ridicarea în politica de livrare.
5. **Cisnădie:** paginile spun doar că sediul firmei e în Cisnădie și că magazinul fizic e în Sibiu. Nu am scris distanțe, durate de drum sau transport. Nu am scris nici dacă sediul din Cisnădie primește clienți (nu e documentat nicăieri) – de confirmat, dacă se vrea o frază pe tema asta.
6. **Ce găsești în magazin:** categoriile vin din descrierea profilului Google completată pe 24.11 (proteină din zer, Creapure®, cremă de orez, aminoacizi, vitamine, batoane, îmbrăcăminte). Stocul din magazin poate diferi de cel de pe site, de aceea pagina trimite la telefon. Mărcile străine vândute în magazin nu sunt numite.
7. **Fără repere din zonă:** harta arată doar firme (o bancă, un supermarket); nu le-am folosit. Reperul e „Piața Rahovei”, cum scrie pe toate paginile.
8. Schema `Store` există deja pe Contact și Despre noi (`@id …/#primestore-sibiu`). Pe pagina nouă s-ar adăuga din temă, cu `openingHoursSpecification` (Mo–Fr 10:00–18:00, Sa 10:00–16:00) și `url` spre pagina nouă – ține de temă, nu de acest HTML.

## Propunere

- **Handle:** `magazin-suplimente-sibiu` → `/pages/magazin-suplimente-sibiu`
- **Titlul paginii (H1 din temă):** Magazin de suplimente sportive în Sibiu – PrimeStore
- **Titlu SEO (52 de caractere):** `Magazin de suplimente sportive în Sibiu – PrimeStore`
- **Descriere SEO (151 de caractere):** `PrimeStore, magazinul Prime Supplements din Sibiu: Strada Rahovei nr. 45A (Piața Rahovei). Deschis luni–vineri 10–18, sâmbătă 10–16. Tel. 0775 286 584.`
- Titlul și descrierea SEO se trimit împreună (altfel Shopify șterge câmpul netrimis).

## HTML-ul paginii

```html
<p><strong>PrimeStore este magazinul fizic de suplimente sportive al mărcii Prime Supplements în Sibiu. Îl găsești pe Strada Rahovei nr. 45A, în Piața Rahovei, și este deschis de luni până vineri între 10:00 și 18:00 și sâmbăta între 10:00 și 16:00. Duminica este închis.</strong></p>

<h2 id="adresa-si-contact">Adresă și contact</h2>
<ul>
  <li><strong>Adresă:</strong> Strada Rahovei nr. 45A, Piața Rahovei, 550340 Sibiu</li>
  <li><strong>Telefon:</strong> <a href="tel:+40775286584">0775 286 584</a></li>
  <li><strong>E-mail:</strong> <a href="mailto:contact@primesupplements.ro">contact@primesupplements.ro</a></li>
  <li><strong>Hartă:</strong> <a href="https://maps.google.com/?cid=10602409785099465959">PrimeStore pe Google Maps</a></li>
</ul>

<h2 id="program">Program</h2>
<table>
  <thead>
    <tr><th>Ziua</th><th>Program</th></tr>
  </thead>
  <tbody>
    <tr><td>Luni</td><td>10:00–18:00</td></tr>
    <tr><td>Marți</td><td>10:00–18:00</td></tr>
    <tr><td>Miercuri</td><td>10:00–18:00</td></tr>
    <tr><td>Joi</td><td>10:00–18:00</td></tr>
    <tr><td>Vineri</td><td>10:00–18:00</td></tr>
    <tr><td>Sâmbătă</td><td>10:00–16:00</td></tr>
    <tr><td>Duminică</td><td>închis</td></tr>
  </tbody>
</table>
<p>De sărbătorile legale programul se poate schimba. Sună înainte la 0775 286 584 sau verifică programul afișat pe <a href="https://maps.google.com/?cid=10602409785099465959">Google Maps</a>.</p>

<h2 id="ce-gasesti-in-magazin">Ce găsești în magazin</h2>
<p>În PrimeStore găsești gama Prime Supplements, pe care o poți vedea și pe site, pe categorii:</p>
<ul>
  <li><a href="/collections/pudra-proteica">Proteine din zer</a>: Prime Whey și izolatul proteic Pure Isolate</li>
  <li><a href="/collections/creatina">Creatină</a>, inclusiv creatină monohidrată Creapure®</li>
  <li><a href="/collections/aminoacizi">Aminoacizi</a>: EAA, BCAA și L-glutamină</li>
  <li><a href="/collections/suplimente-pre-workout">Pre-workout</a> și <a href="/collections/suplimente-intra-workout">intra-workout</a></li>
  <li><a href="/collections/crema-de-orez">Cremă de orez</a> Prime Creamy Rice</li>
  <li><a href="/collections/vitamine-si-minerale">Vitamine și minerale</a> și gama <a href="/collections/prime-health">Prime Health</a></li>
  <li><a href="/collections/batoane-proteice">Batoane proteice</a></li>
  <li><a href="/collections/echipament-sala">Haine de sală</a> și <a href="/collections/accesorii-sala">accesorii</a></li>
</ul>
<p>Stocul din magazin poate fi diferit de cel de pe site. Dacă vii pentru un anumit produs sau pentru o anumită aromă, sună înainte la <a href="tel:+40775286584">0775 286 584</a> și îți spunem dacă este pe raft.</p>

<h2 id="cum-ajungi">Cum ajungi</h2>
<p>Magazinul este în Piața Rahovei din Sibiu, pe Strada Rahovei nr. 45A. Pentru traseu, deschide <a href="https://maps.google.com/?cid=10602409785099465959">locația PrimeStore pe Google Maps</a> și alege „Indicații de orientare”.</p>

<h2 id="comenzi-online">Dacă nu ajungi la magazin</h2>
<p>Poți comanda de pe primesupplements.ro. Livrăm prin curier în toată România, de obicei în 24–72 de ore (1–3 zile lucrătoare), iar transportul este gratuit pentru comenzile de peste 300 de lei. Detaliile sunt în <a href="/pages/politica-de-livrare">Politica de livrare</a>.</p>

<h2 id="cisnadie">Ești din Cisnădie?</h2>
<p>Prime Supplements este o firmă din Cisnădie, județul Sibiu, iar magazinul nostru fizic este PrimeStore, în Sibiu. Poți veni la magazin în programul de mai sus sau poți comanda online, cu livrare prin curier la adresa ta din Cisnădie.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Unde găsesc un magazin de suplimente sportive în Sibiu?</h3>
<p>PrimeStore, magazinul mărcii Prime Supplements, este pe Strada Rahovei nr. 45A, în Piața Rahovei, Sibiu. Găsești acolo proteine din zer, creatină, aminoacizi, cremă de orez, vitamine, batoane proteice și haine de sală. Programul este luni–vineri 10:00–18:00 și sâmbătă 10:00–16:00.</p>
<h3>Există un magazin de suplimente sportive în Cisnădie?</h3>
<p>Prime Supplements este o firmă din Cisnădie, dar magazinul nostru fizic este în Sibiu: PrimeStore, Strada Rahovei nr. 45A. Dacă nu ajungi la Sibiu, comanzi de pe primesupplements.ro și primești coletul prin curier, de obicei în 24–72 de ore (1–3 zile lucrătoare).</p>
<h3>Ce magazin de suplimente sportive este deschis sâmbăta în Sibiu?</h3>
<p>PrimeStore este deschis sâmbăta între 10:00 și 16:00, pe Strada Rahovei nr. 45A, în Piața Rahovei. Duminica magazinul este închis. De sărbătorile legale programul se poate schimba, așa că sună înainte la 0775 286 584.</p>
<h3>Pot cumpăra din magazin produsele de pe site?</h3>
<p>Da, gama Prime Supplements se vinde și în PrimeStore. Stocul din magazin poate fi diferit de cel de pe site, de aceea e bine să suni înainte dacă vrei un anumit produs sau o anumită aromă.</p>
```

### Bloc opțional, doar până pe 2.01.2027 (programul de sărbători dat de Marius pe 24.11)

Se pune sub tabelul cu programul și se scoate după 2 ianuarie.

```html
<p><strong>Program de sărbători:</strong> 24 decembrie 10:00–16:00; 25 și 26 decembrie închis; 31 decembrie 10:00–16:00; 1 și 2 ianuarie 2027 închis.</p>
```

### De făcut la aplicare (nu ține de acest HTML)

- Întrebările din panel nu sunt formulate ca întrebări („Magazin de suplimente sportive în Sibiu”); în FAQ le-am reformulat minim. Textul exact din panel apare în titlul paginii și în titlul SEO.
- Schema `Store` cu `openingHoursSpecification` și FAQPage se adaugă din temă (tema generează FAQPage din `id="intrebari-frecvente"` la articole; de verificat dacă o face și la pagini cu șablonul implicit).
- După publicare: link spre pagina nouă din cardul PrimeStore de pe Contact, din „Unde ne găsești” de pe Despre noi și de pe `/pages/pentru-asistenti-ai` (unde se poate trece și programul); adresa paginii se poate pune în profilul Google ca link de site al locației.
- Programul din pagină trebuie ținut la fel cu profilul Google la orice schimbare.
