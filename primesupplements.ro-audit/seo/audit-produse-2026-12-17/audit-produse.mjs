// Audit complet pe toate produsele publice primesupplements.ro (17.12.2026), doar citire.
// Cerut de Marius: „analiză foarte exactă pe site la absolut orice produs … 100/100 la tot ce e necesar
// pentru căutări Google, SEO, organic, AI, Merchant Center”.
// Rulare: node audit-produse.mjs   (scrie date/audit.json + date/audit.csv)
// Completează scorul oficial (scripts/scor-produs/scor-produs.mjs, același cu Prime Vizibilitate) cu verificări
// de Merchant Center / Google Shopping, date structurate, imagini, conținut pentru motoarele AI.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://primesupplements.ro';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'date');
const pauza = ms => new Promise(r => setTimeout(r, ms));
const PRAG_LIVRARE_GRATUITA = 300;

async function ia(url, tip = 'text', incercari = 4) {
  for (let i = 0; i < incercari; i++) {
    const r = await fetch(url, { headers: { 'user-agent': UA, accept: tip === 'json' ? 'application/json' : 'text/html' } });
    if (r.status === 429 || r.status >= 500) { await pauza(3000 * (i + 1)); continue; }
    return { status: r.status, corp: tip === 'json' ? (r.ok ? await r.json() : null) : await r.text() };
  }
  return { status: 429, corp: null };
}

const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const text = html => decode((html || '').replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const cuvinte = t => (t ? t.split(' ').filter(w => /[a-zăâîșțA-Z0-9]/.test(w)).length : 0);
const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function eanValid(s) {
  s = (s || '').trim();
  if (!/^\d{13}$/.test(s)) return false;
  const d = s.split('').map(Number);
  return (10 - (d.slice(0, 12).reduce((a, x, i) => a + x * (i % 2 ? 3 : 1), 0) % 10)) % 10 === d[12];
}

function felProdus(tip, handle) {
  const t = (tip || '').toLowerCase();
  if (/pachet/.test(t) || /^pachet-/.test(handle)) return 'pachet';
  if (/tricou|maiou|hanorac|pantalon|îmbrăcăminte|șepci|sepci|accesorii|shaker/.test(t)) return 'altul';
  if (/unt de nuci|cremă de orez|batoane|băuturi/.test(t)) return 'aliment';
  return 'supliment';
}

function jsonld(html) {
  const blocuri = []; let erori = 0;
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { blocuri.push(JSON.parse(m[1])); } catch { erori++; }
  }
  const toate = [];
  const walk = o => { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(walk); if (o['@type']) toate.push(o); Object.values(o).forEach(walk); };
  blocuri.forEach(walk);
  const tip = t => toate.filter(o => [].concat(o['@type']).includes(t));
  return { erori, toate, tip };
}

function auditProdus(p, html, status, ctx) {
  const pr = []; // probleme: { zona, nivel, txt }
  const add = (zona, nivel, txt) => pr.push({ zona, nivel, txt });
  const fel = felProdus(p.product_type, p.handle);
  const head = (html.match(/<head[\s\S]*?<\/head>/i) || [''])[0];
  const titlu = decode((head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').replace(/\s+/g, ' ').trim();
  const meta = decode((head.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || '').trim();
  const canonical = (head.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i) || [])[1] || '';
  const noindex = /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(head);
  const ogImg = /property="og:image"/.test(head);
  const lang = (html.match(/<html[^>]*\slang="([^"]+)"/i) || [])[1] || '';
  const main = (html.match(/<main[\s\S]*<\/main>/i) || [html])[0];
  const h1 = [...main.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => text(m[1]));
  const corp = text(p.body_html);
  const nCorp = cuvinte(corp);
  const nPagina = cuvinte(text(main));
  const ld = jsonld(html);
  const prod = ld.tip('Product')[0];
  const varPublice = p.variants || [];

  // ---------- Tehnic / indexare ----------
  if (status !== 200) add('tehnic', 'grav', `pagina răspunde ${status}`);
  if (!canonical.endsWith(`/products/${encodeURI(p.handle)}`) && !canonical.endsWith(`/products/${p.handle}`)) add('tehnic', 'grav', `canonical greșit: ${canonical}`);
  if (noindex) add('tehnic', 'grav', 'noindex');
  if (!ctx.sitemap.has(p.handle)) add('tehnic', 'grav', 'lipsește din sitemap');
  if (!/^ro/i.test(lang)) add('tehnic', 'atentie', `lang="${lang}"`);
  if (/[^a-z0-9-]/.test(p.handle)) add('tehnic', 'atentie', `adresa (handle) are caractere speciale: ${p.handle}`);
  if (ld.erori) add('schema', 'grav', `${ld.erori} bloc(uri) JSON-LD invalide`);
  const kb = Math.round(html.length / 1024);
  if (kb > 600) add('viteza', 'atentie', `HTML foarte mare: ${kb} KB`);

  // ---------- On-page ----------
  if (titlu.length < 30 || titlu.length > 65) add('seo', 'atentie', `title de ${titlu.length} caractere (ținta 30–65)`);
  if (ctx.titluri.get(titlu) > 1) add('seo', 'atentie', 'title duplicat cu alt produs');
  if (meta.length < 110 || meta.length > 170) add('seo', 'atentie', `meta description de ${meta.length} caractere (ținta 110–170)`);
  if (meta && ctx.metas.get(meta) > 1) add('seo', 'atentie', 'meta description duplicată cu alt produs');
  if (h1.length !== 1) add('seo', 'atentie', `${h1.length} H1 pe pagină`);
  if (!ogImg) add('seo', 'atentie', 'lipsește og:image (distribuiri Facebook/WhatsApp)');
  const prag = fel === 'altul' ? 150 : 300;
  if (nCorp < prag) add('continut', 'atentie', `descrierea produsului are ${nCorp} cuvinte (pragul ${prag}; descrierea merge și în Merchant)`);
  const cheieCorp = norm(corp).slice(0, 400);
  if (corp && ctx.corpuri.get(cheieCorp) > 1) add('continut', 'atentie', 'descriere aproape identică cu a altui produs (primele 400 de caractere)');

  // ---------- Imagini ----------
  const imgs = p.images || [];
  if (imgs.length === 0) add('imagini', 'grav', 'fără imagini');
  else if (imgs.length < (fel === 'supliment' || fel === 'aliment' ? 4 : 3)) add('imagini', 'atentie', `doar ${imgs.length} imagini (recomandat ≥ ${fel === 'supliment' || fel === 'aliment' ? 4 : 3}: față, spate/etichetă, mod de folosire, lifestyle)`);
  const faraAlt = imgs.filter(i => !i.alt || i.alt.trim().length < 5).length;
  if (faraAlt) add('imagini', 'atentie', `${faraAlt}/${imgs.length} imagini fără alt text`);
  const alts = imgs.map(i => (i.alt || '').trim()).filter(Boolean);
  if (alts.length > 1 && new Set(alts).size < alts.length) add('imagini', 'info', `${alts.length - new Set(alts).size} alt-uri repetate între pozele aceluiași produs`);
  const mici = imgs.filter(i => i.width && Math.min(i.width, i.height) < 800).length;
  if (mici) add('imagini', 'atentie', `${mici} imagini sub 800 px (Google Shopping recomandă ≥ 800×800)`);
  if (imgs[0] && imgs[0].width && imgs[0].height && Math.abs(imgs[0].width / imgs[0].height - 1) > 0.25) add('imagini', 'info', `prima imagine nu e pătrată (${imgs[0].width}×${imgs[0].height})`);

  // ---------- Date structurate (Google: fragmente de produs + listări comerciale) ----------
  if (!prod) add('schema', 'grav', 'lipsește schema Product');
  let reviewCount = 0;
  if (prod) {
    for (const c of ['name', 'image', 'description', 'brand', 'offers']) if (!prod[c] || (Array.isArray(prod[c]) && !prod[c].length)) add('schema', 'grav', `Product fără „${c}”`);
    const imgSchema = [].concat(prod.image || []);
    if (imgSchema.length && imgSchema.length < Math.min(imgs.length, 3)) add('schema', 'info', `schema are ${imgSchema.length} imagini din ${imgs.length}`);
    const desc = (prod.description || '');
    if (desc.length > 5000) add('merchant', 'atentie', `descrierea din schema are ${desc.length} caractere (Merchant taie la 5.000)`);
    if (prod.aggregateRating) reviewCount = Number(prod.aggregateRating.ratingCount || prod.aggregateRating.reviewCount) || 0;
    if (!prod.aggregateRating) add('recenzii', 'atentie', 'fără recenzii (fără stele în Google / Shopping, semnal slab pentru AI)');
    else if (reviewCount < 5) add('recenzii', 'info', `doar ${reviewCount} recenzii (sub 5, stelele contează puțin)`);
    const offers = [].concat(prod.offers || []);
    if (offers.length !== varPublice.length) add('schema', 'atentie', `${offers.length} oferte în schema pentru ${varPublice.length} variante`);
    if (varPublice.length > 1 && !ld.tip('ProductGroup').length) add('schema', 'info', 'variante fără ProductGroup/hasVariant/variesBy (marcajul recomandat de Google pentru variante)');
    for (const v of varPublice) {
      const o = offers.find(x => String(x.url || '').includes(String(v.id)));
      const nume = v.title === 'Default Title' ? '' : ` [${v.title}]`;
      if (!o) { add('schema', 'atentie', `varianta${nume} lipsește din oferte`); continue; }
      if (Number(o.price) !== Number(v.price)) add('merchant', 'grav', `preț diferit schema ${o.price} vs magazin ${v.price}${nume}`);
      const disp = /InStock/.test(o.availability || '');
      if (disp !== !!v.available) add('merchant', 'grav', `disponibilitate diferită (schema ${o.availability}, magazin ${v.available ? 'în stoc' : 'stoc 0'})${nume}`);
      if (!o.priceValidUntil) add('schema', 'info', `fără priceValidUntil${nume}`);
      if (!o.shippingDetails) add('merchant', 'atentie', `fără shippingDetails${nume}`);
      else {
        const cost = Number(o.shippingDetails?.shippingRate?.value);
        const asteptat = Number(v.price) >= PRAG_LIVRARE_GRATUITA ? 0 : 20;
        if (cost !== asteptat) add('merchant', 'atentie', `livrare în schema ${cost} lei, dar regula magazinului dă ${asteptat} lei (preț ${v.price})${nume}`);
      }
      if (!o.hasMerchantReturnPolicy) add('merchant', 'atentie', `fără politică de retur în schema${nume}`);
      const gtin = o.gtin || o.gtin13 || '';
      const intern = /^400\d{10}$/.test(v.sku || '') || /^400\d{10}$/.test(gtin);
      if (fel !== 'pachet' && !intern) {
        if (!gtin) add('merchant', 'atentie', `fără GTIN/EAN${nume}`);
        else if (!eanValid(gtin)) add('merchant', 'grav', `GTIN invalid ${gtin}${nume}`);
      }
      if (intern && gtin) add('merchant', 'atentie', `cod intern 400… trimis ca GTIN (${gtin})${nume} – Google îl poate respinge ca GTIN nevalid/nerezervat`);
      if (!v.sku) add('merchant', 'info', `variantă fără SKU${nume}`);
      if (fel !== 'pachet' && !v.barcode) add('merchant', 'atentie', `fără cod de bare (barcode) în Shopify${nume} – Simprosys trimite GTIN din acest câmp`);
      else if (v.barcode && gtin && v.barcode !== gtin) add('merchant', 'atentie', `cod de bare ${v.barcode} ≠ GTIN din schema ${gtin}${nume}`);
      if ((fel === 'supliment' || fel === 'aliment') && !v.unit_price_measurement) add('merchant', 'info', `fără preț pe unitate (lei/kg, lei/100 g)${nume}`);
    }
    if (prod.brand?.name && fel !== 'pachet' && norm(prod.brand.name) !== norm(p.vendor)) add('merchant', 'atentie', `brand în schema „${prod.brand.name}” ≠ vendor „${p.vendor}”`);
  }
  const bc = ld.tip('BreadcrumbList')[0];
  if (!bc) add('schema', 'atentie', 'lipsește BreadcrumbList');
  else {
    const coll = (bc.itemListElement || []).map(x => x.item || '').find(u => /\/collections\//.test(u)) || '';
    if (/christmas|black-friday|sale|reduceri|oferte/i.test(coll)) add('schema', 'atentie', `breadcrumb trece prin colecția sezonieră ${coll.split('/').pop()} (ar trebui categoria: ex. /collections/creatina)`);
    if (!coll) add('schema', 'info', 'breadcrumb fără colecție (doar Acasă → produs)');
  }
  const areIntrebari = /întrebări frecvente|intrebari frecvente/i.test(main);
  if (areIntrebari && !ld.tip('FAQPage').length) add('schema', 'atentie', 'întrebări vizibile fără FAQPage');
  if (!areIntrebari && fel !== 'pachet') add('ai', 'atentie', 'fără secțiune de întrebări frecvente (răspunsuri directe pentru AI Overviews / ChatGPT)');

  // ---------- Merchant (date din magazin) ----------
  if (p.title.length > 150) add('merchant', 'grav', `titlu de ${p.title.length} caractere (max 150)`);
  if (!p.product_type) add('merchant', 'atentie', 'fără tip de produs (product_type)');
  for (const v of varPublice) {
    const nume = v.title === 'Default Title' ? '' : ` [${v.title}]`;
    if (!v.grams || v.grams <= 0) add('merchant', 'info', `greutate 0 g${nume} (livrare calculată greșit dacă se trece pe tarife după greutate)`);
    if (v.compare_at_price && Number(v.compare_at_price) <= Number(v.price)) add('merchant', 'atentie', `preț „vechi” ≤ preț actual${nume}`);
  }
  if (varPublice.length && varPublice.every(v => !v.available)) add('merchant', 'atentie', 'toate variantele fără stoc (produsul apare „stoc epuizat” în Google)');

  // ---------- AI / GEO ----------
  const n = norm(text(main));
  if (fel === 'supliment' || fel === 'aliment') {
    if (!/\d+\s?(g|mg|µg|mcg|ml|capsule|portii|porții|kcal)/.test(n)) add('ai', 'atentie', 'fără cifre concrete (g/mg/porții) în text');
    if (!/(portii|porție|portie|doza zilnica|mod de (administrare|folosire|utilizare))/.test(n)) add('ai', 'atentie', 'fără mod de administrare / doză clar');
    if (!/(ingrediente|valori nutritionale|compozitie)/.test(n)) add('ai', 'atentie', 'fără ingrediente / valori nutriționale');
    if (!/blogs\/news\//.test(main)) add('ai', 'info', 'fără link spre un ghid de pe blog');
    if (!/(pe scurt|in rezumat)/.test(n)) add('ai', 'info', 'fără rezumat „Pe scurt” la început (citat ușor de AI)');
  }
  if (nPagina < 400 && fel !== 'altul') add('continut', 'atentie', `pagina are doar ${nPagina} cuvinte vizibile`);

  return { handle: p.handle, titluProdus: p.title, tip: p.product_type, fel, vendor: p.vendor, variante: varPublice.length,
    stoc: varPublice.some(v => v.available), titlu, titluLen: titlu.length, meta: meta.length, cuvinteDescriere: nCorp, cuvintePagina: nPagina,
    imagini: imgs.length, recenzii: reviewCount, kb, probleme: pr };
}

// ---------------- rulare ----------------
const produse = [];
for (let pg = 1; pg < 5; pg++) {
  const r = await ia(`${SITE}/products.json?limit=250&page=${pg}`, 'json');
  const lista = r.corp?.products || [];
  produse.push(...lista);
  if (lista.length < 250) break;
}
console.error(`produse publice: ${produse.length}`);

// sitemap
const sitemap = new Set();
const idx = (await ia(`${SITE}/sitemap.xml`)).corp || '';
for (const m of idx.matchAll(/<loc>([^<]*sitemap_products[^<]*)<\/loc>/g)) {
  const x = (await ia(decode(m[1]))).corp || '';
  for (const u of x.matchAll(/<loc>https:\/\/primesupplements\.ro\/products\/([^<]+)<\/loc>/g)) sitemap.add(decodeURIComponent(u[1]));
}
console.error(`în sitemap: ${sitemap.size}`);

// paginile, câte 3 în paralel
const pagini = new Map();
const coada = [...produse];
await Promise.all([0, 1, 2].map(async () => {
  while (coada.length) {
    const p = coada.shift();
    const r = await ia(`${SITE}/products/${encodeURIComponent(p.handle)}`, 'text', 8);
    pagini.set(p.handle, r);
    // /products.json (lista) nu are alt-ul pozelor și codul de bare: le luăm din /products/<handle>.json
    const j = await ia(`${SITE}/products/${encodeURIComponent(p.handle)}.json`, 'json', 8);
    const pj = j.corp?.product;
    if (pj) {
      p.images = pj.images;
      for (const v of p.variants) { const w = pj.variants.find(x => x.id === v.id); if (w) Object.assign(v, { barcode: w.barcode, unit_price: w.unit_price, unit_price_measurement: w.unit_price_measurement }); }
    }
    await pauza(350);
  }
}));

const numar = arr => arr.reduce((m, k) => m.set(k, (m.get(k) || 0) + 1), new Map());
const titluDin = h => decode(((h || '').match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').replace(/\s+/g, ' ').trim();
const metaDin = h => decode(((h || '').match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || '').trim();
const ctx = {
  sitemap,
  titluri: numar(produse.map(p => titluDin(pagini.get(p.handle)?.corp))),
  metas: numar(produse.map(p => metaDin(pagini.get(p.handle)?.corp))),
  corpuri: numar(produse.map(p => norm(text(p.body_html)).slice(0, 400))),
};
const rezultate = produse.map(p => { const r = pagini.get(p.handle); return auditProdus(p, r.corp || '', r.status, ctx); });

// robots.txt + llms.txt (o singură dată)
const robots = (await ia(`${SITE}/robots.txt`)).corp || '';
const llms = await ia(`${SITE}/llms.txt`);
const site = { robotsSitemap: /Sitemap:/i.test(robots), llmsTxt: llms.status, produseInSitemap: sitemap.size };

fs.mkdirSync(DIR, { recursive: true });
fs.writeFileSync(path.join(DIR, 'audit.json'), JSON.stringify({ data: new Date().toISOString(), site, rezultate }, null, 1));
const esc = s => `"${String(s).replace(/"/g, '""')}"`;
fs.writeFileSync(path.join(DIR, 'audit.csv'), '﻿handle,fel,zona,nivel,problema\n' + rezultate.flatMap(r => r.probleme.map(x => [r.handle, r.fel, x.zona, x.nivel, x.txt].map(esc).join(','))).join('\n'));
console.error(`gata: ${rezultate.length} produse, ${rezultate.reduce((a, r) => a + r.probleme.length, 0)} probleme`);
