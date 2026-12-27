#!/usr/bin/env python3
"""Build the offline snapshot from the Europeana Search API (v2).

Every figure comes from the API's own aggregates (facets and result totals),
one explicit query per figure, cached under cache/ so a rerun costs nothing.
The exact query string of every call is written to data/queries.json.
"""
import json, os, time, urllib.request, urllib.parse, datetime, sys

BASE = "https://api.europeana.eu/record/v2/search.json"
KEY = "api2demo"
ROOT = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(ROOT, "cache")
os.makedirs(CACHE, exist_ok=True)
LOG = []

def call(params, tag):
    """One Search API call, cached on disk by its exact parameter set."""
    p = {"wskey": KEY, "rows": "0", "profile": "facets"}
    p.update(params)
    pairs = []
    for k, v in p.items():
        if isinstance(v, (list, tuple)):
            pairs += [(k, x) for x in v]
        else:
            pairs.append((k, v))
    qs = urllib.parse.urlencode(pairs, quote_via=urllib.parse.quote)
    fp = os.path.join(CACHE, tag + ".json")
    if os.path.exists(fp):
        d = json.load(open(fp, encoding="utf-8"))
    else:
        last = None
        for attempt in range(4):
            try:
                with urllib.request.urlopen(BASE + "?" + qs, timeout=60) as r:
                    d = json.load(r)
                if d.get("success"):
                    json.dump(d, open(fp, "w", encoding="utf-8"))
                    break
                last = d.get("error") or "success=false"
            except Exception as e:
                last = str(e)
            time.sleep(1.5 * (attempt + 1))
        else:
            raise SystemExit("query failed (%s): %s\n%s" % (tag, last, qs))
        time.sleep(0.12)
    LOG.append({"tag": tag, "query": qs, "total": d.get("totalResults")})
    return d

def total(params, tag):
    return call(params, tag)["totalResults"]

def facets(params, tag, names):
    d = call(dict(params, **{"facet": names}), tag)
    out = {}
    for f in d.get("facets", []):
        out[f["name"]] = [{"label": x["label"], "count": x["count"]} for x in f["fields"]]
    return out

def dec_range(y0, y1):
    return [(y, y + 9) for y in range(y0, y1 + 1, 10)]

# ---------------------------------------------------------------- 1. catalogue
print("1. catalogue-wide facets", flush=True)
G = facets({"query": "*"}, "global",
           ["COUNTRY", "TYPE", "PROVIDER", "DATA_PROVIDER", "RIGHTS", "LANGUAGE",
            "YEAR", "REUSABILITY", "THUMBNAIL", "MEDIA", "MIME_TYPE"])
TOTAL = total({"query": "*"}, "total")
print("   total", TOTAL, flush=True)

print("2. dated / undated", flush=True)
DATED = total({"query": "*", "qf": "YEAR:[0000 TO 2099]"}, "dated_range")
NOYEAR = total({"query": "* NOT YEAR:*"}, "no_year")

print("3. decade series (global 1400-2029)", flush=True)
GDEC = []
for (a, b) in dec_range(1400, 2020):
    n = total({"query": "*", "qf": "YEAR:[%d TO %d]" % (a, b)}, "gdec_%d" % a)
    GDEC.append({"from": a, "to": b, "count": n})
    print("   %d-%d %d" % (a, b, n), flush=True)

# ---------------------------------------------------------------- 2. countries
CT = ["Netherlands", "Germany", "France", "United Kingdom", "Italy", "Spain", "Poland", "Sweden"]
print("4. country cross-tabs", flush=True)
CTY = {}
for c in CT:
    tag = "cty_" + c.replace(" ", "_")
    f = facets({"query": "*", "qf": 'COUNTRY:"%s"' % c}, tag, ["TYPE", "RIGHTS", "REUSABILITY", "DATA_PROVIDER", "LANGUAGE"])
    dec = []
    for (a, b) in dec_range(1900, 2020):
        n = total({"query": "*", "qf": ['COUNTRY:"%s"' % c, "YEAR:[%d TO %d]" % (a, b)]}, tag + "_d%d" % a)
        dec.append({"from": a, "to": b, "count": n})
    CTY[c] = {"types": f.get("TYPE", []), "rights": f.get("RIGHTS", []), "reuse": f.get("REUSABILITY", []),
              "dataProviders": f.get("DATA_PROVIDER", []), "languages": f.get("LANGUAGE", []), "decades": dec}
    print("   %s done" % c, flush=True)

# ---------------------------------------------------------------- 3. subjects
SUBJ = [("Egypt", "مصر", "where:Egypt"), ("Saudi Arabia", "السعودية", 'where:"Saudi Arabia"'),
        ("Morocco", "المغرب", "where:Morocco"), ("Jordan", "الأردن", "where:Jordan"),
        ("Turkey", "تركيا", "where:Turkey"), ("South Africa", "جنوب أفريقيا", 'where:"South Africa"'),
        ("Greece", "اليونان", "where:Greece"), ("Tunisia", "تونس", "where:Tunisia")]
print("5. place coverage", flush=True)
SUB = {}
for (en, ar, q) in SUBJ:
    tag = "sub_" + en.replace(" ", "_")
    f = facets({"query": q}, tag, ["TYPE", "COUNTRY", "DATA_PROVIDER", "LANGUAGE", "RIGHTS", "REUSABILITY", "PROVIDER"])
    dec = []
    for (a, b) in dec_range(1900, 2020):
        n = total({"query": q, "qf": "YEAR:[%d TO %d]" % (a, b)}, tag + "_d%d" % a)
        dec.append({"from": a, "to": b, "count": n})
    SUB[en] = {"ar": ar, "q": q, "total": total({"query": q}, tag + "_n"), "types": f.get("TYPE", []),
               "countries": f.get("COUNTRY", []), "dataProviders": f.get("DATA_PROVIDER", []),
               "languages": f.get("LANGUAGE", []), "rights": f.get("RIGHTS", []),
               "reuse": f.get("REUSABILITY", []), "providers": f.get("PROVIDER", []), "decades": dec}
    print("   %s %d" % (en, SUB[en]["total"]), flush=True)

# ---------------------------------------------------------------- 4. Egypt depth
print("6. Egypt fielded search", flush=True)
EG = {
    "where": total({"query": "where:Egypt"}, "eg_where"),
    "what": total({"query": "what:Egypt"}, "eg_what"),
    "subject": total({"query": "subject:Egypt"}, "eg_subject"),
    "title": total({"query": "title:Egypt"}, "eg_title"),
    "any": total({"query": "Egypt"}, "eg_any"),
    "ancient": total({"query": '"Ancient Egypt"'}, "eg_ancient"),
    "ancient_where": total({"query": 'where:"Ancient Egypt"'}, "eg_ancient_where"),
    "cairo": total({"query": "where:Cairo"}, "eg_cairo"),
    "alexandria": total({"query": "where:Alexandria"}, "eg_alex"),
    "nile": total({"query": "where:Nile"}, "eg_nile"),
    "egyptology": total({"query": "egyptology"}, "eg_egyptology"),
    "pyramids": total({"query": "pyramids"}, "eg_pyramids"),
}
EG["types_where"] = facets({"query": "where:Egypt"}, "eg_where_f", ["TYPE"]).get("TYPE", [])
EG["rights_where"] = facets({"query": "where:Egypt"}, "eg_where_r", ["RIGHTS", "REUSABILITY"]).get("RIGHTS", [])
EG["reuse_where"] = facets({"query": "where:Egypt"}, "eg_where_r", ["RIGHTS", "REUSABILITY"]).get("REUSABILITY", [])
EG["media_where"] = facets({"query": "where:Egypt"}, "eg_where_m", ["MEDIA", "THUMBNAIL"]).get("MEDIA", [])
EG["by_type"] = {}
for t in ["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"]:
    EG["by_type"][t] = total({"query": "where:Egypt", "qf": "TYPE:" + t}, "eg_where_" + t)

# ---------------------------------------------------------------- 4b. type detail
print("7. type x rights", flush=True)
TY = {}
for t in ["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"]:
    f = facets({"query": "*", "qf": "TYPE:" + t}, "type_" + t, ["RIGHTS", "REUSABILITY", "MEDIA", "THUMBNAIL", "LANGUAGE"])
    TY[t] = {"rights": f.get("RIGHTS", []), "reuse": f.get("REUSABILITY", []),
             "media": f.get("MEDIA", []), "thumb": f.get("THUMBNAIL", []), "languages": f.get("LANGUAGE", [])}
    print("   ", t, TY[t]["reuse"], flush=True)

# ---------------------------------------------------------------- 5. write
def label_map(lst):
    return [{"id": x["label"], "label": x["label"], "count": x["count"]} for x in lst]

snap = {
    "meta": {
        "publisher": "Europeana Foundation",
        "dataset": "Europeana.eu dataset",
        "dataset_id": "http-data-europeana-eu-dataset-europeana",
        "dataset_url": "https://data.europa.eu/data/datasets/http-data-europeana-eu-dataset-europeana?locale=en",
        "portal": "https://www.europeana.eu/",
        "api": "https://api.europeana.eu/record/v2/search.json",
        "api_key": KEY,
        "api_doc": "https://pro.europeana.eu/page/search",
        "snapshot_utc": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
        "total": TOTAL,
        "dated": DATED,
        "undated": NOYEAR,
        "queries": len(LOG),
        "licence_metadata": "CC0 1.0 Universal (public domain dedication)",
        "licence_uri": "http://creativecommons.org/publicdomain/zero/1.0/",
        "institutions_claimed": 4000,
    },
    "types": label_map(G["TYPE"]),
    "countries": label_map(G["COUNTRY"]),
    "providers": label_map(G["PROVIDER"]),
    "dataProviders": label_map(G["DATA_PROVIDER"]),
    "rights": label_map(G["RIGHTS"]),
    "languages": label_map(G["LANGUAGE"]),
    "years": label_map(G["YEAR"]),
    "reuse": label_map(G["REUSABILITY"]),
    "thumb": label_map(G["THUMBNAIL"]),
    "media": label_map(G["MEDIA"]),
    "mime": label_map(G["MIME_TYPE"]),
    "decades": GDEC,
    "cty": CTY,
    "subjects": SUB,
    "egypt": EG,
    "typeDetail": TY,
}
os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
json.dump(snap, open(os.path.join(ROOT, "data", "snapshot.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump(LOG, open(os.path.join(ROOT, "data", "queries.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("queries:", len(LOG), "snapshot bytes:", os.path.getsize(os.path.join(ROOT, "data", "snapshot.json")), flush=True)
