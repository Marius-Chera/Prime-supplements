# De ce au „coborât” colecțiile în Google în decembrie și ce se poate face – 19.12.2026

Întrebarea lui Marius, după raportul de decembrie: „de ce se întâmplă asta și cum putem fixa?” (Pudră proteică 3,9 → 9,2, Creatină 5,9 → 13,3, Aminoacizi 4,2 → 12,5, afișările colecțiilor înjumătățite).

Doar citire: Search Console (Chrome, contact@), paginile live (curl), JURNAL. Nimic modificat.

## Concluzia

1. **La Pudră proteică, Creatină și Aminoacizi nu e o cădere reală.** Poziția medie s-a stricat pentru că s-a schimbat amestecul de căutări, nu pentru că am pierdut locuri.
2. **La Pre-workout e o cădere reală:** pe 2.12, ziua în care a pornit core update-ul Google, colecția a coborât de pe ~12 pe ~21 la „pre workout”.
3. **Problema veche rămâne:** pe cuvintele generice, colecțiile sunt pe paginile 3–4 din Google încă din octombrie. Asta nu s-a schimbat în decembrie.

Comparația din raportul de azi (1–17.12 față de 1–17.11) a exagerat căderea: 1–9.11 a fost vârful de Black Friday.

## 1. De ce a arătat ca o cădere

### 1.1 Colecțiile apar mai ales ca linkuri sub numele magazinului
Când cineva caută „prime supplements”, Google arată sub rezultat câteva linkuri spre colecții (sitelinks). Acolo colecțiile sunt pe poziția 1. Cea mai mare parte a afișărilor colecțiilor vine de aici, nu din căutări ca „creatină”.

După Black Friday, oamenii au căutat mai rar magazinul, deci au dispărut multe afișări de pe poziția 1. Au rămas, ca pondere, căutările generice, unde colecțiile sunt pe pozițiile 25–40. Media a urcat, deși nicio poziție nu s-a schimbat.

| Colecție | Căutare | Afișări dec. | Afișări nov. | Poziție dec. | Poziție nov. |
|---|---|---|---|---|---|
| Pudră proteică | prime (băutura, fără legătură cu noi) | 64 | 1.387 | 3,4 | 4,2 |
| | prime supplements | 276 | 659 | 1,0 | 1,0 |
| | primesupplements | 68 | 228 | 1,0 | 1,0 |
| | pudre proteice | 17 | 17 | 27,7 | 24,8 |
| | proteine praf | 15 | 14 | 40,0 | 37,6 |
| | pudra proteica | 63 | 0 | 40,4 | – |
| Creatină | prime supplements | 44 | 121 | 1,0 | 1,0 |
| | primesupplements | 0 | 36 | – | 1,0 |
| | creatina monohidrat | 24 | 0 | 34,8 | – |
| | creatina pura | 6 | 23 | 62,8 | 40,8 |
| Aminoacizi | prime suplimente | 8 | 90 | 1,0 | 1,0 |
| | prime supplements | 4 | 42 | 1,0 | 1,0 |
| | aminoacizi suplimente | 7 | 0 | 40,0 | – |

La Pudră proteică, numai căutarea „prime” explică 1.323 din cele 2.160 de afișări pierdute.

### 1.2 Noiembrie a avut un vârf
Afișările tuturor colecțiilor, pe zi:

| Perioada | Afișări pe zi | Poziție medie |
|---|---|---|
| 11–31.10 | 579 | 5,1 |
| 1–9.11 (Black Friday) | **1.087** | 3,8 |
| 10–19.11 | 586 | 4,6 |
| 20–30.11 | 484 | 4,8 |
| 1–9.12 | 435 | 6,5 |
| 10–17.12 | 444 | 5,4 |

Față de sfârșitul lui noiembrie, decembrie e cu ~10 % mai jos, nu la jumătate. În 14–17.12 poziția a revenit la 3,9–4,7.

### 1.3 Paginile sunt în regulă tehnic
Verificat live pe cele 4 colecții: răspuns 200, canonical pe ele însele, fără noindex, un singur H1, 1.400–1.750 de cuvinte, schema ItemList. FAQPage au Pudră proteică, Creatină și Aminoacizi; **Pre-workout nu are**.

## 2. Căderea reală: Pre-workout

Căutările care conțin „pre workout”, pentru colecția `/collections/suplimente-pre-workout`:

| Perioada | Afișări | Poziție |
|---|---|---|
| 11–31.10 | 261 | 13,2 |
| 1–9.11 | 148 | 12,5 |
| 10–19.11 | 256 | 11,4 |
| 20–30.11 | 118 | 14,5 |
| 1–9.12 | 85 | 19,6 |
| 10–17.12 | 67 | 21,3 |

Pe zile: 1.12 → 11,9; 2.12 → 22,4; apoi 19–23 în fiecare zi; 16–17.12 → 26. Saltul e exact pe 2.12, data de pornire a core update-ului din decembrie (confirmată de Google pe 16.12, durează până pe ~23.12). În jurnal nu apare nicio modificare pe colecție în acele zile. Coincidența de dată e puternică, dar nu e o dovadă.

Al doilea lucru, legat: articolul vechi `pre-workout-ce-este-cum-se-ia` a fost ascuns pe 13.11 (afirmații neconforme: ficat, tensiune) și redirecționat 301 spre colecție. Google a continuat totuși să-l arate, pe pozițiile 6–10, până pe 15.12 (107 afișări în 1–17.12). Pe 16–17.12 aproape a dispărut din rezultate (o singură afișare). Deci până acum articolul ținea locul 8, iar de acum rămâne doar colecția, pe ~21–26.

Nu se poate ști încă dacă redirecționarea, abia acum procesată de Google, va ridica colecția. Se vede în 2–3 săptămâni.

## 3. Problema veche: cuvintele generice

| Căutare | Pagina care apare | Poziție |
|---|---|---|
| pudra proteica | colecția Pudră proteică | 40 |
| creatina monohidrat | colecția Creatină | 35 |
| aminoacizi suplimente | colecția Aminoacizi | 40 |
| pre workout | colecția Pre-workout | 21 |

Textele, FAQ-urile și schema sunt deja făcute (11–12.12). Analiza din 13.12 (`ALERTE-POZITII-CREATINA-EAA-2026-12-13.md`) a ajuns la aceeași concluzie: mai mult text nu ajută; contează linkurile interne, colecțiile dedicate și linkurile din afară.

## 4. Ce se poate face

### Deja făcut, în măsurare
- 14.12: 43 de linkuri interne noi din articole spre ghiduri și colecții (`CANIBALIZARE-SI-LINKURI-INTERNE-2026-12-14.md`). Efectul se citește în jur de 11.01.2027.
- 17.12: tabelul de proteine pe colecția Pudră proteică. Se compară în jur de 14.01.2027.

### Propuneri noi (fiecare cere „da”)
1. **Pre-workout, colecția: secțiunea de întrebări frecvente + schema FAQPage**, ca la celelalte trei colecții. Doar text în câmpul de ghid al colecției; designul nu se schimbă.
2. **Pre-workout, articolul: unul nou, conform, pe adresa veche** `/blogs/news/pre-workout-ce-este-cum-se-ia` (surse PubMed, scor 100/100/100, linkuri spre colecție și spre ghid). Îl scriu ca ciornă acum. Publicarea, care înseamnă și scoaterea redirecționării 301, se hotărăște în jur de 30.12:
   - dacă colecția a urcat înapoi spre ~12 după procesarea redirecționării, articolul rămâne ciornă;
   - dacă a rămas peste 15, îl publicăm.
3. **Nimic de schimbat acum pe Pudră proteică, Creatină și Aminoacizi.** Acolo nu s-a stricat nimic.

### Din planul existent, pentru cuvintele generice
- Pasul 12: cele 4 colecții dedicate rămase („Creatină Creapure®”, „Creatină monohidrată”, „Izolat proteic din zer”, „Proteină whey 2 kg”). Decizia e la Marius (riscul de canibalizare, notat pe 28.11).
- Pașii 15–18: linkurile din afară (autoritate). Fără ele e puțin probabil ca aceste colecții să ajungă pe prima pagină la cuvintele mari, unde concurează magazinele mari.

### Verificarea
În jur de 30.12 (după încheierea core update-ului): „pre workout” pe colecție, pe zile, și pozițiile celor 4 colecții **doar pe căutările fără numele magazinului**, comparate cu 20–30.11, nu cu 1–17.11.

## Cum se citește corect de acum
Poziția medie a unei colecții nu se mai compară între perioade fără filtrul „Query nu conține prime”. Altfel, orice schimbare în numărul de căutări de marcă arată ca o cădere sau ca o urcare de poziții.

## Ce s-a făcut pe 19.12 (după „Da, fă-le”)
- Punctul 1: întrebările frecvente (6) și schema FAQPage sunt live pe colecția Pre-workout. Fișiere: `seo/pre-workout-2026-12-19/`.
- Punctul 2: articolul nou e salvat ca ciornă pe adresa veche (scor 100/100/100), nepublicat; redirecționarea 301 e neatinsă. Fișiere: `blog-automation/pre-workout-ce-este-cum-se-ia-2026-12-19/`.
- Rămâne: verificarea din ~30.12 și decizia de publicare.
