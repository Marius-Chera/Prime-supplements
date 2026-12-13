import fs from 'node:fs';
const f = process.argv[2];
let s = fs.readFileSync(f, 'utf8');
const reps = [
  ['<h2 id="surse">Surse</h2>', '<p><em>Articol verificat pe 13 decembrie 2026.</em></p>\n\n<h2 id="surse">Surse</h2>'],
  ['În UE, colagenul nu are mențiuni de sănătate autorizate, deci', 'În UE, colagenul nu are <a href="https://eur-lex.europa.eu/eli/reg/2012/432/oj" rel="noopener">mențiuni de sănătate autorizate</a>, deci'],
  ['<a href="https://doi.org/10.3390/nu11051079" rel="noopener">doi:10.3390/nu11051079</a>\n</li>\n</ol>', '<a href="https://doi.org/10.3390/nu11051079" rel="noopener">doi:10.3390/nu11051079</a>\n</li>\n  <li style="margin-bottom: 8px;">Regulamentul (UE) nr. 432/2012 al Comisiei – lista mențiunilor de sănătate permise pentru alimente; colagenul nu apare în ea. <a href="https://eur-lex.europa.eu/eli/reg/2012/432/oj" rel="noopener">EUR-Lex</a>\n</li>\n</ol>'],
];
for (const [a, b] of reps) { const n = s.split(a).length - 1; if (n !== 1) { console.error('fragment găsit de ' + n + ' ori:', a.slice(0, 80)); process.exit(1); } s = s.replace(a, () => b); }
fs.writeFileSync(f, s); console.log('ok', reps.length, 'înlocuiri');
