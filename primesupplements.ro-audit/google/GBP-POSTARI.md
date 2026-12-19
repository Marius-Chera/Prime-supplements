# Postări pe Google Business Profile PrimeStore

Rutina locală `prime-gbp-postare-saptamanala` rulează joia la 09:00. Pregătește o postare, iar Marius o aprobă; abia apoi se publică (decizia din 24.11.2026).

**Regulă (Marius, 26.11):** nu scrie că comenzile de pe site se pot ridica din magazin. Nu e valabil.

| Data | Tema | Text pe scurt | Publicat |
|---|---|---|---|
| 26.11.2026 (propusă) | Program 1 Decembrie (marți 1.12, 10–16) | La mulți ani, România! Program special 10–16 | DA – publicată 26.11 (Marius: „da”), fără fraza despre ridicarea comenzilor din magazin (nu e valabilă) |
| 03.12.2026 (propusă) | Produsul săptămânii: Creatină Creapure® 300 g, 115 lei | Creatină monohidrată Creapure®, 60 de porții, link spre produs | DA – publicată 4.12 (Marius: „Da, publică”), cu poza generată `prime-creatina-creapure-500g-sala-1.jpg` în loc de packshot |
| 10.12.2026 (propusă) | Sfat scurt: cremă de orez sau ovăz înainte de antrenament | Sub o oră până la sală: cremă de orez; cu 2–3 ore înainte merg amândouă; link spre articolul de pe blog | DA – publicată 10.12 (Marius: „Da, publică”), cu poza reală cu Mihai Diaconu |
| 17.12.2026 (propusă) | Program de Crăciun (joi 24.12 10–16; 25–26.12 închis) | Program special de sărbători + comenzi online cu livrare prin curier | DA – trimisă 19.12 (Marius: „Da, publică”), cu poza generată `prime-whey-2kg-toffee-chocolate-bucatarie-1.jpg` și butonul „Sună” |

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

## Postarea din 10.12.2026 (PUBLICATĂ 10.12, tip Noutate, buton „Află mai multe”, poza reală cu Mihai Diaconu)

- **Tip:** Noutate (update) · **Buton:** Află mai multe → https://primesupplements.ro/blogs/news/crema-de-orez-vs-ovaz-instant (articol publicat pe 8.12)
- **Poza:** `sedinta-foto-sala-crema-de-orez-4.jpg` (Shopify Files; Mihai Diaconu cu tubul Prime Creamy Rice Maple Sugar pe braț, orizontală 2000 × 1333, eticheta lizibilă). Copie de previzualizare: `google/gbp-postari/2026-12-10-crema-de-orez-mihai-diaconu.jpg`. E poză reală din ședința foto, nu generată: am ales-o pentru că e bărbat (primele două postări nu au avut oameni), e persoană identificată și nu costă credite. Variantă generată, dacă Marius o preferă: `prime-crema-de-orez-sirop-de-artar-1kg-mic-dejun-2.jpg` (tubul pe blat de marmură, lângă un bol).
- **Verificat în Shopify pe 10.12 (doar citire):** articolul e publicat; crema de orez fără aromă 60 lei (45 buc. online), aromele 65–70 lei (sirop de arțar 65 lei, 192 buc.). Stocul și prețul din magazinul fizic nu au fost verificate.
- **Text (≈560 de caractere):**

> Sfatul săptămânii de la PrimeStore 🍚
> Cremă de orez sau ovăz înainte de antrenament? Contează în primul rând cât timp ai până la sală. Dacă ai sub o oră, crema de orez e varianta practică: are foarte puține fibre și grăsimi și se prepară în shaker, cu apă sau lapte rece. Cu 2–3 ore înainte merg la fel de bine amândouă.
> Am scris pe larg pe blog, cu exemple pe situații.
> Dacă vrei să alegi o aromă, te așteptăm în magazinul din Piața Rahovei (Str. Rahovei 45A, Sibiu): Prime Creamy Rice de la Prime Supplements, de la 60 de lei tubul de 1 kg.

- **Rotația mai departe:** 17.12 programul de Crăciun (24.12 10–16; 25–26.12 închis); 24.12 programul de Anul Nou (31.12 10–16; 1–2.01 închis); 31.12 produsul săptămânii.

## Postarea din 17.12.2026 (TRIMISĂ 19.12, tip Noutate, buton „Sună”, poza generată Prime Whey în bucătărie)

- **Tip:** Noutate (update) · **Buton:** Sună (numărul din profil)
- **Poza:** `prime-whey-2kg-toffee-chocolate-bucatarie-1.jpg` (generată din ambalajul real, în Shopify Files; copie locală: `google/gbp-postari/2026-12-17-program-craciun-prime-whey-bucatarie.jpg`). În Shopify Files nu există o poză de Crăciun fără text de reducere: sunt doar graficele Christmas Sale (`craciun-feed-*`), care nu se potrivesc unei postări cu programul. În poză nu apar oameni, pentru că biblioteca nu are poze generate cu bărbați. Am ales varianta 1, pentru că la varianta 2 textul „HARDCORE SPORTS NUTRITION” de sub logo e deformat. La varianta 1, rândul mic de sub „WHEY” de pe etichetă e aproximat de AI și se vede doar la zoom. Dacă Marius vrea o poză cu decor de Crăciun, se poate genera în OpenArt (~30 de credite), numai cu acordul lui.
- **Program** (dat de Marius pe 24.11): 24.12 cade joi; 25–26.12 cad vineri și sâmbătă.
- **Text (≈470 de caractere):**

> Program de sărbători la PrimeStore 🎄
> De Crăciun, magazinul nostru din Piața Rahovei (Str. Rahovei 45A, Sibiu) are program special:
> • joi, 24 decembrie: 10:00–16:00
> • vineri și sâmbătă, 25–26 decembrie: închis
> După sărbători revenim la programul obișnuit.
> Dacă ai nevoie de proteină, creatină sau cremă de orez pentru zilele libere, treci pe la noi până pe 24. Comenzile online merg mai departe pe primesupplements.ro, cu livrare prin curier.
> Echipa Prime Supplements îți urează Crăciun fericit!

- **Fără Christmas Sale (21–27.12):** nu e clar dacă prețurile reduse se aplică și în magazinul fizic. Dacă se aplică, Marius poate cere să adăugăm o frază.
- **Dacă nu e aprobată până pe 24.12, nu se mai publică**, pentru că nu mai e de actualitate. Rotația continuă: pe 24.12, programul de Anul Nou (31.12 10–16; 1–2.01 închis); pe 31.12, produsul săptămânii.
- **Publicare (19.12, ~15:10):** trimisă din Chrome (contul magazinului), cu textul de mai sus neschimbat (495 de caractere), poza urcată din copia locală cu `file_upload` pe `input[type=file]` (merge și așa, fără fetch + DataTransfer) și butonul „Call now” cu numărul din profil. Imediat după trimitere, în lista „All posts” apare cu starea **„Pending”** (verificarea Google), nu încă „Published”. De reverificat.
