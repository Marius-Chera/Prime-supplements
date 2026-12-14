// 14.12.2026 – canibalizare + linkuri interne spre ghiduri. Extrage body-ul exact din pagina publică (identic cu Admin body,
// verificat pe aminoacizi-esentiali-dozaj) și meta din ultimul rezultat GraphQL `articles` din transcriptul sesiunii.
// Folosire: node pregateste.mjs <transcript.jsonl> <folder-live>
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const [, , tr, live] = process.argv;
let nodes = null;
function scan(v) { if (typeof v === 'string') { if (v.includes('"articles":{"nodes"') && v.includes('ceai-diuretic-sfatul')) { try { nodes = JSON.parse(v).data.articles.nodes; } catch {} } } else if (Array.isArray(v)) v.forEach(scan); else if (v && typeof v === 'object') Object.values(v).forEach(scan); }
for (const l of fs.readFileSync(tr, 'utf8').split('\n').filter(Boolean)) { try { const o = JSON.parse(l); if (o.type === 'user') scan(o.message?.content); } catch {} }
if (!nodes) throw new Error('nu am găsit rezultatul articles');
for (const n of nodes) {
  const h = fs.readFileSync(path.join(live, n.handle + '.html'), 'utf8');
  const i = h.indexOf('<div class="prose">'); const j = h.lastIndexOf('\n      </div><div class="share-buttons');
  if (i < 0 || j < 0) throw new Error('structură necunoscută ' + n.handle);
  const body = h.slice(i + 19, j);
  fs.writeFileSync(path.join(dir, 'original', n.handle + '.html'), body);
  fs.writeFileSync(path.join(dir, 'original', n.handle + '.meta.json'), JSON.stringify({ title: n.title, seoTitle: n.st?.value || '', seoDesc: n.sd?.value || '', imageAlt: n.image?.altText || '', id: n.id, updatedAt: n.updatedAt }, null, 1));
}
console.log('pregătite', nodes.length);
