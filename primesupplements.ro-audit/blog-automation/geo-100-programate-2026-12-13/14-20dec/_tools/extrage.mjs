// Extrage din transcriptul sesiunii (jsonl) ultimul rezultat GraphQL article(...) pentru un handle
// și scrie <handle>.html (body exact) + <handle>.meta.json. Evită retastarea body-ului.
// Folosire: node extrage.mjs <transcript.jsonl> <handle> <folder-iesire> [--check fisier.html]
import fs from 'node:fs';
import path from 'node:path';
const [, , tr, handle, out, flag, checkFile] = process.argv;
const lines = fs.readFileSync(tr, 'utf8').split('\n').filter(Boolean);
let found = null;
function scan(v) {
  if (typeof v === 'string') {
    if (v.includes('"article"') && v.includes(`"handle":"${handle}"`)) {
      try { const j = JSON.parse(v); if (j?.data?.article?.handle === handle && j.data.article.body) found = j.data.article; } catch {}
    }
  } else if (Array.isArray(v)) v.forEach(scan);
  else if (v && typeof v === 'object') Object.values(v).forEach(scan);
}
for (const l of lines) { try { const o = JSON.parse(l); if (o.type === 'user') scan(o.message?.content); } catch {} }
if (!found) { console.error('NU am găsit articolul în transcript'); process.exit(1); }
if (flag === '--check') {
  const local = fs.readFileSync(checkFile, 'utf8');
  console.log(local === found.body ? 'IDENTIC' : `DIFERIT (local ${local.length}, shopify ${found.body.length})`);
  const cyr = (found.body.match(/[\u0400-\u04FF]/g) || []).length;
  console.log('chirilice:', cyr, '| isPublished:', found.isPublished, '| publishedAt:', found.publishedAt);
  process.exit(0);
}
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, `${handle}.html`), found.body);
const meta = { title: found.title, seoTitle: found.seoTitle?.value || '', seoDesc: found.seoDesc?.value || '', imageAlt: found.image?.altText || '', id: found.id, publishedAt: found.publishedAt };
fs.writeFileSync(path.join(out, `${handle}.meta.json`), JSON.stringify(meta, null, 1));
fs.writeFileSync(path.join(out, `${handle}.original.html`), found.body);
console.log('scris', handle, found.body.length, 'caractere');
