// 29.11.2026: linkuri interne spre pagini 404 sau 301 (găsite de Prime Vizibilitate, KV `sanatate`, 28.11 22:25 UTC), mutate pe articole existente.
// Sursa: backups/linkuri-interne-2026-11-29/*.json (citite din Shopify pe 29.11). Ieșire: out/<tip>-<handle>.(html|json).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const B = f => JSON.parse(fs.readFileSync(path.join(dir, '../../backups/linkuri-interne-2026-11-29', f), 'utf8'));
fs.mkdirSync(path.join(dir, 'out'), { recursive: true });
function rep(s, a, b, cine) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`${cine}: „${a.slice(0, 70)}” apare de ${n} ori`); return s.replace(a, b); }
const out = (f, v) => fs.writeFileSync(path.join(dir, 'out', f), v);

// Articole
let a = B('articles-magneziu-sportivi-necesar-pierderi-prin-transpiratie.json');
let b = a.body;
b = rep(b, '<a href="/blogs/news/electroliti-si-hidratare-la-sala">electroliți și hidratare la sală</a>', '<a href="/blogs/news/antrenamente-peste-90-minute-carbohidrati-hidratare">carbohidrați și hidratare la antrenamentele lungi</a>', a.handle);
b = rep(b, '<a href="/blogs/news/magneziu-bisglicinat-vs-citrat">Magneziu bisglicinat vs citrat</a>', '<a href="/blogs/news/magneziu-bisglicinat-cum-iti-dai-seama-daca">Magneziu bisglicinat: ce este și cum îl iei</a>', a.handle);
out(`${a.handle}.html`, b); out(`${a.handle}.meta.json`, JSON.stringify({ handle: a.handle, id: a.id, publishedAt: a.publishedAt }, null, 1));

a = B('articles-bcaa-doza-si-cand-se-iau.json'); b = a.body;
b = rep(b, 'Pentru detalii suplimentare, află <a href="/blogs/news/aminoacizi-recuperare-pe-varste">cum se adaptează strategia de aminoacizi în funcție de vârstă</a>.', 'Despre diferența dintre BCAA și setul complet, citește <a href="/blogs/news/aminoacizi-esentiali-ce-sunt">aminoacizii esențiali (EAA): ce sunt și lista lor</a>.', a.handle);
out(`${a.handle}.html`, b); out(`${a.handle}.meta.json`, JSON.stringify({ handle: a.handle, id: a.id, publishedAt: a.publishedAt }, null, 1));

// Produse (doar lista „Citește și” din descriere)
let p = B('products-pachet-pre-workout-power-nitrox-3d-creatina-creapure.json'); let d = p.descriptionHtml;
d = rep(d, '<a href="/blogs/news/pre-workout-ce-este-cum-se-ia">Pre-workout: ce este, cum se ia și ce mănânci înainte</a>', '<a href="/blogs/news/pre-workout-nu-mai-are-efect">Pre-workout: de ce simți altfel aceeași doză și ce verifici</a>', p.handle);
out(`produs-${p.handle}.html`, d);
p = B('products-pachet-daily-fit-fiber-creatina-creapure.json'); d = p.descriptionHtml;
d = rep(d, '<a href="/blogs/news/doza-zilnica-de-fibre">Doza zilnică de fibre: cât și când să iei</a>', '<a href="/blogs/news/digestie-suplimente-fibre-alimentatie-rezultate-maxime">Fibre de acacia: ce sunt, cum le iei și ce alimente au fibre</a>', p.handle);
out(`produs-${p.handle}.html`, d);
p = B('products-pachet-iarna-complet-vitamina-d3-k2-magneziu-nac.json'); d = p.descriptionHtml;
d = rep(d, '<a href="/blogs/news/nac-600mg-semne-nevoie-nac-rezultate-reale">NAC: ce trebuie să știi</a>', '<a href="/blogs/news/nac-glutationul-legatura-exista">NAC și glutationul: ce legătură există</a>', p.handle);
d = rep(d, '<a href="/blogs/news/magneziu-seara-somn-il-iei-doza">Magneziul seara: cum îl iei și ce doză</a>', '<a href="/blogs/news/magneziu-seara-somn-il-iei-doza">Magneziu seara sau dimineața: când se ia și ce doză</a>', p.handle);
d = d.replace(/(<a href="\/blogs\/news\/cand-se-ia-vitamina-d3-k2">)[^<]*(<\/a>)/, '$1Când se ia vitamina D3 cu K2: dimineața sau seara, la ce masă$2');
out(`produs-${p.handle}.html`, d);

// Colecții: custom.seo_text (rich text JSON) + custom.hub_articles (listă)
let c = B('collections-alimente-sanatoase.json');
let st = c.metafields.nodes.find(m => m.key === 'seo_text').value;
st = rep(st, '{"type":"link","url":"/blogs/news/doza-zilnica-de-fibre","children":[{"type":"text","value":"câte fibre îți trebuie pe zi"}]}', '{"type":"link","url":"/blogs/news/digestie-suplimente-fibre-alimentatie-rezultate-maxime","children":[{"type":"text","value":"fibrele de acacia și alimentele bogate în fibre"}]}', c.handle);
JSON.parse(st);
out(`colectie-${c.handle}.json`, JSON.stringify({ id: c.id, seo_text: st, hub_articles: JSON.stringify(['ovaz-instant-ce-este-cum-se-prepara', 'digestie-suplimente-fibre-alimentatie-rezultate-maxime', 'ovaz-si-balonare-reactii-digestive', 'cum-alegi-ovazul-instant']) }, null, 1));
c = B('collections-suplimente-pre-workout.json');
st = c.metafields.nodes.find(m => m.key === 'seo_text').value;
st = rep(st, '{"type":"link","url":"/blogs/news/cum-alegi-un-pre-workout","children":[{"type":"text","value":"cum alegi un pre-workout"}]}', '{"type":"link","url":"/blogs/news/pre-workout-cu-creatina","children":[{"type":"text","value":"pre-workout cu creatină"}]}', c.handle);
JSON.parse(st);
const hub = JSON.parse(c.metafields.nodes.find(m => m.key === 'hub_articles').value).filter(h => !['cum-alegi-un-pre-workout', 'pre-workout-ce-este-cum-se-ia'].includes(h));
hub.splice(1, 0, 'pre-workout-nu-mai-are-efect');
out(`colectie-${c.handle}.json`, JSON.stringify({ id: c.id, seo_text: st, hub_articles: JSON.stringify(hub) }, null, 1));
console.log('ok', fs.readdirSync(path.join(dir, 'out')).join(', '));
