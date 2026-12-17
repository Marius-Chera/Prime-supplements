// Scor SEO + AI (din 100) pentru o pagină de produs LIVE, cu exact verificările din Prime Vizibilitate (prime-indexare):
// SEO = verificari() din src/m/onpage.ts (ponderile aplicației), AI = auditul roboților din src/ai/audit.ts aplicat pe pagina produsului.
// Cerut de Marius pe 17.12.2026: „te asiguri că scorul SEO la toate produsele noi puse în Shopify este 100/100? … și scorul AI”.
// Construire + rulare: vezi README.md din acest folder.
import { auditPagina, verificari, NUME_VERIFICARI } from '../../../../prime-indexare/src/m/onpage';
import { ROBOTI, parseazaRobots, permis, blocuriJsonLd, dubluri, verificaHtml } from '../../../../prime-indexare/src/ai/audit';

const SITE = 'https://primesupplements.ro';
const CHROME = ROBOTI[ROBOTI.length - 1][1];
const pauza = (ms: number) => new Promise(r => setTimeout(r, ms));

async function scorSeo(handle: string) {
  const url = `${SITE}/products/${handle}`;
  const r = await fetch(url, { headers: { 'user-agent': CHROME } });
  const html = await r.text();
  const a = auditPagina(url, r.status, html);
  const pj: any = await fetch(`${SITE}/products/${handle}.json`, { headers: { 'user-agent': CHROME } }).then(x => x.json());
  const corp = (pj.product.body_html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter((w: string) => /[a-zăâîșțA-Z0-9]/.test(w)).length;
  const v = verificari(a, { titluDublu: new Set(), metaDublu: new Set(), corpProdus: { [handle]: corp }, tipProdus: { [handle]: pj.product.product_type } });
  const tot = v.reduce((s, x) => s + x.pondere, 0), ok = v.filter(x => x.ok).reduce((s, x) => s + x.pondere, 0);
  return { scor: Math.round(ok / tot * 1000) / 10, lipsuri: v.filter(x => !x.ok).map(x => `-${x.pondere}: ${NUME_VERIFICARI[x.id] || x.id}`), titlu: a.titlu.length, meta: a.meta.length, cuvinteDescriere: corp, tipuri: a.tipuri, html };
}

async function scorAi(handle: string, htmlChrome: string) {
  const cale = `/products/${handle}`;
  const probleme: { nivel: 'grav' | 'atentie'; text: string }[] = [];
  const g = parseazaRobots(await fetch(SITE + '/robots.txt', { headers: { 'user-agent': CHROME } }).then(x => x.text()));
  const importanti = ['OAI-SearchBot', 'ChatGPT-User', 'Googlebot', 'Bingbot'];
  const k = verificaHtml(htmlChrome), kj = blocuriJsonLd(htmlChrome);
  for (const [robot, ua] of ROBOTI) {
    if (robot.startsWith('Chrome')) continue;
    const p = permis(g, robot, cale);
    if (!p.permis) probleme.push({ nivel: importanti.includes(robot) ? 'grav' : 'atentie', text: `${robot} blocat în robots.txt (${p.regula})` });
    const r = await fetch(SITE + cale, { headers: { 'user-agent': ua, accept: 'text/html' } });
    const html = await r.text(); const h = verificaHtml(html);
    if (r.status === 429) { probleme.push({ nivel: 'atentie', text: `${robot}: 429 (limitare Shopify), de reverificat` }); continue; }
    if (r.status !== 200 || h.provocare) probleme.push({ nivel: importanti.includes(robot) ? 'grav' : 'atentie', text: `${robot} primește ${r.status}${h.provocare ? ' (verificare anti-robot)' : ''}` });
    else if (h.cuvinte < k.cuvinte * 0.6) probleme.push({ nivel: 'atentie', text: `${robot} primește mult mai puțin text (${h.cuvinte} față de ${k.cuvinte})` });
    await pauza(400);
  }
  const d = dubluri(kj.tipuri);
  if (d.length) probleme.push({ nivel: 'atentie', text: `date structurate dublate (${d.join(', ')})` });
  if (kj.erori) probleme.push({ nivel: 'atentie', text: `${kj.erori} bloc(uri) JSON-LD cu erori` });
  if (!k.lang || !/^ro/i.test(k.lang)) probleme.push({ nivel: 'atentie', text: `lang="${k.lang}"` });
  if (!k.canonical) probleme.push({ nivel: 'atentie', text: 'lipsește canonical' });
  for (const t of ['Product', 'BreadcrumbList']) if (!kj.tipuri.includes(t)) probleme.push({ nivel: 'atentie', text: `lipsește schema ${t}` });
  if (/intrebari frecvente|întrebări frecvente/i.test(htmlChrome) && !kj.tipuri.includes('FAQPage')) probleme.push({ nivel: 'atentie', text: 'întrebări vizibile fără FAQPage' });
  const graveN = probleme.filter(p => p.nivel === 'grav').length, atentieN = probleme.filter(p => p.nivel === 'atentie').length;
  return { scor: Math.max(0, 100 - graveN * 20 - atentieN * 4), probleme: probleme.map(p => `${p.nivel}: ${p.text}`) };
}

for (const handle of process.argv.slice(2)) {
  const s = await scorSeo(handle);
  const ai = await scorAi(handle, s.html);
  console.log(JSON.stringify({ handle, seo: s.scor, ai: ai.scor, lipsuriSeo: s.lipsuri, problemeAi: ai.probleme, titlu: s.titlu, meta: s.meta, cuvinteDescriere: s.cuvinteDescriere, scheme: s.tipuri.filter((t: string) => /Product|FAQ|Bread|Brand|Offer|Organization/.test(t)) }, null, 1));
}
