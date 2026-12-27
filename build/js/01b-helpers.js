/* ============================================================================
   Part 1b: helpers added for the extended analysis set
   Small, named functions only. Every one of them reads the snapshot; none
   of them invents a value. A missing year stays missing.
   ========================================================================== */

/* sum of the components that exist in a year; null when none of them do */
function sumOf(codes, cty, y) {
  var s = 0, any = false;
  codes.forEach(function (c) { var v = val(c, cty, y); if (v !== null) { s += v; any = true; } });
  return any ? s : null;
}
/* a as a percentage of b, same country and year */
function sharePct(a, b, cty, y) {
  var r = ratio(a, b, cty, y);
  return r === null ? null : r * 100;
}
/* Herfindahl index of a list of values, on the 0–10,000 scale (100 = one actor) */
function hhiOf(vals) {
  var tot = 0;
  vals.forEach(function (v) { if (v !== null && v > 0) tot += v; });
  if (!tot) return null;
  var h = 0;
  vals.forEach(function (v) { if (v !== null && v > 0) h += Math.pow((v / tot) * 100, 2); });
  return h;
}
/* capacity factor: generation ÷ (capacity × hours in a year) */
function capFactor(cty, y) {
  var g = val("gen", cty, y), c = val("cap", cty, y);
  if (g === null || c === null || !c) return null;
  return (g / (c * 8.76)) * 100;
}
/* largest year-on-year change in absolute terms */
function jumpOf(code, cty) {
  var ys = years(code, cty), best = null;
  for (var i = 1; i < ys.length; i++) {
    var a = val(code, cty, ys[i - 1]), b = val(code, cty, ys[i]);
    if (a === null || b === null || ys[i] - ys[i - 1] !== 1) continue;
    if (!best || Math.abs(b - a) > Math.abs(best.d)) best = { y: ys[i], from: a, to: b, d: b - a, pct: a !== 0 ? (b - a) / Math.abs(a) * 100 : null };
  }
  return best;
}
/* first year (ascending) whose value satisfies pred */
function firstYear(code, cty, pred) {
  var ys = years(code, cty);
  for (var i = 0; i < ys.length; i++) { var v = val(code, cty, ys[i]); if (v !== null && pred(v, ys[i])) return { y: ys[i], v: v }; }
  return null;
}
/* net trade of two flows: positive means exports exceed imports */
function netOf(exp, imp, cty, y) {
  var e = val(exp, cty, y), i = val(imp, cty, y);
  if (e === null && i === null) return null;
  return (e === null ? 0 : e) - (i === null ? 0 : i);
}
/* compound projection and its inverse, used by the scenario analyses */
function prj(v, r, n) { return v * Math.pow(1 + r, n); }
function revRate(v0, vt, n) { return v0 > 0 && vt > 0 && n > 0 ? Math.pow(vt / v0, 1 / n) - 1 : null; }
/* how many years at rate r to move from v0 to vt (fractional) */
function yrsTo(v0, vt, r) {
  if (v0 <= 0 || vt <= 0 || !isFinite(r) || r === 0) return null;
  var n = Math.log(vt / v0) / Math.log(1 + r);
  return isFinite(n) && n > 0 ? n : null;
}
/* a run of consecutive years between two values, for labels */
function span(y0, y1) { return y0 + "–" + y1; }
/* sign-aware label: "up"/"down" in the current language */
function dirWord(d) { return d > 0 ? t("ارتفاع", "rise") : d < 0 ? t("انخفاض", "fall") : t("ثبات", "no change"); }
