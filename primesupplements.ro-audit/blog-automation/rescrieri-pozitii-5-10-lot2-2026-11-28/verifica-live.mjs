// Verifică un articol publicat: node verifica-live.mjs <handle>
// Compară textul fișierului local <handle>.html cu pagina live (tag-uri scoase, spații normalizate),
// plus status 200, <title> = seoTitle din .meta.json și prezența FAQPage în JSON-LD.
import fs from 'node:fs';
const h = process.argv[2];
const local = fs.readFileSync(new URL(`./${h}.html`, import.meta.url), 'utf8');
const meta = JSON.parse(fs.readFileSync(new URL(`./${h}.meta.json`, import.meta.url), 'utf8'));
const r = await fetch(`https://primesupplements.ro/blogs/news/${h}?v=${Date.now()}`, { headers: { 'user-agent': 'Mozilla/5.0 verificare-prime' } });
const page = await r.text();
const dec = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const txt = s => dec(s.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const L = txt(local), Pg = txt(page);
const title = dec((page.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '').trim();
let ok = Pg.includes(L), info = '';
if (!ok) { // cel mai lung început identic
  const start = Pg.indexOf(L.slice(0, 60));
  let i = 0; if (start >= 0) while (i < L.length && L[i] === Pg[start + i]) i++;
  info = start < 0 ? 'începutul textului nu e pe pagină' : `diferă de la caracterul ${i}: local «${L.slice(Math.max(0, i - 40), i + 60)}» / live «${Pg.slice(start + Math.max(0, i - 40), start + i + 60)}»`;
}
console.log(JSON.stringify({ handle: h, status: r.status, titlu: title, titluOk: title.startsWith(meta.seoTitle), faqPage: /"@type"\s*:\s*"FAQPage"/.test(page), textIdentic: ok, info }, null, 1));
