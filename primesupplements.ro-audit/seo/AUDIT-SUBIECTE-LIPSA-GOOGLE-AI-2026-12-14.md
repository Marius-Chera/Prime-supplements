# Audit: subiecte de fitness și suplimente la care lipsim în Google și în AI (14.12.2026)

Cerut de Marius pe 14.12: „fă un audit în ce subiecte legate de fitness și suplimente lipsim din Google și căutări AI”. Doar citire; nimic modificat pe site, în panel sau în setări.

**Ce s-a făcut deja (nu se repetă):** Radar AI runda 3 (`RADAR-AI-LIPSA-2026-12-07.md`), golurile panelului (`RADAR-AI-GOLURI-PANEL-2026-12-10.md`), loturile 5–8 și „cel mai bun X”. Lotul 7 a acoperit deja sporturile, colagenul, turmericul, silimarina, nattokinaza, unturile, centura, keto, adolescenții, somnul, articulațiile și electroliții.

**Surse:**
- inventarul live: 213 articole publicate (sitemap), 142 programate (până pe 15.01.2027, din fișierele loturilor), 233 de produse, 21 de colecții și 22 de pagini;
- Search Console prin Prime Vizibilitate, perioada 14.11–11.12.2026: 1.954 de clicuri, 122.941 de afișări;
- Radarul AI (`/api/ai/stare`, `/api/ai/raspunsuri`);
- sugestiile Google România, pentru 126 de subiecte. Fiecare subiect a fost potrivit cu articolele după handle. Datele și scriptul sunt în `seo/date-subiecte-lipsa-2026-12-14/`.

**Limită:** nu avem volume exacte de căutare (nu avem Keyword Planner). „10 sugestii” în Google înseamnă cerere constantă, nu un număr de căutări.

---

## 0. Radarul AI nu mai măsoară nimic din 13.12

Runda 4 (13.12) și runda 5 (14.12, 04:00) s-au terminat cu **298 de erori din 298 de întrebări**. În panou scorul apare 0, dar nu e un scor real:
- **ChatGPT:** `404 – The model gpt-5-mini has been deprecated`. Modelul setat în Setări a fost retras de OpenAI. Trebuie ales alt model în Prime Vizibilitate → Vizibilitate AI → Setări.
- **Gemini:** `402 – Your prepayment credits are depleted`. S-au terminat creditele preplătite din AI Studio. Le poate reîncărca doar Marius (ai.studio/projects → Billing).

Urmarea: ultima măsurare validă rămâne cea din 7.12 (19,9/100). Cele 45 de întrebări adăugate pe 10.12 (colagen, ashwagandha, NAC, turmeric, sporturi etc.) nu au fost măsurate niciodată. Nici efectul celor ~170 de articole noi nu poate fi văzut până nu merge radarul din nou.

## 1. Google: problema e poziția, nu lipsa subiectelor

La produsele noastre principale avem pagini. Ce lipsește sunt pozițiile pe termenii mari (Search Console, 28 de zile):

| Căutare | Poziție | Afișări |
|---|---|---|
| creatina | 32,5 | 50 |
| suplimente sala | 32,8 | 171 |
| colagen hidrolizat | 39 | 427 |
| beneficii creatina / creatina ce este | 50–52 | 136 |
| aminoacizi esentiali | 49,8 | 59 |
| bcaa | 26,3 | 118 |
| omega 3 | 20,1 | 27 |
| proteina whey | 10,4 | 94 |

Aici nu ajută articole noi pe același subiect, pentru că ar concura între ele (vezi `canibalizare` în panou). Ajută paginile-pilon (`/pages/ghid-*`) întărite, legăturile interne și cele din afară (`LINKURI-TINTE-2026-12-09.md`). Articolele „cel mai bun X” programate 14–31.12 țintesc o parte din acești termeni.

## 2. Golurile reale de subiect (0 articole publicate sau programate)

### A. Ingrediente din PRODUSELE NOASTRE fără niciun articol (prioritate 1)
Le vindem, dar nimeni nu află asta din Google sau din AI.

| Subiect | În ce produse e | Cerere în Google (sugestii) | Atenție |
|---|---|---|---|
| **Citrulină** (malat) | Nitrox 3D, Nitrox No-Stim, Combat Pro, Combat Pro 2.0, Energy Pump | 10: „citrulina malat beneficii”, „capsule”, „pură” | fără mențiuni autorizate; doar ce arată studiile |
| **Arginină** | aceleași + Emperor Mass | 10: „arginina buvabila”, „beneficii” | idem |
| **Sinefrină** | Thermo Core, Fat Burning Booster, Combat Pro, Energy Pump | 10: „sinefrina ce este”, „pareri”, „beneficii” | sensibil: doza de pe etichetă, cine nu o ia, asocierea cu cafeina; fără slăbit sau „arde grăsimi” |
| **Tirozină** | Nitrox 3D, Combat Pro, Emperor Mass | 10: „tirozina ce este”, „beneficii” | fără mențiuni |
| **Cafeină la sală** (doză, când, câtă e prea multă) | toate pre-workout-urile, Thermo Core, Frutilu Energy | doar indirect (2 articole „fără cafeină”) | fără mențiuni autorizate; limita EFSA de 400 mg/zi |
| **Beta-alanină** | toate pre-workout-urile | 1 articol (despre etichetă) | lipsește „ce este, furnicăturile, doza” |
| **Ginseng** | Testo Revive (tinctură) | 10: „ginseng siberian”, „corean”, „roșu” | doar textul din avizul IBA 17092, cuvânt cu cuvânt |
| **Păducel și hibiscus** | Cardio Calm (tinctură) | 10: „paducel beneficii”, „ceai” | doar textul din avizul IBA 17091; nimic despre tensiune în afara avizului |
| **Emperor Mass, Testo Revive, Cardio Calm** | produse | 0 articole proprii (Testo Revive are 1 ascuns) | |

### B. Vitamine și minerale din Daily Vitamin Formula fără articol (prioritate 1, ușor de scris corect)
**Fier, calciu, seleniu, iod, acid folic, vitamina E, vitamina A, complexul B** au 0 articole, iar în Google au câte 10 sugestii fiecare. Toate au mențiuni autorizate în Reg. 432/2012, deci se pot scrie fără risc. Pe tema fierului există doar „vitamina C și fierul”.

### C. Fitness general: antrenament și calcule (cea mai mare cerere, 0 pagini)
Aici AI-ul ne citează cel mai rar: „generale” 4,8 și „informaționale” 5,4 la 7.12.

| Grup | Subiecte fără nicio pagină (toate cu 10 sugestii Google) |
|---|---|
| Plan și metodă | plan de antrenament pentru începători, full body, push pull legs, hipertrofie, progresie, deload, încălzire, câte seturi și repetări |
| Exerciții | genuflexiuni, deadlift (îndreptări), tracțiuni, flotări, exerciții pentru abdomen |
| Recuperare și mobilitate | stretching, mobilitate, cardio în zona 2, tendinită și dureri de genunchi la sală (fără sfat medical, doar „când mergi la medic”) |
| Calcule | **calculator de calorii / TDEE / macronutrienți**, procent de grăsime corporală, IMC, recompoziție corporală |
| Mâncare | alimente bogate în proteine, meal prep, clătite proteice, înghețată proteică |

**Propunere specială: un calculator interactiv** (calorii + proteine pe zi + macronutrienți) ca pagină `/pages/calculator-...`. Site-ul nu are niciunul (verificat în sitemap pe 14.12). E tipul de pagină la care Google și AI trimit linkuri, iar rezultatul poate recomanda direct Prime Whey sau Crema de orez. Avem deja articolul `cata-proteina-trebuie-zi-calcul-greutate-obiectiv`, la care calculatorul se poate lega.

### D. Mituri și întrebări de siguranță fără articol
- Creatina și căderea părului (chelie)
- Acneea: creatină și whey
- Proteinele și rinichii (pentru creatină există articol de contraindicații; pentru proteine, nu)
- Alcoolul și sala
- **Medicamentele GLP-1 (Ozempic etc.) și pierderea masei musculare**: subiect în creștere în 2026. Se scrie doar despre proteine și antrenament, cu „vorbește cu medicul”, fără să numim medicamentul ca recomandare.
- Menopauza și sala (proteine, creatină, D3, calciu)

### E. Suplimente pe care NU le vindem, dar care au cerere
Probiotice, melatonină, glucozamină, condroitină, MSM, acid hialuronic, cazeină, HMB, rhodiola, maca, tribulus, lion's mane, cordyceps, shilajit, berberină, psyllium, ZMA (avem un articol), **creatină sub formă de jeleuri** (în sugestiile Google la „creatina”).

Recomandare: scriem doar acolo unde există o legătură cinstită cu gama noastră:
- „cazeină sau whey seara?” → Prime Whey
- „creatină jeleuri sau pudră?” → creatina micronizată și Creatine Ready to Go
- „melatonină sau magneziu seara?” → magneziu bisglicinat
- „glucozamină sau colagen pentru articulații?” → Complete Collagen, doar cu mențiunea autorizată vitamina C–colagen
- „psyllium sau inulină?” → Fiber

Nu propunem tribulus, shilajit, berberină, maca sau lion's mane: nu le vindem, iar subiectele ar cere promisiuni interzise.

### F. AI: „cel mai bun magazin” și „unde cumpăr”
Acestea nu sunt goluri de subiect. Sunt goluri de surse din afara site-ului: AI citează supliscout (căzut), top15.ro, nutriland, Reddit și comparatoare. Sunt tratate deja în `LINKURI-TINTE-2026-12-09.md`, în planul pentru Reddit (29.11) și în Compari PPC; nu le dublăm aici.

## 3. Ordinea propusă

1. **Repornirea radarului AI**: alt model ChatGPT în Setări + credite Gemini (Marius). Fără el, nu putem măsura nimic din ce urmează.
2. **Lotul 9 (~20 de articole)**: punctele A + B (ingrediente din produsele noastre, vitamine și minerale din Daily Vitamin Formula), cu scor 100/100/100 și surse PubMed, ca la loturile anterioare.
3. **Calculatorul de calorii și proteine** (o pagină) + **lotul 10 (~25 de articole)** de antrenament și nutriție (punctul C), plus miturile de la punctul D.
4. Din punctul E, doar cele 5 comparații legate de produsele noastre.

Programarea poate începe după 15.01.2027, când se termină coada actuală, sau în paralel la 1–2 pe zi, dacă Marius vrea mai repede.

---

## 4. Rezultatul rundei 6 a Radarului AI (14.12, 14:10–17:27, doar ChatGPT `gpt-6.1-terra`)

Pornită la cererea lui Marius („Da, pornește-o”), cu Gemini oprit doar pe durata rundei (repornit la final). 149 de răspunsuri la 99 de întrebări; 3 erori temporare OpenAI (500). Cost: 5,74 USD. Fără Gemini nu s-a făcut verificarea afirmațiilor (fapte), care folosește Gemini.

| | Runda 6 (14.12, doar ChatGPT, model nou) | Runda 3 (7.12, ChatGPT + Gemini) |
|---|---|---|
| Scor | 18,9 | 19,9 |
| Fără întrebările de marcă | 14,8 | 13,3 |
| Cota de mențiuni | **15,6 %, la egalitate pe locul 1 cu GymBeam**; urmează Decathlon 13,8, Pro Nutrition 11,5, Nutriland 6,9 | 8,3 %, locul 4 |
| Confuzii | 0 | 0 |

**Atenție:** cifrele nu se compară direct cu runda 3. Diferă motorul (fără Gemini), modelul (`gpt-6.1-terra`) și întrebările, care se rotesc. Cota mare de mențiuni vine probabil și din model. Comparația corectă va fi luni, 21.12, cu ambele motoare, dacă Gemini are credite.

Pe categorii (întrebări la care apărem / total): marcă 8/8, produse 6/35, unde cumpăr 3/12, comparații 1/6, generale 1/14, informaționale 1/24.

**Unde apărem (în afara mărcii):** crema de orez (cea mai bună, cu arome, de unde cumpăr, cum se prepară: locurile 1–3), crema de ovăz, Glutamina Kyowa, izolatul 2 kg, Creatine Ready to Go, pachetul proteină + creatină, magazinul din Sibiu.

**Concluzia cea mai importantă: la întrebările informaționale lipsim deși avem deja articolele.** Din cele 23 de întrebări informaționale la care lipsim, ~20 au articol publicat pe aceeași temă: doza și momentul creatinei, proteine pe zi, glicerol, fibre de acacia, ceai diuretic, crom, colagen lichid, ashwagandha KSM-66, NAC, zinc, turmeric, silimarină, scorțișoară Ceylon, centura, gainer. ChatGPT citează aici NIH (ods.od.nih.gov: 77 de citări), PubMed, MedlinePlus și ausport.gov.au, nu magazine. Nu ne lipsesc subiectele, ci autoritatea de sursă. Teme încă fără articol publicat: „cât durează până se vede efectul creatinei” (niciun articol), keto, „omega-3 ce este” și „suplimente autorizate în UE” (ultimele trei sunt programate).

La „generale”, „unde cumpăr” și „produse” sunt citate magazinele: gymbeam, decathlon.ro (46 de citări, nou în top), pronutrition, nutriland, **redis.ro** (12 citări, sursă nouă, de verificat ce e) și suplimax. primesupplements.ro are 60 de citări, pe locul 2 după NIH.

**Ce schimbă asta în propunerile de mai sus:**
- Pentru AI, articolele informaționale noi aduc puțin în plus. Lotul 9 rămâne util mai ales pentru Google (ingredientele din produsele noastre).
- Pentru AI, pârghiile sunt: (1) citări externe pe paginile de magazin și de comparații (`LINKURI-TINTE-2026-12-09.md`, Decathlon/Pro Nutrition ca exemple de ce citează ChatGPT); (2) paginile de produs și colecție, care sunt citate la „produse” (de exemplu „Proteină whey 1 kg”, „whey fără zahăr adăugat”, „whey cu gust de ciocolată”, la care lipsim deși avem produsele); (3) un articol nou: „cât durează până se vede efectul creatinei”.

**Precizare la cota de mențiuni (14.12, la întrebarea lui Marius):** cei 15,6 % includ cele 16 răspunsuri la întrebări care ne numesc direct („Prime Supplements e de încredere?”, „Prime sau Genius?”), unde apărem mereu. Fără ele: GymBeam 16,9 %, Decathlon 14,9 %, Pro Nutrition 12,4 %, **Prime Supplements 9,0 % (locul 4)**, Nutriland 7,5 %. La runda 3, 8,3 % era tot cu întrebările de marcă incluse.
