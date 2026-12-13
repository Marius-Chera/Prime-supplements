# Propuneri: pachete, „Winter Arc”, comparator lei/porție (13.12.2026)

Răspuns la punctele 3, 6 și 7 din mesajul lui Marius (13.12). Nimic nu e făcut; fiecare propunere cere „da”.

## A. Pachetele din Reduceri – problemă găsită azi (după ieftinirea la 55 de lei)
Prețuri verificate pe 13.12 (Admin API):

| Pachet | Preț pachet | Produsele separat azi | Diferență | Preț tăiat afișat |
|---|---|---|---|---|
| Duo Magneziu (2 × bisglicinat) | 115 | 2 × 55 = **110** | **pachetul e cu 5 lei MAI SCUMP** | 140 (vechi) |
| Cura de Iarnă (3 × D3 + K2) | 149 | 3 × 55 = 165 | −16 (−10 %) | 225 (vechi) |
| Rutina Zilnică (Omega-3 + Mg + Vit C) | 156 | 55 + 55 + 59 = 169 | −13 (−8 %) | 198 (vechi) |
| Iarnă Complet (D3 + K2 + Mg + NAC) | 163 | 55 + 55 + 59 = 169 | −6 (−4 %) | 204 (vechi) |

Prețul tăiat al acestor pachete arată încă suma prețurilor vechi. Propunere: prețul tăiat devine suma prețurilor de azi, iar prețul pachetului e cu ~10 % sub ea:
- Duo Magneziu: 99 lei (tăiat 110).
- Cura de Iarnă: 149 lei (tăiat 165).
- Rutina Zilnică: 152 lei (tăiat 169).
- Iarnă Complet: 152 lei (tăiat 169).

Rentabilitatea se calculează la aprobare, cu costurile din Oblio.

Pachete cu stoc 0: Starter Forță, Starter Începător, Pre-Workout Power, Daily Fit (toate cu Creapure 500 g, fără stoc din 29.11) și Mix 9 batoane. Propunere: Creapure 500 g înlocuit cu creatina micronizată 300 g, care are stoc.

## B. Pachete noi, pe obiectiv, cu aromă la alegere
Pachetele native Shopify permit alegerea aromei pentru fiecare componentă. Propuneri, cu reducere de 10–12 % și fără comision la afiliați (regula de acum):
1. **Masă musculară:** Emperor Mass 3 kg (aromă la alegere) + creatină micronizată 300 g.
2. **Antrenament seara, fără stimulente:** Nitrox No-Stim + EAA (aromă la alegere).
3. **Începător 2027:** Prime Whey 1 kg (aromă la alegere) + creatină micronizată 300 g + 5 plicuri Prime Whey Go (arome la alegere).
4. **Energie înainte de sală:** Cremă de orez (aromă la alegere) + Combat Pro 2.0 sau Nitrox 3D.

## C. „Winter Arc” (punctul 6)
„Winter Arc” e un trend de pe TikTok și Instagram: câteva luni de disciplină (antrenament, somn, mâncare) până la primăvară. Balkan, MyProtein și GymBeam îl folosesc cu provocări de ianuarie: plan gratuit, postări zilnice și recompense.
Propunere: **„Provocarea Prime Supplements – 30 de zile”, 5 ian – 3 feb 2027:**
- Plan gratuit de antrenament și mese (PDF semnat de Marius Chera ca antrenor, fără promisiuni medicale sau de slăbire).
- Stories zilnice cu sportivii noștri.
- Participanții postează cu un hashtag.
- Recompensa e în **Prime Puncte** (de ex. 500 de puncte la final), nu un cod nou și nu un giveaway.
- E-mail în theMarketer către cei care s-au înscris.

## D. Comparatorul „lei pe porție” (punctul 3: „cum trebuie să facem?”)
Varianta sigură, în doi pași:
1. **Pasul 1 (fără comparație cu alții):** sub preț, pe fiecare pagină de produs: „X porții · Y lei pe porție”, calculat automat din preț și din numărul de porții (metafield `custom.portii`). Modelul e rândul „Cost:” pus azi la D3 + K2 și Omega-3. Se face pe o copie a temei, primești link de previzualizare, iar publicarea o faci tu (e design).
2. **Pasul 2 (comparația):** un rând „Media pieței: Z lei pe porție (produse importate) / W lei (mărci românești)”, fără nume.
   - Mediile vin din prețurile publice adunate și salvate în repo, cu data.
   - Publicitatea comparativă trebuie să fie obiectivă și verificabilă (Legea 158/2008), deci păstrăm sursele și le actualizăm lunar.
   - Recomandare: pasul 1 acum, pasul 2 după o lună, dacă vrei.

## 13.12 – §A FĂCUT (Marius: „Da, corectează”)
Prețurile s-au modificat în Shopify și s-au verificat pe site (`/products/<handle>.js`):
- Duo Magneziu: 99 lei (tăiat 110; era 115 / 140).
- Cura de Iarnă: 149 lei (tăiat 165; era 149 / 225).
- Rutina Zilnică: 152 lei (tăiat 169; era 156 / 198).
- Iarnă Complet: 152 lei (tăiat 169; era 163 / 204).

Toate rămân profitabile: pachetele nu primesc coduri și nu dau comision. Duo Magneziu aduce ~35 de lei net, cu costul din Oblio de 21,44 lei bucata fără TVA.

Pachetele fără stoc (Creapure 500 g) și pachetele noi așteaptă încă „da”.

## 13.12 (noapte) – pachetele fără stoc și pachetele noi: FĂCUTE (Marius: „da”)
8 pachete LIVE (5 în locul celor fără stoc și 3 noi pe obiectiv). Cele 5 vechi au rămas neatinse până la „da” pentru arhivare și redirecturi. Detalii, prețuri și marje: `produse/pachete-2026-12-13/PACHETE-REFACUTE-SI-NOI.md`.
