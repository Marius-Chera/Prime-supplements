# Comanda minimă de 100 lei (13.12.2026)

Cererea lui Marius (13.12.2026): „aș vrea comanda minimă de 100 lei pe site indiferent de situație, doar excepții când se folosesc vouchere aplicate de afiliații noștri”. Și apoi: „să nu se aplice la comenzile cu voucher; de exemplu, dacă are voucher de 500 lei, pune în coș produse de 500 lei și practic plătește doar transportul, 20 lei”.

## Regula
- **Ce se verifică:** valoarea produselor din coș, înainte de reduceri (`cart.original_total_price`), trebuie să fie de minimum 100 lei.
- **Excepția:** comenzile cu un **voucher**, adică un cod cu sumă fixă (`value_type == fixed_amount`). Aici intră voucherele lunare ale sportivilor (de ex. `…500DECEMBRIE2026`) și voucherele de comision `AF-` / „Voucher comision afiliat …”. Cu voucher, minimul nu mai contează, nici dacă totalul ajunge la 0 lei.
- **Coduri care nu scot minimul:**
  - codurile procentuale: afiliați 10 %, WELCOME5, CHRISTMAS10;
  - codurile Prime Puncte `PP-`;
  - cupoanele Judge.me `RECENZIE-`.
- **Ce vede clientul sub 100 lei:**
  - mesajul „Comanda minimă pe site este de 100 lei. Mai adaugă produse de X lei…”;
  - butonul „Finalizează comanda” e dezactivat în sertarul coșului și în pagina coșului;
  - butoanele de plată rapidă din coș sunt ascunse; pe paginile de produs, „Cumpără acum” e deja oprit (`show_payment_button: false`).
- **Unde aplică voucherul:** mesajul îl trimite la caseta „Ai un cod de reducere?” din coș.

## Fișiere
- `prime-comanda-minima.liquid` → `snippets/prime-comanda-minima.liquid` (nou)
- `cart-drawer.liquid` → `sections/cart-drawer.liquid` (+1 render, înainte de formularul cu butoanele)
- `main-cart.liquid` → `sections/main-cart.liquid` (+1 render, înainte de formularul de finalizare)
- `*.original.liquid` = varianta de dinainte

**Tema:** `194655584631` „Prime – comanda minimă 100 lei (13.12)”, copie a temei live 194655060343. Publicată de Marius pe 14.12.2026 (tema MAIN); verificată live. Fișierele urcate sunt verificate cu checksum MD5, identice cu cele de aici.

## Test (13.12.2026, preview cu `?preview_theme_id=194655584631`)
| Coș | Rezultat |
|---|---|
| D3+K2, 55 lei | blocat (coș + sertar), „Mai adaugă 45,00 lei” |
| 2 × D3+K2, 110 lei | merge |
| 55 lei + WELCOME5 | blocat (cod procentual) |
| 55 lei + voucher cu sumă fixă (total 0 lei) | merge |

Coșul a fost golit după test, iar codurile au fost scoase din coș. Nu s-a intrat în checkout.

## Limita
E o regulă din temă. Pe planul Grow, validarea direct în checkout cu o aplicație proprie (Shopify Functions) nu e permisă: merge doar pe Plus. Cine deschide direct linkul de checkout poate ocoli regula. Varianta fără ocoliri e o aplicație din App Store, cu cost lunar.
