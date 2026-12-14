// Aplică editari.mjs pe original/<handle>.html → nou/<handle>.html, rulează scor-articol.mjs și listează linkurile noi.
// Folosire: node aplica.mjs  (din folderul canibalizare-linkuri-2026-12-14)
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath, pathToFileURL } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const E = (await import(pathToFileURL(path.join(dir, 'editari.mjs')).href)).default;
const CINE = {
  lung: 'Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde produsele despre care vorbim, deci avem un interes în subiect; de aceea afirmațiile au sursa lângă ele. Articol verificat pe 14 decembrie 2026.',
  unt: 'Cine scrie: Prime Supplements, din Sibiu, vinde unt de arahide, de migdale și de caju, deci avem un interes în subiect. Articol verificat pe 14 decembrie 2026.',
  scurt: 'Cine scrie: Prime Supplements, din Sibiu, vinde produsele din articol, deci avem un interes în subiect. Articol verificat pe 14 decembrie 2026.',
};
const hrefs = s => [...s.matchAll(/<a [^>]*href="(\/[^"#]+)[^"]*"[^>]*>([\s\S]*?)<\/a>/g)].map(m => [m[1], m[2].replace(/<[^>]+>/g, '')]);
fs.mkdirSync(path.join(dir, 'nou'), { recursive: true });
const raport = [];
for (const [h, e] of Object.entries(E)) {
  let s = fs.readFileSync(path.join(dir, 'original', h + '.html'), 'utf8'); const orig = s;
  for (const [a, b] of e.reps) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`${h}: „${a.slice(0, 60)}” apare de ${n} ori`); s = s.replace(a, () => b); }
  if (e.cine) { const m = s.match(/<p><strong>[^<]{40,}<\/strong>[\s\S]*?<\/p>/); if (!m) throw new Error(h + ': fără paragraf de răspuns'); const i = m.index + m[0].length; s = s.slice(0, i) + `\n\n<p><em>${CINE[e.cine]}</em></p>` + s.slice(i); }
  if (e.data) { const a = '<p><em>Informațiile din acest articol'; if (s.split(a).length !== 2) throw new Error(h + ': disclaimer'); s = s.replace(a, '<p><em>Articol verificat pe 14 decembrie 2026. Informațiile din acest articol'); }
  if (e.limite) { const i = s.indexOf('id="surse"'); const j = s.indexOf('</p>', i) + 4; s = s.slice(0, j) + `\n<p><strong>Limitele dovezilor.</strong> Lucrările de mai jos au și limite: ${e.limite}</p>` + s.slice(j); }
  fs.writeFileSync(path.join(dir, 'nou', h + '.html'), s);
  fs.copyFileSync(path.join(dir, 'original', h + '.meta.json'), path.join(dir, 'nou', h + '.meta.json'));
  const o = JSON.parse(execFileSync('node', [path.join(dir, '../scor-articol.mjs'), path.join(dir, 'nou', h + '.html'), path.join(dir, 'nou', h + '.meta.json')]).toString());
  const vechi = new Set(hrefs(orig).map(x => x[0] + '|' + x[1]));
  const noi = hrefs(s).filter(x => !vechi.has(x[0] + '|' + x[1]) && !x[0].startsWith('https'));
  raport.push({ h, seo: o.seo, ai: o.ai, geo: o.geo, cuvinte: o.cuvinte, lipsuri: [...o.lipsuri_seo, ...o.lipsuri_ai, ...o.lipsuri_geo], noi });
  console.log(`${o.seo}/${o.ai}/${o.geo} ${o.cuvinte} ${h} ${[...o.lipsuri_seo, ...o.lipsuri_ai, ...o.lipsuri_geo].join('; ')}`);
  for (const [u, t] of noi) console.log(`    + ${u}  „${t}”`);
}
fs.writeFileSync(path.join(dir, 'raport-editari.json'), JSON.stringify(raport, null, 1));
