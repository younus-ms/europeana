#!/usr/bin/env python3
"""Extend the stored snapshot with the cross-tabs the second round of analyses needs.

Adds, without touching any figure already stored:
  ctyAll[c]     reuse + type facets for all 47 provider countries
  ctyProv[c]    aggregator (PROVIDER) facet for the eight large countries
  typeCountry[t] country facet inside each of the five types
  typeDecades[t] decade counts 1900-2029 inside each of the five types
Every call is cached under cache/ and logged to data/queries-ext.json.
"""
import json, os, time, urllib.request, urllib.parse, datetime

BASE = "https://api.europeana.eu/record/v2/search.json"
KEY = "api2demo"
ROOT = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(ROOT, "cache")
os.makedirs(CACHE, exist_ok=True)
LOG = []


def call(params, tag):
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
        time.sleep(0.1)
    LOG.append({"tag": tag, "query": qs, "total": d.get("totalResults")})
    return d


def facets(params, tag, names):
    d = call(dict(params, **{"facet": names}), tag)
    out = {}
    for f in d.get("facets", []):
        out[f["name"]] = [{"label": x["label"], "count": x["count"]} for x in f["fields"]]
    return out


snap = json.load(open(os.path.join(ROOT, "data", "snapshot.json"), encoding="utf-8"))
countries = [c["id"] for c in snap["countries"]]
big = ["Netherlands", "Germany", "France", "United Kingdom", "Italy", "Spain", "Poland", "Sweden"]
types = ["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"]

print("1. all 47 countries: type + reusability", flush=True)
CTYALL = {}
for c in countries:
    tag = "all_" + c.replace(" ", "_").replace("/", "-")
    f = facets({"query": "*", "qf": 'COUNTRY:"%s"' % c}, tag, ["TYPE", "REUSABILITY"])
    CTYALL[c] = {"types": f.get("TYPE", []), "reuse": f.get("REUSABILITY", [])}
    print("   %-28s %s" % (c, [(x["label"], x["count"]) for x in f.get("REUSABILITY", [])]), flush=True)

print("2. aggregators inside the eight large countries", flush=True)
CTYPROV = {}
for c in big:
    tag = "prov_" + c.replace(" ", "_")
    CTYPROV[c] = facets({"query": "*", "qf": 'COUNTRY:"%s"' % c}, tag, ["PROVIDER"]).get("PROVIDER", [])

print("3. countries inside each type", flush=True)
TC = {}
for t in types:
    TC[t] = facets({"query": "*", "qf": "TYPE:" + t}, "tc_" + t, ["COUNTRY"]).get("COUNTRY", [])

print("4. decades inside each type (1900-2029)", flush=True)
TDEC = {}
for t in types:
    dec = []
    for a in range(1900, 2030, 10):
        n = call({"query": "*", "qf": ["TYPE:" + t, "YEAR:[%d TO %d]" % (a, a + 9)]},
                 "tdec_%s_%d" % (t, a))["totalResults"]
        dec.append({"from": a, "to": a + 9, "count": n})
    TDEC[t] = dec
    print("   ", t, [x["count"] for x in dec], flush=True)

snap["ctyAll"] = CTYALL
snap["ctyProv"] = CTYPROV
snap["typeCountry"] = TC
snap["typeDecades"] = TDEC
snap["meta"]["ext_utc"] = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
snap["meta"]["queries"] = snap["meta"]["queries"] + len(LOG)

json.dump(snap, open(os.path.join(ROOT, "data", "snapshot.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump(LOG, open(os.path.join(ROOT, "data", "queries-ext.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("extension queries:", len(LOG), "snapshot bytes:", os.path.getsize(os.path.join(ROOT, "data", "snapshot.json")))
