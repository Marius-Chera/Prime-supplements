// Write-ul local a pierdut spațiile de pe rândurile goale; recuperează corpul exact din HTML-ul live
// (live = body din API, confirmat octet cu octet la celelalte 3 articole) și verifică că diferă doar prin acele spații.
import fs from 'node:fs';
const [f, h] = process.argv.slice(2);
const local = fs.readFileSync(f, 'utf8');
let html;
for (let k = 0; k < 8; k++) { const r = await fetch(`https://primesupplements.ro/blogs/news/${h}?v=${Date.now()}`, { headers: { 'user-agent': 'Mozilla/5.0 verificare-lot4' } }); if (r.status === 200) { html = await r.text(); break; } console.log('status', r.status); await new Promise(z => setTimeout(z, 60000)); }
const start = html.indexOf(local.slice(0, 300));
const tail = local.slice(-300);
const end = html.indexOf(tail, start) + tail.length;
if (start < 0 || html.indexOf(tail, start) < 0 || html.indexOf(local.slice(0, 300), start + 1) >= 0) throw new Error('capete negăsite sau ambigue');
const body = html.slice(start, end).replace(/ aria-level="\d"/g, ""); // tema adaugă aria-level pe h4 la randare; nu e în body-ul din API
const norm = s => s.replace(/^[ \t]+$/gm, '');
console.log(JSON.stringify({ lungimeLive: body.length, lungimeLocal: local.length, egalDupaNormalizare: norm(body) === local, randuriDoarSpatii: (body.match(/^[ \t]+$/gm) || []).length }));
if (norm(body) === local) { fs.writeFileSync(f, body); console.log('backup înlocuit cu corpul exact'); }
