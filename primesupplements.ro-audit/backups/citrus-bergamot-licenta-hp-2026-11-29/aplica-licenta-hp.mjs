// 29.11.2026 – mențiunea de marcă Bergamonte® (contractul de licență HP Ingredients din 24.01.2024, pct. 3)
// pe pagina Citrus Bergamot. Rulare din primesupplements.ro-audit: node backups/citrus-bergamot-licenta-hp-2026-11-29/aplica-licenta-hp.mjs
// Scrie: pagina-produs-vizuala/date/citrus-bergamot.json (editat) + în acest folder: descriere-noua.html, detalii-noi.json.
import fs from 'node:fs';
const B = 'backups/citrus-bergamot-licenta-hp-2026-11-29/';
const F = 'pagina-produs-vizuala/date/citrus-bergamot.json';
const d = JSON.parse(fs.readFileSync(B + 'date-citrus-bergamot.inainte.json', 'utf8'));
const must = (ok, m) => { if (!ok) throw new Error(m); };

const brg = d.carduri_ingrediente.carduri.find(c => c.cod === 'BRG');
must(brg, 'BRG'); brg.text = 'Extract apos uscat din fructe de Citrus bergamia: Bergamonte®, marcă înregistrată a HP Ingredients Corp.';

const q = d.curiozitati.sectiuni.find(s => s.intrebare === 'Ce înseamnă Bergamonte®?');
must(q, 'curiozitate');
q.raspuns = 'Este marca înregistrată a HP Ingredients Corp. (SUA) pentru extractul de bergamotă din capsulă. Prime Supplements îl folosește sub licență de marcă de la HP Ingredients din ianuarie 2024, iar Bergamonte® este singura sursă de bergamotă din produs. Un extract standardizat are o concentrație de compuși verificată la fiecare lot, aici 38% polifenoli, ca să ai aceeași cantitate în fiecare capsulă.';

d.beneficii.de_ce.puncte.push('Ingredient licențiat: Bergamonte®, sub licență de la HP Ingredients Corp.');
fs.writeFileSync(F, JSON.stringify(d, null, 2) + '\n');

// custom.detalii_produs (lista completă, cu un rând nou după „Per capsulă”)
const LIC = 'Ingredient licențiat: Bergamonte® este marcă înregistrată a HP Ingredients Corp. (SUA), folosită de Prime Sport Supplements SRL sub licență de marcă din ianuarie 2024';
const det = ["Denumire: supliment alimentar cu extract uscat din fructe de bergamotă, în capsule vegetale","Cantitate: 80 de capsule vegetale (cantitate netă 59,12 g)","Porții: 80 (o porție = doza zilnică de 1 capsulă); un flacon ajunge pentru 80 de zile","Per capsulă: 500 mg extract Bergamonte® (Citrus bergamia), standardizat la 38% polifenoli","Planta și partea folosită: bergamotă (Citrus bergamia), fruct","Capsulă: vegetală, din hidroxipropilmetilceluloză (HPMC), 139 mg","Agent de încărcare: făină de orez, 100 mg per capsulă","Mod de administrare: 1 capsulă pe zi, sau cum îți recomandă consultantul de specialitate; a nu se depăși doza recomandată pentru consumul zilnic","Atenționări: a nu se consuma de către copii, femei însărcinate sau care alăptează fără avizul medicului de specialitate; a nu se consuma de către persoanele cu sensibilitate la oricare dintre ingrediente; consultă specialistul înainte de utilizare","Păstrare: în ambalajul original, bine închis, la temperatura camerei, ferit de umezeală și de lumina directă a soarelui; a nu se lăsa la îndemâna și la vederea copiilor mici","Notificare: aviz de notificare IBA București – SNPMAPS nr. 17021 din 25.01.2024","Produs pentru: Prime Sport Supplements SRL, Str. Ioan Virgil Ispas nr. 17A, 555300 Cisnădie, jud. Sibiu, România; fabricat în UE","Gama: Prime Health","Brand: Prime Supplements"];
fs.writeFileSync(B + 'detalii-inainte.json', JSON.stringify(det));
const i = det.findIndex(s => s.startsWith('Per capsulă:')); must(i === 3, 'detalii');
const det2 = [...det.slice(0, i + 1), LIC, ...det.slice(i + 1)];
fs.writeFileSync(B + 'detalii-noi.json', JSON.stringify(det2));

// descriptionHtml: același rând în „Detalii produs”
const body = JSON.parse(fs.readFileSync(B + 'produs-public.inainte.json', 'utf8')).product.body_html;
const li = '<li>Per capsulă: 500 mg extract Bergamonte® (Citrus bergamia), standardizat la 38% polifenoli</li>';
must(body.split(li).length === 2, 'li descriere');
fs.writeFileSync(B + 'descriere-inainte.html', body);
fs.writeFileSync(B + 'descriere-noua.html', body.replace(li, li + '\n<li>' + LIC + '</li>'));
console.log('ok', det2.length, body.length);
