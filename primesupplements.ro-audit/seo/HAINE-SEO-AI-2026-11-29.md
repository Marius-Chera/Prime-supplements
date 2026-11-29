# Haine de sală: SEO și motoare AI la 100/100 (29.11.2026)

Cererea lui Marius: „refa toate descrierile si textele si pentru colectile de haine sa creasca scoru SEO la 100/100 cand vine vorba de haine de sala”, apoi „descrierile de produs si tot sa fie 100/100 pentru SEO” și „si motoare AI”.

## Măsurătoarea de dinainte
Am folosit aceleași reguli ca Scorul Prime (`prime-indexare/src/m/onpage.ts`), pe toate cele 108 produse din colecția „Haine de sală” și pe cele 2 colecții de haine.
- **6 produse picau:** textul avea sub 150 de cuvinte. Erau pantalonii MNX Hammer 3.0 Light (alb, negru), Hammer 2.0 (alb, negru) și hanoracele MNX Original (roșu, negru). Textul fusese lipit dintr-un chat AI, cu HTML stricat și titluri în engleză.
- Restul de 102 produse și ambele colecții treceau toate verificările.
- **Pentru motoarele AI lipseau pe toate cele 108 produse** „Pentru cine este” și întrebările frecvente (FAQPage).
- Cele 6 produse MNX de mai sus aveau marca „Prime Supplements” în loc de MNX. Din cauza asta, în schema Google apăreau cu Brand greșit și nu primeau linia „Distribuitor oficial MNX”.

## Ce s-a schimbat (LIVE, din date, fără temă)
1. **10 produse rescrise complet.** Cele 6 de mai sus plus cele 4 tricouri oversized Prime vechi (turcoaz, galben pastel, roz pastel, burgundy), care aveau text de marketing fără structură. La fiecare s-au refăcut:
   - titlul în română, de exemplu „Pantaloni reiați MNX Hammer 2.0 – negri” (handle-ul a rămas același);
   - tipul de produs și marca (MNX la cele 6);
   - titlul SEO (≤ 65 de caractere) și meta descrierea (110–170);
   - descrierea: 3 paragrafe, „Beneficii cheie”, „Material”, „Detalii produs”, cu legături interne;
   - taburile `despre_produs`, `beneficii_cheie`, `detalii_produs` și `ingrediente`;
   - textul alternativ pe 35 de poze (neutru, „… – poza N”, pentru că pozele nu au fost văzute).
   Am folosit doar date din descrierile vechi și din variante.
2. **Toate cele 108 produse au primit `custom.pentru_cine` și `custom.faq_produs`,** cu 3–5 întrebări generate din datele reale ale fiecărui produs:
   - mărimi, plus modelul din poze când e cunoscut, croiala oversized și contracția de 5%;
   - materialul și greutatea;
   - instrucțiunile de spălare;
   - la MNX, „Este un produs MNX original?” (distribuitor oficial);
   - retur în 14 zile, cu link spre politica de retur.
   Tema le afișează deja: secțiunile „Pentru cine este” și „Întrebări frecvente”, plus schema FAQPage.
3. **Colecția „Haine de sală” (`echipament-sala`):**
   - descriere nouă: „Haine de sală pentru bărbați…”, cu distribuitorul oficial MNX;
   - SEO: „Haine de sală bărbați – tricouri, maiouri | Prime Supplements”, plus meta nouă;
   - alt text pe imagine;
   - `seo_text` cu ce găsești în colecție, cum alegi materialul și 4 întrebări frecvente, cu legături spre haine-mnx, accesorii, proteine și creatină.

## Verificare
- Toate valorile s-au citit înapoi din Shopify și s-au comparat cu fișierul generat: **0 diferențe** la 108 produse. La prima trecere au apărut 4 diferențe, din cauza erorilor de copiere în încărcarea pe tranșe; le-am corectat și am verificat din nou.
- Pe site, cu regulile Scorului Prime: cele 6 produse care picau, 3 exemple și ambele colecții au **0 verificări picate**; FAQ și „Pentru cine” sunt prezente, cu FAQPage valid.
- Exemplu: `/products/mnx-hoodie-original-red` are H1 nou, Brand = MNX, linia „Distribuitor oficial MNX în România” și FAQPage cu 5 întrebări.

## Rămase, de decis de Marius
- În temă, tab-ul se numește „Ingrediente” și la haine; ar trebui să fie „Material”. E o schimbare de temă, pe o copie, iar publicarea o face Marius. Descrierile celor 98 de produse nerescrise au tot titlul de secțiune „Ingrediente”.
- La câteva produse Prime, rândul „Brand” spune „Prime Supplements (colecția Prime by MNX Sportswear)”. Asta poate intra în conflict cu regula „fără furnizor sau fabrică pe site”. Nu am schimbat nimic: decide Marius dacă rămâne.
- Unele titluri vechi scriu „raiați” în loc de „reiați” (de exemplu „Pantaloni scurți raiați MNX Hammer 3.0”).

Fișiere: `backups/haine-seo-ai-2026-11-29/` (starea de dinainte: `inainte-108-produse.json`; generatorul: `genereaza.mjs` + `rescrieri.mjs`; ce s-a trimis: `bulk.jsonl`; colecția: `col.mjs`; auditul: `audit.mjs`).

## Actualizare 29.11
- Tab-ul „Material” la haine e făcut în tema copie `194501050743`, verificat în previzualizare; o publică Marius.
- „Prime by MNX Sportswear” rămâne: decizia lui Marius, e colecția proprie făcută la MNX.
