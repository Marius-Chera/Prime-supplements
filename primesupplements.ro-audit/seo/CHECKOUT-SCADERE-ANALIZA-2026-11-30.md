# De ce părea că scade checkout-ul (30.11.2026, doar citire)

Cererea lui Marius: „Da, analizează”. Pornește de la auditul pe 5 piloni (`seo/AUDIT-5-PILONI-SEO-GEO-AIO-AEO-SXO-2026-11-30.md`), unde pe ultimele 30 de zile doar 43 % din sesiunile ajunse la checkout terminau comanda, față de 54,7 % pe 16.10.

Surse: Shopify Analytics (sesiuni, pe săptămâni, zile, surse, țară și dispozitiv), checkout-urile abandonate din Admin API (doar citire) și JURNAL. Nimic nu a fost modificat.

## Concluzia
**Checkout-ul nu are o problemă acum.** Scăderea a venit din perioada de **Black Friday (30.10–15.11)**, cu vârful în 30.10–8.11. Atunci mult mai mulți vizitatori au intrat în checkout ca să vadă prețul final și transportul, fără să cumpere. Numărul de comenzi a rămas normal; a crescut doar numărul celor care „se uită”. După Black Friday, procentul e **mai bun decât înainte**: 59–63 %, față de 50–57 % în septembrie–octombrie.

## Pe săptămâni (sesiuni ajunse la checkout → comenzi)

| Săptămâna | La checkout | Comenzi | Finalizat |
|---|---|---|---|
| 31.08 | 173 | 97 | 56 % |
| 07.09 | 211 | 106 | 50 % |
| 14.09 | 177 | 96 | 54 % |
| 21.09 | 129 | 71 | 55 % |
| 28.09 | 322 | 177 | 55 % |
| 05.10 | 243 | 129 | 53 % |
| 12.10 | 298 | 171 | 57 % |
| 19.10 | 210 | 108 | 51 % |
| **26.10** | **389** | 118 | **30 %** |
| **02.11** | **451** | 146 | **32 %** |
| 09.11 | 350 | 159 | 45 % |
| 16.11 | 138 | 81 | **59 %** |
| 23.11 | 140 | 88 | **63 %** |

## Ce arată datele
- **Vârful a început exact pe 30.10,** ziua în care s-a publicat tema „Prime – BLACK FRIDAY”. Pe 30.10 au intrat în checkout 136 de sesiuni și au cumpărat 23. Înainte erau 20–45 de sesiuni pe zi la checkout. Nivelul a rămas ridicat (55–84 pe zi) până pe 8.11.
- **Toate sursele au scăzut la fel** în 26.10–8.11: direct 31 %, Google 31 %, Instagram 26 %. Deci nu a fost o reclamă anume sau un bot dintr-o singură sursă. Aproape totul vine din România, de pe mobil (738 din 838 de sesiuni la checkout).
- **Pe 30.10 doar 12 checkout-uri abandonate au avut e-mail sau telefon,** din ~113 sesiuni care au ajuns la checkout fără să cumpere. Ceilalți au văzut prețul final și au plecat fără să lase datele. Cele mai multe coșuri abandonate erau Prime Whey 2 kg la 332,1 lei (prețul redus) și pachetele.
- **De pe 15.11 plata cu cardul merge prin Shopify Payments, cu Apple Pay și Google Pay,** în loc de redirecționarea Netopia. În 16–29.11 au fost 69 de plăți cu cardul, 22.902 lei. Revenirea la 59–63 % coincide cu sfârșitul Black Friday și cu schimbarea plății. Din aceste date nu putem separa cât vine din fiecare.

## Checkout-uri abandonate acum (16–29.11, cu date de contact)
- **26 de checkout-uri, ~10.900 lei.** Două sunt mari: 3.103,5 lei (27.11) și 1.629,9 lei (18.11). Merită văzut dacă sunt clienți en-gros, care ar trebui trimiși la agentul B2B.
- Fluxul de e-mail „Cart abandonment 2026” (theMarketer) e pornit din 21.10.

## Ce propun (toate doar cu „da”)
1. **Nimic de reparat la checkout.** Auditul SXO e corectat: nota trece de la 68 la 72.
2. **Pentru Black Friday 2027 și orice campanie mare:** ne așteptăm la mulți vizitatori care intră în checkout doar ca să vadă prețul. Ce putem face:
   - prețul final și transportul să fie clare din coș (bara de livrare gratuită și estimarea livrării există deja, din 15.11);
   - în campanie, fluxul de coș abandonat să aibă un al doilea e-mail mai rapid.
3. **Cele 2 coșuri mari abandonate (3.103,5 și 1.629,9 lei):** Marius poate verifica în Shopify → Comenzi → Checkout-uri abandonate cine sunt. Dacă sunt firme, le contactează agentul B2B. Nu notăm nume în repo.
4. **Raportarea conversiei:** pe viitor comparăm doar perioade fără campanii sau trecem campania separat. Media pe 30 de zile care include Black Friday induce în eroare.
