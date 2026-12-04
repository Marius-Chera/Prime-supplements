# Propunere: pozele din tema Shopify (4.12.2026)

Cererea lui Marius: „vreau să facem un update la pozele din temă, ce sugestii ai?”
Doar propunere – nimic schimbat în temă. Toate pozele propuse există deja în Shopify Files
(ședințele foto, `blog-automation/POZE-SEDINTE-FOTO.md`), au alt text în română, fără AI, fără cost.
Regula „femei și bărbați amestecat, cele noi spre bărbați” (25.11) e respectată.

Starea actuală a primei pagini (tema live „Prime – Wikidata în schemă (1.12)”, 194520121719). Constatări:

| # | Secțiune (index.json) | Acum | Problema | Propunere |
|---|---|---|---|---|
| 1 | Plăcile de categorii (`image-link-blocks`, 6) | packshot-uri pe fundal alb (Nitrox, fiolă Energy, Daily Vitamin, shaker, EAA, Pure) | singurele poze albe într-o pagină neagră; arată a catalog, nu a brand | poze din ședințe: Pre-workout → `sedinta-foto-sala-nitrox-3d-1`; Shot-uri → `sedinta-foto-plaja-energy-pump-shot-1`; Vitamine → `sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-1`; Accesorii → `sedinta-foto-sala-shaker-prime-5`; Aminoacizi → `sedinta-foto-sala-eaa-recovery-aparat-1`; Pudre proteice → `sedinta-foto-sala-sportiv-prime-whey-3` |
| 2 | Placa „AMINOACIZI” | `link_url` gol | placa nu duce nicăieri (bug) | link spre `/collections/aminoacizi` (4 produse) |
| 3 | Slideshow (antet) | 1 slide (sportivul în maiou alb cu Prime Whey); slide 2 dezactivat, gol | o singură imagine, deși prioritatea de vânzare e crema de orez | slide 2 = Creamy Rice (`sedinta-foto-sala-crema-de-orez-4`, orizontală; alta decât cea din „Despre noi”), buton spre crema de orez |
| 4 | Bannerul Combat Pro (`image-with-text-overlay`) | packshot Combat Pro Mango pe alb, pe toată lățimea | poză de produs întinsă ca banner | `sedinta-foto-exterior-combat-pro-1` |
| 5 | Hot-spots („shop the look”) | text Nitrox 3D „cu ingrediente atent dozate conform ultimelor studii” | afirmație neverificabilă (regula de conținut) | textul se reformulează odată cu poza |
| 6 | Grila media (4 poze HILA), înainte/după, colecții 1–3 | poze reale din ședințe | în regulă | rămân |

Ordinea propusă: 2 (bug, un rând) → 1 (cel mai vizibil) → 3 → 4/5. Totul pe o temă copie, verificat
pe desktop și telefon, apoi Marius publică.
