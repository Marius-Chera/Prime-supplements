#!/usr/bin/env python3
"""Transformă răspunsul Admin GraphQL (shopifyqlQuery cu aliasuri Q1, Q2, ...) în rândurile folosite de add_week.py.

Folosire: python3 -I scripts/parse_sessions.py <raspuns_graphql.json> <luni_noua AAAA-LL-ZZ> <fisier_vechi.json>
Tipărește JSON: {"noi": {Q: [rânduri săptămâna nouă]}, "totaluri_vechi": {Q: {săptămână: total}}}
Coloanele se iau în ordinea din fișierul vechi (conversion_rate nu se păstrează). Scris pe 17.12.2026.
"""
import json
import sys
from collections import defaultdict

PAGES = {"/products/creatina-creapure": "A", "/products/creatina-monohidrat-micronized-300g-fara-aroma": "B",
         "/collections/creatina": "C", "/products/creatine-ready-to-go-plicuri-prime-supplements": "RTG"}
PRODUCTS = {"14971467268471": "A", "15404872368503": "B", "15410672075127": "RTG"}
SRC = {"page": "landing_page_path", "product": "product_id", "cart_additions": "sessions_with_cart_additions",
       "reached_checkout": "sessions_that_reached_checkout", "completed_checkout": "sessions_that_completed_checkout"}
TEXT = {"week", "page", "product", "referrer_source", "referrer_name", "utm_medium", "order_referrer_source"}

data = json.load(open(sys.argv[1], encoding="utf-8"))["data"]
new_week = sys.argv[2]
old = json.load(open(sys.argv[3], encoding="utf-8"))
out = {"noi": {}, "totaluri_vechi": {}}
for q, v in data.items():
    if not q.startswith("Q"):
        continue
    assert not v["parseErrors"], (q, v["parseErrors"])
    cols = old[q]["columns"]
    tot = defaultdict(float)
    out["noi"][q] = []
    for r in v["tableData"]["rows"]:
        row = []
        for c in cols:
            x = r[SRC.get(c, c)]
            if c == "page":
                x = PAGES[x]
            elif c == "product":
                x = PRODUCTS[x]
            elif c in TEXT:
                x = "" if x is None else x
            else:
                x = float(x)
                x = int(x) if x == int(x) else x
            row.append(x)
        i = cols.index("sessions") if "sessions" in cols else cols.index("orders")
        if row[0] == new_week:
            out["noi"][q].append(row)
        elif row[0] < new_week:
            tot[row[0]] += row[i]
    out["totaluri_vechi"][q] = dict(sorted(tot.items()))
print(json.dumps(out, ensure_ascii=False))
