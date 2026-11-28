# Prime Vizibilitate: scor SEO, alerte și vizibilitatea organică (28.11.2026)

Marius: „intra in aplicatia prime vizibilitate si refa scorul seo sa fie la 100/100 si rezolva toate alertele si da-mi raport in ultimele zile daca am crescut concret in vizibilitate organica”.

## 1. Scorul SEO

**Ce arăta aplicația:** 91,1 (măsurătoarea din 24.11, 20:26). Scăderea de la 93,7 era falsă: în seara aceea lista de produse nu s-a putut citi, iar hainele și accesoriile au fost notate ca suplimente. Codul s-a reparat pe 25.11 (`prime-indexare` 2ee83af), dar scorul nu se mai recalculase de atunci.

**Ce am făcut azi:**
- Am pornit din aplicație **Search Console + analize** (date noi, gata la 16:10) și **Verificarea completă a site-ului** (pornită la 16:11; durează ~8 ore). La final, Scorul Prime se recalculează singur, cu codul reparat. Mă aștept să revină la ~93,7.
- **FAQPage pe articole (pierdere de 0,51 puncte, 61 de pagini).** Cauza e reală, nu o eroare a aplicației: șablonul din temă recunoștea doar titlul exact „Întrebări frecvente”. Multe articole au „Întrebări Frecvente (FAQ)”, „Întrebări frecvente despre …” sau „FAQ - …”, plus titluri goale (`<h2><br></h2>`) puse de editor. Am reparat șablonul `snippets/schema-faq-auto.liquid` (`theme-fixes/faq-variante-2026-11-28/`) pe o **copie nepublicată a temei active**: **„Prime – FAQ variante titluri (28.11)”** (`194497053047`), cu MD5-ul identic cu cel din repo.
  - Testat pe previzualizare: **156 din 167 de articole au acum FAQPage** (înainte erau 102). JSON-ul e valid peste tot, iar fiecare întrebare din schemă apare identic în textul vizibil.
  - Pe cele 238 de produse, colecții, pagini și pe homepage, datele structurate sunt **identice** cu site-ul live. Nu se strică nimic.
  - A rămas un singur articol (`cum-alegi-un-arzator-de-grasimi`): are „Întrebări frecvente” doar în cuprins.
  - **Publicarea o face Marius** (Claude nu poate publica teme): Shopify → Magazin online → Teme → „Prime – FAQ variante titluri (28.11)” → Publicare. Copia e făcută din tema activă de azi. Dacă se schimbă ceva în tema activă înainte de publicare, schimbarea trebuie refăcută și în copie.

**De ce nu 100/100 acum (onest).** Ce a mai rămas ține de textele de pe site sau de recenzii, nu de aplicație:

| Pierdere | Puncte | Ce o rezolvă | Când |
|---|---|---|---|
| Recenzii pe produse: 57 din 209 | ~3,6 | doar recenzii reale (Judge.me, Trustpilot) | pe măsură ce vin |
| FAQ pe produse (141 de pagini) | 0,77 | texte de produs | planul SEO de la 1.12 |
| Link spre un ghid de pe blog (184 de pagini) | 0,59 | texte de produs | de la 1.12 |
| Mod de administrare, pentru cine e, avertismente | ~1,4 (o parte erau false; dispar la recalculare) | texte de produs | de la 1.12 |
| Alt la imagini (89 de pagini, inclusiv homepage) | 0,33 | alt-uri în Shopify | de la 1.12 sau acum, cu „da” |
| Homepage: meta de 175 de caractere (limita e 170), fără H1 în conținut | ~0,1 | meta + temă | de la 1.12 sau acum, cu „da” |
| Titluri prea lungi sau scurte (3), meta la hainele MNX (8) | ~0,15 | SEO pe paginile acelea | de la 1.12 sau acum, cu „da” |
| 4 căutări fără pagină (bcaa ce este, coenzima q10, spirulina, eliminarea apei) | parte din 1,3 | articole noi (lotul 4) | aprobare |

Fără recenzii reale pe ~150 de produse, maximul atins doar cu texte e în jur de **96–97**. Regula lui Marius din 25.10 și 23.11 e „SEO pe site după 1.12, fără excepție”, deci nu am modificat azi nimic pe site.

## 2. Alertele

Erau 3 active, iar rularea Search Console de azi a mai adăugat 2:
- **„creatina” 21 → 24,3** și **„aminoacizi eaa” 28,3 → 31,7** (alerte noi, 28.11): sunt **reale**. Au doar 38 și 75 de afișări pe săptămână. Decizia lui Marius (23.11) e să se repare după 1.12, prin textele de produs și colecție (pașii 7, 10 și 12). Rămân deschise.
- Alertele vechi pentru aceleași două cuvinte (23.11) au fost **închise ca înlocuite** de cele noi.
- **Panel AI: confuzia cu PRIME (Logan Paul) / QNT** (23.11): e reală. Se măsoară din nou la panelul din 13.12 (pasul 18). Rămâne deschisă.

## 3. Vizibilitatea organică în ultimele zile (Search Console)

Datele Google întârzie 2–3 zile; ultima zi completă e 26.11.

| Perioada | Clicuri | Afișări | CTR | Poziție medie |
|---|---|---|---|---|
| 1–7.11 | 894 | 29,5K | 3,0 % | 7,6 |
| 13–19.11 | ~540 | ~27,6K | ~2,0 % | – |
| **20–26.11** | **432** | **27K** | **1,6 %** | **8,2** |
| 20–26.10 (o lună în urmă) | 355 | ~23K | – | – |

Pe zile: 20.11 = 44 → 21 = 46 → 22 = 52 → 23 = 69 → 24 = 70 → 25 = 81 → 26 = 70. În ultima săptămână clicurile au urcat zi de zi. Totuși, săptămâna e cu ~20 % sub cea dinainte și cu ~52 % sub vârful din 1–7.11.

**Verdict: nu, în ultimele zile nu am crescut concret în clicuri organice.** Afișările rămân stabile (~4.000 pe zi, adică suntem la fel de vizibili), dar avem mai puține clicuri. Motivul principal e **căutarea după marcă**, nu pierderea de poziții:
- „prime supplements”: 186 → 39 de clicuri (1–7.11 față de 20–26.11); „primesupplements”: 72 → 9; „prime suplimente”: 38 → 10; „prime nutrition”: 20 → 5.
- Homepage-ul: 405 → 98 de clicuri, cu afișările în **creștere** (1.595 → 2.879), pe aceeași poziție (4,9). La început de noiembrie, oamenii căutau marca, probabil împinși de campaniile și postările de atunci. Acum caută mai mult „prime” generic, unde homepage-ul apare, dar e ales rar.
- **Fără căutările cu „prime”** (20–26.11 față de 13–19.11): 80 față de 102 clicuri, 8,8K față de 9,7K afișări, poziția 14,4 față de 14,0. Practic e stabil, cu o ușoară scădere sezonieră.

**Ce a crescut concret (poziții mai bune, 20–26.11 față de 1–7.11):**
- colecția Cremă de orez: 4,6 → 3,7; „crema de orez” 3,9 → 2,2;
- „ceai diuretic”: 9,9 → 8,1 (articolul are 1.250 de afișări pe săptămână);
- „adevarul despre spirulina”: 4,2 → 2,2; „taur max contraindicatii”: 7,4 → 5,5;
- Glycerol Max Pump: 6,6 → 4,6; articolele despre scorțișoară, leucină și taurină au și mai multe clicuri, și mai multe afișări.

**Ce a scăzut:** colecția Pudră proteică (3,2 → 4,7, clicuri 33 → 10) și Prime Whey 1 kg (4,1 → 6,8, clicuri 20 → 7). Ambele intră în planul SEO de la 1.12.

## 4. Pașii lui Marius
1. Publică tema „Prime – FAQ variante titluri (28.11)” (+0,5 puncte la scor, FAQ în rezultatele Google pentru 54 de articole în plus).
2. Decide dacă micile corecturi de pe site (meta și H1 pe homepage, alt la imagini, cele 3 titluri, meta MNX) se fac acum sau rămân pentru planul de la 1.12.
3. Recenzii reale: fluxul Judge.me și Trustpilot (pasul 15). Asta e singura cale spre 100.
