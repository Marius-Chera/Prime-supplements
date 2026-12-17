# Diferență ramburs pe AWB – comanda eMAG #586953881 (17.12.2026)

Întrebarea Alexandrei (depozit): de ce AWB-ul Sameday arată **ramburs 128,02 lei**, iar Prime eMAG arată **126,98 lei**?

## Ce am verificat (doar citire, D1 `prime-emag`)
- Comanda, așa cum vine de la eMAG (`order/read`): 1 × Glicerol Max Pump, `sale_price` 85,9421 fără TVA, TVA 21 % → **103,99 lei**; `shipping_tax` **22,99 lei**; fără vouchere, fără alte taxe. Total = **126,98 lei**. Plată ramburs, livrare la easybox Penny Unirii Buzău.
- AWB-ul emis din aplicație (17.12, 11:37, tabela `awbs`): am trimis la eMAG **`cod` = 126,98 lei**. eMAG a răspuns cu AWB 4EMGLN204434135, curier „Emag SD Office Courier”.
- Eticheta tipărită arată 128,02 lei → **diferența de 1,04 lei a fost pusă de eMAG/Sameday după ce aplicația a trimis suma**, nu vine din calculul nostru.
- E prima comandă eMAG cu ramburs trimisă prin aplicație (celelalte 2 AWB-uri, 7 și 8.12, au fost cu plata cu cardul, ramburs 0), deci nu avem încă o a doua comandă pentru comparație.

## Ce înseamnă pentru depozit
- Factura se face pe **126,98 lei** (valoarea comenzii din eMAG). Nu se modifică nimic la colet.
- La AWB generat din eMAG, banii din ramburs îi încasează eMAG și îi decontează vânzătorului; nu-i primim direct de la curier.
- Nu am găsit în documentația API eMAG (`docs/emag-openapi-4.5.2.json`, câmpul `cod` = „Cash on delivery”) și nici public o explicație pentru cei 1,04 lei (posibil o taxă de ramburs adăugată clientului). **Nu e confirmat.**

## De verificat
1. Comanda în eMAG Marketplace (portalul vânzătorului): cât arată ca „total comandă” / ramburs.
2. La decontul eMAG: suma încasată pentru #586953881 (126,98 sau 128,02).
3. Dacă diferența se repetă la următoarele comenzi cu ramburs → tichet la suportul eMAG.
