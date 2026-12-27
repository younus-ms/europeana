#!/usr/bin/env python3
"""Independent check of the delivered app.

Two independent sides, no shared code with the app:
  1. a fresh Europeana Search API request per figure (not the stored snapshot);
  2. the number the app actually prints in a headless browser, read from the
     rendered DOM of the real page (a table cell or a figure block inside a
     named analysis card).

Run:  python3 verify.py
Writes data/verification.json and prints a table.
"""
import json, re, subprocess, sys, urllib.request, urllib.parse, html as htmlmod, datetime, os

APP = "file://."
API = "https://api.europeana.eu/record/v2/search.json"
KEY = "api2demo"


def api_total(params):
    p = {"wskey": KEY, "rows": "0"}
    p.update(params)
    pairs = []
    for k, v in p.items():
        if isinstance(v, (list, tuple)):
            pairs += [(k, x) for x in v]
        else:
            pairs.append((k, v))
    url = API + "?" + urllib.parse.urlencode(pairs, quote_via=urllib.parse.quote)
    with urllib.request.urlopen(url, timeout=60) as r:
        d = json.load(r)
    if not d.get("success"):
        raise RuntimeError("API error: %s" % d.get("error"))
    return d["totalResults"], url


def api_facet(params, facet, label):
    """Fresh read of one facet value from the API's own aggregate."""
    p = {"wskey": KEY, "rows": "0", "profile": "facets", "facet": facet}
    p.update(params)
    pairs = []
    for k, v in p.items():
        if isinstance(v, (list, tuple)):
            pairs += [(k, x) for x in v]
        else:
            pairs.append((k, v))
    url = API + "?" + urllib.parse.urlencode(pairs, quote_via=urllib.parse.quote)
    with urllib.request.urlopen(url, timeout=60) as r:
        d = json.load(r)
    if not d.get("success"):
        raise RuntimeError("API error: %s" % d.get("error"))
    for f in d.get("facets", []):
        if f["name"] == facet:
            for x in f["fields"]:
                if x["label"] == label:
                    return x["count"], url
    raise RuntimeError("facet value %s=%s not found" % (facet, label))


_domcache = {}


def dom(screen):
    if screen in _domcache:
        return _domcache[screen]
    out = subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu",
                          "--virtual-time-budget=9000", "--dump-dom", APP + "?lang=en#" + screen],
                         capture_output=True, text=True, timeout=180).stdout
    _domcache[screen] = out
    return out


def text_of(cell):
    s = re.sub(r"<[^>]+>", "", cell)
    s = htmlmod.unescape(s)
    return re.sub(r"\s+", " ", s).strip()


def table_rows(html):
    rows = []
    for tr in re.findall(r"<tr>(.*?)</tr>", html, re.S):
        cells = [text_of(c) for c in re.findall(r"<td[^>]*>(.*?)</td>", tr, re.S)]
        if cells:
            rows.append(cells)
    return rows


def num(s):
    s = s.replace(",", "").replace("\u00a0", "").strip()
    m = re.match(r"^-?\d+(\.\d+)?$", s)
    return float(s) if m else None


def find_row(html, first_cell, col=1):
    target = first_cell.replace("-", "\u2013")
    for r in table_rows(html):
        if not r:
            continue
        c0 = r[0].replace("-", "\u2013")
        if c0 == target or c0.startswith(target):
            if len(r) > col:
                return num(r[col])
    return None


def kpi(html, label):
    m = re.search(r'<div class="n">' + re.escape(label) + r'</div><div class="v">([^<]*)', html)
    if not m:
        return None
    return num(text_of(m.group(1)))


def card(html, n):
    m = re.search(r'<section class="ana" id="a%d".*?</section>' % n, html, re.S)
    return m.group(0) if m else ""


def card_fig(html, n, label):
    seg = card(html, n)
    m = re.search(r'<div class="fl">' + re.escape(label) + r'</div><div class="fv">([^<]*)', seg)
    return num(text_of(m.group(1))) if m else None


def card_row(html, n, first_cell, col=1):
    seg = card(html, n)
    return find_row(seg, first_cell, col) if seg else None


PICKS = []


def pick(label, params, screen, reader, scale=1.0, facet=None):
    PICKS.append({"label": label, "params": params, "screen": screen, "reader": reader, "scale": scale, "facet": facet})


# --- first round: totals, countries, types, decades -----------------------------
pick("Total records (overview KPI)", {"query": "*"}, "overview", ("kpi", "Records in the catalogue"))
pick("Egypt place records (compare table)", {"query": "where:Egypt"}, "compare", ("row", "Egypt"))
pick("Greece place records (compare table)", {"query": "where:Greece"}, "compare", ("row", "Greece"))
pick("Morocco place records (compare table)", {"query": "where:Morocco"}, "compare", ("row", "Morocco"))
pick("Tunisia place records (compare table)", {"query": "where:Tunisia"}, "compare", ("row", "Tunisia"))
pick("Saudi Arabia place records (compare table)", {"query": 'where:"Saudi Arabia"'}, "compare", ("row", "Saudi Arabia"))
pick("Jordan place records (compare table)", {"query": "where:Jordan"}, "compare", ("row", "Jordan"))

for c in ["Netherlands", "Germany", "Spain", "Sweden", "United Kingdom", "France", "Poland", "Belgium", "Austria", "Italy"]:
    pick(c + " records (overview table)", {"query": "*", "qf": 'COUNTRY:"%s"' % c}, "overview", ("row", c))

for t, shown in [("IMAGE", "Image"), ("TEXT", "Text"), ("SOUND", "Sound"), ("VIDEO", "Video"), ("3D", "3D")]:
    pick(t + " records (analysis 7)", {"query": "*", "qf": "TYPE:" + t}, "analyses", ("row", shown))

for d in [1800, 1850, 1900, 1930, 1960, 1990, 2000, 2010]:
    pick("Catalogue %d-%d (series table)" % (d, d + 9),
         {"query": "*", "qf": "YEAR:[%d TO %d]" % (d, d + 9)}, "series", ("row", "%d\u2013%d" % (d, d + 9)))
for d in [1900, 1950, 2000]:
    pick("France %d-%d (series table)" % (d, d + 9),
         {"query": "*", "qf": ['COUNTRY:"France"', "YEAR:[%d TO %d]" % (d, d + 9)]}, "series/C:France",
         ("row", "%d\u2013%d" % (d, d + 9)))
for d in [1900, 1950, 2000]:
    pick("Egypt %d-%d (series table)" % (d, d + 9),
         {"query": "where:Egypt", "qf": "YEAR:[%d TO %d]" % (d, d + 9)}, "series/S:Egypt",
         ("row", "%d\u2013%d" % (d, d + 9)))

# --- second round: figures the new analyses print ------------------------------
pick("France open records (analysis 62 table)", {"query": "*", "qf": 'COUNTRY:"France"'},
     "analyses", ("card_row", 62, "France", 2), facet=("REUSABILITY", "open"))
pick("Poland records (analysis 57 table)", {"query": "*", "qf": 'COUNTRY:"Poland"'}, "analyses", ("card_row", 57, "Poland", 1))
pick("Sweden top-aggregator records (analysis 60 table)",
     {"query": "*", "qf": ['COUNTRY:"Sweden"', 'PROVIDER:"Swedish Open Cultural Heritage"']},
     "analyses", ("card_row", 60, "Sweden", 2))
pick("Bulgaria records (analysis 69 table)", {"query": "*", "qf": 'COUNTRY:"Bulgaria"'}, "analyses", ("card_row", 69, "Bulgaria", 1))
pick("Video open records (analysis 70 table)", {"query": "*", "qf": "TYPE:VIDEO"},
     "analyses", ("card_row", 70, "Video", 2), facet=("REUSABILITY", "open"))
pick("Sound open records (analysis 70 table)", {"query": "*", "qf": "TYPE:SOUND"},
     "analyses", ("card_row", 70, "Sound", 2), facet=("REUSABILITY", "open"))
pick("Video records with a file (analysis 71 table)", {"query": "*", "qf": ["TYPE:VIDEO", "MEDIA:true"]},
     "analyses", ("card_row", 71, "Video", 2))
pick("Text records with a file (analysis 71 table)", {"query": "*", "qf": ["TYPE:TEXT", "MEDIA:true"]},
     "analyses", ("card_row", 71, "Text", 2))
pick("In Copyright records (analysis 73 table)",
     {"query": "*", "qf": 'RIGHTS:"http://rightsstatements.org/vocab/InC/1.0/"'}, "analyses", ("card_row", 73, "In Copyright", 1))
pick("Public Domain Mark records (analysis 73 table)",
     {"query": "*", "qf": 'RIGHTS:"http://creativecommons.org/publicdomain/mark/1.0/"'},
     "analyses", ("card_row", 73, "Public Domain Mark 1.0", 1))
pick("English records (analysis 78 table)", {"query": "*", "qf": "LANGUAGE:en"}, "analyses", ("card_row", 78, "English", 1))
pick("Egypt records described in English (analysis 82 table)",
     {"query": "where:Egypt", "qf": "LANGUAGE:en"}, "analyses", ("card_row", 82, "English", 1))
pick("3D records in the 2020s (analysis 87 table)", {"query": "*", "qf": ["TYPE:3D", "YEAR:[2020 TO 2029]"]},
     "analyses", ("card_row", 87, "2020\u20132029", 1))
pick("Video records in the 2010s (analysis 88 table)", {"query": "*", "qf": ["TYPE:VIDEO", "YEAR:[2010 TO 2019]"]},
     "analyses", ("card_row", 88, "2010\u20132019", 1))
pick("Sound records in the 1950s (analysis 89 table)", {"query": "*", "qf": ["TYPE:SOUND", "YEAR:[1950 TO 1959]"]},
     "analyses", ("card_row", 89, "1950\u20131959", 1))
pick("3D records in the 2000s (analysis 95 figure)", {"query": "*", "qf": ["TYPE:3D", "YEAR:[2000 TO 2009]"]},
     "analyses", ("card_fig", 95, "Measured: 2000s"))
pick("3D records in the 2010s (analysis 95 figure)", {"query": "*", "qf": ["TYPE:3D", "YEAR:[2010 TO 2019]"]},
     "analyses", ("card_fig", 95, "Measured: 2010s"))
pick("Image records in the 2010s (analysis 97 figure)", {"query": "*", "qf": ["TYPE:IMAGE", "YEAR:[2010 TO 2019]"]},
     "analyses", ("card_fig", 97, "Measured: images 2010s"))
pick("All video (analysis 92 figure)", {"query": "*", "qf": "TYPE:VIDEO"}, "analyses", ("card_fig", 92, "Measured: all video"))
pick("Egypt open records (analysis 99 figure)", {"query": "where:Egypt"},
     "analyses", ("card_fig", 99, "Egypt: open records"), facet=("REUSABILITY", "open"))
pick("Royal Botanic Garden Edinburgh Egypt records (analysis 100 table)",
     {"query": "where:Egypt", "qf": 'DATA_PROVIDER:"Royal Botanic Garden Edinburgh"'},
     "analyses", ("card_row", 100, "Royal Botanic Garden Edinburgh", 1))
pick("Egypt title records (analysis 102 table)", {"query": "title:Egypt"}, "analyses", ("card_row", 102, "Title (title)", 1))
pick("Cairo place records (analysis 103 figure)", {"query": "where:Cairo"}, "analyses", ("card_fig", 103, "Cairo"))
pick("Alexandria place records (analysis 103 figure)", {"query": "where:Alexandria"}, "analyses", ("card_fig", 103, "Alexandria"))
pick("Ancient Egypt place records (analysis 104 figure)", {"query": 'where:"Ancient Egypt"'},
     "analyses", ("card_fig", 104, "Ancient Egypt (place)"))
pick("Tunisia place records (analysis 105 table)", {"query": "where:Tunisia"}, "analyses", ("card_row", 105, "Tunisia", 1))
pick("Records per percentage point (analysis 98 figure)", {"query": "*"}, "analyses",
     ("card_fig", 98, "Records per percentage point"), 0.01)


def main():
    results, ok = [], 0
    for p in PICKS:
        try:
            if p.get("facet"):
                fresh, url = api_facet(p["params"], p["facet"][0], p["facet"][1])
            else:
                fresh, url = api_total(p["params"])
        except Exception as e:
            results.append({"label": p["label"], "error": str(e)})
            continue
        h = dom(p["screen"])
        rd = p["reader"]
        if rd[0] == "kpi":
            shown = kpi(h, rd[1])
        elif rd[0] == "row":
            shown = find_row(h, rd[1])
        elif rd[0] == "card_row":
            shown = card_row(h, rd[1], rd[2], rd[3])
        elif rd[0] == "card_fig":
            shown = card_fig(h, rd[1], rd[2])
        else:
            shown = None
        expect = fresh * p["scale"]
        match = shown is not None and abs(shown - expect) < 0.5
        ok += 1 if match else 0
        results.append({"label": p["label"], "api": expect, "app": shown, "match": match, "url": url})
    print("%-58s %14s %14s  %s" % ("figure", "API (fresh)", "app (browser)", "verdict"))
    for r in results:
        if "error" in r:
            print("%-58s %14s %14s  ERROR %s" % (r["label"][:58], "-", "-", r["error"][:40]))
            continue
        print("%-58s %14s %14s  %s" % (r["label"][:58], "{:,.0f}".format(r["api"]),
                                       "-" if r["app"] is None else "{:,.0f}".format(r["app"]),
                                       "OK" if r["match"] else "MISMATCH"))
    out = {"checked_utc": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
           "total": len(results), "matched": ok, "results": results}
    os.makedirs("data", exist_ok=True)
    json.dump(out, open("data/verification.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("\n%d / %d matched  (%.0f%%)" % (ok, len(results), 100.0 * ok / max(1, len(results))))
    return 0 if ok == len(results) else 1


if __name__ == "__main__":
    sys.exit(main())
