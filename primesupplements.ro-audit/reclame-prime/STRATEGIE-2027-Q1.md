# Strategia de reclame – ianuarie–martie 2027 (scrisă pe 30.11.2026)

Cererea lui Marius: „stabilește o strategie pe 2027, întâi pe primele 3 luni, cu bugetul lunar de 4.000 lei; nu vreau să trecem peste 4.000 lei pe lună pe tot 2027”.

**Regula e setată în Reclame Prime** (30.11): `caps_year["2027"] = { total: 4000, meta: 1400, google: 2300, openai: 300 }`, iar ianuarie, februarie și martie au plafoanele setate explicit. Serverul refuză orice pornire sau creștere de buget care ar trece de plafonul platformei sau de totalul lunii. Regula veche, de 7.000 lei/lună, e înlocuită.

## 1. Ce spun datele (sep–nov 2026, comenzi reale din Shopify, după ultimul clic)

| Lună | Reclame | Comenzi din reclame | Vânzări din reclame | ROAS real | Vânzări totale magazin |
|---|---:|---:|---:|---:|---:|
| Octombrie | 12.787 lei | 125 | 25.040 lei | 1,96 | 193.878 lei |
| Noiembrie | 8.206 lei | 62 | 15.512 lei | 1,89 | 183.487 lei |

1. **Cu 36 % mai puțini bani pe reclame, magazinul a vândut doar 5 % mai puțin.** Cea mai mare parte a vânzărilor vine din clienți care ne cunosc deja: direct, organic, e-mail, Instagram. Bugetul de 4.000 lei nu pune vânzările în pericol, dacă merge doar unde aduce comenzi noi.
2. **Pragul de rentabilitate e ROAS 5,88** (marja medie 17 %, setarea din aplicație). Sub prag, reclama pierde bani la prima comandă; se poate recupera doar dacă clientul revine.
3. **Ce trece sau se apropie de prag:**
   - Google **Search Prime Whey**: ROAS 8,14 în noiembrie, singura campanie pe profit;
   - Google **Search Cremă de orez**: ROAS 6,16;
   - Google **Brand Protect**: ROAS 3,35–4,67. Mulți dintre cei care caută „Prime Supplements” ar fi cumpărat oricum, deci câștigul real e mai mic;
   - Meta **[CL] Supplements General**: ROAS 4,71 în noiembrie, dar 1,31 în octombrie. E public cald, adică oameni care ne cunosc, deci intră sub regula „doar public nou” și e oprită.
4. **Ce pierde bani:**
   - Google **PMax Volum**: ROAS 0,8 în noiembrie, 1,45 în octombrie, cu 2.500–4.100 lei pe lună. E cea mai mare gaură;
   - **PMax Marjă mare**: ROAS 0,53;
   - **Search Creatină Creapure**: ROAS 0,1;
   - **ChatGPT**: 685 lei, 0 comenzi;
   - Meta pe public rece: crema de orez a adus câteva comenzi, iar Whey 2 kg și Creapure® nimic (analiza din `DE-CE-NU-VAND-RECLAMELE-2026-11-30.md`).
5. **Ianuarie e cea mai bună lună din an pentru noi.** Oamenii se apucă de sală după sărbători și caută proteină și creatină. Exact acolo, pe căutarea Google, avem campaniile care merg.

## 2. Principiul
Banii merg pe **căutări cu intenție de cumpărare** (Google Search), unde datele arată profit. Pe Meta rămâne **un singur produs care se vinde unui public rece**: crema de orez. Tot ce e sub ROAS 1 după 4 săptămâni se oprește, iar banii se mută pe campaniile care trec de prag. Fără campanii noi „de încercat” fără reguli de oprire.

## 3. Bugetul pe lună (plafoanele din aplicație: 1.400 / 2.300 / 300 = 4.000)

| Platformă | Campanie | Ianuarie | Februarie | Martie |
|---|---|---:|---:|---:|
| **Google** | Search Prime Whey (1 kg + 2 kg) | 25 lei/zi ≈ 775 | 25 ≈ 700 | 25 ≈ 775 |
| | Search Cremă de orez | 12 ≈ 370 | 12 ≈ 335 | 12 ≈ 370 |
| | Search Creatină (refăcută spre creatina micronizată, 69 lei) | 8 ≈ 250 | 8 ≈ 225 | 8 ≈ 250 |
| | Brand Protect | 15 ≈ 465 | **test: 7 ≈ 200** | după test |
| | PMax Volum | **oprit**, dacă decembrie rămâne sub ROAS 1 | – | – |
| | Rezervă pentru câștigătoare (se dă doar campaniilor cu ROAS ≥ 5,88) | ~400 | ~800 | ~880 |
| | **Total Google** | **≤ 2.300** | **≤ 2.300** | **≤ 2.300** |
| **Meta** | Cremă de orez – public nou (+ postările IG cu „Cumpără acum”) | 35 lei/zi ≈ 1.085 | 35 ≈ 980 | 35 ≈ 1.085 |
| | Prime Whey 1 kg / creatina micronizată | 10 lei/zi ≈ 310, **doar dacă decembrie aduce comenzi**; altfel banii merg la crema de orez | după rezultate | după rezultate |
| | **Total Meta** | **≤ 1.400** | **≤ 1.400** | **≤ 1.400** |
| **ChatGPT** | „Prezență eficientă” cremă de orez, CPC fix, buget total | ≤ 150 | ≤ 150 | ≤ 150 |
| | **Total ChatGPT** | **≤ 300** | **≤ 300** | **≤ 300** |
| | **TOTAL LUNĂ** | **≤ 4.000** | **≤ 4.000** | **≤ 4.000** |

În februarie, cu 28 de zile, aceleași bugete zilnice costă mai puțin. Diferența rămâne în rezervă.

## 4. Pe luni
**Ianuarie – „Anul nou la sală”:**
- tot bugetul pe căutările de proteină, creatină și cremă de orez;
- pe Google, reclame cu mesajul de început de an. Pe Meta, crema de orez ca „mic dejun pentru noul program”;
- Search Creatină se refăce: cuvintele „creatina monohidrat”, „creatina pret” duc la creatina micronizată de 69 lei; „creapure” rămâne doar pe exact;
- **la 15.01:** prima verificare pe 14 zile. Ce e sub ROAS 1 se oprește; ce trece de 5,88 primește +20 % din rezervă.

**Februarie – testul Brand Protect:**
- Brand Protect scade la jumătate timp de 2 săptămâni. Comparăm comenzile din căutarea „prime supplements” (organic + plătit) cu ianuarie. Dacă organicul le preia, păstrăm 7 lei/zi și mutăm ~250 lei/lună pe Search Whey. Dacă vânzările scad, revenim la 15;
- Meta: dacă Whey 1 kg sau creatina micronizată au adus comenzi în decembrie–ianuarie, rămân pe 10 lei/zi; altfel totul merge la crema de orez.

**Martie – „forma pentru vară” (începe sezonul):**
- bugetul se împarte după ROAS-ul real din ianuarie–februarie, în aceleași plafoane;
- **APROBAT de Marius pe 1.12.2026 („Da, în martie”):** o campanie mică pe public cald (vizitatori, coșuri abandonate), max 5 lei/zi din cei 1.400 Meta. Datele arată că publicul cald vinde de până la 3,5 ori mai bine decât cel rece. Asta schimbă însă regula ta din 19.11 („doar public nou”).

## 5. Regulile automate (deja în aplicație sau aplicate de Claude la verificări)
- **Plafonul lunar e pe server:** 4.000 total, 1.400 / 2.300 / 300 pe platformă. Nimeni nu-l poate depăși din aplicație.
- **Oprire:** campania cu cheltuială de 2 × costul maxim permis pe comandă și 0 comenzi reale. Sau ROAS real sub 1 pe 28 de zile, după primele 7 zile de învățare.
- **Creștere:** +20 % doar la ROAS real ≥ 5,88 pe 14 zile, din rezervă, în plafon.
- **Orice pornire, oprire sau schimbare de buget se face cu „da”-ul lui Marius** (regula din 19.11). Verificările din 15.01, 15.02 și 15.03 vin ca propuneri în tab-ul „Strategie / Creare”.

## 6. Ce ne așteptăm
- Cheltuială: ~4.000 lei/lună, adică −51 % față de noiembrie și −69 % față de octombrie.
- Vânzările din reclame vor scădea în valoare absolută, dar mai încet decât bugetul. Pierderea pe reclame (−5.569 lei în noiembrie) ar trebui să scadă sub −1.500 lei pe lună. Vânzările totale ale magazinului ar trebui să rămână apropiate, pentru că ianuarie e sezon bun.
- Ce urmărim lunar în tab-ul „Lunar”: ROAS real, MER (vânzări totale / reclame) și pierderea pe reclame.

## 7. Ce trebuie făcut înainte de 1.01.2027 (de Claude, cu „da”)
1. ~7.12: verificarea reclamelor noi din decembrie (Whey 1 kg, creatina micronizată, crema de orez la 40 lei/zi).
2. ~20.12: propunerea Search Creatină refăcută (spre micronizată) și textele de ianuarie pentru Search Whey și crema de orez.
3. 31.12: bugetele zilnice se pun pe valorile din tabelul de la §3, iar PMax se oprește dacă decembrie rămâne sub ROAS 1.
