import fs from 'node:fs';
const f = process.argv[2];
let s = fs.readFileSync(f, 'utf8');
const reps = [
  ['<h2 id="surse">Surse</h2>', '<p><em>Articol verificat pe 13 decembrie 2026.</em></p>\n\n<h2 id="surse">Surse</h2>'],
];
for (const [a, b] of reps) { const n = s.split(a).length - 1; if (n !== 1) { console.error('fragment găsit de ' + n + ' ori:', a.slice(0, 80)); process.exit(1); } s = s.replace(a, () => b); }
fs.writeFileSync(f, s); console.log('ok', reps.length, 'înlocuiri');
