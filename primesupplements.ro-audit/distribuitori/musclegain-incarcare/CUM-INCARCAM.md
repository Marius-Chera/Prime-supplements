# Încărcarea produselor Prime Supplements pe MuscleGain / KiwiGym – ghid pentru întâlnire (17.12.2026)

Cerut de Marius pe 17.12.2026 („Da, pregătește-l”), după auditul din `../MUSCLEGAIN-KIWIGYM-AUDIT-2026-12-17.md`.

## Ce ai în pachet
Pe calculator, în `D:\Prime Supplements\MuscleGain-incarcare-2026-12\` (copiezi tot folderul pe stick sau pe laptopul tău):
- `PRIME-PENTRU-MUSCLEGAIN-2026-12-17.xlsx`, Excelul pentru manager. Are 6 foi:
  - Citește-mă
  - Produse
  - Arome-EAN
  - Corecturi fise existente
  - Texte
  - Valori nutritionale
- **61 de foldere** `NN-produs/`, fiecare cu:
  - `fisa.txt`: toate câmpurile, în ordinea formularului lor;
  - `1.jpg`–`5.jpg`: poze JPEG de 1600 px, unde `1.jpg` e poza principală; în total 271 de poze.
- În repo:
  - `date/pachet-musclegain.json` are tot conținutul, structurat pentru Claude în Chrome sau pentru un import.
  - `build-pachet.mjs` și `build-excel.py` refac pachetul dintr-un `products.json` proaspăt.

**31 de produse noi și 30 de corecturi.** Ordinea din pachet e și ordinea de lucru:
1. Prime Whey 2 kg și 1 kg.
2. Prime Creamy Rice: 7 arome, câte o fișă pe aromă.
3. Creatina micronizată.
4. Vitamina D3+K2 și magneziul bisglicinat.
5. Cluster Bomb, Nitrox No-Stim și Creatine Ready To Go.
6. Prime Health (ashwagandha, bergamot, silimarină, spirulină, scorțișoară), tincturile, unturile și restul.
7. Corecturile: Pure Isolate, Emperor Mass, EAA, Energy Pump, Combat Pro 2.0, Water Out și celelalte.

## Ce corectăm la fișele lor
| Fișa lor | Ce e greșit |
|---|---|
| 5411 ENERGY PUMP SHOT 20ML | fiola are 25 ml |
| 5545 WATER OUT 40 SERVIRI | e Water Out 120 de capsule |
| 5575 COMBAT PRO 20 660G | numele corect e Combat Pro 2.0 660 g |
| 5574 Chromium și 5577 Fiber | dubluri epuizate, de șters (doar dacă managerul vrea) |
| 5316 Pure Isolate | puncte vechi neconforme: „100% pur”, „fără lactoză”, „cea mai pură de pe planetă” |
| 5410 Prime Delicious Bar | se pun cele 4 arome ale noastre pe fișa existentă |
| toate | textele vechi se înlocuiesc cu cele din pachet (doar mențiuni UE autorizate) |

Nota 0/5 („ratingValue 0,00”) din schema lor e o problemă a platformei lor, nu a fișelor. O spui doar ca sfat.

## De verificat înainte (la noi, nu la ei)
- **EAN-uri cu cifra de control greșită**, pe care nu le dai până nu le verifici în Oblio sau pe ambalaj:
  - Unt de caju 600 g: `6427616427536`, probabil o greșeală de tastare față de `642176…`;
  - Prime Whey Go, cutia de 15 bucăți, Chocolate Coconut: `642176606347` (12 cifre);
  - Prime Whey Go, cutia de 15 bucăți, Toffee Chocolate: `642176606343` (12 cifre).

  Nu le-am schimbat în Shopify (regula: doar raportez).
- **Fără stoc la noi acum:**
  - Coenzima Q10;
  - baton căpșuni;
  - baton ciocolată și fructe de pădure;
  - unt de caju.

  Le încarci, dar spune-i managerului că nu vin în prima comandă.

## Cum lucrăm la întâlnire (cu Claude în Chrome, pe laptopul tău)
1. Managerul se loghează el în admin. Eu nu scriu niciodată parola.
2. Facem **un singur produs de test** (Prime Whey 2 kg). Managerul se uită la el pe site și abia apoi mergem mai departe.
3. Pozele le urci tu din folder, sau eu cu upload pe câmpul de fișier, din același folder.
4. Fac doar ce cere managerul: fără prețuri schimbate fără el, fără produse ale altor mărci, fără setări.
5. După fiecare 5 produse, verificăm pagina publică.

Text de lipit în extensia Claude in Chrome, pe laptop, după ce managerul s-a logat:

```
Sunt în adminul magazinului musclegain.ro, cu acordul managerului lor, și încărcăm produsele Prime Supplements.
Pachetul e în folderul "MuscleGain-incarcare-2026-12" (Excel PRIME-PENTRU-MUSCLEGAIN-2026-12-17.xlsx + câte un folder NN-produs cu fisa.txt și pozele 1.jpg-5.jpg).
Reguli: nu introduce parole; nu șterge și nu modifica nimic în afara produselor Prime Supplements; prețul îl confirmă managerul la fiecare produs; nu apăsa „Salvează” până nu-ți spun „da” la primul produs.
Pas 1: deschide formularul de produs nou, completează din 01-prime-whey-2000g/fisa.txt: nume, marcă Prime Supplements, categorie PROTEIN → tip WHEY PROTEIN CONCENTRATE, mărime 2 KG, aromele cu EAN-urile lor, punctele scurte, ingredientele, tabelul nutrițional, descrierea, detaliile, SEO, apoi pozele 1-5. Arată-mi formularul completat înainte de salvare.
```

## Dacă au import (CSV/Excel)
Foaia „Arome-EAN” plus foaia „Texte” acoperă câmpurile lor:
- nume, mărime, aromă, EAN, preț;
- `allFacts`: puncte scurte, ingrediente, tabel;
- SEO;
- poze 1–5.

Dacă managerul arată un model de fișier de import, refacem pachetul pe coloanele lor din `pachet-musclegain.json`, în câteva minute.

## Ce nu dăm
- Niciun nume de fabrică sau furnizor (la „Produs pentru” apare doar firma noastră).
- Niciun preț de achiziție, nici date din Oblio.
- Pachetele din Reduceri, hainele, shakerele și cardul cadou.
