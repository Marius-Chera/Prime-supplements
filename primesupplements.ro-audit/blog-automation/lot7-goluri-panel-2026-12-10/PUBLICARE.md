# Publicarea unui articol din lotul 7 (aceeași procedură ca la loturile 5 și 6)

Faci EXACT acești pași pentru articolul indicat în mesaj, nimic altceva în magazin.

1. Încarcă uneltele: ToolSearch `select:mcp__d8dffee0-8549-4018-8f6d-821e92b7bd81__graphql_query,mcp__d8dffee0-8549-4018-8f6d-821e92b7bd81__graphql_mutation`.
2. Verifică din nou că handle-ul nu există: `articles(first:1, query:"handle:<handle>") { nodes { id handle } }`. Dacă există, te oprești și raportezi.
3. Citește fișierul `<handle>.html` (versiunea de pe disc, după ultimul build) și `<handle>.meta.json`.
4. `articleCreate` cu variabile (nu lipi HTML-ul în textul mutației):
```graphql
mutation($article: ArticleCreateInput!) { articleCreate(article: $article) { article { id handle isPublished publishedAt image { url altText } tags } userErrors { field message code } } }
```
`article` = { blogId: "gid://shopify/Blog/116352287095", title, handle, body (HTML-ul din fișier, caracter cu caracter, cu diacritice; fără nimic adăugat sau scos), summary, author: { name: "Marius Chera" }, tags, image: { url, altText } (cele din mesaj), isPublished și publishDate (cele din mesaj: pentru o oră din viitor `isPublished: false` + `publishDate` UTC ISO; pentru publicare imediată `isPublished: true` fără publishDate), metafields: [ { namespace: "global", key: "title_tag", type: "single_line_text_field", value: seoTitle }, { namespace: "global", key: "description_tag", type: "single_line_text_field", value: seoDesc } ] } – ambele câmpuri SEO în aceeași mutație.
5. Dacă mutația e respinsă înainte de trimitere, corectezi și o retrimiți. Dacă a fost trimisă și rezultatul e neclar, NU o retrimiți: citești articolul și raportezi.
6. Scrie `id`-ul primit în `<handle>.meta.json` (câmpurile `id`, `publishDate`, `image`, `imageAlt`) cu un mic script node sau Edit.
7. Raport scurt: id, handle, isPublished, publishedAt, imaginea, userErrors. Nu modifica alt articol, produs, fișier sau temă. Fără commit.
