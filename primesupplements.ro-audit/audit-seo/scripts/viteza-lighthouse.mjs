// Viteza cu Lighthouse local (rezerva pentru cand PageSpeed API are cota epuizata).
// Pagini: scripts/pagini-viteza.txt × {mobile, desktop}. Mediana pe RUNS rulari (implicit mobil 3, desktop 1).
// Rulare:  node scripts/viteza-lighthouse.mjs        (optional: $env:RUNS_MOBILE=3; $env:RUNS_DESKTOP=1)
// Foloseste Lighthouse din ../analiza-genius-vs-prime/node_modules (instalat pe 16.11.2026);
// daca lipseste: in folderul analiza-genius-vs-prime ruleaza  npm.cmd install
// Iesire: date/AAAA-LL-ZZ/viteza-lighthouse.json (toate rularile) + viteza-lighthouse.csv (mediane)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const NM = path.resolve(HERE, '../../analiza-genius-vs-prime/node_modules');
const imp = p => import(pathToFileURL(path.join(NM, p)).href);
const lighthouse = (await imp('lighthouse/core/index.js')).default;
const chromeLauncher = await imp('chrome-launcher/dist/index.js');
const desktopConfig = (await imp('lighthouse/core/config/desktop-config.js')).default;

const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const OUT = path.resolve(HERE, '../date', process.env.ZI || today);
fs.mkdirSync(OUT, { recursive: true });
const ORIGIN = 'https://primesupplements.ro';
const PAGES = fs.readFileSync(path.join(HERE, 'pagini-viteza.txt'), 'utf8').split(/\r?\n/)
  .map(l => l.trim()).filter(l => l && !l.startsWith('#')).map(l => l.split(/\s+/));
const RUNS = { mobile: Number(process.env.RUNS_MOBILE || 3), desktop: Number(process.env.RUNS_DESKTOP || 1) };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const resFile = path.join(OUT, 'viteza-lighthouse.json');
const results = fs.existsSync(resFile) ? JSON.parse(fs.readFileSync(resFile, 'utf8')) : {};
const items = (a, id) => a[id]?.details?.items || [];
const ent = e => (typeof e === 'string' ? e : e?.text) || '';

const chromePath = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ['--headless=new', '--no-first-run', '--lang=ro-RO'] });
for (let run = 1; run <= Math.max(RUNS.mobile, RUNS.desktop); run++) for (const ff of ['mobile', 'desktop']) {
  if (run > RUNS[ff]) continue;
  for (const [key, p] of PAGES) {
    const id = `${key}_${ff}_${run}`;
    if (results[id]) continue;
    try {
      const r = await lighthouse(ORIGIN + p, { port: chrome.port, output: 'json', logLevel: 'error', locale: 'ro', onlyCategories: ['performance'] }, ff === 'desktop' ? desktopConfig : undefined);
      const lhr = r.lhr; const a = lhr.audits;
      const lcpEl = items(a, 'largest-contentful-paint-element');
      const lcpNode = lcpEl[0]?.items?.[0]?.node || lcpEl[0]?.node || a['lcp-breakdown-insight']?.details?.items?.find(i => i.type === 'node');
      results[id] = {
        key, ff, run, url: ORIGIN + p, fetchTime: lhr.fetchTime, finalUrl: lhr.finalDisplayedUrl,
        perf: Math.round((lhr.categories.performance.score || 0) * 100),
        lcp: a['largest-contentful-paint'].numericValue, fcp: a['first-contentful-paint'].numericValue,
        cls: a['cumulative-layout-shift'].numericValue, tbt: a['total-blocking-time'].numericValue,
        si: a['speed-index'].numericValue, ttfb: a['server-response-time']?.numericValue ?? a['document-latency-insight']?.numericValue,
        bytes: a['total-byte-weight']?.numericValue, requests: items(a, 'network-requests').length,
        dom: a['dom-size']?.numericValue ?? a['dom-size-insight']?.numericValue,
        lcpElement: lcpNode ? { selector: lcpNode.selector, snippet: (lcpNode.snippet || '').slice(0, 300) } : null,
        thirdParty: items(a, 'third-party-summary').concat(items(a, 'third-parties-insight')).map(i => ({ entity: ent(i.entity), kb: Math.round((i.transferSize || 0) / 1024), mainThreadMs: Math.round(i.mainThreadTime || 0), blockingMs: Math.round(i.blockingTime || 0) })).slice(0, 15),
        bootup: items(a, 'bootup-time').map(i => ({ url: i.url, totalMs: Math.round(i.total), scriptMs: Math.round(i.scripting) })).slice(0, 10),
        unusedJs: items(a, 'unused-javascript').map(i => ({ url: i.url, kbWasted: Math.round((i.wastedBytes || 0) / 1024), kbTotal: Math.round((i.totalBytes || 0) / 1024) })).slice(0, 10),
        renderBlocking: items(a, 'render-blocking-resources').concat(items(a, 'render-blocking-insight')).map(i => ({ url: i.url, ms: Math.round(i.wastedMs || 0), kb: Math.round((i.totalBytes || i.transferSize || 0) / 1024) })),
        images: items(a, 'image-delivery-insight').concat(items(a, 'uses-responsive-images'), items(a, 'modern-image-formats')).map(i => ({ url: i.url, kbWasted: Math.round((i.wastedBytes || 0) / 1024) })).filter(i => i.url).slice(0, 10),
        clsCulprits: items(a, 'layout-shifts').concat(items(a, 'layout-shift-elements')).map(i => ({ score: i.score, node: i.node?.selector || '' })).slice(0, 5),
        scriptsByHost: Object.entries(items(a, 'network-requests').filter(i => i.resourceType === 'Script').reduce((m, i) => { let h = ''; try { h = new URL(i.url).host; } catch {} (m[h] ||= { n: 0, kb: 0 }); m[h].n++; m[h].kb += Math.round((i.transferSize || 0) / 1024); return m; }, {})).sort((x, y) => y[1].kb - x[1].kb).slice(0, 15),
      };
      fs.writeFileSync(resFile, JSON.stringify(results, null, 1));
      console.log(id, 'perf', results[id].perf, 'LCP', Math.round(results[id].lcp), 'CLS', results[id].cls.toFixed(3), 'TBT', Math.round(results[id].tbt));
    } catch (e) { console.log('EROARE', id, e.message); }
    await sleep(2500);
  }
}
await chrome.kill();

// mediane
const med = v => { const s = v.filter(x => x != null).sort((a, b) => a - b); return s.length ? s[Math.floor((s.length - 1) / 2)] : null; };
const groups = {};
for (const r of Object.values(results)) (groups[`${r.ff},${r.key}`] ||= []).push(r);
const rows = ['dispozitiv,pagina,rulari,perf,lcp_s,fcp_s,tbt_ms,cls,ttfb_ms,kb,cereri,dom'];
for (const [k, rs] of Object.entries(groups).sort()) {
  const m = f => med(rs.map(f));
  rows.push([k, rs.length, m(r => r.perf), (m(r => r.lcp) / 1000).toFixed(1), (m(r => r.fcp) / 1000).toFixed(1), Math.round(m(r => r.tbt)),
    m(r => r.cls).toFixed(3), Math.round(m(r => r.ttfb) || 0), Math.round((m(r => r.bytes) || 0) / 1024), m(r => r.requests), m(r => r.dom) ?? ''].join(','));
}
fs.writeFileSync(path.join(OUT, 'viteza-lighthouse.csv'), rows.join('\n') + '\n');
console.log('GATA', path.join(OUT, 'viteza-lighthouse.csv'));
