# Retururi în Total Admin – propunere (1.12.2026)

Cerut de Marius: „gândește un sistem în Total Admin să avem evidența la retururi; până acum le treceam manual în tabel” (Google Sheets „PRIME”, fila RETURURI).

## Ce există deja (nu refacem)
- **Total Admin → Depozit → Livrări** (15.11): `awb_tracking` citește statusul Cargus. Coletele refuzate sau returnate primesc `state = 'refuzat'` și apar 30 de zile în lista „De urmărit”. Atât: lista nu se poate completa, nu are responsabil și nici motiv.
- **Riscul la comenzi** (`src/calc/risk.ts`, 13.11) semnalează rambursurile neîncasate și retururile anterioare ale clientului. Datele vin numai din Shopify.
- **Confirmarea comenzilor** (`src/confirm.ts`) are statusurile confirmat / refuzat / modificare / nu_răspunde / de_verificat.
- **Problemă deschisă în Oblio** (DE-FACUT 6b): stornourile nu readuc marfa în stoc.

## Ce arată tabelul (64 de rânduri, 20.05 – 24.11.2026)
- Coloane: Nume client, Owner (Paula → Alexandra → Ștefan → Claudia), Status (Contactat 44 / Nu răspunde 18 / In progress 2), Data, Motiv (text liber).
- Aproape toate sunt **colete ramburs nelivrate sau refuzate**, nu retururi de produse în 14 zile.
- Motive, numărate aproximativ:
  - nu a fost acasă / nu a ridicat coletul: ~17;
  - comandă dublă sau greșită (cod nefolosit, lipsa e-mailului de confirmare): ~10, se puteau prinde la confirmare;
  - s-a răzgândit / preț / a cumpărat din altă parte / motive financiare: ~8;
  - probleme cu curierul: ~5;
  - cere retrimiterea: 5;
  - nu răspunde la telefon: 18.
- Lipsesc numărul comenzii, AWB-ul, suma și costul transportului dus-întors. Nimeni nu urmărește dacă marfa a intrat înapoi în stoc.

## Sistemul propus: fila „Retururi” (Depozit)

### 1. Cazurile se deschid singure
- **Colet refuzat sau returnat la Cargus** (din `awb_tracking`) → caz nou „De contactat”, cu comanda, AWB-ul, clientul, telefonul, orașul și suma deja completate.
- **Retur sau rambursare în Shopify** (retragere în 14 zile, plată cu cardul) → caz de tip „Retur produs”.
- **Adăugat de mână** în două situații:
  - anulare la confirmare de urmărit, de exemplu „a confirmat, apoi a cumpărat din altă parte” (acum e „In progress” în tabel);
  - comandă refuzată la telefon.

### 2. Fișa cazului (aceleași coloane ca în tabel, plus ce lipsește)
- **Responsabil:** implicit Claudia, se poate schimba.
- **Status:** De contactat → Nu răspunde (numără încercările; după 3 încercări în 3 zile diferite se închide singur ca „Nu răspunde”) → Contactat → Retrimitem / Închis.
- **Motiv din listă**, plus o notă liberă:
  - nu a fost acasă / nu a ridicat;
  - problemă curier;
  - comandă dublă / greșită;
  - cod de reducere / confirmare;
  - s-a răzgândit / preț / altă ofertă;
  - motive financiare;
  - telefon greșit;
  - altul.
- **Butoane:** WhatsApp cu mesajul gata scris (ca la „Unde e comanda?”), Sună, Cargus, Comanda.
- **Marfa:** „Primit înapoi în depozit” (bifă pusă de colega de la depozit) și „Readus în stoc în Oblio” (memento până se bifează). Asta închide golul cu stornourile din DE-FACUT 6b.
- **Costul:** transportul dus + întors din decontul Cargus (îl avem deja în aplicație) = **pierderea pe caz**.

### 3. Legătura cu restul aplicației
- **Riscul:** un client cu caz „refuzat” primește la următoarea comandă ramburs „risc ridicat” cu motivul afișat. Se poate cere plată cu cardul sau confirmare la telefon. Riscul citește acum și cazurile din aplicație, nu doar Shopify.
- **„Retrimitem”** pune comanda înapoi în lista de procesat, cu nota cazului.
- **Comenzile duble** (~10 cazuri în tabel): la confirmare se semnalează deja comanda deschisă pe același telefon sau e-mail; de verificat că avertismentul e vizibil pentru Claudia.

### 4. Raport lunar (în aceeași filă)
- Numărul de colete refuzate și **rata de refuz din coletele ramburs**.
- Repartiția pe motive și pe responsabil.
- Costul total pierdut pe transport.
- Clienții cu 2 sau mai multe refuzuri.

### 5. Istoricul din tabel
- Import o singură dată a celor 64 de rânduri: numele se potrivesc cu comenzile Shopify din aceeași perioadă, iar rândurile fără pereche rămân cu „comandă negăsită”.
- Fila RETURURI din Google Sheets rămâne doar arhivă.

## Ce rămâne de hotărât de Marius
1. Pornim construcția?
2. Responsabilul implicit e Claudia?
3. Import istoricul?
4. „Readus în stoc” rămâne o bifă (memento), sau aplicația face singură documentul în Oblio? Recomandare: deocamdată bifă, ca să nu scriem în gestiune fără verificare.

## Construit și LIVE (1.12.2026, după „Da, construiește”)
- Total Admin → Depozit → **Retururi** (prime-expediere `8eb8657`; migrarea 0024, tabelul `return_cases`; codul în `src/returns.ts`).
- La primul pas s-au deschis **10 cazuri din refuzurile Cargus**, cu responsabil implicit Claudia.
- Cazurile apar singure:
  - refuzurile Cargus, la fiecare jumătate de oră;
  - rambursările integrale sau retururile din Shopify după expediere, la 3 ore.
- Fiecare caz are:
  - responsabil, status, motiv din listă și notă;
  - butoanele WhatsApp (mesaj gata scris), Sună, Cargus și Comanda;
  - „Nu răspunde”, o încercare pe zi; după 3 încercări cazul se închide singur;
  - bifele „Primit înapoi în depozit” și „Readus în stoc în Oblio” (doar memento, aplicația nu scrie în Oblio);
  - costul transportului dus-întors, estimat la 2 × 20 lei (tariful Cargus din documente) sau completat de mână.
- **Riscul la comenzi:** clientul care a mai refuzat un colet apare cu „risc ridicat” și motivul, cu recomandarea de plată cu cardul sau confirmare la telefon.
- **Raport lunar:**
  - rata de refuz din coletele ramburs urmărite (din 15.11);
  - repartiția pe motive, tip, responsabil și status;
  - transportul pierdut și valoarea coletelor refuzate;
  - clienții cu 2 sau mai multe refuzuri.
- **Import din tabelul vechi:** casetă în fila Retururi (lipești rândurile din Sheets → „Importă”). Rândurile se leagă de comanda Shopify după nume. Pentru cazurile deja deschise de Cargus se completează starea și motivul trecute de Claudia.
- Decizii luate implicit (Marius n-a ales altfel): responsabil Claudia; istoricul se importă; „readus în stoc” rămâne bifă.
