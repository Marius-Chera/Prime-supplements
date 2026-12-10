// utilitar: node _rep.mjs <handle> <fisier-edits.mjs>  (edits exportă default [[vechi,nou],...])
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const [,, handle, ed] = process.argv;
const f = handle + '.html'; let h = fs.readFileSync(f, 'utf8');
const edits = (await import(pathToFileURL(ed).href)).default;
for (const [a, b] of edits) { const n = h.split(a).length - 1; if (n !== 1) throw new Error(n + ' aparitii: ' + a.slice(0, 70)); h = h.replace(a, () => b); }
fs.writeFileSync(f, h);
