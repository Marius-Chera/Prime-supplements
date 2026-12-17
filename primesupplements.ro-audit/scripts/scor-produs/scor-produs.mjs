// ../../../../prime-indexare/src/m/analize.ts
var norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

// ../../../../prime-indexare/src/m/onpage.ts
function tipPagina(cale) {
  if (cale === "/" || cale === "") return "home";
  if (cale.startsWith("/products/")) return "produs";
  if (cale.startsWith("/collections/")) return "colectie";
  if (/^\/blogs\/[^/]+\/[^/]+/.test(cale)) return "articol";
  if (cale.startsWith("/blogs/")) return "blog";
  return "pagina";
}
var decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
var textHtml = (html) => decode(html.replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();
var nrCuvinte = (t) => t ? t.split(" ").filter((w) => /[a-zăâîșțA-Z0-9]/.test(w)).length : 0;
var caleDin = (u, baza) => {
  try {
    const x = new URL(u, baza);
    return x.host === new URL(baza).host ? decodeURI(x.pathname).replace(/\/$/, "") || "/" : null;
  } catch {
    return null;
  }
};
function auditPagina(url, status, html, lastmod) {
  const cale = caleDin(url, url) || "/";
  const head = (html.match(/<head[\s\S]*?<\/head>/i) || [html])[0];
  const titlu = decode((head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "").replace(/\s+/g, " ").trim();
  const meta = decode((head.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || "").trim();
  const canonical = (head.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i) || [])[1] || "";
  const noindex = /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(head);
  const main = (html.match(/<main[\s\S]*<\/main>/i) || html.match(/<body[\s\S]*<\/body>/i) || [""])[0];
  const h1s = [...main.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => textHtml(m[1]));
  const text = textHtml(main);
  const n = norm(text);
  const imgs = [...main.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const faraAlt = imgs.filter((i) => !/\salt=("[^"]*[a-zA-Z0-9ăâîșț][^"]*"|'[^']*[a-zA-Z0-9ăâîșț][^']*')/i.test(i)).length;
  const interne = /* @__PURE__ */ new Set();
  for (const m of main.matchAll(/<a\s[^>]*href="([^"#]+)"/gi)) {
    const c = caleDin(decode(m[1]), url);
    if (c && c !== cale && /^\/(products|collections|blogs|pages)\//.test(c) && !m[1].includes("?")) interne.add(c.replace(/^\/collections\/[^/]+\/products\//, "/products/"));
  }
  const tipuri = /* @__PURE__ */ new Set();
  let jsonldInvalid = 0, arePret = false, ratingNumar = 0, autor = false;
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const walk = (o) => {
        if (!o || typeof o !== "object") return;
        if (Array.isArray(o)) {
          o.forEach(walk);
          return;
        }
        const t = [].concat(o["@type"] || []);
        t.forEach((x) => tipuri.add(x));
        if (t.includes("Product")) {
          if ([].concat(o.offers || []).some((x) => x && x.price !== void 0)) arePret = true;
          if (o.aggregateRating) ratingNumar = Math.max(ratingNumar, Number(o.aggregateRating.reviewCount || o.aggregateRating.ratingCount) || 0);
        }
        if ((t.includes("Article") || t.includes("BlogPosting")) && o.author) autor = true;
        Object.values(o).forEach(walk);
      };
      walk(JSON.parse(m[1]));
    } catch {
      jsonldInvalid++;
    }
  }
  const arr = [...interne];
  return {
    url,
    cale,
    tip: tipPagina(cale),
    status,
    lastmod,
    titlu,
    meta,
    h1: h1s.length,
    h1Text: h1s[0] || "",
    canonical,
    noindex,
    cuvinte: nrCuvinte(text),
    imagini: imgs.length,
    faraAlt,
    linkuri: arr.length,
    linkuriArticole: arr.filter((c) => /^\/blogs\/[^/]+\/[^/]+/.test(c)).length,
    linkuriProduse: arr.filter((c) => /^\/(products|collections)\//.test(c)).length,
    tipuri: [...tipuri],
    jsonldInvalid,
    arePret,
    ratingNumar,
    autor,
    sectiuni: {
      compozitie: /\b(ingrediente|compozitie|valori nutritionale|declaratie nutritionala|informatii nutritionale)\b/.test(n),
      administrare: /\b(mod de administrare|mod de utilizare|mod de folosire|mod de preparare|doza zilnica|cum se (ia|administreaza|foloseste|prepara))\b/.test(n),
      pentruCine: /\b(pentru cine|recomandat (pentru|sportivilor|persoanelor|celor)|potrivit pentru|se adreseaza)\b/.test(n),
      avertismente: /\b(nu depasiti|avertisment|precautii|a nu se lasa la indemana|contraindicat)\b/.test(n),
      faq: /\bintrebari frecvente\b/.test(n),
      // 29.11 (Marius): chenarul verde / „Detalii produs”: notificat IBA / Ministerul Sănătății sau aliment cu certificat de conformitate
      notificare: /eu-label--iba/.test(main) || /\b(produs notificat|notificat (la|iba|ministerul)|certificat de conformitate)\b/.test(n)
    }
  };
}
var NUME_VERIFICARI = {
  status: "Pagina r\u0103spunde 200",
  canonical: "Canonical spre ea \xEEns\u0103\u0219i",
  indexabil: "Indexabil\u0103 (f\u0103r\u0103 noindex)",
  jsonld: "JSON-LD f\u0103r\u0103 erori",
  titlu: "Titlu de 30\u201365 de caractere",
  titluUnic: "Titlu unic",
  meta: "Meta description de 110\u2013170 de caractere",
  metaUnic: "Meta description unic\u0103",
  h1: "Exact un H1",
  continut: "Text suficient (prag pe tip de pagin\u0103)",
  alt: "Alt la imagini (min. 90 %)",
  linkuri: "Min. 3 linkuri interne \xEEn con\u021Binut",
  compozitie: "Produs: ingrediente / valori nutri\u021Bionale",
  administrare: "Produs: mod de administrare",
  pentruCine: "Produs: pentru cine e",
  avertismente: "Produs: avertismente (\u201Enu dep\u0103\u0219i\u021Bi doza\u2026\u201D)",
  faq: "Produs: \xEEntreb\u0103ri frecvente",
  linkGhid: "Link spre un ghid de pe blog",
  linkProduse: "Articol: min. 2 linkuri spre produse / colec\u021Bii",
  organizatie: "Schema Organization",
  breadcrumb: "Schema BreadcrumbList",
  product: "Schema Product",
  offer: "Product cu pre\u021B (Offer)",
  brand: "Product cu Brand",
  article: "Schema Article / BlogPosting",
  autorArticol: "Articol cu autor \xEEn schema",
  colectieSchema: "Schema CollectionPage / ItemList",
  faqSchema: "FAQPage acolo unde sunt \xEEntreb\u0103ri vizibile"
};
var PRAG_CUVINTE = { produs: 300, colectie: 400, articol: 800, pagina: 150 };
function felProdus(tip, handle = "") {
  const t = (tip || "").toLowerCase();
  if (!t && /^(mnx-|pachet-)|tricou|t-shirt|maiou|maieu|stringer|hanorac|hoodie|pants|pantalon|colant|sapca|centura|shaker|prosop|geanta|manusi|tank-top/.test(handle)) return "altul";
  if (/tricou|maiou|hanorac|pantalon|îmbrăcăminte|imbracaminte|șepci|sepci|accesorii|shaker|pachet/.test(t)) return "altul";
  if (/unt de nuci|cremă de orez|crema de orez|batoane|băuturi|bauturi/.test(t)) return "aliment";
  return "supliment";
}
function verificari(a, ctx) {
  const v = [];
  const add = (id, cat, pondere, ok) => v.push({ id, cat, pondere, ok });
  const canonCale = caleDin(a.canonical, a.url);
  add("status", "tehnic", 2, a.status === 200);
  add("canonical", "tehnic", 2, !!canonCale && canonCale === a.cale);
  add("indexabil", "tehnic", 1, !a.noindex);
  add("jsonld", "tehnic", 1, a.jsonldInvalid === 0);
  if (a.status !== 200) return v;
  add("titlu", "onpage", 2, a.titlu.length >= 30 && a.titlu.length <= 65);
  add("titluUnic", "onpage", 1, !ctx.titluDublu.has(a.titlu));
  add("meta", "onpage", 2, a.meta.length >= 110 && a.meta.length <= 170);
  add("metaUnic", "onpage", 1, !!a.meta && !ctx.metaDublu.has(a.meta));
  add("h1", "onpage", 2, a.h1 === 1);
  const handle = a.cale.split("/")[2] || "";
  const fel = a.tip === "produs" ? felProdus(ctx.tipProdus?.[handle], handle) : null;
  const prag = fel === "altul" ? 150 : PRAG_CUVINTE[a.tip];
  if (prag) {
    const cuv = a.tip === "produs" ? ctx.corpProdus[handle] : a.cuvinte;
    if (cuv !== void 0) add("continut", "onpage", 3, cuv >= prag);
  }
  if (a.imagini) add("alt", "onpage", 1, a.faraAlt / a.imagini <= 0.1);
  if (a.tip !== "home") add("linkuri", "onpage", 1, a.linkuri >= 3);
  if (a.tip === "produs" && fel !== "altul") {
    add("compozitie", "onpage", 2, a.sectiuni.compozitie);
    add("administrare", "onpage", 2, a.sectiuni.administrare);
    add("pentruCine", "onpage", 1, a.sectiuni.pentruCine);
    if (fel === "supliment") add("avertismente", "onpage", 1, a.sectiuni.avertismente);
    add("faq", "onpage", 2, a.sectiuni.faq);
    add("linkGhid", "onpage", 1, a.linkuriArticole >= 1);
  }
  if (a.tip === "colectie") add("linkGhid", "onpage", 1, a.linkuriArticole >= 1);
  if (a.tip === "articol") add("linkProduse", "onpage", 1, a.linkuriProduse >= 2);
  const t = new Set(a.tipuri);
  add("organizatie", "schema", 1, t.has("Organization"));
  if (a.tip !== "home") add("breadcrumb", "schema", 2, t.has("BreadcrumbList"));
  if (a.tip === "produs") {
    add("product", "schema", 3, t.has("Product"));
    add("offer", "schema", 2, a.arePret);
    add("brand", "schema", 1, t.has("Brand"));
  }
  if (a.tip === "articol") {
    add("article", "schema", 2, t.has("Article") || t.has("BlogPosting"));
    add("autorArticol", "schema", 1, a.autor);
  }
  if (a.tip === "colectie") add("colectieSchema", "schema", 1, t.has("CollectionPage") || t.has("ItemList"));
  if (a.sectiuni.faq) add("faqSchema", "schema", 1, t.has("FAQPage"));
  return v;
}

// ../../../../prime-indexare/src/ai/audit.ts
var ROBOTI = [
  ["OAI-SearchBot", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.3; +https://openai.com/searchbot"],
  ["ChatGPT-User", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot"],
  ["GPTBot", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.3; +https://openai.com/gptbot"],
  ["Googlebot", "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"],
  ["Bingbot", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/131.0.0.0 Safari/537.36"],
  ["PerplexityBot", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)"],
  ["ClaudeBot", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)"],
  ["Claude-SearchBot", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-SearchBot/1.0; +https://www.anthropic.com)"],
  ["Claude-User", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-User/1.0; +https://www.anthropic.com)"],
  ["Chrome (control)", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"]
];
var PAGINI_AUDIT = ["/", "/products/prime-whey-2000g", "/products/creatina-creapure", "/collections/creatina", "/blogs/news/ce-este-creatina", "/pages/pentru-asistenti-ai"];
function parseazaRobots(txt) {
  const grupuri = [];
  let g = null;
  let ultimaAgent = false;
  for (const linie of txt.split(/\r?\n/)) {
    const l = linie.replace(/#.*/, "").trim();
    if (!l) continue;
    const i = l.indexOf(":");
    if (i < 0) continue;
    const k = l.slice(0, i).trim().toLowerCase();
    const v = l.slice(i + 1).trim();
    if (k === "user-agent") {
      if (!g || !ultimaAgent) {
        g = { agenti: [], reguli: [] };
        grupuri.push(g);
      }
      g.agenti.push(v.toLowerCase());
      ultimaAgent = true;
    } else {
      ultimaAgent = false;
      if (g && (k === "allow" || k === "disallow")) g.reguli.push({ allow: k === "allow", cale: v });
    }
  }
  return grupuri;
}
function permis(grupuri, robot, cale) {
  const r = robot.toLowerCase();
  const g = grupuri.find((x) => x.agenti.some((a) => a !== "*" && r.startsWith(a))) || grupuri.find((x) => x.agenti.includes("*"));
  if (!g) return { permis: true, grup: "(niciunul)", regula: "" };
  let best = null;
  for (const rg of g.reguli) {
    if (rg.cale === "") continue;
    const re = new RegExp("^" + rg.cale.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$"));
    if (re.test(cale) && (!best || rg.cale.length > best.cale.length || rg.cale.length === best.cale.length && rg.allow)) best = rg;
  }
  return { permis: !best || best.allow, grup: g.agenti.includes("*") ? "*" : g.agenti.join(", "), regula: best ? (best.allow ? "Allow: " : "Disallow: ") + best.cale : "" };
}
function blocuriJsonLd(html) {
  const tipuri = [];
  let erori = 0;
  const re = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  const aduna = (o) => {
    if (!o || typeof o !== "object") return;
    if (Array.isArray(o)) return o.forEach(aduna);
    if (o["@graph"]) aduna(o["@graph"]);
    const t = o["@type"];
    if (t) (Array.isArray(t) ? t : [t]).forEach((x) => tipuri.push(String(x)));
  };
  while (m = re.exec(html)) {
    try {
      aduna(JSON.parse(m[1].trim()));
    } catch {
      erori++;
    }
  }
  return { tipuri, erori };
}
var UNICE = ["Product", "AggregateRating", "Organization", "WebSite", "BreadcrumbList", "FAQPage", "Article", "BlogPosting", "LocalBusiness", "Store", "OnlineStore"];
function dubluri(tipuri) {
  const n = {};
  for (const t of tipuri) n[t] = (n[t] || 0) + 1;
  return UNICE.filter((t) => (n[t] || 0) > 1).map((t) => `${t} \xD7${n[t]}`);
}
function verificaHtml(html) {
  const lang = /<html[^>]*\blang=["']?([a-zA-Z-]+)/i.exec(html)?.[1] || null;
  const canonical = /<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)/i.exec(html)?.[1] || null;
  const titlu = /<title[^>]*>([^<]*)<\/title>/i.exec(html)?.[1]?.trim() || null;
  const provocare = html.length < 6e4 && /verifying your connection|checking your browser|cf-challenge|challenge-platform|just a moment.../i.test(html);
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  return { lang, canonical, titlu, provocare, cuvinte: text.trim().split(" ").length };
}
var SARCINI = PAGINI_AUDIT.flatMap((c) => ROBOTI.map(([r]) => [r, c]));

// scor-produs.ts
var SITE = "https://primesupplements.ro";
var CHROME = ROBOTI[ROBOTI.length - 1][1];
var pauza = (ms) => new Promise((r) => setTimeout(r, ms));
async function scorSeo(handle) {
  const url = `${SITE}/products/${handle}`;
  const r = await fetch(url, { headers: { "user-agent": CHROME } });
  const html = await r.text();
  const a = auditPagina(url, r.status, html);
  const pj = await fetch(`${SITE}/products/${handle}.json`, { headers: { "user-agent": CHROME } }).then((x) => x.json());
  const corp = (pj.product.body_html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().split(" ").filter((w) => /[a-zăâîșțA-Z0-9]/.test(w)).length;
  const v = verificari(a, { titluDublu: /* @__PURE__ */ new Set(), metaDublu: /* @__PURE__ */ new Set(), corpProdus: { [handle]: corp }, tipProdus: { [handle]: pj.product.product_type } });
  const tot = v.reduce((s, x) => s + x.pondere, 0), ok = v.filter((x) => x.ok).reduce((s, x) => s + x.pondere, 0);
  return { scor: Math.round(ok / tot * 1e3) / 10, lipsuri: v.filter((x) => !x.ok).map((x) => `-${x.pondere}: ${NUME_VERIFICARI[x.id] || x.id}`), titlu: a.titlu.length, meta: a.meta.length, cuvinteDescriere: corp, tipuri: a.tipuri, html };
}
async function scorAi(handle, htmlChrome) {
  const cale = `/products/${handle}`;
  const probleme = [];
  const g = parseazaRobots(await fetch(SITE + "/robots.txt", { headers: { "user-agent": CHROME } }).then((x) => x.text()));
  const importanti = ["OAI-SearchBot", "ChatGPT-User", "Googlebot", "Bingbot"];
  const k = verificaHtml(htmlChrome), kj = blocuriJsonLd(htmlChrome);
  for (const [robot, ua] of ROBOTI) {
    if (robot.startsWith("Chrome")) continue;
    const p = permis(g, robot, cale);
    if (!p.permis) probleme.push({ nivel: importanti.includes(robot) ? "grav" : "atentie", text: `${robot} blocat \xEEn robots.txt (${p.regula})` });
    const r = await fetch(SITE + cale, { headers: { "user-agent": ua, accept: "text/html" } });
    const html = await r.text();
    const h = verificaHtml(html);
    if (r.status === 429) {
      probleme.push({ nivel: "atentie", text: `${robot}: 429 (limitare Shopify), de reverificat` });
      continue;
    }
    if (r.status !== 200 || h.provocare) probleme.push({ nivel: importanti.includes(robot) ? "grav" : "atentie", text: `${robot} prime\u0219te ${r.status}${h.provocare ? " (verificare anti-robot)" : ""}` });
    else if (h.cuvinte < k.cuvinte * 0.6) probleme.push({ nivel: "atentie", text: `${robot} prime\u0219te mult mai pu\u021Bin text (${h.cuvinte} fa\u021B\u0103 de ${k.cuvinte})` });
    await pauza(400);
  }
  const d = dubluri(kj.tipuri);
  if (d.length) probleme.push({ nivel: "atentie", text: `date structurate dublate (${d.join(", ")})` });
  if (kj.erori) probleme.push({ nivel: "atentie", text: `${kj.erori} bloc(uri) JSON-LD cu erori` });
  if (!k.lang || !/^ro/i.test(k.lang)) probleme.push({ nivel: "atentie", text: `lang="${k.lang}"` });
  if (!k.canonical) probleme.push({ nivel: "atentie", text: "lipse\u0219te canonical" });
  for (const t of ["Product", "BreadcrumbList"]) if (!kj.tipuri.includes(t)) probleme.push({ nivel: "atentie", text: `lipse\u0219te schema ${t}` });
  if (/intrebari frecvente|întrebări frecvente/i.test(htmlChrome) && !kj.tipuri.includes("FAQPage")) probleme.push({ nivel: "atentie", text: "\xEEntreb\u0103ri vizibile f\u0103r\u0103 FAQPage" });
  const graveN = probleme.filter((p) => p.nivel === "grav").length, atentieN = probleme.filter((p) => p.nivel === "atentie").length;
  return { scor: Math.max(0, 100 - graveN * 20 - atentieN * 4), probleme: probleme.map((p) => `${p.nivel}: ${p.text}`) };
}
for (const handle of process.argv.slice(2)) {
  const s = await scorSeo(handle);
  const ai = await scorAi(handle, s.html);
  console.log(JSON.stringify({ handle, seo: s.scor, ai: ai.scor, lipsuriSeo: s.lipsuri, problemeAi: ai.probleme, titlu: s.titlu, meta: s.meta, cuvinteDescriere: s.cuvinteDescriere, scheme: s.tipuri.filter((t) => /Product|FAQ|Bread|Brand|Offer|Organization/.test(t)) }, null, 1));
}
