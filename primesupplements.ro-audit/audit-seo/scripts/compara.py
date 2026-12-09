#!/usr/bin/env python3
"""Compara doua rulari ale auditului (progres lunar).

Rulare:  uv run --no-project python scripts/compara.py            (ultimele doua foldere din date/)
         uv run --no-project python scripts/compara.py 2026-12-09 2027-01-09
Citeste: date/<zi>/rezumat-crawl.json, probleme-pe-url.csv, viteza-lighthouse.csv (daca exista)
Scrie:   date/<zi noua>/progres-fata-de-<zi veche>.md
Doar citeste fisiere locale; nu face nicio cerere catre site.
"""
import csv
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.stdout.reconfigure(encoding="utf-8")


def incarca(zi: str):
    d = ROOT / "date" / zi
    rez = json.loads((d / "rezumat-crawl.json").read_text(encoding="utf-8"))
    pe_url = set()
    f = d / "probleme-pe-url.csv"
    if f.exists():
        with f.open(encoding="utf-8-sig", newline="") as fh:
            for r in csv.DictReader(fh):
                pe_url.add((r.get("cod", ""), r.get("url", r.get("URL", ""))))
    viteza = {}
    f = d / "viteza-lighthouse.csv"
    if f.exists():
        with f.open(encoding="utf-8-sig", newline="") as fh:
            for r in csv.DictReader(fh):
                viteza[(r.get("pagina", ""), r.get("dispozitiv", r.get("form_factor", "")))] = r
    return rez, pe_url, viteza


def semn(n):
    return f"+{n}" if n > 0 else str(n)


def main() -> int:
    zile = sorted(p.name for p in (ROOT / "date").iterdir() if p.is_dir() and (p / "rezumat-crawl.json").exists())
    if len(sys.argv) >= 3:
        veche, noua = sys.argv[1], sys.argv[2]
    elif len(zile) >= 2:
        veche, noua = zile[-2], zile[-1]
    else:
        print("Trebuie cel putin doua rulari in date/ (ruleaza crawl.py + analiza.py luna viitoare).")
        return 1
    a, ua, va = incarca(veche)
    b, ub, vb = incarca(noua)
    L = [f"# Progres {veche} → {noua}", ""]

    L += ["## Cifre generale", "", "| Indicator | " + veche + " | " + noua + " | Diferență |", "|---|---|---|---|"]
    for k, nume in [("url_cerute", "URL-uri cerute"), ("in_sitemap", "URL-uri în sitemap"), ("pagini_html_200", "Pagini HTML 200"),
                    ("indexabile", "Pagini indexabile"), ("noindex", "Pagini noindex"), ("linkuri_interne", "Linkuri interne"),
                    ("title_len_mediana", "Lungime titlu (mediană)")]:
        x, y = a.get(k, 0), b.get(k, 0)
        L.append(f"| {nume} | {x} | {y} | {semn(y - x)} |")
    for grup, k, nume in [("html", "kb_mediana", "HTML KB (mediană)"), ("produse", "total", "Produse"),
                          ("articole", "total", "Articole"), ("articole", "cu_surse_stiintifice", "Articole cu surse"),
                          ("imagini", "fara_dimensiuni", "Imagini fără width/height")]:
        x, y = a.get(grup, {}).get(k, 0), b.get(grup, {}).get(k, 0)
        if isinstance(x, (int, float)) and isinstance(y, (int, float)):
            L.append(f"| {nume} | {x} | {y} | {semn(round(y - x, 1))} |")

    L += ["", "## Probleme (număr de URL-uri afectate)", "", "| Cod | " + veche + " | " + noua + " | Diferență | Rezolvate | Noi |", "|---|---|---|---|---|---|"]
    coduri = sorted(set(a.get("probleme", {})) | set(b.get("probleme", {})), key=lambda c: -(b.get("probleme", {}).get(c, 0)))
    for c in coduri:
        x, y = a.get("probleme", {}).get(c, 0), b.get("probleme", {}).get(c, 0)
        rez = len({u for cc, u in ua if cc == c} - {u for cc, u in ub if cc == c})
        noi = len({u for cc, u in ub if cc == c} - {u for cc, u in ua if cc == c})
        L.append(f"| {c} | {x} | {y} | {semn(y - x)} | {rez} | {noi} |")

    noi_url = sorted((c, u) for c, u in ub - ua)
    if noi_url:
        L += ["", "## Probleme apărute de la ultima rulare (primele 60)", ""]
        L += [f"- `{c}` – {u}" for c, u in noi_url[:60]]

    L += ["", "## Date structurate – câmpuri Product prezente", "", "| Câmp | " + veche + " | " + noua + " |", "|---|---|---|"]
    pa = a.get("schema", {}).get("product_campuri_prezente", {})
    pb = b.get("schema", {}).get("product_campuri_prezente", {})
    for k in sorted(set(pa) | set(pb)):
        if pa.get(k) != pb.get(k):
            L.append(f"| {k} | {pa.get(k, 0)} | {pb.get(k, 0)} |")

    if va and vb:
        L += ["", "## Viteză (Lighthouse local, mediane)", "", "| Pagină | Dispozitiv | Scor | LCP s | TBT ms | CLS |", "|---|---|---|---|---|---|"]
        for key in sorted(set(va) & set(vb)):
            x, y = va[key], vb[key]

            def p(col):
                return f"{x.get(col, '?')} → {y.get(col, '?')}"
            L.append(f"| {key[0]} | {key[1]} | {p('perf')} | {p('lcp_s')} | {p('tbt_ms')} | {p('cls')} |")
    else:
        L += ["", "_Viteza: lipsește viteza-lighthouse.csv în una dintre rulări._"]

    out = ROOT / "date" / noua / f"progres-fata-de-{veche}.md"
    out.write_text("\n".join(L) + "\n", encoding="utf-8")
    print("\n".join(L))
    print("\nScris:", out)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
