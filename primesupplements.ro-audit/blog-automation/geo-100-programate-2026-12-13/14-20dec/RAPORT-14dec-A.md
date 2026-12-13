# Raport GEO 100 – articolele din 14.12.2026 (grupa A)

| handle | dată | înainte SEO/AI/GEO | după | ce ai schimbat |
|---|---|---|---|---|
| turmeric-cand-se-ia-capsule-sau-pudra | 2026-12-14 08:00 UTC | 100/100/65 | 100/100/100 | dată la vedere („Articol verificat pe 13 decembrie 2026”) înainte de Surse; paragraf „Limitele dovezilor” în Surse; H2 „Dimineața sau seara: ce alegi” → „Dimineața sau seara: când iei capsula?” (și în cuprins, ancora neschimbată); 1.805 cuvinte |
| magneziu-bisglicinat-vs-citrat | 2026-12-14 11:00 UTC | 100/100/85 | 100/100/100 | dată la vedere înainte de Surse; 1.772 cuvinte |
| proteina-whey-la-plic-pentru-drum | 2026-12-14 15:00 UTC | 100/100/75 | 100/100/100 | dată la vedere înainte de Surse; paragraf „Limitele dovezilor” în Surse; 1.838 cuvinte |
| turmeric-contraindicatii-cine-nu-il-ia | 2026-12-14 18:00 UTC | 100/100/85 | 100/100/100 | dată la vedere înainte de Surse; 1.794 cuvinte |

Niciun articol rămas sub 100. Toate urcate doar cu body (verificat IDENTIC, chirilice 0, isPublished false, publishedAt neschimbat); metafield-uri custom.scor_seo/ai/geo = 100, scor_lipsuri = „—”. Fișierele din lot6/lot7 suprascrise cu body-ul final. Fără PMID noi.

Notă pentru coordonator: în `_tools/mutatii.txt`, mutația 1 trebuie să declare `$body: HTML!` (cu `String!` e respinsă de schemă, fără să se trimită). Am adăugat `_tools/check-update.mjs`: verifică direct răspunsul `articleUpdate { article { handle body ... } }`, deci nu mai e nevoie de citirea separată.
