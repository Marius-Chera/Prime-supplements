// Două PDF-uri din comanda.json (scris de calculeaza-comanda.mjs):
//  1) MNX-PURCHASE-ORDER-JANUARY-2027.pdf – în engleză, pentru patronul MNX (fără stocurile/vânzările noastre);
//  2) COMANDA-MNX-IANUARIE-2027.pdf – în română, pentru Marius (regula, stoc, vânzări, ce e de hotărât).
// Rulare: node build-pdf.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const d = JSON.parse(readFileSync("comanda.json", "utf8"));
const recod = JSON.parse(readFileSync("date/recodificari.json", "utf8"));
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const eur = n => "€ " + Number(n).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const eurRo = n => Number(n).toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const CAT_RO = { Hoodies: "Hanorace", Pants: "Pantaloni lungi", Shorts: "Pantaloni scurți", "T-shirts": "Tricouri", "Workout tops": "Topuri de antrenament", "Stringers & tank tops": "Maiouri", Jerseys: "Maiouri baschet", Other: "Altele" };
const cats = [...new Set(d.linii.map(l => l.categorie))];
const sum = a => a.reduce((s, l) => s + l.total_eur, 0);
const buc = a => a.reduce((s, l) => s + l.cantitate, 0);

const CSS = `
@page { size: A4; margin: 13mm 11mm; }
body { font-family: Poppins, "Segoe UI", Arial, sans-serif; color:#111; font-size:10px; margin:0; }
header { background:#000; color:#fff; padding:14px 18px; display:flex; justify-content:space-between; align-items:center; }
header h1 { font-size:18px; margin:0; text-transform:uppercase; letter-spacing:.5px; } header .d { color:#ec1e24; font-weight:700; }
h2 { font-size:13px; text-transform:uppercase; border-left:4px solid #ec1e24; padding-left:8px; margin:16px 0 6px; }
.kpi { display:flex; gap:8px; margin:12px 0 4px; } .kpi div { flex:1; border:1px solid #ddd; border-radius:6px; padding:8px; text-align:center; }
.kpi b { display:block; font-size:19px; color:#ec1e24; }
table { width:100%; border-collapse:collapse; } tr { page-break-inside:avoid; }
th { background:#111; color:#fff; text-align:left; padding:5px; font-size:9px; text-transform:uppercase; }
td { border-bottom:1px solid #e5e5e5; padding:4px 5px; vertical-align:top; }
td.n, th.n { text-align:right; white-space:nowrap; } .sku { font-family:Consolas, monospace; }
tr.cat td { background:#f3f3f3; font-weight:700; text-transform:uppercase; font-size:9.5px; }
tr.tot td { font-weight:700; border-top:2px solid #111; }
.out { color:#ec1e24; font-weight:600; } .ok { color:#1a7f37; }
.box { border:1px solid #ddd; border-radius:6px; padding:8px 12px; margin:6px 0; page-break-inside:avoid; } .warn { border-color:#ec1e24; background:#fff5f5; }
ul { margin:4px 0 0 16px; padding:0; } li { margin:2px 0; } p { margin:5px 0; line-height:1.45; }
footer { margin-top:14px; color:#888; font-size:8.5px; text-align:center; }`;

function pdf(nume, html) {
  writeFileSync(`${nume}.html`, html);
  execFileSync("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--disable-gpu", "--no-pdf-header-footer",
    `--print-to-pdf=${resolve(nume + ".pdf")}`, "file:///" + resolve(nume + ".html").replace(/\\/g, "/")], { stdio: "ignore" });
  console.log("PDF:", nume + ".pdf");
}

// 1) Purchase order (EN)
const randEn = cats.map(c => {
  const l = d.linii.filter(x => x.categorie === c);
  return `<tr class="cat"><td colspan="7">${esc(c)} – ${buc(l)} pcs</td></tr>` + l.map(x => `<tr>
    <td class="sku">${x.sku}</td><td>${esc(x.produs)}</td><td>${esc(x.marime)}</td><td class="n">${x.cantitate}</td>
    <td class="n">${eur(x.pret_eur)}</td><td class="n">${eur(x.total_eur)}</td>
    <td class="${x.disponibil ? "ok" : "out"}">${x.disponibil ? "In stock" : "Out of stock today"}</td></tr>`).join("");
}).join("");
pdf("MNX-PURCHASE-ORDER-JANUARY-2027", `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Purchase order – Prime Supplements – January 2027</title><style>${CSS}</style></head><body>
<header><h1>Purchase order · MNX Sportswear</h1><div>Prime Supplements · Romania · <span class="d">January 2027</span></div></header>
<div class="kpi"><div><b>${d.total.linii}</b>lines</div><div><b>${d.total.bucati}</b>pieces</div><div><b>${eur(d.total.eur)}</b>total (B2B prices)</div><div><b>${d.disponibil_acum.bucati}</b>pcs in stock today</div></div>
<p><b>Buyer:</b> Prime Supplements (primesupplements.ro), official MNX distributor in Romania. <b>Requested delivery:</b> January 2027.</p>
<p>Prices are the B2B list prices shown on b2b.mnxsportswear.com on 17 December 2026 (EUR, VAT excluded). Codes are the MNX variant SKUs. Lines marked <span class="out">Out of stock today</span> were sold out on the B2B site on 17 December 2026 – please ship them if they are back in stock in January, or tell us which ones are not coming back.</p>
<table><tr><th>SKU</th><th>Product</th><th>Size</th><th class="n">Qty</th><th class="n">Unit</th><th class="n">Total</th><th>B2B availability</th></tr>
${randEn}
<tr class="tot"><td colspan="3">Total</td><td class="n">${d.total.bucati}</td><td></td><td class="n">${eur(d.total.eur)}</td><td></td></tr>
<tr><td colspan="3">of which in stock today</td><td class="n">${d.disponibil_acum.bucati}</td><td></td><td class="n">${eur(d.disponibil_acum.eur)}</td><td></td></tr>
</table>
<footer>Prime Supplements · purchase order prepared 17.12.2026 for January 2027 · a CSV with the same lines (sku, qty) is available for the B2B cart</footer>
</body></html>`);

// 2) Varianta în română pentru Marius
const randRo = cats.map(c => {
  const l = d.linii.filter(x => x.categorie === c);
  return `<tr class="cat"><td colspan="9">${esc(CAT_RO[c] || c)} – ${buc(l)} buc., ${eurRo(sum(l))}</td></tr>` + l.map(x => `<tr>
    <td class="sku">${x.sku}${x.nota ? "*" : ""}</td><td>${esc(x.produs)}</td><td>${esc(x.marime)}</td>
    <td class="n">${x.stoc}</td><td class="n">${x.vandute_12l}</td><td class="n"><b>${x.cantitate}</b></td>
    <td class="n">${eurRo(x.pret_eur)}</td><td class="n">${eurRo(x.total_eur)}</td>
    <td class="${x.disponibil ? "ok" : "out"}">${x.disponibil ? "da" : "epuizat"}</td></tr>`).join("");
}).join("");
const excluse = d.excluse.map(e => `<li><span class="sku">${e.sku}</span> ${esc(e.handle)} (${esc(e.marime)}) – ${esc(e.motiv)}</li>`).join("");
pdf("COMANDA-MNX-IANUARIE-2027", `<!doctype html><html lang="ro"><head><meta charset="utf-8"><title>Comanda MNX ianuarie 2027 – propunere</title><style>${CSS}</style></head><body>
<header><h1>Comanda MNX · ianuarie 2027</h1><div>Propunere Prime Supplements · <span class="d">17.12.2026</span></div></header>
<div class="kpi"><div><b>${d.total.bucati}</b>bucăți (${d.total.linii} coduri)</div><div><b>${eurRo(d.total.eur)}</b>total la preț B2B</div><div><b>${d.disponibil_acum.bucati} buc.</b>în stoc acum pe B2B (${eurRo(d.disponibil_acum.eur)})</div><div><b>${d.epuizat_acum.bucati} buc.</b>epuizate acum (${eurRo(d.epuizat_acum.eur)})</div></div>

<h2>Cum am calculat</h2>
<p>Am luat toate cele 105 produse MNX de pe site (258 de mărimi), cu stocul de azi (vine din Oblio prin sincronizarea pe SKU) și vânzările online din ultimele 12 luni. Magazinul fizic nu a vândut MNX în 2026 (în Oblio, la SHOP, sunt doar 1 tricou și 3 shakere), deci nu schimbă calculul.</p>
<div class="box"><ul>
<li><b>Ținta pe fiecare mărime</b> = cât s-a vândut în 4 luni (februarie–mai) × sezon × 1,25 (rezervă), dar minimum <b>2 buc.</b> la mărimile principale (M, L, XL, L/XL) și <b>1 buc.</b> la celelalte.</li>
<li><b>Sezon:</b> pantaloni scurți și maiouri ×1,3, topuri ×1,2, tricouri ×1,1; hanorace și pantaloni lungi ×0,7 și minimum 1 buc. pe mărime (sezonul rece se termină până ajunge marfa).</li>
<li><b>Cantitatea comandată</b> = ținta − stocul de azi. Unde avem deja destul (ex. pantalonii scurți Hammer 3.0 negri/albi, 13–33 buc. pe mărime) nu comandăm nimic.</li>
<li>Prețurile sunt cele de pe B2B azi, în EUR, fără TVA. Comanda nu cuprinde modele noi MNX pe care nu le avem pe site.</li>
</ul></div>

<h2>Cum o plasăm</h2>
<p><b>Varianta 1:</b> trimiți patronului MNX fișierul <i>MNX-PURCHASE-ORDER-JANUARY-2027.pdf</i> (în engleză, fără stocurile și vânzările noastre). <b>Varianta 2:</b> în ianuarie o pun eu în coșul de pe B2B din Chrome, din <i>COMANDA-MNX-B2B-COS.csv</i>, iar tu verifici și trimiți comanda (nu apăs eu „Place order”). Înainte de plasare recalculez stocul și disponibilitatea, pentru că se schimbă până atunci.</p>

<h2>Comanda propusă</h2>
<table><tr><th>SKU</th><th>Produs</th><th>Mărime</th><th class="n">Stoc azi</th><th class="n">Vândute 12 luni</th><th class="n">Comand</th><th class="n">Preț</th><th class="n">Total</th><th>Pe B2B azi</th></tr>
${randRo}
<tr class="tot"><td colspan="5">Total</td><td class="n">${d.total.bucati}</td><td></td><td class="n">${eurRo(d.total.eur)}</td><td></td></tr>
</table>
<p>* Cod corectat pentru comandă: ${Object.entries(recod).filter(([k]) => !k.startsWith("_")).map(([k, v]) => `pe site ${k} → pe B2B ${v.cod_b2b} (${esc(v.marime)})`).join("; ")}.</p>

<h2>Nu intră în comandă</h2>
<div class="box"><ul>${excluse}</ul></div>

<h2>De hotărât (nu am schimbat pe site)</h2>
<div class="box warn"><ul>
<li><b>Pantaloni scurți Hammer negri</b>: pe site S/M = 60012601 și L/XL = 60012602; pe B2B S/M = 60012602 și L/XL = 60012603. <b>Pantaloni scurți Hammer albi</b>: pe site L/XL = 60012901, pe B2B 60012901 = S/M și L/XL = 60012902. Trebuie văzut ce coduri sunt în Oblio, apoi corectat la fel pe site.</li>
<li><b>Maiou baschet MNX negru</b>: ambele mărimi au pe site același SKU 40111001 (pe B2B 40111001 = S/M, 40111002 = L/XL), deci stocul celor două mărimi se amestecă.</li>
<li><b>Hanorac MNX Original roșu L</b>: are pe site codul 50014606 (pe B2B = Hanorac Motion negru 3XL).</li>
<li>Bugetul: dacă vrei o comandă mai mică, pot păstra doar liniile disponibile acum (${d.disponibil_acum.bucati} buc., ${eurRo(d.disponibil_acum.eur)}) sau doar cele cu vânzări.</li>
</ul></div>
<p>Am corectat azi pe site (clar, verificat pe B2B): tricoul MNX Golden Era 2.0 alb-roșu avea codurile mărimilor M și L inversate (acum M = 10027002, L = 10027003).</p>
<footer>Prime Supplements · propunere de comandă MNX pentru ianuarie 2027 · date din Shopify (stoc sincronizat din Oblio), Prime Store și b2b.mnxsportswear.com, 17.12.2026</footer>
</body></html>`);
