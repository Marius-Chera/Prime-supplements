// Amprente pe blocuri de text + linkuri: comparăm corpul din Shopify cu fișierul local fără transcriere.
// amprenta.js = aceeași funcție, rulată și în pagina admin (JSON-ul articolului). Folosire: node amprenta.mjs <handle>
import fs from 'node:fs';
const f = eval(fs.readFileSync(new URL('./amprenta.js', import.meta.url), 'utf8'));
console.log(JSON.stringify(f(fs.readFileSync(process.argv[2] + '.html', 'utf8'))));
