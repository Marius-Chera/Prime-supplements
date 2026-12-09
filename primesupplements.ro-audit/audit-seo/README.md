# audit-seo – audit SEO + AI/GEO pentru primesupplements.ro

Prima rulare: 9.12.2026. Totul e doar citire: scripturile nu modifică nimic pe site.

## Ce e aici

| Fișier | Ce conține |
|---|---|
| `REZUMAT.md` | scoruri pe categorii, top 15 probleme, top 10 câștiguri rapide |
| `PROBLEME.csv` | toate problemele: categorie, URL, descriere, dovadă, impact, efort, soluție |
| `CONCURENTI.md` | top 10 concurenți, tabel cu punctaj, ce au ei și noi nu |
| `AUDIT-AI.md` | roboți AI, llms.txt, cele 30 de întrebări, ce ne lipsește ca să fim citați |
| `PLAN-ACTIUNE.md` | 90 de zile, pe săptămâni: temă Shopify / conținut / în afara site-ului |
| `scripts/` | scripturile de mai jos |
| `date/AAAA-LL-ZZ/` | datele brute ale fiecărei rulări |

## Rerulare lunară (PowerShell, din folderul `audit-seo`)

Pe acest PC nu există Python instalat în sistem; se folosește `uv`.

```powershell
$env:PYTHONIOENCODING = "utf-8"; uv run --no-project --with httpx --with selectolax python scripts/crawl.py
```

Durează cam 10 minute (o cerere pe secundă, cu numele sincer `prime-audit-seo/1.0`). Scrie `date/<azi>/pagini.jsonl`, `linkuri.csv`, `externe.csv`, `robots.txt`, `llms.txt`.

```powershell
$env:PYTHONIOENCODING = "utf-8"; uv run --no-project python scripts/analiza.py
```

Scrie `date/<azi>/rezumat-crawl.md`, `rezumat-crawl.json`, `probleme-auto.csv`, `probleme-pe-url.csv` și reface `PROBLEME.csv` (problemele din crawl + cele din `scripts/probleme-manuale.csv`).

```powershell
node scripts/viteza-lighthouse.mjs
```

Viteza pe paginile din `scripts/pagini-viteza.txt` (mobil de 3 ori, desktop o dată; cam 15 minute). Folosește Lighthouse din `../analiza-genius-vs-prime/node_modules`. Nu lucra altceva greu pe PC în timpul rulării: scorurile de mobil scad vizibil când procesorul e ocupat.

```powershell
$env:PYTHONIOENCODING = "utf-8"; uv run --no-project python scripts/compara.py
```

Compară ultimele două rulări și scrie `date/<azi>/progres-fata-de-<data veche>.md`: câte URL-uri are fiecare problemă, ce s-a rezolvat, ce a apărut nou, viteza.

### Opțional: PageSpeed Insights (date reale din Chrome, pe lângă Lighthouse)

Fără cheie, API-ul Google refuză cererile (cotă comună epuizată: 429). Cu o cheie gratuită proprie, pusă de tine în terminal (nu se salvează nicăieri):

```powershell
$env:PSI_API_KEY = "cheia-ta"; uv run --no-project --with httpx python scripts/psi.py
```

Fișierele brute mari (`pagini.jsonl`, `linkuri.csv`, `externe.csv`, `viteza-lighthouse.json`) rămân doar pe PC (sunt în `.gitignore`); se refac cu `crawl.py`. Compararea lunară folosește doar `rezumat-crawl.json`, `probleme-pe-url.csv` și `viteza-lighthouse.csv`, care sunt în repo.

## Ce nu fac scripturile

- Nu citesc Search Console, GA4 sau Merchant Center. Pozițiile și traficul vin din fișierele `google/` din repo.
- Nu ocolesc verificările anti-robot. La 403/429 crawlerul așteaptă și, dacă refuzul continuă, se oprește și scrie ce a rămas în `coada-ramasa.txt`.
- Căutările Google și Google AI Mode din `date/2026-12-09/serp-google.json` și `ai-mode-google.json` au fost făcute de mână, din browserul aplicației. Lunar se refac cu comanda `/search` (panelul de 29 de întrebări).
- `scripts/probleme-manuale.csv` se întreține de mână: constatările care nu ies din crawl (concurență, AI, autoritate). Șterge rândul când problema e rezolvată.

## Limite cunoscute

- Numărul de noduri DOM din crawl e numărat de parser pe HTML-ul brut și e mai mic decât în browser. Pentru DOM real vezi coloana `dom` din `viteza-lighthouse.csv`.
- „Conținut repetat în pagină” e detectat după titluri H2/H3 lungi care apar de mai multe ori; confirmat de mână pe `/products/baton-proteic-capsuni`.
- Semnalele de pe produse (ingrediente, administrare, valori nutriționale) sunt căutate după cuvinte în text. Pot rata formulări neobișnuite.
