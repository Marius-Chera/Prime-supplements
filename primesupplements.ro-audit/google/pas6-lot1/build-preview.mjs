// Previzualizare pas 6 lot 1: ia paginile live, inserează bucățile din SNIPPETS.html și le servește local.
// Rulare: node build-preview.mjs  ->  http://localhost:8797/
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const S = readFileSync(join(dir, 'SNIPPETS.html'), 'utf8');
const pick = (id, tag) => {
  const i = S.indexOf(`<${tag} id="${id}"`);
  if (i < 0) throw new Error('lipsă ' + id);
  const end = S.indexOf(`</${tag}>`, i) + tag.length + 3;
  return S.slice(i, end);
};
const afterP = (id) => { // tabelul + paragraful de după el
  const t = pick(id, 'table');
  const i = S.indexOf(t) + t.length;
  const p = S.slice(i, S.indexOf('</p>', i) + 4);
  return t + p;
};
const mark = (html) => `<div style="outline:3px dashed #ec1e24;outline-offset:6px;margin:18px 0">${html}</div>`;

function cardRe(handle) {
  return new RegExp(`<div style="margin: 30px 0; padding: 20px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px;">[\\s\\S]*?/products/${handle}[\\s\\S]*?</div>\\s*</div>\\s*</div>`);
}
function must(html, needle, label) {
  if (!html.includes(needle)) throw new Error('ancoră negăsită: ' + label);
}

async function page(url) {
  const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
  let h = await r.text();
  return h.replace('<head>', '<head><base href="https://primesupplements.ro/">');
}

async function d3() {
  let h = await page('https://primesupplements.ro/blogs/news/cand-se-ia-vitamina-d3-k2');
  const card = h.match(cardRe('vitamina-d3-k2'));
  if (!card) throw new Error('card D3 negăsit');
  h = h.replace(card[0], ''); // scos din „pas cu pas”
  must(h, '<h2>Cuprins</h2>', 'Cuprins D3');
  h = h.replace('<h2>Cuprins</h2>', mark(pick('d3k2-poza', 'figure') + card[0]) + '<h2>Cuprins</h2>');
  const anc = 'cât un sezon rece întreg.</p>';
  must(h, anc, 'cat-timp D3');
  h = h.replace(anc, anc + mark(afterP('d3k2-flacon')));
  return h;
}

async function ceylon() {
  let h = await page('https://primesupplements.ro/blogs/news/scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta');
  const card = h.match(cardRe('scortisoara-ceylon-bio-200g'));
  if (!card) throw new Error('card Ceylon negăsit');
  h = h.replace(card[0], '');
  must(h, '<h2>Cuprins</h2>', 'Cuprins Ceylon');
  h = h.replace('<h2>Cuprins</h2>', mark(card[0]) + '<h2>Cuprins</h2>');
  const a1 = 'se sfărâmă ușor; la Cassia sunt un singur strat gros și tare.</li>\n</ol>';
  const i1 = h.indexOf('se sfărâmă ușor; la Cassia sunt un singur strat gros și tare.');
  if (i1 < 0) throw new Error('lista Ceylon');
  const olEnd = h.indexOf('</ol>', i1) + 5;
  h = h.slice(0, olEnd) + mark(pick('ceylon-poza', 'figure')) + h.slice(olEnd);
  const a2 = 'asta înseamnă circa 6 kcal și 1,4 g de fibre (calcul aproximativ).</p>';
  must(h, a2, 'kcal Ceylon');
  h = h.replace(a2, a2 + mark(afterP('ceylon-cost')));
  return h;
}

async function colectie() {
  let h = await page('https://primesupplements.ro/collections/pudra-proteica');
  const i = S.indexOf('<div id="pudra-comparatie">');
  const block = S.slice(i, S.lastIndexOf('</div>') + 6);
  const anc = '<section id="shopify-section-template--28876999688567__recently_viewed_products_q';
  must(h, anc, 'colecție');
  const sec = `<section class="shopify-section"><div class="section section-blends section-full"><div class="container" style="max-width:1100px;margin:0 auto;padding:24px 16px">${mark(block)}</div></div></section>`;
  return h.replace(anc, sec + anc);
}

const pages = {};
for (const [k, f] of Object.entries({ d3, ceylon, colectie })) {
  try { pages[k] = await f(); console.log('ok', k); } catch (e) { pages[k] = `<p>Eroare: ${e.message}</p>`; console.log('EROARE', k, e.message); }
}
const index = `<!doctype html><meta charset="utf-8"><title>Lot 1 – previzualizare</title><body style="font-family:Poppins,Arial;padding:24px">
<h1>Pasul 6, lotul 1 – previzualizare (nimic publicat)</h1><p>Chenarul roșu punctat arată ce se adaugă sau se mută.</p>
<ul><li><a href="/d3">Articol D3 + K2</a></li><li><a href="/ceylon">Articol Ceylon vs Cassia</a></li><li><a href="/colectie">Colecția Pudră proteică</a></li></ul>`;
createServer((req, res) => {
  const k = req.url.replace(/^\//, '').split('?')[0];
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(pages[k] || index);
}).listen(8797, () => console.log('http://localhost:8797/'));
