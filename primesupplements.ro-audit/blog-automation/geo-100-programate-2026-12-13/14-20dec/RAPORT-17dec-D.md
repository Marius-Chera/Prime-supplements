# GEO 100 – articolele programate pe 17.12.2026 (agent D, 13.12.2026)

| handle | dată | înainte SEO/AI/GEO | după | ce ai schimbat |
|---|---|---|---|---|
| ashwagandha-cand-se-ia-dimineata-sau-seara | 2026-12-17T08:00:00Z | 100/100/75 | 100/100/100 | „Articol verificat pe 13 decembrie 2026.” înainte de Surse; H2 „Înainte sau după masă și cu ce se bea?” (titlu-întrebare, ancora `masa` neschimbată, cuprinsul actualizat) |
| suplimente-romanesti-fabricate-in-ue-ce-scrie-pe-eticheta | 2026-12-17T11:00:00Z | 100/100/90 | 100/100/100 | paragraful „Limitele dovezilor” în Surse (legislația nu garantează calitatea unui produs, ISO 22000 certifică sistemul, nu lotul; lucrările ISSN și meta-analiza sunt pe adulți care se antrenează și nu au testat produsele noastre) |
| batoane-proteice-cum-alegi | 2026-12-17T15:00:00Z | 100/100/75 | 100/100/100 | data la vedere înainte de Surse + „Limitele dovezilor” (lucrarea cu batoane: mică, 23 de femei, alte batoane; analiza despre polioli: doze și persoane diferite; niciuna nu a testat batoanele Prime Supplements). La upload am tastat greșit „puși” în loc de „puse” într-o casetă din „Articole Similare” (acordul e corect și așa); local am aliniat fișierul la Shopify, fără a doua mutație |
| ashwagandha-sau-magneziu-bisglicinat | 2026-12-17T18:00:00Z | 100/100/85 | 100/100/100 | data la vedere înainte de Surse |

Articole rămase sub 100: niciunul.

Toate 4 verificate după upload: body IDENTIC cu fișierul local, chirilice 0, `isPublished: false`, `publishedAt` neschimbat. Metafield-urile `custom.scor_seo/ai/geo` = 100 și `custom.scor_lipsuri` = „—” sunt setate. Fișierele din loturi au fost suprascrise cu body-ul final (lot7: cele două despre ashwagandha, lot5: suplimente-romanesti, lot6: batoane). Script de reparații: `_tools/rep-17dec-D.mjs`.

Notă pentru `_tools/mutatii.txt`: mutația body cere `$body: HTML!`, nu `String!` (cu `String!` e respinsă înainte să ruleze).
