/* ============================================================================
   Part 4: screens — overview, series, compare, simulation
   ========================================================================== */
var KPI = ["oilprod", "oilcons", "gasprod", "gascons", "gen", "tecons", "co2", "cap"];

function kpiCard(code) {
  var L = latest(code, "EGY");
  if (!L) return '<div class="card kpi"><div class="n">' + esc(iname(code)) + '</div><div class="v">—</div></div>';
  var i = IND[code];
  return '<div class="card kpi">' +
    '<div class="n">' + esc(iname(code)) + "</div>" +
    '<div class="v">' + fmt(L.v, i.dec) + '<span class="u">' + esc(iunit(code)) + "</span></div>" +
    prov(code, L.y, t("مصر", "Egypt")) +
    indEx(code) +
    "</div>";
}
function overviewFacts() {
  var items = [];
  var op = latest("oilprod", "EGY"), oc = latest("oilcons", "EGY");
  if (op && oc) {
    var yr = Math.min(op.y, oc.y);
    var p = val("oilprod", "EGY", yr), c = val("oilcons", "EGY", yr);
    if (p !== null && c !== null) {
      items.push(t(
        "مصر أنتجت " + fmt(p, 1) + " ألف برميل يومياً من السوائل النفطية واستهلكت " + fmt(c, 1) + " في " + yr +
          "، يعني الإنتاج غطّى " + pct((p / c) * 100, 0) + " من الاستهلاك.",
        "Egypt produced " + fmt(p, 1) + " thousand barrels per day of petroleum liquids and consumed " + fmt(c, 1) +
          " in " + yr + ", so production covered " + pct((p / c) * 100, 0) + " of consumption."));
    }
  }
  var g0 = chg("oilprod", "EGY", 2010, 9999);
  if (g0.ok) items.push(t(
    "إنتاج السوائل النفطية في مصر انتقل من " + fmt(g0.a, 1) + " (" + g0.y0 + ") إلى " + fmt(g0.b, 1) + " (" + g0.y1 + ")، " +
      (g0.d >= 0 ? "بزيادة " : "بانخفاض ") + fmt(Math.abs(g0.d), 1) + " ألف برميل يومياً، بمعدل " + sgn(g0.cagr * 100, 1) + "% في السنة.",
    "Egypt's liquids production moved from " + fmt(g0.a, 1) + " (" + g0.y0 + ") to " + fmt(g0.b, 1) + " (" + g0.y1 + "), " +
      (g0.d >= 0 ? "up " : "down ") + fmt(Math.abs(g0.d), 1) + " thousand barrels per day, " + sgn(g0.cagr * 100, 1) + "% a year."));
  var gp = latest("gasprod", "EGY"), gc = latest("gascons", "EGY");
  if (gp && gc) {
    var gy = Math.min(gp.y, gc.y);
    var prod = val("gasprod", "EGY", gy), cons = val("gascons", "EGY", gy),
        imp = val("gasimp", "EGY", gy), exp = val("gasexp", "EGY", gy);
    if (prod !== null && cons !== null) {
      var gapPC = cons - prod;
      items.push(t(
        "في " + gy + " أنتجت مصر " + fmt(prod, 1) + " مليار متر مكعب غاز واستهلكت " + fmt(cons, 1) +
          "، أي " + (gapPC > 0 ? "الاستهلاك أكبر من الإنتاج بـ" : "الإنتاج أكبر من الاستهلاك بـ") + fmt(Math.abs(gapPC), 1) +
          "؛ ومع واردات " + fmt(imp, 1) + " وصادرات " + fmt(exp, 1) + " يبقى " + (gapPC > 0 ? "الاستيراد هو اللي بيسد الفرق" : "الفائض متاح للتصدير") + ".",
        "In " + gy + " Egypt produced " + fmt(prod, 1) + " bcm of gas and consumed " + fmt(cons, 1) +
          ", so consumption " + (gapPC > 0 ? "exceeds" : "falls short of") + " production by " + fmt(Math.abs(gapPC), 1) +
          "; with imports of " + fmt(imp, 1) + " and exports of " + fmt(exp, 1) + ", " + (gapPC > 0 ? "imports cover the difference" : "the surplus is available for export") + "."));
    }
  }
  var gen = latest("gen", "EGY"), ren = latest("genren", "EGY");
  if (gen && ren) {
    var gy2 = Math.min(gen.y, ren.y);
    var gv = val("gen", "EGY", gy2), rv = val("genren", "EGY", gy2);
    var g00 = val("gen", "EGY", 2000);
    if (gv && rv !== null) items.push(t(
      "توليد الكهرباء في مصر " + fmt(gv, 1) + " مليار كيلوواط·ساعة في " + gy2 + "، منه " + fmt(rv, 1) +
        " من المتجددة (" + pct((rv / gv) * 100, 1) + ")" + (g00 ? "؛ والتوليد كله زاد " + fmt(gv - g00, 1) + " منذ 2000" : "") + ".",
      "Egypt generated " + fmt(gv, 1) + " billion kWh in " + gy2 + ", of which " + fmt(rv, 1) +
        " from renewables (" + pct((rv / gv) * 100, 1) + ")" + (g00 ? "; total generation rose " + fmt(gv - g00, 1) + " since 2000" : "") + "."));
  }
  var co = latest("co2", "EGY"), te = latest("tecons", "EGY", co ? co.y : 9999);
  if (co && te) {
    var cy = te.y, cv = val("co2", "EGY", cy), tv = val("tecons", "EGY", cy);
    if (cv !== null && tv) items.push(t(
      "انبعاثات الكربون من حرق الوقود " + fmt(cv, 1) + " مليون طن في " + cy + "، أي " + fmt((cv / tv), 2) +
        " طن كربون لكل طن مكافئ نفط من إجمالي الطاقة المستهلكة.",
      "Fossil-fuel CO2 emissions were " + fmt(cv, 1) + " million tons in " + cy + ", or " + fmt((cv / tv), 2) +
        " tons of CO2 per tonne of oil equivalent of total energy consumed."));
  }
  var r = rankOf("oilprod", "EGY");
  if (r) items.push(t(
    "مصر في المرتبة " + r.rank + " من " + CTC.length + " دولة في إنتاج السوائل النفطية (" + fmt(r.v, 1) + " ألف برميل يومياً، " + r.y + ")؛ الأعلى " +
      cname(rankAt("oilprod")[0].cty) + " بـ" + fmt(rankAt("oilprod")[0].v, 1) + ".",
    "Egypt ranks " + r.rank + " of " + CTC.length + " countries in liquids production (" + fmt(r.v, 1) + " thousand barrels per day, " + r.y + "); the highest is " +
      cname(rankAt("oilprod")[0].cty) + " at " + fmt(rankAt("oilprod")[0].v, 1) + "."));
  return items;
}
function viewOverview() {
  var h = "<h2>" + t("الطاقة في مصر بالأرقام", "Egypt's energy in numbers") + "</h2>" +
    '<p class="lede">' + t(
      "آخر رقم نشرته إدارة معلومات الطاقة الأمريكية لكل مؤشر رئيسي، مع اسم المؤشر وسنته تحت كل رقم. اضغط «شرح مبسط» تحت أي رقم لو عايز تعرف هو بيقيس إيه.",
      "The latest number EIA published for each main indicator, with the indicator name and year under every figure. Open “Plain explanation” under any figure to see what it measures.") + "</p>" +
    ex("screen:overview");
  h += '<div class="grid g4">' + KPI.map(kpiCard).join("") + "</div>";

  var items = overviewFacts();
  if (items.length) {
    h += '<div class="card"><h3>' + t("جمل محسوبة من الأرقام فوق", "Sentences computed from the numbers above") + "</h3><ul class=\"plain\">" +
      items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      cap(t("كل جملة محسوبة من اللقطة المخزّنة؛ مفيش استنتاج عن الأسباب، وكل رقم بيذكر سنته.",
            "Each sentence is computed from the stored snapshot; none of them infers a cause, and every number names its year.")) + "</div>";
  }

  var y0 = 1980, y1 = IND.oilprod.y1;
  var p1 = [], p2 = [];
  for (var y = y0; y <= y1; y++) { p1.push([y, val("oilprod", "EGY", y)]); p2.push([y, val("oilcons", "EGY", y)]); }
  var lines = [
    { label: t("الإنتاج", "Production") + " · " + t("مصر", "Egypt"), color: COLORS[0], pts: p1 },
    { label: t("الاستهلاك", "Consumption") + " · " + t("مصر", "Egypt"), color: COLORS[2], pts: p2 }
  ];
  h += '<div class="card"><h3>' + t("إنتاج النفط والسوائل واستهلاكها في مصر", "Oil and liquids production and consumption in Egypt") + "</h3>" +
    legend(lines) + svgLine(lines, { y0: y0, y1: y1, dec: 0, aria: t("إنتاج واستهلاك النفط", "Oil production and consumption") }) +
    cap(t("سلسلتان: <code>53-1</code> للإنتاج و<code>5-2</code> للاستهلاك، مصر، " + y0 + "–" + y1 + ". النقط هي السنوات المنشورة فقط.",
          "Two series: <code>53-1</code> production and <code>5-2</code> consumption, Egypt, " + y0 + "–" + y1 + ". Dots are published years only.")) +
    ex("chart:overview") + "</div>";

  var rows = CODES.map(function (code) {
    var c = coverage(code, "EGY");
    return [esc(iname(code)) + '<div class="prov">' + nd(code) + " · " + nd(IND[code].eia) + "</div>", c.y0 === null ? "—" : String(c.y0),
      c.y1 === null ? "—" : String(c.y1), String(c.n), c.missing.length ? '<span class="badge missing">' + c.missing.length + "</span>" : '<span class="badge">0</span>',
      c.missing.length ? c.missing.join(", ") : t("لا يوجد", "none")];
  });
  h += '<div class="card"><h3>' + t("تغطية البيانات لمصر", "Data coverage for Egypt") + "</h3>" +
    tbl([t("المؤشر", "Indicator"), t("أول سنة", "First year"), t("آخر سنة", "Last year"), t("سنوات فيها رقم", "Years with a number"),
         t("سنوات ناقصة", "Missing years"), t("السنوات الناقصة", "The missing years")], rows) +
    cap(t("محسوب من اللقطة المخزّنة. «سنوات ناقصة» هي السنوات بين أول وآخر سنة منشورة وليس فيها رقم.",
          "Computed from the stored snapshot. “Missing years” are years between the first and last published year that carry no number.")) +
    ex("table:coverage") +
    '<div class="ctl-notes">' + ex("ctl:export") + '<button type="button" class="dl" data-csv="overview">' +
    t("تنزيل جدول التغطية CSV", "Download coverage CSV") + "</button></div></div>";
  return h;
}

/* ---------------- series ---------------- */
function viewSeries() {
  var code = state.ind, i = IND[code], R = { y0: i.y0, y1: i.y1 };
  var startOpts = [R.y0].concat([1990, 2000, 2010, 2015, 2020].filter(function (y) { return y > R.y0 && y < R.y1; }));
  var from = state.from !== undefined && state.from >= R.y0 ? state.from : R.y0;
  var sel = CTC.filter(function (c) { return state.sel[c]; });
  var lines = sel.map(function (c) {
    var pts = [];
    for (var y = from; y <= R.y1; y++) pts.push([y, val(code, c, y)]);
    return { label: cname(c), color: ctyColor(c), pts: pts };
  });
  var h = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>" +
    '<p class="lede">' + t("اختر مؤشراً ودولاً، وشوف كل سنة برقمها. الفراغات بتفضل فراغات.",
      "Pick an indicator and countries, and see every year with its number. Gaps stay gaps.") + "</p>" + ex("screen:series");
  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("اختيارات هذا الرسم", "This chart's settings") + "</div>" +
    '<div class="ctl-row"><div class="fld"><label for="indSel">' + t("المؤشر", "Indicator") + '</label><select id="indSel">' +
    CODES.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + " (" + esc(iunit(c)) + ")</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><label for="fromSel">' + t("من سنة", "From year") + '</label><select id="fromSel">' +
    startOpts.map(function (y) { return '<option value="' + y + '"' + (y === from ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld" style="flex:1 1 420px"><label>' + t("الدول", "Countries") + '</label><div class="chips" id="ctyChips">' +
    CTC.map(function (c) { return '<button type="button" class="chip" data-cty="' + c + '" aria-pressed="' + (state.sel[c] ? "true" : "false") + '">' + esc(cname(c)) + "</button>"; }).join("") +
    "</div></div></div>" +
    '<div class="ctl-notes">' + ex("ctl:indicator") + ex("ctl:countries") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.eia_name) + " · EIA " + nd(i.eia) + " · " + esc(iunit(code)) + "</span></div>" +
    legend(lines) + svgLine(lines, { y0: from, y1: R.y1, dec: i.dec, aria: iname(code) }) +
    cap(t("مؤشر <code>" + code + "</code>، " + from + "–" + R.y1 + "، EIA. النقط هي السنوات المنشورة فقط؛ الخط بيقف عند السنة الناقصة ويكمل بعدها.",
          "Indicator <code>" + code + "</code>, " + from + "–" + R.y1 + ", EIA. Dots are published years only; the line stops at a missing year and resumes after it.")) +
    ex("chart:series") + "</div>";

  var head = [t("السنة", "Year")].concat(sel.map(function (c) { return esc(cname(c)); }));
  var rows = [];
  for (var y = from; y <= R.y1; y++) {
    var r = [String(y)];
    sel.forEach(function (c) {
      var v = val(code, c, y);
      r.push(v === null ? { html: "—", cls: "miss" } : { html: fmt(v, i.dec), cls: "num" });
    });
    rows.push(r);
  }
  h += '<div class="card"><h3>' + t("نفس الأرقام في جدول", "The same numbers in a table") + "</h3>" + tbl(head, rows) + ex("table:series");
  var missNotes = sel.map(function (c) {
    var cv = coverage(code, c);
    if (!cv.missing.length) return null;
    return "<li><b>" + esc(cname(c)) + "</b>: " + cv.missing.length + " " + t("سنة ناقصة بين " + cv.y0 + " و" + cv.y1 + " — ", "missing years between " + cv.y0 + " and " + cv.y1 + " — ") + cv.missing.join(", ") + "</li>";
  }).filter(Boolean);
  if (missNotes.length) h += note(t("سنوات بلا رقم منشور (لم تُملأ ولم تُقدَّر هنا):", "Years with no published number (not filled, not estimated here):") + '<ul class="plain">' + missNotes.join("") + "</ul>");
  h += '<div class="ctl-notes"><button type="button" class="dl" data-csv="series">' + t("تنزيل هذه السلسلة CSV", "Download this series CSV") + "</button></div></div>";
  return h;
}

/* ---------------- compare ---------------- */
function viewCompare() {
  var code = state.ind, i = IND[code];
  var rows = rankAt(code, 9999);
  var top = rows[0], bot = rows[rows.length - 1];
  var h = "<h2>" + t("مقارنة الدول", "Country comparison") + "</h2>" +
    '<p class="lede">' + t("نفس المؤشر في الدول الاثنتي عشرة، كل دولة بآخر سنة عندها. سنة كل رقم مكتوبة جنبه.",
      "The same indicator for the twelve countries, each at its own latest year. Every number carries its year.") + "</p>" + ex("screen:compare");
  h += '<div class="card"><div class="controls"><div class="ctl-h"><span class="ctl-i">▦</span>' +
    t("اختيار المؤشر", "Indicator choice") + '</div><div class="ctl-row"><div class="fld"><label for="indSelC">' +
    t("المؤشر", "Indicator") + '</label><select id="indSelC">' +
    CODES.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") +
    "</select></div></div><div class=\"ctl-notes\">" + ex("ctl:indicator") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.eia_name) + " · EIA " + nd(i.eia) + " · " + esc(iunit(code)) + "</span></div>" +
    svgBars(rows.map(function (r) { return { label: cname(r.cty), v: r.v, year: r.y, color: ctyColor(r.cty) }; }), { dec: i.dec, aria: iname(code) }) +
    cap(t("آخر سنة متاحة لكل دولة على حدة، مؤشر <code>" + code + "</code>. الأعمدة مش كلها من نفس السنة، والمحور الرأسي بيبدأ من صفر.",
          "Each country's own latest available year, indicator <code>" + code + "</code>. The bars are not all from the same year, and the axis starts at zero.")) +
    ex("chart:compare") + "</div>";

  var trows = rows.map(function (r) {
    return ["<b>" + esc(cname(r.cty)) + "</b>", fmt(r.v, i.dec) + ' <span class="prov">' + esc(iunit(code)) + "</span>", String(r.y),
      String(coverage(code, r.cty).n), fmt(r.v - bot.v, i.dec), fmt(top.v - r.v, i.dec)];
  });
  h += '<div class="card"><h3>' + t("الأرقام والفرق", "The numbers and the gaps") + "</h3>" +
    tbl([t("الدولة", "Country"), t("القيمة", "Value"), t("السنة", "Year"), t("سنوات متاحة", "Years available"),
         t("الفرق عن الأقل", "Gap to lowest"), t("الفرق عن الأعلى", "Gap to highest")], trows) +
    cap(t("الفرق محسوب من القيم المعروضة في نفس الجدول، مش من سنة واحدة موحدة. المؤشرات اللي رقمها أعلى أفضل والمؤشرات اللي رقمها أعلى أسوأ الاتنين معروضين بنفس الشكل، والاتجاه مكتوب في شرح المؤشر.",
          "Gaps are computed from the values shown in this table, not from one common year. Indicators where higher is better and where higher is worse are shown the same way; the direction is stated in the indicator's explanation.")) +
    ex("table:compare") + '<div class="ctl-notes"><button type="button" class="dl" data-csv="compare">' +
    t("تنزيل المقارنة CSV", "Download comparison CSV") + "</button></div></div>";
  return h;
}

/* ============================================================================
   Part 4b: simulation (arithmetic projections, labelled as such)
   ========================================================================== */
function histRate(code, cty) {
  var L = latest(code, cty);
  if (!L) return null;
  var y1 = L.y, y0 = Math.max(y1 - 10, IND[code].y0 || y1 - 10);
  var g = grow(code, cty, y0, y1);
  if (g === null) {
    var c = chg(code, cty, 0, 9999);
    if (!c.ok || c.cagr === null) return null;
    return { r: c.cagr, y0: c.y0, y1: c.y1 };
  }
  return { r: g, y0: y0, y1: y1 };
}
function project(code, cty, horizon, rate) {
  var L = latest(code, cty);
  if (!L) return null;
  var base = L.v, t0 = L.y, out = [];
  for (var y = t0; y <= horizon; y++) {
    var v = base * Math.pow(1 + rate, y - t0);
    if (v < 0) v = 0;
    out.push([y, Math.round(v * 1000) / 1000]);
  }
  return { base: base, t0: t0, pts: out };
}
function viewSimLevel() {
  var code = state.sim.ind, cty = state.sim.cty, horizon = state.sim.horizon;
  var i = IND[code], L = latest(code, cty);
  var hr = histRate(code, cty);
  if (state.sim.rate === null) state.sim.rate = hr ? hr.r : 0;
  var rate = state.sim.rate === null || state.sim.rate === undefined ? (hr ? hr.r : 0) : state.sim.rate;
  var rShown = rate * 100;
  var pr = project(code, cty, horizon, rate);
  var h = "";
  if (!L) return h + note(t("لا توجد بيانات لهذا المؤشر في هذه الدولة.", "No data for this indicator in this country."));

  h += '<div class="card"><div class="controls">' +
    '<div class="ctl-h"><span class="ctl-i">▦</span>' + t("إعدادات المحاكاة", "Simulation settings") + "</div>" +
    '<div class="ctl-row">' +
    '<div class="fld"><label for="simInd">' + t("المؤشر", "Indicator") + '</label><select id="simInd">' +
    CODES.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="simCty">' + t("الدولة", "Country") + '</label><select id="simCty">' +
    CTC.map(function (c) { return '<option value="' + c + '"' + (c === cty ? " selected" : "") + ">" + esc(cname(c)) + "</option>"; }).join("") + "</select></div>" +
    '<div class="fld"><label for="simRate">' + t("المعدل السنوي", "Annual rate") + ' (% / ' + t("سنة", "year") + ')</label><input id="simRate" type="number" step="0.1" value="' + rShown.toFixed(2) + '" style="width:120px"></div>' +
    '<div class="fld"><label for="simHz">' + t("لسنة", "Until") + '</label><select id="simHz">' +
    [2030, 2035, 2040, 2045, 2050].filter(function (y) { return y > L.y; }).map(function (y) { return '<option value="' + y + '"' + (y === horizon ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>" +
    (hr ? '<div class="fld"><label>&nbsp;</label><button type="button" class="chip" id="simHist">' + t("استخدم المعدل التاريخي (" + (hr.r * 100).toFixed(2) + "% " + hr.y0 + "–" + hr.y1 + ")", "Use the historical rate (" + (hr.r * 100).toFixed(2) + "% " + hr.y0 + "–" + hr.y1 + ")") + "</button></div>" : "") +
    "</div>" +
    '<div class="ctl-notes">' + ex("ctl:indicator") + ex("ctl:export") + "</div></div>" +
    '<div class="metric-pick"><span class="prov">' + nd(code) + " · " + esc(i.eia_name) + " · EIA " + nd(i.eia) + " · " + esc(iunit(code)) + " · " +
    esc(t("أساس الإسقاط: ", "projection base: ")) + nd(String(L.y)) + "</span></div>";

  var hist = [];
  var y0 = IND[code].y0;
  for (var y = y0; y <= L.y; y++) hist.push([y, val(code, cty, y)]);
  var proj = pr.pts.filter(function (p) { return p[0] >= L.y; });
  var lines = [
    { label: t("مقاس", "Measured") + " · " + cname(cty), color: COLORS[0], pts: hist },
    { label: t("إسقاط", "Projection") + " · " + cname(cty), color: COLORS[2], pts: proj, dash: true }
  ];
  h += legend(lines) + svgLine(lines, { y0: y0, y1: horizon, dec: i.dec, aria: t("إسقاط", "Projection") }) +
    cap(t("الخط المتصل بيانات منشورة؛ المتقطع حساب من المعدل اللي في الخانة. سنة الأساس " + L.y + " هي آخر رقم مقاس.",
          "The solid line is published data; the dashed line is arithmetic from the rate in the box. The base year " + L.y + " is the last measured value.")) +
    ex("chart:sim") + "</div>";

  var end = pr.pts[pr.pts.length - 1];
  var formulaTxt = "value(t) = value(" + L.y + ") × (1 + r)^(t − " + L.y + ")\n" +
    "value(" + L.y + ") = " + fmt(L.v, i.dec) + " " + i.unit + "   r = " + rShown.toFixed(2) + "% per year\n" +
    "value(" + horizon + ") = " + fmt(end[1], i.dec) + " " + i.unit;
  h += '<div class="card"><h3>' + t("المعادلة والافتراضات", "The formula and the assumptions") + "</h3>" +
    formula(formulaTxt) +
    '<ul class="assump">' +
    '<li><span class="k">' + t("نقطة البداية", "Starting point") + '</span><span class="val">' + fmt(L.v, i.dec) + " " + esc(iunit(code)) + " · " + esc(t("مؤشر ", "indicator ") + code) + " · " + L.y + "</span></li>" +
    '<li><span class="k">' + t("المعدل المستخدم", "Rate used") + '</span><span class="val">' + rShown.toFixed(2) + "% " + t("في السنة", "per year") + "</span></li>" +
    '<li><span class="k">' + t("الأفق", "Horizon") + '</span><span class="val">' + horizon + " (" + (horizon - L.y) + " " + t("سنة", "years") + ")</span></li>" +
    '<li><span class="k">' + t("القيمة عند الأفق", "Value at the horizon") + '</span><span class="val">' + fmt(end[1], i.dec) + " " + esc(iunit(code)) + "</span></li>" +
    '<li><span class="k">' + t("الفرق عن الأساس", "Change from the base") + '</span><span class="val">' + sgn(end[1] - L.v, i.dec) + "</span></li>" +
    "</ul>" +
    note(t("<b>افتراضات صريحة:</b> المعدل ثابت طول المدة، ومفيش أزمات أو حروب أو اكتشافات جديدة، ومفيش تغيير في تعريف المؤشر أو طريقة تقديره. أي واحد من دول يتغير، الرقم يتغير. ده مش إسقاط من EIA ومش تنبؤ إحصائي.",
           "<b>Explicit assumptions:</b> the rate stays constant for the whole period; there are no shocks, wars or new discoveries; and the indicator's definition and estimation method do not change. If any of those change, the number changes. This is not an EIA projection and not a statistical forecast."), "proj") +
    ex("method:formula") + "</div>";

  var trows = pr.pts.filter(function (p) { return (p[0] - L.y) % 5 === 0 || p[0] === L.y; }).map(function (p) {
    var measured = val(code, cty, p[0]);
    return [String(p[0]), measured === null ? { html: "—", cls: "miss" } : { html: fmt(measured, i.dec), cls: "num" },
      p[0] === L.y ? { html: "—", cls: "miss" } : { html: fmt(p[1], i.dec), cls: "num" },
      p[0] === L.y ? "—" : sgn(p[1] - L.v, i.dec)];
  });
  h += '<div class="card"><h3>' + t("القيم سنة بخمس سنين", "Values every five years") + "</h3>" +
    tbl([t("السنة", "Year"), t("مقاس", "Measured"), t("إسقاط", "Projection"), t("الفرق عن الأساس", "Change from base")], trows) +
    cap(t("عمود «مقاس» فيه رقم منشور فقط. عمود «إسقاط» حساب البرنامج، ومكتوب «—» عند سنة الأساس لأنها مش إسقاط.",
          "The “measured” column holds published numbers only. The “projection” column is the app's arithmetic, and shows a dash at the base year because that year is not a projection.")) +
    '<div class="ctl-notes"><button type="button" class="dl" data-csv="sim">' + t("تنزيل الإسقاط CSV", "Download projection CSV") + "</button></div></div>";

  var target = state.sim.target;
  if (target === null || target === undefined) target = round(L.v * (1 + rate * (horizon - L.y)), i.dec);
  var need = (L.v > 0 && target > 0) ? (Math.pow(target / L.v, 1 / (horizon - L.y)) - 1) : null;
  h += '<div class="card"><h3>' + t("بالعكس: إيه المعدل المطلوب للوصول لهدف؟", "In reverse: what rate reaches a target?") + "</h3>" +
    '<div class="controls"><div class="ctl-row"><div class="fld"><label for="simTarget">' +
    t("الهدف سنة " + horizon, "Target in " + horizon) + " (" + esc(iunit(code)) + ')</label><input id="simTarget" type="number" step="1" value="' + target + '" style="width:140px"></div></div></div>' +
    (need === null ? note(t("الهدف لازم يكون أكبر من صفر لهذا المؤشر.", "The target must be above zero for this indicator.")) :
      figs([[t("الهدف", "Target"), fmt(target, i.dec), iunit(code), horizon + ""],
            [t("المعدل المطلوب", "Required rate"), (need * 100).toFixed(2) + "%", t("في السنة", "per year"), t("محسوب", "computed")],
            [t("المعدل الحالي في الخانة", "Rate in the box"), rShown.toFixed(2) + "%", t("في السنة", "per year"), t("اختيارك", "your choice")]]) +
      concl(t("لو الهدف " + fmt(target, i.dec) + " " + iunit(code) + " سنة " + horizon + "، فالمعدل المطلوب " + (need * 100).toFixed(2) +
        "% في السنة، مقابل " + rShown.toFixed(2) + "% في الخانة. الرقم محسوب من نفس المعادلة بالعكس، ومش معناه إن المعدل ده ممكن أو مستدام — ده حساب رياضي فقط.",
        "If the target is " + fmt(target, i.dec) + " " + iunit(code) + " in " + horizon + ", the required rate is " + (need * 100).toFixed(2) +
        "% a year, against " + rShown.toFixed(2) + "% in the box. The number comes from the same formula run backwards; it does not mean that rate is achievable or sustainable — it is arithmetic only.")));
  return h;
}
