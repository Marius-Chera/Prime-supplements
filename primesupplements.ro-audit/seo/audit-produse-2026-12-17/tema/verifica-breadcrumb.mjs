// Verifică BreadcrumbList pe o temă (preview_theme_id) pentru produsele date. Uz: node verifica-breadcrumb.mjs <themeId> h1 h2 ...
import { execFileSync } from 'node:child_process';
const [theme, ...handles] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const h of handles) {
  let html = '';
  for (let i = 0; i < 6; i++) {
    const jar = `ck-${process.pid}.txt`;
    html = execFileSync('curl', ['-sL', '-c', jar, '-b', jar, '-A', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131', `https://primesupplements.ro/products/${h}?preview_theme_id=${theme}`], { maxBuffer: 50e6 }).toString();
    if (html.includes('BreadcrumbList')) break;
    await sleep(15000);
  }
  const m = html.replace(/\n/g, ' ').match(/"BreadcrumbList".*?\]\s*\}/);
  let out = 'FARA BREADCRUMB';
  if (m) {
    try { const j = JSON.parse('{"@type":' + m[0]); out = j.itemListElement.map((x) => x.name).slice(1, -1).join(' > ') || '(fără colecție)'; }
    catch (e) { out = 'JSON INVALID'; }
  }
  const preview = html.includes(`"theme_id":${theme}`) || html.includes(`Shopify.theme = {"name":"Prime – breadcrumb`) || html.includes(String(theme));
  console.log(`${h}\t${out}\t${preview ? 'tema-copie' : 'ATENTIE: alta tema'}`);
  await sleep(2500);
}
