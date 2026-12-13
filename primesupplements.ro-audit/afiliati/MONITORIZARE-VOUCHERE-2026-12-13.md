# Monitorizarea voucherelor (pornită pe 13.12.2026)

Cererea lui Marius: „te rog sa monitorizezi de acuma fiecare voucher generat , am impresia ca si aici sunt pierderi mari de bani pentru companie”.

## Unde rulează
Rulează în aplicația **Prime Afiliați** (repo `prime-afiliati`, modulul `src/vouchere/`), în fiecare oră la :17, după sincronizarea comenzilor. **Doar citește din Shopify, nu schimbă nimic.**

## Ce face
1. **Citește codurile de reducere noi** create în Shopify de la ultima verificare. Începe de la 1 decembrie 2026.
2. **Le împarte pe tipuri:**
   - **Ignorate:** cupoanele Judge.me (RECENZIE-), codurile Prime Puncte (PP-) și codurile de 10 % ale afiliaților.
   - **Campanii aprobate:** WELCOME5, CHRISTMAS10, LATEBF20 (lista e în setarea `voucher_coduri_campanie`).
   - **Vouchere de comision `AF-`:** sunt verificate față de plățile aprobate din aplicație.
   - **Vouchere de contract:** sunt potrivite după nume cu regulile din tabelul D1 `voucher_reguli`. Regula spune cine e sportivul, cât primește pe lună și ce condiție are. Numele stau doar în D1.
   - **Orice alt voucher sau cod nou.**
3. **Semnalează (cu roșu în e-mail):**
   - suma diferă de cea din contract;
   - al doilea voucher pentru același sportiv în aceeași lună;
   - sportiv fără voucher lunar (Drăgoi, Suci, Stuparu, Mainea);
   - pragul de vânzări din contract neatins în luna anterioară (de exemplu, Eduard Paul are nevoie de minimum 3.000 lei cu codul);
   - voucher fără limită de folosiri sau folosibil de mai multe ori;
   - voucher care nu se potrivește cu niciun sportiv;
   - voucher de comision fără plată aprobată;
   - cod procentual nou (regula „fără coduri noi”);
   - voucher folosit pe comanda altui client decât sportivul.
4. **Urmărește folosirea:** când voucherul e folosit, găsește comanda și calculează costul real: marfa la preț de achiziție din Oblio (`product_costs`), plus curierul și ambalajul, minus ce s-a plătit peste voucher.
5. **Trimite e-mail lui Marius**, prin theMarketer, de pe contact@:
   - după fiecare verificare în care apar vouchere noi, cu cele de verificat primele;
   - **pe 1 ale lunii**, rezumatul lunii trecute: câte vouchere, valoarea lor și costul real.

## Cum se schimbă regulile
Prin tabelul D1 `voucher_reguli`, coloanele `nume`, `tipare`, `affiliate_id`, `suma_lunara`, `prag_vanzari`, `activ`, `nota`. Destinatarii e-mailului sunt în setarea `voucher_alert_dest` (implicit doar Marius).

## Ce e încă de lămurit
- **MIHAI500DECEMBRIE2026:** e Mihai Diaconu, care ajută la promovări. Voucherul de 500 lei pe lună e aprobat de Marius pe 13.12.2026.
- **Panou în aplicație:** deocamdată verificarea merge doar pe e-mail și în D1. Se poate adăuga un tab „Vouchere” în Prime Afiliați.
