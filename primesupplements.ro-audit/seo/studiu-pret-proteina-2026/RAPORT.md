# Studiul „Prețul real al proteinei în România 2026”: datele (28.11.2026)

Ideea 1 din `seo/VIZIBILITATE-AI-SITUATIE-SI-12-IDEI-2026-11-28.md`, aleasă de Marius pe 28.11. **Doar date și raport.** Pe site nu s-a schimbat nimic: pagina publică se face după 1.12, doar cu „da” (propunerea e în `PROPUNERE-PAGINA.md`).

Fișiere:
- `date.csv`: datele brute, câte un rând pe produs și gramaj, cu sursa cifrei de proteine și linkul.
- `clasament.csv`: calculul, sortat după lei per 25 g de proteină (separator `;`, se deschide direct în Excel).
- `PREVIZUALIZARE-PAGINA.html`: cum ar arăta articolul (local, nepublicat), generat cu `node scripts/build-previzualizare.mjs`.
- `scripts/`: colectarea (`get.sh`, `ex.js`, `prot.js`) și calculul (`node calc.mjs date.csv clasament.csv calc.json`). Studiul se poate reface în fiecare trimestru cu aceleași reguli.

> **Actualizare 28.11 (după analiza juridică, `AVIZ-JURIDIC.md`):** pentru articolul public, calculul folosește **prețul afișat în ziua comparației** (redus, dacă produsul era la reducere), nu prețul de listă. Așa, Prime Whey 2 kg e pe **locul 8 din 36** (Myprotein 1 kg la Nutriland, la 169 lei, iese sub noi), iar mediana la zer e **7,53 lei**. **Superlativul „cel mai mare procent de proteine” e retras**, pentru că alte arome Prime au 23–24 g într-o porție de 30 g. Cifrele de mai jos sunt calculul inițial, pe prețul de listă.

## Metoda
- **50 de produse** (gramaje) de pudră proteică din zer, de la **12 mărci**, vândute în **7 magazine** din România: Prime Supplements, Genius Nutrition, Pro Nutrition, Vitabolic și Myprotein pe site-ul propriu, plus GymBeam (marca proprie și Optimum Nutrition, PVL, Activlab, Amix) și Nutriland (Optimum Nutrition, Genius, Pro Nutrition, Myprotein, Weider, Ostrovit).
- **Prețul:** cel afișat pe 28.11.2026, prețul întreg. Unde exista o reducere temporară (preț tăiat), am trecut prețul întreg în calcul și prețul redus separat (coloana „reducere_temporara”).
- **Proteina la 100 g:** din tabelul nutrițional publicat pe pagina produsului (prima aromă din tabel). Unde pagina dă doar „X g de proteine într-o porție de Y g”, am calculat X/Y. Unde dă un interval (24,7–26,4 g), am luat mijlocul. Fiecare rând are sursa în coloana „sursa_proteina”.
- **Calcul:** proteina totală din cutie = gramaj × proteina la 100 g; **lei per 25 g de proteină** (aproximativ o porție) = preț / proteina totală × 25; lei per kg de proteină în `clasament.csv`.
- **Respinse** (fără o cifră de proteine verificabilă pe pagină): Vitabolic ISO Ground Zero, Scitec 100% Whey Professional, Dymatize Elite Whey, Kevin Levrone Gold Whey, Body Attack, Hype Supplements, 7Nutrition, Ostrovit 100% Whey 2 kg și altele de la Nutriland, unde tabelul e doar în poză. Am exclus și amestecurile cu creatină sau carbohidrați sub 60 % proteine (GymBeam Anabolic Whey, 50 %) și proteinele din mai multe surse (Genius Protein-X5, F5, Milk-X5).

## Rezultatul pentru Prime Supplements

| Produs | Lei / 25 g proteină | Proteine la 100 g | Loc |
|---|---|---|---|
| **Prime Whey 2 kg** (390 lei) | **5,98** | **81,5 g** | 7 din 36 la proteina din zer; **2 din 23** la mărcile vândute pe site-ul propriu |
| Prime Whey 1 kg (215 lei) | 6,61 | 81,3 g | 12 din 36 |
| **Pure Isolate 2 kg** (510 lei) | **7,33** | 87,0 g | **3 din 12** la izolate; 2 din 9 pe site-ul propriu |
| Prime Whey Go, 15 plicuri × 30 g (150 lei) | 10,16 | 82 g | plicurile costă cu ~70 % mai mult pe gramul de proteină decât tubul de 2 kg |

Mediana studiului: **8,08 lei** per 25 g la proteina din zer și **8,41 lei** la izolate. Prime Whey 2 kg e cu ~26 % sub mediană, iar Pure Isolate cu ~13 % sub.

**Ce putem spune corect (cu data și sursa):**
1. Prime Whey are **cel mai mare procent de proteine dintre cele 36 de concentrate și amestecuri din zer din studiu**: 81,5 g la 100 g. Urmează Pro Nutrition Iso Whey Gold (81,3 g), Amix (80 g), Weider Gold Whey (80 g) și Genius Precise Whey (79,9 g).
2. Dintre mărcile românești vândute pe site-ul propriu, **Prime Whey 2 kg are cel mai mic preț pe gramul de proteină**: 5,98 lei per 25 g, față de Vitabolic 6,61, Genius 8,15–10,59 și Pro Nutrition 8,29–12,06.
3. Față de **Genius**, concurentul principal: Prime Whey 2 kg e cu **~30 % mai ieftin** pe gramul de proteină decât Whey-X5 2 kg (8,49) și cu **~34 %** decât iWhey 2 kg (9,07). Pure Isolate e cu **~12 %** sub Isolate-X5 2 kg (8,36).

## Unde Prime NU iese bine (de spus deschis în pagină)
- **Nu suntem cei mai ieftini din piață.** Mai ieftine pe gramul de proteină: Activlab 100% Whey Premium la GymBeam (4,56), Pro Nutrition Whey Protein la Nutriland (4,98 și 5,36), Ostrovit 700 g la Nutriland (5,20), PVL Mutant Whey (5,32, dar doar 60 % proteine) și GymBeam True Whey 2,5 kg (5,94, practic la egalitate cu noi).
- **La izolate, Pro Nutrition WPI 2 kg la Nutriland** (404 lei, 90,4 g proteine) costă **5,59 lei** per 25 g, cu ~24 % sub Pure Isolate. GymBeam Pure IsoWhey 2,5 kg (7,14) e și el puțin sub noi.
- **Prime Whey Go** (plicuri) e scump pe gramul de proteină (10,16). E normal pentru plicuri, dar trebuie spus ca atare: plătești pentru comoditate.
- **Prime Whey 1 kg** (6,61) e la mijlocul primei jumătăți, nu în top 5.

## Lucruri neașteptate (bune pentru presă și AI)
- **Aceeași marcă costă foarte diferit în funcție de magazin.** Pro Nutrition Whey Protein 1 kg: 369 lei pe pronutrition.ro și 164 lei la Nutriland (−56 %; aromele diferă, deci poate fi alt lot sau o rețetă mai veche). Genius iWhey 900 g: 286 lei pe site-ul Genius și 171 lei la Nutriland (−40 %). ON Gold Standard Isolate 930 g: 328,90 lei la GymBeam și 275 lei la Nutriland.
- **Procentul de proteine variază de la 60 % la 90 %.** Diferența contează mai mult decât prețul pe cutie: un tub de 2 kg cu 60 % proteine are cu 430 g mai puțină proteină decât unul cu 81,5 %.
- **Tubul mare aproape mereu câștigă:** la Prime, 2 kg costă cu ~10 % mai puțin pe gramul de proteină decât 1 kg; la Genius Whey-X5, cu ~14 %; la Pro Nutrition, cu ~14 % (2 kg față de 1 kg).

## Limitele (de trecut în pagină)
- Prețurile sunt din **28.11.2026, săptămâna de Black Friday**. Unde reducerea se vedea ca preț tăiat, am folosit prețul întreg. Pe pronutrition.ro rula și o promoție „Gift Drop: 1+1, 2+1 și cadouri la o selecție de produse”, care nu e inclusă. Myprotein are reduceri aproape permanente față de prețul de listă (183,14 lei în loc de 333 lei pe 28.11); în calcul e prețul de listă, iar prețul zilei e în coloana separată (7,57 lei per 25 g).
- Cifrele de proteine sunt **cele declarate de producători**, nu analize de laborator făcute de noi. Pentru 10 rânduri de la Nutriland, cifra vine de pe site-ul mărcii sau de la GymBeam, pentru același produs (sursa e scrisă la fiecare).
- La Genius, proteina e calculată din porția declarată (interval), nu dintr-un tabel la 100 g. La Isolate-X5, iWhey și iWhey Isolate, mărimea porției e dedusă din „2000 g / 60 (61) de porții”.
- Nu am inclus livrarea (de obicei gratuită peste un prag, diferit de la magazin la magazin).
- Lipsesc magazinele care nu au putut fi citite automat: ostrovit.com/ro (alt meniu), hyperfit.ro (blocat), bigprotein.ro (WordPress, necitit încă), transylvanianutrition.ro (nu răspunde), eMAG. La reluarea din martie 2027 le adăugăm.

## Ce urmează
1. Marius decide dacă și când facem pagina publică (propunerea: `PROPUNERE-PAGINA.md`, după 1.12).
2. Înainte de publicare: verificarea finală a prețurilor (în ziua publicării, nu din 28.11) și o privire juridică pe comparație (publicitatea comparativă e permisă în UE doar dacă e obiectivă, verificabilă și nu denigrează: Directiva 2006/114/CE).
3. Reluare trimestrială: martie, iunie, septembrie, decembrie, cu aceleași scripturi.
