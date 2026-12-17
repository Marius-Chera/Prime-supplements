# Card cadou Prime Supplements: produsul și pașii rămași (17.12.2026)

## Gata acum
| Ce | Unde | Stare |
|---|---|---|
| Factura: nu se emite la vânzarea cardului. La folosire se emite factura pe produse, iar partea plătită cu cardul se încasează în Oblio ca „Alta incasare banca” | Total Admin (prime-expediere, commit d38c34a) | LIVE 17.12 |
| Rambursul: Cargus încasează doar ce a rămas de plată, iar asigurarea se calculează doar pe marfă | Total Admin | LIVE 17.12 |
| Comandă doar cu card cadou: oprită (fără factură, fără AWB), pentru că pleacă pe e-mail din Shopify | Total Admin | LIVE 17.12 |
| Contabilitate → Carduri cadou: vândute, folosite, expirate, sold la început și sfârșit de lună, CSV „Descarcă pentru contabilă” | Total Admin (b7a63e8) | LIVE 17.12 |
| Fără comision pe cumpărarea cardului (se dă la comanda plătită cu cardul) | Prime Afiliați (2426419) | LIVE 17.12 |
| Fără puncte, fără Client Prime și fără „prima comandă” la recomandare pentru cumpărarea cardului | Prime Puncte (f89a09b) | LIVE 17.12 |
| Secțiunea „CARDUL CADOU” în Termeni și condiții, plus cardul cadou la metodele de plată | pagina /pages/termeni-si-conditii | LIVE 17.12 (copia veche în `../site/termeni-inainte-2026-12-17.html`) |
| Formularul „trimite altcuiva” (e-mail destinatar, nume, data trimiterii, mesaj) | tema live, blocul buy_buttons: `show_gift_card_recipient: true`, textele RO există | era deja activ |
| Poza produsului | `card-cadou-prime-supplements.png` (1600×1600, sursa: `poza-card.html`) | pusă pe produs 17.12 |
| Produsul „Card cadou Prime Supplements” (id 15635117244791, `/products/card-cadou`), 7 valori, opțiunea „Valoare”, descriere, SEO, scos din „Eligibile coduri reducere (intern)” | Shopify, **Activ** (Magazin online, Shop, Inbox; fără Google/Facebook/Pinterest) | LIVE 17.12 |
| Expirarea cardurilor: 1 an | Setări → Plăți → Expirarea cardului cadou | 17.12 |
| Total Admin `v6-carduri-cadou` (read_gift_cards) | Dev Dashboard (Activă) + aprobată în admin | 17.12 |
| Șablonul `product.card-cadou` (fișierul `../tema/product.card-cadou.json`) | tema „Prime – pagina card cadou (17.12)”, id 194693628279, publicată de Marius | 17.12 |
| E-mailurile „New gift card” și „Gift card receipt” în designul Prime (`../email/transforma-new-gift-card.js`) | Setări → Notificări → Clienți | 17.12, test trimis și confirmat; cardurile de test dezactivate |

## Ce face doar Marius (2 clicuri, apoi continui eu)
1. **Activează cardurile cadou:** admin Shopify → Produse → **Carduri cadou** → „Adaugă produs card cadou” (admin.shopify.com/store/primesupplements1/products/gift_cards). Shopify nu lasă API-ul să facă primul card-produs.
2. **Valabilitate 12 luni:** Setări → Carduri cadou → Dată de expirare → **1 an** → Salvează.
3. **Permisiunea read_gift_cards pentru Total Admin:** Dev Dashboard → aplicația Total Admin → versiune nouă cu scope-ul `read_gift_cards` → Install. Fără ea, raportul arată doar folosirile, cu avertisment, nu și cardurile vândute sau expirate.

## După activare (le fac eu prin API, fără să schimb stocuri sau alte produse)
- Produsul: titlu **„Card cadou Prime Supplements”**, handle `card-cadou`, variantele **100 / 150 / 200 / 300 / 500 / 750 / 1.000 lei**, poza de mai sus, descrierea de mai jos, SEO (titlu + descriere împreună).
- Excludere din colecția „Eligibile coduri reducere (intern)”, ca reducerile să nu scadă prețul cardului.
- Șablon de produs separat (`product.card-cadou`) pe o **copie a temei**, fără eticheta „Produs în UE”, fără blocul de livrare Cargus și fără filele goale. **Marius publică.**
- E-mailul „Card cadou creat” în designul „Bine de știut” (antet negru cu logo, Poppins, buton roșu), test la Marius și Adelina.
- Cardurile de test pentru Marius și Adelina (emise din admin, valoare mică, apoi dezactivate).

## Descrierea produsului (de pus la creare)
```html
<p><strong>Cadoul perfect pentru cine se antrenează.</strong> Alege valoarea, iar cardul ajunge pe e-mail, la tine sau direct la persoana căreia îi faci cadoul, în ziua pe care o alegi.</p>
<ul>
<li>Valori de la 100 la 1.000 de lei.</li>
<li>Se folosește la orice produs de pe primesupplements.ro, în una sau mai multe comenzi, până se termină suma.</li>
<li>Este valabil 12 luni.</li>
<li>Dacă bifezi „Vreau să trimit acest lucru drept cadou”, completezi e-mailul destinatarului, un mesaj și data la care să plece.</li>
</ul>
<p>Cardul nu se schimbă în bani. Condițiile complete sunt în <a href="/pages/termeni-si-conditii">Termeni și condiții</a>, secțiunea „Cardul cadou”.</p>
```

## De reținut
- La vânzarea cardului **nu se emite factură** în Oblio. Banii stau în contul 419 până la folosire. La folosire, factura se emite pe produse, cu TVA-ul fiecăruia (21 % sau 11 %).
- Contabila nouă (din ianuarie) primește lunar CSV-ul din Total Admin. Detaliile sunt în `../TVA-OBLIO-SITE.md`.
- Comanda minimă de 100 lei din tema live nu încurcă: cea mai mică variantă a cardului e 100 lei.
