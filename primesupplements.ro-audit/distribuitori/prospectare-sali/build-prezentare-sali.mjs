// Prezentarea scurtă pentru sălile prospectate prin e-mail (1.12.2026), atașată la e-mailul de pe Yahoo.
// Refolosește stilul și pozele portofoliului național (agenti/build-portofoliu-national.mjs), DAR fără numele clienților B2B.
// Doar fapte verificate în repo:
//   - marca OSIM nr. 212389 „PRIME HARDCORE SPORTS NUTRITION”, clasa 5, până la 13.12.2034 (seo/ENTITATE-MARCA-2026-12-01.md)
//   - notificări MS pe numele PRIME SPORT SUPPLEMENTS S.R.L. + avize IBA (furnizori/NOTIFICARI-PRODUSE-PRONUTRITION-2026-11-29.md,
//     furnizori/AVIZE-IBA-TINCTURI-2026-11-29.md)
//   - „fabricate în unități certificate ISO 22000 / FSSC 22000”, fără fabrici și numere de certificat (ISTORIC 26 și 28.11)
// Rulare: node build-prezentare-sali.mjs → PREZENTARE-COLABORARE-SALI-2026-12-01.html, apoi PDF cu Chrome headless (README).
import { readFileSync, writeFileSync } from "node:fs";

const DATA = "2026-12-01";
const IMG = "../../agenti/PORTOFOLIU-NATIONAL-2026-11-26-img";
const P = JSON.parse(readFileSync(new URL("../../agenti/data/parteneri-pj-2026-11-26.json", import.meta.url), "utf8"));
const judete = Object.keys(P.firme_pe_judet).length;
const B2B = "https://prime-b2b.prime-expediere.workers.dev/magazin";
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const produse = [
  ["Prime Whey", "Proteină din zer · 1 și 2 kg · 7 arome", "prime-whey-1000g"],
  ["Pure Isolate", "Izolat proteic din zer · 2 kg", "pure-isolate-2000g"],
  ["Prime Whey Go", "Proteină la plic · 15 × 30 g", "prime-whey-go"],
  ["Emperor Mass", "Gainer · 3 kg", "emperor-mass_3000g"],
  ["Creatine Creapure®", "Creatină monohidrată · 300 și 500 g", "creatina-creapure"],
  ["Creatine Ready To Go", "Creatină la plic · 25 × 10 g", "creatine-ready-to-go-plicuri-prime-supplements"],
  ["EAA", "Aminoacizi esențiali · 500 g", "eaa-aminoacizi-esentiali"],
  ["Recovery BCAA 4:1:1", "Aminoacizi ramificați · 500 g", "recovery-bcaa-500g"],
  ["Nitrox No-Stim", "Pre-workout fără cofeină", "nitrox-no-stim"],
  ["Energy Pump Shot", "Pre-workout lichid · 20 × 25 ml", "energy-pump"],
  ["Creamy Rice", "Cremă de orez · 1 kg · 7 arome", "crema-de-orez-tort-de-ciocolata"],
  ["Delicious Bar", "Baton proteic · 12 × 55 g", "baton-proteic-ciocolata-fructe-de-padure"],
  ["Thermo Core", "Capsule · 120 buc.", "thermo-core-120-caps"],
  ["Magneziu bisglicinat", "Prime Health · 80 capsule", "magneziu-bisglicinat-80-caps"],
  ["Ashwagandha KSM-66®", "Prime Health · 80 capsule", "ashwagandha-ksm-66"],
];
const prodCards = produse.map(([n, d, h]) => `<div class="pc"><img src="${IMG}/produs-${h}.jpg" alt="${esc(n)}"><b>${esc(n)}</b><span>${esc(d)}</span></div>`).join("");
const logo = `<img class="logo" src="${IMG}/logo-prime-alb.svg" alt="Prime Supplements">`;
const head = (n, t) => `<div class="ph"><span>${t}</span><span>${String(n).padStart(2, "0")} / 04</span></div>`;
const foot = `<div class="pf"><span>PRIME SPORT SUPPLEMENTS S.R.L. · CUI RO46260823 · Sibiu</span><span>primesupplements.ro</span></div>`;

const html = `<!doctype html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Prime Supplements – Propunere de colaborare pentru săli de fitness</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
  :root { --red:#ec1e24; --black:#0d0d0d; --grey:#6b6b6b; --line:#e4e4e4; --bg:#f5f5f5; --green:#1f8a4c; }
  * { box-sizing:border-box; }
  html,body { margin:0; padding:0; font-family:Poppins,"Segoe UI",Arial,sans-serif; color:var(--black); font-size:11px; line-height:1.5; background:#888; }
  img { display:block; max-width:100%; }
  .page { width:210mm; height:297mm; margin:10mm auto; background:#fff; position:relative; overflow:hidden; padding:16mm 14mm 14mm; }
  .ph { position:absolute; top:6mm; left:14mm; right:14mm; display:flex; justify-content:space-between; font-size:8.5px; letter-spacing:2px; text-transform:uppercase; color:var(--grey); font-weight:600; }
  .pf { position:absolute; bottom:6mm; left:14mm; right:14mm; display:flex; justify-content:space-between; font-size:8.5px; color:var(--grey); border-top:1px solid var(--line); padding-top:2.5mm; }
  .kick { color:var(--red); text-transform:uppercase; letter-spacing:2.5px; font-weight:700; font-size:10px; margin:0 0 4px; }
  h1 { font-size:46px; line-height:1.02; margin:0; text-transform:uppercase; font-weight:900; }
  h2 { font-size:26px; line-height:1.1; margin:0 0 8px; text-transform:uppercase; font-weight:800; }
  h2 span, h1 span { color:var(--red); }
  p { margin:0 0 8px; }
  .lead { font-size:12.5px; color:#222; }
  .cover { padding:0; background:var(--black); color:#fff; }
  .bgimg { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:.6; }
  .shade { position:absolute; inset:0; background:linear-gradient(180deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.15) 34%,rgba(0,0,0,.2) 50%,rgba(0,0,0,.96) 78%); }
  .cover .top { position:absolute; top:14mm; left:14mm; right:14mm; display:flex; justify-content:space-between; align-items:center; }
  .logo { height:46px; width:auto; }
  .cover .top small { font-size:9px; letter-spacing:2px; text-transform:uppercase; color:#ddd; text-align:right; }
  .cover .bottom { position:absolute; left:14mm; right:14mm; bottom:16mm; }
  .cover .sub { font-size:14px; color:#eee; max-width:160mm; margin:10px 0 18px; }
  .stats { display:grid; grid-template-columns:repeat(4,1fr); border-top:3px solid var(--red); }
  .stats div { padding:10px 10px 0 0; }
  .stats b { display:block; font-size:30px; font-weight:800; line-height:1; }
  .stats span { font-size:9.5px; text-transform:uppercase; letter-spacing:1px; color:#ccc; }
  .trust { display:grid; grid-template-columns:1fr 1fr; gap:4mm; margin-top:5mm; }
  .trust div { border:1px solid var(--line); border-top:4px solid var(--red); padding:10px 12px; }
  .trust div.g { border-top-color:var(--green); }
  .trust b { display:block; text-transform:uppercase; font-size:11.5px; margin-bottom:3px; }
  .trust small { display:block; color:var(--grey); font-size:9px; margin-top:4px; }
  .seal { display:flex; gap:4mm; align-items:center; background:var(--black); color:#fff; padding:6mm; margin-top:5mm; border-bottom:4px solid var(--red); }
  .seal .r { font-size:40px; font-weight:900; color:var(--red); line-height:1; }
  .seal b { display:block; font-size:15px; text-transform:uppercase; }
  .pgrid { display:grid; grid-template-columns:repeat(5,1fr); gap:3mm; margin-top:4mm; }
  .pc { border:1px solid var(--line); padding:5px 6px 7px; text-align:center; }
  .pc img { width:100%; aspect-ratio:1/1; object-fit:contain; margin-bottom:3px; }
  .pc b { display:block; font-size:10px; text-transform:uppercase; line-height:1.2; }
  .pc span { display:block; font-size:8.3px; color:var(--grey); line-height:1.3; }
  .cats { display:flex; flex-wrap:wrap; gap:2mm; margin:4mm 0 0; }
  .cats span { background:var(--black); color:#fff; font-size:9px; padding:3px 9px; text-transform:uppercase; letter-spacing:.6px; }
  .steps { display:grid; grid-template-columns:repeat(4,1fr); gap:3mm; margin:5mm 0; counter-reset:s; }
  .steps div { background:var(--bg); padding:10px 11px; border-top:3px solid var(--black); counter-increment:s; }
  .steps div::before { content:counter(s); display:block; color:var(--red); font-weight:900; font-size:22px; line-height:1; margin-bottom:4px; }
  .steps b { display:block; text-transform:uppercase; font-size:10.5px; }
  .why { display:grid; grid-template-columns:1fr 1fr; gap:3mm 6mm; margin-top:4mm; }
  .why div { border-left:3px solid var(--red); padding:2px 0 2px 9px; }
  .why b { display:block; text-transform:uppercase; font-size:10.5px; }
  .contact { margin-top:6mm; background:var(--black); color:#fff; padding:7mm; display:grid; grid-template-columns:1.3fr 1fr; gap:6mm; border-bottom:4px solid var(--red); }
  .contact b { color:var(--red); text-transform:uppercase; letter-spacing:1.2px; font-size:9.5px; display:block; }
  .contact .big { font-size:15px; font-weight:700; }
  .strip { display:grid; grid-template-columns:1fr 1fr; gap:3mm; margin-top:5mm; }
  .strip img { width:100%; height:62mm; object-fit:cover; }
  @media print {
    @page { size:A4; margin:0; }
    html,body { background:#fff; }
    .page { margin:0; break-after:page; page-break-after:always; }
    * { -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  }
</style>
</head>
<body>

<section class="page cover">
  <img class="bgimg" src="${IMG}/produse-prime-whey-1.jpg" alt="">
  <div class="shade"></div>
  <div class="top">${logo}<small>Propunere de colaborare<br>pentru săli de fitness</small></div>
  <div class="bottom">
    <p class="kick">Brand românesc de nutriție sportivă · Sibiu</p>
    <h1>Prime Supplements<br><span>în sala ta</span></h1>
    <p class="sub">Marcă înregistrată la OSIM, suplimente notificate la Ministerul Sănătății, fabricate în Uniunea Europeană în unități certificate ISO 22000 / FSSC 22000. Comenzi online, direct de la producător, cu plata la livrare.</p>
    <div class="stats">
      <div><b>${judete}</b><span>județe cu săli și magazine partenere</span></div>
      <div><b>50+</b><span>produse proprii</span></div>
      <div><b>4,8★</b><span>scor pe Google</span></div>
      <div><b>2034</b><span>marcă protejată până în</span></div>
    </div>
  </div>
</section>

<section class="page">
  ${head(2, "De ce să aveți încredere")}
  <p class="kick">Siguranță și acte în regulă</p>
  <h2>Un brand <span>cu acte în regulă</span></h2>
  <p class="lead">O sală care pune un supliment pe raft își pune numele lângă el. De aceea vă spunem exact ce documente are fiecare produs Prime Supplements.</p>
  <div class="seal"><div class="r">®</div><div><b>Marcă înregistrată OSIM nr. 212389</b>„PRIME HARDCORE SPORTS NUTRITION”, clasa 5 (suplimente alimentare și preparate dietetice), protejată până la 13.12.2034. Se poate verifica în registrul public TMview.</div></div>
  <div class="trust">
    <div class="g"><b>Notificate la Ministerul Sănătății</b>Peste 30 de suplimente sunt notificate pe numele firmei noastre, PRIME SPORT SUPPLEMENTS S.R.L. Numărul de notificare apare pe pagina produsului și se poate verifica în registrul public al Ministerului Sănătății.</div>
    <div class="g"><b>Extracte din plante cu aviz IBA</b>Tincturile și produsele din plante din gama Prime Health au aviz de notificare IBA București (SNPMAPS), cu mențiunile aprobate pe etichetă.</div>
    <div><b>Fabricate în Uniunea Europeană</b>Toate produsele sunt fabricate în unități cu sistem de siguranță alimentară certificat ISO 22000 / FSSC 22000, auditate anual.</div>
    <div><b>Ingrediente cu marcă, sub licență</b>Creapure® (creatină produsă în Germania), KSM-66® Ashwagandha, Kyowa®, Cluster Dextrin®, Bergamonte®. Folosim mărcile ingredientelor cu acordul titularilor.</div>
    <div><b>Etichete în limba română</b>Doze, porții și ingrediente scrise clar, doar mențiuni de sănătate autorizate în UE, cod de bare EAN-13 pe fiecare produs.</div>
    <div><b>Partener al sportului de performanță</b>Furnizor de suplimente pentru echipele de baschet CSU Sibiu și Dinamo București și pentru Clubul Rapid București.</div>
  </div>
  <div class="strip">
    <img src="${IMG}/produse-recovery-eaa-shaker-1.jpg" alt="">
    <img src="${IMG}/crema-de-orez-3.jpg" alt="">
  </div>
  <p style="font-size:8px;color:#6b6b6b;margin-top:3mm">KSM-66® este marcă înregistrată a Ixoreal Biomed Inc., folosită sub licență. Bergamonte® este marcă înregistrată a HP Ingredients Corp. Celelalte mărci de ingrediente aparțin titularilor lor.</p>
  ${foot}
</section>

<section class="page">
  ${head(3, "Gama de produse")}
  <p class="kick">Ce puneți pe raft</p>
  <h2>Produsele <span>care se cer în sală</span></h2>
  <p class="lead">Proteine, creatină, aminoacizi, pre-workout, cremă de orez, batoane și vitamine. Formatele mici (plicuri, shot-uri, batoane) se vând la recepție, ca produse de impuls.</p>
  <div class="pgrid">${prodCards}</div>
  <div class="cats"><span>Proteine</span><span>Creatină</span><span>Aminoacizi</span><span>Pre-workout</span><span>Definire</span><span>Alimente funcționale</span><span>Prime Health – vitamine și minerale</span><span>Accesorii</span></div>
  ${foot}
</section>

<section class="page">
  ${head(4, "Cum colaborăm")}
  <p class="kick">Simplu, fără contract de exclusivitate</p>
  <h2>Comandați <span>singuri, online</span></h2>
  <p class="lead">Sala primește acces la platforma noastră B2B, unde vede produsele, stocul și prețurile pentru firme și își pune singură comenzile, oricând.</p>
  <div class="steps">
    <div><b>Ne răspundeți</b>la e-mail sau ne sunați și vă trecem în evidența noastră de parteneri.</div>
    <div><b>Primiți invitația</b>un link personal către platforma B2B; vă alegeți un PIN și intrați cu CUI-ul firmei.</div>
    <div><b>Comandați</b>minimum 500 lei cu TVA, plata ramburs la livrare, fără avans.</div>
    <div><b>Livrăm</b>prin Cargus, în 1–2 zile lucrătoare, din depozitul nostru din județul Sibiu.</div>
  </div>
  <div class="why">
    <div><b>Preț de raft recomandat</b>Același preț ca pe primesupplements.ro, deci clientul nu găsește produsul mai ieftin la noi online.</div>
    <div><b>Fără stoc blocat</b>Comandați des și puțin; comanda minimă e mică.</div>
    <div><b>Materiale de prezentare</b>Afișe și materiale pentru recepție, gratuite, în limita stocului.</div>
    <div><b>Termen de valabilitate</b>Înlocuim produsele de pe raftul Prime Supplements care au sub 60 de zile de valabilitate.</div>
    <div><b>Un singur furnizor</b>Toată gama, de la proteine la vitamine, pe aceeași factură.</div>
    <div><b>Om de contact</b>Vorbiți direct cu noi, nu cu un call-center.</div>
  </div>
  <div class="strip">
    <img src="${IMG}/sportiva-instant-oats-prime-health-1.jpg" alt="">
    <img src="${IMG}/batoane-fiole.jpg" alt="">
  </div>
  <div class="contact">
    <div>
      ${logo}
      <p style="margin-top:5mm" class="big">Marius Chera<br><span style="font-weight:400;font-size:11px">fondator Prime Supplements · în culturism din 2009</span></p>
    </div>
    <div>
      <b>E-mail</b><p>marius.chera@yahoo.com<br>contact@primesupplements.ro</p>
      <b>Telefon</b><p>0775 286 584</p>
      <b>Platforma B2B</b><p style="font-size:9.5px">${B2B}</p>
    </div>
  </div>
  ${foot}
</section>

</body>
</html>`;

writeFileSync(new URL(`./PREZENTARE-COLABORARE-SALI-${DATA}.html`, import.meta.url), html);
console.log("ok", `PREZENTARE-COLABORARE-SALI-${DATA}.html`);
