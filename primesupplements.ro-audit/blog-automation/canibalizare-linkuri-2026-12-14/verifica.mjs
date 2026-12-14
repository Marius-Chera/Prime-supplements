// 14.12.2026 – amprentă: textul live (pagina publică) trebuie să fie identic cu fișierul de pe disc.
// Articole: nou/<handle>.html vs /blogs/news/<handle>; ghiduri: pagini-nou/<handle>.html vs /pages/<handle>.
// Folosire: node verifica.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const site = 'https://primesupplements.ro';
const job = [
  ...fs.readdirSync(path.join(dir, 'nou')).filter(f => f.endsWith('.html')).map(f => ({ h: f.slice(0, -5), url: `/blogs/news/${f.slice(0, -5)}`, file: path.join(dir, 'nou', f), end: '\n      </div><div class="share-buttons' })),
  ...fs.readdirSync(path.join(dir, 'pagini-nou')).filter(f => f.endsWith('.html')).map(f => ({ h: f.slice(0, -5), url: `/pages/${f.slice(0, -5)}`, file: path.join(dir, 'pagini-nou', f), end: '\n        </div></div>', pref: '\n          ' })),
];
let ok = 0; const rez = [];
for (const j of job) {
  const r = await fetch(site + j.url + '?v=' + Date.now(), { headers: { 'cache-control': 'no-cache' } });
  const html = await r.text();
  const i = html.indexOf('<div class="prose">'); const k = html.indexOf(j.end, i);
  let live = i >= 0 && k > i ? html.slice(i + 19, k) : null;
  // la ghiduri tema pune ea însăși „\n          ” înaintea corpului; corpul din Admin (= fișierul) începe și el cu același spațiu
  if (live !== null && j.pref && live.startsWith(j.pref)) live = live.slice(j.pref.length);
  const disc = fs.readFileSync(j.file, 'utf8');
  const egal = live === disc;
  const chirilic = /[Ѐ-ӿ]/.test(live || '');
  let dif = '';
  if (!egal && live) { let p = 0; while (p < live.length && live[p] === disc[p]) p++; dif = `prima diferență la ${p}: live «${live.slice(p, p + 60)}» disc «${disc.slice(p, p + 60)}»`; }
  if (egal && r.status === 200 && !chirilic) ok++;
  rez.push({ handle: j.h, status: r.status, egal, chirilic, lungLive: live?.length ?? null, lungDisc: disc.length, dif });
  console.log(`${egal && r.status === 200 && !chirilic ? 'OK ' : 'NU '} ${r.status} ${j.url}${dif ? '  ' + dif : ''}${live === null ? '  (structură negăsită)' : ''}`);
}
fs.writeFileSync(path.join(dir, 'verificare-live.json'), JSON.stringify({ data: new Date().toISOString(), ok, total: job.length, rez }, null, 1));
console.log(`\n${ok}/${job.length} identice live`);
