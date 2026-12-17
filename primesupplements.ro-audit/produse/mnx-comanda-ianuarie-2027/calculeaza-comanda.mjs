// Comanda de refacere a stocului MNX pentru ianuarie 2027 (propunere, 17.12.2026).
// Intrări: date/stoc-shopify-<zi>.tsv (stoc pe SKU, sincronizat din Oblio), date/vanzari-online-365z-<zi>.tsv (Shopify, 12 luni),
//          date/b2b-variante-<zi>.json (nume, disponibilitate, preț en-gros EUR de pe b2b.mnxsportswear.com).
// Ieșiri: COMANDA-MNX-IANUARIE-2027.csv (toate liniile), COMANDA-MNX-B2B-COS.csv (doar sku,cantitate – pentru coșul B2B),
//         comanda.json (folosit de build-pdf.mjs).
// Regula (explicată și în PDF): ținta de stoc pe mărime = maxim(baza pe mărime, vânzări pe 4 luni × sezon × 1,25), rotunjit în sus;
//   cantitatea comandată = ținta − stocul actual (dacă e pozitivă). Baza: mărimile principale (M, L, XL, L/XL) 2 buc., restul 1 buc.;
//   la hanorace și pantaloni lungi (sezonul rece trece până la livrare) baza e 1 buc. pe mărime.
import { readFileSync, writeFileSync } from "node:fs";

const zi = process.argv[2] || "2026-12-17";
const tsv = f => readFileSync(f, "utf8").trim().split("\n").slice(1).map(l => l.split("\t"));
const stoc = tsv(`date/stoc-shopify-${zi}.tsv`).map(([handle, sku, marime, q]) => ({ handle, sku, marime, stoc: Number(q) }));
const vand = Object.fromEntries(tsv(`date/vanzari-online-365z-${zi}.tsv`).map(([s, q]) => [s, Number(q)]));
const b2b = JSON.parse(readFileSync(`date/b2b-variante-${zi}.json`, "utf8")).variante;
const recod = JSON.parse(readFileSync("date/recodificari.json", "utf8")); // cod site → cod B2B pentru aceeași mărime

const categorie = h =>
  /hoodie/.test(h) ? "Hoodies" : /pants|joggers/.test(h) ? "Pants" : /shorts/.test(h) ? "Shorts" :
  /stringer/.test(h) ? "Stringers & tank tops" : /workout-top/.test(h) ? "Workout tops" :
  /jersey/.test(h) ? "Jerseys" : /t-shirt/.test(h) ? "T-shirts" : "Other";
const SEZON = { Hoodies: 0.7, Pants: 0.7, Shorts: 1.3, "Stringers & tank tops": 1.3, "Workout tops": 1.2, "T-shirts": 1.1, Jerseys: 1.2, Other: 1 };
const PRINCIPALE = new Set(["M", "L", "XL", "L/XL"]);
const curat = s => s.replace(/&#38;|&amp;/g, "&").replace(/&#8217;/g, "’");

const linii = [], excluse = [], duplicate = new Set();
const vazute = new Set();
for (const r of stoc) {
  if (!/^\d{8}$/.test(r.sku)) { excluse.push({ ...r, motiv: "cod intern (nu e cod MNX)" }); continue; }
  if (vazute.has(r.sku)) { duplicate.add(r.sku); continue; }
  vazute.add(r.sku);
  const cat = categorie(r.handle);
  const v12 = vand[r.sku] || 0;
  const baza = (cat === "Hoodies" || cat === "Pants") ? 1 : (PRINCIPALE.has(r.marime) ? 2 : 1);
  const tinta = Math.max(baza, Math.ceil((v12 * 4 / 12) * SEZON[cat] * 1.25));
  const cant = Math.max(0, tinta - r.stoc);
  const rc = recod[r.sku];
  const skuComanda = rc ? rc.cod_b2b : r.sku;
  const b = b2b[skuComanda];
  if (!b) { excluse.push({ ...r, motiv: "codul nu mai există pe B2B (model scos sau recodificat)" }); continue; }
  if (cant === 0) continue;
  linii.push({
    categorie: cat, sku: skuComanda, sku_site: r.sku, nota: rc ? `cod pe site ${r.sku}: ${rc.motiv}` : "",
    produs: curat(b.nume), marime: r.marime, stoc: r.stoc, vandute_12l: v12, tinta, cantitate: cant,
    pret_eur: b.pret_eur, total_eur: +(cant * b.pret_eur).toFixed(2), disponibil: b.in_stoc, link: b.link, handle: r.handle,
  });
}
const ordine = ["Hoodies", "Pants", "Shorts", "T-shirts", "Workout tops", "Stringers & tank tops", "Jerseys", "Other"];
linii.sort((a, b) => ordine.indexOf(a.categorie) - ordine.indexOf(b.categorie) || a.produs.localeCompare(b.produs) || a.sku.localeCompare(b.sku));

const sum = arr => +arr.reduce((s, l) => s + l.total_eur, 0).toFixed(2);
const buc = arr => arr.reduce((s, l) => s + l.cantitate, 0);
const acum = linii.filter(l => l.disponibil), epuizat = linii.filter(l => !l.disponibil);
const rez = {
  zi, linii, excluse, duplicate: [...duplicate],
  total: { linii: linii.length, bucati: buc(linii), eur: sum(linii) },
  disponibil_acum: { linii: acum.length, bucati: buc(acum), eur: sum(acum) },
  epuizat_acum: { linii: epuizat.length, bucati: buc(epuizat), eur: sum(epuizat) },
};
writeFileSync("comanda.json", JSON.stringify(rez, null, 1));

const csvEsc = s => /[",;\n]/.test(String(s)) ? `"${String(s).replace(/"/g, '""')}"` : String(s);
const cap = ["Category", "SKU", "Product", "Size", "Qty", "Unit price EUR", "Line total EUR", "B2B availability today", "Our stock", "Sold online 12 months"];
writeFileSync("COMANDA-MNX-IANUARIE-2027.csv", "﻿" + [cap, ...linii.map(l => [l.categorie, l.sku, l.produs, l.marime, l.cantitate, l.pret_eur.toFixed(2), l.total_eur.toFixed(2), l.disponibil ? "In stock" : "Out of stock", l.stoc, l.vandute_12l])].map(r => r.map(csvEsc).join(",")).join("\n") + "\n");
writeFileSync("COMANDA-MNX-B2B-COS.csv", "sku,qty\n" + linii.map(l => `${l.sku},${l.cantitate}`).join("\n") + "\n");

console.log(`Linii: ${rez.total.linii}, bucăți: ${rez.total.bucati}, total: ${rez.total.eur} EUR`);
console.log(`  disponibile acum pe B2B: ${rez.disponibil_acum.linii} linii / ${rez.disponibil_acum.bucati} buc. / ${rez.disponibil_acum.eur} EUR`);
console.log(`  epuizate acum pe B2B:   ${rez.epuizat_acum.linii} linii / ${rez.epuizat_acum.bucati} buc. / ${rez.epuizat_acum.eur} EUR`);
console.log(`Excluse: ${excluse.length} (${excluse.map(e => e.sku).join(", ")}); SKU dublat pe site: ${rez.duplicate.join(", ") || "-"}`);
for (const c of ordine) { const l = linii.filter(x => x.categorie === c); if (l.length) console.log(`  ${c}: ${buc(l)} buc., ${sum(l)} EUR`); }
