import fs from 'fs';
const src = fs.readFileSync('../badge-iba-2026-11-29/product.json', 'utf8');
const start = src.indexOf('{', src.indexOf('*/'));
const head = src.slice(0, start);
const j = JSON.parse(src.slice(start));
const main = j.sections.main;
const svg = main.blocks.liquid_QnbbbL.settings.liquid.match(/<svg[\s\S]*?<\/svg>/)[0];
const eu = main.blocks.liquid_QnbbbL.settings.liquid.split('{%- if')[0].trimEnd();
main.blocks.liquid_QnbbbL.settings.liquid = `${eu}
{%- liquid
  assign aviz_p = product.metafields.custom.aviz_notificare.value
  assign aviz = product.selected_or_first_available_variant.metafields.custom.aviz_notificare.value | default: aviz_p
  assign aviz_variante = false
  for v in product.variants
    if v.metafields.custom.aviz_notificare != blank
      assign aviz_variante = true
      break
    endif
  endfor
-%}
{%- if aviz != blank or aviz_variante -%}
<div class="eu-label eu-label--iba" id="aviz-{{ product.id }}"{% if aviz == blank %} hidden{% endif %}>
  ${svg}
  <span>{{ aviz | escape }}</span>
</div>
{%- if aviz_variante -%}
<script>
(function () {
  var m = {
    {%- for v in product.variants -%}
      {%- assign t = v.metafields.custom.aviz_notificare.value | default: aviz_p | default: '' -%}
      "{{ v.id }}": {{ t | json }}{% unless forloop.last %},{% endunless %}
    {%- endfor -%}
  };
  var box = document.getElementById('aviz-{{ product.id }}');
  if (!box) return;
  var txt = box.querySelector('span');
  document.addEventListener('variant:change', function (e) {
    var v = e.detail && e.detail.variant;
    if (!v || !Object.prototype.hasOwnProperty.call(m, String(v.id))) return;
    txt.textContent = m[String(v.id)];
    box.hidden = !m[String(v.id)];
  });
})();
</script>
{%- endif -%}
{%- endif -%}`;
if (!main.custom_css.some(c => c.includes('[hidden]'))) main.custom_css.push('.eu-label--iba[hidden] {display: none;}');
// keep Shopify's 2-space style roughly: just pretty print
const out = head + JSON.stringify(j, null, 2) + '\n';
fs.writeFileSync('product.json', out);
console.log(out.length);
