# Search Console + Microsoft Clarity – situația pe 17.12.2026

Doar citire, nimic modificat. Întrebarea lui Marius: „în Google Search Console și în Microsoft Clarity cum stăm?”
Citit din Chrome (contact@, `/u/1/`), pentru că browserul aplicației cerea din nou logarea Google. În Clarity sesiunea expirase: m-am autentificat cu Google pe contact@primesupplements.ro (doar alegerea contului, fără parolă), proiectul `z268w804fi`.

## 1. Search Console – performanță, ultimele 28 de zile față de cele 28 de dinainte (Web)

| | Ultimele 28 de zile | Cele 28 de dinainte | 7.12 (captura) | 23.11 |
|---|---|---|---|---|
| Clicuri | **1.930** | 2.400 | 2.050 | 2.445 |
| Afișări | **110.000** | 111.000 | 111.000 | 113.000 |
| CTR | **1,8 %** | 2,2 % | 1,8 % | 2,2 % |
| Poziție medie | **8,9** | 8,1 | 8,5 | 8,1 |

**Ce înseamnă:** afișările stau pe loc, deci vizibilitatea e aceeași. Scăderea vine din clicurile pe căutările de marcă: „prime supplements” 327 → 205, „primesupplements” 111 → 55, „prime nutrition” 48 → 31, „prime whey” 18 → 7. Perioada de dinainte a inclus campania Black Friday (pachete active până la 15.11, mailuri, SMS, reclame), când oamenii căutau magazinul direct. Nu e o pierdere de poziții: pe marcă suntem tot pe 1.
Poziția medie a urcat de la 8,1 la 8,9: câteva căutări mari au coborât puțin („crema de orez” 3,1 → 4,2), iar „prime” (fără legătură cu noi, 4.736 de afișări) trage media. Core update-ul din decembrie poate fi și el în date: comparația completă cu captura din 7.12 se face după ce Google anunță încheierea lui (planul din `PLAN-NOUTATI-GOOGLE-AI-2026-12-06.md`, pasul 7).

### Căutări de top (clicuri acum / înainte, poziție acum)
| Căutare | Clicuri | Înainte | Afișări | Poziție |
|---|---|---|---|---|
| prime supplements | 205 | 327 | 525 | 1,4 |
| prime suplimente | 70 | 75 | 153 | 1,0 |
| crema de orez | 59 | 82 | 2.032 | 4,2 |
| primesupplements | 56 | 111 | 128 | 1,1 |
| prime nutrition | 31 | 48 | 86 | 2,3 |
| primesupplements ro | 22 | 5 | 36 | 1,0 |
| adevarul despre spirulina | 19 | 14 | 376 | 2,4 |
| crema de orez prime | 18 | 12 | 31 | 1,0 |
| prime | 16 | 22 | 4.736 | 3,9 |
| thermo core | 10 | 13 | 515 | 1,9 |
| prime supplements sibiu | 10 | 4 | 29 | ~1 |
| taur max contraindicatii | 9 | 15 | 268 | 4,8 |
| ceai diuretic | 6 | 4 | 724 | ~8 |
| cream of rice | 6 | 4 | 605 | ~8 |
| cand se ia vitamina d3 cu k2 | 6 | 5 | 305 | ~7 |

### Pagini de top
| Pagina | Clicuri | Înainte | Afișări | Poziție |
|---|---|---|---|---|
| / (acasă) | 518 | 742 | 7.265 | 7,0 |
| /collections/crema-de-orez | 123 | 130 | 3.463 | 5,0 |
| articol D3+K2 – când se ia | 55 | 96 | 4.770 | 5,0 |
| /collections/pudra-proteica | 40 | 67 | 2.500 | 6,9 |
| articol scorțișoară Ceylon | 38 | 23 | 2.332 | 5,1 |
| articol ceai diuretic | 35 | 21 | 4.470 | 7,7 |
| articol B12 + D3/K2 | 32 | 6 | 854 | 4,6 |
| /products/prime-whey-1000g | 31 | 56 | 1.245 | 5,5 |
| articol taurină | 30 | 32 | 2.743 | 7,6 |
| /products/thermo-core-120-caps | 29 | 24 | 2.665 | 3,6 |
| articol ovăz și balonare | 28 | 22 | 1.026 | 3,5 |
| articol câtă vitamina D pe zi | 27 | 12 | 1.546 | 5,4 |
| articol Q10 + omega-3 | 27 | 11 | 942 | 6,0 |
| articol leucină | 26 | 28 | 1.696 | 6,7 |

Articolele cresc (scorțișoară, ceai diuretic, B12, vitamina D, Q10, ovăz). Scad homepage-ul și paginile de marcă/produs căutate direct (efectul de după Black Friday).
D3+K2 și Pudră proteică sunt exact paginile din lotul 1 al pasului 6 (`PAS6-LOT1-PROPUNERE-2026-12-07.md`), încă neaplicat.

## 2. Search Console – indexare (ultima actualizare GSC: 14.12)

| | 17.12 | 23.11 | 9.11 |
|---|---|---|---|
| Pagini indexate | **673** | 605 | 609 |
| Neindexate (total) | 3.460 | ~2.900 | 2.730 |
| Blocked by robots.txt | 1.644 | – | – |
| Page with redirect | 869 | 840 | 809 |
| Crawled – currently not indexed | 372 | 341 | 314 |
| Duplicate, Google chose different canonical | 232 | – | – |
| Alternate page with proper canonical | 145 | – | – |
| Not found (404) | **70** | 74 | 86 |
| noindex | 69 | – | – |
| Duplicate without user-selected canonical | 53 | – | – |
| Discovered – currently not indexed | 2 | 10 | 8 |

**Ce înseamnă:** +68 de pagini indexate față de 23.11 (articolele noi intră). 404 coboară încet (70, ținta < 40 depinde de cât de repede revine Google pe adresele vechi). „Discovered” a scăzut la 2: redirecturile pachetelor din 24.11 au funcționat. Restul neindexatelor sunt adrese tehnice (robots, redirecturi, b2b/old, /ro-hu/) – normale.

## 3. Microsoft Clarity – ultimele 30 de zile (proiectul `z268w804fi`)

Clarity vede doar vizitatorii care au acceptat cookie-urile de analiză (decizia din 23.10), deci cifrele sunt o parte din trafic, nu totalul.

| Indicator | Valoare |
|---|---|
| Sesiuni | **8.551** (+1.429 de roboți excluși, 14 %) |
| Utilizatori unici | 5.520 (70 % sesiuni noi, 30 % revin) |
| Pagini pe sesiune | 2,25 |
| Cât derulează pagina (medie) | 26 % |
| Timp activ | 41 s din 1,7 min |
| Rage clicks | 0,07 % (6 sesiuni) – bine |
| Dead clicks (click pe ceva care nu reacționează) | 4,8 % (407 sesiuni) |
| Quick backs (intră și ies imediat înapoi) | **19,4 %** (1.662 sesiuni) |
| Erori JavaScript | 0,97 % din sesiuni (128) |
| Viteză (scor Clarity) | **88/100**: LCP 1,4 s, INP 180 ms, CLS 0,001 – toate „bune” |

**Evenimente:** formular trimis 1.262 sesiuni (în mare parte căutarea), checkout 943, adăugare în coș 546, abonare 85, căutare 26, contact 26.
**Surse:** site (navigare internă) 3.604, Google 1.980, Instagram 389 (l.instagram + instagram.com), Facebook 293, account. 59, creapure.com 12.
**Browsere:** Chrome 28 %, Safari mobil 28 %, Chrome mobil 25 %, aplicația Google 6 %, aplicația Instagram 6 %.
**Pagini de top:** / 2.004, /search 1.086, /cart 943, prime-whey-2000g 539, colecția Cremă de orez 467, cremă de orez tort de ciocolată 433, blog 350, Pudră proteică 319, Reduceri 259, creatina Creapure 248, prime-whey-1000g 229, cremă de orez plăcintă cu cocos 227.
**Erori JS:** 49 % „java object is gone” (vine din aplicațiile Android/WebView, nu din site), 23 % „cannot read properties of null (addEventListener)” (un script din temă/aplicație caută un element care nu există pe pagină), 9 % „script error” (scripturi externe).

**De reținut:** /search are 1.086 de vizualizări: căutarea internă e mult folosită, merită văzut în înregistrări ce caută oamenii și dacă găsesc. Quick backs 19 % și derularea de 26 % arată că mulți nu trec de primul ecran. Eroarea `addEventListener` (23 % din erori) e de identificat pe ce pagină apare.
