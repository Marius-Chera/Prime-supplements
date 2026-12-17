# Scor SEO + AI pentru produsele noi (17.12.2026)

Regula lui Marius (17.12.2026): **orice produs nou pus în Shopify trebuie să aibă SEO 100/100 și AI 100/100** înainte de raportare.

`scor-produs.ts` folosește exact verificările aplicației Prime Vizibilitate (`prime-indexare`):
- **SEO** = `verificari()` din `prime-indexare/src/m/onpage.ts` pe pagina live (titlu 30–65 caractere, meta 110–170, un H1, text suficient, alt la poze, min. 3 linkuri interne, secțiuni de produs după tip, schema Product/Offer/Brand/BreadcrumbList/FAQPage), scor = ponderile trecute / ponderile totale.
- **AI** = auditul din `prime-indexare/src/ai/audit.ts` pe pagina produsului: robots.txt și cereri cu user-agentul fiecărui robot (OAI-SearchBot, ChatGPT-User, GPTBot, Googlebot, Bingbot, PerplexityBot, ClaudeBot…), text egal cu browserul, JSON-LD fără erori/dubluri, lang ro, canonical; 100 − 20 × grav − 4 × atenție.
- Titlul/meta unice nu se verifică aici (aplicația le verifică săptămânal pe tot site-ul): un titlu nou trebuie să nu repete altul.

Rulare (din acest folder; esbuild vine din `prime-indexare/node_modules`):
```
"../../../../prime-indexare/node_modules/.bin/esbuild" scor-produs.ts --bundle --platform=node --format=esm --outfile=scor-produs.mjs --log-level=warning
node scor-produs.mjs <handle> [<handle> ...]
```
Prima rulare (Shaker Frutilu 600 ml): SEO 93,1 (titlu 67 caractere) → titlul scurtat la 65 → **100 / 100**.
