/* ============================================================================
   Part 3: charts (inline SVG, no libraries), tabs, routing, header and footer
   ========================================================================== */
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
  var W = 940, H = opts.height || 330, ml = 58, mr = 16, mt = 14, mb = 34;
  var y0 = opts.y0, y1 = opts.y1, dec = opts.dec === undefined ? 1 : opts.dec;
  var all = [];
  lines.forEach(function (L) { L.pts.forEach(function (p) { if (p[1] !== null) all.push(p[1]); }); });
  if (!all.length) return '<div class="note">' + t("لا توجد بيانات للرسم.", "No data to plot.") + "</div>";
  var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
  var pad = (hi - lo) * 0.08 || Math.abs(hi) * 0.08 || 1;
  lo = Math.max(0, lo - pad); hi = hi + pad;
  var ticks = niceTicks(lo, hi, 5);
  lo = Math.min(lo, ticks[0]); hi = Math.max(hi, ticks[ticks.length - 1]);
  function X(y) { return ml + ((y - y0) / (y1 - y0)) * (W - ml - mr); }
  function Y(v) { return mt + (1 - (v - lo) / (hi - lo)) * (H - mt - mb); }
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  ticks.forEach(function (v) {
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="#e4e9ec" stroke-width="1"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + fmt(v, Math.abs(v) < 10 ? 1 : 0) + "</text>";
  });
  var steps = [1, 2, 5, 10, 20, 25, 50], step = steps[steps.length - 1];
  for (var si = 0; si < steps.length; si++) { if ((y1 - y0) / steps[si] <= 8) { step = steps[si]; break; } }
  for (var yy = y0; yy <= y1; yy += step) {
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
var COLORS = ["#0d6b62", "#1f4e79", "#a9551a", "#6b4c9a", "#2b7a3d", "#8c2f39",
              "#7a5c2e", "#3f6f8f", "#94662a", "#4b7a52", "#7d3b52", "#55606b"];
function ctyColor(c) { var i = CTC.indexOf(c); return COLORS[i < 0 ? 0 : i % COLORS.length]; }
function svgBars(items, opts) {
  opts = opts || {};
  var dec = opts.dec === undefined ? 1 : opts.dec;
  var W = 940, rowH = 30, ml = opts.ml || 150, mr = 100, mt = 8, mb = 26;
  var H = mt + items.length * rowH + mb;
  var hi = Math.max.apply(null, items.map(function (x) { return x.v; }));
  var lo = 0;   /* bars always start at zero: a truncated bar axis exaggerates gaps */
  var span = hi - lo || 1;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  items.forEach(function (it, i) {
    var y = mt + i * rowH + 6, w = Math.max(1, ((it.v - lo) / span) * (W - ml - mr));
    s += '<text x="' + (ml - 10) + '" y="' + (y + 15) + '" text-anchor="end" font-size="12" fill="#0f1d26">' + esc(it.label) + "</text>";
    s += '<rect x="' + ml + '" y="' + y + '" width="' + w.toFixed(1) + '" height="18" rx="3" fill="' + it.color + '"><title>' +
      esc(it.label + " · " + it.year + ": " + fmt(it.v, dec)) + "</title></rect>";
    s += '<text x="' + (ml + w + 8).toFixed(1) + '" y="' + (y + 14) + '" font-size="12" fill="#2f404b">' + fmt(it.v, dec) +
      ' <tspan fill="#5a6a76" font-size="10.5">' + esc(String(it.year)) + "</tspan></text>";
  });
  s += '<line x1="' + ml + '" x2="' + ml + '" y1="' + mt + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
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
function indEx(code) { return explainHtml(INDEX[code]); }

/* ============================================================================
   Shell: tabs, header, language, routing
   ========================================================================== */
var TABS = [
 { id: "overview", ar: "نظرة عامة", en: "Overview" },
 { id: "series", ar: "السلاسل الزمنية", en: "Series" },
 { id: "compare", ar: "مقارنة الدول", en: "Country comparison" },
 { id: "simulate", ar: "محاكاة", en: "Simulation" },
 { id: "analyses", ar: "التحليلات", en: "Analyses" },
 { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];
var state = {
 screen: "overview",
 ind: "oilprod",
 sel: { EGY: true, SAU: true, MAR: true, JOR: true, TUR: true, ZAF: true },
 sim: { mode: "level", ind: "oilcons", cty: "EGY", horizon: 2040, rate: null, target: null,
         num: "genren", den: "gen", rateN: null, rateD: null, targetShare: null,
         indA: "oilprod", indB: "oilcons", rateA: null, rateB: null, targetYear: null },
 anaQ: ""
};
function setHash() {
  var h = "#" + state.screen;
  if (state.screen === "series" || state.screen === "compare") h += "/" + state.ind;
  try { history.replaceState(null, "", h); } catch (e) {}
}
function readHash() {
  var h = (location.hash || "").replace(/^#/, "");
  if (!h) return;
  var parts = h.split("/");
  var s = parts[0];
  if (s === "a" && parts[1]) { state.screen = "analyses"; state.jump = Number(parts[1]); return; }
  for (var i = 0; i < TABS.length; i++) if (TABS[i].id === s) state.screen = s;
  if (parts[1] && IND[parts[1]] && !IND[parts[1]].hidden) state.ind = parts[1];
}
function renderTabs() {
  var box = el("tabs"); if (!box) return;
  box.innerHTML = TABS.map(function (x) {
    return '<button type="button" role="tab" id="tab-' + x.id + '" data-tab="' + x.id + '" aria-selected="' +
      (state.screen === x.id ? "true" : "false") + '">' + esc(t(x.ar, x.en)) + "</button>";
  }).join("");
}
function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = t("الطاقة في مصر والعالم — إحصاءات الطاقة الدولية (EIA)",
                     "Egypt and the world: energy — International Energy Statistics (EIA)");
  var ti = el("appTitle"); if (ti) ti.textContent = t("الطاقة في مصر والعالم", "Egypt and the world: energy");
  var sub = el("appSub");
  if (sub) sub.textContent = t("إدارة معلومات الطاقة الأمريكية · إحصاءات الطاقة الدولية · لقطة " + META.retrieved_utc.slice(0, 10),
                              "U.S. Energy Information Administration · International Energy Statistics · snapshot " + META.retrieved_utc.slice(0, 10));
  var lbl = el("lblDefault"); if (lbl) lbl.textContent = t("اللغة الافتراضية", "Default language");
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
  });
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
}
function setLang(l) {
  LANG = l === "en" ? "en" : "ar";
  lsSet("eia.lang", LANG);
  render();
}
function setDefLang(l) {
  DEFLANG = l === "en" ? "en" : "ar";
  lsSet("eia.deflang", DEFLANG);
  setLang(DEFLANG);
}
function renderFoot() {
  var f = el("foot"); if (!f) return;
  f.innerHTML = '<div class="foot-in">' + t(
    "المصدر: إدارة معلومات الطاقة الأمريكية (EIA)، إحصاءات الطاقة الدولية، ملف INTL.zip المجمّع. البيانات ملك عام (عمل حكومي أمريكي). اللقطة: " +
    META.retrieved_utc.slice(0, 10) + ". البرنامج يعمل بالكامل بدون إنترنت من بيانات مخزّنة داخله، وكل رقم فيه يحمل اسم مؤشره وسنته.",
    "Source: U.S. Energy Information Administration (EIA), International Energy Statistics, INTL.zip bulk file. Public domain (U.S. Government work). Snapshot: " +
    META.retrieved_utc.slice(0, 10) + ". The app runs fully offline from data stored inside it, and every figure names its indicator and year.") + "</div>";
}
