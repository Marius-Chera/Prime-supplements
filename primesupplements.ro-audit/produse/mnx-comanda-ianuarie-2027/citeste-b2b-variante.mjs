// Citește de pe B2B-ul MNX (API public WooCommerce Store, fără login) fiecare cod din date/stoc-shopify-*.tsv:
// nume, disponibilitate și prețul en-gros (EUR). Scrie date/b2b-variante-<data>.json.
// Rulare: node citeste-b2b-variante.mjs 2026-12-17
import { readFileSync, writeFileSync } from "node:fs";

const zi = process.argv[2] || "2026-12-17";
const API = "https://b2b.mnxsportswear.com/wp-json/wc/store/v1/products";
const rows = readFileSync(`date/stoc-shopify-${zi}.tsv`, "utf8").trim().split("\n").slice(1).map(l => l.split("\t"));
// + codurile B2B corecte pentru mărimile recodificate (date/recodificari.json)
const recod = JSON.parse(readFileSync("date/recodificari.json", "utf8"));
const skus = [...new Set([...rows.map(r => r[1]), ...Object.values(recod).map(x => x.cod_b2b).filter(Boolean)].filter(s => /^\d{8}$/.test(s)))];

const rezultat = {};
for (let i = 0; i < skus.length; i += 40) {
  const lot = skus.slice(i, i + 40);
  for (const type of ["variation", "simple"]) {
    const r = await fetch(`${API}?sku=${lot.join(",")}&type=${type}&per_page=100`);
    if (!r.ok) throw new Error(`B2B HTTP ${r.status}`);
    for (const p of await r.json()) {
      rezultat[p.sku] = {
        id: p.id, parinte: p.parent || null, nume: p.name,
        atribute: typeof p.variation === "string" ? p.variation : (Array.isArray(p.variation) ? p.variation.map(a => `${a.attribute}=${a.value}`).join("; ") : ""),
        in_stoc: p.is_in_stock, text_stoc: p.stock_availability?.text || "",
        pret_eur: Number(p.prices.price) / 10 ** p.prices.currency_minor_unit,
        link: p.permalink,
      };
    }
  }
}
const lipsa = skus.filter(s => !rezultat[s]);
writeFileSync(`date/b2b-variante-${zi}.json`, JSON.stringify({ zi, gasite: Object.keys(rezultat).length, lipsa, variante: rezultat }, null, 1));
console.log(`B2B: ${Object.keys(rezultat).length}/${skus.length} coduri găsite; lipsă: ${lipsa.join(", ") || "-"}`);
