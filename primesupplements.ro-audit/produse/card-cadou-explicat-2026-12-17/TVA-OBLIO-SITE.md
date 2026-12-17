# Card cadou: TVA-ul, Oblio și site-ul (propunere, 17.12.2026)

Marius a întrebat cum facem cardul cadou ca să fie legal cu TVA-ul, în Oblio și pe site.
Valorile cerute de Marius (17.12): de la 100 la 1.000 de lei. Propunere de trepte: 100 / 150 / 200 / 300 / 500 / 750 / 1.000. Ce urmează e propunerea, iar contabila o confirmă înainte de pornire.

## De ce e „voucher cu destinație multiplă”
- În Oblio avem două cote de TVA: **21 %** (Prime Whey, creatină, aminoacizi, pre-workout, capsule, tincturi, accesorii) și **11 %** (cremele de orez și ovăz, unturile, scorțișoara și altele; cota exactă e cea din Oblio).
- Când se vinde cardul nu știm pe ce va fi folosit, deci nu știm nici ce TVA se aplică. Un astfel de card e **voucher cu destinație (scop) multiplă**: Directiva (UE) 2016/1065, aplicată în România din 2019.
- Regula: **vânzarea cardului nu e în sfera TVA.** TVA se colectează când cardul e folosit, pe produsele cumpărate, fiecare cu cota lui.

## Cele 4 momente
| Moment | Pe site (Shopify) | În Oblio / contabilitate |
|---|---|---|
| 1. Se vinde cardul (100–1.000 lei; de ex. 200 lei, plătit cu cardul bancar) | Produs „Card cadou”, fără TVA (Shopify nu pune taxe pe carduri cadou) și fără livrare. | **Fără factură cu TVA.** Banii sunt un avans, nu o vânzare (contabila alege contul, de obicei 419 / 472). Contabila decide documentul: nimic în plus față de plata cu cardul, sau o factură fără TVA cu mențiunea „voucher cu scop multiplu – operațiune în afara sferei TVA”. |
| 2. Se folosește cardul (comandă de 475 lei: 200 card cadou + 275 card bancar) | Codul se pune la plată, iar Shopify îl înregistrează ca plată, nu ca reducere. | **Factură normală pe toată comanda (475 lei)**, cu TVA 21 % / 11 % pe fiecare produs. Încasarea se împarte: 275 lei „Card” și 200 lei „card cadou” (tipul de încasare din Oblio îl alege contabila; se închide cu avansul de la pasul 1). |
| 3. Comandă cu ramburs plătită parțial cu cardul cadou | Clientul mai are de plătit doar diferența. | Factura e tot pe toată comanda, dar **rambursul pe AWB = doar diferența** (275 lei, nu 475). |
| 4. Cardul expiră nefolosit (sau rămâne o parte) | Shopify îl dezactivează singur după 12 luni. | Suma rămasă trece la venituri. Fiind voucher cu scop multiplu nefolosit, nu se colectează TVA; contabila confirmă. |

## Ce trebuie schimbat la noi (găsit în cod, 17.12)
1. **Total Admin – factura** (`prime-expediere/src/calc/invoice.ts`): rândul „Card cadou” ar intra pe factură cu TVA 21 %, pentru că produsul nu are TVA în Shopify și codul pune implicit 21 %. Corect: rândurile de card cadou nu intră pe factură (vezi momentul 1); o comandă doar cu card cadou nu primește factură cu TVA.
2. **Total Admin – încasarea**: acum încasarea „Card” se pune pe toată valoarea facturii. Corect: doar partea plătită cu cardul bancar e „Card”, iar partea plătită cu cardul cadou are tipul ales de contabilă.
3. **Total Admin – AWB** (`calc/awb.ts`): rambursul = totalul comenzii (`currentTotal`). Corect: totalul rămas de plată (`totalOutstanding` din Shopify), altfel clientul plătește de două ori.
4. **Prime Afiliați și Prime Puncte**: nu știu de carduri cadou. Cumpărarea unui card nu trebuie să dea comision sau puncte, ca să nu se plătească de două ori (o dată la card și încă o dată la comanda cu el). Comisionul și punctele rămân pe comanda făcută cu cardul, cum sunt acum.
5. **Site**: o secțiune „Card cadou” în Termeni și condiții:
   - valabil 12 luni;
   - nu se schimbă în bani;
   - se poate folosi în mai multe comenzi;
   - nu se poate cumpăra un card cadou cu alt card cadou;
   - retragerea în 14 zile se aplică doar dacă cardul nu a fost folosit.
   Plus căsuțele pentru destinatar pe pagina produsului (doar cu aprobarea designului).

## Întrebări pentru contabilă (de trimis de Marius)
1. Vânzarea cardului cadou (voucher cu scop multiplu, folosibil pe produse cu TVA 21 % și 11 %): ce document emitem în Oblio, dacă emitem, și pe ce cont îl ținem până la folosire?
2. La folosire facturăm toată comanda cu TVA pe produse. Ce tip de încasare punem în Oblio pentru partea plătită cu cardul cadou, ca să se închidă cu avansul?
3. Ce facem cu suma rămasă la expirare: venit fără TVA?

Surse: KPMG România, „Reglementarea tratamentului TVA aplicat cupoanelor valorice” (2019); infotva.manager.ro, „Voucher în scop multiplu – ce documente se emit la vânzarea produselor”.

## Recomandarea lui Claude la cele 3 întrebări (17.12, cerută de Marius; contabila se schimbă din ianuarie)
Nu e părere de contabil autorizat; noua contabilă o confirmă la preluare. E varianta cea mai simplă care respectă regula voucherelor cu scop multiplu.

1. **La vânzarea cardului: nicio factură în Oblio.** Vânzarea nu e livrare, deci nu există obligația de factură. **Fără „factură de avans”**: în România avansul pentru bunuri se facturează cu TVA, ceea ce aici ar fi greșit. Dovada încasării e comanda Shopify și plata Shopify Payments din extras. În contabilitate suma intră ca datorie față de client (de obicei 419 „Clienți – creditori”), nu ca venit.
2. **La folosire:** factura normală pe toată comanda, cu TVA pe produse. În Oblio, partea plătită cu cardul bancar e încasare „Card”, iar partea plătită cu cardul cadou e încasare de alt tip, cu mențiunea „Card cadou ••••XXXX, comanda #…”. Tipul exact se verifică în formularul de încasare din Oblio la implementare. Contabila compensează lunar 419 cu clientul. Așa factura nu rămâne „neîncasată” în Oblio și în Total Admin.
3. **La expirare:** soldul rămas trece la „alte venituri” (de obicei 7588), fără TVA (nu s-a livrat nimic), dar cu impozitul pe venit/profit.

**Ce leagă totul: raportul lunar „Carduri cadou” în Total Admin** (din Shopify), trimis contabilei la închiderea lunii:
- carduri vândute: data, comanda, suma;
- carduri folosite: data, comanda, factura Oblio, suma;
- carduri expirate: soldul rămas;
- soldul total la final de lună (= soldul contului 419 pentru carduri).

**Atenție dacă pornim în decembrie:** contabila actuală închide decembrie. Fără raport, plățile cu cardul cadou din extras pot fi trecute ca vânzări cu TVA. Deci raportul pe decembrie ajunge la cine închide decembrie.

## Implementat (17.12.2026)
Ce s-a construit și ce mai rămâne: `produs/PRODUS-CARD-CADOU.md`. Problemele din „Ce trebuie schimbat la noi” sunt rezolvate în Total Admin, Prime Afiliați și Prime Puncte (LIVE). Rămâne o problemă cunoscută: potrivirea automată a rambursului Cargus cu comanda (decontările) folosește totalul comenzii, deci o comandă ramburs plătită parțial cu card cadou s-ar putea să nu se potrivească singură și să trebuiască bifată de mână.
