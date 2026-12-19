# Linkuri interne spre pachete + Reduceri pe o pagină (19.12.2026)

Aprobat de Marius pe 19.12.2026: „B + Reduceri pe o pagină” (propunerea cu imagini: `seo/audit-produse-2026-12-17/linkuri-pachete-2026-12-19/`, artefact https://claude.ai/artifact/W4sMPe6wqNcibxQa6sjYQD). Scop: raportul audit produse §1b, indexarea pachetelor.

## Unde e
- **Copie de temă:** `Prime – linkuri spre pachete + Reduceri 48 (19.12)`, id **194713485687**, făcută cu themeDuplicate din tema live 194712928631 (cea publicată la 19.12, ~11:17). **Publicată de Marius pe 19.12.2026 (seara), verificată live.**
- Previzualizare: https://primesupplements.ro/products/creatina-monohidrat-micronized-300g-fara-aroma?preview_theme_id=194713485687 și https://primesupplements.ro/collections/reduceri?preview_theme_id=194713485687

## Ce s-a schimbat în copie (3 fișiere)
| Fișier | Ce face |
|---|---|
| `snippets/prime-pachete.liquid` (nou) | Caseta „Îl găsești și în pachet”: linkuri text spre pachetele care conțin produsul, cu prețul și economia (preț tăiat − preț, ascunsă dacă e 0). Doar pachetele disponibile. Numele scurt = titlul pachetului până la „:”; dacă două pachete au același nume scurt (ex. cele 2 „Pachet Recuperare” de pe glutamină), se afișează titlul întreg. |
| `snippets/prime-cos-merge-cu.liquid` | O singură linie adăugată la final: `{% render 'prime-pachete', product: product %}` (caseta apare sub „Merge perfect cu”, pe toate șabloanele de produs care au blocul Prime Coș). Restul fișierului identic cu live (MD5 verificat). |
| `templates/collection.pachete.json` (nou) | Copie a `templates/collection.json` cu `products_per_page` 48 în loc de 24 (restul identic: MD5 al formei minificate = cel al fișierului live, dc54e235…). |

## Ce s-a schimbat în magazin (date, nu temă)
- Definiție nouă de câmp: **Produs → prime.pachete** („Pachete care conțin produsul”, listă de produse), id MetafieldDefinition/554940236151.
- Câmpul completat pe **41 de produse componente** (scriptul `seo/audit-produse-2026-12-17/linkuri-pachete-2026-12-19/construieste-metafielduri.mjs`, date din Admin API `productVariantComponents` pe 19.12). Ordinea = economia din catalog, descrescător.
- Colecția **Reduceri** (`reduceri`, id 672296436087): `templateSuffix` = `pachete`. Tema live nu are șablonul, deci live rămâne pe cel implicit (verificat: 24 + 15, ca înainte) până la publicare.
- Nimic schimbat la prețuri, coduri, stocuri, statusuri, Christmas Sale.

## Verificat pe copie (19.12)
- Toate cele 41 de pagini de produs: lista afișată = exact pachetele așteptate și disponibile (0 diferențe). 38 din 39 de pachete primesc linkuri; Mix 9 batoane e „Stoc epuizat” și reapare singur când revine în stoc.
- Reduceri: 39 de pachete pe o singură pagină, fără paginare; canonical neschimbat.
- Desktop și mobil: `poze/07-…`, `08-…`, `09-…` din folderul propunerii.

## Atenție la publicare
- Copia e făcută din tema live de pe 19.12. **Dacă tema live se schimbă până la publicare** (altă sesiune, editorul de temă), schimbarea nu e în copie: se refac cele 3 fișiere pe o copie nouă (sunt aici, în acest folder).
- După publicare, `/collections/reduceri?page=2` rămâne o pagină goală (200, fără produse): e normal.
- Când apare un pachet nou sau se schimbă componentele: rulează din nou scriptul (actualizează `pachete-live-…json` și `componente-id-…json`) și trimite `metafieldsSet`.

## Nu e inclus (întrebare separată)
- „Ia pachetul” din coș (`snippets/prime-cos-cart.liquid`) are încă cele 19 pachete Black Friday (301) și nu apare; se poate repara cu aceleași date, dar e altă ofertă în coș, deci doar cu „da”.
