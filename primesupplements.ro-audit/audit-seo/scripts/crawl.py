#!/usr/bin/env python3
"""Crawler de audit SEO pentru primesupplements.ro (read-only, doar GET).

Porneste din sitemap.xml, parcurge toate URL-urile din sitemap si linkurile interne
descoperite, si scrie in folderul de iesire:
  pagini.jsonl   - o linie JSON per URL cerut (status, redirecturi, title, meta, H1, schema...)
  linkuri.csv    - toate linkurile interne gasite (sursa, tinta, ancora, zona)
  externe.csv    - linkurile externe unice + status (daca --externe)
  robots.txt, llms.txt, agents.md, sitemap-urls.txt - copii brute

Rulare (Windows, fara Python instalat):
  uv run --no-project --with httpx --with selectolax python scripts/crawl.py
Optiuni: --out date/2026-12-09  --delay 1.0  --max 1500  --externe

Politicos din constructie: o singura conexiune, ~1 cerere/secunda, user-agent sincer.
Daca Shopify/Cloudflare raspunde cu verificare anti-bot (403/429 + cf-mitigated),
scriptul asteapta si reincearca; nu incearca sa ocoleasca verificarea.
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import hashlib
import json
import re
import sys
import time
from collections import deque
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urlunsplit

import httpx
from selectolax.lexbor import LexborHTMLParser as HTMLParser

SITE = "https://primesupplements.ro"
HOST = "primesupplements.ro"
UA = "prime-audit-seo/1.0 (audit propriu al magazinului primesupplements.ro)"
HEADERS = {"User-Agent": UA, "Accept-Language": "ro-RO,ro;q=0.9", "Accept": "text/html,application/xhtml+xml,*/*;q=0.8"}

# linkuri pe care nu le urmam (tranzactionale / capcane de crawl)
SKIP_PREFIX = ("/cart", "/checkout", "/checkouts", "/account", "/orders", "/admin", "/services", "/cdn/", "/apps/",
               "/search", "/recommendations", "/customer_authentication", "/tools/", "/a/", "/community/", "/wpm@", "/sf_", "/api/")


for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass


def now() -> str:
    return dt.datetime.now().strftime("%H:%M:%S")


def norm(url: str, base: str | None = None) -> str | None:
    """URL absolut normalizat (fara fragment); None daca nu e http(s)."""
    if not url:
        return None
    url = url.strip()
    if url.startswith(("mailto:", "tel:", "javascript:", "data:", "#", "sms:", "whatsapp:")):
        return None
    if base:
        url = urljoin(base, url)
    p = urlsplit(url)
    if p.scheme not in ("http", "https"):
        return None
    path = p.path or "/"
    return urlunsplit((p.scheme, p.netloc.lower(), path, p.query, ""))


def is_internal(url: str) -> bool:
    h = urlsplit(url).netloc.lower()
    return h == HOST or h == "www." + HOST


def page_type(url: str) -> str:
    p = urlsplit(url).path
    if p == "/":
        return "home"
    if re.match(r"^/collections/[^/]+/products/", p):
        return "produs-in-colectie"
    if p.startswith("/products/"):
        return "produs"
    if re.match(r"^/collections/[^/]+/[^/]+", p):
        return "colectie-tag"
    if p.startswith("/collections"):
        return "colectie"
    if re.match(r"^/blogs/[^/]+/tagged/", p):
        return "blog-tag"
    if re.match(r"^/blogs/[^/]+/[^/]+", p):
        return "articol"
    if p.startswith("/blogs/"):
        return "blog"
    if p.startswith("/pages/"):
        return "pagina"
    if p.startswith("/policies/"):
        return "politica"
    return "altele"


class Robots:
    """Parser minimal in stil Google pentru grupul User-agent: * (wildcard * si $)."""

    def __init__(self, text: str):
        self.rules: list[tuple[str, bool, re.Pattern]] = []
        self.groups: dict[str, list[tuple[str, bool]]] = {}
        agents: list[str] = []
        last_was_agent = False
        for raw in text.splitlines():
            line = raw.split("#", 1)[0].strip()
            if ":" not in line:
                continue
            k, v = [x.strip() for x in line.split(":", 1)]
            k = k.lower()
            if k == "user-agent":
                if not last_was_agent:
                    agents = []
                agents.append(v.lower())
                self.groups.setdefault(v.lower(), [])
                last_was_agent = True
            elif k in ("allow", "disallow"):
                last_was_agent = False
                for a in agents:
                    self.groups.setdefault(a, []).append((v, k == "allow"))
            else:
                last_was_agent = False
        for pat, allow in self.groups.get("*", []):
            if pat:
                self.rules.append((pat, allow, self._rx(pat)))

    @staticmethod
    def _rx(pat: str) -> re.Pattern:
        end = pat.endswith("$")
        if end:
            pat = pat[:-1]
        return re.compile("^" + ".*".join(re.escape(x) for x in pat.split("*")) + ("$" if end else ""))

    def allowed(self, url: str) -> bool:
        p = urlsplit(url)
        target = p.path + ("?" + p.query if p.query else "")
        best: tuple[int, bool] | None = None
        for pat, allow, rx in self.rules:
            if rx.match(target):
                cand = (len(pat), allow)
                if best is None or cand[0] > best[0] or (cand[0] == best[0] and allow):
                    best = cand
        return True if best is None else best[1]


class Fetcher:
    def __init__(self, delay: float):
        self.delay = delay
        self.client = httpx.Client(headers=HEADERS, follow_redirects=False, timeout=40.0)
        self.last = 0.0
        self.challenges = 0

    def get(self, url: str, method: str = "GET") -> httpx.Response | None:
        for attempt in range(4):
            wait = self.delay - (time.time() - self.last)
            if wait > 0:
                time.sleep(wait)
            self.last = time.time()
            try:
                r = self.client.request(method, url)
            except httpx.HTTPError as e:
                print(f"[{now()}]   eroare retea {url}: {e!r}", flush=True)
                time.sleep(5 * (attempt + 1))
                continue
            challenged = r.status_code in (403, 429) and ("cf-mitigated" in r.headers or r.status_code == 429)
            if challenged:
                self.challenges += 1
                pause = int(r.headers.get("retry-after", "0") or 0) or 60 * (attempt + 1)
                print(f"[{now()}]   verificare anti-bot ({r.status_code}) la {url}; astept {pause}s", flush=True)
                time.sleep(min(pause, 300))
                continue
            return r
        return None


def text_of(node) -> str:
    if node is None:
        return ""
    return re.sub(r"\s+", " ", node.text(separator=" ", strip=True)).strip()


def flatten_ld(obj, out: list):
    if isinstance(obj, list):
        for x in obj:
            flatten_ld(x, out)
    elif isinstance(obj, dict):
        if "@graph" in obj:
            flatten_ld(obj["@graph"], out)
            rest = {k: v for k, v in obj.items() if k != "@graph"}
            if "@type" in rest:
                out.append(rest)
        else:
            out.append(obj)


def parse_html(url: str, html: str) -> tuple[dict, list[dict]]:
    tree = HTMLParser(html)
    rec: dict = {}
    html_node = tree.css_first("html")
    rec["lang"] = html_node.attributes.get("lang") if html_node else None
    t = tree.css_first("head > title") or tree.css_first("title")
    rec["title"] = text_of(t) if t else None

    def meta(sel: str) -> str | None:
        n = tree.css_first(sel)
        return (n.attributes.get("content") or "").strip() if n else None

    rec["meta_description"] = meta('meta[name="description"]')
    rec["meta_robots"] = meta('meta[name="robots"]')
    can = tree.css('link[rel="canonical"]')
    rec["canonical"] = [urljoin(url, c.attributes.get("href") or "") for c in can]
    rec["hreflang"] = [{"lang": n.attributes.get("hreflang"), "href": n.attributes.get("href")}
                       for n in tree.css('link[rel="alternate"][hreflang]')]
    rec["og"] = {k: meta(f'meta[property="og:{k}"]') for k in ("title", "description", "image", "type", "url", "site_name", "locale")}
    rec["twitter_card"] = meta('meta[name="twitter:card"]')
    rec["viewport"] = meta('meta[name="viewport"]')

    # JSON-LD (inainte sa scoatem scripturile)
    ld_raw: list = []
    ld_err = 0
    for s in tree.css('script[type="application/ld+json"]'):
        txt = s.text() or ""
        try:
            flatten_ld(json.loads(txt), ld_raw)
        except Exception:
            ld_err += 1
    rec["jsonld_erori_parsare"] = ld_err
    rec["jsonld"] = ld_raw
    tipuri = set()
    for o in ld_raw:
        ty = o.get("@type", "?")
        tipuri.add(ty if isinstance(ty, str) else "/".join(map(str, ty)))
    rec["jsonld_tipuri"] = sorted(tipuri)

    # resurse (pentru viteza)
    scripts = tree.css("script[src]")
    rec["scripturi_externe"] = len(scripts)
    hosts: dict[str, int] = {}
    for s in scripts:
        h = urlsplit(urljoin(url, s.attributes.get("src") or "")).netloc
        hosts[h] = hosts.get(h, 0) + 1
    rec["scripturi_hosturi"] = hosts
    rec["scripturi_inline"] = len(tree.css("script:not([src])"))
    rec["stylesheets"] = len(tree.css('link[rel="stylesheet"]'))
    rec["iframes"] = len(tree.css("iframe"))
    rec["dom_noduri"] = len(tree.css("*"))

    # titluri
    rec["h1"] = [text_of(h) for h in tree.css("h1")]
    rec["headings"] = [[int(h.tag[1]), text_of(h)[:120]] for h in tree.css("h1,h2,h3,h4,h5,h6")]

    # linkuri (toata pagina), marcam zona
    main = tree.css_first("main") or tree.body
    links: list[dict] = []
    header_keys, footer_keys = set(), set()
    for zone, store in (("header", header_keys), ("footer", footer_keys)):
        for z in tree.css(zone):
            for a in z.css("a[href]"):
                store.add((a.attributes.get("href"), text_of(a)))
    for a in tree.css("a[href]"):
        href = a.attributes.get("href")
        tgt = norm(href, url)
        if not tgt:
            continue
        anchor = text_of(a)
        if not anchor:
            img = a.css_first("img[alt]")
            anchor = ("[img] " + (img.attributes.get("alt") or "")) if img else (a.attributes.get("aria-label") or a.attributes.get("title") or "")
        key = (href, text_of(a))
        zona = "footer" if key in footer_keys else "header" if key in header_keys else "continut"
        links.append({"tinta": tgt, "ancora": anchor[:150], "zona": zona,
                      "nofollow": "nofollow" in (a.attributes.get("rel") or "")})

    # imagini in <main>
    imgs = []
    if main is not None:
        for i, im in enumerate(main.css("img")):
            src = im.attributes.get("src") or im.attributes.get("data-src") or ""
            imgs.append({"src": urljoin(url, src)[:300] if src else "",
                         "alt": im.attributes.get("alt"),
                         "loading": im.attributes.get("loading"),
                         "fetchpriority": im.attributes.get("fetchpriority"),
                         "w": im.attributes.get("width"), "h": im.attributes.get("height"),
                         "srcset": bool(im.attributes.get("srcset")), "poz": i})
    rec["imagini"] = imgs

    # blocuri de text cunoscute in tema (Impact) - inainte de curatare
    blocks = {}
    for name, sel in (("prose", ".prose"), ("descriere_produs", ".product-info__description, .product-info .prose"),
                      ("acordeoane", ".accordion__content"), ("articol", "article .prose, .article .prose, .blog-post .prose"),
                      ("descriere_colectie", ".collection-header .prose, .collection__description, .page-header .prose")):
        nodes = tree.css(sel)
        blocks[name] = len(" ".join(text_of(n) for n in nodes).split()) if nodes else 0
    rec["blocuri_cuvinte"] = blocks

    # semnale de continut (pe <main>, fara scripturi)
    if main is not None:
        raw_main_html = main.html or ""
        for n in main.css("script,style,noscript,template,svg"):
            n.decompose()
        main_text = text_of(main)
    else:
        raw_main_html, main_text = "", ""
    rec["cuvinte_main"] = len(main_text.split())
    rec["text_hash"] = hashlib.sha1(main_text.lower().encode("utf-8")).hexdigest()[:16]
    rec["tabele_main"] = raw_main_html.count("<table")
    rec["details_main"] = raw_main_html.count("<details")
    low = main_text.lower()
    rec["semnale"] = {
        "ingrediente": bool(re.search(r"ingredient", low)),
        "administrare": bool(re.search(r"mod de (administrare|utilizare|folosire|preparare)|cum se (folose|administr)", low)),
        "valori_nutritionale": bool(re.search(r"valori nutri|informa[tț]ii nutri|valoare energetic|declara[tț]ie nutri", low)),
        "faq": bool(re.search(r"întrebări frecvente|intrebari frecvente", low)),
        "recenzii_widget": "jdgm" in raw_main_html,
        "livrare": bool(re.search(r"livrare", low)),
        "retur": bool(re.search(r"retur", low)),
        "surse": bool(re.search(r"\b(surse|referin[tț]e|bibliografie|studii)\b", low)),
        "linkuri_stiintifice": len(re.findall(r"pubmed\.ncbi|doi\.org|ncbi\.nlm\.nih|efsa\.europa", raw_main_html)),
        "autor": bool(re.search(r"scris de|autor|revizuit de|verificat de", low)),
        "actualizat": bool(re.search(r"actualizat|ultima actualizare", low)),
    }
    rec["text_main_esantion"] = main_text[:6000]
    return rec, links


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=None, help="folder de iesire (implicit date/AAAA-LL-ZZ)")
    ap.add_argument("--delay", type=float, default=1.0)
    ap.add_argument("--max", type=int, default=1500, help="numar maxim de URL-uri cerute")
    ap.add_argument("--max-variante", type=int, default=40, help="cate URL-uri de tip duplicat (produs-in-colectie, parametri, taguri) verificam")
    ap.add_argument("--externe", action="store_true", help="verifica si linkurile externe")
    ap.add_argument("--max-externe", type=int, default=500)
    args = ap.parse_args()

    root = Path(__file__).resolve().parent.parent
    out = Path(args.out) if args.out else root / "date" / dt.date.today().isoformat()
    out.mkdir(parents=True, exist_ok=True)
    f = Fetcher(args.delay)

    # 1. fisiere de baza
    robots_txt = ""
    for name in ("robots.txt", "llms.txt", "agents.md", "llms-full.txt"):
        r = f.get(f"{SITE}/{name}")
        status = r.status_code if r is not None else 0
        print(f"[{now()}] {status} /{name}", flush=True)
        if r is not None and r.status_code == 200:
            (out / name).write_text(r.text, encoding="utf-8")
            if name == "robots.txt":
                robots_txt = r.text
    robots = Robots(robots_txt)
    (out / "robots-grupuri.json").write_text(json.dumps(robots.groups, ensure_ascii=False, indent=1), encoding="utf-8")

    # 2. sitemap
    sm_urls: dict[str, dict] = {}
    todo_sm = [f"{SITE}/sitemap.xml"]
    seen_sm = set()
    sm_files = []
    while todo_sm:
        s = todo_sm.pop(0)
        if s in seen_sm:
            continue
        seen_sm.add(s)
        r = f.get(s)
        if r is None or r.status_code != 200:
            print(f"[{now()}] sitemap inaccesibil: {s}", flush=True)
            continue
        body = r.text
        locs = re.findall(r"<loc>\s*([^<]+?)\s*</loc>", body)
        if "<sitemapindex" in body:
            todo_sm += [x.replace("&amp;", "&") for x in locs]
            continue
        n = 0
        for block in re.findall(r"<url>(.*?)</url>", body, flags=re.S):
            m = re.search(r"<loc>\s*([^<]+?)\s*</loc>", block)
            if not m:
                continue
            u = norm(m.group(1).replace("&amp;", "&"))
            lm = re.search(r"<lastmod>([^<]+)</lastmod>", block)
            if u:
                sm_urls[u] = {"lastmod": lm.group(1) if lm else None, "sitemap": s.split("/")[-1].split("?")[0],
                              "imagini": len(re.findall(r"<image:loc>", block))}
                n += 1
        sm_files.append({"sitemap": s, "urluri": n})
        print(f"[{now()}] sitemap {s.split('/')[-1][:40]}: {n} URL-uri", flush=True)
    (out / "sitemap-urls.txt").write_text("\n".join(sorted(sm_urls)), encoding="utf-8")
    (out / "sitemap-fisiere.json").write_text(json.dumps(sm_files, indent=1), encoding="utf-8")

    # 3. crawl
    queue: deque[tuple[str, str]] = deque()
    queued: set[str] = set()

    def push(u: str, src: str):
        if u not in queued:
            queued.add(u)
            queue.append((u, src))

    push(SITE + "/", "start")
    for u in sorted(sm_urls):
        push(u, "sitemap")

    pages_f = (out / "pagini.jsonl").open("w", encoding="utf-8")
    links_f = (out / "linkuri.csv").open("w", encoding="utf-8", newline="")
    lw = csv.writer(links_f)
    lw.writerow(["sursa", "tinta", "ancora", "zona", "nofollow"])
    external: dict[str, list[str]] = {}
    blocked: dict[str, str] = {}
    variants_fetched = 0
    fetched = 0
    t0 = time.time()

    while queue and fetched < args.max:
        url, src = queue.popleft()
        p = urlsplit(url)
        ptype = page_type(url)
        is_variant = bool(p.query) or ptype in ("produs-in-colectie", "colectie-tag", "blog-tag")
        if p.query and re.fullmatch(r"page=\d+", p.query):
            is_variant = False  # paginarea o parcurgem integral
        if any(p.path.startswith(x) for x in SKIP_PREFIX):
            blocked[url] = "tranzactional/aplicatie (nu se urmareste)"
            continue
        if not robots.allowed(url):
            blocked[url] = "blocat in robots.txt"
            continue
        if re.search(r"\.(jpg|jpeg|png|webp|gif|svg|pdf|zip|mp4|css|js|ico|xml|json|atom|md|txt)$", p.path, re.I):
            r = f.get(url, "HEAD")
            rec = {"url": url, "tip": "fisier", "status": r.status_code if r is not None else 0,
                   "in_sitemap": url in sm_urls, "descoperit_din": src}
            pages_f.write(json.dumps(rec, ensure_ascii=False) + "\n")
            fetched += 1
            continue
        if is_variant:
            if variants_fetched >= args.max_variante:
                blocked[url] = "varianta/duplicat potential (esantion epuizat)"
                continue
            variants_fetched += 1

        chain = []
        cur = url
        r = None
        for _ in range(8):
            r = f.get(cur)
            if r is None:
                break
            if r.status_code in (301, 302, 303, 307, 308) and r.headers.get("location"):
                nxt = norm(r.headers["location"], cur)
                chain.append({"status": r.status_code, "de_la": cur, "la": nxt})
                if not nxt or nxt == cur or not is_internal(nxt):
                    cur = nxt or cur
                    r = None if (nxt and not is_internal(nxt)) else r
                    break
                cur = nxt
                continue
            break
        fetched += 1
        rec = {"url": url, "tip": ptype, "in_sitemap": url in sm_urls, "descoperit_din": src,
               "lastmod": (sm_urls.get(url) or {}).get("lastmod"),
               "sitemap_imagini": (sm_urls.get(url) or {}).get("imagini"),
               "redirecturi": chain, "url_final": cur,
               "status": r.status_code if r is not None else (chain[-1]["status"] if chain else 0)}
        if r is not None:
            rec["content_type"] = r.headers.get("content-type", "")
            rec["x_robots_tag"] = r.headers.get("x-robots-tag")
            rec["bytes"] = len(r.content)
            rec["timp_ms"] = int(r.elapsed.total_seconds() * 1000)
            rec["link_header"] = (r.headers.get("link") or "")[:300]
            if r.status_code == 200 and "html" in rec["content_type"] and is_internal(cur):
                try:
                    parsed, links = parse_html(cur, r.text)
                except Exception as e:  # nu oprim crawl-ul pentru o pagina stricata
                    parsed, links = {"eroare_parsare": repr(e)}, []
                rec.update(parsed)
                for l in links:
                    t = l["tinta"]
                    if is_internal(t):
                        lw.writerow([url, t, l["ancora"], l["zona"], int(l["nofollow"])])
                        if not chain:
                            push(t, url)
                    elif urlsplit(t).netloc.lower().endswith("." + HOST):
                        continue  # subdomenii proprii (cont client): nu sunt linkuri externe
                    else:
                        external.setdefault(t, [])
                        if len(external[t]) < 3:
                            external[t].append(url)
        pages_f.write(json.dumps(rec, ensure_ascii=False) + "\n")
        pages_f.flush()
        if fetched % 25 == 0:
            el = time.time() - t0
            print(f"[{now()}] {fetched} cerute, {len(queue)} in coada, {el/60:.1f} min, verificari anti-bot: {f.challenges}", flush=True)

    pages_f.close()
    links_f.close()
    (out / "neurmarite.json").write_text(json.dumps(blocked, ensure_ascii=False, indent=1), encoding="utf-8")
    rest = [u for u, _ in queue]
    (out / "coada-ramasa.txt").write_text("\n".join(rest), encoding="utf-8")

    # 4. linkuri externe
    with (out / "externe.csv").open("w", encoding="utf-8", newline="") as ef:
        ew = csv.writer(ef)
        ew.writerow(["url", "status", "exemple_surse"])
        for i, (u, srcs) in enumerate(sorted(external.items())):
            status = ""
            social = re.search(r"(facebook|instagram|tiktok|linkedin|x\.com|twitter|wa\.me|whatsapp|youtube|youtu\.be|google\.[a-z.]+/maps|g\.page|maps\.app|pinterest)", u)
            if args.externe and i < args.max_externe and not social:
                try:
                    rr = httpx.get(u, headers={"User-Agent": UA}, follow_redirects=True, timeout=20)
                    status = rr.status_code
                except Exception as e:
                    status = "eroare: " + type(e).__name__
                time.sleep(0.3)
            ew.writerow([u, status, " | ".join(srcs)])

    meta = {"data": dt.datetime.now().isoformat(timespec="seconds"), "cerute": fetched, "in_sitemap": len(sm_urls),
            "coada_ramasa": len(rest), "verificari_anti_bot": f.challenges, "durata_min": round((time.time() - t0) / 60, 1),
            "user_agent": UA, "delay": args.delay}
    (out / "crawl-meta.json").write_text(json.dumps(meta, indent=1), encoding="utf-8")
    print(f"[{now()}] GATA: {json.dumps(meta)}", flush=True)


if __name__ == "__main__":
    sys.exit(main())
