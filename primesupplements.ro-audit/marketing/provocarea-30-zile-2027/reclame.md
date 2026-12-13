# Reclamele pentru provocare – propunere în bugetul din ianuarie 2027

Scrisă pe 13.12.2026. **Nu pornește nimic.** Orice pornire, oprire sau schimbare de buget se face doar cu „da”-ul lui Marius, prin Reclame Prime (tab-ul „Creare”, propunerea încărcată de Claude cu `scripts/propune.mjs`).

## Limitele care se aplică
- Ianuarie 2027: **maximum 4.000 lei pe toate reclamele**: Meta 1.400, Google 2.300, ChatGPT 300 (plafoanele din Reclame Prime, verificate pe server).
- Meta: **doar public nou** (fără vizitatori ai site-ului, cumpărători sau urmăritori). Testul pe public cald e aprobat abia din martie.
- Planul pe ianuarie din `reclame-prime/STRATEGIE-2027-Q1.md` §3: Meta = cremă de orez 35 lei/zi (≈ 1.085) + Prime Whey 1 kg / creatină micronizată 10 lei/zi (≈ 310), aceasta din urmă **doar dacă decembrie aduce comenzi**.
- Fără buget în plus: banii provocării se iau din linia condiționată Whey/creatină.

## Propunerea

### Meta (singura cheltuială nouă): 150 lei, 2–11 ianuarie
| Linie Meta, ianuarie 2027 | Lei/zi | Zile | Total |
|---|---:|---:|---:|
| Cremă de orez – public nou (neschimbată) | 35 | 31 | 1.085 |
| **Provocarea – public nou, trafic spre pagina de înscriere** | **15** | **10 (2–11 ian)** | **150** |
| Prime Whey 1 kg / creatină micronizată (doar dacă decembrie a adus comenzi; altfel banii merg la crema de orez) | 8 | 20 (12–31 ian) | 160 |
| **Total Meta** | | | **1.395 ≤ 1.400** |

Totalul lunii rămâne sub 4.000 lei (Google ≤ 2.300 și ChatGPT ≤ 300 neschimbate).

**Setările campaniei** (`[PROV30] Provocarea 30 de zile – public nou`):
- Obiectiv: Trafic, optimizare „Vizualizări ale paginii de destinație”. (Formularul Shopify nu trimite un eveniment „Lead” în pixel; fără el, o campanie de Lead-uri nu are ce optimiza. Măsurăm înscrierile direct în Shopify, după eticheta `provocare-2027`.)
- Țintire: România, 18–45 de ani, bărbați și femei, interese fitness / sală / culturism / antrenament acasă; plasări Instagram și Facebook (feed, stories, reels).
- Excluderi (ca la toate campaniile Meta): vizitatorii site-ului din ultimele 180 de zile, cumpărătorii din ultimele 180 de zile, cei care au interacționat cu pagina sau contul de Instagram în ultimul an.
- Link: `https://primesupplements.ro/pages/provocarea-prime-30-de-zile?utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
- Regulă de oprire: dacă după 4 zile (≈ 60 lei) costul pe înscriere (cheltuială / clienți noi cu eticheta `provocare-2027`) trece de 6 lei, se oprește și restul banilor merge la crema de orez.

**Reclamele (2 variante, format 4:5 și 9:16):**
- **A – Mihai Diaconu** (`sedinta-foto-sala-crema-de-orez-7.jpg`), text pe imagine: „PROVOCAREA PRIME SUPPLEMENTS · 30 DE ZILE · GRATUIT”.
- **B – Ana Savici** (`sedinta-foto-sala-fandare-instant-oats-1.jpg`), text pe imagine: „PLAN GRATUIT DE 4 SĂPTĂMÂNI · SALĂ SAU ACASĂ”.
- Poze reale din ședințele foto, nu generate: e o invitație la antrenament, nu reclamă de produs. Regula Meta din 19.11 permite „cadre din ședințele foto”.
- Text principal:
  > Pe 5 ianuarie pornim Provocarea Prime Supplements – 30 de zile. Primești gratuit un plan de 4 săptămâni scris de Marius Chera, antrenor de culturism din 2009: antrenament la sală sau acasă, reguli simple de mâncare și un tabel de bifat. Cine termină primește 500 de Prime Puncte. Nu trebuie să cumperi nimic.
- Titlu: „Plan gratuit de 30 de zile” · Descriere: „Înscriere până pe 11 ianuarie” · Buton: „Înscrie-te” (Sign up) sau „Află mai multe”.
- Fără promisiuni de corp, kilograme sau sănătate; fără „tu” legat de aspectul fizic (politica Meta pentru sănătate și fitness).

### Google: 0 lei în plus
- Un link suplimentar (sitelink) „Provocarea 30 de zile – gratuit” pe **Brand Protect** și **Search Prime Whey**, 2–11 ianuarie, spre pagina provocării. Nu schimbă bugetele; doar folosește clicurile pe care le plătim oricum.
- Nimic nou pe PMax (e oprit din ianuarie dacă decembrie rămâne sub ROAS 1).

### ChatGPT: nimic
Campania „Prezență eficientă” pentru crema de orez rămâne cum e.

## Promovarea gratuită (fără buget)
- E-mailul E0 din 2 ianuarie către abonații activi (`emailuri.md`).
- Postările și story-urile din `calendar-social.md`; linkul din bio pe pagina provocării între 2 și 11 ianuarie.
- Opțional, cu „da”: un mesaj către afiliați să distribuie provocarea în story. Fără comision și fără coduri (provocarea nu vinde nimic direct).

## Ce urmărim
- Înscrieri: clienți Shopify cu eticheta `provocare-2027` (total și din campania Meta, după UTM).
- Cost pe înscriere din Meta (ținta: sub 6 lei).
- Câți termină (≥ 4 check-in-uri) și câte puncte se acordă (500 de puncte = 15 lei reducere, doar la o comandă de minimum 75 de lei).
- În februarie–martie: comenzile participanților (segmentul cu eticheta `provocare-2027`) față de abonații obișnuiți.
- Raportul se scrie la 15.02.2027, în același folder, și se trece în `JURNAL.md`.
