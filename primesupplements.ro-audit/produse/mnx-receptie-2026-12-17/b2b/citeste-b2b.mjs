// Citește din B2B MNX (WooCommerce Store API, public) produsele-părinte și SKU-urile variantelor.
// Rulare: node citeste-b2b.mjs  -> scrie b2b-produse.json
import { writeFileSync } from 'node:fs';
const BASE = 'https://b2b.mnxsportswear.com/wp-json/wc/store/v1/products';
const parents = ['500120000','700338000','700340000','700341000','700344000','700312000','700206000','700101000','700105000','700102000','100279000','100254000','500131000','100297000','100282000','100303000','100196000','500146000','500119000','500180000','100232000','200740000','500118000','700315000','70020600'];
const r = await fetch(`${BASE}?per_page=100&sku=${parents.join(',')}`);
const list = await r.json();
const out = [];
for (const p of list) {
  const vars = [];
  for (const v of p.variations) {
    const vr = await fetch(`${BASE}/${v.id}`); const vj = await vr.json();
    vars.push({ id: v.id, sku: vj.sku, attrs: v.attributes.map(a => `${a.name}=${a.value}`).join(','), in_stock: vj.is_in_stock, price: vj.prices?.price, reg: vj.prices?.regular_price });
  }
  out.push({ id: p.id, name: p.name, sku: p.sku, slug: p.slug, permalink: p.permalink,
    short_description: p.short_description, description: p.description,
    categories: p.categories.map(c => c.name), tags: (p.tags||[]).map(t=>t.name),
    attributes: p.attributes.map(a => ({ name: a.name, terms: a.terms.map(t => t.name) })),
    images: p.images.map(i => ({ src: i.src, alt: i.alt, name: i.name })),
    price: p.prices.price, regular: p.prices.regular_price, minor: p.prices.currency_minor_unit, variations: vars });
}
writeFileSync('b2b-produse.json', JSON.stringify(out, null, 1));
const found = new Set(out.map(o => o.sku));
console.log('gasite', out.length, 'lipsa:', parents.filter(s => !found.has(s)).join(','));
for (const o of out) console.log(o.sku, '|', o.name, '|', o.images.length, 'poze |', o.variations.map(v => v.sku + ':' + v.attrs.replace('attribute_pa_','')).join(' '));
