/* =============================================================================
   يوروبيانا — Europeana · engine
   Offline single-file app over a stored snapshot of the Europeana Search API.
   No network at run time. No libraries. Hand-written SVG.
   ========================================================================== */
(function () {
"use strict";

var D = JSON.parse(document.getElementById("eudata").textContent);
var M = D.meta, TOTAL = M.total;
var TYPES = D.types, CTYS = D.countries, PROVS = D.providers, DPROVS = D.dataProviders,
    RIGHTS = D.rights, LANGS = D.languages, YEARS = D.years, REUSE = D.reuse,
    THUMB = D.thumb, MEDIA = D.media, MIME = D.mime, DEC = D.decades, CTYX = D.cty,
    SUB = D.subjects, EG = D.egypt, TD = D.typeDetail,
    CTYA = D.ctyAll || {}, CTYP = D.ctyProv || {}, TCY = D.typeCountry || {}, TDEC = D.typeDecades || {};

/* ---------------------------------------------------------------- language */
var LS = window.localStorage;
function lsGet(k, d) { try { var v = LS.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) {} }
var DEFLANG = lsGet("eu.deflang", "ar") === "en" ? "en" : "ar";
var LANG = lsGet("eu.lang", DEFLANG) === "en" ? "en" : "ar";
function isAr() { return LANG === "ar"; }
function t(a, b) { return LANG === "ar" ? a : b; }

var CTYAR = {
  "Netherlands": "هولندا", "Germany": "ألمانيا", "Spain": "إسبانيا", "Sweden": "السويد",
  "United Kingdom": "المملكة المتحدة", "France": "فرنسا", "Poland": "بولندا", "Belgium": "بلجيكا",
  "Austria": "النمسا", "Italy": "إيطاليا", "Czech Republic": "التشيك", "Finland": "فنلندا",
  "Hungary": "المجر", "Estonia": "إستونيا", "Greece": "اليونان", "Lithuania": "ليتوانيا",
  "Denmark": "الدنمارك", "Romania": "رومانيا", "Norway": "النرويج", "Slovenia": "سلوفينيا",
  "Israel": "إسرائيل", "United States of America": "الولايات المتحدة", "Europe": "أوروبا (كقارة)",
  "Bulgaria": "بلغاريا", "Croatia": "كرواتيا", "Portugal": "البرتغال", "Switzerland": "سويسرا",
  "Latvia": "لاتفيا", "Ireland": "أيرلندا", "Serbia": "صربيا", "Luxembourg": "لوكسمبورغ",
  "Malta": "مالطا", "Slovakia": "سلوفاكيا", "Cyprus": "قبرص", "Russia": "روسيا",
  "Iceland": "آيسلندا", "Ukraine": "أوكرانيا", "Moldova": "مولدوفا", "Turkey": "تركيا",
  "Belarus": "بيلاروسيا", "Albania": "ألبانيا", "North Macedonia": "مقدونيا الشمالية",
  "Montenegro": "الجبل الأسود", "Georgia": "جورجيا", "Bosnia and Herzegovina": "البوسنة والهرسك",
  "Azerbaijan": "أذربيجان", "Australia": "أستراليا"
};
var TYPEAR = { "IMAGE": "صورة", "TEXT": "نص", "SOUND": "صوت", "VIDEO": "فيديو", "3D": "مجسّم ثلاثي الأبعاد" };
var TYPEEN = { "IMAGE": "Image", "TEXT": "Text", "SOUND": "Sound", "VIDEO": "Video", "3D": "3D" };
var PLACEAR = { "Egypt": "مصر", "Saudi Arabia": "السعودية", "Morocco": "المغرب", "Jordan": "الأردن",
  "Turkey": "تركيا", "South Africa": "جنوب أفريقيا", "Greece": "اليونان", "Tunisia": "تونس" };

function ctyName(id) { return isAr() ? (CTYAR[id] || id) : id; }
function typeName(id) { return isAr() ? (TYPEAR[id] || id) : (TYPEEN[id] || id); }
function placeName(id) { return isAr() ? (PLACEAR[id] || id) : id; }
function langName(code) {
  var m = { en: ["الإنجليزية", "English"], de: ["الألمانية", "German"], mul: ["متعددة اللغات", "Multiple languages"],
    es: ["الإسبانية", "Spanish"], fr: ["الفرنسية", "French"], sv: ["السويدية", "Swedish"], nl: ["الهولندية", "Dutch"],
    pl: ["البولندية", "Polish"], it: ["الإيطالية", "Italian"], cs: ["التشيكية", "Czech"], ca: ["الكاتالونية", "Catalan"],
    hu: ["المجرية", "Hungarian"], lt: ["الليتوانية", "Lithuanian"], et: ["الإستونية", "Estonian"], fi: ["الفنلندية", "Finnish"],
    da: ["الدنماركية", "Danish"], ro: ["الرومانية", "Romanian"], no: ["النرويجية", "Norwegian"], el: ["اليونانية", "Greek"],
    hr: ["الكرواتية", "Croatian"], bg: ["البلغارية", "Bulgarian"], pt: ["البرتغالية", "Portuguese"], sl: ["السلوفينية", "Slovenian"],
    lv: ["اللاتفية", "Latvian"], sk: ["السلوفاكية", "Slovak"], sr: ["الصربية", "Serbian"], ru: ["الروسية", "Russian"],
    is: ["الآيسلندية", "Icelandic"], uk: ["الأوكرانية", "Ukrainian"], eu: ["الباسكية", "Basque"], ga: ["الأيرلندية", "Irish"],
    tr: ["التركية", "Turkish"], sq: ["الألبانية", "Albanian"], cy: ["الويلزية", "Welsh"], he: ["العبرية", "Hebrew"],
    gd: ["الغيلية الإسكتلندية", "Scottish Gaelic"], mk: ["المقدونية", "Macedonian"], bs: ["البوسنية", "Bosnian"], mt: ["المالطية", "Maltese"] };
  var x = m[code];
  return x ? t(x[0], x[1]) : code;
}

/* ---------------------------------------------------------------- formatting */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s === null || s === undefined ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function nd(s) { return '<bdi class="nd">' + s + "</bdi>"; }
function nfmt(v) {
  if (v === null || v === undefined || !isFinite(v)) return "—";
  var s = Math.round(v).toString(), out = "";
  for (var i = 0; i < s.length; i++) {
    if (i > 0 && (s.length - i) % 3 === 0) out += ",";
    out += s[i];
  }
  return out;
}
function fmt(v, dec) {
  if (v === null || v === undefined || !isFinite(v)) return "—";
  if (dec === 0 || dec === undefined) return nfmt(v);
  return v.toFixed(dec);
}
function pct(v, dec) { return (v === null || v === undefined || !isFinite(v)) ? "—" : fmt(v, dec === undefined ? 1 : dec) + "%"; }
function share(a, b) { return (b ? (a / b) * 100 : null); }
function sum(arr, f) { var s = 0; for (var i = 0; i < arr.length; i++) s += (f ? f(arr[i]) : arr[i]); return s; }
function pearson(pairs) {
  var n = pairs.length;
  if (n < 3) return null;
  var sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
  pairs.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; syy += p[1] * p[1]; sxy += p[0] * p[1]; });
  var num = n * sxy - sx * sy;
  var den = Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
  return den === 0 ? null : num / den;
}
function medianOf(values) {
  var v = values.slice().sort(function (a, b) { return a - b; });
  if (!v.length) return null;
  var m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
}

/* ---------------------------------------------------------------- rights */
/* Every rights statement Europeana publishes, grouped into families so the
   app can say plainly what reuse is allowed. The URI is the authority; the
   family only groups URIs that mean the same thing. */
function rfam(uri) {
  var u = String(uri || "").toLowerCase();
  if (/publicdomain\/zero/.test(u)) return "cc0";
  if (/publicdomain\/mark/.test(u)) return "pdm";
  if (/rightsstatements\.org\/vocab\/inc-edu/.test(u)) return "inc-edu";
  if (/rightsstatements\.org\/vocab\/inc-ow-eu/.test(u)) return "inc-ow";
  if (/rightsstatements\.org\/vocab\/inc/.test(u)) return "inc";
  if (/rightsstatements\.org\/vocab\/noc-oklr/.test(u)) return "noc-oklr";
  if (/rightsstatements\.org\/vocab\/noc-nc/.test(u)) return "noc-nc";
  if (/rightsstatements\.org\/vocab\/cne/.test(u)) return "cne";
  if (/licenses\/by-nc/.test(u)) return "by-nc";
  if (/licenses\/by-nd/.test(u)) return "by-nd";
  if (/licenses\/by-sa/.test(u)) return "by-sa";
  if (/licenses\/by/.test(u)) return "by";
  return "other";
}
var FAM = {
  "cc0":      { en: "CC0 1.0 (public-domain dedication)", ar: "CC0 1.0 (تنازل عن الحقوق)", open: true,  comm: true,  short: "CC0" },
  "pdm":      { en: "Public Domain Mark 1.0",             ar: "علامة الملكية العامة 1.0",   open: true,  comm: true,  short: "PDM" },
  "by":       { en: "CC BY (attribution)",                ar: "CC BY (نسبة العمل)",         open: true,  comm: true,  short: "BY" },
  "by-sa":    { en: "CC BY-SA (attribution, share-alike)",ar: "CC BY-SA (نسبة العمل، بالمثل)", open: true, comm: true, short: "BY-SA" },
  "by-nc":    { en: "CC BY-NC (non-commercial)",          ar: "CC BY-NC (غير تجاري)",       open: false, comm: false, short: "BY-NC" },
  "by-nd":    { en: "CC BY-ND (no derivatives)",          ar: "CC BY-ND (بدون تعديل)",      open: false, comm: false, short: "BY-ND" },
  "inc":      { en: "In Copyright",                       ar: "محفوظ الحقوق",               open: false, comm: false, short: "InC" },
  "inc-edu":  { en: "In Copyright – educational use permitted", ar: "محفوظ الحقوق – استخدام تعليمي مسموح", open: false, comm: false, short: "InC-EDU" },
  "inc-ow":   { en: "In Copyright – orphan work (EU)",    ar: "محفوظ الحقوق – عمل يتيم (الاتحاد الأوروبي)", open: false, comm: false, short: "InC-OW" },
  "noc-oklr": { en: "No Copyright – other known legal restrictions", ar: "لا حقوق نشر – قيود قانونية أخرى معروفة", open: false, comm: false, short: "NoC-OKLR" },
  "noc-nc":   { en: "No Copyright – non-commercial use only", ar: "لا حقوق نشر – استخدام غير تجاري فقط", open: false, comm: false, short: "NoC-NC" },
  "cne":      { en: "Copyright not evaluated",            ar: "الحقوق لم تُقيَّم",           open: false, comm: false, short: "CNE" },
  "other":    { en: "Other statement",                    ar: "بيان آخر",                   open: false, comm: false, short: "other" }
};
function famOf(uri) { return FAM[rfam(uri)] || FAM.other; }
var RIGHTS_FAM = (function () {
  var m = {}, order = [];
  RIGHTS.forEach(function (r) {
    var k = rfam(r.id);
    if (!m[k]) { m[k] = { key: k, count: 0, uris: [] }; order.push(k); }
    m[k].count += r.count;
    m[k].uris.push(r.id);
  });
  order.sort(function (a, b) { return m[b].count - m[a].count; });
  return order.map(function (k) { return m[k]; });
})();
var COMMERCIAL = sum(RIGHTS_FAM.filter(function (f) { return FAM[f.key].comm; }), function (f) { return f.count; });
var NONCOMMERCIAL = sum(RIGHTS_FAM.filter(function (f) { return !FAM[f.key].comm; }), function (f) { return f.count; });

/* ---------------------------------------------------------------- entities */
/* One uniform accessor so every screen can look at the whole catalogue, a
   country, or a place subject with the same code. */
var ENT = [];
function buildEntities() {
  ENT.push({ key: "ALL", en: "The whole catalogue", ar: "المكتبة كلها", total: TOTAL, types: TYPES,
             reuse: REUSE, decades: DEC, dproviders: DPROVS, langs: LANGS, rights: RIGHTS });
  Object.keys(CTYX).forEach(function (c) {
    var x = CTYX[c];
    ENT.push({ key: "C:" + c, en: c, ar: CTYAR[c] || c, total: byCountry(c), types: x.types, reuse: x.reuse,
               decades: x.decades, dproviders: x.dataProviders, langs: x.languages, rights: x.rights, cty: c });
  });
  Object.keys(SUB).forEach(function (s) {
    var x = SUB[s];
    ENT.push({ key: "S:" + s, en: s + " (as a place)", ar: (PLACEAR[s] || s) + " (كمكان)", total: x.total,
               types: x.types, reuse: x.reuse, decades: x.decades, dproviders: x.dataProviders,
               langs: x.languages, rights: x.rights, place: s });
  });
}
function byCountry(c) { for (var i = 0; i < CTYS.length; i++) if (CTYS[i].id === c) return CTYS[i].count; return 0; }
function ent(key) { for (var i = 0; i < ENT.length; i++) if (ENT[i].key === key) return ENT[i]; return null; }
function hasDetail(c) { return !!CTYX[c]; }
function entName(e) { return isAr() ? e.ar : e.en; }
function typeCount(e, id) { for (var i = 0; i < e.types.length; i++) if (e.types[i].label === id) return e.types[i].count; return 0; }
function reuseCount(e, id) { for (var i = 0; i < e.reuse.length; i++) if (e.reuse[i].label === id) return e.reuse[i].count; return 0; }
function mediaCount(flag) {
  for (var i = 0; i < MEDIA.length; i++) if (MEDIA[i].label === flag) return MEDIA[i].count;
  return 0;
}
function openShare(e) { return share(reuseCount(e, "open"), e.total); }
function permShare(e) { return share(reuseCount(e, "permission"), e.total); }
function restrShare(e) { return share(reuseCount(e, "restricted"), e.total); }
function decTotal(list) { return sum(list, function (x) { return x.count; }); }
function decRange(list, a, b) { return list.filter(function (x) { return x.from >= a && x.from <= b; }); }
function completeDecades(list) {
  var yr = Number((M.snapshot_utc || "").slice(0, 4)) || 2026;
  return list.filter(function (x) { return x.to < yr; });
}
function decPeak(list) { var best = null; list.forEach(function (x) { if (!best || x.count > best.count) best = x; }); return best; }
function decLabel(x) { return x.from + "–" + (x.to % 100 === 9 ? x.to : x.to); }
function decShort(x) { return String(x.from); }

/* ---------------------------------------------------------------- inequality */
/* Gini, HHI and Shannon entropy over a list of counts. Each is computed from the
   list it is given and nothing else, so a truncated list says so in its own
   caption rather than pretending to describe the whole population. */
function giniOf(values) {
  var v = values.slice().sort(function (a, b) { return a - b; }), n = v.length, tot = sum(v);
  if (!n || !tot) return null;
  var acc = 0;
  for (var i = 0; i < n; i++) acc += (i + 1) * v[i];
  return (2 * acc) / (n * tot) - (n + 1) / n;
}
function hhiOf(values) {
  var tot = sum(values);
  if (!tot) return null;
  var s = 0;
  values.forEach(function (x) { s += (x / tot) * (x / tot); });
  return s * 10000;
}
function entOf(values) {
  var tot = sum(values);
  if (!tot) return null;
  var h = 0;
  values.forEach(function (x) { if (x > 0) h -= (x / tot) * Math.log(x / tot); });
  return h;
}
function entMax(n) { return n > 1 ? Math.log(n) : null; }
function listOf(list, label) { var v = 0; (list || []).forEach(function (x) { if (x.label === label) v = x.count; }); return v; }

/* ---------------------------------------------------------------- country view */
function ctyOpenN(id) { return listOf(CTYA[id] && CTYA[id].reuse, "open"); }
function ctyOpenPct(id) { var c = byCountry(id); return c ? share(ctyOpenN(id), c) : null; }
function ctyRestrPct(id) { var c = byCountry(id); return c ? share(listOf(CTYA[id] && CTYA[id].reuse, "restricted"), c) : null; }
function ctyPermPct(id) { var c = byCountry(id); return c ? share(listOf(CTYA[id] && CTYA[id].reuse, "permission"), c) : null; }
function ctyTypeN(id, ty) { return listOf(CTYA[id] && CTYA[id].types, ty); }
function ctyTypePct(id, ty) { var c = byCountry(id); return c ? share(ctyTypeN(id, ty), c) : null; }
function ctyEnt(id) {
  return entOf(["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"].map(function (ty) { return ctyTypeN(id, ty); }));
}
function typeOpenPct(ty) { var n = typeCount(ENT[0], ty); return n ? share(listOf(TD[ty] && TD[ty].reuse, "open"), n) : null; }
function typeRestrPct(ty) { var n = typeCount(ENT[0], ty); return n ? share(listOf(TD[ty] && TD[ty].reuse, "restricted"), n) : null; }
function typePermPct(ty) { var n = typeCount(ENT[0], ty); return n ? share(listOf(TD[ty] && TD[ty].reuse, "permission"), n) : null; }
function typeMediaPct(ty) { var n = typeCount(ENT[0], ty); return n ? share(listOf(TD[ty] && TD[ty].media, "true"), n) : null; }
function typeRankBy(f) {
  return ["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"].map(function (ty) { return { ty: ty, v: f(ty) }; })
    .sort(function (a, b) { return b.v - a.v; });
}
function typeCountryN(ty, c) { return listOf(TCY[ty], c); }
function typeDec(ty) { return TDEC[ty] || []; }
function typeDecN(ty, from) { var v = 0; typeDec(ty).forEach(function (x) { if (x.from === from) v = x.count; }); return v; }
function typeDecTotal(ty) { return sum(typeDec(ty), function (x) { return x.count; }); }
function decMedianOf(list) {
  var tot = sum(list, function (x) { return x.count; });
  if (!tot) return null;
  var run = 0;
  for (var i = 0; i < list.length; i++) { run += list[i].count; if (run >= tot / 2) return list[i]; }
  return list[list.length - 1];
}
function bigCountries(min) { return CTYS.filter(function (c) { return c.count >= (min || 200000); }); }
function dominantType(id) {
  var best = null;
  ["IMAGE", "TEXT", "SOUND", "VIDEO", "3D"].forEach(function (ty) {
    var n = ctyTypeN(id, ty);
    if (!best || n > best.count) best = { label: ty, count: n };
  });
  return best;
}

/* ---------------------------------------------------------------- charts */
function niceTicks(min, max, count) {
  var span = max - min;
  if (span <= 0) span = Math.abs(max) || 1;
  var step = Math.pow(10, Math.floor(Math.log(span / count) / Math.LN10));
  var err = (span / count) / step;
  if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
  var out = [], v = Math.ceil(min / step) * step;
  for (; v <= max + step * 0.001; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}
function svgLine(lines, opts) {
  opts = opts || {};
  var W = 940, H = opts.height || 340, ml = 64, mr = 18, mt = 14, mb = 34;
  var x0 = opts.x0, x1 = opts.x1, dec = opts.dec === undefined ? 0 : opts.dec;
  var all = [];
  lines.forEach(function (L) { L.pts.forEach(function (p) { if (p[1] !== null) all.push(p[1]); }); });
  if (!all.length) return '<div class="note">' + t("لا توجد بيانات للرسم.", "No data to plot.") + "</div>";
  var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
  var pad = (hi - lo) * 0.08 || Math.abs(hi) * 0.08 || 1;
  lo = Math.max(0, lo - pad); hi = hi + pad;
  var ticks = niceTicks(lo, hi, 5);
  lo = Math.min(lo, ticks[0]); hi = Math.max(hi, ticks[ticks.length - 1]);
  function X(y) { return ml + ((y - x0) / (x1 - x0)) * (W - ml - mr); }
  function Y(v) { return mt + (1 - (v - lo) / (hi - lo)) * (H - mt - mb); }
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  ticks.forEach(function (v) {
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="#e4e9ec" stroke-width="1"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + nfmt(v) + "</text>";
  });
  var steps = [1, 2, 5, 10, 20, 25, 50, 100], step = steps[steps.length - 1];
  for (var si = 0; si < steps.length; si++) { if ((x1 - x0) / steps[si] <= 9) { step = steps[si]; break; } }
  for (var yy = x0; yy <= x1; yy += step) {
    s += '<text x="' + X(yy).toFixed(1) + '" y="' + (H - mb + 18) + '" text-anchor="middle" font-size="11" fill="#5a6a76">' + yy + "</text>";
  }
  lines.forEach(function (L) {
    var d = "", open = false;
    L.pts.forEach(function (p) {
      if (p[1] === null) { open = false; return; }
      d += (open ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1) + " ";
      open = true;
    });
    s += '<path d="' + d + '" fill="none" stroke="' + L.color + '" stroke-width="' + (L.width || 2.2) + '"' +
      (L.dash ? ' stroke-dasharray="6 5"' : "") + ' stroke-linejoin="round" stroke-linecap="round"/>';
    L.pts.forEach(function (p) {
      if (p[1] === null) return;
      s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="' + (L.dot === false ? 0 : 2.4) + '" fill="' + L.color + '">' +
        "<title>" + esc(L.label + " · " + p[0] + ": " + fmt(p[1], dec)) + "</title></circle>";
    });
  });
  s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + (H - mb) + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function legend(lines) {
  var h = '<div class="legend">';
  lines.forEach(function (L) {
    h += '<span><i style="background:' + L.color + (L.dash ? ";background:repeating-linear-gradient(90deg," + L.color + " 0 5px,transparent 5px 9px)" : "") + '"></i>' + esc(L.label) + "</span>";
  });
  return h + "</div>";
}
var COLORS = ["#1f4e79", "#0d6b62", "#a9551a", "#6b4c9a", "#2b7a3d", "#8c2f39", "#4a6b8a", "#8a6d3b"];
function svgBars(items, opts) {
  opts = opts || {};
  var dec = opts.dec === undefined ? 0 : opts.dec;
  var W = 940, rowH = opts.rowH || 30, ml = opts.ml || 170, mr = 118, mt = 8, mb = 22;
  var H = mt + items.length * rowH + mb;
  var hi = Math.max.apply(null, items.map(function (x) { return x.v; })) || 1;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  items.forEach(function (it, i) {
    var y = mt + i * rowH + 5, w = Math.max(1, (it.v / hi) * (W - ml - mr));
    s += '<text x="' + (ml - 10) + '" y="' + (y + 14) + '" text-anchor="end" font-size="12" fill="#0f1d26">' + esc(it.label) + "</text>";
    s += '<rect x="' + ml + '" y="' + y + '" width="' + w.toFixed(1) + '" height="19" rx="3" fill="' + (it.color || COLORS[0]) + '"><title>' +
      esc(it.label + ": " + fmt(it.v, dec) + (it.note ? " · " + it.note : "")) + "</title></rect>";
    s += '<text x="' + (ml + w + 8).toFixed(1) + '" y="' + (y + 14) + '" font-size="12" fill="#2f404b">' + fmt(it.v, dec) +
      (it.suffix ? ' <tspan fill="#5a6a76" font-size="10.5">' + esc(it.suffix) + "</tspan>" : "") + "</text>";
  });
  s += '<line x1="' + ml + '" x2="' + ml + '" y1="' + mt + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}

/* ---------------------------------------------------------------- ui bits */
function formula(txt) { return '<div class="formula">' + esc(txt) + "</div>"; }
function note(txt, cls) { return '<div class="note' + (cls ? " " + cls : "") + '">' + txt + "</div>"; }
function concl(txt) { return '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + txt + "</div>"; }
function cap(txt) { return '<div class="cap">' + txt + "</div>"; }
function tbl(headers, rows, cls) {
  var h = '<div class="scroll"><table' + (cls ? ' class="' + cls + '"' : "") + "><thead><tr>";
  headers.forEach(function (x) { h += "<th>" + esc(x) + "</th>"; });
  h += "</tr></thead><tbody>";
  rows.forEach(function (r) {
    h += "<tr>";
    r.forEach(function (c, i) {
      if (c && c.html !== undefined) h += "<td" + (i ? ' class="num"' : "") + ">" + c.html + "</td>";
      else h += "<td" + (i ? ' class="num"' : "") + ">" + (c === null || c === undefined ? "—" : esc(c)) + "</td>";
    });
    h += "</tr>";
  });
  return h + "</tbody></table></div>";
}
function figs(items) {
  var h = '<div class="figs">';
  items.forEach(function (it) {
    h += '<div class="fig"><div class="fl">' + esc(it[0]) + '</div><div class="fv">' + esc(it[1]) +
      (it[2] ? '<span class="fu">' + esc(it[2]) + "</span>" : "") + "</div>" +
      (it[3] ? '<div class="fn">' + esc(it[3]) + "</div>" : "") + "</div>";
  });
  return h + "</div>";
}
function explainHtml(e) {
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" + t(e.where[0], e.where[1]) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function ex(key) { return explainHtml(EX[key]); }

/* ---------------------------------------------------------------- explanations */
var EX = {
 "screen:overview": {
  what: ["الشاشة دي بتعرض حجم المكتبة: كام سجل، من كام بلد، مين الجهات اللي بتضيفه، وكام منه مفتوح للاستخدام، وكام منه مرتبط بمصر.",
         "This screen shows the size of the catalogue: how many records, from how many countries, which institutions add them, how much is open for reuse, and how much relates to Egypt."],
  ana: ["زي لوحة مطار: أول حاجة تشوفها هي عدد الرحلات والوجهات، وبعدها تبدأ تسأل عن التفاصيل.",
         "Like an airport board: the first thing you see is the number of flights and destinations, then you start asking for detail."],
  where: ["كل الأرقام من واجهة Europeana البحثية، سُحبت مرة واحدة في تاريخ مكتوب في صفحة المصادر، ومخزّنة جوه الملف نفسه.",
          "Every figure comes from the Europeana Search API, downloaded once on the date written on the sources screen and stored inside this file."],
  why: ["قبل أي تحليل، لازم تعرف حجم الحاجة اللي بتتكلم عنها ومين اللي بناها. الرقم الكبير مش دليل جودة، لكنه بيحدد شكل أي استنتاج بعده.",
         "Before any analysis you need to know how big the thing is and who built it. A large number is not evidence of quality, but it sets the shape of every conclusion after it."]
 },
 "screen:series": {
  what: ["الرسم بيوزّع سجلات المكتبة على عقود الزمن، حسب سنة إنشاء أو نشر الشيء الأصلي، مش حسب يوم إضافته للمكتبة.",
         "The chart spreads the catalogue's records across decades, by the year the original object was created or published, not the day it was added to the catalogue."],
  ana: ["زي ما ترتّب مكتبة بيوت قديمة حسب تاريخ طباعة كل كتاب، مش حسب اليوم اللي اشتريته فيه.",
         "Like sorting an old house library by each book's printing date, not by the day you bought it."],
  where: ["حقل السنة في بيانات Europeana. سنين كتير مش موجودة أصلاً في السجل، والبرنامج بيسيبها فراغ ومش بيقدّرها.",
          "The year field in Europeana's metadata. Many records carry no year at all, and the app leaves those as gaps rather than estimating them."],
  why: ["بيقول إيه نوع التراث اللي اتحوّل رقمياً فعلاً، وإيه اللي لسه بره المكتبة الرقمية. الفترات الفاضية بتحدد فجوات في التغطية، مش غياب في الواقع.",
         "It shows which heritage actually got digitised and which is still outside the digital library. Empty periods mark gaps in coverage, not absence in the world."]
 },
 "screen:compare": {
  what: ["بيحط البلدان جنب بعض على نفس المقياس: عدد السجلات، ونصيب كل نوع، ونسبة المفتوح للاستخدام.",
         "It puts countries side by side on the same measure: number of records, the share of each type, and the share that is open for reuse."],
  ana: ["زي ما تقارن فروع سلسلة متاجر: الفرع اللي عنده بضاعة أكتر مش بالضرورة الأفضل تنظيمًا.",
         "Like comparing branches of a shop chain: the branch with more stock is not necessarily the better organised one."],
  where: ["حقل بلد الجهة المانحة في Europeana. البلد هنا بلد المؤسسة اللي أضافت السجل، ومش بالضرورة مكان الشيء نفسه.",
          "Europeana's provider-country field. The country here is where the contributing institution sits, not necessarily where the object is from."],
  why: ["بيوضح إن المكتبة مش موزعة بالتساوي، وإن حجم بلد في المكتبة بيقول حاجة عن برامج الرقمنة عنده أكتر مما بيقول عن ثراء تراثه.",
         "It shows the catalogue is not evenly spread, and that a country's size in it says more about its digitisation programmes than about the richness of its heritage."]
 },
 "screen:simulate": {
  what: ["بياخد آخر عقد كامل مقاس، ويطبّق عليه معدل نمو تختاره، ويطلع عقداً متوقعاً. الرقم المتوقع مكتوب عليه «إسقاط» وبيتفرز بصرياً عن المقاس.",
         "It takes the last complete measured decade, applies a growth rate you choose, and produces a projected decade. Projected numbers are labelled and shown separately from measured ones."],
  ana: ["زي ما تحسب إيجار البيت بعد خمس سنين لو زاد 10% كل سنة: الحساب سهل، والنتيجة بتعتمد على الافتراض كله.",
         "Like working out rent in five years at 10% a year: the arithmetic is easy and the whole answer rests on the assumption."],
  where: ["العقد المقاس من بيانات Europeana نفسها. معدل النمو افتراض بتحدده أنت، ومش رقم منشور من المصدر.",
          "The measured decade comes from Europeana's own data. The growth rate is an assumption you set, not a published figure."],
  why: ["عشان تشوف حساسية النتيجة للافتراض: نفس العقد ممكن يوصل لضعف الرقم أو نصه بمعدلين مختلفين، والاتنين مش منشورين.",
         "So you can see how sensitive the answer is to the assumption: the same decade can double or halve under two rates, and neither is published."]
 },
 "screen:analyses": {
  what: ["كل تحليل بيحسب أرقامه من اللقطة المخزّنة وقت العرض، وبيعرض المعادلة بالأرقام الحقيقية والافتراض والخلاصة.",
         "Each analysis computes its figures from the stored snapshot at display time and shows the formula with real numbers, the assumption and the conclusion."],
  ana: ["زي ما تحل مسألة على السبورة: كل خطوة مكتوبة، فتقدر تراجعها سطر بسطر.",
         "Like solving a problem on a board: every step is written down, so you can check it line by line."],
  where: ["من نفس اللقطة المخزّنة، بدون أي رقم من خارج Europeana. مفيش أي ملء فراغات ولا تقدير مخفي.",
          "From the same stored snapshot, with no number from outside Europeana. There is no gap filling and no hidden estimation."],
  why: ["عشان تقدر تتحقق من أي رقم بنفسك، وتشوف الفرق بين «الرقم اللي اتقاس» و«الرقم اللي اتحسب» و«الرقم اللي اتوقّع».",
         "So you can check any figure yourself and see the difference between a measured number, a computed one and a projected one."]
 },
 "screen:sources": {
  what: ["مين نشر البيانات، تحت أي ترخيص، إزاي اتسحبت، وإيه اللي البيانات دي مش بتقوله.",
         "Who published the data, under which licence, how it was downloaded, and what these data do not say."],
  ana: ["زي صفحة المكوّنات على علبة أكل: بتقول إيه جواها ومين صنعها، عشان تعرف إيه اللي مش موجود فيها كمان.",
         "Like the ingredients panel on a food packet: it says what is inside and who made it, so you also know what is not in there."],
  where: ["صفحة البيانات على بوابة data.europa.eu، وتوثيق واجهة Europeana، وترخيص CC0 اللي بتعلنه Europeana لبياناتها الوصفية.",
          "The dataset page on data.europa.eu, Europeana's API documentation, and the CC0 licence Europeana declares for its metadata."],
  why: ["عشان تعرف بالظبط إيه اللي مسموح تعمله بالبيانات، وإيه اللي لأ، وتقدر تعيد نفس الأرقام بنفسك.",
         "So you know exactly what you may and may not do with the data, and can reproduce the same figures yourself."]
 },
 "ctl:lang": {
  what: ["زر بتبدّل بيه لغة البرنامج بين العربي والإنجليزي، والقائمة اللي جنبه بتحدد اللغة اللي يفتح بيها المرة الجاية.",
         "A button that switches the app between Arabic and English, and the list beside it sets the language it opens with next time."],
  ana: ["زي ما تختار لغة القائمة في التلفزيون: التغيير فوري، والاختيار بيفضل محفوظ.",
         "Like choosing the menu language on a TV: the change is instant and the choice is remembered."],
  where: ["إعداد محلي على جهازك، محفوظ في المتصفح، ومش بيتبعت لأي مكان.",
          "A local setting on your device, stored by the browser, not sent anywhere."],
  why: ["عشان تفتح البرنامج باللغة اللي تريحك، وتغيّرها في أي لحظة من غير ما تفقد مكانك.",
         "So you can open the app in the language you prefer and switch at any moment without losing your place."]
 },
 "ctl:entity": {
  what: ["قائمة بتختار منها: المكتبة كلها، أو بلد من البلدان، أو مكان زي مصر بيتتبعه كموضوع في السجلات.",
         "A list to choose from: the whole catalogue, one country, or a place such as Egypt followed as a subject across records."],
  ana: ["زي ما تختار فلتر على الكاميرا: نفس المشهد، لكن بجزء واحد واضح.",
         "Like choosing a filter on a camera: the same scene, with one part brought into focus."],
  where: ["البلد من حقل بلد الجهة المانحة. المكان من البحث في حقل المكان في البيانات الوصفية، وده مش نفس حقل البلد.",
          "The country comes from the provider-country field. The place comes from a search on the place field in the metadata, which is not the same field as country."],
  why: ["عشان تفرّق بين «مؤسسة في هولندا» و«سجل عن مصر محفوظ في هولندا». الاتنين أرقام مختلفة ومعناها مختلف.",
         "So you can tell “an institution in the Netherlands” from “a record about Egypt kept in the Netherlands”. They are different numbers with different meanings."]
 },
 "ctl:export": {
  what: ["زرار بيحمّل الأرقام اللي على الشاشة كملف CSV يفتح في Excel، بكل رقم وعنوانه.",
         "A button that downloads the numbers on screen as a CSV file that opens in Excel, with every figure and its label."],
  ana: ["زي ما تصوّر الصفحة، لكن بدل صورة بتاخد الجدول نفسه قابل للتعديل.",
         "Like taking a photo of the page, except you get the table itself, editable."],
  where: ["من نفس اللقطة المخزّنة، بدون أي تعديل. الملف بيتنزل على جهازك.",
          "From the same stored snapshot, unadjusted. The file downloads to your device."],
  why: ["عشان تكمل شغلك في Excel أو تبعت الأرقام لحد يتحقق منها.",
         "So you can continue in Excel or send the numbers to someone to check."]
 },
 "ctl:simrate": {
  what: ["معدل النمو اللي بتفترضه لكل عقد. مش رقم منشور من Europeana، ده افتراض بتحدده أنت.",
         "The growth rate you assume per decade. It is not a figure published by Europeana; it is an assumption you set."],
  ana: ["زي ما تسأل: لو المصروف زاد 5% كل سنة، هيبقى كام بعد عشر سنين؟ الإجابة بتاعة الحساب، مش بتاعة الواقع.",
         "Like asking: if spending rises 5% a year, what will it be in ten years? The answer belongs to the arithmetic, not to reality."],
  where: ["افتراض منك. الأرقام المقاسة اللي المعادلة بتبدأ منها من اللقطة المخزّنة.",
          "An assumption from you. The measured numbers the formula starts from come from the stored snapshot."],
  why: ["عشان تشوف بسرعة إن نفس البيانات بتدي نتايج مختلفة جداً حسب الافتراض، وتقرر إيه الافتراض المعقول.",
         "So you can see quickly that the same data give very different answers under different assumptions, and decide which assumption is reasonable."]
 },
 "method:source": {
  what: ["المصدر هو مجموعة بيانات Europeana على بوابة data.europa.eu: وصف وصفي لأكثر من 63 مليون شيء تراثي رقمي من مؤسسات أوروبية.",
         "The source is the Europeana dataset on the data.europa.eu portal: metadata descriptions of more than 63 million digitised cultural-heritage objects from European institutions."],
  ana: ["زي فهرس مكتبة ضخمة: مش الكتب نفسها، لكن بطاقة لكل كتاب تقول مين صاحبه وإيه موضوعه وفين موجود.",
         "Like a huge library index: not the books themselves, but a card for each book saying who made it, what it is about and where it is held."],
  where: ["واجهة Europeana البحثية (Search API). كل رقم في البرنامج جه من طلب واحد محدد، والطلبات كلها متسجلة في ملف التحقق.",
          "Europeana's Search API. Every figure came from one specific request, and all requests are recorded in the verification file."],
  why: ["عشان تعرف إن اللي بتشوفه وصف للأشياء، مش الأشياء نفسها. الوصف ممكن يكون ناقص أو غلط من المصدر، ومش بيقول حاجة عن جودة الصورة أو الملف.",
         "So you know you are looking at descriptions of objects, not the objects. A description can be incomplete or wrong at source, and says nothing about the quality of the image or file."]
 },
 "method:licence": {
  what: ["ترخيص البيانات الوصفية نفسها، وترخيص كل شيء رقمي على حدة. الاتنين مختلفين، والبرنامج بيفرّق بينهم.",
         "The licence of the metadata itself, and the licence of each digital object. They are different, and the app keeps them apart."],
  ana: ["زي كتالوج معرض: الكتالوج نفسه ملك عام تقدر تصوّره، لكن اللوحة اللي جواه ليها مالك وشرط.",
         "Like an exhibition catalogue: the catalogue itself is public and you may photograph it, but each painting inside has an owner and a condition."],
  where: ["Europeana تعلن أن البيانات الوصفية تحت CC0. حقوق كل شيء رقمي مكتوبة في حقل الحقوق في السجل نفسه، والبرنامج بيحصيها زي ما هي.",
          "Europeana declares its metadata under CC0. Each object's rights are recorded in the record's own rights field, and the app counts them as they are."],
  why: ["عشان تعرف إن «البيانات مفتوحة» مش معناها «كل الصور مسموح تستخدمها تجارياً». الفرق ده هو أهم سطر في المشروع كله لو هتبني عليه منتج.",
         "So you know “open data” does not mean “every image may be used commercially”. That difference is the most important line in this project if you build a product on it."]
 },
 "method:limits": {
  what: ["حدود لازم تعرفها قبل ما تبني قراراً على الأرقام دي.",
         "Limits you should know before building a decision on these figures."],
  ana: ["زي خريطة الطريق: بتوصلك، لكنها مش صورة فضائية لكل حجر.",
         "Like a road map: it gets you there, but it is not a satellite photo of every stone."],
  where: ["مكتوبة في نفس صفحة المصادر، وكل واحدة منها مربوطة برقم في البرنامج يقدر يوضحها.",
          "Written on this same sources screen, each one tied to a figure in the app that can show it."],
  why: ["عشان ماتبنيش قرار كبير على رقم وصفي كأنه إحصاء دقيق، وتعرف الفرق بين «موجود في الفهرس» و«موجود في الواقع».",
         "So you do not build a big decision on a descriptive count as if it were a precise census, and you know the difference between “in the index” and “in the world”."]
 }
};

/* ---------------------------------------------------------------- tabs & state */
var TABS = [
  { id: "overview", ar: "نظرة عامة", en: "Overview" },
  { id: "series", ar: "السلاسل الزمنية", en: "Series" },
  { id: "compare", ar: "المقارنة", en: "Comparison" },
  { id: "simulate", ar: "محاكاة", en: "Simulation" },
  { id: "analyses", ar: "التحليلات", en: "Analyses" },
  { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];
var state = {
  screen: "overview", lang: LANG, anaQ: "", jump: null,
  series: { ent: "ALL" },
  compare: { n: 12 },
  sim: { ent: "ALL", rate: 0.03, horizon: 2, target: null, shareTarget: 60, mediaTarget: 95, mediaPace: 1 }
};
function setHash() {
  var h = "#" + state.screen;
  if (state.screen === "series") h += "/" + state.series.ent;
  if (state.screen === "analyses" && state.jump) h += "/" + state.jump;
  try { history.replaceState(null, "", h); } catch (e) {}
}
function readHash() {
  var m = /^#([a-z]+)(?:\/(.+))?$/.exec(location.hash || "");
  if (!m) return;
  var s = m[1];
  if (["overview", "series", "compare", "simulate", "analyses", "sources"].indexOf(s) < 0) return;
  state.screen = s;
  if (s === "series" && m[2] && ent(decodeURIComponent(m[2]))) state.series.ent = decodeURIComponent(m[2]);
  if (s === "analyses" && m[2] && /^\d+$/.test(m[2])) state.jump = Number(m[2]);
}
function renderTabs() {
  var h = "";
  TABS.forEach(function (x) {
    h += '<button type="button" role="tab" data-tab="' + x.id + '" aria-selected="' + (state.screen === x.id) + '">' + esc(t(x.ar, x.en)) + "</button>";
  });
  el("tabs").innerHTML = h;
}
function renderHead() {
  el("appTitle").textContent = t("يوروبيانا — Europeana", "Europeana");
  el("appSub").textContent = t("فهرس التراث الثقافي الأوروبي — " + nfmt(TOTAL) + " سجل", nfmt(TOTAL) + " catalogue records of European cultural heritage");
  el("lblDefault").textContent = t("لغة الفتح:", "Opens in:");
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === LANG));
  });
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = t("يوروبيانا — Europeana: فهرس التراث الثقافي الأوروبي", "Europeana: the European cultural-heritage catalogue");
}
function setLang(l) { LANG = l === "en" ? "en" : "ar"; lsSet("eu.lang", LANG); render(); }
function setDefLang(l) { DEFLANG = l === "en" ? "en" : "ar"; lsSet("eu.deflang", DEFLANG); renderHead(); }
function renderFoot() {
  el("foot").innerHTML = '<div class="foot-in"><div>' +
    t("المصدر: Europeana Foundation، عبر واجهة Europeana البحثية. البيانات الوصفية تحت CC0 1.0. حقوق كل شيء رقمي منشورة في سجلها. لقطة " + M.snapshot_utc + ".",
      "Source: Europeana Foundation, via the Europeana Search API. Metadata under CC0 1.0. Each object's rights are published in its own record. Snapshot " + M.snapshot_utc + ".") +
    '</div><div class="foot-set"><label>' + t("لغة الفتح", "Default language") +
    ' <select data-deflang aria-label="' + t("لغة الفتح", "Default language") + '"><option value="ar">العربية</option><option value="en">English</option></select></label>' +
    ex("ctl:lang") + "</div></div>";
  var dl = document.querySelector("[data-deflang]");
  if (dl) { dl.value = DEFLANG; dl.addEventListener("change", function () { setDefLang(dl.value); }); }
}

/* =============================================================================
   Screen 1 — overview
   ========================================================================== */
function kpi(label, value, unit, prov) {
  return '<div class="card kpi"><div class="n">' + esc(label) + "</div>" +
    '<div class="v">' + esc(value) + (unit ? '<span class="u">' + esc(unit) + "</span>" : "") + "</div>" +
    (prov ? '<div class="prov">' + prov + "</div>" : "") + "</div>";
}
function overviewFacts() {
  var top = CTYS[0], top3 = CTYS.slice(0, 3);
  var top3c = sum(top3, function (x) { return x.count; });
  var pk = decPeak(DEC);
  var out = [];
  out.push(t("<b>" + nfmt(TOTAL) + " سجل</b> في الفهرس، وأكبر بلد مانح هو " + ctyName(top.id) + " بـ " + nfmt(top.count) +
    " سجل (" + pct(share(top.count, TOTAL), 1) + " من المكتبة). أكبر ثلاثة بلدان مع بعض بيمثلوا " + pct(share(top3c, TOTAL), 1) + ".",
    "<b>" + nfmt(TOTAL) + " records</b> in the catalogue, and the largest contributing country is " + top.id + " with " + nfmt(top.count) +
    " records (" + pct(share(top.count, TOTAL), 1) + " of the catalogue). The top three countries together hold " + pct(share(top3c, TOTAL), 1) + "."));
  out.push(t("أكثر من ثلاثة أرباع السجلات (<b>" + pct(share(M.undated, TOTAL), 1) + "</b>) مفيهاش سنة إنشاء منشورة أصلاً، " +
    "فأي كلام عن «التوزيع الزمني» بيتكلم عن الربع اللي فيه سنة بس.",
    "More than three quarters of the records (<b>" + pct(share(M.undated, TOTAL), 1) + "</b>) carry no published creation year at all, " +
    "so anything said about the time distribution describes only the quarter that does."));
  out.push(t("أكثر من نصف المكتبة (<b>" + pct(share(reuseCount(ENT[0], "open"), TOTAL), 1) + "</b>) مفتوح للاستخدام، " +
    "لكن النسبة بتختلف جداً بين نوع ونوع: " + pct(share(reuseCount({ total: typeCount(ENT[0], "IMAGE"), reuse: TD.IMAGE.reuse }, "open"), typeCount(ENT[0], "IMAGE")), 1) +
    " للصور مقابل " + pct(share(reuseCount({ total: typeCount(ENT[0], "SOUND"), reuse: TD.SOUND.reuse }, "open"), typeCount(ENT[0], "SOUND")), 1) + " للصوت.",
    "More than half the catalogue (<b>" + pct(share(reuseCount(ENT[0], "open"), TOTAL), 1) + "</b>) is open for reuse, " +
    "but the share varies sharply by type: " + pct(share(reuseCount({ total: typeCount(ENT[0], "IMAGE"), reuse: TD.IMAGE.reuse }, "open"), typeCount(ENT[0], "IMAGE")), 1) +
    " for images against " + pct(share(reuseCount({ total: typeCount(ENT[0], "SOUND"), reuse: TD.SOUND.reuse }, "open"), typeCount(ENT[0], "SOUND")), 1) + " for sound."));
  out.push(t("مصر موجودة في الفهرس ك<b>مكان</b> في " + nfmt(EG.where) + " سجل (" + pct(share(EG.where, TOTAL), 2) + ")، " +
    "لكن مفيش مؤسسة مصرية في قائمة البلدان المانحة: السجلات دي محفوظة في مؤسسات أوروبية.",
    "Egypt appears in the catalogue as a <b>place</b> in " + nfmt(EG.where) + " records (" + pct(share(EG.where, TOTAL), 2) + "), " +
    "but no Egyptian institution appears in the provider-country list: those records are held by European institutions."));
  return out;
}
function viewOverview() {
  var h = "<h2>" + t("نظرة عامة على المكتبة", "The catalogue at a glance") + "</h2>" +
    '<p class="lede">' + t("كام سجل، من فين، مين بيضيفه، وكام منه مفتوح — كل رقم مسمّى بمصدره.",
      "How many records, from where, who contributes them, and how much is open — every figure named with its source.") + "</p>" + ex("screen:overview");

  var open = reuseCount(ENT[0], "open");
  var pk = decPeak(DEC);
  h += '<div class="grid g4">' +
    kpi(t("إجمالي السجلات", "Records in the catalogue"), nfmt(TOTAL), "", t("Europeana Search API · لقطة " + M.snapshot_utc, "Europeana Search API · snapshot " + M.snapshot_utc)) +
    kpi(t("البلد المانح الأول", "Largest provider country"), pct(share(CTYS[0].count, TOTAL), 1), ctyName(CTYS[0].id), nfmt(CTYS[0].count) + t(" سجل", " records")) +
    kpi(t("سجلات مفتوحة للاستخدام", "Records open for reuse"), pct(share(open, TOTAL), 1), "", nfmt(open) + t(" سجل", " records")) +
    kpi(t("سجلات عن مصر (كمكان)", "Records about Egypt (as a place)"), nfmt(EG.where), "", t("بحث حقل المكان · ", "place-field search · ") + pct(share(EG.where, TOTAL), 2)) +
    kpi(t("سجلات بلا سنة", "Records with no year"), pct(share(M.undated, TOTAL), 1), "", nfmt(M.undated) + t(" سجل", " records")) +
    kpi(t("سجلات بلا ملف وسائط", "Records with no media file"), pct(share(mediaCount("false"), TOTAL), 1), "", nfmt(mediaCount("false")) + t(" سجل", " records")) +
    kpi(t("العقد الأعلى", "Peak decade"), pk.from + "–" + pk.to, "", nfmt(pk.count) + t(" سجل بسنة في العقد ده", " records dated in that decade")) +
    kpi(t("سجلات مجسّمات ثلاثية الأبعاد", "3D records"), nfmt(typeCount(ENT[0], "3D")), "", pct(share(typeCount(ENT[0], "3D"), TOTAL), 2) + t(" من المكتبة", " of the catalogue")) +
    "</div>";

  h += '<div class="card"><h3>' + t("أربع جمل محسوبة من الأرقام فوق", "Four sentences computed from the numbers above") + "</h3>" +
    '<ul class="plain">' + overviewFacts().map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>";

  h += '<div class="card"><h3>' + t("السجلات على عقود الزمن (حسب سنة إنشاء الشيء الأصلي)", "Records by decade of creation") + "</h3>" +
    svgLine([{ label: t("سجلات لها سنة", "Records with a year"), color: COLORS[0], pts: completeDecades(DEC).map(function (x) { return [x.from, x.count]; }) }],
      { x0: 1400, x1: 2010, aria: t("سجلات المكتبة لكل عقد", "Catalogue records per decade") }) +
    cap(t("العقود الكاملة فقط (1400–2019). عقد 2020–2029 مستبعد من الرسم لأنه ناقص في اللقطة (ديسمبر 2026) وفيه " + nfmt(DEC[DEC.length - 1].count) + " سجل حتى تاريخ السحب. أي عقد مش موجود في البيانات بيظهر كفراغ، مش صفر.",
      "Complete decades only (1400–2019). The 2020–2029 decade is excluded from the chart because it is incomplete in the snapshot (December 2026) and holds " + nfmt(DEC[DEC.length - 1].count) + " records as of the pull date. A decade with no records shows as a gap, not a zero.")) +
    ex("screen:series") + "</div>";

  var top = CTYS.slice(0, 10);
  h += '<div class="card"><h3>' + t("أكبر عشرة بلدان مانحة", "The ten largest provider countries") + "</h3>" +
    tbl([t("البلد", "Country"), t("سجلات", "Records"), t("من المكتبة", "Of catalogue"), t("مفتوح", "Open")],
      top.map(function (c) {
        var e = hasDetail(c.id) ? ent("C:" + c.id) : null;
        return [ctyName(c.id), nfmt(c.count), pct(share(c.count, TOTAL), 1), e ? pct(openShare(e), 1) : "—"];
      })) +
    cap(t("«مفتوح» = نسبة السجلات اللي Europeana بتصنفها قابلة لإعادة الاستخدام. البلد = بلد المؤسسة المانحة، مش مكان الشيء.",
      "“Open” = the share of records Europeana classifies as reusable. Country = the contributing institution's country, not where the object is from.")) +
    ex("screen:compare") + "</div>";

  h += '<div class="card"><h3>' + t("إيه اللي المكتبة دي هي بالظبط", "What this catalogue actually is") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("الفهرس بيوصف أشياء تراثية رقمية: صور، نصوص، صوت، فيديو، ومجسّمات ثلاثية الأبعاد. مش بينشر الأشياء نفسها.",
               "The catalogue describes digitised heritage objects: images, texts, sound, video and 3D. It does not publish the objects themselves.") + "</li>" +
    "<li>" + t("أكثر من 4 000 مؤسسة بتضيف سجلاتها عبر مجمّعات وطنية وموضوعية. السجل بيقول مين صاحب الشيء وإيه حقوقه.",
               "More than 4,000 institutions contribute their records through national and thematic aggregators. A record says who holds the object and what its rights are.") + "</li>" +
    "<li>" + t("مصر مش من البلدان المانحة، لكنها موجودة كموضوع ومكان في " + nfmt(EG.where) + " سجل. القسم الرابع من التحليلات مخصص لها، والقسم 12 بيفحصها بعمق.",
               "Egypt is not a provider country, but it appears as a subject and place in " + nfmt(EG.where) + " records. Section 4 of the analyses is devoted to it and section 12 examines it in depth.") + "</li>" +
    "</ul></div>";
  return h;
}

/* =============================================================================
   Screen 2 — series
   ========================================================================== */
function viewSeries() {
  var e = ent(state.series.ent) || ENT[0];
  var dec = e.decades;
  var from = dec[0].from, to = dec[dec.length - 1].from;
  var missing = dec.filter(function (x) { return x.count === 0; });
  var peak = decPeak(dec);
  var dt = decTotal(dec);
  var h = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>" +
    '<p class="lede">' + t("سجلات المكتبة موزعة على عقود سنة الإنشاء. اختر المكتبة كلها، أو بلداً، أو مكاناً.",
      "Catalogue records spread across decades of creation. Choose the whole catalogue, a country, or a place.") + "</p>" + ex("screen:series");

  h += '<div class="card"><div class="controls"><div class="ctl-row">' +
    '<div class="fld" style="flex:1 1 340px"><label for="entSel">' + t("ماذا تعرض؟", "What to show") + '</label>' +
    '<select id="entSel" style="width:100%">' + ENT.map(function (x) {
      return '<option value="' + esc(x.key) + '"' + (x.key === e.key ? " selected" : "") + ">" + esc(entName(x)) + " · " + nfmt(x.total) + "</option>";
    }).join("") + "</select></div>" +
    '<div class="fld"><label>&nbsp;</label><button type="button" class="dl ghost" data-csv="series">' + t("تنزيل CSV", "Download CSV") + "</button></div>" +
    '</div><div class="ctl-notes">' + ex("ctl:entity") + ex("ctl:export") + "</div></div>";

  h += figs([
    [t("إجمالي سجلات هذا الاختيار", "Records in this selection"), nfmt(e.total), "", t("من إجمالي " + nfmt(TOTAL), "of " + nfmt(TOTAL))],
    [t("سجلات لها سنة", "Records with a year"), nfmt(dt), "", pct(share(dt, e.total), 1) + t(" من الاختيار", " of the selection")],
    [t("العقد الأعلى", "Peak decade"), peak.from + "–" + peak.to, "", nfmt(peak.count) + t(" سجل", " records")],
    [t("أعلى نسبة من السجلات المؤرخة", "Peak share of dated records"), pct(share(peak.count, dt), 1), "", t("في العقد " + peak.from, "in the " + peak.from + "s")]
  ]);

  h += svgLine([{ label: entName(e), color: COLORS[0], pts: completeDecades(dec).map(function (x) { return [x.from, x.count]; }) }],
    { x0: from, x1: completeDecades(dec).slice(-1)[0].from, aria: t("سجلات لكل عقد", "Records per decade") }) +
    cap(t("كل نقطة = سجلات لها سنة إنشاء داخل العقد ده. الفراغ يعني مفيش سجل بسنة في العقد، ومش صفر لأن المكتبة ممكن تكون فيها سجلات من غير سنة أصلاً.",
      "Each point = records whose creation year falls in that decade. A gap means no record carries a year in that decade; it is not zero, because the catalogue may hold undated records from it.")) +
    ex("screen:series");

  var yr = Number((M.snapshot_utc || "").slice(0, 4)) || 2026;
  var rows = dec.map(function (x) {
    return [decLabel(x) + (x.to >= yr ? t(" (ناقص)", " (partial)") : ""), nfmt(x.count), pct(share(x.count, dt), 1)];
  });
  h += "<h3>" + t("نفس الأرقام في جدول", "The same numbers in a table") + "</h3>" +
    tbl([t("العقد", "Decade"), t("سجلات", "Records"), t("من المؤرخة", "Of dated")], rows) +
    cap(t("العقود كلها من " + from + " لـ " + to + ". السجلات اللي سنة إنشائها قبل " + from + " مش داخلة في السلسلة دي.",
      "All decades from " + from + " to " + to + ". Records created before " + from + " are not in this series."));

  if (missing.length) {
    h += '<div class="card"><h3>' + t("عقود بلا أي سجل مؤرخ", "Decades with no dated record") + "</h3>" +
      "<p>" + missing.map(function (x) { return nd(decLabel(x)); }).join(" · ") + "</p>" +
      cap(t("دي فراغات في بيانات المصدر، مش أصفار محسوبة. البرنامج بيسيبها فراغ في الرسم والجدول.",
        "These are gaps in the source data, not computed zeros. The app leaves them as gaps in both the chart and the table.")) + "</div>";
  } else {
    h += '<div class="card"><h3>' + t("عقود بلا أي سجل مؤرخ", "Decades with no dated record") + "</h3><p>" +
      t("مفيش: كل عقد في المدى ده فيه سجل واحد على الأقل.", "None: every decade in this range has at least one record.") + "</p></div>";
  }

  if (e.key === "ALL") {
    h += '<div class="card"><h3>' + t("أكبر 15 سنة منفردة", "The 15 largest single years") + "</h3>" +
      tbl([t("السنة", "Year"), t("سجلات", "Records"), t("من المؤرخة", "Of dated")],
        YEARS.slice(0, 15).map(function (y) { return [y.id, nfmt(y.count), pct(share(y.count, M.dated), 2)]; })) +
      cap(t("دي أكبر 50 سنة اللي الواجهة بترجعها، مش كل السنين. المجموع هنا مش مجموع المكتبة.",
        "These are the 50 largest years the API returns, not every year. Their total is not the catalogue total.")) + "</div>";
  }
  return h;
}

/* =============================================================================
   Screen 3 — comparison
   ========================================================================== */
function viewCompare() {
  var n = state.compare.n;
  var list = CTYS.slice(0, n);
  var h = "<h2>" + t("مقارنة البلدان والأماكن", "Countries and places compared") + "</h2>" +
    '<p class="lede">' + t("البلد المانح والمكان الموضوعي حاجتان مختلفتان، والشاشة بتفصلهم.",
      "A provider country and a place subject are two different things, and this screen keeps them apart.") + "</p>" + ex("screen:compare");

  h += '<div class="card"><div class="controls"><div class="ctl-row">' +
    '<div class="fld"><label for="nSel">' + t("عدد البلدان", "How many countries") + '</label><select id="nSel">' +
    [10, 15, 20, 30, 47].map(function (k) { return '<option value="' + k + '"' + (k === n ? " selected" : "") + ">" + k + "</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><label>&nbsp;</label><button type="button" class="dl ghost" data-csv="compare">' + t("تنزيل CSV", "Download CSV") + "</button></div>" +
    '</div><div class="ctl-notes">' + ex("ctl:export") + "</div></div>";

  h += "<h3>" + t("سجلات كل بلد مانح", "Records per provider country") + "</h3>" +
    svgBars(list.map(function (c) { return { label: ctyName(c.id), v: c.count, color: COLORS[0], note: pct(share(c.count, TOTAL), 1) }; }),
      { aria: t("سجلات لكل بلد", "Records per country"), ml: 225 }) +
    cap(t("أشرطة من الصفر. البلد = بلد المؤسسة اللي أضافت السجل.", "Bars start at zero. Country = the contributing institution's country."));

  h += "<h3>" + t("الجدول: الحجم والتركيب والانفتاح", "The table: size, mix and openness") + "</h3>" +
    tbl([t("البلد", "Country"), t("سجلات", "Records"), t("من المكتبة", "Of catalogue"), t("صور", "Images"), t("نصوص", "Texts"), t("مفتوح", "Open"), t("بتصريح", "Permission")],
      list.map(function (c) {
        var e = hasDetail(c.id) ? ent("C:" + c.id) : null;
        return [ctyName(c.id), nfmt(c.count), pct(share(c.count, TOTAL), 1),
          e ? pct(share(typeCount(e, "IMAGE"), e.total), 1) : "—", e ? pct(share(typeCount(e, "TEXT"), e.total), 1) : "—",
          e ? pct(openShare(e), 1) : "—", e ? pct(permShare(e), 1) : "—"];
      })) +
    cap(t("«بتصريح» = سجلات محتاجة إذن المؤسسة قبل إعادة الاستخدام. المجموع في العمود الأول بيساوي المكتبة كلها لأن كل سجل له بلد واحد.",
      "“Permission” = records needing the institution's permission before reuse. The first column adds up to the whole catalogue because each record has exactly one country."));

  h += '<div class="card"><h3>' + t("مصر وجيرانها: تغطية المكان", "Egypt and its neighbours: place coverage") + "</h3>" +
    "<p>" + t("الجدول ده مش بلد مانح. ده عدد السجلات اللي حقل المكان فيها بيطابق المكان المذكور، أياً كان البلد اللي أضافها.",
      "This table is not about provider countries. It counts records whose place field matches the named place, whichever country contributed them.") + "</p>" +
    svgBars(["South Africa", "Greece", "Turkey", "Egypt", "Morocco", "Tunisia", "Saudi Arabia", "Jordan"].map(function (k) {
      return { label: placeName(k), v: SUB[k].total, color: k === "Egypt" ? COLORS[2] : COLORS[1] };
    }), { aria: t("سجلات لكل مكان", "Records per place"), ml: 175 }) +
    tbl([t("المكان", "Place"), t("سجلات", "Records"), t("صور", "Images"), t("نصوص", "Texts"), t("مفتوح", "Open"), t("أكبر بلد مانح", "Top provider country")],
      ["Egypt", "Saudi Arabia", "Morocco", "Jordan", "Turkey", "South Africa", "Tunisia", "Greece"].map(function (k) {
        var s = SUB[k];
        var top = s.countries[0] || { label: "—", count: 0 };
        return [placeName(k), nfmt(s.total), pct(share(typeCount(s, "IMAGE"), s.total), 1), pct(share(typeCount(s, "TEXT"), s.total), 1),
          pct(share(reuseCount(s, "open"), s.total), 1), ctyName(top.label) + " (" + nfmt(top.count) + ")"];
      })) +
    cap(t("المصدر: بحث حقل المكان (where:) في واجهة Europeana. مكان واحد ممكن يطابق سجلات كتير لنفس الشيء، والأرقام مش قابلة للجمع لأن السجل ممكن يذكر أكثر من مكان.",
      "Source: a search on the place field (where:) in the Europeana API. One place can match many records for the same object, and the numbers are not additive because a record can name more than one place.")) + "</div>";
  return h;
}

/* =============================================================================
   Screen 4 — simulation
   ========================================================================== */
function lastComplete(dec) {
  /* the last decade whose end year is fully behind the snapshot year */
  var yr = Number((M.snapshot_utc || "").slice(0, 4)) || 2026;
  var out = null;
  dec.forEach(function (x) { if (x.to < yr) out = x; });
  return out || dec[dec.length - 1];
}
function project(base, rate, steps) { return base * Math.pow(1 + rate, steps); }
function viewSimulate() {
  var e = ent(state.sim.ent) || ENT[0];
  var dec = e.decades;
  var base = lastComplete(dec);
  var rate = state.sim.rate, hz = state.sim.horizon;
  var proj = project(base.count, rate, hz);
  var targetYear = base.from + 10 * hz;
  var h = "<h2>" + t("محاكاة النمو", "Growth simulation") + "</h2>" +
    '<p class="lede">' + t("آخر عقد كامل مقاس + معدل تختاره = عقد متوقع. المعادلة ظاهرة، والمقاس مفصول عن المتوقع.",
      "The last complete measured decade + a rate you choose = a projected decade. The formula is shown and measured is kept apart from projected.") + "</p>" + ex("screen:simulate");

  h += '<div class="card"><div class="controls"><div class="ctl-row">' +
    '<div class="fld" style="flex:1 1 300px"><label for="simEnt">' + t("ماذا تحاكي؟", "What to simulate") + '</label>' +
    '<select id="simEnt" style="width:100%">' + ENT.map(function (x) {
      return '<option value="' + esc(x.key) + '"' + (x.key === e.key ? " selected" : "") + ">" + esc(entName(x)) + "</option>";
    }).join("") + "</select></div>" +
    '<div class="fld"><label for="simRate">' + t("معدل النمو لكل عقد (%)", "Growth per decade (%)") + '</label>' +
    '<input id="simRate" type="number" step="0.5" min="-20" max="50" value="' + (rate * 100).toFixed(1) + '"></div>' +
    '<div class="fld"><label for="simHz">' + t("عدد العقود للأمام", "Decades ahead") + '</label><select id="simHz">' +
    [1, 2, 3, 4, 5].map(function (k) { return '<option value="' + k + '"' + (k === hz ? " selected" : "") + ">" + k + "</option>"; }).join("") +
    "</select></div></div>" +
    '<div class="ctl-notes">' + ex("ctl:simrate") + "</div></div>";

  h += figs([
    [t("آخر عقد كامل مقاس", "Last complete measured decade"), base.from + "–" + base.to, "", nfmt(base.count) + t(" سجل", " records")],
    [t("المعدل المفترض", "Assumed rate"), pct(rate * 100, 1), t("لكل عقد", "per decade"), t("افتراض منك، مش منشور", "your assumption, not published")],
    [t("السنة المتوقعة", "Projected year"), String(targetYear), "", t("بعد " + hz + " عقد", hz + " decades ahead")],
    [t("السجل المتوقع", "Projected records"), nfmt(proj), "", t("إسقاط، مش قياس", "projection, not a measurement")]
  ]);

  var pts = completeDecades(dec).map(function (x) { return [x.from, x.count]; });
  var projPts = [[base.from, base.count]];
  for (var i = 1; i <= hz; i++) projPts.push([base.from + 10 * i, project(base.count, rate, i)]);
  h += '<div class="legend"><span><i style="background:' + COLORS[0] + '"></i>' + t("مقاس", "Measured") + '</span>' +
    '<span><i style="background:repeating-linear-gradient(90deg,' + COLORS[2] + ' 0 5px,transparent 5px 9px)"></i>' + t("متوقع (إسقاط)", "Projected") + "</span></div>" +
    svgLine([
      { label: t("مقاس", "Measured"), color: COLORS[0], pts: pts },
      { label: t("متوقع", "Projected"), color: COLORS[2], dash: true, pts: projPts }
    ], { x0: dec[0].from, x1: base.from + 10 * hz, aria: t("مقاس ومتوقع", "Measured and projected") }) +
    cap(t("الخط المتصل = عقود كاملة مقاسة (حتى " + base.to + "). الخط المتقطع = إسقاط من عقد " + base.from + "، ومش قياس.", "Solid line = complete measured decades (to " + base.to + "). Dashed line = projection from the " + base.from + "s, not a measurement."));

  h += formula(
    "base    = records dated " + base.from + "–" + base.to + " = " + nfmt(base.count) + "\n" +
    "rate    = " + (rate * 100).toFixed(1) + "% per decade  (assumption)\n" +
    "steps   = " + hz + " decade(s)\n" +
    "projected(" + targetYear + "s) = base × (1 + rate)^steps\n" +
    "                = " + nfmt(base.count) + " × (1 + " + rate.toFixed(4) + ")^" + hz + "\n" +
    "                = " + nfmt(proj) + " records  [projection]") +
    cap(t("<b>الافتراض:</b> إن عدد السجلات المؤرخة في العقد يتغير بنفس النسبة كل عقد. ده مش اتجاه منشور من Europeana، ومفيش هنا أي ادعاء إن الرقم ده هيحصل. العقد " + (base.from + 10) + "–" + (base.to + 10) + " ناقص في اللقطة (سنة " + (M.snapshot_utc || "").slice(0, 4) + ")، فمش مستخدم كأساس.",
      "<b>Assumption:</b> that the number of dated records in a decade changes by the same proportion each decade. That is not a trend published by Europeana, and nothing here claims the number will happen. The " + (base.from + 10) + "–" + (base.to + 10) + " decade is incomplete in the snapshot (year " + (M.snapshot_utc || "").slice(0, 4) + "), so it is not used as a base.")) + "</div>";

  /* reverse: what rate reaches a target */
  var tgt = state.sim.target === null ? Math.round(base.count * 2) : state.sim.target;
  var need = base.count > 0 ? Math.pow(tgt / base.count, 1 / hz) - 1 : null;
  h += '<div class="card"><h3>' + t("بالعكس: إيه المعدل المطلوب للوصول لهدف؟", "In reverse: what rate reaches a target?") + "</h3>" +
    '<div class="controls"><div class="ctl-row"><div class="fld"><label for="simTarget">' +
    t("السجل المستهدف في " + targetYear + "s", "Target records in the " + targetYear + "s") + '</label>' +
    '<input id="simTarget" type="number" step="1000" min="0" value="' + tgt + '"></div></div></div>' +
    figs([
      [t("الهدف", "Target"), nfmt(tgt), "", t("افتراض منك", "your assumption")],
      [t("المعدل المطلوب", "Rate needed"), need === null ? "—" : pct(need * 100, 2), t("لكل عقد", "per decade"), need === null ? "" : t("مقارنة بالمعدل الحالي " + pct(rate * 100, 1), "against the current " + pct(rate * 100, 1))]
    ]) +
    formula("rate_needed = (target ÷ base)^(1 ÷ steps) − 1\n" +
      "            = (" + nfmt(tgt) + " ÷ " + nfmt(base.count) + ")^(1 ÷ " + hz + ") − 1\n" +
      "            = " + (need === null ? "—" : (need * 100).toFixed(2) + "% per decade")) +
    concl(t("لو الهدف ضعف الرقم الحالي في " + hz + " عقود، المعدل المطلوب هو " + (need === null ? "—" : pct(need * 100, 2)) +
      " لكل عقد. الرقم ده رياضيات بحتة على افتراض النمو المركّب، ومش تقدير من Europeana.",
      "If the target is double the current figure in " + hz + " decades, the required rate is " + (need === null ? "—" : pct(need * 100, 2)) +
      " per decade. That figure is pure arithmetic on a compound-growth assumption, not an estimate from Europeana.")) + "</div>";

  /* reuse scenario */
  var cur = openShare(ENT[0]);
  var st = state.sim.shareTarget;
  var add = TOTAL * (st - cur) / 100;
  h += '<div class="card"><h3>' + t("سيناريو إعادة الاستخدام: لو نسبة المفتوح ارتفعت", "Reuse scenario: if the open share rose") + "</h3>" +
    '<div class="controls"><div class="ctl-row"><div class="fld" style="flex:1 1 320px"><label for="simShare">' +
    t("نسبة مفتوحة مستهدفة للمكتبة كلها (%)", "Target open share for the whole catalogue (%)") + '</label>' +
    '<input id="simShare" type="range" min="0" max="100" step="1" value="' + st + '" style="width:100%">' +
    '<div class="prov">' + t("المستهدف: ", "Target: ") + pct(st, 0) + " · " + t("الحالي: ", "current: ") + pct(cur, 1) + "</div></div></div></div>" +
    figs([
      [t("النسبة الحالية", "Current share"), pct(cur, 1), "", nfmt(reuseCount(ENT[0], "open")) + t(" سجل مفتوح", " open records")],
      [t("السجلات الإضافية المفتوحة", "Extra open records"), (add >= 0 ? "+" : "") + nfmt(add), "", t("لو تحققت النسبة المستهدفة", "if the target share were reached")]
    ]) +
    formula("extra_open = total × (target_share − current_share)\n" +
      "           = " + nfmt(TOTAL) + " × (" + (st / 100).toFixed(2) + " − " + (cur / 100).toFixed(4) + ")\n" +
      "           = " + (add >= 0 ? "+" : "") + nfmt(add) + " records") +
    cap(t("ده حساب على إجمالي المكتبة، ومش تنبؤ. زيادة النسبة بتحصل بقرارات مؤسسات فردية على سجلاتها، ومش بحركة واحدة.",
      "This is arithmetic on the catalogue total, not a forecast. The share moves through individual institutions' decisions on their own records, not in one step.")) + "</div>";

  /* reverse in time: at this rate, how many decades until the target? */
  var steps = (rate > -1 && tgt > 0 && base.count > 0) ? Math.log(tgt / base.count) / Math.log(1 + rate) : null;
  h += '<div class="card"><h3>' + t("بالعكس في الزمن: كام عقد للوصول للهدف بنفس المعدل؟", "In reverse in time: how many decades to the target at this rate?") + "</h3>" +
    figs([
      [t("الأساس المقاس", "Measured base"), nfmt(base.count), "", base.from + "–" + base.to],
      [t("الهدف", "Target"), nfmt(tgt), "", t("من الحقل فوق", "from the field above")],
      [t("العقود المطلوبة", "Decades needed"), steps === null ? "—" : fmt(steps, 1), t("عقد", "decades"), steps === null ? "" : t("بمعدل " + pct(rate * 100, 1) + " لكل عقد", "at " + pct(rate * 100, 1) + " per decade")],
      [t("السنة المتوقعة للوصول", "Projected year reached"), steps === null ? "—" : String(Math.round(base.from + 10 * steps)), "", t("إسقاط، مش قياس", "projection, not a measurement")]
    ]) +
    formula("steps = ln(target ÷ base) ÷ ln(1 + rate)\n      = ln(" + nfmt(tgt) + " ÷ " + nfmt(base.count) + ") ÷ ln(1 + " + rate.toFixed(4) + ")\n      = " +
      (steps === null ? "—" : fmt(steps, 2) + " decades")) +
    concl(t(steps === null ? "المعدل أو الهدف لا يسمحان بحساب عدد العقود (معدل صفر أو سالب مع هدف أعلى من الأساس)." :
      "بنفس المعدل المفترض، الوصول للهدف يحتاج " + fmt(steps, 1) + " عقداً، أي حول سنة " + Math.round(base.from + 10 * steps) +
      ". الرقم ده حساس للمعدل: كل نقطة زيادة في المعدل بتقصّر المدة بشكل غير خطي، وده اللي يخلي الافتراض أهم من الحساب.",
      steps === null ? "The rate or the target does not allow a number of decades (a zero or negative rate with a target above the base)." :
      "At the assumed rate the target takes " + fmt(steps, 1) + " decades, around the year " + Math.round(base.from + 10 * steps) +
      ". The figure is sensitive to the rate: each extra point shortens the wait non-linearly, which is why the assumption matters more than the arithmetic.")) + "</div>";

  /* media coverage: measured coverage, projected gap, reverse at a chosen pace */
  var mcur = share(mediaCount("true"), TOTAL);
  var mTgt = state.sim.mediaTarget;
  var mAdd = TOTAL * (mTgt - mcur) / 100;
  var pace = state.sim.mediaPace;
  var mDec = (mTgt > mcur && pace > 0) ? (mTgt - mcur) / pace : null;
  h += '<div class="card"><h3>' + t("محاكاة تغطية الملفات: لو نسبة السجلات اللي لها ملف ارتفعت", "File-coverage simulation: if the share of records with a file rose") + "</h3>" +
    '<div class="controls"><div class="ctl-row">' +
    '<div class="fld" style="flex:1 1 300px"><label for="simMedia">' + t("نسبة تغطية مستهدفة (%)", "Target coverage (%)") + "</label>" +
    '<input id="simMedia" type="range" min="0" max="100" step="1" value="' + mTgt + '" style="width:100%">' +
    '<div class="prov">' + t("المستهدف: ", "Target: ") + pct(mTgt, 0) + " · " + t("المقاس الآن: ", "measured now: ") + pct(mcur, 1) + "</div></div>" +
    '<div class="fld"><label for="simPace">' + t("سرعة الإغلاق (نقطة لكل عقد)", "Closing pace (points per decade)") + "</label>" +
    '<input id="simPace" type="number" step="0.5" min="0.1" max="10" value="' + pace + '"></div>' +
    "</div></div>" +
    figs([
      [t("تغطية مقاسة الآن", "Measured coverage now"), pct(mcur, 1), "", nfmt(mediaCount("true")) + t(" سجل له ملف", " records with a file")],
      [t("سجلات إضافية تحتاج ملفاً", "Extra records needing a file"), (mAdd >= 0 ? "+" : "") + nfmt(mAdd), "", t("لو تحقق المستهدف", "if the target were reached")],
      [t("العقود المطلوبة", "Decades needed"), mDec === null ? "—" : fmt(mDec, 1), t("عقد", "decades"), t("بسرعة " + fmt(pace, 1) + " نقطة لكل عقد", "at " + fmt(pace, 1) + " points per decade")]
    ]) +
    formula("extra_files = total × (target − measured) ÷ 100\n             = " + nfmt(TOTAL) + " × (" + fmt(mTgt, 0) + " − " + fmt(mcur, 2) + ") ÷ 100\n             = " + (mAdd >= 0 ? "+" : "") + nfmt(mAdd) + " records\n\ndecades = (target − measured) ÷ pace\n        = (" + fmt(mTgt, 0) + " − " + fmt(mcur, 2) + ") ÷ " + fmt(pace, 1) + " = " + (mDec === null ? "—" : fmt(mDec, 2))) +
    cap(t("التغطية الحالية مقاسة من الفهرس (حقل MEDIA). السرعة افتراض منك: مفيش في البيانات قياس لمعدل نمو التغطية عبر الزمن، لأن الفهرس مش بيقول امتى اتضاف السجل. الخطوة كلها إسقاط.",
      "Current coverage is measured from the catalogue (the MEDIA field). The pace is your assumption: the data hold no measure of how coverage grew over time, because the catalogue does not say when a record was added. The whole step is a projection.")) + "</div>";
  return h;
}

/* =============================================================================
   Screen 5 — analyses
   ========================================================================== */
var SECS = [], ANA = [];
function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function ana(o) { o.n = ANA.length + 1; ANA.push(o); return o; }
function secName(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return t(SECS[i].ar, SECS[i].en); return ""; }

/*__ANALYSES__*/

function anaBody(a) {
  var r = a.run();
  var h = r.html || "";
  if (r.f) h += formula(r.f);
  if (r.as) h += cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + r.as);
  if (r.cn) h += concl(r.cn);
  return h;
}
function anaExplain(a) {
  var e = a.ex;
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" +
      (e.where ? t(e.where[0], e.where[1]) : esc(a.src || t("Europeana Search API، لقطة " + M.snapshot_utc, "Europeana Search API, snapshot " + M.snapshot_utc))) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function anaCard(a) {
  var lbl = t("نسخ رابط التحليل ", "Copy link to analysis ");
  return '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">' + a.n + "</span>" +
    '<div><h4 class="ana-t">' + esc(t(a.t[0], a.t[1])) + "</h4>" +
    '<div class="ana-s">' + esc(t(a.s[0], a.s[1])) + "</div></div>" +
    '<button type="button" class="ana-link" data-copy="' + a.n + '" title="' + esc(lbl + a.n) + '" aria-label="' + esc(lbl + a.n) + '">' +
    t("رابط", "Link") + "</button></div>" +
    '<div class="ana-b">' + anaBody(a) + "</div>" + anaExplain(a) + "</section>";
}
function normQ(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/\s+/g, " ").trim();
}
function viewAnalyses() {
  var h = "<h2>" + t("التحليلات المرقّمة", "Numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل بيحسب أرقامه من اللقطة المخزّنة، وبيعرض المعادلة والافتراض والخلاصة. مفيش استنتاج عن الأسباب.",
      "Each analysis computes its figures from the stored snapshot and shows the formula, the assumption and the conclusion. None of them infers causes.") + "</p>" + ex("screen:analyses");
  h += '<div class="card"><div class="controls"><div class="ctl-row"><div class="fld" style="flex:1 1 320px">' +
    '<label for="anaQ">' + t("ابحث في التحليلات", "Search the analyses") + '</label>' +
    '<input id="anaQ" type="search" value="' + esc(state.anaQ) + '" placeholder="' +
    esc(t("مثال: مصر، حقوق، صوت، 12", "e.g. Egypt, rights, sound, 12")) + '" style="width:100%"></div></div>' +
    '<div class="ctl-notes">' + ex("ctl:export") + "</div></div>";
  h += '<div class="toc">';
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="toc-s"><div class="toc-h">' + esc(t(s.ar, s.en)) + " · " + list.length + "</div><div class=\"toc-l\">" +
      list.map(function (a) { return '<a href="#a' + a.n + '" data-goto="' + a.n + '"><span class="toc-n">' + a.n + "</span>" + esc(t(a.t[0], a.t[1])) + "</a>"; }).join("") +
      "</div></div>";
  });
  h += "</div></div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="sec-h"><h3>' + esc(t(s.ar, s.en)) + "</h3><span><bdi>" + list[0].n + "–" + list[list.length - 1].n + "</bdi></span></div>";
    list.forEach(function (a) {
      a._q = normQ([a.n, a.t[0], a.t[1], a.s[0], a.s[1], (a.kw || "")].join(" "));
      h += anaCard(a);
    });
  });
  return h;
}
function applyAnaFilter() {
  var q = normQ(state.anaQ);
  ANA.forEach(function (a) {
    var card = el("a" + a.n); if (!card) return;
    var show = !q || (a._q && a._q.indexOf(q) >= 0);
    card.style.display = show ? "" : "none";
  });
  document.querySelectorAll(".sec-h").forEach(function (sh) {
    var nx = sh.nextElementSibling, any = false;
    while (nx && nx.classList && nx.classList.contains("ana")) {
      if (nx.style.display !== "none") any = true;
      nx = nx.nextElementSibling;
    }
    sh.style.display = any ? "" : "none";
  });
}

/* =============================================================================
   Screen 6 — sources and method
   ========================================================================== */
function viewSources() {
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("مين نشر البيانات، تحت أي ترخيص، إزاي اتسحبت، وإيه اللي هي مش بتقوله.",
      "Who published the data, under which licence, how it was downloaded, and what it does not say.") + "</p>" + ex("screen:sources");
  h += '<div class="card"><h3>' + t("المصدر", "The source") + "</h3>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("الناشر", "Publisher") + '</span><span class="val">' + esc(M.publisher) + "</span></li>" +
    '<li><span class="k">' + t("مجموعة البيانات", "Dataset") + '</span><span class="val"><a href="' + esc(M.dataset_url) + '" target="_blank" rel="noopener">' + esc(M.dataset) + " · data.europa.eu</a></span></li>" +
    '<li><span class="k">' + t("البوابة", "Portal") + '</span><span class="val"><a href="' + esc(M.portal) + '" target="_blank" rel="noopener">' + esc(M.portal) + "</a></span></li>" +
    '<li><span class="k">' + t("الواجهة المستخدمة", "API used") + '</span><span class="val">' + esc(M.api) + "</span></li>" +
    '<li><span class="k">' + t("التوثيق", "Documentation") + '</span><span class="val"><a href="' + esc(M.api_doc) + '" target="_blank" rel="noopener">' + esc(M.api_doc) + "</a></span></li>" +
    '<li><span class="k">' + t("مفتاح الواجهة", "API key") + '</span><span class="val">' + esc(M.api_key) + " " + t("(المفتاح التجريبي العام المذكور في توثيق Europeana)", "(Europeana's public demo key named in its documentation)") + "</span></li>" +
    '<li><span class="k">' + t("تاريخ سحب اللقطة", "Snapshot taken") + '</span><span class="val">' + esc(M.snapshot_utc) + "</span></li>" +
    '<li><span class="k">' + t("عدد الطلبات", "Requests made") + '</span><span class="val">' + nfmt(M.queries) + "</span></li>" +
    '<li><span class="k">' + t("إجمالي السجلات وقت السحب", "Total records at snapshot") + '</span><span class="val">' + nfmt(M.total) + "</span></li>" +
    "</ul>" + ex("method:source") + "</div>";

  h += '<div class="card"><h3>' + t("الترخيص وقيود الاستخدام التجاري", "Licence and commercial-use restrictions") + "</h3>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("ترخيص البيانات الوصفية", "Metadata licence") + '</span><span class="val">' + esc(M.licence_metadata) + "</span></li>" +
    '<li><span class="k">' + t("رابط الترخيص", "Licence URI") + '</span><span class="val">' + esc(M.licence_uri) + "</span></li>" +
    '<li><span class="k">' + t("حقوق الأشياء الرقمية", "Rights of the objects") + '</span><span class="val">' + t("مختلفة لكل سجل، ومحصورة في الشاشة أدناه", "different per record, counted below") + "</span></li>" +
    "</ul>" +
    "<p>" + t("Europeana بتعلن أن البيانات الوصفية (الأسماء، التواريخ، الموضوعات، الروابط) تحت <b>CC0 1.0</b>: تنازل عن الحقوق، يسمح بالاستخدام التجاري وغير التجاري بدون شرط نسبة. " +
      "لكن <b>الأشياء الرقمية نفسها</b> (الصورة، الملف الصوتي، الـPDF) حقوقها مكتوبة في حقل الحقوق في كل سجل، ومش كلها مفتوح. " +
      "أي استخدام تجاري للصور أو الملفات لازم يتحقق من حقل الحقوق في السجل نفسه.",
      "Europeana declares its metadata (names, dates, subjects, links) under <b>CC0 1.0</b>: a public-domain dedication that allows commercial and non-commercial use with no attribution condition. " +
      "But the <b>digital objects themselves</b> (the image, the audio file, the PDF) carry their rights in each record's rights field, and not all of them are open. " +
      "Any commercial use of images or files must check the rights field on the record itself.") + "</p>" + ex("method:licence") + "</div>";

  h += '<div class="card"><h3>' + t("حقوق الأشياء كما هي في الفهرس", "Object rights as the catalogue records them") + "</h3>" +
    tbl([t("عائلة الحقوق", "Rights family"), t("سجلات", "Records"), t("من المكتبة", "Of catalogue"), t("استخدام تجاري", "Commercial use")],
      RIGHTS_FAM.map(function (f) {
        return [t(FAM[f.key].ar, FAM[f.key].en), nfmt(f.count), pct(share(f.count, TOTAL), 2), FAM[f.key].comm ? t("مسموح", "allowed") : t("غير مسموح", "not allowed")];
      })) +
    cap(t("المجموع " + nfmt(sum(RIGHTS_FAM, function (f) { return f.count; })) + " سجل، أقل من إجمالي المكتبة بـ " + nfmt(TOTAL - sum(RIGHTS_FAM, function (f) { return f.count; })) + " سجل مفيهاش بيان حقوق منشور. العائلات مجمّعة من روابط الحقوق كما تنشرها Europeana.",
      "The total is " + nfmt(sum(RIGHTS_FAM, function (f) { return f.count; })) + " records, short of the catalogue by " + nfmt(TOTAL - sum(RIGHTS_FAM, function (f) { return f.count; })) + " records with no published rights statement. Families group the rights URIs exactly as Europeana publishes them.")) + "</div>";

  h += '<div class="card"><h3>' + t("إزاي اتسحبت البيانات", "How the data were downloaded") + "</h3>" +
    "<p>" + t("كل رقم جه من طلب واحد محدد على واجهة Europeana البحثية: إما إجمالي نتائج استعلام، أو حصيلة facet (تجميع) على بُعد واحد. الطلبات كلها محفوظة في <code>data/queries.json</code> جوه ملف المصدر.",
      "Every figure came from one specific request to the Europeana Search API: either a query's total result count, or a facet (aggregate) on one dimension. All requests are stored in <code>data/queries.json</code> inside the source zip.") + "</p>" +
    formula("GET " + M.api + "\n    ?wskey=" + M.api_key + "&query=*&rows=0&profile=facets\n    &facet=COUNTRY&facet=TYPE&facet=RIGHTS&facet=REUSABILITY\n\nGET " + M.api + "\n    ?wskey=" + M.api_key + "&query=where:Egypt&rows=0&profile=facets\n    &facet=TYPE&facet=COUNTRY&facet=DATA_PROVIDER\n\n# decade counts, one request per decade\nGET " + M.api + "?wskey=" + M.api_key + "&query=*&rows=0\n    &qf=YEAR:[1910 TO 1919]") +
    cap(t("الأول هو شكل طلب الإجماليات، والتاني مثال تغطية مصر، والتالت شكل طلب العقد. رقم <code>rows=0</code> معناه إننا عايزين الأرقام المجمّعة مش السجلات نفسها.",
      "The first is the totals pattern, the second an Egypt coverage example, the third a decade request. <code>rows=0</code> asks for the aggregates rather than the records themselves.")) + "</div>";

  h += '<div class="card"><h3>' + t("مصر في هذا المصدر", "Egypt in this source") + "</h3>" +
    "<p>" + t("مصر <b>مش بلد مانح</b> في Europeana: قائمة البلدان فيها 47 بلداً، ومفيش فيها مصر ولا أي بلد عربي. " +
      "لكن مصر موجودة <b>كموضوع ومكان</b> في <b>" + nfmt(EG.where) + "</b> سجل بحثاً في حقل المكان، وفي <b>" + nfmt(EG.any) + "</b> سجل لو بحثنا في كل الحقول. " +
      "السجلات دي محفوظة في مؤسسات أوروبية، ومش سجلات أضافتها مؤسسة مصرية. القسم الرابع من التحليلات بيحلل التغطية دي بالتفصيل، والقسم 12 بيوصل لأصلها: تلتين السجلات من ثلاث مؤسسات، وأولها حديقة نبات.",
      "Egypt is <b>not a provider country</b> in Europeana: the country list holds 47 countries and none of them is Egypt or any Arab country. " +
      "Egypt does appear <b>as a subject and a place</b> in <b>" + nfmt(EG.where) + "</b> records when the place field is searched, and in <b>" + nfmt(EG.any) + "</b> records when every field is searched. " +
      "Those records are held by European institutions; none of them was contributed by an Egyptian institution. Section 4 of the analyses covers this coverage in detail, and section 12 traces what it is made of: two-thirds of the records come from three institutions, the first a botanic garden.") + "</p>" +
    "<p>" + t("مشاريع تانية في نفس المجلد بتغطي مصر من المصادر الرسمية: تعداد مصر ٢٠١٧، صحة مصر (HDX)، تعليم مصر (البنك الدولي)، محاصيل وثروة حيوانية مصر (FAO)، والبنك المركزي المصري. لو محتاج رقم مصري رسمي، ابدأ من دول.",
      "Other projects in the same folder cover Egypt from official sources: the Egypt 2017 census, Egypt health (HDX), Egypt education (World Bank via HDX), Egypt crops and livestock (FAO via HDX), and the Central Bank of Egypt. If you need an official Egyptian figure, start there.") + "</p>" + "</div>";

  h += '<div class="card"><h3>' + t("حدود لازم تعرفها", "Limits you should know") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("<b>وصف مش الأشياء:</b> الفهرس بيوصف أشياء، ومش بينشرها. سجل موجود مش معناه إن الشيء متاح للتحميل أو بجودة عالية.",
               "<b>Descriptions, not objects:</b> the catalogue describes objects; it does not publish them. A record's presence does not mean the object is downloadable or of high quality.") + "</li>" +
    "<li>" + t("<b>ثلاثة أرباع السجلات بلا سنة:</b> " + pct(share(M.undated, TOTAL), 1) + " من السجلات مفيهاش سنة إنشاء منشورة، فأي تحليل زمني بيتكلم عن الربع المؤرخ بس.",
               "<b>Three quarters carry no year:</b> " + pct(share(M.undated, TOTAL), 1) + " of records have no published creation year, so any time analysis describes the dated quarter only.") + "</li>" +
    "<li>" + t("<b>السنة مش فريدة:</b> السجل ممكن يحمل أكثر من سنة، فمجموع السنين (" + nfmt(decTotal(DEC)) + ") أكبر من عدد السجلات المؤرخة (" + nfmt(M.dated) + ") بحوالي " + nfmt(decTotal(DEC) - M.dated) + ". البرنامج بيسمي ده ومش بيخبيه.",
               "<b>Year is not unique:</b> a record can carry more than one year, so the sum of the year series (" + nfmt(decTotal(DEC)) + ") is larger than the count of dated records (" + nfmt(M.dated) + ") by about " + nfmt(decTotal(DEC) - M.dated) + ". The app names this rather than hiding it.") + "</li>" +
    "<li>" + t("<b>البلد حقل إداري:</b> بلد الجهة المانحة، مش مكان الشيء ولا جنسية صاحبه. سجل عن مصر في متحف هولندي بيتحسب هولندا.",
               "<b>Country is an administrative field:</b> the contributing institution's country, not the object's place or its maker's nationality. A record about Egypt in a Dutch museum counts as the Netherlands.") + "</li>" +
    "<li>" + t("<b>المكان بحث نصي:</b> البحث في حقل المكان بيطابق الاسم، وممكن يطابق اسم شخص أو عنوان، وممكن يفوت سجلات بتسمية مختلفة. الأرقام مؤشر على الحجم مش إحصاء دقيق.",
               "<b>Place is a text search:</b> searching the place field matches the name, which can also match a person or a title, and can miss records that name the place differently. The figures indicate scale, not an exact count.") + "</li>" +
    "<li>" + t("<b>قوائم المؤسسات والمجمّعات مقتطعة عند 50:</b> " + pct(share(TOTAL - sum(DPROVS, function (x) { return x.count; }), TOTAL), 1) +
               " من المكتبة لمؤسسات خارج قائمة الـ50، و" + pct(share(TOTAL - sum(PROVS, function (x) { return x.count; }), TOTAL), 1) +
               " لمجمّعات خارج قائمتها. أي رقم تركيز مبني على القوائم دي هو حد أدنى.",
               "<b>The institution and aggregator lists are cut at 50:</b> " + pct(share(TOTAL - sum(DPROVS, function (x) { return x.count; }), TOTAL), 1) +
               " of the catalogue belongs to institutions outside the top 50 and " + pct(share(TOTAL - sum(PROVS, function (x) { return x.count; }), TOTAL), 1) +
               " to aggregators outside theirs. Any concentration figure built on those lists is a floor.") + "</li>" +
    "<li>" + t("<b>بحث المكان بيطابق الاسم لا الموضوع:</b> أغلب سجلات مصر كمكان جاية من مؤسسات مجموعات طبيعية ومتحفية، وأولها حديقة نبات إدنبرة. الرقم بيقيس مطابقة الاسم، ومش بيقيس إن المادة تراث مصري.",
               "<b>A place search matches the name, not the subject:</b> most of Egypt's place records come from natural-history and museum collections, the largest being the Royal Botanic Garden Edinburgh. The figure counts name matches, not Egyptian heritage.") + "</li>" +
    "<li>" + t("<b>الأماكن أقل تأريخاً من المكتبة:</b> " + pct(share(sum(SUB.Egypt.decades, function (x) { return x.count; }), SUB.Egypt.total), 1) +
               " فقط من سجلات مصر لها سنة في سلسلة العقود، مقابل " + pct(share(M.dated, TOTAL), 1) + " للمكتبة. أي إسقاط زمني لمصر مبني على شريحة صغيرة، والبرنامج بيقول ده في افتراضه.",
               "<b>Places are less dated than the catalogue:</b> only " + pct(share(sum(SUB.Egypt.decades, function (x) { return x.count; }), SUB.Egypt.total), 1) +
               " of Egypt's records carry a year in the decade series, against " + pct(share(M.dated, TOTAL), 1) + " for the catalogue. Any Egyptian time projection rests on a small slice, and the app says so in its assumptions.") + "</li>" +
    "<li>" + t("<b>مفيش ترتيب زمني للإضافة:</b> الفهرس مش بيقول امتى اتضاف السجل، فمفيش قياس لنمو المكتبة نفسها عبر الزمن. المحاكاة بتحاكي توزيع سنة الإنشاء، ومش حجم المكتبة.",
               "<b>No accession dates:</b> the catalogue does not expose when a record was added, so there is no measure of the catalogue's own growth over time. The simulation projects the creation-year distribution, not catalogue size.") + "</li>" +
    "<li>" + t("<b>مفيش سبب:</b> البرنامج بيوصف وبيحسب، ومابيقولش إن حاجة سببت حاجة.",
               "<b>No causes:</b> the app describes and computes; it does not say one thing caused another.") + "</li>" +
    "</ul>" + ex("method:limits") + "</div>";

  h += '<div class="card"><h3>' + t("تحقق بنفسك", "Check it yourself") + "</h3>" +
    "<p>" + t("أي رقم في البرنامج تقدر تعيده في دقيقة: افتح رابط الواجهة، غيّر الاستعلام للي في التحليل، وقارن الإجمالي. ملف <code>verify.py</code> في حزمة المصدر بيعمل ده لـ 63 رقماً تلقائياً، منها 27 من التحليلات الجديدة، ويقارنها باللي الصفحة بتعرضه في متصفح حقيقي.",
      "Any figure can be reproduced in a minute: open the API link, swap in the query named in the analysis, and compare the total. <code>verify.py</code> in the source package does this for 63 figures automatically, 27 of them from the new analyses, and compares them with what the page renders in a real browser.") + "</p>" +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sources">' + t("تنزيل كل أرقام اللقطة CSV", "Download the whole snapshot as CSV") + "</button></div></div>";
  return h;
}

/* =============================================================================
   CSV export
   ========================================================================== */
function csvRows(which) {
  var rows = [];
  if (which === "series") {
    var e = ent(state.series.ent);
    rows.push(["selection", "decade_from", "decade_to", "records"]);
    e.decades.forEach(function (x) { rows.push([e.en, x.from, x.to, x.count]); });
    return rows;
  }
  if (which === "compare") {
    rows.push(["country", "records", "share_of_catalogue_pct", "images", "texts", "sound", "video", "3d", "open_pct", "restricted_pct", "permission_pct"]);
    CTYS.forEach(function (c) {
      var e = ent("C:" + c.id);
      rows.push([c.id, c.count, share(c.count, TOTAL).toFixed(3), typeCount(e, "IMAGE"), typeCount(e, "TEXT"),
        typeCount(e, "SOUND"), typeCount(e, "VIDEO"), typeCount(e, "3D"),
        openShare(e).toFixed(2), restrShare(e).toFixed(2), permShare(e).toFixed(2)]);
    });
    rows.push([]);
    rows.push(["place_subject", "records", "images", "texts", "open_pct", "top_provider_country", "top_provider_country_records"]);
    Object.keys(SUB).forEach(function (k) {
      var s = SUB[k], top = s.countries[0] || { label: "", count: "" };
      rows.push([k, s.total, typeCount(s, "IMAGE"), typeCount(s, "TEXT"), share(reuseCount(s, "open"), s.total).toFixed(2), top.label, top.count]);
    });
    return rows;
  }
  if (which === "overview") {
    rows.push(["figure", "value", "note"]);
    rows.push(["total_records", TOTAL, "Europeana Search API, " + M.snapshot_utc]);
    rows.push(["provider_countries", CTYS.length, ""]);
    rows.push(["records_open", reuseCount(ENT[0], "open"), ""]);
    rows.push(["records_restricted", reuseCount(ENT[0], "restricted"), ""]);
    rows.push(["records_permission", reuseCount(ENT[0], "permission"), ""]);
    rows.push(["records_with_year", M.dated, ""]);
    rows.push(["records_without_year", M.undated, ""]);
    rows.push(["records_with_media", mediaCount("true"), ""]);
    rows.push(["records_without_media", mediaCount("false"), ""]);
    rows.push(["egypt_place_records", EG.where, "query where:Egypt"]);
    rows.push(["egypt_any_field_records", EG.any, "query Egypt"]);
    return rows;
  }
  if (which === "analyses") {
    rows.push(["number", "section", "title_ar", "title_en"]);
    ANA.forEach(function (a) { rows.push([a.n, secName(a.sec), a.t[0], a.t[1]]); });
    return rows;
  }
  /* sources: the whole snapshot as long rows */
  rows.push(["dimension", "key", "value", "count"]);
  rows.push(["meta", "total", "", TOTAL]);
  rows.push(["meta", "dated", "", M.dated]);
  rows.push(["meta", "undated", "", M.undated]);
  TYPES.forEach(function (x) { rows.push(["type", x.label, "", x.count]); });
  CTYS.forEach(function (x) { rows.push(["country", x.id, "", x.count]); });
  RIGHTS.forEach(function (x) { rows.push(["rights", x.id, famOf(x.id).en, x.count]); });
  REUSE.forEach(function (x) { rows.push(["reusability", x.label, "", x.count]); });
  LANGS.forEach(function (x) { rows.push(["language", x.label, "", x.count]); });
  PROVS.forEach(function (x) { rows.push(["aggregator", x.label, "", x.count]); });
  DPROVS.forEach(function (x) { rows.push(["data_provider", x.label, "", x.count]); });
  MIME.forEach(function (x) { rows.push(["mime", x.label, "", x.count]); });
  DEC.forEach(function (x) { rows.push(["decade", x.from + "-" + x.to, "", x.count]); });
  YEARS.forEach(function (x) { rows.push(["year_top50", x.label, "", x.count]); });
  Object.keys(SUB).forEach(function (k) { rows.push(["place_total", k, "", SUB[k].total]); });
  return rows;
}
function csvDownload(name, rows) {
  var txt = rows.map(function (r) {
    return r.map(function (c) {
      var s = c === null || c === undefined ? "" : String(c);
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(",");
  }).join("\r\n");
  var blob = new Blob(["\ufeff" + txt], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 200);
  toast(t("تم تنزيل الملف", "File downloaded"));
}
function toast(msg) {
  var x = el("toast");
  if (!x) return;
  x.textContent = msg;
  x.classList.add("on");
  setTimeout(function () { x.classList.remove("on"); }, 1900);
}

/* =============================================================================
   render
   ========================================================================== */
function view() {
  switch (state.screen) {
    case "series": return viewSeries();
    case "compare": return viewCompare();
    case "simulate": return viewSimulate();
    case "analyses": return viewAnalyses();
    case "sources": return viewSources();
    default: return viewOverview();
  }
}
var ERRORS = [];
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error || "error")); });

function render() {
  renderHead();
  renderTabs();
  var v = el("view");
  v.innerHTML = view();
  renderFoot();
  if (state.screen === "analyses") {
    applyAnaFilter();
    var q = el("anaQ");
    if (q) q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    if (state.jump) {
      var card = el("a" + state.jump);
      if (card) setTimeout(function () { card.scrollIntoView({ block: "start" }); }, 30);
      state.jump = null;
    }
  }
  setHash();
}

document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-csv],[data-goto],[data-copy]") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-csv")) {
    var w = b.getAttribute("data-csv");
    csvDownload("europeana-" + w + "-" + new Date().toISOString().slice(0, 10) + ".csv", csvRows(w));
    return;
  }
  if (b.hasAttribute("data-goto")) {
    var n = b.getAttribute("data-goto"), c2 = el("a" + n);
    if (c2) c2.scrollIntoView({ block: "start" });
    return;
  }
  if (b.hasAttribute("data-copy")) {
    var nn = b.getAttribute("data-copy");
    var url = location.href.split("#")[0] + "#a" + nn;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(url); });
    else toast(url);
    return;
  }
});
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "entSel") { state.series.ent = x.value; render(); return; }
  if (x.id === "nSel") { state.compare.n = Number(x.value); render(); return; }
  if (x.id === "simEnt") { state.sim.ent = x.value; state.sim.target = null; render(); return; }
  if (x.id === "simRate") { state.sim.rate = Number(x.value) / 100; render(); return; }
  if (x.id === "simHz") { state.sim.horizon = Number(x.value); state.sim.target = null; render(); return; }
  if (x.id === "simTarget") { state.sim.target = Number(x.value); render(); return; }
  if (x.id === "simShare") { state.sim.shareTarget = Number(x.value); render(); return; }
  if (x.id === "simMedia") { state.sim.mediaTarget = Number(x.value); render(); return; }
  if (x.id === "simPace") { state.sim.mediaPace = Number(x.value); render(); return; }
  if (x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});
window.addEventListener("hashchange", function () { readHash(); render(); });

function boot() {
  buildEntities();
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("eu.lang", LANG); }
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  readHash();
  render();
  if (/[?&]selftest=1/.test(location.search)) selfTest();
}
function selfTest() {
  /* Clicks every tab, every control and every analysis in both languages and
     records what each one rendered. A card counts as complete only when it
     carries figures, a formula, an assumption and a conclusion, which is the
     shape every analysis must keep. */
  var rep = { errors: [], steps: 0, langs: {} };
  var tabIds = TABS.map(function (x) { return x.id; });
  function clickTab(id) {
    var b = document.querySelector('[data-tab="' + id + '"]');
    if (!b) return false;
    b.click(); rep.steps++;
    return true;
  }
  ["ar", "en"].forEach(function (lg) {
    var lb = document.querySelector('[data-lang="' + lg + '"]');
    if (lb) { lb.click(); rep.steps++; } else { LANG = lg; render(); }
    var r = { screens: {}, analyses: 0, complete: 0, details: 0, charts: 0, tables: 0, figs: 0, formulas: 0, assumptions: 0, conclusions: 0, bad: [], links: 0 };
    tabIds.forEach(function (id) {
      clickTab(id);
      var v = el("view");
      var txt = v.textContent || "";
      r.screens[id] = { chars: txt.length, charts: v.querySelectorAll("svg.chart").length,
        tables: v.querySelectorAll("table").length, expl: v.querySelectorAll("details.explain").length };
      r.charts += v.querySelectorAll("svg.chart").length;
      r.tables += v.querySelectorAll("table").length;
      if (txt.length < 400) r.bad.push("screen:" + id);
    });
    clickTab("analyses");
    ANA.forEach(function (a) {
      var card = el("a" + a.n);
      if (!card) { r.bad.push(a.n + ":missing"); return; }
      if ((card.textContent || "").length > 120) r.analyses++; else r.bad.push(a.n + ":empty");
      var f = card.querySelectorAll(".figs .fig").length, fo = card.querySelectorAll(".formula").length,
          as = card.querySelectorAll(".cap").length, cn = card.querySelectorAll(".concl").length,
          ex = card.querySelectorAll("details.explain").length;
      r.figs += f; r.formulas += fo; r.assumptions += as; r.conclusions += cn; r.details += ex;
      if (f && fo && as && cn && ex) r.complete++; else r.bad.push(a.n + ":shape");
      var lk = card.querySelector("[data-copy]");
      if (lk) { lk.click(); r.links++; rep.steps++; }
    });
    document.querySelectorAll("details.explain").forEach(function (x) { x.open = true; rep.steps++; });
    var q = el("anaQ");
    if (q) { q.value = lg === "ar" ? "مصر" : "Egypt"; q.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; }
    if (q) { q.value = ""; q.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; }
    clickTab("series");
    var es = el("entSel");
    ["C:France", "S:Egypt", "ALL"].forEach(function (v) {
      es = el("entSel");
      if (es) { es.value = v; es.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    });
    clickTab("compare");
    [10, 20, 47].forEach(function (v) {
      var ns = el("nSel");
      if (ns) { ns.value = String(v); ns.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    });
    clickTab("simulate");
    ["C:Netherlands", "S:Egypt", "ALL"].forEach(function (v) {
      var se = el("simEnt");
      if (se) { se.value = v; se.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    });
    [["simRate", "5"], ["simHz", "4"], ["simTarget", "20000000"], ["simShare", "70"], ["simMedia", "98"], ["simPace", "2"]].forEach(function (pair) {
      var x = el(pair[0]);
      if (x) { x.value = pair[1]; x.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    });
    clickTab("sources");
    var dl = document.querySelector("[data-deflang]");
    if (dl) { dl.value = lg === "ar" ? "en" : "ar"; dl.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    if (dl) { dl.value = "ar"; dl.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    document.querySelectorAll("[data-csv]").forEach(function (b) { b.click(); rep.steps++; });
    rep.langs[lg] = r;
  });
  rep.errors = ERRORS.slice();
  rep.counts = { analyses: ANA.length, sections: SECS.length, countries: CTYS.length,
    types: TYPES.length, places: Object.keys(SUB).length, entities: ENT.length };
  rep.ok = rep.errors.length === 0 && Object.keys(rep.langs).every(function (k) {
    var r = rep.langs[k];
    return r.bad.length === 0 && r.analyses === ANA.length && r.complete === ANA.length;
  });
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
}
boot();
})();
