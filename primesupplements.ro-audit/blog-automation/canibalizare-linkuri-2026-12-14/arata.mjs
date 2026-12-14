import fs from 'node:fs';
const [, , h, re, n='4'] = process.argv;
const html = fs.readFileSync(h + '.html', 'utf8');
const h2 = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map(m => m[1]);
console.log('### ' + h + '\nH2: ' + h2.join(' || '));
const paras = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m => m[1]).filter(p => !/^<strong>Când|Pe scurt/.test(p));
let k = 0;
for (const p of paras) { const t = p.replace(/<a [^>]*href="([^"]+)"[^>]*>/g, '[$1 ').replace(/<\/a>/g, ']').replace(/<[^>]+>/g, ''); if (new RegExp(re, 'i').test(t)) { console.log('- ' + t.slice(0, 330)); if (++k >= +n) break; } }
