// Planul gratuit „Provocarea Prime Supplements – 30 de zile” (5.01–3.02.2027), PDF A4 din HTML.
// Rulare (din folderul repo-ului):  node marketing/provocarea-30-zile-2027/build-plan.mjs
//   → scrie PLAN-PROVOCAREA-30-ZILE-2027.html și, cu Chrome headless, PLAN-PROVOCAREA-30-ZILE-2027.pdf
//   (fără PDF: node build-plan.mjs --doar-html)
// Poze: doar din ședințele foto (blog-automation/POZE-SEDINTE-FOTO.md), descărcate local ca JPEG
//   (Shopify CDN cu ?format=pjpg și Accept: image/jpeg; WebP umflă PDF-ul). Oameni: doar cei identificați
//   – Mihai Diaconu (cremă de orez), Ana Savici, Paula Adelina Chera (blondă, în negru). Fără Suci Lucian,
//   fără cadre cu persoane neidentificate.
// Reguli de text: brandul „Prime Supplements”; Marius Chera = antrenor de culturism din 2009 (NU IFBB Pro el
//   însuși, NU „nutriționist”); fără promisiuni medicale, de slăbire sau de kilograme; suplimentele doar opțional,
//   cu mențiunile autorizate UE (Reg. 432/2012), fără furnizor sau fabrică.
import { writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const DIR = dirname(fileURLToPath(import.meta.url));
const NAME = "PLAN-PROVOCAREA-30-ZILE-2027";
const IMG = "img";
const HASHTAG = "#ProvocareaPrimeSupplements";

const logo = `<img class="logo" src="${IMG}/logo-prime-alb.svg" alt="Prime Supplements">`;
const foot = (n) => `<div class="pf"><span>Provocarea Prime Supplements · 30 de zile · 5 ianuarie – 3 februarie 2027</span><span>${String(n).padStart(2, "0")}</span></div>`;

const ex = (rows) => `<table class="ex"><thead><tr><th>Exercițiu</th><th>Serii × repetări</th></tr></thead><tbody>${rows
  .map(([n, s, h]) => `<tr><td><b>${n}</b>${h ? `<small>${h}</small>` : ""}</td><td>${s}</td></tr>`).join("")}</tbody></table>`;

// ---------- Programul de sală ----------
const salaA = ex([
  ["Genuflexiuni cu bara sau goblet squat", "3 × 8–10", "spatele drept, coboară cât îți permite mobilitatea"],
  ["Împins cu gantere pe bancă", "3 × 8–10", ""],
  ["Ramat cu gantera, un braț", "3 × 10 / braț", "trage cotul spre șold"],
  ["Fandări pe loc, alternativ", "2 × 10 / picior", ""],
  ["Ridicări laterale cu gantere", "2 × 12–15", "greutate mică, fără balans"],
  ["Plank", "3 × 20–40 s", ""],
]);
const salaB = ex([
  ["Îndreptări românești cu gantere sau bara", "3 × 8–10", "șoldurile merg înapoi, spatele rămâne drept"],
  ["Tracțiuni la helcometru", "3 × 10", ""],
  ["Presă pentru umeri cu gantere, șezând", "3 × 8–10", ""],
  ["Presă pentru picioare", "3 × 10–12", ""],
  ["Pod pentru fesieri (hip thrust)", "3 × 10–12", ""],
  ["Flexii biceps + extensii triceps la scripete", "2 × 12 fiecare", ""],
]);
const sala4 = [
  ["Ziua 1 · Picioare A", "Genuflexiuni 3 × 8–10 · Îndreptări românești 3 × 8–10 · Fandări 2 × 10/picior · Ridicări pe vârfuri 3 × 12–15 · Plank 3 × 30 s"],
  ["Ziua 2 · Partea de sus A", "Împins cu gantere 3 × 8–10 · Ramat cu gantera 3 × 10 · Presă umeri 3 × 8–10 · Ridicări laterale 2 × 12–15 · Flexii biceps 2 × 12"],
  ["Ziua 3 · Picioare B", "Presă picioare 3 × 10–12 · Hip thrust 3 × 10–12 · Extensii picioare 2 × 12–15 · Flexii picioare 2 × 12–15 · Dead bug 3 × 10"],
  ["Ziua 4 · Partea de sus B", "Tracțiuni la helcometru 3 × 10 · Împins înclinat cu gantere 3 × 8–10 · Ramat la scripete 3 × 10–12 · Flotări 2 × (max − 2) · Extensii triceps 2 × 12"],
];
// ---------- Varianta acasă ----------
const casaA = ex([
  ["Genuflexiuni goblet (gantera sau un rucsac greu)", "3 × 12–15", ""],
  ["Flotări (cu mâinile pe canapea, dacă e nevoie)", "3 × 8–12", ""],
  ["Ramat cu banda elastică sau cu gantera", "3 × 12", ""],
  ["Fandări înapoi", "3 × 10 / picior", ""],
  ["Presă pentru umeri cu banda sau cu gantere", "2 × 10–12", ""],
  ["Plank", "3 × 30 s", ""],
]);
const casaB = ex([
  ["Îndreptări românești cu gantere sau cu banda", "3 × 12", ""],
  ["Pod pentru fesieri pe un picior", "3 × 10 / picior", ""],
  ["Tras cu banda prinsă de ușă (ca la helcometru)", "3 × 12–15", ""],
  ["Urcări pe scaun stabil (step-up)", "3 × 10 / picior", ""],
  ["Flotări la triceps pe scaun", "2 × 10", ""],
  ["Dead bug", "3 × 10", "talia lipită de podea"],
]);

const saptamani = [
  ["Săptămâna 1", "5–11 ian", "Înveți mișcările. 2–3 serii, cu 3 repetări „în rezervă” (te oprești când mai puteai face 3). Pași: media ta + 1.000."],
  ["Săptămâna 2", "12–18 ian", "Toate seriile din plan, cu 2 repetări în rezervă. Pași: media ta + 2.000."],
  ["Săptămâna 3", "19–25 ian", "Crești puțin greutatea (sau +2 repetări) la primele două exerciții. 1–2 repetări în rezervă."],
  ["Săptămâna 4", "26 ian – 3 feb", "Păstrezi greutățile din săptămâna 3 și lucrezi curat. Pe 2 sau 3 februarie repeți Ziua A și compari cu prima zi."],
];

// ---------- Tabelul de bifat ----------
const LUNI = ["ian", "feb"];
const ZILE = ["D", "L", "Ma", "Mi", "J", "V", "S"];
const zile = [];
for (let i = 0; i < 30; i++) {
  const d = new Date(Date.UTC(2027, 0, 5 + i));
  zile.push({ n: i + 1, data: `${d.getUTCDate()} ${LUNI[d.getUTCMonth()]}`, zi: ZILE[d.getUTCDay()] });
}
const CHECKIN = { 7: "S1", 14: "S2", 21: "S3", 28: "S4", 30: "Final" };
const bifRows = zile.map(z => `<tr class="${z.n % 7 === 0 ? "wk" : ""}"><td class="dn">${z.n}</td><td class="dt">${z.zi} ${z.data}</td>${"<td><i></i></td>".repeat(4)}<td class="ci">${CHECKIN[z.n] ? `<span>${CHECKIN[z.n]}</span><i></i>` : ""}</td></tr>`).join("");

const html = `<!doctype html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Provocarea Prime Supplements – 30 de zile · Planul gratuit de 4 săptămâni</title>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  :root { --red:#ec1e24; --black:#0b0b0b; --grey:#6b6b6b; --line:#e3e3e3; --bg:#f6f6f6; }
  @page { size:A4; margin:0; }
  * { box-sizing:border-box; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  html,body { margin:0; padding:0; font-family:Poppins,Arial,sans-serif; color:#222; font-size:10.5px; line-height:1.5; background:#888; }
  img { display:block; max-width:100%; }
  .page { width:210mm; height:297mm; margin:10mm auto; background:#fff; position:relative; overflow:hidden; padding:15mm 14mm 16mm; page-break-after:always; break-after:page; }
  @media print { body { background:#fff; } .page { margin:0; } }
  h1,h2,h3,.bebas { font-family:"Bebas Neue",Impact,"Arial Black",sans-serif; font-weight:400; letter-spacing:.5px; color:var(--black); margin:0; text-transform:uppercase; }
  h1 { font-size:66px; line-height:.92; }
  h2 { font-size:38px; line-height:1; margin-bottom:3mm; }
  h3 { font-size:21px; line-height:1.05; margin:0 0 2mm; }
  .kick { color:var(--red); text-transform:uppercase; letter-spacing:3px; font-weight:700; font-size:9.5px; margin:0 0 2mm; }
  .lead { font-size:12px; color:#222; margin:0 0 4mm; }
  p { margin:0 0 2.5mm; }
  .red { color:var(--red); }
  .pf { position:absolute; bottom:6mm; left:14mm; right:14mm; display:flex; justify-content:space-between; font-size:8px; color:var(--grey); border-top:1px solid var(--line); padding-top:2mm; letter-spacing:.5px; }
  .bar { height:4px; background:var(--red); width:22mm; margin:0 0 4mm; }

  /* copertă */
  .cover { padding:0; background:#000; color:#fff; }
  .cover .photo { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:50% 35%; opacity:.62; }
  .cover .shade { position:absolute; inset:0; background:linear-gradient(180deg, rgba(0,0,0,.75) 0%, rgba(0,0,0,.05) 35%, rgba(0,0,0,.2) 55%, rgba(0,0,0,.95) 82%); }
  .cover .in { position:absolute; inset:0; padding:16mm 15mm 15mm; display:flex; flex-direction:column; justify-content:space-between; }
  .cover .logo { height:40px; width:auto; }
  .cover .redline { height:4px; background:var(--red); width:100%; margin-top:5mm; }
  .cover h1 { color:#fff; font-size:84px; }
  .cover h1 span { color:var(--red); }
  .cover .sub { font-size:14px; color:#eee; max-width:150mm; margin:3mm 0 6mm; }
  .cover .dates { display:inline-block; background:var(--red); color:#fff; font-family:"Bebas Neue",Impact,sans-serif; font-size:26px; letter-spacing:1px; padding:2mm 5mm 1mm; }
  .cover .sig { margin-top:6mm; font-size:10px; color:#ccc; border-top:1px solid #444; padding-top:3mm; }
  .cover .sig b { color:#fff; font-size:12px; }

  /* cum funcționează */
  .habits { display:grid; grid-template-columns:repeat(4,1fr); gap:3mm; margin:3mm 0 5mm; }
  .habit { background:var(--black); color:#fff; padding:4mm 3.5mm; border-top:4px solid var(--red); }
  .habit .n { font-family:"Bebas Neue",Impact,sans-serif; font-size:30px; line-height:1; color:var(--red); }
  .habit b { display:block; font-family:"Bebas Neue",Impact,sans-serif; font-size:20px; font-weight:400; letter-spacing:.5px; margin:1mm 0; }
  .habit span { font-size:9.3px; color:#ddd; line-height:1.4; display:block; }
  .two { display:grid; grid-template-columns:1fr 1fr; gap:6mm; }
  .box { background:var(--bg); padding:5mm; }
  .box.dark { background:var(--black); color:#eee; }
  .box.dark h3 { color:#fff; }
  .box ul { margin:0; padding-left:4.5mm; } .box li { margin-bottom:1.6mm; }
  .reward { display:flex; gap:5mm; align-items:center; background:var(--red); color:#fff; padding:5mm 6mm; margin-top:5mm; }
  .reward .big { font-family:"Bebas Neue",Impact,sans-serif; font-size:58px; line-height:.9; }
  .reward .big small { display:block; font-size:20px; }
  .reward p { margin:0; font-size:10.5px; }
  .note { font-size:9px; color:var(--grey); }
  .quote { border-left:4px solid var(--red); padding:1mm 0 1mm 5mm; font-size:11.5px; font-style:italic; color:#111; margin:5mm 0; }
  .timeline { display:grid; grid-template-columns:repeat(6,1fr); gap:2.5mm; }
  .timeline div { border-top:3px solid var(--black); padding-top:1.5mm; font-size:8.8px; color:#333; line-height:1.35; }
  .timeline b { display:block; color:var(--red); font-family:"Bebas Neue",Impact,sans-serif; font-size:17px; font-weight:400; letter-spacing:.4px; }
  .strip.tall img { height:72mm; }
  .side-photo { width:100%; height:78mm; object-fit:cover; }

  /* antrenament */
  .ex { width:100%; border-collapse:collapse; font-size:10px; margin-bottom:4mm; }
  .ex th { text-align:left; background:var(--black); color:#fff; font-weight:600; font-size:8.5px; text-transform:uppercase; letter-spacing:1px; padding:1.8mm 2.5mm; }
  .ex th:last-child, .ex td:last-child { width:33mm; text-align:right; white-space:nowrap; }
  .ex td { border-bottom:1px solid var(--line); padding:1.8mm 2.5mm; vertical-align:top; }
  .ex td b { font-weight:600; color:#111; } .ex td small { display:block; color:var(--grey); font-size:8.6px; }
  .daytag { display:inline-block; background:var(--red); color:#fff; font-family:"Bebas Neue",Impact,sans-serif; font-size:17px; padding:.6mm 3mm 0; margin-bottom:1.5mm; letter-spacing:.5px; }
  .four { display:grid; grid-template-columns:1fr 1fr; gap:3mm; }
  .four div { background:var(--bg); padding:3mm 3.5mm; font-size:9.3px; }
  .four b { display:block; font-family:"Bebas Neue",Impact,sans-serif; font-size:16px; font-weight:400; color:var(--black); letter-spacing:.4px; }
  .weeks { display:grid; grid-template-columns:repeat(4,1fr); gap:3mm; margin-top:3mm; }
  .weeks div { border-top:4px solid var(--black); padding-top:2mm; font-size:9.2px; }
  .weeks b { display:block; font-family:"Bebas Neue",Impact,sans-serif; font-size:19px; font-weight:400; color:var(--black); }
  .weeks em { display:block; font-style:normal; color:var(--red); font-weight:700; font-size:9px; margin-bottom:1mm; }
  .strip { display:grid; grid-template-columns:repeat(3,1fr); gap:3mm; margin:4mm 0; }
  .strip img { width:100%; height:48mm; object-fit:cover; }

  /* alimentație */
  .rules { counter-reset:r; list-style:none; padding:0; margin:0; }
  .rules li { counter-increment:r; position:relative; padding:0 0 3mm 11mm; }
  .rules li::before { content:counter(r); position:absolute; left:0; top:-1mm; font-family:"Bebas Neue",Impact,sans-serif; font-size:28px; color:var(--red); line-height:1; }
  .rules b { color:#111; }
  .meals { width:100%; border-collapse:collapse; font-size:9.8px; }
  .meals td { padding:2mm 2.5mm; border-bottom:1px solid var(--line); vertical-align:top; }
  .meals td:first-child { width:24mm; font-weight:700; color:#111; text-transform:uppercase; font-size:8.8px; letter-spacing:.6px; }

  /* suplimente */
  .supl { display:grid; grid-template-columns:1fr 1fr 1fr; gap:3mm; margin:3mm 0 4mm; }
  .supl div { background:var(--bg); padding:4mm; font-size:9.4px; border-top:3px solid var(--black); }
  .supl b { display:block; font-family:"Bebas Neue",Impact,sans-serif; font-size:19px; font-weight:400; color:var(--black); }
  .claim { display:block; margin-top:2mm; font-size:9px; color:#111; font-weight:600; }

  /* tabel bifat */
  .bif { width:100%; border-collapse:collapse; font-size:9px; }
  .bif th { background:var(--black); color:#fff; font-size:7.8px; text-transform:uppercase; letter-spacing:.7px; padding:1.4mm 1mm; font-weight:600; }
  .bif td { border-bottom:1px solid var(--line); height:6.55mm; text-align:center; padding:0 1mm; }
  .bif td.dn { font-family:"Bebas Neue",Impact,sans-serif; font-size:15px; color:var(--red); width:9mm; }
  .bif td.dt { text-align:left; width:24mm; color:#333; }
  .bif td i { display:inline-block; width:4.2mm; height:4.2mm; border:1.4px solid #222; border-radius:1px; vertical-align:middle; }
  .bif tr.wk td { border-bottom:2px solid var(--black); }
  .bif td.ci span { font-weight:700; color:var(--red); font-size:8px; margin-right:1.5mm; }

  /* final */
  .back { padding:0; background:#000; color:#fff; }
  .back .photo { position:absolute; top:0; left:0; right:0; height:170mm; width:100%; object-fit:cover; object-position:50% 20%; opacity:.8; }
  .back .shade { position:absolute; top:0; left:0; right:0; height:171mm; background:linear-gradient(180deg, rgba(0,0,0,0) 55%, #000 100%); }
  .back .in { position:absolute; top:150mm; left:15mm; right:15mm; bottom:14mm; display:flex; flex-direction:column; }
  .back h2 { color:#fff; font-size:44px; }
  .back .steps { display:grid; grid-template-columns:repeat(3,1fr); gap:4mm; margin:3mm 0 5mm; }
  .back .steps div { border-top:3px solid var(--red); padding-top:2mm; font-size:9.6px; color:#ddd; }
  .back .steps b { display:block; color:#fff; font-family:"Bebas Neue",Impact,sans-serif; font-size:19px; font-weight:400; }
  .back .tag { font-family:Poppins,Arial,sans-serif; font-weight:800; font-size:24px; color:var(--red); letter-spacing:.5px; }
  .back .legal { margin-top:auto; font-size:8.3px; color:#999; border-top:1px solid #333; padding-top:3mm; }
  .back .legal b { color:#ccc; }
  .back .logo { height:30px; width:auto; margin-bottom:3mm; }
</style>
</head>
<body>

<!-- 1. COPERTĂ -->
<section class="page cover">
  <img class="photo" src="${IMG}/sala-crema-de-orez-7.jpg" alt="Mihai Diaconu în sală, cu crema de orez Prime Creamy Rice">
  <div class="shade"></div>
  <div class="in">
    <div>${logo}<div class="redline"></div></div>
    <div>
      <p class="kick" style="color:#fff">Plan gratuit de 4 săptămâni</p>
      <h1>Provocarea<br>Prime Supplements<br><span>30 de zile</span></h1>
      <p class="sub">Antrenament de 3–4 zile pe săptămână, la sală sau acasă, reguli simple de mâncare și patru obiceiuri pe care le bifezi zilnic.</p>
      <span class="dates">5 ianuarie – 3 februarie 2027</span>
      <div class="sig"><b>Marius Chera</b>, antrenor de culturism din 2009 · fondatorul Prime Supplements</div>
    </div>
  </div>
</section>

<!-- 2. CUM FUNCȚIONEAZĂ -->
<section class="page">
  <p class="kick">Cum funcționează</p>
  <h2>30 de zile. 4 obiceiuri.<br>Un check-in pe săptămână.</h2>
  <div class="bar"></div>
  <p class="lead">Nu-ți cer să fii perfect. Îți cer să fii constant: patru lucruri simple, în fiecare zi, timp de 30 de zile. Le bifezi în tabelul de la pagina 8.</p>
  <div class="habits">
    <div class="habit"><div class="n">01</div><b>Antrenament</b><span>3–4 antrenamente pe săptămână. În zilele libere, 30 de minute de mișcare: mers, bicicletă, mobilitate.</span></div>
    <div class="habit"><div class="n">02</div><b>Pași</b><span>Media ta de acum + 1.000 în prima săptămână, + 2.000 de acolo încolo.</span></div>
    <div class="habit"><div class="n">03</div><b>Somn</b><span>Țintește 7–9 ore. Oră fixă de culcare, telefonul departe cu 30 de minute înainte.</span></div>
    <div class="habit"><div class="n">04</div><b>Proteină</b><span>O sursă de proteină la fiecare masă principală, în fiecare zi.</span></div>
  </div>
  <div class="two">
    <div>
      <h3>Check-in-ul săptămânal</h3>
      <p>La finalul fiecărei săptămâni postezi o poză sau un story de la antrenament, cu <b>${HASHTAG}</b> și cu <b>@primesupplements_ro</b> menționat. Dacă ai contul privat, menționează-ne în story: îl vedem în mesaje.</p>
      <p>Sunt 5 check-in-uri: <b>S1</b> (până pe 11 ian), <b>S2</b> (18 ian), <b>S3</b> (25 ian), <b>S4</b> (1 feb) și <b>Final</b> (3 feb). Ai nevoie de minimum 4.</p>
      <p class="note">Poza nu trebuie să arate corpul. Merge și sala, shakerul, tabelul bifat sau ecranul cu pașii.</p>
      <div class="quote">„Rezultatele vin din ce faci în fiecare zi, nu din ce faci o dată pe lună. 30 de zile sunt suficiente ca să-ți construiești obiceiul.”<br><span style="font-style:normal;font-size:9.5px;color:var(--grey)">– Marius Chera</span></div>
    </div>
    <div>
      <img class="side-photo" src="${IMG}/sala-fandare-instant-oats-1.jpg" alt="Ana Savici la antrenament, fandare cu kettlebell">
      <div class="reward">
        <div class="big">500<small>Prime Puncte</small></div>
        <p><b>Pentru toți cei care termină</b> (minimum 4 check-in-uri). Nu e tragere la sorți: le primește fiecare participant care a dus provocarea la capăt. Detalii în regulamentul de pe primesupplements.ro.</p>
      </div>
    </div>
  </div>
  <h3 style="margin-top:6mm">Calendarul provocării</h3>
  <div class="timeline">
    <div><b>2–11 ian</b>Înscrierea pe primesupplements.ro; planul vine pe e-mail</div>
    <div><b>5 ian</b>Ziua 1: Ziua A și primele bife</div>
    <div><b>11 · 18 · 25 ian</b>Check-in-urile S1, S2, S3</div>
    <div><b>1 feb</b>Check-in-ul S4</div>
    <div><b>3 feb</b>Ziua 30 și check-in-ul final</div>
    <div><b>Până pe 10 feb</b>500 de Prime Puncte în cont</div>
  </div>
  ${foot(2)}
</section>

<!-- 3. SALĂ -->
<section class="page">
  <p class="kick">Antrenament · sală</p>
  <h2>3 zile pe săptămână: A și B, pe rând</h2>
  <div class="bar"></div>
  <p class="lead">Alternezi zilele: A – B – A într-o săptămână, B – A – B în următoarea. Lași o zi de pauză între antrenamente (de exemplu marți, joi, sâmbătă). Pauza dintre serii: 60–120 de secunde.</p>
  <div class="two">
    <div><span class="daytag">Ziua A</span>${salaA}</div>
    <div><span class="daytag">Ziua B</span>${salaB}</div>
  </div>
  <h3 style="margin-top:2mm">Ai timp de 4 zile? Varianta pe grupe</h3>
  <div class="four">${sala4.map(([t, d]) => `<div><b>${t}</b>${d}</div>`).join("")}</div>
  <div class="strip">
    <img src="${IMG}/sala-genuflexiune-instant-oats-2.jpg" alt="Ana Savici, genuflexiune cu kettlebell">
    <img src="${IMG}/sala-crema-de-orez-2.jpg" alt="Mihai Diaconu în sală">
    <img src="${IMG}/sala-sportiva-nitrox-3d-prime-whey-1.jpg" alt="Paula Adelina Chera în sală">
  </div>
  <p class="note"><b>Încălzirea:</b> 5–8 minute de mers alert sau bicicletă, apoi 2 serii ușoare la primul exercițiu. Dacă un exercițiu te doare (durere, nu efort), îl înlocuiești cu varianta de acasă sau îl sari.</p>
  ${foot(3)}
</section>

<!-- 4. ACASĂ + PROGRESIA -->
<section class="page">
  <p class="kick">Antrenament · acasă</p>
  <h2>Fără sală? Aceeași structură, acasă</h2>
  <div class="bar"></div>
  <p class="lead">Ai nevoie de o pereche de gantere sau de o bandă elastică și de un scaun stabil. Fără ele, folosește greutatea corpului și un rucsac cu cărți.</p>
  <div class="two">
    <div><span class="daytag">Acasă · Ziua A</span>${casaA}</div>
    <div><span class="daytag">Acasă · Ziua B</span>${casaB}</div>
  </div>
  <h3 style="margin-top:3mm">Cum crești de la o săptămână la alta</h3>
  <p>„Repetări în rezervă” înseamnă câte repetări mai puteai face când te-ai oprit. Te ții departe de epuizare și lucrezi curat.</p>
  <div class="weeks">${saptamani.map(([t, d, x]) => `<div><b>${t}</b><em>${d}</em>${x}</div>`).join("")}</div>
  <div class="strip" style="margin-top:6mm">
    <img src="${IMG}/sala-gantera-instant-oats-3.jpg" alt="Ana Savici, exercițiu cu gantera">
    <img src="${IMG}/sala-franghii-cluster-1.jpg" alt="Ana Savici la antrenament">
    <img src="${IMG}/sala-shaker-prime-prosop-4.jpg" alt="Ana Savici cu shakerul Prime Supplements">
  </div>
  <p class="note">Notează greutățile și repetările la Ziua A din prima săptămână. Pe 2 sau 3 februarie le compari: progresul se vede în caiet, nu pe cântar.</p>
  ${foot(4)}
</section>

<!-- 5. ALIMENTAȚIE -->
<section class="page">
  <p class="kick">Alimentație</p>
  <h2>6 reguli simple de mâncare</h2>
  <div class="bar"></div>
  <p class="lead">Nu e o dietă și nu e un meniu impus. Sunt regulile pe care le folosesc de ani buni cu sportivii mei, pe înțelesul oricui.</p>
  <div class="two">
    <div><ol class="rules">
      <li><b>Proteină la fiecare masă.</b> Cam cât palma ta: carne, pește, ouă, brânză, iaurt, lactate sau leguminoase. Asta bifezi zilnic.</li>
      <li><b>Legume sau fructe la fiecare masă.</b> La prânz și seara, jumătate din farfurie să fie legume.</li>
      <li><b>Carbohidrați în jurul antrenamentului.</b> Orez, cartofi, ovăz, pâine integrală, fructe: înainte și după sală îți dau energie.</li>
      <li><b>Apă constant, toată ziua.</b> Un pahar la fiecare masă și o sticlă la antrenament.</li>
      <li><b>Regula 80/20.</b> 80 % mâncare simplă, gătită; 20 % ce-ți place. O masă „ratată” nu strică nimic, următoarea contează.</li>
      <li><b>3–4 mese pe zi, la ore cât de cât fixe.</b> Mai ușor de ținut decât „mănânc când apuc”.</li>
    </ol>
    <div class="box dark" style="margin-top:2mm">
      <h3>Surse de proteină ușor de găsit</h3>
      <ul>
        <li><b style="color:#fff">Carne și pește:</b> pui, curcan, vită slabă, porc slab, ton, somon, macrou.</li>
        <li><b style="color:#fff">Ouă și lactate:</b> ouă, brânză de vaci, telemea, iaurt grecesc, kefir, lapte.</li>
        <li><b style="color:#fff">Din plante:</b> fasole, linte, năut, tofu, mazăre.</li>
        <li><b style="color:#fff">Pe drum:</b> un shake proteic, dacă vrei (vezi pagina 7).</li>
      </ul>
    </div></div>
    <div>
      <div class="box">
        <h3>Exemplu de zi</h3>
        <table class="meals">
          <tr><td>Mic dejun</td><td>Omletă din 3 ouă, pâine integrală, roșii – sau cremă de orez cu iaurt grecesc și fructe.</td></tr>
          <tr><td>Prânz</td><td>Piept de pui sau pește, orez sau cartofi, salată mare.</td></tr>
          <tr><td>Gustare</td><td>Brânză de vaci sau iaurt, un fruct, o mână de nuci.</td></tr>
          <tr><td>Cină</td><td>Carne slabă de vită sau fasole, cartofi copți, legume la cuptor.</td></tr>
        </table>
      </div>
      <img src="${IMG}/sala-crema-de-orez-1.jpg" alt="Mihai Diaconu cu crema de orez Prime Creamy Rice" style="width:100%;height:88mm;object-fit:cover;margin-top:4mm;object-position:50% 30%">
    </div>
  </div>
  <p class="note" style="margin-top:3mm">Ai o afecțiune, urmezi un tratament sau o dietă recomandată de medic? Urmezi recomandarea medicului, nu acest plan.</p>
  ${foot(5)}
</section>

<!-- 6. OBICEIURI -->
<section class="page">
  <p class="kick">Obiceiuri</p>
  <h2>Pași și somn: partea pe care o sar toți</h2>
  <div class="bar"></div>
  <div class="two">
    <div class="box">
      <h3>Pași</h3>
      <ul>
        <li>Uită-te în telefon la media ta din ultima săptămână. Ținta ta: <b>media + 1.000</b> în săptămâna 1, apoi <b>media + 2.000</b>.</li>
        <li>Scrie ținta sus, în tabelul de bifat, ca s-o vezi zilnic.</li>
        <li>Trucuri: scări în loc de lift, 10 minute de mers după fiecare masă, telefoanele vorbite în picioare.</li>
      </ul>
    </div>
    <div class="box dark">
      <h3>Somn</h3>
      <ul>
        <li>Țintește 7–9 ore. Bifezi ziua dacă ai dormit cel puțin 7.</li>
        <li>Oră fixă de culcare și de trezire, și în weekend, cât se poate.</li>
        <li>Telefonul departe cu 30 de minute înainte de somn; cameră răcoroasă și întunecată.</li>
        <li>Cafeaua (și pre-workout-ul cu cafeină) cel târziu după-amiaza.</li>
      </ul>
    </div>
  </div>
  <img src="${IMG}/sala-sportiva-nitrox-no-stim-prime-whey-1.jpg" alt="Paula Adelina Chera în sală, cu produse Prime Supplements" style="width:100%;height:84mm;object-fit:cover;margin:6mm 0 4mm;object-position:50% 35%">
  <div class="two">
    <div><h3>Ce faci când ratezi o zi</h3><p>Nimic dramatic. Nu recuperezi „dublu” a doua zi; reiei planul normal. Provocarea nu cere 30 din 30 de bife, cere să nu renunți.</p></div>
    <div><h3>Ce faci când n-ai timp</h3><p>Faci doar primele 3 exerciții din ziua respectivă. 20 de minute făcute bat o oră plănuită și sărită.</p></div>
  </div>
  ${foot(6)}
</section>

<!-- 7. SUPLIMENTE (OPȚIONAL) -->
<section class="page">
  <p class="kick">Opțional</p>
  <h2>Suplimentele: ajutor, nu obligație</h2>
  <div class="bar"></div>
  <p class="lead">Provocarea se face integral cu mâncare normală. Nu trebuie să cumperi nimic ca să participi sau să primești punctele. Dacă vrei ceva practic, astea sunt cele pe care le recomand sportivilor mei ca bază.</p>
  <div class="supl">
    <div><b>Proteină din zer</b>Când nu ajungi la proteină din mâncare, un shake după antrenament sau la gustare e cea mai simplă soluție (de exemplu Prime Whey).<span class="claim">Proteinele contribuie la creșterea masei musculare și la menținerea masei musculare.</span></div>
    <div><b>Creatină monohidrată</b>3 g pe zi, în fiecare zi, oricând (de exemplu creatina monohidrată micronizată Prime Supplements).<span class="claim">Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate. Efectul benefic se obține la un consum zilnic de 3 g de creatină.</span></div>
    <div><b>Cremă de orez</b>Mic dejun sau masă înainte de sală, gata în două minute, fără fierbere (Prime Creamy Rice, 7 arome). O sursă practică de carbohidrați, pe care o combini cu proteina la aceeași masă.</div>
  </div>
  <div class="two" style="margin-bottom:4mm">
    <div class="box"><h3>Cum le folosești, simplu</h3><ul>
      <li>Mâncarea rămâne baza. Suplimentul acoperă doar ce lipsește.</li>
      <li>Pentru cei mai mulți, un shake proteic pe zi e de ajuns; restul proteinei vine din mese.</li>
      <li>Creatina se ia zilnic, și în zilele fără antrenament, cu apă sau în shake.</li>
      <li>Citește eticheta și ține cont de alergeni (de exemplu lactoza din proteina din zer).</li>
    </ul></div>
    <div class="box dark"><h3>Ce nu îți promitem</h3><p>Niciun supliment nu face antrenamentul în locul tău. Nu promitem kilograme pierdute sau câștigate în 30 de zile. Îți dăm un plan clar și o comunitate care îl face odată cu tine.</p></div>
  </div>
  <div class="strip tall">
    <img src="${IMG}/sala-plicuri-prime-whey-1.jpg" alt="Ana Savici cu plicurile Prime Whey Go">
    <img src="${IMG}/sala-produse-prime-whey-1.jpg" alt="Prime Whey în sală">
    <img src="${IMG}/sala-crema-de-orez-3.jpg" alt="Mihai Diaconu cu crema de orez Prime Creamy Rice">
  </div>
  <p class="note">Suplimentele alimentare nu înlocuiesc o dietă variată și echilibrată și un stil de viață sănătos. Nu depăși doza zilnică recomandată pe etichetă. A nu se lăsa la îndemâna copiilor. Mențiunea pentru creatină se referă la adulții care fac exerciții fizice de intensitate mare. Dacă ești însărcinată, alăptezi sau urmezi un tratament, întreabă-ți medicul înainte de orice supliment.</p>
  ${foot(7)}
</section>

<!-- 8. TABELUL DE BIFAT -->
<section class="page">
  <p class="kick">Tabelul de bifat</p>
  <h2 style="margin-bottom:1mm">30 de zile, bifă cu bifă</h2>
  <p style="margin-bottom:2.5mm">Ținta mea de pași: <b>________</b> · Greutățile mele la Ziua A (5 ian): <b>____________________________</b></p>
  <table class="bif">
    <thead><tr><th>Ziua</th><th style="text-align:left">Data</th><th>Antrenament<br>sau mișcare</th><th>Pași</th><th>Somn 7 h+</th><th>Proteină la<br>fiecare masă</th><th>Check-in</th></tr></thead>
    <tbody>${bifRows}</tbody>
  </table>
  ${foot(8)}
</section>

<!-- 9. FINAL -->
<section class="page back">
  <img class="photo" src="${IMG}/sala-crema-de-orez-4.jpg" alt="Mihai Diaconu cu crema de orez Prime Creamy Rice">
  <div class="shade"></div>
  <div class="in">
    ${logo}
    <p class="kick">Hai cu noi</p>
    <h2>Arată-ne cum<br>îți merge</h2>
    <div class="tag">${HASHTAG}</div>
    <div class="steps">
      <div><b>1. Postezi</b>O poză sau un story de la antrenament, o dată pe săptămână, cu hashtag-ul și @primesupplements_ro.</div>
      <div><b>2. Bifezi</b>Cele 4 obiceiuri, zilnic, în tabelul de la pagina 8. Minimum 4 check-in-uri din 5.</div>
      <div><b>3. Primești</b>500 de Prime Puncte în contul tău de pe primesupplements.ro, până pe 10 februarie 2027.</div>
    </div>
    <p style="color:#ddd;font-size:10px">Planul e scris de <b style="color:#fff">Marius Chera</b>, antrenor de culturism din 2009 și fondatorul Prime Supplements. Vicecampion la Mr. Olympia Amateur Spania 2016; sportivii pregătiți de el au câștigat 10 carduri IFBB Pro.</p>
    <div class="legal">
      <b>Important:</b> planul are caracter general, pentru adulți sănătoși, și nu înlocuiește sfatul medicului. Dacă ai o afecțiune, urmezi un tratament, ești însărcinată sau nu ai mai făcut sport de mult, discută cu medicul înainte să începi. Oprește exercițiul dacă simți durere, amețeală sau disconfort. Regulamentul complet al provocării: primesupplements.ro/pages/provocarea-prime-30-de-zile.<br><br>
      <b>PRIME SPORT SUPPLEMENTS SRL</b> · CUI 46260823 · J32/1155/2022 · Str. Ioan Virgil Ispas nr. 17A, 555300 Cisnădie, jud. Sibiu · contact@primesupplements.ro · 0775 286 584 · primesupplements.ro
    </div>
  </div>
</section>

</body>
</html>`;

const outHtml = join(DIR, `${NAME}.html`);
writeFileSync(outHtml, html, "utf8");
console.log("scris", outHtml);

if (!process.argv.includes("--doar-html")) {
  const chrome = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].find(existsSync);
  if (!chrome) { console.error("Chrome nu a fost găsit; PDF-ul nu s-a generat."); process.exit(1); }
  const outPdf = join(DIR, `${NAME}.pdf`);
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-sandbox", "--run-all-compositor-stages-before-draw",
    "--virtual-time-budget=30000", "--no-pdf-header-footer", `--print-to-pdf=${outPdf}`, "file:///" + outHtml.replace(/\\/g, "/")], { stdio: "inherit" });
  console.log("scris", outPdf);
}
