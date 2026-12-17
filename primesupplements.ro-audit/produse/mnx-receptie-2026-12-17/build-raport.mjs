// Raport PDF: hainele MNX recepționate în Oblio și puse nou pe site (17.12.2026).
// Citește produse-noi.json (ce am creat) + datele live de pe site (/products/<handle>.json),
// descarcă prima poză ca JPEG în raport-img/, scrie RAPORT-MNX-NOI-2026-12-17.html și îl tipărește în PDF cu Chrome headless.
// Rulare: node build-raport.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const DATA = "17.12.2026";
const SITE = "https://primesupplements.ro";
const IMG = "raport-img";
const NUME = "RAPORT-MNX-NOI-2026-12-17";
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const lei = n => Number(n).toLocaleString("ro-RO", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + " lei";

const noi = JSON.parse(readFileSync("produse-noi.json", "utf8"));
if (!existsSync(IMG)) mkdirSync(IMG);

async function live(handle) {
  for (let i = 0; i < 6; i++) {
    const r = await fetch(`${SITE}/products/${handle}.json`);
    if (r.ok) return (await r.json()).product;
    if (r.status !== 429) throw new Error(`${handle}: HTTP ${r.status}`);
    await new Promise(z => setTimeout(z, 5000 * (i + 1))); // limită de cereri Shopify: aștept și reîncerc
  }
  throw new Error(`${handle}: prea multe cereri (429)`);
}
async function poza(src, file) {
  const u = new URL(src); u.searchParams.set("format", "pjpg"); u.searchParams.set("width", "360");
  const r = await fetch(u); if (!r.ok) throw new Error("poza " + r.status);
  writeFileSync(`${IMG}/${file}`, Buffer.from(await r.arrayBuffer()));
  return `${IMG}/${file}`;
}

const randuri = [];
let nrVariante = 0;
for (const p of noi) {
  const l = await live(p.handle);
  const img = await poza(l.images[0].src, `${p.handle}.jpg`);
  const v = l.variants.map(x => `${esc(x.option1)} <span class="sku">${esc(x.sku)}</span>`).join("<br>");
  nrVariante += l.variants.length;
  const pret = l.variants[0].price, vechi = l.variants[0].compare_at_price;
  randuri.push({ p, l, img, v, pret, vechi });
}

const motion = await live("mnx-pants-motion-black");
const motionImg = await poza(motion.images[0].src, "mnx-pants-motion-black.jpg");

const card = ({ p, l, img, v, pret, vechi }, i) => `
<tr>
  <td class="nr">${i + 1}</td>
  <td class="img"><img src="${img}" alt=""></td>
  <td><b>${esc(l.title)}</b><br><a href="${SITE}/products/${p.handle}">primesupplements.ro/products/${esc(p.handle)}</a>
    <div class="seo"><b>Titlu SEO:</b> ${esc(p.input.seo.title)} (${p.input.seo.title.length} caractere)<br>
    <b>Meta:</b> ${esc(p.input.seo.description)} (${p.input.seo.description.length})<br>
    <b>Poze:</b> ${l.images.length} cu text alternativ · <b>FAQ:</b> 5 întrebări · <b>Linkuri interne:</b> colecția Haine MNX + modele înrudite</div></td>
  <td class="v">${v}</td>
  <td class="pret">${lei(pret)}${vechi ? `<br><s>${lei(vechi)}</s>` : ""}</td>
</tr>`;

const html = `<!doctype html><html lang="ro"><head><meta charset="utf-8"><title>Raport MNX – produse noi pe site – ${DATA}</title>
<style>
@page { size: A4; margin: 14mm 12mm; }
body { font-family: Poppins, "Segoe UI", Arial, sans-serif; color:#111; font-size: 10.5px; margin:0; }
header { background:#000; color:#fff; padding:14px 18px; display:flex; justify-content:space-between; align-items:center; }
header h1 { font-size:19px; margin:0; letter-spacing:.5px; text-transform:uppercase; }
header .d { color:#ec1e24; font-weight:700; }
h2 { font-size:14px; text-transform:uppercase; border-left:4px solid #ec1e24; padding-left:8px; margin:18px 0 8px; }
.kpi { display:flex; gap:10px; margin:14px 0 4px; }
.kpi div { flex:1; border:1px solid #ddd; border-radius:6px; padding:10px; text-align:center; }
.kpi b { display:block; font-size:22px; color:#ec1e24; }
table { width:100%; border-collapse:collapse; }
th { background:#111; color:#fff; text-align:left; padding:6px; font-size:10px; text-transform:uppercase; }
td { border-bottom:1px solid #e3e3e3; padding:6px; vertical-align:top; }
tr { page-break-inside: avoid; }
td.img img { width:70px; height:88px; object-fit:cover; border-radius:4px; }
td.nr { width:16px; color:#888; }
td.v { width:88px; } td.pret { width:62px; font-weight:700; white-space:nowrap; } s { color:#888; font-weight:400; }
.sku { color:#666; font-family:Consolas, monospace; font-size:9.5px; }
.seo { color:#444; font-size:9.5px; margin-top:4px; line-height:1.45; }
a { color:#ec1e24; text-decoration:none; font-size:9.5px; }
ul { margin:4px 0 0 16px; padding:0; } li { margin:3px 0; }
.box { border:1px solid #ddd; border-radius:6px; padding:10px 12px; margin-bottom:8px; page-break-inside: avoid; }
.warn { border-color:#ec1e24; background:#fff5f5; }
footer { margin-top:16px; color:#888; font-size:9px; text-align:center; }
</style></head><body>
<header><h1>Haine MNX puse nou pe site</h1><div>Prime Supplements · <span class="d">${DATA}</span></div></header>

<div class="kpi">
  <div><b>${noi.length}</b>produse noi</div>
  <div><b>${nrVariante + 2}</b>mărimi (SKU) noi</div>
  <div><b>5</b>corecturi de SKU / mărime</div>
  <div><b>7</b>canale de vânzare</div>
</div>

<h2>Cum am verificat</h2>
<p>Am luat cele 95 de coduri din tabelul „MNX” (recepția din Oblio) și le-am căutat după SKU în Shopify. <b>66</b> erau deja pe site, <b>28</b> lipseau (26 rânduri albe + 2 rânduri roșii la care lipsea codul pe site). Pozele, materialele și mărimile le-am luat de pe B2B-ul MNX, iar fiecare cod l-am verificat acolo, ca să știm sigur ce culoare și ce mărime e.</p>
<p>Fiecare produs nou are: titlu și meta SEO, descriere de 200–280 de cuvinte, beneficii, material, detalii, secțiunea „Pentru cine”, 5 întrebări frecvente (bune pentru Google și pentru asistenții AI), poze cu text alternativ, prețul (după celelalte culori ale aceluiași model), greutatea pentru curier și stocul legat de Oblio prin SKU. Sunt publicate pe Magazin online, Shop, Point of Sale, Facebook/Instagram, Google, Inbox și Pinterest și sunt în colecțiile Haine MNX, Echipament sală, Lansate recent și Eligibile coduri reducere.</p>

<h2>Produse noi (${noi.length})</h2>
<table><tr><th></th><th>Poză</th><th>Produs</th><th>Mărimi / SKU</th><th>Preț</th></tr>
${randuri.map(card).join("")}
</table>

<h2>Mărimi adăugate la un produs existent</h2>
<table><tr>
  <td class="img"><img src="${motionImg}" alt=""></td>
  <td><b>${esc(motion.title)}</b><br><a href="${SITE}/products/mnx-pants-motion-black">primesupplements.ro/products/mnx-pants-motion-black</a>
  <div class="seo">Avea doar S (70033801). Am adăugat <b>L – 70033803</b> și <b>2XL – 70033805</b> la 235 lei și am actualizat textele (mărimi, FAQ) cu linkuri spre culorile noi burgundy și gri melanj.</div></td>
</tr></table>

<h2>Greșeli corectate în produsele deja puse</h2>
<div class="box"><ul>
<li><b>Tricou Basix roz pastel 4XL/5XL</b> – nu avea SKU; am pus <b>10029704</b> (altfel stocul din Oblio nu ajungea pe site).</li>
<li><b>Top Golden Era mov închis 4XL/5XL</b> – avea SKU-ul greșit 10029502 (al tricoului Basix roșu L/XL), deci arăta stocul altui produs (4 buc.). Am pus <b>10028204</b>.</li>
<li><b>Maiou Stringer Golden Era 2.0 gri-negru</b> – SKU-urile erau inversate. Acum: S/M = <b>10030301</b>, L/XL = <b>10030302</b> (ca în Oblio și pe B2B).</li>
<li><b>Tricou Extra Basic roz deschis</b> – mărimea scria „S”, dar codul 10019601 e <b>S/M</b>; am corectat mărimea și textele.</li>
<li><b>Pantaloni Motion negri</b> – lipseau mărimile L și 2XL (vezi mai sus).</li>
</ul><p>Stocurile nu le-am modificat: vin din Oblio, prin sincronizarea pe SKU (la 30 de minute).</p></div>

<h2>Ce mai trebuie hotărât (nu am schimbat)</h2>
<div class="box warn"><ul>
<li><b>Hanorac MNX Original roșu, L</b>: pe site are SKU 50014606 (care pe B2B e Hanoracul Motion negru 3XL). Codul corect MNX e 50011903, iar în tabel apare 50018003. Ca să nu se rupă legătura cu Oblio, trebuie întâi corectat codul în Oblio, apoi pe site.</li>
<li><b>10023204</b> (tricou Edge alb crem 4XL/5XL) e pus ca mărime 4XL/5XL la <i>Maiou stringer MNX Edge – alb crem</i>. Locul lui e la <i>Tricou MNX Edge – alb crem</i>. Mutarea înseamnă ștergerea variantei de la maiou → doar cu acordul tău.</li>
<li><b>Pantaloni Classic gri</b>: am pus 225 lei (redus din 250), după prețurile celorlalți pantaloni MNX, pentru că pe site nu există altă culoare din modelul Classic ca reper. Dacă vrei alt preț, îl schimb.</li>
<li>Produsele noi au stoc 0 până la următoarea sincronizare cu Oblio; apar „în stoc” automat după aceea.</li>
</ul></div>

<footer>Prime Supplements – distribuitor oficial MNX în România · raport generat ${DATA}</footer>
</body></html>`;

writeFileSync(`${NUME}.html`, html);
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--print-to-pdf=${resolve(NUME + ".pdf")}`, "file:///" + resolve(NUME + ".html").replace(/\\/g, "/")], { stdio: "inherit" });
console.log("OK", NUME + ".pdf", noi.length, "produse,", nrVariante, "variante");
