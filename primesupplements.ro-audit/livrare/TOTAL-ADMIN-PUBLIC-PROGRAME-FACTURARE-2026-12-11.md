# Total Admin public – programele de facturare din România (cercetare 11.12.2026)

Cerut de Marius pe 11.12: „programele de facturare caută cele mai cunoscute pe lângă SmartBill și Oblio și creează infrastructura să se poată conecta foarte ușor de către utilizatori”.

Cercetarea s-a făcut doar citind documentația publică, fără conturi create. Am marcat cu **NEVERIFICAT** tot ce n-am putut confirma dintr-o pagină oficială.

## Concluzia
**Ordinea de integrare**:
1. Oblio (există deja);
2. **SmartBill**;
3. **FGO**;
4. **factureaza.ro**;
5. **Facturis Online**, doar dacă îl cer clienții;
6. **Keez**, doar dacă îl cer clienții.

**Fără API utilizabil** de o aplicație Shopify:
- SAGA și Ciel: sunt programe desktop;
- WinMentor: API-ul lui rulează pe serverul clientului;
- Solo, Contzilla, Bizzcloud, Facturare.Online: n-am găsit documentație publică pentru API.

## Tabel

| # | Program | Clienți (declarați) | Ce lipește magazinul | e-Factura prin API | Plan necesar pentru API |
|---|---|---|---|---|---|
| 1 | SmartBill | 150–165 mii | e-mail + token API + CIF | nu direct (din setările SmartBill, NEVERIFICAT) | Platinum; 700 de documente/lună incluse, apoi 0,017 €/document |
| 2 | FGO | ~170 mii (NEVERIFICAT) | CUI + cheie privată (noi calculăm semnătura) | nu există endpoint (NEVERIFICAT) | GO Premium, 57 lei/lună |
| 3 | Oblio (există deja) | ~150 mii | e-mail + API secret + CIF | **da** | NEVERIFICAT |
| 4 | factureaza.ro | NEVERIFICAT | **o singură cheie API** | **da** | există plan gratuit (50 de cereri); Standard 27,99 lei (5.000 de cereri) |
| 5 | Facturis Online | peste 15 mii | cheie API + utilizator + **parola reală** + CUI | nu | de la 150 lei/an |
| 6 | Keez | NEVERIFICAT | Application ID + Secret + Client EID, **date primite de la un reprezentant Keez** | da | contabilitate de la 69 €/lună |

## Unde găsește utilizatorul cheile (le arătăm în aplicație)
- **SmartBill:** Contul meu → Integrări → API (cloud.smartbill.ro/core/integrari).
  - Autentificare HTTP Basic, cu e-mailul și tokenul. Adresa: `https://ws.smartbill.ro/SBORO/api`.
  - Limita: 30 de cereri la 10 secunde.
  - Nu are mediu de test, deci testăm pe o serie separată.
- **FGO:** Setări → Utilizatori → utilizator API (de acolo vine cheia privată). Seriile se setează în Setări → Serii Documente.
  - Are mediu de test separat: `api-testuat.fgo.ro`.
  - Limita: 1 cerere pe secundă la facturi.
- **factureaza.ro:** Contul meu → Cheie API. Drepturile cheii se pot limita pe zone.
  - API GraphQL, cu un mediu de test public (`sandbox.factureaza.ro/graphql`).
  - Adresa de producție presupusă: `factureaza.ro/graphql` (NEVERIFICAT).
- **Facturis:** Setări → Integrări → API → „Generează Cheia”.
  - Cere și parola contului. E un risc de securitate, pe care îl spunem clar în aplicație.
- **Keez:** datele de acces le dă un reprezentant Keez. Autentificarea e OAuth cu client credentials; tokenul ține 60 de minute.
- **Oblio:** Setări → Date Cont (e-mail + API secret).

## Pe Shopify (concurență)
- SmartBill: aplicația „Make It Easy”, nota 4,6 din 12 recenzii, de la 8,99 $.
- FGO: aplicația WebShopAssist, nota 4,0 din 8 recenzii.
- Facturis: aplicație oficială, nota 5,0 din o singură recenzie.
- Oblio: aplicație oficială din martie 2026, încă fără recenzii.
- Concluzie: piața de pe Shopify e încă deschisă.

## Surse
[SmartBill API](https://api.smartbill.ro/) · [Prețuri SmartBill](https://www.smartbill.ro/preturi) · [FGO API](https://api-testuat.fgo.ro/v1/testing.html) · [Specificații FGO (PDF)](https://api-testuat.fgo.ro/v1/files/specificatii-api-latest.pdf) · [Abonamente FGO](http://www.fgo.ro/abonamente/) · [factureaza.ro API](https://factureaza.ro/documentatie/api) · [Prețuri factureaza.ro](https://factureaza.ro/preturi) · [Facturis API](https://facturis-online.ro/apidoc) · [Keez API](https://app.keez.ro/help/api/content.html) · [Oblio API](https://www.oblio.eu/api)

## Ce s-a construit (11.12)
Pe branch-ul `total-admin-public`: `src/invoicers.ts` (lista programelor, câmpurile de completat, unde găsește utilizatorul fiecare cheie, verificarea conexiunii), `src/connections.ts` (salvarea criptată, comună pentru programele de facturare și curieri) și cardul „Program de facturare” din Setări.

Emiterea efectivă a facturilor prin SmartBill, FGO, factureaza.ro, Facturis și Keez e etapa c. Fiecare se face și se testează pe un cont de test al firmei respective.
