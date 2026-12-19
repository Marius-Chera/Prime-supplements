# Audit produse – continuarea din 19.12.2026

Marius: „fixam ce mai e de fixat”. Tot ce e aici e live și verificat pe site, în afară de punctele marcate „de decis”.

## Făcut
1. **Water Out 120 capsule:** descrierea (`descriptionHtml` + `custom.despre_produs`) trimitea încă spre colecția „Arzătoare de grăsimi”, din care produsul a ieșit pe 19.12. Acum trimite spre „Suplimente de sală”. Scor oficial: SEO 100 / AI 100.
2. **Pachetul Duo Thermo Core + Water Out** (activ, 195 lei). Trei greșeli față de etichete:
   - Water Out era descris cu „urzică, păpădie și sparanghel”. Urzica e doar în tinctura de 500 ml; capsulele au 8 plante: păpădie, mesteacăn, sparanghel, ceai verde și altele.
   - Thermo Core era descris cu „capsaicină”, pe care eticheta n-o are. Are L-carnitină, ceai verde cu cafeină și sinefrină.
   - La întrebarea „Pot lua Thermo Core și Water Out în aceeași zi?” răspunsul era vag, deși ambele etichete spun să nu fie luate în aceeași zi cu alte produse cu ceai verde, cafeină sau sinefrină. Răspunsul e acum „Nu … le folosești în zile diferite”; aceeași frază e și la „Mod de utilizare”. Schema FAQPage a preluat-o.
   - Tot aici: meta description fără urzică, „Prime” singur → „Prime Supplements”. Scor: SEO 100 / AI 100.
3. **Colecția „Arzătoare de grăsimi”:** Water Out scos din descriere, din textul-ghid (`custom.seo_text`), din titlul SEO și din meta description. Acum titlul are 65 de caractere, iar descrierea 155. Titlul și descrierea au fost trimise împreună.
   - Linkul „funcționează arzătoarele de grăsimi?” trimitea printr-un 301 și a fost înlocuit cu adresa finală: efecte secundare și contraindicații.
   - Articolele-ghid (`custom.hub_articles`): 3 din 6 erau adrese cu 301 și nu apăreau pe pagină (`arzatoarele-de-grasimi-functioneaza`, `l-carnitina-pentru-slabit-pareri`, `cand-se-iau-diureticele-naturale` → Water Out 500 ml). A ieșit și articolul despre ceaiul diuretic. Au rămas 5 articole care răspund cu 200.
4. **Pagina `/pages/ghid-arzatoare-de-grasimi`:** fraza „Toată gama este în arzătoare de grăsimi” a fost înlocuită cu colecțiile reale, cu Water Out trecut separat.
5. **Imaginile sub 800 px (3 din 4):** au fost refăcute la rezoluție dublă, cu același conținut și același aspect, și înlocuite pe loc (`fileUpdate`: același ID, aceeași poziție, același text alternativ). Pe live au `?v=1797681767`.
   - Tabelul Water Out: 487×914 → **974×1861**. Zecimalele sunt acum cu virgulă, iar nota VNR, care lipsea, a fost adăugată.
   - Tabelul Nitrox 3D: 733×958 → **1466×1833**. Corectat „Ciancobalamină” → „Cianocobalamină (vitamina B12)” și „mcg” → „µg”. Zincul a rămas 40 mg, cum scrie pe etichetă (subiectul e deja deschis în DE-FACUT).
   - Ghidul de mărimi al maioului alb: 1092×467 → **2184×850**. Avea pe imagine asteriscuri de formatare vizibile („\*\*Dimensiune\*\*”); acum nu le mai are.
   - Scriptul e în `tabele/build-tabele.mjs` (Chrome headless, scara 2), iar tăierea marginii e în `tabele/taie.ps1`. Imaginile vechi sunt în `D:\Prime Supplements\backup-poze-magazin-2026-12-19\`.
6. **NAC 80 capsule:** categoria e acum „Amino Acids > Single Amino Acid Supplements”, în loc de categoria generală. Q10 și nattokinaza rămân pe „Vitamins & Supplements”, pentru că Shopify nu are o categorie mai exactă pentru ele.
7. **Recenzii:** verificate pe fluxul public Judge.me. Niciun răspuns nu e publicat încă, iar cele 2 recenzii noi din 17.12 nu cer răspuns. Textele pentru extensie (3 corecturi + 9 răspunsuri) sunt în `recenzii/14-TEXT-EXTENSIE-RECENZII-2026-12-19.md`.

## De decis (Marius)
- **Tabelul Prime Whey de pe produsul de 1 kg** (`prime_whey.jpg`, 1277×790, a patra imagine sub 800 px):
  - scrie „Porții pe flacon: 15”, deși tubul are 33;
  - valorile sunt generale (81,5 g proteine, față de 81,3 g pe eticheta Blueberry Vanilla);
  - profilul de aminoacizi se oprește la leucină.
  Produsul are deja fotografiile etichetei reale la 2000 px (lateral cu valori și aminoacizi, spate). **Scos din galerie pe 19.12** (Marius: „Da, scoate-l”), cu `fileUpdate` + `referencesToRemove`. Fișierul rămâne în Files, iar copia e în `D:\Prime Supplements\backup-poze-magazin-2026-12-19\prime_whey.jpg`. Verificat live; scor 100/100.
- **Pachetul Duo Thermo Core + Water Out** e acum corect, dar ideea lui (două produse care nu se iau în aceeași zi) rămâne la decizia ta: îl păstrezi așa sau îl scoți după Christmas Sale.

## Copii de siguranță
`backup/`: textele vechi, pentru revenire. `texte-noi.mjs` construiește textele noi din ele, iar `texte-noi.json` e rezultatul.
