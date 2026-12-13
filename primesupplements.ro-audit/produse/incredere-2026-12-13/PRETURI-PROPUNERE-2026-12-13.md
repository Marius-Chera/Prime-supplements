# Ce putem ieftini dintre Omega-3, Magneziu bisglicinat și D3 + K2 (13.12.2026)

Marius a întrebat: „ce produse ne permitem să le ieftinim din aceste 3, să atragem mai multă lume, cu marja în vedere, ținând cont de codurile sportivilor și de comisionul lor?” **Nu am schimbat niciun preț.**

## Cum am calculat (pe bucată)
- **Costul de achiziție** e ultimul preț din Oblio, fără TVA (din `agenti/RENTABILITATE-COMISION-NOU-2026-11-30.md`): D3 + K2 14,88 lei; Magneziu 21,44 lei; Omega-3 24,43 lei. La Omega-3, comanda nouă din 16.11 e de 4,75 EUR, deci același cost.
- Prețul de pe site include TVA 21 %.
- **Comanda cu cod de sportiv:** clientul are 10 % reducere, iar sportivul ia 10 % comision. Am calculat comisionul pe suma plătită cu TVA, ca să fie cazul cel mai rău.
- Am mai scăzut 2 % pentru încasare (card sau ramburs) și 1,5 lei pentru ambalaj.
- Transportul nu intră în calcul: sub 300 de lei îl plătește clientul, peste 300 se împarte pe tot coșul.

| Produs | Preț | Profit, comandă normală | Profit, comandă cu cod de sportiv |
|---|---|---|---|
| D3 + K2 | **75 (acum)** | 44,10 (71 %) | 31,31 (56 %) |
| | 65 | 36,04 (67 %) | 24,95 (52 %) |
| | **59** | 31,20 (64 %) | 21,13 (48 %) |
| | 55 | 27,97 (62 %) | 18,59 (45 %) |
| Magneziu | **70 (acum)** | 33,51 (58 %) | 21,57 (41 %) |
| | **65** | 29,48 (55 %) | 18,39 (38 %) |
| | 60 | 25,45 (51 %) | 15,21 (34 %) |
| Omega-3 | **69 (acum)** | 29,71 (52 %) | 17,94 (35 %) |
| | 65 | 26,49 (49 %) | 15,40 (32 %) |
| | 59 | 21,65 (44 %) | 11,58 (26 %) |

Prețul sub care pierdem bani la o comandă cu cod de sportiv: D3 + K2 25,8 lei; Magneziu 36,1 lei; Omega-3 40,8 lei.

## Limita B2B (sălile și partenerii)
Partenerii cumpără de la noi cu TVA la: D3 + K2 55,66; Magneziu 62,92; Omega-3 48,40. Prețul recomandat pentru raft e 80 / 90 / 69. **Pe site nu coborâm sub prețul plătit de parteneri.** Dacă ieftinim mult față de prețul de raft, partenerii vând mai greu: trebuie anunțați, iar prețul recomandat ajustat.

## Propunere
1. **D3 + K2: de la 75 la 59 lei.** E cel mai bun candidat.
   - Are costul cel mai mic și marja cea mai mare.
   - La 59 de lei rămân 31 de lei profit, sau 21 de lei cu cod de sportiv (48 %).
   - Prețul pe zi scade la ~0,37 lei, față de 0,61 la Nutriland. Pe pagină putem arăta „0,37 lei pe zi”.
   - Rămâne peste prețul B2B de 55,66 lei.
2. **Magneziu: de la 70 la 65 lei.**
   - Mai jos nu: la 60 de lei am fi sub prețul B2B (62,92).
   - Diferența față de Nutriland (55,20 lei promo, 375 mg magneziu elemental pe zi, 30 de zile) nu se închide din preț. Se închide din formulă sau din pachete.
3. **Omega-3: rămâne la 69, cel mult 65.**
   - Pe zi suntem deja la nivelul Nutriland (0,86 față de 0,88 lei).
   - Pe doză suntem de ~2× mai scumpi pentru că avem 300 mg EPA + DHA pe capsulă, față de 750 mg la ei. Asta se rezolvă cu un Omega-3 mai concentrat, nu din preț.

La toate trei: fără preț tăiat inventat. Dacă prețul scade, „prețul vechi” afișat trebuie să respecte regula celor 30 de zile (cel mai mic preț din ultimele 30 de zile).

## Decizia lui Marius (13.12, seara)
„ieftinește cât consideri, dar să rămânem profitabili și cu cod de sportiv și să atragem publicul de la Nutriland… să tai cu negru prețul actual și să pui prețul nou cu roșu”; „nu te interesează prețul de B2B”.
- **Prețuri noi: 55 lei la toate trei.** Prețul vechi tăiat: 75 (D3 + K2), 70 (Magneziu), 69 (Omega-3).
  - Profit pe bucată la 55 de lei, normal / cu cod de sportiv: D3 + K2 27,97 / 18,59; Magneziu 21,41 / 12,03; Omega-3 18,42 / 9,04 lei. Toate rămân pe profit.
  - Și cu un cod Prime Puncte de 20 %, Omega-3 lasă ~9,5 lei.
- **Pe zi, față de Nutriland:** D3 + K2 0,34 lei la noi, față de 0,61 lei la ei; Omega-3 0,69 lei, față de 0,88 lei. Magneziu 2,12 lei, față de 1,84 lei la ei în promoție și 2,30 lei la preț normal.
- **De ce pe 17.12:** din comenzile Shopify, până pe 15.11 prețurile au fost 60 lei (D3 + K2), 55 lei (Magneziu) și 55 lei (Omega-3); din 16.11 sunt 75 / 70 / 69. Prețul tăiat trebuie să fie cel mai mic preț din ultimele 30 de zile (Omnibus), deci 75 / 70 / 69 tăiat e corect abia din 17.12. Schimbarea e programată în task-ul local `prime-ieftinire-d3-magneziu-omega-17-12` (17.12, 00:05). Task-ul actualizează și rândurile „Cost:” de pe pagini (0,34 și 0,69 lei).
