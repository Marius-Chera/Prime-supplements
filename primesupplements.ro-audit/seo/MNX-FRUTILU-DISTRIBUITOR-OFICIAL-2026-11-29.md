# MNX și Frutilu – „distribuitor oficial în România” (29.11.2026)

Cerere: colecția de haine MNX și băuturile Frutilu mai vizibile pe site, cu mențiunea clară că Prime Supplements e distribuitorul oficial în România al celor două mărci, plus partea de SEO care vine din legătura cu un brand internațional.

## 1. Ce s-a discutat sau făcut deja (din repo)

- **25.10 (audit SEO, SXO-03) și planul de după Black Friday, pasul „marca”:** rezumatul AI Google numea Prime Supplements „brand relativ nou” și **lega marca de haine (MNX)**. Ținta stabilită atunci: la „prime supplements pareri” să nu mai apară MNX în prim-plan. Mențiunea „distribuitor oficial MNX” ajută aici, dacă e formulată ca relație între două mărci separate: Prime Supplements e brandul român de suplimente, iar MNX e o marcă distribuită de noi.
- **16.11 (`seo/DEZAMBIGUIZARE-NUME-2026-11-16.md`):** schema Organization are `disambiguatingDescription` (fără PRIME Hydration sau QNT). Descrierea pomenește deja „echipament de sală MNX”.
- **Produsele MNX fără titlu SEO sau meta (6 în audit):** rezolvat. Azi toate cele 87 de produse MNX active au titlu SEO, meta și tip de produs.
- **2 produse MNX „accesate, neindexate”** (`mnx-golden-era-cotton-shorts-rosewood`, `mnx-shorts-golden-era-2-0-red`, text subțire): GSC 9.11 și 23.11, încă deschis (pasul 9 din plan).
- **Frutilu, 28.11 (`seo/PRODUSE-COLECTII-2026-11-28.md`):** FAQ pe toate cele 19 produse. Regula e „fără zahăr adăugat”, nu „fără zahăr”.
- **Regulă:** fără haine MNX în kiturile afiliaților (nu se schimbă).
- **GSC 23.11:** „mnx” 11 clicuri, 68 de afișări, CTR 16 %, poziția 2,6. Termenul aduce deja trafic.
- Nicio pagină de pe site nu spune „distribuitor oficial” (0 din 87 de produse MNX, 0 Frutilu, 0 colecții).

## 2. Starea live (verificată 29.11 prin Admin API, tema `194500821367`)

| Ce | MNX | Frutilu |
|---|---|---|
| Colecție | `/collections/haine-mnx`, 93 de produse, șablon `collection.haine-mnx` | `/collections/bauturi`, 19 produse, titlul „Băuturi” (fără numele mărcii în H1) |
| Text colecție | listă de modele, fără marcă sau țară, fără distribuitor, fără link oficial | spune „fără zahăr” și „0 calorii” (în conflict cu regula din 28.11) |
| Imagine colecție | fără alt text | fără alt text |
| Meniu | Îmbrăcăminte → Haine MNX (sub-meniu); lipsește din „Shop” | „Băuturi” în Shop |
| Homepage | secțiunea 3: „NOU - Haine MNX” (6 produse) | lipsește |
| Schema Product | `brand: {Brand, name: "MNX"}`, fără `url`/`sameAs` | la fel, `name: "Frutilu"` |
| Ciudățenie | pe pagina colecției MNX apare un bloc promo „Nitrox NO-STIM” | – |
| Meta produse | ok | Almond, Apricot, Chocolate etc. spun „fără zahăr” în meta |

Site-uri oficiale: **MNX Sportswear** – https://mnxsportswear.com (Slovenia; furnizorul nostru e ARBOS d.o.o.). **Frutilu** – https://frutilu.com (Frutilu d.o.o., Medvode, Slovenia).

## 3. Propunere

### A. Din date (Admin API, fără temă) – live imediat după „da”

1. **Colecția MNX:** H1 „Haine MNX”, cu handle-ul păstrat. Text nou: paragraf de deschidere „Prime Supplements este distribuitorul oficial MNX Sportswear în România”, cu link spre mnxsportswear.com. Apoi liniile (Hammer, Golden Era, Extra, Edge, X-Force, Industrial), mărimi și îngrijire, legături interne (tricouri Prime, accesorii, Prime Whey, creatină) și un FAQ de 4 întrebări (sunt originale? cine distribuie MNX în România? mărimi? livrare și retur?). SEO: „Haine MNX România – distribuitor oficial | Prime Supplements”, plus meta cu „MNX România” și „MNX Sportswear”. Alt text pe imagine.
2. **Colecția Frutilu:** titlu (H1) „Băuturi Frutilu”, handle-ul `bauturi` rămâne. Text cu „distribuitor oficial Frutilu în România”, link spre frutilu.com și corectura „fără zahăr adăugat”. Scot „0 calorii” dacă nu e pe etichetă. SEO: „Frutilu România – băuturi instant fără zahăr adăugat | Prime Supplements”. Alt text.
3. **Meta pe cele 19 produse Frutilu:** „fără zahăr” devine „fără zahăr adăugat”. Titlul și descrierea se trimit împreună (regula Shopify).
4. **Meniu:** în „Shop” se adaugă „Haine MNX”, iar „Băuturi” devine „Băuturi Frutilu”.
5. **Despre noi:** un paragraf „Distribuitor oficial în România pentru MNX Sportswear și Frutilu”, cu linkuri spre cele două colecții.
6. **Cele 2 produse MNX neindexate:** text propriu, ca să nu mai fie aproape identice.

### B. Pe o copie a temei live (themeDuplicate + themeFilesUpsert; publică Marius)

1. **Schema:** entități `Brand` cu `@id` stabil (`/#brand-mnx`, `/#brand-frutilu`), `url` = site-ul oficial, `sameAs` = site-ul oficial. Produsele MNX și Frutilu trimit la ele. Descrierea Organization primește „distribuitor oficial în România pentru MNX Sportswear și Frutilu”. Pe cele două colecții se adaugă `CollectionPage` cu `about` → Brand.
2. **Pe pagina de produs:** o linie mică sub titlu, doar la produsele MNX și Frutilu: „Distribuitor oficial MNX în România”, cu link spre colecție. Fontul și culorile rămân cele existente. E schimbare de design, deci cere aprobare.
3. **Homepage:** titlul secțiunii „NOU - Haine MNX” devine „Haine MNX – distribuitor oficial în România”. Adaug o secțiune „Băuturi Frutilu” de același tip (featured-collection, fără design nou), după Prime Health.
4. **Pagina colecției MNX:** blocul promo „Nitrox NO-STIM” se scoate sau se înlocuiește cu o poză MNX.

### C. Fără cod, făcute de Marius (cel mai mult contează pentru SEO)

- **Link înapoi de la MNX și Frutilu:** rugăm cele două firme să ne treacă pe site-ul lor la distribuitori sau „where to buy”, cu link spre primesupplements.ro. Un link de pe site-ul oficial al mărcii e cel mai puternic semnal că suntem distribuitorul oficial, pentru Google și pentru AI. Pot pregăti e-mailul în engleză.
- Opțional: confirmarea scrisă de la ei („authorised distributor for Romania”), afișată ca imagine sau PDF pe pagina colecției.

## 4. Cuvinte-cheie țintă

MNX: „haine mnx”, „mnx romania”, „mnx sportswear”, „mnx hammer”, „mnx golden era”, „tricouri mnx”. Frutilu: „frutilu”, „frutilu romania”, „frutilu energy”, „bautura instant fara zahar”, „frutilu cola”.

## 5. De confirmat înainte

- Suntem **distribuitor oficial** (acord sau contract) la ambele mărci, sau doar revânzător? Mențiunea apare în schema, textele și meta. Dacă nu e adevărată, devine afirmație comercială înșelătoare.
- Regula „fără furnizor sau fabrică pe site” rămâne. Pe site apar doar numele mărcilor (MNX, Frutilu) și site-urile lor oficiale. Nu apar ARBOS d.o.o., Frutilu d.o.o. sau adrese din Slovenia. Țara mărcii („marcă din Slovenia”) apare doar dacă Marius vrea.
- Exclusiv în România („singurul distribuitor”) sau doar „distribuitor oficial”?
