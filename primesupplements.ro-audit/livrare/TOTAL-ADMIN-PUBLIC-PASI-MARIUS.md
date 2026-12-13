# Dispecto (fostul „Total Admin”, varianta de vânzare) – pașii lui Marius

Numele **Dispecto** a fost ales de Marius pe 11.12.2026 (verificarea de marcă: `TOTAL-ADMIN-PUBLIC-NUME-MARCA-2026-12-11.md`).

Actualizat 11.12.2026. Codul e pe branch-ul `total-admin-public` din `prime-expediere` (GitHub), folder local `D:\Proiecte Claude\Prime Supplements\total-admin-public`. Aplicația Prime (`main`, `prime-expediere`) **nu se atinge** de aici.

Nu se cer chei sau parole în chat: secretele le pui tu, cu comenzile de mai jos, direct în Cloudflare.

---

## A. Ca să o vezi funcționând (circa 20–30 de minute din partea ta)

Rezultatul: Dispecto deschis în adminul unui **magazin de test** Shopify (gol, cu comenzi de probă), cu aspectul neutru (antet alb, verde-petrol). Nu emite nimic real: pornește în modul umbră și nu are încă Oblio sau curieri conectați.

### Pasul 1 – Aplicația nouă în Dev Dashboard (tu)
1. Intri pe **dev.shopify.com** cu contul cu care ai creat „Prime Expediere”.
2. **Apps → Create app → Start from Dev Dashboard**. Nume: **Dispecto**.
3. Din pagina aplicației copiezi **Client ID** și mi-l scrii în chat (e public, nu e secret).
4. **Client secret** NU mi-l dai. Îl pui tu la pasul 4.

### Pasul 2 – Magazinul de test (tu)
1. În Dev Dashboard: **Stores → Create store**.
2. Nume: `total-admin-test`, tip **development store**, cu **date de test generate** (produse și comenzi de probă).
3. Îmi scrii adresa lui `….myshopify.com`.

### Pasul 3 – Resursele Cloudflare – **GATA (13.12.2026)**
Create de Claude pe contul Cloudflare al Prime, separate de Prime:
- Worker `dispecto`, online la https://dispecto.prime-expediere.workers.dev, în mod umbră și fără magazine;
- baza D1 `dispecto`, cu schema aplicată;
- bucket-ul R2 `dispecto-docs`;
- cozile `dispecto-tick` și `dispecto-tick-dlq`.

Cheia-mamă de criptare `ENC_KEY` e pusă direct ca secret. Nu e salvată nicăieri altundeva și nu poate fi citită înapoi. Dacă s-ar pierde, magazinele ar trebui să-și introducă din nou cheile.

### Pasul 4 – Secretul aplicației (tu, o comandă)
După pasul 1, din folderul `D:\Proiecte Claude\Prime Supplements\total-admin-public`:

```powershell
node scripts/wr.mjs secret put SHOPIFY_API_SECRET
```
Când ți-l cere, lipești **Client secret** din Dev Dashboard → Dispecto. Mie îmi scrii doar **Client ID**-ul (e public); îl trec eu în configurare și refac deploy-ul.

### Pasul 5 – Configurarea aplicației în Shopify (tu, o comandă)
```powershell
npx @shopify/cli app deploy
```
Te loghezi cu contul tău Shopify, alegi aplicația **Dispecto**, confirmi. Comanda trimite din `shopify.app.toml` adresa aplicației, permisiunile și webhook-urile (dezinstalare + cele 3 de confidențialitate).

### Pasul 6 – Instalarea pe magazinul de test (tu)
Dev Dashboard → Dispecto → **Install app** → alegi `total-admin-test`. Se deschide în admin. Primul utilizator care o deschide devine **admin** al aplicației.

---

## B. Cum ajunge la vânzare în Shopify App Store

Ordinea e cea din raport (cap. 8). Pe scurt:

| # | Ce | Cine | Stare |
|---|---|---|---|
| 1 | Varianta pe mai multe magazine (izolare, tokenuri care expiră, webhook-uri, roluri, limite) | Claude | **în mare parte gata** (11.12) |
| 2 | Programele de facturare și curierii noi (SmartBill + altele, Sameday, FAN, DPD, GLS), cu conectare simplă: magazinul alege din listă și își lipește cheile | Claude; tu ceri conturi de test de la firme | urmează |
| 3 | 3–5 magazine pilot gratuite, 4–6 săptămâni | tu găsești magazinele, Claude le instalează | după 2 |
| 4 | Facturarea prin Shopify (planurile Gratuit / Pro 29,99 $ / Business 59,99 $), politica de confidențialitate, termeni, pagina din App Store în engleză (nume, icon 1200×1200, 3–6 capturi), screencast în engleză, conturi demo pentru recenzori | Claude pregătește; tu + avocat pentru termeni | după 3 |
| 5 | Contul de partener: taxa unică de 19 $, firma care încasează, contul bancar în dolari | **tu** | oricând până la 6 |
| 6 | Trimiterea la recenzie: Dev Dashboard → Dispecto → **Distribution → Shopify App Store** → completezi pagina → **Submit for review** | tu apeși, Claude completează textele | ultimul pas |
| 7 | Recenzia Shopify | Shopify | circa 2–6 săptămâni (nepublicat oficial) |

**Cel mai devreme realist pe App Store: aprilie–mai 2027.** Până atunci, piloții o pot folosi instalată direct (link de instalare din Dev Dashboard, fără App Store).

De ținut minte:
- Shopify cere ca **toată plata aplicației să treacă prin Shopify**. Nu se poate încasa separat pe factură.
- Shopify ia 0 % comision până la primul 1.000.000 $ încasat, plus 2,9 % taxă de procesare.
- Recenzorii au nevoie de **conturi demo** la programul de facturare și la curier, fără 2FA.
- Numele **Dispecto** are cel mai mic risc din cele 12 verificate (nicio aplicație și nicio marcă identică găsită, dispecto.ro pare liber), dar înainte de înregistrarea mărcii (OSIM sau EUIPO, clasele 9 și 42, plus 39 de verificat) trebuie o căutare făcută de un consilier.
