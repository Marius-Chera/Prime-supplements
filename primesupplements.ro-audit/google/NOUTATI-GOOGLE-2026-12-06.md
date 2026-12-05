# Noutăți Google 22.11–6.12.2026 și ce înseamnă pentru Prime Supplements

Cerut de Marius pe 6.12.2026: „ce a lansat Google nou în ultimele 2 săptămâni, am înțeles că putem vedea căutările din AI în Search Console”.

## Ce aveam deja (nu e nou pentru noi)
- Raportul „Generative AI features” din GSC îl folosim din 26.10 (`google/SEARCH-CONSOLE-RAPORT-COMPLET-2026-10-26.md`): atunci aveam 5.580 de afișări în 13 zile pe 313 pagini, aproape numai articole.
- Ce lipsea până acum: în raport erau numai afișări, fără clicuri și fără întrebările puse.

## Noutăți oficiale (Google Search Central, 1.12.2026)
Sursa: https://developers.google.com/search/blog/2026/12/search-generative-ai-insights

1. **Clicuri și CTR din AI** în raportul Generative AI (Search + Discover), cu aceleași filtre ca raportul Performance. Disponibil pentru toate site-urile din 1.12.
2. **Grupuri de întrebări AI și cota de afișare** (Insights → „Queries leading to your site” → cardul „Generative AI features”). Google nu arată întrebările individuale. Le grupează pe teme (top, în creștere, în scădere) și arată în câte dintre răspunsurile AI pe tema respectivă apare un link spre noi (intervale de 20 %, doar la grupuri cu peste 100 de afișări). Se lansează treptat, deocamdată doar la o parte dintre site-uri.
3. **Raportare AI pentru profilurile sociale** (YouTube, Instagram, TikTok, X), conectate în GSC ca „platform properties”.
4. **Grupuri de proprietăți**: un singur panou cu site-ul și rețelele sociale, cu trafic total și trafic din AI. Se creează automat dacă ai cel puțin o proprietate web și una socială verificate. Lansare treptată.

Sursa: https://developers.google.com/search/blog/2026/12/the-ai-search-conversation

5. **„Favorites”**: Preferred Sources și Follows din Discover devin o singură funcție. Există un buton „Favorite” pe care site-ul îl poate pune. Cine ne adaugă la favorite vede mai des linkurile noastre în AI Mode și AI Overviews, cu insigna „Favorite”. Pe 4.12 documentația a adăugat eticheta personalizabilă (`data-label`).
6. Recomandări Google pentru AI: conținut cu experiență proprie (teste, nu liste generice), poze și video pe pagini (1 din 5 căutări AI Mode folosește voce, poze sau documente), prezență pe rețele sociale și forumuri, dar doar autentic, fără recenzii plătite nedeclarate.

## Alte noutăți
- **Core update din decembrie 2026**, anunțat pe 24.11 (în aceeași zi s-a încheiat core update-ul din noiembrie). Nu a început până pe 6.12. Când începe, comparăm GSC înainte și după, nu cu o zi anterioară.
- 3.12: documentația caruselului de ecosistem acoperă și AI Mode. 2.12: ghidul AI features a fost mutat în ghidul de optimizare AI.
- **Merchant Center**: raportul „AI performance insights” (cum apar produsele în AI Mode) există doar în SUA, Canada, Australia, India și Noua Zeelandă, deci **nu în România**. Atributele conversaționale opționale (de exemplu `question_and_answer`) sunt documentate, dar nu se văd efecte în RO. Checkout-ul prin agenți (UCP) e doar în SUA, Canada și Australia.
- AI Mode, 23–24.11: tab-ul „Updates” pe desktop și ratingul magazinului pe reclamele Shopping. Informația vine din surse terțe și nu are efect direct pentru noi.

## Ce ne ajută concret
| # | Acțiune | Cine | Cost |
|---|---------|------|------|
| 1 | Citim clicurile și CTR-ul din AI pe ultimele 28 de zile, pe pagini, și comparăm cu afișările din 26.10 | Claude, din browserul aplicației (GSC e logat pe contact@) | 0 |
| 2 | Verificăm dacă avem deja cardul cu grupuri de întrebări AI în Insights. Dacă da, comparăm temele cu panelul AI din 13.12 (`/search`) | Claude | 0 |
| 3 | Conectăm Instagram, YouTube și TikTok Prime Supplements în GSC ca platform properties: primim date AI pentru rețele și, automat, panoul unificat | Marius aprobă; verificarea cere login pe fiecare rețea | 0 |
| 4 | Butonul „Favorite” pe site (temă, unpublished → publicare cu „da”) | Claude pregătește, Marius aprobă | 0 |
| 5 | Core update decembrie: instantaneu GSC înainte de lansare | Claude | 0 |
