# Audit SEO + AI/GEO – primesupplements.ro – rezumat (9.12.2026)

Doar citire: nimic nu a fost modificat pe site, în temă sau în aplicații.

## Concluzia

Site-ul e curat tehnic și are conținut și date structurate peste aproape toți concurenții. Nu de aici vine distanța față de top. Distanța vine din trei locuri:

1. **Structură și catalog.** Concurenții care apar cel mai des pe prima pagină (GymBeam la 20 din 29 de căutări, Nutriland la 18, MyProtein la 13) au zeci sau sute de subcategorii pe tip de produs. Noi avem 20 de colecții și apărem la 4 din 29.
2. **Autoritate.** 397 de evaluări pe tot site-ul, față de mii pe un singur produs la GymBeam sau BioTechUSA. 18 domenii care ne leagă, aproape toate directoare.
3. **Tipul de pagină la întrebările „care e cea mai bună…”.** Câștigă articolele-clasament cu produse numite; noi avem doar articole „cum alegi”.

## Ce s-a măsurat

| Ce | Cât | Unde sunt datele |
|---|---|---|
| Crawl complet, pornit din sitemap | 538 de adrese cerute, 524 de pagini HTML, 437 indexabile | `date/2026-12-09/rezumat-crawl.md` |
| Viteză, Lighthouse local | 11 pagini, mobil (3 rulări) și desktop (1) | `date/2026-12-09/viteza-lighthouse.csv` |
| Google.ro, prima pagină | 29 de căutări | `date/2026-12-09/serp-google.json` |
| Google AI Mode | 11 întrebări din 30 | `date/2026-12-09/ai-mode-google.json` |
| Concurenți | 10 site-uri, robots, categorie, produs, articol | `date/2026-12-09/concurenti-fise.md` |
| Linkuri externe | 623 verificate | `date/2026-12-09/externe-verificare.txt` |

Ce **nu** s-a putut măsura e la sfârșit.

## Scor pe categorii

Scorurile sunt aprecierea mea, de la 0 la 100, pe baza constatărilor de mai jos. Nu sunt comparabile cu scorurile din auditul pe 5 piloni din 30.11 (altă metodă).

| Categorie | Scor | De ce |
|---|---|---|
| Tehnic | **88** | 436 din 436 de adrese din sitemap răspund 200; niciun link intern rupt; canonical și noindex corecte; `lang="ro"`. Minus: 12 linkuri interne prin redirect, un link extern rupt în subsol, `/policies/shipping-policy` 404, titlu dublat la politica de confidențialitate |
| On-page | **80** | niciun titlu sau H1 lipsă, 0 imagini fără text alternativ. Minus: 17 titluri peste 60 de caractere, ordinea titlurilor greșită pe 235 de pagini, titlul colecției de arzătoare fără cuvântul căutat |
| Conținut | **68** | 182 de articole (mediană 2.056 de cuvinte, 175 cu FAQ, 141 cu surse), FAQ pe 203 produse. Minus: descrierea repetată în HTML pe 80 de produse, tabel nutrițional HTML doar pe 5 produse, text scurt pe colecții, nicio pagină pentru căutările pe tip de produs, niciun articol despre haine |
| AI / GEO | **55** | niciun robot AI blocat, `llms.txt` propriu, schema completă. Minus: absenți la 6 din 11 întrebări în Google AI Mode; Radar AI 13,3 din 100 fără întrebările de marcă (7.12) |
| Autoritate | **25** | 18 domenii care ne leagă (23.11), aproape toate directoare; 397 de evaluări; Trustpilot 3; Google 26 |
| Viteză | **62** | desktop 86–99; mobil 57–76 în laborator; datele reale din Chrome erau toate bune pe 17.11 (257 din 257). Minus: colecțiile au LCP peste 8 s pe mobil în laborator |

## Top 15 probleme, în ordinea impactului

Detalii, dovezi și soluții pentru toate cele 45: `PROBLEME.csv`.

| # | Problemă | Dovadă | Impact | Efort |
|---|---|---|---|---|
| 1 | Puține recenzii: notă în schemă pe 66 din 209 produse | 397 de evaluări în total, maximum 53 pe un produs; GymBeam 8.467 pe un produs | mare | mediu |
| 2 | Aproape niciun link de pe site-uri românești | 18 domenii în Search Console (23.11), aproape toate directoare | mare | mare |
| 3 | Lipsesc paginile-țintă pe tip de produs | la 14 din 25 de căutări pierdute câștigă o subcategorie a concurenților (izolat, creatină monohidrată, BCAA, EAA, gainer) | mare | mediu |
| 4 | Niciun articol „cele mai bune …” cu produse numite | ambele căutări de acest tip sunt câștigate de topuri; AI Mode citează hyperfit.ro, bigprotein.ro, nutriland.ro | mare | mediu |
| 5 | Absenți în răspunsurile AI la întrebările fără marcă | AI Mode: 6 din 11 absenți; Radar 13,3 din 100 | mare | mare |
| 6 | Descrierea produsului apare de mai multe ori în HTML | 80 de produse; pe `/products/baton-proteic-capsuni` același H2 de 5 ori, 519 KB | mediu | mediu |
| 7 | Text scurt pe colecțiile principale | 192–567 de cuvinte la noi; 1.600–3.900 la GymBeam, Nutriland, MyProtein | mediu | mediu |
| 8 | Poza de sus de pe colecții se încarcă greu pe mobil | LCP 8,2–8,6 s (laborator), fișier de 4000 px | mediu | mic |
| 9 | Colecțiile primesc puține linkuri din articole | 13–42 de pagini din 182 de articole leagă colecția temei lor | mediu | mic |
| 10 | Hainele nu au GTIN în schemă | 0 din 115 haine și accesorii; la suplimente lipsește la 13 pachete | mediu | mediu |
| 11 | Valorile nutriționale nu sunt tabel HTML | tabel pe 5 produse; restul ca text sau doar în poză | mediu | mediu |
| 12 | Trei programe diferite pe site | Contact 8–18, livrare 9–17, magazin 10–18; `llms.txt` spune 8–18 | mediu | mic |
| 13 | 41 de articole fără nicio sursă științifică | lista în `probleme-pe-url.csv` | mediu | mediu |
| 14 | Data actualizării nu se vede în articole | vizibilă la 1 din 182; există doar în schemă | mediu | mic |
| 15 | Timp mare de blocare pe mobil; scripturi mari în HTML | prima pagină: 1.759 ms blocare, 782 KB HTML; Judge.me 0,7–1,8 s de procesor pe pagină | mediu | mediu |

Punctele 1, 2, 3 și 4 depind de decizii sau acțiuni ale lui Marius și sunt deja în planul din 25.10 (Pașii 15, 17, 12) sau au fost ținute în loc de reguli (fără nume de concurenți). Auditul de azi aduce dovada măsurată, nu propuneri noi.

## Top 10 câștiguri rapide (efort mic)

| # | Ce | Unde | Cine |
|---|---|---|---|
| 1 | Cele 12 linkuri interne prin redirect → adresa finală | articole, `/pages/ghid-arzatoare-de-grasimi`, `/collections/arzator-de-grasimi` | Claude |
| 2 | `llms.txt`: adăugat produse și articole-pilon | `/llms.txt` | Claude |
| 3 | Schema `Store` cu program și coordonate pe pagina magazinului | `/pages/magazin-suplimente-sibiu` | Claude pe temă copie, Marius publică |
| 4 | Un singur text de program, cu cele trei programe numite | Contact, livrare, Sibiu, `llms.txt` | Marius confirmă orele |
| 5 | Linkul ANPC–SAL din subsol (404) | toate paginile | Claude |
| 6 | Titlul colecției de arzătoare, cu numele categoriei | `/collections/arzator-de-grasimi` | Marius aprobă |
| 7 | 17 titluri peste 60 de caractere și 7 descrieri peste 160 | lista în `probleme-pe-url.csv` | Claude, după actualizarea Google |
| 8 | Poza de pe colecții: variantă mică pentru telefon | 20 de colecții | Claude pe temă copie |
| 9 | Întrebarea „De unde cumpăr … în România?” în FAQ | Creapure, Prime Whey 2 kg, Glutamin, colecțiile cremă de orez și aminoacizi | Claude |
| 10 | Primele trei mesaje pentru linkuri care există pe jumătate | CSU Sibiu, Valahia Warriors, FRCF (`seo/LINKURI-TINTE-2026-12-09.md`) | „da” de la Marius |

## Ce e în regulă (verificat, fără probleme)

- Sitemap: 436 de adrese, toate 200, toate indexabile, fără duplicate.
- Linkuri interne rupte: 0.
- Duplicate Shopify: `/collections/all`, „lansate recent”, „cele mai vândute” și paginile de etichete au `noindex`; canonical corect pe produse și pe paginare.
- Imagini fără text alternativ: 0 din 8.744.
- Limbă: `lang="ro"`, o singură limbă, deci fără hreflang (corect).
- Date structurate: Product cu ofertă, livrare și retur pe 209 din 209; Article cu autor pe 182 din 182; FAQPage pe 386 de pagini; nicio eroare de sintaxă.
- Roboți AI: niciunul blocat.
- Pagină duplicată aproape identică: una singură (`mnx-ribbed-pants-hammer-2-0-black` și `-white`, 90 %); e normal la două culori.

## Ce nu s-a putut măsura și de ce

| Ce | De ce | Ce ar ajuta |
|---|---|---|
| Volume de căutare pentru cuvinte-cheie | nu există unealtă gratuită de încredere | export din Google Ads Keyword Planner sau Ahrefs/Semrush |
| Backlinkuri și autoritatea concurenților | necesită Ahrefs sau Semrush | export „Referring domains” pentru noi și pentru primii 3 concurenți |
| PageSpeed Insights (date reale din Chrome pe pagină) | API-ul fără cheie a răspuns 429 | o cheie gratuită pusă de Marius în `PSI_API_KEY`; până atunci am folosit Lighthouse local |
| Google AI Mode, întrebările 12–30 | Google a cerut verificarea „nu sunt robot”; nu o ocolesc | se reiau la panelul `/search` din 13.12 |
| ChatGPT, Perplexity, Claude, întrebate direct | nemăsurate azi | Radarul AI (ChatGPT + Gemini) rulează pe 14.12 |
| Poziții și clicuri pe pagină | vin doar din Search Console | export pe 16 luni, interogări + pagini |
| Viteza concurenților noi (MyProtein, BioTechUSA, Vilgain, Advanced) | nemăsurată | o rulare Lighthouse separată |

Scorurile de viteză pe mobil de azi sunt mai mici decât pe 17.11 (prima pagină 57 față de 74). În timpul testului PC-ul rula și crawlul, deci o parte e zgomot. Înainte de a vorbi de o înrăutățire, testul trebuie repetat pe PC liber.

## Fișierele auditului

- `PROBLEME.csv` – 45 de probleme cu URL, dovadă, impact, efort, soluție
- `CONCURENTI.md` – top 10, tabel cu punctaj, ce au ei și noi nu
- `AUDIT-AI.md` – roboți AI, `llms.txt`, cele 30 de întrebări
- `PLAN-ACTIUNE.md` – 90 de zile, pe săptămâni
- `README.md` – cum se rulează din nou lunar și cum se compară
