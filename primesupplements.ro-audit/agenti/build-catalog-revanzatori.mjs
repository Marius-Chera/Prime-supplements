// Catalog pentru revânzători, din lista „B2B standard” (prime-b2b/liste/standard-portofoliu-2026-10-26.json):
// preț B2B fără TVA, cota TVA din Oblio (RENTABILITATE-COMISION-NOU-2026-11-30.md), preț recomandat = prețul întreg
// de pe primesupplements.ro (citit live acum), fără TVA. Fără costuri, fără clienți, fără furnizor.
// Rulare: node agenti/build-catalog-revanzatori.mjs <slug-client> <data>
import { readFileSync, writeFileSync } from "node:fs";
const [slug = "revanzatori", DATA = new Date().toISOString().slice(0, 10)] = process.argv.slice(2);
const here = (p) => new URL(p, import.meta.url);
const src = readFileSync(here("./build-portofoliu-b2b.mjs"), "utf8");
const meta = [...src.matchAll(/\{ name: "([^"]+)", handle: "([^"]+)",(?: variant: "([^"]+)",)? base/g)]
  .map(m => ({ name: m[1], handle: m[2], variant: m[3] }));
const grupuri = [...src.matchAll(/\{ name: "([^"]+)", items: \[/g)].map(m => ({ name: m[1], idx: m.index }));
const grupOf = (name) => { const i = src.indexOf(`name: "${name}", handle`); let g = ""; for (const x of grupuri) if (x.idx < i) g = x.name; return g; };
const lista = JSON.parse(readFileSync(here("../../../prime-b2b/liste/standard-portofoliu-2026-10-26.json"), "utf8"));
const rent = readFileSync(here("./RENTABILITATE-COMISION-NOU-2026-11-30.md"), "utf8");
const vatOf = {}; for (const m of rent.matchAll(/^\| ([^|]+?) \| [\d.,]+(?: \(era [\d.,]+\))? \| (\d+)% \|/gm)) vatOf[m[1]] = +m[2];
const produse = []; const vazut = new Set();
for (const r of lista.randuri) {
  if (vazut.has(r.dinPortofoliu)) continue; vazut.add(r.dinPortofoliu);
  const m = meta.find(x => x.name === r.dinPortofoliu);
  produse.push({ name: r.dinPortofoliu, b2b: r.pret, handle: m?.handle, variant: m?.variant, vat: vatOf[r.dinPortofoliu], grup: grupOf(r.dinPortofoliu), coduri: lista.randuri.filter(x => x.dinPortofoliu === r.dinPortofoliu).map(x => x.cod) });
}
const lipsa = [];
for (const p of produse) {
  if (!p.handle) { lipsa.push(p.name + " (fără handle)"); continue; }
  let res;
  for (let t = 0; t < 5; t++) { res = await fetch(`https://primesupplements.ro/products/${p.handle}.js`); if (res.status !== 429) break; await new Promise(r => setTimeout(r, 3000 * (t + 1))); }
  await new Promise(r => setTimeout(r, 400));
  if (!res.ok) { lipsa.push(p.name + " (HTTP " + res.status + ")"); continue; }
  const j = await res.json();
  let vs = j.variants;
  if (p.variant) vs = vs.filter(v => v.title.includes(p.variant));
  else if (p.handle === "creatina-creapure") vs = vs.filter(v => !v.title.includes("300"));
  const full = Math.max(...vs.map(v => Math.max(v.price, v.compare_at_price || 0))) / 100;
  p.site = full;
  p.url = `https://primesupplements.ro/products/${p.handle}`;
  p.img = j.featured_image ? "https:" + String(j.featured_image).replace(/^https?:/, "") : "";
  p.avail = vs.some(v => v.available);
}
for (const p of produse) if (p.vat == null) lipsa.push(p.name + " (fără TVA)");
const ordG = (g) => grupuri.findIndex(x => x.name === g);
const ok = produse.filter(p => p.site && p.vat != null).map((p, i) => ({ ...p, i })).sort((a, b) => ordG(a.grup) - ordG(b.grup) || a.i - b.i);
for (const p of ok) { p.prp = +(p.site / (1 + p.vat / 100)).toFixed(2); p.disc = 1 - p.b2b / p.prp; p.b2bTva = +(p.b2b * (1 + p.vat / 100)).toFixed(2); }
const f = (n) => n.toFixed(2).replace(".", ",");
// CSV (Excel, ;)
const csv = ["Categorie;Produs;Coduri EAN (toate aromele);TVA;Preț achiziție fără TVA (lei);Preț achiziție cu TVA (lei);Preț recomandat fără TVA (lei);Preț recomandat cu TVA (lei);Discount față de recomandat;Disponibil acum;Pagina produsului (etichetă, ingrediente);Poză principală (URL)"]
  .concat(ok.map(p => [p.grup, p.name, p.coduri.join(" "), p.vat + "%", f(p.b2b), f(p.b2bTva), f(p.prp), f(p.site), Math.round(p.disc * 100) + "%", p.avail ? "da" : "nu", p.url, p.img].join(";")));
writeFileSync(here(`./CATALOG-PRETURI-${slug.toUpperCase()}-${DATA}.csv`), "\ufeff" + csv.join("\r\n"), "utf8");
// HTML (pentru PDF)
let rows = "", g0 = "";
for (const p of ok) { if (p.grup !== g0) { rows += `<tr class="g"><td colspan="7">${p.grup}</td></tr>`; g0 = p.grup; }
  rows += `<tr><td>${p.name}</td><td class="n">${p.vat}%</td><td class="n">${f(p.b2b)}</td><td class="n">${f(p.b2bTva)}</td><td class="n">${f(p.prp)}</td><td class="n">${f(p.site)}</td><td class="n">${Math.round(p.disc * 100)}%</td></tr>`; }
const d = DATA.split("-").reverse().join(".");
writeFileSync(here(`./CATALOG-PRETURI-${slug.toUpperCase()}-${DATA}.html`), `<!doctype html><html lang="ro"><head><meta charset="utf-8"><title>Prime Supplements – listă de prețuri pentru revânzători (${d})</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet"><style>
@page{size:A4;margin:12mm}body{font-family:Poppins,Arial,sans-serif;font-size:9.5px;color:#111;margin:0}
.h{background:#000;color:#fff;padding:14px 18px;display:flex;justify-content:space-between;align-items:center}
.h b{font-size:18px;letter-spacing:.5px}.h span{color:#ec1e24;font-weight:700}
h1{font-size:14px;margin:14px 0 4px}p{margin:3px 0}table{width:100%;border-collapse:collapse;margin-top:8px}
th{background:#ec1e24;color:#fff;text-transform:uppercase;font-size:8px;padding:5px;text-align:left}td{padding:4px 5px;border-bottom:1px solid #ddd}
.n{text-align:right;white-space:nowrap}tr.g td{background:#111;color:#fff;font-weight:600;text-transform:uppercase;font-size:8.5px}
.f{margin-top:12px;font-size:8.5px;color:#444}tr{page-break-inside:avoid}</style></head><body>
<div class="h"><b>PRIME <span>SUPPLEMENTS</span></b><div>Listă de prețuri pentru revânzători · ${d}</div></div>
<h1>Prețuri B2B standard (${ok.length} produse)</h1>
<p>Prețul de achiziție este prețul B2B standard Prime Supplements. Prețul recomandat este prețul întreg de pe primesupplements.ro la data listei. Prețurile sunt în lei; TVA-ul este cel de pe factură.</p>
<p>Comandă minimă: 500 lei cu TVA. Transport prin Cargus în toată România. Produse fabricate în Uniunea Europeană, cu etichetă în limba română și cod EAN. Codurile EAN pe aromă sunt în fișierul Excel.</p>
<table><thead><tr><th>Produs</th><th class="n">TVA</th><th class="n">Achiziție<br>fără TVA</th><th class="n">Achiziție<br>cu TVA</th><th class="n">Recomandat<br>fără TVA</th><th class="n">Recomandat<br>cu TVA</th><th class="n">Discount</th></tr></thead><tbody>${rows}</tbody></table>
<p class="f">PRIME SPORT SUPPLEMENTS S.R.L. · contact@primesupplements.ro · 0775 286 584 · primesupplements.ro. Prețurile pot fi actualizate; promoțiile de pe site nu schimbă prețul recomandat.</p></body></html>`, "utf8");
console.log(JSON.stringify({ produse: produse.length, inCatalog: ok.length, lipsa, discMin: Math.round(Math.min(...ok.map(p => p.disc)) * 100), discMax: Math.round(Math.max(...ok.map(p => p.disc)) * 100), discMediu: Math.round(ok.reduce((s, p) => s + p.disc, 0) / ok.length * 100), sub30: ok.filter(p => p.disc < 0.3).map(p => p.name + " " + Math.round(p.disc * 100) + "%") }, null, 1));
