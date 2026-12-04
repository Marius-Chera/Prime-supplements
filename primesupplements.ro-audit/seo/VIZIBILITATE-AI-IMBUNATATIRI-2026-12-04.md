# Vizibilitate Prime AI – verificare și ce putem îmbunătăți (04.12.2026)

Verificat doar prin citire (API-ul aplicației cu CLAUDE_TOKEN + codul din `prime-indexare/src/ai/`). Nimic modificat.

## Starea de azi
- 2 runde: 28.11 (doar ChatGPT) 14,7/100; 30.11 (ChatGPT + Gemini, 276 de răspunsuri, 5,31 USD) **16,2/100**. Următoarea: luni 7.12, 04:00. Cost decembrie: 0 până acum; estimare ~6,6 USD/rundă, deci ~27 USD/lună (sub plafonul de 50).
- Pe motoare: ChatGPT 18,4, Gemini 13,9. Share of voice 6,2 % (locul 5 după GymBeam, MyProtein, eMAG, Genius).
- Pe categorii: marcă 99,3 · produse 20,3 · comparații 14,7 · unde cumpăr 7,7 · generale 5,4 · informaționale 1,9.
- **Din 77 de răspunsuri care ne pomenesc, 44 sunt la întrebări cu numele nostru.** La întrebările fără numele nostru apărem în 33 din 232 (~14 %).
- primesupplements.ro e totuși cel mai citat domeniu (166 de citări), dar aproape numai la întrebările de marcă.
- Audit AI 29.11: 100/100; singura notă: `/llms.txt` e fișierul generic Shopify.

## Ce spune AI-ul greșit despre noi (real, de reparat pe site / în surse)
1. **Livrare gratuită „peste 700 RON”**: ChatGPT citează pagina Termeni și condiții (de 2 ori) și zice că paginile se contrazic. De verificat textul live al paginii (cererea de azi a fost blocată).
2. **Netopia**: ChatGPT + Gemini (la „e site sigur?”/„e de încredere?”). Netopia a fost scoasă din pagini pe 15.11, deci e index vechi; de retrimis paginile la Bing și de verificat că nu mai apare nicăieri (descrieri SEO, FAQ, pagina pentru asistenți AI).
3. **Programul**: „L–V 08:00–18:00” și „09:00–17:00” (corect: L–V 10–18, S 10–16). Undeva pe site (contact / livrare) e un program vechi.
4. Confuzii: 14 răspunsuri cu PRIME Hydration/QNT; apar și drinkprime.com și primesupplements.uk ca surse.
5. Lipsim la „magazin de suplimente deschis sâmbăta în Sibiu”, deși PrimeStore e deschis sâmbăta → semnal local slab.

## Îmbunătățiri propuse în aplicație
1. **Fișa de adevăr dă alarme false** (~7 din 14): „fondat în 2022” marcat ca fondator greșit, „adresă, telefon, e-mail” (fără adresă) marcat ca adresă greșită, „1–3 zile lucrătoare” marcat ca cost de livrare greșit. Reguli mai stricte în `verificaFapte` + teste.
2. **Scor fără întrebările de marcă** afișat lângă scorul total (marca are 99 și umflă media).
3. **Sursa fiecărei greșeli**: URL-ul citat lângă fapta greșită („pagina X spune 700 RON”).
4. **Buton „Retrimite la Bing”** pentru paginile unde AI-ul citește informații vechi.
5. **Tendință pe întrebare**: ce întrebări am câștigat/pierdut față de runda trecută.
6. **Confuzii**: listă cu întrebările și sursele confuze (drinkprime.com etc.).
7. **Întrebări locale Sibiu** în bancă (deschis sâmbăta, magazin fizic, ridicare personală).
8. Fazele 2–4 din propunere (produse, conținut + semnale externe, atribuire) așteaptă OK-ul lui Marius. Perplexity rămâne exclus (decizia din 28.11).

## Făcut pe 04.12 (punctele 1–3)
- Fișa de adevăr: 14 → 8 greșeli în runda 30.11, toate reale. Scor fără marcă: 9,8 (23/232 numiți). Paginile citate apar lângă fiecare greșeală.
- Site (Shopify, doar citire): „700 RON” și „Netopia” nu mai există în pagini/politici → index vechi. ChatGPT citează `/pages/termeni-și-condiții` (cu diacritice), care nu există și nu are redirecționare. „09:00–17:00” e în `politica-de-livrare`; „08:00–18:00” nu e în pagini.
- Redirecționarea `/pages/termeni-și-condiții` → `/pages/termeni-si-conditii` **exista deja** (salvată codat, id 1741993673079), verificată live 04.12 – nu a trebuit creată.
- De decis de Marius: ce program de procesare e corect în Politica de livrare (09–17 sau „până la 15:00 pleacă în aceeași zi”).
