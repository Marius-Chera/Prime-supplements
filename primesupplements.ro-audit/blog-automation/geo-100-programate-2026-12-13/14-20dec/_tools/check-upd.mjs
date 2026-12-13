// Verifică body-ul întors direct de articleUpdate (article { handle body isPublished publishedAt }) față de fișierul local.
// Folosire: node check-upd.mjs <transcript.jsonl> <handle> <fisier.html>
import fs from 'node:fs';
const [, , tr, handle, file] = process.argv;
let found = null;
function scan(v) {
  if (typeof v === 'string') {
    if (v.includes('"articleUpdate"') && v.includes(`"handle":"${handle}"`)) {
      try { const j = JSON.parse(v); const a = j?.data?.articleUpdate?.article; if (a?.handle === handle && a.body) found = a; } catch {}
    }
  } else if (Array.isArray(v)) v.forEach(scan);
  else if (v && typeof v === 'object') Object.values(v).forEach(scan);
}
for (const l of fs.readFileSync(tr, 'utf8').split('\n').filter(Boolean)) { try { const o = JSON.parse(l); if (o.type === 'user') scan(o.message?.content); } catch {} }
if (!found) { console.error('NU am găsit răspunsul articleUpdate'); process.exit(1); }
const local = fs.readFileSync(file, 'utf8');
console.log(local === found.body ? 'IDENTIC' : `DIFERIT (local ${local.length}, shopify ${found.body.length})`);
console.log('chirilice:', (found.body.match(/[\u0400-\u04FF]/g) || []).length, '| isPublished:', found.isPublished, '| publishedAt:', found.publishedAt);
