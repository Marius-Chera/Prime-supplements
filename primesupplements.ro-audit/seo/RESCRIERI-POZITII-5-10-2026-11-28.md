# Rescrieri: articolele de pe pozițiile 5–10 → top 3 (28.11.2026)

Cerut prin aprobarea generală dată de Marius pe 28.11 (seara) pentru `seo/CRESTERE-ORGANICA-2026-11-28.md`, punctul 1: „ok ai acordul meu si aprob orice sa fixezi aceste probleme cat mai repede si cat mai eficient”. Regula „SEO după 1.12” e ridicată pentru aceste lucrări (`ISTORIC-DISCUTII.md`, 28.11).

**Metoda** e aceeași ca la loturile 1–3 din 16.11:
- datele din Search Console pe pagină și pe căutare;
- rescriere după intenția căutării, cu răspuns direct îngroșat în primul paragraf;
- titlu SEO și meta descriere scrise pentru clic, trimise împreună;
- secțiunea „Întrebări frecvente” (din ea tema generează FAQPage);
- surse PubMed verificate cu eutils și doar mențiuni UE din Reg. 432/2012;
- fără furnizor sau fabrică, cu aceeași adresă și aceeași dată de publicare.

Scorul (`blog-automation/scor-articol.mjs`) e 100 SEO / 100 AI.

- **Surse:** `blog-automation/rescrieri-pozitii-5-10-2026-11-28/` (`build-*.mjs`, `.html`, `.meta.json`, `lib.mjs`, `verifica-live.mjs`, `build-linkuri.mjs`, `linkuri/`).
- **Backup înainte de scriere:** `backups/blog-pozitii-5-10-2026-11-28/`, cu cele 7 articole-țintă și cele 6 articole în care am pus linkuri.
- **Verificare live** (`verifica-live.mjs`), trecută la toate, din prima: răspuns 200, `<title>` nou, FAQPage în JSON-LD, textul de pe site identic cu fișierul, `publishedAt` neschimbat.

## Referința pentru măsurare (Search Console, 29.10–25.11.2026, 28 de zile)

Măsurăm din nou pe **26.12.2026** (după 4 săptămâni) și pe **23.01.2027** (după 8 săptămâni), în Prime Vizibilitate → Google sau în Search Console, filtrat pe pagină.

| Articol | Afișări | Poziție | Clicuri | CTR | Căutarea principală (afișări, poz.) | Ce s-a făcut |
|---|---|---|---|---|---|---|
| `cand-se-ia-vitamina-d3-k2` | 6.341 | 5,5 | 95 | 1,5% | cand se ia vitamina d3 cu k2 (471, 6,3) | rescris |
| `ceai-diuretic-sfatul-medicului-cauze-retentie-apa` | 4.264 | 10,0 | 18 | 0,4% | ceai diuretic (745, 9,4) | neschimbat (rescris 16.11) |
| `taurina-doza-si-cand-se-ia` | 2.638 | 7,7 | 32 | 1,2% | taurina (491, 10); ce este taurina (198, 11) | neschimbat (rescris 16.11) |
| `scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta` | 2.170 | 5,6 | 31 | 1,4% | care scortisoara este mai buna (57, 8,3); ceylon vs cassia (55, 4,1) | rescris |
| `cata-proteina-trebuie-zi-calcul-greutate-obiectiv` | 2.017 | 5,8 | 6 | 0,3% | cata proteina pe zi (11, 7,5); cata pudra proteica pe zi (9, 4,8) | rescris |
| `magneziu-seara-somn-il-iei-doza` | 2.011 | 7,7 | 16 | 0,8% | cand se ia magneziu seara sau dimineata (28, **34,4**) | rescris |
| `creapure-vs-creatina-monohidrata-obisnuita` | 1.751 | 9,7 | 17 | 1,0% | creatina creapure (439, 12,1); creapure (258, 10,7) | retuș (link + meta) |

## Ce s-a schimbat la fiecare

### 1. Vitamina D3+K2 (`cand-se-ia-vitamina-d3-k2`)
- **Titlu:** „Când se ia vitamina D3 cu K2: dimineața sau seara, la ce masă” (înainte: „… la ce masă și cât de des”).
- **Titlu SEO:** „Când se ia vitamina D3 cu K2: dimineața sau seara?”.
- **Meta** nouă, cu „dimineața sau seara”, „cât timp” și anticoagulantele.
- **Primul paragraf** începe cu întrebarea exactă din Google („Când se ia vitamina D3 cu K2?”) și răspunsul îngroșat. Oamenii caută „cu K2”, nu „+K2”.
- **Secțiuni noi:**
  - tabelul „dimineața / prânz / seara”;
  - „Cum se ia, pas cu pas”;
  - „De ce sunt D3 și K2 în aceeași capsulă”, fără mențiune pentru combinație;
  - „Cât timp se ia”, pentru căutarea „menaq7 cat timp se ia”.
- **Întrebări frecvente:** 6 în loc de 5.
- **Scor și lungime:** de la 85/90 la **100/100**; de la 1.154 la 1.724 de cuvinte.
- **Surse:** Dawson-Hughes 2015, Mulligan 2010, Schurgers 2007, Reg. 432/2012.

### 2. Câtă proteină pe zi (`cata-proteina-trebuie-zi-calcul-greutate-obiectiv`)
- **Titlu:** „Câtă proteină pe zi: calcul pe kg, după greutate și obiectiv”.
- **Titlu SEO:** „Câtă proteină pe zi îți trebuie: calcul pe kg și tabel”.
- **Meta** cu cifrele (0,8 și 1,6–2,2 g/kg), pentru clic.
- **Tabel nou** cu totalul pe zi pentru 60–100 kg, ca cititorul să nu mai calculeze singur.
- **H2 nou** „Câtă pudră proteică pe zi”, cu un tabel pe porții, pentru căutarea „cata pudra proteica pe zi” (poziția 4,8).
- **Surse:** primele surse PubMed din articol: Morton 2018, Jäger 2017 (ISSN), Schoenfeld & Aragon 2018, Helms 2014, plus EFSA 2012.
- **Conformitate:**
  - mențiunea UE pentru proteine are acum link spre Reg. 432/2012;
  - rândul „Slăbit” din tabel a devenit „Antrenament de forță în deficit caloric”.
- **Scor:** de la 100/35 la **100/100**.

### 3. Magneziu seara (`magneziu-seara-somn-il-iei-doza`)
- **Problema:** oamenii caută „seara **sau** dimineața”, iar acolo eram pe pozițiile 34–40, pentru că articolul răspundea doar la „seara”.
- **Titlu:** „Magneziu seara sau dimineața: când se ia și ce doză”.
- **Titlu SEO:** „Magneziu seara sau dimineața? Când se ia și ce doză”.
- **Meta** nouă.
- **H2 nou** „Magneziu seara sau dimineața: ce alegi”, cu tabel și cu varianta împărțită (1 + 2 capsule). Totalul rămâne 3 capsule pe zi, ca pe etichetă.
- **Somnul** rămâne fără promisiune:
  - secțiunea „Magneziu și somn: ce spune UE și ce arată studiile” spune deschis că dovezile sunt slabe (Mah 2021, Arab 2023);
  - citează mențiunile UE reale pentru magneziu (oboseală, sistem nervos, mușchi, funcții psihologice), fără să le lege de somn;
  - pentru forma bisglicinat am adăugat Schuette 1994.
- **Scor:** de la 100/50 la **100/100**.

### 4. Scorțișoară Ceylon (`scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta`)
- **Rescris complet.** Era în formatul vechi: H2 goale, întrebări frecvente nerecunoscute ca FAQ, fără surse și fără „Articole Similare”.
- **Titlu:** „Scorțișoară Ceylon vs Cassia: diferențe și care e mai bună”.
- **Titlu SEO:** „Scorțișoară Ceylon vs Cassia: care e mai bună și de ce”, pentru căutările „care scorțișoară este mai bună” și „cea mai bună scorțișoară”.
- **Cifre concrete:**
  - cumarina din Cassia: 2.650–7.017 mg/kg (Blahová 2012);
  - doza tolerabilă: 0,1 mg/kg (EFSA, Abraham 2010);
  - un tabel cu câtă Cassia atinge limita la 80 kg, 60 kg și 20 kg (calcul aproximativ);
  - limitele din Reg. (CE) 1334/2008.
- **H2 noi:** „Care scorțișoară este mai bună” și „Cum recunoști scorțișoara Ceylon” (3 verificări).
- **Scoase:** „aurul condimentelor” și secțiunea „beneficii terapeutice”, împreună cu ancora ei.
- **Fără niciun efect de sănătate:** scorțișoara rămâne condiment. Recenzia Ranasinghe 2013 apare doar cu concluzia ei, că datele pe oameni sunt puține.
- **Linkuri:** cele fără legătură (vitamina K, creatina, ceai diuretic) au fost înlocuite cu rețete în care se folosește scorțișoara.
- **Scor:** de la 85/45 la **100/100**.

### 5. Creapure vs monohidrat (`creapure-vs-creatina-monohidrata-obisnuita`), doar retuș
- Era deja 100/100.
- Decizia din 16.11 rămâne: titlul **nu** se mută spre „creatina creapure”, ca să nu concureze cu pagina de produs.
- Primul paragraf are acum un link spre produs, cu ancora „creatina Creapure®”, și unul spre creatina micronizată.
- Titlul SEO a rămas. Meta descrierea e nouă: „Aceeași moleculă: compară eticheta, puritatea, doza zilnică de 3 g…”.

### 6–7. Ceai diuretic și taurina, lăsate neschimbate
- Amândouă au fost rescrise pe 16.11 (100/100), iar jumătate din perioada măsurată e dinaintea rescrierii.
- Google n-a avut încă timp să le reevalueze. O nouă rescriere după 12 zile ar strica măsurătoarea, așa că le comparăm tot pe 26.12, cu aceeași referință.
- La taurină, cea mai mare căutare e „taur max contraindicații” (537 de afișări, poziția 6,1). E produsul altei firme și nu îl numim.

## Linkuri interne noi, dinspre articole înrudite
Am adăugat câte o propoziție cu link în 6 articole, cu `build-linkuri.mjs`. Am schimbat doar corpul articolelor, nimic altceva:
- spre **D3+K2**: `cata-vitamina-d-zi-doze-analize-greseli`, `vitamina-d-iarna-scade-mentii`;
- spre **magneziu seara**: `zinc-magneziu-seara-combinatia-zma-explicata`, `semne-deficit-magneziu-sa-urmaresti`;
- spre **scorțișoară**, care avea doar 3 linkuri interne, toate de pe pagini fără legătură: `retete-crema-orez-6-idei-dulci-proteice`, `retete-rapide-proteina-whey-micul-dejun`.

Articolele rescrise se leagă și între ele: D3+K2 ↔ magneziu seara. „Câtă proteină” avea deja 32 de linkuri interne, iar Creapure 9.

## Ce rămâne (lotul următor)
Coada din `OPORTUNITATI-POZITII-8-20-2026-11-16.md` §A e terminată: toate cele 13 articole au fost rescrise pe 16.11. Din datele de azi, următoarele articole sunt pe pozițiile 5–10, au peste 1.000 de afișări și nu au fost rescrise:

| Articol | Afișări | Poziție | Clicuri |
|---|---|---|---|
| `epa-dha-explicate-cat-omega-3-trebuie-zi` | 1.937 | 6,4 | 51 |
| `leucina-aminoacidul-cheie-muschi` | 1.870 | 7,0 | 29 |
| `cand-se-ia-creatina-inainte-sau-dupa-antrenament` | 1.406 | 6,8 | **4** |
| `cand-se-ia-proteina` | 1.392 | 5,8 | 14 |
| `vitamina-c-fierul-iei-impreuna` | 1.373 | 6,9 | 10 |
| `creatina-si-retentia-de-apa` | 1.292 | 6,4 | 9 |
| `creatina-si-proteina-impreuna` | 1.228 | 5,0 | 29 |
| `cum-se-ia-creatina` | 1.109 | 7,2 | **2** |

Cele trei despre creatină (când se ia, cum se ia, retenția de apă) au CTR foarte mic. Înainte de rescriere merită verificat dacă nu își fac concurență între ele și cu produsul.

## Notate pentru după măsurătoarea din 26.12
- **Ceai diuretic:** sesiunea lotului 4 a propus un H2 pentru căutarea „cele mai bune pastile pentru eliminarea apei” (161 de afișări, poziția 35,6), cu mesajul „diureticele sunt medicamente, doar cu medicul”. Îl adăugăm după 26.12, ca să nu stricăm măsurătoarea rescrierii din 16.11.
- **Creatina:** comasarea `ce-este-creatina` / `la-ce-ajuta-creatina-mentiunea-autorizata` / `creatina-sau-creatinina-diferenta` nu e făcută de nicio sesiune. Se verifică împreună cu cele 3 articole de creatină din tabelul de mai sus.

---

# Lotul 2 (28.11.2026, noaptea)

Marius a zis „Da, pornește” pentru lotul următor, cu aceeași aprobare generală și aceleași reguli. Sursele sunt în `blog-automation/rescrieri-pozitii-5-10-lot2-2026-11-28/` (`BRIEF.md`, `build-*.mjs`, `.html`, `.meta.json`, `sync-titluri.mjs`, `fix-card-la-ce-ajuta.mjs`). Backup-ul înainte de scriere e în `backups/blog-pozitii-5-10-lot2-2026-11-28/`.

Textele le-au scris agenți după un brief comun. Eu le-am verificat și am corectat trei lucruri:
- am scos mențiunea „proteinele contribuie la menținerea unor oase normale”, pentru că formularea exactă din versiunea română a Reg. 432/2012 nu s-a putut confirma;
- am scos din tabelul de creatină coloana de 0,1 g/kg, pentru că dădea doze peste etichetă (la 100 kg rămâne maximul de pe etichetă, 30 g);
- am verificat cifra de 2.200 mg de creatină din Nitrox No-Stim în descrierea produsului din Admin.

Toate cele 8 articole au 100 SEO / 100 AI.

## Analiza de canibalizare la creatină (Search Console, 28 de zile)
| Pagina | Afișări | Poziție | Intenția reală | Decizie |
|---|---|---|---|---|
| `cand-se-ia-creatina-inainte-sau-dupa-antrenament` | 1.406 | 6,8 | momentul („înainte sau după”, 8–12; „dimineața sau seara”, 3,3) | retuș: titlu SEO, primul paragraf, H2 „dimineața sau seara” |
| `cum-se-ia-creatina` | 1.109 | 7,2 | doza („câte grame pe kg”, 6,9; „câte grame pe zi”, 32) | rescris pe doză; momentul doar cu link |
| `creatina-si-retentia-de-apa` | 1.292 | 6,4 | „creatina reține apă în corp” (7,1) | rescris |
| `ce-este-creatina` | 635 | **32,6** | „ce este / la ce ajută / beneficii” (35–50) | comasat (vezi mai jos) |
| `la-ce-ajuta-creatina-mentiunea-autorizata` | 34 | 7,4 | aceeași intenție | **301 → `ce-este-creatina`** |
| `creatina-sau-creatinina-diferenta` | – | 3–4,5 | „creatina vs creatinină” | rămâne separat, e deja în top 5 |

**Comasarea:** sesiunea lotului 4 apucase să publice o versiune nouă a `ce-este-creatina` (21:06 UTC), cu scorul 100/100. Are H2-ul „La ce ajută creatina: beneficiile autorizate în UE” și întrebările frecvente „La ce ajută creatina?” și „Care sunt beneficiile creatinei?”. Am păstrat versiunea ei și n-am mai rescris-o a doua oară.

Am făcut apoi redirectul 301 `/blogs/news/la-ce-ajuta-creatina-mentiunea-autorizata` → `/blogs/news/ce-este-creatina` (UrlRedirect 1760605700471). Articolul vechi e ascuns (nepublicat, nu șters), iar backup-ul lui e în același folder. Verificat cu curl: **301 → ce-este-creatina**. Cardul spre articolul vechi din `cand-se-ia-creatina-…` trimite acum direct la `ce-este-creatina`.

## Referința (29.10–25.11.2026) și ce s-a schimbat
| Articol | Afișări | Poziție | Clicuri | Ce s-a făcut |
|---|---|---|---|---|
| `epa-dha-explicate-cat-omega-3-trebuie-zi` | 1.937 | 6,4 | 51 | retuș; H2 nou „Câte capsule de Omega-3 pe zi” (căutarea era pe 33) |
| `leucina-aminoacidul-cheie-muschi` | 1.870 | 7,0 | 29 | retuș; titlul SEO scos de la „\| Prime” (regula de marcă); întrebare frecventă nouă „L-leucină / formula” |
| `cand-se-ia-proteina` | 1.392 | 5,8 | 14 | rescris complet (era fără FAQ și fără surse) |
| `vitamina-c-fierul-iei-impreuna` | 1.373 | 6,9 | 10 | retuș; titlul începe cu căutarea „fierul se ia cu vitamina C”; întrebare frecventă nouă despre pastila de fier (doar cu medicul) |
| `creatina-si-proteina-impreuna` | 1.228 | 5,0 | 29 | rescris complet; tabel „proteina vs creatina” |
| `cand-se-ia-creatina-inainte-sau-dupa-antrenament` | 1.406 | 6,8 | 4 | retuș (vezi analiza) |
| `cum-se-ia-creatina` | 1.109 | 7,2 | 2 | rescris complet, pe doză |
| `creatina-si-retentia-de-apa` | 1.292 | 6,4 | 9 | rescris complet; 6 surse PubMed, fără promisiuni despre „eliminarea apei” |

Titlurile, înainte → după (titlul articolului | titlul SEO):
- `cand-se-ia-creatina-inainte-sau-dupa-antrenament`: „Când se ia creatina: înainte sau după antrenament?” → „Când se ia creatina: înainte sau după antrenament?” | „Când se ia creatina: înainte sau după antrenament?” → „Creatina înainte sau după antrenament? Dimineața sau seara”
- `cand-se-ia-proteina`: „Când se ia proteina: înainte sau după antrenament?” → „Când se ia proteina: înainte sau după antrenament? Ce contează” | „Când se ia proteina: înainte sau după antrenament?” → „Proteina înainte sau după antrenament? Când se ia proteina”
- `creatina-si-proteina-impreuna`: „Creatină și proteină împreună: cum le combini corect” → „Creatina și proteina în același timp: se pot amesteca?” | „Creatină și proteină împreună: cum le combini corect” → „Creatina și proteina în același timp: cum le iei”
- `creatina-si-retentia-de-apa`: „Creatina și retenția de apă: cum te hidratezi corect” → „Creatina reține apă în corp? Cât, unde și dacă te deshidratează” | „Creatina și retenția de apă: cum te hidratezi corect” → „Creatina reține apă? Cât, unde și dacă deshidratează”
- `cum-se-ia-creatina`: „Cum se ia creatina: doza de pe etichetă” → „Câte grame de creatină pe zi și pe kg: cum se ia creatina” | „Cum se ia creatina: doza pe zi și momentul optim” → „Câte grame de creatină pe zi și pe kg: tabel și mod de luat”
- `epa-dha-explicate-cat-omega-3-trebuie-zi`: „EPA și DHA explicate: cât Omega-3 îți trebuie pe zi” → „EPA și DHA pe zi: cât Omega-3 îți trebuie și câte capsule iei” | „EPA și DHA: cât Omega-3 îți trebuie pe zi” → „EPA și DHA pe zi: 250 mg și câte capsule de Omega-3 iei”
- `leucina-aminoacidul-cheie-muschi`: „Leucina: ce este, unde se găsește și cum o iei” → „Leucina: ce este, în ce alimente se găsește și cum o iei” | „Leucina: ce este, în ce alimente se găsește | Prime” → „Leucina: ce este și în ce alimente se găsește (tabel)”
- `vitamina-c-fierul-iei-impreuna`: „Vitamina C și fierul: de ce le iei împreună” → „Fierul se ia cu vitamina C? Da, în aceeași masă: de ce și cum” | „Vitamina C și fierul: cum le combini la masă” → „Fierul se ia cu vitamina C? Cum le combini la masă”

Măsurăm la fel ca la lotul 1: pe 26.12.2026 și pe 23.01.2027.

## De verificat de Marius (nu e blocant)
- Imaginea principală de la `creatina-si-retentia-de-apa` are un text alternativ vechi, fără legătură cu articolul („În sfârșit: O metodă de hidratare…”). Nu l-am schimbat, pentru că imaginile nu s-au atins.
- La `epa-dha-…`, „Articole Similare” are doar 2 carduri, iar unul dintre ele duce la o colecție. Așa era și înainte.
- Articolele din lotul 2 n-au primit linkuri interne noi dinspre alte articole, pentru că se leagă deja între ele: creatina ↔ creatina, proteina ↔ proteina.
