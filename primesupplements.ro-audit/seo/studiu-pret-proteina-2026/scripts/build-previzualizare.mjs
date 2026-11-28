// Previzualizare LOCALĂ a articolului propus (nu se publică nicăieri).
// node build-previzualizare.mjs  ->  ../PREVIZUALIZARE-PAGINA.html
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const dir = path.dirname(fileURLToPath(import.meta.url));
const parse = l => { const o = []; let c = "", q = false; for (const ch of l) { if (ch == '"') { q = !q; continue } if (ch == "," && !q) { o.push(c); c = ""; continue } c += ch } o.push(c); return o };
const [h, ...rows] = fs.readFileSync(path.join(dir, "..", "date.csv"), "utf8").trim().split(/\r?\n/);
const H = parse(h);
const R = rows.map(l => Object.fromEntries(parse(l).map((v, i) => [H[i], v]))).map(r => {
  const prot = +r.gramaj_g * +r.proteina_100g / 100;
  const m = (r.reducere_temporara || "").match(/([0-9.]+) lei/); const pret = m ? +m[1] : +r.pret_lei; return { ...r, prot, pret, promo: !!m, lei25: pret / prot * 25 };
}).sort((a, b) => a.lei25 - b.lei25);
const f = (x, d = 2) => x.toFixed(d).replace(".", ",");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const grp = r => /izolat/.test(r.tip) ? "izolat" : /plic|hidro/.test(r.tip) ? "altele" : "zer";
const med = a => { a = [...a].sort((x, y) => x - y); return a[Math.floor(a.length / 2)] };
const zer = R.filter(r => grp(r) == "zer"), iso = R.filter(r => grp(r) == "izolat"), alt = R.filter(r => grp(r) == "altele");
const brands = [...new Set(R.map(r => r.marca))], shops = [...new Set(R.map(r => r.magazin))];
const table = (L) => `<table><thead><tr><th>#</th><th>Marcă</th><th>Produs</th><th>Magazin</th><th class=n>Preț</th><th class=n>Proteine / 100 g</th><th class=n>Lei / 25 g proteină</th></tr></thead><tbody>${L.map((r, i) => `<tr${r.marca == "Prime Supplements" ? " class=prime" : ""}><td>${i + 1}</td><td>${esc(r.marca)}</td><td>${esc(r.produs)}</td><td><a href="${r.url}">${esc(r.magazin)}</a></td><td class=n>${f(r.pret)} lei${r.promo ? `<sup>*</sup><br><small>listă ${f(+r.pret_lei)}</small>` : ""}</td><td class=n>${f(+r.proteina_100g, 1)} g</td><td class=n><b>${f(r.lei25)}</b></td></tr>`).join("")}</tbody></table>`;
function primeText(){const pos=(L,n)=>L.findIndex(r=>r.produs===n)+1;const w=zer.find(r=>r.produs==="Prime Whey 2 kg"),pi=iso.find(r=>r.produs==="Pure Isolate 2 kg");const ief=L=>(x)=>L.filter(r=>r.lei25<x.lei25&&r.marca!=="Prime Supplements").map(r=>esc(r.marca+" "+r.produs+" ("+r.magazin+")")).join(", ");
return `<p>Prime Whey 2 kg costă ${f(w.lei25)} lei per 25 g de proteină și e pe locul ${pos(zer,"Prime Whey 2 kg")} din ${zer.length} la proteina din zer. Au ieșit mai ieftine, în ziua comparației: ${ief(zer)(w)}.</p><p>Pure Isolate 2 kg costă ${f(pi.lei25)} lei per 25 g și e pe locul ${pos(iso,"Pure Isolate 2 kg")} din ${iso.length} la izolate; mai ieftine: ${ief(iso)(pi)}.</p><p>Plicurile Prime Whey Go costă mai mult pe gram: plătești pentru porția gata făcută. Pentru produsele Prime am folosit tabelul nutrițional publicat pe site pentru aroma din tabel; la alte arome, valoarea poate fi puțin mai mică (de exemplu 23–24 g de proteine într-o porție de 30 g la Prime Whey).</p>`}
const html = `<!doctype html><html lang=ro><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>PREVIZUALIZARE – Prețul real al proteinei în România 2026</title>
<style>
body{margin:0;font-family:Poppins,Arial,sans-serif;color:#111;background:#fff;line-height:1.6}
.bar{background:#ec1e24;color:#fff;text-align:center;font-size:13px;padding:6px;font-weight:600}
header{background:#000;color:#fff;padding:14px 24px;font-weight:800;letter-spacing:.06em}
main{max-width:980px;margin:0 auto;padding:24px}
h1{font-family:"Bebas Neue",Impact,sans-serif;font-size:44px;line-height:1.05;margin:.2em 0;text-transform:uppercase}
h2{font-family:"Bebas Neue",Impact,sans-serif;font-size:30px;margin:1.4em 0 .3em;text-transform:uppercase}
.meta{color:#666;font-size:14px}.lead{font-size:19px;background:#f5f5f5;border-left:5px solid #ec1e24;padding:14px 18px}
table{width:100%;border-collapse:collapse;font-size:14px;margin:10px 0}th,td{padding:7px 8px;border-bottom:1px solid #e5e5e5;text-align:left}
th{background:#000;color:#fff;font-weight:600}.n{text-align:right;white-space:nowrap}tr.prime td{background:#fff1f1;font-weight:600}
a{color:#ec1e24}.box{border:1px solid #ddd;padding:14px 18px;border-radius:6px}.note{font-size:13px;color:#555}
.watermark{position:fixed;bottom:10px;right:10px;background:#000;color:#fff;padding:6px 10px;font-size:12px;border-radius:4px;opacity:.85}
</style></head><body>
<div class=bar>PREVIZUALIZARE LOCALĂ – nepublicată, prețurile din 28.11.2026 se refac în ziua publicării</div>
<header>PRIME SUPPLEMENTS · Blog</header>
<main>
<h1>Prețul real al proteinei în România 2026: ${R.length} de produse comparate</h1>
<p class=meta>De Marius Chera · Actualizat la 28 noiembrie 2026 · Următoarea actualizare: martie 2027</p>
<div class=box><b>Cine a făcut comparația:</b> Prime Supplements (PRIME SPORT SUPPLEMENTS S.R.L.), magazin care vinde propriile proteine, incluse și ele în tabel. Am folosit aceeași regulă pentru toate produsele, iar fiecare cifră are link spre pagina de unde a fost luată. Ai găsit un preț schimbat sau o greșeală? Scrie-ne la contact@primesupplements.ro și corectăm în 48 de ore.</div>
<p class=lead>Am comparat pe 28 noiembrie 2026 ${R.length} de proteine din zer vândute în România, după cât costă 25 g de proteină la prețul afișat în acea zi. Mediana e <b>${f(med(zer.map(r => r.lei25)))} lei</b> pentru proteina din zer și <b>${f(med(iso.map(r => r.lei25)))} lei</b> pentru izolate; cel mai ieftin produs a ieșit ${f(R[0].lei25)} lei, iar cel mai scump ${f(R[R.length - 1].lei25)} lei.</p>

<h2>Pe scurt</h2>
<ul>
<li>Prețul de pe cutie nu spune tot: procentul de proteine variază între ${f(Math.min(...R.map(r => +r.proteina_100g)), 0)} % și ${f(Math.max(...R.map(r => +r.proteina_100g)), 1)} %.</li>
<li>Produse cu același nume pot avea prețuri diferite în magazine diferite: merită să compari înainte să cumperi.</li>
<li>Tubul mare costă de obicei cu 10–14 % mai puțin pe gramul de proteină decât cel mic.</li>
</ul>

<h2>Cum am calculat</h2>
<div class=box>Lei per 25 g de proteină = preț ÷ (gramaj × proteine la 100 g) × 25. Prețul este cel afișat pe pagina produsului pe 28.11.2026, cu TVA; dacă produsul era la reducere, am folosit prețul redus și am trecut și prețul de listă. Proteina la 100 g este cea din tabelul nutrițional publicat pe pagina produsului, pentru prima aromă din tabel (la unele produse, valoarea diferă puțin de la o aromă la alta). Am exclus produsele fără o cifră de proteine verificabilă pe pagină și amestecurile cu creatină sau carbohidrați sub 60 % proteine. Livrarea nu e inclusă.</div>

<h2>Proteină din zer (concentrat și amestec) – ${zer.length} produse</h2>
${table(zer)}
<h2>Izolat din zer – ${iso.length} produse</h2>
${table(iso)}
<h2>Alte formate – ${alt.length} produse</h2>
${table(alt)}
<p class=note>* Produs la reducere în ziua comparației: în calcul e prețul redus; dedesubt, prețul de listă. Rândurile evidențiate sunt produsele Prime Supplements.</p>

<h2>Unde se află Prime Supplements</h2>
${primeText()}

<h2>Cum faci singur calculul pe orice tub</h2>
<ol><li>Caută pe etichetă rândul „Proteine” din coloana „100 g”.</li><li>Înmulțește cu gramajul tubului și împarte la 100: afli câte grame de proteine ai în total.</li><li>Împarte prețul la proteina totală și înmulțește cu 25.</li></ol>

<h2>Limite</h2>
<ul class=note>
<li>Prețurile se schimbă des, inclusiv prin promoții (unele magazine aveau oferte de tip „1+1” la o selecție de produse, pe care nu le-am inclus). Verifică prețul zilei pe pagina produsului înainte de cumpărare.</li>
<li>Cifrele de proteine sunt cele declarate de producători, nu analize de laborator. La unele produse de la Nutriland am folosit tabelul aceluiași produs de pe site-ul mărcii sau de la GymBeam.</li>
<li>Lipsesc deocamdată HyperFit, BigProtein, magazinul OstroVit și eMAG.</li>
</ul>
<p class=note>Proteinele contribuie la creșterea și menținerea masei musculare. Suplimentele alimentare nu înlocuiesc o dietă variată și echilibrată.</p>
<p class=note><b>Mărci comparate (${brands.length}):</b> ${brands.join(", ")}. <b>Magazine (${shops.length}):</b> ${shops.join(", ")}.</p>
</main><div class=watermark>Nepublicat · doar pentru Marius</div></body></html>`;
fs.writeFileSync(path.join(dir, "..", "PREVIZUALIZARE-PAGINA.html"), html);
console.log("ok", R.length, "produse;", brands.length, "mărci:", brands.join(", "), "| magazine:", shops.join(", "));
