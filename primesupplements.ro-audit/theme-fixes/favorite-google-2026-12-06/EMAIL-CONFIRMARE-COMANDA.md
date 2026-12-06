# Rândul „preferate în Google” în e-mailul de confirmare a comenzii (Shopify)

Pregătit pe 6.12.2026, pasul 3 din `google/PLAN-NOUTATI-GOOGLE-AI-2026-12-06.md`. **Aplicat pe 6.12** (Marius: „Da, pune-l”), cu rândul în varianta cu `class="container"` (aceeași lățime ca subsolul). Copia de dinainte: `original/order-confirmation.liquid`. Tot pe 6.12 s-a adăugat iconița „G” ca PNG (`email-google-g-72.png` din Shopify Files, 18 px) în fața textului din buton.

## Unde se pune
În șablonul „Order confirmation”, imediat **înaintea** blocului de subsol (`<table class="row footer">`), ca rând separat.

## Codul de lipit
```html
<table class="row" style="width:100%;border-collapse:collapse;">
  <tr>
    <td style="padding:16px 0 4px;text-align:center;font-family:Poppins,Arial,sans-serif;font-size:14px;line-height:1.5;color:#3d3d3d;">
      Vrei să ne găsești mai ușor în Google?<br>
      <a href="https://www.google.com/preferences/favorites?q=primesupplements.ro" target="_blank"
         style="display:inline-block;margin-top:10px;padding:10px 18px;border:1px solid #dadce0;border-radius:999px;background:#ffffff;color:#1f1f1f;font-weight:600;text-decoration:none;">
        Adaugă Prime Supplements la preferate în Google
      </a>
    </td>
  </tr>
</table>
```

## Pentru e-mailurile din theMarketer
Același rând, în subsolul șablonului comun (designul din `email-marketing/design/DESIGN-EMAIL-PRIME.md`: subsol negru, text alb). Pe fundal negru, pastila albă rămâne la fel. Întâi test la Marius și Adelina.
