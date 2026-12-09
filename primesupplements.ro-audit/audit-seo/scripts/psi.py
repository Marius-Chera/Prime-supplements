#!/usr/bin/env python3
"""Viteza prin PageSpeed Insights API (mobil + desktop) pentru paginile din pagini-viteza.txt.

Rulare:
  uv run --no-project --with httpx python scripts/psi.py
Fara cheie, API-ul foloseste o cota comuna care e de obicei epuizata (eroare 429).
Cu o cheie gratuita Google (API "PageSpeed Insights"), pusa in variabila de mediu PSI_API_KEY:
  $env:PSI_API_KEY = "..." ; uv run --no-project --with httpx python scripts/psi.py
Daca API-ul nu raspunde, foloseste varianta locala: node scripts/viteza-lighthouse.mjs

Scrie in date/AAAA-LL-ZZ/: viteza-psi.json (tot), viteza-psi.csv (rezumat), si date de teren CrUX cand exista.
"""
from __future__ import annotations

import csv
import datetime as dt
import json
import os
import sys
import time
from pathlib import Path

import httpx

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

SITE = "https://primesupplements.ro"
API = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed"
ROOT = Path(__file__).resolve().parent.parent


def pages() -> list[tuple[str, str]]:
    out = []
    for line in (ROOT / "scripts" / "pagini-viteza.txt").read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line and not line.startswith("#"):
            k, p = line.split(None, 1)
            out.append((k, p))
    return out


def items(audits: dict, key: str) -> list:
    return ((audits.get(key) or {}).get("details") or {}).get("items") or []


def field(exp: dict | None) -> dict | None:
    if not exp or not exp.get("metrics"):
        return None
    m = exp["metrics"]
    g = lambda k: (m.get(k) or {}).get("percentile")
    return {"verdict": exp.get("overall_category"), "lcp_ms": g("LARGEST_CONTENTFUL_PAINT_MS"),
            "inp_ms": g("INTERACTION_TO_NEXT_PAINT"), "cls_x100": g("CUMULATIVE_LAYOUT_SHIFT_SCORE"),
            "fcp_ms": g("FIRST_CONTENTFUL_PAINT_MS"), "ttfb_ms": g("EXPERIMENTAL_TIME_TO_FIRST_BYTE")}


def main() -> int:
    out = ROOT / "date" / dt.date.today().isoformat()
    out.mkdir(parents=True, exist_ok=True)
    key = os.environ.get("PSI_API_KEY", "")
    results = {}
    for k, path in pages():
        for strategy in ("mobile", "desktop"):
            params = {"url": SITE + path, "strategy": strategy, "category": "performance", "locale": "ro"}
            if key:
                params["key"] = key
            try:
                r = httpx.get(API, params=params, timeout=120)
            except httpx.HTTPError as e:
                print(f"EROARE retea {k} {strategy}: {e!r}")
                continue
            if r.status_code == 429:
                print("PageSpeed API: cota epuizata (429). Seteaza PSI_API_KEY sau ruleaza: node scripts/viteza-lighthouse.mjs")
                return 2
            if r.status_code != 200:
                print(f"EROARE {r.status_code} {k} {strategy}: {r.text[:200]}")
                continue
            d = r.json()
            lhr = d["lighthouseResult"]
            a = lhr["audits"]
            num = lambda i: (a.get(i) or {}).get("numericValue")
            results[f"{k}_{strategy}"] = {
                "key": k, "ff": strategy, "url": SITE + path, "fetchTime": lhr.get("fetchTime"),
                "perf": round((lhr["categories"]["performance"]["score"] or 0) * 100),
                "lcp": num("largest-contentful-paint"), "fcp": num("first-contentful-paint"),
                "cls": num("cumulative-layout-shift"), "tbt": num("total-blocking-time"),
                "si": num("speed-index"), "ttfb": num("server-response-time"), "bytes": num("total-byte-weight"),
                "requests": len(items(a, "network-requests")),
                "teren_pagina": field(d.get("loadingExperience")),
                "teren_site": field(d.get("originLoadingExperience")),
                "thirdParty": [{"entity": (i.get("entity") if isinstance(i.get("entity"), str) else (i.get("entity") or {}).get("text", "")),
                                "kb": round((i.get("transferSize") or 0) / 1024), "blockingMs": round(i.get("blockingTime") or 0),
                                "mainThreadMs": round(i.get("mainThreadTime") or 0)} for i in items(a, "third-party-summary")][:15],
                "bootup": [{"url": i.get("url"), "totalMs": round(i.get("total") or 0)} for i in items(a, "bootup-time")][:10],
                "unusedJs": [{"url": i.get("url"), "kbWasted": round((i.get("wastedBytes") or 0) / 1024)} for i in items(a, "unused-javascript")][:10],
            }
            x = results[f"{k}_{strategy}"]
            print(f"{k:18} {strategy:8} perf {x['perf']:3}  LCP {round((x['lcp'] or 0)/1000,1)} s  CLS {round(x['cls'] or 0,3)}  TBT {round(x['tbt'] or 0)} ms")
            (out / "viteza-psi.json").write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
            time.sleep(2)
    with (out / "viteza-psi.csv").open("w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(["dispozitiv", "pagina", "perf", "lcp_s", "fcp_s", "tbt_ms", "cls", "ttfb_ms", "kb", "cereri", "teren_lcp_ms", "teren_inp_ms", "teren_cls_x100"])
        for x in results.values():
            t = x.get("teren_pagina") or x.get("teren_site") or {}
            w.writerow([x["ff"], x["key"], x["perf"], round((x["lcp"] or 0) / 1000, 1), round((x["fcp"] or 0) / 1000, 1), round(x["tbt"] or 0),
                        round(x["cls"] or 0, 3), round(x["ttfb"] or 0), round((x["bytes"] or 0) / 1024), x["requests"],
                        t.get("lcp_ms"), t.get("inp_ms"), t.get("cls_x100")])
    return 0


if __name__ == "__main__":
    sys.exit(main())
