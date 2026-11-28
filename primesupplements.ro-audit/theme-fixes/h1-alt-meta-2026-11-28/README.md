# Tema „Prime – H1 + alt (28.11)” (`194498068855`), copie a temei active `194497053047` (FAQ variante)

Cerut de Marius pe 28.11 („Fă-le acum”: corecturile mici de SEO, înainte de 1.12). Aspectul paginilor nu se schimbă: același font, aceeași mărime și poziție, verificat pe previzualizare.

| Fișier | Ce s-a schimbat |
|---|---|
| `sections/header.liquid` | Logo-ul are `alt="{{ shop.name }}"` (înainte avea `alt=""` + un span sr-only). Pe homepage nu mai e H1, ci link, ca pe restul paginilor. |
| `sections/slideshow.liquid` | Titlul primului slide e H1 pe homepage (prima secțiune: „Hardcore sports nutrition”) și pe contact (`slideshow_WqzBQV`: „Ai întrebări?”), ca pe „Despre noi” din 22.10. |
| `snippets/prime-cos-card.liquid` | Cardurile „Merge perfect cu” au alt = alt-ul pozei sau numele produsului (înainte `alt=""`). |
| `layout/theme.liquid` | Meta description pe homepage: „… Livrare rapidă în România.” (168 de caractere în loc de 174). |

Verificare pe previzualizare (homepage, contact, despre noi, Omega-3, colecția Creatină, un articol): exact un H1 pe fiecare pagină și 0 imagini fără alt (homepage: 0 din 121; Omega-3: 0 din 28).
Publicarea o face Marius.
