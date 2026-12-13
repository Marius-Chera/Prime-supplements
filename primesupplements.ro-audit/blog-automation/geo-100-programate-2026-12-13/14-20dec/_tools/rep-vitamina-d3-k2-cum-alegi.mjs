import fs from 'node:fs';
const f = process.argv[2];
let s = fs.readFileSync(f, 'utf8');
const reps = [
  ['<h2 id="surse">Surse</h2>', '<p><em>Articol verificat pe 13 decembrie 2026.</em></p>\n\n<h2 id="surse">Surse</h2>'],
  ['<li><a href="#unitati">UI sau µg: cum citești cantitatea de vitamina D3</a></li>', '<li><a href="#unitati">Cum citești cantitatea de vitamina D3: UI sau µg?</a></li>'],
  ['<h2 id="unitati">UI sau µg: cum citești cantitatea de vitamina D3</h2>', '<h2 id="unitati">Cum citești cantitatea de vitamina D3: UI sau µg?</h2>'],
  ['sau la textul oficial al legislației UE.</p>\n<ol', 'sau la textul oficial al legislației UE.</p>\n<p><strong>Limitele dovezilor.</strong> Lucrările de mai jos au și limite: comparația MK-7 cu MK-4 a măsurat doar nivelul din sânge, la femei sănătoase; studiul cu anticoagulante a avut 18 voluntari sănătoși, nu pacienți; analiza D3 față de D2 nu a putut verifica efectul pe vârste, sexe și etnii. Niciuna nu a testat produsul nostru.</p>\n<ol'],
];
for (const [a, b] of reps) { const n = s.split(a).length - 1; if (n !== 1) { console.error('fragment găsit de ' + n + ' ori:', a.slice(0, 80)); process.exit(1); } s = s.replace(a, () => b); }
fs.writeFileSync(f, s); console.log('ok', reps.length, 'înlocuiri');
