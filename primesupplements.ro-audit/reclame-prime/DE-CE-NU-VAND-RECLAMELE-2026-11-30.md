# De ce nu aduc reclamele comenzi (30.11.2026)

Întrebarea lui Marius: „de ce nu aduc reclamele comenzi? sunt prea mici bugetele?”. Analiză doar pe date citite, fără nicio modificare. Surse: Meta prin Windsor (16–30.11, campaniile [NOU]), Shopify Analytics (sesiuni pe pagina de intrare × sursă × dispozitiv, 16–30.11), Reclame Prime (`/claude/strategy`) și pagina Prime Whey 2 kg pe mobil.

## Pe scurt
**Bugetele nu sunt problema.** Unde există interes (cremă de orez, căutările pe Google), reclamele vând. La Prime Whey și la creatină, Meta aduce clicuri, dar oamenii nu ajung pe pagină sau pleacă imediat. Cu mai mulți bani am fi cumpărat doar mai multe clicuri de felul ăsta.

## 1. Drumul de la reclamă la comandă (Meta, 16–30.11)

| Campanie | Cheltuit | Clicuri pe link | Au încărcat pagina | % | Adăugat în coș | Comenzi (Meta) |
|---|---:|---:|---:|---:|---:|---:|
| Cremă de orez | 462 lei | 281 | 163 | **58 %** | 21 | 7 |
| Prime Whey | 363 lei | 267 | 73 | **27 %** | 4 | 0 |
| Creatină Creapure | 277 lei | 144 | 21 | **15 %** | 1 | 0 |

- În mod normal, 60–80 % dintre clicuri ajung pe pagină. La crema de orez rata e normală. La Whey și la creatină, cei mai mulți apasă pe reclamă și închid înainte să se încarce pagina. Tipic pentru clicurile din curiozitate sau din greșeală, mai ales pe Instagram (Whey: 89 de clicuri, 18 pagini încărcate).
- Linkurile sunt corecte: răspund 200 în 0,3–0,6 s, fără redirect. Pe mobil pagina se încarcă rapid (LCP ~0,4 s din cache). În Search Console, toate cele 257 de URL-uri sunt „bune” (`viteza-2026-11-17`). Așa că problema nu e la site.

## 2. Aceeași pagină, alt public (Shopify, Prime Whey 2 kg, 16–30.11)

| De unde vine vizita | Vizite | Pleacă imediat | Au pus în coș | Au cumpărat |
|---|---:|---:|---:|---:|
| Fără sursă (direct, organic) | 93 | 65 % | 18 (19 %) | 8 |
| Google | 70 | 70 % | 8 (11 %) | 5 |
| **Facebook / Instagram** | **105** | **85 %** | **2 (2 %)** | **0** |

Pe aceeași pagină, cine caută deja proteină pune în coș de 5–10 ori mai des decât cine vine din reclama Meta. Deci pagina e bună, iar publicul din Meta nu e pregătit să cumpere.

## 3. De ce tocmai Whey și creatina
- Sunt produse pe care oamenii le cumpără de unde le cumpără mereu. Pe un public rece care nu ne cunoaște, nu le schimbă o reclamă văzută în feed. Crema de orez e altfel: e un produs pe care nu-l găsesc oriunde, așa că reclama le arată ceva nou.
- Prime Whey 2 kg costă 390 lei. E o sumă mare pentru prima comandă de la o marcă necunoscută, chiar dacă la prețul pe gramul de proteină e locul 2 din 23 de mărci românești (`seo/studiu-pret-proteina-2026/RAPORT.md`).
- Creapure® costă 115 lei, iar pe piață creatina pornește de la ~14 lei/100 g (GymBeam). Cine nu știe ce e Creapure® vede doar prețul.
- Pe Google, cine scrie „proteină whey” caută deja să cumpere. Așa se explică ROAS-ul real de 7,3 la Search Prime Whey.

## 4. Alte cauze verificate
- **Purchase dublat în Meta:** reparat pe 26.11 (D11). Campaniile [NOU] au învățat însă 10 zile pe date umflate de ~2,5 ori, deci o parte din învățare e greșită.
- **Lipsește `utm_campaign`** pe o parte din comenzi, așa că ROAS-ul real din aplicație e parțial estimat. Asta nu schimbă concluzia.
- **PMax Volum (Google):** Google raportează ~74 de conversii, iar Shopify vede ~2 comenzi venite din ultimul clic. Google își atribuie vânzări pe care le-ar fi făcut oricum alte canale.

## 5. Ce se poate face, fără bani în plus (fiecare doar cu „da”)
1. **După ieșirea din învățare (~5–7.12):** mutăm bugetul Meta de la Whey și creatină la crema de orez, singura care vinde pe Meta. Whey și creatina rămân pe Google Search, unde se vând.
2. **Whey pe Meta, dacă rămâne:** linkul să ducă la 1 kg (215 lei) sau la un pachet de început, nu la tubul de 390 lei. Textul reclamei să pună în față „81,5 % proteine, cel mai bun preț pe gram”, nu doar produsul.
3. **Creatina pe Meta:** reclama la creatina micronizată (69 lei, redusă de la 98 pe 29.11), nu la Creapure® (115 lei).
4. **Plasamente:** scoatem Audience Network (puțini bani, dar clicuri fără vizite) și urmărim Instagram separat.
5. **Public cald:** regula din 19.11 spune „doar public rece”. Cei care au vizitat site-ul sau au pus în coș sunt de obicei publicul care cumpără cel mai ieftin. Dacă vrei, facem un test mic (ex. 5 lei/zi din aceiași 2.000). E decizia ta, pentru că schimbă regula.

## 6. Instagram „Cumpără acum” (verificat de Marius pe telefon, 30.11)
Pe profil nu apare și **nici nu poate apărea**: Instagram Shopping (butonul permanent pe profil) nu e disponibil în România (24.11). Bara „Cumpără acum” apare doar la cei cărora Instagram le arată postarea ca reclamă (#16, activă: 633 de afișări, 15 clicuri). Pe profil, cumpărarea merge prin cele 4 linkuri din bio. De îmbunătățit tot de pe telefon: descrierea profilului e în engleză și generală („Empowering champions…”). O descriere în română, cu ce vindem și „Livrare gratuită de la 300 lei”, ar ajuta mai mult.

## 7. Pregătit pe 30.11 (Marius: „Da, pregătește”) – nimic pornit
- **Propunerea #17** (tab-ul „Creare”): 2 reclame noi în ad set-ul [NOU] 2 Prime Whey, cu link spre **Prime Whey 1 kg (215 lei)**. Pozele `prime-whey-1kg-salted-caramel-sala-1/2.jpg` sunt din Files, deja verificate pe 15.11. Meta a validat (validate_only): OK.
- **Propunerea #18**: 2 reclame noi în ad set-ul [NOU] 3 Creatina, cu link spre **creatina micronizată 300 g (69 lei)**. Pozele: `prime-creatina-micronizata-300g-sala-1/2.jpg`. Mențiunea de sănătate e cea autorizată, cu condiția de 3 g/zi. Meta: OK.
- Specificația: `reclame-prime/propuneri/2026-11-30-meta-whey-1kg-creatina-micronizata.json` (în repo-ul aplicației).
- **Când:** după ieșirea din învățare, ~5–7.12. O reclamă nouă într-un ad set aflat în învățare îl repornește în învățare. Marius apasă „Acceptă și pornește”. Când pornesc reclamele noi, reclamele vechi spre 2 kg și Creapure® se opresc în același ad set, cu „da”.
- **Mutarea bugetului (tot ~5–7.12, cu „da”, din Campanii → Buget):** totalul Meta rămâne 64 lei/zi. Propunere: Cremă de orez 27→40, Prime Whey 21→14, Creatina 16→10. Cifrele finale se aleg în ziua respectivă, după comenzile reale.
- **Audience Network:** aplicația nu schimbă plasamentele unui ad set existent. Se scoate din Ads Manager (ad set → Placements → debifezi Audience Network) de Marius, sau de Claude cu „da” prin Windsor.
