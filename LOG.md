# Project log — Europeana catalogue app (Open Data)

**Date:** 26 December 2026
**Requested by:** Mohamed, via Instinct (one full bilingual analysis-and-simulation app per source; this is the Europeana source, built to the shape of the WHO pilot already in the same folder).
**Delivered:** `Europeana.html` + source zip + README (AR/EN) + LOG + CODE-GUIDE + 12 screenshots, in the folder «يوروبيانا — Europeana» inside «Open Data — بيانات مفتوحة».

## 1. Source check (before building)
- The dataset page `data.europa.eu/data/datasets/http-data-europeana-eu-dataset-europeana` answered on 26 Dec 2026 and lists six distributions: OAI-PMH, RDF Turtle dumps, Record API, RDF-XML dumps, Search API, SPARQL.
- Chosen route: **Europeana Search API v2** (`api.europeana.eu/record/v2/search.json`) with the public demo key `api2demo` named in Europeana's own documentation. It returns totals and facets, which is exactly what an offline snapshot needs; the RDF dumps are hundreds of gigabytes.
- SPARQL at `sparql.europeana.eu` answered, but its graph does not expose `edm:year` in the way the aggregate needed, so the Search API facets were used throughout, from one source only.
- Licence: the dataset's six distributions all carry `rights = http://creativecommons.org/publicdomain/zero/1.0/`, i.e. **CC0 1.0** for the metadata. Per-object rights are a separate field and are counted in the app.

## 2. What the snapshot holds (325 requests)
- Catalogue-wide facets: country (47), type (5), aggregator (50), data provider (50), rights (50), language (39), year (50), reusability, thumbnail, media, MIME type.
- Decade counts 1400–2029 for the whole catalogue (63 requests) and 1900–2029 for eight large countries and eight places.
- Eight countries with full cross-tabs (type, rights, reusability, data provider, language, decades): Netherlands, Germany, France, United Kingdom, Italy, Spain, Poland, Sweden.
- Eight places by place-field search: Egypt, Saudi Arabia, Morocco, Jordan, Turkey, South Africa, Greece, Tunisia.
- Egypt deep-dive: fielded counts (where / what / subject / title / any), Ancient Egypt, Cairo, Alexandria, Nile, pyramids, Egyptology, plus type, rights, media and per-type counts.
- Every request is stored verbatim in `data/queries.json`; every figure in the app traces to one of them.

## 3. Findings that shaped the build
- **Egypt is not a provider country.** The country facet has 47 values and none is Egypt or any Arab country. Egypt appears as a *place* in 119,481 records and in 161,880 when every field is searched. The app says this plainly on the sources screen and points to the sibling projects in the same folder that do cover Egypt officially.
- **Three quarters of records carry no year** (48,713,207 of 63,615,380). Every time analysis is therefore scoped to the dated quarter, and the app says so on each one.
- **Year is not unique per record.** The sum of the decade series (14,755,844) exceeds the count of dated records (14,678,276) by 77,568, so the series counts year values, not items. Stated on the sources screen and in analysis 11.
- **A small reconciliation gap** of 223,897 records (0.35%) have a year value outside 0000–2099 or in a non-numeric form and fall into neither the dated nor the undated count. Named rather than allocated.
- **Rights are not uniform.** Metadata is CC0, but object rights split 53.8% open / 27.4% restricted / 18.8% permission, and sound is the least open type (3.6% open against 58.9% for images).
- **One institution holds 8.6% of the catalogue** (5,488,876 records), which is more than the largest country's share of any other single institution and shapes every coverage question.

## 4. Two app bugs caught before delivery (not data errors)
1. **“Open records” showed 0.0%.** The snapshot stores facet values under `id`; the app looked them up by `label`, so the whole-catalogue lookup returned nothing. Caught in the first visual review of the overview screenshot; fixed in `build_snapshot.py` (store both keys) and the snapshot rebuilt.
2. **The comparison table showed the whole catalogue's type mix for countries with no cross-tab pulled.** A lookup helper fell back to the first entity instead of returning nothing. Caught by reading the same screenshot (Belgium and Austria showed 0.0% open); fixed so those cells show “—”.

Both were found by looking at rendered screenshots, not by the self-test, which is why the visual pass is part of the checklist.

## 5. Two methodology corrections made during review
- The incomplete 2020–2029 decade was initially drawn as a full decade, which made the line look like a collapse after 2010. It is now excluded from the charts, labelled “(partial)” in the series table, and its count is stated in the caption.
- The HHI conclusion first called 882 “medium to high”. On the usual scale that value is low concentration; the conclusion now compares it with the even spread (213) and states it sits below 1500.

## 6. Checks performed
1. **Self-test in headless Chrome** (`?selftest=1`): 0 JS errors, 142 steps, six screens in both languages, 53 analyses rendered, 55 explanation blocks per language, 7 charts, 22–23 tables, every control exercised.
2. **Independent figure check** (`verify.py`): 36 figures, each re-queried from the API fresh and compared with the number the rendered page prints. **36/36 match.**
3. **Visual check:** 12 screenshots (6 screens × AR/EN) inspected; fixed what they showed — clipped country labels on the bar charts, the 0.0% KPI, the fallback mix columns, the partial decade in the charts, and the oversized country name in the KPI card.
4. **Text check:** every figure in every analysis is computed at render time from the snapshot; conclusions interpolate those computed values, so no conclusion can drift from the data.

## 7. Known limits (stated in the app)
- The catalogue describes objects; it does not publish them, and a record says nothing about file quality.
- Place coverage is a text search on the place field: it can match a person's name and can miss a place named differently.
- Country is the contributing institution's country, not the object's origin.
- No accession dates are exposed, so catalogue growth over time cannot be measured; the simulation projects the creation-year distribution, not catalogue size.
- Only the top 50 aggregators and top 50 institutions are returned, so those columns do not sum to the catalogue.
- The eight countries with cross-tabs are the largest, not all 47.

## 8. Files
`Europeana.html`, `README.md`, `LOG.md`, `CODE-GUIDE.md`, `shots/` (12 PNG), `build/` (shell, app.js, ana/*.js, build.py), `build_snapshot.py`, `data/snapshot.json`, `data/queries.json`, `data/verification.json`, `verify.py`, and the source zip.

## 9. Next
- Mohamed to open the file and confirm the shape matches the WHO pilot for the remaining sources.
- If approved: same treatment for the next source, one folder each inside «Open Data».

---

## 10. Upgrade pass (26 December 2026, evening) — 53 → 106 analyses

Requested: raise this project to the new standard for the Open Data set — at least 100 numbered analyses, more simulations with reverse calculations, and a full re-verification. Same folder, same filenames, nothing outside the folder touched.

**What changed**
- **Analyses 53 → 106 in 12 sections.** The five original sections are unchanged in numbering (1–53); seven new sections follow: concentration and inequality (54–61), comparing all 47 countries (62–69), rights and files deeper (70–77), language (78–83), the shape of time (84–91), simulation and reverse (92–98), Egypt in depth (99–106). Each new analysis prints its computed figures, its formula with real numbers substituted, its assumption and a conclusion drawn from the data.
- **Snapshot extended, not replaced.** 125 new requests added a second layer: reusability and type facets for all 47 countries (the first round had eight), aggregator facets inside the eight large countries, the country facet inside each of the five types, and decade counts inside each type. Every figure already stored is untouched. `meta.queries` now 450; the new calls are logged in `data/queries-ext.json` and the extension time is `meta.ext_utc`.
- **Simulation screen** gained two blocks: a reverse in time (how many decades a target needs at the chosen rate) and a file-coverage simulation with its own reverse at a chosen pace. Both print their formula and keep measured and projected apart.
- **21 analyses that showed only a table now open with a figure strip**, so every one of the 106 begins with numbers you can read at a glance.
- **Analysis 37 was corrected.** It claimed sound was the least open type; video is lower (3.3% against 3.6%). It now covers both and names the lower one from the data rather than asserting it.

**Real data problems the new analyses exposed**
1. **Egypt's place records are mostly botanical.** Two-thirds come from three institutions, the largest being the Royal Botanic Garden Edinburgh at 22.1%. The place field matches a name, so a herbarium sheet from Egypt counts exactly like an antiquities record. Section 12 says this plainly; the sources screen now carries it as a limit.
2. **The institution and aggregator lists are cut at 50.** 41.9% of the catalogue belongs to institutions outside the top 50 and 1.6% to aggregators outside theirs, so every concentration figure built on those lists is a floor. Analysis 59 exists to say so.
3. **Places are far less dated than the catalogue.** Only 5.2% of Egypt's records carry a year in the decade series against 23.1% of the catalogue, which is why any Egyptian time projection rests on 6,188 records and not 119,481. Analysis 106 states it.
4. **Video, not sound, is the least reusable type** (3.3% open, 85.8% permission), and 55.6% of video records have no file at all.

**Checks performed**
1. **Self-test rewritten to enforce shape.** It now clicks every tab, every control and every analysis in both languages, and counts a card complete only when it carries figures, a formula, an assumption and a conclusion. Result: **106/106 complete in AR and EN, 0 JS errors, 494 steps, 356 figures, 106 formulas, 111 assumptions, 106 conclusions, 7 charts, 56 tables per language.**
2. **Independent figure check (`verify.py`) rewritten to read inside named cards.** 63 figures, each re-queried from the API fresh (a facet read where the field is not searchable) and compared with the number the rendered page prints in headless Chrome: **63/63 match**, 27 of them from the new analyses.
3. **The verification found one real bug:** analysis 82 read the language of Egypt's records as `x.id` while the subject facet stores `label`, so the first column printed “—” instead of the language name. Fixed, re-verified.
4. **Visual check:** the 12 screenshots were re-shot from the new build and reviewed; the simulate screen was also rendered at full height to check the two new blocks in both directions.
5. **Text check:** every figure in every analysis is computed at render time; conclusions interpolate those values. The sources screen's own counts (requests, verified figures, section references) were updated to match.

**Limits of this pass**
- The extension layer was pulled about three hours after the main snapshot on the same day. Both matched a fresh API read at verification time, but they are two pull times, not one.
- Decade detail for countries and places still starts at 1900; the catalogue-wide series starts at 1400.
- The 2020s decade remains incomplete and is labelled as such wherever it appears.
