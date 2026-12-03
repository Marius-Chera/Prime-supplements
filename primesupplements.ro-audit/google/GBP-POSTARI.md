# Postări pe Google Business Profile PrimeStore

Rutina locală `prime-gbp-postare-saptamanala` rulează joia la 09:00. Pregătește o postare, iar Marius o aprobă; abia apoi se publică (decizia din 24.11.2026).

**Regulă (Marius, 26.11):** nu scrie că comenzile de pe site se pot ridica din magazin. Nu e valabil.

| Data | Tema | Text pe scurt | Publicat |
|---|---|---|---|
| 26.11.2026 (propusă) | Program 1 Decembrie (marți 1.12, 10–16) | La mulți ani, România! Program special 10–16 | DA – publicată 26.11 (Marius: „da”), fără fraza despre ridicarea comenzilor din magazin (nu e valabilă) |
| 03.12.2026 (propusă) | Produsul săptămânii: Creatină Creapure® 300 g, 115 lei | Creatină monohidrată Creapure®, 60 de porții, link spre produs | DA – publicată 4.12 (Marius: „Da, publică”), cu poza generată `prime-creatina-creapure-500g-sala-1.jpg` în loc de packshot |

**Regulă (Marius, 4.12):** pe GBP se folosesc poze frumoase generate (ambalaj real în decor), nu packshot simplu; întâi refolosește biblioteca din `pagina-produs-vizuala/poze/POZE-PRODUSE.md`.

**Tehnica de publicare (4.12):** dialogul de postări de pe pagina de căutare Google blochează capturile; deschide direct `https://www.google.com/local/business/8670892391400385267/promote/updates` → Add post; poza se pune prin `input[type=file]` + DataTransfer cu fișierul luat prin fetch de pe cdn.shopify.com.

## Postarea din 26.11.2026 (PUBLICATĂ 26.11, tip Noutate, buton „Sună”, poza Prime Whey 2 kg)

- **Tip:** Noutate (update) · **Buton:** Sună · **Poza:** `gbp-produse/01-prime-whey-2kg.jpg` (nu există încă poza fațadei; dacă o face Claudia până la publicare, se folosește aceea)
- **Text (≈480 caractere):**

> La mulți ani, România! 🇷🇴
> De Ziua Națională, PrimeStore din Piața Rahovei (Str. Rahovei 45A, Sibiu) are program special: marți, 1 decembrie, suntem deschiși între 10:00 și 16:00.
> Treci pe la noi pentru proteină din zer, creatină Creapure® sau cremă de orez, ori doar pentru un sfat la alegerea suplimentelor potrivite antrenamentului tău.
> De miercuri, 2 decembrie, revenim la programul obișnuit. Te așteptăm!

- **Dacă nu e aprobată până pe 1.12, nu se mai publică** (devine irelevantă); rotația continuă joia următoare (3.12) cu produsul săptămânii, apoi programul de Crăciun (24–26.12) pe 17.12.

## Postarea din 03.12.2026 (PUBLICATĂ 4.12, tip Noutate, buton „Află mai multe”, poza generată Creapure în sală)

- **Tip:** Noutate (update) · **Buton:** Află mai multe → https://primesupplements.ro/products/creatina-creapure · **Poza:** ~~`gbp-produse/04-creapure.jpg`~~ → la cererea lui Marius („pune o altă poză frumos generată în OpenArt, nu doar poza simplă de produs”): `prime-creatina-creapure-500g-sala-1.jpg` (generată din ambalajul real, deja în Shopify Files)
- **Preț verificat în Shopify pe 3.12 (doar citire):** 300 g / 60 de porții = 115 lei, pe stoc online (161 buc.). Varianta de 500 g (180 lei) e fără stoc online, deci postarea vorbește doar despre 300 g.
- **De știut:** în Shopify nu există poză separată pentru cutia de 300 g (și site-ul arată cutia de 500 g la ambele variante), așa că poza din postare arată eticheta de 500 g. Stocul din magazinul fizic nu a fost verificat (doar cel online).
- **Text (≈470 de caractere):**

> Produsul săptămânii la PrimeStore: Creatină Creapure® monohidrată de la Prime Supplements 💪
> Creatină monohidrată Creapure®, sub formă de pulbere, ușor de amestecat în apă, în suc sau în shake-ul de proteine de după antrenament.
> Cutia de 300 g (60 de porții) costă 115 lei.
> O găsești în magazinul nostru din Piața Rahovei (Str. Rahovei 45A, Sibiu), unde colegii noștri îți răspund cu drag la întrebări despre cum se folosește. Poți comanda și online, cu livrare prin curier.

- **Rotația mai departe:** 10.12 sfat scurt cu link spre blog; 17.12 programul de Crăciun (24.12 10–16; 25–26.12 închis); 24.12 sau 31.12 programul de Anul Nou (31.12 10–16; 1–2.01 închis).

