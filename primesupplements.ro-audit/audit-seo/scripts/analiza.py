#!/usr/bin/env python3
"""Analiza crawl-ului: gaseste problemele si scrie rezumatul lunar.

Citeste date/AAAA-LL-ZZ/pagini.jsonl + linkuri.csv (scrise de crawl.py) si scrie in acelasi folder:
  rezumat-crawl.json     - toate cifrele (se compara luna de luna cu compara.py)
  rezumat-crawl.md       - aceleasi cifre, de citit
  probleme-auto.csv      - o linie per tip de problema (categorie, URL-uri exemplu, dovada, impact, efort, solutie)
  probleme-pe-url.csv    - o linie per (problema, URL afectat)
Apoi uneste probleme-auto.csv cu scripts/probleme-manuale.csv (constatarile care nu ies din crawl)
in ../PROBLEME.csv (doar daca folderul analizat este cel mai recent).

Rulare:  uv run --no-project python scripts/analiza.py [date/2026-12-09]
"""
from __future__ import annotations

import csv
import json
import re
import statistics
import sys
from collections import Counter, defaultdict, deque
from pathlib import Path
from urllib.parse import unquote, urlsplit

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://primesupplements.ro"

# cod -> (categorie, descriere, impact, efort, solutie)
CATALOG = {
    "status_4xx_sitemap": ("Tehnic", "URL din sitemap care nu raspunde 200", "mare", "mic", "Republica pagina sau scoate-o (Shopify scoate singur paginile sterse; verifica de ce apare)."),
    "link_intern_404": ("Tehnic", "Link intern catre o pagina care da 404/410", "mare", "mic", "Corecteaza linkul in pagina-sursa sau creeaza redirect 301 (Shopify > Navigare > Redirectionari URL)."),
    "link_intern_redirect": ("Tehnic", "Link intern care trece printr-un redirect", "mic", "mic", "Schimba linkul din pagina-sursa direct catre adresa finala."),
    "lant_redirect": ("Tehnic", "Lant de redirecturi (2 sau mai multe salturi)", "mediu", "mic", "Fa redirectul intr-un singur salt catre adresa finala."),
    "noindex_in_sitemap": ("Tehnic", "Pagina noindex prezenta in sitemap", "mediu", "mic", "Scoate noindex sau accepta ca pagina nu se indexeaza (semnal contradictoriu)."),
    "canonical_lipsa": ("Tehnic", "Pagina fara link canonical", "mediu", "mic", "Adauga <link rel=canonical> in tema (theme.liquid)."),
    "canonical_multiplu": ("Tehnic", "Mai multe link-uri canonical in aceeasi pagina", "mare", "mic", "Pastreaza unul singur (de obicei o aplicatie adauga al doilea)."),
    "canonical_alt_url": ("Tehnic", "Pagina din sitemap cu canonical catre alt URL", "mediu", "mic", "Verifica daca e intentionat; altfel sitemapul si canonicalul se contrazic."),
    "duplicat_produs_in_colectie": ("Tehnic", "Linkuri interne catre /collections/x/products/y (dublura a /products/y)", "mediu", "mic", "In tema, in cardurile de produs foloseste product.url fara 'within: collection'."),
    "varianta_fara_canonical_corect": ("Tehnic", "URL-varianta (parametri, tag, produs-in-colectie) care nu are canonical catre pagina de baza", "mediu", "mediu", "Seteaza canonical catre pagina de baza sau noindex pe variante."),
    "title_lipsa": ("On-page", "Pagina fara <title>", "mare", "mic", "Completeaza titlul SEO in Shopify."),
    "title_duplicat": ("On-page", "Acelasi <title> pe mai multe pagini", "mediu", "mic", "Scrie un titlu unic pentru fiecare pagina (aroma, gramaj, tip)."),
    "title_lung": ("On-page", "<title> peste 60 de caractere (se taie in Google)", "mic", "mic", "Scurteaza sub ~60 de caractere, cu cuvantul-cheie la inceput."),
    "title_scurt": ("On-page", "<title> sub 25 de caractere", "mic", "mic", "Adauga tipul produsului / beneficiul / marca."),
    "meta_lipsa": ("On-page", "Pagina fara meta description", "mediu", "mic", "Scrie o descriere de 120-155 de caractere cu beneficiu + indemn."),
    "meta_duplicat": ("On-page", "Aceeasi meta description pe mai multe pagini", "mic", "mic", "Scrie descrieri unice."),
    "meta_lunga": ("On-page", "Meta description peste 160 de caractere", "mic", "mic", "Scurteaza la 120-155 de caractere."),
    "meta_scurta": ("On-page", "Meta description sub 70 de caractere", "mic", "mic", "Extinde la 120-155 de caractere."),
    "h1_lipsa": ("On-page", "Pagina fara H1", "mediu", "mic", "Adauga un H1 unic (in sablonul temei)."),
    "h1_multiplu": ("On-page", "Mai multe H1 in aceeasi pagina", "mic", "mic", "Pastreaza un singur H1; restul devin H2."),
    "heading_salt": ("On-page", "Structura de titluri cu salturi (ex. H2 -> H4)", "mic", "mic", "Corecteaza ierarhia titlurilor in sablon/continut."),
    "img_alt_lipsa": ("Imagini", "Imagini fara atribut alt (in continutul paginii)", "mediu", "mic", "Completeaza textul alternativ in Shopify (Fisiere / media produs)."),
    "img_fara_dimensiuni": ("Imagini", "Imagini fara width/height (risc de CLS)", "mic", "mic", "Adauga width si height in sablon (image_tag le pune automat)."),
    "img_fara_lazy": ("Imagini", "Imagini de sub prima parte a ecranului fara loading=lazy", "mic", "mic", "Adauga loading=lazy la imaginile care nu sunt in primul ecran."),
    "continut_subtire_produs": ("Continut", "Produs cu descriere scurta (sub 120 de cuvinte)", "mediu", "mediu", "Completeaza descrierea: ce este, pentru cine, ingrediente, mod de administrare, intrebari frecvente."),
    "continut_subtire_articol": ("Continut", "Articol sub 500 de cuvinte", "mic", "mediu", "Extinde sau uneste cu un articol inrudit."),
    "continut_duplicat": ("Continut", "Pagini cu text aproape identic (peste 85% asemanare)", "mediu", "mediu", "Diferentiaza textele (aroma/gramaj) sau uneste paginile."),
    "produs_fara_tabel_nutritional": ("Continut", "Produs alimentar fara valori nutritionale ca text", "mediu", "mediu", "Adauga tabelul nutritional ca text HTML, nu doar in poza etichetei."),
    "produs_fara_faq": ("Continut", "Produs fara sectiune de intrebari frecvente", "mic", "mediu", "Adauga 3-5 intrebari reale (metafield faq_produs)."),
    "produs_fara_recenzii_schema": ("Date structurate", "Produs fara aggregateRating in schema (fara stele in Google)", "mediu", "mare", "Strange recenzii reale (flux Judge.me); schema apare automat cand exista recenzii."),
    "schema_product_lipsa": ("Date structurate", "Pagina de produs fara schema Product", "mare", "mic", "Verifica snippetul schema-product din tema."),
    "schema_product_camp_lipsa": ("Date structurate", "Schema Product fara un camp recomandat", "mediu", "mic", "Completeaza campul (GTIN/SKU in Shopify; restul in snippetul de schema)."),
    "schema_article_lipsa": ("Date structurate", "Articol fara schema Article/BlogPosting", "mediu", "mic", "Verifica snippetul schema-article din tema."),
    "schema_article_camp_lipsa": ("Date structurate", "Schema Article fara un camp recomandat", "mic", "mic", "Completeaza campul in snippetul de schema."),
    "schema_breadcrumb_lipsa": ("Date structurate", "Pagina fara BreadcrumbList", "mic", "mic", "Adauga BreadcrumbList in sablonul respectiv."),
    "schema_eroare_json": ("Date structurate", "Bloc JSON-LD care nu se poate citi (JSON invalid)", "mare", "mic", "Corecteaza JSON-ul (de obicei ghilimele/virgule din text neescapat)."),
    "orfana": ("Linking intern", "Pagina din sitemap fara niciun link intern catre ea", "mediu", "mic", "Leag-o din colectie, hub de ghid sau articole inrudite."),
    "adancime_mare": ("Linking intern", "Pagina la mai mult de 3 clickuri de homepage", "mic", "mediu", "Adauga linkuri din hub-uri / colectii / articole populare."),
    "putine_linkuri_in_continut": ("Linking intern", "Pagina importanta cu foarte putine linkuri din continut (0-1)", "mediu", "mic", "Adauga linkuri contextuale din articole si ghiduri."),
    "articol_fara_link_produs": ("Linking intern", "Articol fara niciun link catre un produs sau o colectie", "mediu", "mic", "Adauga 1-3 linkuri contextuale catre produsul/colectia relevanta."),
    "ancora_generica": ("Linking intern", "Linkuri interne cu text generic (aici, click, vezi)", "mic", "mic", "Foloseste ancore descriptive (numele produsului/temei)."),
    "og_lipsa": ("On-page", "Pagina fara og:image / og:title", "mic", "mic", "Completeaza imaginea de partajare (Shopify > Preferinte / imagine reprezentativa)."),
    "lang_gresit": ("Tehnic", "Atribut lang diferit de ro", "mediu", "mic", "Seteaza lang=ro in theme.liquid."),
    "articol_fara_autor": ("E-E-A-T", "Articol fara autor vizibil", "mediu", "mic", "Afiseaza autorul cu link catre pagina de autor."),
    "articol_fara_surse": ("E-E-A-T", "Articol fara nicio sursa stiintifica legata (PubMed/DOI/EFSA)", "mediu", "mediu", "Adauga 2-5 surse verificate la final (lista din blog-automation/SURSE-PUBMED.md)."),
    "link_extern_rupt": ("Tehnic", "Link extern care nu raspunde (4xx/5xx/eroare)", "mic", "mic", "Inlocuieste sau scoate linkul."),
    "continut_repetat_in_pagina": ("Continut", "Acelasi bloc de continut apare de doua ori in HTML-ul paginii (titluri H2/H3 lungi repetate)", "mediu", "mediu", "In sablonul de produs afiseaza descrierea o singura data (acum apare si in acordeon, si in sectiunea de pagina vizuala); scade HTML-ul si elimina textul dublat."),
    "html_greu": ("Viteza", "HTML mare (peste 500 KB)", "mic", "mare", "Redu markupul repetat (meniuri, carduri), scripturile inline si JSON-ul aplicatiilor."),
}

GENERIC_ANCHORS = {"aici", "click aici", "click", "vezi", "vezi mai mult", "citește mai mult", "citeste mai mult", "detalii", "link", "mai mult", "află mai multe", "afla mai multe", "vezi aici"}
FOOD_HINT = re.compile(r"protein|whey|gainer|crem[ăa]-de-orez|crema-de-orez|baton|unt-de|izolat|cluster|eaa|bcaa|amino|pre-workout|creatin", re.I)
CLOTHES_HINT = re.compile(r"tricou|hanorac|pantalon|colant|maiou|sort|bustier|geaca|jacheta|sapca|trening|bluza|top-|rucsac|geanta|shaker|curea|manusi|sosete|leggings|stringer|t-shirt|hoodie|jogger|mnx", re.I)


def load(folder: Path):
    pages = [json.loads(l) for l in (folder / "pagini.jsonl").read_text(encoding="utf-8").splitlines() if l.strip()]
    edges = []
    with (folder / "linkuri.csv").open(encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            edges.append(row)
    return pages, edges


def shingles(text: str, k: int = 6) -> set:
    w = re.findall(r"\w+", text.lower())
    return {hash(" ".join(w[i:i + k])) for i in range(0, max(0, len(w) - k + 1), 2)}


def main() -> int:
    folder = Path(sys.argv[1]) if len(sys.argv) > 1 else sorted((ROOT / "date").iterdir())[-1]
    if not folder.is_absolute():
        folder = (Path.cwd() / folder).resolve()
    pages, edges = load(folder)
    by_url = {p["url"]: p for p in pages}
    html = [p for p in pages if p.get("status") == 200 and "title" in p and not p.get("redirecturi")]
    base = [p for p in html if p["tip"] in ("home", "produs", "colectie", "articol", "blog", "pagina", "politica") and "?" not in p["url"]]
    issues: dict[str, list[tuple[str, str]]] = defaultdict(list)  # cod -> [(url, dovada)]

    def add(code: str, url: str, ev: str = ""):
        issues[code].append((url, ev))

    S: dict = {"folder": folder.name, "url_cerute": len(pages), "pagini_html_200": len(html)}
    S["pe_tip"] = dict(Counter(p["tip"] for p in html))
    S["status"] = dict(Counter(str(p.get("status")) for p in pages))
    S["in_sitemap"] = sum(1 for p in pages if p.get("in_sitemap"))

    # ---- status / redirecturi
    for p in pages:
        st = p.get("status") or 0
        if p.get("in_sitemap") and (st != 200 or p.get("redirecturi")):
            add("status_4xx_sitemap", p["url"], f"status {st}, redirecturi {len(p.get('redirecturi') or [])}")
        if len(p.get("redirecturi") or []) >= 2:
            add("lant_redirect", p["url"], " -> ".join([p["url"]] + [str(c["la"]) for c in p["redirecturi"]]))
    src_by_target = defaultdict(set)
    anchors_by_target = defaultdict(Counter)
    content_in = defaultdict(set)
    for e in edges:
        if e["sursa"] != e["tinta"]:
            src_by_target[e["tinta"]].add(e["sursa"])
            if e["zona"] == "continut":
                content_in[e["tinta"]].add(e["sursa"])
        anchors_by_target[e["tinta"]][e["ancora"].strip().lower()] += 1
    for t, srcs in src_by_target.items():
        p = by_url.get(t)
        if not p:
            continue
        st = p.get("status") or 0
        ex = ", ".join(sorted(srcs)[:3])
        if st in (404, 410) or st == 0:
            add("link_intern_404", t, f"status {st}; legat din {len(srcs)} pagini, ex.: {ex}")
        elif p.get("redirecturi") and "/customer_authentication" not in t:
            add("link_intern_redirect", t, f"-> {p.get('url_final')}; legat din {len(srcs)} pagini, ex.: {ex}")
    S["linkuri_interne"] = len(edges)

    # ---- variante / duplicate Shopify
    pic = [e for e in edges if re.match(r"^/collections/[^/]+/products/", urlsplit(e["tinta"]).path)]
    S["linkuri_catre_produs_in_colectie"] = len(pic)
    if pic:
        c = Counter(e["sursa"] for e in pic)
        for src, n in c.most_common(15):
            add("duplicat_produs_in_colectie", src, f"{n} linkuri de tip /collections/x/products/y")
    for p in html:
        if p["tip"] in ("produs-in-colectie", "colectie-tag", "blog-tag") or ("?" in p["url"] and not re.search(r"\?page=\d+$", p["url"])):
            can = (p.get("canonical") or [""])[0]
            robots = (p.get("meta_robots") or "").lower()
            basepath = re.sub(r"^/collections/[^/]+(/products/)", r"\1", urlsplit(p["url"]).path)
            ok = (urlsplit(can).path == basepath and "?" not in can) or "noindex" in robots or urlsplit(can).path != urlsplit(p["url"]).path
            if not ok:
                add("varianta_fara_canonical_corect", p["url"], f"canonical={can or 'lipsa'}; robots={robots or '-'}")

    # ---- indexabilitate, title, meta, H1
    titles, metas = defaultdict(list), defaultdict(list)
    for p in base:
        u = p["url"]
        robots = ((p.get("meta_robots") or "") + " " + (p.get("x_robots_tag") or "")).lower()
        noindex = "noindex" in robots
        p["_noindex"] = noindex
        can = p.get("canonical") or []
        if noindex and p.get("in_sitemap"):
            add("noindex_in_sitemap", u, robots.strip())
        if not can:
            add("canonical_lipsa", u)
        elif len(set(can)) > 1:
            add("canonical_multiplu", u, " | ".join(can))
        elif p.get("in_sitemap") and unquote(can[0]).lower().rstrip("/") != unquote(u).lower().rstrip("/"):
            add("canonical_alt_url", u, f"canonical={can[0]}")
        if (p.get("lang") or "").lower() not in ("ro", "ro-ro"):
            add("lang_gresit", u, f"lang={p.get('lang')}")
        if noindex:
            continue
        t = (p.get("title") or "").strip()
        d = (p.get("meta_description") or "").strip()
        if not t:
            add("title_lipsa", u)
        else:
            titles[t.lower()].append(u)
            if len(t) > 60:
                add("title_lung", u, f"{len(t)} car.: {t}")
            elif len(t) < 25:
                add("title_scurt", u, f"{len(t)} car.: {t}")
        if not d:
            add("meta_lipsa", u)
        else:
            metas[d.lower()].append(u)
            if len(d) > 160:
                add("meta_lunga", u, f"{len(d)} car.")
            elif len(d) < 70:
                add("meta_scurta", u, f"{len(d)} car.: {d}")
        h1 = [h for h in (p.get("h1") or []) if h]
        if not h1:
            add("h1_lipsa", u)
        elif len(h1) > 1:
            add("h1_multiplu", u, " | ".join(h1)[:200])
        prev = 0
        for lvl, txt in p.get("headings") or []:
            if prev and lvl > prev + 1:
                add("heading_salt", u, f"H{prev} -> H{lvl}: {txt[:60]}")
                break
            prev = lvl
        og = p.get("og") or {}
        if not og.get("image") or not og.get("title"):
            add("og_lipsa", u, f"og:image={'da' if og.get('image') else 'NU'}, og:title={'da' if og.get('title') else 'NU'}")
        if (p.get("bytes") or 0) > 500_000:
            add("html_greu", u, f"{p['bytes']//1024} KB HTML")
    for t, us in titles.items():
        if len(us) > 1:
            for u in us:
                add("title_duplicat", u, f"«{t[:80]}» pe {len(us)} pagini")
    for d, us in metas.items():
        if len(us) > 1:
            for u in us:
                add("meta_duplicat", u, f"«{d[:80]}…» pe {len(us)} pagini")
    idx = [p for p in base if not p.get("_noindex")]
    S["indexabile"] = len(idx)
    S["noindex"] = len(base) - len(idx)
    S["title_len_mediana"] = statistics.median([len(p.get("title") or "") for p in idx]) if idx else 0
    S["hreflang_pagini"] = sum(1 for p in base if p.get("hreflang"))

    # ---- imagini
    tot_img = alt_none = alt_empty = nodim = nolazy = 0
    fmt = Counter()
    for p in idx:
        miss = 0
        nd = nl = 0
        for im in p.get("imagini") or []:
            tot_img += 1
            ext = re.search(r"\.(jpe?g|png|webp|gif|svg|avif)(\?|$)", im.get("src") or "", re.I)
            fmt[(ext.group(1).lower() if ext else "alt")] += 1
            if im.get("alt") is None:
                alt_none += 1
                miss += 1
            elif not im["alt"].strip():
                alt_empty += 1
            if not (im.get("w") and im.get("h")):
                nodim += 1
                nd += 1
            if im.get("poz", 0) > 3 and (im.get("loading") or "") != "lazy":
                nolazy += 1
                nl += 1
        if miss:
            add("img_alt_lipsa", p["url"], f"{miss} imagini fara alt")
        if nd >= 3:
            add("img_fara_dimensiuni", p["url"], f"{nd} imagini fara width/height")
        if nl >= 5:
            add("img_fara_lazy", p["url"], f"{nl} imagini fara lazy dupa primele 4")
    S["imagini"] = {"total_in_main": tot_img, "alt_lipsa": alt_none, "alt_gol": alt_empty, "fara_dimensiuni": nodim,
                    "fara_lazy_sub_fold": nolazy, "formate_dupa_extensie": dict(fmt)}

    # ---- continut
    prods = [p for p in idx if p["tip"] == "produs"]
    arts = [p for p in idx if p["tip"] == "articol"]
    cols = [p for p in idx if p["tip"] == "colectie"]
    out_links = defaultdict(list)
    for e in edges:
        if e["zona"] == "continut":
            out_links[e["sursa"]].append(e["tinta"])

    def dw(p):
        b = p.get("blocuri_cuvinte") or {}
        return max(b.get("descriere_produs", 0), b.get("acordeoane", 0), b.get("prose", 0))

    sig = Counter()
    for p in prods:
        w = dw(p)
        p["_dw"] = w
        s = p.get("semnale") or {}
        for k, v in s.items():
            if v:
                sig[k] += 1
        handle = urlsplit(p["url"]).path
        clothes = bool(CLOTHES_HINT.search(handle))
        if w < 120:
            add("continut_subtire_produs", p["url"], f"{w} cuvinte in descriere")
        if not s.get("faq"):
            add("produs_fara_faq", p["url"])
        heads = [t.lower() for _, t in (p.get("headings") or [])]
        has_nutri = s.get("valori_nutritionale") or p.get("tabele_main") or any(re.search(r"cantit[aă][tț]i declarate|valori nutri|informa[tț]ii nutri", h) for h in heads)
        p["_nutri"] = bool(has_nutri)
        long_heads = Counter(t for lvl, t in (p.get("headings") or []) if lvl in (2, 3) and len(t) > 30)
        rep = [t for t, n in long_heads.items() if n > 1]
        if rep:
            add("continut_repetat_in_pagina", p["url"], f"{len(rep)} titluri repetate, ex.: «{rep[0][:70]}»; {p.get('cuvinte_main')} cuvinte in <main>, {(p.get('bytes') or 0)//1024} KB HTML")
        if not clothes and FOOD_HINT.search(handle) and not has_nutri:
            add("produs_fara_tabel_nutritional", p["url"], "nici text «valori nutritionale», nici <table> in pagina")
    S["produse"] = {"total": len(prods), "descriere_cuvinte_mediana": statistics.median([p["_dw"] for p in prods]) if prods else 0,
                    "cu_semnal": dict(sig), "cu_tabel_html": sum(1 for p in prods if p.get("tabele_main")),
                    "cu_valori_sau_cantitati_declarate": sum(1 for p in prods if p.get("_nutri"))}
    asig = Counter()
    for p in arts:
        s = p.get("semnale") or {}
        w = p.get("cuvinte_main") or 0
        if w < 500:
            add("continut_subtire_articol", p["url"], f"{w} cuvinte in <main>")
        if not s.get("linkuri_stiintifice"):
            add("articol_fara_surse", p["url"])
        else:
            asig["cu_surse_stiintifice"] += 1
        outs = out_links.get(p["url"], [])
        if not any("/products/" in o or "/collections/" in o for o in outs):
            add("articol_fara_link_produs", p["url"])
        else:
            asig["cu_link_produs_sau_colectie"] += 1
        if s.get("faq"):
            asig["cu_faq"] += 1
        if s.get("actualizat"):
            asig["cu_data_actualizare"] += 1
    S["articole"] = {"total": len(arts), "cuvinte_mediana": statistics.median([p.get("cuvinte_main") or 0 for p in arts]) if arts else 0, **asig,
                     "lastmod_pe_an_luna": dict(sorted(Counter((p.get("lastmod") or "?")[:7] for p in arts).items()))}
    S["colectii"] = {"total": len(cols), "cuvinte_main": {urlsplit(p["url"]).path: p.get("cuvinte_main") for p in cols},
                     "cuvinte_prose": {urlsplit(p["url"]).path: (p.get("blocuri_cuvinte") or {}).get("prose") for p in cols}}

    # duplicate aproape identice (pe tip)
    for group in (prods, arts, cols):
        sh = [(p["url"], shingles(p.get("text_main_esantion") or "")) for p in group]
        seen_pairs = 0
        for i in range(len(sh)):
            for j in range(i + 1, len(sh)):
                a, b = sh[i][1], sh[j][1]
                if len(a) < 40 or len(b) < 40:
                    continue
                jac = len(a & b) / len(a | b)
                if jac >= 0.85:
                    add("continut_duplicat", sh[i][0], f"{int(jac*100)}% asemanare cu {sh[j][0]}")
                    seen_pairs += 1
        S.setdefault("perechi_aproape_duplicate", {})[group[0]["tip"] if group else "-"] = seen_pairs

    # ---- linking intern
    graph = defaultdict(set)
    for e in edges:
        graph[e["sursa"]].add(e["tinta"])
    depth = {SITE + "/": 0}
    dq = deque([SITE + "/"])
    while dq:
        u = dq.popleft()
        for v in graph.get(u, ()):
            if v not in depth and v in by_url:
                depth[v] = depth[u] + 1
                dq.append(v)
    dd = Counter()
    for p in idx:
        u = p["url"]
        n_in = len(src_by_target.get(u, ()))
        d = depth.get(u)
        dd[str(d) if d is not None else "neatins"] += 1
        if p.get("in_sitemap") and n_in == 0 and p["tip"] != "home":
            add("orfana", u, "0 linkuri interne gasite")
        elif d is not None and d > 3:
            add("adancime_mare", u, f"{d} clickuri de la homepage")
        if p["tip"] in ("produs", "colectie") and n_in > 0 and len(content_in.get(u, ())) <= 1:
            add("putine_linkuri_in_continut", u, f"{len(content_in.get(u, ()))} pagini o leaga din continut ({n_in} in total, cu meniu/footer)")
    S["adancime_click"] = dict(sorted(dd.items()))
    gen = Counter()
    for e in edges:
        if e["zona"] == "continut" and e["ancora"].strip().lower() in GENERIC_ANCHORS:
            gen[e["sursa"]] += 1
    for u, n in gen.most_common(40):
        add("ancora_generica", u, f"{n} linkuri cu text generic")
    S["ancore_generice_total"] = sum(gen.values())
    key_pages = [SITE + x for x in ("/collections/pudra-proteica", "/collections/creatina", "/collections/suplimente-pre-workout", "/collections/aminoacizi",
                                    "/collections/vitamine-si-minerale", "/collections/crema-de-orez", "/collections/haine-mnx")]
    S["ancore_pagini_cheie"] = {urlsplit(k).path: {"pagini_care_leaga": len(src_by_target.get(k, ())), "din_continut": len(content_in.get(k, ())),
                                                   "top_ancore": anchors_by_target.get(k, Counter()).most_common(6)} for k in key_pages}

    # ---- date structurate
    tcount = Counter()
    by_type_cov = defaultdict(Counter)
    pf = Counter()
    af = Counter()
    for p in idx:
        types = set()
        for o in p.get("jsonld") or []:
            ty = o.get("@type")
            for t in (ty if isinstance(ty, list) else [ty]):
                types.add(str(t))
        for t in types:
            tcount[t] += 1
            by_type_cov[p["tip"]][t] += 1
        if p.get("jsonld_erori_parsare"):
            add("schema_eroare_json", p["url"], f"{p['jsonld_erori_parsare']} bloc(uri) invalide")
        if p["tip"] in ("produs", "articol", "colectie", "pagina") and "BreadcrumbList" not in types:
            add("schema_breadcrumb_lipsa", p["url"], f"tip pagina: {p['tip']}")
        if p["tip"] == "produs":
            prod = next((o for o in p["jsonld"] if "Product" in (o.get("@type") if isinstance(o.get("@type"), list) else [o.get("@type")]) or o.get("@type") == "ProductGroup"), None)
            if not prod:
                add("schema_product_lipsa", p["url"])
                continue
            offers = prod.get("offers") or (prod.get("hasVariant") or [{}])[0].get("offers") if isinstance(prod.get("hasVariant"), list) and not prod.get("offers") else prod.get("offers")
            off = offers[0] if isinstance(offers, list) and offers else (offers or {})
            all_off = offers if isinstance(offers, list) else [offers or {}]
            if isinstance(off, dict) and off.get("@type") == "AggregateOffer" and isinstance(off.get("offers"), list) and off["offers"]:
                off = {**off["offers"][0], **{k: v for k, v in off.items() if k != "offers"}}
            src = prod if prod.get("@type") != "ProductGroup" else {**(prod.get("hasVariant") or [{}])[0], **{k: v for k, v in prod.items() if k not in ("hasVariant", "@type")}}
            checks = {
                "name": src.get("name"), "image": src.get("image"), "description": src.get("description"), "brand": src.get("brand"),
                "sku": src.get("sku") or any(isinstance(x, dict) and x.get("sku") for x in all_off),
                "gtin": any(isinstance(x, dict) and (x.get("gtin") or x.get("gtin13") or x.get("gtin8") or x.get("gtin12") or x.get("gtin14")) for x in [src] + all_off),
                "offers.price": isinstance(off, dict) and (off.get("price") or off.get("lowPrice") or (off.get("priceSpecification") or {}).get("price") if isinstance(off.get("priceSpecification"), dict) else isinstance(off, dict) and (off.get("price") or off.get("lowPrice"))),
                "offers.priceCurrency": isinstance(off, dict) and (off.get("priceCurrency") or (isinstance(off.get("priceSpecification"), dict) and off["priceSpecification"].get("priceCurrency"))),
                "offers.availability": isinstance(off, dict) and off.get("availability"),
                "offers.shippingDetails": isinstance(off, dict) and off.get("shippingDetails"),
                "offers.hasMerchantReturnPolicy": isinstance(off, dict) and off.get("hasMerchantReturnPolicy"),
                "aggregateRating": src.get("aggregateRating") or prod.get("aggregateRating"),
            }
            for k, v in checks.items():
                if v:
                    pf[k] += 1
                elif k == "aggregateRating":
                    add("produs_fara_recenzii_schema", p["url"])
                else:
                    add("schema_product_camp_lipsa", p["url"], f"lipseste {k}")
        if p["tip"] == "articol":
            art = next((o for o in p["jsonld"] if str(o.get("@type")) in ("Article", "BlogPosting", "NewsArticle")), None)
            if not art:
                add("schema_article_lipsa", p["url"])
                continue
            au = art.get("author")
            au = au[0] if isinstance(au, list) and au else au
            checks = {"headline": art.get("headline"), "image": art.get("image"), "datePublished": art.get("datePublished"),
                      "dateModified": art.get("dateModified"), "author.name": isinstance(au, dict) and au.get("name"),
                      "author.url": isinstance(au, dict) and (au.get("url") or au.get("@id")), "publisher": art.get("publisher")}
            for k, v in checks.items():
                if v:
                    af[k] += 1
                else:
                    add("schema_article_camp_lipsa", p["url"], f"lipseste {k}")
    S["schema"] = {"tipuri_pe_site": dict(tcount.most_common()), "acoperire_pe_tip_pagina": {k: dict(v) for k, v in by_type_cov.items()},
                   "product_campuri_prezente": dict(pf), "article_campuri_prezente": dict(af)}

    # ---- externe
    ext_file = folder / "externe.csv"
    if ext_file.exists():
        with ext_file.open(encoding="utf-8", newline="") as f:
            rows = list(csv.DictReader(f))
        S["linkuri_externe_unice"] = len(rows)
        S["domenii_externe_top"] = Counter(urlsplit(r["url"]).netloc for r in rows).most_common(25)
        for r in rows:
            st = r["status"]
            if st and (st.startswith("eroare") or (st.isdigit() and int(st) in (404, 410, 500, 502, 503))):
                add("link_extern_rupt", r["url"], f"status {st}; in: {r['exemple_surse'][:200]}")

    # ---- resurse (viteza, din HTML)
    hosts = Counter()
    for p in idx:
        for h, n in (p.get("scripturi_hosturi") or {}).items():
            hosts[h] += n
    S["html"] = {"kb_mediana": int(statistics.median([(p.get("bytes") or 0) / 1024 for p in idx])) if idx else 0,
                 "timp_raspuns_ms_mediana": int(statistics.median([p.get("timp_ms") or 0 for p in idx])) if idx else 0,
                 "scripturi_externe_mediana": statistics.median([p.get("scripturi_externe") or 0 for p in idx]) if idx else 0,
                 "scripturi_inline_mediana": statistics.median([p.get("scripturi_inline") or 0 for p in idx]) if idx else 0,
                 "dom_noduri_mediana": statistics.median([p.get("dom_noduri") or 0 for p in idx]) if idx else 0,
                 "hosturi_scripturi": hosts.most_common(20)}

    S["probleme"] = {k: len(v) for k, v in sorted(issues.items(), key=lambda kv: -len(kv[1]))}
    (folder / "rezumat-crawl.json").write_text(json.dumps(S, ensure_ascii=False, indent=1), encoding="utf-8")

    # ---- CSV-uri
    with (folder / "probleme-pe-url.csv").open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["cod", "categorie", "url", "dovada"])
        for code, lst in issues.items():
            for u, ev in lst:
                w.writerow([code, CATALOG[code][0], u, ev])
    auto_rows = []
    for code, lst in sorted(issues.items(), key=lambda kv: -len(kv[1])):
        cat, desc, imp, eff, sol = CATALOG[code]
        ex = "; ".join(u for u, _ in lst[:4])
        exemple = " | ".join(f"{e}" for _, e in lst[:3] if e)
        ev = f"{len(lst)} URL-uri gasite in crawl" + (f". Ex.: {exemple}" if exemple else "; lista completa in probleme-pe-url.csv")
        auto_rows.append([cat, ex, desc, ev[:600], imp, eff, sol, code, len(lst), "crawl " + folder.name])
    header = ["categorie", "URL", "descriere", "dovada", "impact", "efort", "solutie", "cod", "nr_url_afectate", "sursa"]
    with (folder / "probleme-auto.csv").open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(header)
        w.writerows(auto_rows)
    manual = ROOT / "scripts" / "probleme-manuale.csv"
    latest = sorted(d for d in (ROOT / "date").iterdir() if d.is_dir())[-1]
    if latest.resolve() == folder.resolve():
        rows = []
        if manual.exists():
            with manual.open(encoding="utf-8-sig", newline="") as f:
                rd = csv.reader(f)
                next(rd, None)
                rows = [r + [""] * (len(header) - len(r)) for r in rd if r]
        order = {"mare": 0, "mediu": 1, "mic": 2}
        allrows = sorted(rows + auto_rows, key=lambda r: (order.get(r[4], 3), order.get(r[5], 3)))
        with (ROOT / "PROBLEME.csv").open("w", encoding="utf-8-sig", newline="") as f:
            w = csv.writer(f)
            w.writerow(header)
            w.writerows(allrows)

    # ---- md
    L = [f"# Rezumat crawl {folder.name}", "", f"- URL-uri cerute: {S['url_cerute']} (din sitemap: {S['in_sitemap']}); pagini HTML 200: {S['pagini_html_200']}; indexabile: {S['indexabile']}; noindex: {S['noindex']}",
         f"- Pe tip: {S['pe_tip']}", f"- Coduri de status: {S['status']}", f"- Adâncime de click: {S['adancime_click']}",
         f"- HTML: {S['html']['kb_mediana']} KB mediană, {S['html']['scripturi_externe_mediana']} scripturi externe + {S['html']['scripturi_inline_mediana']} inline, DOM {S['html']['dom_noduri_mediana']} noduri",
         f"- Imagini: {S['imagini']}", f"- Produse: {S['produse']}", f"- Articole: {S['articole']}", "", "## Probleme găsite (număr de URL-uri)", "", "| Cod | Categorie | Nr. | Impact | Efort |", "|---|---|---|---|---|"]
    for code, n in S["probleme"].items():
        c = CATALOG[code]
        L.append(f"| {code} | {c[0]} | {n} | {c[2]} | {c[3]} |")
    L += ["", "## Date structurate", "", f"- Tipuri: {S['schema']['tipuri_pe_site']}", f"- Product, câmpuri prezente (din {len(prods)}): {S['schema']['product_campuri_prezente']}",
          f"- Article, câmpuri prezente (din {len(arts)}): {S['schema']['article_campuri_prezente']}"]
    (folder / "rezumat-crawl.md").write_text("\n".join(L) + "\n", encoding="utf-8")
    print("\n".join(L))
    return 0


if __name__ == "__main__":
    sys.exit(main())
