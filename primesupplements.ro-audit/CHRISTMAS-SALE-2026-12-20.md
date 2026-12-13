# Christmas Sale – 20–31 decembrie 2026 (copia Black Friday 2026, cu temă de Crăciun)

**Stare la 13.12 (seara):** plan complet. Nimic creat, schimbat sau programat încă. Fiecare pas de mai jos pornește doar după „da”-ul lui Marius.

**Cererea lui Marius (13.12):**
- „vreau să organizăm un Christmas sale din 20 decembrie, asemănător cu Black Friday, până în 31 decembrie”;
- „vreau Christmas10 ca BF10 și produsele deja să fie reduse, să încurajeze și atleții să posteze codurile lor exact ca la Black Friday”;
- „caută în repo cum a fost Black Friday, singura diferență e acum că BF10 se înlocuiește cu Christmas10, tot așa vreau e-mailuri / SMS-uri etc, fă planul asemănător cu Black Friday și postări și absolut tot cu tema de Crăciun”.

**Sursa:**
- Black Friday 2026 (30.10–15.11) nu era scris în repo; l-am refăcut din theMarketer, Zernio și Shopify.
- Textele: `black-friday-2026-referinta/BLACK-FRIDAY-2026-TEXTE.md`.
- Prețurile pe fiecare variantă: `black-friday-2026-referinta/preturi-black-friday-2026.csv`.

## ACTUALIZARE 13.12 (noapte) – deciziile noi ale lui Marius înlocuiesc perioada, prețurile și codul de mai jos

Marius: „reducem prețurile pe site cu 10–20 % în funcție de produs, ca să poată comanda clienții fie cu CHRISTMAS10, fie cu codurile de sportivi, și să fie oferta din 21 până în 27; calculezi tu cu cât reduci anumite produse (minim 10 %), ca să avem încă marjă de profit și la produsele cumpărate cu codurile sportivilor, și automat plătim și comision pentru sportivi”.

- **Perioada:** luni 21.12, 00:00 – duminică 27.12, 23:59. Prețurile revin pe 28.12 la 00:00.
- **Prețurile:** reduse cu 10–20 % pe fiecare produs, calculate pe marjă, nu copiate de la Black Friday. Calculul și tabelul: `christmas-sale-2026/PRETURI-PE-MARJA.md`. Produsele care nu suportă 10 % rămân la prețul de azi.
- **CREAT pe 13.12:** `CHRISTMAS10` (`gid://shopify/DiscountCodeNode/2427524841847`), SCHEDULED, 21.12 00:00 – 27.12 23:59:59 ora României (2026-12-20T22:00Z – 2026-12-27T21:59:59Z). Setări: 10 %, colecția „Eligibile coduri reducere (intern)”, fără limită per client, nu se combină cu reduceri de produs sau de comandă (deci nici cu codurile sportivilor), se combină cu transportul. Setările au fost citite înapoi din Shopify. În Prime Afiliați e pe lista „coduri fără comision” (versiunea ec28a8eb, commit 4c7c8df).
- **Pragul (Marius, 13.12: „Da, prag 15 %”):** marjă minimă 15 %. Prime Whey 1/2 kg, Pure Isolate, Gainer, Creamy Rice (5 arome) și celelalte produse care nu suportă −10 % rămân la prețul de azi. Se reduc 40 de produse, conform tabelului din `christmas-sale-2026/PRETURI-PE-MARJA.md` (coloana cu marjă 15 %).
- **Codul:** `CHRISTMAS10`, 10 %, fără limită per client, dar **un singur cod pe comandă**: clientul folosește fie `CHRISTMAS10`, fie codul unui sportiv. Sportivii își primesc comisionul ca de obicei. `CHRISTMAS10` e fără comision.
- **Calendarul, mutat pe 21–27.12:**
  - **19.12:** e-mail către sportivi la 10:00 (kitul; filmează până duminică, postează luni dimineață), teaser pe IG/FB la 12:00.
  - **20.12:** teaser pe e-mail la 18:00, plus story.
  - **21.12:** lansare: e-mail la 09:00, IG/FB/story la 09:30, SMS la 10:00, e-mail către sportivi „codul tău e activ” la 11:00.
  - **23.12:** reamintire „mai ai 5 zile” la 10:00, pe e-mail și IG/FB.
  - **26.12:** „ultimele 48 de ore” la 10:00, pe e-mail și story.
  - **27.12:** SMS „ultima zi” la 10:00, plus IG/FB/story.
  - **30.12:** e-mail de mulțumire la 10:00.
  - Textele rămân cele din §8, cu datele noi.
- **Livrarea:** comenzile din 24.12 (după 14:00) până pe 27.12 pleacă luni, 28.12. Cargus nu livrează pe 25–26.12.
- **Pachetele de Crăciun (§6):** de decis dacă le mai facem. Pachetele nu sunt în colecția eligibilă pentru coduri.


## 1. Cum a fost Black Friday 2026 (ce copiem)

| Element | Black Friday 2026 | Christmas Sale 2026 |
|---|---|---|
| Perioada | 30.10–15.11 (17 zile), cu teaser din 28.10 | **20.12–31.12 (12 zile)**, cu teaser din 18.12 |
| Prețuri reduse pe site | 80 de variante, reduse între 3 % și 22 % (mediana 15 %), cu prețul vechi tăiat | **aceleași prețuri, variantă cu variantă** (vezi §3) |
| Mesajul principal | „Reduceri de până la 30 %”: prețurile reduse plus codul sportivului | „Reduceri de Crăciun de până la 30 %”, la fel |
| Codul general | `BF10`: 10 %, fără limită per client, colecția „Eligibile coduri reducere (intern)”, se combină cu reducerile de produs și cu transportul | **`CHRISTMAS10`**, setat identic |
| Codurile sportivilor | promovate de sportivi (kit, video, story), aplicate peste prețurile reduse | la fel (vezi §5) |
| Pachete | 19 pachete `pachet-black-friday`, în colecția `black-friday-special` (acum toate DRAFT) | aceleași pachete, redenumite „de Crăciun”, în colecția nouă `christmas-special` |
| Temă | tema „Prime – BLACK FRIDAY” (banner negru, etichete roșii), azi ștearsă din Shopify | o copie a temei live, cu banner și etichete de Crăciun |
| E-mail | 8 campanii, plus una cu un pachet | aceleași 9, cu temă de Crăciun |
| SMS | lansare + ultima zi | lansare + ultima zi |
| Instagram/Facebook | teaser, lansare, reamintire, ultimele zile, ultima zi (postare + story) | la fel |

Rezultate Black Friday, atribuite de theMarketer pe e-mail și SMS: ~78 de tranzacții, ~33.050 lei (canalele se pot suprapune).
- SMS-ul de lansare: 111 clickuri, 3.498 lei.
- E-mailul de mulțumire: 43 % deschideri, 4.879 lei.
- E-mailul către sportivi la lansare: 11 tranzacții.

## 2. Calendar (ora României)

| Data | Ora | Canal | Public | Ce (corespondentul din Black Friday) |
|---|---|---|---|---|
| vi 18.12 | 10:00 | E-mail sportivi | segmentele „Sportivi” (afiliați) | „Christmas Sale începe duminică”: kitul, video de 15–20 s, „postează duminică dimineața” (BF 28.10) + provocarea video din `DE-FACUT` pct. 11 |
| vi 18.12 | 12:00 | IG + FB + story | public | teaser |
| vi 18.12 | 18:00 | E-mail 1 | toată lista | teaser „Christmas Sale începe duminică” |
| sâ 19.12 | 18:00 | IG story | public | teaser „mâine” |
| du 20.12 | 00:00 | Shopify | – | prețurile scad, `CHRISTMAS10` și pachetele de Crăciun devin active, tema de Crăciun e publicată |
| du 20.12 | 09:00 | E-mail 2 | toată lista | lansare |
| du 20.12 | 09:30 | IG + FB + story | public | lansare (cu `CHRISTMAS10`) |
| du 20.12 | 10:00 | SMS 1 | „SMS BF 2026 – cumpărători 12 luni, abonați SMS” (482) | lansare cu `CHRISTMAS10` |
| du 20.12 | 11:00 | E-mail sportivi | segmentele „Sportivi” | „Christmas Sale e live: codul tău e activ” |
| mi 23.12 | 10:00 + 12:00 | E-mail 3 + IG/FB | toată lista | reamintire „Mai ai 8 zile de Christmas Sale” (BF: „9 zile”) |
| du 27.12 | 10:00 | E-mail pachet | toată lista | un pachet anume (BF: Pachet Health, 11.11): propun „pachetul de ianuarie” |
| ma 29.12 | 10:00 + 12:00 | E-mail 4 + IG/FB | toată lista | „Ultimele zile de Christmas Sale” |
| mi 30.12 | 10:00 + 12:00 | E-mail 5 + story | toată lista | „Mai ai 48 de ore” |
| jo 31.12 | 10:00 | SMS 2 + IG/FB/story | segmentul SMS / public | „Azi e ultima zi”, până la 23:59 |
| vi 1.01 | 00:00 | Shopify | – | prețurile revin, codul expiră, pachetele trec înapoi în DRAFT, tema veche revine |
| lu 4.01 | 10:00 | E-mail 6 | toată lista | „Mulțumim pentru Christmas Sale”: comenzile pleacă pe rând (BF: 17.11) |

**Adaptat la sărbători:**
- În toate mesajele: Cargus nu livrează pe 25–26.12 și 1–2.01. Comenzile din 24.12 (după predarea de la 14:00) până pe 27.12 pleacă luni, 28.12.
- Din 20.12 nu mai promitem nimic „sub brad”. Mesajul de livrare e „Fă-ți proviziile pentru ianuarie”.
- Cele 31 de postări deja programate în Zernio (18.12–2.01) rămân. Postările campaniei se pun la alte ore. Le verific pe fiecare zi înainte de programare.

## 3. Prețurile (identice cu Black Friday)

- **80 de variante primesc prețul de Black Friday**, cu prețul de azi ca preț tăiat (compareAtPrice). De exemplu:
  - Prime Whey 2 kg 390 → 369, Prime Whey 1 kg 215 → 200, Pure Isolate 510 → 480, Gainer 390 → 369;
  - Creapure 500 g 180 → 140, 300 g 115 → 90;
  - Combat Pro 140 → 115, Nitrox 3D 190 → 148, Cluster Bomb 220 → 172;
  - EAA 175 → 137, Glutamină 165 → 129, Daily Vitamin 160 → 125, Vitamina C 59 → 46, Creamy Rice 65 → 63, Oat Cream 65 → 55.
  - Lista completă e în CSV.
- **Rămân la prețul de azi** (79 de variante, nici la Black Friday nu au fost reduse): Magneziu, Omega-3, Zinc, Crom, Nattokinază, Turmeric, Frutilu, batoane, haine, accesorii.
- **Excepții:**
  - Creatina micronizată costă azi 69 lei, la Black Friday 77.
  - D3 + K2 costă azi 55 lei, la Black Friday 60.
  - Ambele rămân la prețul de azi, care e mai mic.
- **Fără date de la Black Friday** (102 variante: haine MNX, Prime Whey Go, Coenzima Q10, Fat Burning Shot și altele): rămân la prețul de azi, dacă nu decide Marius altfel.
- **Regula celor 30 de zile:** prețul tăiat e prețul normal, valabil din 16.11, deci e cel mai mic din ultimele 30 de zile. Înainte de 20.12 verific fiecare variantă. Dacă vreun preț s-a schimbat după 20.11, nu pun preț tăiat la acea variantă.
- **Cum se schimbă prețurile:** cu o sarcină programată pe 20.12 la 00:00, ca sarcina pentru D3/Magneziu/Omega din 17.12, și una inversă pe 1.01 la 00:00. Înainte salvez prețurile de azi ca backup, iar după rulare citesc prețurile înapoi din Shopify.

## 4. Codul `CHRISTMAS10` (copia lui `BF10`)

| Setare | `BF10` (citit din Shopify) | `CHRISTMAS10` |
|---|---|---|
| Valoare | 10 % | 10 % |
| Produse | colecția „Eligibile coduri reducere (intern)” | la fel |
| Limită | fără limită per client | la fel |
| Se combină cu | reduceri de produs (deci și cu codurile sportivilor) și transport gratuit; nu cu reduceri de comandă | la fel |
| Perioada | 30.10 00:00 – 15.11 23:59 | 20.12 00:00 – 31.12 23:59:59 (2026-12-19T22:00Z – 2026-12-31T21:59:59Z) |

- **Prime Afiliați:** `CHRISTMAS10` intră pe lista „Coduri în afara programului”, ca `BF10`, deci nu aduce comision nimănui.
- **Prime Puncte:** codurile PP- nu se combină cu reducerile de produs, deci nici cu `CHRISTMAS10`. Verific în panoul aplicației.
- **De știut:** ca la Black Friday, un client poate pune `CHRISTMAS10` și codul unui sportiv în aceeași comandă, peste prețul deja redus.

## 5. Sportivii (afiliații), ca la Black Friday

- **Kitul:** pagina nouă `/pages/kit-sportivi-craciun`, copia paginii `kit-sportivi-black-friday`, cu imagini și texte de Crăciun gata de copiat.
- **E-mailul din 18.12** (copia celui din 28.10). Le cerem:
  1. un video de 15–20 s cu un produs pe care îl folosesc, în care spun codul;
  2. să filmeze până sâmbătă, 19.12;
  3. să posteze duminică, 20.12, dimineața.

  Le promitem repost la story. Se leagă de „Provocarea lunii” (video marcat ca reclamă) din `afiliati/propunere-email-video-2026-12-01.html`, care aștepta Christmas Sale (decizia din 24.10).
- **E-mailul din 20.12** (copia celui din 30.10):
  1. postează videoul cu codul spus și scris pe ecran;
  2. pune un story cu codul și linkul personal;
  3. dă tag, iar noi repostăm.
- **Corectură față de Black Friday:** e-mailul din 30.10 spunea că codul sportivului „se adaugă inclusiv pe cele 18 pachete”. Regula din `CLAUDE.md` spune că afiliații nu sunt împinși să promoveze pachetele. La Crăciun, e-mailul către sportivi vorbește doar despre produsele reduse, nu despre pachete.

## 6. Pachetele de Crăciun

- Cele 19 pachete `pachet-black-friday` (DRAFT din 16.11) se redenumesc „… de Crăciun”, cu prețurile de la Black Friday. Exemple: Full Stack 449 (570), Cut 259 (330), Recuperare 265 (340), Health 215 (273), Pre-Workout Power 288 (370).
- Handle-urile trec pe `-craciun`, cu redirect de la `-black-friday`. Pachetele intră în colecția nouă `christmas-special`, la fel ca `black-friday-special`.
- Pe 20.12 trec ACTIVE, pe 1.01 înapoi DRAFT. **Schimbarea statusului se face doar cu „da”-ul lui Marius** (regula din `CLAUDE.md`).
- Le verific stocul componentelor înainte de 20.12.
- La Black Friday au fost mesaje contradictorii: 7 pachete în teaser, 6 la lansare, 18 la sportivi. La Crăciun scriem un singur număr, cel real.

## 7. Tema de Crăciun

- Fac o copie a temei live: banner sus „CHRISTMAS SALE · până la 30 % · 20–31 decembrie” și etichete roșii #ec1e24 pe produsele reduse. Designul e cel de la Black Friday (negru, roșu, alb), cu un element de Crăciun discret.
- Îi arăt lui Marius previzualizarea pe desktop și pe telefon. Se publică pe 20.12 la 00:00 doar după aprobarea designului.
- Tema de acum rămâne în listă, pentru revenirea din 1.01.

## 8. Texte (adaptate după Black Friday, de aprobat înainte de construire)

> **13.12 (noapte): înlocuit de `christmas-sale-2026/TEXTE.md`** – textele complete pentru 21–27.12, cu „până la 28 %” și „un singur cod pe comandă”. Ciornele de mai jos au datele vechi (20–31.12) și nu se mai folosesc.

Regulile:
- fără mențiuni de sănătate neautorizate și fără superlative;
- termenul și prețurile tăiate sunt cele reale;
- semnătura e „Echipa Prime Supplements”;
- designul e cel din `email-marketing/design/DESIGN-EMAIL-PRIME.md`, în varianta de Black Friday (banner negru, butoane roșii) cu banner de Crăciun;
- fiecare e-mail merge întâi ca test la Marius și Adelina.

### SMS 1 – 20.12, 10:00 (după SMS-ul de lansare Black Friday)
```
Prime Supplements: a inceput Christmas Sale! Preturi reduse pe site + codul CHRISTMAS10 pentru inca 10%, pana pe 31.12: primesupplements.ro
```
### SMS 2 – 31.12, 10:00
```
Prime Supplements: ultima zi de Christmas Sale! Foloseste CHRISTMAS10 pentru reduceri, pana azi la 23:59: primesupplements.ro
```

### Subiectele e-mailurilor (după cele de Black Friday)

| E-mail | Subiect | Preheader |
|---|---|---|
| Sportivi 18.12 | Christmas Sale începe duminică: reduceri de până la 30% | Ce ai de făcut până pe 20.12, în 3 pași |
| 1 Teaser 18.12 | Christmas Sale începe duminică la Prime Supplements | Reduceri de până la 30% cu codul sportivului tău preferat, 20–31 decembrie |
| 2 Lansare 20.12 | Christmas Sale a început: reduceri de până la 30% | Prețuri reduse pe site, plus codul sportivului tău preferat. Până pe 31 decembrie. |
| Sportivi 20.12 | Christmas Sale e live: codul tău e activ | Reduceri de până la 30% cu codul tău, până pe 31 decembrie |
| 3 Reamintire 23.12 | Mai ai 8 zile de Christmas Sale | Pachetele de Crăciun și prețurile reduse țin până pe 31 decembrie |
| Pachet 27.12 | (pachetul ales) pentru ianuarie | prețul pachetului și termenul |
| 4 Ultimele zile 29.12 | Ultimele zile de Christmas Sale | Joi, 31 decembrie, la 23:59, prețurile revin la normal |
| 5 Ultimele 48 h 30.12 | Mai ai 48 de ore de Christmas Sale | Mâine la 23:59 se termină. Prețurile revin la normal. |
| 6 Mulțumire 4.01 | Mulțumim pentru Christmas Sale | Comenzile pleacă pe rând, în 1–2 zile lucrătoare |

Textele integrale, refăcute după Black Friday, le scriu după „da” pe acest plan, în `christmas-sale-2026/TEXTE.md`, apoi construiesc e-mailurile în theMarketer.

## 9. Costuri și verificări
- **SMS:** 2 × ~17 EUR. Verific creditul theMarketer înainte, pentru că după Late Black Friday au rămas ~42 EUR.
- **Reclame:** nimic în plus. Campaniile existente rămân în plafonul din decembrie (4.000 lei).
- **Marja:** sportivii au coduri de 10–20 %. Peste prețul redus și `CHRISTMAS10`, unele comenzi pot ajunge la 40 % sau mai mult reducere totală. Exact așa a fost și la Black Friday.

## 10. Pașii, în ordine (fiecare cu „da”)
1. Excepția nouă în `CLAUDE.md` și decizia în `ISTORIC-DISCUTII.md`: Christmas Sale cu `CHRISTMAS10`.
2. Codul `CHRISTMAS10`, programat (SCHEDULED), cu setările citite înapoi din Shopify. Apoi „fără comision” în Prime Afiliați.
3. Backup cu prețurile de azi și tabelul final de prețuri, de aprobat. Apoi sarcinile programate pe 20.12 și 1.01.
4. Pachetele de Crăciun: redenumire, colecție, redirecturi, statusul pe 20.12 și 1.01.
5. Tema de Crăciun pe o copie, de aprobat.
6. Pagina kit pentru sportivi și imaginile (`make.ps1`, poze reale din ședințe, temă de Crăciun), urcate în Shopify Files.
7. Textele integrale, de aprobat.
8. E-mailurile în theMarketer, cu test la Marius și Adelina, apoi programate. SMS-urile, programate.
9. Postările în Zernio (IG, FB, story), programate.
10. `JURNAL.md`, commit și push. Pe 19.12 seara, verificarea finală. Pe 4.01, raportul comparat cu Black Friday.
