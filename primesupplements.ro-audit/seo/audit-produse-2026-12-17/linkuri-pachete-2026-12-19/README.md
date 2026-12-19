# Linkuri interne spre pachete – propunere (raport §1b), 19.12.2026

**Stare: propunere, nimic aplicat.** Așteaptă alegerea lui Marius (A sau B + Reduceri pe o pagină). Designul se schimbă doar cu „da”; lucrul se face pe o copie a temei, iar tema o publică Marius.

Artefactul cu capturi și machete: https://claude.ai/artifact/W4sMPe6wqNcibxQa6sjYQD (sursa: `index.html` + `poze/`).

## Ce am găsit (doar citire, tema publicată 194712928631)
- Tema (Impact) nu are o secțiune „Cumpără în pachet”. Blocul nativ „Produse asociate” (Search & Discovery) e oprit din 15.11 și se încarcă din JavaScript.
- „Merge perfect cu” (`snippets/prime-cos-perechi.liquid`) nu conține niciun pachet. HTML-ul a 6 pagini de produs verificate (creatină micronizată, Prime Whey 1 kg, NAC, magneziu, Omega-3, cremă de orez ciocolată) are **0 linkuri** spre `/products/pachet-…`.
- „Ia pachetul” din coș (`snippets/prime-cos-cart.liquid`, Prime Coș 15.11) folosește lista celor 19 pachete Black Friday. Toate dau 301, deci de la pachetele refăcute pe 13.12 oferta nu mai apare. Coșul nu e indexabil. Se repară cu aceeași sursă de date.
- Reduceri (`templates/collection.json`, comun cu alte colecții): 24 de produse pe pagină, sortate după preț descrescător. 39 de pachete active → 15 doar pe `?page=2`, dintre care 7 sunt neindexate (NAC + Zinc, Trio caramel/arțar/afine, Recuperare glutamină + magneziu, Daily Fit, Cura Omega-3, Sănătate Zilnică, Duo Creatină).

## Propunerea
- **B (recomandată):** casetă discretă „Îl găsești și în pachet” sub „Merge perfect cu”: toate pachetele produsului, ca linkuri text, cu preț și economie (preț tăiat − preț, ascunsă dacă ≤ 0). **A:** carduri cu poză și „Vezi pachetul” (3 vizibile + restul sub „Încă N pachete”).
- **Reduceri:** șablon `collection.pachete` cu 48 de produse pe pagină, doar pentru Reduceri.
- **Date:** câmp `prime.pachete` (listă de produse) pe fiecare produs component, completat de un script din componentele pachetelor (Shopify Bundles). Același câmp îl folosește și „Ia pachetul” din coș.
- Fără texte despre coduri; pachetele rămân fără coduri și fără comision; nimic pentru afiliați; prețurile și Christmas Sale (21–27.12) nu se ating.

## Fișiere
- `pachete-live-2026-12-19.json`: cele 39 de pachete active (handle, nume, preț, preț tăiat, poză, componente), din Admin API.
- `acoperire.mjs` (`node acoperire.mjs 3`): câte pachete are fiecare produs și ce pachete rămân fără link dacă se arată maximum N; `componente-pachete-max3.json` = rezultatul.
- `macheta-date.json`: datele folosite în machete. Machetele au fost puse doar în browserul de test (Chrome DevTools, context izolat), pe paginile live; site-ul nu a fost modificat.
