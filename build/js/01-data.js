/* ============================================================================
   الطاقة في مصر والعالم — Egypt and the world: energy
   Single-file offline app built from an EIA International Energy Statistics snapshot.
   Part 1: data, language, formatting, small helpers.
   ========================================================================== */
(function () {
"use strict";

var D = JSON.parse(document.getElementById("eia-data").textContent);
var META = D.meta, SER = D.series;
var IND = {}, CODES = [], ALLCODES = [], CTY = {}, CTC = [];
META.indicators.forEach(function (i) {
  IND[i.code] = i; ALLCODES.push(i.code);
  if (!i.hidden) CODES.push(i.code);
});
META.countries.forEach(function (c) { CTY[c.code] = c; CTC.push(c.code); });

/* ---------- language ---------- */
var LS = window.localStorage;
function lsGet(k, d) { try { var v = LS.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) {} }
var DEFLANG = lsGet("eia.deflang", "ar") === "en" ? "en" : "ar";
var LANG = lsGet("eia.lang", DEFLANG) === "en" ? "en" : "ar";
function isAr() { return LANG === "ar"; }
function t(a, b) { return LANG === "ar" ? a : b; }
function cname(c) { return LANG === "ar" ? CTY[c].ar : CTY[c].en; }
function iname(code) { var i = IND[code]; return LANG === "ar" ? i.ar : i.en; }
function iunit(code) { var i = IND[code]; return LANG === "ar" ? i.unit_ar : i.unit_en; }

/* ---------- DOM ---------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s === null || s === undefined ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function nd(s) { return '<bdi class="nd">' + s + "</bdi>"; }

/* ---------- numbers ---------- */
function fmt(v, dec) {
  if (v === null || v === undefined || (typeof v === "number" && !isFinite(v))) return "—";
  var d = dec === undefined ? 2 : dec;
  var x = Number(v);
  if (Math.abs(x) >= 1000 && d > 1) d = 1;
  return x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function sgn(v, dec) {
  if (v === null || v === undefined || !isFinite(v)) return "—";
  return (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), dec);
}
function pct(v, dec) { return v === null || v === undefined || !isFinite(v) ? "—" : fmt(v, dec === undefined ? 1 : dec) + "%"; }
function round(v, d) { var p = Math.pow(10, d === undefined ? 2 : d); return Math.round(v * p) / p; }

/* ---------- series access (missing years are simply absent) ---------- */
function obj(code, cty) { return (SER[code] && SER[code][cty]) || null; }
function years(code, cty) {
  var o = obj(code, cty); if (!o) return [];
  return Object.keys(o).map(Number).sort(function (a, b) { return a - b; });
}
function val(code, cty, y) {
  var o = obj(code, cty); if (!o) return null;
  var v = o[y]; return v === undefined || v === null ? null : v;
}
function latest(code, cty, yMax) {
  var ys = years(code, cty);
  if (yMax !== undefined) ys = ys.filter(function (y) { return y <= yMax; });
  if (!ys.length) return null;
  var y = ys[ys.length - 1];
  return { y: y, v: val(code, cty, y) };
}
function earliest(code, cty, yMin) {
  var ys = years(code, cty);
  if (yMin !== undefined) ys = ys.filter(function (y) { return y >= yMin; });
  if (!ys.length) return null;
  var y = ys[0];
  return { y: y, v: val(code, cty, y) };
}
function coverage(code, cty) {
  var ys = years(code, cty);
  if (!ys.length) return { n: 0, y0: null, y1: null, missing: [], span: 0 };
  var y0 = ys[0], y1 = ys[ys.length - 1], miss = [];
  for (var y = y0; y <= y1; y++) if (val(code, cty, y) === null) miss.push(y);
  return { n: ys.length, y0: y0, y1: y1, missing: miss, span: y1 - y0 + 1 };
}
function chg(code, cty, y0, y1) {
  var a = earliest(code, cty, y0), b = latest(code, cty, y1);
  if (!a || !b || a.y === b.y) return { ok: false };
  var n = b.y - a.y;
  return {
    ok: true, a: a.v, b: b.v, y0: a.y, y1: b.y, n: n, d: b.v - a.v,
    pct: a.v !== 0 ? ((b.v - a.v) / Math.abs(a.v)) * 100 : null,
    cagr: a.v > 0 && b.v > 0 ? Math.pow(b.v / a.v, 1 / n) - 1 : null
  };
}
/* compound growth between two explicit years */
function grow(code, cty, ya, yb) {
  var a = val(code, cty, ya), b = val(code, cty, yb);
  if (a === null || b === null || ya === yb || a <= 0 || b <= 0) return null;
  return Math.pow(b / a, 1 / (yb - ya)) - 1;
}
function latestYearAny(code) {
  var best = null;
  CTC.forEach(function (c) { var L = latest(code, c); if (L && (!best || L.y > best)) best = L.y; });
  return best;
}
/* latest value per country at or before a given year, sorted */
function rankAt(code, yMax, dir) {
  var rows = [];
  CTC.forEach(function (c) {
    var L = latest(code, c, yMax);
    if (L && L.v !== null) rows.push({ cty: c, y: L.y, v: L.v });
  });
  rows.sort(function (a, b) { return dir === "asc" ? a.v - b.v : b.v - a.v; });
  rows.forEach(function (r, i) { r.rank = i + 1; });
  return rows;
}
function rankOf(code, cty, yMax, dir) {
  var rows = rankAt(code, yMax, dir);
  for (var i = 0; i < rows.length; i++) if (rows[i].cty === cty) return rows[i];
  return null;
}
/* value of one indicator divided by another, same country and year */
function ratio(a, b, cty, y) {
  var x = val(a, cty, y), z = val(b, cty, y);
  if (x === null || z === null || z === 0) return null;
  return x / z;
}
/* Pearson correlation over paired values */
function pearson(pairs) {
  var n = pairs.length; if (n < 3) return null;
  var sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
  pairs.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; syy += p[1] * p[1]; sxy += p[0] * p[1]; });
  var num = n * sxy - sx * sy;
  var den = Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
  return den === 0 ? null : num / den;
}
function median(arr) {
  var a = arr.slice().sort(function (x, y) { return x - y; });
  if (!a.length) return null;
  var m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function mean(arr) {
  if (!arr.length) return null;
  return arr.reduce(function (s, x) { return s + x; }, 0) / arr.length;
}

/* ---------- fragments ---------- */
function prov(code, y, extra) {
  var s = nd(code) + " · " + (y ? nd(String(y)) : t("كل السنوات", "all years")) +
    " · " + esc(t("إدارة معلومات الطاقة الأمريكية (EIA)", "U.S. Energy Information Administration (EIA)"));
  if (extra) s += " · " + extra;
  return '<div class="prov">' + s + "</div>";
}
function figs(items) {
  var h = '<div class="figs">';
  items.forEach(function (f) {
    h += '<div class="fig"><div class="fl">' + f[0] + '</div><div class="fv"' +
      (f[4] === undefined || f[4] === null ? "" : ' data-v="' + f[4] + '"') + '>' + f[1] +
      (f[2] ? '<span class="fu">' + f[2] + "</span>" : "") + "</div>" +
      (f[3] ? '<div class="fn">' + f[3] + "</div>" : "") + "</div>";
  });
  return h + "</div>";
}
function formula(txt) { return '<div class="formula">' + esc(txt) + "</div>"; }
function note(txt, cls) { return '<div class="note' + (cls ? " " + cls : "") + '">' + txt + "</div>"; }
function concl(txt) { return '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + txt + "</div>"; }
function cap(txt) { return '<div class="cap">' + txt + "</div>"; }
function tbl(headers, rows, cls) {
  var h = '<div class="scroll"><table' + (cls ? ' class="' + cls + '"' : "") + "><thead><tr>";
  headers.forEach(function (x) { h += "<th>" + x + "</th>"; });
  h += "</tr></thead><tbody>";
  rows.forEach(function (r) {
    h += "<tr>";
    r.forEach(function (cell, i) {
      if (cell && typeof cell === "object" && cell.html !== undefined) h += "<td" + (cell.cls ? ' class="' + cell.cls + '"' : "") + ">" + cell.html + "</td>";
      else h += "<td" + (i > 0 ? ' class="num"' : "") + ">" + cell + "</td>";
    });
    h += "</tr>";
  });
  return h + "</tbody></table></div>";
}
function toast(msg) {
  var box = el("toast"); if (!box) return;
  box.textContent = msg; box.classList.add("on");
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { box.classList.remove("on"); }, 2600);
}
function csvDownload(name, rows) {
  var out = rows.map(function (r) {
    return r.map(function (c) {
      var s = c === null || c === undefined ? "" : String(c);
      return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(",");
  }).join("\r\n");
  var blob = new Blob(["\ufeff" + out], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast(t("تم تنزيل الملف: ", "File downloaded: ") + name);
}
