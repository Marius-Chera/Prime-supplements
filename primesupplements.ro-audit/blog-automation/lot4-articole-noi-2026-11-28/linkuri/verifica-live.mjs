// Verificare live pentru articolele lotului 4: 200, <title>, meta description, FAQPage, BreadcrumbList,
// toate linkurile interne 200, textul corpului identic cu fișierul local (cuvânt cu cuvânt).
// Folosire: node verifica-live.mjs <handle>
// Copie în linkuri/ (28.11): reîncearcă la 429, verifică HTML-ul identic și linkul nou spre articolele A/B.
import fs from 'node:fs';
const h = process.argv[2];
const base = 'https://primesupplements.ro';
const UA = { 'user-agent': 'Mozilla/5.0 verificare-lot4' };
let r, html;
for (let k = 0; k < 8; k++) { r = await fetch(`${base}/blogs/news/${h}?v=${Date.now()}`, { headers: UA }); if (r.status === 200) break; console.log('status', r.status, '- reîncerc în 60 s'); await new Promise(z => setTimeout(z, 60000)); }
html = await r.text();
const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1]?.replace(/\s+/g, ' ').trim();
const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
const faq = /"@type"\s*:\s*"FAQPage"/.test(html);
const faqQ = (html.match(/"@type"\s*:\s*"Question"/g) || []).length;
const bc = /BreadcrumbList/.test(html);
const local = fs.readFileSync(new URL(`./${h}.html`, import.meta.url), 'utf8');
const words = s => s.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const lw = words(local);
const live = words(html);
const i = live.indexOf(lw.slice(0, 60));
const same = i >= 0 && live.slice(i, i + lw.length) === lw;
const htmlIdentic = html.replace(/ aria-level="[0-9]"/g, '').includes(local.replace(/\r\n/g, '\n'));
const linkNou = [...local.matchAll(/href="(\/blogs\/news\/(?:colagen-hidrolizat-lichid-ce-este-cum-se-ia|suplimente-pentru-sala-ce-iti-trebuie-la-inceput))"/g)].map(m => m[1]);
const linkNouInLive = linkNou.length > 0 && linkNou.every(l => html.includes('href="' + l + '"'));
const links = [...new Set([...local.matchAll(/href="(\/[^"#]+)"/g)].map(m => m[1]))];
const bad = [];
await Promise.all(links.map(async l => {
  const x = await fetch(base + l, { redirect: 'manual', headers: UA, signal: AbortSignal.timeout(20000) }).catch(e => ({ status: e.name }));
  if (x.status !== 200) bad.push(`${l} → ${x.status}`);
}));
console.log(JSON.stringify({ handle: h, status: r.status, title, desc, faq, faqQ, breadcrumb: bc, textIdentic: same, htmlIdentic, linkNou, linkNouInLive, linkuriInterne: links.length, linkuriProaste: bad }, null, 1));
