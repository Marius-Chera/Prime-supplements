# Încasările la sălile cu raft Prime în consignație – propunere (1.12.2026)

Pornire: discuția din grupul WhatsApp „Contabilitate PRIME – EUROTAX” din 1.12 (18:00–18:09). La Extrem Nicola Sport SRL (Baia Mare, prin Oiegas) contabilitatea vede facturi neîncasate (PRS15166 din 13.09 și PRS15912 din 15.10, total ~1.891 lei), iar agentul (Alexandru Trif) spune că ~1.022 lei din sold e „marfă la raft”, adică facturată dar încă nevândută. Sala plătește doar ce vinde, deci soldul nu ajunge niciodată la 0 și nimeni nu știe ce e restanță reală.

Ce exista deja în repo: procesul-verbal de consignație din contractul agentului (`agenti/CONTRACT-AGENT-VANZARI-TRIF-2026-11-02.md`, Anexa 2): marfa rămâne a Prime până la facturare, inventar lunar, se facturează lunar doar ce s-a vândut, plata în 14 zile, lipsurile se plătesc la preț B2B. Problema e că în practică stocul de raft s-a facturat la livrare, nu prin acest flux.

## Cauza
Se amestecă două lucruri pe aceeași factură: **marfa vândută** (datorie reală a sălii) și **marfa de pe raft** (încă a noastră). Cât timp raftul e facturat la livrare, orice fișă de client arată o „restanță” care de fapt e stoc.

## Regula propusă (pentru rafturile noi și, treptat, pentru cele existente)
1. **La instalarea raftului: aviz de însoțire, nu factură.** Marfa pleacă din Oblio pe aviz cu mențiunea „marfă în consignație conform PV nr. …”, într-o gestiune separată pe sală (ex. „Consignație – Extrem Nicola”). Stocul rămâne al Prime, nu apare nicio datorie la client.
2. **Lunar, în ultima săptămână: inventarul raftului.** Agentul numără raftul (sau trimite poza raftului + lista). Vândut = stoc predat + completări − stoc numărat.
3. **O singură factură de regularizare pe lună, pe sală**, doar pentru ce s-a vândut, din gestiunea de consignație, cu termen 14 zile. Fiscal, la consignație livrarea are loc când sala vinde, iar factura se emite cel târziu pe 15 ale lunii următoare (de confirmat de Eurotax).
4. **Completarea raftului = alt aviz**, nu factură.
5. **Încasarea:** doar prin OP, cu numărul facturii în explicație. Orice factură de regularizare neplătită după 14 zile e restanță reală și se cere, fără discuție despre raft.
6. **Un singur canal pentru solduri:** Eurotax trimite confirmarea de sold, dar înainte o verifică cu agentul (cererea lor din grup: „să fim atenți și siguri”), ca să nu iasă tensiuni cu sala.

Rezultat: soldul clientului = doar facturi de regularizare (bani reali de încasat), iar „marfa la raft” se vede separat, ca stoc al nostru, în gestiunea sălii.

## Ce facem cu sălile unde raftul s-a facturat deja (ex. Extrem Nicola)
Două variante, de ales cu Eurotax:
- **A (curată):** storno pe partea nevândută (~1.022 lei la Extrem Nicola) + aviz în gestiunea de consignație. Rămâne de încasat doar diferența (~870 lei), care e restanță reală. De aici înainte, regula de mai sus.
- **B (fără storno):** facturile rămân, dar în fișa sălii se notează „X lei acoperiți de marfă la raft”, iar sala plătește lunar pe măsură ce vinde. Mai simplu acum, dar confuzia rămâne până se golește raftul; TVA-ul pe stocul de raft e deja plătit de noi.

Recomandarea: A, câte o sală pe rând, începând cu Extrem Nicola.

## Fișa raftului (pe sală)
| Coloană | Ce conține |
|---|---|
| Stoc predat (aviz) | produs, cantitate, valoare B2B |
| Completări | avize ulterioare |
| Inventar lunar | data, cantitatea numărată, cine a numărat |
| Vândut în lună | calculat, = factura de regularizare |
| Factura / încasare | nr. PRS, scadență, data plății |
| Valoare la raft | stoc rămas × preț B2B (al nostru, nu datorie) |

Se poate ține ca modul „Rafturi” în aplicația Prime B2B (agentul introduce inventarul de pe telefon, aplicația calculează vândutul, propune factura în Oblio, încasarea vine din Total Admin ca la comenzile B2B). Nu e construit; e propunere.
