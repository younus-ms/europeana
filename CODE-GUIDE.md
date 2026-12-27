# Code guide — Europeana app

A single-file HTML app assembled from four parts. Nothing is fetched at run time; the snapshot is embedded as JSON.

## Build pipeline

```
build_snapshot.py   →  data/snapshot.json + data/queries.json
build/build.py      →  app/Europeana.html   (shell + engine + analyses + snapshot)
verify.py           →  data/verification.json (fresh API vs rendered DOM)
```

`build/build.py` reads `build/shell.html`, `build/app.js` and every `build/ana/*.js`, replaces two placeholders (`/*__DATA__*/` and `/*__APPJS__*/`), and writes one HTML file. The analyses files are concatenated into `app.js` at the `/*__ANALYSES__*/` marker, so they share the engine's scope.

## Data model (`data/snapshot.json`)

| Key | Shape | Meaning |
|---|---|---|
| `meta` | object | publisher, dataset URL, API, key, snapshot time, total, dated, undated, licence, request count |
| `types` | `[{id,label,count}]` | IMAGE / TEXT / SOUND / VIDEO / 3D |
| `countries` | `[{id,label,count}]` | 47 provider countries, summing to the total |
| `providers` | `[{id,label,count}]` | top 50 aggregators (do not sum to the total) |
| `dataProviders` | `[{id,label,count}]` | top 50 institutions (do not sum to the total) |
| `rights` | `[{id,label,count}]` | 50 rights URIs |
| `languages` | `[{id,label,count}]` | 39 language codes |
| `years` | `[{id,label,count}]` | top 50 single years |
| `reuse` | `[{id,label,count}]` | open / restricted / permission |
| `thumb`, `media` | `[{id,label,count}]` | true / false |
| `mime` | `[{id,label,count}]` | top 50 MIME types |
| `decades` | `[{from,to,count}]` | 1400–2029, one row per decade |
| `cty` | map | eight countries with `types`, `rights`, `reuse`, `dataProviders`, `languages`, `decades` |
| `subjects` | map | eight places with `total`, `types`, `countries`, `dataProviders`, `languages`, `rights`, `reuse`, `providers`, `decades` |
| `egypt` | object | fielded counts, type counts, rights, reuse, media |
| `typeDetail` | map | per type: `rights`, `reuse`, `media`, `thumb`, `languages` |

## Engine (`build/app.js`)

- **Language** — `LANG`, `t(ar, en)`, `lsGet/lsSet` for the remembered default; `renderHead()` sets `dir` and `lang` on `<html>`.
- **Entities** — `ENT` is one uniform list: the whole catalogue, eight countries (`C:<name>`), eight places (`S:<name>`). `ent(key)` returns `null` for a key with no data (never a fallback), and `hasDetail(country)` says whether cross-tabs exist.
- **Rights** — `rfam(uri)` maps a rights URI to a family; `FAM` carries the English/Arabic label and the `open`/`comm` flags. `RIGHTS_FAM` aggregates the families; `COMMERCIAL` sums the families that allow commercial use.
- **Charts** — `svgLine` (with gaps, dashed projections) and `svgBars` (always zero-based) write SVG by hand; `completeDecades()` drops the incomplete current decade.
- **Screens** — `viewOverview`, `viewSeries`, `viewCompare`, `viewSimulate`, `viewAnalyses`, `viewSources`; `render()` swaps `#view` and re-binds the analyses search.
- **Analyses** — `sec(id, ar, en)` declares a section; `ana({sec, t, s, ex, src, run})` registers one. `run()` returns `{html, f, as, cn}`: figures, formula with real numbers, assumption, conclusion. `anaCard` renders it with a collapsed explanation block.
- **CSV** — `csvRows(which)` builds rows for series, compare, overview, analyses and the whole snapshot; `csvDownload` writes UTF-8 with a BOM.
- **Self-test** — `?selftest=1` runs `selfTest()`, which walks every screen in both languages, opens every explanation, exercises every control and appends `SELFTEST {...}` to the page.

## Adding an analysis

```js
ana({ sec: "rights", kw: "search words",
  t: ["العنوان بالعربي", "Title in English"],
  s: ["سطر تحت العنوان", "A line under the title"],
  ex: { what: ["…", "…"], ana: ["…", "…"], why: ["…", "…"] },
  run: function () {
    var x = reuseCount(ENT[0], "open");
    return {
      html: figs([["label", nfmt(x), "unit", "note"]]),
      f: "formula with the real numbers",
      as: t("الافتراض", "The assumption"),
      cn: t("الخلاصة", "The conclusion")
    };
  }});
```

Add it to the right `build/ana/*.js` file, rebuild, and the numbering re-flows automatically (`ana()` assigns `n` in registration order).

## Verification

`verify.py` never reads the snapshot. For each pick it (1) calls the API fresh and (2) parses the rendered DOM of the real page in headless Chrome, matching a table row or a KPI by its label. Anything that does not match is printed and makes the script exit non-zero.

## Upgrade pass — what a maintainer needs to know (26 Dec 2026)

### Data added to the snapshot
`data/snapshot.json` now carries four extra keys next to the original ones. Nothing already stored was changed.

| key | shape | what it holds |
| --- | --- | --- |
| `ctyAll` | `{country: {types[], reuse[]}}` | type and reusability facets for **all 47** provider countries (the original `cty` holds the eight large ones plus rights, providers, languages, decades) |
| `ctyProv` | `{country: [{label,count}]}` | aggregator facet inside the eight large countries |
| `typeCountry` | `{type: [{label,count}]}` | country facet inside each of the five types |
| `typeDecades` | `{type: [{from,to,count}]}` | decade counts 1900–2029 inside each type |

`meta.ext_utc` records when the extension was pulled, `meta.queries` is now the total of both pulls, and `data/queries-ext.json` logs every extension request verbatim. `extend_snapshot.py` rebuilds the extension alone; it is idempotent because it caches on disk.

### Engine additions (`build/app.js`)
- Accessors: `CTYA`, `CTYP`, `TCY`, `TDEC` are read from the snapshot at boot beside `CTYX`, `SUB`, `TD`.
- Inequality helpers: `giniOf(values)`, `hhiOf(values)`, `entOf(values)`, `entMax(n)`. Each is computed from the list it is given and nothing else, so a truncated list can only overstate equality, never hide it.
- Lookup helpers: `listOf(list,label)` (facet value by label, the shape every facet uses), `ctyOpenN/ctyOpenPct/ctyRestrPct/ctyPermPct`, `ctyTypeN/ctyTypePct`, `ctyEnt`, `typeCountryN`, `typeDec`, `typeDecN`, `typeDecTotal`, `decMedianOf`, `bigCountries(min)`, `dominantType`, `typeRankBy(f)`, `typeOpenPct/typeRestrPct/typePermPct/typeMediaPct`.
- **Facet entries carry `label`, not `id`.** `LANGS` and the other global facets are built through `label_map()` and have both; every facet nested under `cty`, `subjects`, `typeDetail`, `ctyAll` has only `label`. Read them with `x.label` (or `listOf`). Reading `x.id` there yields `undefined`, which `esc()` renders as “—”; that is exactly the bug the second verification pass caught in analysis 82.

### Analysis files
`build/ana/` holds twelve files in numbering order: `01-catalogue`, `02-time`, `03-rights`, `04-egypt`, `05-forward` (the original 53, kept in place), then `06-conc`, `07-xec`, `08-rw2`, `09-lang`, `10-time2`, `11-sim2`, `12-eg2` (54–106). `ana()` numbers analyses by load order, so a new file appended after `12-` continues the numbering and never disturbs an existing number.

### The shape every analysis must keep
`anaBody()` renders whatever `run()` returns, in this order: `html` (figures and tables), `f` (formula), `as` (assumption), `cn` (conclusion). The self-test counts a card complete only when the rendered card contains `.figs .fig`, `.formula`, `.cap` and `.concl`, so an analysis that skips any of them fails the build's own check rather than shipping quietly.

### Simulation contract
Forward blocks label the measured base and the projected figure separately and print the formula with the numbers substituted. Reverse blocks solve the same equation for the rate, the decade count or the record count a target needs. The pace in the file-coverage reverse is an assumption and is labelled as one, because the catalogue exposes no accession dates.

### Verification (`verify.py`)
Two independent sides: a fresh API read per figure and the number the rendered page prints in headless Chrome. Readers available per pick: `kpi` (overview KPI), `row` (whole page), `card_row(n, first_cell, col)` (inside one analysis card), `card_fig(n, label)` (a figure block inside a card), and `facet=(name, label)` when the field is not searchable (`REUSABILITY` is not a query field, only a facet). 63 picks; a run takes about 35 seconds.
