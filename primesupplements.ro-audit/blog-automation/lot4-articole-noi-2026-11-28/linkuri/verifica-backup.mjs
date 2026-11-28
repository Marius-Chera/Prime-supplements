// Verifică dacă fișierul de backup (transcris din API) apare identic, octet cu octet, în HTML-ul live.
// Folosire: node verifica-backup.mjs <cale-fisier> <handle>
import fs from 'node:fs';
const [f, h] = process.argv.slice(2);
const local = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
let html;
for (let k = 0; k < 6; k++) {
  const r = await fetch(`https://primesupplements.ro/blogs/news/${h}?v=${Date.now()}`, { headers: { 'user-agent': 'Mozilla/5.0 verificare-lot4' } });
  if (r.status === 200) { html = await r.text(); break; }
  console.log('status', r.status, '- reîncerc'); await new Promise(s => setTimeout(s, 45000));
}
const exact = html.includes(local);
let prefix = 0; // cel mai lung prefix comun găsit
if (!exact) { let lo = 0, hi = local.length; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (html.includes(local.slice(0, m))) lo = m; else hi = m - 1; } prefix = lo; }
console.log(JSON.stringify({ handle: h, lungime: local.length, identicInLive: exact, prefixComun: exact ? local.length : prefix, contextDiferenta: exact ? null : local.slice(Math.max(0, prefix - 80), prefix + 80) }, null, 1));
